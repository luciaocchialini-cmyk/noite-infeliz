// Os três presentes que a Lia inventou, e o Sargento Biscoito.
import * as THREE from '../../vendor/three.module.min.js';
import { V, Kit, Mangueira, laco, presente, tubo, estica, estrela2d, forma2d, caixa } from './geo.js';
import { MAT, malha, contorna, halo, tela, toon, luzPura } from './materiais.js';
import { Rosto, HUMOR } from './gente.js';

class Brinquedo {
  constructor() { this.raiz = new THREE.Group(); this.corpo = new THREE.Group(); this.raiz.add(this.corpo); this.t = Math.random() * 5; this.acao = 0; this.vel = 0; this.mal = 0; this.humorAtual = 'feliz'; }
  poeRosto(pai, cab, op) { this.rosto = new Rosto(cab, op); pai.add(this.rosto.g); this.rosto.humor('feliz'); }
  humor(n) { this.rosto.humor(n); return this; }
  // toca a graça do brinquedo (arroto, pum, passinho)
  age(d = 1.2) { this.acao = d; }
  assombra(q) { this.mal = q; const r = this.rosto; r.matOlho.color.setRGB(1 - q * .97, 1 - q * .98, 1 - q * .95); r.matOlho.emissiveIntensity = .1 * (1 - q); if (!r.mal) { const k = new Kit(); k.esf(1, '#ff2b2b', { s: [.6, .6, .12], luz: 1.8, grad: 0 }); k.esf(1, '#fff0a8', { p: [0, 0, .05], s: [.26, .26, .1], luz: 2, grad: 0 }); r.mal = k.geo(); r.bem = r.iris[0].geometry; } for (const i of r.iris) i.geometry = q > .5 ? r.mal : r.bem; r.semPiscar = q > .5; if (r.boca) r.boca.serra = q > .5 ? 1 : 0; r.humor(q > .5 ? 'sinistra' : 'feliz'); }
  update(dt) { dt = Math.min(dt, .05); this.t += dt; this.acao = Math.max(0, this.acao - dt); this.mexe(dt, this.t); this.rosto.update(dt, this.t); }
}

class Arrotossauro extends Brinquedo {
  constructor() {
    super(); const v = '#4fae62', l = '#ff9a3d', cl = '#d9efb0', K = new Kit(), C = new Kit(); this.tipo = 'dino';
    K.torno([[.02, .06], [.16, .07], [.21, .18], [.2, .32], [.13, .46], [.03, .52]], v, { lados: 32 }); K.esf(1, cl, { p: [0, .25, .088], s: [.152, .19, .142], lod: 3, grad: .15 }); K.tubo([[0, .16, -.14], [0, .1, -.3], [.03, .09, -.44], [.08, .15, -.54]], (t) => .13 * (1 - t * .86) + .008, v, { lados: 12, passos: 16 });
    for (const [x, y, z, r] of [[.17, .3, .06, .03], [-.18, .22, .05, .036], [.14, .16, -.13, .034], [-.1, .38, -.09, .03], [.07, .35, -.14, .036], [-.14, .3, -.12, .03], [.05, .15, -.26, .028], [-.05, .15, -.34, .022]]) K.esf(1, l, { p: [x, y, z], s: r, lod: 1, grad: 0 });
    for (let i = 0; i < 6; i++) { const y = [.5, .4, .29, .2, .16, .16][i], z = [-.07, -.15, -.2, -.24, -.33, -.42][i]; K.add(new THREE.ConeGeometry(.045 - i * .004, .1 - i * .008, 8), l, { p: [0, y, z], r: [-.7 - i * .12, 0, 0] }); }
    for (const s of [-1, 1]) { K.cap(.058, .05, v, { p: [s * .1, .055, .02] }); K.esf(1, v, { p: [s * .1, .03, .06], s: [.07, .035, .1] }); for (const q of [-.03, 0, .03]) K.esf(.013, '#fff6e0', { p: [s * .1 + q, .025, .15], lod: 1 }); K.tubo([[s * .15, .36, .06], [s * .21, .32, .14], [s * .18, .32, .2]], .03, v, { lados: 7 }); }
    this.corpo.add(malha(K, { contorno: .007 })); this.cab = new THREE.Group(); this.cab.position.set(0, .56, .04); this.corpo.add(this.cab);
    C.esf(1, v, { s: [.17, .15, .16], lod: 3 }); C.esf(1, v, { p: [0, -.045, .13], s: [.135, .085, .13], lod: 3 }); for (const s of [-1, 1]) { C.esf(.011, '#2c6b3c', { p: [s * .035, .0, .25], lod: 1 }); C.esf(1, '#ff8f7a', { p: [s * .125, -.03, .13], s: [.03, .02, .025], lod: 1 }); } for (let i = 0; i < 3; i++) C.add(new THREE.ConeGeometry(.036, .085, 8), l, { p: [0, .15 - i * .02, -.02 - i * .07], r: [-.3 - i * .5, 0, 0] }); C.esf(.028, l, { p: [.1, .1, -.05], lod: 1, grad: 0 }); C.esf(.022, l, { p: [-.11, .08, -.06], lod: 1, grad: 0 });
    const m = malha(C, { contorno: .007 }); m.receiveShadow = false; this.cab.add(m); this.poeRosto(this.cab, [.17, .15, .16], { pele: v, iris: '#2a1a14', olho: { x: .078, y: .055, rx: .042, ry: .05, rz: .03, iris: .7 }, sobr: { cor: '#2c6b3c', w: .03, e: .008, x: .08, y: .12 }, boca: { em: [0, -.045, .13], a: .135, b: .11, c: .132, y: -.03, w: .085, h: .1, labio: '#2c6b3c', traco: .004, eps: .003 } });
  }
  mexe(dt, t) { const a = Math.min(1, this.acao * 3), g = Math.sin(t * 7) * this.vel; this.corpo.rotation.z = g * .12; this.corpo.position.y = Math.abs(g) * .03; const s = 1 + a * .12 * Math.sin(t * 26); this.corpo.scale.set(s, 1 + a * .08, s); this.cab.rotation.x = -a * .55 + Math.sin(t * 1.7) * .05; this.rosto.falando = a > 0; this.rosto.fala = a * (.75 + .25 * Math.sin(t * 40)); this.rosto.red = a; }
}

class Pumicornio extends Brinquedo {
  constructor() {
    super(); this.tipo = 'unicornio'; const b = '#fff4fb', r = '#ff8fcf', l = '#b99cff', a = '#7fd8ff', am = '#ffd45e', K = new Kit(), C = new Kit();
    K.esf(1, b, { p: [0, .3, -.02], s: [.18, .175, .25], lod: 3 }); for (const [x, z] of [[-.09, .12], [.09, .12], [-.09, -.15], [.09, -.15]]) { K.cap(.048, .1, b, { p: [x, .12, z] }); K.cil(.052, .056, .05, l, { p: [x, .03, z], lados: 12 }); } K.tubo([[0, .36, .14], [0, .46, .2], [0, .54, .22]], (t) => .1 - t * .02, b, { lados: 12 });
    [[r, 0], [l, .05], [a, -.05], [am, .025]].forEach(([c, x], i) => K.tubo([[x, .34 + i * .012, -.24], [x * 2, .4, -.36], [x * 2.6, .26, -.44], [x * 3, .13, -.4], [x * 3.4, .1, -.46]], (t) => .038 * (1 - t * .5), c, { lados: 7, passos: 14 })); K.add(estica(estrela2d(.05, .024), .012, .006, 1), am, { p: [.178, .31, -.08], r: [0, Math.PI / 2, 0] }); K.add(estica(estrela2d(.05, .024), .012, .006, 1), am, { p: [-.178, .31, -.08], r: [0, -Math.PI / 2, 0] });
    this.corpo.add(malha(K, { contorno: .007 })); this.cab = new THREE.Group(); this.cab.position.set(0, .63, .25); this.corpo.add(this.cab);
    C.esf(1, b, { s: [.145, .14, .145], lod: 3 }); C.esf(1, '#ffd9ea', { p: [0, -.055, .115], s: [.095, .075, .09] }); C.torno([[.034, 0], [.026, .06], [.018, .12], [.003, .19]], am, { p: [0, .12, .06], r: [.35, 0, 0], lados: 12, luz: .35 }); for (let i = 0; i < 4; i++) C.anel(.032 - i * .006, .006, '#fff0a8', { p: [0, .135 + i * .04, .066 + i * .0145], r: [Math.PI / 2 + .35, 0, 0], a: 5, b: 12 });
    for (const s of [-1, 1]) { C.esf(1, b, { p: [s * .1, .13, -.02], s: [.034, .065, .024], r: [0, 0, -s * .4] }); C.esf(1, r, { p: [s * .1, .13, .0], s: [.018, .042, .012], r: [0, 0, -s * .4], lod: 1 }); C.esf(1, '#ff9fc4', { p: [s * .105, -.035, .085], s: [.028, .02, .02], lod: 1 }); C.esf(.008, '#d58ab0', { p: [s * .03, -.035, .2], lod: 1 }); } [[r, .03], [l, -.02], [a, -.07], [am, -.11]].forEach(([c, y], i) => C.esf(1, c, { p: [.03 - i * .012, .13 - i * .055, -.05 - i * .032], s: [.062, .055, .05] })); C.esf(1, r, { p: [-.04, .13, .075], s: [.055, .036, .04], r: [0, 0, .5] });
    const m = malha(C, { contorno: .007 }); m.receiveShadow = false; this.cab.add(m); this.poeRosto(this.cab, [.145, .14, .145], { pele: b, iris: '#7a4fc0', cilios: '#5a3a80', olho: { x: .07, y: .025, rx: .038, ry: .048, rz: .028, iris: .72 }, sobr: { cor: l, w: .024, e: .006, x: .07, y: .09 }, boca: { em: [0, -.055, .115], a: .095, b: .09, c: .094, y: -.022, w: .05, h: .055, labio: '#c96a94', traco: .0035, eps: .003 } });
  }
  mexe(dt, t) { const a = Math.min(1, this.acao * 3), g = Math.abs(Math.sin(t * 6)) * this.vel; this.corpo.position.y = g * .07; this.corpo.rotation.x = g * .1 + a * .22; this.corpo.rotation.z = a * Math.sin(t * 34) * .05; this.cab.rotation.y = a * Math.sin(t * 3) * .4 + Math.sin(t * .9) * .15; this.rosto.falando = false; this.rosto.humor(this.mal > .5 ? 'sinistra' : a ? 'maravilhada' : 'fofa'); }
}

class Passinho extends Brinquedo {
  constructor() {
    super(); this.tipo = 'robo'; const az = '#3d86e0', az2 = '#2a5fae', cz = '#dfe9f5', am = '#ffd45e', K = new Kit(), C = new Kit(); this.contorno = .007;
    K.cx(.32, .3, .24, az, { p: [0, .36, 0], raio: .06, seg: 3 }); K.cx(.34, .05, .26, cz, { p: [0, .23, 0], raio: .02 }); K.cil(.05, .05, .06, cz, { p: [0, .53, 0] }); for (const s of [-1, 1]) K.esf(.045, cz, { p: [s * .18, .45, 0] }); K.cil(.1, .1, .02, az2, { p: [0, .37, .122], r: [Math.PI / 2, 0, 0], lados: 24 }); this.corpo.add(malha(K, { contorno: .007 }));
    this.barriga = new THREE.Mesh(new THREE.CircleGeometry(.082, 26), luzPura('#7af0ff')); this.barriga.position.set(0, .37, .135); this.corpo.add(this.barriga); this.halo = halo('#6ae8ff', .7, .5); this.halo.position.set(0, .37, .2); this.corpo.add(this.halo);
    this.cab = new THREE.Group(); this.cab.position.set(0, .68, 0); this.corpo.add(this.cab); C.cx(.36, .25, .26, az, { raio: .08, seg: 3 }); C.cx(.3, .185, .05, '#16233f', { p: [0, -.004, .115], raio: .045, seg: 2 }); C.cil(.012, .012, .12, cz, { p: [0, .17, 0], lados: 8 }); C.esf(.035, '#ff4d5e', { p: [0, .245, 0], luz: .8 }); for (const s of [-1, 1]) C.cil(.055, .055, .05, am, { p: [s * .195, 0, 0], r: [0, 0, Math.PI / 2], lados: 16 }); this.cab.add(malha(C, { contorno: .007 }));
    this.poeRosto(this.cab, [.5, .4, .155], { pele: '#16233f', esclera: '#dffbff', iris: '#1f9fd0', olho: { x: .068, y: .015, rx: .036, ry: .044, rz: .02, iris: .62, gira: 0, fundo: .1 }, contornoOlho: false, sobr: { cor: am, w: .024, e: .006, x: .068, y: .072 }, boca: { y: -.058, w: .05, h: .04, labio: '#7af0ff', traco: .004, eps: .004, a: .5, b: .4, c: .15 } });
    this.b = []; this.p = []; for (const s of [-1, 1]) { const m = new Mangueira(.03, .026, cz, MAT.base, 8, 8); contorna(m.malha, .006); this.corpo.add(m.malha); const k = new Kit(); k.esf(.05, am); k.cx(.03, .05, .03, am, { p: [s * -.03, -.045, .01], raio: .012 }); k.cx(.03, .05, .03, am, { p: [s * .03, -.045, .01], raio: .012 }); const h = malha(k, { contorno: .006 }); this.corpo.add(h); this.b.push({ m, h, s }); const q = new Mangueira(.036, .034, cz, MAT.base, 6, 8); contorna(q.malha, .006); this.raiz.add(q.malha); const kp = new Kit(); kp.cx(.11, .06, .17, az2, { p: [0, .03, .02], raio: .028 }); const f = malha(kp, { contorno: .006 }); this.raiz.add(f); this.p.push({ q, f, s }); } this._a = V(); this._b = V(); this._d = V();
  }
  mexe(dt, t) {
    const a = Math.min(1, this.acao * 2), b = t * 7.4, dx = a * Math.sin(b * .5) * .07; this.corpo.position.set(dx, a * Math.abs(Math.sin(b)) * .03, 0); this.corpo.rotation.set(0, a * Math.sin(b * .5) * .5, a * Math.sin(b) * .13); this.cab.rotation.set(0, a * Math.sin(b * .5 + 1) * .4 + Math.sin(t) * .15, a * Math.sin(b + 1) * .15);
    this.b.forEach(({ m, h, s }) => { this._a.set(s * .18, .45, 0); this._b.set(s * (.27 + a * .05), .3 + a * (.17 + .15 * Math.sin(b + s * 1.6)), .06 + a * .1 * Math.cos(b)); m.liga(this._a, this._b, this._d.set(s * .06, -.02, -.02)); h.position.copy(this._b); });
    this.p.forEach(({ q, f, s }) => { const y = Math.max(0, Math.sin(b + (s > 0 ? 0 : Math.PI))) * .09 * a + Math.max(0, Math.sin(t * 8 + (s > 0 ? 0 : Math.PI))) * .06 * this.vel, x = s * (.085 + a * .05 * Math.sin(b * .5) * s); f.position.set(x, y, a * .06 * Math.cos(b + s)); f.rotation.y = a * Math.sin(b) * .5 * s; this._a.set(s * .08 + dx, .24, 0); this._b.set(x, y + .06, f.position.z); q.liga(this._a, this._b, this._d.set(s * .03 * a, 0, .02)); });
    const c = this.mal > .5 ? [1, .12, .1] : a ? [.5 + .5 * Math.sin(b), .5 + .5 * Math.sin(b + 2), .5 + .5 * Math.sin(b + 4)] : [.48, .94, 1]; this.barriga.material.color.setRGB(...c).multiplyScalar(.8 + .3 * Math.sin(t * 5)); this.halo.material.color.setRGB(...c); this.halo.material.opacity = .4 + a * .3;
  }
}
export const criaBrinquedo = (t) => (t === 'dino' ? new Arrotossauro() : t === 'unicornio' ? new Pumicornio() : new Passinho());

// Biscoito de gengibre veterano: capacete de bombom, curativo e uma mordida na perna.
export class Sargento extends Brinquedo {
  constructor() {
    super(); const K = new Kit(), b = '#c07a38', gl = '#fff6e6', s = new THREE.Shape(), arc = (x, y, r, a, c, cw) => s.absarc(x, y, r, a, c, cw); this.tipo = 'biscoito';
    s.moveTo(-.052, .2); s.absarc(-.15, .235, .038, -1.1, 1.75, true); s.bezierCurveTo(-.12, .28, -.09, .275, -.055, .29); s.absarc(0, .385, .1, 4.1, -.95, true); s.bezierCurveTo(.09, .275, .12, .28, .155, .272); s.absarc(.15, .235, .038, 1.4, -2.0, true); s.lineTo(.052, .2); s.bezierCurveTo(.06, .16, .07, .1, .085, .06); s.absarc(.075, .035, .04, .5, -2.6, true); s.lineTo(.02, .085); s.bezierCurveTo(.0, .1, -.015, .075, -.03, .09); s.bezierCurveTo(-.05, .07, -.06, .1, -.085, .085); s.bezierCurveTo(-.08, .13, -.06, .16, -.052, .2);
    K.add(estica(s, .035, .016, 3, 10), b, { p: [0, .02, 0], grad: .1 }); for (const y of [.235, .18]) K.esf(1, y > .2 ? '#e23b4e' : '#2f9a6a', { p: [0, y, .036], s: [.016, .016, .009], lod: 1 }); const zig = (p) => K.tubo(p, .0065, gl, { lados: 5, passos: 20, grad: 0 }); zig([[-.155, .28, .032], [-.142, .262, .036], [-.155, .245, .036], [-.142, .225, .034]]); zig([[.155, .28, .032], [.142, .262, .036], [.155, .245, .036], [.142, .225, .034]]); zig([[.035, .1, .034], [.055, .085, .036], [.075, .1, .036], [.095, .082, .032]]);
    K.torno([[.105, 0], [.108, .03], [.085, .075], [.03, .1], [.001, .125]], '#5a3320', { p: [0, .455, -.004], lados: 18, r: [-.08, 0, .06] }); K.anel(.107, .011, '#452616', { p: [0, .457, -.004], r: [Math.PI / 2 - .08, .06, 0], a: 6, b: 20 }); K.cx(.07, .022, .012, '#fff3df', { p: [.05, .43, .037], r: [0, 0, .55], raio: .005, seg: 1 }); K.cx(.07, .022, .012, '#fff3df', { p: [.05, .43, .0375], r: [0, 0, -.55], raio: .005, seg: 1 });
    this.corpo.add(malha(K, { contorno: .005 })); const g = new THREE.Group(); g.position.set(0, .385, 0); this.corpo.add(g); this.poeRosto(g, [.32, .32, .034], { pele: b, iris: '#3a1d10', olho: { x: .034, y: .012, rx: .019, ry: .023, rz: .014, iris: .66, gira: 0, fundo: .0 }, sobr: { cor: gl, w: .017, e: .0045, x: .035, y: .046, sai: 1 }, boca: { y: -.036, w: .036, h: .04, labio: gl, traco: .0045, a: .32, b: .32, c: .036, eps: .0022 } });
  }
  mexe(dt, t) { const f = this.rosto.fala; this.corpo.rotation.z = Math.sin(t * 3) * .05 + f * Math.sin(t * 17) * .1; this.corpo.position.y = f * .012 + Math.abs(Math.sin(t * 3)) * .004; const s = 1 + f * .06; this.corpo.scale.set(1 / s, s, 1); }
}

// Caixa do presente com tampa que salta.
export function criaEmbrulho(cor = '#2f9a8a', fita = '#ffd45e', w = .62, h = .56) {
  const g = new THREE.Group(), K = new Kit(), T = new Kit(); K.cx(w, h, w, cor, { p: [0, h / 2, 0], raio: .03 }); K.cx(w * .17, h * 1.01, w * 1.02, fita, { p: [0, h / 2, 0], raio: .012, seg: 1 }); K.cx(w * 1.02, h * 1.01, w * .17, fita, { p: [0, h / 2, 0], raio: .012, seg: 1 }); for (let i = 0; i < 20; i++) { const f = i % 4, k = i >> 2, u = [-.36, .24, -.2, .37, -.35][k] * w * (f % 3 ? -1 : 1), y = [.16, .3, .5, .62, .76][k] * h, z = (w / 2 + .002) * (f < 2 ? 1 : -1); K.esf(.03 * w / .62, '#ffffff', { p: f % 2 ? [z, y, u] : [u, y, z], s: f % 2 ? [.12, 1, 1] : [1, 1, .12], lod: 1, grad: 0 }); }
  T.cx(w * 1.08, .11, w * 1.08, cor, { raio: .03, grad: .3 }); T.cx(w * .18, .115, w * 1.1, fita, { raio: .012, seg: 1 }); T.cx(w * 1.1, .115, w * .18, fita, { raio: .012, seg: 1 }); laco(T, fita, { p: [0, .1, 0], s: .19, curto: true });
  const caixaM = malha(K, { contorno: .008 }), tampa = new THREE.Group(); tampa.add(malha(T, { contorno: .008 })); tampa.position.y = h + .02; g.add(caixaM, tampa); g.userData = { tampa, h, abre: 0 };
  g.userData.update = (dt) => { const u = g.userData; if (!u.abre) return; u.abre += dt; const t = Math.min(1, u.abre * 1.5); tampa.position.set(t * .75, u.h + Math.sin(t * Math.PI) * .75 - t * (u.h - .06), -t * .25); tampa.rotation.z = -t * 5.9; }; return g;
}

// Lanterna de mão da Lia (e do Noel): corpo amarelo e um facho de mentira.
export function criaLanterna(facho = true) {
  const g = new THREE.Group(), k = new Kit(); k.cil(0.03, 0.03, 0.15, '#ffc24a', { p: [0, 0, 0.02], r: [Math.PI / 2, 0, 0], lados: 14 }); k.cil(0.05, 0.03, 0.06, '#c8383a', { p: [0, 0, 0.12], r: [Math.PI / 2, 0, 0], lados: 16 }); k.cil(0.043, 0.043, 0.01, '#fff6cf', { p: [0, 0, 0.152], r: [Math.PI / 2, 0, 0], lados: 16, luz: 1.6 }); k.cx(0.016, 0.014, 0.03, '#2b2630', { p: [0, 0.032, 0.02], raio: 0.004, seg: 1 }); g.add(malha(k, { contorno: 0.005 }));
  if (facho) { const m = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.7, 28, 1, true).translate(0, -0.85, 0).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { f: { value: 0.5 } }, vertexShader: 'varying float v; void main(){ v = position.z / 1.7; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying float v; uniform float f; void main(){ gl_FragColor = vec4(vec3(1., .88, .55) * f * pow(1. - v, 1.6), 1.); }' })); m.position.z = 0.15; g.add(m); g.userData.facho = m; const h = halo('#ffe28a', 0.5, 0.7); h.position.z = 0.17; g.add(h); g.userData.halo = h; }
  return g;
}

// Pedaço de papel rasgado com a letra da Lia.
export function criaPedaco(tam = 0.3) { const t = tela(128, 128, (g) => { g.clearRect(0, 0, 128, 128); g.beginPath(); g.moveTo(10, 14); for (const [x, y] of [[34, 8], [58, 16], [84, 7], [118, 14], [122, 46], [114, 78], [121, 112], [92, 120], [66, 112], [38, 121], [12, 114], [17, 80], [8, 46]]) g.lineTo(x, y); g.closePath(); g.fillStyle = '#fffaf0'; g.fill(); g.strokeStyle = 'rgba(90,130,200,.5)'; g.lineWidth = 2; for (let y = 34; y < 112; y += 16) { g.beginPath(); g.moveTo(18, y); g.lineTo(112, y); g.stroke(); } g.strokeStyle = '#6a3fc0'; g.lineWidth = 4; g.lineCap = 'round'; for (let y = 30; y < 106; y += 16) { g.beginPath(); for (let x = 24; x < 104; x += 5) g.lineTo(x, y - 3 + Math.sin(x * 0.9 + y) * 4); g.stroke(); } }); const m = new THREE.Mesh(new THREE.PlaneGeometry(tam, tam), new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: 0.3, side: THREE.DoubleSide })), g = new THREE.Group(), h = halo('#ffe9a8', tam * 4.5, 0.55); g.add(m, h); g.userData = { papel: m, halo: h }; return g; }
