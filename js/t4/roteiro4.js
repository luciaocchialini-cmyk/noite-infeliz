// Temporada 4, "Natal Jurássico": mais 150 diálogos, numerados de 401 a 550. Cuidado: tem spoiler.
// Mesmo formato das outras temporadas, escrito mais curto: cada opção é [pergunta, resposta, humor de quem responde, humor de quem pergunta, extras].

export const PERSONAGENS4 = {
  abril4:  { nome: 'Primeiro de Abril', cor: '#2f8f8a' },
  rex:     { nome: 'Rex',               cor: '#4f8f3a' },
  trice:   { nome: 'Dona Tricê',        cor: '#8a5fb0' },
  pipoca:  { nome: 'Pipoca',            cor: '#d98a1f' },
  raptor:  { nome: 'Os Raptores',       cor: '#5a3a6a' },
  falsa:   { nome: 'Lia',               cor: '#c0487e' },
  meteoro: { nome: 'O Meteoro',         cor: '#b8481f' },
  tele:    { nome: 'A televisão',       cor: '#4a5a8a' },
};

let n = 400;
const no = (ato, quem, h, fala, ops, extra = {}) => ({ ato, quem, h, fala, opcoes: ops.map(([noel, r, hr, hn, x]) => ({ n: ++n, noel, r, h: hr, hn, ...x })), ...extra });

export const NOS4 = {
  // ───────────── 1. A ligação ─────────────
  cafe4: no(16, 'lia', 'ironia', 'Papai Noel, tem uma aranha gigante na sua barba! ... Primeiro de abril!', [
    ['Eu nem me assustei.', 'Você subiu na mesa. Ainda tá na mesa.', 'orgulho', 'medo'],
    ['Agora é a minha vez: o seu cadarço está desamarrado.', 'Eu tô de bota. Você precisa treinar.', 'desconfiada', 'ironia'],
    ['Hoje eu não acredito em mais nada.', 'Nem em mim? Nem um pouquinho?', 'triste', 'orgulho'],
  ]),
  trote: no(16, 'lia', 'ironia', 'Papai Noel, cancelar o Natal? No dia primeiro de abril? Até a Cleide sabe que é trote.', [
    ['Eu sabia. Eu só fiquei branco por causa da barba.', 'Você ficou branco no nariz também.', 'desconfiada', 'orgulho'],
    ['Quem será que era?', 'Alguém com crédito no celular e sem nada pra fazer.', 'pensando', 'pensando'],
    ['Eu também sei passar trote.', 'No seu último trote você riu antes de falar alô.', 'feliz', 'orgulho'],
  ]),
  dinofone: no(16, 'abril4', 'feliz', 'Alô, Noel! Sou eu de novo! Agora é sério: os dinossauros voltaram!', [
    ['Hahaha! E eles vêm de ônibus?', 'Vêm a pé. E são pesados. Feche a janela!', 'medo', 'feliz'],
    ['Qual é o seu nome, meu filho?', 'Primeiro de Abril. O dia. Não adianta anotar, ninguém acredita.', 'triste', 'pensando'],
    ['Mentira tem perna curta.', 'Os bracinhos é que são curtos. A perna tem três metros.', 'chocada', 'ironia'],
  ], { voz: 'telefone' }),
  rena1: no(16, 'cleide', 'ironia', 'Dinossauro? Hahaha! Chefe, essa foi boa. Conta a do coelho agora.', [
    ['Você não está sentindo o chão tremer?', 'É a minha barriga. Alface fermenta.', 'orgulho', 'medo'],
    ['E aquela sombra ali fora?', 'Nuvem. Nuvem com dente. Acontece.', 'desconfiada', 'chocada'],
    ['Você acredita em mim, Cleide?', 'No dia primeiro de abril? Nem em mim eu acredito.', 'tedio', 'triste'],
  ]),

  // ───────────── 2. O fim do Polo ─────────────
  firmino4: no(16, 'firmino', 'furiosa', 'Tem um bicho de oito toneladas estacionado em vaga de trenó! Sem adesivo!', [
    ['Firmino, corra! É um dinossauro!', 'Dinossauro também paga condomínio!', 'orgulho', 'medo'],
    ['Já multou ele?', 'Multei. Ele comeu a multa. Comeu o bloquinho. Comeu a caneta!', 'chocada', 'ironia'],
    ['Está todo mundo bem?', 'Todo mundo no porão, contado e carimbado. O prédio é que não passa na vistoria.', 'serio', 'medo'],
  ], { livre: true }),
  pitica4: no(16, 'pitica', 'maravilhada', 'Chefe, eles são de verdade! Eu medi uma pata! Fui pisada, mas medi!', [
    ['Qual é o tamanho?', 'Um sofá. De três lugares. Com o pufe!', 'orgulho', 'chocada'],
    ['Você consegue inventar alguma coisa?', 'Já inventei. Ele mastigou. Disse que faltou sal.', 'triste', 'feliz'],
    ['De onde eles saíram?', 'De um rasgo no ar, atrás da torre. Dá pra ver mato do outro lado!', 'pensando', 'pensando'],
  ], { livre: true }),
  janjao4: no(16, 'janjao', 'triste', 'Chefe, eles são maiores que eu. Pela primeira vez na vida eu tô me sentindo baixinho.', [
    ['E como é?', 'É gostoso! Eu passei numa porta sem bater a cabeça! Aí a porta caiu.', 'feliz', 'fofa'],
    ['Janjão, segure a parede!', 'Eu tô segurando desde cedo, chefe. Atrás de mim é que não tem mais casa.', 'cansado', 'medo'],
    ['Eles machucaram alguém?', 'Não. Eles pisam olhando pra trás. Quem tem medo pisa assim.', 'pensando', 'serio'],
  ], { livre: true }),
  evaristo4: no(16, 'evaristo', 'medo', 'Eu entrego na chuva, na neve e no escuro. No estômago eu não entrego.', [
    ['Você viu para onde eles vão?', 'Não vão. Eles vêm. Todo mundo correndo pro mesmo lado, olhando pra trás.', 'pensando', 'serio'],
    ['Olhando para trás? Fugindo de quê?', 'Eu não perguntei. Eu também tava olhando pra trás.', 'medo', 'chocada'],
    ['Chegou alguma carta?', 'Uma. Endereço: Era dos Dinossauros, sem número. E eu achei que era trote.', 'triste', 'pensando'],
  ], { livre: true }),
  noemia4: no(16, 'noemia', 'serio', 'Meu bem, um dinossauro sentou no nosso telhado. Agora nós temos um quintal muito grande.', [
    ['Você se machucou?', 'Eu não. Ele, sim. Sentou em cima da chaminé acesa.', 'feliz', 'medo'],
    ['Eu vou consertar tudo.', 'Você sempre diz isso, e eu sempre guardo a sopa. Vá logo.', 'fofa', 'orgulho'],
    ['Eu achei que era mentira.', 'Todo mundo achou. Foi por isso que ninguém correu a tempo.', 'triste', 'triste'],
  ], { livre: true }),

  // ───────────── 3. Doze metros de gorro ─────────────
  decola4: no(16, 'cleide', 'medo', 'Chefe, eu não quero assustar, mas ele tá de gorro e tá vindo.', [
    ['Voe, Cleide! Para cima!', 'Com o quê? Ele mastigou os enfeites de voar! Vai ser no chão!', 'chocada', 'medo'],
    ['Quem deu um gorro para ele?', 'Ninguém deu. Tinha um duende em cima. O duende pulou, o gorro ficou.', 'desconfiada', 'chocada'],
    ['Quem sabe ele só quer brincar.', 'Eu também brinco com a minha comida, chefe.', 'ironia', 'fofa'],
  ]),
  freio4: no(16, 'lia', 'maravilhada', 'De novo! De novo! Quer dizer... ainda bem que acabou.', [
    ['Você não ficou com medo?', 'Fiquei. O medo foi a melhor parte. Depois do gorro.', 'feliz', 'medo'],
    ['Cadê ele?', 'Parou. Tá sentado ali na neve... Papai Noel, acho que ele tá chorando.', 'triste', 'desconfiada'],
    ['Na volta eu dirijo mais devagar.', 'Na volta a gente vai de ônibus. Com os dinossauros.', 'ironia', 'cansado'],
  ]),

  // ───────────── 4. Bracinhos ─────────────
  rex1: no(17, 'rex', 'furiosa', 'Não olha! Eu sou o Rei dos Lagartos Tiranos! Eu não choro por causa de um pacote!', [
    ['É só um presente. Deixe que eu abro.', 'Todo mundo diz isso! Todo mundo tem braço de sobra!', 'triste', 'fofa'],
    ['Por que você correu atrás de nós?', 'Porque caiu do seu trenó! Eu fui devolver! Vocês é que saíram gritando!', 'bravo', 'surpresa'],
    ['Belo gorro.', 'É? ... Eu queria ver. Mas eu não alcanço a minha própria cabeça.', 'fofa', 'feliz'],
  ]),
  rex2: no(17, 'rex', 'maravilhada', 'Um cachecol! É do tamanho do meu dedinho! É a coisa mais linda que eu já não consigo vestir!', [
    ['Eu amarro para você.', 'Em sessenta e seis milhões de anos ninguém nunca me deu um laço.', 'fofa', 'feliz'],
    ['Agora me conte: por que vocês vieram?', 'O céu ficou estranho. Aí um menino colorido abriu um buraco e gritou: corram!', 'pensando', 'serio'],
    ['Você destruiu a minha oficina, sabia?', 'Eu só queria entrar. A porta era pequena. Aí ela ficou maior.', 'triste', 'bravo'],
  ], { livre: true }),
  plano4: no(17, 'lia', 'serio', 'Se eles vieram pelo buraco, dá pra voltar pelo buraco. A gente vai lá e descobre quem abriu.', [
    ['É perigoso, Lia.', 'Mais perigoso que a minha festa de seis anos? Teve palhaço.', 'ironia', 'medo'],
    ['Você avisou a sua mãe?', 'Falei que ia pra Era dos Dinossauros. Ela riu. Hoje é um dia ótimo pra falar a verdade.', 'orgulho', 'desconfiada'],
    ['Está bem. Mas segure na minha mão.', 'Eu seguro. Mas é pra você não se perder.', 'fofa', 'fofa'],
  ]),

  // ───────────── 5. Mamãe Noel ─────────────
  selva4: no(17, 'lia', 'maravilhada', 'Papai Noel... a samambaia é do tamanho do meu prédio.', [
    ['Não toque em nada.', 'E se alguma coisa tocar em mim?', 'medo', 'serio'],
    ['Que calor! E eu de lã.', 'Tira o casaco. Ninguém daqui sabe quem você é.', 'ironia', 'cansado'],
    ['Repare: duas estrelas de dia.', 'Uma delas tem rabo. Estrela não tem rabo. Tem?', 'pensando', 'pensando'],
  ]),
  pipoca1: no(17, 'pipoca', 'fofa', 'Mamãe?', [
    ['Não, não, não. Eu sou o Papai Noel.', 'Mamãe Noel!', 'feliz', 'chocada'],
    ['Sua mamãe deve estar aqui perto.', 'Tá! Tá de vermelho! É você!', 'maravilhada', 'fofa'],
    ['Lia, me ajude aqui.', 'Mamãe chamou a tia Lia! Oi, tia!', 'feliz', 'medo'],
  ]),
  pipoca2: no(17, 'pipoca', 'maravilhada', 'Mamãe tem pelo na cara! Mamãe tem barriga de cama! Mamãe é a melhor!', [
    ['Qual é o seu nome, pequeno?', 'Eu não tenho! Eu nasci agorinha! Pof! Pof! Pipoca!', 'orgulho', 'fofa'],
    ['Eu não posso ficar com você.', 'Eu posso ficar com você. Pronto. Resolvido.', 'feliz', 'triste'],
    ['Você sabe voltar para o ninho?', 'O ninho é onde a mamãe senta. Senta, mamãe!', 'pensando', 'pensando'],
  ], { livre: true }),
  trice1: no(17, 'trice', 'desconfiada', 'Parado aí, moço vermelho. Vermelho na natureza quer dizer veneno.', [
    ['Eu só dou presentes, minha senhora.', 'Todo veneno diz isso. Vire de lado. Hum. Fofo. Pode passar.', 'ironia', 'feliz'],
    ['Que tricô bonito.', 'Com três chifres eu faço ponto cruz, ponto alto e furo nos outros.', 'orgulho', 'maravilhada'],
    ['A senhora viu um menino colorido?', 'Vi. Passou a semana toda gritando: vai cair, vai cair! Coitado. Ninguém ligou.', 'triste', 'serio'],
  ], { livre: true }),
  trice2: no(17, 'trice', 'serio', 'Mais uma coisa, moço. De noite, não siga ninguém pela voz.', [
    ['Por quê?', 'Por causa dos Raptores. São três irmãos. Eles roubam a voz e guardam.', 'medo', 'medo'],
    ['Como eu descubro se é mentira?', 'Eles só repetem o que já ouviram. Coisa nova, eles não sabem inventar.', 'serio', 'pensando'],
    ['A senhora já caiu nessa?', 'Uma vez. Eu ouvi a minha mãe chamar pro almoço. A minha mãe tava do meu lado.', 'triste', 'triste'],
  ], { livre: true }),

  // ───────────── 6. O berçário ─────────────
  ninhos: no(18, 'trice', 'cansado', 'Bem-vindos ao berçário. Quarenta e dois ovos e uma avó. A conta não fecha.', [
    ['Cadê as mães?', 'Foram ver o rasgo no céu. Prometeram voltar pro jantar. De ontem.', 'triste', 'serio'],
    ['Como podemos ajudar?', 'Tem ovo no ninho errado. Se o Rex nasce no meu tricô, acabou a lã.', 'desconfiada', 'feliz'],
    ['A senhora dorme?', 'Eu cochilo entre um crec e outro.', 'ironia', 'fofa'],
  ]),
  ovos4: no(18, 'lia', 'pensando', 'Eu já vi ovo chocando esse ano. Esses aqui não cantam nem querem abraço, né?', [
    ['Estes só querem calor.', 'Então senta aí, Mamãe Noel. Você é um aquecedor de barba.', 'feliz', 'fofa'],
    ['E se todos nascerem agora?', 'Aí você vai ter quarenta e três filhos. Contando comigo, quarenta e quatro.', 'maravilhada', 'medo'],
    ['Eu prefiro os de chocolate.', 'Os de chocolate correram atrás da gente num corredor. Lembra?', 'desconfiada', 'pensando'],
  ]),
  conto4: no(18, 'pipoca', 'fofa', 'Mamãe, conta história de dormir? Uma com final!', [
    ['Era uma vez um velhinho que tinha medo de chaminé.', 'É você! A mamãe tem medo de buraco! Eu saí de um buraco!', 'maravilhada', 'fofa'],
    ['Era uma vez uma estrela que caiu do céu.', 'Essa não. Essa a vó falou que é verdade.', 'medo', 'pensando'],
    ['Era uma vez um ovinho muito teimoso.', 'E ele achou a mamãe! Fim! Conta de novo!', 'feliz', 'orgulho'],
  ], { livre: true }),
  trice3: no(18, 'trice', 'feliz', 'Tudo no lugar! O senhor leva jeito. Já pensou em ter chifre?', [
    ['Eu convivo com renas. Já basta.', 'Rena? Mostre o retrato. Ora! É a cara da minha prima!', 'maravilhada', 'ironia'],
    ['Por que ninguém acreditou no menino?', 'Porque ele fala rindo. Quem avisa rindo, avisa sozinho.', 'triste', 'pensando'],
    ['Onde ele mora?', 'Em cima do vulcão. Diz que de lá a mentira vai mais longe.', 'serio', 'serio'],
  ], { livre: true }),
  foto4: no(18, 'cleide', 'orgulho', 'Eu falei, chefe! Tricerátops! Do lado da minha avó! Olha o chifre!', [
    ['Vocês não têm nada a ver uma com a outra.', 'Temos o mesmo olhar de quem trabalha demais.', 'cansado', 'ironia'],
    ['E como você chegou aqui?', 'Eu tropecei no rasgo. Não conta pras outras renas.', 'medo', 'surpresa'],
    ['Então leve a gente até o vulcão.', 'Nesse calor? Pega carona com a minha prima. Ela tem ar condicionado: é a boca aberta.', 'ironia', 'feliz'],
  ], { livre: true }),

  // ───────────── 7. A corrida da prima ─────────────
  monta4: no(18, 'trice', 'maravilhada', 'Subam! Segurem na gola! E não puxem o chifre do meio, que é a buzina!', [
    ['A senhora aguenta nós dois?', 'Eu carrego três netos e uma sogra. Sobe.', 'orgulho', 'pensando'],
    ['Tem cinto de segurança?', 'Tem lã. Eu amarro vocês enquanto corro.', 'feliz', 'medo'],
    ['Vá devagar, por favor.', 'Devagar é pra quem não é comida.', 'serio', 'medo'],
  ]),
  chega4: no(18, 'trice', 'cansado', 'Daqui pra frente é o pé do vulcão. Eu tenho joelho, vocês têm coragem.', [
    ['Obrigado por tudo, Dona Tricê.', 'Toma. Tricotei no caminho. É um cachecol. Ou uma ponte. Você decide.', 'fofa', 'fofa'],
    ['Os Raptores ainda estão atrás de nós?', 'Eles nunca estão atrás. Eles estão do lado.', 'serio', 'medo'],
    ['A senhora vai ficar bem?', 'Vou. Se alguém me chamar com a sua voz, eu finjo que sou surda.', 'ironia', 'triste'],
  ], { livre: true }),

  // ───────────── 8. Quem está chamando? ─────────────
  fogo4: no(18, 'lia', 'pensando', 'Papai Noel, você já falou a verdade e ninguém acreditou?', [
    ['Todo ano. Eu digo que emagreci.', 'Eu quis dizer verdade de verdade.', 'ironia', 'orgulho'],
    ['Já. Quando eu era pequeno. É muito solitário.', 'Eu também. Eu falei que você existia. A escola inteira riu.', 'triste', 'triste'],
    ['E você?', 'Eu falei que não comi o chocolate. Tá, isso era mentira.', 'feliz', 'pensando'],
  ]),
  noite4: no(18, 'lia', 'medo', 'Tá escuro demais. Papai Noel, vamos combinar uma coisa: se a gente se perder, eu falo uma novidade.', [
    ['Combinado. Que tipo de novidade?', 'Qualquer uma! Tipo: o Seu Osvaldo tem medo de borboleta.', 'orgulho', 'pensando'],
    ['Ninguém vai se perder.', 'Você falou isso no shopping. Eu nem tava lá e já sei.', 'desconfiada', 'orgulho'],
    ['E se eu esquecer?', 'Aí você casa com um dinossauro e eu fico com o trenó.', 'ironia', 'medo'],
  ]),
  raptor1: no(18, 'raptor', 'sinistra', 'Papai Noel, a samambaia é do tamanho do meu prédio.', [
    ['Lia? Você já disse isso hoje.', 'Já disse isso... Já disse... Hoje...', 'sinistra', 'desconfiada'],
    ['Você não é a Lia.', 'Não é a Lia. Não é a Lia. É a Lia!', 'maluca', 'medo'],
    ['Conte uma novidade.', 'Novidade... Novidade... Não... tem...', 'triste', 'serio'],
  ], { voz: 'raptor' }),
  achou4: no(18, 'lia', 'chocada', 'Papai Noel! Novidade: eu tô com um sapo no bolso e ele chama Roberto!', [
    ['Isso, sim, é a Lia!', 'Claro que é a Lia! Quem mais ia ter um Roberto?', 'feliz', 'feliz'],
    ['Onde você estava?', 'Atrás de você. Você é que tava andando atrás da minha voz.', 'medo', 'medo'],
    ['Solte esse sapo.', 'Ele vai ficar com saudade. ... Tá bom. Tchau, Roberto.', 'triste', 'fofa'],
  ]),

  // ───────────── 9. O vulcão das placas ─────────────
  vulcao4: no(19, 'lia', 'desconfiada', 'Olha essas placas. “Por aqui é seguro.” “Não acredite na outra placa.” Quem fez isso?', [
    ['Alguém que adora mentir.', 'Ou alguém que quer saber quem presta atenção.', 'pensando', 'bravo'],
    ['Vamos na sorte.', 'Sorte é pra bingo. Isso aqui é lava, Papai Noel.', 'serio', 'orgulho'],
    ['Uma delas tem que ser verdade.', 'Então a gente descobre qual. Eu leio e você fica com o medo.', 'orgulho', 'pensando'],
  ]),
  pedra4: no(19, 'pipoca', 'medo', 'Mamãe, a pedra tá mole. A pedra tá quente. A pedra tá olhando pra mim!', [
    ['É lava, Pipoca. Venha no colo.', 'Colo! Colo é o melhor lugar do chão!', 'feliz', 'medo'],
    ['Feche os olhos e pule comigo.', 'Fechei! Já chegou? E agora? E agora?', 'maravilhada', 'orgulho'],
    ['Você veio escondido de novo?', 'Eu vim atrás. Bem escondido. Eu só gritei quatro vezes.', 'fofa', 'bravo'],
  ]),
  porta4: no(19, 'abril4', 'medo', 'Não tem ninguém em casa! Volte ontem!', [
    ['Eu conheço essa voz.', 'Não conhece! Eu sou... a minha própria secretária!', 'chocada', 'desconfiada'],
    ['Abra. Nós só queremos conversar.', 'Conversar? Comigo? Hoje? ... Isso é um trote?', 'triste', 'fofa'],
    ['Encomenda para o Primeiro de Abril!', 'Encomenda? Oba! ... Epa. Essa foi boa.', 'feliz', 'ironia'],
  ]),

  // ───────────── 10. O dia em que ninguém acredita ─────────────
  abril1: no(19, 'abril4', 'ironia', 'Sejam mal-vindos! Sentem no chão, a cadeira é de mentira!', [
    ['Você é uma criança!', 'Eu sou um dia. Mas eu fico feliz com a parte da criança.', 'fofa', 'surpresa'],
    ['Para que tantos telefones?', 'Um pra cada pessoa que já desligou na minha cara.', 'triste', 'pensando'],
    ['Você destruiu o Polo Norte!', 'Eu não! Quer dizer... um pouquinho. O casco foi deles, o buraco foi meu.', 'medo', 'furiosa'],
  ], { livre: true }),
  abril2: no(19, 'abril4', 'triste', 'Eu tenho um dia só no ano. E no meu dia ninguém acredita em mim. Vocês sabem como é isso?', [
    ['Metade do mundo também não acredita em mim.', 'Mas a outra metade deixa biscoito. Em mim só jogam ovo.', 'triste', 'fofa'],
    ['É só parar de mentir.', 'Eu parei! Eu passei a semana inteira falando a verdade! Aí é que riram mais!', 'bravo', 'serio'],
    ['Eu ri de você. Desculpe.', 'Você... tá falando sério? Hoje? Ninguém pede desculpa hoje.', 'maravilhada', 'triste'],
  ], { livre: true }),
  abril3: no(19, 'lia', 'serio', 'Então por que você ligou pro Papai Noel, e não pros bombeiros?', [
    ['Os bombeiros desligaram. Três vezes. O Papai Noel riu, mas ficou na linha até o fim.', 'Ele sempre fica. Ele não sabe desligar celular.', 'fofa', 'triste'],
    ['O Polo Norte era o único lugar vazio que cabia um dinossauro.', 'Cabia. Agora não cabe mais nem o Polo.', 'ironia', 'medo'],
    ['Porque ele acredita em criança. Eu achei que ia acreditar em mim.', 'Papai Noel... a gente devia ter acreditado.', 'triste', 'triste'],
  ], { eu: 'abril4', livre: true }),

  // ───────────── 11. Duas Lias ─────────────
  duas1: no(19, 'lia', 'chocada', 'Papai Noel! Aquela ali não sou eu! Quer dizer, eu sou eu! Ela é que não é!', [
    ['Calma. Uma de cada vez.', 'Eu primeiro! Eu sou a original! Tenho até crachá!', 'bravo', 'medo'],
    ['Vocês são idênticas.', 'Idênticas? O cabelo dela tá errado! Eu nunca acordo penteada!', 'furiosa', 'surpresa'],
    ['Isto é um pesadelo. Duas birras.', 'Se você errar, vai ter birra dobrada.', 'desconfiada', 'medo'],
  ]),
  duas2: no(19, 'falsa', 'fofa', 'Papai Noel, vamos combinar uma coisa: vamos embora. Isso aí é mentira. Fecha o buraco e vamos embora.', [
    ['Por que tanta pressa?', 'Fecha o buraco. Vamos embora. Quem avisa rindo, avisa sozinho.', 'serio', 'desconfiada'],
    ['Do que você tem medo, Lia?', 'De palhaço. Teve palhaço. Na minha festa de seis anos.', 'triste', 'fofa'],
    ['E os dinossauros que ficarem aqui?', 'Ninguém ligou. Ninguém ligou. Vamos embora.', 'ironia', 'serio'],
  ], { livre: true }),
  duas3: no(19, 'lia', 'triste', 'Eu sei que hoje é difícil acreditar. Mas olha o céu, Papai Noel. O Abril não tá rindo.', [
    ['O que você faria no meu lugar?', 'Eu ia acreditar errado de propósito. É melhor do que não ajudar.', 'serio', 'pensando'],
    ['E se for tudo mentira?', 'Aí a gente ajudou um monte de dinossauro à toa. Que história boa, né?', 'feliz', 'medo'],
    ['Conte uma novidade.', 'O Roberto voltou. Tá no meu capuz.', 'orgulho', 'serio'],
  ], { livre: true }),

  raptor2: no(19, 'raptor', 'medo', 'Oi. Essa é a nossa voz. É a primeira vez que a gente usa.', [
    ['Por que vocês roubam a voz dos outros?', 'Porque da nossa todo mundo corre. Da voz da mamãe, ninguém corre.', 'triste', 'serio'],
    ['A voz de vocês é bonita.', 'É? ... É? Fala isso três vezes, que a gente é três.', 'maravilhada', 'fofa'],
    ['Vocês me deram um susto enorme.', 'A gente treinou. Mas o seu grito foi melhor que o nosso.', 'orgulho', 'bravo'],
  ], { livre: true }),

  // ───────────── 12. A maior mentira do mundo ─────────────
  plano5: no(20, 'abril4', 'medo', 'Ele chega à meia-noite. É do tamanho de uma cidade. E eu só sei fazer uma coisa na vida: mentir.', [
    ['Então minta. Minta como nunca.', 'Pra uma pedra? ... Pra uma pedra! Ninguém nunca mentiu pra uma pedra!', 'maravilhada', 'orgulho'],
    ['Eu entrego presente no mundo todo numa noite. Ninguém acredita, e eu entrego.', 'Então eu falo e você faz cara de verdade.', 'feliz', 'serio'],
    ['Nós vamos fazer isso juntos.', 'Juntos? É a primeira vez que alguém entra na brincadeira comigo.', 'fofa', 'fofa'],
  ]),
  meteoro1: no(20, 'meteoro', 'feliz', 'OI! TÔ CHEGANDO! É AÍ A FESTA?', [
    ['Que festa?', 'NÃO SEI! EU VI UMA BOLINHA AZUL TÃO BONITA! QUERO DAR UM ABRAÇO!', 'maravilhada', 'surpresa'],
    ['Pare! Você vai destruir tudo!', 'DESTRUIR? EU? EU SÓ SEI CHEGAR. NINGUÉM ME ENSINOU A PARAR.', 'triste', 'medo'],
    ['De onde você vem?', 'DE LONGE. É TUDO ESCURO LÁ. NINGUÉM CONVERSA. VOCÊ É O PRIMEIRO.', 'triste', 'pensando'],
  ], { livre: true }),
  meteoro2: no(20, 'meteoro', 'maravilhada', 'MUDOU DE LUGAR? A FESTA MUDOU DE LUGAR?', [
    ['Mudou! É logo ali, depois da lua. Vire à esquerda!', 'ESQUERDA! EU NUNCA FIZ CURVA! OLHA! OLHA EU CURVANDO!', 'feliz', 'orgulho'],
    ['E você é o convidado de honra.', 'DE HONRA? EU? EU NEM TROUXE PRESENTE!', 'fofa', 'feliz'],
    ['Todo ano, no Natal, você passa aqui e dá um tchau. De longe.', 'TODO ANO? VOCÊS VÃO OLHAR PRA MIM? PROMETE?', 'maravilhada', 'fofa'],
  ]),
  virou4: no(20, 'abril4', 'maravilhada', 'Ele acreditou! Alguém acreditou em mim! E deu certo! Isso é verdade? Alguém me belisca!', [
    ['É verdade. Eu vi.', 'Então fala de novo. Devagar. Eu quero lembrar.', 'fofa', 'orgulho'],
    ['Foi a melhor mentira da história.', 'Não foi mentira inteira. A gente vai olhar pra ele todo ano. Vai, né?', 'pensando', 'feliz'],
    ['Obrigado por não desligar.', 'Obrigado por atender.', 'feliz', 'fofa'],
  ]),

  // ───────────── 13. Natal Jurássico ─────────────
  rex3: no(20, 'rex', 'triste', 'Então é isso. A gente volta pra casa. Vocês não querem ficar com um tirano? Pequeno?', [
    ['Você tem doze metros, Rex.', 'Eu encolho a barriga.', 'fofa', 'fofa'],
    ['O seu lugar é lá, com os seus.', 'Eu sei. Mas o meu cachecol vai lembrar daqui.', 'triste', 'serio'],
    ['Volte sempre. Mas use a porta.', 'Qual porta? Ah. A que eu fiz.', 'feliz', 'feliz'],
  ], { livre: true }),
  pipoca3: no(20, 'pipoca', 'triste', 'Mamãe Noel não vem?', [
    ['Mamãe Noel mora na neve, meu pequeno.', 'Então eu vou crescer pena. Pena é quentinha. Aí eu vou te visitar.', 'orgulho', 'triste'],
    ['A Dona Tricê vai cuidar de você.', 'A vó tem três chifres. Você só tem um nariz. Mas eu gosto do nariz.', 'fofa', 'fofa'],
    ['Me dê um abraço.', 'Pof! Pronto. Deixei um abraço aí dentro.', 'feliz', 'triste'],
  ]),
  prima4: no(20, 'trice', 'fofa', 'Prima Cleide! Deixa eu olhar esse chifre. Hum. Faltou cálcio, mas sobrou personalidade.', [
    ['Dona Tricê, ela é uma rena.', 'E o senhor é um moço vermelho. Família é quem aparece quando o céu cai.', 'orgulho', 'ironia'],
    ['A senhora esqueceu as agulhas.', 'Agulha? Moço, eu tricoto com a testa.', 'ironia', 'pensando'],
    ['Vou sentir saudade da senhora.', 'Leve este gorro. Tem três furos. Vai que um dia nasce.', 'fofa', 'triste'],
  ], { livre: true }),
  amigo4: no(20, 'abril4', 'pensando', 'Noel, e no ano que vem, quando eu ligar... você vai rir de mim de novo?', [
    ['Vou rir com você. Depois eu olho pela janela.', 'Combinado. Olha sempre a janela.', 'feliz', 'fofa'],
    ['Eu vou é ligar primeiro.', 'Você? Me passar um trote? Eu vou esperar o ano inteiro!', 'maravilhada', 'ironia'],
    ['Se for sério, diga uma palavra secreta.', 'Pipoca. Se eu falar pipoca, pode correr.', 'orgulho', 'serio'],
  ], { livre: true }),
  galinha: no(20, 'lia', 'maravilhada', 'Papai Noel! Eu li no livro da escola: os dinossauros não sumiram todos. Uns viraram passarinho!', [
    ['Passarinho?', 'É! E galinha! Toda galinha é um dinossauro que deu certo!', 'feliz', 'surpresa'],
    ['Isso é verdade ou é primeiro de abril?', 'É verdade verdadeira. Pode perguntar pra qualquer professora.', 'orgulho', 'desconfiada'],
    ['Então o Pipoca...', 'Cresceu pena. Igual ele falou.', 'fofa', 'triste'],
  ]),
  ultimo4: no(20, 'lia', 'fofa', 'Hoje foi o melhor primeiro de abril do mundo. E ninguém vai acreditar.', [
    ['Nós dois sabemos.', 'E o Roberto.', 'orgulho', 'fofa'],
    ['Conte assim mesmo.', 'Vou contar. Rindo. Quem quiser acreditar, acredita.', 'feliz', 'orgulho'],
    ['Feliz Natal, Lia.', 'Em abril? ... Feliz Natal, Mamãe Noel.', 'ironia', 'feliz'],
  ]),
};

// falas que não têm resposta: [quem, texto, { h: humor, voz: tratamento }]
export const FALAS4 = {
  // 1
  j1_natal:    ['abril4', 'Alô, Noel? Aqui é o Primeiro de Abril! O Natal foi cancelado! ... É mentira! Peguei você!', { voz: 'telefone' }],
  j1_noel:     ['noel', 'Dinossauros! Essa eu vou contar no jantar.', { h: 'feliz' }],
  j1_treme:    ['lia', 'Papai Noel... a sua xícara tá dançando.', { h: 'desconfiada' }],
  j1_antena:   ['cleide', 'Chefe, tem um lagarto de doze metros comendo a sua antena.', { h: 'tedio' }],
  j1_certo:    ['noel', 'Ela está séria demais para ser mentira. Todos para fora!', { h: 'medo' }],
  j1_errado:   ['cleide', 'Mentira? Então tá. A antena foi. Agora ele tá na sobremesa.', { h: 'ironia' }],
  j1_pata:     ['lia', 'Não era trote! Não era trote! Corre!', { h: 'chocada' }],
  // 2
  j2_fora:     ['noel', 'A minha vila... Ho, ho... não.', { h: 'chocada' }],
  j2_lia:      ['lia', 'Olha o tamanho desse! Oi! Ele piscou pra mim!', { h: 'maravilhada' }],
  j2_correio:  ['evaristo', 'E o correio tá ótimo, chefe! Inteirinho! Não caiu nem um selo!', { h: 'orgulho' }],
  j2_corC:     ['evaristo', 'Tá bom. Caiu um selo. Caiu o prédio em cima do selo.', { h: 'triste' }],
  j2_corE:     ['evaristo', 'O senhor acreditou? Chefe, a porta tá na sua mão. Só a porta.', { h: 'triste' }],
  j2_pegadas:  ['lia', 'As pegadas vão todas pro mesmo lado. Ninguém tá atacando. Tá todo mundo fugindo.', { h: 'pensando' }],
  j2_treno:    ['noel', 'O trenó está inteiro! Um pouco babado, mas inteiro!', { h: 'feliz' }],
  j2_palito:   ['cleide', 'Ele usou o trenó de palito de dente. Eu vi. Eu nunca mais durmo.', { h: 'medo' }],
  // 3
  j3_vai:      ['cleide', 'Segura a barba, chefe!', { h: 'medo' }],
  j3_a:        ['lia', 'Ele tá do lado! Muda! Muda!', { h: 'chocada' }],
  j3_b:        ['cleide', 'Isso era a árvore de Natal da praça!', { h: 'bravo' }],
  j3_c:        ['noel', 'Bom menino! Bom menino! Lagarto bom!', { h: 'medo' }],
  j3_d:        ['lia', 'Falta pouco! Tô vendo o rasgo no céu!', { h: 'maravilhada' }],
  j3_pego:     ['cleide', 'Ele lambeu o trenó! Lambeu! Volta, volta!', { h: 'chocada' }],
  // 4
  j4_choro:    ['rex', 'Buá! ... Quer dizer: grrr!', { h: 'triste' }],
  j4_neve:     ['rex', 'Eu não tô chorando. É neve no olho.', { h: 'bravo' }],
  j4_neveC:    ['rex', 'Tá bom! É choro! Um choro muito feroz!', { h: 'triste' }],
  j4_neveE:    ['lia', 'Papai Noel, tá saindo pelo nariz dele. É choro.', { h: 'fofa' }],
  j4_abre:     ['noel', 'Eu puxo de um lado e você puxa do outro. Com jeito.', { h: 'feliz' }],
  j4_rasgo:    ['lia', 'Tem cheiro de mato. E de chuva. E de bicho.', { h: 'maravilhada' }],
  j4_bilhete:  ['noel', 'Um papel preso no rasgo. É uma lista de nomes. Todos riscados, menos três.', { h: 'pensando' }],
  j4_guarda:   ['rex', 'Eu tomo conta do Polo. Prometo não sentar em nada.', { h: 'orgulho' }],
  j4_vamos:    ['noel', 'Um, dois, três e...', { h: 'medo' }],
  // 5
  j5_chega:    ['noel', 'Sessenta e seis milhões de anos. E eu esqueci o guarda-chuva.', { h: 'surpresa' }],
  j5_ovo:      ['lia', 'Esse ovo tá pulando. Não fui eu.', { h: 'surpresa' }],
  j5_segue:    ['pipoca', 'Mamãe Noel, espera! Eu tenho a perna curta!', { h: 'feliz' }],
  j5_areia:    ['trice', 'Por ali não, moço. É areia movediça. Eu perdi um genro aí.', { h: 'triste' }],
  j5_areiaC:   ['noel', 'Obrigado, minha senhora. Aquele chapéu no meio da areia me convenceu.', { h: 'medo' }],
  j5_areiaE:   ['noel', 'É mentira, eu piso e... glub. Lia! Me puxe!', { h: 'chocada' }],
  j5_ceu:      ['lia', 'A estrela de rabo cresceu. Cresceu desde que a gente chegou.', { h: 'desconfiada' }],
  // 6
  j6_troca:    ['trice', 'Cada ovo no seu ninho. Olhe a casca, olhe a palha e não olhe pra mim, que eu tô contando ponto.', { h: 'serio' }],
  j6_errou:    ['trice', 'Esse aí não. Esse é de quem morde.', { h: 'desconfiada' }],
  j6_novelo:   ['pipoca', 'Mamãe, eu não comi o novelo da vó.', { h: 'fofa' }],
  j6_novC:     ['pipoca', 'Como você sabe? ... Ah. O fio.', { h: 'surpresa' }],
  j6_novE:     ['trice', 'Moço, tem três metros de lã saindo da boca dele.', { h: 'ironia' }],
  j6_grito:    ['raptor', 'Senta, mamãe! Senta, mamãe!', { h: 'sinistra', voz: 'raptor' }],
  j6_silencio: ['trice', 'Quietos. O Pipoca tá aqui do meu lado. Então quem falou?', { h: 'medo' }],
  // 7
  j7_vai:      ['trice', 'Bééé! Sai da frente! Avó com pressa!', { h: 'maluca' }],
  j7_a:        ['raptor', 'Segura a barba, chefe! Segura a barba!', { h: 'sinistra', voz: 'raptor' }],
  j7_b:        ['lia', 'Eles tão falando com a voz da Cleide!', { h: 'chocada' }],
  j7_c:        ['trice', 'Tronco! Abaixa! Quer dizer, pula!', { h: 'chocada' }],
  j7_d:        ['lia', 'Olha o vulcão! Ele tá soltando fumaça colorida!', { h: 'maravilhada' }],
  j7_pego:     ['trice', 'Puxaram o meu crochê! Do começo! Do começo!', { h: 'furiosa' }],
  // 8
  j8_sumiu:    ['noel', 'Lia? ... Lia? Ela estava aqui agora mesmo.', { h: 'medo' }],
  j8_regra:    ['noel', 'Os Raptores só repetem. A Lia de verdade vai dizer uma novidade.', { h: 'serio' }],
  j8_f1:       ['raptor', 'E se alguma coisa tocar em mim?', { voz: 'raptor' }],
  j8_v1:       ['lia', 'Papai Noel! Eu pisei num cogumelo e ele espirrou!', { h: 'surpresa' }],
  j8_f2:       ['raptor', 'Ninguém daqui sabe quem você é.', { voz: 'raptor' }],
  j8_v2:       ['lia', 'Aqui! Tem um vaga-lume do tamanho de um abajur!', { h: 'maravilhada' }],
  j8_f3:       ['raptor', 'O medo foi a melhor parte.', { voz: 'raptor' }],
  j8_v3:       ['lia', 'Perto da pedra com cara de tio! Do tio Beto!', { h: 'feliz' }],
  j8_pega:     ['raptor', 'Senta, mamãe... Senta...', { voz: 'raptor' }],
  j8_volta:    ['noel', 'Era repetido! Eu já tinha ouvido aquilo! Presta atenção, velho.', { h: 'medo' }],
  j8_lanterna: ['noel', 'A lanterna está fraca. E tem alguma coisa respirando.', { h: 'medo' }],
  // 9
  j9_acerto:   ['lia', 'Firme! Pode vir!', { h: 'feliz' }],
  j9_erro:     ['noel', 'Ai, ai, ai! Quente! Quente! A minha bota!', { h: 'chocada' }],
  j9_dica:     ['lia', 'Se a placa que mente diz que é seguro, então não é. Pensa ao contrário.', { h: 'pensando' }],
  j9_casa:     ['lia', 'Uma casinha! Com antena! E a antena tá com laço.', { h: 'surpresa' }],
  // 10
  j10_entra:   ['noel', 'Quantos telefones. E todos fora do gancho.', { h: 'surpresa' }],
  j10_lista:   ['lia', 'A lista dele! Não é lista de vítima. É lista de quem ele já salvou.', { h: 'chocada' }],
  j10_mapa:    ['noel', 'Um desenho do céu. A estrela de rabo, dia por dia. Sempre maior.', { h: 'medo' }],
  j10_f1:      ['abril4', 'Eu abri o buraco pra acabar com o Natal! Ha! Eu sou muito mau!', { h: 'maluca' }],
  j10_f1C:     ['abril4', 'Ora, bolas. Como você sabe? ... Eu nem consigo ser mau direito.', { h: 'triste' }],
  j10_f1E:     ['lia', 'Papai Noel, vilão não escreve “cuidado com os ovinhos” na lista.', { h: 'desconfiada' }],
  j10_f2:      ['abril4', 'Tem uma pedra do tamanho de uma cidade caindo do céu. Hoje. À meia-noite.', { h: 'serio' }],
  j10_f2C:     ['noel', 'Eu acredito em você.', { h: 'serio' }],
  j10_f2E:     ['abril4', 'Tá vendo? Nem com o céu pegando fogo.', { h: 'triste' }],
  j10_luz:     ['lia', 'Apagou tudo! Papai Noel, solta o meu braço!', { h: 'medo' }],
  j10_naoeu:   ['noel', 'Lia... eu não estou segurando o seu braço.', { h: 'medo' }],
  // 11
  j11_escolhe: ['noel', 'Eu preciso escolher. Uma delas é a minha menina.', { h: 'medo' }],
  j11_certo:   ['falsa', 'Não é a Lia... Não é a Lia... Ai, não!', { h: 'furiosa', voz: 'raptor' }],
  j11_abraco:  ['lia', 'Você acertou! Você sabia? Você sabia mesmo? Não responde.', { h: 'feliz' }],
  j11_irmaos:  ['raptor', 'A gente também tá com medo do céu. Ninguém nunca perguntou.', { h: 'triste' }],
  j11_noel:    ['noel', 'Venham também. Tem lugar para todos.', { h: 'fofa' }],
  j11_ruim1:   ['noel', 'Fechamos o buraco. Fomos embora. E no Polo ninguém mais riu.', { h: 'triste' }],
  j11_ruim2:   ['falsa', 'Que história boa, né? Que história boa, né? Que história boa, né?', { h: 'sinistra' }],
  j11_ruim3:   ['noel', 'Não. Não é assim que acaba. Eu errei de menina, e eu vou voltar.', { h: 'serio' }],
  // 12
  j12_tel:     ['abril4', 'Esse é o telefone grande. Liga pra qualquer lugar. Até pra cima.', { h: 'orgulho' }],
  j12_vaga:    ['meteoro', 'EU SOU SÓ UM VAGA-LUME GRANDE! PODE CHEGAR PERTO!', { h: 'feliz' }],
  j12_vagaC:   ['meteoro', 'TÁ BOM. EU SOU UMA PEDRA. MAS UMA PEDRA SIMPÁTICA.', { h: 'triste' }],
  j12_vagaE:   ['lia', 'Vaga-lume não faz sombra no planeta, Papai Noel!', { h: 'chocada' }],
  j12_monta:   ['abril4', 'Mentira boa tem três partes: um lugar, um motivo e um carinho.', { h: 'serio' }],
  j12_fraca:   ['meteoro', 'HUM... NÃO SEI... TÁ COM CARA DE PRIMEIRO DE ABRIL.', { h: 'desconfiada' }],
  j12_todos:   ['lia', 'Todo mundo junto! Até os dinossauros! No três!', { h: 'maravilhada' }],
  j12_rugido:  ['rex', 'A festa é pra lá! Graaaur!', { h: 'orgulho' }],
  j12_tchau:   ['meteoro', 'TCHAU, BOLINHA AZUL! ATÉ O NATAL!', { h: 'feliz' }],
  // 13
  j13_polo:    ['noel', 'Em casa. Quer dizer... no lugar onde tinha uma casa.', { h: 'triste' }],
  j13_obra:    ['firmino', 'Dinossauro é guindaste! Eu retiro a multa! Quem quer crachá?', { h: 'maravilhada' }],
  j13_abril:   ['abril4', 'Atenção, Polo Norte! Hoje é Natal! ... E não é mentira!', { h: 'feliz' }],
  j13_noemia:  ['noemia', 'Sopa para cem pessoas e quarenta toneladas. Ainda bem que eu guardei.', { h: 'feliz' }],
  j13_presente:['rex', 'Eu abri! Sozinho! Com o dente! Ficou rasgado, mas eu abri!', { h: 'maravilhada' }],
  j13_fecha:   ['abril4', 'Quando o último passar, eu fecho. Do lado de cá. Posso ficar pro jantar?', { h: 'fofa' }],
  j13_cadeira: ['noel', 'A cadeira é de verdade. Pode sentar.', { h: 'fofa' }],
  j13_estrela: ['lia', 'Olha! Lá em cima! Ele tá dando tchau!', { h: 'maravilhada' }],
  j13_mae:     ['mae', 'E aí, filha, como foi na Era dos Dinossauros? ... O que é isso no seu capuz?', { h: 'surpresa' }],
  j13_sapo:    ['lia', 'Mãe, senta. É verdade, tá?', { h: 'fofa' }],
  j13_tele:    ['tele', 'Boa noite. Interrompemos a programação porque a menina do sofá está olhando para a gente. Oi, Lia.', { h: 'sinistra', voz: 'radio' }],
};
// em que pacote de voz cada capítulo mora
export const atoFala4 = (id) => { const c = +(/^j(\d+)_/.exec(id)?.[1] || 0); return c <= 3 ? 16 : c <= 5 ? 17 : c <= 8 ? 18 : c <= 11 ? 19 : 20; };

// Verdade ou mentira: quem disse, o que disse, se é verdade e o que dá para reparar antes de responder.
export const AFIRMA = {
  antena:  { fala: 'j1_antena',  v: 1, certo: 'j1_certo',   errado: 'j1_errado',   dica: 'Repare no barulho lá em cima.' },
  correio: { fala: 'j2_correio', v: 0, certo: 'j2_corC',    errado: 'j2_corE',     dica: 'Repare no prédio atrás dele.' },
  neve:    { fala: 'j4_neve',    v: 0, certo: 'j4_neveC',   errado: 'j4_neveE',    dica: 'Repare no rosto dele.' },
  areia:   { fala: 'j5_areia',   v: 1, certo: 'j5_areiaC',  errado: 'j5_areiaE',   dica: 'Repare no que está boiando ali.' },
  novelo:  { fala: 'j6_novelo',  v: 0, certo: 'j6_novC',    errado: 'j6_novE',     dica: 'Repare na boca dele.' },
  mau:     { fala: 'j10_f1',     v: 0, certo: 'j10_f1C',    errado: 'j10_f1E',     dica: 'Repare no que a lista diz.' },
  pedra:   { fala: 'j10_f2',     v: 1, certo: 'j10_f2C',    errado: 'j10_f2E',     dica: 'Repare que ele não está rindo.' },
  vaga:    { fala: 'j12_vaga',   v: 0, certo: 'j12_vagaC',  errado: 'j12_vagaE',   dica: 'Repare no tamanho dele.' },
};

// Caderno da Lia
export const PISTAS4 = {
  voz4:     { t: 'A mesma voz', d: 'Quem mentiu do Natal foi quem avisou dos dinossauros. E disse o nome.' },
  pegada4:  { t: 'Tudo pro mesmo lado', d: 'Os dinossauros não tão atacando. Tão fugindo, olhando pra trás.' },
  menino4:  { t: 'Um menino colorido', d: 'O Rex viu. Ele abriu o buraco e gritou: corram!' },
  lista4:   { t: 'Lista riscada', d: 'Um monte de nome de dinossauro. Só faltam três.' },
  estrela4: { t: 'Estrela com rabo', d: 'Fica no céu até de dia. E cresce.' },
  repete4:  { t: 'Eles só repetem', d: 'Os Raptores usam voz roubada. Novidade eles não sabem falar.' },
  rindo4:   { t: 'Avisou rindo', d: 'Ele avisou todo mundo, mas ninguém acredita em quem fala rindo.' },
};
export const SUSPEITOS4 = [];
