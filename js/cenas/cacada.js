// A Lia que ronda a casa: caminhos numa grade, olhos, ouvidos e a cabeça de uma criança de sete anos.
import { V } from '../arte/geo.js';
import { COMODOS, comodoEm, LIGA } from '../arte/casa.js';

const lim = (x, a, b) => Math.min(b, Math.max(a, x)), PAS = 0.25, R2 = Math.SQRT2;

// ─── grade e caminhos ───
export class Grade {
  constructor(cols, folga = 0.27, NX = 72, NZ = 56) {
    this.NX = NX; this.NZ = NZ; this.cols = cols; const g = (this.b = new Uint8Array(NX * NZ)); for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const x = (i + 0.5) * PAS, z = (j + 0.5) * PAS; for (const c of cols) { if (c.off) continue; const dx = x - lim(x, c.x0, c.x1), dz = z - lim(z, c.z0, c.z1); if (dx * dx + dz * dz < folga * folga) { g[j * NX + i] = 1; break; } } } this.alt = cols.filter((c) => (c.alto || 1) >= 1.7); this.G = new Float32Array(NX * NZ); this.pai = new Int32Array(NX * NZ); this.vez = new Uint16Array(NX * NZ); this.n = 0;
  }
  livreEm(x, z) { const { NX, NZ } = this, i = (x / PAS) | 0, j = (z / PAS) | 0; return i >= 0 && j >= 0 && i < NX && j < NZ && !this.b[j * NX + i]; }
  perto(x, z) { const { NX, NZ } = this; let i = lim((x / PAS) | 0, 0, NX - 1), j = lim((z / PAS) | 0, 0, NZ - 1); if (!this.b[j * NX + i]) return j * NX + i; let m = -1, md = 1e9; for (let r = 1; r < 9 && m < 0; r++) for (let a = -r; a <= r; a++) for (let c = -r; c <= r; c++) { if (Math.max(Math.abs(a), Math.abs(c)) !== r) continue; const I = i + a, J = j + c; if (I < 0 || J < 0 || I >= NX || J >= NZ || this.b[J * NX + I]) continue; const d = ((I + 0.5) * PAS - x) ** 2 + ((J + 0.5) * PAS - z) ** 2; if (d < md) { md = d; m = J * NX + I; } } return m; }
  // linha reta sem encostar em nada (para alisar o caminho)
  reta(ax, az, bx, bz) { const d = Math.hypot(bx - ax, bz - az), n = Math.ceil(d / 0.12); for (let i = 0; i <= n; i++) { const u = i / Math.max(1, n); if (!this.livreEm(ax + (bx - ax) * u, az + (bz - az) * u)) return false; } return true; }
  caminho(ax, az, bx, bz) {
    const { NX, NZ } = this, s = this.perto(ax, az), f = this.perto(bx, bz); if (s < 0 || f < 0) return null; const v = ++this.n, G = this.G, P = this.pai, W = this.vez, fx = f % NX, fz = (f / NX) | 0, h = (k) => { const a = Math.abs((k % NX) - fx), b = Math.abs(((k / NX) | 0) - fz); return Math.max(a, b) + (R2 - 1) * Math.min(a, b); }; const H = [], poe = (k, q) => { let i = H.length; H.push([q, k]); while (i) { const p = (i - 1) >> 1; if (H[p][0] <= H[i][0]) break; [H[p], H[i]] = [H[i], H[p]]; i = p; } }, tira = () => { const t = H[0], u = H.pop(); if (H.length) { H[0] = u; let i = 0; for (;;) { let m = i; const a = 2 * i + 1, b = a + 1; if (a < H.length && H[a][0] < H[m][0]) m = a; if (b < H.length && H[b][0] < H[m][0]) m = b; if (m === i) break; [H[m], H[i]] = [H[i], H[m]]; i = m; } } return t[1]; };
    G[s] = 0; W[s] = v; P[s] = -1; poe(s, h(s)); let achou = false, passos = 0; while (H.length && passos++ < 6000) { const k = tira(); if (k === f) { achou = true; break; } const x = k % NX, z = (k / NX) | 0; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { if (!a && !b) continue; const X = x + a, Z = z + b; if (X < 0 || Z < 0 || X >= NX || Z >= NZ) continue; const q = Z * NX + X; if (this.b[q] || (a && b && (this.b[z * NX + X] || this.b[Z * NX + x]))) continue; const c = G[k] + (a && b ? R2 : 1); if (W[q] !== v || c < G[q] - 1e-4) { G[q] = c; W[q] = v; P[q] = k; poe(q, c + h(q)); } } } if (!achou) return null;
    const r = []; for (let k = f; k !== -1; k = P[k]) r.push(V(((k % NX) + 0.5) * PAS, 0, (((k / NX) | 0) + 0.5) * PAS)); r.reverse(); this.custo = G[f] * PAS; const o = [r[0]]; let i = 0; while (i < r.length - 1) { let j = Math.min(r.length - 1, i + 28); while (j > i + 1 && !this.reta(r[i].x, r[i].z, r[j].x, r[j].z)) j--; o.push(r[j]); i = j; } return o;
  }
  // dá para enxergar de um ponto ao outro? Só parede e móvel alto atrapalham
  enxerga(ax, az, bx, bz) { const dx = bx - ax, dz = bz - az; for (const c of this.alt) { if (c.off) continue; let t0 = 0, t1 = 1, ok = true; for (const [o, d, a, b] of [[ax, dx, c.x0, c.x1], [az, dz, c.z0, c.z1]]) { if (Math.abs(d) < 1e-7) { if (o < a || o > b) { ok = false; break; } continue; } let p = (a - o) / d, q = (b - o) / d; if (p > q) [p, q] = [q, p]; t0 = Math.max(t0, p); t1 = Math.min(t1, q); if (t0 > t1) { ok = false; break; } } if (ok && t1 > 0.001 && t0 < 0.999) return false; } return true; }
}

const RONDA = { sala: [[3.6, 11], [4.2, 9.2], [2.7, 13.3]], hall: [[8.9, 9.2], [9, 12.6]], cozinha: [[12.4, 9.1], [15.6, 10.2], [15.4, 12.4]], corredor: [[2.2, 6.2], [8.6, 6.2], [15.6, 6.2]], quarto: [[3.4, 3.4], [2.6, 1.6], [5.7, 3.9]], banheiro: [[9, 3.6], [9.6, 1.9]], tia: [[14.4, 3.6], [13.6, 1.8]] };
export { RONDA };

// ─── a caçadora ───
export class Cacadora {
  // o: {joga: () => {p, dentro, luz, corre}, som, fala, aoVer, aoPegar, aoPerder, aoPorta}
  constructor(b, grade, o) { Object.assign(this, { b, grade, o }); this.estado = 'fora'; this.rota = []; this.i = 0; this.visto = 0; this.semVer = 0; this.tRota = 0; this.tPensa = 0; this.tFala = 6; this.k = 1; this.cega = false; this.ult = null; this.alvo = V(); this.susto = 0; this.folga = 0; }
  get p() { return this.b.pos; }
  vai(x, z) { const r = this.grade.caminho(this.p.x, this.p.z, x, z); this.rota = r || []; this.i = 1; this.alvo.set(x, 0, z); return !!r; }
  poe(x, z, estado = 'ronda') { this.p.set(x, 0, z); this.rota = []; this.i = 0; this.visto = 0; this.estado = estado; this.b.raiz.visible = estado !== 'fora'; this.b.vel = 0; this.tPensa = 0.6; }
  // escolhe o próximo cômodo: às vezes vai para perto de quem joga, para a casa nunca ficar vazia
  proxima(j, longe = false) { const eu = comodoEm(this.p.x, this.p.z) || 'corredor', dele = comodoEm(j.p.x, j.p.z) || 'corredor'; let c; if (longe) { const L = Object.keys(COMODOS).filter((k) => k !== dele && !LIGA[dele].includes(k)); c = L[(Math.random() * L.length) | 0] || 'tia'; } else if (Math.random() < 0.42 && dele !== eu) { const L = [dele, ...LIGA[dele]]; c = L[(Math.random() * L.length) | 0]; } else { const L = LIGA[eu]; c = L[(Math.random() * L.length) | 0]; } if (c === this.ultC) c = 'corredor'; this.ultC = c; const q = RONDA[c][(Math.random() * RONDA[c].length) | 0]; return this.vai(q[0] + (Math.random() - 0.5) * 0.5, q[1] + (Math.random() - 0.5) * 0.4); }
  // barulho: se der para ouvir, ela vem conferir
  ouve(x, z, raio, certeza = false) { if (this.estado === 'fora' || this.estado === 'caca' || this.estado === 'preso') return false; const d = Math.hypot(x - this.p.x, z - this.p.z); if (d > raio) return false; const e = certeza ? 0.3 : 1; if (!this.vai(x + (Math.random() - 0.5) * e, z + (Math.random() - 0.5) * e)) return false; if (this.estado !== 'ouve') { this.o.fala('h_barulho'); this.b.humor('desconfiada'); } this.estado = 'ouve'; this.tPensa = 0; return true; }
  persegue() { if (this.estado !== 'caca') { this.estado = 'caca'; this.b.humor('furiosa'); this.b.gesto = 'garras'; this.semVer = 0; this.o.aoVer?.(); } }
  larga() { this.estado = 'procura'; this.nProc = 0; this.tPensa = 1.2; this.visto = 0; this.b.gesto = null; this.b.humor('pensando'); this.o.aoPerder?.(); }
  passo(dt, medroso) {
    if (this.estado === 'fora' || this.estado === 'preso') { this.b.vel = 0; return; }
    // logo depois do chá ela fica uns segundos distraída: não vê nem ouve, para ninguém ser pego três vezes seguidas
    if (this.folga > 0 && (this.folga -= dt) <= 0) this.b.humor('sinistra'); const cega = this.cega || this.folga > 0, j = this.o.joga(), b = this.b, p = this.p, dx = j.p.x - p.x, dz = j.p.z - p.z, d = Math.hypot(dx, dz), S = medroso ? 0.7 : 1; this.d = d; const limpo = !j.dentro && this.grade.enxerga(p.x, p.z, j.p.x, j.p.z); this.limpo = limpo; const a = Math.atan2(dx, dz) - b.raiz.rotation.y, frente = Math.cos(a), alc = (j.luz ? 8 : 3.4) * S * (this.estado === 'caca' ? 1.5 : 1), ve = !cega && limpo && d < alc && (frente > 0.42 || d < 1.15 || this.estado === 'caca'); this.ve = ve;
    this.visto = lim(this.visto + dt * (ve ? (d < 2.2 ? 3.4 : j.luz ? 1.55 : 0.95) * (j.corre ? 1.4 : 1) * S : -0.55), 0, 1.2); if (ve && this.visto >= 1) this.persegue(); if (!cega && !j.dentro && j.corre && this.estado !== 'caca') this.ouve(j.p.x, j.p.z, 6.2 * S);
    let v = 0; if (this.estado === 'caca') { v = 2.62; if (ve) { this.semVer = 0; this.ult = j.p.clone(); } else this.semVer += dt; if ((this.tRota -= dt) < 0) { this.tRota = 0.3; const q = this.semVer < 0.9 && !j.dentro ? j.p : this.ult || j.p; this.vai(q.x, q.z); } if (d < 0.72 && limpo && !j.dentro) { this.estado = 'preso'; b.vel = 0; this.o.aoPegar(); return; } if (this.semVer > (j.dentro ? 1.1 : 3.4)) this.larga(); }
    else if (this.estado === 'ouve') { v = 1.75; if (this.fim()) { v = 0; b.raiz.rotation.y += Math.sin(this.tPensa * 2.4) * dt * 1.7; if ((this.tPensa += dt) > 2.4) this.larga(); } }
    else if (this.estado === 'procura') { v = 1.5; if (this.fim()) { v = 0; b.raiz.rotation.y += Math.sin(this.tPensa * 3) * dt * 1.6; if ((this.tPensa -= dt) < 0) { if (this.nProc++ > 2) { this.estado = 'ronda'; b.humor('sinistra'); this.proxima(j, true); } else { const c = comodoEm(p.x, p.z) || 'corredor', q = RONDA[c][(Math.random() * RONDA[c].length) | 0]; this.vai(q[0], q[1]); this.tPensa = 1.1; } } } }
    else if (this.estado === 'ronda') { v = 1.12; if (this.fim()) { v = 0; b.raiz.rotation.y += Math.sin(this.b.t * 1.1) * dt * 0.9; if ((this.tPensa -= dt) < 0) { this.tPensa = 0.7 + Math.random() * 1.7; this.proxima(j, this.cega); } } }
    v *= S * this.k; if (v > 0 && !this.fim()) { const q = this.rota[this.i]; const ex = q.x - p.x, ez = q.z - p.z, e = Math.hypot(ex, ez), s = v * dt; if (e <= s + 0.03) { this.i++; } else { p.x += (ex / e) * s; p.z += (ez / e) * s; b.viraPara(q, dt, this.estado === 'caca' ? 12 : 7); } b.vel += (v - b.vel) * Math.min(1, dt * 8); } else b.vel += (0 - b.vel) * Math.min(1, dt * 10); b.olha(limpo && d < 6 && (ve || this.estado === 'caca') ? j.cab : null); this.o.passos?.(dt);
    if ((this.tFala -= dt) < 0 && this.estado === 'ronda' && !this.cega) { this.tFala = 11 + Math.random() * 8; this.o.murmura?.(); } if (this.estado === 'caca' && (this.tVolta = (this.tVolta ?? 3) - dt) < 0) { this.tVolta = 6; this.o.fala('h_volta'); }
  }
  fim() { return this.i >= this.rota.length; }
}
