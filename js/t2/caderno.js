// O caderno da Lia: fotos, pistas e suspeitos desenhados a giz de cera.
import * as THREE from '../../vendor/three.module.min.js';
import { PISTAS, SUSPEITOS } from './roteiro2.js';

const g = (d, c = '#3a2438', w = 3.4, f = 'none') => `<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`, svg = (s) => `<svg viewBox="0 0 48 48" aria-hidden="true">${s}</svg>`;
const RABISCO = {
  papel: g('M10 12L36 8 39 34 13 39Z', '#3a2438', 3, '#fffdf2') + g('M17 20L31 18M18 27L28 25.500'), la: g('M5 30C12 12 17 42 23 25S33 12 34 28 43 34 44 22', '#d8322f', 4.2),
  fita: g('M7 17L33 12 36 25 10 31Z', '#c98a1c', 3, '#ffd45e') + g('M33 12L38 14 35.500 17 40 19 36.500 22 40 24.500 36 25', '#c98a1c', 3), tomada: g('M8 38C18 40 14 28 24 28', '#3a2438', 3.4) + g('M23 21L33 31 27 36C21 38 16 32 18 26Z', '#3a2438', 3, '#b9c2cc') + g('M29 20L34 14M34.500 26L40 20.500'),
  livro: g('M8 11L24 14V40L8 37Z', '#3a2438', 3, '#b0705a') + g('M24 14L40 11V26L36 28 39 31 34 33 37 37 24 40Z', '#3a2438', 3, '#d0906e'), barba: g('M10 14C12 42 36 42 38 14 32 21 29 18 24 18 19 18 16 21 10 14Z', '#8a93a0', 3, '#fff') + g('M19 26C22 29 26 29 29 26', '#d8322f', 3),
  pijama: g('M15 9H33L41 20 35 24 33 21V40H15V21L13 24 7 20Z', '#3a2438', 3, '#d8322f') + g('M24 11V38', '#fff', 3) , meiavelha: g('M19 6H31V25C31 30 24 32 19 38 14 43 6 37 11 31 17 26 19 25 19 20Z', '#8a1f28', 3, '#e2504f') + g('M19 12H31', '#fff', 3.4) + g('M31 25C38 27 36 36 43 35', '#e2504f', 2.6),
  cano: g('M6 40V22C6 16 10 13 16 13H22V22H16V40Z', '#3a2438', 3, '#a8b4bd') + g('M28 11C31 15 31 20 28 24M34 8C39 14 39 21 34 27', '#14807c', 3.2), primeiro: g('M9 20H39V41H9Z', '#0f4f50', 3, '#2f9a96') + g('M24 20V41M9 29H39', '#ffc24a', 4) + g('M24 19C15 19 13 9 18 9S24 19 24 19 25 9 30 9 33 19 24 19Z', '#c98a1c', 3, '#ffd45e'),
  s_maquina: g('M10 16H38V38H10Z', '#7a2350', 3, '#e27aa6') + g('M10 25L3 20M38 25L45 20M16 16V9M32 16V9', '#7a2350', 3.4) + g('M17 24H18M30 24H31', '#7a2350', 6) + g('M16 32H32', '#ffd45e', 5), s_velho: g('M14 16C14 6 30 6 30 16V24C28 36 16 36 14 24Z', '#3a2438', 3, '#e8c4a0') + g('M14 21C15 38 29 38 30 21 26 24 18 24 14 21Z', '#8a93a0', 3, '#e8eaee') + g('M33 20C45 18 47 40 35 41 29 41 29 28 33 20Z', '#5a4030', 3, '#a8763f'),
  s_noel: g('M12 22C10 40 38 40 36 22Z', '#8a93a0', 3, '#fff') + g('M12 21C14 8 26 4 40 13L36 21Z', '#8a1f28', 3, '#d8322f') + g('M11 21H37', '#fff', 5) + g('M18 27H19M29 27H30') + g('M41 14H41.500', '#fff', 7), s_azul: g('M8 22H40V43H8Z', '#0f4f50', 3, '#2f9a96') + g('M24 22V43', '#ffc24a', 5) + g('M24 21C14 21 12 10 18 10S24 21 24 21 24 10 30 10 34 21 24 21Z', '#c98a1c', 3, '#ffd45e') + g('M14 29L19 31M34 29L29 31', '#fff36a', 4) + g('M13 38L16 35 19 38 22 35 25 38 28 35 31 38 34 35', '#0f2f30', 2.6),
};
const LEG = { cracha: 'Eu, de duende', vila: 'A vila', oficina: 'Todo mundo na oficina', ceia: 'A ceia, antes de apagar', correio: 'O correio de noite' };

// guarda o quadro que está na tela como foto; alvo é o presente azul, para o caderno circular depois
export async function fotografa(J, nome, alvo, { mostra = true } = {}) {
  if (J.rota.turbo) return; const c = J.atual; await J.vivo(new Promise((ok) => {
    if (J.motor.semDesenho) return ok(); J.motor.foto = (tela) => { try {
      const W = tela.width, H = tela.height, p = new THREE.Vector3(); (alvo.isObject3D ? alvo.getWorldPosition(p) : p.copy(alvo)); const dist = p.distanceTo(c.cam.position); p.project(c.cam); const bx = (p.x * 0.5 + 0.5) * W, by = (0.5 - p.y * 0.5) * H, w = Math.min(W, (H * 4) / 3), h = (w * 3) / 4, x = Math.max(0, Math.min(W - w, Math.min(Math.max((W - w) / 2, bx + w * 0.12 - w), bx - w * 0.12))), y = Math.max(0, Math.min(H - h, Math.min(Math.max((H - h) * 0.42, by + h * 0.14 - h), by - h * 0.14)));
      const q = document.createElement('canvas'); q.width = 384; q.height = 288; q.getContext('2d').drawImage(tela, x, y, w, h, 0, 0, 384, 288); J.salvo.d.t2.fotos[nome] = { s: q.toDataURL('image/jpeg', 0.74), x: +((bx - x) / w).toFixed(3), y: +((by - y) / h).toFixed(3), r: +Math.min(0.16, Math.max(0.055, 0.42 / dist)).toFixed(3) }; J.salvo.grava();
    } catch { /* sem foto, segue o jogo */ } ok(); }; }));
  J.som.toca('foto', { vol: 0.8 }); J.motor.fx.branco = 0.95; J.motor.muda({ branco: 0 }, 0.7); const f = J.salvo.d.t2.fotos[nome]; if (!f || !mostra) return; const e = document.createElement('div'); e.className = 'polaroid'; e.innerHTML = `<img alt=""><span>${LEG[nome] || ''}</span>`; e.firstChild.src = f.s; J.ui.el.append(e); setTimeout(() => e.remove(), 2700);
}
export const pista = (J, id) => { if (J.salvo.pista(id)) { J.som.toca('pista', { vol: 0.8 }); J.ui.pistaNova(PISTAS[id].t); } };

export function caderno(ui, volta, { rever = false } = {}) {
  const J = ui.J, d = J.salvo.d.t2, tem = (p) => d.pistas.includes(p), fim = tem('primeiro'); const fotos = Object.entries(d.fotos).filter(([k]) => LEG[k]).map(([k, f], i) => `<figure style="--g:${[-3, 2, -1.5, 3, -2.5][i % 5]}deg"><div><img src="${f.s}" alt="${LEG[k]}">${fim ? `<i class="circ" style="left:${f.x * 100}%;top:${f.y * 100}%;width:${f.r * 200}%;animation-delay:${0.5 + i * 0.55}s"></i>` : ''}</div><figcaption>${LEG[k]}</figcaption></figure>`).join('');
  const sus = SUSPEITOS.filter((s) => (s.entra ? tem(s.entra) : d.pistas.length)).map((s) => { const f = s.sai && tem(s.sai), c = s.id === 'azul'; return `<li class="${f ? 'fora' : ''}${c ? ' culpado' : ''}">${svg(RABISCO['s_' + s.id])}<b>${s.nome}</b>${f || c ? `<small>${s.porque}</small>` : '<small>suspeito!</small>'}</li>`; }).join('');
  const pis = d.pistas.filter((p) => PISTAS[p]).map((p) => `<li>${svg(RABISCO[p])}<div><b>${PISTAS[p].t}</b><p>${PISTAS[p].d}</p></div></li>`).join('');
  const v = ui.veu(`<div class="folha"><h2>Caderno da Lia</h2><p class="sub2">Investigação secreta. Se você não é a Lia, para de ler.</p>${fotos ? `<div class="fotos">${fotos}</div>` : ''}${sus ? `<h3>Suspeitos</h3><ul class="sus">${sus}</ul>` : ''}<h3>Pistas</h3>${pis ? `<ul class="pis">${pis}</ul>` : '<p>Ainda não achei nada. Mas eu tô de olho.</p>'}</div>${rever ? '<button class="bot verm">Descer ao porão</button>' : ''}`, { fechar: () => { v.remove(); volta(); }, classe: 'largo cad' }); const b = v.querySelector('.bot'); if (b) b.onclick = v.querySelector('.fecha').onclick; return v;
}
