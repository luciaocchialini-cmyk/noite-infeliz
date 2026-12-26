// A cabine do elevador: espelho, ferros dourados e um botão que ninguém viu.
import * as THREE from '../../vendor/three.module.min.js';
import { V, Kit } from '../arte/geo.js';
import { malha, luzPura, halo, tela, toon } from '../arte/materiais.js';
import { Comodo } from '../t2/salas.js';
import { Voz } from './gente3.js';
import { PAR, OURO, parq } from './cen_hotel.js';

export class Cabine extends Comodo {
  constructor() {
    super({ x1: 3, z1: 2.5, h: 2.75, par: { ...PAR, c1: '#8a2a40', c2: '#97324a' }, piso: parq(3, 5), teto: '#5a2a35', vigas: 0 }); const k = this.k, T = Math.PI / 2; for (const y of [0.95, 2.45]) { k.cil(0.025, 0.025, 2.8, OURO, { p: [1.5, y, 0.16], r: [0, 0, T], lados: 8 }); for (const x of [0.16, 2.84]) k.cil(0.025, 0.025, 2.3, OURO, { p: [x, y, 1.25], r: [T, 0, 0], lados: 8 }); } for (const x of [0.12, 2.88]) k.cil(0.05, 0.05, 2.7, OURO, { p: [x, 1.35, 0.12], lados: 10 });
    k.cx(1.5, 1.15, 0.05, OURO, { p: [1.5, 1.72, 0.13], raio: 0.03 }); const e = new THREE.Mesh(new THREE.PlaneGeometry(1.38, 1.03), luzPura('#ffffff', { map: tela(200, 150, (g, w, h) => { const a = g.createLinearGradient(0, 0, w, h); a.addColorStop(0, '#c9b8d8'); a.addColorStop(0.45, '#8f7fae'); a.addColorStop(0.5, '#e6dcf0'); a.addColorStop(0.62, '#8474a4'); a.addColorStop(1, '#5a4a7a'); g.fillStyle = a; g.fillRect(0, 0, w, h); }) })); e.position.set(1.5, 1.72, 0.165); this.g.add(e);
    // painel de botões na parede do lado
    k.cx(0.05, 1.0, 0.44, '#e2ac48', { p: [2.88, 1.35, 1.35], raio: 0.03 }); this.bot = []; for (let i = 0; i < 6; i++) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.04, 18), luzPura(i === 5 ? '#c79aff' : '#fff0cc')); b.rotation.z = T; b.position.set(2.84, 1.7 - ((i / 2) | 0) * 0.22, 1.24 + (i % 2) * 0.2); this.g.add(b); this.bot.push(b); } this.brilho = halo('#b98aff', 0.6, 0.7); this.brilho.position.copy(this.bot[5].position); this.brilho.position.x -= 0.06; this.g.add(this.brilho); this.painel = V(2.84, 1.35, 1.35);
    this.falante = V(0.5, 2.3, 0.25); k.cil(0.17, 0.17, 0.05, OURO, { p: [0.5, 2.18, 0.14], r: [T, 0, 0], lados: 22 }); for (let i = 0; i < 5; i++) k.cx(0.22, 0.014, 0.02, '#4a2a22', { p: [0.5, 2.1 + i * 0.04, 0.17], raio: 0.004, seg: 0 }); const l = new THREE.PointLight('#ffd9a0', 3.6, 6, 1.4); l.position.set(1.5, 2.4, 1.5); this.g.add(l); this.lz = l; k.torno([[0.32, 0.06], [0.34, 0.02], [0.2, -0.06], [0.001, -0.09]], '#fff0c8', { p: [1.5, 2.72, 1.2], lados: 26, luz: 1.3 }); this.faixa = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 0.16), luzPura('#ffe2b0', { transparent: true, opacity: 0.35 })); this.faixa.position.set(1.5, -1, 0.2); this.g.add(this.faixa); this.anda = 0; this.vivos.push((dt, t) => { this.faixa.visible = this.anda !== 0; if (this.anda) { this.faixa.position.y -= this.anda * dt * 2.6; if (this.faixa.position.y < 0) this.faixa.position.y = 2.7; if (this.faixa.position.y > 2.7) this.faixa.position.y = 0; } this.brilho.material.opacity = 0.5 + Math.sin(t * 3) * 0.25; }); this.fecha({ contorno: 0.008 }); void malha; void Kit; void toon;
  }
}
// o elevador falando: quem ouve olha para o alto-falante
export function falante(c, o) { const v = c.ator('elevador', new Voz(o.falante)); c.plano = (tp) => { if (tp === 'resposta' || tp === 'abre') { c.corta(V(1.6, 2.5, 3.0), V(0.6, 2.1, 0.3), 36); c.desliza(V(1.45, 2.48, 2.6), V(0.58, 2.12, 0.3), 0.4); c.sobe = 0.06; } else if (tp === 'noel') { c.corta(V(2.0, 1.5, 4.1), V(1.15, 1.35, 1.3), 34); c.sobe = 0.08; } else { c.corta(V(1.7, 1.5, 5.9), V(1.45, 1.3, 1.1), 34); c.sobe = 0.1; } }; return v; }
