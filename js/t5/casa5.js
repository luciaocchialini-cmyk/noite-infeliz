// O casarão em primeira pessoa: andares, interruptores, escadas, seta que ensina o caminho, a Lia atrás e a mãe solta.
import * as THREE from '../../vendor/three.module.min.js';
import { V } from '../arte/geo.js';
import { luzPropria } from '../arte/materiais.js';
import { criaNoel } from '../arte/gente.js';
import { ELENCO } from '../arte/gente.js';
import { criaLia2 } from '../t2/gente2.js';
import { Olhos } from '../t2/olhos.js';
import { espera } from '../t2/util2.js';
import { fovPara } from '../motor.js';
import { clima } from '../cenas/noite.js';
import { Grade } from '../cenas/cacada.js';
import { empurra } from '../base.js';
import { Casarao, PLANTA, ESCADAS, ANDARES, VIZINHO, plantaSvg } from './casarao.js';
import * as G5 from './gente5.js';
import { Furia } from './furia.js';

const lim = (x, a, b) => Math.min(b, Math.max(a, x)), suave = (k, dt) => 1 - Math.exp(-k * dt), volta = (a) => Math.atan2(Math.sin(a), Math.cos(a)), _v = V();
let _casa; const pegaCasarao = () => (_casa ? _casa.reinicia() : (_casa = new Casarao()));
const IDS = Object.keys(PLANTA);
const FAZ = { noel: criaNoel, lia: criaLia2, mae: ELENCO.mae, maef: G5.criaMaef, sonia: G5.criaSonia, dalva: () => G5.criaDalva(), pai5: G5.criaPai5, bolota: () => new G5.Gato(), tele: () => new G5.Tele() };
const CLOSE = { noel: [2.0, 0.85, 0.04, 0.1], mae: [1.7, 0.65, 0.04, 0.05], lia: [1.5, 0.6, 0.06, 0.04], maef: [1.8, 0.42, 0.0, 0.03] };
export class Casa5 extends Olhos {
  constructor(J, { andar = 1, em = V(9, 0, 12), yaw = 0, hora = 'noite', amb } = {}) {
    const casa = pegaCasarao().hora(hora); casa.vai(andar); const dia = hora === 'dia'; super(J, casa, { em, yaw, amb: amb ?? (dia ? 0.85 : 0.42), nevoa: dia ? 0.012 : 0.03, cor: dia ? '#20304a' : '#0b0a22', luz: 15 }); this.casa = casa; this.andar = andar; this.grades = {}; this.gradesM = {}; this.grades[andar] = this.grade; this.gA = ANDARES.map((_, i) => { const g = new THREE.Group(); g.visible = i === andar; this.cena.add(g); return g; }); this.gato = 0; this.fundo = 'casarao'; this.tonto = 0; this.esperas = []; this.kCine = dia ? 1.15 : 1.7; this.kKey = dia ? 1.1 : 1.5; this.vinh = 0.45; this.temPorao = this.temSotao = false; this.velC = 3.25; this.salaCine = null; this.objs = [];
    this.rotaMais = { le: () => [this.andar, IDS.reduce((s, id, i) => s + (casa.salas[id].acesa ? 2 ** i : 0), 0), this.gato, this.luzOn ? 1 : 0], poe: ([a, l, g, z]) => { this.troca(a); IDS.forEach((id, i) => casa.salas[id].luz(Math.floor(l / 2 ** i) % 2, true)); this.poeGato(g); this.luzOn = !!z; J.ui.lanterna(this.luzOn); if (this.furia && this.furia.estado !== 'fora') { this.furia.longe(9); } this.tele2(); } };
    for (const id of IDS) { const o = casa.salas[id], q = this.poe({ andar: PLANTA[id].a, p: o.bt.p, onde: o.bt.onde, sobre: 0.18, r: 1.0, seta: false, semRota: true, rotulo: 'Luz', fn: () => this.clica(id) }); o.pt = q; }
    for (const e of ESCADAS) for (const l of ['a', 'b']) this.poe({ andar: e[l].andar, p: e[l].p, onde: e[l].onde, sobre: 0.3, r: 1.05, seta: false, livre: true, semRota: true, rotulo: e[l].r, ativo: () => !this.semEscada && (e.id !== 'porao' || this.temPorao || l === 'b') && (e.id !== 'sotao' || this.temSotao || l === 'b'), fn: () => this.usaEscada(e, l) });
  }
  // ---- andares ----
  troca(a) { if (this.andar === a) return this; this.andar = a; this.casa.vai(a); this.col = this.casa.col; this.grade = this.grades[a] ||= new Grade(this.col); this.gA.forEach((g, i) => (g.visible = i === a)); this.room = null; for (const b of this.bonecos) if (b.andar != null) b.raiz.visible = b.vis !== false && b.andar === a; return this; }
  refaz() { this.grade = new Grade(this.col); if (this.grades) { this.grades[this.andar] = this.grade; this.gradesM = {}; } }
  refazAndar(a) { delete this.grades[a]; delete this.gradesM[a]; if (a === this.andar) this.refaz(); }
  // para a mãe, porta de lugar seguro é parede
  gradeMae(a) { return (this.gradesM[a] ||= new Grade([...this.casa.andares[a].col, ...(a === 2 ? [{ x0: 6.3, x1: 6.7, z0: 9.9, z1: 11.2, alto: 1 }, { x0: 6.3, x1: 6.7, z0: 1.9, z1: 3.2, alto: 1 }] : a === 3 ? [{ x0: 2.4, x1: 3.7, z0: 5.3, z1: 5.7, alto: 1 }] : [])], 0.3)); }
  seguro(x, z) { const id = this.casa.onde(x, z); return !!(id && PLANTA[id].seg); }
  async usaEscada(e, l) {
    const J = this.J, o = e[l === 'a' ? 'b' : 'a'], de = this.andar; this.desliga(); for (let i = 0; i < 3; i++) J.som.toca('madeira', { vol: 0.5, atraso: i * 0.16, tom: (l === 'a' ? 0.95 : 0.85) + i * 0.05 }); if (e.id === 'porao') J.som.toca('porta', { vol: 0.5 }); await J.vivo(J.motor.fecha(0.2)); this.troca(o.andar); this.j.p.copy(o.p); this.j.yaw = o.yaw; this.j.pit = 0; this.atY = o.yaw; this.tele2(); this.furia?.trocou(de, o.andar, e); this.aoAndar?.(o.andar, e.id); this.liga(); J.ui.recado(ANDARES[o.andar], 1.4); await J.vivo(J.motor.abre(0.2));
  }
  async clica(id) { const o = this.casa.salas[id]; if (this.semQuadro) { this.J.som.toca('interruptor', { vol: 0.6, tom: 0.7 }); this.J.ui.recado('A casa está sem luz.', 1.8); return; } o.luz(!o.acesa); this.J.som.toca('interruptor', { vol: 0.9, tom: o.acesa ? 1.1 : 0.85 }); this.aoClique?.(id, o.acesa); await this.J.vivo(this.J.espera(0.12)); }
  // ---- gente ----
  gente(...nomes) { return nomes.map((n) => { const b = this.ator(n, FAZ[n]()), q = CLOSE[n]; if (q) b.closeUp = { dist: q[0], lado: q[1], alto: q[2], baixo: q[3] }; b.kS = { value: 0.6 }; luzPropria(b.raiz, b.kS); b.vis = false; b.raiz.visible = false; b.andar = 1; if (n === 'maef') this.furia = new Furia(this, b); return b; }); }
  poeG(n, andar, x, z, ry = 0, y = 0) { const b = typeof n === 'string' ? this.atores[n] : n; b.andar = andar; b.vis = true; b.pos.set(x, y, z); b.raiz.rotation.y = ry; b.vel = 0; b.raiz.visible = andar === this.andar; return b; }
  tira(...nomes) { for (const n of nomes) { const b = this.atores[n]; if (b) { b.vis = false; b.raiz.visible = false; } } }
  // coisa solta num cômodo, iluminada pela lâmpada dele
  poeCoisa(m, id, x, y, z, ry = 0) { const g = new THREE.Group(); g.add(m); g.position.set(x, y, z); g.rotation.y = ry; luzPropria(m, this.casa.salas[id].sala); this.gA[PLANTA[id].a].add(g); g.sala = id; return g; }
  cabJ() { return _v.set(this.j.p.x, 1.45, this.j.p.z).clone(); }
  // a Lia vem atrás de quem joga
  liaVem(v = true) { const l = this.atores.lia; this.comLia = v; if (v) { l.vis = true; this.tele2(); } else l.vis = l.vis && !v ? false : l.vis; return this; }
  tele2() { const l = this.atores.lia; if (!this.comLia || !l) return; const j = this.j; l.andar = this.andar; l.vis = true; l.pos.set(j.p.x + Math.sin(j.yaw) * 0.95 + Math.cos(j.yaw) * 0.35, 0, j.p.z + Math.cos(j.yaw) * 0.95 - Math.sin(j.yaw) * 0.35); empurra(l.pos, 0.24, this.col); this.rast = [l.pos.clone()]; }
  passoLia(dt) { const l = this.atores.lia; if (!this.comLia || !l || !this.on) return; const p = this.j.p, R = (this.rast ||= [l.pos.clone()]), u = R.at(-1); if (Math.hypot(p.x - u.x, p.z - u.z) > 0.25) R.push(p.clone()); let c = Math.hypot(p.x - R.at(-1).x, p.z - R.at(-1).z); for (let i = R.length - 1; i > 0; i--) c += R[i].distanceTo(R[i - 1]); while (R.length > 1 && c > 1.3) { c -= R[0].distanceTo(R[1]); R.shift(); } const a = R[0], D = Math.hypot(a.x - l.pos.x, a.z - l.pos.z), dn = Math.hypot(p.x - l.pos.x, p.z - l.pos.z); if (D > 0.07 && dn > 1.05) { const v = lim(D * 3.4, 0.6, 4.4); l.pos.x += ((a.x - l.pos.x) / D) * Math.min(D, v * dt); l.pos.z += ((a.z - l.pos.z) / D) * Math.min(D, v * dt); l.vel += (v - l.vel) * 0.2; l.viraPara(a, dt, 10); this.passada(l, dt, 'chinelo', 0.14); } else { l.vel *= 0.8; if (l.vel < 0.05) l.vel = 0; l.viraPara(p, dt, 4); if (dn < 0.6 && dn > 0.01) { l.pos.x += ((l.pos.x - p.x) / dn) * dt * 1.8; l.pos.z += ((l.pos.z - p.z) / dn) * dt * 1.8; empurra(l.pos, 0.24, this.col); } } l.olha(this.furia?.b.vis && this.furia.d < 6 ? this.furia.b.cabeca : this.cabJ()); const pe = this.furia && ['caca', 'ouve'].includes(this.furia.estado); if (l._pe !== pe) { l._pe = pe; l.humor(pe ? 'medo' : 'neutro'); } }
  // ---- o gato no saco ----
  poeGato(n) { this.gato = n || 0; if (n && !this.gatoM) { const g = (this.gatoM = new G5.Gato()); g.raiz.scale.setScalar(0.62); g.raiz.position.set(-0.36, -0.52, -0.62); g.raiz.rotation.set(0.1, 0.5, 0.05); this.cam.add(g.raiz); g.raiz.traverse((o) => { o.castShadow = false; }); luzPropria(g.raiz, { value: 0.4 }); } if (this.gatoM) this.gatoM.raiz.visible = !!n; const b = this.atores.bolota; if (b && b.casa5) b.vis = !n; }
  usaGato() { this.gato--; const J = this.J; J.som.toca('miado', { vol: 0.8 }); if (this.gato <= 0) { this.poeGato(0); J.ui.recado('O Bolota cansou e voltou para a almofada dele, no 1º andar.', 4); } else J.ui.recado(`Escudo de gato! Ele aguenta mais ${this.gato}.`, 3); }
  // ---- pontos com andar ----
  poe(o) { const a = o.andar ?? this.andar, at = o.ativo || (() => true), fn = o.fn; const q = this.pts.poe({ ...o, andar: a, ativo: () => (this.J.rota.turbo || this.andar === a) && at(), fn: async (m) => { if (this.andar !== a) { this.troca(a); this.tele2(); } return fn(m); } }); q.at0 = at; return q; }
  // cumpre uma lista de tarefas em qualquer ordem
  tarefas(titulo, lista, { conta = lista.length > 1 } = {}) { const J = this.J; let n = 0; const diz = () => { this.objT = [titulo, conta ? `${n} de ${lista.length}` : '']; J.ui.objetivo(...this.objT); }; diz(); return J.vivo(new Promise((ok) => { for (const q of lista) { const pt = this.poe({ forte: true, r: 1.25, sobre: 0.32, ...q, fn: async () => { this.pts.tira(pt); this.desliga(); this.parada = true; await q.fn(); this.parada = false; n++; if (n === lista.length) { J.ui.objetivo(null); this.objT = null; return ok(); } this.liga(); diz(); } }); } })); }
  // enfeite que rende uma frase
  espia(andar, x, y, z, px, pz, rotulo, txt, som) { return this.poe({ andar, p: V(px, 0, pz), onde: V(x, y, z), sobre: 0.25, r: 1.15, seta: false, rotulo, fn: async () => { if (som) this.J.som.toca(som, { vol: 0.7 }); this.J.ui.recado(txt, 4); await espera(this.J, 0.3); } }); }
  // espera quem joga chegar numa situação
  quando(nome, cond) { const R = this.J.rota; return R.guarda('q:' + nome, () => this.J.vivo(new Promise((ok) => this.esperas.push({ cond, ok }))), () => this.rotaLe(), (v) => v && this.rotaPoe(v)); }
  // ---- cinema dentro de um cômodo ----
  palco(id, { andar } = {}) { this.salaCine = id; const a = andar ?? PLANTA[id].a; this.troca(a); this.casa.soUm(id); this.desliga(); this.cine = true; if (this.cam.view) this.cam.clearViewOffset(); this.mao.visible = false; if (this.gatoM) this.gatoM.raiz.visible = false; if (this.furia && this.furia.estado !== 'fora') { this.furia.b.vis = false; this.furia.b.raiz.visible = false; } this.comLia0 = this.comLia; this.comLia = false; this.medoAlvo = 0; return this; }
  jogo(andar, x, z, yaw, pit = 0) { this.salaCine = null; this.troca(andar); this.comLia = this.comLia0 ?? this.comLia; const n = this.atores.noel; if (n) { n.vis = false; n.raiz.visible = false; } if (this.gatoM) this.gatoM.raiz.visible = this.gato > 0; if (this.furia && this.furia.estado !== 'fora' && this.furia.estado !== 'longe') this.furia.b.vis = true; this.volta2(V(x, 0, z), yaw, pit); this.tele2(); return this; }
  camera(dt, t) {
    super.camera(dt, t); if (!this.cine) this.lz.intensity *= lim((this.pertoDe()) / 5, 0.16, 1); const s = this.cine && this.salaCine && this.casa.salas[this.salaCine]; if (!s) return; const c = this.cam, p = c.position, m = 0.32, mz = this.salaCine === 'sotao' ? 1.75 : m, x = lim(p.x, s.x0 + m, s.x1 - m), z = lim(p.z, s.z0 + mz, s.z1 - mz), y = lim(p.y, 0.25, s.h - 0.25); if (Math.abs(x - p.x) + Math.abs(z - p.z) + Math.abs(y - p.y) < 0.01) return; const D = p.distanceTo(this._pa), a = _v.copy(this._pa), k = Math.min(1, Math.abs(p.x - x) > 0.001 ? (x - a.x) / (p.x - a.x) : 1, Math.abs(p.z - z) > 0.001 ? (z - a.z) / (p.z - a.z) : 1); p.lerpVectors(a, p.clone(), lim(k, 0.2, 1)); p.y = lim(p.y, 0.25, s.h - 0.25); const d = p.distanceTo(this._pa); c.fov = Math.min(74, (2 * Math.atan((Math.tan((c.fov * Math.PI) / 360) * D) / Math.max(0.5, d)) * 180) / Math.PI); c.lookAt(this._pa); c.updateProjectionMatrix();
  }
  // a lanterna não estoura no rosto de quem está perto
  pertoDe() { let m = 9; const p = this.j.p, f = this.frente; for (const b of this.bonecos) { if (!b.raiz.visible || b === this.atores.lia) continue; const x = b.pos.x - p.x, z = b.pos.z - p.z, d = Math.hypot(x, z); if (d < m && (x * f.x + z * f.z) / (d || 1) > 0.75) m = d; } return m; }
  // ---- cada quadro ----
  andaJ(dt) { if (this.tonto > 0) { this.tonto -= dt; const v = this.vel, w = this.velC; this.vel *= 0.35; this.velC *= 0.35; super.andaJ(dt); this.vel = v; this.velC = w; } else super.andaJ(dt); }
  logica(dt, t) {
    super.logica(dt, t); const J = this.J, j = this.j, casa = this.casa; if (!this.cine) { const id = casa.onde(j.p.x, j.p.z); if (id && id !== this.room) { this.room = id; this.salaJ = casa.salas[id]; casa.poupa(id); this.aoSala?.(id); } } for (const b of this.bonecos) { if (b.andar == null) continue; b.raiz.visible = b.vis !== false && b.andar === this.andar; const o = casa.salas[casa.onde(b.pos.x, b.pos.z, b.andar)]; if (o) b.kS.value += (o.sala.value - b.kS.value) * Math.min(1, dt * 10); } for (const id of IDS) casa.salas[id].pt.rotulo = casa.salas[id].acesa ? 'Apagar a luz' : 'Acender a luz';
    if (!J.rota.turbo) { if (this.on && !J.dlg.ocupado && this.furia) this.furia.passo(dt); else if (this.furia) this.furia.b.vel *= 0.7; } this.passoLia(dt); this.gatoM?.raiz.visible && (this.gatoM.update(dt), (this.gatoM.raiz.position.y = -0.52 + Math.abs(Math.sin(j.fase)) * 0.012)); for (let i = this.esperas.length - 1; i >= 0; i--) if (this.on && this.esperas[i].cond()) this.esperas.splice(i, 1)[0].ok(1); this.guiar(dt); this.mais?.(dt, t);
  }
  // próxima escada no caminho até o andar a
  degrau(a) { const s = Math.sign(a - this.andar), e = ESCADAS[s > 0 ? this.andar : this.andar - 1]; return e.a.andar === this.andar ? e.a : e.b; }
  alvo() { let m = null, md = 1e9; for (const q of this.pts.l) { if (!q.forte || q.semGuia || !q.at0()) continue; const d = q.andar === this.andar ? Math.hypot(q.p.x - this.j.p.x, q.p.z - this.j.p.z) : 30 + 40 * Math.abs(q.andar - this.andar); if (d < md) { md = d; m = q; } } return m; }
  guiar(dt) {
    const ui = this.J.ui, j = this.j, ok = this.on && !this.cine; ui.lugar(ok ? PLANTA[this.room]?.n : null); if (!ok || this.J.dlg.ocupado || this.semSeta) { this.gA2 = null; return ui.guia(null); } if ((this.tG = (this.tG || 0) - dt) <= 0) { this.tG = 0.3; const q = this.destino || this.alvo(); if (!q) { this.gP = null; } else { const mesmo = q.andar === this.andar, L = mesmo ? null : this.degrau(q.andar), p = mesmo ? q.p : L.p; this.gN = mesmo ? q.guia || '' : L.r; this.gF = p; this.gO = (mesmo ? q.onde : L.onde) || p; const r = this.grade.caminho(j.p.x, j.p.z, p.x, p.z); this.gP = r?.find((k) => Math.hypot(k.x - j.p.x, k.z - j.p.z) > 0.8) || p; } }
    if (!this.gP) { this.gA2 = null; return ui.guia(null); } const d = Math.hypot(this.gF.x - j.p.x, this.gF.z - j.p.z), q = d < 1.3 ? this.gO : this.gP, a = volta(Math.atan2(-(q.x - j.p.x), -(q.z - j.p.z)) - j.yaw); if (d < 1.6 && Math.abs(a) < 0.5) { this.gA2 = null; return ui.guia(null); } this.gA2 = (this.gA2 ?? a) + volta(a - (this.gA2 ?? a)) * suave(9, dt); ui.guia(this.gA2, this.gN);
  }
  planta() { const j = this.j, q = this.destino || this.alvo(), m = q && q.andar === this.andar, L = q && !m ? this.degrau(q.andar) : null; return { svg: plantaSvg(this.andar, { x: j.p.x, z: j.p.z, yaw: j.yaw, alvo: q ? (m ? q.onde || q.p : L.onde) : null, luzes: this.casa.salas }), texto: `${ANDARES[this.andar]}: ${PLANTA[this.room]?.n || ''}.${q && !m ? ` Seu destino é no ${ANDARES[q.andar].toLowerCase()}.` : ''}${this.furia && this.furia.estado !== 'fora' ? ' No verde, a mãe da Lia não entra.' : ''}` }; }
  // ---- pego no pulo ----
  async pega() {
    if (this.pegando) return; this.pegando = true; const J = this.J, f = this.furia, b = f.b, j = this.j, t5 = J.salvo.dono(5); f.preso = true; f.musica(false); await J.rota.quieta(async () => {
      this.desliga(); this.fixa = b.cabeca; this.kFixa = 9; this.fovAlvo = 50; b.raiz.rotation.y = Math.atan2(j.p.x - b.pos.x, j.p.z - b.pos.z); b.vel = 0; b.humor('furiosa'); b.gesto = 'aponta'; J.som.toca('susto', { vol: 0.8 }); J.motor.chacoalha(0.03, 0.5); this.medoAlvo = 1; const k = t5.presas++ % 3; J.salvo.grava(); const d = Math.hypot(b.pos.x - j.p.x, b.pos.z - j.p.z) || 1; if (d < 1.05) { b.pos.x = j.p.x + ((b.pos.x - j.p.x) / d) * 1.05; b.pos.z = j.p.z + ((b.pos.z - j.p.z) / d) * 1.05; } await J.dlg.fala(['mf_pego', 'mf_pego2', 'mf_pego3'][k]); await J.vivo(J.motor.fecha(0.35)); this.fixa = null; this.kFixa = 0; this.fovAlvo = 64; const g = this.castigo; this.troca(g ? g.andar : 2); g ? j.p.copy(g.p) : j.p.set(4.6, 0, 10.6); j.yaw = g ? g.yaw : 1.6; j.pit = 0; this.casa.salas.lia.luz(1, true); f.preso = false; if (g) g.volta(); else { f.poe(1, 13, 6.2); f.longe(16); } this.tele2(); await espera(J, 0.5); J.ui.recado(g ? 'Ela pegou você! Tente outra vez.' : 'De castigo no quarto da Lia. Você ainda está com tudo.', 4); await J.vivo(J.motor.abre(0.4)); }); this.medoAlvo = 0; this.pegando = false; this.liga(); this.aoPego?.();
  }
  sai() { super.sai(); if (this.gatoM) this.cam.remove(this.gatoM.raiz); this.J.ui.lugar(null); this.J.ui.guia(null); }
}
export async function abreCasa(J, op, txt = 'Abrindo o casarão…') { const c = await J.carregando(async (p) => { p(0.3); await new Promise((r) => setTimeout(r, 40)); const q = new Casa5(J, op); p(1); return q; }, txt); return c; }
export const climaC = (J, noite = true, iris = 0) => clima(J, noite ? { rabisco: 0.12, borda: 0.1, fx: { iris, vinh: 0.5, sat: 1.04, bloom: 0.7 } } : { borda: 0.12, fx: { iris, vinh: 0.35, sat: 1.05, bloom: 0.5 } });
void fovPara; void VIZINHO;
