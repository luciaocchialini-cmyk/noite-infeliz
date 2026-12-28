// Material cartoon (sombra em degraus macios + luz de borda), contorno, texturas pintadas e brilhos.
import * as THREE from '../../vendor/three.module.min.js';
import { sorteio } from './geo.js';

// Valores que todos os materiais compartilham; as cenas mexem aqui para mudar o clima.
export const CLIMA = {
  borda: { value: new THREE.Color(0xfff0d8) }, bordaForca: { value: 0.22 },
  contornoLuz: { value: 1 }, contornoCor: { value: new THREE.Color(0x2a1226) },
  rabisco: { value: 0 }, tempo: { value: 0 }, rabiscoTex: { value: null }, res: { value: new THREE.Vector2(1, 1) }, curva: { value: 0 }, sala: { value: 0 },
};

const RAMPA = /* glsl */`
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
  float d = dot( normal, lightDirection );
  return vec3( smoothstep( -0.18, 0.12, d ) * 0.58 + smoothstep( 0.2, 0.62, d ) * 0.42 );
}`;

function remenda(m, { luz = false, rabisca = false, bordaForca = 1 } = {}) {
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uBorda: CLIMA.borda, uBordaF: CLIMA.bordaForca, uRab: CLIMA.rabisco, uRabT: CLIMA.rabiscoTex, uTempo: CLIMA.tempo, uCurva: CLIMA.curva, uSala: m.userData.sala || CLIMA.sala });
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nuniform float uCurva;\n${luz ? 'attribute float luz; varying float vLuz;' : ''}\n${rabisca ? 'varying vec3 vMundo; varying vec3 vMundoN;' : ''}`)
      .replace('#include <project_vertex>', '#include <project_vertex>\n mvPosition.y -= uCurva * mvPosition.z * mvPosition.z; gl_Position = projectionMatrix * mvPosition;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n${luz ? 'vLuz = luz;' : ''}\n${rabisca ? 'vMundo = (modelMatrix * vec4(position,1.)).xyz; vMundoN = normalize(mat3(modelMatrix)*normal);' : ''}`);
    s.fragmentShader = s.fragmentShader.replace('#include <gradientmap_pars_fragment>', RAMPA)
      .replace('#include <common>', `#include <common>\nuniform vec3 uBorda; uniform float uBordaF; uniform float uSala; ${luz ? 'varying float vLuz;' : ''}\n${rabisca ? 'uniform float uRab; uniform sampler2D uRabT; uniform float uTempo; varying vec3 vMundo; varying vec3 vMundoN;' : ''}`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n${luz ? 'totalEmissiveRadiance += diffuseColor.rgb * vLuz;' : ''}`)
      .replace('#include <opaque_fragment>', `
        float bRim = pow( 1.0 - saturate( dot( normalize( vViewPosition ), normal ) ), 2.6 );
        // luz própria do cômodo (lâmpada acesa ou apagada), sem vazar pela parede
        if ( uSala > 0.001 ) outgoingLight += diffuseColor.rgb * uSala * vec3( 1.0, 0.94, 0.84 ) * ( 0.6 + 0.4 * smoothstep( -0.35, 0.55, dot( normal, normalize( ( viewMatrix * vec4( 0.3, 0.85, 0.45, 0.0 ) ).xyz ) ) ) );
        vec3 luzTotal = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
        outgoingLight += uBorda * bRim * uBordaF * ${bordaForca.toFixed(2)} * ( 0.35 + 0.65 * saturate( normal.y * 0.5 + 0.6 ) ) * saturate( dot( luzTotal, vec3( 0.6 ) ) * 2.2 + 0.04 );
        ${rabisca ? `
        if ( uRab > 0.001 ) {
          vec3 an = abs( vMundoN ); vec2 uvr = an.y > 0.6 ? vMundo.xz : ( an.x > an.z ? vMundo.zy : vMundo.xy );
          float q = floor( uTempo * 7.0 ); vec2 pulo = vec2( fract( q * 0.37 ), fract( q * 0.73 ) ) * 0.02;
          float r1 = texture2D( uRabT, uvr * 0.31 + pulo ).r; float mancha = texture2D( uRabT, uvr * 0.07 + 0.3 ).g;
          float a = smoothstep( 1.0 - uRab, 1.12 - uRab, mancha ) * r1;
          outgoingLight = mix( outgoingLight, outgoingLight * 0.12 + vec3( 0.02, 0.0, 0.035 ), a * 0.92 );
        }` : ''}
        #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => `t${luz}${rabisca}${bordaForca}`; return m;
}

const base = new THREE.MeshToonMaterial({ vertexColors: true }); remenda(base, { luz: true });
const baseRab = new THREE.MeshToonMaterial({ vertexColors: true }); remenda(baseRab, { luz: true, rabisca: true, bordaForca: 0.35 });
const baseDupla = new THREE.MeshToonMaterial({ vertexColors: true, side: THREE.DoubleSide }); remenda(baseDupla, { luz: true });
export const MAT = { base, cenario: baseRab, dupla: baseDupla };
// liga tudo o que está dentro de um grupo a um botão de luz só dele: { value: 0 a 1 }
export function luzPropria(g, sala) { const feito = new Map(), novo = (m) => { if (!feito.has(m)) { const n = remenda(new THREE.MeshToonMaterial({ vertexColors: true, side: m.side }), m === baseRab ? { luz: true, rabisca: true, bordaForca: 0.35 } : { luz: true }); n.userData.sala = sala; feito.set(m, n); } return feito.get(m); }; g.traverse((o) => { const m = o.material; if (!m?.isMeshToonMaterial) return; if (m === base || m === baseRab || m === baseDupla) o.material = novo(m); else m.userData.sala = sala; }); return sala; }

export function toon(op = {}) { const { rabisca, bordaForca, ...o } = op; return remenda(new THREE.MeshToonMaterial(o), { rabisca, bordaForca }); }
export function luzPura(cor, op = {}) { return new THREE.MeshBasicMaterial({ color: cor, ...op }); }

// Contorno: a mesma malha virada do avesso e um tiquinho maior.
const contornoMat = new Map();
export function matContorno(esp = 0.012, cores = true) {
  const k = esp + '|' + cores; if (contornoMat.has(k)) return contornoMat.get(k);
  const m = new THREE.ShaderMaterial({
    side: THREE.BackSide, fog: true, vertexColors: cores,
    uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { esp: { value: esp } }]),
    vertexShader: `uniform float esp, uCurva; varying vec3 vC;
      #include <fog_pars_vertex>
      void main(){ vC = ${cores ? 'color' : 'vec3(0.3)'}; vec4 mvPosition = modelViewMatrix * vec4(position,1.); vec3 n = normalize(normalMatrix*normal);
      float d = clamp(-mvPosition.z*0.16, .35, 2.6); mvPosition.xyz += n*esp*d; mvPosition.y -= uCurva*mvPosition.z*mvPosition.z; gl_Position = projectionMatrix*mvPosition;
      #include <fog_vertex>
      }`,
    fragmentShader: `uniform vec3 uCor; uniform float uL; varying vec3 vC;
      #include <fog_pars_fragment>
      void main(){ vec3 c = mix(uCor, vC*.3, .55)*uL; gl_FragColor = vec4(c,1.);
      #include <fog_fragment>
      }`,
  });
  m.uniforms.uCor = CLIMA.contornoCor; m.uniforms.uL = CLIMA.contornoLuz; m.uniforms.uCurva = CLIMA.curva; contornoMat.set(k, m); return m;
}
export function contorna(malha, esp = 0.012) {
  const c = new THREE.Mesh(malha.geometry, matContorno(esp, !!malha.geometry.attributes.color)); c.userData.contorno = true; c.frustumCulled = malha.frustumCulled; malha.add(c); return malha;
}
export function malha(kit, { contorno = 0, mat = MAT.base, sombra = true, recebe = true } = {}) {
  const m = new THREE.Mesh(kit.isBufferGeometry ? kit : kit.geo(), mat); m.castShadow = sombra; m.receiveShadow = recebe; if (contorno) contorna(m, contorno); return m;
}

// ---------- texturas pintadas em canvas ----------
export function tela(w, h, pinta, { repete = null, cor = true } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); pinta(g, w, h);
  const t = new THREE.CanvasTexture(c); if (cor) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; if (repete) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repete); } return t;
}
const mancha = (g, x, y, r, c) => { const k = g.createRadialGradient(x, y, 0, x, y, r); k.addColorStop(0, c); k.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = k; g.fillRect(x - r, y - r, r * 2, r * 2); };
const hex = (c) => new THREE.Color(c);
const misto = (a, b, t) => '#' + hex(a).lerp(hex(b), t).getHexString();

export const TEX = {
  madeira(c1 = '#b9774a', c2 = '#8f5531', tabuas = 6, semente = 3) {
    return tela(512, 512, (g, w, h) => {
      const r = sorteio(semente), th = h / tabuas;
      for (let i = 0; i < tabuas; i++) {
        const off = r() * w, n = 2; for (let j = -1; j <= n; j++) {
          const x = off + (j * w) / n, lw = w / n, cor = misto(c1, c2, r() * 0.8); g.fillStyle = cor; for (const dx of [0, -w]) { g.fillRect(x + dx, i * th, lw, th); }
          for (let k = 0; k < 9; k++) { g.strokeStyle = `rgba(60,25,10,${0.05 + r() * 0.09})`; g.lineWidth = 1 + r() * 2; const y = i * th + r() * th; for (const dx of [0, -w]) { g.beginPath(); g.moveTo(x + dx, y); g.bezierCurveTo(x + dx + lw * 0.3, y + r.entre(-6, 6), x + dx + lw * 0.6, y + r.entre(-6, 6), x + dx + lw, y); g.stroke(); } }
          g.fillStyle = 'rgba(45,16,8,.5)'; for (const dx of [0, -w]) g.fillRect(x + dx, i * th, 3, th);
        }
        g.fillStyle = 'rgba(45,16,8,.55)'; g.fillRect(0, i * th, w, 3); g.fillStyle = 'rgba(255,230,190,.16)'; g.fillRect(0, i * th + 3, w, 3);
      }
    });
  },
  papel(c1 = '#2f7f78', c2 = '#38908a', motivo = 'estrela', c3 = '#ffd88a') {
    return tela(256, 256, (g, w, h) => {
      for (let i = 0; i < 4; i++) { g.fillStyle = i % 2 ? c1 : c2; g.fillRect((i * w) / 4, 0, w / 4 + 1, h); }
      g.fillStyle = c3; g.strokeStyle = c3; g.lineCap = 'round';
      const d = (x, y, s) => { g.save(); g.translate(x, y); g.scale(s, s);
        if (motivo === 'estrela') { g.beginPath(); for (let i = 0; i < 10; i++) { const a = (i / 10) * 6.283 - 1.571, r = i % 2 ? 4 : 9; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.fill(); }
        else if (motivo === 'floco') { g.lineWidth = 2; for (let i = 0; i < 3; i++) { g.rotate(1.047); g.beginPath(); g.moveTo(0, -10); g.lineTo(0, 10); g.moveTo(-3, -7); g.lineTo(0, -4); g.lineTo(3, -7); g.moveTo(-3, 7); g.lineTo(0, 4); g.lineTo(3, 7); g.stroke(); } }
        else if (motivo === 'flor') { for (let i = 0; i < 5; i++) { g.rotate(1.2566); g.beginPath(); g.ellipse(0, -6, 3.6, 5, 0, 0, 7); g.fill(); } }
        else { g.beginPath(); g.moveTo(0, 8); g.bezierCurveTo(-14, -2, -8, -12, 0, -5); g.bezierCurveTo(8, -12, 14, -2, 0, 8); g.fill(); }
        g.restore(); };
      g.globalAlpha = 0.55; d(32, 40, 1); d(96, 168, 1); d(160, 40, 1); d(224, 168, 1); g.globalAlpha = 0.28; d(96, 60, 0.45); d(32, 188, 0.45); d(224, 60, 0.45); d(160, 188, 0.45);
    });
  },
  tapete(c1 = '#c8383a', c2 = '#fff1d6', c3 = '#1f6f5c') {
    return tela(512, 512, (g, w) => {
      const m = w / 2; g.fillStyle = c3; g.fillRect(0, 0, w, w); g.fillStyle = c2; g.beginPath(); g.arc(m, m, m * 0.97, 0, 7); g.fill(); g.fillStyle = c1; g.beginPath(); g.arc(m, m, m * 0.9, 0, 7); g.fill();
      g.strokeStyle = c2; g.lineWidth = 9; g.setLineDash([16, 14]); g.beginPath(); g.arc(m, m, m * 0.8, 0, 7); g.stroke(); g.setLineDash([]); g.fillStyle = c3; g.beginPath(); g.arc(m, m, m * 0.66, 0, 7); g.fill(); g.fillStyle = c2;
      for (let i = 0; i < 8; i++) { g.save(); g.translate(m, m); g.rotate((i * Math.PI) / 4); g.beginPath(); g.moveTo(0, -m * 0.6); g.lineTo(m * 0.09, -m * 0.3); g.lineTo(0, -m * 0.12); g.lineTo(-m * 0.09, -m * 0.3); g.fill(); g.restore(); }
      g.fillStyle = c1; g.beginPath(); g.arc(m, m, m * 0.12, 0, 7); g.fill(); const r = sorteio(5); g.globalAlpha = 0.06; for (let i = 0; i < 5000; i++) { g.fillStyle = r() > 0.5 ? '#000' : '#fff'; g.fillRect(r() * w, r() * w, 3, 2); }
    });
  },
  piso(c1 = '#f2ead9', c2 = '#e2d3bb', n = 4) {
    return tela(512, 512, (g, w) => { const s = w / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = (i + j) % 2 ? c1 : c2; g.fillRect(i * s, j * s, s, s); g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(i * s + 3, j * s + 3, s - 6, 5); g.strokeStyle = 'rgba(90,60,40,.22)'; g.lineWidth = 3; g.strokeRect(i * s, j * s, s, s); } });
  },
  brilho() { return tela(128, 128, (g, w) => { const k = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); k.addColorStop(0, 'rgba(255,255,255,1)'); k.addColorStop(0.18, 'rgba(255,255,255,.55)'); k.addColorStop(0.5, 'rgba(255,255,255,.13)'); k.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = k; g.fillRect(0, 0, w, w); }); },
  sombra() { return tela(128, 128, (g, w) => { const k = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); k.addColorStop(0, 'rgba(0,0,0,.62)'); k.addColorStop(0.55, 'rgba(0,0,0,.34)'); k.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = k; g.fillRect(0, 0, w, w); }); },
  fumaca() { return tela(128, 128, (g, w) => { const r = sorteio(9); for (let i = 0; i < 26; i++) mancha(g, w / 2 + r.entre(-28, 28), w / 2 + r.entre(-28, 28), r.entre(14, 34), 'rgba(255,255,255,.2)'); }); },
  // R: traço de giz; G: mancha macia que decide onde o rabisco aparece primeiro
  rabisco() {
    return tela(512, 512, (g, w) => {
      const r = sorteio(21), im = g.createImageData(w, w), n = 6, gr = Array.from({ length: n * n }, () => r()), v = (x, y) => gr[(((y % n) + n) % n) * n + (((x % n) + n) % n)], sm = (t) => t * t * (3 - 2 * t);
      for (let y = 0; y < w; y++) for (let x = 0; x < w; x++) { const fx = (x / w) * n, fy = (y / w) * n, ix = Math.floor(fx), iy = Math.floor(fy), u = sm(fx - ix), t = sm(fy - iy), a = v(ix, iy) * (1 - u) + v(ix + 1, iy) * u, b = v(ix, iy + 1) * (1 - u) + v(ix + 1, iy + 1) * u; const k = (y * w + x) * 4; im.data[k + 1] = (a * (1 - t) + b * t) * 255; im.data[k + 3] = 255; }
      g.putImageData(im, 0, 0); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
      for (let i = 0; i < 46; i++) { let x = r() * w, y = r() * w, a = r() * 6.28; g.strokeStyle = `rgba(${(150 + r() * 105) | 0},0,0,.9)`; g.lineWidth = 3 + r() * 5; for (const [dx, dy] of [[0, 0], [w, 0], [-w, 0], [0, w], [0, -w]]) { const q = sorteio(100 + i); let X = x + dx, Y = y + dy, A = a; g.beginPath(); g.moveTo(X, Y); for (let k = 0; k < 26; k++) { A += (q() - 0.35) * 1.9; X += Math.cos(A) * 15; Y += Math.sin(A) * 15; g.lineTo(X, Y); } g.stroke(); } }
    }, { repete: [1, 1], cor: false });
  },
};
CLIMA.rabiscoTex.value = null;
export function preparaRabisco() { if (!CLIMA.rabiscoTex.value) CLIMA.rabiscoTex.value = TEX.rabisco(); return CLIMA.rabiscoTex.value; }

// ---------- brilhos (pontos de luz falsos, baratos) ----------
let texBrilho, texSombra, texFumaca;
export const brilhoTex = () => (texBrilho ||= TEX.brilho());
export const fumacaTex = () => (texFumaca ||= TEX.fumaca());
export function halo(cor, tam = 1, op = 0.6) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: brilhoTex(), color: cor, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); s.scale.setScalar(tam); return s; }
const geoChao = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
export function sombraMancha(w, d = w, op = 0.7) { const m = new THREE.Mesh(geoChao, new THREE.MeshBasicMaterial({ map: (texSombra ||= TEX.sombra()), transparent: true, opacity: op, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, color: 0x000000 })); m.scale.set(w, 1, d); m.position.y = 0.012; m.renderOrder = 1; return m; }

// Muitas lampadinhas numa chamada só: pontos com cor, tamanho e piscada próprios.
export class Luzinhas {
  constructor(pontos, { tam = 0.22, brilho = 1 } = {}) {
    const n = pontos.length, P = new Float32Array(n * 3), C = new Float32Array(n * 3), F = new Float32Array(n), c = new THREE.Color();
    pontos.forEach((p, i) => { P.set([p.x, p.y, p.z], i * 3); c.set(p.cor).toArray(C, i * 3); F[i] = p.fase ?? i * 1.7; });
    const g = (this.g = new THREE.BufferGeometry()); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('cor', new THREE.BufferAttribute(C, 3)); g.setAttribute('fase', new THREE.BufferAttribute(F, 1));
    this.u = { t: { value: 0 }, tam: { value: tam }, map: { value: brilhoTex() }, brilho: { value: brilho }, esc: { value: 600 }, vermelho: { value: 0 }, uCurva: CLIMA.curva };
    this.obj = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: this.u, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `attribute vec3 cor; attribute float fase; uniform float t,tam,esc,vermelho,uCurva; varying vec3 vC; void main(){ float p=.55+.45*sin(t*2.4+fase*6.283); vC=mix(cor, vec3(1.,.05,.03), vermelho)*(.35+.95*p); vec4 mv=modelViewMatrix*vec4(position,1.); mv.y-=uCurva*mv.z*mv.z; gl_Position=projectionMatrix*mv; gl_PointSize=min(150., tam*esc*(.8+.35*p)/max(.1,-mv.z)); }`,
      fragmentShader: `uniform sampler2D map; uniform float brilho; varying vec3 vC; void main(){ vec4 k=texture2D(map,gl_PointCoord); float n=smoothstep(.72,.98,k.a); gl_FragColor=vec4((vC*k.a+vec3(1.)*n*.8)*brilho,k.a); }` }));
    this.obj.frustumCulled = false;
  }
  update(t, altura) { this.u.t.value = t; if (altura) this.u.esc.value = altura * 0.9; }
}

// Neve que nunca acaba: os flocos dão a volta numa caixa em torno da câmera.
export class Neve {
  constructor(n = 900, caixaT = [24, 14, 24], tam = 0.07, vel = [0.3, -1.1, 0]) {
    const P = new Float32Array(n * 3), F = new Float32Array(n), r = sorteio(77); for (let i = 0; i < n; i++) { P[i * 3] = r(); P[i * 3 + 1] = r(); P[i * 3 + 2] = r(); F[i] = r(); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('fase', new THREE.BufferAttribute(F, 1));
    this.u = { t: { value: 0 }, cx: { value: new THREE.Vector3(...caixaT) }, cam: { value: new THREE.Vector3() }, vel: { value: new THREE.Vector3(...vel) }, tam: { value: tam }, esc: { value: 600 }, map: { value: brilhoTex() }, op: { value: 0.9 } };
    this.obj = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: this.u, transparent: true, depthWrite: false,
      vertexShader: `attribute float fase; uniform float t,tam,esc; uniform vec3 cx,cam,vel; varying float vA; void main(){ vec3 p=position*cx+vel*t*(.7+.6*fase); p.x+=sin(t*1.3+fase*20.)*.35; p.z+=cos(t*1.1+fase*31.)*.3; p=mod(p-cam+cx*.5,cx)-cx*.5; float b=max(max(abs(p.x)/cx.x,abs(p.y)/cx.y),abs(p.z)/cx.z)*2.; vA=1.-smoothstep(.75,1.,b); vec4 mv=viewMatrix*vec4(p+cam,1.); gl_Position=projectionMatrix*mv; gl_PointSize=clamp(tam*esc*(.5+fase)/max(.2,-mv.z),1.,26.); vA*=smoothstep(.25,1.2,-mv.z); }`,
      fragmentShader: `uniform sampler2D map; uniform float op; varying float vA; void main(){ float a=smoothstep(.1,.75,texture2D(map,gl_PointCoord).a); gl_FragColor=vec4(vec3(1.),a*vA*op); }` }));
    this.obj.frustumCulled = false; this.obj.renderOrder = 5;
  }
  update(t, cam, altura) { this.u.t.value = t; this.u.cam.value.copy(cam.position); if (altura) this.u.esc.value = altura * 0.9; }
}

// Punhado de partículas soltas (farelo, glitter, estrelinhas, fumaça).
export class Faiscas {
  constructor(max = 160, { aditivo = true, tex } = {}) {
    this.n = max; this.i = 0; this.P = new Float32Array(max * 3); this.C = new Float32Array(max * 3); this.S = new Float32Array(max); this.v = Array.from({ length: max }, () => ({ x: 0, y: 0, z: 0, vida: 0, dur: 1, g: 0, t: 0, ar: 1 }));
    const g = (this.g = new THREE.BufferGeometry()); g.setAttribute('position', new THREE.BufferAttribute(this.P, 3)); g.setAttribute('cor', new THREE.BufferAttribute(this.C, 3)); g.setAttribute('tam', new THREE.BufferAttribute(this.S, 1));
    this.u = { map: { value: tex || brilhoTex() }, esc: { value: 600 } };
    this.obj = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: this.u, transparent: true, depthWrite: false, blending: aditivo ? THREE.AdditiveBlending : THREE.NormalBlending,
      vertexShader: `attribute vec3 cor; attribute float tam; uniform float esc; varying vec3 vC; varying float vT; void main(){ vC=cor; vT=tam; vec4 mv=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*mv; gl_PointSize=tam<=0.?0.:min(180.,tam*esc/max(.1,-mv.z)); }`,
      fragmentShader: `uniform sampler2D map; varying vec3 vC; varying float vT; void main(){ vec4 k=texture2D(map,gl_PointCoord); gl_FragColor=vec4(vC, k.a); }` }));
    this.obj.frustumCulled = false; this.obj.renderOrder = 6; this._c = new THREE.Color();
  }
  solta(p, qtd, { cor = ['#ffffff'], vel = 2, sobe = 1, dur = 0.8, tam = 0.12, g = -4, ar = 0.96, espalha = 0.05 } = {}) {
    for (let k = 0; k < qtd; k++) { const i = (this.i = (this.i + 1) % this.n), q = this.v[i], a = Math.random() * 6.283, b = Math.random(); q.x = Math.cos(a) * vel * b; q.z = Math.sin(a) * vel * b; q.y = sobe * (0.4 + Math.random()) ; q.dur = dur * (0.6 + Math.random() * 0.8); q.vida = q.dur; q.g = g; q.t = tam * (0.6 + Math.random() * 0.8); q.ar = ar;
      this.P[i * 3] = p.x + (Math.random() - 0.5) * espalha * 2; this.P[i * 3 + 1] = p.y + (Math.random() - 0.5) * espalha * 2; this.P[i * 3 + 2] = p.z + (Math.random() - 0.5) * espalha * 2; this._c.set(cor[(Math.random() * cor.length) | 0]).toArray(this.C, i * 3); }
  }
  update(dt, altura) {
    if (altura) this.u.esc.value = altura * 0.9;
    for (let i = 0; i < this.n; i++) { const q = this.v[i]; if (q.vida <= 0) { this.S[i] = 0; continue; } q.vida -= dt; q.y += q.g * dt; const f = Math.pow(q.ar, dt * 60); q.x *= f; q.z *= f; this.P[i * 3] += q.x * dt; this.P[i * 3 + 1] += q.y * dt; this.P[i * 3 + 2] += q.z * dt; const u = Math.max(0, q.vida / q.dur); this.S[i] = q.t * Math.min(1, u * 2.2); }
    for (const k of ['position', 'cor', 'tam']) this.g.attributes[k].needsUpdate = true;
  }
}
