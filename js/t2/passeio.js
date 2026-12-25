// Cena em que se passeia em terceira pessoa, com a companhia trotando atrás.
import { Cena, Andarilho, Pontos } from '../base.js';
import { Faiscas } from '../arte/materiais.js';

const lim = (x, a, b) => Math.min(b, Math.max(a, x));
export class Passeio extends Cena {
  constructor(J, base = 34) { super(J, base); this.fai = new Faiscas(260); this.cena.add(this.fai.obj); this.fum = new Faiscas(90, { aditivo: false }); this.cena.add(this.fum.obj); this.pts = new Pontos(this); this.col = []; this.vel = 3.3; }
  // a Lia trota atrás do Noel
  segueLia(l, n, { d = 1.25 } = {}) { const rast = []; this.cola = (dt) => { if (!this.anda1?.on) return; const p = n.pos, u = rast.at(-1); if (!u || Math.hypot(p.x - u.x, p.z - u.z) > 0.25) rast.push(p.clone()); while (rast.length > 1) { let c = Math.hypot(p.x - rast.at(-1).x, p.z - rast.at(-1).z); for (let i = rast.length - 1; i > 0; i--) c += rast[i].distanceTo(rast[i - 1]); if (c > d) rast.shift(); else break; } const a = rast[0], D = Math.hypot(a.x - l.pos.x, a.z - l.pos.z), dn = Math.hypot(p.x - l.pos.x, p.z - l.pos.z); if (D > 0.06 && dn > d * 0.8) { const v = lim(D * 3.4, 0.6, 4.6); l.pos.x += ((a.x - l.pos.x) / D) * Math.min(D, v * dt); l.pos.z += ((a.z - l.pos.z) / D) * Math.min(D, v * dt); l.vel += (v - l.vel) * 0.2; l.viraPara(a, dt, 10); this.passada(l, dt); } else { l.vel *= 0.8; if (l.vel < 0.05) l.vel = 0; if (!l.olhar) l.viraPara(p, dt, 3); } }; return this; }
  solta(b, op) { this.anda1 ||= new Andarilho(this, b, this.col, { vel: this.vel, raio: 0.36, ...op }); this.anda1.b = b; this.anda1.on = true; this.J.ent.modo = 'terceira'; this.J.ui.mostraToques('anda'); this.livre(b); }
  prende() { if (this.anda1) { this.anda1.on = false; this.anda1.b.vel = 0; } this.J.ent.modo = 'menu'; this.J.ui.mostraToques(null); this.J.ui.objetivo(null); }
}
