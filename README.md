<p align="center">
  <a href="https://luciaocchialini-cmyk.github.io/noite-infeliz/"><img src="imagens/logo.png" alt="Noite infeliz: um presente verde com gorro de Papai Noel, dentes e olhos bravos" width="560"></a>
</p>

# Noite infeliz

Jogo de Natal em 3D, para o navegador, todo falado em português. Começa fofo. Só começa.

**[Jogar agora](https://luciaocchialini-cmyk.github.io/noite-infeliz/)**

Você é o Papai Noel. A última casa da noite é a da Lia, que acorda, conversa e pede um presente. Você voa até o shopping, busca e volta. Ela abre, não gosta e faz birra. Aí a casa vira um esconde-esconde de terror, e só a palavra escondida em três enigmas abre a porta.

| | |
|---|---|
| ![Trenó voando sobre a cidade com neve](imagens/voo.jpg) | ![Conversa com a Lia na sala, com três respostas](imagens/sala.jpg) |
| ![Shopping com lojas de brinquedo e piscina de bolinhas](imagens/shopping.jpg) | ![Corredor escuro, lanterna acesa e a Lia fazendo birra](imagens/terror.jpg) |

- 100 diálogos com voz, em conversas com três respostas para escolher
- Passeio de trenó, shopping e fuga da casa em primeira pessoa
- Três presentes diferentes, que mudam as falas e o brinquedo assombrado
- Álbum de diálogos: cada partida mostra uma parte deles

## Como jogar

| Ação | Teclado e mouse | Celular |
|---|---|---|
| Escolher a resposta | `1`, `2`, `3` ou clique | Toque na etiqueta |
| Voar e andar | `WASD` ou setas | Arraste o dedo na esquerda |
| Soltar presente, agir | `E` ou espaço | Botão da mão ou do presente |
| Olhar em volta (na fuga) | Mouse | Arraste o dedo na direita |
| Lanterna e correr (na fuga) | `F` e `Shift` | Botões na tela |
| Planta da casa (na fuga) | `M` | Desenho da casa, no alto |
| Pausar | `P` ou `Esc` | Botão no alto |

Está difícil fugir? Em **Ajustes**, ligue o **Modo medroso**: a Lia fica mais lenta. Se o jogo travar, escolha a qualidade **Leve**.

O progresso fica salvo no navegador em que você joga.

## Instalar como app

- **Android e computador (Chrome ou Edge):** abra o jogo e use o botão **Instalar**, no alto da tela de título.
- **iPhone e iPad (Safari):** toque em **Compartilhar** e em **Adicionar à Tela de Início**.

Depois de instalado, ele baixa os sons (17 MB) e abre até sem internet.

## Rodar no computador

O jogo não tem etapa de build, mas precisa de um servidor local, porque o navegador não carrega módulos direto do disco. Na pasta do projeto:

```
python3 -m http.server 8000
```

Depois, abra `http://localhost:8000`.

## Arquivos

- `index.html`: a página
- `js/roteiro.js`: todas as falas e os 100 diálogos
- `js/cenas/`: título, voo, sala, shopping, terror e final
- `js/arte/`: personagens, casa, cidade e lojas, tudo desenhado em código
- `js/motor.js`: câmera, luz, contorno e efeitos de tela
- `js/som.js` e `som/`: vozes, músicas e efeitos. `js/indice_som.js` diz onde cada som está
- `js/app.js`, `sw.js` e `manifest.webmanifest`: instalação e uso sem internet
- `icones/` e `imagens/`: logo, ícones e fotos

Para testar um capítulo direto, abra a página com `?cap=` e um destes nomes: `prologo`, `voo1`, `sala`, `voo2`, `shopping`, `voo3`, `entrega`, `terror`, `final`.

## Créditos

- 3D: [three.js](https://threejs.org) r180, licença MIT (`vendor/three-LICENSE.txt`)
- Letras: Shrikhand, Baloo 2 e Mali, licença SIL OFL 1.1 (pasta `licencas/`)
- Voz do Papai Noel: gerada com [Kokoro](https://github.com/hexgrad/kokoro), licença Apache 2.0
- Outras vozes: geradas com [Supertonic 3](https://github.com/supertone-inc/supertonic), modelo com licença OpenRAIL-M
- Músicas: canções de Natal em domínio público e temas próprios, tocados com o banco de sons [GeneralUser GS](https://github.com/mrbumpy409/GeneralUser-GS)
- Efeitos: feitos em código, mais três amostras CC0 do [Sonic Pi](https://github.com/sonic-pi-net/sonic-pi)
