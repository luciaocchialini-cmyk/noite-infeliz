// Entrada: teclado, mouse, toque e controle viram as mesmas ações.
const TECLAS = { KeyW: 'cima', ArrowUp: 'cima', KeyS: 'baixo', ArrowDown: 'baixo', KeyA: 'esq', ArrowLeft: 'esq', KeyD: 'dir', ArrowRight: 'dir', KeyE: 'agir', Space: 'agir', Enter: 'agir', ShiftLeft: 'correr', ShiftRight: 'correr', KeyF: 'luz', KeyL: 'luz', Escape: 'pausa', KeyP: 'pausa', KeyM: 'mapa', KeyQ: 'voar', KeyV: 'voar', KeyR: 'isca', KeyC: 'isca', Digit1: 'um', Digit2: 'dois', Digit3: 'tres', Numpad1: 'um', Numpad2: 'dois', Numpad3: 'tres' };
const morto = (v, d = 0.18) => (Math.abs(v) < d ? 0 : (v - Math.sign(v) * d) / (1 - d));

export class Entrada {
  constructor(area) {
    this.area = area; this.baixo = new Set(); this.novo = new Set(); this.dx = this.dy = 0; this.joy = { x: 0, y: 0, id: null }; this.olho = { id: null }; this.modo = 'menu'; this.toque = matchMedia('(pointer:coarse)').matches; this.sens = 1; this.inverte = false; this.travado = false; this.ouvintes = new Set();
    addEventListener('keydown', (e) => { const a = TECLAS[e.code]; if (!a || e.ctrlKey || e.metaKey || e.altKey) return; const t = e.target; if (t && /^(INPUT|SELECT|TEXTAREA)$/.test(t.tagName)) return; const botao = t && t.closest && t.closest('button,a,[role=button]'); if (botao && (e.code === 'Space' || e.code === 'Enter')) return; if (this.modo !== 'menu' && a !== 'pausa') e.preventDefault(); if (!e.repeat) this.aperta(a); this.usaToque(false); });
    addEventListener('keyup', (e) => { const a = TECLAS[e.code]; if (a) this.baixo.delete(a); }); addEventListener('blur', () => this.solta());
    area.addEventListener('pointerdown', (e) => this.desce(e)); addEventListener('pointermove', (e) => this.move(e)); for (const n of ['pointerup', 'pointercancel']) addEventListener(n, (e) => this.sobe(e)); area.addEventListener('contextmenu', (e) => e.preventDefault());
    document.addEventListener('pointerlockchange', () => { const t = document.pointerLockElement === area; if (this.travado && !t && this.modo === 'primeira') this.aoDestravar?.(); this.travado = t; });
  }
  aperta(a) { if (!this.baixo.has(a)) this.novo.add(a); this.baixo.add(a); for (const f of this.ouvintes) f(a); }
  // dedo num botão da tela: vale o toque e também ficar segurando
  prende(a, e) { this.baixo.delete(a); this.aperta(a); const id = e.pointerId, fim = (x) => { if (x.pointerId !== id) return; this.baixo.delete(a); for (const n of ['pointerup', 'pointercancel']) removeEventListener(n, fim, true); }; for (const n of ['pointerup', 'pointercancel']) addEventListener(n, fim, true); }
  get dedo() { return this.joy.id !== null || this.olho.id !== null; }
  toca(a) { this.novo.add(a); for (const f of this.ouvintes) f(a); }
  solta() { this.baixo.clear(); this.joy = { x: 0, y: 0, id: null }; this.olho.id = null; this.aoJoy?.(null); }
  usaToque(v) { if (v !== this.toque) { this.toque = v; this.aoTrocar?.(v); } }
  ouve(f) { this.ouvintes.add(f); return () => this.ouvintes.delete(f); }
  // trava o mouse; se o navegador recusar, arrastar continua funcionando
  trava() { if (this.toque || this.travado || this.modo !== 'primeira') return; const nao = () => setTimeout(() => { if (!this.travado && this.modo === 'primeira' && !this.avisou) { this.avisou = true; this.aoRecusar?.(); } }, 1200); try { const p = this.area.requestPointerLock?.(); if (!this.area.requestPointerLock) nao(); p?.catch?.(nao); } catch { nao(); } }
  destrava() { try { if (document.pointerLockElement) document.exitPointerLock(); } catch { /* nada a fazer */ } }
  desce(e) {
    this.usaToque(e.pointerType !== 'mouse'); if (this.modo === 'menu') return; if (e.pointerType === 'mouse') { if (this.modo === 'primeira') this.trava(); this.olho = { id: e.pointerId, x: e.clientX, y: e.clientY, anda: 0, t: performance.now() }; return; }
    e.preventDefault(); const esq = e.clientX < innerWidth * (this.modo === 'primeira' ? 0.45 : 0.6); if (this.joy.id === null && esq) { this.joy = { x: 0, y: 0, id: e.pointerId, ox: e.clientX, oy: e.clientY }; this.aoJoy?.(this.joy); } else if (this.olho.id === null) this.olho = { id: e.pointerId, x: e.clientX, y: e.clientY, anda: 0, t: performance.now() };
  }
  move(e) {
    if (this.travado) { this.dx += e.movementX || 0; this.dy += e.movementY || 0; return; }
    if (e.pointerId === this.joy.id) { const R = 52; let x = (e.clientX - this.joy.ox) / R, y = (e.clientY - this.joy.oy) / R; const l = Math.hypot(x, y); if (l > 1) { this.joy.ox += (x - x / l) * R * 0.6; this.joy.oy += (y - y / l) * R * 0.6; x /= l; y /= l; } this.joy.x = x; this.joy.y = y; this.aoJoy?.(this.joy); }
    else if (e.pointerId === this.olho.id) { const k = e.pointerType === 'mouse' ? 1.6 : 2.3; const a = e.clientX - this.olho.x, b = e.clientY - this.olho.y; this.olho.anda += Math.abs(a) + Math.abs(b); this.dx += a * k; this.dy += b * k; this.olho.x = e.clientX; this.olho.y = e.clientY; }
  }
  sobe(e) { if (e.pointerId === this.joy.id) { this.joy = { x: 0, y: 0, id: null }; this.aoJoy?.(null); } if (e.pointerId === this.olho.id) { if (this.olho.anda < 8 && performance.now() - this.olho.t < 260 && this.modo !== 'menu') this.toca('tique'); this.olho.id = null; } }
  controle() { const p = navigator.getGamepads?.()?.[0]; if (!p) return (this.pad = null); const b = p.buttons.map((x) => x.pressed), a = this._b || []; const mapa = { 0: 'agir', 2: 'luz', 3: 'voar', 1: 'isca', 9: 'pausa', 14: 'um', 12: 'dois', 15: 'tres', 5: 'correr', 7: 'correr' }; for (const i in mapa) { if (b[i] && !a[i]) this.aperta(mapa[i]); if (!b[i] && a[i]) this.baixo.delete(mapa[i]); } this._b = b; this.pad = { x: morto(p.axes[0] || 0), y: morto(p.axes[1] || 0), rx: morto(p.axes[2] || 0), ry: morto(p.axes[3] || 0) }; return this.pad; }
  eixo() { let x = (this.baixo.has('dir') ? 1 : 0) - (this.baixo.has('esq') ? 1 : 0), y = (this.baixo.has('cima') ? 1 : 0) - (this.baixo.has('baixo') ? 1 : 0); if (this.joy.id !== null) { x += morto(this.joy.x, 0.12); y -= morto(this.joy.y, 0.12); } if (this.pad) { x += this.pad.x; y -= this.pad.y; } const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } return { x, y }; }
  olhar(dt = 0.016) { const k = 0.0023 * this.sens; let x = this.dx * k, y = this.dy * k; this.dx = this.dy = 0; if (this.pad) { x += this.pad.rx * dt * 2.6 * this.sens; y += this.pad.ry * dt * 1.9 * this.sens; } return { x, y: this.inverte ? -y : y }; }
  apertou(a) { return this.novo.has(a); }
  segura(a) { return this.baixo.has(a); }
  fimDoQuadro() { this.novo.clear(); }
}
