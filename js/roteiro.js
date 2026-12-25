// Roteiro completo do jogo.
//
// São exatamente 100 diálogos numerados. Um diálogo é: o que o Papai Noel escolhe dizer + a resposta.
// Cada nó tem uma fala de abertura e sempre três opções. Nós com `livre: true` deixam perguntar as três.
//
// Campos opcionais das opções:
//   h  = humor de quem responde      hn = humor do Noel         birra = quanto mexe no birrômetro
//   vn = texto falado pelo Noel      vr = texto falado na resposta (quando a escrita difere da fala)
//   da = muda o estado do jogo       certo = resposta de enigma   fx = efeito de cena depois da resposta

const op = (n, noel, r, extra = {}) => ({ n, noel, r, ...extra });

export const PERSONAGENS = {
  noel:     { nome: 'Papai Noel',            cor: '#d8372f' },
  lia:      { nome: 'Lia',                   cor: '#e8618c' },
  birra:    { nome: 'Lia (com birra)',       cor: '#7a2bd1' },
  cleide:   { nome: 'Cleide, a rena',        cor: '#8a5a34' },
  wanderley:{ nome: 'Wanderley, o segurança',cor: '#2f4f8a' },
  osvaldo:  { nome: 'Osvaldo, o Noel do shopping', cor: '#c2554a' },
  keyla:    { nome: 'Keyla, a vendedora',    cor: '#1f8a70' },
  neide:    { nome: 'Dona Neide',            cor: '#8659a8' },
  biscoito: { nome: 'Sargento Biscoito',     cor: '#b06a2c' },
  neto:     { nome: 'Neto da Dona Neide',    cor: '#e08a2e' },
  mae:      { nome: 'Mãe da Lia',            cor: '#3a8f8a' },
  robo:     { nome: 'Passinho 3000',         cor: '#3d7fd6' },
};

export const PRESENTES = {
  dino:      { nome: 'Arrotossauro',    loja: 'Dino Nosso de Cada Dia', artigo: 'o' },
  unicornio: { nome: 'Pumicórnio',      loja: 'Reino do Glitter',       artigo: 'o' },
  robo:      { nome: 'Passinho 3000',   loja: 'Roboteco',               artigo: 'o' },
};

export const NOS = {
  // ───────────── No trenó, a caminho da última casa ─────────────
  carta: {
    ato: 1, quem: 'cleide', h: 'tedio',
    fala: 'Chefe, uma curiosidade de rena: o senhor leu essa carta até o fim?',
    opcoes: [
      op(1, 'Li o começo. O começo é a parte mais importante!', 'Aham. Foi lendo só o começo que a gente deu um piano pra um peixe.', { h: 'ironia', hn: 'orgulho' }),
      op(2, 'Cleide, eu faço isso há mil e setecentos anos.', 'E eu faço hora extra há mil e setecentos anos. Cadê o meu adicional noturno?', { h: 'bravo', hn: 'orgulho' }),
      op(3, 'Eu faço leitura dinâmica. Bato o olho e pronto.', 'O senhor também pousa batendo o olho. Por isso a gente não tem mais para-choque.', { h: 'ironia', hn: 'feliz' }),
    ],
  },

  // ───────────── Sala da Lia ─────────────
  ladrao: {
    ato: 1, quem: 'lia', h: 'bravo',
    fala: 'Parado aí, ladrão de biscoito! Mãos pra cima e barba pra baixo!',
    opcoes: [
      op(4, 'Ho, ho, ho! Eu não sou ladrão, sou o Papai Noel!', 'Todo ladrão fala isso. Abre a boca. Hum... tem farelo na sua barba.', { h: 'desconfiada', hn: 'feliz' }),
      op(5, 'Shhh... Você está sonhando. Eu sou só um sonho.', 'Se fosse sonho, eu tava voando e brócolis era proibido. Tenta outra.', { h: 'desconfiada', hn: 'pensando' }),
      op(6, 'Eu... vim consertar a chaminé.', 'Meia-noite? De pijama vermelho? Moço, você é péssimo nisso.', { h: 'ironia', hn: 'medo' }),
    ],
  },
  prova: {
    ato: 1, quem: 'lia', h: 'desconfiada',
    fala: 'Se você é o Papai Noel de verdade, prova. Eu espero.',
    opcoes: [
      op(7, 'Puxa a minha barba. É de verdade!', 'Eca! Saiu meio panetone daqui de dentro! Tá bom... um ponto pra você.', { h: 'surpresa', hn: 'orgulho', birra: -1 }),
      op(8, 'Eu sei tudo o que você fez esse ano. Tudinho.', 'Até o topete do hamster? Ele que pediu! E ficou lindo!', { h: 'surpresa', hn: 'desconfiada', birra: 0 }),
      op(9, 'Escuta só: ho, ho, ho! Ninguém faz igual!', 'Meu tio faz, depois do terceiro prato. Mas o seu é mais redondo. Aceito.', { h: 'feliz', hn: 'feliz', birra: -1 }),
    ],
  },
  perguntas: {
    ato: 1, quem: 'lia', h: 'orgulho', livre: true,
    fala: 'Tá, eu acredito. Agora pode perguntar. Eu respondo tudo, que eu sou muito respondona.',
    opcoes: [
      op(10, 'Por que você está acordada a essa hora?', 'Tô de guarda desde as oito. Com uma lanterna, um pirulito e uma missão.', { h: 'orgulho', hn: 'surpresa' }),
      op(11, 'Cadê os seus pais, Lia?', 'De plantão no hospital. Mamãe é enfermeira e papai dirige a ambulância. A tia Sônia tá aí, mas dorme igual pedra.', { h: 'triste', hn: 'pensando' }),
      op(12, 'Você se comportou este ano?', 'Trezentos e sessenta e dois dias. Os outros três foram culpa do meu primo.', { h: 'feliz', hn: 'desconfiada' }),
    ],
  },
  cartinha: {
    ato: 1, quem: 'lia', h: 'desconfiada',
    fala: 'Agora é a minha vez. Você leu a minha cartinha, né? Até o finzinho?',
    opcoes: [
      op(13, 'Claro que li! Cada vírgula!', 'Que legal... É que eu não usei nenhuma vírgula.', { h: 'desconfiada', hn: 'orgulho', birra: 1 }),
      op(14, 'Li... quase toda. Caiu chocolate quente nela.', 'Caiu bem na parte importante, foi? Que chocolate esperto.', { h: 'ironia', hn: 'medo', birra: 1 }),
      op(15, 'Li, sim. Até chorei.', 'Chorou na parte do brinquedo, ou na parte do... Ah, deixa pra lá.', { h: 'triste', hn: 'triste', birra: 1 }),
    ],
  },
  pedido: {
    ato: 1, quem: 'lia', h: 'desconfiada',
    fala: 'Então fala pra mim: o que foi que eu pedi?',
    opcoes: [
      op(16, 'Era um bicho... não era?', 'Hum... Era. Um dinossauro que arrota. É. Foi exatamente isso que eu pedi.', { h: 'pensando', hn: 'pensando', da: { presente: 'dino' } }),
      op(17, 'Era uma coisa mágica, eu lembro!', 'Isso... Um unicórnio que solta pum de glitter. Tava escrito bem grandão.', { h: 'pensando', hn: 'feliz', da: { presente: 'unicornio' } }),
      op(18, 'Tinha pilha! Muita pilha!', 'Nossa, acertou... Um robô que dança passinho. Pedi, sim. Pode confiar.', { h: 'pensando', hn: 'feliz', da: { presente: 'robo' } }),
    ],
  },
  detalhe_dino: {
    ato: 1, quem: 'lia', h: 'orgulho', livre: true,
    fala: 'Mas presta atenção, que não é qualquer dinossauro.',
    opcoes: [
      op(19, 'De que cor ele é?', 'Verde com bolinha laranja. Com bolinha amarela, nem entra em casa.', { h: 'orgulho', hn: 'pensando' }),
      op(20, 'Ele precisa arrotar muito alto?', 'Ele arrota o alfabeto inteiro. O W pode pular, que é difícil.', { h: 'feliz', hn: 'surpresa', vr: 'Ele arrota o alfabeto inteiro. O dáblio pode pular, que é difícil.' }),
      op(21, 'E se eu trouxer uma girafa?', 'Girafa demora muito pra arrotar. Olha o tamanho do pescoço! Pensa, Papai Noel!', { h: 'bravo', hn: 'feliz', birra: 1 }),
    ],
  },
  detalhe_unicornio: {
    ato: 1, quem: 'lia', h: 'orgulho', livre: true,
    fala: 'Anota direito, que unicórnio errado é só um cavalo com problema.',
    opcoes: [
      op(22, 'Qual é a cor do glitter?', 'Rosa. Se sair prateado, é porque ele tá doente.', { h: 'orgulho', hn: 'pensando' }),
      op(23, 'Precisa mesmo soltar pum?', 'É a parte principal! Sem pum, ele é enfeite.', { h: 'feliz', hn: 'surpresa' }),
      op(24, 'Serve um pônei com um cone na cabeça?', 'Serve pra você ficar sem biscoito até 2090.', { h: 'bravo', hn: 'feliz', birra: 1, vr: 'Serve pra você ficar sem biscoito até dois mil e noventa.' }),
    ],
  },
  detalhe_robo: {
    ato: 1, quem: 'lia', h: 'orgulho', livre: true,
    fala: 'Escuta bem, porque robô é coisa séria.',
    opcoes: [
      op(25, 'Ele dança o quê, exatamente?', 'Passinho, forró e dança da cadeira. Ele brinca sozinho. E perde.', { h: 'feliz', hn: 'pensando' }),
      op(26, 'De que cor ele é?', 'Azul, com luz na barriga. Se a luz for fraca, eu choro. Se for forte, eu choro também.', { h: 'orgulho', hn: 'pensando' }),
      op(27, 'Serve um liquidificador?', 'Liquidificador já dança. Eu quero um que me chame de chefe.', { h: 'bravo', hn: 'feliz', birra: 1 }),
    ],
  },
  ameaca: {
    ato: 1, quem: 'lia', h: 'sinistra', pisca: true,
    fala: 'Então vai, que o shopping fecha meia-noite. E, Papai Noel... não erra o meu presente.',
    opcoes: [
      op(28, 'E se eu errar... o que acontece?', 'Eu faço birra. A última durou três dias e saiu no jornal do bairro.', { h: 'sinistra', hn: 'medo' }),
      op(29, 'Pode confiar. Eu nunca erro!', 'Foi isso que a tia Sônia disse. Agora ela só dorme.', { h: 'sinistra', hn: 'orgulho' }),
      op(30, 'Não serve uma meia? Tenho um monte aqui.', 'Meia?... Guarda essa meia, Papai Noel. Guarda bem guardada.', { h: 'pensando', hn: 'feliz' }),
    ],
  },

  // ───────────── Shopping ─────────────
  guarda: {
    ato: 2, quem: 'wanderley', h: 'serio',
    fala: 'Boa noite, cidadão. Recebi denúncia de um elemento de vermelho estacionando rena na vaga de idoso.',
    opcoes: [
      op(31, 'Mas eu tenho mil e setecentos anos!', 'Documento... Nascido no ano 270. Positivo. A vaga é do senhor.', { h: 'surpresa', hn: 'bravo', vr: 'Documento... Nascido no ano duzentos e setenta. Positivo. A vaga é do senhor.' }),
      op(32, 'A rena é meu apoio emocional.', 'Ela acabou de comer a cancela do estacionamento. Quem precisa de apoio sou eu.', { h: 'triste', hn: 'orgulho' }),
      op(33, 'Fala baixo! Eu sou o Papai Noel!', 'É o quarto hoje. Um deles tá ali na poltrona, de chinelo. Pode circular.', { h: 'tedio', hn: 'medo' }),
    ],
  },
  osvaldo: {
    ato: 2, quem: 'osvaldo', h: 'cansado', livre: true,
    fala: 'Opa, colega! Veio me render? Graças a Deus. Essa barba tá coçando desde novembro.',
    opcoes: [
      op(34, 'Colega, não. Eu sou o de verdade!', 'Eu também falo isso. Todo dia, das dez às dez, com uma hora de almoço.', { h: 'cansado', hn: 'orgulho' }),
      op(35, 'Onde fica a loja de brinquedo?', 'Segue o choro. Criança chorando, é a loja. Adulto chorando, é o caixa.', { h: 'tedio', hn: 'pensando' }),
      op(36, 'O que as crianças mais pedem pra você?', 'Videogame, boneca, bola... Mas tem umas que sentam e não pedem nada. Essas só querem conversar.', { h: 'triste', hn: 'pensando' }),
    ],
  },
  loja_dino: {
    ato: 2, quem: 'keyla', h: 'feliz',
    fala: 'Boa noite, meu amor! Bem-vindo à Dino Nosso de Cada Dia! Só olhando ou veio sofrer?',
    opcoes: [
      op(37, 'Quero um dinossauro que arrota!', 'O Arrotossauro! Campeão de venda e de reclamação! O último foi agorinha, com aquela senhora.', { h: 'feliz', hn: 'feliz' }),
      op(38, 'Tem algum que arrote baixinho?', 'Tem o modelo educado, mas esse ninguém quer. O que arrota mesmo, aquela senhora acabou de levar.', { h: 'ironia', hn: 'medo' }),
      op(39, 'Isso existe de verdade?!', 'Meu amor, é Natal. Existe tudo, menos estoque. O último tá com aquela senhora.', { h: 'feliz', hn: 'surpresa' }),
    ],
  },
  loja_unicornio: {
    ato: 2, quem: 'keyla', h: 'feliz',
    fala: 'Oi, lindeza! Cuidado com o chão! Esse glitter não sai da roupa, nem da alma!',
    opcoes: [
      op(40, 'Quero o unicórnio que solta pum de glitter!', 'O Pumicórnio! Edição morango! Ai, que pena... o último foi agora, com aquela senhora.', { h: 'feliz', hn: 'feliz' }),
      op(41, 'É verdade que ele... é verdade?', 'É. E ele não para. A gente vendeu o último só pra poder respirar. Tá com aquela senhora.', { h: 'cansado', hn: 'medo' }),
      op(42, 'Quem inventou uma coisa dessas?', 'Ninguém assume. Mas vendeu dois milhões. O último tá ali, com aquela senhora.', { h: 'ironia', hn: 'surpresa' }),
    ],
  },
  loja_robo: {
    ato: 2, quem: 'keyla', h: 'feliz',
    fala: 'Olá, cliente, bip, bop! Desculpa... me obrigam a falar assim. Posso ajudar?',
    opcoes: [
      op(43, 'Quero o robô que dança passinho!', 'O Passinho 3000! Dança melhor que o meu ex. Mas o último foi com aquela senhora.', { h: 'feliz', hn: 'feliz', vr: 'O Passinho Três Mil! Dança melhor que o meu ex. Mas o último foi com aquela senhora.' }),
      op(44, 'Ele já vem com pilha?', 'Vem com um bilhete dizendo que não vem com pilha. E o último tá com aquela senhora.', { h: 'ironia', hn: 'pensando' }),
      op(45, 'Ele obedece criança?', 'Obedece criança, gato e micro-ondas. Só não obedece a mim. O último foi com aquela senhora.', { h: 'cansado', hn: 'pensando' }),
    ],
  },
  neide: {
    ato: 2, quem: 'neide', h: 'bravo',
    fala: 'Tira o olho da minha sacola, meu filho. Eu cheguei primeiro, e eu tenho bengala.',
    opcoes: [
      op(46, 'Minha senhora, é pra uma criança!', 'E eu tenho três netos, que sumiram brincando de esconde-esconde. Acha eles, e a caixa é sua.', { h: 'ironia', hn: 'triste' }),
      op(47, 'Eu pago o dobro!', 'Dinheiro eu tenho. Joelho é que eu não tenho. Acha os meus três netos, que se esconderam, e a caixa é sua.', { h: 'tedio', hn: 'orgulho' }),
      op(48, 'Neide... a vidraça da igreja, 1952.', 'Ave Maria, é o senhor mesmo! Foi sem querer! Acha os meus três netinhos escondidos e leva a caixa!', { h: 'surpresa', hn: 'desconfiada', vn: 'Neide... a vidraça da igreja, mil novecentos e cinquenta e dois.' }),
    ],
  },
  neide2: {
    ato: 2, quem: 'neide', h: 'feliz',
    fala: 'Achou os três? Nem o pai deles consegue! Toma a caixa, homem santo.',
    opcoes: [
      op(49, 'E os seus netos, vão ficar sem presente?', 'Que nada! Vão ganhar cueca e vão agradecer. Na minha casa é assim.', { h: 'orgulho', hn: 'triste' }),
      op(50, 'Qual é o segredo pra criança ficar feliz?', 'Senta no chão com ela, meu filho. O resto é plástico.', { h: 'fofa', hn: 'pensando' }),
      op(51, 'Hoje ninguém vai fazer birra!', 'Ih, meu filho... Isso é igual dizer que o voo tá tranquilo.', { h: 'ironia', hn: 'feliz' }),
    ],
  },
  caixa: {
    ato: 2, quem: 'keyla', h: 'feliz',
    fala: 'CPF na nota? Cartão da loja? Quer um seguro contra arrependimento?',
    vf: 'Cê pê éfe na nota? Cartão da loja? Quer um seguro contra arrependimento?',
    opcoes: [
      op(52, 'CPF? Eu sou do Polo Norte!', 'Estrangeiro, barba branca... Pronto! Ganhou dez por cento de desconto de sueco.', { h: 'feliz', hn: 'surpresa', vn: 'Cê pê éfe? Eu sou do Polo Norte!' }),
      op(53, 'Dá pra pagar com biscoito?', 'Biscoito de quê?... Aprovado! Mas não conta pro gerente.', { h: 'desconfiada', hn: 'feliz' }),
      op(54, 'Parcela em quantas vezes?', 'Doze! A última cai no Natal que vem. Aí o senhor já volta e parcela de novo.', { h: 'feliz', hn: 'pensando' }),
    ],
  },

  // ───────────── No trenó, com tempestade ─────────────
  tempestade: {
    ato: 3, quem: 'cleide', h: 'medo',
    fala: 'Chefe, meu pelo arrepiou todinho. A casa da menina tá... piscando.',
    opcoes: [
      op(55, 'Deve ser só o pisca-pisca.', 'O pisca-pisca tá escrevendo CORRE. Eu sei ler, tá? Fiz supletivo.', { h: 'medo', hn: 'feliz', vr: 'O pisca-pisca tá escrevendo: corre! Eu sei ler, tá? Fiz supletivo.' }),
      op(56, 'É só um presente. O que pode dar errado?', 'Pronto. O senhor falou a frase. A frase que não pode falar!', { h: 'bravo', hn: 'orgulho' }),
      op(57, 'Se eu não voltar em dez minutos...', 'Eu vou embora. Brincadeira, chefe! Eu espero onze.', { h: 'ironia', hn: 'medo' }),
    ],
  },

  // ───────────── A entrega ─────────────
  demorou: {
    ato: 3, quem: 'lia', h: 'desconfiada',
    fala: 'Você demorou quarenta e sete minutos. Eu contei. Duas vezes.',
    opcoes: [
      op(58, 'Peguei um trânsito danado!', 'No céu? Trânsito de quê, de nuvem?', { h: 'ironia', hn: 'feliz', birra: 1 }),
      op(59, 'Mas valeu a pena! Olha esse embrulho!', 'Embrulho bonito é pra esconder alguma coisa. Eu sei. Eu faço isso com o brócolis.', { h: 'desconfiada', hn: 'orgulho', birra: 0 }),
      op(60, 'Você ficou acordada me esperando?', 'Fiquei. Eu sou boa de esperar. Eu treino bastante.', { h: 'triste', hn: 'triste', birra: -1 }),
    ],
  },
  presente_dino: {
    ato: 3, quem: 'lia', h: 'chocada',
    fala: 'É um dinossauro que arrota?! Ele EXISTE?! Mas eu INVENTEI isso!',
    vf: 'É um dinossauro que arrota?! Ele existe?! Mas eu inventei isso!',
    opcoes: [
      op(61, 'Como assim, inventou?!', 'Era um teste! Quem leu a carta sabe que não tem dinossauro nenhum!', { h: 'bravo', hn: 'surpresa', birra: 3 }),
      op(62, 'Mas ele arrota o alfabeto, olha!', 'Ele pulou o W! E eu nem queria ele! Eu queria que você LESSE!', { h: 'bravo', hn: 'feliz', birra: 3, vr: 'Ele pulou o dáblio! E eu nem queria ele! Eu queria que você lesse!' }),
      op(63, 'É verde com bolinha laranja, do jeitinho que você pediu!', 'Eu não pedi! Eu ESCREVI o que eu pedi! E você não leu!', { h: 'bravo', hn: 'medo', birra: 3, vr: 'Eu não pedi! Eu escrevi o que eu pedi! E você não leu!' }),
    ],
  },
  presente_unicornio: {
    ato: 3, quem: 'lia', h: 'chocada',
    fala: 'É um unicórnio que solta pum?! Isso EXISTE?! Mas eu INVENTEI isso!',
    vf: 'É um unicórnio que solta pum?! Isso existe?! Mas eu inventei isso!',
    opcoes: [
      op(64, 'Inventou?! Eu rodei o shopping inteiro!', 'Era um teste! Quem leu a carta sabe que não tem unicórnio nenhum!', { h: 'bravo', hn: 'surpresa', birra: 3 }),
      op(65, 'Cheira, Lia! É de morango!', 'Morango com pum é PIOR! Você não leu a minha carta!', { h: 'bravo', hn: 'feliz', birra: 3, vr: 'Morango com pum é pior! Você não leu a minha carta!' }),
      op(66, 'O glitter é rosa, certinho!', 'Agora tudo é rosa! O tapete é rosa! A tia Sônia é rosa! E você não leu a minha carta!', { h: 'bravo', hn: 'medo', birra: 3 }),
    ],
  },
  presente_robo: {
    ato: 3, quem: 'lia', h: 'chocada',
    fala: 'É um robô que dança passinho?! FIZERAM isso?! Mas eu INVENTEI!',
    vf: 'É um robô que dança passinho?! Fizeram isso?! Mas eu inventei!',
    opcoes: [
      op(67, 'Mas foi você que pediu!', 'Era um teste! E você caiu! Quem leu a carta sabe que não tem robô nenhum!', { h: 'bravo', hn: 'surpresa', birra: 3 }),
      op(68, 'Olha, ele te chama de chefe!', 'Eu não quero ser chefe! Eu quero que leiam a minha carta!', { h: 'bravo', hn: 'feliz', birra: 3 }),
      op(69, 'Calma! Vem até com manual!', 'O manual você lê?! O MANUAL ele lê! A minha carta, não!', { h: 'bravo', hn: 'medo', birra: 3, vr: 'O manual você lê?! O manual ele lê! A minha carta, não!' }),
    ],
  },
  birra: {
    ato: 3, quem: 'lia', h: 'furiosa', voz: 'quase', pisca: true,
    fala: 'Eu vou contar até três. Um...',
    opcoes: [
      op(70, 'Respira, Lia. Cheira a florzinha, sopra a velinha...', 'Dois... Eu vou soprar TODAS as velinhas dessa casa.', { h: 'furiosa', hn: 'medo', birra: 9, vr: 'Dois... Eu vou soprar todas as velinhas dessa casa.' }),
      op(71, 'Quer um biscoito?', 'Eu não quero biscoito. Eu quero... BIRRA.', { h: 'furiosa', hn: 'medo', birra: 9, vr: 'Eu não quero biscoito. Eu quero... birra!' }),
      op(72, 'Calma! Eu posso explicar!', 'Três. Acabou a explicação. Agora quem brinca sou eu.', { h: 'furiosa', hn: 'medo', birra: 9 }),
    ],
  },

  // ───────────── A casa do avesso ─────────────
  radio: {
    ato: 4, quem: 'cleide', h: 'medo', voz: 'radio',
    fala: 'Chefe? Chefe! A casa apagou inteira e a chaminé fez... nhac! Tá me ouvindo?',
    opcoes: [
      op(73, 'Cleide, me tira daqui!', 'A chaminé trancou! Vai pela porta da frente! E não deixa ela te abraçar!', { h: 'medo', hn: 'medo' }),
      op(74, 'A culpa é minha. Eu não li a carta.', 'Mil e setecentos anos pra eu ouvir isso. Agora acha os pedaços e sai vivo, chefe!', { h: 'ironia', hn: 'triste' }),
      op(75, 'Cadê a minha lanterna?', 'Na sua mão, chefe. E apaga quando ela chegar perto! Criança com birra enxerga luz de longe.', { h: 'tedio', hn: 'medo' }),
    ],
  },
  telefone: {
    ato: 4, quem: 'birra', h: 'sinistra', voz: 'telefone',
    fala: 'Alô? Aqui é a Lia. Quem fala?',
    opcoes: [
      op(76, 'É... da pizzaria!', 'Oba! Quero uma pizza de Papai Noel. Com borda recheada de Papai Noel.', { h: 'feliz', hn: 'medo' }),
      op(77, 'Lia, me deixa sair, por favor...', 'Primeiro lê. Um pedaço tá no frio, um tá no tempo e um tá na música.', { h: 'serio', hn: 'triste' }),
      op(78, 'Onde é que você está?', 'Eu? Tô no outro telefone. O que fica bem atrás de você.', { h: 'sinistra', hn: 'medo', fx: 'atras' }),
    ],
  },
  biscoito: {
    ato: 4, quem: 'biscoito', h: 'medo', livre: true,
    fala: 'Psiu! Ei, gorducho! Aqui, na assadeira! Fala baixo, que eu tô traumatizado!',
    opcoes: [
      op(79, 'Um biscoito falante?!', 'Sargento Biscoito, seu criado! Nós éramos doze. Ela comeu onze. Com leite.', { h: 'triste', hn: 'surpresa' }),
      op(80, 'Por que a Lia ficou assim?', 'Ela põe a mesa pra três todo Natal. E senta sozinha. Faz a conta, barbudo.', { h: 'serio', hn: 'pensando' }),
      op(81, 'Como eu escapo dela?', 'Ela escuta tudo, mas não enxerga no escuro. Anda devagar, apaga a luz e se esconde!', { h: 'medo', hn: 'medo' }),
    ],
  },
  magica: {
    ato: 4, quem: 'biscoito', h: 'desconfiada', enigma: true,
    fala: 'Um pedaço da carta tá na geladeira. A chave tá comigo. Mas só com a palavrinha mágica!',
    opcoes: [
      op(82, 'Abracadabra!', 'Isso é de mágico barato! A palavrinha mágica, homem! Sua mãe não te ensinou?', { h: 'bravo', hn: 'orgulho', certo: false }),
      op(83, 'Me dá a chave ou eu te molho no leite!', 'Tortura! Igualzinho a ela! Tenta de novo, seu monstro!', { h: 'chocada', hn: 'bravo', certo: false }),
      op(84, 'Por favor?', 'Ai, que educação... Faz onze irmãos que ninguém me fala isso. Toma, a chave é sua!', { h: 'fofa', hn: 'fofa', certo: true }),
    ],
  },
  armario: {
    ato: 4, quem: 'birra', h: 'sinistra', voz: 'sussurro',
    fala: 'Toc, toc... Tem algum Papai Noel aqui dentro?',
    opcoes: [
      op(85, 'Não. Aqui não tem ninguém.', 'Ah, tá. Obrigada, ninguém!', { h: 'feliz', hn: 'medo' }),
      op(86, 'Miau.', 'A gente não tem gato... A gente tem um gato AGORA?! Gatinho! Gatinho!', { h: 'surpresa', hn: 'medo', vr: 'A gente não tem gato... A gente tem um gato agora?! Gatinho! Gatinho!' }),
      op(87, '(prender a respiração)', 'Hum... cheiro de panetone. Deve ser o vento.', { h: 'pensando', hn: 'medo', vn: 'Não respira, Nicolau. Não respira.' }),
    ],
  },

  // ───────────── A escolha e os finais ─────────────
  volta: {
    ato: 5, quem: 'lia', h: 'triste', voz: 'triste',
    fala: 'A porta abriu. Pode ir. No Natal, todo mundo tem que trabalhar. Eu sei.',
    opcoes: [
      op(88, 'Eu li a carta, Lia. Inteira. Até o P.S.', 'Até o P.S.?... Ninguém nunca chega no P.S.', { h: 'surpresa', hn: 'fofa', vn: 'Eu li a carta, Lia. Inteira. Até o pê esse.', vr: 'Até o pê esse?... Ninguém nunca chega no pê esse.' }),
      op(89, 'Desculpa. Eu menti pra você.', 'Eu sei. Você pisca quando mente. Mas eu gostei que você falou.', { h: 'fofa', hn: 'triste' }),
      op(90, 'Posso sentar aqui no chão com você?', 'Pode. Mas senta na almofada, que o chão é lava.', { h: 'fofa', hn: 'fofa' }),
    ],
  },
  resposta: {
    ato: 5, quem: 'lia', h: 'desconfiada', voz: 'triste',
    fala: 'Então fala de novo. O que foi que eu pedi de Natal?',
    opcoes: [
      op(91, 'Alguém presente.', 'Acertou. E dessa vez eu nem precisei gritar.', { h: 'fofa', hn: 'fofa' }),
      op(92, 'Um... helicóptero?', 'Você tá brincando comigo, né?... Tá, foi engraçado. Eu queria companhia, seu bobo.', { h: 'feliz', hn: 'pensando' }),
      op(93, 'Meia! Estava no P.S.!', 'MEIA! Você trouxe?! Meu pé é um picolé desde agosto!', { h: 'maravilhada', hn: 'feliz', vn: 'Meia! Estava no pê esse!', vr: 'Meia! Você trouxe?! Meu pé é um picolé desde agosto!' }),
    ],
  },
  cha: {
    ato: 5, quem: 'lia', h: 'feliz',
    fala: 'Mais chá? É de mentirinha, mas tá bem quente.',
    opcoes: [
      op(94, 'Está uma delícia. Quero repetir!', 'Pode. Mas limpa a barba, que tá toda suja de nada.', { h: 'feliz', hn: 'feliz' }),
      op(95, 'Por que você não me falou logo o que queria?', 'Eu falei! Por escrito! Com caneta de brilho!', { h: 'ironia', hn: 'pensando' }),
      op(96, 'É o meu melhor Natal em mil e setecentos anos.', 'O meu também! Mas eu só tenho sete pra comparar.', { h: 'fofa', hn: 'fofa' }),
    ],
  },
  fuga: {
    ato: 5, quem: 'cleide', h: 'surpresa',
    fala: 'O senhor saiu vivo! E aí, chefe... o que tava escrito na carta?',
    opcoes: [
      op(97, 'Dá meia-volta, Cleide. Eu esqueci uma coisa.', 'Ah, agora sim! Segura a barba, que eu faço curva fechada!', { h: 'feliz', hn: 'fofa', da: { fuga: 'voltar' } }),
      op(98, 'Nada de mais. Toca pro Polo Norte!', 'Tá bom... Chefe, o saco tá mexendo. Chefe! O saco tá mexendo!', { h: 'medo', hn: 'feliz', da: { fuga: 'seguir' } }),
      op(99, 'Ela pediu companhia.', 'E o senhor deixou ela lá?!... Chefe, por que tem uma menina sentada do seu lado?', { h: 'medo', hn: 'triste', da: { fuga: 'seguir' } }),
    ],
  },
  cem: {
    ato: 5, quem: 'lia', h: 'fofa', soResposta: true,
    fala: '',
    opcoes: [
      op(100, 'Feliz Natal, Lia.', 'Feliz Natal, Papai Noel. Ano que vem, lê até o fim, tá?', { h: 'fofa', hn: 'fofa' }),
    ],
  },
};

// Falas soltas: não contam entre os 100 diálogos. [quem, texto, {v: texto falado, voz: tratamento, h: humor}]
export const FALAS = {
  // prólogo
  pro_carta:  ['lia', 'Querido Papai Noel, meu nome é Lia, eu tenho 7 anos, e eu ia pedir um brinquedo, mas...', { v: 'Querido Papai Noel, meu nome é Lia, eu tenho sete anos, e eu ia pedir um brinquedo, mas...', h: 'fofa' }],
  pro_corta:  ['noel', 'Brinquedo! Pronto, entendi tudo. O resto eu leio depois.', { h: 'orgulho' }],

  // voos
  voo_isopor: ['cleide', 'Neve no Brasil? É isopor da prefeitura, chefe.', { h: 'ironia' }],
  voo_drone:  ['cleide', 'Olha o drone de entrega! Isso é concorrência desleal!', { h: 'bravo' }],
  voo_bisc:   ['cleide', 'Biscoito! Pega o biscoito! Depois a gente divide!', { h: 'feliz' }],
  voo_bate1:  ['cleide', 'Ai! Meu chifre novo!', { h: 'bravo' }],
  voo_bate2:  ['cleide', 'Quem tirou a carteira de trenó? O senhor ou o seu primo?', { h: 'bravo' }],
  voo_bate3:  ['cleide', 'Eu vou abrir um processo trabalhista!', { h: 'bravo' }],
  voo_chega:  ['cleide', 'É aquela casa ali! Segura a barba, que eu vou pousar!', { h: 'feliz' }],
  voo_shop:   ['cleide', 'Shopping, véspera de Natal, quase fechando. Isso sim é filme de terror.', { h: 'medo' }],
  voo_vaga:   ['cleide', 'Vaga de idoso livre! Hoje é o nosso dia, chefe!', { h: 'feliz' }],
  voo_espera: ['cleide', 'Pousei. Vai lá. Eu fico aqui, com as quatro patas prontas.', { h: 'medo' }],

  // sala
  sala_cof:   ['noel', 'Cof, cof! Quem limpa essa chaminé? Pelo visto, eu. Com a roupa.', { h: 'bravo' }],
  sala_plano: ['noel', 'Agora é só deixar um pacotinho embaixo da árvore... e sair de fininho.', { h: 'feliz' }],
  ver_bisc:   ['noel', 'Biscoito e leite pra mim! Hum... alguém já deu uma mordidinha.', { h: 'feliz' }],
  ver_foto:   ['noel', 'Que família bonita. A mãe de enfermeira, o pai de motorista... e a Lia no meio.', { h: 'fofa' }],
  ver_mesa:   ['noel', 'Três pratos na mesa. E só um copo sujo. Que estranho.', { h: 'pensando' }],
  ver_relogio:['noel', 'Um relógio cuco. Alguém desenhou um coração bem no número sete.', { h: 'pensando' }],
  ver_ronco:  ['noel', 'Que rosnado é esse?!... Ah. É só uma tia.', { h: 'medo' }],
  sala_ida:   ['noel', 'Shopping em véspera de Natal. Que Deus me ajude.', { h: 'medo' }],

  // shopping
  shop_chega: ['noel', 'Escada rolante, música ambiente, cheiro de pastel. Cheguei.', { h: 'feliz' }],
  shop_meia:  ['noel', 'Uma loja só de meia, chamada Meia Noite. Genial. Mas hoje eu já tenho meia de sobra.', { h: 'feliz' }],
  shop_errada:['keyla', 'Não é essa loja não, meu amor! É que eu trabalho nas três!', { h: 'feliz' }],
  neto1:      ['neto', 'Ah, não! Me achou!', { h: 'feliz' }],
  neto2:      ['neto', 'Não valeu! Eu tava piscando!', { h: 'bravo' }],
  neto3:      ['neto', 'Shhh! Eu sou um manequim!... Tá bom, eu não sou.', { h: 'feliz' }],
  shop_caixa: ['noel', 'Peguei! Agora é só pagar e correr.', { h: 'feliz' }],
  shop_sai:   ['noel', 'Presente perfeito, embrulho perfeito. Essa menina vai amar!', { h: 'orgulho' }],

  // transformação
  tr_grito:   ['birra', 'Você! Não! Leu! A minha! Cartinha!', { h: 'furiosa', voz: 'monstro' }],
  tr_regra:   ['birra', 'Rasguei ela em três pedacinhos e escondi. Só sai daqui quem ler.', { h: 'sinistra', voz: 'monstro' }],
  tr_conta:   ['birra', 'Eu vou contar até dez. Um... dois... DEZ!', { v: 'Eu vou contar até dez. Um... dois... dez!', h: 'sinistra', voz: 'monstro' }],

  // Lia rondando
  h_cade:     ['birra', 'Papai Noeeel... cadê você?', { v: 'Papai Noel... cadê você?', h: 'sinistra', voz: 'monstro' }],
  h_joelho:   ['birra', 'Tô ouvindo o seu joelho estralando!', { h: 'sinistra', voz: 'monstro' }],
  h_abraco:   ['birra', 'Eu vou te achar, vou te abraçar, e não vou soltar nunca!', { h: 'sinistra', voz: 'monstro' }],
  h_quente:   ['birra', 'Tá quente... tá quente... Ih, esfriou.', { h: 'sinistra', voz: 'monstro' }],
  h_banheiro: ['birra', 'Não vale sair da casa! Nem pra ir na padaria!', { h: 'sinistra', voz: 'monstro' }],
  h_noite:    ['birra', 'Noite infeliz... noite infeliz...', { h: 'sinistra', voz: 'monstro' }],
  h_barulho:  ['birra', 'Que barulho foi esse?', { h: 'sinistra', voz: 'monstro' }],
  h_achei:    ['birra', 'Achei!', { h: 'furiosa', voz: 'monstro' }],
  h_volta:    ['birra', 'Volta aqui! Eu quero abraço!', { h: 'furiosa', voz: 'monstro' }],
  h_sumiu:    ['birra', 'Ué... Ele é enorme! Como é que ele some?', { h: 'pensando', voz: 'monstro' }],
  h_peguei1:  ['birra', 'Peguei! Agora é hora do chá!', { h: 'maluca', voz: 'monstro' }],
  h_peguei2:  ['birra', 'Te peguei! Senta. Põe a coroa.', { h: 'maluca', voz: 'monstro' }],
  h_ped1:     ['birra', 'Ei! Esse pedaço tava bem escondido!', { h: 'bravo', voz: 'monstro' }],
  h_ped2:     ['birra', 'Para de ler!... Quer dizer, continua.', { h: 'pensando', voz: 'monstro' }],
  h_ped3:     ['birra', 'Você... tá lendo mesmo?', { h: 'triste', voz: 'quase' }],
  h_cha:      ['birra', 'Mais chá, Papai Noel? A gente tem a noite toda. Toda.', { h: 'sinistra', voz: 'monstro' }],

  // Noel no escuro
  n_oh:       ['noel', 'Ho, ho... oh, não.', { h: 'medo' }],
  n_coragem:  ['noel', 'Eu já enfrentei nevasca, urso polar e fila de banco. Eu consigo.', { h: 'medo' }],
  n_tia:      ['noel', 'Que monstro é esse?!... Ah. É a tia Sônia.', { h: 'medo' }],
  n_folhinha: ['noel', 'Plantão: das sete da noite às sete da manhã. Então é às sete que eles voltam.', { h: 'pensando' }],
  n_cuco:     ['noel', 'O cuco travou. E tem um bilhete: me põe na hora que eu mais espero.', { h: 'pensando' }],
  n_xilo:     ['noel', 'Um xilofone. A caixinha pisca as cores, e eu repito. Baixinho, Nicolau.', { h: 'pensando' }],
  n_porta:    ['noel', 'Três bloquinhos e uma charada: todo mundo dá no Natal, mas quase ninguém está.', { h: 'pensando' }],
  n_errou:    ['noel', 'Não é isso. Pensa, Nicolau, pensa!', { h: 'medo' }],
  n_acertou:  ['noel', 'Presente! Dar presente... e estar presente. Ah, Lia.', { h: 'triste' }],
  n_barriga:  ['noel', 'Barriga pra dentro!', { h: 'medo' }],
  n_pilha:    ['noel', 'Desculpa, amiguinho. Sem pilha é mais seguro.', { h: 'medo' }],
  n_meia:     ['noel', 'Meia? Eu tinha meia no saco o tempo todo!', { h: 'surpresa' }],
  n_gelad:    ['noel', 'Trancada. Quem tranca uma geladeira? Quem tem um Papai Noel em casa.', { h: 'pensando' }],

  // a carta, lida pela Lia
  c_1:        ['lia', 'Querido Papai Noel, meu nome é Lia, eu tenho 7 anos, e eu ia pedir um brinquedo, mas brinquedo não brinca de volta.', { v: 'Querido Papai Noel, meu nome é Lia, eu tenho sete anos, e eu ia pedir um brinquedo, mas brinquedo não brinca de volta.', h: 'fofa', voz: 'triste' }],
  c_2:        ['lia', 'Minha mãe é enfermeira e meu pai dirige a ambulância. No Natal eles cuidam de todo mundo. Eu sei que é importante. Mas a mesa fica muito grande.', { h: 'triste', voz: 'triste' }],
  c_3:        ['lia', 'Então eu não quero ganhar um presente. Eu quero alguém presente. Pode ser você, se der tempo.', { h: 'fofa', voz: 'triste' }],
  c_ps:       ['lia', 'P.S.: pode trazer meia. Meu pé é muito gelado.', { v: 'Pê esse: pode trazer meia. Meu pé é muito gelado.', h: 'fofa', voz: 'triste' }],

  // Cleide no rádio
  r_frio:     ['cleide', 'Chefe, pensa comigo: frio é geladeira! Vai pra cozinha!', { voz: 'radio', h: 'medo' }],
  r_tempo:    ['cleide', 'Tempo é relógio, chefe! E que hora ela mais espera? A hora que os pais voltam!', { voz: 'radio', h: 'medo' }],
  r_musica:   ['cleide', 'Música é no quarto dela, chefe! Repete as cores e sai correndo!', { voz: 'radio', h: 'medo' }],
  r_porta:    ['cleide', 'Juntou os três? Então corre pra porta da frente!', { voz: 'radio', h: 'feliz' }],
  r_vindo:    ['cleide', 'Ela tá vindo! Apaga a luz e se esconde!', { voz: 'radio', h: 'medo' }],

  // finais
  f_mae:      ['mae', 'Lia? Chegamos, filha! Feliz Natal!', { h: 'feliz' }],
  f_lia:      ['lia', 'Mãe! Pai! Vocês não vão acreditar em quem lavou a louça!', { h: 'maravilhada' }],
  f_choro:    ['cleide', 'Chefe... o senhor tá chorando?', { h: 'fofa' }],
  f_isopor:   ['noel', 'É isopor no olho, Cleide.', { h: 'triste' }],
  f_oi:       ['birra', 'Oi, Papai Noel. Você esqueceu de mim.', { h: 'maluca', voz: 'monstro' }],
  f_brincar:  ['birra', 'Vamos brincar. Até o ano que vem.', { h: 'maluca', voz: 'monstro' }],
  t_chefe:    ['robo', 'Sim, chefe.', { voz: 'robo' }],
  t_passinho: ['robo', 'Passinho ativado!', { voz: 'robo' }],
};

// Texto da carta em três pedaços. A sílaba fica no verso de cada um.
export const CARTA = [
  { silaba: 'PRE', fala: 'c_1', onde: 'música', texto: 'Querido Papai Noel, meu nome é Lia, eu tenho 7 anos, e eu ia pedir um brinquedo, mas brinquedo não brinca de volta.' },
  { silaba: 'SEN', fala: 'c_2', onde: 'frio', texto: 'Minha mãe é enfermeira e meu pai dirige a ambulância. No Natal eles cuidam de todo mundo. Eu sei que é importante. Mas a mesa fica muito grande.' },
  { silaba: 'TE', fala: 'c_3', onde: 'tempo', texto: 'Então eu não quero ganhar um presente. Eu quero alguém presente. Pode ser você, se der tempo.', ps: 'P.S.: pode trazer meia. Meu pé é muito gelado.' },
];

// Índice pelo número do diálogo, usado no álbum.
export const DIALOGOS = [];
for (const [id, no] of Object.entries(NOS)) no.opcoes.forEach((o, i) => { DIALOGOS[o.n] = { ...o, no: id, i, quem: no.quem, ato: no.ato }; });
