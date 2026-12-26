// Som: vozes gravadas, música em laço sem emenda e efeitos, com posição no espaço quando precisa.
import { enderecoSom } from './app.js';
import { VOZ, SFX, MUS, PACOTES } from './indice_som.js';

const PASTA = new URL('../som/', import.meta.url);
export class Som {
  constructor() { this.ctx = null; this.vol = { voz: 1, musica: 0.65, efeitos: 0.85 }; this.pac = {}; this.buf = new Map(); this.mus = null; this.lacos = new Map(); this.falas = new Set(); this.mudo = false; this.fila = new Map(); }
  // precisa nascer de um clique; se o navegador recusar, o jogo segue com legenda
  async liga() {
    if (!this.ctx) {
      const C = globalThis.AudioContext || globalThis.webkitAudioContext; if (!C) return false; try { this.ctx = new C({ latencyHint: 'interactive' }); } catch { return false; } const c = this.ctx, g = (v = 1) => { const n = c.createGain(); n.gain.value = v; return n; };
      this.mestre = g(1); this.comp = c.createDynamicsCompressor(); Object.assign(this.comp.threshold, { value: -13 }); this.comp.ratio.value = 4; this.comp.attack.value = 0.004; this.comp.release.value = 0.18; const pre = g(0.5), lim = (this.saida = c.createWaveShaper()), cv = new Float32Array(4097); for (let i = 0; i < 4097; i++) { const x = i / 1024 - 2, a = Math.abs(x); cv[i] = a < 0.7 ? x : Math.sign(x) * (0.7 + 0.28 * Math.tanh((a - 0.7) / 0.28)); } lim.curve = cv; this.mestre.connect(this.comp).connect(pre).connect(lim).connect(c.destination); this.bus = { voz: g(this.vol.voz), musica: g(this.vol.musica), efeitos: g(this.vol.efeitos) }; this.abafa = g(1); this.bus.musica.connect(this.abafa).connect(this.mestre); this.bus.voz.connect(this.mestre); this.bus.efeitos.connect(this.mestre);
      this.eco = c.createConvolver(); this.eco.buffer = this.impulso(1.7, 3.1); this.ecoG = g(0); this.eco.connect(this.ecoG).connect(this.mestre); this.an = c.createAnalyser(); this.an.fftSize = 512; this.an.smoothingTimeConstant = 0.35; this.ond = new Uint8Array(512); this.esp = new Uint8Array(256);
    }
    try { if (this.ctx.state !== 'running') await Promise.race([this.ctx.resume(), new Promise((f) => setTimeout(f, 700))]); } catch { /* segue mudo */ } return this.ctx.state === 'running';
  }
  impulso(s, k) { const c = this.ctx, n = Math.floor(c.sampleRate * s), b = c.createBuffer(2, n, c.sampleRate); for (let ch = 0; ch < 2; ch++) { const d = b.getChannelData(ch); let y = 0; for (let i = 0; i < n; i++) { const u = i / n; y += ((Math.random() * 2 - 1) - y) * (0.75 - u * 0.55); d[i] = y * Math.pow(1 - u, k) * 0.9; } } return b; }
  volume(q, v) { this.vol[q] = v; if (this.bus) this.bus[q].gain.setTargetAtTime(v, this.ctx.currentTime, 0.05); }
  ambiente(v) { if (this.ecoG) this.ecoG.gain.setTargetAtTime(v, this.ctx.currentTime, 0.2); }
  pausa(p) { if (!this.ctx) return; if (p) this.ctx.suspend?.().catch?.(() => {}); else this.ctx.resume?.().catch?.(() => {}); }
  // baixa um pacote de áudio com barra de progresso
  pacote(nome, progresso) {
    if (this.pac[nome]) return this.pac[nome]; const arq = PACOTES[nome]; if (!arq) return Promise.resolve(null);
    return (this.pac[nome] = (async () => { for (let t = 0; t < 3; t++) { try { const r = await fetch(new URL(enderecoSom(arq), PASTA)); if (!r.ok) throw new Error(r.status); if (!r.body || !progresso) return await r.arrayBuffer(); const le = r.body.getReader(), ped = []; let n = 0; for (;;) { const { done, value } = await le.read(); if (done) break; ped.push(value); n += value.length; progresso(Math.min(1, n / arq.tam)); } const u = new Uint8Array(n); let o = 0; for (const p of ped) { u.set(p, o); o += p.length; } return u.buffer; } catch { await new Promise((f) => setTimeout(f, 500 * (t + 1))); } } delete this.pac[nome]; return null; })());
  }
  async decodifica(chave, info) { if (!info || !this.ctx) return null; if (this.buf.has(chave)) return this.buf.get(chave); const p = (async () => { const ab = await this.pacote(info[0]); if (!ab) return null; try { return comeco(await this.ctx.decodeAudioData(ab.slice(info[1], info[1] + info[2]))); } catch { return null; } })(); this.buf.set(chave, p); const b = await p; if (!b) this.buf.delete(chave); return b; }
  prepara(ids) { if (this.pulo) return; for (const i of ids) if (VOZ[i]) this.decodifica('v:' + i, VOZ[i]); if (this.buf.size > 150) { let n = this.buf.size - 120; for (const k of this.buf.keys()) { if (n <= 0) break; if (k.startsWith('v:') && !ids.includes(k.slice(2))) { this.buf.delete(k); n--; } } } }
  duracao(id, texto = '') { return VOZ[id]?.[3] || Math.max(1.3, texto.length * 0.066 + 0.5); }
  temVoz(id) { return !!VOZ[id]; }

  // Fala: devolve objeto com fim (promessa), para() e nivel() para a boca acompanhar.
  fala(id, { texto = '', pos = null, eco = 0, vol = 1, boca = true } = {}) {
    const f = { id, dur: this.pulo ? 0.05 : this.duracao(id, texto), t: 0, feito: false, nivelAtual: 0, red: 0.3 }; let ok; f.fim = new Promise((r) => (ok = r)); f.acaba = () => { if (f.feito) return; f.feito = true; this.falas.delete(f); this.duck(); ok(); }; f.para = () => { try { f.src?.stop(); } catch { /* já parou */ } f.acaba(); }; this.falas.add(f); this.duck();
    const falso = () => { f.falso = true; }; if (!this.ctx || this.ctx.state !== 'running' || !VOZ[id] || this.pulo) { falso(); return f; }
    f.espera = 0; f.carregando = true; this.decodifica('v:' + id, VOZ[id]).then((b) => { if (f.feito) return; f.carregando = false; if (!b) return falso(); f.dur = b.duration - b.ini; const c = this.ctx, s = c.createBufferSource(); s.buffer = b; const g = c.createGain(); g.gain.value = vol; s.connect(g); if (pos) { const p = (f.pan = this.panner(pos, true)); g.connect(p.ent); p.sai.connect(this.bus.voz); if (eco) { const e = c.createGain(); e.gain.value = eco; p.sai.connect(e).connect(this.eco); } } else { g.connect(this.bus.voz); if (eco) { const e = c.createGain(); e.gain.value = eco; g.connect(e).connect(this.eco); } } if (boca) { const an = (f.an = c.createAnalyser()); an.fftSize = 512; an.smoothingTimeConstant = 0.3; g.connect(an); } s.onended = f.acaba; s.start(0, b.ini); f.src = s; f.ini = c.currentTime; }); return f;
  }
  // chamado a cada quadro: mede o volume da fala e conduz as falas sem áudio
  passo(dt) { for (const f of this.falas) { if (f.carregando) { f.espera += dt; if (f.espera > 4) { f.carregando = false; f.falso = true; } continue; } f.t += dt; if (f.falso) { f.nivelAtual = f.t < f.dur - 0.25 ? 0.35 + 0.35 * Math.abs(Math.sin(f.t * 11)) * Math.abs(Math.sin(f.t * 3.1 + 1)) : 0; f.red = 0.5 + 0.5 * Math.sin(f.t * 5); if (f.t >= f.dur) f.acaba(); continue; } if (f.t > f.dur + 1.5) { f.acaba(); continue; } if (!f.an) continue; f.an.getByteTimeDomainData(this.ond); let s = 0; for (let i = 0; i < 512; i += 2) { const v = (this.ond[i] - 128) / 128; s += v * v; } const r = Math.sqrt(s / 256), n = Math.min(1, Math.max(0, r - 0.012) * 5.2); f.nivelAtual += (n - f.nivelAtual) * Math.min(1, dt * (n > f.nivelAtual ? 32 : 17)); f.an.getByteFrequencyData(this.esp); let g = 1, a = 1; for (let i = 3; i < 14; i++) g += this.esp[i]; for (let i = 18; i < 46; i++) a += this.esp[i]; f.red += (Math.min(1, Math.max(0, (g / 11 / (a / 28) - 1.05) * 0.9)) - f.red) * Math.min(1, dt * 12); } }
  // toca uma voz fora do jogo (álbum), mesmo com a partida pausada
  async avulsa(id) { this.paraAvulsa(); const eu = (this._av = {}); const i = VOZ[id]; if (!i) return; const C = globalThis.AudioContext || globalThis.webkitAudioContext; if (!C) return; this.ctx2 ||= new C(); const c = this.ctx2; c.resume?.().catch?.(() => {}); const ab = await this.pacote(i[0]); if (!ab || this._av !== eu) return; let b; try { b = await c.decodeAudioData(ab.slice(i[1], i[1] + i[2])); } catch { return; } if (this._av !== eu) return; const s = c.createBufferSource(), g = c.createGain(); g.gain.value = this.vol.voz; s.buffer = b; s.connect(g).connect(c.destination); eu.s = s; await new Promise((ok) => { s.onended = ok; s.start(); }); return this._av === eu; }
  paraAvulsa() { const a = this._av; this._av = null; try { a?.s?.stop(); } catch { /* já parou */ } }
  duck() { if (!this.abafa) return; const v = this.falas.size ? 0.42 : 1; this.abafa.gain.setTargetAtTime(v, this.ctx.currentTime, v < 1 ? 0.12 : 0.5); }
  calaFalas() { for (const f of [...this.falas]) f.para(); }

  panner(pos, voz = false) { const c = this.ctx, p = c.createPanner(), l = c.createBiquadFilter(); p.panningModel = 'HRTF'; p.distanceModel = 'inverse'; p.refDistance = 1.6; p.rolloffFactor = voz ? 0.32 : 1.25; p.maxDistance = 40; l.type = 'lowpass'; l.frequency.value = 18000; l.connect(p); const o = { ent: l, sai: p, filtro: l, move: (v) => { const t = c.currentTime; if (p.positionX) { p.positionX.setTargetAtTime(v.x, t, 0.03); p.positionY.setTargetAtTime(v.y, t, 0.03); p.positionZ.setTargetAtTime(v.z, t, 0.03); } else p.setPosition(v.x, v.y, v.z); }, parede: (q) => l.frequency.setTargetAtTime(18000 * Math.pow(voz ? 0.15 : 0.045, q), c.currentTime, 0.12) }; if (p.positionX) { p.positionX.value = pos.x; p.positionY.value = pos.y; p.positionZ.value = pos.z; } else p.setPosition(pos.x, pos.y, pos.z); return o; }
  ouvinte(cam) { if (!this.ctx) return; const L = this.ctx.listener, e = cam.matrixWorld.elements, t = this.ctx.currentTime; if (L.positionX) { L.positionX.setTargetAtTime(e[12], t, 0.02); L.positionY.setTargetAtTime(e[13], t, 0.02); L.positionZ.setTargetAtTime(e[14], t, 0.02); L.forwardX.setTargetAtTime(-e[8], t, 0.02); L.forwardY.setTargetAtTime(-e[9], t, 0.02); L.forwardZ.setTargetAtTime(-e[10], t, 0.02); L.upX.value = 0; L.upY.value = 1; L.upZ.value = 0; } else { L.setPosition(e[12], e[13], e[14]); L.setOrientation(-e[8], -e[9], -e[10], 0, 1, 0); } }

  // Efeito curto. nome pode ter variações: 'passo' escolhe entre passo1, passo2...
  toca(nome, { vol = 1, tom = 1, pos = null, eco = 0, atraso = 0, bus = 'efeitos' } = {}) {
    if (!this.ctx || this.ctx.state !== 'running' || this.pulo) return null; let n = nome; if (!SFX[n]) { const v = VARIA[nome]; if (!v) return null; n = nome + (1 + ((Math.random() * v) | 0)); } const o = { para: () => { o.morto = true; try { o.s?.stop(); } catch { /* ok */ } } };
    this.decodifica('s:' + n, SFX[n]).then((b) => { if (!b || o.morto) return; const c = this.ctx, s = c.createBufferSource(), g = c.createGain(); s.buffer = b; s.playbackRate.value = tom; g.gain.value = vol; s.connect(g); let f = g; if (pos) { const p = (o.pan = this.panner(pos)); g.connect(p.ent); f = p.sai; } f.connect(this.bus[bus]); if (eco) { const e = c.createGain(); e.gain.value = eco; f.connect(e).connect(this.eco); } s.start(c.currentTime + atraso, b.ini); o.s = s; }); return o;
  }
  aquece(nomes) { if (this.pulo) return; for (const n of nomes) { if (SFX[n]) this.decodifica('s:' + n, SFX[n]); else for (let i = 1; i <= (VARIA[n] || 0); i++) this.decodifica('s:' + n + i, SFX[n + i]); } }
  // Som contínuo (vento, fogo, coração). Devolve controle de volume, tom e posição.
  laco(nome, { vol = 1, tom = 1, pos = null, entra = 0.6, eco = 0 } = {}) {
    this.paraLaco(nome, 0.2); const o = { vol, tom, morto: false }; o.volume = (v, t = 0.15) => { o.vol = v; o.g?.gain.setTargetAtTime(v, this.ctx.currentTime, t); }; o.afina = (v) => { o.tom = v; o.s?.playbackRate.setTargetAtTime(v, this.ctx.currentTime, 0.1); }; o.para = (t = 0.4) => { o.morto = true; if (o.g) { o.g.gain.setTargetAtTime(0, this.ctx.currentTime, t / 3); const s = o.s; setTimeout(() => { try { s.stop(); } catch { /* ok */ } }, t * 1000 + 200); } if (this.lacos.get(nome) === o) this.lacos.delete(nome); }; this.lacos.set(nome, o); if (!this.ctx || !SFX[nome]) return o;
    const vai = () => o.morto || this.decodifica('s:' + nome, SFX[nome]).then((b) => { if (!b || o.morto) return; const c = this.ctx, s = c.createBufferSource(), g = c.createGain(), m = SFX[nome]; s.buffer = b; s.loop = true; if (m[4]) { s.loopStart = m[4]; s.loopEnd = m[5]; } s.playbackRate.value = o.tom; g.gain.value = 0; g.gain.setTargetAtTime(o.vol, c.currentTime, entra / 3); s.connect(g); let f = g; if (pos) { o.pan = this.panner(pos); g.connect(o.pan.ent); f = o.pan.sai; } f.connect(this.bus.efeitos); if (eco) { const e = c.createGain(); e.gain.value = eco; f.connect(e).connect(this.eco); } s.start(); o.s = s; o.g = g; }); if (this.pulo) (this.adia ||= []).push(vai); else vai(); return o;
  }
  paraLaco(nome, t) { this.lacos.get(nome)?.para(t); }
  paraLacos(t = 0.5) { for (const o of [...this.lacos.values()]) o.para(t); }

  // Música com troca suave. A volta do laço cai no meio de um trecho repetido, então não tem estalo.
  async musica(nome, { some = 1.2, entra = 0.8, vol = 1, tom = 1, doInicio = true } = {}) {
    if (this.mus?.nome === nome) { this.volMusica(vol, 0.5); return; } const velha = this.mus; if (velha) { velha.morta = true; if (velha.g) { velha.g.gain.cancelScheduledValues(this.ctx.currentTime); velha.g.gain.setTargetAtTime(0, this.ctx.currentTime, some / 3); const s = velha.s; setTimeout(() => { try { s.stop(); } catch { /* ok */ } }, some * 1000 + 300); } } if (!nome) { this.mus = null; return; }
    const m = (this.mus = { nome, vol }); if (this.pulo) { m.op = { entra, tom, doInicio }; return; } const info = MUS[nome]; if (!info || !this.ctx) return; const ab = await this.pacote('m_' + nome); if (!ab || m.morta) return; let b = this.buf.get('m:' + nome); if (!b) { try { b = await this.ctx.decodeAudioData(ab.slice(0)); } catch { return; } for (const k of [...this.buf.keys()]) if (k.startsWith('m:') && k !== 'm:' + nome) this.buf.delete(k); this.buf.set('m:' + nome, b); } if (m.morta) return;
    const c = this.ctx, s = c.createBufferSource(), g = c.createGain(); s.buffer = b; if (info.fim) { s.loop = true; s.loopStart = info.ini; s.loopEnd = info.fim; } s.playbackRate.value = tom; g.gain.value = 0; g.gain.setTargetAtTime(m.vol * (info.vol || 1), c.currentTime, entra / 3); s.connect(g).connect(this.bus.musica); s.start(0, doInicio ? 0 : info.ini || 0); m.s = s; m.g = g; m.info = info;
  }
  // acabou a volta rápida: agora sim, toca o que deveria estar tocando
  fimPulo() { this.pulo = false; const L = this.adia || [], m = this.mus; this.adia = null; for (const f of L) f(); if (m?.op) { this.mus = null; this.musica(m.nome, { ...m.op, vol: m.vol }); } }
  volMusica(v, t = 0.6) { if (this.mus) { this.mus.vol = v; this.mus.g?.gain.setTargetAtTime(v * (this.mus.info?.vol || 1), this.ctx.currentTime, t / 3); } }
  tomMusica(v, t = 0.6) { this.mus?.s?.playbackRate.setTargetAtTime(v, this.ctx.currentTime, t / 3); }
}
// o MP3 acrescenta um silêncio de alguns centésimos: acha onde o som começa de verdade
function comeco(b) { const d = b.getChannelData(0), n = Math.min(d.length, Math.floor(b.sampleRate * 0.16)); let i = 0; while (i < n && Math.abs(d[i]) < 0.0025) i++; b.ini = i >= n ? 0 : Math.max(0, i / b.sampleRate - 0.004); return b; }
const VARIA = { passo: 4, neve: 3, chinelo: 3, risada: 4, papel: 2, madeira: 3 };
