// Conversas: alguém fala, aparecem três etiquetas, o Papai Noel responde em voz alta e ouve a resposta.
import { NOS as N1, FALAS as F1, PERSONAGENS as P1 } from './roteiro.js';
import { NOS2, FALAS2, PERSONAGENS2 } from './t2/roteiro2.js';
import { NOS3, FALAS3, PERSONAGENS3 } from './t3/roteiro3.js';
import { NOS4, FALAS4, PERSONAGENS4 } from './t4/roteiro4.js';
import { NOS5, FALAS5, PERSONAGENS5 } from './t5/roteiro5.js';
import { NOS6, FALAS6, PERSONAGENS6 } from './t6/roteiro6.js';
import { TOTAL, temporadaDe } from './salvar.js';
import { ICO } from './interface.js';

const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
export const NOS = { ...N1, ...NOS2, ...NOS3, ...NOS4, ...NOS5, ...NOS6 }, FALAS = { ...F1, ...FALAS2, ...FALAS3, ...FALAS4, ...FALAS5, ...FALAS6 }, PERSONAGENS = { ...P1, ...PERSONAGENS2, ...PERSONAGENS3, ...PERSONAGENS4, ...PERSONAGENS5, ...PERSONAGENS6 };
const LIA = new Set(['lia', 'birra', 'falsa']);
const ECO = { monstro: 0.5, sussurro: 0.2, quase: 0.25, caixa: 0.12, cano: 0.3, segredo: 0.2, dormindo: 0.12, raptor: 0.18, professor: 0.28, livro: 0.45, corneta: 0.3 };

export class Dialogo {
  constructor(J) { this.J = J; this.at = null; this.sol = null; this.cx = null; J.motor.cadaQuadro.add((dt) => this.passo(dt)); }
  get ocupado() { return !!this.cx; }
  zera() { this.at?.f.para(); this.sol?.f.para(); this.at = this.sol = null; this.cx?.remove(); this.cx = null; this.solEl?.remove(); this.solEl = null; this._tira?.(); }
  caixa() { if (!this.cx) { this.cx = document.createElement('div'); this.cx.className = 'conversa'; this.J.ui.el.append(this.cx); } return this.cx; }
  cartao(quem, texto, fixa) { const p = PERSONAGENS[quem], e = document.createElement('div'); e.className = `fala${LIA.has(quem) ? ' lia' : ''}${fixa ? ' fixa' : ''}`; e.style.setProperty('--cor', p.cor); e.innerHTML = `<div class="nome">${esc(p.nome)}</div><div class="txt">${esc(texto).split(' ').map((w) => `<span>${w} </span>`).join('')}</div><span class="segue">${ICO.segue}</span>`; e.setAttribute('role', 'status'); return e; }
  passo(dt) {
    this.J.som.passo(dt); for (const s of [this.at, this.sol]) { if (!s) continue; const { f, pal, ator } = s, u = Math.min(1, f.t / Math.max(0.3, f.dur - 0.35)); if (pal) { const n = Math.ceil(u * pal.length * 1.06); for (let i = s.i; i < n && i < pal.length; i++) pal[i].classList.add('v'); s.i = Math.max(s.i, Math.min(n, pal.length)); } if (ator) { ator.rosto.falando = f.nivelAtual > 0.04 || (!f.carregando && f.t < f.dur - 0.2); ator.rosto.fala = f.nivelAtual; ator.rosto.red = f.red; } if (f.pan && s.segue) f.pan.move(s.segue()); }
  }
  // uma fala com cartão; quem joga pode adiantar com clique, espaço ou E
  async linha({ quem, texto, clip, humor, fica = false, eco = 0, vol = 1, aoMeio = null }) {
    const J = this.J, cx = this.caixa(), ator = J.atual?.atores?.[quem]; cx.replaceChildren(); cx.classList.remove('lado'); if (ator && humor) ator.humor(humor); const e = this.cartao(quem, texto); cx.append(e); this.sol?.f.para(); const f = J.som.fala(clip, { texto, eco, vol }), pal = e.querySelectorAll('.txt span'), at = (this.at = { f, pal, ator, i: 0 }); let sair;
    const adianta = () => { if (at.i < pal.length) { pal.forEach((p) => p.classList.add('v')); at.i = pal.length; if (fica) sair?.(); } else f.para(); }; e.onclick = adianta; const tira = J.ent.ouve((a) => { if (a === 'agir' && !document.querySelector('.veu')) adianta(); }); this._tira = tira; f.fim.then(() => pal.forEach((p) => p.classList.add('v')));
    await J.vivo(fica ? Promise.race([f.fim, new Promise((r) => { sair = r; const t = () => { if (at !== this.at) return; if (f.t > f.dur * 0.82 && !f.carregando) return r(); requestAnimationFrame(t); }; t(); })]) : f.fim); aoMeio?.(); tira(); this._tira = null;
    if (!fica) { if (ator) { ator.rosto.falando = false; ator.rosto.fala = 0; } if (this.at === at) this.at = null; } else { e.classList.add('fixa'); e.onclick = null; f.fim.then(() => { if (ator && this.at === at) { ator.rosto.falando = false; ator.rosto.fala = 0; } }); } return e;
  }
  fecha() { this.cx?.remove(); this.cx = null; }
  // fala avulsa com cartão, interrompe o jogo enquanto toca
  async fala(id, op = {}) { const [quem, texto, x = {}] = FALAS[id]; const J = this.J, m = J.ent.modo; if (J.rota.pula(id)) { const a = J.atual?.atores?.[quem], hu = op.humor || x.h; if (a && hu) a.humor(hu); if (!op.segura) this.fecha(); return; } J.som.prepara([id]); if (!op.livre) J.ent.modo = 'menu'; await J.vivo(this.linha({ quem, texto, clip: id, humor: op.humor || x.h, eco: op.eco ?? ECO[x.voz] ?? 0, vol: op.vol })); if (!op.segura) this.fecha(); if (!op.livre) J.ent.modo = m; J.rota.fim(id); }
  // fala solta: toca por cima do jogo, com legenda pequena e posição no espaço
  solta(id, { segue = null, pos = null, vol = 1, eco, corta = false } = {}) {
    if (this.J.rota.turbo) return { id, t: 0, dur: 0, fim: Promise.resolve(), para() {} }; if (this.cx || (this.sol && !corta)) return null; const J = this.J, [quem, texto, x = {}] = FALAS[id]; this.sol?.f.para(); this.solEl?.remove(); const ator = J.atual?.atores?.[quem]; if (ator && x.h && !segue) ator.humor(x.h); const f = J.som.fala(id, { texto, pos: segue ? segue() : pos, eco: eco ?? ECO[x.voz] ?? 0, vol }), cx = document.createElement('div'); cx.className = 'conversa'; const e = this.cartao(quem, texto, true); cx.append(e); cx.style.pointerEvents = e.style.pointerEvents = 'none'; J.ui.el.append(cx); this.solEl = cx; const s = (this.sol = { f, pal: e.querySelectorAll('.txt span'), ator, i: 0, segue }); f.fim.then(() => { if (ator) { ator.rosto.falando = false; ator.rosto.fala = 0; } if (this.sol === s) this.sol = null; setTimeout(() => cx.remove(), 260); }); return f;
  }
  opcoes(no, feitos) {
    const J = this.J, cx = this.caixa(); cx.classList.add('lado'); const o = document.createElement('div'); o.className = 'opcoes'; const vista = no.opcoes.some((q) => J.salvo.ja(q.n)); no.opcoes.forEach((q, i) => { const b = document.createElement('button'); const ja = feitos.has(q.n); b.className = `etiq${ja ? ' ja' : ''}${!ja && vista && !J.salvo.ja(q.n) ? ' novo' : ''}`; b.innerHTML = `<i>${ja ? ICO.certo : i + 1}</i><span>${esc(q.noel)}</span>`; b.disabled = ja; b.dataset.i = i; o.append(b); }); if (no.livre && feitos.size) { const b = document.createElement('button'); b.className = 'etiq seguir'; b.textContent = 'Seguir em frente'; b.dataset.i = 'sai'; o.append(b); } cx.append(o);
    return new Promise((ok) => { const bs = [...o.children].filter((b) => !b.disabled); let foco = -1, pronto = false; const fim = (v) => { if (!pronto || !o.isConnected) return; tira(); J.som.toca('etiqueta'); ok(v); }; setTimeout(() => (pronto = true), 180); const escolhe = (b) => fim(b.dataset.i === 'sai' ? null : no.opcoes[+b.dataset.i]); o.onclick = (e) => { const b = e.target.closest('.etiq'); if (b && !b.disabled) escolhe(b); }; const marca = (k) => { foco = (k + bs.length) % bs.length; bs.forEach((b, i) => b.classList.toggle('foco', i === foco)); bs[foco].focus({ preventScroll: true }); }; const tira = J.ent.ouve((a) => { if (document.querySelector('.veu')) return; const n = { um: 0, dois: 1, tres: 2 }[a]; if (n != null) { const b = o.children[n]; if (b && !b.disabled) escolhe(b); } else if (a === 'cima') marca(foco < 0 ? bs.length - 1 : foco - 1); else if (a === 'baixo') marca(foco + 1); else if (a === 'agir' && foco >= 0) escolhe(bs[foco]); }); this._tira = tira; });
  }
  // conversa inteira de um nó do roteiro; devolve a última opção escolhida
  async conversa(id, { aoEscolher = null } = {}) {
    const J = this.J, no = NOS[id], cena = J.atual, m = J.ent.modo, feitos = new Set(); let ult = null; J.ent.modo = 'menu'; J.ent.destrava(); J.ui.acao(null); J.ui.mostraToques(null); J.som.prepara([`${id}_f`, ...no.opcoes.flatMap((o) => [`d${o.n}n`, `d${o.n}r`])]); const eco = ECO[no.voz] ?? 0, lia = no.quem === 'lia' && no.ato < 6 && no.ato !== 4, eu = no.eu || 'noel'; if (lia) J.ui.birroVe(true);
    const R = J.rota; let abriu = false; const abre = async () => { abriu = true; if (no.fala) { cena.plano?.('abre', no.quem, id); if (no.pisca) cena.pisca?.(id); await J.vivo(this.linha({ quem: no.quem, texto: no.fala, clip: `${id}_f`, humor: no.h, fica: true, eco })); } else this.caixa().replaceChildren(); }; if (R.turbo && !R.vez('c', id, true)) R.para(); if (R.turbo) { cena.plano?.('abre', no.quem, id); if (no.pisca) cena.pisca?.(id); const a = cena.atores?.[no.quem]; if (a && no.h) a.humor(no.h); }
    for (;;) {
      let e = R.vez('c', id, true), o; if (e) { o = no.opcoes.find((q) => q.n === e[2]) || null; cena.plano?.('escolha', no.quem, id); R.consome(); } else { if (R.turbo) R.para(); if (!abriu) await abre(); cena.plano?.('escolha', no.quem, id); o = no.soResposta ? await J.vivo(this.trio(no.opcoes[0])) : await J.vivo(this.opcoes(no, feitos)); this.at?.f.para(); R.anota('c', id, o ? o.n : null); } if (!o) break; const an = cena.atores?.[eu], aq = cena.atores?.[no.quem]; feitos.add(o.n); ult = o; aoEscolher?.(o); cena.plano?.('noel', eu, id); if (R.turbo) { if (an && o.hn) an.humor(o.hn); } else await J.vivo(this.linha({ quem: eu, texto: o.noel, clip: `d${o.n}n`, humor: o.hn, eco: eco * 0.4 })); cena.plano?.('resposta', no.quem, id); if (o.da) Object.assign(J.salvo.d, o.da.presente ? { presente: o.da.presente } : {}); if (o.birra) J.mudaBirra(o.birra); if (R.turbo) { if (aq && o.h) aq.humor(o.h); } else await J.vivo(this.linha({ quem: no.quem, texto: o.r, clip: `d${o.n}r`, humor: o.h, eco })); this.marca(o.n); J.salvo.d.escolhas[id] = o.n; J.salvo.grava(); abriu = !R.turbo; R.fim('r' + o.n); if (no.enigma ? o.certo : !no.livre || feitos.size === 3) break; await J.espera(0.12);
    }
    this.fecha(); if (lia) J.ui.birroVe(false); J.ent.modo = m; return ult;
  }
  marca(n) { const novo = this.J.salvo.marca(n); this.J.ui.selos(novo); if (novo) { const t = temporadaDe(n), q = this.J.salvo.conta(t); this.J.som.toca('selo', { vol: 0.5 }); if (q % 25 === 0) this.J.ui.recado(`${q} de ${TOTAL[t]} diálogos no álbum!`); } }
  // o último diálogo: três etiquetas iguais, porque só existe uma resposta certa
  trio(o) { const J = this.J, cx = this.caixa(), e = document.createElement('div'); e.className = 'opcoes'; e.innerHTML = [1, 2, 3].map((i) => `<button class="etiq"><i>${i}</i><span>${esc(o.noel)}</span></button>`).join(''); cx.append(e); return new Promise((ok) => { const v = () => { tira(); ok(o); }; e.onclick = (x) => x.target.closest('.etiq') && v(); const tira = J.ent.ouve((a) => ['um', 'dois', 'tres'].includes(a) && v()); this._tira = tira; }); }
}
