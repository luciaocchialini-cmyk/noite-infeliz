// Renas e trenó. A Cleide é a líder: cílios, cachecol, pisca-pisca no chifre e zero paciência.
import * as THREE from '../../vendor/three.module.min.js';
import { V, Kit, Mangueira, tubo, estica, estrela2d, presente, caixa, sorteio } from './geo.js';
import { MAT, malha, contorna, halo, tela, toon } from './materiais.js';
import { HUMOR, Rosto } from './gente.js';

const suave = (k, dt) => 1 - Math.exp(-k * dt), mix = (a, b, t) => a + (b - a) * t;

export class Rena {
  constructor({ cleide = false, cor = '#a56b3f', esc = 1 } = {}) {
    this.raiz = new THREE.Group(); this.corpo = new THREE.Group(); this.raiz.add(this.corpo); this.raiz.scale.setScalar(esc); this.t = Math.random() * 9; this.fase = Math.random() * 6; this.vel = 0; this.voa = 1;
    const clara = '#e2bd95', casco = '#3a2520', K = new Kit(), C = new Kit(); this.contorno = .01;
    K.esf(1, cor, { p: [0, .98, -.05], s: [.27, .27, .5], lod: 3 }); K.esf(1, clara, { p: [0, .86, .02], s: [.2, .19, .42] }); K.esf(1, cor, { p: [0, 1.04, .3], s: [.22, .25, .24] }); K.esf(1, cor, { p: [0, 1.0, -.4], s: [.24, .25, .22] });
    K.tubo([[0, 1.02, .34], [0, 1.24, .5], [0, 1.42, .56]], (t) => .155 - t * .045, cor, { lados: 12 }); K.esf(1, clara, { p: [0, 1.16, .52], s: [.1, .15, .08] }); K.esf(.09, '#fff6ea', { p: [0, 1.12, -.56], s: [1, 1.2, .9] });
    // arreio com guizos
    K.anel(.285, .028, '#d8322f', { p: [0, .98, .2], r: [0, 0, 0], s: [1, 1.02, 1] }); K.anel(.28, .024, '#d8322f', { p: [0, .98, -.18], s: [1, 1, 1] }); for (let i = 0; i < 7; i++) { const a = -.5 + (i / 6) * (Math.PI + 1); K.esf(.034, '#ffd45e', { p: [Math.cos(a) * .3, .98 + Math.sin(a) * .3, .2], lod: 1 }); }
    if (cleide) { K.anel(.135, .062, '#1f8a66', { p: [0, 1.25, .5], r: [1.15, 0, 0], a: 10, b: 22 }); K.anel(.137, .064, '#fff3df', { p: [0, 1.29, .52], r: [1.15, 0, 0], a: 10, b: 22, s: [1, 1, .35] }); K.tubo([[.1, 1.2, .62], [.15, 1.05, .68], [.13, .9, .66]], .055, '#1f8a66', { lados: 8 }); K.cx(.11, .05, .06, '#fff3df', { p: [.13, .9, .665], raio: .02 }); }
    this.tronco = malha(K, { contorno: this.contorno }); this.corpo.add(this.tronco);
    this.cabeca = new THREE.Group(); this.cabeca.position.set(0, 1.5, .6); this.corpo.add(this.cabeca);
    C.esf(1, cor, { s: [.185, .18, .18], lod: 3 }); C.esf(1, clara, { p: [0, -.075, .165], s: [.125, .102, .15], lod: 3 }); C.esf(1, '#4a2a22', { p: [0, -.02, .312], s: [.056, .042, .036] }); C.esf(1, '#ffffff', { p: [-.016, -.004, .342], s: [.014, .008, .006], lod: 1, luz: .5 });
    for (const s of [-1, 1]) {
      C.esf(1, cor, { p: [s * .22, .055, -.03], s: [.1, .05, .035], r: [0, 0, s * .35] }); C.esf(1, '#f0b8a0', { p: [s * .225, .052, -.004], s: [.066, .028, .02], r: [0, 0, s * .35], lod: 1 }); C.esf(1, '#ee9a80', { p: [s * .13, -.05, .12], s: [.04, .026, .03], lod: 1 });
      const g = '#ecd6ac'; C.tubo([[s * .075, .15, -.02], [s * .15, .3, -.06], [s * .28, .42, -.08], [s * .3, .6, -.03]], (t) => .028 * (1 - t * .45), g, { lados: 7 }); C.tubo([[s * .16, .31, -.06], [s * .12, .42, .0], [s * .13, .5, .03]], (t) => .022 * (1 - t * .5), g, { lados: 6 }); C.tubo([[s * .27, .41, -.08], [s * .38, .47, -.07], [s * .43, .56, -.03]], (t) => .022 * (1 - t * .5), g, { lados: 6 });
      if (cleide) [['#ff4d5e', .13, .27], ['#ffd45e', .2, .36], ['#4fd6c0', .29, .45], ['#7aa8ff', .3, .57], ['#ff8fd0', .13, .47], ['#8be86a', .4, .5]].forEach(([c, x, y]) => C.esf(.022, c, { p: [s * x, y, -.035], lod: 1, luz: 1.5 }));
    }
    C.esf(1, cor, { p: [0, .16, .06], s: [.07, .06, .06] }); this.cab = malha(C, { contorno: this.contorno }); this.cab.receiveShadow = false; this.cabeca.add(this.cab);
    this.rosto = new Rosto([.185, .18, .18], { pele: cor, palpebra: cleide ? '#8a5230' : cor, iris: cleide ? '#3d8a6a' : '#3a2418', cilios: cleide ? '#2a1512' : null, olho: { x: .085, y: .05, rx: .05, ry: .062, rz: .036, iris: .62 }, sobr: { cor: '#6b4128', w: .04, e: .0095, x: .088, y: .137 }, boca: { em: [0, -.075, .165], a: .125, b: .13, c: .152, y: -.045, w: .072, h: .075, labio: '#8a5040', traco: .0045, eps: .003 } }); this.cabeca.add(this.rosto.g);
    this.pernas = []; for (const [x, z] of [[-.13, .26], [.13, .26], [-.13, -.36], [.13, -.36]]) { const m = new Mangueira(.072, .042, cor, MAT.base); contorna(m.malha, this.contorno); this.corpo.add(m.malha); const k = new Kit(); k.cil(.045, .062, .1, casco, { p: [0, -.03, 0], lados: 12 }); const c = malha(k, { contorno: this.contorno }); this.corpo.add(c); this.pernas.push({ m, c, x, z }); }
    this.humor(cleide ? 'tedio' : 'neutro'); this._a = V(); this._b = V(); this._d = V(); this._w = V(); this.olhar = null; this.update(.016);
  }
  get pos() { return this.raiz.position; }
  humor(n) { this.rosto.humor(n); this.humorAtual = n; return this; }
  viraPara(p, dt, k = 8) { const a = Math.atan2(p.x - this.pos.x, p.z - this.pos.z), d = Math.atan2(Math.sin(a - this.raiz.rotation.y), Math.cos(a - this.raiz.rotation.y)); this.raiz.rotation.y += d * suave(k, dt); return Math.abs(d); }
  olha(a) { this.olhar = a; }
  update(dt) {
    dt = Math.min(dt, .05); this.t += dt; this.fase += dt * (this.voa ? 7.5 + this.vel * .12 : this.vel * 4); const f = this.fase, v = this.voa ? 1 : Math.min(1, this.vel), H = HUMOR[this.humorAtual];
    this.corpo.position.y = this.voa ? Math.sin(f) * .06 : Math.sin(this.t * 2) * .006; this.corpo.rotation.x = v * Math.sin(f + .6) * .07;
    this.pernas.forEach((p, i) => { const fr = i < 2, ph = f + (fr ? 0 : 2.6) + (i % 2) * .5, z = p.z + Math.sin(ph) * .34 * v + (this.voa ? (fr ? .16 : -.16) : 0), y = .1 + (this.voa ? .18 : 0) + Math.max(0, Math.cos(ph)) * .26 * v; this._a.set(p.x, .88, p.z); this._b.set(p.x * 1.05, y, z); this._d.set(0, 0, fr ? .1 * v + .02 : -.14 * v - .05); p.m.liga(this._a, this._b, this._d); p.c.position.copy(this._b); p.c.quaternion.setFromUnitVectors(BX, p.m.fim); });
    let ya = 0, pi = 0; if (this.olhar) { const p = this.olhar.isObject3D ? this.olhar.getWorldPosition(this._w) : this._w.copy(this.olhar); this.cabeca.parent.worldToLocal(p).sub(this.cabeca.position); ya = Math.atan2(p.x, p.z); pi = Math.atan2(p.y, Math.hypot(p.x, p.z)); }
    const c = this.cabeca.rotation, k = suave(5, dt); c.y = mix(c.y, Math.max(-2.2, Math.min(2.2, ya)) * .92, k); c.x = mix(c.x, Math.max(-.6, Math.min(.6, -pi)) * .8 + (this.voa ? Math.sin(f + 1) * .05 : 0), k); c.z = mix(c.z, (H?.as || 0) * .2 + Math.sin(this.t * 1.1) * .02, k); this.rosto.lookA[0] = this.olhar ? Math.max(-1, Math.min(1, (ya - c.y) * 2)) : 0; this.rosto.lookA[1] = 0; this.rosto.update(dt, this.t);
  }
}
const BX = V(0, -1, 0);

// Fita grossa em 2D a partir de uma linha: vira casco do trenó.
function fita(pts, esp) {
  const c = new THREE.CatmullRomCurve3(pts.map(([z, y]) => V(z, y, 0)), false, 'catmullrom', .5), n = 34, a = [], b = []; for (let i = 0; i <= n; i++) { const p = c.getPointAt(i / n), t = c.getTangentAt(i / n); a.push(new THREE.Vector2(p.x - t.y * esp, p.y + t.x * esp)); b.push(new THREE.Vector2(p.x + t.y * esp, p.y - t.x * esp)); } return new THREE.Shape([...a, ...b.reverse()]);
}
export const PERFIL = [[-1.28, 1.5], [-1.2, 1.1], [-1.02, .62], [-.6, .44], [.1, .42], [.66, .5], [1.02, .8], [1.2, 1.18], [1.45, 1.32], [1.5, 1.12]];

// o saco de presentes vai junto com o trenó, ou solto, quando precisa tremer
export function poeSaco(K) {
  const ouro = '#ffc24a';
    K.torno([[.02, 0], [.22, .02], [.3, .3], [.36, .72], [.42, .98], [.32, 1.2], [.35, 1.3], [.02, 1.26]], '#a8763f', { p: [0, .63, -.77], lados: 22, grad: .3, s: [1.3, 1, .82] }); K.anel(.32, .035, ouro, { p: [0, 1.83, -.77], r: [Math.PI / 2, 0, 0], s: [1.3, .86, 1] });
    presente(K, .28, .26, .28, '#2f8f86', '#ffe08a', { p: [-.17, 1.86, -.75], r: [.1, .5, .15] }); presente(K, .24, .22, .24, '#e8618c', '#ffffff', { p: [.19, 1.86, -.83], r: [-.1, -.4, -.2] }); K.add(tubo([[0, 0, 0], [0, .3, 0], [.05, .4, 0], [.13, .4, 0], [.16, .32, 0]], .03, 8), '#fff6ea', { p: [.02, 1.82, -.65] }); for (let i = 0; i < 3; i++) K.anel(.028, .014, '#e23b4e', { p: [.02, 1.89 + i * .09, -.65], r: [Math.PI / 2, .25, 0], a: 6, b: 10 });
}
export function criaTreno({ placa = true, saco = true } = {}) {
  const g = new THREE.Group(), K = new Kit(), verm = '#c92a33', ouro = '#ffc24a', verde = '#1f7a5c'; g.userData.luzes = [];
  // casco: fundo curvo + laterais
  const casco = estica(fita(PERFIL, .035), 1.24, .012, 1); K.add(casco, verm, { r: [0, -Math.PI / 2, 0], grad: .25 });
  const lado = new THREE.Shape(); lado.moveTo(-1.26, 1.44); lado.bezierCurveTo(-1.15, .95, -1.05, .5, -.6, .44); lado.lineTo(.1, .42); lado.bezierCurveTo(.7, .44, 1.0, .75, 1.18, 1.16); lado.bezierCurveTo(.92, .96, .6, .86, .25, .88); lado.bezierCurveTo(-.3, .92, -.75, 1.3, -1.26, 1.44);
  for (const s of [-1, 1]) {
    K.add(estica(lado, .05, .014, 1), verm, { p: [s * .62, 0, 0], r: [0, -Math.PI / 2, 0], grad: .35 }); const X = s * .66;
    K.tubo([[X, 1.46, -1.27], [X, 1.3, -.72], [X, 1.0, -.2], [X, .89, .25], [X, .95, .72], [X, 1.17, 1.18]], .036, ouro, { lados: 8, passos: 26 }); K.tubo([[X, 1.46, -1.27], [X, .95, -1.13], [X, .55, -.92], [X, .43, -.5], [X, .42, .1], [X, .5, .62], [X, .78, .98], [X, 1.17, 1.18]], .026, ouro, { lados: 8, passos: 34 });
    K.tubo([[X, 1.16, 1.17], [X, 1.36, 1.38], [X, 1.36, 1.56], [X, 1.2, 1.56], [X, 1.17, 1.44]], .034, ouro, { lados: 8, passos: 18 }); K.tubo([[X, 1.44, -1.26], [X, 1.62, -1.33], [X, 1.68, -1.47], [X, 1.55, -1.5]], .034, ouro, { lados: 8, passos: 14 });
    // patim
    const Y = s * .58; K.tubo([[Y, .1, -1.35], [Y, .07, -.8], [Y, .07, .6], [Y, .09, 1.2], [Y, .24, 1.62], [Y, .55, 1.78], [Y, .72, 1.6], [Y, .6, 1.46]], .042, ouro, { lados: 9, passos: 44 }); for (const z of [-.75, 0, .62]) K.tubo([[Y, .1, z], [Y * 1.02, .3, z * .96], [Y, .46, z * .9]], .03, ouro, { lados: 7, passos: 6 });
    // enfeites: estrelas e bolinhas
    K.add(estica(estrela2d(.13, .06), .02, .012, 1), ouro, { p: [s * .665, .72, -.55], r: [0, s * Math.PI / 2, 0] }); K.add(estica(estrela2d(.085, .04), .02, .01, 1), '#fff3df', { p: [s * .665, .64, .02], r: [0, s * Math.PI / 2, .3] }); K.add(estica(estrela2d(.085, .04), .02, .01, 1), '#fff3df', { p: [s * .665, .95, -.85], r: [0, s * Math.PI / 2, -.2] }); for (let i = 0; i < 6; i++) K.esf(.035, ouro, { p: [s * .675, .56 + Math.sin(i * .9) * .03, -.42 + i * .19], lod: 1 });
    // lanterna
    K.cil(.055, .07, .05, ouro, { p: [s * .6, 1.42, 1.36], lados: 10 }); K.cil(.05, .05, .12, '#ffdf8a', { p: [s * .6, 1.5, 1.36], lados: 10, luz: 1.4 }); K.cil(.02, .075, .06, ouro, { p: [s * .6, 1.59, 1.36], lados: 10 }); const h = halo('#ffc45a', .9, .55); h.position.set(s * .6, 1.5, 1.36); g.add(h);
  }
  // banco
  K.cx(1.14, .16, .5, verde, { p: [0, .74, -.18], raio: .07, seg: 3 }); K.cx(1.14, .5, .15, verde, { p: [0, 1.02, -.46], r: [-.16, 0, 0], raio: .07, seg: 3 }); for (const x of [-.36, 0, .36]) for (const y of [.95, 1.12]) K.esf(.02, ouro, { p: [x, y, -.375 - (y - .95) * .1], lod: 1 });
  if (saco) poeSaco(K);
  // neve acumulada
  const r = sorteio(4); for (let i = 0; i < 9; i++) K.esf(1, '#ffffff', { p: [r.entre(-.5, .5), .455, r.entre(.35, .8)], s: [r.entre(.08, .15), .03, r.entre(.07, .12)], lod: 1 });
  g.add(malha(K, { contorno: .011 }));
  if (placa) { const t = tela(256, 96, (c, w, h) => { c.fillStyle = '#fdf6e3'; c.beginPath(); c.roundRect(4, 4, w - 8, h - 8, 14); c.fill(); c.lineWidth = 6; c.strokeStyle = '#2f4f8a'; c.stroke(); c.fillStyle = '#2f4f8a'; c.fillRect(6, 8, w - 12, 20); c.fillStyle = '#fff'; c.font = '700 15px sans-serif'; c.textAlign = 'center'; c.fillText('POLO NORTE', w / 2, 24); c.fillStyle = '#23262f'; c.font = '800 46px sans-serif'; c.fillText('HOHO 25', w / 2, 76); }); const m = new THREE.Mesh(new THREE.PlaneGeometry(.52, .2), toon({ map: t })); m.position.set(0, .84, -1.178); m.rotation.set(-.36, Math.PI, 0); g.add(m); }
  return g;
}

// Trenó completo com quatro renas. Frente = +Z.
export function criaComitiva({ noel, saco = true } = {}) {
  const g = new THREE.Group(), treno = criaTreno({ saco }); g.add(treno); const renas = []; [['#a56b3f', -.52, 3.05, true], ['#8f5a34', .52, 3.05], ['#b47a4c', -.52, 4.75], ['#9a6238', .52, 4.75]].forEach(([cor, x, z, c]) => { const r = new Rena({ cor, cleide: !!c, esc: .92 }); r.raiz.position.set(x, 0, z); g.add(r.raiz); renas.push(r); });
  // a Cleide vai atrás, perto do chefe, para poder reclamar
  const K = new Kit(); K.tubo([[0, .72, 1.4], [0, .8, 3], [0, .84, 5]], .024, '#6b3a24', { lados: 7, passos: 10 }); for (const z of [3.0, 4.7]) K.tubo([[-.52, .92, z], [0, .8, z - .1], [.52, .92, z]], .02, '#6b3a24', { lados: 6, passos: 8 }); g.add(malha(K));
  const redeas = [-1, 1].map((s) => { const m = new Mangueira(.012, .012, '#6b3a24', MAT.base, 10, 5); g.add(m.malha); return { m, s }; });
  if (noel) { noel.raiz.position.set(0, .5, -.12); noel.sent = .36; noel.gesto = 'redea'; g.add(noel.raiz); }
  const a = V(), b = V(), d = V(0, -.25, 0);
  const o = { g, treno, renas, cleide: renas[0], noel, update(dt) { const noel = o.noel; renas.forEach((r) => r.update(dt)); for (const { m } of redeas) m.malha.visible = !!noel; if (noel) { noel.update(dt); redeas.forEach(({ m, s }, i) => { a.copy(noel.maos[i].position).applyMatrix4(noel.corpo.matrix).add(noel.raiz.position); b.set(s * .3, 1.0, 2.9); m.liga(a, b, d); }); } } }; return o;
}
