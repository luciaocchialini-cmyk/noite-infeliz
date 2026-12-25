// Cartaz do jogo: Noel de presente na mão, Lia de olho nele. De vez em quando a luz falha e o título ganha um "in".
import { V } from '../arte/geo.js';
import { criaLia, birra } from '../arte/gente.js';
import { criaEmbrulho } from '../arte/brinquedos.js';
import { Fora, clima } from './noite.js';

class Cartaz extends Fora {
  constructor(J) {
    super(J, { base: 34 }); const n = this.noel; this.cena.add(n.raiz); this.com.noel = null; n.sent = null; n.raiz.scale.setScalar(1); n.pos.set(1.75, 0, 9.4); n.raiz.rotation.y = -0.34; n.gesto = 'segura'; n.humor('orgulho'); this.bonecos.push(n); this.com.g.position.set(0, 8.62, -3); for (const r of this.com.renas) { r.voa = 0; }
    this.lia = this.ator('lia', criaLia()); this.lia.pos.set(0.52, 0, 9.75); this.lia.raiz.rotation.y = 0.16; this.lia.humor('desconfiada'); this.lia.sempreGesto = true; this.pres = criaEmbrulho('#2f9a8a', '#ffd45e', 0.6, 0.42); this.pres.position.set(0, 0.32, 0.68); n.corpo.add(this.pres); n.maoFixa = [V(-0.37, 0.46, 0.6), V(0.37, 0.46, 0.6)]; this.alvoL = V(); this.prox = 5.5; this.mal = 0; this.respira = 0.03;
  }
  ajusta(a) { super.ajusta(a); const m = a < 0.9; this.de.set(m ? 1.1 : 0.15, m ? 1.35 : 1.25, m ? 15.2 : 14.7); this.para.set(m ? 1.13 : 0.3, m ? 1.45 : 1.72, 8.4); this.sobe = m ? 0.035 : 0; const x = m ? 1.1 : 4.7, z = m ? -13 : -13; this.casa.position.set(x, 0, z); this.com.g.position.set(x, 8.62, z - 3); this.nt.lua.position.set(m ? -34 : 62, m ? 66 : 58, -170); this._de.copy(this.de); this._pa.copy(this.para); this._so = this.sobe; }
  extra(dt, t) {
    const olhar = this.mal > 0.5; this.lia.olha(olhar ? this.cam : Math.sin(t * 0.5) > -0.2 ? this.noel.cabeca : this.cam); this.noel.olha(olhar ? this.lia.cabeca : this.cam); if ((this.prox -= dt) < 0 && !this.fim) { this.prox = 13 + Math.random() * 6; this.falha(); }
  }
  async falha() { const J = this.J, m = J.motor; J.som.toca('luzfalha', { vol: 0.7 }); for (const [q, s] of [[0.25, 0.07], [1, 0.09], [0.2, 0.06]]) { m.fx.expo = q; await J.vivo(J.espera(s)); } this.mal = 1; birra(this.lia, 1); this.lia.humor('sinistra'); this.noel.humor('medo'); this.pisca = 1; this.nt.sol.intensity = 0.35; this.nt.sol.color.set('#8a6bff'); this.luzes.u.vermelho.value = 1; clima(J, { rabisco: 0.3, contornoLuz: 0.4, fx: { expo: 0.95, aberr: 0.5, vinh: 0.8, grao: 0.06, iris: m.fx.iris } }); document.querySelector('.logo .in')?.classList.add('v'); J.som.toca('risca', { vol: 0.8 }); await J.vivo(J.espera(1.35)); m.fx.expo = 0.2; await J.vivo(J.espera(0.07)); this.mal = 0; birra(this.lia, 0); this.lia.flutua = 0; this.lia.cabZ = 0; this.lia.humor('fofa'); this.noel.humor('surpresa'); this.pisca = 0; this.luzes.u.brilho.value = 1; this.luzes.u.vermelho.value = 0; this.nt.sol.intensity = 2.1; this.nt.sol.color.set('#ffe6c8'); clima(J, { fx: { iris: m.fx.iris } }); await J.vivo(J.espera(1.6)); this.lia.humor('desconfiada'); this.noel.humor('orgulho'); }
}
export async function titulo(J) {
  clima(J); const c = new Cartaz(J); J.motor.fx.iris = 0; await J.entra(c); J.som.musica('titulo'); document.getElementById('carga').classList.add('fora'); const p = J.vivo(J.ui.telaTitulo()); J.motor.abre(1.1, 0.6, 0.45); const q = await p; c.fim = true; J.som.musica(null, { some: 1 }); await J.vivo(J.motor.fecha(0.8, 0.6, 0.45)); return q;
}
