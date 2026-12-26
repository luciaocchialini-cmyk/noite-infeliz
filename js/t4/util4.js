// Ajudantes da temporada 4: elenco, o jogo do Verdade ou Mentira, o medidor de grito e o tremor.
import { V } from '../arte/geo.js';
import { criaNoel } from '../arte/gente.js';
import { ELENCO } from '../arte/gente.js';
import { Rena } from '../arte/bichos.js';
import { criaLia2, criaFirmino, criaPitica, criaJanjao, criaNoemia, criaEvaristo } from '../t2/gente2.js';
import { espera } from '../t2/util2.js';
import { pista } from '../t2/caderno.js';
import * as D from './dinos.js';
import { AFIRMA, FALAS4, PERSONAGENS4 } from './roteiro4.js';
import { PERSONAGENS } from '../dialogo.js';

export { L3, olho, poe, carrega, espia, visita, painel, treme, escuro, claro } from '../t3/util3.js';
export const med = (J) => J.salvo.d.op.medroso;
const FAZ = { noel: criaNoel, lia: criaLia2, falsa: criaLia2, cleide: () => { const b = new Rena({ cleide: true, esc: 0.92 }); b.voa = 0; return b; }, firmino: criaFirmino, pitica: criaPitica, janjao: criaJanjao, noemia: criaNoemia, evaristo: criaEvaristo, mae: () => ELENCO.mae(), rex: D.criaRex, trice: D.criaTrice, pipoca: D.criaPipoca, raptor: () => D.criaRaptor(0), raptor1: () => D.criaRaptor(1), raptor2: () => D.criaRaptor(2), abril4: D.criaAbril, pescoco: D.criaPescoco, placas: D.criaPlacas };
const CLOSE = { noel: [2.25, 0.95, 0.04, 0.1], cleide: [1.8, 0.75, 0.05, 0.05], janjao: [2.6, 1.0, 0.0, 0.1], noemia: [2.0, 0.8, 0.05, 0.08], falsa: [1.55, 0.6, 0.06, 0.04], evaristo: [2.0, 0.8, 0.05, 0.08] };
export const gente4 = (c, ...nomes) => nomes.map((n) => { const b = c.ator(n, FAZ[n]()), q = CLOSE[n]; if (q) b.closeUp = { dist: q[0], lado: q[1], alto: q[2], baixo: q[3] }; return b; });
export const pistaDepois = (J, m) => ({ aoEscolher: (q) => { if (m[q.n]) espera(J, J.rota.turbo ? 0 : 2.4).then(() => pista(J, m[q.n])); } });
export { pista };
// sorteio que o Continuar repete igual
export const embaralha = (J, nome, n) => J.rota.valor(nome, () => { const a = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; });

// passo de bicho grande: chão treme conforme a distância
export function pisao(J, c, p, f = 1) { const d = c._pa.distanceTo(p), k = Math.max(0.12, 1 - d / 30) * f; J.som.toca('pisao', { vol: Math.min(1, k * 1.1), tom: 0.9 + Math.random() * 0.2 }); J.motor.chacoalha(0.02 * k, 0.35); c.fum?.solta(p.clone().setY(0.15), 10, { cor: ['#ffffff', '#e8dcc8'], vel: 1.6, sobe: 0.5, dur: 0.7, tam: 0.45, g: -0.4 }); }

// ───────── Verdade ou mentira ─────────
export async function afirma(J, c, id, { mostra = null } = {}) {
  const a = AFIRMA[id], t4 = J.salvo.dono(4), [quem, texto] = FALAS4[a.fala], nome = PERSONAGENS[quem]?.nome || PERSONAGENS4[quem]?.nome;
  const r = await J.rota.guarda('vm:' + id, async () => {
    c.prende?.(); await J.dlg.fala(a.fala); mostra?.(); J.som.toca('pista', { vol: 0.4, tom: 0.7 }); J.som.volMusica(0.18, 0.4); const e = document.createElement('div'); e.className = 'vm'; e.setAttribute('role', 'dialog'); e.innerHTML = `<div class="diz"><b>${nome} disse:</b>“${texto}”<small>${a.dica}</small></div><div class="areia"><i></i></div><div class="par"><button class="v1" data-v="1">É verdade!</button><button class="v0" data-v="0">É mentira!</button></div>`; J.ui.el.append(e); const m = J.ent.modo; J.ent.modo = 'menu'; J.ent.destrava(); const dur = med(J) ? 60 : 16, barra = e.querySelector('i'), ex = c.extra; let t = 0, bat = 0;
    const v = await J.vivo(new Promise((ok) => { let feito = false; const fim = (x) => { if (feito) return; feito = true; tira(); c.extra = ex; ok(x); }; e.onclick = (q) => { const b = q.target.closest('[data-v]'); if (b) fim(+b.dataset.v); }; const tira = J.ent.ouve((q) => { if (!e.isConnected) return tira(); if (document.querySelector('.veu')) return; if (q === 'um' || q === 'esq') fim(1); if (q === 'dois' || q === 'dir') fim(0); }); c.extra = (dt, tt) => { ex?.(dt, tt); t += dt; barra.style.transform = `scaleX(${Math.max(0, 1 - t / dur)})`; if ((bat -= dt) < 0) { bat = t > dur * 0.7 ? 0.4 : 1; J.som.toca('tique', { vol: 0.25 }); } if (t > dur) fim(1 - a.v); }; }));
    e.remove(); J.ent.modo = m; const ok = v === a.v; if (ok) t4.certas++; else t4.erros++; J.salvo.grava(); carimbo(J, ok ? 'Acertou!' : 'Errou!', ok); J.som.toca(ok ? 'acerto' : 'erro', { vol: 0.8 }); if (!ok) { J.motor.chacoalha(0.025, 0.7); J.som.toca('tremor', { vol: 0.7 }); } await espera(J, 1.1); J.som.volMusica(0.45, 0.8); return ok ? 1 : 0;
  });
  await J.dlg.fala(r ? a.certo : a.errado); return !!r;
}
export function carimbo(J, txt, bom) { if (J.rota.turbo) return; const e = document.createElement('div'); e.className = `carimbo ${bom ? 'bom' : 'ruim'}`; e.textContent = txt; J.ui.el.append(e); setTimeout(() => e.remove(), 1500); }

// ───────── agulha na faixa verde: puxar fita, gritar junto ─────────
export function agulha(J, c, { texto, botao, vezes = 4, som = 'puxa', larg = 0.24, vel = 0.85, bom, ruim }) {
  return J.vivo(new Promise((ok) => {
    const e = document.createElement('div'); e.className = 'grito'; e.innerHTML = `<p>${texto}</p><div class="tr"><u></u><i></i></div><div class="bar"><i></i></div><button>${botao}</button>`; J.ui.el.append(e); const u = e.querySelector('u'), ag = e.querySelector('.tr i'), ba = e.querySelector('.bar i'), W = med(J) ? larg * 1.7 : larg; let n = 0, t = 0, x = 0, a = 0.38, trava = 0.3; const ex = c.extra, nova = () => { a = 0.12 + Math.random() * (0.76 - W); u.style.left = a * 100 + '%'; u.style.width = W * 100 + '%'; ba.style.transform = `scaleX(${n / vezes})`; }; nova();
    const aperta = () => { if (trava > 0 || !e.isConnected) return; trava = 0.28; if (x >= a - 0.02 && x <= a + W + 0.02) { n++; J.som.toca(som, { vol: 0.9, tom: 0.9 + n * 0.07 }); bom?.(n); if (n >= vezes) { tira(); c.extra = ex; ba.style.transform = 'scaleX(1)'; setTimeout(() => e.remove(), 250); return ok(1); } nova(); } else { J.som.toca('erro', { vol: 0.5 }); ruim?.(); } };
    e.querySelector('button').onpointerdown = (q) => { q.preventDefault(); aperta(); }; const tira = J.ent.ouve((q) => { if (!e.isConnected) return tira(); if (q === 'agir' && !document.querySelector('.veu')) aperta(); }); c.extra = (dt, tt) => { ex?.(dt, tt); t += dt * vel * (med(J) ? 0.7 : 1) * (1 + n * 0.08); trava -= dt; x = 0.5 - 0.5 * Math.cos(t * 2.6); ag.style.left = x * 100 + '%'; };
  }));
}
// leva alguém montado: segue um objeto com deslocamento
export const V0 = V();
// anda até um lugar marcado e aperta o botão
export async function vaiAte(J, c, b, obj, sub, q, { lia = null } = {}) { J.ui.objetivo(obj, sub || ''); b.olha?.(null); if (lia) { lia.olha(null); c.segueLia(lia, b); } c.solta(b); await J.vivo(new Promise((ok) => { const pt = c.pts.poe({ r: 1.3, alto: 1, forte: true, ...q, fn: () => { c.pts.tira(pt); ok(); } }); })); c.prende(); if (lia) c.cola = null; J.ui.objetivo(null); }
// troca de enquadramento com a tela fechada
export async function corte(J, f, s = 0.22) { await J.vivo(J.motor.fecha(s)); f(); await J.vivo(J.motor.abre(s)); }
export const sozinho = (c, b) => { c.movs = c.movs.filter((m) => m.b !== b || (m.ok(), false)); };
