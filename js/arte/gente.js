// Personagens: rosto com pálpebras, sobrancelhas e boca que mexe com a voz; corpo com braços e pernas de borracha.
import * as THREE from '../../vendor/three.module.min.js';
import { V, Kit, Mangueira, laco, caixa, esfera, torno, tubo, estica, estrela2d, coracao2d, forma2d, cabecaGeo } from './geo.js';
import { MAT, malha, contorna, toon } from './materiais.js';

const mix = (a, b, t) => a + (b - a) * t, lim = (x, a, b) => Math.min(b, Math.max(a, x)), suave = (k, dt) => 1 - Math.exp(-k * dt);

// palp: pálpebra de cima (0 aberta, 1 fechada) · inf: de baixo · sobY/sobR: altura e raiva da sobrancelha · as: sobrancelha torta
// sorri: -1 triste a 1 feliz · larg: largura da boca · abre: boca aberta · red: boca redonda · pup: pupila · g: gesto
export const HUMOR = {
  neutro:      { palp: .14, inf: 0,   sobY: 0,    sobR: 0,    as: 0,   sorri: .3,   larg: .5, abre: 0,   red: 0,  pup: 1,    g: 'relaxado' },
  feliz:       { palp: .06, inf: .3,  sobY: .3,   sobR: -.1,  as: 0,   sorri: .95,  larg: .85, abre: .22, red: 0, pup: 1.05, g: 'explica' },
  fofa:        { palp: .1,  inf: .34, sobY: .25,  sobR: -.22, as: 0,   sorri: .75,  larg: .55, abre: 0,  red: 0,  pup: 1.18, g: 'preces' },
  maravilhada: { palp: 0,   inf: .1,  sobY: .6,   sobR: -.15, as: 0,   sorri: 1,    larg: .8, abre: .5,  red: 0,  pup: 1.3,  g: 'cima' },
  orgulho:     { palp: .34, inf: .1,  sobY: .25,  sobR: 0,    as: .1,  sorri: .65,  larg: .6, abre: 0,   red: 0,  pup: 1,    g: 'cintura' },
  ironia:      { palp: .44, inf: .08, sobY: .1,   sobR: .1,   as: .42, sorri: .35,  larg: .5, abre: 0,   red: 0,  pup: .95,  g: 'cruzados' },
  tedio:       { palp: .56, inf: 0,   sobY: -.05, sobR: 0,    as: 0,   sorri: -.12, larg: .5, abre: 0,   red: 0,  pup: .95,  g: 'relaxado' },
  cansado:     { palp: .5,  inf: .2,  sobY: .05,  sobR: -.35, as: 0,   sorri: -.15, larg: .5, abre: 0,   red: 0,  pup: .95,  g: 'relaxado' },
  desconfiada: { palp: .36, inf: .3,  sobY: -.15, sobR: .24,  as: .34, sorri: -.2,  larg: .4, abre: 0,   red: 0,  pup: .9,   g: 'cruzados' },
  pensando:    { palp: .2,  inf: .1,  sobY: .2,   sobR: -.05, as: .3,  sorri: -.05, larg: .3, abre: 0,   red: .4, pup: .95,  g: 'pensa', olho: [.5, .6] },
  surpresa:    { palp: 0,   inf: 0,   sobY: .7,   sobR: -.12, as: 0,   sorri: .05,  larg: .3, abre: .5,  red: .9, pup: .82,  g: 'explica' },
  chocada:     { palp: 0,   inf: 0,   sobY: .8,   sobR: -.1,  as: 0,   sorri: -.1,  larg: .5, abre: .85, red: .6, pup: .62,  g: 'choque' },
  medo:        { palp: 0,   inf: .12, sobY: .5,   sobR: -.55, as: 0,   sorri: -.55, larg: .65, abre: .25, red: 0, pup: .66,  g: 'preces' },
  triste:      { palp: .3,  inf: .1,  sobY: .15,  sobR: -.6,  as: 0,   sorri: -.6,  larg: .42, abre: 0,  red: 0,  pup: 1.12, g: 'relaxado', olho: [0, -.45] },
  serio:       { palp: .24, inf: .06, sobY: -.12, sobR: .16,  as: 0,   sorri: -.1,  larg: .48, abre: 0,  red: 0,  pup: .95,  g: 'cintura' },
  bravo:       { palp: .2,  inf: .22, sobY: -.42, sobR: .62,  as: 0,   sorri: -.65, larg: .65, abre: .14, red: 0, pup: .85,  g: 'punhos' },
  furiosa:     { palp: .1,  inf: .28, sobY: -.55, sobR: .85,  as: 0,   sorri: -.8,  larg: .95, abre: .5, red: 0,  pup: .6,   g: 'punhos' },
  sinistra:    { palp: .26, inf: .2,  sobY: -.3,  sobR: .4,   as: 0,   sorri: .8,   larg: .75, abre: 0,  red: 0,  pup: .72,  g: 'relaxado' },
  maluca:      { palp: 0,   inf: .2,  sobY: .1,   sobR: .55,  as: .3,  sorri: 1,    larg: 1.15, abre: .55, red: 0, pup: .42, g: 'garras' },
  dormindo:    { palp: 1,   inf: .1,  sobY: 0,    sobR: -.15, as: 0,   sorri: .1,   larg: .4, abre: .2,  red: .8, pup: 1,    g: 'relaxado' },
};

// mãos em unidades do corpo: x em larguras de ombro, y do quadril (0) ao ombro (1), z em comprimentos de braço. [esquerda, direita]
const GESTO = {
  relaxado: [[-1.34, .06, .1], [1.34, .06, .1]], cintura: [[-1.05, .22, .3], [1.05, .22, .3]], cruzados: [[.32, .5, .74], [-.34, .34, .8]],
  aponta: [[-1.05, .22, .3], [.7, .95, 1.02]], cima: [[-1.25, 1.95, .2], [1.25, 1.95, .2]], choque: [[-.62, 1.42, .7], [.62, 1.42, .7]],
  pensa: [[.35, .36, .72], [.24, 1.08, .74]], punhos: [[-1.35, .0, .25], [1.35, .0, .25]], explica: [[-.95, .52, .72], [.95, .52, .72]],
  preces: [[-.16, .56, .8], [.16, .56, .8]], garras: [[-1.05, 1.3, .92], [1.05, 1.3, .92]], segura: [[-.75, .4, .86], [.75, .4, .86]],
  redea: [[-.4, .45, .9], [.4, .45, .9]], xicara: [[-1.0, .05, .4], [.42, .72, .78]], silencio: [[-1.05, .22, .3], [.06, 1.28, .78]], abraco: [[-1.5, .9, .75], [1.5, .9, .75]],
  tchau: [[-1.05, .22, .3], [1.3, 1.9, .3]], lanterna: [[-1.2, .1, .1], [.7, .55, .95]],
};

export class Boca {
  constructor(o) {
    this.o = { h: .1, dentes: true, falha: 0, eps: .004, z0: 0, ...o }; const N = (this.N = 25), g = (this.g = new THREE.BufferGeometry()), T = 4;
    const cores = [o.labio || '#8a3a34', '#4a0d18', '#e8606a', '#fffaf0'].map((c) => new THREE.Color(c)), C = [], I = [];
    for (let t = 0; t < T; t++) { for (let i = 0; i < N * 2; i++) C.push(cores[t].r, cores[t].g, cores[t].b); const k = t * N * 2; for (let i = 0; i < N - 1; i++) I.push(k + i * 2, k + i * 2 + 1, k + i * 2 + 2, k + i * 2 + 2, k + i * 2 + 1, k + i * 2 + 3); }
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(T * N * 6), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(T * N * 6), 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setAttribute('luz', new THREE.BufferAttribute(new Float32Array(T * N * 2).fill(.12), 1)); g.setIndex(I);
    g.boundingSphere = new THREE.Sphere(V(0, o.y, o.c), .5); this.malha = new THREE.Mesh(g, MAT.dupla); this.serra = 0; this.poe(.3, .5, 0, 0);
  }
  poe(sorri, larg, abre, red) {
    const { a, b, c, y, w, h, eps, z0, falha } = this.o, N = this.N, P = this.g.attributes.position.array, M = this.g.attributes.normal.array, W = w * mix(.5, 1.05, lim(larg, 0, 1.2)) * (1 - .45 * red * lim(abre * 2, 0, 1)), H = h * abre * (1 + .35 * red), lt = this.o.traco ?? w * .075; let k = 0;
    const poeV = (x, yy, n) => { const q = Math.max(.02, 1 - (x / a) ** 2 - (yy / b) ** 2), z = c * Math.sqrt(q) + z0; P[k] = x; P[k + 1] = yy; P[k + 2] = z + eps * n; const nx = x / (a * a), ny = yy / (b * b), nz = z / (c * c), l = Math.hypot(nx, ny, nz) || 1; M[k] = nx / l; M[k + 1] = ny / l; M[k + 2] = nz / l; k += 3; };
    for (let t = 0; t < 4; t++) for (let i = 0; i < N; i++) {
      const u = (i / (N - 1)) * 2 - 1, x = u * W * (t === 0 ? 1.06 : 1), curva = sorri * (u * u - .42) * h * .62, o = H * Math.sqrt(Math.max(0, 1 - Math.abs(u) ** 2.3)), topo = y + curva + o * .32, base = y + curva - o * .68, ponta = lt * Math.sqrt(Math.max(0, 1 - Math.abs(u) ** 5));
      if (t === 0) { poeV(x, topo + ponta, 1); poeV(x, base - ponta, 1); }
      else if (t === 1) { poeV(x, topo, 2); poeV(x, base, 2); }
      else if (t === 2) { const l = Math.max(0, 1 - (u / .62) ** 2) * o * .34; poeV(x, base + l, 3); poeV(x, base, 3); }
      else { let d = Math.min(o * .92, h * (this.serra ? .34 : .24)) * (Math.abs(u) < .86 ? 1 : 0); if (this.serra) d *= .55 + .45 * Math.abs(((i * .5) % 2) - 1) * 2 * .5 + (i % 2 ? .3 : 0); if (falha && u > .04 && u < .26) d = 0; if (!this.o.dentes) d = 0; poeV(x, topo, 4); poeV(x, topo - d, 4); }
    }
    this.g.attributes.position.needsUpdate = true; this.g.attributes.normal.needsUpdate = true;
  }
}

export class Rosto {
  // cab: raios da cabeça [a,b,c]; olho: {x,y,rx,ry,rz}
  constructor(cab, op) {
    const [a, b, c] = cab, o = op.olho; this.op = op; this.cab = cab; this.g = new THREE.Group(); this.est = { ...HUMOR.neutro }; this.alvo = HUMOR.neutro; this.fala = 0; this.red = 0; this.pisca = 0; this.tP = 1 + Math.random() * 3; this.look = [0, 0]; this.lookA = [0, 0];
    const ez = c * Math.sqrt(Math.max(0, 1 - (o.x / a) ** 2 - (o.y / b) ** 2)) - o.rz * (o.fundo ?? .42); this.ez = ez;
    this.matOlho = toon({ color: op.esclera || '#ffffff', emissive: '#ffffff', emissiveIntensity: .1 }); this.esclera = []; this.iris = []; this.palp = []; this.inf = []; this.sob = [];
    const geoE = esfera(1, 22, 16), meia = new THREE.SphereGeometry(1.07, 20, 10, 0, 6.2832, 0, Math.PI / 2), peleM = toon({ color: op.palpebra || op.pele, side: THREE.DoubleSide });
    for (const s of [-1, 1]) {
      const e = new THREE.Group(); e.position.set(s * o.x, o.y, ez); e.rotation.y = s * (o.gira ?? .16); e.rotation.x = -(o.y / b) * .25; this.g.add(e);
      const esc = new THREE.Group(); esc.scale.set(o.rx, o.ry, o.rz); e.add(esc); const bola = new THREE.Mesh(geoE, this.matOlho); esc.add(bola); this.esclera.push(bola); if (op.contornoOlho !== false) contorna(bola, .0045);
      const k = new Kit(), r = o.iris ?? .56; k.esf(1, op.iris || '#5a3218', { s: [r, r * (o.irisY ?? 1), .12], lod: 3, grad: .5 }); k.esf(1, '#140a0c', { p: [0, 0, .045], s: [r * .58, r * .58 * (o.irisY ?? 1), .1], grad: 0 }); k.esf(1, '#ffffff', { p: [-r * .34, r * .4, .13], s: [r * .27, r * .3, .05], luz: .9 }); k.esf(1, '#ffffff', { p: [r * .36, -r * .34, .115], s: [r * .13, r * .14, .04], luz: .7, lod: 1 });
      const ir = new THREE.Mesh(k.geo(), MAT.base); esc.add(ir); this.iris.push(ir);
      const p = new THREE.Mesh(meia, peleM); esc.add(p); this.palp.push(p); const q = new THREE.Mesh(meia, peleM); q.scale.y = -1; esc.add(q); this.inf.push(q);
      if (op.cilios) { const kc = new Kit(); for (let i = 0; i < 3; i++) { const an = s * (.35 + i * .38); kc.tubo([[Math.sin(an) * 1.02, 0, Math.cos(an) * 1.02], [Math.sin(an) * 1.2, .1, Math.cos(an) * 1.2], [Math.sin(an) * 1.38, .34, Math.cos(an) * 1.3]], (t) => .07 * (1 - t * .8), op.cilios, { lados: 5, passos: 5 }); } p.add(new THREE.Mesh(kc.geo(), MAT.base)); }
      const ks = new Kit(), sb = op.sobr; ks.tubo([[-sb.w, -.1 * sb.w, -.12 * sb.w], [0, .16 * sb.w, .06 * sb.w], [sb.w, -.1 * sb.w, -.12 * sb.w]], (t) => sb.e * (.62 + .5 * Math.sin(t * Math.PI)), sb.cor, { lados: 8, passos: 9 });
      const m = malha(ks, { contorno: sb.contorno ?? 0 }); m.castShadow = false; this.g.add(m); this.sob.push(m);
    }
    if (op.boca) { this.boca = new Boca({ a, b, c, ...op.boca }); if (op.boca.em) this.boca.malha.position.set(...op.boca.em); this.g.add(this.boca.malha); }
  }
  humor(n) { this.alvo = HUMOR[n] || HUMOR.neutro; this.nome = n; }
  update(dt, t) {
    const e = this.est, k = suave(11, dt), o = this.op.olho, [a, b, c] = this.cab; for (const q in e) if (typeof e[q] === 'number') e[q] = mix(e[q], this.alvo[q] ?? 0, k);
    this.tP -= dt; if (this.tP < 0) { this.pisca = 1; this.tP = Math.random() < .2 ? .18 : 1.6 + Math.random() * 3.4; } this.pisca = Math.max(0, this.pisca - dt * 6.5); const pis = this.semPiscar ? 0 : Math.sin(this.pisca * Math.PI);
    const ex = this.alvo.olho || [0, 0]; this.look[0] = mix(this.look[0], lim(this.lookA[0] + ex[0], -1, 1), suave(14, dt)); this.look[1] = mix(this.look[1], lim(this.lookA[1] + ex[1], -1, 1), suave(14, dt));
    for (let i = 0; i < 2; i++) {
      const s = i ? 1 : -1, r = o.iris ?? .56, m = Math.max(.05, 1 - r * .82), x = this.look[0] * m, y = this.look[1] * m * .8, z = Math.sqrt(Math.max(.05, 1 - x * x - y * y)), ir = this.iris[i]; ir.position.set(x, y, z - .035); ir.rotation.set(-y, x, 0); ir.scale.set(e.pup, e.pup, 1);
      const as = i ? e.as : -e.as * .35, up = lim(e.palp - (as > 0 ? as * .35 : 0) + pis * (1 - e.palp), -.2, 1.02); this.palp[i].rotation.x = mix(-1.0, 1.46, up) ; this.inf[i].rotation.x = mix(1.15, -.35, lim(e.inf + pis * .25, 0, 1));
      const sb = this.op.sobr, sy = sb.y + e.sobY * sb.w * .85 + as * sb.w * .8, sx = s * sb.x, z2 = c * Math.sqrt(Math.max(.03, 1 - (sx / a) ** 2 - (Math.min(sy, b * .92) / b) ** 2)); this.sob[i].position.set(sx, sy, z2 + sb.e * (sb.sai ?? .5)); this.sob[i].rotation.set(-.25, s * .42, -s * e.sobR * -1 * .9 + s * -.08);
    }
    if (this.boca) { const f = this.fala; this.boca.poe(e.sorri * (1 - f * .25), e.larg * (1 - .18 * f * this.red), lim(e.abre * (this.falando ? .25 : 1) + f * .95, 0, 1.15), lim(e.red * (1 - f) + this.red * f, 0, 1)); }
  }
}

// Corpo comum a todo mundo.
export class Boneco {
  constructor(c) {
    this.c = c; this.raiz = new THREE.Group(); this.corpo = new THREE.Group(); this.raiz.add(this.corpo); this.cabeca = new THREE.Group(); this.cabeca.position.set(0, c.cabY, c.cabZ || 0); this.corpo.add(this.cabeca);
    this.t = Math.random() * 10; this.fase = 0; this.vel = 0; this.gesto = null; this.olhar = null; this.sent = null; this.treme = 0; this.pulo = 0; this.vPulo = 0; this.flutua = 0; this.contornos = [];
    this.tronco = this._add(this.corpo, c.tronco); this.cab = this._add(this.cabeca, c.cabecaKit); if (this.cab) this.cab.receiveShadow = false; if (c.chapeu) { this.chapeu = new THREE.Group(); this.chapeu.position.set(...(c.chapeuP || [0, 0, 0])); this.cabeca.add(this.chapeu); this._add(this.chapeu, c.chapeu); }
    this.rosto = new Rosto(c.cab, c.rosto); this.cabeca.add(this.rosto.g); this.maos = []; this.pes = []; this.bracos = []; this.pernas = []; this.mAt = []; this.mV = [];
    const cp = c.compB; for (const s of [-1, 1]) {
      const mk = new Kit(); c.mao(mk, s); const m = new THREE.Group(); this._add(m, mk); this.corpo.add(m); this.maos.push(m); this.mAt.push(V(s * c.omb * 1.3, c.quadY + .05, .05)); this.mV.push(V());
      const b = new Mangueira(c.rBraco[0], c.rBraco[1], c.corBraco, MAT.base); this.corpo.add(b.malha); if (c.contorno) contorna(b.malha, c.contorno); this.bracos.push(b);
      const pk = new Kit(); c.pe(pk, s); const p = new THREE.Group(); this._add(p, pk); this.raiz.add(p); this.pes.push(p); const q = new Mangueira(c.rPerna[0], c.rPerna[1], c.corPerna, MAT.base); this.raiz.add(q.malha); if (c.contorno) contorna(q.malha, c.contorno); this.pernas.push(q);
    }
    this._v = V(); this._d = V(); this._w = V(); this.compB = cp; this.update(0.016);
  }
  _add(pai, kit) { if (!kit) return null; const m = malha(kit, { contorno: this.c.contorno }); pai.add(m); return m; }
  get pos() { return this.raiz.position; }
  humor(n) { if (this.humorAtual !== n) { this.humorAtual = n; this.rosto.humor(n); } return this; }
  olha(alvo) { this.olhar = alvo; return this; } // Vector3 no mundo, Object3D ou null
  salta(v = 2.2) { if (this.pulo <= 0.001) this.vPulo = v; }
  update(dt) {
    if (this.duro) { if (this._duro > 1.2) return; this._duro = (this._duro || 0) + dt; } else this._duro = 0; // finge que é manequim
    dt = Math.min(dt, .05); this.t += dt; const c = this.c, t = this.t, H = HUMOR[this.humorAtual] || HUMOR.neutro, anda = lim(this.vel / (c.passoV || 1.6), 0, 1.6); this.fase += this.vel * dt * (c.cad || 5.2);
    this.vPulo -= 9 * dt; this.pulo = Math.max(0, this.pulo + this.vPulo * dt); if (this.pulo === 0) this.vPulo = Math.max(0, this.vPulo);
    const fala = this.rosto.fala, resp = Math.sin(t * 2.1) * .008, bob = Math.abs(Math.cos(this.fase)) * .035 * anda * (c.alt || 1), sentY = this.sent ? this.sent - c.quadY + .02 : 0;
    this.corpo.position.y = resp + bob + sentY + this.pulo + this.flutua + (this.treme ? Math.random() * .01 * this.treme : 0); this.corpo.position.x = this.treme ? (Math.random() - .5) * .025 * this.treme : 0;
    this.corpo.rotation.z = Math.sin(this.fase) * .05 * anda + Math.sin(t * 1.3) * .012; this.corpo.rotation.x = anda * .07 + (this.inclina || 0) + fala * .03; const amassa = 1 + resp * 1.6 - Math.min(.08, this.pulo * .1); this.corpo.scale.set(1 / Math.sqrt(amassa), amassa, 1 / Math.sqrt(amassa));
    // cabeça e olhos seguem o alvo
    let ya = 0, pi = 0; if (this.olhar) { const p = this.olhar.isObject3D ? this.olhar.getWorldPosition(this._w) : this._w.copy(this.olhar); if (this.desvio) p.add(this.desvio); this.cabeca.getWorldPosition(this._v); this._d.subVectors(p, this._v); const q = Math.atan2(this._d.x, this._d.z) - this.rotacaoMundo(); ya = Math.atan2(Math.sin(q), Math.cos(q)); pi = Math.atan2(this._d.y, Math.hypot(this._d.x, this._d.z)); if (Math.abs(ya) > 2.2) ya = 0; }
    const ch = this.cabeca.rotation, k = suave(7, dt), cy = lim(ya, -1.0, 1.0), cp = lim(-pi, -.5, .55), ac = this.rosto.falando ? Math.sin(t * 5.3) * .03 + fala * .05 : 0; ch.y = mix(ch.y, cy * .78, k); ch.x = mix(ch.x, cp * .7 + (H.olho ? -H.olho[1] * .16 : 0) + (this.cabX || 0), k) + ac * .35; ch.z = mix(ch.z, (this.cabZ || 0) + (H.as ? H.as * .16 : 0) + Math.sin(t * .9) * .02, k);
    this.rosto.lookA[0] = lim((ya - ch.y) * 1.5, -1, 1) * (this.olhar ? 1 : 0); this.rosto.lookA[1] = lim((pi + ch.x) * 1.4, -1, 1) * (this.olhar ? 1 : 0); this.rosto.update(dt, t);
    if (this.chapeu) { this._hv = (this._hv || 0) + ((-(this.corpo.rotation.z * 1.4 + ch.y * .12) - this.chapeu.rotation.z) * 60 - (this._hv || 0) * 6) * dt; this.chapeu.rotation.z += this._hv * dt; }
    // mãos
    const nome = this.gesto || (this.rosto.falando || this.sempreGesto ? H.g : anda > .1 ? 'relaxado' : H.g === 'explica' ? 'relaxado' : H.g), G = GESTO[nome] || GESTO.relaxado, comp = this.compB, hy = c.ombY - c.quadY;
    for (let i = 0; i < 2; i++) {
      const s = i ? 1 : -1, g = G[i], al = this._v.set(g[0] * c.omb, c.quadY + g[1] * hy, g[2] * comp); if (nome === 'relaxado' || nome === 'punhos') { al.z += -Math.sin(this.fase) * s * .24 * anda * (c.alt || 1); al.y += anda * .02; }
      if (nome === 'explica') { al.y += Math.sin(t * 4.1 + i * 1.9) * .05 * (.4 + fala); al.x += Math.cos(t * 3.3 + i) * .04; } if (nome === 'punhos' && this.treme) al.y += Math.random() * .04; if (nome === 'tchau' && i) al.x += Math.sin(t * 9) * .12; if (nome === 'garras') { al.y += Math.sin(t * 7 + i * 2) * .05; al.x += Math.cos(t * 6 + i) * .04; } if (nome === 'pensa' && i) al.y += Math.sin(t * 6) * .012;
      if (this.maoFixa?.[i]) al.copy(this.maoFixa[i]); const a = this.mAt[i], v = this.mV[i]; for (const e of ['x', 'y', 'z']) { v[e] += ((al[e] - a[e]) * 150 - v[e] * 17) * dt; a[e] += v[e] * dt; }
      const om = this._d.set(s * (c.ombX ?? c.omb * .8), c.ombY - .01, 0), dob = this._w.set(s * comp * .3, -comp * .12, -comp * .16); if (nome === 'cruzados' || nome === 'preces' || nome === 'pensa') dob.set(s * comp * .42, -comp * .25, comp * .05); this.bracos[i].liga(om, a, dob); this.maos[i].position.copy(a); const d = this.bracos[i].fim; this.maos[i].rotation.set(0, 0, 0); this.maos[i].quaternion.setFromUnitVectors(BAIXO, d);
    }
    // pés
    for (let i = 0; i < 2; i++) {
      const s = i ? 1 : -1, ph = this.fase + (i ? 0 : Math.PI), P = this.pes[i], px = s * c.peX, passo = c.passo || .2; let y = Math.max(0, Math.cos(ph)) * .1 * anda * (c.alt || 1), z = Math.sin(ph) * passo * anda, x = px, rx = Math.max(0, Math.cos(ph)) * .5 * anda;
      if (this.sent) { x = px * 1.05; y = Math.max(0, this.sent - (c.pernaMax || .5)) + (this.balanca ? Math.max(0, Math.sin(t * 5 + i * 3.1)) * .05 : 0); z = c.quadZs || .34; rx = -.25; } if (this.flutua) { y += this.flutua + Math.sin(t * 2 + i) * .02; rx = .6; } if (this.pulo > 0) { y += this.pulo * .8; rx = .4; }
      P.position.set(x, y, z); P.rotation.set(rx, s * .14, 0); const q = this._v.set(s * c.quadX, c.quadY, 0).applyMatrix4(this._mc()), f = this._d.set(x, y + (c.tornoz || .09), z - .01), dob = this._w.set(0, 0, this.sent ? .12 : .05 + y * .8); if (this.sent) dob.set(0, .1, .06); this.pernas[i].liga(q, f, dob);
    }
  }
  _mc() { this.corpo.updateMatrix(); return this.corpo.matrix; }
  rotacaoMundo() { this.raiz.getWorldQuaternion(_q0); _e0.setFromQuaternion(_q0, 'YXZ'); return _e0.y; }
  viraPara(p, dt, k = 8) { const a = Math.atan2(p.x - this.pos.x, p.z - this.pos.z), d = Math.atan2(Math.sin(a - this.raiz.rotation.y), Math.cos(a - this.raiz.rotation.y)); this.raiz.rotation.y += d * suave(k, dt); return Math.abs(d); }
  detalhe(on) { this.raiz.traverse((o) => { if (o.userData.contorno) o.visible = on; }); }
}
const BAIXO = V(0, -1, 0), _q0 = new THREE.Quaternion(), _e0 = new THREE.Euler();

// ───────────── peças ─────────────
export const luva = (cor, r, punho, rp) => (k, s) => { if (punho) k.anel(rp || r * .95, r * .42, punho, { r: [Math.PI / 2, 0, 0], p: [0, r * .2, 0], a: 8, b: 14 }); k.esf(1, cor, { p: [0, -r * .72, 0], s: [r * .86, r, r * .8] }); k.esf(1, cor, { p: [-s * r * .72, -r * .45, r * .3], s: [r * .36, r * .5, r * .36], r: [0, 0, -s * .7], lod: 1 }); };
export const maozinha = (pele, r, manga) => (k, s) => { if (manga) k.anel(r * 1.0, r * .34, manga, { r: [Math.PI / 2, 0, 0], a: 7, b: 12 }); k.esf(1, pele, { p: [0, -r * .75, 0], s: [r * .92, r, r * .8] }); k.esf(1, pele, { p: [-s * r * .75, -r * .5, r * .3], s: [r * .34, r * .5, r * .34], r: [0, 0, -s * .6], lod: 1 }); };
export const sapato = (cor, L, sola = '#2a2028', cano = 0, corCano = '#fff') => (k) => { k.esf(1, cor, { p: [0, L * .3, L * .32], s: [L * .42, L * .36, L * .72] }); k.cil(L * .34, L * .38, L * .55, cor, { p: [0, L * .5, -.01] }); k.cx(L * .84, L * .13, L * 1.42, sola, { p: [0, L * .06, L * .3], raio: L * .06, seg: 1 }); if (cano) k.anel(L * .37, L * .14, corCano, { p: [0, L * .8, -.01], r: [Math.PI / 2, 0, 0], a: 8, b: 16 }); };

export function gorro(k, r, cor = '#d8322f', pelo = '#fff8ec', h = .42) {
  k.tubo([[0, -.02, 0], [0, h * .36, -.01], [r * .12, h * .74, -.03], [r * .72, h * .98, -.05], [r * 1.36, h * .74, -.04]], (t) => r * (1 - t * .84) * (t < .1 ? 1 : 1), cor, { lados: 18, passos: 20 });
  k.esf(r * .3, pelo, { p: [r * 1.46, h * .62, -.04] }); for (let i = 0; i < 16; i++) { const a = (i / 16) * 6.283; k.esf(1, pelo, { p: [Math.cos(a) * r * .99, Math.sin(i * 2.3) * .006, Math.sin(a) * r * .97], s: [r * .26, r * .25, r * .26], lod: 1, grad: .1 }); }
}

export function criaNoel(op = {}) {
  const verm = op.roupa || '#d8322f', pelo = op.pelo || '#fff8ec', barba = op.barba || pelo, pele = '#f7c9a5', preto = '#2b2630', T = new Kit(), C = new Kit(), G = new Kit();
  T.torno([[.02, .27], [.3, .29], [.455, .42], [.485, .56], [.45, .74], [.36, .9], [.2, 1.02], [.05, 1.05]], verm, { lados: 32, grad: .22 });
  for (let i = 0; i < 22; i++) { const a = (i / 22) * 6.283; T.esf(1, pelo, { p: [Math.sin(a) * .4, .335 + Math.sin(i * 1.7) * .006, Math.cos(a) * .4], s: [.085, .075, .085], lod: 1, grad: .1 }); }
  for (let i = 0; i < 5; i++) { const y = .42 + i * .125, z = [.46, .487, .465, .415, .33][i]; if (i !== 1) T.esf(1, pelo, { p: [0, y, z - .012], s: [.066, .07, .05], lod: 2, grad: .1 }); }
  T.torno([[.47, .545], [.503, .55], [.507, .6], [.503, .65], [.47, .655]], preto, { lados: 32, suave: false, grad: .1 });
  T.cx(.2, .15, .05, '#f3b63a', { p: [0, .6, .497], raio: .03 }); T.cx(.12, .075, .05, preto, { p: [0, .6, .506], raio: .015 }); T.cx(.03, .1, .05, '#ffd76a', { p: [0, .6, .512], raio: .01, seg: 1 });
  C.esf(1, pele, { s: [.3, .285, .28], lod: 3 }); C.esf(.064, '#f0957a', { p: [0, -.028, .295], grad: .3 }); for (const s of [-1, 1]) { C.esf(1, '#f39a86', { p: [s * .165, -.055, .205], s: [.072, .055, .05] }); C.esf(1, pele, { p: [s * .295, .0, .01], s: [.05, .07, .045] }); }
  const nuvem = (x, y, z, r, sx = 1, sy = 1) => C.esf(1, barba, { p: [x, y, z], s: [r * sx, r * sy, r], grad: .2 }); nuvem(0, -.29, .12, .24, 1.08, 1.02); nuvem(0, -.45, .15, .15, 1, 1.1);
  for (let i = 0; i < 9; i++) { const a = Math.PI * (1.06 + (i / 8) * .88), x = Math.cos(a) * .275, y = Math.sin(a) * .27 - .035; nuvem(x, y, .115 + Math.sin((i / 8) * Math.PI) * .045, .092); } for (const s of [-1, 1]) { nuvem(s * .272, .02, .05, .066); nuvem(s * .15, -.44, .12, .105); nuvem(s * .19, -.31, .2, .11); }
  nuvem(0, -.6, .15, .075, 1, 1.35); for (const [x, y, z, r] of [[0, .02, -.14, .2], [-.17, -.02, -.1, .15], [.17, -.02, -.1, .15], [0, -.15, -.14, .15], [-.12, -.16, -.1, .12], [.12, -.16, -.1, .12]]) nuvem(x, y, z, r);
  for (const s of [-1, 1]) { C.esf(1, barba, { p: [s * .088, -.112, .288], s: [.112, .05, .06], r: [0, s * .35, -s * .32], grad: .1 }); C.esf(1, barba, { p: [s * .185, -.128, .245], s: [.062, .035, .04], r: [0, s * .6, s * .35], grad: .1 }); }
  if (op.gorro) op.gorro(G); else gorro(G, .285, verm, pelo, .46); op.extra?.(T, C); if (op.fuligem) for (const p of [[.13, .09, .25], [-.17, -.02, .24]]) C.esf(1, '#6b5a55', { p, s: [.05, .03, .02], grad: 0 });
  return new Boneco({ alt: 1.1, cabY: 1.235, cabZ: .02, tronco: T, cabecaKit: C, chapeu: G, chapeuP: [0, .205, -.03], cab: [.3, .285, .28], omb: .375, ombX: .315, ombY: .85, quadY: .36, quadX: .17, compB: .5, rBraco: [.112, .088], corBraco: verm, rPerna: [.13, .11], corPerna: verm, peX: .175, tornoz: .17, passo: .22, cad: 4.6, passoV: 1.8, contorno: .011,
    mao: op.mao || luva(op.luva || '#2e7d57', .1, pelo, .088), pe: sapato(preto, .2, '#1b161c', 1, pelo),
    rosto: { pele, iris: op.iris || '#3f6ea8', olho: { x: .102, y: .055, rx: .056, ry: .07, rz: .04, iris: .6 }, sobr: { cor: barba, w: .06, e: .02, x: .108, y: .146, contorno: .007, sai: .8 }, boca: { y: -.19, w: .085, h: .1, a: .3, b: .4, c: .335, labio: '#a3423a', dentes: true, eps: .006, traco: .007 } } });
}

export function criaLia(op = {}) {
  const pele = '#d49464', cab = '#3f2219', pij = '#ff8fb8', pij2 = '#fff3f8', T = new Kit(), C = new Kit();
  T.torno([[.02, .15], [.14, .155], [.2, .22], [.2, .32], [.17, .44], [.115, .53], [.03, .56]], pij, { lados: 26, grad: .18 }); T.anel(.196, .02, pij2, { p: [0, .185, 0], r: [Math.PI / 2, 0, 0] });
  for (let i = 0; i < 20; i++) { const a = i * 2.4, y = .24 + ((i * .0137) % .24), r = y > .4 ? .17 - (y - .4) * .5 : .203; T.esf(1, pij2, { p: [Math.sin(a) * r, y, Math.cos(a) * r], s: .0165, lod: 1, grad: 0 }); }
  T.esf(1, pij2, { p: [-.06, .505, .1], s: [.07, .028, .045], r: [.3, 0, -.4] }); T.esf(1, pij2, { p: [.06, .505, .1], s: [.07, .028, .045], r: [.3, 0, .4] }); for (const y of [.42, .34]) T.esf(.016, '#ffd45e', { p: [0, y, y > .4 ? .18 : .204], lod: 1 });
  C.add(cabecaGeo(.27, .25, .245, .17, -.42, .5), pele); for (const s of [-1, 1]) { C.esf(1, '#ec8a6c', { p: [s * .182, -.082, .168], s: [.05, .034, .03], r: [0, s * .8, 0], grad: 0 }); for (const [x, y] of [[.1, -.062], [.128, -.05], [.118, -.082]]) C.esf(.006, '#a86a42', { p: [s * x, y, .238 - x * .27], lod: 1, grad: 0 }); C.esf(1, pele, { p: [s * .262, -.02, -.01], s: [.045, .058, .04] }); }
  C.esf(.026, '#b87246', { p: [0, -.035, .25], grad: .3 });
  // cabelo: touca, franja e dois pompons de cachinhos
  C.esf(1, cab, { p: [0, .055, -.045], s: [.29, .245, .262], lod: 3, grad: .3 }); for (const [x, y, r] of [[-.16, .15, .5], [-.085, .175, .25], [0, .185, 0], [.085, .175, -.25], [.16, .15, -.5]]) C.esf(1, cab, { p: [x, y, .15 - Math.abs(x) * .28], s: [.072, .062, .06], r: [0, 0, r], grad: .3 });
  for (const s of [-1, 1]) { C.em([s * .275, .16, -.06], [0, 0, 0], 1, (k) => { k.esf(.115, cab, { grad: .3 }); for (let i = 0; i < 16; i++) { const y = 1 - (i / 15) * 2, r = Math.sqrt(1 - y * y), a = i * 2.4; k.esf(.052, cab, { p: [Math.cos(a) * r * .1, y * .1, Math.sin(a) * r * .1], lod: 1, grad: .5 }); } }); laco(C, '#e8304a', { p: [s * .205, .215, .075], r: [-.1, s * .45, s * -.55], s: .088, curto: true }, '#ff8a96'); }
  const b = new Boneco({ alt: .72, cabY: .745, tronco: T, cabecaKit: C, cab: [.27, .25, .245], omb: .15, ombY: .475, quadY: .2, quadX: .075, compB: .26, rBraco: [.052, .044], corBraco: pij, rPerna: [.066, .058], corPerna: pij, peX: .085, tornoz: .075, passo: .13, cad: 8, passoV: 1.2, contorno: .008, pernaMax: .3, quadZs: .22,
    mao: maozinha(pele, .047, pij2), pe: (k) => { k.esf(1, '#fff6fb', { p: [0, .045, .035], s: [.066, .055, .1] }); for (const s of [-1, 1]) { k.esf(1, '#fff6fb', { p: [s * .028, .115, .045], s: [.018, .05, .014], r: [-.35, 0, -s * .25], lod: 1 }); k.esf(1, '#ffb3cc', { p: [s * .028, .115, .056], s: [.009, .034, .008], r: [-.35, 0, -s * .25], lod: 1 }); k.esf(.008, '#2b1a20', { p: [s * .024, .066, .122], lod: 1 }); } k.esf(.011, '#ff8fb8', { p: [0, .05, .137], lod: 1 }); },
    rosto: { pele, iris: '#6b3a1a', cilios: '#2a1512', olho: { x: .1, y: .005, rx: .062, ry: .078, rz: .042, iris: .64, irisY: .96 }, sobr: { cor: cab, w: .046, e: .0115, x: .102, y: .108, sai: .35 }, boca: { y: -.118, w: .078, h: .095, a: .29, b: .3, c: .262, labio: '#8c4433', falha: 1, eps: .003, traco: .0055 } } });
  b.lia = true; return b;
}

// Transforma a Lia na versão "com birra": olhos acesos, cabelo em pé, sorriso serrilhado. q de 0 a 1.
export function birra(b, q) {
  const r = b.rosto; r.matOlho.color.setRGB(mix(1, .03, q), mix(1, .01, q), mix(1, .05, q)); r.matOlho.emissive.setRGB(mix(1, .2, q), mix(1, .0, q), mix(1, .06, q)); r.matOlho.emissiveIntensity = mix(.1, .12, q);
  if (!r.irisMal) { const k = new Kit(); k.esf(1, '#fff3b0', { p: [0, 0, .03], s: [.34, .34, .12], luz: 2.2, grad: 0 }); k.esf(1, '#ff2d2d', { p: [0, 0, 0], s: [.62, .62, .1], luz: 1.3, grad: 0 }); r.irisMal = k.geo(); r.irisBem = r.iris[0].geometry; }
  for (const i of r.iris) i.geometry = q > .5 ? r.irisMal : r.irisBem; r.boca.serra = q > .5 ? 1 : 0; r.semPiscar = q > .5; b.flutua = q * .07; b.cabZ = q > .5 ? Math.sin(b.t * 1.7) * .14 : 0;
}

// ───────────── moradores do shopping ─────────────
function cabeloDe(C, tipo, cor, [a, b, c]) {
  const touca = (sy = 1, dz = -.03, dy = .05) => C.esf(1, cor, { p: [0, dy, dz], s: [a * 1.07, b * .98 * sy, c * 1.06], lod: 3, grad: .3 });
  if (tipo === 'curto') { touca(.94, -.05, .06); if (!C.semTopete) for (const x of [-.12, 0, .12]) C.esf(1, cor, { p: [x, b * .82, c * .45], s: [.09, .055, .08], grad: .3 }); }
  if (tipo === 'rabo') { touca(); for (const x of [-.13, -.03, .08]) C.esf(1, cor, { p: [x, b * .72, c * .62], s: [.095, .06, .07], r: [0, 0, .35], grad: .3 }); C.tubo([[0, b * .7, -c * .9], [0, b * .8, -c * 1.45], [.02, .0, -c * 1.75], [0, -b * .9, -c * 1.5]], (t) => .085 * (1 - t * .55) + .02, cor, { lados: 10 }); C.esf(.055, '#ffd45e', { p: [0, b * .74, -c * 1.05] }); }
  if (tipo === 'coque') { touca(.98, -.03, .055); C.esf(1, cor, { p: [0, b * 1.12, -c * .25], s: [.13, .11, .13], grad: .3 }); for (let i = 0; i < 9; i++) { const g = Math.PI * (i / 8); C.esf(.055, cor, { p: [Math.cos(g) * a * .98, Math.sin(g) * b * .5 + .1, c * .42], lod: 1, grad: .4 }); } }
  if (tipo === 'black') { for (let i = 0; i < 30; i++) { const y = 1 - (i / 29) * 1.55, r = Math.sqrt(Math.max(0, 1 - y * y)), g = i * 2.4; C.esf(.1, cor, { p: [Math.cos(g) * r * a * .92, y * b * .85 + .09, Math.sin(g) * r * c * .9 - .07], lod: 1, grad: .5 }); } }
  if (tipo === 'chanel') { touca(1.02, -.03, .045); for (const s of [-1, 1]) C.esf(1, cor, { p: [s * a * .88, -.06, .0], s: [.075, .17, .13], grad: .3 }); C.esf(1, cor, { p: [0, b * .62, c * .62], s: [.17, .055, .08], grad: .3 }); }
  if (tipo === 'careca') { for (const s of [-1, 1]) C.esf(1, cor, { p: [s * a * .92, .02, -.06], s: [.05, .09, .11], grad: .3 }); }
}

export function criaPessoa(o) {
  const e = o.esc || 1, T = new Kit(), C = new Kit(), G = o.chapeu ? new Kit() : null, cab = o.cab || [.21, .215, .2], g = o.gordo ?? .3, H = o.tronco || .62, q = o.quad || .52, y = (t) => q + t * H;
  T.torno([[.02, y(-.06)], [g * .8, y(-.04)], [g * 1.0, y(.16)], [g * (o.barriga || 1), y(.42)], [g * .92, y(.72)], [g * .62, y(.93)], [.07, y(1.02)]], o.roupa, { lados: 26, grad: .2 }); T.cil(.062, .07, .12, o.pele, { p: [0, y(1.04), 0] }); o.extra?.(T, y, g);
  C.esf(1, o.pele, { s: cab, lod: 3 }); for (const s of [-1, 1]) { C.esf(1, o.pele, { p: [s * cab[0] * .98, -.01, 0], s: [.036, .052, .034] }); C.esf(1, o.bochecha || '#ec8f7c', { p: [s * cab[0] * .6, -.06, cab[2] * .76], s: [.04, .026, .025] }); }
  C.semTopete = !!o.chapeu; C.esf(1, o.nariz || o.pele, { p: [0, -.022, cab[2] + .012], s: o.narizS || [.034, .036, .04], grad: .35 }); cabeloDe(C, o.cabelo, o.corCabelo, cab); o.rostoExtra?.(C, cab); if (G) o.chapeu(G, cab);
  const b = new Boneco({ alt: e, cabY: y(1.08) + cab[1] * .92, tronco: T, cabecaKit: C, chapeu: G, chapeuP: [0, cab[1] * .5, -.01], cab, omb: g * .86 + .02, ombY: y(.84), quadY: q - .01, quadX: g * .42, compB: o.compB || .46, rBraco: o.rBraco || [.068, .054], corBraco: o.manga || o.roupa, rPerna: o.rPerna || [.09, .07], corPerna: o.calca, peX: g * .44, tornoz: .1, passo: .24, cad: 4.6, passoV: 1.5, contorno: .009, pernaMax: q, quadZs: .42,
    mao: maozinha(o.pele, .056, o.punho), pe: o.pe || sapato(o.sapato || '#3a2a2a', .155),
    rosto: { pele: o.pele, palpebra: o.palpebra, iris: o.iris || '#4a2f1c', cilios: o.cilios, olho: { x: .078, y: .03, rx: .043, ry: .053, rz: .03, iris: .6, ...o.olho }, sobr: { cor: o.corSobr || o.corCabelo, w: .04, e: .011, x: .08, y: .108, ...o.sobr }, boca: { y: -.105, w: .062, h: .072, a: cab[0], b: cab[1] * 1.1, c: cab[2] + .008, labio: o.labio || '#9a4a3c', traco: .0045, eps: .003, ...o.boca } } });
  b.raiz.scale.setScalar(e); return b;
}

export const ELENCO = {
  wanderley: () => criaPessoa({ esc: 1.12, pele: '#8a5a3c', bochecha: '#a5644a', cabelo: 'curto', corCabelo: '#1f1614', roupa: '#33538f', calca: '#22304f', gordo: .33, barriga: 1.16, sapato: '#1b1820', compB: .5, sobr: { e: .017, w: .046 },
    extra: (T, y, g) => { T.cil(g * 1.05, g * 1.05, .07, '#17151d', { p: [0, y(.12), 0], lados: 26 }); T.cx(.09, .07, .03, '#e9c34a', { p: [0, y(.12), g * 1.06], raio: .01 }); T.add(estica(estrela2d(.052, .026), .014, .006, 1), '#ffd45e', { p: [-.13, y(.66), g * .93], r: [-.12, -.3, 0] }); T.cx(.05, .11, .04, '#17151d', { p: [.15, y(.62), g * .92], r: [-.12, .35, 0], raio: .01 }); T.cil(.007, .007, .1, '#17151d', { p: [.17, y(.8), g * .84], r: [-.2, 0, 0], lados: 6 }); T.cx(.05, .2, .03, '#1a1d2c', { p: [0, y(.72), g * .97], r: [-.16, 0, 0], raio: .012 }); },
    rostoExtra: (C, c) => { for (const s of [-1, 1]) C.esf(1, '#1f1614', { p: [s * .045, -.068, c[2] + .01], s: [.056, .022, .025], r: [0, s * .3, -s * .28] }); }, boca: { y: -.125 },
    chapeu: (G, c) => { G.cil(c[0] * 1.2, c[0] * 1.05, .1, '#28427a', { p: [0, .06, -.01], lados: 24 }); G.cil(c[0] * 1.06, c[0] * 1.06, .05, '#17151d', { p: [0, .0, -.01], lados: 24 }); G.esf(1, '#17151d', { p: [0, -.012, c[2] * .95], s: [.15, .014, .1] }); G.add(estica(estrela2d(.034, .017), .01, .004, 1), '#ffd45e', { p: [0, .062, c[2] * 1.2] }); } }),

  osvaldo: () => criaPessoa({ esc: 1.1, pele: '#d9a077', cabelo: 'careca', corCabelo: '#6b5a52', corSobr: '#6b5a52', roupa: '#c9423c', calca: '#c9423c', gordo: .235, compB: .52, rBraco: [.062, .056], punho: '#fff4e6', olho: { rx: .04, ry: .045 }, palpebra: '#c58a68', nariz: '#cf8a63', narizS: [.04, .045, .055],
    extra: (T, y, g) => { T.cil(g * 1.03, g * 1.03, .06, '#2b2630', { p: [0, y(.2), 0], lados: 26 }); T.cx(.1, .08, .03, '#d9a73a', { p: [0, y(.2), g * 1.04], raio: .012 }); for (let i = 0; i < 16; i++) { const a = (i / 16) * 6.283; T.esf(.045, '#fff4e6', { p: [Math.sin(a) * g * .86, y(-.03), Math.cos(a) * g * .86], lod: 1 }); } for (let i = 1; i < 5; i++) T.esf(.036, '#fff4e6', { p: [0, y(.2 + i * .16), g * [1.0, .98, .93, .7][i - 1]], lod: 1 }); },
    // a barba de elástico, puxada para baixo do queixo
    rostoExtra: (C, c) => { for (let i = 0; i < 7; i++) { const a = Math.PI * (1.12 + (i / 6) * .76); C.esf(.058, '#f6efe4', { p: [Math.cos(a) * .17, Math.sin(a) * .13 - .13, .1], lod: 1 }); } C.esf(1, '#f6efe4', { p: [0, -.25, .1], s: [.14, .1, .09] }); for (const s of [-1, 1]) { C.tubo([[s * .17, -.13, .08], [s * .215, .0, .0], [s * .2, .06, -.04]], .0055, '#e8dccb', { lados: 5, passos: 6 }); C.esf(1, '#b98466', { p: [s * .078, -.028, c[2] * .9], s: [.034, .01, .012], lod: 1 }); } },
    chapeu: (G, c) => gorro(G, c[0] * 1.0, '#c9423c', '#fff4e6', .32),
    pe: (k) => { k.cx(.13, .03, .27, '#2f86d6', { p: [0, .015, .06], raio: .014, seg: 1 }); k.esf(1, '#d9a077', { p: [0, .06, .05], s: [.056, .042, .12] }); k.cil(.045, .05, .1, '#d9a077', { p: [0, .1, -.02] }); for (const s of [-1, 1]) k.tubo([[0, .05, .15], [s * .035, .085, .09], [s * .055, .03, .0]], .008, '#ffd45e', { lados: 5, passos: 6 }); } }),

  keyla: () => criaPessoa({ esc: 1.04, pele: '#e8b28c', cabelo: 'rabo', corCabelo: '#c23a3a', corSobr: '#7a2a26', cilios: '#2a1418', roupa: '#1f8a66', calca: '#e23b4e', gordo: .21, punho: '#ffd45e', labio: '#c92a4a', sapato: '#1f8a66', olho: { rx: .048, ry: .058 },
    extra: (T, y, g) => { for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.283; T.add(estica(forma2d([[-.05, .05], [.05, .05], [0, -.07]]), .012, .008, 1), i % 2 ? '#ffd45e' : '#e23b4e', { p: [Math.sin(a) * g * .92, y(.0), Math.cos(a) * g * .92], r: [-.25, a, 0] }); T.add(estica(forma2d([[-.036, .035], [.036, .035], [0, -.055]]), .01, .007, 1), '#ffd45e', { p: [Math.sin(a) * g * .72, y(.86), Math.cos(a) * g * .72], r: [-.7, a, 0] }); } T.cx(.12, .055, .012, '#ffffff', { p: [.075, y(.6), g * .97], r: [-.08, .3, 0], raio: .008 }); T.cx(.085, .012, .016, '#e23b4e', { p: [.075, y(.6), g * .975], r: [-.08, .3, 0], raio: .004, seg: 1 }); },
    rostoExtra: (C, c) => { for (const s of [-1, 1]) C.esf(.024, '#ffd45e', { p: [s * c[0] * 1.03, -.075, .01], lod: 1 }); C.tubo([[.215, .02, .02], [.2, -.07, .1], [.1, -.12, .2]], .006, '#33303a', { lados: 5, passos: 8 }); C.esf(.015, '#33303a', { p: [.095, -.122, .205], lod: 1 }); C.esf(.032, '#33303a', { p: [.215, .02, .015], lod: 1 }); },
    chapeu: (G, c) => { G.tubo([[0, .0, 0], [0, .14, -.02], [.06, .27, -.07], [.17, .3, -.12]], (t) => c[0] * 1.02 * (1 - t * .9) + .008, '#1f8a66', { lados: 16, passos: 14 }); G.anel(c[0] * 1.0, .026, '#ffd45e', { p: [0, .01, 0], r: [Math.PI / 2, 0, 0] }); G.esf(.034, '#ffd45e', { p: [.19, .295, -.13] }); } }),

  neide: () => criaPessoa({ esc: .92, pele: '#e6b595', cabelo: 'coque', corCabelo: '#b9a3d6', corSobr: '#9a86b8', roupa: '#8659a8', manga: '#efe3f7', calca: '#d9b59a', gordo: .29, barriga: 1.1, tronco: .6, quad: .4, rPerna: [.06, .05], sapato: '#6a3f7d', punho: '#efe3f7', palpebra: '#d9a283',
    extra: (T, y, g) => { const c = ['#ffd45e', '#ff9fc0', '#ffffff']; for (let i = 0; i < 34; i++) { const a = i * 2.4, t = ((i * .137) % 1) * .75; const r = g * (t < .45 ? 1 + .1 * t : 1.08 - (t - .45) * .5); for (let p = 0; p < 1; p++) T.esf(1, c[i % 3], { p: [Math.sin(a) * r, y(t), Math.cos(a) * r], s: [.024, .024, .012], r: [0, a, 0], lod: 1, grad: 0 }); } T.torno([[g * .7, y(.6)], [g * 1.02, y(.62)], [g * .97, y(.76)], [g * .72, y(.93)], [.1, y(1.0)]], '#efe3f7', { lados: 26 }); for (let i = 0; i < 13; i++) { const a = -1.9 + i * .315; T.esf(.021, '#fffdf6', { p: [Math.sin(a) * .11, y(.95) - Math.cos(a) * .035, Math.cos(a) * .1 + .02], lod: 1 }); } },
    rostoExtra: (C, c) => { for (const s of [-1, 1]) { C.anel(.056, .008, '#c43c62', { p: [s * .078, .025, c[2] * .98 + .016], r: [0, s * .22, 0], a: 6, b: 20 }); C.tubo([[s * .13, .03, .19], [s * .2, .03, .08]], .006, '#c43c62', { lados: 5, passos: 3 }); C.esf(.018, '#fffdf6', { p: [s * c[0] * 1.02, -.07, .01], lod: 1 }); } C.tubo([[-.026, .03, c[2] + .022], [.026, .03, c[2] + .022]], .006, '#c43c62', { lados: 5, passos: 2 }); } }),

  neto: (i) => criaPessoa([
    { esc: .74, pele: '#a86d47', cabelo: 'black', corCabelo: '#2a1914', roupa: '#ffb02e', calca: '#2f6fb5', gordo: .2, tronco: .46, quad: .36, cab: [.25, .24, .235], olho: { x: .092, y: .01, rx: .054, ry: .066, rz: .036 }, sobr: { x: .094, y: .1 }, compB: .36, sapato: '#e23b4e' },
    { esc: .7, pele: '#eebb93', cabelo: 'chanel', corCabelo: '#7a4320', cilios: '#3a1f14', roupa: '#3fb6a8', calca: '#3fb6a8', gordo: .2, tronco: .46, quad: .34, cab: [.25, .24, .235], olho: { x: .092, y: .01, rx: .054, ry: .066, rz: .036 }, sobr: { x: .094, y: .1 }, compB: .36, sapato: '#ff7aa8' },
    { esc: .78, pele: '#d59a6d', cabelo: 'curto', corCabelo: '#1c1412', roupa: '#d8432f', calca: '#37404f', gordo: .2, tronco: .48, quad: .38, cab: [.25, .24, .235], olho: { x: .092, y: .01, rx: .054, ry: .066, rz: .036 }, sobr: { x: .094, y: .1 }, compB: .36, sapato: '#ffffff' },
  ][i]),

  mae: () => criaPessoa({ esc: 1.08, pele: '#b57a50', cabelo: 'black', corCabelo: '#3b2018', cilios: '#2a1512', roupa: '#3fa39b', calca: '#3fa39b', gordo: .22, sapato: '#ffffff', punho: '#3fa39b', labio: '#a83a44', extra: (T, y, g) => { T.cx(.07, .055, .012, '#ffffff', { p: [.08, y(.64), g * .97], r: [-.1, .3, 0], raio: .006 }); T.add(estica(coracao2d(.022), .01, .004, 1), '#e23b4e', { p: [-.085, y(.64), g * .95], r: [-.1, -.3, 0] }); T.tubo([[-.09, y(.95), .05], [-.06, y(.7), g * 1.0], [.06, y(.7), g * 1.0], [.09, y(.95), .05]], .01, '#33303a', { lados: 6 }); } }),
  pai: () => criaPessoa({ esc: 1.16, pele: '#c98f63', cabelo: 'curto', corCabelo: '#241713', roupa: '#1f3a6b', calca: '#1f3a6b', gordo: .27, barriga: 1.06, sapato: '#1b1820', extra: (T, y, g) => { for (const t of [.3, .62]) T.cil(g * (t < .5 ? 1.05 : 1.0), g * (t < .5 ? 1.06 : .97), .045, '#ffb02e', { p: [0, y(t), 0], lados: 26, luz: .25 }); }, rostoExtra: (C, c) => { C.esf(1, '#241713', { p: [0, -.13, .11], s: [.13, .07, .1] }); }, boca: { z0: .02 } }),
};
