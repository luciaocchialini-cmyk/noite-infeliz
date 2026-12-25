// Progresso: selos do álbum, ponto da história e ajustes. Fica no navegador de quem joga.
const CHAVE = 'noite-infeliz-v1';
const NOVO = () => ({ v: 1, marco: null, presente: null, vistos: [], escolhas: {}, finais: [], birra: 1, bisc: 0, pres1: 0, ped: [0, 0, 0], tentativas: 0, entregas: 0, abracos: 0, tempo: 0, op: { voz: 1, musica: 0.65, efeitos: 0.85, sens: 1, qualidade: 'auto', medroso: false, inverte: false, treme: true, legenda: 'normal' } });
export class Salvo {
  constructor(dados) { this.d = NOVO(); this.le(dados?.jogo); }
  le(q) { let s = null; try { s = JSON.parse(localStorage.getItem(CHAVE) || 'null'); } catch { s = null; } if (q && (!s || (q.vistos?.length || 0) > (s.vistos?.length || 0))) s = q; if (s && s.v === 1) this.d = { ...NOVO(), ...s, op: { ...NOVO().op, ...(s.op || {}) } }; }
  grava() { try { localStorage.setItem(CHAVE, JSON.stringify(this.d)); } catch { /* sem espaço ou bloqueado: joga sem salvar */ } }
  marca(n) { if (this.d.vistos.includes(n)) return false; this.d.vistos.push(n); this.grava(); return true; }
  ja(n) { return this.d.vistos.includes(n); }
  get total() { return this.d.vistos.length; }
  marco(m) { this.d.marco = m; this.grava(); }
  final(f) { if (!this.d.finais.includes(f)) this.d.finais.push(f); this.grava(); }
  zeraHistoria() { Object.assign(this.d, { marco: null, presente: null, escolhas: {}, birra: 1, bisc: 0, pres1: 0, ped: [0, 0, 0], tentativas: 0, entregas: 0, abracos: 0, tempo: 0 }); this.grava(); }
}
