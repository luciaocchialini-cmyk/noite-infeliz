// Ponto de partida: junta motor, som, interface e diálogos, e conduz a história de capítulo em capítulo.
import { Motor } from './motor.js';
import { Entrada } from './entrada.js';
import { Som } from './som.js';
import { Interface } from './interface.js';
import { Salvo } from './salvar.js';
import { Dialogo } from './dialogo.js';

const CAPITULOS = [
  ['prologo', () => import('./cenas/voo.js')], ['voo1', () => import('./cenas/voo.js')], ['sala', () => import('./cenas/sala.js')], ['voo2', () => import('./cenas/voo.js')], ['shopping', () => import('./cenas/shopping.js')],
  ['voo3', () => import('./cenas/voo.js')], ['entrega', () => import('./cenas/sala.js')], ['terror', () => import('./cenas/terror.js')], ['final', () => import('./cenas/final.js')],
];
// qual pacote de vozes cada capítulo usa
const VOZES = { prologo: 'a1', voo1: 'a1', sala: 'a1', voo2: 'a1', shopping: 'a2', voo3: 'a3', entrega: 'a3', terror: 'a4', final: 'a5' };

class Jogo {
  constructor(dados) {
    const t = document.getElementById('tela'); this.salvo = new Salvo(dados); this.motor = new Motor(t); this.ent = new Entrada(t); this.som = new Som(); this.ui = new Interface(this); this.dlg = new Dialogo(this); this.corrida = 0; this.motor.aoFim = () => this.ent.fimDoQuadro(); this.motor.cadaQuadro.add((dt) => { this.ent.controle(); if (this.jogando) this.salvo.d.tempo += dt; });
    this.ent.ouve((a) => { if (a === 'mapa' && this.jogando && !this.motor.pausado && this.atual?.planta && !document.querySelector('.veu')) return this.pausa('planta'); if (a !== 'pausa' && !(a === 'mapa' && document.querySelector('.desenho'))) return; const f = !this.motor.pausado && document.querySelector('.veu .fecha'); if (f) return f.click(); if (this.motor.pausado) this.ui.fechaPausa?.(); else if (this.jogando) this.pausa(); }); this.ent.aoRecusar = () => this.ui.recado('Clique e arraste para olhar em volta.', 4.5); this.ent.aoDestravar = () => { if (this.jogando && !this.motor.pausado && !this.semPausa) this.pausa(); };
    for (const e of ['pointerdown', 'keydown']) addEventListener(e, () => this.liga(), { capture: true }); document.addEventListener('visibilitychange', () => { if (document.hidden) { if (this.jogando && !this.motor.pausado) this.pausa(); else this.som.pausa(true); } else if (!this.motor.pausado) this.som.pausa(false); });
    this.motor.aoPerder = () => { this.salvo.grava(); const v = this.ui.veu('<h2>O pisca-pisca queimou</h2><p>O navegador desligou a parte 3D para economizar memória. O seu progresso está guardado.</p><button class="bot verm">Religar</button>'); v.querySelector('.bot').onclick = () => location.reload(); }; this.aplicaOpcoes(true); globalThis.claude?.hot?.snapshot?.(() => ({ jogo: this.salvo.d }));
  }
  get atual() { return this.motor.atual; }
  liga() { if (this.som.ctx?.state === 'running' || this.motor.pausado) return; this.som.liga(); }
  espera(s) { return this.motor.espera(s); }
  // promessa que morre junto com a partida, caso quem joga volte ao título
  vivo(p) { const c = this.corrida; return new Promise((ok, no) => Promise.resolve(p).then((v) => c === this.corrida && ok(v), (e) => c === this.corrida && no(e))); }
  aplicaOpcoes(so) { const o = this.salvo.d.op; for (const k of ['voz', 'musica', 'efeitos']) this.som.volume(k, o[k]); this.ent.sens = o.sens; this.ent.inverte = o.inverte; this.motor.menosTreme = o.treme && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 0.12; if (this._q !== o.qualidade) { this._q = o.qualidade; this.motor.poeQualidade(o.qualidade); } if (!so) this.salvo.grava(); }
  mudaBirra(n) { const d = this.salvo.d, a = d.birra; d.birra = Math.max(0, Math.min(10, d.birra + n)); this.ui.nivelBirra(d.birra); if (d.birra > a) { this.som.toca('birra', { vol: 0.6, tom: 0.8 + d.birra * 0.06 }); } else if (d.birra < a) this.som.toca('alivio', { vol: 0.5 }); }
  pausa(aba) { if (this.motor.pausado) return; this.motor.pausado = true; this.ent.solta(); this.ent.destrava(); this.som.pausa(true); this._tiraPausa = this.ui.menuPausa(aba); }
  continua() { this.motor.pausado = false; this.som.paraAvulsa(); this.som.pausa(false); this.ent.solta(); if (this.ent.modo === 'primeira') this.ent.trava(); this.salvo.grava(); }
  // mostra o pisca-pisca enquanto algo demora
  async carregando(p, texto = 'Só um instante…') { const el = document.getElementById('carga'); let mostrou = false; const id = setTimeout(() => { mostrou = true; globalThis.acende(0.1, texto); el.classList.remove('fora'); }, 220); const v = await p((u) => globalThis.acende(Math.max(0.1, u))); clearTimeout(id); if (mostrou) { globalThis.acende(1); setTimeout(() => el.classList.add('fora'), 160); } return v; }
  // troca de cena: monta, aquece os materiais e só então mostra
  async entra(cena) { this.motor.poe(cena); try { this.motor.r.compile(cena.cena, cena.cam); } catch { /* compila no primeiro quadro */ } cena.atualiza?.(0.016, this.motor.t); return cena; }
  limpa() { this.corrida++; this.motor.esperas.length = 0; this.motor.animas.length = 0; this.motor.velocidade = 1; this.motor.pausado = false; this.dlg.zera(); this.som.calaFalas(); this.som.paraLacos(0.4); this.ui.limpa(); this.ui.terror(false); this.ent.modo = 'menu'; this.ent.destrava(); this.jogando = false; }
  async titulo() {
    this.limpa(); const eu = this.corrida; this.som.pausa(false); const { titulo } = await import('./cenas/titulo.js'); if (eu !== this.corrida) return; const q = await titulo(this); if (eu !== this.corrida) return; if (q === 'novo') this.salvo.zeraHistoria(); this.historia(q === 'continua' ? this.salvo.d.marco : 'prologo');
  }
  async historia(de) {
    const eu = this.corrida; this.jogando = true; let i = Math.max(0, CAPITULOS.findIndex((c) => c[0] === de)); this.ui.nivelBirra(this.salvo.d.birra);
    while (i < CAPITULOS.length) { const [nome, carrega] = CAPITULOS[i]; this.salvo.marco(nome); const m = await this.carregando(async (p) => { const [mod] = await Promise.all([carrega(), this.som.pacote(VOZES[nome], p)]); return mod; }, 'Arrumando o próximo pedaço da história…'); if (eu !== this.corrida) return; const prox = await m[nome](this); if (eu !== this.corrida) return; i = prox ? CAPITULOS.findIndex((c) => c[0] === prox) : i + 1; }
    this.salvo.d.marco = null; this.salvo.grava(); this.titulo();
  }
}

async function comeca(dados) {
  globalThis.acende(0.2); const J = (globalThis.jogo = new Jogo(dados)); const fontes = ["700 20px Mali", "500 20px Mali", "800 20px 'Baloo 2'", "600 20px 'Baloo 2'", '400 20px Shrikhand'].map((f) => document.fonts.load(f)); await Promise.race([Promise.allSettled(fontes), new Promise((f) => setTimeout(f, 3500))]); globalThis.acende(0.4); J.som.pacote('sfx', (u) => globalThis.acende(0.4 + u * 0.3)); await new Promise((f) => setTimeout(f, 30)); const cap = new URLSearchParams(location.search).get('cap'); if (cap && CAPITULOS.some((c) => c[0] === cap)) { document.getElementById('carga').classList.add('fora'); J.motor.comeca(); J.historia(cap); return; } await import('./cenas/titulo.js'); globalThis.acende(0.9); J.motor.comeca(); await J.titulo.call(J);
}
// se a página recarregar por causa de uma versão nova, o progresso volta pelo claude.hot
const quente = globalThis.claude?.hot; let foi = false; const vai = (d) => { if (foi) return; foi = true; comeca(d).catch((e) => { console.error(e); globalThis.acende(0, 'Não consegui abrir o jogo neste navegador. Tente recarregar a página ou usar outro navegador.'); }); };
if (quente?.ready) { try { quente.ready(vai); } catch { vai(quente.data); } setTimeout(() => vai(quente.data), 2500); } else vai(quente?.data);
