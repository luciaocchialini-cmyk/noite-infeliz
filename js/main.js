// Ponto de partida: junta motor, som, interface e diálogos, e conduz a história de capítulo em capítulo.
import { Motor } from './motor.js';
import { Entrada } from './entrada.js';
import { Som } from './som.js';
import { Interface } from './interface.js';
import { Salvo } from './salvar.js';
import { Dialogo } from './dialogo.js';
import { Rota } from './rota.js';

const CAPITULOS = [
  ['prologo', () => import('./cenas/voo.js')], ['voo1', () => import('./cenas/voo.js')], ['sala', () => import('./cenas/sala.js')], ['voo2', () => import('./cenas/voo.js')], ['shopping', () => import('./cenas/shopping.js')],
  ['voo3', () => import('./cenas/voo.js')], ['entrega', () => import('./cenas/sala.js')], ['terror', () => import('./cenas/terror.js')], ['final', () => import('./cenas/final.js')],
];
// temporada 2: Polo Morte
const POLO = [
  ['p_voo', () => import('./t2/voo2.js')], ['p_alfandega', () => import('./t2/vila.js')], ['p_vila', () => import('./t2/vila.js')], ['p_oficina', () => import('./t2/oficina.js')], ['p_ceia', () => import('./t2/ceia.js')], ['p_maquina', () => import('./t2/maquina.js')], ['p_correio', () => import('./t2/correio.js')],
  ['p_nevasca', () => import('./t2/nevasca.js')], ['p_guarda', () => import('./t2/guarda.js')], ['p_bilhetes', () => import('./t2/guarda.js')], ['p_porao', () => import('./t2/porao.js')], ['p_torre', () => import('./t2/torre.js')], ['p_fim', () => import('./t2/fim2.js')],
];
// temporada 3: Hotel Páscoa Assombrada
const HOTEL = [
  ['h_viagem', () => import('./t3/viagem.js')], ['h_recepcao', () => import('./t3/recepcao.js')], ['h_hospedes', () => import('./t3/hospedes.js')], ['h_cozinha', () => import('./t3/cozinha.js')], ['h_quarto', () => import('./t3/quarto.js')], ['h_jantar', () => import('./t3/jantar.js')], ['h_corredor', () => import('./t3/corredor.js')], ['h_carrinho', () => import('./t3/carrinho.js')], ['h_baile', () => import('./t3/baile.js')], ['h_toca', () => import('./t3/toca.js')], ['h_acusa', () => import('./t3/acusa.js')], ['h_andar', () => import('./t3/andar.js')], ['h_fim', () => import('./t3/fim3.js')],
];
// temporada 4: Natal Jurássico
const JURA = [
  ['j_trote', () => import('./t4/trote.js')], ['j_polo', () => import('./t4/ruina.js')], ['j_fuga', () => import('./t4/fuga.js')], ['j_rex', () => import('./t4/rex.js')], ['j_mamae', () => import('./t4/mamae.js')], ['j_ninhos', () => import('./t4/ninhos.js')], ['j_prima', () => import('./t4/prima.js')], ['j_vozes', () => import('./t4/vozes.js')], ['j_vulcao', () => import('./t4/vulcao.js')], ['j_abril', () => import('./t4/abril.js')], ['j_duas', () => import('./t4/duas.js')], ['j_mentira', () => import('./t4/mentira.js')], ['j_fim', () => import('./t4/fim4.js')],
];
// temporada 5: O Sapato Errado
const MAES = [
  ['m_sofa', () => import('./t5/sofa.js')], ['m_mae', () => import('./t5/sofa.js')], ['m_shopping', () => import('./t5/loja5.js')], ['m_presente', () => import('./t5/presente5.js')], ['m_caixa', () => import('./t5/presente5.js')], ['m_gato', () => import('./t5/gato.js')], ['m_porao', () => import('./t5/porao5.js')], ['m_tele', () => import('./t5/tele5.js')], ['m_menina', () => import('./t5/menina5.js')], ['m_cartas', () => import('./t5/cartas5.js')], ['m_sotao', () => import('./t5/sotao5.js')], ['m_quem', () => import('./t5/sotao5.js')], ['m_escuro', () => import('./t5/escuro5.js')], ['m_volta', () => import('./t5/volta5.js')], ['m_fim', () => import('./t5/fim5.js')],
];
// temporada 6: Escola de Feitiços, Proibido Voar
const ESCOLA = [
  ['a_carta', () => import('./t6/carta6.js')], ['a_aula', () => import('./t6/dia6.js')], ['a_feitico', () => import('./t6/dia6.js')], ['a_merenda', () => import('./t6/merenda6.js')], ['a_sinal', () => import('./t6/sinal6.js')], ['a_biblio', () => import('./t6/biblio6.js')], ['a_estufa', () => import('./t6/estufa6.js')], ['a_dormitorio', () => import('./t6/dorm6.js')], ['a_retrato', () => import('./t6/retrato6.js')], ['a_voo', () => import('./t6/voo6.js')], ['a_relogio', () => import('./t6/relogio6.js')], ['a_zero', () => import('./t6/zero6.js')], ['a_diretora', () => import('./t6/diretora6.js')], ['a_chamada', () => import('./t6/chamada6.js')], ['a_fim', () => import('./t6/fim6.js')],
];
const LISTAS = [CAPITULOS, POLO, HOTEL, JURA, MAES, ESCOLA];
const NOMES = { a_carta: 'A carta que morde', a_aula: 'Quem falta?', a_feitico: 'Três feitiços e uma rena', a_merenda: 'O prato a mais', a_sinal: 'O último sinal', a_biblio: 'A biblioteca que anda', a_estufa: 'A estufa brava', a_dormitorio: 'Uma cama sobrando', a_retrato: 'O quadro fofoqueiro', a_voo: 'Proibido voar', a_relogio: 'A torre do relógio', a_zero: 'A sala que não está na planta', a_diretora: 'Todos presentes', a_chamada: 'Todo mundo olhando', a_fim: 'Presente!', m_sofa: 'A menina do sofá', m_mae: 'O que as mães querem', m_shopping: 'Número trinta e sete', m_presente: 'Não serviu', m_caixa: 'A caixa trocada', m_gato: 'O gato que manda na casa', m_porao: 'A porta que ela não abre', m_tele: 'A testemunha', m_menina: 'O quarto da menina', m_cartas: 'Trinta envelopes', m_sotao: 'Quem anda no sótão', m_quem: 'Quem foi?', m_escuro: 'Doze passos no escuro', m_volta: 'Trinta anos de escada', m_fim: 'Como foi o seu dia?', j_trote: 'Primeiro de abril', j_polo: 'O fim do Polo', j_fuga: 'Doze metros de gorro', j_rex: 'Bracinhos', j_mamae: 'Mamãe Noel', j_ninhos: 'O berçário', j_prima: 'A corrida da prima', j_vozes: 'Quem está chamando?', j_vulcao: 'O vulcão das placas', j_abril: 'A casa dos telefones', j_duas: 'Duas Lias', j_mentira: 'A maior mentira do mundo', j_fim: 'Natal Jurássico', h_recepcao: 'A recepção', h_hospedes: 'Os hóspedes', h_cozinha: 'A cozinha', h_quarto: 'Quarto treze', h_jantar: 'O jantar', h_corredor: 'O corredor', h_carrinho: 'O carrinho de malas', h_baile: 'O baile', h_toca: 'A Toca do Coelho', h_acusa: 'Quem foi?', h_andar: 'O andar sem número', h_fim: 'Domingo', voo1: 'No trenó', sala: 'A sala da Lia', voo2: 'A caminho do shopping', shopping: 'O shopping', voo3: 'A tempestade', entrega: 'A entrega', terror: 'A casa do avesso', final: 'O final', p_alfandega: 'A alfândega', p_vila: 'A vila', p_oficina: 'A oficina', p_ceia: 'Amigo secreto', p_maquina: 'É pra presente?', p_correio: 'O correio', p_nevasca: 'A nevasca', p_guarda: 'De guarda', p_bilhetes: 'Mil e setecentos', p_porao: 'O porão', p_torre: 'Quase meia-noite', p_fim: 'A mesa grande' };
// qual pacote de vozes cada capítulo usa
const VOZES = { a_carta: 'a26', a_aula: 'a26', a_feitico: 'a26', a_merenda: 'a27', a_sinal: 'a27', a_biblio: 'a27', a_estufa: 'a28', a_dormitorio: 'a28', a_retrato: 'a28', a_voo: 'a29', a_relogio: 'a29', a_zero: 'a29', a_diretora: 'a30', a_chamada: 'a30', a_fim: 'a30', m_sofa: 'a21', m_mae: 'a21', m_shopping: 'a21', m_presente: 'a22', m_caixa: 'a22', m_gato: 'a22', m_porao: 'a23', m_tele: 'a23', m_menina: 'a23', m_cartas: 'a24', m_sotao: 'a24', m_quem: 'a24', m_escuro: 'a25', m_volta: 'a25', m_fim: 'a25', j_trote: 'a16', j_polo: 'a16', j_fuga: 'a16', j_rex: 'a17', j_mamae: 'a17', j_ninhos: 'a18', j_prima: 'a18', j_vozes: 'a18', j_vulcao: 'a19', j_abril: 'a19', j_duas: 'a19', j_mentira: 'a20', j_fim: 'a20', h_viagem: 'a11', h_recepcao: 'a11', h_hospedes: 'a11', h_cozinha: 'a12', h_quarto: 'a12', h_jantar: 'a12', h_corredor: 'a13', h_carrinho: 'a13', h_baile: 'a13', h_toca: 'a14', h_acusa: 'a14', h_andar: 'a15', h_fim: 'a15', p_voo: 'a6', p_alfandega: 'a6', p_vila: 'a6', p_oficina: 'a7', p_ceia: 'a7', p_maquina: 'a8', p_correio: 'a8', p_nevasca: 'a9', p_guarda: 'a9', p_bilhetes: 'a9', p_porao: 'a10', p_torre: 'a10', p_fim: 'a10', prologo: 'a1', voo1: 'a1', sala: 'a1', voo2: 'a1', shopping: 'a2', voo3: 'a3', entrega: 'a3', terror: 'a4', final: 'a5' };

class Jogo {
  constructor(dados) {
    const t = document.getElementById('tela'); this.salvo = new Salvo(dados); this.motor = new Motor(t); this.ent = new Entrada(t); this.som = new Som(); this.ui = new Interface(this); this.dlg = new Dialogo(this); this.rota = new Rota(this); this.corrida = 0; this.temporada = 1; this.motor.aoFim = () => this.ent.fimDoQuadro(); this.motor.cadaQuadro.add((dt) => { this.ent.controle(); if (this.jogando && !this.rota.turbo) this.salvo.dono(this.temporada).tempo += dt; });
    this.ent.ouve((a) => { if (a === 'mapa' && this.jogando && !this.motor.pausado && this.atual?.planta && !document.querySelector('.veu')) return this.pausa('planta'); if (a !== 'pausa' && !(a === 'mapa' && document.querySelector('.desenho'))) return; const f = !this.motor.pausado && document.querySelector('.veu .fecha'); if (f) return f.click(); if (this.motor.pausado) this.ui.fechaPausa?.(); else if (this.jogando) this.pausa(); }); this.ent.aoRecusar = () => this.ui.recado('Clique e arraste para olhar em volta.', 4.5); this.ent.aoDestravar = () => { if (this.jogando && !this.motor.pausado && !this.semPausa) this.pausa(); };
    for (const e of ['pointerdown', 'keydown']) addEventListener(e, () => this.liga(), { capture: true }); document.addEventListener('visibilitychange', () => { if (document.hidden) { if (this.jogando && !this.motor.pausado) this.pausa(); else this.som.pausa(true); } else if (!this.motor.pausado) this.som.pausa(false); });
    this.motor.aoPerder = () => { this.salvo.grava(); const v = this.ui.veu('<h2>O pisca-pisca queimou</h2><p>O navegador desligou a parte 3D para economizar memória. O seu progresso está guardado.</p><button class="bot verm">Religar</button>'); v.querySelector('.bot').onclick = () => location.reload(); }; this.aplicaOpcoes(true); globalThis.claude?.hot?.snapshot?.(() => ({ jogo: this.salvo.d }));
  }
  get atual() { return this.motor.atual; }
  nomeCap(m) { return NOMES[m] || 'O começo'; }
  liga() { if (this.som.ctx?.state === 'running' || this.motor.pausado) return; this.som.liga(); }
  espera(s) { return this.motor.espera(s); }
  // promessa que morre junto com a partida, caso quem joga volte ao título
  vivo(p) { const c = this.corrida; return new Promise((ok, no) => Promise.resolve(p).then((v) => c === this.corrida && ok(v), (e) => c === this.corrida && no(e))); }
  aplicaOpcoes(so) { const o = this.salvo.d.op; for (const k of ['voz', 'musica', 'efeitos']) this.som.volume(k, o[k]); this.ent.sens = o.sens; this.ent.inverte = o.inverte; this.motor.menosTreme = o.treme && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 0.12; if (this._q !== o.qualidade) { this._q = o.qualidade; this.motor.poeQualidade(o.qualidade); } if (!so) this.salvo.grava(); }
  mudaBirra(n) { const d = this.salvo.d, a = d.birra; d.birra = Math.max(0, Math.min(10, d.birra + n)); this.ui.nivelBirra(d.birra); if (d.birra > a) { this.som.toca('birra', { vol: 0.6, tom: 0.8 + d.birra * 0.06 }); } else if (d.birra < a) this.som.toca('alivio', { vol: 0.5 }); }
  pausa(aba) { if (this.motor.pausado || this.rota.turbo) return; if (this.rota.guardaLugar()) this.salvo.grava(); this.motor.pausado = true; this.ent.solta(); this.ent.destrava(); this.som.pausa(true); this._tiraPausa = this.ui.menuPausa(aba); }
  continua() { this.motor.pausado = false; this.som.paraAvulsa(); this.som.pausa(false); this.ent.solta(); if (this.ent.modo === 'primeira') this.ent.trava(); this.salvo.grava(); }
  // mostra o pisca-pisca enquanto algo demora
  // quem saiu da partida enquanto carregava não continua a história por trás
  carregando(p, texto) { return this.vivo(this.carrega(p, texto)); }
  async carrega(p, texto = 'Só um instante…') { if (this.rota.turbo) { this.rota.carga++; try { return await p(() => {}); } finally { this.rota.carga--; } } const el = document.getElementById('carga'); let mostrou = false; const id = setTimeout(() => { mostrou = true; globalThis.acende(0.1, texto); el.classList.remove('fora'); }, 220); const v = await p((u) => globalThis.acende(Math.max(0.1, u))); clearTimeout(id); if (mostrou) { globalThis.acende(1); setTimeout(() => { if (!this.rota.turbo) el.classList.add('fora'); }, 160); } return v; }
  // troca de cena: monta, aquece os materiais e só então mostra
  async entra(cena) { this.motor.poe(cena); if (!this.rota.turbo) try { this.motor.r.compile(cena.cena, cena.cam); } catch { /* compila no primeiro quadro */ } cena.atualiza?.(0.016, this.motor.t); return cena; }
  limpa() { this.corrida++; if (this.atual?.pts) this.atual.pts.l.length = 0; this.rota.larga(); this.motor.esperas.length = 0; this.motor.animas.length = 0; this.motor.velocidade = 1; this.motor.pausado = false; this.dlg.zera(); this.som.calaFalas(); this.som.paraLacos(0.4); this.ui.limpa(); this.ui.terror(false); this.ent.modo = 'menu'; this.ent.destrava(); this.jogando = false; }
  async titulo() {
    this.limpa(); const eu = this.corrida; this.som.pausa(false); const { titulo } = await import('./cenas/titulo.js'); if (eu !== this.corrida) return; const q = await titulo(this); if (eu !== this.corrida) return; const [t, m] = q, d = this.salvo.d; if (m === 'novo') { if (t === 6) this.salvo.zeraT6(); else if (t === 5) this.salvo.zeraT5(); else if (t === 4) this.salvo.zeraT4(); else if (t === 3) this.salvo.zeraT3(); else if (t === 2) this.salvo.zeraT2(); else this.salvo.zeraHistoria(); } void d; this.historia(m === 'continua' ? this.salvo.dono(t).marco : LISTAS[t - 1][0][0], m === 'continua');
  }
  // joga a fase atual desde o começo
  refazFase() { const t = this.temporada, m = this.rota.dono(t).marco; this.rota.restaura(t); this.limpa(); this.historia(m); }
  async historia(de, volta = false) {
    const eu = this.corrida, L = LISTAS.find((q) => q.some((c) => c[0] === de)) || CAPITULOS, t = (this.temporada = LISTAS.indexOf(L) + 1); this.jogando = true; let i = Math.max(0, L.findIndex((c) => c[0] === de)); this.ui.nivelBirra(this.salvo.d.birra);
    while (i < L.length) { const [nome, carrega] = L[i], exato = volta && this.rota.pode(nome, t); this.retomou = volta; volta = false; if (!exato) this.rota.nova(nome, t); this.salvo.marco(nome, t); const m = await this.carregando(async (p) => { const [mod] = await Promise.all([carrega(), this.som.pacote(VOZES[nome], p)]); return mod; }, 'Arrumando o próximo pedaço da história…'); if (eu !== this.corrida) return; if (exato) this.rota.corre(t); let prox; try { prox = await m[nome](this); } catch (e) { if (!this.rota.turbo) throw e; console.error(e); this.rota.restaura(t); this.limpa(); return this.historia(nome); } if (eu !== this.corrida) return; if (prox && !L.some((c) => c[0] === prox)) { this.rota.dono(t).rota = null; this.rota.r = null; this.salvo.marco(null, t); return this.historia(prox); } i = prox ? L.findIndex((c) => c[0] === prox) : i + 1; }
    this.rota.dono(t).rota = null; this.rota.r = null; this.salvo.marco(null, t); this.titulo();
  }
}

async function comeca(dados) {
  globalThis.acende(0.2); const J = (globalThis.jogo = new Jogo(dados)); const fontes = ["700 20px Mali", "500 20px Mali", "800 20px 'Baloo 2'", "600 20px 'Baloo 2'", '400 20px Shrikhand'].map((f) => document.fonts.load(f)); await Promise.race([Promise.allSettled(fontes), new Promise((f) => setTimeout(f, 3500))]); globalThis.acende(0.4); J.som.pacote('sfx', (u) => globalThis.acende(0.4 + u * 0.3)); await new Promise((f) => setTimeout(f, 30)); const cap = new URLSearchParams(location.search).get('cap'); if (cap && LISTAS.flat().some((c) => c[0] === cap)) { document.getElementById('carga').classList.add('fora'); J.motor.comeca(); J.historia(cap); return; } await import('./cenas/titulo.js'); globalThis.acende(0.9); J.motor.comeca(); await J.titulo.call(J);
}
// se a página recarregar por causa de uma versão nova, o progresso volta pelo claude.hot
const quente = globalThis.claude?.hot; let foi = false; const vai = (d) => { if (foi) return; foi = true; comeca(d).catch((e) => { console.error(e); globalThis.acende(0, 'Não consegui abrir o jogo neste navegador. Tente recarregar a página ou usar outro navegador.'); }); };
if (quente?.ready) { try { quente.ready(vai); } catch { vai(quente.data); } setTimeout(() => vai(quente.data), 2500); } else vai(quente?.data);
