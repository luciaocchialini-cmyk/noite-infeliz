// Progresso: selos do álbum, ponto da história e ajustes. Fica no navegador de quem joga.
const CHAVE = 'noite-infeliz-v1';
// o que é só da temporada 2
const T2 = () => ({ marco: null, pistas: [], fotos: {}, brinq: [0, 0, 0], nome: 0, presas: 0, estrelas: 0, tempo: 0, guizo: 0, laco: 0, rota: null });
export const TOTAL = { 1: 100, 2: 150 };
const NOVO = () => ({ v: 1, t2: T2(), ultima: 1, fimT2: 0, marco: null, rota: null, presente: null, vistos: [], escolhas: {}, finais: [], birra: 1, bisc: 0, pres1: 0, ped: [0, 0, 0], tentativas: 0, entregas: 0, abracos: 0, tempo: 0, op: { voz: 1, musica: 0.65, efeitos: 0.85, sens: 1, qualidade: 'auto', medroso: false, inverte: false, treme: true, legenda: 'normal' } });
export class Salvo {
  constructor(dados) { this.d = NOVO(); this.le(dados?.jogo); }
  le(q) { let s = null; try { s = JSON.parse(localStorage.getItem(CHAVE) || 'null'); } catch { s = null; } if (q && (!s || (q.vistos?.length || 0) > (s.vistos?.length || 0))) s = q; if (s && s.v === 1) this.d = { ...NOVO(), ...s, t2: { ...T2(), ...(s.t2 || {}) }, op: { ...NOVO().op, ...(s.op || {}) } }; }
  grava() { if (this.mudo) return; try { localStorage.setItem(CHAVE, JSON.stringify(this.d)); } catch { /* sem espaço ou bloqueado: joga sem salvar */ } }
  marca(n) { if (this.d.vistos.includes(n)) return false; this.d.vistos.push(n); this.grava(); return true; }
  ja(n) { return this.d.vistos.includes(n); }
  // diálogos já ouvidos: até o 100 são da primeira temporada, do 101 em diante são da segunda
  conta(t = 1) { return this.d.vistos.filter((n) => (t === 2 ? n > 100 : n <= 100)).length; }
  get total() { return this.conta(1); }
  marco(m, t = 1) { (t === 2 ? this.d.t2 : this.d).marco = m; if (m) this.d.ultima = t; this.grava(); }
  pista(id) { const p = this.d.t2.pistas; if (p.includes(id)) return false; p.push(id); this.grava(); return true; }
  zeraT2() { this.d.t2 = T2(); this.grava(); }
  final(f) { if (!this.d.finais.includes(f)) this.d.finais.push(f); this.grava(); }
  zeraHistoria() { Object.assign(this.d, { marco: null, rota: null, presente: null, escolhas: {}, birra: 1, bisc: 0, pres1: 0, ped: [0, 0, 0], tentativas: 0, entregas: 0, abracos: 0, tempo: 0 }); this.grava(); }
}
