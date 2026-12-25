// Cena de interior em terceira pessoa: a parede do sul some e a câmera olha para dentro, como numa casa de boneca.
import * as THREE from '../../vendor/three.module.min.js';
import { V } from '../arte/geo.js';
import { Passeio } from './passeio.js';
import { luzDentro } from './salas.js';

const lim = (x, a, b) => Math.min(b, Math.max(a, x));
export class Interna extends Passeio {
  constructor(J, cm, { base = 34, luz = {}, sul = false, alto = 3.0, recuo = 7.4, borda = 3.7, passo = 'madeira' } = {}) { super(J, base); this.cm = cm; this.cena.add(cm.g); this.cena.background = new THREE.Color('#140a18'); cm.lados.s.visible = sul; this.col = cm.col; this.luz = luzDentro(this.cena, luz); Object.assign(this, { alto, recuo, borda, somPasso: passo, vel: 2.9 }); this.luzK = 1; this.falha = 0; this.foco = V(); this.camX = (cm.x0 + cm.x1) / 2; }
  livre(b, corta) { const c = this.cm; this.sobe = 0; this.segueCam = () => { const m = this.retrato, p = b.pos, x = lim(p.x, c.x0 + this.borda * (m ? 0.6 : 1), c.x1 - this.borda * (m ? 0.6 : 1)); this.camX += (x - this.camX) * 0.09; const z = lim(p.z, c.z0 + 3, c.z1); this.de.set(this.camX, this.alto + (m ? 0.5 : 0), z + this.recuo * (m ? 1.22 : 1)); this.para.set(this.camX + (p.x - this.camX) * 0.4, m ? 1.1 : 1.05, z - 1.2); this.kCam = 4.5; this.fovAlvo = 36; }; if (corta) { this.camX = b.pos.x; for (let i = 0; i < 60; i++) this.segueCam(); this._de.copy(this.de); this._pa.copy(this.para); this.fovAt = 36; } else this.segueCam(); return this; }
  logica(dt, t) {
    const h = this.J.motor.H, p = this.anda1?.on ? this.anda1.b.pos : this._pa; this.anda1?.passo(dt); this.cm.update(dt, t, h); this.fai.update(dt, h); this.fum.update(dt, h); this.foco.set(lim(p.x, this.cm.x0 + 2, this.cm.x1 - 2), 0.6, lim(p.z, this.cm.z0 + 2, this.cm.z1 - 1)); this.luz.segue(this.foco); this.luz.forca(this.luzK * (this.falha && Math.sin(t * 31) * Math.sin(t * 7.7) < -0.1 ? 0.25 : 1)); if (this.anda1?.on) this.pts.passo(t, this.anda1.b.pos); else this.pts.esconde(); if (this.cola) this.cola(dt, t); this.extra?.(dt, t);
  }
}
