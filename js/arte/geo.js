// Geometria arredondada feita por código. Tudo no jogo nasce destas formas.
import * as THREE from '../../vendor/three.module.min.js';

export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const TAU = Math.PI * 2;

// Números "aleatórios" que se repetem sempre iguais, para o cenário não mudar a cada visita.
export function sorteio(semente = 1) {
  let s = semente >>> 0 || 1;
  const f = () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  f.entre = (a, b) => a + (b - a) * f();
  f.um = (lista) => lista[Math.floor(f() * lista.length)];
  return f;
}

export function caixa(w, h, d, r = 0.05, s = 2) {
  if (s === 0) return new THREE.BoxGeometry(w, h, d);
  r = Math.min(r, w / 2, h / 2, d / 2);
  const n = s * 2 + 1, g = new THREE.BoxGeometry(1, 1, 1, n, n, n), p = g.attributes.position, nm = g.attributes.normal;
  const bx = w / 2 - r, by = h / 2 - r, bz = d / 2 - r, hs = 0.5 / n, v = V(), q = V();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i); q.copy(v);
    q.x -= Math.sign(q.x) * hs; q.y -= Math.sign(q.y) * hs; q.z -= Math.sign(q.z) * hs; q.normalize();
    p.setXYZ(i, bx * Math.sign(v.x) + q.x * r, by * Math.sign(v.y) + q.y * r, bz * Math.sign(v.z) + q.z * r);
    nm.setXYZ(i, q.x, q.y, q.z);
  }
  return g;
}
export const esfera = (r = 1, a = 20, b = 14) => new THREE.SphereGeometry(r, a, b);
export const capsula = (r, h, a = 12, c = 5) => new THREE.CapsuleGeometry(r, h, c, a);
export const cilindro = (r1, r2, h, a = 20, aberto = false) => new THREE.CylinderGeometry(r1, r2, h, a, 1, aberto);
export const anel = (r, t, a = 10, b = 28, arco = TAU) => new THREE.TorusGeometry(r, t, a, b, arco);
export const plano = (w, h, a = 1, b = 1) => new THREE.PlaneGeometry(w, h, a, b);

// Sólido de revolução com perfil suavizado: pontos [raio, altura].
export function torno(pontos, a = 24, suave = true, passos = 24) {
  let pts = pontos.map((p) => new THREE.Vector2(Math.max(p[0], 0.0001), p[1]));
  if (suave) pts = new THREE.SplineCurve(pts).getPoints(passos).map((p) => { p.x = Math.max(p.x, 0.0001); return p; });
  return new THREE.LatheGeometry(pts, a);
}

// Tubo ao longo de pontos, com raio que varia. raio pode ser número ou função de 0 a 1.
export function tubo(pontos, raio, a = 8, passos = 0, fechado = false) {
  const c = new THREE.CatmullRomCurve3(pontos.map((p) => (p.isVector3 ? p : V(...p))), fechado, 'catmullrom', 0.5);
  const n = passos || Math.max(4, pontos.length * 5), f = c.computeFrenetFrames(n, fechado), R = typeof raio === 'function' ? raio : () => raio;
  const pos = [], nor = [], idx = [], q = V(), o = V();
  for (let i = 0; i <= n; i++) {
    c.getPointAt(i / n, q); const r = R(i / n);
    for (let j = 0; j <= a; j++) {
      const t = (j / a) * TAU, s = Math.sin(t), k = -Math.cos(t);
      o.set(0, 0, 0).addScaledVector(f.normals[i], k).addScaledVector(f.binormals[i], s).normalize();
      nor.push(o.x, o.y, o.z); pos.push(q.x + o.x * r, q.y + o.y * r, q.z + o.z * r);
    }
  }
  for (let i = 0; i < n; i++) for (let j = 0; j < a; j++) { const k = i * (a + 1) + j, l = k + a + 1; idx.push(k, l, k + 1, l, l + 1, k + 1); }
  // tampas arredondadas simples
  if (!fechado) for (const [i, sg] of [[0, -1], [n, 1]]) {
    c.getPointAt(i / n, q); const t = f.tangents[i], r = R(i / n), k = pos.length / 3;
    pos.push(q.x + t.x * r * 0.7 * sg, q.y + t.y * r * 0.7 * sg, q.z + t.z * r * 0.7 * sg); nor.push(t.x * sg, t.y * sg, t.z * sg);
    for (let j = 0; j < a; j++) { const m = i * (a + 1) + j; if (sg < 0) idx.push(k, m, m + 1); else idx.push(k, m + 1, m); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(idx); return g;
}

// Cabeça: esfera com bochechas (papo) puxadas do próprio volume, sem emenda.
export function cabecaGeo(a, b, c, papo = 0.2, y0 = -0.36, larg = 0.4) {
  const g = new THREE.SphereGeometry(1, 28, 20), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = Math.exp(-(((y - y0) / larg) ** 2)) * papo; p.setXYZ(i, x * (1 + k) * a, y * b, z * (1 + k * (z > 0 ? 0.5 : 0.1)) * c); }
  return alisa(g);
}
// Recalcula normais e costura vértices repetidos na emenda.
export function alisa(g) {
  g.computeVertexNormals(); const p = g.attributes.position, n = g.attributes.normal, m = new Map();
  for (let i = 0; i < p.count; i++) { const k = `${p.getX(i).toFixed(4)},${p.getY(i).toFixed(4)},${p.getZ(i).toFixed(4)}`; (m.get(k) || m.set(k, []).get(k)).push(i); }
  for (const l of m.values()) if (l.length > 1) { let x = 0, y = 0, z = 0; for (const i of l) { x += n.getX(i); y += n.getY(i); z += n.getZ(i); } const d = Math.hypot(x, y, z) || 1; for (const i of l) n.setXYZ(i, x / d, y / d, z / d); }
  return g;
}

export function forma2d(pontos, curva = false) {
  const s = new THREE.Shape();
  if (curva) { s.setFromPoints(new THREE.SplineCurve(pontos.map((p) => new THREE.Vector2(...p))).getPoints(pontos.length * 6)); } else pontos.forEach((p, i) => (i ? s.lineTo(p[0], p[1]) : s.moveTo(p[0], p[1])));
  s.closePath(); return s;
}
export function estica(shape, prof, chanfro = 0.02, seg = 2, curvas = 10) {
  const g = new THREE.ExtrudeGeometry(shape, { depth: prof, bevelEnabled: chanfro > 0, bevelSize: chanfro, bevelThickness: chanfro, bevelSegments: seg, curveSegments: curvas });
  g.translate(0, 0, -prof / 2); return g;
}
export function estrela2d(r1 = 1, r2 = 0.5, n = 5) {
  const p = []; for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * TAU + Math.PI / 2, r = i % 2 ? r2 : r1; p.push([Math.cos(a) * r, Math.sin(a) * r]); } return forma2d(p);
}
export function coracao2d(s = 1) {
  const h = new THREE.Shape(); h.moveTo(0, -0.9 * s); h.bezierCurveTo(-1.5 * s, 0.1 * s, -0.9 * s, 1.1 * s, 0, 0.45 * s); h.bezierCurveTo(0.9 * s, 1.1 * s, 1.5 * s, 0.1 * s, 0, -0.9 * s); return h;
}

// Junta muitas peças coloridas numa malha só (uma chamada de desenho). Cada vértice leva cor e brilho próprio.
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = V(), _s = V(), _c = new THREE.Color(), _nm = new THREE.Matrix3(), _v = V(), _n = V();
export class Kit {
  constructor() { this.pos = []; this.nor = []; this.cor = []; this.luz = []; this.idx = []; this.pilha = [new THREE.Matrix4()]; }
  get base() { return this.pilha[this.pilha.length - 1]; }
  // Agrupa peças sob uma transformação comum.
  em(p, r, s, fn) {
    _e.set(...(r || [0, 0, 0])); _q.setFromEuler(_e); _p.set(...(p || [0, 0, 0])); typeof s === 'number' ? _s.setScalar(s) : _s.set(...(s || [1, 1, 1]));
    const m = new THREE.Matrix4().compose(_p, _q, _s); this.pilha.push(this.base.clone().multiply(m)); fn(this); this.pilha.pop(); return this;
  }
  // op: p posição, r rotação, s escala, luz brilho próprio, grad quanto clareia de baixo pra cima, cor2 cor do topo
  add(geo, cor, op = {}) {
    _e.set(...(op.r || [0, 0, 0])); _q.setFromEuler(_e); _p.set(...(op.p || [0, 0, 0])); typeof op.s === 'number' ? _s.setScalar(op.s) : _s.set(...(op.s || [1, 1, 1]));
    _m.compose(_p, _q, _s).premultiply(this.base); _nm.getNormalMatrix(_m); const vira = _m.determinant() < 0;
    const P = geo.attributes.position, N = geo.attributes.normal, k = this.pos.length / 3; _c.set(cor); const r = _c.r, g = _c.g, b = _c.b;
    let r2 = r, g2 = g, b2 = b; if (op.cor2) { _c.set(op.cor2); r2 = _c.r; g2 = _c.g; b2 = _c.b; }
    geo.computeBoundingBox(); const y0 = geo.boundingBox.min.y, yh = Math.max(1e-5, geo.boundingBox.max.y - y0), gd = op.grad ?? 0.16, L = op.luz || 0;
    for (let i = 0; i < P.count; i++) {
      _v.fromBufferAttribute(P, i); const t = (_v.y - y0) / yh, f = L ? 1 : 1 - gd * 0.6 + gd * t;
      this.cor.push((r + (r2 - r) * t) * f, (g + (g2 - g) * t) * f, (b + (b2 - b) * t) * f); this.luz.push(L);
      _v.applyMatrix4(_m); this.pos.push(_v.x, _v.y, _v.z); _n.fromBufferAttribute(N, i).applyMatrix3(_nm).normalize(); this.nor.push(_n.x, _n.y, _n.z);
    }
    const I = geo.index; const push = (a, b2_, c) => (vira ? this.idx.push(k + a, k + c, k + b2_) : this.idx.push(k + a, k + b2_, k + c));
    if (I) for (let i = 0; i < I.count; i += 3) push(I.getX(i), I.getX(i + 1), I.getX(i + 2)); else for (let i = 0; i < P.count; i += 3) push(i, i + 1, i + 2);
    return this;
  }
  esf(r, cor, op) { const s = op?.s; const o = { ...op, s: typeof r === 'number' ? (s ? (typeof s === 'number' ? s * r : s.map((x) => x * r)) : r) : r }; return this.add(op?.lod === 1 ? ESF1 : op?.lod === 3 ? ESF3 : ESF2, cor, o); }
  cx(w, h, d, cor, op) { return this.add(caixa(w, h, d, op?.raio ?? 0.04, op?.seg ?? 2), cor, op); }
  cil(r1, r2, h, cor, op) { return this.add(cilindro(r1, r2, h, op?.lados ?? 20), cor, op); }
  cap(r, h, cor, op) { return this.add(capsula(r, h, op?.lados ?? 12), cor, op); }
  anel(r, t, cor, op) { return this.add(anel(r, t, op?.a ?? 10, op?.b ?? 28, op?.arco), cor, op); }
  tubo(pts, r, cor, op) { return this.add(tubo(pts, r, op?.lados ?? 8, op?.passos), cor, op); }
  torno(pts, cor, op) { return this.add(torno(pts, op?.lados ?? 24, op?.suave ?? true, op?.passos ?? 24), cor, op); }
  geo() {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nor, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.cor, 3)); g.setAttribute('luz', new THREE.Float32BufferAttribute(this.luz, 1)); g.setIndex(this.idx); g.computeBoundingSphere(); return g;
  }
}
const ESF1 = esfera(1, 9, 6), ESF2 = esfera(1, 15, 10), ESF3 = esfera(1, 26, 18);

// Peças repetidas em muitos lugares.
export function laco(k, cor, op = {}, corNo = cor) {
  return k.em(op.p, op.r, op.s ?? 1, (q) => {
    for (const s of [-1, 1]) {
      q.esf(1, cor, { p: [s * 0.62, 0.1, 0], s: [0.55, 0.36, 0.26], r: [0, 0, s * 0.42] });
      q.esf(1, corNo, { p: [s * 0.74, 0.12, 0.13], s: [0.2, 0.13, 0.16], r: [0, 0, s * 0.42], lod: 1, grad: 0 });
      if (!op.curto) q.esf(1, cor, { p: [s * 0.34, -0.5, -0.04], s: [0.17, 0.5, 0.1], r: [0, 0, s * 0.42] });
    }
    q.esf(0.27, corNo, { p: [0, 0.02, 0.08] });
  });
}
export function presente(k, w, h, d, cor, fita, op = {}) {
  return k.em(op.p, op.r, op.s ?? 1, (q) => {
    q.cx(w, h, d, cor, { p: [0, h / 2, 0], raio: 0.03 }); q.cx(w * 1.06, h * 0.2, d * 1.06, cor, { p: [0, h * 0.94, 0], raio: 0.025, grad: 0.3 });
    q.cx(w * 0.17, h * 1.06, d * 1.09, fita, { p: [0, h * 0.53, 0], raio: 0.012, seg: 1 }); q.cx(w * 1.09, h * 1.06, d * 0.17, fita, { p: [0, h * 0.53, 0], raio: 0.012, seg: 1 });
    laco(q, fita, { p: [0, h * 1.1, 0], s: Math.min(w, d) * 0.36, curto: true });
  });
}

const TAMPA = 3;
// Mangueira: braço ou perna de borracha, recalculado a cada quadro entre dois pontos.
export class Mangueira {
  constructor(r0, r1, cor, mat, aneis = 9, lados = 9) {
    this.r0 = r0; this.r1 = r1; this.n = aneis; this.m = lados; const N = (aneis + 1 + TAMPA) * (lados + 1), g = (this.g = new THREE.BufferGeometry());
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(N * 3), 3));
    const c = new Float32Array(N * 3), k = new THREE.Color(cor); for (let i = 0; i < N; i++) k.toArray(c, i * 3); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.setAttribute('luz', new THREE.BufferAttribute(new Float32Array(N), 1));
    const idx = []; for (let i = 0; i < aneis + TAMPA; i++) for (let j = 0; j < lados; j++) { const a = i * (lados + 1) + j, b = a + lados + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); } g.setIndex(idx);
    g.boundingSphere = new THREE.Sphere(V(), 3); this.malha = new THREE.Mesh(g, mat); this.malha.castShadow = true;
    this._a = V(); this._b = V(); this._c = V(); this._t = V(); this._n = V(); this._k = V(); this._p = V(); this.fim = V(0, -1, 0);
  }
  // a: ombro, b: mão, dobra: vetor que empurra o cotovelo
  liga(a, b, dobra) {
    const P = this.g.attributes.position.array, N = this.g.attributes.normal.array, { _c: c, _t: t, _n: n, _k: k, _p: p } = this;
    c.addVectors(a, b).multiplyScalar(0.5).add(dobra); const comp = a.distanceTo(b) + dobra.length() * 0.6, fino = Math.min(1.12, Math.max(0.78, Math.sqrt(0.5 / Math.max(comp, 0.2))));
    let o = 0; const ref = Math.abs(b.y - a.y) > Math.abs(b.z - a.z) ? this._a.set(0, 0, 1) : this._a.set(0, 1, 0);
    for (let i = -TAMPA; i <= this.n; i++) {
      const u = Math.max(0, i) / this.n, w = 1 - u; p.set(0, 0, 0).addScaledVector(a, w * w).addScaledVector(c, 2 * w * u).addScaledVector(b, u * u);
      t.set(0, 0, 0).addScaledVector(a, -2 * w).addScaledVector(c, 2 * w - 2 * u).addScaledVector(b, 2 * u); if (t.lengthSq() < 1e-9) t.set(0, -1, 0); t.normalize();
      n.crossVectors(t, ref); if (n.lengthSq() < 1e-6) n.set(1, 0, 0); n.normalize(); k.crossVectors(t, n);
      let r = (this.r0 + (this.r1 - this.r0) * u) * (1 - (1 - fino) * Math.sin(u * Math.PI)), tz = 0; if (i < 0) { const q = ((i + TAMPA) / TAMPA) * 1.5; tz = -Math.cos(q); p.addScaledVector(t, tz * r * 0.9); r *= Math.sin(q); }
      const tr = Math.sqrt(1 - tz * tz);
      for (let j = 0; j <= this.m; j++) { const an = (j / this.m) * TAU, s = Math.sin(an), co = Math.cos(an), x = n.x * co + k.x * s, y = n.y * co + k.y * s, z = n.z * co + k.z * s; N[o] = x * tr + t.x * tz; N[o + 1] = y * tr + t.y * tz; N[o + 2] = z * tr + t.z * tz; P[o++] = p.x + x * r; P[o++] = p.y + y * r; P[o++] = p.z + z * r; }
    }
    this.fim.copy(t); this.g.attributes.position.needsUpdate = true; this.g.attributes.normal.needsUpdate = true;
  }
}
