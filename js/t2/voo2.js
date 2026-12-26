// Capítulo 1: a última carta do ano, a passageira clandestina e o voo até o Polo Norte.
import * as THREE from '../../vendor/three.module.min.js';
import { V, Kit, presente } from '../arte/geo.js';
import { malha, Faiscas } from '../arte/materiais.js';
import { clima } from '../cenas/noite.js';
import { Voo } from '../cenas/voo.js';
import { CURVA } from '../motor.js';
import { criaLia2 } from './gente2.js';
import { MarPolar, criaIceberg, criaGanso, criaArgola, criaBaleia } from './mar.js';

const lim = (x, a, b) => Math.min(b, Math.max(a, x)), _p = V();

// trenó com saco de verdade, que mexe, espirra e tem gente dentro
export function poeCarona(com, { fora = false } = {}) {
  const g = new THREE.Group(), s = new THREE.Group(), k = new Kit(), c = '#a8763f', o = '#ffc24a'; k.torno([[0.02, 0], [0.24, 0.02], [0.34, 0.26], [0.4, 0.62], [0.43, 0.9], [0.36, 1.1], [0.42, 1.24], [0.36, 1.2], [0.3, 1.06]], c, { lados: 24, grad: 0.3, s: [1.08, 1, 0.9] }); k.anel(0.365, 0.034, o, { p: [0, 1.1, 0], r: [Math.PI / 2, 0, 0], s: [1.08, 0.9, 1] }); k.cx(0.24, 0.24, 0.02, '#d8322f', { p: [0.14, 0.5, 0.375], r: [0.05, 0.3, 0.12], raio: 0.02, seg: 1 }); for (const q of [-1, 1]) k.cx(0.05, 0.012, 0.03, '#fff', { p: [0.14 + q * 0.1, 0.5 + q * 0.1, 0.39], r: [0, 0, 0.7], raio: 0.004, seg: 0 }); s.add(malha(k, { contorno: 0.011 })); s.position.set(0.3, 0.6, -0.8); g.add(s);
  const t = new THREE.Group(), kt = new Kit(); presente(kt, 0.26, 0.24, 0.26, '#2f8f86', '#ffe08a', { p: [-0.14, 1.12, 0.02], r: [0.1, 0.5, 0.15] }); presente(kt, 0.22, 0.2, 0.22, '#e8618c', '#ffffff', { p: [0.16, 1.13, -0.05], r: [-0.1, -0.4, -0.2] }); kt.esf(1, '#8a5a30', { p: [0, 1.08, 0], s: [0.36, 0.09, 0.3], lod: 2 }); t.add(malha(kt, { contorno: 0.01 })); s.add(t); const l = criaLia2(); l.gorroG.visible = l.cracha.visible = false; l.pos.set(0.3, 1.0, -0.8); l.maoFixa = [V(-0.24, 0.42, 0.4), V(0.24, 0.42, 0.4)]; g.add(l.raiz); l.raiz.visible = fora; t.visible = !fora; l.pernas.forEach((p) => (p.malha.visible = false)); l.pes.forEach((p) => (p.visible = false)); com.treno.add(g); if (com.noel) com.noel.raiz.position.x = -0.24;
  const u0 = com.update.bind(com); const C = { g, s, tampa: t, lia: l, mexe: 0, tp: 0, y: fora ? 1.4 : 0.45 }; com.update = (dt) => { u0(dt); C.tp += dt; const m = C.mexe, q = C.tp; s.rotation.z = Math.sin(q * 21) * 0.07 * m; s.scale.set(1 + Math.sin(q * 17) * 0.05 * m, 1 + Math.cos(q * 19) * 0.06 * m, 1 + Math.sin(q * 17) * 0.05 * m); l.pos.y = C.y; if (l.raiz.visible) l.update(dt); }; return C;
}

export class VooT2 extends Voo {
  constructor(J, op = {}) { super(J, { ...op, saco: false }); this.car = poeCarona(this.com, { fora: !!op.fora }); this.lia = this.car.lia; this.atores.lia = this.lia; this.dBisc = this.dDrone = this.dIso = 1; this.falaBate = 'p1_bate'; }
  plano(tipo, quem, id) {
    const { x, y } = this.com.g.position, n = this.noel, l = this.lia, dentro = this.lia.raiz.visible, m = this.retrato; this.segueCam = null; this.sobe = this._so = tipo === 'escolha' ? 0.14 : 0.06; if (quem === 'cleide') { super.plano(tipo, quem); if (dentro) l.olha(this.com.cleide.cabeca); return; }
    if (tipo === 'escolha') { const pa = V(x - 0.02, y + 1.72, -0.35), de = V(x + (m ? 0.9 : 1.5), y + 2.1, m ? 5.4 : 3.7); this.corta(de, pa, 34); this.desliza(de.clone().lerp(pa, 0.04), pa, 0.4); } else if (quem === 'lia') { const pa = V(x + 0.3, y + 2.14, -0.8), de = V(x + 1.15, y + 2.45, m ? 2.1 : 1.55); this.corta(de, pa, 34); this.desliza(de.clone().lerp(pa, 0.08), pa, 0.4); } else { const pa = V(x - 0.22, y + 1.72, -0.1), de = V(x + 0.35, y + 1.95, m ? 2.7 : 2.3); this.corta(de, pa, 36); this.desliza(de.clone().lerp(pa, 0.06), pa, 0.4); }
    if (quem === 'saco') n.olha(this.car.s); else if (dentro) { n.olha(l.cabeca); l.olha(n.cabeca); } void id;
  }
  async pulaFora() { const J = this.J, C = this.car, l = this.lia, w = C.s.getWorldPosition(V()).add(V(0, 1.2, 0)); C.mexe = 0; J.som.toca('mola', { tom: 1.25 }); J.som.toca('surpresa', { vol: 0.7 }); l.raiz.visible = true; l.humor('maravilhada'); C.tampa.visible = false; const g = l.maoFixa; l.maoFixa = null; l.gesto = 'cima'; this.fai.solta(w, 40, { cor: ['#ffd45e', '#ff8ab0', '#ffffff', '#7ae0c0'], vel: 3.2, sobe: 4, dur: 1, tam: 0.24 }); await J.vivo(J.motor.anima(0.55, (u) => (C.y = 0.45 + u * 0.95), CURVA.pula)); await J.vivo(J.espera(0.5)); l.gesto = null; l.maoFixa = g; }
}

// ───────────── mar gelado ─────────────
class VooPolar extends VooT2 {
  constructor(J) {
    super(J, { mundo: new MarPolar(), fora: true }); Object.assign(this.fab, { iceberg: criaIceberg, ganso: criaGanso }); this.est = 0; this.arg = Array.from({ length: 6 }, () => { const g = criaArgola(); g.visible = false; this.cena.add(g); return { g, on: false, p: V(), f: 0 }; }); this.bal = criaBaleia(); this.bal.visible = false; this.cena.add(this.bal); this.agua = new Faiscas(260); this.cena.add(this.agua.obj); this.livre = true;
  }
  argola(x, y, z) { const a = this.arg.find((q) => !q.on); if (!a) return; a.on = true; a.ja = false; a.p.set(lim(x, -7, 7), lim(y, 6.6, 10.6), z); a.f = Math.random() * 6; a.g.visible = true; a.g.scale.setScalar(1); }
  onda(z) {
    const r = Math.random, n = (this.nOnda = (this.nOnda ?? -1) + 1), l = r() < 0.5 ? -1 : 1; if (!this.livre) return; if (n < 2) return this.argola(n ? 4.5 : -4, 8.4, z); const k = n % 6, x = l * (2 + r() * 4), y = 7.2 + r() * 2.8;
    if (k === 2) { this.bicho('iceberg', l * 2.6, 0, z); this.argola(-l * 4.6, y, z); } else if (k === 3) { this.linhaB(x, y, z - 6, 5, -l * 0.6, 0.8); this.bicho('ganso', -x, y, z, 2.2); this.bicho('ganso', -x + 2.4, y + 0.9, z + 3, 2.2); this.argola(x, y, z + 9); } else if (k === 4) { this.bicho('nuvem', x * 0.5, y + 0.6, z, 2); this.linhaB(-l * 5, 7, z - 5, 5, 0, 0.5); } else if (k === 5) { this.bicho('iceberg', -5.6, 0, z); this.bicho('iceberg', 5.6, 0, z + 3); this.argola(0, y, z + 2); } else if (k === 0) { this.argola(x, y, z); this.argola(x - l * 3.4, y + 0.8, z + 11); this.bicho('ganso', -x, y - 0.6, z + 5, 1.6); } else { this.bicho('iceberg', x, 0, z); this.linhaB(-x, y, z - 4, 5, 0, 0.6); }
  }
  logica(dt, t) {
    super.logica(dt, t); const dz = this.vel * dt, J = this.J; this.agua.update(dt, J.motor.H); for (let i = 0; i < this.agua.n; i++) this.agua.P[i * 3 + 2] -= dz * 0.35;
    for (const a of this.arg) { if (!a.on) continue; const z0 = a.p.z; a.p.z -= dz; if (a.ja) { a.k += dt * 3; a.g.scale.setScalar(1 + a.k * 0.7); if (a.k > 1) a.on = a.g.visible = false; } a.g.position.copy(a.p); a.g.position.y += Math.sin(t * 1.5 + a.f) * 0.15; a.g.rotation.z = t * 0.9 + a.f; if (!a.ja && z0 > 1.4 && a.p.z <= 1.4 && this.voo === 'jogo') { if (Math.hypot(a.p.x - this.x, a.p.y - this.y - 0.4) < 2.5) { a.ja = true; a.k = 0; this.est++; J.ui.conta('est', this.est); J.som.toca('magia', { vol: 0.65, tom: 1 + (this.est % 6) * 0.08 }); this.fai.solta(a.p, 34, { cor: ['#ffd45e', '#fff6d0', '#7af0c0'], vel: 6, sobe: 3, dur: 0.8, tam: 0.42 }); this.lia.humor('maravilhada'); } } if (a.p.z < -12) a.on = a.g.visible = false; }
    const b = this.bal; if (b.visible) { this.uB += dt / 3.1; const u = this.uB, X = -15 + u * 30, Y = -9 + Math.sin(u * Math.PI) * 25.5, Z = 25 - u * 13; _p.set(X, Y, Z); b.position.copy(_p); b.lookAt(-15 + (u + 0.02) * 30, -9 + Math.sin(Math.min(1.02, u + 0.02) * Math.PI) * 25.5, 25 - (u + 0.02) * 13); b.rotateZ(Math.sin(u * 3.1) * 0.5); if (!this.b1 && u > 0.15) { this.b1 = 1; this.respinga(-11, 26, 60); J.som.toca('baleia', { vol: 0.9 }); } if (u > 0.4 && u < 0.72) this.agua.solta(_p.set(X + 0.4, Y + 2.2, Z - 0.6), 5, { cor: ['#bfeaff', '#ffffff', '#8fd6f5'], vel: 2.2, sobe: 5.5, dur: 1.5, tam: 0.6, g: -9 }); if (!this.b2 && u > 0.88) { this.b2 = 1; this.respinga(12, 18, 70); } if (u > 1.05) b.visible = false; }
  }
  respinga(x, z, n) { this.agua.solta(V(x, 0.4, z), n, { cor: ['#ffffff', '#bfeaff', '#7fc8ee'], vel: 5, sobe: 9, dur: 1.4, tam: 0.95, g: -12, espalha: 1.6 }); this.J.som.toca('agua', { vol: 0.8 }); }
  baleia() { this.bal.visible = true; this.uB = 0; this.b1 = this.b2 = 0; }
}

const liga = (J, ids) => J.som.prepara(ids);
// a carta fica na tela enquanto a Lia lê; clique adianta
async function leCarta(J) {
  const t1 = 'Querido Papai Noel, aqui é a Lia. Agora eu tenho 8 anos. Este ano eu não quero presente. Eu quero conhecer a sua casa.', t2 = 'Minha mãe assinou a autorização. Ela achou fofo.', ps = 'P.S.: não adianta falar não. Eu já tô no saco.', p1 = t1.split(' ').length / (t1.split(' ').length + t2.split(' ').length), cx = J.ui.carta(0, { texto: `${t1} ${t2}`, ps }); let pula; cx.el.onclick = () => pula?.(); const tira = J.ent.ouve((a) => a === 'agir' && pula?.()); J.som.toca('papel');
  const parte = async (id, f) => { const s = J.som.fala(id, { texto: 'x'.repeat(70) }), an = () => { if (!cx.el.isConnected || s.acabou) return; f(Math.min(1, s.t / Math.max(1, s.dur - 0.4))); requestAnimationFrame(an); }; an(); await J.vivo(Promise.race([s.fim, new Promise((r) => (pula = r))])); s.acabou = true; s.para(); f(1); J.rota.fim(id); };
  await parte('p1_carta', (u) => cx.le(u * p1)); await parte('p1_carta2', (u) => cx.le(p1 + u * (1 - p1) + 0.001)); await J.vivo(J.espera(0.5)); await parte('p1_ps', (u) => cx.lePs(u)); await J.vivo(J.espera(0.35)); tira(); J.som.toca('papel', { tom: 0.9 }); cx.tira();
}

export async function p_voo(J) {
  const som = J.som, ui = J.ui, dlg = J.dlg; clima(J, { curva: 0.0022, fx: { iris: 0 } }); let c = new VooT2(J); c.y = c.yCruz = 13; await J.entra(c); som.musica('voo', { vol: 0.5 }); som.laco('guizos', { vol: 0.2 }); som.laco('vento', { vol: 0.2 }); liga(J, ['p1_abre', 'p1_carta', 'p1_carta2', 'p1_ps', 'p1_leu', 'p1_espirro']); let y = c.com.g.position.y; c.segueCam = null; c.noel.humor('feliz'); c.corta(V(12, y + 5.5, 15), V(0, y + 1, 1), 40); c.desliza(V(5, y + 2.8, 8.8), V(0, y + 1.2, 1.4), 0.55, 36); const cart = ui.cartela('Um ano depois', '25 de dezembro, sete da noite.'); J.motor.abre(1); await J.vivo(J.espera(2.9)); cart.remove();
  c.plano('noel', 'noel'); c.noel.olha(null); await dlg.fala('p1_abre'); await leCarta(J); c.noel.humor('chocada'); c.plano('noel', 'noel'); await dlg.fala('p1_leu'); c.car.mexe = 1; som.toca('pano'); y = c.com.g.position.y; c.corta(V(1.5, y + 2.2, 1.2), V(0.28, y + 1.5, -0.8), 36); c.desliza(V(1.3, y + 2.1, 0.9), V(0.28, y + 1.5, -0.8), 0.5); c.noel.olha(c.car.s); await dlg.fala('p1_espirro', { eco: 0.12 }); c.noel.humor('medo'); c.car.mexe = 0.35; await dlg.conversa('ps'); y = c.com.g.position.y; c.corta(V(1.7, y + 2.5, 2.2), V(0.1, y + 1.75, -0.6), 36); c.desliza(V(1.5, y + 2.4, 1.9), V(0.1, y + 1.75, -0.6), 0.5); c.noel.olha(c.car.s); c.car.mexe = 1; await J.vivo(J.espera(0.7)); c.noel.humor('chocada'); await c.pulaFora(); await dlg.conversa('clandestina'); c.plano('resposta', 'lia'); await dlg.fala('p1_voo'); c.plano('resposta', 'cleide'); await dlg.fala('p1_voo2'); await J.vivo(J.motor.fecha(0.6)); c.sai();
  // o mar gelado
  clima(J, { curva: 0.0016, fx: { iris: 0, sat: 1.1 } }); c = new VooPolar(J); await J.entra(c); som.musica('voo', { vol: 0.8 }); c.atras(1); c.lia.humor('maravilhada'); liga(J, ['p1_argola', 'p1_ice', 'p1_baleia', 'p1_aurora', 'p1_bate1', 'p1_bate2', 'p1_bate3']); J.motor.abre(0.9); ui.recado(J.ent.toque ? 'Arraste na esquerda para voar.' : 'Voe com WASD ou setas.', 5, true); const ev = [[0.02, 'p1_argola'], [0.17, 'p1_ice'], [0.44, 'p1_baleia', () => c.baleia()], [0.68, 'p1_aurora']], d0 = c.dist, M = 1080; let i = 0; const vigia = setInterval(() => { if (J.atual !== c) return clearInterval(vigia); const u = (c.dist - d0) / M; c.livre = u < 0.33 || (u > 0.45 && u < 0.9); while (i < ev.length && u > ev[i][0] + 0.12) i++; if (i < ev.length && u > ev[i][0] && c.voo === 'jogo' && !J.rota.turbo) { const [, id, f] = ev[i]; if (f && !ev[i][3]) { f(); ev[i][3] = 1; ev[i][0] += 0.028; return; } if (dlg.solta(id)) i++; } if (u > 0.66) { const f = c.nt.aur.userData.u.f; f.value += (2.1 - f.value) * 0.04; } }, 90); ui.hud(true, { est: 0, bisc: 0 });
  await c.jogaPolar({ metros: M }); clearInterval(vigia); J.salvo.d.t2.estrelas = c.est; J.salvo.grava();
  // conversa em voo de cruzeiro e o Polo à vista
  c.vel = 13; liga(J, ['p1_pensa', 'p1_chega', 'p1_multa1', 'p1_multa2', 'p1_multa3']); som.musica('triste', { vol: 0.5 }); c.lia.humor('pensando'); await dlg.conversa('voce'); c.plano('resposta', 'lia'); await dlg.fala('p1_pensa'); som.musica('voo', { vol: 0.6 }); c.plano('resposta', 'cleide'); await dlg.fala('p1_chega'); c.plano('resposta', 'lia'); await dlg.fala('p1_multa1'); c.plano('noel', 'noel'); c.noel.olha(c.lia.cabeca); await dlg.fala('p1_multa2'); c.plano('resposta', 'lia'); await dlg.fala('p1_multa3'); await J.vivo(J.motor.fecha(0.6));
  const { sobrevoo } = await import('./praca.js'); await sobrevoo(J);
}
VooPolar.prototype.jogaPolar = function ({ metros }) { const h = this.J.ui.hud; const ui = this.J.ui, eu = this; ui.hud = function (on, o = {}) { return h.call(this, on, { bisc: o.bisc, est: eu.est }); }; return this.joga({ metros, obj: 'Voe até o Polo Norte', sub: 'Passe por dentro das argolas de luz' }).finally(() => { delete ui.hud; }); };
