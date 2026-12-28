// Ajudantes das cenas da temporada 2.
import { V } from '../arte/geo.js';
import { FALAS2 } from './roteiro2.js';
import { FALAS3 } from '../t3/roteiro3.js';
import { FALAS4 } from '../t4/roteiro4.js';
import { FALAS5 } from '../t5/roteiro5.js';
import { FALAS6 } from '../t6/roteiro6.js';

// põe dois personagens frente a frente, um pouco virados para a câmera
export function encara(a, b, lado = V(0, 0, 1), q = 0.34) { const d = V().subVectors(b.pos, a.pos).setY(0).normalize(), f = (x, s) => { const v = V().copy(d).multiplyScalar(s * (1 - q)).addScaledVector(lado, q); x.raiz.rotation.y = Math.atan2(v.x, v.z); }; f(a, 1); f(b, -1); a.olha(b.cabeca || b.raiz); b.olha(a.cabeca || a.raiz); }
// conversa com alguém do cenário: arruma o lugar de cada um, fala e devolve o controle
export async function papo(c, id, quem, { noel, lia, alvo, lado = V(0, 0, 1), dist = 4.6, y = 1.05, alto = 0.35, fov = 30, q, antes, op, eu = 'noel' } = {}) {
  const J = c.J, n = c.atores[eu], b = c.atores[quem], l = c.atores.lia; c.prende?.(); if (noel) n.pos.copy(noel); if (alvo) b.pos.copy(alvo); encara(n, b, lado, q); if (l && lia) { l.pos.copy(lia); l.vel = 0; l.viraPara(b.pos, 1, 99); l.olha(b.cabeca); } c.dupla(quem, { lado, dist, y, alto, fov }); antes?.(); return J.dlg.conversa(id, op);
}
// close em quem fala, reaproveitando o enquadramento da dupla
export async function diz(c, id, quem, op) { c.plano(quem === (c.heroi || 'noel') ? 'noel' : 'resposta', quem); return c.J.dlg.fala(id, op); }
export const luzPisca = async (J, v = [[0.3, 0.07], [1, 0.09], [0.22, 0.08], [1, 0.05]]) => { J.som.toca('luzfalha', { vol: 0.6 }); const e = J.motor.fx.expo; for (const [q, s] of v) { J.motor.fx.expo = q; await J.vivo(J.espera(s)); } J.motor.fx.expo = e; };
export const espera = (J, s) => J.vivo(J.espera(s));
// espera quem joga apertar o botão de ação (tecla E, toque ou controle)
export const pede = (c, rotulo) => { const J = c.J, ant = c.extra, R = J.rota; if (R.vez('e', rotulo, true)) { R.consome(); return Promise.resolve(); } R.para(); J.ui.acao(rotulo); return J.vivo(new Promise((ok) => { c.extra = (dt, t) => { ant?.(dt, t); if (J.ent.apertou('agir')) { J.ent.novo.delete('agir'); J.ui.acao(null); c.extra = ant; R.anota('e', rotulo); ok(); } }; })); };
// abre um bilhete na tela e lê em voz alta
export async function bilhete(J, id, { texto, ps = '', mudo = false } = {}) {
  const x = id ? FALAS2[id] || FALAS3[id] || FALAS4[id] || FALAS5[id] || FALAS6[id] : null, cx = J.ui.carta(0, { texto: texto || x[1], ps }); let pula; cx.el.onclick = () => pula?.(); const tira = J.ent.ouve((a) => a === 'agir' && pula?.()), m = J.ent.modo; J.ent.modo = 'menu'; J.som.toca('papel'); const s = mudo ? null : J.som.fala(id, { texto: x[1], eco: 0.25 }), t0 = performance.now(), dur = s ? 0 : 1.6; let fim = false; const an = () => { if (fim || !cx.el.isConnected) return; cx.le(s ? Math.min(1, s.t / Math.max(1, s.dur - 0.4)) : Math.min(1, (performance.now() - t0) / 1000 / dur)); requestAnimationFrame(an); }; an(); await J.vivo(Promise.race([s ? s.fim : J.espera(dur), new Promise((r) => (pula = r))])); fim = true; s?.para(); cx.le(1); if (ps) cx.lePs(1); await J.vivo(Promise.race([J.espera(ps ? 2.6 : 0.9), new Promise((r) => (pula = r))])); tira(); J.som.toca('papel', { tom: 0.9 }); cx.tira(); J.ent.modo = m; J.rota.fim('b:' + id);
}
