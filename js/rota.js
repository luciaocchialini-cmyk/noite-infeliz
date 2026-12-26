// Ponto exato: anota cada passo da fase (fala ouvida, resposta, item, enigma, lugar) e, no Continuar,
// refaz tudo escondido e em alta velocidade até o ponto em que a pessoa parou.
// Passos: ['f', fala] ['c', conversa, opção] ['p', ponto, x, z] ['e', botão] ['g', trecho, resultado, estado]
const DO_CAPITULO = ['birra', 'bisc', 'entregas', 'ped', 'presente'], copia = (v) => JSON.parse(JSON.stringify(v ?? null));
const canal = new MessageChannel(), fila = []; canal.port1.onmessage = () => fila.shift()?.(); const volta = () => new Promise((f) => { fila.push(f); canal.port2.postMessage(0); });
export const RAPIDO = 40;

export class Rota {
  constructor(J) { this.J = J; this.r = null; this.i = 0; this.turbo = false; this.cala = 0; this.carga = 0; this.tO = 0; J.motor.cadaQuadro.add((dt) => this.passo(dt)); }
  dono(t) { return this.J.salvo.dono(t); }
  // fase nova: caderno em branco
  nova(cap, t) { const d = this.J.salvo.d, base = {}; for (const k of DO_CAPITULO) base[k] = copia(d[k]); this.r = this.dono(t).rota = { cap, l: [], base, onde: null }; this.i = 0; this.cala = 0; this.turbo = false; }
  pode(cap, t) { const r = this.dono(t).rota; if (!r || r.cap !== cap || !(r.l.length || r.onde)) return false; this.r = r; return true; }
  restaura(t) { const r = this.dono(t).rota; if (r) Object.assign(this.J.salvo.d, copia(r.base)); }
  larga() { this.turbo = this.J.motor.turbo = false; this.J.salvo.mudo = false; this.J.som.pulo = false; this.cala = 0; this.r = null; }

  // ---- anotar ----
  anota(...p) { if (!this.r || this.turbo) return; if (this.cala && p[0] !== 'g') return; this.r.l.push(p); this.J.salvo.grava(); }
  // o que acontece aqui dentro (ser pego, congelar) não conta como avanço
  async quieta(f) { this.cala++; try { return await f(); } finally { this.cala = Math.max(0, this.cala - 1); } }
  passo(dt) { if (this.turbo || !this.r || this.cala || !this.J.jogando || (this.tO += dt) < 1) return; this.tO = 0; if (this.guardaLugar() && (this.nO = (this.nO || 0) + 1) % 3 === 0) this.J.salvo.grava(); }
  guardaLugar() { const c = this.J.atual; if (this.turbo || !this.r || this.cala || !this.livre(c)) return false; this.r.onde = { n: this.r.l.length, v: c.rotaLe().map((x) => (typeof x === 'number' ? +x.toFixed(2) : x)) }; return true; }
  livre(c) { return !!c?.rotaLivre?.() && c.pts?.on !== false && !this.J.dlg.ocupado; }

  // ---- refazer ----
  // firme: quem pede é a história, então o que ficou para trás (fala solta, espiada num enfeite) pode ser pulado
  vez(tipo, a, firme = false) { if (!this.turbo) return null; const l = this.r.l; for (let k = this.i; k < l.length; k++) { if (l[k][0] === tipo && l[k][1] === a) { this.i = k; return l[k]; } if (l[k][0] !== 'f' && !(firme && l[k][0] === 'p' && l[k][4])) return null; } return null; }
  consome() { this.i++; this.quando = performance.now(); this.giros = 0; if (this.i >= this.r.l.length && this.r.onde?.n !== this.r.l.length) this.para(); }
  passou(nome) { const e = this.vez('g', nome, true); if (!e) return null; this.consome(); return e; }
  fez(nome, v = null) { if (this.turbo) this.passou(nome); else this.anota('g', nome, v); }
  valor(nome, f) { const e = this.passou(nome); if (e) return e[2]; const v = f(); this.anota('g', nome, v); return v; }
  // trecho jogado: na volta, devolve o resultado guardado em vez de pedir para jogar de novo
  // e o que foi anotado lá dentro (falas, portas) já está contado no resultado
  async guarda(nome, f, le, poe) { const e = this.vez('g', nome, true); if (e) { poe?.(e[3]); this.consome(); return e[2]; } const l = this.turbo ? null : this.r?.l, n = l?.length, r = await f(); if (l && l === this.r?.l && l.length > n) l.length = n; this.anota('g', nome, r ?? null, le ? copia(le()) : null); return r; }
  fim(id) { if (!this.turbo) this.anota('f', id); else if (this.vez('f', id)) this.consome(); }
  // fala já ouvida? então passa direto
  pula(id) { if (!this.turbo) return false; if (this.i >= this.r.l.length) { this.para(); return false; } if (this.vez('f', id)) this.consome(); return true; }

  corre(t) {
    const J = this.J; this.restaura(t); this.i = 0; this.cala = 0; this.turbo = J.motor.turbo = J.som.pulo = J.salvo.mudo = true; this.quando = performance.now(); this.giros = 0; J.ent.solta(); document.getElementById('carga').classList.remove('fora'); globalThis.acende(0.1, 'Voltando para onde você parou…'); if (!this.r.l.length && !this.r.onde) return this.para(); this.gira();
  }
  async gira() {
    const J = this.J, r = this.r; let k = 0, tela = 0; while (this.turbo && this.r === r) {
      await volta(); if (!this.turbo || this.r !== r) return; const ag = performance.now(), n = r.l.length; if (this.carga) this.quando = ag;
      try { J.motor.passo(0.05); } catch (e) { console.error(e); return this.para(); } J.ent.novo.clear(); this.giros++;
      if (this.i >= n && this.livre(J.atual)) { J.atual.rotaPoe(r.onde.v); for (let q = 0; q < 6; q++) J.motor.passo(0.05); return this.para(); }
      if (this.giros > 2500 && ag - this.quando > 9000) return this.para();
      if (ag - tela > 60) { tela = ag; globalThis.acende(0.1 + 0.88 * Math.min(1, this.i / Math.max(1, n))); await new Promise((f) => setTimeout(f, 0)); } void k;
    }
  }
  para() {
    if (!this.turbo) return; const J = this.J, l = this.r.l; this.turbo = J.motor.turbo = false; if (this.i < l.length) { console.warn('rota: parou em', this.i, 'de', l.length, JSON.stringify(l[this.i])); this.faltou = l.length - this.i; l.length = this.i; } else this.faltou = 0; J.salvo.mudo = false; J.salvo.grava(); J.som.fimPulo(); J.ent.solta(); J.ent.novo.clear(); const c = J.atual; try { J.motor.r.compile(c.cena, c.cam); } catch { /* compila no primeiro quadro */ } globalThis.acende(1); setTimeout(() => { if (!this.turbo) document.getElementById('carga').classList.add('fora'); }, 120);
  }
}
