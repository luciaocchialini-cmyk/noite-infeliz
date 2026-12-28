// Ajudantes da temporada 5: quem fica onde, trocas de cena, enigmas e pistas.
import { V, Kit } from '../arte/geo.js';
import { malha } from '../arte/materiais.js';
import { espera, encara } from '../t2/util2.js';
import { pista } from '../t2/caderno.js';
import { painel, treme } from '../t3/util3.js';
import { abreCasa, climaC } from './casa5.js';
import { sapatos, caixaLaco } from './gente5.js';

export { espera, encara, pista, painel, treme, climaC };
export { papo, pede, diz, bilhete, luzPisca } from '../t2/util2.js';
export { corte, agulha, pistaDepois, med, olho } from '../t4/util4.js';
export const T = Math.PI / 2;
// abre o casarão com a turma pedida, a televisão no canto e o Bolota na almofada
export async function casa5(J, { gente = ['noel', 'lia'], musica = 'casarao', vol = 0.5, hora = 'noite', iris = 0, txt, tv = 'chuva', porao = false, sotao = false, menina = false, relogio, ...op } = {}) {
  climaC(J, hora !== 'dia', iris); const c = await abreCasa(J, { hora, ...op }, txt); c.gente('tele', 'bolota', ...gente); const { atores: a, casa } = c, t = a.tele; c.poeG(t, 1, casa.salas.sala.tvP.x, casa.salas.sala.tvP.z, T); t.mostra(tv); if (!c.casa.colTv) { c.casa.colTv = { x0: 0, x1: 1.05, z0: 9.5, z1: 11.1, alto: 1.5 }; c.casa.andares[1].col.push(c.casa.colTv); } c.refazAndar(1); const b = c.poeG(a.bolota, 2, casa.salas.costura.almofada.x, casa.salas.costura.almofada.z, 0.7, 0.12); b.casa5 = true; c.temPorao = porao; if (porao) casa.salas.servico.portaP.abre(1.6); c.temSotao = sotao; if (sotao) casa.abreSotao(1); if (menina) { casa.abreMenina(1); c.refazAndar(3); } c.fundo = musica; J.ui.hud(true, { planta: true }); if (relogio) J.ui.hora(relogio); await J.entra(c); J.som.musica(musica, { vol }); return c;
}
// monta uma conversa num cômodo, com a tela fechada: gente = { nome: [x, z, ry, y] }
export async function monta(c, id, gente, f, s = 0.25) { const J = c.J; if (s) await J.vivo(J.motor.fecha(s)); c.palco(id); const a = c.andar; for (const n in c.atores) if (!(n in gente) && !['tele', 'bolota', 'maef'].includes(n)) c.tira(n); for (const n in gente) { const [x, z, ry = 0, y = 0] = gente[n], b = c.poeG(n, a, x, z, ry, y); b.sent = null; b.gesto = null; b.olha?.(null); } f?.(); c.logica(0, c.t || 0); if (s) J.motor.abre(s + 0.15); }
// devolve o controle a quem joga
export async function joga(c, andar, x, z, yaw, s = 0.25) { const J = c.J; if (s) await J.vivo(J.motor.fecha(s)); c.jogo(andar, x, z, yaw); if (s) await J.vivo(J.motor.abre(s)); }
// vai até um lugar da casa
export const vaPara = (c, titulo, q, sub = '') => { c.J.ui.objetivo(titulo, sub); if (!c.on) c.liga(); return c.J.vivo(new Promise((ok) => { const pt = c.poe({ forte: true, r: 1.25, sobre: 0.32, ...q, fn: async () => { c.pts.tira(pt); c.J.ui.objetivo(null); c.desliga(); await q.fn?.(); ok(); } }); })); };
// espera entrar num cômodo
export const entraEm = (c, nome, titulo, id, p, sub = '') => { const J = c.J; J.ui.objetivo(titulo, sub); if (!c.on) c.liga(); c.destino = p; return c.quando(nome, () => c.room === id).then((v) => { c.destino = null; J.ui.objetivo(null); c.desliga(); return v; }); };
export const caixinha5 = (velho) => { const b = caixaLaco(); b.par = sapatos(velho ? { velho: 1, s: 0.88 } : {}); return b; };
// criança e gente grande olhando para o mesmo lado
export const viraTudo = (c, p, ...n) => { for (const q of n) { const b = c.atores[q]; b.viraPara(p, 1, 99); b.olha?.(p); } };
export const giz = (f, esp = 0.004) => { const k = new Kit(); f(k); return malha(k, { contorno: esp }); };
export { V };
// três botões numéricos
export function cadeado(J, { titulo, dica, certo, ajuda }) {
  return J.rota.guarda('cad:' + titulo, () => J.vivo(new Promise((ok) => { const n = [0, 0, 0]; let erros = 0; const v = painel(J, `<h2>${titulo}</h2><p class="charada">${dica}</p><div class="cad5">${[0, 1, 2].map((i) => `<div><button data-i="${i}" data-d="1" aria-label="Mais">▲</button><b aria-live="polite">0</b><button data-i="${i}" data-d="-1" aria-label="Menos">▼</button></div>`).join('')}</div><p class="ajuda5" hidden>${ajuda}</p><div class="linha meio"><button class="bot verm" data-q="ok">Abrir</button></div>`); v.addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (b) { const i = +b.dataset.i; n[i] = (n[i] + +b.dataset.d + 10) % 10; v.querySelectorAll('.cad5 b')[i].textContent = n[i]; J.som.toca('tique', { vol: 0.5, tom: 0.9 + n[i] * 0.03 }); return; } if (!e.target.closest('[data-q=ok]')) return; if (n.join('') === certo) { J.som.toca('chave', { vol: 0.9 }); J.som.toca('acerto', { vol: 0.8 }); v.remove(); ok(1); } else { J.som.toca('erro', { vol: 0.7 }); treme(v); if (++erros > 1) v.querySelector('.ajuda5').hidden = false; } }); })));
}
// quadro de luz: a soma dos ligados precisa dar doze, e dois são sagrados
const DISJ = [['Cozinha', 5], ['Geladeira', 4], ['Chuveiro', 7], ['Televisão', 3], ['Secador', 6], ['Sofá do Bolota', 2]];
export function quadroLuz(J) {
  return J.rota.guarda('quadro5', () => J.vivo(new Promise((ok) => { const on = DISJ.map(() => 0); let erros = 0; const v = painel(J, `<h2>Quadro de luz</h2><p class="charada">Ligue só o que cabe: a soma tem que dar <b>12</b>. A geladeira e a televisão são sagradas.</p><div class="disj5">${DISJ.map(([n, a], i) => `<button data-i="${i}" aria-pressed="false"><i></i><span>${n}</span><b>${a}</b></button>`).join('')}</div><p class="soma5">Soma: <b>0</b> de 12</p><div class="linha meio"><button class="bot verm" data-q="ok">Subir a chave geral</button></div>`); v.addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); const soma = () => DISJ.reduce((s, q, i) => s + q[1] * on[i], 0); if (b) { const i = +b.dataset.i; on[i] = 1 - on[i]; b.setAttribute('aria-pressed', !!on[i]); b.classList.toggle('lig', !!on[i]); J.som.toca('interruptor', { vol: 0.8, tom: on[i] ? 1.1 : 0.85 }); const s = v.querySelector('.soma5'); s.querySelector('b').textContent = soma(); s.classList.toggle('muito', soma() > 12); return; } if (!e.target.closest('[data-q=ok]')) return; if (soma() === 12 && on[1] && on[3]) { J.som.toca('disjuntor5', { vol: 1 }); v.remove(); ok(1); } else { J.som.toca('luzfalha', { vol: 0.8 }); J.som.toca('erro', { vol: 0.5 }); treme(v); if (++erros > 1) v.querySelector('.charada').innerHTML = 'Geladeira (4) e televisão (3) ligadas. Falta um que complete <b>12</b>.'; } }); })));
}
