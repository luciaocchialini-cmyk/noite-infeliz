// Temporada 2, "Polo Morte": mais 150 diálogos, numerados de 101 a 250.
//
// Mesmo formato da primeira temporada (js/roteiro.js). Uma novidade: `eu` diz quem escolhe as respostas.
// Sem `eu`, quem responde é o Papai Noel; com `eu: 'lia'`, quem responde é a Lia.

const op = (n, noel, r, extra = {}) => ({ n, noel, r, ...extra });

export const PERSONAGENS2 = {
  firmino:   { nome: 'Firmino, o síndico',       cor: '#2f8f5a' },
  evaristo:  { nome: 'Evaristo, o carteiro',     cor: '#31456b' },
  cleusa:    { nome: 'Dona Cleusa',              cor: '#9a6238' },
  cleiton:   { nome: 'Cleiton',                  cor: '#66783a' },
  janjao:    { nome: 'Janjão, o duende',         cor: '#4a7dc0' },
  pitica:    { nome: 'Pitica, a inventora',      cor: '#dd7f22' },
  noemia:    { nome: 'Noêmia, a Mamãe Noel',     cor: '#b5405a' },
  saturnino: { nome: 'Saturnino',                cor: '#6b5a80' },
  embrulho:  { nome: 'O Primeiro',               cor: '#14807c' },
  voz:       { nome: '???',                      cor: '#14807c' },
  maquina:   { nome: 'Embrulhatrix 3000',        cor: '#b03a6e' },
  dormindo:  { nome: 'Papai Noel (dormindo)',    cor: '#7d4a78' },
  boneca:    { nome: 'A boneca que não pisca',   cor: '#a8618f' },
  urso:      { nome: 'O urso de um olho só',     cor: '#8a5a34' },
  mola:      { nome: 'O palhaço de mola',        cor: '#d04a3a' },
  menino:    { nome: 'Uma carta',                cor: '#8a7a5a' },
  menina:    { nome: 'Uma carta',                cor: '#8a7a5a' },
  firmininho:{ nome: 'Carta do Firmino',         cor: '#2f8f5a' },
  joaozinho: { nome: 'Carta do João',            cor: '#4a7dc0' },
  pai:       { nome: 'Pai da Lia',               cor: '#3a6f9a' },
  coelho:    { nome: 'Número desconhecido',      cor: '#c0689a' },
};

export const NOS2 = {
  // ───────────── 1. No trenó: a carta lida até o fim ─────────────
  ps: {
    ato: 6, quem: 'cleide', h: 'tedio',
    fala: 'Chefe... o saco tá mexendo. De novo.',
    opcoes: [
      op(101, 'É só o vento.', 'Vento não espirra, chefe. E não fala saúde pra ele mesmo.', { h: 'ironia', hn: 'medo' }),
      op(102, 'Eu li até o P.S.! Eu li até o fim!', 'Parabéns. Pena que o fim já embarcou.', { h: 'ironia', hn: 'orgulho', vn: 'Eu li até o pê ésse! Eu li até o fim!' }),
      op(103, 'Cleide, não olha pra trás.', 'Eu sou rena, não sou coruja. Olha o senhor!', { h: 'bravo', hn: 'medo' }),
    ],
  },
  clandestina: {
    ato: 6, quem: 'lia', h: 'feliz',
    fala: 'Surpresa! Eu trouxe escova de dente, lanterna e autorização da mamãe!',
    opcoes: [
      op(104, 'Lia! Criança não pode entrar no Polo Norte!', 'Por quê? Tem vulcão?... Tem vulcão, né?!', { h: 'maravilhada', hn: 'chocada' }),
      op(105, 'Deixa eu ver essa autorização.', 'Tá aqui: devolver até as sete da manhã. Igual livro da biblioteca.', { h: 'orgulho', hn: 'desconfiada' }),
      op(106, 'Há quanto tempo você está aí dentro?', 'Desde Fortaleza. Comi dois panetones e meio patinete.', { h: 'orgulho', hn: 'surpresa' }),
    ],
  },
  voce: {
    ato: 6, quem: 'lia', h: 'pensando', pisca: true,
    fala: 'Papai Noel... e você? O que você quer ganhar de Natal?',
    opcoes: [
      op(107, 'Quem, eu? Biscoito.', 'Você piscou. Você pisca quando mente.', { h: 'desconfiada', hn: 'pensando' }),
      op(108, 'Papai Noel não pede. Papai Noel entrega.', 'Então ninguém nunca perguntou? Em mil e setecentos anos?!', { h: 'chocada', hn: 'orgulho' }),
      op(109, 'Paz na Terra e um banco com almofada.', 'Isso é resposta de miss. Eu quero a de verdade.', { h: 'ironia', hn: 'feliz' }),
    ],
  },

  // ───────────── 2. A alfândega do Polo ─────────────
  alfandega: {
    ato: 6, quem: 'firmino', h: 'bravo',
    fala: 'Alto lá! Firmino, síndico do Polo Norte! Alguma coisa a declarar?',
    opcoes: [
      op(110, 'Nada a declarar.', 'Esse nada aí atrás acabou de espirrar!', { h: 'desconfiada', hn: 'medo' }),
      op(111, 'Só um saco de batata.', 'Batata não ri, senhor Noel. Esse saco está rindo da minha cara!', { h: 'bravo', hn: 'pensando' }),
      op(112, 'Firmino, sou eu. A gente se conhece há mil anos.', 'Regra é regra! Ontem eu multei a minha própria sombra!', { h: 'orgulho', hn: 'cansado' }),
    ],
  },
  orelha: {
    ato: 6, quem: 'firmino', h: 'desconfiada',
    fala: 'Duende, é? E cadê a orelha pontuda?',
    opcoes: [
      op(113, 'Ela é estagiária. A orelha cresce com o tempo.', 'Estagiária! Eu pedi uma em 1840! Demorou, mas o pedido chegou!', { h: 'maravilhada', hn: 'pensando', vr: 'Estagiária! Eu pedi uma em mil oitocentos e quarenta! Demorou, mas o pedido chegou!' }),
      op(114, 'Ela esqueceu a orelha em casa.', 'Perda de orelha é no formulário doze. Em três vias!', { h: 'serio', hn: 'medo' }),
      op(115, 'Não repara, Firmino. Ela é sensível.', 'Ai, desculpa! É uma orelha linda, minha filha! Discreta! Moderna!', { h: 'medo', hn: 'triste' }),
    ],
  },
  colo: {
    ato: 6, quem: 'firmino', h: 'bravo',
    fala: 'E ninguém me pega no colo, hein! Só porque eu sou compacto!',
    opcoes: [
      op(116, 'Ninguém falou em colo, Firmino.', 'Pois é! Ninguém fala! Em novecentos anos, ninguém nunca ofereceu! Ótimo!', { h: 'triste', hn: 'surpresa' }),
      op(117, 'Você quer colo?', 'Eu?! Que absurdo! Artigo doze!... Por quê? Tão dando?', { h: 'surpresa', hn: 'fofa' }),
      op(118, 'Quantos anos você tem mesmo?', 'Novecentos! E nunca ninguém me ofereceu um colo! Banco! Eu quis dizer banco!', { h: 'chocada', hn: 'pensando' }),
    ],
  },

  // ───────────── 3. A vila ─────────────
  regra: {
    ato: 6, quem: 'lia', h: 'maravilhada', pisca: true,
    fala: 'Que relógio gigante! O que acontece quando ele bate meia-noite?',
    opcoes: [
      op(119, 'Acaba o Natal.', 'Acaba, acaba? Não sobra nem um pedacinho?', { h: 'triste', hn: 'serio' }),
      op(120, 'O que ficou embrulhado só abre no ano que vem.', 'Um ano inteiro no escuro? Coitado do presente!', { h: 'chocada', hn: 'serio' }),
      op(121, 'Nada de mais. Ele faz blém.', 'Você piscou. O que acontece de verdade?', { h: 'desconfiada', hn: 'pensando' }),
    ],
  },
  evaristo: {
    ato: 6, quem: 'evaristo', h: 'triste',
    fala: 'Correio do Polo. Carta pra todo mundo, menos pra mim. Boa noite.',
    opcoes: [
      op(122, 'O que um pinguim faz no Polo Norte?', 'Peguei o ônibus errado. No letreiro só estava escrito: Polo.', { h: 'cansado', hn: 'surpresa' }),
      op(123, 'Vim te convidar pra ceia.', 'Um convite! Por escrito?... Ah, falado. Tudo bem. A gente se acostuma.', { h: 'triste', hn: 'feliz' }),
      op(124, 'Muito trabalho hoje?', 'Quarenta anos entregando carta. Eu fico imaginando como é abrir uma.', { h: 'pensando', hn: 'feliz' }),
    ],
  },
  cleusa: {
    ato: 6, quem: 'cleusa', h: 'bravo',
    fala: 'Cleide, minha filha, você tá pele e chifre! O que esse homem te dá pra comer?',
    opcoes: [
      op(125, 'Feno, Dona Cleusa. Do bom.', 'Feno! Por isso que ela puxa torto!', { h: 'bravo', hn: 'medo' }),
      op(126, 'A Cleide é a melhor rena que eu tenho.', 'Eu sei, eu que fiz. Mas elogio não enche barriga.', { h: 'orgulho', hn: 'feliz' }),
      op(127, 'Vim convidar a família pra ceia.', 'A gente vai! Mas eu levo a minha sopa, que a de vocês não tem sustância.', { h: 'feliz', hn: 'feliz' }),
    ],
  },
  cleiton: {
    ato: 6, quem: 'cleiton', h: 'tedio',
    fala: 'Fala, chefe. Eu ia voar hoje, mas tava muito alto.',
    opcoes: [
      op(128, 'Rena tem que voar, Cleiton!', 'Toda rena voa. Mas ninguém pergunta se a rena quer.', { h: 'ironia', hn: 'bravo' }),
      op(129, 'E o que você gosta de fazer?', 'Som, chefe. Eu toco sino com o chifre. Quer ver?', { h: 'feliz', hn: 'pensando' }),
      op(130, 'Você tem medo de altura?', 'Medo, não. É respeito. Eu respeito a altura bem de longe.', { h: 'medo', hn: 'fofa' }),
    ],
  },
  janjao: {
    ato: 6, quem: 'janjao', h: 'neutro',
    fala: 'Cuidado com a cabeça na porta, chefe. Quer dizer... é só comigo mesmo.',
    opcoes: [
      op(131, 'Você é bem alto pra um duende, Janjão.', 'É o frio! O frio estica! Todo duende sabe disso! Né?', { h: 'medo', hn: 'desconfiada' }),
      op(132, 'Faz quanto tempo que você trabalha aqui?', 'Desde a excursão de 98! Digo... desde sempre! Séculos! Vários!', { h: 'chocada', hn: 'pensando', vr: 'Desde a excursão de noventa e oito! Digo... desde sempre! Séculos! Vários!' }),
      op(133, 'Você é de que família de duende?', 'Dos Silva. Os Duendes Silva. De Uberlândia! Digo... do gelo!', { h: 'medo', hn: 'feliz' }),
    ],
  },

  // ───────────── 4. A oficina ─────────────
  pitica: {
    ato: 7, quem: 'pitica', h: 'maluca',
    fala: 'Chefe! Quatro dias sem dormir, e olha o que nasceu: a Embrulhatrix Três Mil!',
    opcoes: [
      op(134, 'Isso aí é seguro?', 'Seguríssimo! Ela só embrulha o que faz barulho! Então não espirra!', { h: 'orgulho', hn: 'medo' }),
      op(135, 'O que aconteceu com a Dois Mil?', 'Embrulhou a Mil. Depois se embrulhou. A gente fez um minuto de silêncio.', { h: 'triste', hn: 'desconfiada' }),
      op(136, 'Por que ela não tem olho?', 'Olho distrai! Ela vai pelo ouvido! Fez barulho, virou presente!', { h: 'maravilhada', hn: 'surpresa' }),
    ],
  },
  montagem: {
    ato: 7, quem: 'pitica', eu: 'lia', h: 'maravilhada',
    fala: 'Ficou torto, esquisito e barulhento. Eu amei! Qual é o nome dele?',
    opcoes: [
      op(137, 'Gervásio.', 'Gervásio! Nome de quem paga boleto em dia! Perfeito!', { h: 'feliz', hn: 'orgulho' }),
      op(138, 'Ele ainda não me contou.', 'Respeito! Todo brinquedo bom tem um segredo!', { h: 'maravilhada', hn: 'fofa' }),
      op(139, 'Trambolho Júnior.', 'Júnior! Então existe um Trambolho pai! Imagina o orgulho!', { h: 'feliz', hn: 'feliz' }),
    ],
  },
  quase: {
    ato: 7, quem: 'lia', h: 'triste',
    fala: 'Ela nunca viu uma criança brincar... Por que eu não posso contar que eu sou uma?',
    opcoes: [
      op(140, 'Porque é proibido, Lia.', 'Proibido devia ser brinquedo sem criança. Isso, sim, é triste.', { h: 'triste', hn: 'triste' }),
      op(141, 'Depois da ceia a gente conta.', 'Depois é o nome que adulto dá pra nunca.', { h: 'tedio', hn: 'feliz' }),
      op(142, 'Consegue guardar esse segredo?', 'Consigo. Por uma hora e meia. Duas, se tiver doce.', { h: 'orgulho', hn: 'fofa' }),
    ],
  },

  // ───────────── 5. A ceia e o amigo secreto ─────────────
  noemia: {
    ato: 7, quem: 'noemia', h: 'ironia', pisca: true,
    fala: 'Você está atrasado, está com farelo na barba, e tem uma criança atrás de você.',
    opcoes: [
      op(143, 'Que criança?', 'A que está acenando pra mim, Noel.', { h: 'ironia', hn: 'medo' }),
      op(144, 'É uma estagiária!', 'Mil e setecentos anos de casada, meu velho. Tenta outra.', { h: 'orgulho', hn: 'pensando' }),
      op(145, 'Eu posso explicar!', 'Pode. Depois da sopa. O lugar dela já está na mesa.', { h: 'fofa', hn: 'chocada' }),
    ],
  },
  meia: {
    ato: 7, quem: 'noemia', h: 'fofa',
    fala: 'Feliz Natal, meu velho. Este ano eu caprichei.',
    opcoes: [
      op(146, 'É uma meia, não é?', 'Pois é. Outra meia.', { h: 'triste', hn: 'tedio' }),
      op(147, 'Que lindo! Depois eu abro.', 'Você disse isso em 1743. Eu ainda estou esperando.', { h: 'triste', hn: 'feliz', vr: 'Você disse isso em mil setecentos e quarenta e três. Eu ainda estou esperando.' }),
      op(148, 'Vou guardar junto com os outros!', 'Eu sei, meu velho. Sou eu que tiro o pó deles.', { h: 'triste', hn: 'orgulho' }),
    ],
  },
  lenda: {
    ato: 7, quem: 'cleusa', h: 'sinistra',
    fala: 'No meu tempo, ninguém fazia desfeita com presente. Por causa do Embrulhador.',
    opcoes: [
      op(149, 'Que Embrulhador?', 'O que vem no escuro, com um saco nas costas, e embrulha os ingratos. Me passa o purê?', { h: 'sinistra', hn: 'desconfiada' }),
      op(150, 'Dona Cleusa, a gente está jantando!', 'Ele também janta! No escuro! Depois de embrulhar os ingratos!', { h: 'maluca', hn: 'medo' }),
      op(151, 'Isso é lenda pra assustar filhote.', 'Foi o que o primo Cléber falou. Hoje ele é um pacote em Oslo.', { h: 'serio', hn: 'feliz' }),
    ],
  },
  amigo: {
    ato: 7, quem: 'firmino', h: 'orgulho',
    fala: 'Eu começo! O meu amigo secreto é alto. Muito alto. Alto até demais!',
    opcoes: [
      op(152, 'É a torre do relógio!', 'A torre não entrou no sorteio! Ela deve três meses de condomínio!', { h: 'bravo', hn: 'pensando' }),
      op(153, 'É o Janjão!', 'Errado!... Quer dizer, certo. Mas eu tinha ensaiado mais coisa!', { h: 'triste', hn: 'feliz' }),
      op(154, 'É alguém em cima de um banquinho?', 'Isso foi uma indireta, senhor Noel?!', { h: 'furiosa', hn: 'pensando' }),
    ],
  },
  pacote: {
    ato: 7, quem: 'pitica', h: 'chocada',
    fala: 'Ele tá respirando! Mas o laço não abre de jeito nenhum!',
    opcoes: [
      op(155, 'Corta a fita!', 'Já quebrei três tesouras! Essa fita tem raiva!', { h: 'chocada', hn: 'bravo' }),
      op(156, 'Puxa a ponta do laço!', 'Quanto mais eu puxo, mais aperta! É um laço com opinião!', { h: 'medo', hn: 'chocada' }),
      op(157, 'Firmino! Você está me ouvindo?', 'Ele resmungou! E anotou uma multa! Ele tá ótimo!', { h: 'feliz', hn: 'medo' }),
    ],
  },

  // ───────────── 6. A oficina no escuro ─────────────
  sussurra: {
    ato: 8, quem: 'lia', h: 'medo', voz: 'baixinho',
    fala: 'Ela não enxerga, só escuta. Qual é o plano?',
    opcoes: [
      op(158, 'Andar na ponta do pé.', 'Você? Você faz barulho até piscando!', { h: 'ironia', hn: 'medo' }),
      op(159, 'Jogar uma coisa barulhenta pra longe.', 'O nosso brinquedo... Desculpa, amigo. É por uma boa causa.', { h: 'triste', hn: 'pensando' }),
      op(160, 'Rezar.', 'Esse é o plano B. O plano A é achar as três alavancas.', { h: 'serio', hn: 'medo', vr: 'Esse é o plano bê. O plano á é achar as três alavancas.' }),
    ],
  },
  laco_pitica: {
    ato: 8, quem: 'lia', h: 'pensando', enigma: true,
    fala: 'Só abre quem souber o que ela queria de verdade. O que era, Papai Noel?',
    opcoes: [
      op(161, 'Dormir. Ela está acordada há quatro dias!', 'Nada. Ela até roncou, mas o laço nem mexeu.', { h: 'tedio', hn: 'pensando', certo: false }),
      op(162, 'Ver uma criança brincar.', 'Uma criança brincando... Ei! Eu sou uma criança! Deixa comigo!', { h: 'maravilhada', hn: 'fofa', certo: true }),
      op(163, 'Uma máquina que funcione.', 'Xi, apertou mais! Pensa no que ela falou, não no que ela faz!', { h: 'medo', hn: 'pensando', certo: false }),
    ],
  },
  pitica2: {
    ato: 8, quem: 'pitica', h: 'chocada',
    fala: 'Não foi a minha máquina, chefe! Olha essa fita: ela foi cortada com dente!',
    opcoes: [
      op(164, 'Com dente?!', 'Dente torto, grande e com raiva! Eu conheço dente!', { h: 'medo', hn: 'chocada' }),
      op(165, 'Quem te embrulhou, Pitica?', 'Eu não vi! Só senti um cheiro de guarda-roupa de vó!', { h: 'pensando', hn: 'serio' }),
      op(166, 'Mas ela estava fora da tomada...', 'Então quem tava mexendo nela?! Não responde! Eu quero dormir um dia!', { h: 'chocada', hn: 'medo' }),
    ],
  },

  // ───────────── 7. O correio ─────────────
  cartas: {
    ato: 8, quem: 'lia', h: 'medo', voz: 'baixinho',
    fala: 'Papai Noel... essas cartas tão cochichando.',
    opcoes: [
      op(167, 'São as que eu não li até o fim.', 'São muitas, Papai Noel. Muitas.', { h: 'triste', hn: 'triste' }),
      op(168, 'Deve ser o vento.', 'O vento não sabe o seu nome.', { h: 'medo', hn: 'medo' }),
      op(169, 'Carta fechada fica com saudade.', 'Então abre uma logo, antes que eu fique com medo de papel.', { h: 'medo', hn: 'fofa' }),
    ],
  },
  joao: {
    ato: 8, quem: 'lia', h: 'surpresa', pisca: true,
    fala: 'João, de Uberlândia... Papai Noel! O Janjão não é duende!',
    opcoes: [
      op(170, 'Eu sei. Eu sempre soube.', 'E nunca falou nada? Ah... Você deixou ele ficar. Que bonito.', { h: 'fofa', hn: 'fofa' }),
      op(171, 'Não?! Ele me enganou direitinho!', 'Você piscou com os dois olhos! Você sabia!', { h: 'desconfiada', hn: 'chocada' }),
      op(172, 'E agora, o que a gente faz?', 'Nada, ué. Se ele quer ser duende, ele é duende. Só que comprido.', { h: 'orgulho', hn: 'pensando' }),
    ],
  },
  laco_firmino: {
    ato: 8, quem: 'lia', h: 'pensando', enigma: true,
    fala: 'Agora a gente sabe. O que o Firmino queria de verdade?',
    opcoes: [
      op(173, 'Um carimbo maior.', 'O laço apertou. E o pacote me chutou!', { h: 'surpresa', hn: 'pensando', certo: false }),
      op(174, 'Crescer.', 'Não abriu. E eu acho que ele ficou ofendido.', { h: 'medo', hn: 'pensando', certo: false }),
      op(175, 'Um colo.', 'Colo! Pega ele, Papai Noel! Com jeitinho, que ele é síndico!', { h: 'feliz', hn: 'fofa', certo: true }),
    ],
  },
  carta_evaristo: {
    ato: 8, quem: 'lia', h: 'fofa',
    fala: 'O Evaristo nunca recebeu carta. Escreve uma! Como é que começa?',
    opcoes: [
      op(176, 'Querido Evaristo,', 'Querido! Boa. Começo bom é começo quentinho.', { h: 'fofa', hn: 'fofa', vn: 'Querido Evaristo.' }),
      op(177, 'Prezado senhor pinguim,', 'Parece conta de luz. Mas conta de luz também é carta. Continua!', { h: 'ironia', hn: 'serio', vn: 'Prezado senhor pinguim.' }),
      op(178, 'Ei, você que foi pro polo errado,', 'Que jeito é esse?!... Se bem que é carinhoso. Deixa.', { h: 'surpresa', hn: 'feliz', vn: 'Ei, você que foi pro polo errado.' }),
    ],
  },
  carta_fim: {
    ato: 8, quem: 'lia', h: 'fofa',
    fala: 'E o P.S.? O P.S. é a parte mais importante!', vf: 'E o pê ésse? O pê ésse é a parte mais importante!',
    opcoes: [
      op(179, 'P.S.: tem um lugar pra você na mesa.', 'Simples e direto. Eu chorei, mas foi só de um olho.', { h: 'fofa', hn: 'fofa', vn: 'Pê ésse: tem um lugar pra você na mesa.' }),
      op(180, 'P.S.: o polo errado ficou certo com você.', 'Ai, Papai Noel... Caiu um cisco no meu olho. Um cisco de carta.', { h: 'fofa', hn: 'fofa', vn: 'Pê ésse: o polo errado ficou certo com você.' }),
      op(181, 'P.S.: me traz o troco.', 'Papai Noel!... Tá, ele riu. O pacote riu. Deixa.', { h: 'feliz', hn: 'ironia', vn: 'Pê ésse: me traz o troco.' }),
    ],
  },
  irmao: {
    ato: 8, quem: 'lia', h: 'chocada', pisca: true,
    fala: 'O Velho do Saco existe?! Quem é ele, Papai Noel?',
    opcoes: [
      op(182, 'Ele é... meu irmão.', 'Seu irmão?! E por que ele não tava na ceia?!', { h: 'chocada', hn: 'triste' }),
      op(183, 'Ninguém. Nunca vi.', 'Você piscou tão forte que fez vento. Fala a verdade!', { h: 'desconfiada', hn: 'medo' }),
      op(184, 'É uma história comprida.', 'Eu tenho até as sete da manhã. Começa.', { h: 'serio', hn: 'cansado' }),
    ],
  },

  // ───────────── 8. A nevasca e a cabana ─────────────
  saturnino: {
    ato: 9, quem: 'saturnino', h: 'neutro',
    fala: 'Boa noite. Algum de vocês perdeu uma meia?',
    opcoes: [
      op(185, 'Saturnino! Solta os meus amigos!', 'Que amigos? Aqui só tem meia. E chá. Vocês aceitam um chá?', { h: 'surpresa', hn: 'bravo' }),
      op(186, 'É você que está embrulhando todo mundo?!', 'Eu? Eu não sei fazer nem laço de sapato. Olha só.', { h: 'triste', hn: 'bravo' }),
      op(187, 'Não encosta na menina!', 'Ela está sem luva. Toma essa aqui. Não faz par, mas esquenta.', { h: 'fofa', hn: 'medo' }),
    ],
  },
  meias: {
    ato: 9, quem: 'saturnino', h: 'fofa',
    fala: 'Toda casa perde uma meia por mês. Alguém tem que cuidar delas.',
    opcoes: [
      op(188, 'Então é você que some com as meias?!', 'Elas é que somem. Ninguém procura. Eu procuro.', { h: 'triste', hn: 'chocada' }),
      op(189, 'O terrível Velho do Saco... cuida de meias?', 'Terrível foi o inverno de 1609. Eu sou só velho. E tenho um saco.', { h: 'ironia', hn: 'surpresa', vr: 'Terrível foi o inverno de mil seiscentos e nove. Eu sou só velho. E tenho um saco.' }),
      op(190, 'Você não tem raiva de mim?', 'Eu tinha. Depois esqueci o motivo. Você lembra?', { h: 'pensando', hn: 'triste' }),
    ],
  },
  convite: {
    ato: 9, quem: 'lia', h: 'serio',
    fala: 'Papai Noel. Você sabe o que tem que falar pra ele. Fala.',
    opcoes: [
      op(191, 'Saturnino... quer passar o Natal com a gente?', 'Viu? Nem doeu. Ele tá chorando, mas é choro bom.', { h: 'fofa', hn: 'fofa' }),
      op(192, 'Desculpa, meu irmão.', 'Desculpa é um bom começo. Agora fala a parte da ceia!', { h: 'feliz', hn: 'triste' }),
      op(193, 'Saturnino, me empresta uma meia?', 'Não era isso!... Ih, ele entendeu. Adulto é muito esquisito.', { h: 'surpresa', hn: 'pensando' }),
    ],
  },
  fuieu: {
    ato: 9, quem: 'lia', h: 'medo',
    fala: 'De pijama vermelho... Papai Noel. Foi você?',
    opcoes: [
      op(194, 'Não fui eu. Eu juro!', 'Você não piscou. Você acha mesmo que não foi.', { h: 'medo', hn: 'chocada' }),
      op(195, 'Eu... não lembro.', 'Você não piscou. Isso é muito pior.', { h: 'medo', hn: 'medo' }),
      op(196, 'Eu estava na mesa, do seu lado!', 'No escuro, eu não vi ninguém do meu lado. Só ouvi um ronco.', { h: 'desconfiada', hn: 'chocada' }),
    ],
  },

  // ───────────── 9. A Lia de guarda ─────────────
  coberta: {
    ato: 9, quem: 'noemia', eu: 'lia', h: 'fofa',
    fala: 'Você também não consegue dormir, meu bem?',
    opcoes: [
      op(197, 'O que tem nos presentes que você dá pra ele?', 'Meia. E uma coisinha a mais, que ele nunca achou.', { h: 'triste', hn: 'pensando' }),
      op(198, 'Você fica triste quando ele não abre?', 'Fico. Aí eu faço outra. É o meu jeito de teimar.', { h: 'fofa', hn: 'triste' }),
      op(199, 'Por que você sempre dá meia?', 'Porque o pé dele é gelado. Alguém tem que reparar nessas coisas.', { h: 'fofa', hn: 'surpresa' }),
    ],
  },
  guarda2: {
    ato: 9, quem: 'noel', eu: 'lia', h: 'medo',
    fala: 'Lia... e se for eu mesmo?',
    opcoes: [
      op(200, 'Aí a gente conserta. Igual brinquedo.', 'Quando eu crescer, eu quero ser igual a você.', { h: 'fofa', hn: 'fofa' }),
      op(201, 'Aí eu te acordo com um balde de neve.', 'Combinado. Mas neve morna, por favor.', { h: 'medo', hn: 'orgulho' }),
      op(202, 'Dorme. Eu sou boa de ficar de guarda.', 'Eu lembro. Uma lanterna, um pirulito e uma missão.', { h: 'fofa', hn: 'orgulho' }),
    ],
  },
  pegou: {
    ato: 9, quem: 'dormindo', eu: 'lia', h: 'dormindo', voz: 'dormindo', enigma: true,
    fala: 'É pra presente?...',
    opcoes: [
      op(203, 'Socorro!', 'Socorro... com laço, ou sem laço?', { h: 'dormindo', hn: 'chocada', certo: false }),
      op(204, 'É... é, sim.', 'Laço dourado, então... Fica quietinha... Não amassa...', { h: 'dormindo', hn: 'medo', certo: false }),
      op(205, 'Não, moço. É pra mim mesma.', 'Ah... Então não precisa embrulhar... Volte sempre...', { h: 'dormindo', hn: 'pensando', certo: true }),
    ],
  },

  // ───────────── 10. Mil e setecentos presentes ─────────────
  abre: {
    ato: 9, quem: 'lia', h: 'serio',
    fala: 'A Noêmia falou que tem uma coisa a mais aí dentro. Abre os presentes dela.',
    opcoes: [
      op(206, 'São meias, Lia. Eu sei que são.', 'Você sabe, ou você acha? Abre.', { h: 'serio', hn: 'triste' }),
      op(207, 'E se eu não merecer abrir?', 'Presente não é prova. Não tem nota. Abre.', { h: 'fofa', hn: 'triste' }),
      op(208, 'São mil e setecentos presentes!', 'Então começa logo, que falta menos de uma hora pra meia-noite!', { h: 'bravo', hn: 'chocada' }),
    ],
  },
  laco_noemia: {
    ato: 9, quem: 'lia', h: 'fofa', enigma: true,
    fala: 'E agora? O que a Noêmia queria de verdade?',
    opcoes: [
      op(209, 'Que eu abrisse os presentes.', 'Quase! O laço afrouxou. Mas falta o mais importante.', { h: 'surpresa', hn: 'triste', certo: false }),
      op(210, 'Alguém presente.', 'É. É sempre isso. Adulto complica tanto...', { h: 'fofa', hn: 'fofa', certo: true }),
      op(211, 'Meias novas?', 'Respira, Papai Noel. Lê o último de novo.', { h: 'tedio', hn: 'pensando', certo: false }),
    ],
  },
  cano: {
    ato: 9, quem: 'noemia', h: 'serio',
    fala: 'Não foi você, meu velho. Foram só as suas mãos. Tinha uma voz no cano.',
    opcoes: [
      op(212, 'Que voz?', 'Vinha do porão. Eu achava que era o aquecedor. Mas aquecedor não fala bom menino.', { h: 'medo', hn: 'chocada' }),
      op(213, 'Eu embrulhei a minha própria mulher!', 'E embrulhou muito mal. Olha essa dobra. Um horror.', { h: 'ironia', hn: 'triste' }),
      op(214, 'Então me amarra na cama!', 'Com que fita, Noel? Você gastou toda!', { h: 'ironia', hn: 'medo' }),
    ],
  },

  // ───────────── 11. O porão dos devolvidos ─────────────
  porao: {
    ato: 10, quem: 'lia', h: 'medo', voz: 'baixinho',
    fala: 'Eles só se mexem quando ninguém tá olhando. Igual a minha sala na hora da prova.',
    opcoes: [
      op(215, 'Então não tira o olho deles.', 'Combinado. Eu pisco o esquerdo e você pisca o direito.', { h: 'serio', hn: 'medo' }),
      op(216, 'Eles querem machucar a gente?', 'Não. Eles querem o que todo brinquedo quer. Só que com cara de filme de terror.', { h: 'triste', hn: 'medo' }),
      op(217, 'Vamos voltar.', 'A porta fechou, Papai Noel. E não fui eu.', { h: 'medo', hn: 'medo' }),
    ],
  },
  devolvidos: {
    ato: 10, quem: 'urso', h: 'triste', pisca: true,
    fala: 'Noel... você ainda lembra da gente?',
    opcoes: [
      op(218, 'Lembro. De cada um.', 'Você piscou. Mas foi gentil.', { h: 'fofa', hn: 'medo' }),
      op(219, 'Não lembrava. Desculpa.', 'Você desceu. Ninguém nunca desceu.', { h: 'fofa', hn: 'triste' }),
      op(220, 'Quem está mandando em vocês?', 'O Primeiro. Ele mora no fundo. Ele tem medo de abrir.', { h: 'medo', hn: 'serio' }),
    ],
  },
  primeiro: {
    ato: 10, quem: 'embrulho', h: 'sinistra', voz: 'caixa',
    fala: 'Boa noite, Noel. Você demorou. Uns mil e setecentos anos.',
    opcoes: [
      op(221, 'Solta os meus amigos!', 'Soltar? Eles estão perfeitos. Embrulhado, ninguém decepciona ninguém.', { h: 'orgulho', hn: 'bravo' }),
      op(222, 'Eu esqueci de você. Me desculpa.', 'Pra esquecer, você precisava ter lembrado uma vez.', { h: 'furiosa', hn: 'triste' }),
      op(223, 'Era você falando comigo no escuro.', 'Eu não tenho mãos, Noel. Você tem duas. Achei justo dividir.', { h: 'ironia', hn: 'chocada' }),
    ],
  },

  // ───────────── 12. A torre, quase meia-noite ─────────────
  final1: {
    ato: 10, quem: 'embrulho', eu: 'lia', h: 'sinistra', voz: 'caixa',
    fala: 'Olha só. A última pessoa do Polo sem embrulho. É pra presente?',
    opcoes: [
      op(224, 'Não, moço. É pra mim mesma.', 'Isso funciona com ele. Comigo, não.', { h: 'ironia', hn: 'orgulho' }),
      op(225, 'Por que você tá fazendo isso?', 'Embrulhado, todo mundo sorri pra você. É quando abre que a cara muda.', { h: 'triste', hn: 'medo' }),
      op(226, 'Você é menor do que eu imaginei.', 'Eu não sou pequeno! Eu sou profundo!', { h: 'furiosa', hn: 'ironia' }),
    ],
  },
  final2: {
    ato: 10, quem: 'embrulho', eu: 'lia', h: 'orgulho', voz: 'caixa',
    fala: 'Fechado, eu posso ser qualquer coisa. Um trem. Um cachorro. Um castelo.',
    opcoes: [
      op(227, 'E aberto?', 'Aberto, eu sou uma coisa só. E não é um castelo.', { h: 'triste', hn: 'pensando' }),
      op(228, 'Eu também tenho medo de não gostarem de mim.', 'Você? Mas você subiu isso tudo sozinha...', { h: 'surpresa', hn: 'triste' }),
      op(229, 'E se alguém gostar do que tem dentro?', 'Ninguém nunca gostou. Ele nem abriu. Só chacoalhou e adivinhou.', { h: 'triste', hn: 'fofa' }),
    ],
  },
  final3: {
    ato: 10, quem: 'embrulho', eu: 'lia', h: 'sinistra', voz: 'caixa', enigma: true,
    fala: 'Então adivinha, menina. O que tem aqui dentro?',
    opcoes: [
      op(230, 'Carvão?', 'Carvão, pelo menos, queima. Errou.', { h: 'sinistra', hn: 'pensando', certo: false }),
      op(231, 'Nada?', 'É o que todo mundo pensa. Errou.', { h: 'furiosa', hn: 'medo', certo: false }),
      op(232, 'Meia.', 'É... É meia! Pode rir! Pode devolver! Todo mundo devolve!', { h: 'medo', hn: 'surpresa', certo: true }),
    ],
  },
  final4: {
    ato: 10, quem: 'embrulho', eu: 'lia', h: 'bravo', voz: 'caixa',
    fala: 'Anda! Faz a cara! A cara que todo mundo faz!',
    opcoes: [
      op(233, 'MEIA?! Eu pedi meia! Faz dois Natais!', 'Você... pediu meia? De propósito?', { h: 'surpresa', hn: 'maravilhada', vn: 'Meia?! Eu pedi meia! Faz dois Natais!' }),
      op(234, 'O meu pé é muito gelado.', 'Gelado?... Gelado quanto?', { h: 'surpresa', hn: 'fofa' }),
      op(235, 'De que cor?', 'Vermelha... Ninguém nunca perguntou a cor.', { h: 'fofa', hn: 'maravilhada' }),
    ],
  },
  vazio: {
    ato: 10, quem: 'embrulho', eu: 'lia', h: 'triste', voz: 'aberta',
    fala: 'Pronto. Agora eu tô vazio. Agora eu não sou mais nada.',
    opcoes: [
      op(236, 'Você é uma CAIXA! É o melhor brinquedo que existe!', 'Melhor... que o que vem dentro?', { h: 'surpresa', hn: 'feliz', vn: 'Você é uma caixa! É o melhor brinquedo que existe!' }),
      op(237, 'Você pode ser uma nave. Um barco. Um castelo.', 'Aberto?... Aberto eu também posso ser qualquer coisa?', { h: 'maravilhada', hn: 'maravilhada' }),
      op(238, 'Quer ir morar na minha casa?', 'Eu nunca fui pra casa de ninguém... É pra viagem?', { h: 'fofa', hn: 'fofa' }),
    ],
  },
  laco_noel: {
    ato: 10, quem: 'noemia', eu: 'lia', h: 'fofa', enigma: true,
    fala: 'Só falta ele, meu bem. O que é que ele queria de verdade?',
    opcoes: [
      op(239, 'Biscoito?', 'Isso ele já falou. E piscou.', { h: 'ironia', hn: 'pensando', certo: false }),
      op(240, 'Férias?', 'O laço deu risada. Mas não abriu.', { h: 'surpresa', hn: 'pensando', certo: false }),
      op(241, 'Ninguém nunca perguntou. Papai Noel... o que você quer?', 'Olha só... O laço está chorando.', { h: 'fofa', hn: 'fofa', certo: true }),
    ],
  },

  // ───────────── 13. A mesa grande ─────────────
  mesa: {
    ato: 10, quem: 'janjao', h: 'medo', pisca: true,
    fala: 'Gente... eu preciso contar uma coisa. Eu não sou duende.',
    opcoes: [
      op(242, 'A gente sabe, Janjão.', 'Vocês sabiam?! Eu ando de sapato com guizo há vinte e oito anos!', { h: 'chocada', hn: 'fofa' }),
      op(243, 'NÃO?!', 'Nem o senhor sabia?... Ah. O senhor piscou.', { h: 'fofa', hn: 'chocada', vn: 'Não?! Não acredito!' }),
      op(244, 'Você é o duende mais comprido do mundo. E pronto.', 'Então eu posso ficar? Posso mesmo?... Ai. Bati no lustre.', { h: 'maravilhada', hn: 'feliz' }),
    ],
  },
  carona: {
    ato: 10, quem: 'cleide', h: 'desconfiada',
    fala: 'Chefe... por que o senhor tá com o meu arreio?',
    opcoes: [
      op(245, 'Hoje você vai sentada. Quem puxa sou eu.', 'Eu?... No banco?... Com almofada?! Mãe! Olha isso!', { h: 'maravilhada', hn: 'feliz' }),
      op(246, 'A sua mãe me contou do trenozinho.', 'Mãe!... Obrigada, mãe.', { h: 'fofa', hn: 'fofa' }),
      op(247, 'Segura a rédea e não ri.', 'Eia, Papai Noel! Eu esperei a vida inteira pra falar isso!', { h: 'feliz', hn: 'serio' }),
    ],
  },
  ultimo: {
    ato: 10, quem: 'lia', h: 'fofa',
    fala: 'Papai Noel, qual foi o melhor presente que você já ganhou?',
    opcoes: [
      op(248, 'Um pé gelado no pescoço.', 'Ano que vem eu trago os dois!', { h: 'feliz', hn: 'ironia' }),
      op(249, 'Mil e setecentos bilhetes.', 'E você leu todos até o fim. Eu conferi.', { h: 'orgulho', hn: 'fofa' }),
      op(250, 'Alguém que perguntou.', 'Que brega!... Eu gostei.', { h: 'fofa', hn: 'fofa' }),
    ],
  },
};

// Falas soltas da temporada 2: [quem, texto, {v: texto falado, voz: tratamento, h: humor}]
export const FALAS2 = {
  // 1. o voo
  p1_abre:    ['noel', 'Pronto! Última chaminé do ano! Falta só uma cartinha. E esta eu vou ler até o fim!', { h: 'feliz' }],
  p1_carta:   ['lia', 'Querido Papai Noel, aqui é a Lia. Agora eu tenho 8 anos. Este ano eu não quero presente. Eu quero conhecer a sua casa.', { v: 'Querido Papai Noel, aqui é a Lia. Agora eu tenho oito anos. Este ano eu não quero presente. Eu quero conhecer a sua casa.', voz: 'bilhete' }],
  p1_carta2:  ['lia', 'Minha mãe assinou a autorização. Ela achou fofo.', { voz: 'bilhete' }],
  p1_ps:      ['lia', 'P.S.: não adianta falar não. Eu já tô no saco.', { v: 'Pê ésse: não adianta falar não. Eu já tô no saco.', voz: 'bilhete' }],
  p1_leu:     ['noel', 'Que graça! Já tô no saco... No saco?', { h: 'chocada' }],
  p1_espirro: ['lia', 'Atchim! Saúde, Lia. Obrigada!', { h: 'feliz' }],
  p1_voo:     ['lia', 'Eu posso dirigir?', { h: 'maravilhada' }],
  p1_voo2:    ['cleide', 'Ninguém dirige! Eu não sou carro!', { h: 'bravo' }],
  p1_argola:  ['cleide', 'Passa por dentro das argolas de luz, chefe! Dá sorte e dá ponto!', { h: 'feliz' }],
  p1_baleia:  ['lia', 'Uma baleia! Oi, baleia!... Ela me cuspiu!', { h: 'maravilhada' }],
  p1_ice:     ['cleide', 'Iceberg! Esse aí tem ficha na polícia, hein! Já afundou até navio!', { h: 'medo' }],
  p1_aurora:  ['lia', 'O céu tá derretendo colorido!', { h: 'maravilhada' }],
  p1_bate1:   ['lia', 'De novo! De novo!', { h: 'feliz' }],
  p1_bate2:   ['cleide', 'Olha por onde anda, chefe! Gelo não tem airbag!', { h: 'bravo', v: 'Olha por onde anda, chefe! Gelo não tem érbégui!' }],
  p1_bate3:   ['lia', 'Quem foi que te deu carteira de trenó?', { h: 'ironia' }],
  p1_pensa:   ['lia', 'Tá bom. Pensa aí. Depois eu pergunto de novo.', { h: 'orgulho' }],
  p1_chega:   ['cleide', 'Polo Norte à vista! Ih... O Firmino tá na pista. Com a prancheta.', { h: 'medo' }],
  p1_multa1:  ['lia', 'Por que a Cleide tá com cara de quem vai levar multa?', { h: 'pensando' }],
  p1_multa2:  ['noel', 'Criança é proibida no Polo. Se alguém perguntar, você é um saco de batata.', { h: 'medo' }],
  p1_multa3:  ['lia', 'Batata não tem maria-chiquinha. Mas eu me esforço.', { h: 'orgulho' }],

  // 2. a alfândega
  p2_freia:   ['firmino', 'Freia! Freia! Freia!... Ufa. Dois centímetros do meu nariz. Passou na vistoria.', { h: 'chocada' }],
  p2_abre:    ['firmino', 'Eu vou abrir esse saco em nome da lei!', { h: 'bravo' }],
  p2_oi:      ['lia', 'Oi. Eu sou... um duende. Duende eu sou.', { h: 'medo' }],
  p2_regra:   ['firmino', 'E fica esperta, estagiária. Aqui não entra criança desde o Incidente.', { h: 'serio' }],
  p2_inc1:    ['lia', 'Que incidente?', { h: 'pensando' }],
  p2_inc2:    ['firmino', 'Ninguém. Fala. Do Incidente.', { h: 'sinistra' }],
  p2_cracha:  ['firmino', 'Toma o crachá. Se perder, paga. Se comer, paga dobrado.', { h: 'orgulho' }],
  p2_foto1:   ['firmino', 'Foto oficial! Ninguém sorri, que é documento!', { h: 'serio' }],
  p2_foto2:   ['firmino', 'A câmera fica com você. Estagiária registra tudo! Tudo!', { h: 'orgulho' }],
  p2_vai:     ['firmino', 'Liberados! E não pisa na faixa, que a tinta congelou!', { h: 'bravo' }],

  // 3. a vila
  p3_chama:   ['noemia', 'Noel! A ceia é às nove! Chama todo mundo, e limpa o pé antes de entrar!', { voz: 'corneta', h: 'feliz' }],
  p3_lista:   ['lia', 'Eu anoto! Carteiro, renas e oficina. Eu sou uma ótima estagiária.', { h: 'orgulho' }],
  p3_regra:   ['noel', 'É magia antiga: o que estiver embrulhado à meia-noite só abre no outro Natal.', { h: 'serio' }],
  p3_papel:   ['evaristo', 'Tira o seu papelzinho do amigo secreto. Mas só abre na mesa.', { h: 'neutro' }],
  p3_estranho:['evaristo', 'Que estranho... Eu contei nove papeizinhos. Agora tem dez.', { h: 'pensando' }],
  p3_treno:   ['cleusa', 'Quando era filhote, ela sentava no trenozinho e mandava o irmão puxar.', { h: 'fofa' }],
  p3_mae:     ['cleide', 'Mãe! Na frente do chefe, não!', { h: 'chocada' }],
  p3_sino1:   ['cleiton', 'Escuta e repete, chefe. Se errar, fala que é jazz.', { h: 'feliz' }],
  p3_sinoerra:['cleiton', 'Isso foi jazz. Vai de novo.', { h: 'ironia' }],
  p3_sino2:   ['cleiton', 'Aí, chefe! Mandou bem! Toma um guizo de lembrança. Esse faz barulho até dormindo.', { h: 'maravilhada' }],
  p3_jan:     ['janjao', 'A Pitica tá lá dentro. Ela não dorme desde quinta. Não faz movimento brusco.', { h: 'medo' }],
  p3_ai:      ['janjao', 'Ai!... Tô bem. É todo dia.', { h: 'triste' }],
  p3_boneco:  ['lia', 'Esse boneco de neve tá com cara de quem deve dinheiro.', { h: 'ironia' }],
  p3_lingua:  ['lia', 'Fafai Noel! A minha língua gudou no pofte!', { h: 'chocada' }],
  p3_lingua2: ['noel', 'Todo ano alguém faz isso. No ano passado, fui eu.', { h: 'cansado' }],
  p3_porta1:  ['lia', 'Porão. Não abrir. Sério. De verdade... Quem escreve assim tá escondendo alguma coisa.', { h: 'desconfiada' }],
  p3_porta2:  ['noel', 'É só onde eu guardo umas... coisas.', { h: 'medo' }],
  p3_porta3:  ['lia', 'Você piscou.', { h: 'desconfiada' }],
  p3_vulto1:  ['lia', 'Papai Noel... Tem alguém parado ali nas árvores. Com um saco.', { h: 'medo' }],
  p3_vulto2:  ['noel', 'Onde?... Não tem ninguém ali. Vamos entrar.', { h: 'medo' }],
  p3_pronto:  ['lia', 'Convites entregues! Agora a oficina! Eu posso mexer em tudo? Eu vou mexer em tudo.', { h: 'maravilhada' }],

  // 4. a oficina
  p4_demo1:   ['pitica', 'Observa! Janjão, bate nessa panela!', { h: 'maluca' }],
  p4_demo2:   ['maquina', 'É pra presente?', { voz: 'maquina' }],
  p4_demo3:   ['pitica', 'Dois segundos! E nem doeu! Doeu, Janjão?', { h: 'maravilhada' }],
  p4_demo4:   ['janjao', 'Mmmf. Mmmf mmmf.', { v: 'Um pouquinho. Mas tá quentinho aqui.', voz: 'abafado', h: 'triste' }],
  p4_demo5:   ['pitica', 'Ele falou que não! E embrulho normal é fácil: puxa o laço, e pronto!', { h: 'feliz' }],
  p4_monta1:  ['pitica', 'Estagiária! Monta um brinquedo aí, que eu quero ver talento!', { h: 'feliz' }],
  p4_monta2:  ['lia', 'Eu nasci pra isso.', { h: 'orgulho' }],
  p4_nunca:   ['pitica', 'Seiscentos anos fazendo brinquedo, e eu nunca vi uma criança brincar. Nem umazinha.', { h: 'triste' }],
  p4_quase1:  ['lia', 'Mas eu sou uma cri...', { h: 'feliz' }],
  p4_quase2:  ['noel', 'Cri... criatura muito ocupada! Vamos, estagiária!', { h: 'medo' }],
  p4_foto:    ['lia', 'Foto! Todo mundo fala xis! Menos a máquina!', { h: 'feliz' }],
  p4_vai:     ['pitica', 'Eu já vou pra ceia! Só falta apertar um parafuso! Ou tirar. Sei lá!', { h: 'maluca' }],

  // 5. a ceia
  p5_prato:   ['lia', 'Tem o meu nome no prato... Você sabia que eu vinha?', { h: 'maravilhada' }],
  p5_sabia:   ['noemia', 'Meu bem, eu leio as cartas antes dele. Alguém tem que ler até o fim.', { h: 'feliz' }],
  p5_pilha1:  ['lia', 'Por que tem uma montanha de presente fechado ali?', { h: 'surpresa' }],
  p5_pilha2:  ['noel', 'São da Noêmia. É meia. Todo ano é meia. Eu nem preciso abrir.', { h: 'orgulho' }],
  p5_tum:     ['lia', 'O chão fez tum.', { h: 'desconfiada' }],
  p5_tum2:    ['noemia', 'É o aquecedor. Ultimamente ele anda falando sozinho.', { h: 'pensando' }],
  p5_sono:    ['noel', 'Desculpa o bocejo. São quarenta e oito horas sem dormir.', { h: 'cansado' }],
  p5_foto:    ['lia', 'Foto da ceia! Aperta mais! Renas, cabeça pra dentro!', { h: 'feliz' }],
  p5_vez:     ['firmino', 'Agora é o senhor! Abre o seu papelzinho!', { h: 'feliz' }],
  p5_papel1:  ['noel', 'O meu amigo secreto é...', { h: 'pensando' }],
  p5_papel2:  ['lia', 'Não tem nome. Só tá escrito: eu tirei você.', { h: 'medo' }],
  p5_escuro:  ['firmino', 'Quem apagou a luz?! Isso é infração! Isso é infra...', { h: 'chocada', v: 'Quem apagou a luz?! Isso é infração! Isso é infra' }],
  p5_abafa:   ['firmino', 'Mmmf! Mmmf mmmf!', { v: 'Me tirem daqui! Eu sou o síndico!', voz: 'abafado', h: 'furiosa' }],
  p5_hein:    ['noel', 'Hã?... O que aconteceu? Eu só pisquei.', { h: 'cansado' }],
  p5_tag1:    ['lia', 'Tem uma etiqueta: só abre quem souber o que ele queria de verdade.', { h: 'pensando' }],
  p5_tag2:    ['cleusa', 'E se der meia-noite, minha filha, só no outro Natal.', { h: 'medo' }],
  p5_fio:     ['lia', 'Olha: um fio de lã vermelha. Isso é uma pista!', { h: 'desconfiada' }],
  p5_vanda:   ['pitica', 'A Embrulhatrix! Eu deixei ela ligada! Já volto!', { h: 'chocada' }],
  p5_junto:   ['noemia', 'Ninguém sai sozinho! Pitica!... Noel, vai atrás dela.', { h: 'serio' }],
  p5_vamos:   ['lia', 'Eu vou junto. Em filme, quem fica pra trás vira presente.', { h: 'serio' }],

  // 6. a oficina no escuro
  p6_entra:   ['lia', 'A porta trancou. E a máquina tá andando sozinha.', { voz: 'baixinho', h: 'medo' }],
  p6_m1:      ['maquina', 'É pra presente?', { voz: 'maquina' }],
  p6_m2:      ['maquina', 'Escutei você.', { voz: 'maquina' }],
  p6_m3:      ['maquina', 'Com laço, ou sem laço?', { voz: 'maquina' }],
  p6_m4:      ['maquina', 'Embrulhando. Obrigada pela preferência.', { voz: 'maquina' }],
  p6_m5:      ['maquina', 'Próximo da fila.', { voz: 'maquina' }],
  p6_bolha:   ['lia', 'Plástico bolha no chão! Não pisa! Eu sei que dá vontade, mas não pisa!', { voz: 'baixinho', h: 'medo' }],
  p6_perto:   ['lia', 'Ela tá vindo. Para. Para!', { voz: 'baixinho', h: 'medo' }],
  p6_joga:    ['lia', 'Joga o brinquedo! Ele faz barulho por nós dois!', { voz: 'baixinho', h: 'medo' }],
  p6_a1:      ['lia', 'Uma! Faltam duas.', { voz: 'baixinho', h: 'feliz' }],
  p6_a2:      ['lia', 'Duas! Eu tô suando no gelo!', { voz: 'baixinho', h: 'medo' }],
  p6_a3:      ['lia', 'Três! A esteira ligou! Corre!', { h: 'chocada' }],
  p6_pegou1:  ['lia', 'Eu te desembrulhei com o dente. Não conta pra minha dentista.', { h: 'orgulho' }],
  p6_pegou2:  ['lia', 'De novo?! Você fica bem de laço, mas a gente tá com pressa!', { h: 'bravo' }],
  p6_fim:     ['lia', 'Ela se embrulhou sozinha. Coitada... Ficou até bonita.', { h: 'surpresa' }],
  p6_tomada:  ['lia', 'Papai Noel... Ela tá fora da tomada.', { h: 'medo' }],
  p6_brinca:  ['lia', 'Vrum! Cuidado, planeta Terra! Ele veio... pra dançar!', { h: 'feliz' }],
  p6_viu:     ['pitica', 'Uma criança! Brincando! Com o meu brinquedo! Isso é melhor que dormir!', { h: 'maravilhada' }],
  p6_dente:   ['lia', 'Pista nova: fita mordida. Quem é que morde fita?', { h: 'pensando' }],
  p6_fica:    ['pitica', 'Eu vou avisar a Noêmia! E nunca mais aperto parafuso nenhum!', { h: 'medo' }],

  // 7. o correio
  p7_acorda1: ['lia', 'Papai Noel! Eu fui fazer xixi, e você dormiu em pé no meio da neve!', { h: 'bravo' }],
  p7_acorda2: ['noel', 'Eu? Eu só... pisquei devagar.', { h: 'cansado' }],
  p7_acorda3: ['lia', 'Por dez minutos? E de onde veio essa fita na sua barba?', { h: 'desconfiada' }],
  p7_entra:   ['lia', 'Evaristo?... Ih. O Evaristo virou encomenda.', { h: 'chocada' }],
  p7_s1:      ['menino', 'Lê a minha...', { voz: 'segredo' }],
  p7_s2:      ['menina', 'Você leu até o fim?', { voz: 'segredo' }],
  p7_s3:      ['menino', 'Eu ainda tô esperando...', { voz: 'segredo' }],
  p7_acha:    ['lia', 'Duende também escreveu carta quando era pequeno. Vamos achar a do Firmino!', { voz: 'baixinho', h: 'pensando' }],
  p7_anda:    ['lia', 'Papai Noel... As estantes mudaram de lugar.', { voz: 'baixinho', h: 'medo' }],
  p7_c_firmino:['firmininho', 'Querido Papai Noel, meu nome é Firmino e eu tenho 5 anos. Todo mundo acha que eu sou bravo. É que ninguém me pega no colo.', { v: 'Querido Papai Noel, meu nome é Firmino e eu tenho cinco anos. Todo mundo acha que eu sou bravo. É que ninguém me pega no colo.', voz: 'bilhete' }],
  p7_c_joao:  ['joaozinho', 'Querido Papai Noel, meu nome é João, de Uberlândia. Eu sou o mais alto da sala. Eu queria um lugar onde eu não ficasse sobrando.', { voz: 'bilhete' }],
  p7_c_reg:   ['lia', 'Livro de devoluções. Número um: devolvido fechado. Motivo... Ih, morderam o motivo.', { h: 'desconfiada' }],
  p7_colo:    ['firmino', 'Me larga! Que absurdo!... Cinco minutos. E ninguém viu nada.', { h: 'fofa' }],
  p7_teste:   ['firmino', 'Eu vi, no escuro! Uma barba branca! E ele cantarolava! Desafinado!', { h: 'medo' }],
  p7_barba:   ['lia', 'Barba branca... É o Embrulhador da lenda!', { h: 'chocada' }],
  p7_carta:   ['evaristo', 'Uma carta... Pra mim?... Tem até P.S.!', { v: 'Uma carta... Pra mim?... Tem até pê ésse!', h: 'maravilhada' }],
  p7_velho:   ['evaristo', 'Barba branca? Só pode ser ele. O Velho do Saco. Ele mora na floresta.', { h: 'medo' }],
  p7_irmao:   ['noel', 'O nome dele é Saturnino. A gente brigou, e ninguém nunca mais convidou ele pra nada.', { h: 'triste' }],
  p7_vamos:   ['lia', 'Então ele tem um motivo. Pega o casaco, Papai Noel!', { h: 'serio' }],

  // 8. a nevasca
  p8_guizo:   ['cleide', 'Segue o meu guizo, chefe! Eu não enxergo nada, mas faço barulho!', { h: 'medo' }],
  p8_frio:    ['lia', 'Que frio! Fica perto dos lampiões!', { h: 'medo' }],
  p8_meia1:   ['lia', 'Por que tem uma meia pendurada naquela árvore?', { h: 'desconfiada' }],
  p8_meia2:   ['lia', 'Por que tem muita meia pendurada nas árvores?', { h: 'medo' }],
  p8_vulto:   ['lia', 'Ele tava ali! Agora não tá mais.', { h: 'medo' }],
  p8_congela: ['lia', 'Papai Noel, você virou picolé! Volta pro lampião!', { h: 'chocada' }],
  p8_casa:    ['lia', 'Uma casinha... A porta abriu sozinha. Claro que abriu.', { h: 'medo' }],
  p8_dentro:  ['saturnino', 'As pessoas viram o saco e inventaram o resto. Ninguém nunca perguntou o que tinha dentro.', { h: 'triste' }],
  p8_janela:  ['saturnino', 'Todo Natal eu vou até a janela de vocês. Só pra ver a mesa.', { h: 'triste' }],
  p8_cadeira: ['lia', 'Eu também já jantei olhando pra cadeira vazia.', { h: 'triste' }],
  p8_viu1:    ['saturnino', 'Hoje eu vi quem embrulhou o baixinho. Tinha barba. E tava de olho fechado.', { h: 'medo' }],
  p8_viu2:    ['lia', 'E a roupa? Como era a roupa?', { h: 'serio' }],
  p8_viu3:    ['saturnino', 'Um pijama vermelho.', { h: 'medo' }],
  p8_la:      ['saturnino', 'Esse fio... Eu conheço todas as meias do mundo. Esse é o mais velho que eu já vi.', { h: 'surpresa' }],
  p8_plano:   ['lia', 'Tá decidido. Hoje você vai dormir, e eu vou ficar de guarda.', { h: 'serio' }],
  p8_vem:     ['saturnino', 'Eu posso levar o meu saco?', { h: 'fofa' }],
  p8_vem2:    ['noel', 'Pode, meu irmão. Pode levar tudo.', { h: 'fofa' }],

  // 9. de guarda
  p9_cama:    ['lia', 'Guizo no pé. Se você levantar, eu escuto.', { h: 'orgulho' }],
  p9_dorme:   ['noel', 'Eu nunca vou conseguir dormir com esse negócio no...', { h: 'cansado' }],
  p9_v1:      ['voz', 'Noel... Acorda, não. Só levanta.', { voz: 'cano' }],
  p9_v2:      ['voz', 'Tem gente aberta.', { voz: 'cano' }],
  p9_levanta: ['lia', 'Ele tá de olho fechado. É ele... É ele! Eu vou seguir.', { voz: 'baixinho', h: 'medo' }],
  p9_r1:      ['dormindo', 'Próximo... É pra presente?...', { voz: 'dormindo' }],
  p9_r2:      ['dormindo', 'Papel... fita... laço...', { voz: 'dormindo' }],
  p9_r3:      ['dormindo', 'Quem foi bonzinho... fica parado...', { voz: 'dormindo' }],
  p9_r4:      ['dormindo', 'Eu ouvi... um ratinho...', { voz: 'dormindo' }],
  p9_brinq:   ['lia', 'Não pisa no patinho. Não pisa no patinho.', { voz: 'baixinho', h: 'medo' }],
  p9_noemia1: ['noemia', 'Meu velho... Você tá descalço. Vai pegar um resfriado.', { h: 'fofa' }],
  p9_noemia2: ['noemia', 'Noel?... Noel!', { h: 'chocada' }],
  p9_nao:     ['lia', 'Não!... A Noêmia!', { h: 'chocada' }],
  p9_v3:      ['voz', 'Bom menino. Agora falta a criança.', { voz: 'cano' }],
  p9_corre:   ['lia', 'A criança sou eu!', { h: 'chocada' }],
  p9_pe1:     ['lia', 'Desculpa, Papai Noel. É uma emergência.', { h: 'serio' }],
  p9_pe2:     ['noel', 'AAAI! QUE PÉ GELADO!', { v: 'Ai! Ai! Que pé gelado!', h: 'chocada' }],
  p9_viu1:    ['noel', 'Lia? Por que eu tô em pé? Por que tem fita na minha...', { h: 'chocada' }],
  p9_viu2:    ['noel', 'Noêmia... Fui eu. Fui eu o tempo todo.', { h: 'triste' }],

  // 10. os bilhetes
  p10_meia:   ['noel', 'É meia mesmo. Mas... tem um papelzinho dentro.', { h: 'surpresa' }],
  p10_b1:     ['noemia', 'Ano 312. Meu velho, a neve tá alta. Volta cedo. Eu fiz sopa.', { v: 'Ano trezentos e doze. Meu velho, a neve tá alta. Volta cedo. Eu fiz sopa.', voz: 'bilhete' }],
  p10_b2:     ['noemia', 'Ano 1500. Você esqueceu o nosso aniversário. Eu comi o bolo inteiro. Estava ótimo.', { v: 'Ano mil e quinhentos. Você esqueceu o nosso aniversário. Eu comi o bolo inteiro. Estava ótimo.', voz: 'bilhete' }],
  p10_b3:     ['noemia', 'Ano 1743. Se você abrir este, eu te dou um beijo. Eu estou na cozinha.', { v: 'Ano mil setecentos e quarenta e três. Se você abrir este, eu te dou um beijo. Eu estou na cozinha.', voz: 'bilhete' }],
  p10_b4:     ['noemia', 'Ano 1969. O homem pisou na Lua, e você nem viu: estava entregando uma bicicleta. Que orgulho.', { v: 'Ano mil novecentos e sessenta e nove. O homem pisou na Lua, e você nem viu: estava entregando uma bicicleta. Que orgulho.', voz: 'bilhete' }],
  p10_b5:     ['noemia', 'Este ano. Eu li a carta daquela menina. Eu ia pedir a mesma coisa.', { voz: 'bilhete' }],
  p10_que:    ['lia', 'A minha carta... Eu pedi alguém presente.', { h: 'fofa' }],
  p10_beijo:  ['noemia', 'Mil e setecentos anos. E você abriu tudo na mesma noite.', { h: 'fofa' }],
  p10_desc1:  ['noel', 'Desculpa a demora.', { h: 'triste' }],
  p10_desc2:  ['noemia', 'Trânsito, né?', { h: 'ironia' }],
  p10_desc3:  ['lia', 'Ele falou isso pra mim também!', { h: 'ironia' }],
  p10_la1:    ['noemia', 'Me mostra esse fio... Essa lã é minha. É do primeiro par que eu tricotei na vida.', { h: 'chocada' }],
  p10_la2:    ['noel', 'O do primeiro Natal... O presente que aquele menino devolveu. Sem abrir.', { h: 'chocada' }],
  p10_la3:    ['lia', 'O Incidente!', { h: 'chocada' }],
  p10_la4:    ['noel', 'Eu guardei ele no porão. E nunca mais desci.', { h: 'triste' }],
  p10_foto1:  ['lia', 'Espera. Um presente azul, de laço dourado?... Eu já vi ele. As fotos!', { h: 'pensando' }],
  p10_foto2:  ['lia', 'Ele tá em todas. Ele tava com a gente o tempo todo.', { h: 'medo' }],
  p10_desce:  ['noemia', 'Vai, meu velho. Agora você desce acordado.', { h: 'serio' }],

  // 11. o porão
  p11_desce:  ['lia', 'Porão dos devolvidos. Que lugar triste... e cheio de olho.', { voz: 'baixinho', h: 'medo' }],
  p11_boneca1:['boneca', 'Eu não pisco... Eu nunca pisco...', { voz: 'segredo' }],
  p11_urso1:  ['urso', 'Devolvido. Motivo: faltava um olho.', { h: 'triste' }],
  p11_mola1:  ['mola', 'BU!... Desculpa. Devolvido por causa disso.', { v: 'Bú!... Desculpa. Devolvido por causa disso.', h: 'triste' }],
  p11_quadro: ['lia', 'Tem três cartas aqui que ninguém atendeu. E se a gente juntar cada brinquedo com a carta certa?', { h: 'pensando' }],
  p11_c1:     ['menina', 'Eu tenho medo do escuro. Eu queria alguém que nunca fechasse o olho.', { voz: 'bilhete' }],
  p11_c2:     ['menino', 'Eu uso tampão no olho, e os outros riem. Eu queria um amigo igual a mim.', { voz: 'bilhete' }],
  p11_c3:     ['menina', 'Faz três semanas que eu tô com soluço. Eu queria muito levar um susto.', { voz: 'bilhete' }],
  p11_boneca2:['boneca', 'Alguém que precisa de mim acordada?... Eu sou ótima nisso!', { h: 'maravilhada' }],
  p11_urso2:  ['urso', 'Igual a mim?... Então a gente pode ser pirata. Os dois.', { h: 'fofa' }],
  p11_mola2:  ['mola', 'Soluço?! Eu curo soluço! BU! Viu?!', { v: 'Soluço?! Eu curo soluço! Bú! Viu?!', h: 'feliz' }],
  p11_errou:  ['lia', 'Não combinou. Lê a etiqueta dele de novo.', { h: 'pensando' }],
  p11_abre:   ['urso', 'Obrigado, Noel. A porta do fundo tá aberta. Cuidado com o que tá fechado.', { h: 'serio' }],
  p11_pega1:  ['embrulho', 'É pra presente?', { voz: 'caixa', h: 'sinistra' }],
  p11_pega2:  ['lia', 'Papai Noel! Papai Noel!', { h: 'chocada' }],
  p11_pega3:  ['embrulho', 'Falta a criança.', { voz: 'caixa', h: 'sinistra' }],
  p11_corre:  ['urso', 'Corre, menina! A gente segura ele!', { h: 'bravo' }],

  // 12. a torre
  p12_vila:   ['lia', 'Ele embrulhou tudo... As casas. As árvores. Todo mundo.', { h: 'chocada' }],
  p12_sat1:   ['saturnino', 'Eu ainda tô aqui. Ninguém lembrou de me embrulhar. Pela primeira vez, foi bom.', { h: 'fofa' }],
  p12_sat2:   ['saturnino', 'Ele subiu na torre. Leva o meu lampião, pequena. Faltam dez minutos.', { h: 'serio' }],
  p12_sobe:   ['lia', 'Respira, Lia. É só uma escada. Uma escada enorme, com um monstro em cima.', { h: 'serio' }],
  p12_oito:   ['mola', 'A gente segurou ele por oito segundos! Recorde!', { h: 'feliz' }],
  p12_t1:     ['boneca', 'Vai! Eu fico de olho! Eu sempre fico de olho!', { h: 'feliz' }],
  p12_t2:     ['urso', 'Por aqui, marujo! Cuidado com as caixas!', { h: 'bravo' }],
  p12_t3:     ['mola', 'Quer um impulso? BU!', { v: 'Quer um impulso? Bú!', h: 'maluca' }],
  p12_e1:     ['embrulho', 'Sobe, sobe... Eu guardei o papel mais bonito pra você.', { voz: 'caixa', h: 'sinistra' }],
  p12_e2:     ['embrulho', 'Cinco minutos, menina. Um ano passa rápido.', { voz: 'caixa', h: 'ironia' }],
  p12_e3:     ['embrulho', 'Por que você não desiste? Todo mundo desiste de mim.', { voz: 'caixa', h: 'triste' }],
  p12_cai1:   ['lia', 'Ai! Quem foi que ensinou caixa a rolar?', { h: 'bravo' }],
  p12_cai2:   ['lia', 'Ai! Eu vou contar pra Noêmia!', { h: 'bravo' }],
  p12_frio:   ['lia', 'Abrir dá um frio na barriga mesmo. Mas passa.', { h: 'fofa' }],
  p12_abre1:  ['embrulho', 'Abre devagar... Eu nunca fui aberto.', { voz: 'caixa', h: 'medo' }],
  p12_meia1:  ['lia', 'São vermelhas... São pequenininhas... Nossa. É quentinho!', { h: 'maravilhada' }],
  p12_meia2:  ['embrulho', 'Serviu?', { voz: 'aberta', h: 'medo' }],
  p12_meia3:  ['lia', 'Serviu.', { h: 'fofa' }],
  p12_ultima: ['firmino', 'Onze badaladas! Falta uma! Falta só uma!', { h: 'chocada' }],
  p12_noel1:  ['noel', 'Mil e setecentos anos... E ninguém nunca tinha perguntado.', { h: 'fofa' }],
  p12_noel2:  ['lia', 'E aí? O que você quer?', { h: 'feliz' }],
  p12_noel3:  ['noel', 'Ficar em casa. Com todo mundo na mesa... E um biscoito.', { h: 'fofa' }],
  p12_noel4:  ['lia', 'Agora você não piscou.', { h: 'orgulho' }],

  // 13. a mesa grande
  p13_mesa:   ['noemia', 'Puxa a cadeira, Saturnino. Ela tá guardada faz tempo.', { h: 'fofa' }],
  p13_sat:    ['saturnino', 'Tem... o meu nome no prato.', { h: 'maravilhada' }],
  p13_nave:   ['embrulho', 'Eu sou uma nave! Olha, gente! Eu sou uma nave!', { voz: 'aberta', h: 'maravilhada' }],
  p13_danca:  ['firmino', 'É proibido dançar em cima da mesa!... Janjão, me sobe!', { h: 'feliz' }],
  p13_puxa:   ['noel', 'Como é que... você faz isso... todo ano... Cleide?', { h: 'cansado' }],
  p13_puxa2:  ['cleide', 'Mais rápido, Papai Noel! O senhor tá pele e barba!', { h: 'feliz' }],
  p13_cleiton:['cleiton', 'Eu tô voando! Eu tô de olho fechado, mas eu tô voando!', { h: 'chocada' }],
  p13_seis:   ['lia', 'Seis e cinquenta e nove. Devolvida no prazo.', { h: 'orgulho' }],
  p13_noel:   ['noel', 'Feliz Natal, Lia.', { h: 'fofa' }],
  p13_fim:    ['lia', 'Feliz Natal, Papai Noel. Dessa vez, você leu até o fim.', { h: 'fofa' }],
  p13_mae1:   ['mae', 'Filha? Já tá acordada?... Que meia bonita é essa?', { h: 'surpresa' }],
  p13_lia1:   ['lia', 'É do primeiro Natal do mundo.', { h: 'fofa' }],
  p13_pai1:   ['pai', 'E essa caixa?', { h: 'pensando' }],
  p13_lia2:   ['lia', 'Não é caixa, pai. É uma nave.', { h: 'orgulho' }],
  p13_coelho: ['coelho', 'Alô, Noel? Aqui é o Coelho. A gente tem um problema. Os ovos... tão chocando.', { voz: 'telefone' }],
};
// em que pacote de voz cada capítulo mora
export const atoFala2 = (id) => { const n = +(/^p(\d+)_/.exec(id)?.[1] || 0); return n <= 3 ? 6 : n <= 5 ? 7 : n <= 7 ? 8 : n <= 10 ? 9 : 10; };

// Caderno da Lia: as pistas aparecem conforme ela descobre.
export const PISTAS = {
  papel:   { t: 'Papelzinho a mais', d: 'Eram nove no amigo secreto. Viraram dez. No do Papai Noel não tem nome: só “eu tirei você”.' },
  la:      { t: 'Fio de lã vermelha', d: 'Tava no chão, do lado do pacote do Firmino. É bem velho e bem fininho.' },
  fita:    { t: 'Fita mordida', d: 'A Pitica falou que essa fita foi cortada com dente. Dente grande.' },
  tomada:  { t: 'Máquina fora da tomada', d: 'A Embrulhatrix andava sozinha. Então alguém mexia nela.' },
  livro:   { t: 'Livro de devoluções', d: 'Número 1: devolvido FECHADO. O motivo foi mastigado.' },
  barba:   { t: 'Barba branca', d: 'O Firmino viu no escuro. E a pessoa cantarolava desafinado.' },
  pijama:  { t: 'Pijama vermelho', d: 'O Saturnino viu pela janela: barba, pijama vermelho e OLHO FECHADO.' },
  meiavelha:{ t: 'A lã mais velha do mundo', d: 'O Saturnino conhece todas as meias. Essa lã é a primeira de todas.' },
  cano:    { t: 'Voz no cano', d: 'Vem do porão. Ela manda, e o Papai Noel obedece dormindo.' },
  primeiro:{ t: 'O primeiro presente', d: 'Azul, laço dourado. Um menino devolveu sem abrir no primeiro Natal do mundo.' },
};
export const SUSPEITOS = [
  { id: 'maquina', nome: 'A Embrulhatrix', sai: 'fita', porque: 'não: tava fora da tomada' },
  { id: 'velho', nome: 'O Velho do Saco', entra: 'barba', sai: 'pijama', porque: 'não: ele só cuida de meia' },
  { id: 'noel', nome: 'O Papai Noel?!', entra: 'pijama', sai: 'cano', porque: 'só as mãos dele' },
  { id: 'azul', nome: 'O presente azul', entra: 'primeiro', porque: 'ELE TÁ EM TODAS AS FOTOS' },
];
