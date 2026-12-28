// A parte "app" do jogo: instalar no aparelho, abrir sem internet e mandar o link.
// Só vale para a página publicada; dentro do Claude quem cuida disso é o próprio Claude.
import { PACOTES } from './indice_som.js';

const publicada = !globalThis.claude, instalado = () => navigator.standalone === true || matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches;
const maca = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
let convite = null, avisa = () => {};

// aparece no canto da tela de título; mudar a cada atualização
export const VERSAO = { n: '4.0.1', data: '28/12/2026' };
export const enderecoSom = (p) => (publicada ? `${p.arq}?v=${p.tam}` : p.arq);
export const app = {
  publicada, aoMudar(f) { avisa = f; f(); },
  get podeInstalar() { return publicada && !instalado() && (!!convite || maca); },
  async instala(ui) {
    if (convite) { const c = convite; convite = null; c.prompt(); await c.userChoice; return avisa(); }
    const v = ui.veu('<h2>Instalar no iPhone ou iPad</h2><p>No Safari, toque em <b>Compartilhar</b> e escolha <b>Adicionar à Tela de Início</b>. O jogo ganha um ícone e abre em tela cheia.</p><button class="bot verm">Entendi</button>', { fechar: () => v.remove() }); v.querySelector('.bot').onclick = () => v.remove();
  },
  async manda(ui) {
    const url = location.origin + location.pathname; if (navigator.share) { try { await navigator.share({ title: 'Noite infeliz', text: 'Um jogo de Natal que começa fofo. Só começa.', url }); } catch { /* desistiu de mandar */ } return; }
    try { await navigator.clipboard.writeText(url); ui.recado('Link copiado', 2.4); } catch { ui.recado(url, 6); }
  },
};
if (publicada) {
  addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); convite = e; avisa(); });
  const guardaTudo = () => navigator.serviceWorker.ready.then((r) => r.active?.postMessage({ sons: Object.values(PACOTES).map((p) => 'som/' + enderecoSom(p)) }));
  addEventListener('appinstalled', () => { convite = null; avisa(); try { guardaTudo(); } catch { /* sem service worker */ } });
  // em página isolada ou sem https o navegador nem deixa perguntar pelo service worker
  try { if (navigator.serviceWorker) navigator.serviceWorker.register('sw.js').then(() => instalado() && guardaTudo()).catch(() => {}); } catch { /* segue sem guardar */ }
}
