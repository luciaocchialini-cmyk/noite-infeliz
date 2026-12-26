// Capítulo 10: vinte telefones fora do gancho e um menino que ninguém atende.
import { V } from '../arte/geo.js';
import { clima } from '../cenas/noite.js';
import { Interna } from '../t2/interna.js';
import { espera, encara, papo, luzPisca } from '../t2/util2.js';
import { CasaAbril } from './cen_dino.js';
import { gente4, afirma, carrega, olho, poe, visita, espia, corte, L3 } from './util4.js';

export async function j_abril(J) {
  const { som, ui, dlg } = J; clima(J, { fx: { iris: 0, vinh: 0.35 } }); const o = await carrega(J, () => new CasaAbril(), 'Limpando os pés…'), c = new Interna(J, o, { alto: 2.8, recuo: 6.9, borda: 3.6 }), [n, l, ab, pip] = gente4(c, 'noel', 'lia', 'abril4', 'pipoca'); poe(n, 11.6, 4.2, -1.6); poe(l, 11.9, 5.2, -1.6); poe(pip, 12.3, 3.5, -1.6); poe(ab, 5.6, 3.9, 1.5); ab.humor('ironia'); n.humor('surpresa'); l.humor('maravilhada'); ui.hora('22h40'); ui.hud(true); await J.entra(c); som.musica('abril', { vol: 0.5 }); som.prepara(['j10_entra', 'abril1_f']); c.corta(V(9.5, 3.0, 13), V(4, 1.8, 1), 44); c.desliza(V(5.4, 2.4, 11.6), V(4.6, 1.8, 1), 0.35); J.motor.abre(1); som.toca('telefone', { vol: 0.3, tom: 1.3 }); await espera(J, 2.6); olho(c, n, -1); await dlg.fala('j10_entra');
  const D = { dist: 4.6, y: 1.0, alto: 0.34 }; c.corta(V(8, 1.9, 10.8), V(7, 1.1, 4), 40); ab.gesto = 'cima'; await Promise.all([J.vivo(c.anda(n, [V(8.2, 0, 4.3)], 2)), J.vivo(c.anda(l, [V(9.1, 0, 5.0)], 2)), J.vivo(c.anda(pip, [V(10.2, 0, 4.2)], 2))]); ab.gesto = null; await papo(c, 'abril1', 'abril4', { noel: V(7.6, 0, 4.2), alvo: V(6.3, 0, 4.2), lia: V(8.6, 0, 4.9), ...D });
  // ---- vilão ou não? ----
  n.olha(null); l.olha(null); ab.gesto = 'aponta'; ab.humor('maluca'); som.toca('risada', { vol: 0.5 }); poe(ab, 7.2, 2.8, 0.3); poe(l, 8.4, 5.2, -2); c.segueLia(l, n); let viu = false; c.solta(n);
  await visita(J, c, [
    { p: V(2.9, 0, 6.1), onde: o.listaV, alto: 0.8, r: 1.4, rotulo: 'Ler a lista', fn: async () => { viu = true; poe(n, 4.3, 5.6, -1.6); poe(l, 3.4, 5.0, -1.2); c.corta(V(3.0, 1.5, 8.6), V(2.6, 1.15, 5.65), 38); c.desliza(V(2.8, 1.45, 8.0), V(2.55, 1.15, 5.65), 0.5); l.humor('chocada'); await espera(J, 1.6); await dlg.fala('j10_lista'); c.segueLia(l, n); } },
    { p: V(6.2, 0, 1.5), onde: o.mapa, alto: 0.9, r: 1.4, rotulo: 'Ver o mapa do céu', fn: async () => { poe(n, 4.5, 1.6, 2.2); poe(l, 7.9, 1.7, -2.4); poe(ab, 9.0, 2.0, -1.4); c.corta(V(6.3, 1.7, 5.4), V(6.2, 1.7, 0.2), 38); c.desliza(V(6.3, 1.75, 4.6), V(6.3, 1.72, 0.2), 0.4); n.humor('medo'); await espera(J, 1.3); await dlg.fala('j10_mapa'); poe(ab, 7.2, 2.8, 0.3); c.segueLia(l, n); } },
    espia(J, V(4.3, 0, 3.9), o.cadeira, 'Sentar na cadeira', 'É um desenho de cadeira. Muito bem feito.', 'papel', 0.4),
    espia(J, V(8.3, 0, 7.6), V(8.3, 0.9, 6.5), 'Atender o telefonão', '“Você ligou para os bombeiros. Trote é feio. Tu, tu, tu…”', 'atende', 0.6),
    espia(J, V(10.6, 0, 2.5), V(10.9, 1.4, 1.4), 'Olhar na luneta', 'A estrela de rabo ocupa a lente inteira. E ela está de boca aberta.', 'susto', 0.6),
  ], { titulo: 'Descubra se ele é mau mesmo' }); c.prende(); c.cola = null; void viu;
  await corte(J, () => { poe(n, 7.7, 4.3); poe(ab, 6.3, 4.3); poe(l, 8.7, 5.0); encara(n, ab, L3); l.olha(ab.cabeca); ab.gesto = 'punhos'; ab.humor('maluca'); }); olho(c, ab, 1); await afirma(J, c, 'mau', { mostra: () => c.corta(V(3.6, 1.5, 7.6), V(2.15, 1.2, 5.65), 38) }); ab.gesto = null; som.musica('triste', { vol: 0.4 }); ab.humor('triste'); await papo(c, 'abril2', 'abril4', { noel: V(7.6, 0, 4.3), alvo: V(6.3, 0, 4.3), lia: V(8.6, 0, 5.0), ...D });
  // agora quem responde é o menino
  await corte(J, () => { poe(n, 4.6, 3.9, 0.8); poe(l, 7.7, 4.5); poe(ab, 6.4, 4.5); ab.sent = 0; n.olha(ab.cabeca); }); c.heroi = 'abril4'; encara(ab, l, L3); c.dupla('lia', { lado: L3, dist: 4.3, y: 0.95, alto: 0.34 }); ui.recado('Agora quem responde é o Primeiro de Abril.', 2.6); await dlg.conversa('abril3'); c.heroi = 'noel';
  await corte(J, () => { poe(n, 7.7, 4.3); poe(ab, 6.3, 4.3); poe(l, 8.7, 5.0); encara(n, ab, L3); l.olha(ab.cabeca); }); c.dupla('abril4', { lado: L3, dist: 4.6, y: 1.0, alto: 0.34 }); ab.humor('serio'); som.musica(null, { some: 0.8 }); olho(c, ab, 1, { dist: 1.5 }); await afirma(J, c, 'pedra', { mostra: () => olho(c, ab, -1, { dist: 1.5 }) });
  // ---- a luz cai ----
  await espera(J, 0.3); som.toca('tremor', { vol: 0.9 }); J.motor.chacoalha(0.025, 1.2); for (const b of [n, l, ab]) { b.olha(null); b.humor('medo'); } c.corta(V(7.6, 1.9, 11), V(7.4, 1.2, 4), 40); await luzPisca(J); J.motor.fx.expo = 0.05; som.toca('luzfalha', { vol: 0.9 }); await espera(J, 0.9); await dlg.fala('j10_luz'); await espera(J, 0.5); await dlg.fala('j10_naoeu'); som.toca('raptor', { vol: 0.9 }); som.toca('susto', { vol: 0.8 }); await espera(J, 0.7); som.toca('porta', { vol: 0.9 }); som.toca('folhas4', { vol: 0.8 }); await espera(J, 0.6); await J.vivo(J.motor.fecha(0.3)); c.sai();
}
