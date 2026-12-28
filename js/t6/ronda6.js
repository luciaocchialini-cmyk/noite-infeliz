// O professor de feitiço na ronda (nunca corre) e o Inspetor Bigode (sempre conta).
import { V } from '../arte/geo.js';
import { ESCADAS6, PASSAGENS, PLANTA6 } from './escola.js';

const lim = (x, a, b) => Math.min(b, Math.max(a, x)), sorte = (l) => l[(Math.random() * l.length) | 0], volta = (a) => Math.atan2(Math.sin(a), Math.cos(a));
export const RONDA6 = {
  0: [[8, 9.6], [13.6, 9.4], [8, 5.6], [12.4, 5.6]],
  1: [[12, 14], [12, 10.4], [9.4, 9], [14.4, 7.2], [6.9, 9.4], [0.9, 12.6], [6.9, 14.8], [6.6, 4.6], [2, 5.4], [19.8, 9], [19.8, 15], [22.8, 12], [18.2, 5.4], [22.4, 5.6]],
  2: [[2, 8.6], [5, 8.8], [9.6, 8.8], [14, 8.4], [18.6, 8.6], [21.6, 8.4], [3.7, 11.2], [7.4, 15.6], [2, 14.4], [4.3, 5.4], [2, 3.6], [6.6, 3.4], [10.4, 5.4], [13.6, 4.6], [17.4, 4.2], [21.8, 4.6]],
  3: [[8.7, 9], [11.6, 7.6], [14.6, 10]],
};
export class Ronda {
  constructor(c, b) { this.c = c; this.b = b; this.estado = 'fora'; this.andar = 2; this.rota = []; this.i = 0; this.visto = this.semVer = this.tRota = this.folga = this.tVela = 0; this.tPensa = 1; this.tFora = 12; this.tFala = 6; this.ult = V(); this.d = 99; this.vezes = 0; }
  get p() { return this.b.pos; }
  get medroso() { return this.c.J.salvo.d.op.medroso; }
  get aqui() { return this.andar === this.c.andar; }
  get perigo() { return this.estado === 'caca' || this.estado === 'ouve'; }
  sala() { return this.c.casa.salas[this.c.casa.onde(this.p.x, this.p.z, this.andar)]; }
  vai(x, z) { const r = this.c.gradeMae(this.andar).caminho(this.p.x, this.p.z, x, z); this.rota = r || []; this.i = 1; return !!r; }
  fim() { return this.i >= this.rota.length; }
  poe(andar, x, z, estado = 'ronda') { this.andar = this.b.andar = andar; this.p.set(x, 0, z); this.rota = []; this.i = 0; this.visto = 0; this.muda(estado); this.b.vel = 0; this.tPensa = 1.2; return this; }
  some() { this.estado = 'fora'; this.b.vis = false; this.c.medoAlvo = 0; this.musica(false); return this; }
  longe(t = 14) { this.estado = 'longe'; this.tFora = t * (this.medroso ? 1.7 : 1); this.b.vis = false; this.b.vel = 0; this.musica(false); return this; }
  muda(e) { this.estado = e; this.b.vis = e !== 'fora' && e !== 'longe'; const b = this.b; b.gesto = e === 'caca' ? 'lanterna' : null; if (b.gesto) { b.maoFixa ||= [V(-0.2, 0.62, 0.2), V(0.12, 0.72, 0.36)]; b.gesto = 'aponta'; } b.humor({ caca: 'sinistra', ouve: 'desconfiada', isca: 'surpresa', procura: 'pensando' }[e] || 'serio'); }
  musica(v) { if (this.tocando === v) return; this.tocando = v; const s = this.c.J.som; if (this.c.semMusica) return; if (v) s.musica('sopro6', { some: 0.5, entra: 0.3, vol: 0.75 }); else s.musica(this.c.fundo, { some: 1.4, entra: 1.4, vol: 0.5 }); }
  fala(id, corta) { return this.c.J.dlg.solta(id, { segue: () => V(this.p.x, 1.8, this.p.z), corta, vol: 1 }); }
  // alguém contou: ele vem ver
  avisa(x, z) { if (this.estado === 'fora' || this.estado === 'caca' || this.preso) return; this.folga = 0; if (this.estado === 'longe' || !this.aqui) { this.andar = this.b.andar = this.c.andar; this.estado = 'longe'; this.b.vis = false; this.tFora = Math.min(this.tFora, 2.4); this.chama = V(x, 0, z); return; } if (this.vai(x, z)) { this.muda('ouve'); this.tPensa = 0; this.ult.set(x, 0, z); } }
  ouve(x, z, raio) { if (!this.aqui || !['ronda', 'procura'].includes(this.estado) || this.folga > 0) return false; if (Math.hypot(x - this.p.x, z - this.p.z) > raio * (this.medroso ? 0.65 : 1) || this.c.seguro(x, z) || !this.vai(x, z)) return false; this.fala('pf_barulho'); this.muda('ouve'); this.tPensa = 0; return true; }
  // o assobio: vai olhar para o lado errado
  isca(x, z) { if (['fora', 'longe'].includes(this.estado) || !this.aqui || !this.vai(x, z)) return false; if (this.estado === 'caca' && this.ve && this.d < 2) return false; this.muda('isca'); this.musica(false); this.visto = 0; this.folga = 2.2; this.tPensa = 0; this.fala('pf_isca', true); return true; }
  persegue() { if (this.estado === 'caca') return; this.muda('caca'); this.semVer = 0; this.tRota = 0; this.vezes = 0; this.musica(true); this.c.J.som.toca('susto', { vol: 0.4 }); this.fala(sorte(['pf_vi', 'pf_vi2']), true); this.c.aoCaca?.(); }
  larga(fala = true) { this.muda('procura'); this.nP = 0; this.tPensa = 1.8; this.visto = 0; this.musica(false); if (fala) this.fala('pf_sumiu', true); }
  proxima(longe) { const j = this.c.j.p, L = (this.c.rondaSo || RONDA6[this.andar] || []), d = (q) => Math.hypot(q[0] - j.x, q[1] - j.z); let M = L.filter((q) => (longe ? d(q) > 8 : Math.hypot(q[0] - this.p.x, q[1] - this.p.z) > 2)); if (!longe && Math.random() < 0.45) M = M.filter((q) => d(q) < 9); const q = sorte(M.length ? M : L); return q && this.vai(q[0] + Math.random() * 0.4 - 0.2, q[1] + Math.random() * 0.4 - 0.2); }
  trocou(de, para, e) {
    if (this.estado === 'fora' || this.preso) return; const L = e.a.andar === de ? e.a : e.b, d = Math.hypot(L.p.x - this.p.x, L.p.z - this.p.z), atras = this.andar === de && this.perigo; if (this.c.soNoAndar && !this.c.soNoAndar.includes(para)) return void this.longe(4); this.longe(0); this.tFora = atras ? d / 2 + 3 : 10 + Math.random() * 8; this.atras = atras; this.porta = e;
  }
  // aparece onde ninguém espera: no caminho, longe do nariz de quem joga
  chega() {
    const c = this.c, a = c.andar, j = c.j.p; if (c.soNoAndar && !c.soNoAndar.includes(a)) { this.tFora = 4; return; } this.andar = a; const f = c.frente; let L = []; if (this.atras && this.porta) { const l = this.porta.a.andar === a ? this.porta.a : this.porta.b; if (Math.hypot(l.p.x - j.x, l.p.z - j.z) > 2.2) L = [[l.p.x, l.p.z, 0]]; else { this.tFora = 1.5; return; } }
    if (!L.length) L = (c.rondaSo || RONDA6[a] || []).map(([x, z]) => { const dx = x - j.x, dz = z - j.z, d = Math.hypot(dx, dz), livre = c.grade.enxerga(j.x, j.z, x, z); return [x, z, d < 5 ? 99 : (livre ? 12 : 0) + Math.abs(d - 9) - (this.adiante ? ((dx * f.x + dz * f.z) / d) * 4 : 0) + Math.random() * 3]; }).filter((q) => q[2] < 90).sort((p, q) => p[2] - q[2]); if (!L.length) { this.tFora = 4; return; }
    const [x, z] = L[0]; this.poe(a, x, z, 'ronda'); this.tPensa = 0.3; this.b.raiz.rotation.y = Math.atan2(j.x - x, j.z - z); c.J.som.toca('sopro4', { vol: 0.5, pos: V(x, 1.5, z), tom: 1.2 }); if (this.chama) { this.vai(this.chama.x, this.chama.z); this.muda('ouve'); this.tPensa = 0; this.chama = null; } else if (this.atras || this.adiante) { this.vai(j.x, j.z); this.muda('ouve'); this.tPensa = 0; } else if (Math.random() < 0.6) this.fala('pf_boa'); this.atras = this.adiante = false;
  }
  olha(j) { const c = this.c, d = this.d, alc = (c.salaJ?.acesa ? 8 : c.luzOn ? 6.8 : 2.7) * (this.medroso ? 0.7 : 1) * (this.estado === 'caca' ? 1.3 : 1); if (d > alc || !c.grade.enxerga(this.p.x, this.p.z, j.p.x, j.p.z)) return false; const a = Math.abs(volta(Math.atan2(j.p.x - this.p.x, j.p.z - this.p.z) - this.b.raiz.rotation.y)); return a < 1.1 || d < 1.1 || this.estado === 'caca'; }
  passo(dt) {
    const c = this.c, J = c.J, j = c.j, b = this.b, p = this.p; if (this.estado === 'fora' || this.preso) { b.vel *= 0.8; return; }
    if (this.estado === 'longe') { c.medoAlvo = 0; if (!c.parada && (this.tFora -= dt) < 0) this.chega(); return; }
    if (!this.aqui) return void this.longe(8); this.folga = Math.max(0, this.folga - dt); const S = this.medroso ? 0.74 : 1, id = c.casa.onde(p.x, p.z, this.andar), sala = c.casa.salas[id], sj = c.seguro(j.p.x, j.p.z), esc = c.dentro; this.d = Math.hypot(j.p.x - p.x, j.p.z - p.z); const ve = !sj && !esc && this.folga <= 0 && this.olha(j); this.ve = ve; let v = 0;
    this.visto = lim(this.visto + dt * (ve ? (this.d < 2.4 ? 3 : 1.25) * (j.corre ? 1.35 : 1) * S : -0.5), 0, 1.2); if (ve && this.visto >= 1 && this.estado !== 'isca') this.persegue(); if (j.corre && j.v > 2.3 && !sj && !c.voando) this.ouve(j.p.x, j.p.z, 5.5);
    // vela acesa não dura perto dele
    if (sala?.acesa && !PLANTA6[id].seg && !c.semSopro) { if ((this.tVela += dt) > 0.9) { this.tVela = 0; sala.luz(0); J.som.toca('sopro4', { vol: 0.9, pos: V(p.x, 1.6, p.z) }); c.fum?.solta(V(p.x, 1.9, p.z), 8, { cor: ['#c8c4e0', '#8a86b0'], vel: 0.6, sobe: 0.6, dur: 1, tam: 0.25, g: 0.2 }); c.aoSopro?.(id); if (this.estado !== 'caca' && Math.random() < 0.4) this.fala(Math.random() < 0.5 ? 'pf_vela' : 'pf_vela2'); } } else this.tVela = 0;
    if (this.estado === 'caca') {
      v = 2.08; if (ve) { this.semVer = 0; this.ult.copy(j.p); } else this.semVer += dt; if ((this.tRota -= dt) < 0) { this.tRota = 0.3; const q = this.semVer < 1 && !sj && !esc ? j.p : this.ult; this.vai(q.x, q.z); }
      if (this.d < 0.9 && ve) return void c.pega(); if (esc && c.viuEntrar && this.d < 1.7) return void c.pega(); if (sj && this.semVer > 0.6) { this.larga(); this.longe(12); return; }
      // sumiu da vista: ele dá um jeito de aparecer na frente
      if (!esc && this.semVer > 2.6 && this.d > 4) { if (this.vezes++ < (this.medroso ? 0 : 1)) { this.adiante = true; this.musica(false); this.estado = 'longe'; b.vis = false; this.tFora = 2; return; } this.larga(); } else if (this.semVer > (esc ? 2.4 : 5) && !(esc && c.viuEntrar)) this.larga();
    } else if (this.estado === 'ouve') { v = 1.7; if (this.fim()) { v = 0; b.raiz.rotation.y += Math.sin(this.tPensa * 2.4) * dt * 1.8; if ((this.tPensa += dt) > 2.8) this.larga(false); } }
    else if (this.estado === 'isca') { v = 1.8; if (this.fim()) { v = 0; b.raiz.rotation.y += Math.sin(this.tPensa * 1.6) * dt; if ((this.tPensa += dt) > (this.medroso ? 8 : 5)) { this.muda('ronda'); this.proxima(true); } } }
    else if (this.estado === 'procura') { v = 1.35; if (this.fim()) { v = 0; b.raiz.rotation.y += Math.sin(this.tPensa * 3) * dt * 1.4; if ((this.tPensa -= dt) < 0) { if (this.nP++ > 1) { this.muda('ronda'); this.folga = 1.5; this.proxima(true); if (esc) c.J.dlg.solta('el_safe'); } else { this.proxima(false); this.tPensa = 1.4; } } } }
    else { v = 1.05; if (this.fim()) { v = 0; b.raiz.rotation.y += Math.sin(b.t * 1.1) * dt * 0.8; if ((this.tPensa -= dt) < 0) { this.tPensa = 0.9 + Math.random() * 1.8; this.nR = (this.nR || 0) + 1; if (this.nR > 4 && this.d > 5 && Math.random() < 0.35) { this.nR = 0; this.longe(9 + Math.random() * 6); return; } this.proxima(this.folga > 0); } } }
    v *= S * (this.k || 1); if (v > 0 && !this.fim()) { const q = this.rota[this.i], ex = q.x - p.x, ez = q.z - p.z, e = Math.hypot(ex, ez), s = v * dt; if (e <= s + 0.03) this.i++; else { p.x += (ex / e) * s; p.z += (ez / e) * s; b.viraPara(q, dt, this.estado === 'caca' ? 9 : 5); } b.vel += (v * 0.45 - b.vel) * Math.min(1, dt * 6); } else b.vel += (0 - b.vel) * Math.min(1, dt * 8);
    b.olha(this.d < 7 && (ve || this.estado === 'caca') ? c.cabJ() : null); this.passada(dt, v); c.medoAlvo = sj ? 0 : lim((this.estado === 'caca' ? 7.5 : 5.5) - this.d, 0, 5) / 5.5;
    if ((this.tFala -= dt) < 0) { this.tFala = this.estado === 'caca' ? 6 : 11 + Math.random() * 8; if (this.estado === 'caca') this.fala(sorte(['pf_calma', 'pf_calma2', 'pf_vi2'])); else if (this.estado === 'ronda' && this.d < 11) this.fala(c.cheiro > 0.35 ? 'pf_cheiro' : 'pf_boa'); }
  }
  passada(dt, v) { this._ps = (this._ps || 0) + (this.fim() ? 0 : v) * dt; if (this._ps > 0.95) { this._ps = 0; this.nC = !this.nC; this.c.J.som.toca('toc', { vol: 0.5, tom: this.nC ? 0.5 : 0.44, pos: this.p, eco: 0.35 }); } }
}
// o gato de boné: dá voltas, olha para a frente e mia quando vê magia
export class Inspetor {
  constructor(c, b, pts) { this.c = c; this.b = b; this.pts = pts; this.k = 0; this.rota = []; this.i = 0; this.t = 0; b.andar ??= c.andar; }
  passo(dt) { const { b, c } = this; if (!b.vis || b.dorme || b.andar !== c.andar) return; if (this.bravo > 0) { this.bravo -= dt; b.vel = 0; return; } if (this.i >= this.rota.length) { b.vel = 0; if ((this.t -= dt) < 0) { this.t = 1.4 + Math.random() * 1.6; this.k = (this.k + 1) % this.pts.length; const q = this.pts[this.k]; this.rota = c.grade.caminho(b.pos.x, b.pos.z, q[0], q[1]) || []; this.i = 1; } return; } const q = this.rota[this.i], x = q.x - b.pos.x, z = q.z - b.pos.z, d = Math.hypot(x, z), v = 0.9; if (d < v * dt + 0.03) this.i++; else { b.pos.x += (x / d) * v * dt; b.pos.z += (z / d) * v * dt; b.viraPara?.(q, dt, 5); b.vel = v; } }
}
void ESCADAS6; void PASSAGENS;
