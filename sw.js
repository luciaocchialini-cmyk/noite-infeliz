// Guarda o jogo no aparelho para ele abrir sem internet.
// Código: com internet vale sempre o que está no site; sem internet, a última cópia guardada.
// Sons: o endereço muda quando o arquivo muda (?v=tamanho), então a cópia guardada nunca fica velha.
const CAIXA = 'noite-infeliz-1', BASE = new URL('./', self.location).href, SEM_VARY = { ignoreVary: true };
const NUCLEO = [
  './',
  'manifest.webmanifest',
  'css/estilo.css',
  'css/fontes.css',
  'icones/aba-32.png',
  'icones/aba.svg',
  'icones/app-180.png',
  'icones/app-192.png',
  'icones/mascote.svg',
  'js/app.js',
  'js/arte/bichos.js',
  'js/arte/brinquedos.js',
  'js/arte/casa.js',
  'js/arte/ceucoisas.js',
  'js/arte/cidade.js',
  'js/arte/gente.js',
  'js/arte/geo.js',
  'js/arte/loja.js',
  'js/arte/materiais.js',
  'js/arte/moveis.js',
  'js/arte/pinturas.js',
  'js/base.js',
  'js/cenas/cacada.js',
  'js/cenas/final.js',
  'js/cenas/noite.js',
  'js/cenas/sala.js',
  'js/cenas/shopping.js',
  'js/cenas/terror.js',
  'js/cenas/titulo.js',
  'js/cenas/voo.js',
  'js/dialogo.js',
  'js/entrada.js',
  'js/indice_som.js',
  'js/interface.js',
  'js/main.js',
  'js/motor.js',
  'js/roteiro.js',
  'js/salvar.js',
  'js/rota.js',
  'js/som.js',
  'js/t2/caderno.js',
  'js/t2/ceia.js',
  'js/t2/cen_casa.js',
  'js/t2/cen_ceia.js',
  'js/t2/cen_correio.js',
  'js/t2/cen_neve.js',
  'js/t2/cen_oficina.js',
  'js/t2/cen_porao.js',
  'js/t2/cen_torre.js',
  'js/t2/correio.js',
  'js/t2/embrulho.js',
  'js/t2/fim2.js',
  'js/t2/gente2.js',
  'js/t2/guarda.js',
  'js/t2/interna.js',
  'js/t2/maquina.js',
  'js/t2/mar.js',
  'js/t2/nevasca.js',
  'js/t2/oficina.js',
  'js/t2/olhos.js',
  'js/t2/passeio.js',
  'js/t2/polo.js',
  'js/t2/porao.js',
  'js/t2/praca.js',
  'js/t2/roteiro2.js',
  'js/t2/salas.js',
  'js/t2/torre.js',
  'js/t2/util2.js',
  'js/t2/vila.js',
  'js/t2/vilarejo.js',
  'js/t2/voo2.js',
  'vendor/three.core.min.js',
  'vendor/three.module.min.js',
];

self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil((async () => { const c = await caches.open(CAIXA); await Promise.allSettled(NUCLEO.map(async (n) => { const u = new URL(n, BASE).href, r = await fetch(u); if (r.status === 200) await c.put(u, r); })); })()); });
self.addEventListener('activate', (e) => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('noite-infeliz-') && k !== CAIXA) await caches.delete(k); await self.clients.claim(); })()));
self.addEventListener('fetch', (e) => { if (e.request.method !== 'GET' || !e.request.url.startsWith(BASE)) return; e.respondWith(e.request.url.startsWith(BASE + 'som/') ? som(e) : codigo(e)); });
// o jogo instalado pede para guardar todos os sons de uma vez
self.addEventListener('message', (e) => { if (Array.isArray(e.data?.sons)) e.waitUntil((async () => { const c = await caches.open(CAIXA); for (const s of e.data.sons) { const u = new URL(s, BASE).href; if (!u.startsWith(BASE) || (await c.match(u, SEM_VARY))) continue; try { const r = await fetch(u); if (r.status === 200) await guardaSom(c, u, r); } catch { return; } } })()); });

async function codigo(e) {
  const c = await caches.open(CAIXA), chave = e.request.mode === 'navigate' ? BASE : e.request.url, copia = () => c.match(chave, { ignoreSearch: true, ignoreVary: true });
  const rede = fetch(e.request).then((r) => { if (r.status === 200) { const q = r.clone(); e.waitUntil((async () => { const v = await copia(), t = q.headers.get('etag'); if (!v || !t || v.headers.get('etag') !== t) await c.put(chave, q); })()); } return r; });
  const demorou = new Promise((f) => setTimeout(f, 6000)).then(copia).then((r) => r || rede);
  try { return await Promise.race([rede, demorou]); } catch { return (await copia()) || Response.error(); }
}
async function som(e) { const c = await caches.open(CAIXA), u = e.request.url, v = await c.match(u, SEM_VARY); if (v) return v; const r = await fetch(e.request); if (r.status === 200) e.waitUntil(guardaSom(c, u, r.clone())); return r; }
async function guardaSom(c, u, r) { await c.put(u, r); const p = new URL(u); for (const k of await c.keys()) { const q = new URL(k.url); if (q.pathname === p.pathname && q.search !== p.search) await c.delete(k); } }
