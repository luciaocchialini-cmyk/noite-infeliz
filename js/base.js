// Peças comuns das cenas: câmera de cinema, gente andando, obstáculos e pontos de interação.
import * as THREE from '../vendor/three.module.min.js';
import { fovPara } from './motor.js';
import { V } from './arte/geo.js';
import { tela } from './arte/materiais.js';

const lim = (x, a, b) => Math.min(b, Math.max(a, x)), suave = (k, dt) => 1 - Math.exp(-k * dt);
const _a = V(), _b = V(), _c = V();

export function empurra(p, r, cols) {
  for (let v = 0; v < 2; v++) for (const c of cols) { if (c.off) continue; const nx = lim(p.x, c.x0, c.x1), nz = lim(p.z, c.z0, c.z1), dx = p.x - nx, dz = p.z - nz, d2 = dx * dx + dz * dz; if (d2 >= r * r) continue; if (d2 > 1e-9) { const d = Math.sqrt(d2); p.x = nx + (dx / d) * r; p.z = nz + (dz / d) * r; } else { const e = [p.x - c.x0 + r, c.x1 - p.x + r, p.z - c.z0 + r, c.z1 - p.z + r], i = e.indexOf(Math.min(...e)); if (i === 0) p.x = c.x0 - r; else if (i === 1) p.x = c.x1 + r; else if (i === 2) p.z = c.z0 - r; else p.z = c.z1 + r; } }
}

export class Cena {
  constructor(J, base = 40) { this.J = J; this.cena = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(base, 1, 0.08, 400); this.base = base; this.fovAlvo = base; this.fovAt = base; this.atores = {}; this.bonecos = []; this.movs = []; this.asp = 1.6; this.t = 0; this.de = V(0, 2, 8); this.para = V(0, 1, 0); this._de = this.de.clone(); this._pa = this.para.clone(); this.kCam = 5; this.sobe = 0; this._so = 0; this.respira = 0.012; this.segueCam = null; }
  ajusta(a) { this.asp = a; this.cam.fov = fovPara(a, this.fovAt); }
  get retrato() { return this.asp < 0.9; }
  ator(nome, b) { this.atores[nome] = b; if (!this.bonecos.includes(b)) this.bonecos.push(b); if (b.raiz && !b.raiz.parent) this.cena.add(b.raiz); return b; }
  // câmera: corta na hora ou desliza
  corta(de, para, fov) { this.segueCam = null; this.de.copy(de); this.para.copy(para); this._de.copy(de); this._pa.copy(para); if (fov) this.fovAlvo = this.fovAt = fov; this.cam.fov = fovPara(this.asp, this.fovAt); this._so = this.sobe; this.cam.updateProjectionMatrix(); return this; }
  desliza(de, para, k = 2.2, fov) { this.segueCam = null; this.de.copy(de); this.para.copy(para); this.kCam = k; if (fov) this.fovAlvo = fov; return this; }
  // retrato de quem fala. lado positivo mostra o perfil esquerdo da pessoa
  retrata(b, { dist = 1.5, lado = 0.5, alto = 0.12, baixo = 0.0, corta = true, fov = 32, chega = 0.12 } = {}) {
    const cab = b.cabeca || b.raiz; cab.getWorldPosition(_a); const y = b.rotacaoMundo ? b.rotacaoMundo() : b.raiz.rotation.y, f = this.retrato ? 1.28 : 1; _b.set(Math.sin(y), 0, Math.cos(y)); _c.set(_b.z, 0, -_b.x); const de = V().copy(_a).addScaledVector(_b, dist * f).addScaledVector(_c, lado * f); de.y += alto; const pa = V(_a.x, _a.y - baixo, _a.z); if (corta) { this.corta(de, pa, fov); const d2 = de.clone().lerp(pa, chega); this.desliza(d2, pa, 0.35); } else this.desliza(de, pa, 2.6, fov);
  }
  // conversa a dois: guarda quem está com quem e de que lado fica a câmera
  dupla(com, { lado = V(0, 0, 1), dist = 3.7, y = 0.95, alto = 0.32, fov = 30, sobe, desvio = 0.55 } = {}) { this._dup = { com, lado, dist, y, alto, fov, sobe }; for (const b of [this.atores[this.heroi || 'noel'], this.atores[com]]) if (b?.rosto && b.raiz) b.desvio = desvio ? lado.clone().multiplyScalar(desvio) : null; return this; }
  // enquadra uma área de larg × alt metros, seja qual for o formato da tela. dir aponta do centro para a câmera
  enquadra(centro, larg, alt, dir, { fov = 30, corta = true, k = 0.6 } = {}) { const th = Math.tan((fovPara(this.asp, fov) * Math.PI) / 360), d = Math.max(alt / 2 / th, larg / 2 / (th * this.asp)), de = V().copy(dir).normalize().multiplyScalar(d).add(centro); return corta ? this.corta(de, centro, fov) : this.desliza(de, centro, k, fov); }
  plano(tipo, quem) {
    const d = this._dup; if (!d) return; this.segueCam = null; const eu = this.heroi || 'noel', A = this.atores[eu], B = this.atores[quem === eu ? d.com : quem] || this.atores[d.com], m = this.retrato;
    if (tipo === 'escolha') { const M = V().addVectors(A.raiz.getWorldPosition(_a), B.raiz.getWorldPosition(_b)).multiplyScalar(0.5); M.y = d.y; const D = d.dist * (m ? 1.42 : 1), de = V().copy(M).addScaledVector(d.lado, D); de.y += d.alto; this.corta(de, M, d.fov); this.sobe = this._so = d.sobe ?? (m ? 0.115 : 0.11); this.desliza(de.clone().lerp(M, 0.05), M, 0.3); return; }
    const q = tipo === 'noel' ? A : B, c = { dist: 1.9, lado: 0.85, alto: 0.06, baixo: 0.06, fov: 32, ...(q.closeUp || {}) }; const y = q.rotacaoMundo ? q.rotacaoMundo() : q.raiz.rotation.y, s = Math.cos(y) * d.lado.x - Math.sin(y) * d.lado.z >= 0 ? 1 : -1; this.retrata(q, { ...c, lado: c.lado * s }); this.sobe = this._so = m ? 0.05 : 0.06;
  }
  camera(dt, t) {
    const s = this.segueCam; if (s) { s(dt); } const k = suave(this.kCam, dt); this._de.lerp(this.de, k); this._pa.lerp(this.para, k); this.fovAt += (this.fovAlvo - this.fovAt) * k; this._so += (this.sobe - this._so) * suave(4, dt); const c = this.cam; c.fov = fovPara(this.asp, this.fovAt); c.position.copy(this._de); const r = this.respira * this.J.motor.menosTreme; c.position.x += Math.sin(t * 0.53) * r; c.position.y += Math.sin(t * 0.71 + 1) * r; c.lookAt(this._pa); const so = this._so * (this.retrato ? 1.5 : 1); if (Math.abs(so) > 0.002) { const W = this.J.motor.W, H = this.J.motor.H; c.setViewOffset(W, H, 0, so * H, W, H); } else if (c.view) c.clearViewOffset(); c.updateProjectionMatrix();
  }
  // manda alguém andar por uma lista de pontos
  anda(b, pts, vel = 1.6, { olha = null } = {}) { this.movs = this.movs.filter((m) => m.b !== b || (m.ok(), false)); return this.J.vivo(new Promise((ok) => this.movs.push({ b, pts: pts.map((p) => p.clone()), vel, ok, olha }))); }
  atualiza(dt, t) {
    this.t = t; for (let i = this.movs.length - 1; i >= 0; i--) { const m = this.movs[i], p = m.pts[0]; const dx = p.x - m.b.pos.x, dz = p.z - m.b.pos.z, d = Math.hypot(dx, dz), pas = m.vel * dt * (this.J.motor.turbo ? 40 : 1); if (d <= pas + 0.02) { m.b.pos.x = p.x; m.b.pos.z = p.z; m.pts.shift(); if (!m.pts.length) { m.b.vel = 0; this.movs.splice(i, 1); m.ok(); } } else { m.b.pos.x += (dx / d) * pas; m.b.pos.z += (dz / d) * pas; m.b.vel += (m.vel - m.b.vel) * suave(9, dt); m.b.viraPara(p, dt, 9); this.passada(m.b, dt); } }
    this.logica?.(dt, t); for (const b of this.bonecos) if (b.raiz.visible) b.update(dt); this.camera(dt, t);
  }
  passada(b, dt, som = this.somPasso || 'passo', vol = 0.35) { b._ps = (b._ps || 0) + b.vel * dt; const q = b._passo || 0.62; if (b._ps > q) { b._ps = 0; this.J.som.toca(b.lia ? 'chinelo' : som, { vol: vol * (b.lia ? 0.5 : 1), tom: 0.92 + Math.random() * 0.16 }); } }
  // lugar exato de quem joga, para o Continuar
  rotaLivre() { return this.anda1 ? this.anda1.on : this.j ? this.on && !this.j.dentro : false; }
  rotaLe() { const a = this.anda1, p = a ? a.b.pos : this.j.p; return [p.x, p.z, a ? a.b.raiz.rotation.y : this.j.yaw, ...(this.rotaMais?.le() || [])]; }
  rotaPoe([x, z, y, ...mais]) { const a = this.anda1, p = a ? a.b.pos : this.j.p; p.x = x; p.z = z; if (a) { a.b.raiz.rotation.y = y; const l = this.atores.lia; if (this.cola && l && l !== a.b) { l.pos.set(x + 0.8, 0, z + 0.7); empurra(l.pos, 0.3, a.cols); } if (this.pts?.constructor && this.col) this.livre?.(a.b, true); } else this.j.yaw = y; if (mais.length) this.rotaMais?.poe(mais); }
  sai() { this.J.som.paraLacos(0.4); }
}

// Quem joga andando em terceira pessoa.
export class Andarilho {
  constructor(cena, b, cols, { vel = 2.5, raio = 0.32, corre = 1.55 } = {}) { Object.assign(this, { cena, b, cols, vel, raio, corre }); this.vx = this.vz = 0; this.on = false; this.ang = 0; }
  passo(dt) {
    const e = this.on ? this.cena.J.ent.eixo() : { x: 0, y: 0 }, m = this.vel * (this.cena.J.ent.segura('correr') ? this.corre : 1), s = Math.sin(this.ang), c = Math.cos(this.ang), x = e.x * c - e.y * s, z = -e.y * c - e.x * s, k = suave(10, dt); if (!this.on) { this.vx = this.vz = 0; return; } this.vx += (x * m - this.vx) * k; this.vz += (z * m - this.vz) * k; const p = this.b.pos, ox = p.x, oz = p.z; p.x += this.vx * dt; p.z += this.vz * dt; empurra(p, this.raio, this.cols); const v = Math.hypot(p.x - ox, p.z - oz) / Math.max(dt, 1e-4); this.b.vel += (Math.min(v, 4) - this.b.vel) * suave(14, dt); if (this.b.vel < 0.05) this.b.vel = 0; if (Math.hypot(this.vx, this.vz) > 0.3) { _a.set(p.x + this.vx, 0, p.z + this.vz); this.b.viraPara(_a, dt, 11); } if (this.b.vel > 0.3) this.cena.passada(this.b, dt);
  }
}

// Setinha dourada que pula em cima do que importa.
let _seta; const texSeta = () => (_seta ||= tela(128, 128, (g) => { g.lineJoin = 'round'; g.beginPath(); g.moveTo(24, 40); g.lineTo(104, 40); g.quadraticCurveTo(112, 40, 106, 50); g.lineTo(70, 106); g.quadraticCurveTo(64, 114, 58, 106); g.lineTo(22, 50); g.quadraticCurveTo(16, 40, 24, 40); g.fillStyle = '#ffc24a'; g.fill(); g.lineWidth = 10; g.strokeStyle = '#3a2438'; g.stroke(); g.fillStyle = 'rgba(255,255,255,.6)'; g.fillRect(34, 48, 44, 8); }));
export const chave = (q) => q.chave || `${q.rotulo}@${q.p.x.toFixed(1)},${q.p.z.toFixed(1)}`;
export class Pontos {
  constructor(cena, { setas = true } = {}) { this.cena = cena; this.l = []; this.setas = setas; this.on = true; this.perto = null; }
  poe(o) { const q = { r: 1.1, alto: 1.4, ativo: () => true, seta: true, ...o }; if (q.seta && this.setas) { q.s = new THREE.Sprite(new THREE.SpriteMaterial({ map: texSeta(), transparent: true, depthTest: false, depthWrite: false, fog: false })); q.s.scale.setScalar(q.forte ? 0.42 : 0.28); q.s.renderOrder = 20; this.cena.cena.add(q.s); } this.l.push(q); return q; }
  tira(q) { const i = this.l.indexOf(q); if (i >= 0) this.l.splice(i, 1); if (q?.s) this.cena.cena.remove(q.s); if (this.perto === q) { this.perto = null; this.cena.J.ui.acao(null); } }
  limpa() { for (const q of [...this.l]) this.tira(q); }
  // volta rápida: repete sozinho o que a pessoa já tinha feito
  refaz(pos) { const R = this.cena.J.rota; if (!this.on || this.cena.J.dlg.ocupado) return; for (const q of this.l) { const e = q.ativo() && (!q.semRota || q.rotaMao) && R.vez('p', chave(q)); if (!e) continue; pos.x = e[2]; pos.z = e[3]; this.on = false; this.cena.J.ui.acao(null); this.perto = null; R.consome(); Promise.resolve(q.fn(q)).then(() => (this.on = true)); return; } }
  esconde() { for (const q of this.l) if (q.s) q.s.visible = false; }
  passo(t, pos) {
    const J = this.cena.J; if (J.rota.turbo) return this.refaz(pos); let m = null, md = 1e9; for (const q of this.l) { const at = q.ativo(), d = Math.hypot(q.p.x - pos.x, q.p.z - pos.z); if (q.s) { q.s.visible = at && this.on; const o = q.onde || q.p; q.s.position.set(o.x, (o.y || 0) + q.alto + Math.abs(Math.sin(t * 3.2 + o.x)) * 0.12, o.z); q.s.material.opacity = q.forte ? 1 : lim(1.6 - d * 0.22, 0.25, 0.9); } if (at && d < q.r && d < md) { m = q; md = d; } }
    if (!this.on || J.dlg.ocupado) m = null; if (m !== this.perto) { this.perto = m; J.ui.acao(m ? m.rotulo : null); } if (m && J.ent.apertou('agir')) { J.ent.novo.delete('agir'); if (!m.semRota) J.rota.anota('p', chave(m), +pos.x.toFixed(2), +pos.z.toFixed(2), m.seta === false ? 1 : 0); this.on = false; J.ui.acao(null); this.perto = null; Promise.resolve(m.fn(m)).then(() => (this.on = true)); }
  }
}
