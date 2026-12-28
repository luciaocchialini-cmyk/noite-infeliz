// Progresso: selos do álbum, ponto da história e ajustes. Fica no navegador de quem joga.
const CHAVE = 'noite-infeliz-v1';
// o que é só da temporada 2
const T2 = () => ({ marco: null, pistas: [], fotos: {}, brinq: [0, 0, 0], nome: 0, presas: 0, estrelas: 0, tempo: 0, guizo: 0, laco: 0, rota: null });
// e o que é só da temporada 3
const T3 = () => ({ marco: null, pistas: [], erros: 0, acusados: [], presas: 0, danca: 0, eterna: 0, tempo: 0, rota: null });
// e o que é só da temporada 4
const T4 = () => ({ marco: null, pistas: [], erros: 0, certas: 0, presas: 0, pisado: 0, engano: 0, tempo: 0, rota: null });
// e o que é só da temporada 5
const T5 = () => ({ marco: null, pistas: [], erros: 0, presas: 0, chinelos: 0, tempo: 0, rota: null });
// e o que é só da temporada 6
const T6 = () => ({ marco: null, pistas: [], erros: 0, presas: 0, flagras: 0, cartas: 0, tempo: 0, rota: null });
export const TOTAL = { 1: 100, 2: 150, 3: 150, 4: 150, 5: 180, 6: 180 }, INICIO = { 1: 1, 2: 101, 3: 251, 4: 401, 5: 551, 6: 731 };
export const temporadaDe = (n) => (n > 730 ? 6 : n > 550 ? 5 : n > 400 ? 4 : n > 250 ? 3 : n > 100 ? 2 : 1);
const NOVO = () => ({ v: 1, t2: T2(), t3: T3(), t4: T4(), t5: T5(), t6: T6(), ultima: 1, fimT2: 0, fimT3: 0, finais3: [], fimT4: 0, finais4: [], fimT5: 0, finais5: [], fimT6: 0, finais6: [], marco: null, rota: null, presente: null, vistos: [], escolhas: {}, finais: [], birra: 1, bisc: 0, pres1: 0, ped: [0, 0, 0], tentativas: 0, entregas: 0, abracos: 0, tempo: 0, op: { voz: 1, musica: 0.65, efeitos: 0.85, sens: 1, qualidade: 'auto', medroso: false, inverte: false, treme: true, legenda: 'normal' } });
export class Salvo {
  constructor(dados) { this.d = NOVO(); this.le(dados?.jogo); }
  le(q) { let s = null; try { s = JSON.parse(localStorage.getItem(CHAVE) || 'null'); } catch { s = null; } if (q && (!s || (q.vistos?.length || 0) > (s.vistos?.length || 0))) s = q; if (s && s.v === 1) this.d = { ...NOVO(), ...s, t2: { ...T2(), ...(s.t2 || {}) }, t3: { ...T3(), ...(s.t3 || {}) }, t4: { ...T4(), ...(s.t4 || {}) }, t5: { ...T5(), ...(s.t5 || {}) }, t6: { ...T6(), ...(s.t6 || {}) }, op: { ...NOVO().op, ...(s.op || {}) } }; }
  grava() { if (this.mudo) return; try { localStorage.setItem(CHAVE, JSON.stringify(this.d)); } catch { /* sem espaço ou bloqueado: joga sem salvar */ } }
  marca(n) { if (this.d.vistos.includes(n)) return false; this.d.vistos.push(n); this.grava(); return true; }
  ja(n) { return this.d.vistos.includes(n); }
  // diálogos já ouvidos: até o 100 são da primeira temporada, até o 250 da segunda, até o 400 da terceira, até o 550 da quarta, até o 730 da quinta, dali em diante da sexta
  conta(t = 1) { return this.d.vistos.filter((n) => temporadaDe(n) === t).length; }
  // onde mora o progresso de cada temporada
  dono(t) { return t === 6 ? this.d.t6 : t === 5 ? this.d.t5 : t === 4 ? this.d.t4 : t === 3 ? this.d.t3 : t === 2 ? this.d.t2 : this.d; }
  get total() { return this.conta(1); }
  marco(m, t = 1) { this.dono(t).marco = m; if (m) this.d.ultima = t; this.grava(); }
  pista(id, t = 2) { const p = this.dono(t).pistas; if (p.includes(id)) return false; p.push(id); this.grava(); return true; }
  zeraT2() { this.d.t2 = T2(); this.grava(); }
  zeraT5() { this.d.t5 = T5(); this.grava(); }
  final5(f) { if (!this.d.finais5.includes(f)) this.d.finais5.push(f); this.grava(); }
  zeraT6() { this.d.t6 = T6(); this.grava(); }
  final6(f) { if (!this.d.finais6.includes(f)) this.d.finais6.push(f); this.grava(); }
  zeraT4() { this.d.t4 = T4(); this.grava(); }
  final4(f) { if (!this.d.finais4.includes(f)) this.d.finais4.push(f); this.grava(); }
  zeraT3() { this.d.t3 = T3(); this.grava(); }
  final3(f) { if (!this.d.finais3.includes(f)) this.d.finais3.push(f); this.grava(); }
  final(f) { if (!this.d.finais.includes(f)) this.d.finais.push(f); this.grava(); }
  zeraHistoria() { Object.assign(this.d, { marco: null, rota: null, presente: null, escolhas: {}, birra: 1, bisc: 0, pres1: 0, ped: [0, 0, 0], tentativas: 0, entregas: 0, abracos: 0, tempo: 0 }); this.grava(); }
}
