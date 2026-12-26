// Coelhos ocos em primeira pessoa: congelados enquanto alguém olha, um pouco mais perto a cada piscada.
import { V } from '../arte/geo.js';
import { empurra } from '../base.js';
import { Olhos } from '../t2/olhos.js';
import { Oco } from './gente3.js';
import { espera } from '../t2/util2.js';

const lim = (x, a, b) => Math.min(b, Math.max(a, x));
export class Espreita extends Olhos {
  constructor(J, o, op) { super(J, o, op); this.o = o; this.ocos = []; this.caca = false; this.velO = 1.25; this.raioO = 0.85; this.tC = 0; this.extra = (dt, t) => { this.passoO(dt, t); this.mais?.(dt, t); }; }
  poeOco(x, z, i = this.ocos.length, ry = 0) { const b = new Oco(i); b.pos.set(x, 0, z); b.raiz.rotation.y = ry; b.casa = b.pos.clone(); b.solto = true; this.ator('oco' + this.ocos.length, b); this.ocos.push(b); return b; }
  // anda até quem joga contornando os móveis
  rumoO(b, dt, v) { const j = this.j.p; if ((b.tR = (b.tR || 0) - dt) < 0 || !b.rota) { b.tR = 0.6; b.rota = this.grade.reta(b.pos.x, b.pos.z, j.x, j.z) ? [V(), j.clone()] : this.grade.caminho(b.pos.x, b.pos.z, j.x, j.z) || [V(), j.clone()]; b.iR = 1; } let a = b.rota[b.iR] || j; if (Math.hypot(a.x - b.pos.x, a.z - b.pos.z) < 0.15 && b.iR < b.rota.length - 1) a = b.rota[++b.iR]; const x = a.x - b.pos.x, z = a.z - b.pos.z, d = Math.hypot(x, z) || 1, p = Math.min(d, v * dt); b.pos.x += (x / d) * p; b.pos.z += (z / d) * p; for (const q of this.ocos) if (q !== b && q.raiz.visible) { const X = b.pos.x - q.pos.x, Z = b.pos.z - q.pos.z, D = Math.hypot(X, Z); if (D < 0.75 && D > 0.01) { b.pos.x += (X / D) * (0.75 - D); b.pos.z += (Z / D) * (0.75 - D); } } empurra(b.pos, 0.26, this.o.col); b.raiz.rotation.y = Math.atan2(j.x - b.pos.x, j.z - b.pos.z); return p; }
  passoO(dt) {
    if (this.J.rota.turbo || !this.on || !this.caca || this.J.dlg.ocupado) return; const j = this.j; let perto = 99; this.tC = Math.max(0, this.tC - dt); for (const b of this.ocos) { if (!b.raiz.visible || !b.solto) continue; const d = Math.hypot(b.pos.x - j.p.x, b.pos.z - j.p.z), ve = this.ve(b.pos, 0.55); b.visto = ve; perto = Math.min(perto, d); if (!ve && this.tC <= 0) { const p = this.rumoO(b, dt, this.velO * (this.J.salvo.d.op.medroso ? 0.55 : 1)); if (b.andou(p)) this.J.som.toca(Math.random() < 0.4 ? 'crec2' : 'oco', { pos: b.pos.clone().setY(0.6), vol: lim(1.1 - d * 0.08, 0.3, 1) }); if (d < this.raioO) return void this.pegou(b); } }
    this.medoAlvo = lim((5 - perto) / 4.2, 0, 0.95);
  }
  // abraço gelado: volta para o último lugar seguro
  async pegou(b) {
    if (this.pegando) return; this.pegando = true; const J = this.J; await J.rota.quieta(async () => { this.desliga(); this.fixa = b.cabeca; b.raiz.rotation.y = Math.atan2(this.j.p.x - b.pos.x, this.j.p.z - b.pos.z); this.fovAlvo = 46; b.pose(3); J.som.toca('susto', { vol: 0.9 }); J.motor.chacoalha(0.03, 0.5); this.medoAlvo = 1; await J.dlg.fala('h4_pegou1'); J.som.toca('abraco', { vol: 0.8, tom: 0.7 }); J.motor.irisCor.set('#3a1c0e'); await J.vivo(J.motor.fecha(0.3)); const t = J.salvo.dono(3); t.presas++; J.salvo.grava(); this.fixa = null; this.fovAlvo = 64; this.volta(); await espera(J, 0.5); this.nP = (this.nP || 0) + 1; if (this.nP === 1) await J.dlg.fala('h4_pegou2'); await J.vivo(J.motor.abre(0.35)); J.motor.irisCor.set('#140a18'); }); this.medoAlvo = 0; this.pegando = false; this.tC = 2.5; this.liga();
  }
  volta() { const s = this.seguro; this.j.p.copy(s.p); this.j.yaw = s.yaw; this.j.pit = 0; for (const b of this.ocos) { b.pos.copy(b.casa); b.rota = null; b.pose((Math.random() * 6) | 0); } }
}
