// Noite do lado de fora: céu, lua, neve e a casa da Lia vista da rua.
import * as THREE from '../../vendor/three.module.min.js';
import { Cena } from '../base.js';
import { V } from '../arte/geo.js';
import { CLIMA, Neve, Faiscas, toon, fumacaTex } from '../arte/materiais.js';
import { ceu, lua, horizonte, casaDaLia } from '../arte/cidade.js';
import { criaNoel } from '../arte/gente.js';
import { criaComitiva } from '../arte/bichos.js';

export function clima(J, { rabisco = 0, contornoLuz = 1, borda = 0.22, curva = 0, fx = {} } = {}) { CLIMA.rabisco.value = rabisco; CLIMA.contornoLuz.value = contornoLuz; CLIMA.bordaForca.value = borda; CLIMA.curva.value = curva; Object.assign(J.motor.fx, { bloom: 0.55, vinh: 0.35, grao: 0.018, sat: 1.08, contr: 1.03, expo: 1, aberr: 0, onda: 0, rab: 0, sono: 0, preto: 0, branco: 0, ...fx }); J.motor.irisCor.set('#140a18'); }

export function noite(s, { tempestade = false, perto = false } = {}) {
  const nev = tempestade ? '#2b2850' : '#5b5aa8'; s.fog = new THREE.Fog(nev, tempestade ? 26 : 40, tempestade ? 130 : 190); s.background = new THREE.Color(nev); const o = {}; o.hemi = new THREE.HemisphereLight(tempestade ? '#8088d8' : '#a9b8ff', tempestade ? '#3a2a5a' : '#5a4a8a', tempestade ? 1.35 : 1.5); s.add(o.hemi); o.sol = new THREE.DirectionalLight(perto ? '#ffe6c8' : '#cfd8ff', perto ? 2.1 : 1.6); o.sol.position.set(...(perto ? [-8, 10, 14] : [-6, 14, -4])); s.add(o.sol); o.contra = new THREE.DirectionalLight(tempestade ? '#b06bff' : '#ffb07a', 0.7); o.contra.position.set(8, 4, 10); s.add(o.contra);
  o.ceu = ceu(tempestade ? { alto: '#0a0a22', meio: '#1c1a44', baixo: '#3a2c62', horizonte: '#6a3f7a', estrelas: 0.15 } : {}); s.add(o.ceu); o.lua = lua(34, tempestade ? '#ffc9b0' : '#fff2cf'); o.lua.position.set(34, 46, 190); o.lua.rotation.y = Math.PI; s.add(o.lua); o.hor = tempestade ? horizonte('#26234f', '#2c2858', nev) : horizonte(); s.add(o.hor); o.neve = new Neve(tempestade ? 1400 : 900, [26, 16, 30], tempestade ? 0.085 : 0.075, tempestade ? [4.5, -5, -6] : [0.6, -1.2, perto ? 0 : -3]); s.add(o.neve.obj); o.update = (dt, t, cam, alt) => { o.neve.update(t, cam, alt); o.ceu.userData.u.t.value = t; o.ceu.userData.u.raio.value *= Math.pow(0.02, dt); }; o.relampago = (q = 1) => { o.ceu.userData.u.raio.value = q; }; return o;
}

// Quintal da Lia: o trenó pousa no telhado e o Noel desce pela chaminé. Também é o cartaz do título.
export class Fora extends Cena {
  constructor(J, { tempestade = false, treno = true, base = 40 } = {}) {
    super(J, base); const s = this.cena; this.nt = noite(s, { tempestade, perto: true }); if (tempestade) { this.nt.sol.color.set('#b9b4ff'); this.nt.sol.intensity = 1.3; } this.casa = casaDaLia(); s.add(this.casa); const ch = new THREE.Mesh(new THREE.CircleGeometry(75, 48).rotateX(-Math.PI / 2), toon({ color: tempestade ? '#8f97c4' : '#dfe8fb' })); s.add(ch); this.luzes = this.casa.userData.luz; this.nt.lua.position.set(-60, 62, -170); this.nt.lua.rotation.y = 0; this.nt.hor.rotation.y = Math.PI; this.nt.lua.position.x = 46;
    this.fum = new Faiscas(90, { aditivo: false, tex: fumacaTex() }); s.add(this.fum.obj); this.noel = criaNoel(); if (treno) { this.com = criaComitiva({ noel: this.noel }); s.add(this.com.g); this.atores.cleide = this.com.cleide; } this.atores.noel = this.noel; this.pisca = 0;
  }
  logica(dt, t) { const alt = this.J.motor.H; this.com?.update(dt); this.luzes.update(t, alt); this.nt.update(dt, t, this.cam, alt); this.fum.update(dt, alt); if (this.pisca) { const q = Math.sin(t * 23) * Math.sin(t * 7.3) > 0.1 ? 1 : 0.1; this.luzes.u.brilho.value = q; } this.extra?.(dt, t); }
  // o trenó chega planando e assenta na cumeeira
  async pousa({ dur = 2.6, dx = -26 } = {}) { const g = this.com.g, J = this.J, A = V(dx, 17, 9), B = V(-8, 12.5, -6), C = V(0, 8.62, -3.0); let ant = A.clone(); g.position.copy(A); await J.vivo(J.motor.anima(dur, (u) => { const p = V().copy(A).multiplyScalar((1 - u) ** 2).addScaledVector(B, 2 * u * (1 - u)).addScaledVector(C, u * u); const d = p.clone().sub(ant); if (d.lengthSq() > 1e-6) { const y = Math.atan2(d.x, d.z); g.rotation.y = u > 0.8 ? y * (1 - (u - 0.8) * 5) : y; g.rotation.x = -Math.asin(Math.max(-0.5, Math.min(0.5, d.y / d.length()))) * (1 - u); g.rotation.z = Math.sin(u * 3.1) * 0.25; } ant = p; g.position.copy(p); })); g.rotation.set(0, 0, 0); J.som.toca('pouso'); J.motor.chacoalha(0.02, 0.35); this.fum.solta(V(0, 8.3, 0), 30, { cor: ['#ffffff', '#dfe8ff'], vel: 3, sobe: 1.2, dur: 1, tam: 0.7, g: -1.5, espalha: 1.4 }); for (const r of this.com.renas) { r.voa = 0; r.vel = 0; } await J.vivo(J.motor.anima(0.5, (u) => (g.position.y = 8.62 + Math.abs(Math.sin(u * 6.28)) * 0.25 * (1 - u)))); }
  // Noel pula do trenó para dentro da chaminé
  async desce() { const J = this.J, n = this.noel, c = this.casa.userData.chamine; this.cena.attach(n.raiz); this.com.noel = null; this.bonecos.push(n); n.sent = null; n.gesto = 'cima'; n.humor('feliz'); const a = n.pos.clone(); n.raiz.rotation.set(0, 1.2, 0); J.som.toca('mola'); await J.vivo(J.motor.anima(0.75, (u) => { n.pos.lerpVectors(a, V(c.x, c.y + 0.15, c.z), u); n.pos.y += Math.sin(u * Math.PI) * 1.7; })); n.humor('chocada'); n.gesto = 'choque'; J.som.toca('entala'); await J.espera(0.75); J.som.toca('escorrega'); await J.vivo(J.motor.anima(0.4, (u) => { n.pos.y = c.y + 0.15 - u * 2.1; n.raiz.scale.set(1 - u * 0.4, 1 + u * 0.3, 1 - u * 0.4); })); n.raiz.visible = false; this.fum.solta(c, 34, { cor: ['#6b5a5a', '#8a7a80', '#4a3a40'], vel: 1.8, sobe: 3.2, dur: 1.3, tam: 0.9, g: -1, espalha: 0.3 }); J.som.toca('puf'); await J.espera(0.5); }
}
