// Ajudantes das cenas da temporada 2.
import { V } from '../arte/geo.js';

// põe dois personagens frente a frente, um pouco virados para a câmera
export function encara(a, b, lado = V(0, 0, 1), q = 0.34) { const d = V().subVectors(b.pos, a.pos).setY(0).normalize(), f = (x, s) => { const v = V().copy(d).multiplyScalar(s * (1 - q)).addScaledVector(lado, q); x.raiz.rotation.y = Math.atan2(v.x, v.z); }; f(a, 1); f(b, -1); a.olha(b.cabeca || b.raiz); b.olha(a.cabeca || a.raiz); }
// conversa com alguém do cenário: arruma o lugar de cada um, fala e devolve o controle
export async function papo(c, id, quem, { noel, lia, alvo, lado = V(0, 0, 1), dist = 4.6, y = 1.05, alto = 0.35, fov = 30, q, antes, op } = {}) {
  const J = c.J, n = c.atores.noel, b = c.atores[quem], l = c.atores.lia; c.prende?.(); if (noel) n.pos.copy(noel); if (alvo) b.pos.copy(alvo); encara(n, b, lado, q); if (l && lia) { l.pos.copy(lia); l.vel = 0; l.viraPara(b.pos, 1, 99); l.olha(b.cabeca); } c.dupla(quem, { lado, dist, y, alto, fov }); antes?.(); return J.dlg.conversa(id, op);
}
// close em quem fala, reaproveitando o enquadramento da dupla
export async function diz(c, id, quem, op) { c.plano(quem === (c.heroi || 'noel') ? 'noel' : 'resposta', quem); return c.J.dlg.fala(id, op); }
export const luzPisca = async (J, v = [[0.3, 0.07], [1, 0.09], [0.22, 0.08], [1, 0.05]]) => { J.som.toca('luzfalha', { vol: 0.6 }); const e = J.motor.fx.expo; for (const [q, s] of v) { J.motor.fx.expo = q; await J.vivo(J.espera(s)); } J.motor.fx.expo = e; };
export const espera = (J, s) => J.vivo(J.espera(s));
// espera quem joga apertar o botão de ação (tecla E, toque ou controle)
export const pede = (c, rotulo) => { const J = c.J, ant = c.extra; J.ui.acao(rotulo); return J.vivo(new Promise((ok) => { c.extra = (dt, t) => { ant?.(dt, t); if (J.ent.apertou('agir')) { J.ent.novo.delete('agir'); J.ui.acao(null); c.extra = ant; ok(); } }; })); };
