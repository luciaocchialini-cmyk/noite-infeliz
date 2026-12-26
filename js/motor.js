// Motor: desenha a cena, soma o brilho, acerta as cores e faz as transições de cinema mudo.
import * as THREE from '../vendor/three.module.min.js';
import { CLIMA, preparaRabisco } from './arte/materiais.js';

const TELA_V = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }';
const passe = (uniforms, frag) => new THREE.ShaderMaterial({ uniforms, vertexShader: TELA_V, fragmentShader: `precision highp float; varying vec2 vUv;\n${frag}`, depthTest: false, depthWrite: false, toneMapped: false });

const FINAL = /* glsl */`
uniform sampler2D tC, tB, tR; uniform vec2 res, irisC, treme; uniform float t, bloom, vinh, grao, sat, contr, expo, aberr, iris, preto, branco, onda, rab, sono;
uniform vec3 sombra, luz, irisCor;
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec3 neutra(vec3 c){ const float ini = 0.8 - 0.04, des = 0.15; float x = min(c.r, min(c.g, c.b)); float o = x < 0.08 ? x - 6.25 * x * x : 0.04; c -= o; float p = max(c.r, max(c.g, c.b)); if (p < ini) return c; float d = 1. - ini; float np = 1. - d * d / (p + d - ini); c *= np / p; float g = 1. - 1. / (des * (p - np) + 1.); return mix(c, vec3(np), g); }
vec3 srgb(vec3 c){ c = max(c, 0.); return mix(c * 12.92, 1.055 * pow(c, vec3(1. / 2.4)) - 0.055, step(0.0031308, c)); }
void main(){
  vec2 uv = (vUv - .5) * (1. - abs(treme.x) * 2. - abs(treme.y) * 2.) + .5 + treme;
  if (onda > 0.001) uv += onda * vec2(sin(uv.y * 16. + t * 2.3), cos(uv.x * 13. + t * 1.9)) * 0.006;
  vec2 d = uv - .5; float r2 = dot(d, d); vec3 c;
  if (aberr > 0.001) { vec2 o = d * (r2 + .08) * aberr * .05; c = vec3(texture2D(tC, uv + o).r, texture2D(tC, uv).g, texture2D(tC, uv - o).b); } else c = texture2D(tC, uv).rgb;
  c = min(c, vec3(12.)); c += texture2D(tB, uv).rgb * bloom; c = srgb(neutra(c * expo));
  float l = dot(c, vec3(.2126, .7152, .0722)); c = mix(vec3(l), c, sat); c = (c - .5) * contr + .5; c += sombra * (1. - l) * (1. - l); c *= mix(vec3(1.), luz, l);
  c *= 1. - vinh * smoothstep(.12, .62, r2);
  if (rab > 0.001) { float q = floor(t * 8.); vec2 j = vec2(fract(q * .37), fract(q * .71)) * .5; float a = res.x / res.y; vec2 e = abs(vUv - .5) * 2.; float b = max(e.x, e.y) + texture2D(tR, vUv * vec2(a, 1.) * .6 + j).g * .35; float k = smoothstep(1.32 - rab * .75, 1.5 - rab * .75, b) * texture2D(tR, vUv * vec2(a, 1.) * 1.15 + j).r; c = mix(c, vec3(.055, .01, .09), k * .96); }
  if (sono > 0.001) { float y = abs(vUv.y - .5) * 2.; float x = (vUv.x - .5) * 2.; c *= smoothstep(1. - sono + .28 - x * x * .2 * (1. - sono), 1. - sono - x * x * .2 * (1. - sono), y); }
  c += (hash(vUv * res + fract(t) * 91.7) - .5) * grao;
  if (iris < 1.5) { float a = res.x / res.y; float dist = length((vUv - irisC) * vec2(a, 1.)), R = iris * iris * length(vec2(a, 1.)) * 1.12 - .02 * (1. - smoothstep(0., .06, iris)); float px = 1.5 / res.y; vec3 anel = mix(vec3(1., .82, .42), irisCor, .25); c = mix(anel, c, smoothstep(R, R - px, dist)); c = mix(irisCor, c, smoothstep(R + .012 + px, R + .012, dist)); }
  c = mix(c, vec3(1., .985, .95), branco); c *= 1. - preto; gl_FragColor = vec4(c, 1.);
}`;

export const QUALIDADES = { baixa: { dpr: 1, msaa: 0, sombra: 512, bloom: false }, media: { dpr: 1.5, msaa: 2, sombra: 1024, bloom: true }, alta: { dpr: 2, msaa: 4, sombra: 2048, bloom: true } };

export class Motor {
  constructor(canvas) {
    const r = (this.r = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, stencil: false, powerPreference: 'high-performance' }));
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.outputColorSpace = THREE.LinearSRGBColorSpace; r.toneMapping = THREE.NoToneMapping; r.info.autoReset = false; r.setClearColor(0x05030a, 1);
    this.canvas = canvas; this.t = 0; this.velocidade = 1; this.pausado = false; this.atual = null; this.esperas = []; this.animas = []; this.cadaQuadro = new Set(); this.escala = 1; this.qualidade = 'alta'; this.auto = true;
    this.fx = { bloom: 0.55, vinh: 0.35, grao: 0.018, sat: 1.08, contr: 1.03, expo: 1, aberr: 0, onda: 0, rab: 0, sono: 0, preto: 0, branco: 0, iris: 1.6 };
    this.irisCor = new THREE.Color('#140a18'); this.irisC = new THREE.Vector2(0.5, 0.5); this.sombra = new THREE.Vector3(0.012, 0.004, 0.03); this.luz = new THREE.Vector3(1.0, 0.99, 0.97); this._tr = { q: 0, dur: 0, t: 0 }; this.treme = new THREE.Vector2(); this.menosTreme = 1;
    this.tri = new THREE.Mesh(new THREE.BufferGeometry()); this.tri.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)); this.tri.geometry.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 0, 2, 0, 0, 2]), 2)); this.tri.frustumCulled = false;
    this.cenaTri = new THREE.Scene(); this.cenaTri.add(this.tri); this.camTri = new THREE.Camera();
    this.mBaixa = passe({ t0: { value: null }, px: { value: new THREE.Vector2() }, corte: { value: 0 } }, `uniform sampler2D t0; uniform vec2 px; uniform float corte; vec3 s(vec2 o){ vec3 c = min(texture2D(t0, vUv + o * px).rgb, vec3(8.)); if (corte > 0.) { float m = max(c.r, max(c.g, c.b)); c *= smoothstep(corte, corte + .55, m); } return c; } void main(){ vec3 c = s(vec2(0.)) * 4.; c += s(vec2(-1.)) + s(vec2(1.)) + s(vec2(1., -1.)) + s(vec2(-1., 1.)); gl_FragColor = vec4(c / 8., 1.); }`);
    this.mSobe = passe({ t0: { value: null }, t1: { value: null }, px: { value: new THREE.Vector2() }, k: { value: 0.8 } }, `uniform sampler2D t0, t1; uniform vec2 px; uniform float k; vec3 s(vec2 o){ return texture2D(t0, vUv + o * px).rgb; } void main(){ vec3 c = s(vec2(-2., 0.)) + s(vec2(2., 0.)) + s(vec2(0., -2.)) + s(vec2(0., 2.)) + 2. * (s(vec2(-1.)) + s(vec2(1.)) + s(vec2(1., -1.)) + s(vec2(-1., 1.))); gl_FragColor = vec4(c / 12. * k + texture2D(t1, vUv).rgb, 1.); }`);
    const u = (this.uF = { tC: { value: null }, tB: { value: null }, tR: { value: null }, res: { value: new THREE.Vector2(1, 1) }, irisC: { value: this.irisC }, treme: { value: this.treme }, t: { value: 0 }, sombra: { value: this.sombra }, luz: { value: this.luz }, irisCor: { value: this.irisCor } }); for (const k in this.fx) u[k] = { value: 0 }; this.mFinal = passe(u, FINAL); u.tR.value = preparaRabisco();
    this.preta = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); this.preta.needsUpdate = true;
    this.quadros = 0; this.soma = 0; this.teto = 1; this._laco = (ms) => this.quadro(ms); this.ajusta();
    addEventListener('resize', () => this.ajusta()); canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.aoPerder?.(); });
  }
  poeQualidade(q) { if (!QUALIDADES[q]) q = 'auto'; this.auto = q === 'auto'; this.qualidade = q === 'auto' ? (matchMedia('(pointer:coarse)').matches ? 'media' : 'alta') : q; this.escala = this.teto = 1; this.ajusta(); this.atual?.aoQualidade?.(QUALIDADES[this.qualidade]); }
  get q() { return QUALIDADES[this.qualidade]; }
  ajusta() {
    const w = Math.max(1, this.canvas.clientWidth || innerWidth), h = Math.max(1, this.canvas.clientHeight || innerHeight), q = this.q, d = Math.min(devicePixelRatio || 1, q.dpr) * this.escala; this.larg = w; this.alt = h; this.r.setPixelRatio(1);
    const W = Math.max(2, Math.round(w * d)), H = Math.max(2, Math.round(h * d)); if (W !== this.W || H !== this.H || q.msaa !== this._ms) {
      this.W = W; this.H = H; this._ms = q.msaa; this.r.setSize(W, H, false); this.rt?.dispose(); this.rt = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: q.msaa, depthBuffer: true, generateMipmaps: false });
      this.cad?.forEach((x) => x.dispose()); this.cad = []; let a = W, b = H; for (let i = 0; i < 5; i++) { a = Math.max(2, a >> 1); b = Math.max(2, b >> 1); this.cad.push(new THREE.WebGLRenderTarget(a, b, { type: THREE.HalfFloatType, depthBuffer: false })); }
      this.cadS = this.cad.slice(0, 4).map((x) => new THREE.WebGLRenderTarget(x.width, x.height, { type: THREE.HalfFloatType, depthBuffer: false })); this.uF.res.value.set(W, H); CLIMA.res.value.set(W, H);
    }
    this.aspecto = w / h; this.ajustaCam();
  }
  ajustaCam() { const c = this.atual; if (!c) return; c.cam.aspect = this.aspecto; c.ajusta?.(this.aspecto); c.cam.updateProjectionMatrix(); }
  poe(cena) { this.atual?.sai?.(); this.atual = cena; if (cena) { cena.entra?.(); this.ajustaCam(); cena.aoQualidade?.(this.q); } }
  comeca() { if (this.rodando) return; this.rodando = true; this.ult = performance.now(); requestAnimationFrame(this._laco); }
  quadro(ms) {
    if (!this.rodando) return; requestAnimationFrame(this._laco); let dt = (ms - this.ult) / 1000; this.ult = ms; if (dt <= 0 || this.turbo) return; this.mede(dt); dt = Math.min(dt, 0.05);
    if (!this.pausado) { const n = this.velocidade; for (let i = 0; i < Math.max(1, Math.ceil(n)); i++) this.passo(n < 1 ? dt * n : dt); this.aoFim?.(); } if (!this.semDesenho) this.desenha(dt); if (this.foto) { const f = this.foto; this.foto = null; f(this.canvas); }
  }
  passo(dt) {
    this.t += dt; CLIMA.tempo.value = this.t;
    for (let i = this.animas.length - 1; i >= 0; i--) { const a = this.animas[i]; a.t += this.turbo ? dt * 40 : dt; const u = Math.min(1, a.t / a.dur); a.fn(a.curva(u), u); if (u >= 1) { this.animas.splice(i, 1); a.fim(); } }
    for (let i = this.esperas.length - 1; i >= 0; i--) { const e = this.esperas[i]; if ((e.s -= this.turbo ? dt * 40 : dt) <= 0) { this.esperas.splice(i, 1); e.f(); } }
    for (const f of this.cadaQuadro) f(dt, this.t); this.atual?.atualiza?.(dt, this.t);
    const k = this._tr; if (k.t > 0) { k.t -= dt; const a = k.q * Math.max(0, k.t / k.dur) * this.menosTreme; this.treme.set((Math.random() - 0.5) * a, (Math.random() - 0.5) * a); } else this.treme.set(0, 0);
  }
  // mede o ritmo e troca nitidez por fluidez quando o aparelho sofre
  mede(dt) { if (dt > 0.25 || document.hidden) return; this.soma += dt; if (++this.quadros < 45) return; const m = this.soma / this.quadros; this.fps = 1 / m; this.quadros = 0; this.soma = 0; if (!this.auto || this.semAjuste) return; if (m > 0.0215 && this.escala > 0.55) { this.teto = Math.max(0.55, this.escala - 0.06); this.escala = Math.max(0.55, this.escala * 0.87); this._bom = 0; if (m > 0.034 && this.qualidade === 'alta') this.qualidade = 'media'; this.ajusta(); } else if (m < 0.0175 && this.escala < this.teto && (this._bom = (this._bom || 0) + 1) > 7) { this._bom = 0; this.escala = Math.min(this.teto, this.escala * 1.08); this.ajusta(); } }
  passa(mat, alvo) { this.tri.material = mat; this.r.setRenderTarget(alvo); this.r.render(this.cenaTri, this.camTri); }
  desenha() {
    const { r, fx, uF: u } = this, c = this.atual; if (!c) return; r.info.reset(); r.setRenderTarget(this.rt); r.render(c.cena, c.cam); this.contas = { calls: r.info.render.calls, triangles: r.info.render.triangles };
    if (this.q.bloom && fx.bloom > 0.01) { const { cad, cadS, mBaixa: b, mSobe: s } = this; let f = this.rt.texture; cad.forEach((a, i) => { b.uniforms.t0.value = f; b.uniforms.px.value.set(1 / a.width, 1 / a.height); b.uniforms.corte.value = i ? 0 : (c.corteBrilho ?? 0.92); this.passa(b, a); f = a.texture; }); let x = cad[4].texture, xw = cad[4]; for (let i = 3; i >= 0; i--) { s.uniforms.t0.value = x; s.uniforms.t1.value = cad[i].texture; s.uniforms.px.value.set(0.5 / xw.width, 0.5 / xw.height); this.passa(s, cadS[i]); x = cadS[i].texture; xw = cadS[i]; } u.tB.value = x; } else u.tB.value = this.preta;
    u.tC.value = this.rt.texture; u.t.value = this.t % 1000; for (const k in fx) u[k].value = fx[k]; u.bloom.value = fx.bloom * 0.34; this.passa(this.mFinal, null);
  }
  // ---- tempo do jogo (para quando pausa) ----
  espera(s) { return new Promise((f) => this.esperas.push({ s, f })); }
  anima(dur, fn, curva = CURVA.suave) { return new Promise((fim) => { fn(curva(0), 0); this.animas.push({ t: 0, dur: Math.max(dur, 0.001), fn, curva, fim }); }); }
  muda(alvo, dur = 1, curva) { const de = {}; for (const k in alvo) de[k] = this.fx[k]; return this.anima(dur, (u) => { for (const k in alvo) this.fx[k] = de[k] + (alvo[k] - de[k]) * u; }, curva); }
  chacoalha(q = 0.02, dur = 0.4) { if (this._tr.t > 0 && this._tr.q > q) return; this._tr = { q, dur, t: dur }; }
  async fecha(dur = 0.7, x = 0.5, y = 0.5) { this.irisC.set(x, y); const de = Math.min(this.fx.iris, 1); await this.anima(dur, (u) => (this.fx.iris = de * (1 - u)), CURVA.entra); this.fx.iris = 0; }
  async abre(dur = 0.8, x = 0.5, y = 0.5) { this.irisC.set(x, y); await this.anima(dur, (u) => (this.fx.iris = u), CURVA.suave); this.fx.iris = 1.6; }
}
export const CURVA = {
  linha: (u) => u, suave: (u) => u * u * (3 - 2 * u), entra: (u) => u * u, sai: (u) => 1 - (1 - u) * (1 - u), pula: (u) => { const c = 1.70158; const q = u - 1; return 1 + (c + 1) * q * q * q + c * q * q; }, quica: (u) => { const n = 7.5625, d = 2.75; if (u < 1 / d) return n * u * u; if (u < 2 / d) return n * (u -= 1.5 / d) * u + 0.75; if (u < 2.5 / d) return n * (u -= 2.25 / d) * u + 0.9375; return n * (u -= 2.625 / d) * u + 0.984375; },
};
// Abre o campo de visão em telas em pé, para o assunto continuar cabendo.
export function fovPara(aspecto, base, maximo = 78) { if (aspecto >= 1.45) return base; const h = Math.tan((base * Math.PI) / 360) * Math.min(1.45 / aspecto, 2.6); return Math.min(maximo, base + ((Math.atan(h) * 360) / Math.PI - base) * 0.62); }
