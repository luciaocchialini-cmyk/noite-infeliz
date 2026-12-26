// Ajudantes da temporada 3: quem é quem, enquadramentos, painéis de enigma e o jardim do hotel.
import * as THREE from '../../vendor/three.module.min.js';
import { V, Kit, sorteio } from '../arte/geo.js';
import { malha, toon, tela, Faiscas } from '../arte/materiais.js';
import { ceu, nuvem, lua } from '../arte/cidade.js';
import { pinho } from '../t2/polo.js';
import { criaNoel } from '../arte/gente.js';
import { criaLia2 } from '../t2/gente2.js';
import { texParede } from '../arte/casa.js';
import { espera } from '../t2/util2.js';
import { pista } from '../t2/caderno.js';
import { Passeio } from '../t2/passeio.js';
import { fachada } from './cen_hotel.js';
import * as G3 from './gente3.js';

export const L3 = V(0, 0, 1);
const CLOSE = { noel: [2.25, 0.95, 0.04, 0.1], vera: [1.9, 0.75, 0.05, 0.08], vespera: [2.0, 0.75, 0.05, 0.1], abobora: [2.15, 0.85, 0.02, 0.05], cupido: [1.75, 0.7, 0.08, 0.05], saci: [1.75, 0.7, 0.07, 0.05], momo: [2.6, 1.0, 0.03, 0.12], fogueira: [2.05, 0.8, 0.04, 0.08], coelho3: [2.05, 0.8, 0.1, 0.02] };
const FAZ = { noel: criaNoel, lia: criaLia2, vera: G3.criaVera, vespera: G3.criaVespera, abobora: G3.criaAbobora, cupido: G3.criaCupido, saci: G3.criaSaci, momo: G3.criaMomo, fogueira: G3.criaFogueira, coelho3: G3.criaCoelho3, trufa: G3.criaTrufa };
// põe gente na cena já com o close certo
export function gente(c, ...nomes) { return nomes.map((n) => { const b = c.ator(n, FAZ[n]()), q = CLOSE[n]; if (q) b.closeUp = { dist: q[0], lado: q[1], alto: q[2], baixo: q[3] }; return b; }); }
// noite de abril lá fora: chuva no vidro em vez de neve
let _vid; const texChuva = () => (_vid ||= tela(256, 288, (g, w, h) => { const a = g.createLinearGradient(0, 0, 0, h); a.addColorStop(0, '#151542'); a.addColorStop(0.65, '#3a3178'); a.addColorStop(1, '#5a4488'); g.fillStyle = a; g.fillRect(0, 0, w, h); const r = sorteio(12); g.fillStyle = '#1c2a48'; for (let i = 0; i < 7; i++) { const x = i * 42 - 6, y = 150 + r() * 50; for (let j = 0; j < 3; j++) { g.beginPath(); g.moveTo(x + 22, y + j * 26 - 34); g.lineTo(x + 48 + j * 4, y + j * 30 + 26); g.lineTo(x - 4 - j * 4, y + j * 30 + 26); g.fill(); } } g.fillRect(0, 246, w, 60); g.strokeStyle = 'rgba(190,205,255,.5)'; g.lineWidth = 2.4; g.lineCap = 'round'; for (let i = 0; i < 60; i++) { const x = r() * w, y = r() * h, c = r.entre(8, 26); g.beginPath(); g.moveTo(x, y); g.lineTo(x - c * 0.22, y + c); g.stroke(); } g.fillStyle = 'rgba(215,225,255,.6)'; for (let i = 0; i < 26; i++) { g.beginPath(); g.arc(r() * w, r() * h, r.entre(1.5, 4), 0, 7); g.fill(); } }));
export const carrega = (J, f, txt) => J.carregando(async (p) => { p(0.3); await new Promise((r) => setTimeout(r, 40)); const q = f(); for (const v of q.vidros || []) { v.material.map = texChuva(); v.material.needsUpdate = true; } if (q.lados && q.par3) fundoSul(q, q.par3); p(1); return q; }, txt);
// parede de trás para os contraplanos: só existe para quem olha de dentro
function fundoSul(o, par) { const w = o.x1 - o.x0, g = new THREE.PlaneGeometry(w, o.h), u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setX(i, (u.getX(i) * w) / 1.45); const m = new THREE.Mesh(g, toon({ map: texParede(par), bordaForca: 0 })); m.position.set((o.x0 + o.x1) / 2, o.h / 2, o.z1 + 0.35); m.rotation.y = Math.PI; m.material.side = THREE.FrontSide; o.g.add(m); }
// pistas que saem de uma resposta: { número: 'pista' }
export const comPista = (J, m) => ({ aoEscolher: (q) => { if (m[q.n]) espera(J, J.rota.turbo ? 0 : 2.2).then(() => pista(J, m[q.n])); } });
// close rápido numa pessoa
export const olho = (c, b, lado = 1, op = {}) => { const q = b.closeUp || { dist: 1.6, lado: 0.6, alto: 0.06, baixo: 0.04 }; c.retrata(b, { ...q, lado: q.lado * lado, fov: 32, ...op }); };
export const poe = (b, x, z, ry = 0, y = 0) => { b.pos.set(x, y, z); if (b.raiz) b.raiz.rotation.y = ry; b.vel = 0; return b; };
export const escuro = async (J, s = 0.3) => J.vivo(J.motor.fecha(s));
export const claro = async (J, s = 0.3) => J.vivo(J.motor.abre(s));
// um passeio com lista de coisas para ver: resolve quando todas as obrigatórias foram vistas
export function visita(J, c, lista, { titulo, conta = true } = {}) {
  let n = 0; const total = lista.filter((q) => !q.extra).length, diz = () => J.ui.objetivo(titulo, conta ? `${n} de ${total}` : ''); diz();
  return J.vivo(new Promise((ok) => { for (const q of lista) { const pt = c.pts.poe({ forte: !q.extra, seta: !q.extra, r: 1.25, ...q, fn: async () => { if (q.extra) return q.fn(); c.pts.tira(pt); c.prende(); J.ui.objetivo(null); await q.fn(); n++; if (n === total) return ok(); c.solta(c.atores[c.heroi || 'noel']); diz(); } }); } }));
}
export const espia = (J, p, onde, rotulo, txt, som, alto = 0.6) => ({ extra: true, p, onde, alto, rotulo, fn: async () => { if (som) J.som.toca(som, { vol: 0.7 }); J.ui.recado(txt, 3.8); } });
// painel de enigma por cima do jogo (sempre dentro de rota.guarda)
export const painel = (J, html, classe = '') => J.ui.veu(html, { leve: true, classe: 'e3 ' + classe });
export const treme = (v) => { const p = v.querySelector('.painel'); p.classList.remove('tremeu'); void p.offsetWidth; p.classList.add('tremeu'); };
// apaga ou acende tudo num interior
export function luzes(J, c, k) { c.luzK = k; for (const p of c.cm.lamp || []) p.liga(k); c.cm.lus?.liga?.(k); if (typeof c.cm.lus === 'function') c.cm.lus(k); if (c.cm.fogo) c.cm.fogo.forca = Math.max(0.15, k); J.motor.fx.expo = 0.3 + k * 0.7; }

// chuva em riscos
export class Chuva { constructor(n = 700, [w, h, d] = [30, 16, 26]) { this.n = n; this.t = [w, h, d]; const r = sorteio(4); this.p = Array.from({ length: n }, () => [r.entre(-w / 2, w / 2), r() * h, r.entre(-d / 2, d / 2), r.entre(0.8, 1.2)]); this.a = new Float32Array(n * 6); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(this.a, 3)); this.obj = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: '#a9b8f0', transparent: true, opacity: 0.42, fog: false })); this.obj.frustumCulled = false; } update(dt, c) { const [w, h, d] = this.t; for (let i = 0; i < this.n; i++) { const p = this.p[i]; p[1] -= 17 * p[3] * dt; p[0] -= 3 * dt; if (p[1] < 0) { p[1] += h; } if (p[0] < -w / 2) p[0] += w; const x = c.x + p[0], z = c.z + p[2] - 6; this.a.set([x, p[1], z, x + 0.09, p[1] + 0.5, z], i * 6); } this.obj.geometry.attributes.position.needsUpdate = true; } }

// a frente do hotel: noite de tempestade ou manhã de domingo
export class Frente extends Passeio {
  constructor(J, { dia = false } = {}) {
    super(J, 38); this.dia = dia; const s = this.cena, r = sorteio(3); s.background = new THREE.Color(dia ? '#8fd0f2' : '#1b1945'); s.fog = new THREE.Fog(dia ? '#cfeaf6' : '#2a2560', dia ? 40 : 24, dia ? 110 : 75); s.add(new THREE.HemisphereLight(dia ? '#ffffff' : '#8f96e8', dia ? '#a8c88a' : '#4a3a78', dia ? 1.55 : 1.35)); const d = (this.sol = new THREE.DirectionalLight(dia ? '#fff0cc' : '#cfd6ff', dia ? 2.3 : 1.2)); d.position.set(-8, 15, 14); d.castShadow = true; Object.assign(d.shadow.camera, { left: -14, right: 14, top: 14, bottom: -10, near: 1, far: 50 }); d.shadow.mapSize.set(2048, 2048); d.shadow.normalBias = 0.04; s.add(d);
    this.ceu = dia ? ceu({ alto: '#3f9ae0', meio: '#7cc4f0', baixo: '#c8e8f6', horizonte: '#fff0cc', estrelas: 0 }) : ceu({ alto: '#0b0d30', meio: '#241f58', baixo: '#43357a', horizonte: '#6a4a86', estrelas: 0 }); s.add(this.ceu); this.h = fachada({ dia }); this.h.position.set(0, 0, -6); s.add(this.h);
    const k = new Kit(), gr = dia ? '#86c768' : '#2c4a4a', g2 = dia ? '#74b658' : '#26413f'; k.cil(70, 70, 0.2, gr, { p: [0, -0.1, 0], lados: 48 }); for (let i = 0; i < 40; i++) { const a = r() * 6.28, q = r.entre(9, 34); k.cil(1, 1, 0.02, g2, { p: [Math.cos(a) * q, 0.005, Math.sin(a) * q], s: [r.entre(1, 3), 1, r.entre(0.7, 2)], lados: 16 }); } const cor = dia ? '#e8cfa0' : '#6a5a80', c2 = dia ? '#d9b985' : '#574a70'; k.cx(3.0, 0.05, 20, cor, { p: [0, 0.01, 8.2], raio: 0.02, seg: 0 }); for (let i = 0; i < 40; i++) k.esf(1, r() < 0.5 ? c2 : cor, { p: [r.entre(-1.4, 1.4), 0.03, -1.8 + r() * 19], s: [r.entre(0.14, 0.32), 0.03, r.entre(0.12, 0.26)], lod: 1 }); for (let i = 0; i < 22; i++) for (const q of [-1, 1]) k.esf(1, dia ? '#ffffff' : '#8a80a8', { p: [q * 1.62, 0.06, -1.6 + i * 0.9], s: [0.17, 0.12, 0.2], lod: 1 });
    // jardim: canteiros de flor (de dia) ou galhos secos (na tempestade)
    for (const q of [-1, 1]) for (let i = 0; i < 26; i++) { const x = q * r.entre(2.3, 7.4), z = r.entre(-0.6, 6.4); if (dia) { k.cil(0.012, 0.012, 0.3, '#4f9a4a', { p: [x, 0.15, z], lados: 5 }); const c = r.um(['#ff8ab0', '#ffd45e', '#ffffff', '#b08af0', '#ff9a5a']); for (let j = 0; j < 5; j++) k.esf(1, c, { p: [x + Math.cos(j * 1.257) * 0.055, 0.31, z + Math.sin(j * 1.257) * 0.055], s: [0.042, 0.022, 0.042], lod: 1 }); k.esf(0.028, '#ffb02e', { p: [x, 0.325, z], lod: 1 }); } else if (i % 3 === 0) k.tubo([[x, 0, z], [x + 0.05, 0.4, z], [x - 0.12, 0.7, z + 0.05]], (t) => 0.03 * (1 - t * 0.7), '#4a3a5a', { lados: 5, passos: 6 }); }
    for (const [x, z, h] of [[-11, -3, 5.5], [-13.5, 1, 4.4], [11.5, -2.5, 5.8], [14, 2, 4.6], [-16, -8, 7], [17, -9, 7.4], [-10.5, 6.5, 3.4], [11, 7.5, 3.6]]) pinho(k, x, z, h, { cor: dia ? '#4f9a5a' : '#294e55', neve: false }); s.add(malha(k, { contorno: 0.02 }));
    // placa torta na calçada
    const kp = new Kit(); kp.cil(0.06, 0.07, 1.5, '#6a4632', { p: [0, 0.75, 0], lados: 8 }); kp.cx(1.5, 0.74, 0.08, dia ? '#ffd98a' : '#c98a4a', { p: [0, 1.5, 0], raio: 0.04 }); const pl = malha(kp, { contorno: 0.012 }), tx = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.66), toon({ map: tela(280, 132, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#4a2a22'; g.textAlign = 'center'; g.font = "800 34px 'Baloo 2'"; g.fillText('HÓSPEDES', w / 2, 46); g.font = "700 24px 'Mali'"; g.fillText('a saída é lenta', w / 2, 92); }), transparent: true, bordaForca: 0 })); tx.position.set(0, 1.5, 0.05); pl.add(tx); pl.position.set(3.1, 0, 4.6); pl.rotation.set(0, -0.3, 0.06); s.add(pl);
    this.nuv = []; for (let i = 0; i < 9; i++) { const m = nuvem(i + 1, dia ? '#ffffff' : '#4a4486', 1.5 + (i % 3) * 0.5, false, 0.1, dia ? 0.2 : 0.6); m.position.set(-46 + i * 11.5, (dia ? 17 : 14) + (i % 3) * 4, -36 - (i % 4) * 5); s.add(m); this.nuv.push(m); } if (!dia) { this.ch = new Chuva(); s.add(this.ch.obj); const l = lua(9); void l; } this.raio = 0; this.pr = 4; this.col = [{ x0: -20, x1: -7.4, z0: -20, z1: 30, alto: 3 }, { x0: 7.4, x1: 20, z0: -20, z1: 30, alto: 3 }, { x0: -8, x1: 8, z0: -20, z1: -2.2, alto: 9 }, { x0: -8, x1: 8, z0: 13, z1: 20, alto: 3 }, { x0: 2.7, x1: 3.5, z0: 4.3, z1: 4.9, alto: 1.8 }]; this.somPasso = 'passo';
  }
  livre(b, corta) { this.sobe = 0; this.segueCam = () => { const m = this.retrato, p = b.pos; this.de.set(p.x * 0.5, m ? 4.0 : 3.2, p.z + (m ? 10.5 : 8.4)); this.para.set(p.x * 0.7, 1.6, p.z - 2); this.kCam = 4.5; this.fovAlvo = 40; }; if (corta) { this.segueCam(); this._de.copy(this.de); this._pa.copy(this.para); this.fovAt = 40; } return this; }
  trovao(f = 1) { this.raio = f; this.J.som.toca('trovao', { vol: 0.8 * f, atraso: 0.25 }); }
  logica(dt, t) { const h = this.J.motor.H; this.h.userData.update(dt, t, h); this.anda1?.passo(dt); this.fai.update(dt, h); this.fum.update(dt, h); if (this.ch) this.ch.update(dt, this._pa); for (const [i, m] of this.nuv.entries()) { m.position.x += dt * (0.25 + (i % 3) * 0.1); if (m.position.x > 56) m.position.x = -56; } if (!this.dia) { if ((this.pr -= dt) < 0) { this.pr = 7 + Math.random() * 6; this.trovao(0.55); } this.raio *= Math.pow(0.02, dt); this.sol.intensity = 1.2 + this.raio * 5; } if (this.anda1?.on) this.pts.passo(t, this.anda1.b.pos); else this.pts.esconde(); this.cola?.(dt, t); this.extra?.(dt, t); }
}
export { Faiscas };
