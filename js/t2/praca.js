// A praça da vila como cena de jogo: chegada pelo ar, câmera de passeio e o tal presente azul que ninguém repara.
import * as THREE from '../../vendor/three.module.min.js';
import { V } from '../arte/geo.js';
import { Passeio } from './passeio.js';
import { criaNoel } from '../arte/gente.js';
import { criaComitiva } from '../arte/bichos.js';
import { clima } from '../cenas/noite.js';
import { CURVA } from '../motor.js';
import { criaLia2, Primeiro } from './gente2.js';
import { noitePolar } from './polo.js';
import { Vilarejo } from './vilarejo.js';
import { poeCarona } from './voo2.js';

const lim = (x, a, b) => Math.min(b, Math.max(a, x));
export class Praca extends Passeio {
  constructor(J, { hora = [20, 0], mau = 0, emb = false, base = 34, azul = [-7.35, 0, -6.1, 0.5] } = {}) {
    super(J, base); const s = this.cena; this.nt = noitePolar(s, { mau, sombra: 17 }); this.vila = new Vilarejo({ hora }); s.add(this.vila.g); if (emb) this.vila.embrulha(); this.col = this.vila.col; this.camX = 0; this.foco = V(0, 0, 0); this.nt.segue(this.foco);
    if (azul) { this.azul = new Primeiro({ w: 0.62, h: 0.56 }); this.azul.estado('presente', true); this.azul.raiz.position.set(azul[0], azul[1], azul[2]); this.azul.raiz.rotation.y = azul[3]; this.azul.gorro.visible = false; s.add(this.azul.raiz); }
  }
  // câmera de passeio: do alto, sempre do sul, puxada pelo herói
  livre(b, corta) { this.sobe = 0; this.segueCam = () => { const m = this.retrato, p = b.pos; this.camX = lim(p.x * 0.86, -11.5, 11.5); const z = lim(p.z, -9, 9); this.de.set(this.camX, m ? 6.6 : 5.3, z + (m ? 12.6 : 10.4)); this.para.set(this.camX + (p.x - this.camX) * 0.5, m ? 1.15 : 1.3, z - 1.4); this.kCam = 4.5; this.fovAlvo = 36; }; this.segueCam(); if (corta) { this._de.copy(this.de); this._pa.copy(this.para); this.fovAt = 36; } return this; }
  logica(dt, t) {
    const h = this.J.motor.H; this.anda1?.passo(dt); this.vila.arcoG.visible = !this.anda1?.on; this.com?.update(dt); this.fai.update(dt, h); this.fum.update(dt, h); this.vila.update(dt, t, h); this.nt.update(dt, t, this.cam, h); this.azul?.update(dt); const p = this.anda1?.on ? this.anda1.b.pos : this._pa; if (this.foco.distanceTo(p) > 2.5) { this.foco.set(Math.round(p.x / 2) * 2, 0, Math.round(p.z / 2) * 2); this.nt.segue(this.foco); } if (this.anda1?.on) this.pts.passo(t, this.anda1.b.pos); else this.pts.esconde(); if (this.cola) this.cola(dt, t); this.extra?.(dt, t);
  }
}
export { criaLia2, criaNoel };

// letreiro da temporada: o N de Norte leva um risco e vira M
export const logo2 = () => { const e = document.createElement('div'); e.className = 'cartela meiof'; e.innerHTML = '<h1 class="logo l22" aria-label="Polo Morte"><span>Polo</span><span class="l2"><b>N</b>orte</span><i class="eme">M</i><svg class="risco" viewBox="0 0 120 120" aria-hidden="true"><path d="M8 86L58 22 34 98 92 26 70 104 114 40"/></svg></h1>'; return e; };

// o trenó passa por cima da vila e o nome da temporada aparece
export async function sobrevoo(J) {
  clima(J, { fx: { iris: 0 } }); const c = new Praca(J, { hora: [19, 55], base: 40 }), n = criaNoel(), com = (c.com = criaComitiva({ noel: n, saco: false })), car = poeCarona(com, { fora: true }), g = com.g, m = c.retrato; c.cena.add(g); c.atores.noel = n; c.atores.cleide = com.cleide; c.atores.lia = car.lia; n.humor('feliz'); car.lia.humor('maravilhada'); g.position.set(3, 15, 40); g.rotation.y = Math.PI; await J.entra(c); J.som.musica('vila', { vol: 0.7 }); J.som.laco('guizos', { vol: 0.25 }); J.som.laco('vento', { vol: 0.18 }); c.corta(V(-3, 14.5, 41), V(1.5, 9, 0), 42); c.desliza(V(-6, 10.5, 33), V(0, m ? 10.5 : 7.6, -8), 0.45, m ? 50 : 42); J.motor.abre(1); const A = V(5, 13.5, 38), B = V(7, 12, 6), C = V(-15, 15, -34); let ant = A.clone(); g.position.copy(A);
  const voa = J.motor.anima(7.2, (u) => { const p = V().copy(A).multiplyScalar((1 - u) ** 2).addScaledVector(B, 2 * u * (1 - u)).addScaledVector(C, u * u), d = p.clone().sub(ant); if (d.lengthSq() > 1e-6) g.rotation.set(-Math.atan2(d.y, Math.hypot(d.x, d.z)), Math.atan2(d.x, d.z), Math.sin(u * 3.1) * -0.3, 'YXZ'); ant = p; g.position.copy(p); }, CURVA.linha); await J.vivo(J.espera(1.5)); const e = logo2(); J.ui.el.append(e); J.som.toca('surpresa', { vol: 0.8 }); await J.vivo(J.espera(2.6));
  // a luz falha e alguém corrige a placa com giz de cera
  c.vila.pisca = 1; J.som.toca('luzfalha', { vol: 0.7 }); for (const [q, s] of [[0.3, 0.08], [1, 0.09], [0.25, 0.06]]) { J.motor.fx.expo = q; await J.vivo(J.espera(s)); } J.motor.fx.expo = 0.72; c.nt.aur.userData.u.a.value.set('#b04af0'); e.firstChild.classList.add('v'); J.som.toca('risca', { vol: 0.9 }); J.som.toca('susto', { vol: 0.25, tom: 0.7 }); J.motor.muda({ expo: 0.9, vinh: 0.7 }, 0.6); await J.vivo(J.espera(2.4)); await J.vivo(J.motor.fecha(0.8)); e.remove(); void voa; void THREE;
}
