// Capítulo 3: o trenó, sem enfeite de voar, e doze metros de gorro logo atrás.
import * as THREE from '../../vendor/three.module.min.js';
import { V } from '../arte/geo.js';
import { clima } from '../cenas/noite.js';
import { criaComitiva } from '../arte/bichos.js';
import { poeCarona } from '../t2/voo2.js';
import { espera } from '../t2/util2.js';
import { criaRex } from './dinos.js';
import { Fuga, corre } from './corrida4.js';
import { gente4, carrega, olho, pisao } from './util4.js';

export async function j_fuga(J) {
  const { som, ui, dlg } = J; clima(J, { fx: { iris: 0 } }); const c = await carrega(J, () => new Fuga(J, { tema: 'neve', falaPego: 'j3_pego' }), 'Secando a baba do trenó…'), [n] = gente4(c, 'noel');
  // uma rena só: as outras estão no porão, com razão
  c.bonecos = c.bonecos.filter((b) => b !== n); const com = criaComitiva({ noel: n, saco: false }), car = poeCarona(com, { fora: true }), l = car.lia, cl = com.cleide; for (const r of com.renas) if (r !== cl) r.raiz.visible = false; com.renas.splice(1); cl.raiz.position.x = 0; cl.voa = 0; c.atores.lia = l; c.atores.cleide = cl; cl.closeUp = { dist: 1.9, lado: 0.85, alto: 0.05, baixo: 0.05 }; l.closeUp = { dist: 1.6, lado: 0.75, alto: 0.1, baixo: 0.05 }; c.car.add(com.g); com.g.position.set(0, 0, 1.2); com.g.rotation.y = Math.PI; c.gente = [n, l, cl]; const lz = new THREE.PointLight('#ffc89a', 16, 11, 1.3); lz.position.set(1.2, 3.0, -3.2); c.car.add(lz);
  const rex = c.ator('rex', criaRex()); rex.raiz.scale.setScalar(4.2); rex.humor('bravo'); rex.gesto = 'cima'; rex._passo = 99; let tz = 9; rex.pos.set(0, 0, 9); rex.raiz.rotation.y = Math.PI; rex.olha(l.cabeca);
  c.mov = (dt) => { com.update(dt); for (const b of [cl]) b.vel = c.v * 0.55; rex.pos.z += (tz - rex.pos.z) * Math.min(1, dt * 2); rex.pos.x += (c.x * 0.6 - rex.pos.x) * Math.min(1, dt * 2); rex.vel = c.on || c.solta ? Math.max(3, c.v * 0.55) : 0; if (rex.vel > 1 && (rex.tp = (rex.tp || 0) - dt) < 0) { rex.tp = 0.62; som.toca('pisao', { vol: 0.35, tom: 0.85 }); J.motor.chacoalha(0.006, 0.2); } };
  n.humor('medo'); l.humor('maravilhada'); cl.humor('medo'); ui.hora('19h10'); ui.hud(true); await J.entra(c); som.musica('perigo', { vol: 0.5 }); som.laco('vento', { vol: 0.2 }); som.prepara(['decola4_f', 'j3_vai']); tz = 30; rex.pos.z = 34;
  c.corta(V(3.4, 1.7, -3.8), V(0, 1.3, 1.5), 42); c.desliza(V(2.7, 1.5, -3.3), V(0, 1.4, 1.5), 0.4); J.motor.abre(0.7); som.toca('pisao', { vol: 0.4 }); await espera(J, 1.6); som.toca('pisao', { vol: 0.6 }); const D = c.dupla('cleide', { lado: V(0.88, 0, -0.47), dist: 4.3, y: 1.35, alto: 0.4, fov: 48 }); void D; cl.olha(n.cabeca); await dlg.conversa('decola4'); cl.olha(null);
  som.toca('rugido', { vol: 1 }); c.corta(V(1.4, 1.2, -5.2), V(0, 3.6, 12), 46); tz = 14; await espera(J, 1.5); cl.olha(n.cabeca); olho(c, cl, 1); await dlg.fala('j3_vai'); cl.olha(null); som.musica('correria', { vol: 0.65 }); c.solta = 1; c.v = 6; tz = 9.5; c.corta(V(2.6, 1.3, -6.4), V(0, 2.6, 6), 50); await espera(J, 2.2); c.solta = 0; tz = 12;
  rex.raiz.visible = false; await corre(J, c, { nome: 'fuga', falas: [[0.09, 'j3_a'], [0.36, 'j3_b'], [0.6, 'j3_c'], [0.84, 'j3_d']], ck: ['Um quarto do caminho!', 'Metade! Ele tropeçou no pisca-pisca!', 'Último trecho!'], obj: 'Fuja até o rasgo', sub: 'Desvie dos pés e pule o que for baixo' });
  // ---- o tirano ficou para trás ----
  rex.raiz.visible = true; rex.pos.set(0, 0, 22); c.solta = 1; c.v = 11; c.corta(V(3.2, 1.2, -7), V(0, 2.8, 8), 50); som.toca('rugido', { vol: 0.8 }); await espera(J, 1.3); c.mov = (dt) => { com.update(dt); cl.vel = c.v * 0.55; rex.vel = Math.max(0, (rex.vel || 0) - dt * 4); rex.pos.z += c.v * dt; }; c.solta = 0; som.toca('freia', { vol: 0.8 }); som.toca('derrapa', { vol: 0.8 }); await espera(J, 0.7); await J.vivo(J.motor.fecha(0.3)); c.v = 0; som.musica('correria', { vol: 0.4 }); rex.pos.set(-5, 0, 26); rex.sent = 1; rex.humor('triste'); rex.gesto = null; l.humor('maravilhada'); n.humor('cansado'); await J.vivo(J.motor.abre(0.3)); c.dupla('lia', { lado: V(-0.75, 0, -0.66), dist: 4.2, y: 1.6, alto: 0.4, fov: 40 }); l.olha(n.cabeca); await dlg.conversa('freio4');
  l.olha(null); c.corta(V(1.6, 2.2, 8), V(-4.6, 3.2, 26), 34); c.desliza(V(0.6, 2.4, 11), V(-4.8, 3.4, 26), 0.4); som.toca('choro4', { vol: 0.7 }); await espera(J, 2.4); await J.vivo(J.motor.fecha(0.7)); void THREE; void pisao; c.sai();
}
