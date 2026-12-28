// Temporada 3, "Hotel Páscoa Assombrada": mais 150 diálogos, numerados de 251 a 400.
// Mesmo formato das outras temporadas. Sem `eu`, quem responde é o Papai Noel; com `eu: 'lia'`, é a Lia.

const op = (n, noel, r, extra = {}) => ({ n, noel, r, ...extra });

export const PERSONAGENS3 = {
  vera:      { nome: 'Dona Vera, a recepcionista', cor: '#7a5fa8' },
  vespera:   { nome: 'A Véspera',                  cor: '#5a4a9a' },
  abobora:   { nome: 'Dona Abóbora',               cor: '#d8701f' },
  cupido:    { nome: 'Cupido (aposentado)',        cor: '#d0507a' },
  saci:      { nome: 'Saci',                       cor: '#b3322e' },
  momo:      { nome: 'Rei Momo',                   cor: '#8a3fa8' },
  fogueira:  { nome: 'Seu Fogueira',               cor: '#c2551c' },
  coelho3:   { nome: 'O Coelho da Páscoa',         cor: '#c0689a' },
  trufa:     { nome: 'Trufa',                      cor: '#7a4a2a' },
  ocos:      { nome: '???',                        cor: '#4a2a1a' },
  elevador:  { nome: 'O elevador',                 cor: '#a8803a' },
  abril:     { nome: 'Número desconhecido',        cor: '#3f8f8a' },
};

export const NOS3 = {
  // ───────────── 1. A viagem ─────────────
  viagem: {
    ato: 11, quem: 'cleide', h: 'tedio',
    fala: 'Chefe, é abril. A gente não trabalha em abril.',
    opcoes: [
      op(251, 'É uma emergência de colega, Cleide.', 'No ano passado ele me deu um ovo de cenoura, chefe. De cenoura.', { h: 'bravo', hn: 'serio' }),
      op(252, 'Considere um passeio.', 'Passeio tem sol. Isso aqui tem raio.', { h: 'ironia', hn: 'feliz' }),
      op(253, 'Eu pago hora extra.', 'Em quê? O senhor me paga em alface há trezentos anos!', { h: 'chocada', hn: 'pensando' }),
    ],
  },
  dentro: {
    ato: 11, quem: 'lia', h: 'pensando',
    fala: 'Papai Noel, ovo de chocolate chocando... O que é que tem dentro?',
    opcoes: [
      op(254, 'Bombom, minha filha. Sempre foi bombom.', 'Bombom não quebra a casca sozinho.', { h: 'desconfiada', hn: 'feliz' }),
      op(255, 'Deve ser um pintinho.', 'De chocolate? Ele pia ou ele derrete?', { h: 'maravilhada', hn: 'pensando' }),
      op(256, 'Eu prefiro não saber.', 'Eu prefiro saber primeiro e correr depois.', { h: 'orgulho', hn: 'medo' }),
    ],
  },
  permissao: {
    ato: 11, quem: 'lia', h: 'feliz',
    fala: 'A mamãe assinou outra autorização. Dessa vez tem regra.',
    opcoes: [
      op(257, 'Quais são as regras?', 'Escovar o dente, dormir cedo e não ser embrulhada por ninguém.', { h: 'orgulho', hn: 'surpresa' }),
      op(258, 'E a hora de devolver?', 'Domingo de Páscoa, na hora do almoço. Se domingo chegar, né.', { h: 'pensando', hn: 'serio' }),
      op(259, 'Ela sabe para onde a gente vai?', 'Sabe que é hotel. Eu esqueci de falar do resto.', { h: 'fofa', hn: 'desconfiada' }),
    ],
  },

  // ───────────── 2. A recepção ─────────────
  checkin: {
    ato: 11, quem: 'vera', h: 'feliz',
    fala: 'Boa noite, e bem-vindos ao Hotel Feriado. Os senhores têm reserva?',
    opcoes: [
      op(260, 'O Coelho nos chamou. É urgente.', 'Aqui nada é urgente, senhor. Aqui a gente espera. É tão gostoso esperar.', { h: 'fofa', hn: 'serio' }),
      op(261, 'Não. Mas eu sou o Papai Noel.', 'Eu sei quem o senhor é. O senhor passa correndo por mim todo ano.', { h: 'ironia', hn: 'orgulho' }),
      op(262, 'Tem quarto com banheira?', 'Temos quarto com balde. É o mesmo conceito.', { h: 'orgulho', hn: 'feliz' }),
    ],
  },
  sumiu: {
    ato: 11, quem: 'vera', h: 'triste',
    fala: 'O Coelho? Que situação. Ele desceu para olhar os ovos e... não voltou.',
    livre: true,
    opcoes: [
      op(263, 'A senhora viu alguém ir atrás dele?', 'Daqui do balcão eu vejo tudo, senhor. E eu não vi ninguém sair de trás de lugar nenhum.', { h: 'serio', hn: 'desconfiada' }),
      op(264, 'Onde ele guardou os ovos?', 'Na cozinha, no escuro. Eu mesma mandei apagar a luz, para eles dormirem melhor.', { h: 'fofa', hn: 'pensando' }),
      op(265, 'A gente pode ligar para a polícia?', 'A tempestade derrubou a linha. E a estrada. E o cachorro do vizinho, mas ele já levantou.', { h: 'pensando', hn: 'chocada' }),
    ],
  },
  relogio: {
    ato: 11, quem: 'vera', h: 'surpresa',
    fala: 'Ah, o senhor reparou no relógio. Ele é um pouquinho teimoso.',
    opcoes: [
      op(266, 'Ele está atrasado.', 'Ou será que é o resto do mundo que está com pressa?', { h: 'ironia', hn: 'desconfiada' }),
      op(267, 'Quer que eu conserte?', 'Não! ... Quer dizer. Não precisa se incomodar.', { h: 'chocada', hn: 'feliz' }),
      op(268, 'Que horas são, de verdade?', 'É de noite, meu senhor. É só isso que importa: ainda é de noite.', { h: 'fofa', hn: 'pensando' }),
    ],
  },
  ouvido: {
    ato: 11, quem: 'lia', h: 'chocada',
    fala: 'Papai Noel! Uma orelha! Mordida!',
    opcoes: [
      op(269, 'Calma. É de chocolate.', 'Pior ainda! Alguém comeu e nem terminou! Quem é que não termina chocolate?', { h: 'chocada', hn: 'medo' }),
      op(270, 'Não encosta. É uma pista.', 'Uma lambidinha não estraga pista.', { h: 'fofa', hn: 'serio' }),
      op(271, 'Isso tem marca de dente.', 'Um monte de dentinho pequenininho. Igual serra.', { h: 'medo', hn: 'pensando' }),
    ],
  },
  chave: {
    ato: 11, quem: 'vera', h: 'feliz',
    fala: 'Quarto treze, com vista para a parede. Café da manhã às sete. Se tiver manhã.',
    opcoes: [
      op(272, 'Como assim, se tiver manhã?', 'Modo de falar, senhor. A gente fala cada coisa atrás de um balcão.', { h: 'surpresa', hn: 'chocada' }),
      op(273, 'Não tem outro quarto? Treze dá azar.', 'Tem o catorze. Mas é o Saci que está lá, e ele levou a porta.', { h: 'pensando', hn: 'medo' }),
      op(274, 'E a senhora, não dorme?', 'Dormir? E perder a melhor parte da noite?', { h: 'maravilhada', hn: 'fofa' }),
    ],
  },

  // ───────────── 3. Os hóspedes ─────────────
  abobora1: {
    ato: 11, quem: 'abobora', h: 'bravo',
    fala: 'Se veio pedir doce, errou de mês. Se veio dar chocolate, errou de bruxa.',
    livre: true,
    opcoes: [
      op(275, 'A senhora não gosta de chocolate?', 'Odeio! Gruda no meu dente. E eu só tenho um!', { h: 'bravo', hn: 'surpresa' }),
      op(276, 'Onde a senhora estava quando o Coelho sumiu?', 'No meu quarto, lendo receita. Sopa de abóbora. É canibalismo, eu sei, mas é uma delícia.', { h: 'orgulho', hn: 'desconfiada' }),
      op(277, 'A senhora e o Coelho são amigos?', 'Ele me chamou de sobremesa em mil novecentos e oitenta e dois. Eu não esqueço.', { h: 'furiosa', hn: 'pensando' }),
    ],
  },
  cupido1: {
    ato: 11, quem: 'cupido', h: 'feliz',
    fala: 'Boa noite, minha senhora! Que barba linda a sua.',
    livre: true,
    opcoes: [
      op(278, 'Eu sou o Papai Noel.', 'Claro que é. E eu sou o Cupido. Todo mundo é alguém hoje em dia.', { h: 'ironia', hn: 'cansado' }),
      op(279, 'O senhor ainda flecha gente?', 'Parei. Na última vez eu juntei um dentista com uma máquina de lavar. Estão casados até hoje.', { h: 'orgulho', hn: 'surpresa' }),
      op(280, 'O senhor viu alguma coisa estranha?', 'Meu filho, sem os óculos eu vejo tudo estranho. Com os óculos também.', { h: 'pensando', hn: 'serio' }),
    ],
  },
  saci1: {
    ato: 11, quem: 'saci', h: 'ironia',
    fala: 'Fui eu.',
    livre: true,
    opcoes: [
      op(281, 'Foi você o quê?', 'Sei lá! Sempre dizem que fui eu. Eu já respondo antes, que economiza tempo.', { h: 'feliz', hn: 'chocada' }),
      op(282, 'Você troca as chaves dos quartos?', 'Troco! Chave parada enferruja. Eu presto um serviço.', { h: 'orgulho', hn: 'bravo' }),
      op(283, 'Você entrou na cozinha?', 'Entrei, pulei, saí. Mas quem tava lá dentro andava de dois pés. Eu ouvi: tique, taque.', { h: 'serio', hn: 'desconfiada' }),
    ],
  },
  momo1: {
    ato: 11, quem: 'momo', h: 'maluca',
    fala: 'Alegria, meu povo! O Coelho sumiu, mas a festa continua!',
    livre: true,
    opcoes: [
      op(284, 'O senhor não está preocupado?', 'Estou morrendo de medo! É por isso que eu não paro de dançar!', { h: 'medo', hn: 'surpresa' }),
      op(285, 'Dá para parar com esses guizos?', 'Eles são costurados na roupa. E a roupa é costurada em mim. Longa história.', { h: 'orgulho', hn: 'cansado' }),
      op(286, 'O senhor brigou com o Coelho?', 'Ele diz que o Carnaval só existe porque a Páscoa manda. É verdade. Mas não se fala isso para um rei!', { h: 'bravo', hn: 'pensando' }),
    ],
  },
  fogueira1: {
    ato: 11, quem: 'fogueira', h: 'desconfiada',
    fala: 'Eu não esquentei ovo nenhum. Quem falou de ovo? Ninguém falou de ovo.',
    livre: true,
    opcoes: [
      op(287, 'O senhor acabou de soltar uma faísca.', 'É gastrite.', { h: 'medo', hn: 'desconfiada' }),
      op(288, 'Ovo precisa de calor para chocar, não precisa?', 'Precisa de calorzinho. Eu não sei fazer calorzinho. Eu só sei fazer calorzão!', { h: 'chocada', hn: 'pensando' }),
      op(289, 'O que o senhor está escondendo?', 'Tá bom! Eu... eu gosto de quentão com marshmallow. Pronto. Falei. A roça não pode saber.', { h: 'triste', hn: 'serio' }),
    ],
  },
  vera1: {
    ato: 11, quem: 'vera', h: 'fofa',
    fala: 'E então? Os hóspedes trataram bem o senhor?',
    opcoes: [
      op(290, 'Todos parecem culpados.', 'Todos têm um dia no calendário, senhor. Quem tem um dia só faz tudo para ele brilhar.', { h: 'pensando', hn: 'cansado' }),
      op(291, 'E a senhora? Qual é o seu feriado?', 'O meu? Ah... Eu só cuido da recepção.', { h: 'triste', hn: 'desconfiada' }),
      op(292, 'Eu vou olhar a cozinha.', 'Vá sem pressa. Os ovos estão tão quentinhos. Seria uma pena acordar.', { h: 'feliz', hn: 'serio' }),
    ],
  },

  // ───────────── 4. A cozinha ─────────────
  plano3: {
    ato: 12, quem: 'lia', h: 'medo', voz: 'baixinho',
    fala: 'Tá ouvindo? Crec... crec... Vem dos ovos.',
    opcoes: [
      op(293, 'Fica atrás de mim.', 'Você é largo. Eu não vejo nada atrás de você.', { h: 'desconfiada', hn: 'serio' }),
      op(294, 'Deve ser a geladeira.', 'A geladeira tá ali. O crec tá aqui.', { h: 'medo', hn: 'feliz' }),
      op(295, 'Vamos contar os ovos.', 'Doze lugares... onze ovos... e uma casca vazia.', { h: 'chocada', hn: 'pensando' }),
    ],
  },
  regra3: {
    ato: 12, quem: 'lia', h: 'chocada',
    fala: 'Papai Noel... aquele coelho tava mais longe. Eu tenho certeza.',
    opcoes: [
      op(296, 'É só uma estátua de chocolate.', 'Então pisca. Pisca e olha de novo.', { h: 'medo', hn: 'feliz' }),
      op(297, 'Não tira o olho dele.', 'E quem olha o outro?', { h: 'chocada', hn: 'serio' }),
      op(298, 'Corre!', 'Correr pra onde? A porta fica atrás dele!', { h: 'chocada', hn: 'medo' }),
    ],
  },
  apagou: {
    ato: 12, quem: 'fogueira', h: 'medo',
    fala: 'Eu vi a luz se mexendo! O que era aquilo? Era bicho? Era fiscal?',
    livre: true,
    opcoes: [
      op(299, 'Eram coelhos de chocolate. Andando.', 'Ocos? Coelho oco é o pior que tem. Coelho oco tem fome!', { h: 'medo', hn: 'medo' }),
      op(300, 'Encoste a mão neste ovo, por favor.', 'Aaai, derreteu! Viu? Se fosse eu, isso aqui era calda!', { h: 'chocada', hn: 'pensando' }),
      op(301, 'O ninho estava forrado de lã.', 'Lã? Eu não chego perto de lã desde o incêndio do suéter.', { h: 'triste', hn: 'desconfiada' }),
    ],
  },

  // ───────────── 5. O quarto 13 ─────────────
  cama: {
    ato: 12, quem: 'lia', h: 'pensando',
    fala: 'Só tem uma cama. E tem um barulho embaixo dela.',
    opcoes: [
      op(302, 'Eu olho. Fica aí.', 'Se for monstro, pergunta o nome. É mais educado.', { h: 'fofa', hn: 'medo' }),
      op(303, 'Hotel velho faz barulho.', 'Hotel velho não faz psiu.', { h: 'desconfiada', hn: 'cansado' }),
      op(304, 'Olha você, que é menor.', 'Você tem mil e setecentos anos! Já viveu bastante!', { h: 'chocada', hn: 'medo' }),
    ],
  },
  saci2: {
    ato: 12, quem: 'saci', h: 'feliz',
    fala: 'Surpresa! Vim devolver a sua porta. Aliás, eu nem tinha levado ainda.',
    livre: true,
    opcoes: [
      op(305, 'O que você faz embaixo da cama?', 'Me escondo! Tem coelho sem recheio andando pelo corredor. E ele não pula. Coelho que não pula é errado.', { h: 'medo', hn: 'chocada' }),
      op(306, 'Você mexeu na chave da cozinha?', 'Todo dia. Mas naquela noite ela já não tava no gancho. Alguém pegou antes de mim. Eu fiquei até ofendido!', { h: 'bravo', hn: 'desconfiada' }),
      op(307, 'Tem algum quarto que você não conhece?', 'Tem um botão no elevador que não tem número. Ele tá sempre quente. Eu nunca apertei. Eu! Nunca!', { h: 'serio', hn: 'surpresa' }),
    ],
  },
  telefone3: {
    ato: 12, quem: 'vera', h: 'fofa', voz: 'telefone',
    fala: 'Serviço de quarto. Os senhores estão com sono? Não durmam ainda, por favor.',
    opcoes: [
      op(308, 'Por que a gente não pode dormir?', 'Porque quando a gente dorme, a noite passa. E depois ninguém devolve.', { h: 'triste', hn: 'desconfiada' }),
      op(309, 'A senhora pode mandar um leite?', 'Já está na porta, com dois biscoitos. Eu sei o que o senhor gosta. Eu sempre vejo.', { h: 'fofa', hn: 'feliz' }),
      op(310, 'Como a senhora sabia que era eu?', 'Eu conheço o jeito de cada um esperar, senhor Noel. O senhor espera cantarolando.', { h: 'feliz', hn: 'surpresa' }),
    ],
  },

  // ───────────── 6. O jantar ─────────────
  brinde: {
    ato: 12, quem: 'momo', h: 'maluca',
    fala: 'Um brinde! A quem? Ao culpado! Que ele se levante e dance!',
    opcoes: [
      op(311, 'Ninguém sai desta mesa sem falar.', 'Nem para ir ao banheiro? Majestade também tem bexiga!', { h: 'chocada', hn: 'serio' }),
      op(312, 'Isso é um jantar, não um julgamento.', 'Todo jantar de família é um julgamento, meu caro.', { h: 'ironia', hn: 'cansado' }),
      op(313, 'Saúde!', 'Saúde! Viram? Esse aqui sabe viver!', { h: 'feliz', hn: 'feliz' }),
    ],
  },
  jabobora: {
    ato: 12, quem: 'abobora', h: 'furiosa',
    fala: 'Eu acuso o Foguinho ali! Quem esquenta ovo é fogo!',
    opcoes: [
      op(314, 'E a senhora, não quer que a Páscoa acabe?', 'Quero que o chocolate acabe! A Páscoa pode ficar, desde que traga cenoura.', { h: 'bravo', hn: 'desconfiada' }),
      op(315, 'Alguém mordeu esta orelha. Abra a boca, por favor.', 'Aaah. Viu? Um dente só. Com isso eu não mordo, eu carimbo.', { h: 'orgulho', hn: 'pensando' }),
      op(316, 'A senhora tem prova?', 'Tenho raiva. É quase a mesma coisa.', { h: 'furiosa', hn: 'serio' }),
    ],
  },
  jcupido: {
    ato: 12, quem: 'cupido', h: 'serio',
    fala: 'Eu acuso aquele cavalheiro alto e calado ali no canto.',
    opcoes: [
      op(317, 'Aquilo é um cabideiro.', 'Então ele tem alguma coisa pendurada na consciência.', { h: 'orgulho', hn: 'cansado' }),
      op(318, 'Onde o senhor estava na hora do sumiço?', 'No salão, flechando um alvo. Pode ir ver. Errei todas, mas errei com testemunha.', { h: 'orgulho', hn: 'pensando' }),
      op(319, 'O senhor consegue achar a cozinha sozinho?', 'Meu filho, eu levei três dias para achar o hotel.', { h: 'triste', hn: 'desconfiada' }),
    ],
  },
  jfogueira: {
    ato: 12, quem: 'fogueira', h: 'bravo',
    fala: 'Eu acuso o Saci! Tudo que some nessa casa é ele!',
    opcoes: [
      op(320, 'O senhor viu o Saci com o Coelho?', 'Não vi! Mas eu também não vi que não era!', { h: 'bravo', hn: 'cansado' }),
      op(321, 'As pegadas na farinha eram de dois pés.', 'Dois? ... Então desculpa, Saci. Foi um a mais.', { h: 'triste', hn: 'serio' }),
      op(322, 'Cuidado, a toalha está pegando fogo.', 'Tá não! ... Tá sim. Ninguém se mexe!', { h: 'chocada', hn: 'medo' }),
    ],
  },
  jsaci: {
    ato: 12, quem: 'saci', h: 'ironia',
    fala: 'E eu acuso o Rei! Ninguém ri tanto assim de boca limpa!',
    opcoes: [
      op(323, 'Você ouviu guizo na cozinha?', 'Não. Ouvi passo, ouvi cantiga de ninar... Guizo, não. Ih. Então não foi ele.', { h: 'pensando', hn: 'desconfiada' }),
      op(324, 'Você só quer ver confusão.', 'Eu não quero ver. Eu quero participar!', { h: 'maluca', hn: 'cansado' }),
      op(325, 'Devolve o meu garfo.', 'Que garfo? Esse? Esse é o da Bruxa. O seu tá no lustre.', { h: 'feliz', hn: 'bravo' }),
    ],
  },
  sobremesa: {
    ato: 12, quem: 'vera', h: 'fofa',
    fala: 'A sobremesa, meus queridos. E pensar que o jantar já está quase acabando...',
    opcoes: [
      op(326, 'A senhora não senta com a gente?', 'Eu? Na mesa? Ninguém nunca... Não, não. Eu fico em pé. Eu sou a que vem antes.', { h: 'triste', hn: 'fofa' }),
      op(327, 'A senhora saiu do balcão!', 'Só um pouquinho. Ninguém repara quando eu ando. Nem o senhor reparou.', { h: 'ironia', hn: 'chocada' }),
      op(328, 'O que tem nesse prato coberto?', 'Surpresa. A surpresa é tão melhor antes de abrir, o senhor não acha?', { h: 'maravilhada', hn: 'medo' }),
    ],
  },

  // ───────────── 7. O corredor ─────────────
  elevador3: {
    ato: 13, quem: 'elevador', voz: 'corneta',
    fala: 'Boa noite. Este elevador está com defeito. Favor escolher um defeito.',
    opcoes: [
      op(329, 'Térreo, por favor.', 'O térreo mudou de andar. Ele pede desculpas.', { hn: 'serio' }),
      op(330, 'E esse botão sem número?', 'Que botão? Eu não tenho botão. O senhor não viu botão. Próximo andar: corredor.', { hn: 'desconfiada' }),
      op(331, 'Você também é suspeito?', 'Eu subo, eu desço. Quem nunca teve seus altos e baixos?', { hn: 'pensando' }),
    ],
  },
  voltas: {
    ato: 13, quem: 'lia', h: 'chocada',
    fala: 'A gente já passou por esse corredor. Duas vezes. Não, três.',
    opcoes: [
      op(332, 'Todo corredor de hotel é igual.', 'Igual, igual. Até a mancha do tapete tem a mesma cara de pato.', { h: 'desconfiada', hn: 'cansado' }),
      op(333, 'E se a gente procurar o que muda?', 'Jogo dos sete erros! Eu sou ótima nisso. Eu acho até nove.', { h: 'maravilhada', hn: 'pensando' }),
      op(334, 'Que horas são?', 'Onze e cinquenta e nove. Igual da outra vez... Papai Noel, por que nunca dá meia-noite?', { h: 'medo', hn: 'chocada' }),
    ],
  },
  passou: {
    ato: 13, quem: 'lia', h: 'pensando',
    fala: 'Repara: relógio parado, noite que não acaba, corredor que volta. Tá tudo combinado.',
    opcoes: [
      op(335, 'Quem ganha com uma noite sem fim?', 'Quem não quer que amanhã chegue. Tipo eu, em dia de prova.', { h: 'pensando', hn: 'serio' }),
      op(336, 'Pode ser só coincidência.', 'Você entra pela chaminé e acredita em coincidência?', { h: 'ironia', hn: 'feliz' }),
      op(337, 'Anota no caderno.', 'Já anotei. E desenhei você com cara de susto. Ficou igualzinho.', { h: 'orgulho', hn: 'cansado' }),
    ],
  },

  // ───────────── 8. O carrinho ─────────────
  carrinho: {
    ato: 13, quem: 'saci', h: 'maluca',
    fala: 'Sobe no carrinho de mala! Eu empurro! Eu tenho uma perna só, mas ela é ótima!',
    opcoes: [
      op(338, 'Isso tem freio?', 'Tem parede!', { h: 'maluca', hn: 'medo' }),
      op(339, 'Você tem carteira para dirigir isso?', 'Tenho várias! Uma é a sua, aliás.', { h: 'ironia', hn: 'chocada' }),
      op(340, 'Vai, vai, vai!', 'É assim que se fala! Segura o gorro, vovô!', { h: 'feliz', hn: 'medo' }),
    ],
  },
  freio: {
    ato: 13, quem: 'saci', h: 'feliz',
    fala: 'Chegamos! Todo mundo inteiro? Conta os braços, conta as pernas. A minha já tá certa.',
    opcoes: [
      op(341, 'Nunca mais eu entro nisso.', 'Todo mundo fala isso. Depois pede a volta.', { h: 'ironia', hn: 'cansado' }),
      op(342, 'Obrigado, Saci. Você salvou a gente.', 'Fala baixo! Se espalhar que eu ajudei, acaba a minha carreira.', { h: 'surpresa', hn: 'fofa' }),
      op(343, 'De novo!', 'Gostei de você, velho. Você é errado por dentro.', { h: 'maravilhada', hn: 'maravilhada' }),
    ],
  },

  // ───────────── 9. O baile ─────────────
  momo2: {
    ato: 13, quem: 'momo', h: 'orgulho',
    fala: 'Ninguém interroga um rei parado! Quer resposta? Dance!',
    opcoes: [
      op(344, 'Eu não danço desde mil quatrocentos e doze.', 'Está na hora! O quadril esquece, mas perdoa!', { h: 'maluca', hn: 'medo' }),
      op(345, 'A Lia dança por mim.', 'Os dois! Na folia não existe procuração!', { h: 'bravo', hn: 'feliz' }),
      op(346, 'Pode tocar a música, maestro.', 'Que coragem! Ou que falta de vergonha. No Carnaval é a mesma coisa.', { h: 'maravilhada', hn: 'orgulho' }),
    ],
  },
  momo3: {
    ato: 13, quem: 'momo', h: 'triste',
    fala: 'Pronto. Pergunte. Mas pergunte baixinho, que a tristeza está dormindo.',
    livre: true,
    opcoes: [
      op(347, 'O senhor consegue andar sem fazer barulho?', 'Nunca consegui. Na brincadeira de esconder eu perco há quinhentos anos.', { h: 'triste', hn: 'pensando' }),
      op(348, 'Por que o senhor tem medo de parar?', 'Porque na quarta-feira todo mundo varre a rua. E o confete, meu amigo, sou eu.', { h: 'triste', hn: 'fofa' }),
      op(349, 'Quem o senhor acha que foi?', 'Alguém que não faz barulho. Alguém que está sempre ali e ninguém cumprimenta.', { h: 'serio', hn: 'desconfiada' }),
    ],
  },
  cupido2: {
    ato: 13, quem: 'cupido', h: 'orgulho',
    fala: 'O meu alvo! Está vendo? Todas as flechas ali, em volta. É preciso talento para errar assim.',
    livre: true,
    opcoes: [
      op(350, 'Quantas flechas o senhor tinha?', 'Doze. E tem doze na parede. Pode contar. Eu não consigo.', { h: 'orgulho', hn: 'pensando' }),
      op(351, 'Quem estava com o senhor aqui?', 'A moça da recepção ligou. Pediu para eu contar uma história de amor bem comprida. Ela gosta das que demoram.', { h: 'fofa', hn: 'desconfiada' }),
      op(352, 'O senhor já se flechou sem querer?', 'Uma vez. Passei um mês apaixonado por um abajur. Ele me deu luz, viu?', { h: 'fofa', hn: 'surpresa' }),
    ],
  },
  abobora2: {
    ato: 13, quem: 'abobora', h: 'pensando',
    fala: 'Ei. Barbudo. Vem cá. Eu vi uma coisa, mas se contar que eu ajudei, eu viro o senhor num sapo.',
    livre: true,
    opcoes: [
      op(353, 'O que a senhora viu?', 'Um xale lilás, passando no corredor. Sem gente dentro. Ou com gente que ninguém nota.', { h: 'serio', hn: 'chocada' }),
      op(354, 'Por que a senhora não contou no jantar?', 'Porque todo mundo ali grita! Eu sou bruxa, mas eu sou tímida!', { h: 'triste', hn: 'surpresa' }),
      op(355, 'Que tipo de sapo?', 'Um sapo de barba. Ficaria até bonitinho.', { h: 'ironia', hn: 'medo' }),
    ],
  },

  // ───────────── 10. A piscina e a Toca ─────────────
  trufa1: {
    ato: 14, quem: 'trufa', eu: 'lia', h: 'medo',
    fala: 'Mamãe?',
    opcoes: [
      op(356, 'Eu? Eu tenho oito anos!', 'Mamãe pequena!', { h: 'maravilhada', hn: 'chocada' }),
      op(357, 'Você é um pintinho... de chocolate?', 'Eu sou eu! Você é você?', { h: 'feliz', hn: 'maravilhada' }),
      op(358, 'Você morde?', 'Só chocolate. Mas eu sou chocolate. É confuso.', { h: 'pensando', hn: 'medo' }),
    ],
  },
  trufa2: {
    ato: 14, quem: 'trufa', eu: 'lia', h: 'triste',
    fala: 'Os grandes lá fora têm medo. Eles tão com frio por dentro.',
    livre: true,
    opcoes: [
      op(359, 'Os coelhos ocos? Medo de quê?', 'De olho! Quando olham pra eles, eles congelam de vergonha.', { h: 'fofa', hn: 'surpresa' }),
      op(360, 'Então por que eles correm atrás da gente?', 'Porque vocês são quentinhos. Eles só queriam um abraço, mas não sabem pedir.', { h: 'triste', hn: 'chocada' }),
      op(361, 'Quem esquentou o seu ovo?', 'Uma voz. Ela cantava: ainda não, ainda não, dorme que ainda não.', { h: 'fofa', hn: 'pensando' }),
    ],
  },
  toca: {
    ato: 14, quem: 'lia', h: 'maravilhada',
    fala: 'A Toca do Coelho! Olha quanta tinta! Olha quanta cenoura! Olha... que bagunça.',
    opcoes: [
      op(362, 'Procura alguma coisa com data.', 'Achei a agenda. Hoje tá escrito: véspera. Amanhã tá escrito... véspera?', { h: 'chocada', hn: 'serio' }),
      op(363, 'Ele saiu daqui com pressa.', 'E deixou a cenoura pela metade. Isso é sequestro.', { h: 'medo', hn: 'pensando' }),
      op(364, 'Não mexe em nada.', 'Eu mexi em tudo já.', { h: 'fofa', hn: 'cansado' }),
    ],
  },
  ocos1: {
    ato: 14, quem: 'ocos', eu: 'lia', voz: 'caixa', h: 'sinistra',
    fala: 'Quen... ti... nho...',
    opcoes: [
      op(365, 'Pode vir. Eu tô de olho fechado.', 'Não... olha...? Não... ri...?', { h: 'medo', hn: 'medo' }),
      op(366, 'Vocês querem um abraço?', 'A... bra... ço...', { h: 'triste', hn: 'fofa' }),
      op(367, 'Eu também já tive medo de olharem pra mim.', 'Vo... cê... também...?', { h: 'triste', hn: 'triste' }),
    ],
  },

  // ───────────── 11. Quem foi? ─────────────
  reuniao: {
    ato: 14, quem: 'vera', h: 'surpresa',
    fala: 'Todos na recepção? A esta hora? Que gostoso. Parece que vai acontecer alguma coisa.',
    opcoes: [
      op(368, 'Vai. Eu vou dizer quem foi.', 'Ah... E se o senhor esperasse mais um pouquinho?', { h: 'medo', hn: 'serio' }),
      op(369, 'O seu crachá está sujo de chocolate.', 'Está? Ah. Deixa. Ninguém lê mesmo.', { h: 'triste', hn: 'desconfiada' }),
      op(370, 'A senhora também fica, por favor.', 'O senhor está me convidando para ficar? ... Ninguém nunca me convidou para ficar.', { h: 'surpresa', hn: 'fofa' }),
    ],
  },
  provas: {
    ato: 14, quem: 'lia', h: 'serio',
    fala: 'Tá na hora, detetive. Quer que eu leia as pistas mais uma vez?',
    livre: true,
    opcoes: [
      op(371, 'Fala das pistas da cozinha.', 'Pegada de dois pés, ninguém ouviu guizo, e o calor era fraquinho: não derreteu nada.', { h: 'pensando', hn: 'pensando' }),
      op(372, 'Fala das pistas do hotel.', 'Um fio de lã lilás, um relógio que não anda e o livro de hóspedes: o primeiro nome é só um V.', { h: 'serio', hn: 'serio' }),
      op(373, 'E o crachá?', 'V, E, mancha, R, A. Na mancha cabem duas letras. Eu medi com o dedo.', { h: 'desconfiada', hn: 'chocada' }),
    ],
  },
  motivo: {
    ato: 14, quem: 'vera', h: 'triste',
    fala: 'O senhor... reparou em mim?',
    opcoes: [
      op(374, 'Demorei. Me desculpe.', 'Mil e setecentos anos passando por mim. E hoje o senhor parou.', { h: 'fofa', hn: 'triste' }),
      op(375, 'Cadê o Coelho?', 'Está seguro. Está quentinho. Está... em ontem.', { h: 'serio', hn: 'serio' }),
      op(376, 'Quem é a senhora?', 'Eu sou a parte que todo mundo quer que acabe logo.', { h: 'triste', hn: 'fofa' }),
    ],
  },

  // ───────────── 12. O andar que não existe ─────────────
  andar: {
    ato: 15, quem: 'lia', h: 'maravilhada',
    fala: 'Olha! É uma sala cheia de noites! Cada porta é um dia antes de alguma coisa!',
    opcoes: [
      op(377, 'Véspera de Natal... Eu conheço esta.', 'Tem você ali! Você tá correndo. Você nem olha pro lado.', { h: 'pensando', hn: 'surpresa' }),
      op(378, 'E esta aqui, tão pequena?', 'É a véspera do meu aniversário! Eu não dormi nadinha. Foi tão legal!', { h: 'maravilhada', hn: 'fofa' }),
      op(379, 'Não abre nenhuma porta.', 'Só uma frestinha. É só espiar. Espiar é a melhor parte!', { h: 'fofa', hn: 'serio' }),
    ],
  },
  coelhoA: {
    ato: 15, quem: 'coelho3', h: 'feliz',
    fala: 'Noel! Até que enfim! Senta, tem chocolate quente. Eu tô preso há... que horas são?',
    livre: true,
    opcoes: [
      op(380, 'Você está bem?', 'Tô ótimo! Ela me trata melhor que a minha mãe. Mas toda porta que eu abro dá em ontem!', { h: 'pensando', hn: 'surpresa' }),
      op(381, 'Ela machucou você?', 'Me deu um xale, um caldinho e um quebra-cabeça de mil peças. Falta uma. Isso, sim, é maldade.', { h: 'triste', hn: 'fofa' }),
      op(382, 'Por que você não pediu para ela parar?', 'Pedi. Ela chorou. Eu sou coelho, Noel. Eu tenho o coração mole e a orelha grande.', { h: 'triste', hn: 'cansado' }),
    ],
  },
  vesp1: {
    ato: 15, quem: 'vespera', h: 'triste',
    fala: 'Todo mundo tem festa, vela, música. Eu só tenho gente olhando o relógio, esperando eu acabar.',
    opcoes: [
      op(383, 'Por isso a senhora parou o tempo?', 'Eu só queria uma noite. Uma noite que fosse minha. Aí eu gostei. E não consegui parar.', { h: 'triste', hn: 'fofa' }),
      op(384, 'Os ovos não aguentam mais esperar.', 'Eu sei! Eu cantei para eles. Eu falei ainda não, ainda não... E eles nasceram com medo.', { h: 'chocada', hn: 'serio' }),
      op(385, 'Meu povo espera por você o ano inteiro.', 'Esperam pelo dia seguinte, senhor Noel. Eu sou só o corredor.', { h: 'triste', hn: 'fofa' }),
    ],
  },
  vesp2: {
    ato: 15, quem: 'vespera', eu: 'lia', h: 'surpresa',
    fala: 'E você, menina? Você também só quer que eu passe?',
    opcoes: [
      op(386, 'Não! Você é a melhor parte!', 'Eu...? A melhor...?', { h: 'chocada', hn: 'maravilhada' }),
      op(387, 'É em você que dá o frio na barriga.', 'Aquele frio... é meu? Eu pensei que fosse medo de mim.', { h: 'surpresa', hn: 'fofa' }),
      op(388, 'No dia da festa eu brinco. Na véspera eu sonho.', 'Repete, por favor. Devagar. Ninguém nunca falou isso para mim.', { h: 'fofa', hn: 'feliz' }),
    ],
  },
  amanha: {
    ato: 15, quem: 'vespera', h: 'medo',
    fala: 'Se eu deixar amanhecer... eu acabo. O que eu faço, senhor Noel?',
    opcoes: [
      op(389, 'Deixa amanhecer. Ano que vem você volta, e a gente te espera acordado.', 'Me esperar... a mim? Ninguém nunca esperou a espera.', { h: 'maravilhada', hn: 'fofa', final: 'manha' }),
      op(390, 'Toca o relógio com a gente. Os três juntos.', 'Segura a minha mão, então. Eu nunca vi um amanhã de perto.', { h: 'fofa', hn: 'feliz', final: 'manha' }),
      op(391, 'Fica. A gente fica também. Para sempre.', 'Para sempre? ... Então sentem. Eu vou esquentar mais chocolate.', { h: 'sinistra', hn: 'dormindo', final: 'eterna' }),
    ],
  },

  // ───────────── 13. Amanhece ─────────────
  sol: {
    ato: 15, quem: 'coelho3', h: 'chocada',
    fala: 'Amanheceu! É domingo! E eu tenho dois bilhões de ovos para entregar e zero minutos!',
    opcoes: [
      op(392, 'Eu tenho um trenó e muita prática.', 'Você entrega em uma noite. Eu preciso para antes do almoço!', { h: 'medo', hn: 'orgulho' }),
      op(393, 'Chama os coelhos ocos. Eles são rápidos.', 'Eles? Mas eles são tão... Olha só. Eles estão fazendo fila!', { h: 'maravilhada', hn: 'feliz' }),
      op(394, 'Cleide! Hora extra!', 'Ela pode cobrar em cenoura? Eu tenho muita cenoura.', { h: 'feliz', hn: 'maravilhada' }),
    ],
  },
  tchau3: {
    ato: 15, quem: 'trufa', eu: 'lia', h: 'triste',
    fala: 'Mamãe pequena vai embora?',
    opcoes: [
      op(395, 'Vou. Mas eu volto na próxima véspera.', 'Eu espero. Eu sou bom de esperar. Eu nasci assim!', { h: 'feliz', hn: 'fofa' }),
      op(396, 'Você fica com o Coelho. Ele precisa de ajuda.', 'Eu sei pintar ovo! Eu já pintei a parede!', { h: 'orgulho', hn: 'feliz' }),
      op(397, 'Um abraço rápido, pra não derreter.', 'Derrete um pouquinho. Não faz mal.', { h: 'fofa', hn: 'triste' }),
    ],
  },
  volta3: {
    ato: 15, quem: 'lia', h: 'pensando',
    fala: 'Papai Noel... no Natal que vem, você para um pouquinho na véspera?',
    opcoes: [
      op(398, 'Paro. Cinco minutos inteiros.', 'Cinco é pouco. Dez, e com biscoito.', { h: 'feliz', hn: 'fofa' }),
      op(399, 'Com uma condição: você me lembra.', 'Eu mando uma carta. Com P.S.', { h: 'orgulho', hn: 'feliz', v: 'Eu mando uma carta. Com pê ésse.' }),
      op(400, 'Nós paramos juntos.', 'Combinado. A gente senta na chaminé e não faz nada. Nadinha.', { h: 'fofa', hn: 'fofa' }),
    ],
  },
};

// Falas fora das conversas: [quem, texto, {h, voz, v}]
export const FALAS3 = {
  // 1
  h1_telefone: ['coelho3', 'Noel, vem depressa! Hotel Feriado! Eu tranquei os ovos na cozinha, mas eles tão... Quem é você? Não! Ainda n...', { voz: 'telefone' }],
  h1_noel:     ['noel', 'A ligação caiu. No meio do não.', { h: 'serio' }],
  h1_voo:      ['cleide', 'Tempestade pela frente! Quem enjoar, enjoa pra fora!', { h: 'bravo' }],
  h1_hotel:    ['lia', 'Olha lá! Um hotel com uma janela acesa só!', { h: 'chocada' }],
  h1_bate1:    ['cleide', 'Isso era uma nuvem com recheio!', { h: 'bravo' }],
  h1_bate2:    ['noel', 'Desculpe, Cleide. Eu juro que desviei.', { h: 'medo' }],
  h1_bate3:    ['lia', 'De novo! Quer dizer... cuidado!', { h: 'feliz' }],
  h1_porta:    ['cleide', 'Eu espero na garagem. Hotel que pisca não é hotel, é aviso.', { h: 'desconfiada' }],
  // 2
  h2_entra:    ['lia', 'Que chique... e que cheiro de chocolate velho.', { h: 'maravilhada' }],
  h2_sino:     ['noel', 'Olá? Tem alguém aí?', { h: 'pensando' }],
  h2_susto:    ['vera', 'Sempre.', { h: 'fofa' }],
  h2_livro:    ['lia', 'O livro de hóspedes... O primeiro nome é só uma letra: V. Data de entrada: desde sempre.', { h: 'pensando' }],
  h2_quadro:   ['noel', 'Fotos de todas as festas. E em todas tem alguém no fundo, fora de foco.', { h: 'desconfiada' }],
  h2_elev:     ['noel', 'Este botão não tem número. E está quente.', { h: 'pensando' }],
  h2_relogio:  ['lia', 'O relógio faz tique, mas não faz taque.', { h: 'desconfiada' }],
  h2_trovao:   ['vera', 'Pronto. A ponte caiu. Agora ninguém precisa ir embora.', { h: 'feliz' }],
  // 3
  h3_missao:   ['lia', 'Cinco hóspedes, um Coelho sumido. Você pergunta, eu anoto e faço cara de desconfiada.', { h: 'orgulho' }],
  h3_abobora:  ['abobora', 'Tá olhando o quê? Nunca viu uma abóbora de chapéu?', { h: 'bravo' }],
  h3_fim:      ['lia', 'Todo mundo mentiu um pouquinho. Falta saber quem mentiu um poucão.', { h: 'desconfiada' }],
  // 4
  h4_entra:    ['lia', 'Cozinha. Escuro. Ovo. Eu não gosto de nenhuma dessas palavras juntas.', { voz: 'baixinho', h: 'medo' }],
  h4_farinha:  ['noel', 'Pegadas na farinha. Um pé, outro pé. Dois pés, bem pequenos.', { h: 'pensando' }],
  h4_ninho:    ['noel', 'O ninho está morno. Só morno. E forrado com lã lilás.', { h: 'desconfiada' }],
  h4_casca:    ['lia', 'A casca abriu de dentro pra fora.', { voz: 'baixinho', h: 'medo' }],
  h4_perto:    ['lia', 'Não pisca! Se você pisca, ele anda!', { h: 'chocada' }],
  h4_pegou1:   ['ocos', 'Quen... ti... nho...', { voz: 'caixa', h: 'sinistra' }],
  h4_pegou2:   ['noel', 'Chocolate até na barba. De novo.', { h: 'cansado' }],
  h4_chave:    ['noel', 'A chave da porta dos fundos! Agora é só chegar até ela.', { h: 'surpresa' }],
  h4_saiu:     ['lia', 'Fecha! Fecha! Fecha!', { h: 'chocada' }],
  // 5
  h5_entra:    ['lia', 'Quarto treze. A cama tem formato de coração e o travesseiro tem formato de tijolo.', { h: 'ironia' }],
  h5_ganchos:  ['saci', 'Eu baguncei as chaves e agora nem eu acho a minha. Me ajuda a pôr no lugar?', { h: 'triste' }],
  h5_certo:    ['saci', 'Tudo no lugar... Que horrível. Obrigado.', { h: 'fofa' }],
  h5_errou:    ['saci', 'Não, não. Lê o bilhete de novo, vovô.', { h: 'ironia' }],
  h5_sobra:    ['noel', 'Sobrou um gancho. Sem número. E a chave dele não está aqui.', { h: 'desconfiada' }],
  h5_leite:    ['lia', 'O leite tá na porta. Mas eu não ouvi ninguém chegar.', { h: 'medo' }],
  h5_dorme:    ['lia', 'Papai Noel... já é amanhã?', { voz: 'baixinho', h: 'cansado' }],
  h5_dorme2:   ['noel', 'Ainda não.', { voz: 'baixinho', h: 'serio' }],
  // 6
  h6_todos:    ['lia', 'Olha as mãos deles. Quem comeu chocolate escondido sempre lambe o dedo.', { voz: 'baixinho', h: 'desconfiada' }],
  h6_tampa:    ['momo', 'Abre logo! Eu não aguento suspense, eu sou de Carnaval!', { h: 'maluca' }],
  h6_vazio:    ['noel', 'É outro ovo. E está rachando.', { h: 'chocada' }],
  h6_crec:     ['ocos', 'Fo... me...', { voz: 'caixa', h: 'sinistra' }],
  h6_foge:     ['abobora', 'Corram! Cada um por si! E eu primeiro!', { h: 'chocada' }],
  h6_cade:     ['lia', 'Cadê a Dona Vera?', { h: 'desconfiada' }],
  // 7
  h7_regra1:   ['lia', 'Se tiver alguma coisa errada, a gente volta. Se tiver tudo igual, a gente segue.', { h: 'orgulho' }],
  h7_certo1:   ['lia', 'Isso! A plaquinha mudou!', { h: 'feliz' }],
  h7_certo2:   ['lia', 'Tá funcionando! Olho aberto!', { h: 'maravilhada' }],
  h7_errou:    ['lia', 'Ih... voltou tudo pro começo. A gente deixou passar alguma coisa.', { h: 'triste' }],
  h7_canto:    ['vespera', 'Ainda não... ainda não... dorme, que ainda não...', { voz: 'segredo' }],
  h7_sai:      ['noel', 'Uma porta nova. E atrás dela... muito barulho de casca.', { h: 'medo' }],
  // 8
  h8_ve:       ['lia', 'São muitos! São muitos!', { h: 'chocada' }],
  h8_pula:     ['saci', 'Mala na pista! Pula!', { h: 'maluca' }],
  h8_curva:    ['saci', 'Curva! Eu odeio curva!', { h: 'medo' }],
  h8_quase:    ['lia', 'Falta pouco! Tô vendo a porta do salão!', { h: 'feliz' }],
  h8_bate1:    ['noel', 'Ai! Quem viaja com uma bigorna?', { h: 'chocada' }],
  h8_bate2:    ['saci', 'Essa mala é minha! Cuidado, tem vento dentro!', { h: 'medo' }],
  // 9
  h9_entra:    ['momo', 'Bem-vindos ao baile de quem está com medo! Entrem, tranquem a porta e rebolem!', { h: 'maluca' }],
  h9_danca:    ['momo', 'Repita os meus passos! Um, dois e requebra!', { h: 'feliz' }],
  h9_boa:      ['momo', 'Olha o velho! Olha o velho!', { h: 'maravilhada' }],
  h9_alvo:     ['noel', 'Doze flechas. Nenhuma no alvo. Ele estava aqui mesmo.', { h: 'pensando' }],
  h9_noel:     ['noel', 'O meu joelho estalou em três idiomas.', { h: 'cansado' }],
  h9_ralo:     ['lia', 'Papai Noel! Tem pegadinha de chocolate indo pra piscina!', { h: 'chocada' }],
  // 10
  h10_piscina: ['lia', 'Eu desço. Você não passa no ralo.', { h: 'orgulho' }],
  h10_noel:    ['noel', 'Eu passo em chaminé... Está bem. Mas grita a cada três passos.', { h: 'medo' }],
  h10_fundo:   ['lia', 'Tô no fundo da piscina! Tem bola, tem boia... e tem um ovinho tremendo.', { h: 'surpresa' }],
  h10_nasce:   ['trufa', 'Crec! ... Oi!', { h: 'maravilhada' }],
  h10_segue:   ['trufa', 'Espera eu! Minha perna é nova!', { h: 'feliz' }],
  h10_escuro:  ['lia', 'Um túnel. Claro. Tinha que ter um túnel.', { h: 'medo' }],
  h10_brilha:  ['trufa', 'Eu acendo! Olha! Eu acendo quando eu tô feliz!', { h: 'maravilhada' }],
  h10_agenda:  ['lia', 'O Coelho escreveu: ela me pediu pra atrasar a Páscoa. Só mais um dia. Coitada, ela é tão sozinha.', { h: 'chocada' }],
  h10_cracha:  ['lia', 'Ela... O crachá! Eu preciso ver aquele crachá de perto.', { h: 'pensando' }],
  h10_perto:   ['trufa', 'Olha pra cima, não olha pra eles! Eles vêm devagarinho.', { h: 'fofa' }],
  h10_abraco:  ['lia', 'Ele é gelado por dentro... Pronto. Pronto. Já passou.', { h: 'fofa' }],
  h10_obrig:   ['ocos', 'Quen... tinho.', { voz: 'aberta', h: 'fofa' }],
  // 11
  h11_todos:   ['noel', 'Obrigado a todos por virem. Um de vocês levou o Coelho.', { h: 'serio' }],
  h11_aponta:  ['lia', 'Escolhe com calma. Depois que apontar, não dá pra desapontar.', { h: 'serio' }],
  h11_abobora: ['abobora', 'Eu?! Com um dente só?! Eu exijo um advogado e uma sopa!', { h: 'furiosa' }],
  h11_cupido:  ['cupido', 'Eu? Que honra! Quer dizer, que absurdo!', { h: 'chocada' }],
  h11_saci:    ['saci', 'Dessa vez não fui eu! E ninguém vai acreditar! É a história da minha vida!', { h: 'chocada' }],
  h11_momo:    ['momo', 'Um rei não foge! Um rei... tropeça na direção da porta!', { h: 'medo' }],
  h11_fogueira:['fogueira', 'Eu juro pela minha lenha! Olha: nenhuma faísca! Nenhuma!', { h: 'medo' }],
  h11_erro1:   ['lia', 'Papai Noel... as luzes. Tá todo mundo sumindo!', { h: 'medo' }],
  h11_erro2:   ['noel', 'Eu apontei para a pessoa errada. E a certa ficou olhando.', { h: 'triste' }],
  h11_erro3:   ['lia', 'Quem não reclamou? Quem não fez barulho nenhum?', { h: 'pensando' }],
  h11_certo:   ['vera', 'Ah.', { h: 'surpresa' }],
  h11_nome:    ['lia', 'V, E, S, P, E, R, A. Não é Vera. É Véspera!', { h: 'chocada', v: 'Vê, é, ésse, pê, é, érre, á. Não é Vera. É Véspera!' }],
  h11_elev:    ['vespera', 'Se querem me encontrar... apertem o botão que está quente.', { voz: 'segredo', h: 'triste' }],
  // 12
  h12_sobe:    ['elevador', 'Subindo para lugar nenhum. Cuidado com o vão entre hoje e amanhã.', { voz: 'corneta' }],
  h12_portas:  ['noel', 'Três relógios. E um bilhete: me acerte na hora em que eu existo.', { h: 'pensando' }],
  h12_dica:    ['lia', 'Véspera é o último minutinho antes. Um minuto antes da meia-noite!', { h: 'maravilhada' }],
  h12_errou:   ['lia', 'Não é essa hora. Pensa no último minutinho antes do dia virar.', { h: 'pensando' }],
  h12_abre:    ['vespera', 'Vocês vieram. Ninguém nunca sobe até aqui.', { h: 'surpresa' }],
  h12_xale:    ['vespera', 'Eu tricotei um cobertor para cada ovo. Era para eles esperarem comigo.', { h: 'triste' }],
  h12_ocos:    ['trufa', 'Todo mundo veio! Os grandes também! Eles trouxeram abraço!', { h: 'feliz' }],
  h12_eterna1: ['noel', 'Mais um chocolate quente. Que horas são?', { h: 'dormindo' }],
  h12_eterna2: ['lia', 'Onze e cinquenta e nove. Que nem ontem. Que nem ontem. Que nem ontem.', { h: 'dormindo' }],
  h12_eterna3: ['vespera', 'Não. Olhem para vocês. Isso não é ficar comigo. Isso é parar.', { h: 'chocada' }],
  h12_junto:   ['lia', 'No três! Um... dois... e dá um frio na barriga!', { h: 'maravilhada' }],
  h12_meia:    ['vespera', 'Meia-noite... Então é assim que é o outro lado.', { h: 'maravilhada' }],
  // 13
  h13_acorda:  ['lia', 'Tá claro! Tem passarinho! Tem amanhã!', { h: 'maravilhada' }],
  h13_ovos:    ['coelho3', 'Eles não são bichos maus. São pintinhos que nasceram com pressa!', { h: 'maravilhada' }],
  h13_desc:    ['noel', 'Eu devo desculpas a alguém. Eu acusei antes de olhar direito.', { h: 'triste' }],
  h13_perdoa:  ['saci', 'Relaxa, vovô. Agora você tá me devendo uma. Eu adoro quando me devem.', { h: 'feliz' }],
  h13_festa:   ['momo', 'Eu decreto feriado! O Dia da Véspera! Com direito a véspera da véspera!', { h: 'maluca' }],
  h13_cartaz:  ['lia', 'Pronto. Escrevi no calendário, de canetinha. Agora ela tem um dia.', { h: 'orgulho' }],
  h13_carta:   ['vespera', 'Queridos hóspedes: obrigada por ficarem. Eu volto em dezembro, no dia vinte e quatro. Guardem um lugar na mesa.', { voz: 'bilhete' }],
  h13_noel:    ['noel', 'Guardamos.', { h: 'fofa' }],
  h13_cleide:  ['cleide', 'Pagaram em cenoura, chefe. Eu volto quando quiserem.', { h: 'feliz' }],
  h13_almoco:  ['mae', 'Chegou na hora do almoço! Como foi o hotel, filha?', { h: 'feliz' }],
  h13_lia:     ['lia', 'Bom. O café da manhã demorou um pouquinho.', { h: 'ironia' }],
  h13_abril:   ['abril', 'Alô, Noel? Aqui é o Primeiro de Abril. O Natal foi cancelado! ... É mentira. ... Ou será que não?', { voz: 'telefone' }],
};
// em que pacote de voz cada capítulo mora
export const atoFala3 = (id) => { const n = +(/^h(\d+)_/.exec(id)?.[1] || 0); return n <= 3 ? 11 : n <= 6 ? 12 : n <= 9 ? 13 : n <= 11 ? 14 : 15; };

// Caderno da Lia: pistas e suspeitos desta temporada.
export const PISTAS3 = {
  orelha3:  { t: 'Orelha mordida', d: 'De chocolate. A mordida tem um monte de dentinho pequeno, igual serra.' },
  dente3:   { t: 'Um dente só', d: 'A Dona Abóbora não morde: ela carimba. A mordida não é dela.' },
  pegada3:  { t: 'Pegadas na farinha', d: 'Quem entrou na cozinha tem dois pés, e pequenos.' },
  morno3:   { t: 'Ninho morno', d: 'Calorzinho, não calorzão. Se fosse fogo, virava calda.' },
  fio3:     { t: 'Lã lilás', d: 'O ninho dos ovos tava forrado com ela.' },
  guizo3:   { t: 'Nenhum guizo', d: 'O Saci ouviu passo e cantiga de ninar. O Rei Momo não anda sem fazer barulho.' },
  flecha3:  { t: 'Doze flechas', d: 'Todas na parede do salão, em volta do alvo. O Cupido tava lá mesmo.' },
  hora3:    { t: 'Relógio parado', d: 'Onze e cinquenta e nove. Nunca dá meia-noite.' },
  livro3:   { t: 'Hóspede número um', d: 'No livro só tem uma letra: V. Entrou “desde sempre”.' },
  cracha3:  { t: 'O crachá', d: 'V, E, mancha, R, A. Na mancha cabem mais letras.' },
};
export const SUSPEITOS3 = [
  { id: 'abobora', nome: 'Dona Abóbora', entra: 'orelha3', sai: 'dente3', porque: 'não: só tem um dente' },
  { id: 'saci', nome: 'Saci', entra: 'orelha3', sai: 'pegada3', porque: 'não: eram dois pés' },
  { id: 'fogueira', nome: 'Seu Fogueira', entra: 'orelha3', sai: 'morno3', porque: 'não: ia derreter tudo' },
  { id: 'momo', nome: 'Rei Momo', entra: 'orelha3', sai: 'guizo3', porque: 'não: ele faz barulho até dormindo' },
  { id: 'cupido', nome: 'Cupido', entra: 'orelha3', sai: 'flecha3', porque: 'não: tava errando flecha' },
  { id: 'vera', nome: 'A recepcionista', entra: 'livro3', porque: '' },
];
