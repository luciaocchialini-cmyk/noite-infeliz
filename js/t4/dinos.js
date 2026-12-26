// Os dinossauros da temporada 4, o Primeiro de Abril e o Meteoro. Todos com rosto que fala.
import * as THREE from '../../vendor/three.module.min.js';
import { V, Kit, Mangueira, laco, estica, estrela2d, coracao2d, sorteio } from '../arte/geo.js';
import { MAT, malha, contorna, halo } from '../arte/materiais.js';
import { criaPessoa, Rosto, HUMOR, gorro, sapato } from '../arte/gente.js';

const T = Math.PI / 2, lim = (x, a, b) => Math.min(b, Math.max(a, x)), suave = (k, dt) => 1 - Math.exp(-k * dt), mix = (a, b, t) => a + (b - a) * t;
const BX = V(0, -1, 0), _q = new THREE.Quaternion(), _e = new THREE.Euler();

// pata com três dedos e unhas; redonda para quem anda em quatro
const pata3 = (cor, unha, r = 0.1) => (k) => { k.esf(1, cor, { p: [0, r * 0.6, r * 0.2], s: [r * 1.05, r * 0.75, r * 1.2] }); for (const s of [-1, 0, 1]) { k.esf(1, cor, { p: [s * r * 0.8, r * 0.38, r * 1.35], s: [r * 0.42, r * 0.38, r * 0.75], r: [0, s * 0.35, 0] }); k.add(new THREE.ConeGeometry(r * 0.24, r * 0.6, 8), unha, { p: [s * r * 1.02, r * 0.3, r * 2.1], r: [T, 0, -s * 0.35] }); } };
const pataR = (cor, unha, r = 0.13) => (k) => { k.cil(r * 0.92, r * 1.12, r * 1.3, cor, { p: [0, r * 0.62, 0], lados: 18 }); for (const s of [-1, 0, 1]) k.esf(1, unha, { p: [s * r * 0.62, r * 0.24, r * (1.02 - Math.abs(s) * 0.2)], s: [r * 0.3, r * 0.28, r * 0.24], lod: 1 }); };
const manchas = (K, cor, [cx, cy, cz], [a, b, c], n, sem, tam = 0.06) => { const r = sorteio(sem); for (let i = 0; i < n; i++) { const u = r.entre(-1.2, 1.2), w = r.entre(-0.8, 0.8), x = Math.sin(u) * Math.cos(w), y = Math.cos(u) * Math.cos(w), z = Math.sin(w), q = tam * r.entre(0.6, 1.3); K.esf(1, cor, { p: [cx + x * a * 0.97, cy + y * b * 0.97, cz + z * c * 0.97], s: [q, q * 0.45, q * 1.2], r: [w, 0, -u], lod: 1, grad: 0 }); } };

export class Dino {
  // d: medidas em unidades locais; o tamanho de verdade vem de `esc`
  constructor(d) {
    this.d = d; this.raiz = new THREE.Group(); this.corpo = new THREE.Group(); this.raiz.add(this.corpo); this.raiz.scale.setScalar(d.esc || 1); this.t = Math.random() * 9; this.fase = Math.random() * 6; this.vel = 0; this.pulo = 0; this.vPulo = 0; this.sent = 0; this.sentK = 0; this.treme = 0; this.olhar = null; this.gesto = null; this.contorno = d.contorno ?? 0.012; this._passo = 1.1 * (d.esc || 1);
    const mal = (k, pai) => { const m = malha(k, { contorno: this.contorno }); pai.add(m); return m; }, man = (r0, r1, cor, pai) => { const m = new Mangueira(r0, r1, cor, MAT.base, 10, 12); contorna(m.malha, this.contorno); m.malha.frustumCulled = false; pai.add(m.malha); return m; };
    const K = new Kit(); d.tronco(K); this.tronco = mal(K, this.corpo); this.cabeca = new THREE.Group(); this.cabeca.position.set(...d.cab.p); this.corpo.add(this.cabeca); const C = new Kit(); d.cabeca(C); this.cab = mal(C, this.cabeca); this.cab.receiveShadow = false;
    this.rosto = new Rosto(d.cab.r, d.rosto); this.cabeca.add(this.rosto.g); this.pesc = man(d.pesc.r[0], d.pesc.r[1], d.cor, this.corpo); this.rabo = man(d.rabo.r[0], d.rabo.r[1], d.cor, this.corpo);
    if (d.pontaRabo) { const k = new Kit(); d.pontaRabo(k); this.pontaR = new THREE.Group(); this.corpo.add(this.pontaR); mal(k, this.pontaR); }
    this.pernas = d.pernas.map(([x, y, z, tr]) => { const m = man(d.rPerna[0], d.rPerna[1], d.corPerna || d.cor, this.raiz), k = new Kit(), g = new THREE.Group(); d.pe(k); mal(k, g); this.raiz.add(g); return { m, g, x, y, z, tr }; });
    this.bracos = (d.bracos || []).map(([x, y, z], i) => { const g = new THREE.Group(); g.position.set(x, y, z); const k = new Kit(); d.braco(k, i ? 1 : -1); mal(k, g); this.corpo.add(g); return g; });
    this._a = V(); this._b = V(); this._c = V(); this._w = V(); this.humor(d.humor || 'neutro'); this.update(0.016);
  }
  get pos() { return this.raiz.position; }
  humor(n) { this.rosto.humor(n); this.humorAtual = n; return this; }
  olha(a) { this.olhar = a; return this; }
  salta(v = 2) { if (this.pulo <= 0.001) this.vPulo = v; }
  rotacaoMundo() { this.raiz.getWorldQuaternion(_q); _e.setFromQuaternion(_q, 'YXZ'); return _e.y; }
  viraPara(p, dt, k = 6) { const a = Math.atan2(p.x - this.pos.x, p.z - this.pos.z), d = Math.atan2(Math.sin(a - this.raiz.rotation.y), Math.cos(a - this.raiz.rotation.y)); this.raiz.rotation.y += d * suave(k, dt); return Math.abs(d); }
  detalhe(on) { this.raiz.traverse((o) => { if (o.userData.contorno) o.visible = on; }); }
  update(dt) {
    dt = Math.min(dt, 0.05); this.t += dt; const d = this.d, t = this.t, E = d.esc || 1, H = HUMOR[this.humorAtual] || HUMOR.neutro, an = lim(this.vel / ((d.passoV || 1.5) * E), 0, 1.7), quatro = d.pernas.length > 2; this.fase += (this.vel / E) * dt * (d.cad || 4.4); const f = this.fase, fala = this.rosto.fala;
    this.vPulo -= 9 * dt; this.pulo = Math.max(0, this.pulo + this.vPulo * dt); if (!this.pulo) this.vPulo = Math.max(0, this.vPulo); this.sentK += ((this.sent ? 1 : 0) - this.sentK) * suave(6, dt); const S = this.sentK, resp = Math.sin(t * 1.8) * 0.01;
    const co = this.corpo; co.position.set(this.treme ? (Math.random() - 0.5) * 0.03 * this.treme : 0, resp + Math.abs(Math.cos(f)) * 0.05 * an + this.pulo - S * (d.senta ?? 0.4), 0); co.rotation.set((quatro ? Math.sin(f * 2) * 0.03 * an : 0.05 * an - S * 0.24 + (this.inclina || 0)), 0, Math.sin(f) * (quatro ? 0.04 : 0.07) * an); const am = 1 + resp * 1.4; co.scale.set(1 / Math.sqrt(am), am, 1);
    // cabeça
    let ya = 0, pi = 0; if (this.olhar) { const p = this.olhar.isObject3D ? this.olhar.getWorldPosition(this._w) : this._w.copy(this.olhar); if (this.desvio) p.add(this.desvio); this.cabeca.getWorldPosition(this._a); this._b.subVectors(p, this._a); const q = Math.atan2(this._b.x, this._b.z) - this.rotacaoMundo(); ya = Math.atan2(Math.sin(q), Math.cos(q)); pi = Math.atan2(this._b.y, Math.hypot(this._b.x, this._b.z)); if (Math.abs(ya) > 2.3) ya = 0; }
    const ch = this.cabeca, k = suave(5, dt), baixa = d.abaixa ?? 0.12; ch.rotation.y = mix(ch.rotation.y, lim(ya, -0.9, 0.9) * 0.8, k); ch.rotation.x = mix(ch.rotation.x, lim(-pi, -0.6, 0.75) * 0.8 + (H.olho ? -H.olho[1] * 0.25 : 0) + (this.cabX || 0) - fala * 0.06 * (this.rosto.falando ? 1 : 0), k); ch.rotation.z = mix(ch.rotation.z, (H.as || 0) * 0.2 + Math.sin(t * 0.8) * 0.02, k);
    ch.position.set(d.cab.p[0] + Math.sin(ch.rotation.y) * baixa, d.cab.p[1] - Math.max(0, ch.rotation.x) * baixa + Math.sin(f * 2) * 0.02 * an + (this.cabY || 0), d.cab.p[2] + (Math.cos(ch.rotation.y) - 1) * baixa); this.rosto.lookA[0] = this.olhar ? lim((ya - ch.rotation.y) * 1.6, -1, 1) : 0; this.rosto.lookA[1] = this.olhar ? lim((pi + ch.rotation.x) * 1.4, -1, 1) : 0; this.rosto.update(dt, t);
    this.pesc.liga(this._a.set(...d.pesc.p), this._b.copy(ch.position).add(this._w.set(0, d.pesc.enc ?? -0.06, d.pesc.encZ ?? -0.08).applyEuler(ch.rotation)), this._c.set(...(d.pesc.dob || [0, 0.02, -0.06])));
    // rabo balança; bate no chão quando está bravo
    const bal = Math.sin(t * (H.sobR > 0.3 ? 5 : 1.7) + f * 0.5) * (0.16 + an * 0.1 + (this.humorAtual === 'feliz' || this.humorAtual === 'maravilhada' ? 0.16 : 0)), R = d.rabo; this._a.set(...R.p); this._b.set(bal * R.l, R.y + Math.sin(t * 1.1) * 0.04 - S * 0.1, R.p[2] - R.l); this.rabo.liga(this._a, this._b, this._c.set(-bal * 0.5, R.dob ?? -0.1, 0)); if (this.pontaR) { this.pontaR.position.copy(this._b); this.pontaR.rotation.set(0, -Math.atan2(bal * R.l, R.l) * 1.6, 0); }
    // pernas
    co.updateMatrix(); this.pernas.forEach((p, i) => { const s = Math.sign(p.x), ph = f + (quatro ? (p.tr ? 1.7 : 0) : 0) + (s > 0 ? Math.PI : 0), pas = (d.passo || 0.28) * an; let z = p.z + (d.peZ || 0) * (p.tr ? 1 : 1) + Math.sin(ph) * pas, y = Math.max(0, Math.cos(ph)) * 0.16 * an + this.pulo * 0.8, x = p.x * (d.abre || 1.12), rx = Math.max(0, Math.cos(ph)) * 0.4 * an; if (S > 0.01 && !quatro) { z = mix(z, p.z + 0.42, S); x *= 1 + S * 0.25; rx -= S * 0.5; y += S * 0.05; } p.g.position.set(x, y, z); p.g.rotation.set(rx, s * 0.12, 0); this._a.set(p.x, p.y, p.z).applyMatrix4(co.matrix); this._b.set(x, y + (d.tornoz || 0.1), z - 0.01); p.m.liga(this._a, this._b, this._c.set(s * 0.02, 0, quatro ? (p.tr ? -0.05 : 0.04) : 0.1)); });
    // braços pequenos com opinião própria
    const g = this.gesto || H.g; this.bracos.forEach((b, i) => { const s = i ? 1 : -1, ag = this.rosto.falando ? 1 : 0.25; let rx = 0.25 + Math.sin(t * 2.3 + i) * 0.08, rz = 0; if (g === 'cima' || g === 'choque') { rx = -1.1 + Math.sin(t * 8 + i * 2) * 0.2; rz = s * 0.3; } else if (g === 'preces') { rx = -0.1; rz = -s * 0.5; } else if (g === 'punhos' || g === 'garras') { rx = -0.5 + Math.sin(t * 11 + i * 3) * 0.3; } else if (g === 'explica') rx = -0.3 + Math.sin(t * 5 + i * 1.7) * 0.35 * ag; else if (g === 'tchau') { rx = i ? -1.4 : 0.2; rz = i ? 0.3 + Math.sin(t * 9) * 0.35 : 0; } else if (g === 'puxa') { rx = -0.7 + Math.sin(t * 13) * 0.25; rz = -s * 0.35; } b.rotation.x = mix(b.rotation.x, rx, suave(12, dt)); b.rotation.z = mix(b.rotation.z, rz, suave(12, dt)); });
    this.cada?.(dt, t);
  }
}

// cabeça de réptil: crânio, focinho e boca comprida
const focinho = (C, cor, clara, R, F, { nar = 0.05, narC = '#2a2a1a' } = {}) => { C.esf(1, cor, { s: R, lod: 3 }); C.esf(1, cor, { p: F.p, s: F.r, lod: 3 }); C.esf(1, clara, { p: [0, F.p[1] - F.r[1] * 0.42, F.p[2] - 0.01], s: [F.r[0] * 0.95, F.r[1] * 0.72, F.r[2] * 0.96], lod: 3 }); for (const s of [-1, 1]) C.esf(1, narC, { p: [s * nar, F.p[1] + F.r[1] * 0.62, F.p[2] + F.r[2] * 0.74], s: [0.016, 0.02, 0.014], r: [0, s * 0.5, 0], lod: 1 }); };
const boca = (F, o) => ({ em: F.p, a: F.r[0], b: F.r[1], c: F.r[2] + 0.004, traco: 0.006, eps: 0.004, ...o });

export function criaRex() {
  const cor = '#6fae4a', esc = '#4a8a3a', cl = '#e6dfa0', F = { p: [0, -0.115, 0.23], r: [0.225, 0.15, 0.24] }, R = [0.26, 0.235, 0.24];
  const b = new Dino({ esc: 2.35, cor, contorno: 0.011, humor: 'triste', cad: 3.6, passoV: 1.3, passo: 0.3, senta: 0.46,
    tronco: (K) => { K.esf(1, cor, { p: [0, 0.98, 0.02], s: [0.36, 0.42, 0.42], r: [0.35, 0, 0], lod: 3, grad: 0.3 }); K.esf(1, cl, { p: [0, 0.94, 0.12], s: [0.29, 0.36, 0.36], r: [0.35, 0, 0], lod: 3 }); for (let i = 0; i < 5; i++) K.tubo([[-0.17, 0.72 + i * 0.12, 0.445 + Math.sin(i * 0.9) * 0.02], [0, 0.7 + i * 0.12, 0.485 + Math.sin(i * 0.9) * 0.015], [0.17, 0.72 + i * 0.12, 0.445 + Math.sin(i * 0.9) * 0.02]], 0.007, '#c9bd78', { lados: 5, passos: 6 }); for (const s of [-1, 1]) K.esf(1, cor, { p: [s * 0.25, 0.8, -0.06], s: [0.18, 0.25, 0.24], lod: 3 }); manchas(K, esc, [0, 0.98, 0.0], [0.36, 0.42, 0.42], 16, 5, 0.075); for (let i = 0; i < 5; i++) K.add(new THREE.ConeGeometry(0.06, 0.13, 5), '#e88a3a', { p: [0, 1.36 - i * 0.125 - i * i * 0.012, -0.2 - i * 0.08], r: [-0.7 - i * 0.12, 0, 0], s: [0.55, 1, 1] }); },
    cab: { p: [0, 1.62, 0.34], r: R }, cabeca: (C) => { focinho(C, cor, cl, R, F, { nar: 0.075 }); for (const s of [-1, 1]) { C.esf(1, esc, { p: [s * 0.13, 0.17, 0.12], s: [0.09, 0.04, 0.09], r: [0.2, 0, -s * 0.3] }); C.esf(1, '#e79a7a', { p: [s * 0.2, -0.06, 0.2], s: [0.03, 0.03, 0.04], lod: 1 }); } for (const [x, y, z] of [[-0.12, 0.17, -0.12], [0.1, 0.2, -0.08], [0.0, 0.21, -0.14], [0.17, 0.1, -0.13], [-0.19, 0.06, -0.1]]) C.esf(1, esc, { p: [x, y, z], s: [0.045, 0.02, 0.05], lod: 1, grad: 0 }); },
    rosto: { pele: cor, palpebra: '#5a9a40', iris: '#c8721a', olho: { x: 0.115, y: 0.105, rx: 0.07, ry: 0.084, rz: 0.055, iris: 0.56, fundo: 0.2 }, sobr: { cor: '#3a6a2c', w: 0.06, e: 0.017, x: 0.118, y: 0.215, sai: 1.6 }, boca: boca(F, { y: -0.02, w: 0.19, h: 0.13, labio: '#3f6a30' }) },
    pesc: { p: [0, 1.2, 0.08], r: [0.25, 0.18], dob: [0, 0.04, -0.05] }, rabo: { p: [0, 0.86, -0.24], r: [0.26, 0.04], l: 0.95, y: 0.5, dob: -0.12 },
    pernas: [[-0.24, 0.72, -0.04], [0.24, 0.72, -0.04]], rPerna: [0.17, 0.09], pe: pata3(cor, '#fff3d8', 0.115), tornoz: 0.12,
    bracos: [[-0.24, 1.13, 0.36], [0.24, 1.13, 0.36]], braco: (k, s) => { k.tubo([[0, 0, 0], [s * 0.03, -0.09, 0.07], [0, -0.07, 0.17]], (t) => 0.045 - t * 0.012, cor, { lados: 8 }); for (const q of [-1, 1]) k.tubo([[0, -0.07, 0.16], [q * 0.025, -0.08, 0.2]], 0.014, cor, { lados: 6 }); for (const q of [-1, 1]) k.add(new THREE.ConeGeometry(0.011, 0.03, 6), '#fff3d8', { p: [q * 0.03, -0.085, 0.215], r: [T, 0, 0] }); } });
  // gorro perdido de um duende e o cachecol que vira presente
  const g = new Kit(); gorro(g, 0.15); b.gorro = new THREE.Group(); b.gorro.add(malha(g, { contorno: 0.009 })); b.gorro.position.set(0.05, 0.2, -0.03); b.gorro.rotation.z = -0.22; b.cabeca.add(b.gorro);
  const c = new Kit(); c.anel(0.235, 0.06, '#d8322f', { r: [T - 0.5, 0, 0], a: 10, b: 30 }); for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.283; c.esf(0.035, '#fff3df', { p: [Math.cos(a) * 0.27, Math.sin(a) * 0.13, Math.sin(a) * 0.24], lod: 1 }); } c.tubo([[0.12, -0.12, 0.24], [0.15, -0.3, 0.33], [0.13, -0.46, 0.33]], 0.05, '#d8322f', { lados: 8 }); c.cx(0.11, 0.05, 0.08, '#fff3df', { p: [0.13, -0.46, 0.33], raio: 0.02 }); b.cachecol = malha(c, { contorno: 0.01 }); b.cachecol.position.set(0, 1.36, 0.2); b.cachecol.visible = false; b.corpo.add(b.cachecol);
  b.closeUp = { dist: 4.6, lado: 1.7, alto: -0.2, baixo: 0.35 }; b.peso = 1; return b;
}

export function criaRaptor(i = 0) {
  const cor = ['#5a4a86', '#466a86', '#7a4a6e'][i % 3], cl = '#d9cbe0', esc = ['#3a2e5e', '#2c4860', '#542f4c'][i % 3], cr = ['#ff5a7a', '#ffb02e', '#5ae0c0'][i % 3], F = { p: [0, -0.07, 0.19], r: [0.115, 0.085, 0.22] }, R = [0.16, 0.145, 0.17];
  const b = new Dino({ esc: 1.18, cor, contorno: 0.009, humor: 'sinistra', cad: 5.4, passoV: 1.7, passo: 0.34, senta: 0.3,
    tronco: (K) => { K.esf(1, cor, { p: [0, 0.76, 0], s: [0.17, 0.2, 0.33], r: [-0.25, 0, 0], lod: 3 }); K.esf(1, cl, { p: [0, 0.73, 0.07], s: [0.13, 0.17, 0.28], r: [-0.25, 0, 0], lod: 2 }); for (const s of [-1, 1]) K.esf(1, cor, { p: [s * 0.12, 0.66, -0.12], s: [0.1, 0.16, 0.15] }); for (let q = 0; q < 6; q++) K.esf(1, esc, { p: [0, 0.94 - q * q * 0.009, 0.16 - q * 0.09], s: [0.13 - q * 0.008, 0.02, 0.022], r: [-0.2, 0, 0], lod: 1 }); },
    cab: { p: [0, 1.22, 0.36], r: R }, cabeca: (C) => { focinho(C, cor, cl, R, F, { nar: 0.035 }); for (let q = 0; q < 5; q++) C.tubo([[0, 0.12 - q * 0.025, -0.04 - q * 0.03], [(q % 2 ? 1 : -1) * 0.03, 0.27 - q * 0.05, -0.12 - q * 0.05], [(q % 2 ? 1 : -1) * 0.05, 0.34 - q * 0.07, -0.24 - q * 0.04]], (t) => 0.026 * Math.sin(0.35 + t * 2.6) + 0.004, q % 2 ? cr : esc, { lados: 7, passos: 8 }); },
    rosto: { pele: cor, palpebra: esc, esclera: '#ffeaa0', iris: '#d84a1a', olho: { x: 0.08, y: 0.062, rx: 0.052, ry: 0.056, rz: 0.042, iris: 0.6, fundo: 0.25 }, sobr: { cor: esc, w: 0.045, e: 0.014, x: 0.078, y: 0.112 }, boca: boca(F, { y: -0.01, w: 0.1, h: 0.085, labio: '#33254a' }) },
    pesc: { p: [0, 0.86, 0.2], r: [0.115, 0.085], dob: [0, -0.02, 0.05] }, rabo: { p: [0, 0.74, -0.26], r: [0.12, 0.022], l: 0.95, y: 0.86, dob: -0.05 }, pontaRabo: (k) => { for (const q of [-1, 0, 1]) k.esf(1, q ? esc : cr, { p: [q * 0.05, 0, -0.06], s: [0.035, 0.014, 0.15], r: [0, -q * 0.35, 0] }); },
    pernas: [[-0.13, 0.62, -0.1], [0.13, 0.62, -0.1]], peZ: 0.12, rPerna: [0.09, 0.042], pe: pata3(cor, '#2a1c30', 0.062), tornoz: 0.07,
    bracos: [[-0.13, 0.78, 0.26], [0.13, 0.78, 0.26]], braco: (k, s) => { k.tubo([[0, 0, 0], [s * 0.06, -0.12, 0.0], [s * 0.04, -0.12, 0.15]], (t) => 0.036 - t * 0.012, cor, { lados: 8 }); for (let q = 0; q < 4; q++) k.esf(1, q % 2 ? cr : esc, { p: [s * 0.075, -0.16 - (q % 2) * 0.02, 0.0 + q * 0.035], s: [0.014, 0.075, 0.024], r: [0.6, 0, s * 0.2], lod: 1 }); for (const q of [-1, 0, 1]) k.add(new THREE.ConeGeometry(0.01, 0.06, 6), '#2a1c30', { p: [s * 0.04 + q * 0.018, -0.13, 0.18], r: [T + 0.5, 0, 0] }); } });
  b.closeUp = { dist: 2.0, lado: 0.8, alto: 0.05, baixo: 0.08 }; return b;
}

export function criaPipoca() {
  const cor = '#ffb648', esc = '#ec8a2a', cl = '#fff0c4', F = { p: [0, -0.07, 0.15], r: [0.165, 0.115, 0.15] }, R = [0.235, 0.215, 0.21];
  const b = new Dino({ esc: 0.78, cor, contorno: 0.012, humor: 'fofa', cad: 7, passoV: 1.4, passo: 0.17, senta: 0.17, abaixa: 0.06,
    tronco: (K) => { K.esf(1, cor, { p: [0, 0.4, 0], s: [0.19, 0.22, 0.2], lod: 3 }); K.esf(1, cl, { p: [0, 0.385, 0.055], s: [0.15, 0.185, 0.165], lod: 3 }); for (let i = 0; i < 3; i++) K.esf(1, esc, { p: [0, 0.56 - i * 0.1, -0.13 - i * 0.045], s: [0.03, 0.05, 0.05] }); },
    cab: { p: [0, 0.79, 0.06], r: R }, cabeca: (C) => { focinho(C, cor, cl, R, F, { nar: 0.04, narC: '#a8551a' }); for (const s of [-1, 1]) C.esf(1, '#ff8a6a', { p: [s * 0.165, -0.045, 0.13], s: [0.032, 0.024, 0.022], lod: 1 }); // casca do ovo na cabeça
      const n = 14, P = []; for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI * 2; P.push(a); } C.add(new THREE.SphereGeometry(0.235, 26, 10, 0, Math.PI * 2, 0, 1.15), '#fff6e4', { p: [0, 0.03, -0.015], r: [-0.12, 0, 0.06], grad: 0.1 }); for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.283; C.add(new THREE.ConeGeometry(0.058, 0.075, 4), '#fff6e4', { p: [Math.cos(a) * 0.212, 0.105 + Math.sin(a) * 0.02, Math.sin(a) * 0.212 - 0.012], r: [Math.PI, a, 0], s: [1, 1, 0.55], grad: 0.1 }); } for (const [x, y, z] of [[0.08, 0.23, 0.08], [-0.1, 0.21, 0.09], [0.02, 0.26, -0.03]]) C.esf(1, '#e8a860', { p: [x, y, z], s: [0.03, 0.012, 0.03], r: [z * 3, 0, -x * 4], lod: 1, grad: 0 }); },
    rosto: { pele: cor, palpebra: '#f0a038', iris: '#7a3a12', cilios: null, olho: { x: 0.095, y: 0.012, rx: 0.066, ry: 0.08, rz: 0.045, iris: 0.66 }, sobr: { cor: '#c8701a', w: 0.036, e: 0.012, x: 0.095, y: 0.112 }, boca: boca(F, { y: -0.015, w: 0.085, h: 0.09, labio: '#b8641e', dentes: true, falha: 1 }) },
    pesc: { p: [0, 0.52, 0.02], r: [0.14, 0.13] }, rabo: { p: [0, 0.34, -0.12], r: [0.115, 0.03], l: 0.34, y: 0.2, dob: -0.04 },
    pernas: [[-0.1, 0.28, 0], [0.1, 0.28, 0]], rPerna: [0.085, 0.06], pe: pata3(cor, '#fff3d8', 0.066), tornoz: 0.07,
    bracos: [[-0.15, 0.46, 0.12], [0.15, 0.46, 0.12]], braco: (k, s) => { k.tubo([[0, 0, 0], [s * 0.04, -0.05, 0.04], [s * 0.02, -0.04, 0.1]], 0.026, cor, { lados: 7 }); k.esf(0.028, cor, { p: [s * 0.02, -0.04, 0.11], lod: 1 }); } });
  b.closeUp = { dist: 1.55, lado: 0.6, alto: 0.1, baixo: 0.02 }; return b;
}

export function criaTrice({ vo = true, cor = '#a78ad0', esc = 1.55 } = {}) {
  const e2 = '#8268b4', cl = '#efe2f4', F = { p: [0, -0.09, 0.2], r: [0.155, 0.13, 0.19] }, R = [0.23, 0.21, 0.22], LA = ['#e2607e', '#ffd45e', '#4fc0b0', '#f4f0ff'];
  const b = new Dino({ esc, cor, contorno: 0.011, humor: 'desconfiada', cad: 4.6, passoV: 1.2, passo: 0.2, abre: 1.05,
    tronco: (K) => { K.esf(1, cor, { p: [0, 0.68, -0.06], s: [0.38, 0.38, 0.56], lod: 3, grad: 0.3 }); K.esf(1, cl, { p: [0, 0.6, -0.02], s: [0.32, 0.32, 0.5], lod: 3 }); manchas(K, e2, [0, 0.68, -0.06], [0.38, 0.38, 0.56], 14, 9, 0.07); if (vo) { // xale de crochê com franja
        for (let j = 0; j < 5; j++) { const z = 0.22 - j * 0.1, w = Math.sqrt(1 - ((z + 0.06) / 0.56) ** 2); K.anel(0.4 * w, 0.055, LA[j % 4], { p: [0, 0.68, z], a: 8, b: 26, arco: Math.PI * 0.94, r: [0, 0, Math.PI * 0.03], s: [1, 0.99, 1] }); for (const s of [-1, 1]) for (let q = 0; q < 2; q++) K.tubo([[s * 0.41 * w, 0.7, z - 0.025 + q * 0.05], [s * 0.43 * w, 0.57, z - 0.025 + q * 0.05]], 0.012, LA[j % 4], { lados: 5, passos: 2 }); } } },
    cab: { p: [0, 0.94, 0.72], r: R }, cabeca: (C) => { // babado, bico e três chifres
      C.esf(1, e2, { p: [0, 0.14, -0.13], s: [0.44, 0.4, 0.07], r: [-0.35, 0, 0], lod: 3 }); C.esf(1, '#f0b8d0', { p: [0, 0.13, -0.09], s: [0.35, 0.31, 0.06], r: [-0.35, 0, 0], lod: 3 }); for (let i = 0; i < 13; i++) { const a = -0.45 + (i / 12) * (Math.PI + 0.9); C.esf(1, '#fff3dc', { p: [Math.cos(a) * 0.43, 0.14 + Math.sin(a) * 0.37, -0.13 - Math.sin(a) * 0.13], s: [0.05, 0.05, 0.035], lod: 1 }); } focinho(C, cor, cl, R, F, { nar: 0.05, narC: '#4a3568' }); C.esf(1, '#ffdf9a', { p: [0, -0.085, 0.385], s: [0.075, 0.075, 0.05] });
      const ch = '#fff3dc'; for (const s of [-1, 1]) C.tubo([[s * 0.13, 0.16, 0.05], [s * 0.19, 0.34, 0.12], [s * 0.18, 0.5, 0.24]], (t) => 0.05 * (1 - t * 0.85) + 0.004, ch, { lados: 10, passos: 10 }); C.tubo([[0, 0.02, 0.34], [0, 0.1, 0.4], [0, 0.18, 0.43]], (t) => 0.042 * (1 - t * 0.85) + 0.004, ch, { lados: 9, passos: 6 }); for (const s of [-1, 1]) C.esf(1, '#f08aa8', { p: [s * 0.175, -0.05, 0.13], s: [0.032, 0.024, 0.026], lod: 1 });
      if (vo) { // tricô pendurado entre os chifres e óculos de vó
        for (let j = 0; j < 4; j++) C.tubo([[-0.17, 0.4 - j * 0.035, 0.17], [0, 0.35 - j * 0.035, 0.21], [0.17, 0.4 - j * 0.035, 0.17]], 0.021, LA[j], { lados: 7, passos: 10 }); C.esf(0.075, '#e2607e', { p: [0.27, 0.2, 0.1] }); for (let j = 0; j < 3; j++) C.anel(0.072, 0.009, '#ff9ab0', { p: [0.27, 0.2, 0.1], r: [j * 1.1, j * 0.8, 0], a: 5, b: 16 }); C.tubo([[0.17, 0.36, 0.17], [0.24, 0.3, 0.14], [0.27, 0.25, 0.11]], 0.008, '#e2607e', { lados: 5, passos: 6 });
        for (const s of [-1, 1]) C.anel(0.075, 0.009, '#3a2a5a', { p: [s * 0.1, 0.02, 0.245], r: [0.1, s * 0.3, 0], a: 6, b: 24 }); C.tubo([[-0.028, 0.025, 0.262], [0.028, 0.025, 0.262]], 0.008, '#3a2a5a', { lados: 5, passos: 2 }); } },
    rosto: { pele: cor, palpebra: e2, iris: '#3a6a8a', cilios: vo ? '#3a2a5a' : null, olho: { x: 0.1, y: 0.035, rx: 0.056, ry: 0.064, rz: 0.038, iris: 0.6 }, sobr: { cor: vo ? '#f4f0ff' : e2, w: 0.045, e: 0.014, x: 0.1, y: 0.135 }, boca: boca(F, { y: -0.045, w: 0.1, h: 0.09, labio: '#5a4080', dentes: false }) },
    pesc: { p: [0, 0.74, 0.28], r: [0.26, 0.19] }, rabo: { p: [0, 0.6, -0.5], r: [0.2, 0.035], l: 0.5, y: 0.34, dob: -0.05 },
    pernas: [[-0.24, 0.5, 0.22], [0.24, 0.5, 0.22], [-0.25, 0.5, -0.36, 1], [0.25, 0.5, -0.36, 1]], rPerna: [0.13, 0.1], pe: pataR(cor, '#fff3dc', 0.115), tornoz: 0.14 });
  b.closeUp = { dist: 3.0, lado: 1.1, alto: 0.12, baixo: 0.02 }; return b;
}

// pescoçudo e placas: gente de fundo, com rosto simples
export function criaPescoco({ cor = '#5fa8b8', esc = 3.0 } = {}) {
  const e2 = '#468a9c', cl = '#d8ecdc', F = { p: [0, -0.04, 0.1], r: [0.105, 0.075, 0.11] }, R = [0.12, 0.11, 0.12];
  const b = new Dino({ esc, cor, contorno: 0.01, humor: 'medo', cad: 3.6, passoV: 1, passo: 0.2, abre: 1.05, abaixa: 0.3, tronco: (K) => { K.esf(1, cor, { p: [0, 0.8, -0.05], s: [0.36, 0.36, 0.55], lod: 3 }); K.esf(1, cl, { p: [0, 0.73, 0], s: [0.31, 0.31, 0.48], lod: 2 }); manchas(K, e2, [0, 0.8, -0.05], [0.36, 0.36, 0.55], 12, 4, 0.08); }, cab: { p: [0, 2.02, 0.78], r: R }, cabeca: (C) => { focinho(C, cor, cl, R, F, { nar: 0.035 }); C.esf(1, e2, { p: [0, 0.1, -0.02], s: [0.05, 0.05, 0.09] }); },
    rosto: { pele: cor, palpebra: e2, iris: '#3a2a18', olho: { x: 0.066, y: 0.03, rx: 0.036, ry: 0.044, rz: 0.026, iris: 0.62 }, sobr: { cor: e2, w: 0.028, e: 0.009, x: 0.066, y: 0.088 }, boca: boca(F, { y: -0.015, w: 0.06, h: 0.05, labio: '#2f6a7a' }) }, pesc: { p: [0, 0.9, 0.32], r: [0.25, 0.1], dob: [0, -0.1, 0.16], enc: -0.05 }, rabo: { p: [0, 0.76, -0.45], r: [0.24, 0.02], l: 1.1, y: 0.42, dob: -0.08 }, pernas: [[-0.22, 0.6, 0.24], [0.22, 0.6, 0.24], [-0.23, 0.6, -0.34, 1], [0.23, 0.6, -0.34, 1]], rPerna: [0.13, 0.1], pe: pataR(cor, '#f4ecd0', 0.115), tornoz: 0.14 });
  b.closeUp = { dist: 3, lado: 1, alto: 0, baixo: 0.1 }; b.peso = 1; return b;
}
export function criaPlacas({ cor = '#d8805a', esc = 1.7 } = {}) {
  const e2 = '#b8603e', cl = '#f6dcc0', F = { p: [0, -0.04, 0.11], r: [0.1, 0.08, 0.12] }, R = [0.13, 0.12, 0.13];
  const b = new Dino({ esc, cor, contorno: 0.01, humor: 'medo', cad: 4.6, passoV: 1.2, passo: 0.2, abre: 1.05, tronco: (K) => { K.esf(1, cor, { p: [0, 0.66, -0.06], s: [0.33, 0.38, 0.56], lod: 3 }); K.esf(1, cl, { p: [0, 0.57, -0.02], s: [0.28, 0.3, 0.5], lod: 2 }); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { const z = 0.36 - i * 0.16 - (s > 0 ? 0.07 : 0), h = 0.2 - Math.abs(i - 2.4) * 0.03; K.esf(1, i % 2 ? '#ffcf5a' : '#f4a43a', { p: [s * 0.07, 0.68 + 0.38 * Math.sqrt(Math.max(0.05, 1 - ((z + 0.06) / 0.56) ** 2)) + h * 0.55, z], s: [0.022, h, h * 0.7], r: [0, 0, -s * 0.15] }); } }, cab: { p: [0, 0.62, 0.74], r: R }, cabeca: (C) => focinho(C, cor, cl, R, F, { nar: 0.035 }),
    rosto: { pele: cor, palpebra: e2, iris: '#3a5a2a', olho: { x: 0.072, y: 0.035, rx: 0.042, ry: 0.05, rz: 0.03, iris: 0.62 }, sobr: { cor: e2, w: 0.03, e: 0.01, x: 0.072, y: 0.1 }, boca: boca(F, { y: -0.015, w: 0.06, h: 0.055, labio: '#7a3a24' }) }, pesc: { p: [0, 0.64, 0.34], r: [0.2, 0.11] }, rabo: { p: [0, 0.6, -0.5], r: [0.2, 0.03], l: 0.62, y: 0.42, dob: -0.05 }, pontaRabo: (k) => { for (const s of [-1, 1]) for (const z of [0, 0.12]) k.add(new THREE.ConeGeometry(0.025, 0.2, 7), '#fff3dc', { p: [s * 0.07, 0.06, z], r: [0, 0, -s * 1.0] }); }, pernas: [[-0.2, 0.48, 0.22], [0.2, 0.48, 0.22], [-0.22, 0.48, -0.36, 1], [0.22, 0.48, -0.36, 1]], rPerna: [0.12, 0.09], pe: pataR(cor, '#fff3dc', 0.1), tornoz: 0.12 });
  b.closeUp = { dist: 2.4, lado: 0.9, alto: 0.1, baixo: 0.05 }; return b;
}

// ───────────── Primeiro de Abril ─────────────
export function criaAbril() {
  const A = '#2fa89e', B = '#ff8a3a', C3 = '#ffd45e', D = '#e2507e';
  const b = criaPessoa({ esc: 0.86, pele: '#d99a72', bochecha: '#ee7a66', cabelo: 'curto', corCabelo: '#4a2a5a', corSobr: '#4a2a5a', roupa: A, manga: B, calca: D, gordo: 0.21, tronco: 0.52, quad: 0.48, cab: [0.235, 0.225, 0.215], iris: '#2a8a7a', palpebra: '#c48460', punho: C3, nariz: '#e8583a', narizS: [0.036, 0.036, 0.036], olho: { x: 0.088, y: 0.02, rx: 0.056, ry: 0.066, rz: 0.036 }, sobr: { x: 0.09, y: 0.118, w: 0.044, e: 0.012 }, boca: { y: -0.108, w: 0.088, h: 0.085, falha: 1 },
    pe: (k, s) => sapato(s < 0 ? C3 : A, 0.18, '#3a2438', 0.06, s < 0 ? D : '#ffffff')(k, s),
    extra: (K, y, g) => { for (let i = 0; i < 18; i++) { const a = i * 2.4, t = 0.08 + ((i * 0.37) % 1) * 0.62; K.cx(0.075, 0.075, 0.012, [B, C3, D][i % 3], { p: [Math.sin(a) * g * 1.0, y(t), Math.cos(a) * g * 1.0], r: [0, a, 0.785], raio: 0.004, seg: 0 }); } for (let i = 0; i < 9; i++) { const a = (i / 9) * 6.283; K.add(new THREE.ConeGeometry(0.06, 0.13, 4), [C3, D, B][i % 3], { p: [Math.sin(a) * g * 0.82, y(0.8), Math.cos(a) * g * 0.82], r: [Math.PI - 0.55 * Math.cos(a), a * 0, 0.55 * Math.sin(a)], s: [1, 1, 1] }); K.esf(0.022, '#fff3c0', { p: [Math.sin(a) * g * 1.12, y(0.72), Math.cos(a) * g * 1.12], lod: 1 }); }
      // peixe de papel colado nas costas
      K.em([0, y(0.45), -g * 1.06], [0, 0, 0.3], 1, (q) => { q.esf(1, '#fff6e4', { s: [0.1, 0.055, 0.01] }); q.add(new THREE.ConeGeometry(0.05, 0.08, 3), '#fff6e4', { p: [-0.12, 0, 0], r: [0, 0, -T], s: [1, 1, 0.2] }); q.esf(0.012, '#2a2030', { p: [0.055, 0.015, -0.01], lod: 1 }); }); },
    rostoExtra: (C, c) => { for (const [x, y] of [[-0.12, -0.04], [-0.15, -0.055], [0.13, -0.045], [0.155, -0.065]]) C.esf(0.007, '#b0684a', { p: [x, y, c[2] * 0.87], lod: 1 }); },
    chapeu: (G, c) => { G.torno([[c[0] * 1.08, -0.03], [c[0] * 1.1, 0.04], [c[0] * 0.8, 0.14], [0.02, 0.18]], A, { lados: 26 }); for (const [an, cor] of [[-1, B], [1, D], [0, C3]]) { const x = an * 0.2, z = an ? 0 : -0.14; G.tubo([[x * 0.45, 0.09, z * 0.5], [x * 1.1, 0.27, z], [x * 1.75, 0.25, z * 1.5], [x * 1.95, 0.12, z * 1.9]], (t) => 0.09 * (1 - t * 0.78), cor, { lados: 11, passos: 12 }); G.esf(0.036, '#fff3c0', { p: [x * 1.95, 0.1, z * 1.9], luz: 0.2 }); } G.anel(c[0] * 1.08, 0.026, C3, { p: [0, -0.02, 0], r: [T, 0, 0], a: 7, b: 28 }); } });
  b.closeUp = { dist: 1.65, lado: 0.6, alto: 0.08, baixo: 0.02 }; return b;
}

// ───────────── o Meteoro ─────────────
export class Meteoro {
  constructor(r = 4) {
    this.raiz = new THREE.Group(); this.cabeca = new THREE.Group(); this.raiz.add(this.cabeca); this.t = 0; this.r = r; const K = new Kit(), q = sorteio(8), cor = '#8a5a4a'; K.esf(1, cor, { lod: 3, grad: 0.35 }); for (let i = 0; i < 46; i++) { const y = 1 - (i / 45) * 2, a = i * 2.4, s = Math.sqrt(1 - y * y), x = Math.cos(a) * s, z = Math.sin(a) * s; if (z > 0.55 && Math.abs(y) < 0.7) continue; const w = q.entre(0.16, 0.3); if (i % 3) K.esf(1, q() < 0.5 ? '#9c6a56' : '#7a4c40', { p: [x * 0.92, y * 0.92, z * 0.92], s: [w, w * 0.9, w], lod: 1 }); else { K.esf(1, '#5e382f', { p: [x * 0.97, y * 0.97, z * 0.97], s: [w * 0.7, w * 0.7, w * 0.7], lod: 1, grad: 0 }); } } for (let i = 0; i < 12; i++) { const a = i * 2.1, y = Math.sin(i * 1.7) * 0.7, s = Math.sqrt(1 - y * y); if (Math.sin(a) > 0.3) continue; K.esf(1, '#ff8a2a', { p: [Math.cos(a) * s * 1.0, y, Math.sin(a) * s], s: 0.07, luz: 1.4, lod: 1 }); }
    const m = malha(K, { contorno: 0.02 }); m.scale.setScalar(1); this.cabeca.add(m); this.rosto = new Rosto([1, 1, 1], { pele: cor, palpebra: '#74483c', iris: '#8a2a1a', olho: { x: 0.33, y: 0.16, rx: 0.2, ry: 0.24, rz: 0.13, iris: 0.6 }, sobr: { cor: '#4a2a22', w: 0.17, e: 0.05, x: 0.34, y: 0.5 }, boca: { a: 1, b: 1, c: 1.01, y: -0.32, w: 0.36, h: 0.34, labio: '#4a2420', traco: 0.02, eps: 0.012 } }); this.cabeca.add(this.rosto.g); this.cabeca.scale.setScalar(r);
    this.cabeca.traverse((o) => { for (const m of [].concat(o.material || [])) { m.fog = false; } }); this.rastro = new THREE.Group(); this.raiz.add(this.rastro); this.fl = []; for (let i = 0; i < 16; i++) { const h = halo(['#ffd45e', '#ff8a2a', '#ff4a2a'][i % 3], r * (2.9 - i * 0.12), 0.5); h.userData.f = i / 16; this.rastro.add(h); this.fl.push(h); } this.dir = V(0.35, 0.5, -1); this.humor('feliz'); this.closeUp = { dist: r * 4.6, lado: r * 0.8, alto: -r * 0.3, baixo: 0 };
  }
  get pos() { return this.raiz.position; } humor(n) { this.rosto.humor(n); this.humorAtual = n; return this; } olha() { return this; } rotacaoMundo() { return this.raiz.rotation.y; }
  update(dt) { this.t += dt; const t = this.t, r = this.r; this.cabeca.rotation.set(Math.sin(t * 0.8) * 0.05, Math.sin(t * 0.6) * 0.08, Math.sin(t * 0.9) * 0.06); this.rosto.update(dt, t); for (const h of this.fl) { const u = (h.userData.f + t * 0.25) % 1; h.position.copy(this.dir).multiplyScalar(r * (0.2 + u * 3.6)); const s = r * (3.0 - u * 2.3); h.scale.set(s, s, 1); h.material.opacity = 0.5 * (1 - u); } }
}
void laco; void estica; void estrela2d; void coracao2d;
