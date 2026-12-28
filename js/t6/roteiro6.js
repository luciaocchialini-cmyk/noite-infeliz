// Temporada 6, "Escola de Feitiços, Proibido Voar": mais 180 diálogos, numerados de 731 a 910. Cuidado: tem spoiler.
// Mesmo formato das outras temporadas: cada opção é [pergunta, resposta, humor de quem responde, humor de quem pergunta, extras].

export const PERSONAGENS6 = {
  pontualina:{ nome: 'Diretora Pontualina', cor: '#8a3f8f' },
  ambrosio:  { nome: 'Professor Ambrósio',  cor: '#3f4a7a' },
  tiburcio:  { nome: 'Tibúrcio',            cor: '#c8602a' },
  bento:     { nome: 'Bento',               cor: '#6a8aa8' },
  dora:      { nome: 'Dora',                cor: '#c04a7a' },
  dario:     { nome: 'Dário',               cor: '#4a7ac0' },
  jurema:    { nome: 'Jurema',              cor: '#3f8f4a' },
  cotinha:   { nome: 'Dona Cotinha',        cor: '#b5702a' },
  traca:     { nome: 'Dona Traça',          cor: '#8a6a4a' },
  barao:     { nome: 'Barão do Quadro',     cor: '#a8842a' },
  piacava:   { nome: 'Piaçava, a vassoura', cor: '#a86a2a' },
  bocarra:   { nome: 'Dona Bocarra',        cor: '#2f7a5a' },
  fechadura: { nome: 'Fechadura',           cor: '#6a6a7a' },
  fundadora: { nome: 'A Fundadora',         cor: '#6f7f8f' },
  livro:     { nome: 'Livro de Chamada',    cor: '#7a1f2f' },
  turma:     { nome: 'A turma toda',        cor: '#3f7f9f' },
};

let n = 730;
const no = (ato, quem, h, fala, ops, extra = {}) => ({ ato, quem, h, fala, opcoes: ops.map(([noel, r, hr, hn, x]) => ({ n: ++n, noel, r, h: hr, hn, ...x })), ...extra });
const P = { voz: 'professor' };

export const NOS6 = {
  // ───────────── 1. A carta que morde ─────────────
  carta6: no(26, 'mae', 'cansado', 'Filha, chegou carta. Quem manda carta hoje em dia? E por que ela mordeu o carteiro?', [
    ['Posso abrir?', 'Abre longe do café. Carta que morde a gente não abre perto de comida.', 'desconfiada', 'maravilhada'],
    ['Quem mandou?', 'Não tem remetente. Só diz: ao aluno que ainda falta.', 'pensando', 'pensando'],
    ['Hoje já tem aula mesmo?', 'Tem. Volta às aulas! Eu espero por este dia desde o primeiro dia das férias.', 'feliz', 'triste'],
  ], { eu: 'lia' }),
  lista6: no(26, 'lia', 'maravilhada', 'Papai Noel! A escola pediu uma vassoura, uma varinha e um acompanhante com boa saúde. O senhor serve?', [
    ['Eu tenho boa saúde às quintas.', 'Hoje é segunda. Vai assim mesmo.', 'ironia', 'ironia'],
    ['Que escola é essa?', 'Escola Vira-Lua! Eu procurei no mapa. O mapa ficou com vergonha e se dobrou sozinho.', 'pensando', 'desconfiada'],
    ['Eu não posso entrar lá como Papai Noel.', 'Então entra como aluno novo. Eu trouxe a mochila. A barba a gente esconde na gola.', 'orgulho', 'medo'],
  ]),
  disfarce6: no(26, 'cleide', 'chocada', 'Chefe... de mochila e gravatinha? Eu carrego presente. Eu não carrego vergonha.', [
    ['Eu tenho sete anos e meio.', 'Mil e setecentos, o senhor quer dizer.', 'ironia', 'orgulho'],
    ['A barba está aparecendo?', 'Parece que o senhor engoliu uma ovelha. Ninguém vai notar.', 'serio', 'medo'],
    ['Você fica de olho lá de cima?', 'Fico. Se eu ouvir grito, eu venho. Se eu ouvir tabuada, eu fujo.', 'orgulho', 'fofa'],
  ]),
  portao6: no(26, 'pontualina', 'orgulho', 'Sete horas em ponto! Bem-vindos à Vira-Lua, a única escola do mundo em que ninguém nunca faltou!', [
    ['Nunca? Nem com gripe?', 'Nunca. Cem por cento de presença. O Livro de Chamada não mente.', 'orgulho', 'surpresa'],
    ['Eu sou o Nicolauzinho, aluno novo.', 'Que menino robusto! E que gola mais... felpuda.', 'desconfiada', 'fofa'],
    ['Por que a escola não está no mapa?', 'Mapa é para quem se perde. Aqui ninguém se perde. Ninguém.', 'sinistra', 'pensando'],
  ]),

  // ───────────── 2. Quem falta? ─────────────
  regra6: no(26, 'pontualina', 'serio', 'Duas regras. É proibido voar. E é proibido fazer magia na frente dos outros.', [
    ['Mas esta não é uma escola de magia?', 'De magia discreta. Magia com plateia dá confusão.', 'serio', 'surpresa'],
    ['E se alguém olhar sem querer?', 'Os quadros olham. As estátuas olham. O gato olha, e depois ainda conta.', 'orgulho', 'medo'],
    ['O que acontece com quem é visto?', 'De dia, uma advertência. De noite... de noite ninguém fica fora da cama. Não é?', 'sinistra', 'desconfiada'],
  ]),
  tiburcio6: no(26, 'tiburcio', 'feliz', 'Oi! Eu sou o Tibúrcio! Hoje eu ainda não explodi nada! E olha que já são oito horas!', [
    ['Qual é o seu melhor feitiço?', 'Eu faço chover! O ruim é que é só em cima de mim.', 'orgulho', 'feliz'],
    ['Quem é o professor de feitiço?', 'Professor de feitiço? Não tem, não. Faz uns quarenta anos que a vaga tá aberta.', 'pensando', 'pensando'],
    ['De quem é aquela cadeira do fundo?', 'Que cadeira? ... Olha! Uma cadeira! Eu nunca tinha reparado.', 'surpresa', 'pensando'],
  ]),
  bento6: no(26, 'bento', 'medo', 'Oi. Vocês... tão me vendo?', [
    ['Claro! Como você se chama?', 'Bento. Obrigado por perguntar. Fazia tempo.', 'fofa', 'fofa'],
    ['Por que você se senta no fundo?', 'No fundo ninguém me chama. É bom. Quer dizer... era bom.', 'triste', 'pensando'],
    ['Quer lanchar com a gente?', 'Quero. Se eu ainda estiver aqui na hora do lanche.', 'fofa', 'feliz'],
  ], { voz: 'baixinho' }),
  chamada6: no(26, 'pontualina', 'feliz', 'Chamada feita! O Livro lê, vocês respondem, e eu nem preciso levantar os olhos. Não é prático?', [
    ['A senhora nunca olha para a turma?', 'Para quê? O Livro conta por mim. A conta sempre dá certo.', 'orgulho', 'surpresa'],
    ['Ontem eram trinta e três. Ele leu trinta e dois.', 'Então sempre foram trinta e dois. O Livro não erra, Nicolauzinho.', 'sinistra', 'desconfiada'],
    ['E o Bento? A cadeira dele está vazia!', 'Quem? Não temos nenhum Bento. Nunca tivemos.', 'neutro', 'chocada'],
  ]),

  // ───────────── 3. Três feitiços e uma rena ─────────────
  piacava6: no(26, 'piacava', 'desconfiada', 'Ai, que mão fria! Piaçava, vassoura de voo, trinta anos de armário. E o senhor, quanto pesa?', [
    ['Isso é pergunta que se faça?', 'Para quem vai carregar o senhor, é a única pergunta.', 'ironia', 'chocada'],
    ['O que acontece aqui de noite?', 'Eu fico no armário. Mas eu ouço. Um passo lento. E depois um sopro.', 'medo', 'pensando'],
    ['Por que é proibido voar?', 'Porque lá de cima dá para ver tudo. Até uma janela que ninguém sabe de que sala é.', 'pensando', 'desconfiada'],
  ]),
  varinha6: no(26, 'lia', 'orgulho', 'A minha varinha sabe três feitiços: Clarim, Puxavém e Destranca! Qual a gente treina primeiro?', [
    ['Clarim, para eu achar os meus óculos.', 'Eles tão no seu nariz. Funcionou!', 'ironia', 'pensando'],
    ['Puxavém. Mas com calma.', 'Calma não puxa nada. Olha! Veio a peruca do quadro!', 'surpresa', 'medo'],
    ['Destranca. Vai ser útil.', 'Abriu o cadeado, a lancheira e o zíper da sua mochila.', 'orgulho', 'orgulho'],
  ]),
  pocao6: no(26, 'cleide', 'orgulho', 'Bom dia, turma. Eu sou a professora substituta de poções. Quem perguntar do chifre fica sem recreio.', [
    ['Cleide! O que você está fazendo aqui?', 'Fui contratada em dois minutos. Ninguém reparou em nada. Esta escola não olha para ninguém, chefe.', 'desconfiada', 'chocada'],
    ['O que vai nessa poção?', 'Capim, limão e coragem. A coragem tá em falta. Eu pus mais capim.', 'serio', 'pensando'],
    ['Você tem certeza da receita?', 'Tenho. Se ficar verde, bebe. Se ficar olhando pra você, corre.', 'serio', 'medo'],
  ]),
  jurema6: no(26, 'jurema', 'serio', 'Cuidado onde pisa. Esta folhinha é tímida. Aquela ali é vingativa.', [
    ['Você fala com as plantas?', 'Falo. Elas escutam muito melhor que a diretora.', 'orgulho', 'fofa'],
    ['Você conhece um menino chamado Bento?', 'Não. Mas tem um vaso na estufa com esse nome. A letra é minha. Eu não lembro de ter escrito.', 'medo', 'pensando'],
    ['O que acontece quando toca o último sinal?', 'A gente vai dormir. Correndo. E ninguém diz por quê.', 'medo', 'desconfiada'],
  ]),

  // ───────────── 4. O prato a mais ─────────────
  cotinha6: no(27, 'cotinha', 'feliz', 'Fila única, meus amores! Hoje tem sopa de letrinhas. Cuidado, que ela responde.', [
    ['A minha sopa escreveu: socorro.', 'É normal. Come logo o S, que ela muda de ideia.', 'ironia', 'medo'],
    ['Quantos pratos a senhora faz?', 'Trinta e dois. E a minha mão sempre serve mais. Todo dia sobra prato, e eu não sei para quem é.', 'triste', 'pensando'],
    ['A senhora está chorando?', 'É a cebola, meu filho. ... Hoje nem tem cebola.', 'triste', 'fofa'],
  ]),
  dora6: no(27, 'dora', 'chocada', 'Esse lugar tá guardado! É do meu... É da minha... Ué. É de quem?', [
    ['Por que você guarda esse lugar?', 'Eu guardo todo dia. E corto o pão em dois. E durmo sozinha num beliche de dois.', 'triste', 'pensando'],
    ['Você tem um irmão?', 'Não! ... Eu acho que não. Por que me deu vontade de chorar?', 'chocada', 'desconfiada'],
    ['Posso me sentar aqui?', 'Pode. Mas só até ele voltar. ... Ele quem?', 'medo', 'fofa'],
  ]),
  cozinha6: no(27, 'lia', 'surpresa', 'Olha a parede! A Dona Cotinha faz um risco de giz para cada aluno. E tem risco que virou pó!', [
    ['Quantos viraram pó?', 'Onze. Onze riscos, e ninguém reparou.', 'medo', 'pensando'],
    ['Por que só você se lembra do Bento?', 'Porque eu perguntei o nome dele. E olhei pra cara dele.', 'pensando', 'pensando'],
    ['Vamos contar tudo para a diretora!', 'Contar o quê? Que sumiu uma pessoa que nunca existiu?', 'ironia', 'orgulho'],
  ]),
  gato6: no(27, 'pontualina', 'desconfiada', 'O Inspetor Bigode me contou que alguém abriu a cozinha com magia. Ele contou miando, mas eu entendi.', [
    ['Foi fome, diretora.', 'Fome se resolve ao meio-dia em ponto. São meio-dia e quatro.', 'serio', 'triste'],
    ['Esse gato é muito fofoqueiro.', 'Esse gato é o funcionário do mês. Há onze anos.', 'orgulho', 'bravo'],
    ['Os alunos estão sumindo!', 'Eu tenho cem por cento de presença. Cem por cento não some.', 'sinistra', 'serio'],
  ]),

  // ───────────── 5. O último sinal ─────────────
  sinal6: no(27, 'tiburcio', 'medo', 'O sinal! Corre! Quando toca o último, as portas se fecham sozinhas!', [
    ['Por que tanta pressa?', 'Porque depois do sinal alguém apaga as velas. Uma por uma.', 'medo', 'surpresa'],
    ['Você já viu quem é?', 'Ninguém nunca viu! A gente só ouve o sopro!', 'medo', 'desconfiada'],
    ['Você vai explodir alguma coisa?', 'Só o meu coração! Tchau!', 'chocada', 'medo'],
  ]),
  prof6: no(27, 'ambrosio', 'sinistra', 'Boa noite. Não precisam correr. Eu nunca corro.', [
    ['Quem é o senhor?', 'Professor Ambrósio. Feitiço, último horário. A menina... ainda está na lista?', 'sinistra', 'medo'],
    ['A gente só veio beber água!', 'De vassoura? Que sede mais alta.', 'ironia', 'medo'],
    ['Eu sou aluno novo!', 'Novo? Não. O senhor está atrasado. Muito atrasado.', 'sinistra', 'medo'],
  ], P),
  esconde6: no(27, 'lia', 'medo', 'Ele cheirou o ar! Ele sente cheiro de magia! Quanto mais a gente usa, mais perto ele chega!', [
    ['E que cheiro tem magia?', 'Fósforo apagado com bolo. Eu tô com medo e com fome.', 'medo', 'pensando'],
    ['Mas a vaga de professor não estava aberta?', 'Faz quarenta anos! Então quem é que tá dando aula?', 'chocada', 'desconfiada'],
    ['Como a gente escapa dele?', 'Ele nunca corre. Mas a gente corre!', 'orgulho', 'medo'],
  ]),
  barao6: no(27, 'barao', 'ironia', 'Psiu! Vocês dois! Eu vi tudo. Eu sempre vejo tudo. É o que me resta: eu não tenho pernas.', [
    ['O senhor vai contar para ele?', 'Depende. O senhor tem fofoca para trocar?', 'ironia', 'medo'],
    ['Quem é aquele homem?', 'Que homem? Quando ele passa, a vela apaga. No escuro, um quadro não vê nada. É humilhante.', 'bravo', 'pensando'],
    ['O senhor viu o Bento passar?', 'Vi um menino andando de mão dada com o escuro. E ele não parecia com medo.', 'pensando', 'desconfiada'],
  ]),

  // ───────────── 6. A biblioteca que anda ─────────────
  traca6: no(27, 'traca', 'bravo', 'Silêncio! Isto é uma biblioteca. E também é o meu almoço.', [
    ['A senhora come os livros?', 'Só os ruins. É por isso que esta biblioteca é tão boa.', 'orgulho', 'chocada'],
    ['Por que as estantes andam?', 'Vergonha. Emprestaram livro e ninguém devolveu. De noite elas mudam de lugar.', 'triste', 'surpresa'],
    ['Queremos o livro de matrículas.', 'Fica na estante do fundo. Quer dizer, no fundo de hoje.', 'pensando', 'serio'],
  ]),
  prof6b: no(27, 'ambrosio', 'sinistra', 'Com licença. Eu procuro uma aluna. Falta tão pouco para o Livro chegar à página dela.', [
    ['O que o senhor quer com ela?', 'Levar. Antes que seja tarde.', 'sinistra', 'bravo'],
    ['Ela não está aqui!', 'Está debaixo da mesa. O laço ficou de fora.', 'ironia', 'medo'],
    ['Olhe ali! Um aluno voando!', 'Onde? ... Ah. Muito bem. Nota sete.', 'surpresa', 'chocada'],
  ], P),
  matricula6: no(27, 'lia', 'chocada', 'Achei as matrículas! Tem nome aqui que vai ficando clarinho... B, E, N... Sumiu!', [
    ['Leia o primeiro da lista.', 'O primeiro tá em branco. Só sobrou a data. Faz quarenta anos.', 'pensando', 'pensando'],
    ['Quantos nomes estão em branco?', 'Onze. E o próximo já tá começando a clarear.', 'medo', 'medo'],
    ['Quem é o próximo?', 'Começa com L. Papai Noel... É uma palavra pequenininha.', 'medo', 'medo'],
  ]),
  traca6b: no(27, 'traca', 'pensando', 'Eu já provei uma ponta do Livro de Chamada. Tem gosto de borracha. Borracha com medo.', [
    ['Quem escreve naquele Livro?', 'Ninguém. Ele se escreve. E ele se apaga.', 'medo', 'pensando'],
    ['Como se salva um nome?', 'Nome só existe quando alguém chama. Então chame, meu bem. Chame alto.', 'fofa', 'serio'],
    ['A senhora se lembra dos alunos?', 'Eu só olhava para o papel. Foi esse o meu erro.', 'triste', 'fofa'],
  ]),

  // ───────────── 7. A estufa brava ─────────────
  jurema6b: no(28, 'jurema', 'medo', 'Vocês vieram na estufa de noite? Elas não gostam de visita sem flor. E flor, para elas, é ofensa.', [
    ['O que aquela grandona come?', 'Dever de casa. E quem não fez.', 'serio', 'medo'],
    ['Como a gente passa?', 'Tocando. Cada uma dorme com a sua música. Se errar, ela acorda a irmã.', 'pensando', 'pensando'],
    ['Onde está o vaso do Bento?', 'No fundo. Depois da carnívora. É sempre depois da carnívora.', 'cansado', 'serio'],
  ]),
  planta6: no(28, 'bocarra', 'maluca', 'Hummm! Carne de Natal!', [
    ['Eu sou duro e cheio de pelo!', 'Barba? Eca. Prende no dente.', 'tedio', 'medo'],
    ['A senhora aceita uma canção?', 'Aceito. Mas, se desafinar, eu aceito também um braço.', 'ironia', 'medo'],
    ['A senhora viu um menino chamado Bento?', 'Ele me regava. Com medo, mas regava. Depois ninguém mais se lembrou de mim.', 'triste', 'fofa'],
  ]),
  vaso6: no(28, 'lia', 'maravilhada', 'O vaso! E tem uma plaquinha com onze nomes! A Jurema escreveu tudo e depois esqueceu.', [
    ['Leia os nomes para mim.', 'Bento, Dário, Ciça, Toninho, Nair... E tem um que a terra cobriu.', 'pensando', 'serio'],
    ['Dário e Dora. Parece nome de gêmeos.', 'O lugar guardado! O pão em dois! Eu sabia que era gente!', 'chocada', 'pensando'],
    ['Tem um bilhete na terra. O que diz?', 'Não tenham medo do escuro. Eu deixei a porta encostada. E assina: A.', 'desconfiada', 'desconfiada'],
  ]),
  jurema6c: no(28, 'jurema', 'surpresa', 'Dário? ... Dário. Ai. Ai, eu lembro! Ele ria igual a um porco-espinho!', [
    ['Então falar o nome funciona!', 'Só funciona se a gente imaginar o rosto. Eu tô imaginando!', 'maravilhada', 'feliz'],
    ['Porco-espinho ri?', 'Ri. Aos pouquinhos, para não se furar.', 'fofa', 'pensando'],
    ['Não se esqueça dele de novo.', 'Escreve na minha mão! Rápido! Já tá ficando clarinho!', 'medo', 'serio'],
  ]),

  // ───────────── 8. Uma cama sobrando ─────────────
  dora6b: no(28, 'dora', 'chocada', 'Vocês falaram Dário? Fala de novo. Fala bem devagar.', [
    ['Dário. Ele é seu irmão gêmeo.', 'Ele ronca. Ele ronca e eu reclamo. Eu queria tanto reclamar.', 'triste', 'fofa'],
    ['Ele ri igual a um porco-espinho.', 'É ele! É a risada mais feia do mundo! Eu adoro!', 'feliz', 'feliz'],
    ['Nós vamos trazer o seu irmão de volta.', 'Promete? Porque eu já tô esquecendo o que você prometeu.', 'medo', 'serio'],
  ]),
  beliche6: no(28, 'tiburcio', 'desconfiada', 'Eu contei as camas. A diretora diz trinta e dois alunos. Tem quarenta e três camas. Cama sobrando dá mais medo que cama faltando.', [
    ['Você é bom de conta!', 'Eu tenho dez dedos. Já explodi dois. Voltaram.', 'orgulho', 'surpresa'],
    ['Alguém dormiu nesta cama?', 'Tá quentinha! E tem migalha. Fantasma não come pão.', 'pensando', 'pensando'],
    ['Quer ajudar a gente?', 'Quero! Eu distraio o professor. Distrair é explodir com boa intenção.', 'feliz', 'feliz'],
  ]),
  senha6: no(28, 'fechadura', 'serio', 'Senha. O que é, o que é: é todinho seu, mas os outros usam muito mais que você?', [
    ['A minha escova de dentes.', 'Eca. Espero que não. Tente outra vez.', 'chocada', 'pensando'],
    ['O meu nome.', 'Certo. Pode passar. E cuide bem do seu, que nome anda sumindo por aqui.', 'serio', 'orgulho', { certo: true }],
    ['O meu casaco.', 'Só se o senhor tiver irmão mais novo. Tente outra vez.', 'ironia', 'pensando'],
  ], { enigma: true }),
  nome6a: no(28, 'lia', 'medo', 'Papai Noel... o senhor se lembra do meu nome, né?', [
    ['Lia. Três letras, e nenhuma dorme cedo.', 'Fala ele de vez em quando. Só pra garantir.', 'fofa', 'fofa'],
    ['Como é que eu ia esquecer?', 'A Dora também não ia.', 'triste', 'surpresa'],
    ['Vou escrever na minha mão.', 'Escreve com a caneta boa. A de glitter.', 'feliz', 'orgulho'],
  ]),

  // ───────────── 9. O quadro fofoqueiro ─────────────
  barao6b: no(28, 'barao', 'feliz', 'Vocês voltaram! Eu guardei uma fofoca de quarenta anos. Está no ponto.', [
    ['Conte tudo, Barão.', 'Duas crianças. Pontualina e um menino magrinho. Grudados feito quadro e prego.', 'orgulho', 'maravilhada'],
    ['Quanto custa essa fofoca?', 'Virem-me para a janela. Há quarenta anos eu olho para um balde.', 'triste', 'desconfiada'],
    ['É verdade ou é intriga?', 'Meu jovem, eu fui pintado a óleo. Eu não minto. No máximo, eu escorro.', 'orgulho', 'desconfiada'],
  ]),
  foto6: no(28, 'lia', 'chocada', 'Olha a foto da turma! A diretora, pequenininha. E do lado dela tem um buraco em forma de menino.', [
    ['Alguém recortou a foto?', 'Não é recorte. É a foto que esqueceu dele.', 'medo', 'pensando'],
    ['O que está escrito atrás?', 'Eu e o meu melhor amigo. Hoje ele faltou. ... E mais nada.', 'triste', 'pensando'],
    ['Ela está de mão dada com ninguém.', 'E ela ainda fecha a mão assim. Eu reparei hoje cedo.', 'triste', 'triste'],
  ]),
  sono6: no(28, 'pontualina', 'dormindo', 'Presente... presente... todos presentes...', [
    ['Diretora, quem era o seu amigo?', 'Ele faltou... faltou uma semana inteira... e eu não reparei...', 'dormindo', 'pensando'],
    ['Para que serve o Livro?', 'Livro bonzinho... conta por mim... ninguém mais falta... ninguém...', 'dormindo', 'desconfiada'],
    ['Onde fica a sala que não está na planta?', 'Lá onde o relógio parou... sete e onze... silêncio...', 'dormindo', 'medo'],
  ], { voz: 'dormindo' }),
  prof6c: no(28, 'ambrosio', 'sinistra', 'Aluno Nicolau. Fora da cama. Com uma foto que não é sua.', [
    ['O buraco na foto é o senhor!', 'Que observador. Quase ninguém observa.', 'surpresa', 'orgulho'],
    ['O que o senhor fez com as crianças?', 'Aula. Elas precisavam de alguém que olhasse para elas.', 'serio', 'bravo'],
    ['Eu não tenho medo do senhor!', 'Não? A sua barba tem. Ela está fugindo pela gola.', 'ironia', 'medo'],
  ], P),

  // ───────────── 10. Proibido voar ─────────────
  piacava6b: no(29, 'piacava', 'medo', 'Lá fora? De noite? Com esse peso todo? Eu pedi aposentadoria, sabia?', [
    ['É só até ali, na torre.', 'Todo tombo começa com: é só até ali.', 'ironia', 'fofa'],
    ['Que janela era aquela que você viu?', 'Redonda. Acesa. Entre a biblioteca e o dormitório. E não tem porta nenhuma ali.', 'pensando', 'pensando'],
    ['Em janeiro eu começo a dieta.', 'Dizem isso desde a Idade Média.', 'tedio', 'orgulho'],
  ]),
  estatua6: no(29, 'fundadora', 'serio', 'Quem voa no meu pátio? Eu estou olhando. É só o que eu faço, há trezentos anos.', [
    ['Foi a senhora que fundou a escola?', 'Fundei. Com uma regra só. E não era nenhuma dessas.', 'orgulho', 'surpresa'],
    ['E qual era a regra?', 'Está escrita no relógio da torre. Alguém passou tinta por cima.', 'desconfiada', 'pensando'],
    ['A senhora pode fingir que não viu?', 'Posso piscar. Eu pisco bem devagar. Corra.', 'ironia', 'medo'],
  ]),
  letras6: no(29, 'lia', 'maravilhada', 'Tem letra voando! São as letras dos nomes! Elas não somem, elas fogem!', [
    ['Vamos pegar com a varinha!', 'O B tá gordo de vento! Pega o B!', 'feliz', 'orgulho'],
    ['Para onde elas voam?', 'Pra torre do relógio. Igual passarinho no fim da tarde.', 'fofa', 'maravilhada'],
    ['Esse D me mordeu!', 'É o D do Dário. A Dora bem que avisou.', 'ironia', 'chocada'],
  ]),
  cleide6: no(29, 'cleide', 'chocada', 'Chefe? De vassoura? Na frente de uma rena? Eu me sinto trocada.', [
    ['Cleide, é uma emergência!', 'Toda traição começa assim.', 'tedio', 'medo'],
    ['Você viu uma janela redonda acesa?', 'Vi. Tinha um monte de criança lá dentro, comendo pão e rindo. Achei que era recreio.', 'pensando', 'surpresa'],
    ['Eu prefiro mil vezes o trenó.', 'Repete. Eu quero gravar e pôr de despertador.', 'feliz', 'fofa'],
  ]),

  // ───────────── 11. A torre do relógio ─────────────
  relogio6: no(29, 'lia', 'surpresa', 'O relógio parou às sete e onze! Aqui tudo é pontual, menos o relógio!', [
    ['Dá para consertar?', 'Faltam as rodas dentadas. Da maior pra menor. Eu acho.', 'pensando', 'pensando'],
    ['O que tem embaixo desta tinta?', 'Letra antiga! Raspa com a varinha! Ninguém tá vendo!', 'maravilhada', 'desconfiada'],
    ['Que risquinhos são estes na parede?', 'Alguém contou os dias. Sete. Alguém pequeno ficou preso aqui uma semana.', 'triste', 'pensando'],
  ]),
  tiburcio6b: no(29, 'tiburcio', 'medo', 'Gente! A diretora mandou tocar a chamada final! Hoje! À meia-noite!', [
    ['O que é a chamada final?', 'O Livro lê todo mundo de uma vez. Quem estiver clarinho... some.', 'medo', 'medo'],
    ['Quanto tempo a gente tem?', 'Quarenta minutos. Ou quatro. Eu explodi o meu relógio.', 'chocada', 'serio'],
    ['Esconda todo mundo!', 'Embaixo da cama cabem seis. Eu medi. Com sete, explode.', 'serio', 'serio'],
  ]),
  verdade6: no(29, 'lia', 'chocada', 'Olha a regra de verdade! Aqui a magia só dá certo quando alguém olha por você!', [
    ['Mas a diretora disse o contrário!', 'Ela inventou a outra depois. Depois do menino da torre.', 'pensando', 'surpresa'],
    ['Então por que a nossa funcionou escondida?', 'Porque eu tô sempre olhando pro senhor. E o senhor pra mim.', 'fofa', 'pensando'],
    ['Então o Livro...', 'O Livro olha por todo mundo. Aí ninguém mais olha pra ninguém.', 'triste', 'desconfiada'],
  ]),
  prof6d: no(29, 'ambrosio', 'triste', 'A menina está ficando transparente. Venham comigo. Por favor. Eu nunca digo por favor duas vezes.', [
    ['Fique longe dela!', 'Se eu ficar longe, amanhã o senhor vai perguntar: longe de quem?', 'serio', 'bravo'],
    ['Para onde o senhor quer levar a Lia?', 'Para a única sala que o Livro não conhece.', 'serio', 'medo'],
    ['Por que o senhor nunca corre?', 'Eu esperei sete dias que alguém corresse por mim. Perdi o costume.', 'triste', 'pensando'],
  ], P),

  // ───────────── 12. A sala que não está na planta ─────────────
  bento6b: no(29, 'bento', 'maravilhada', 'Vocês vieram! Vocês lembraram do meu nome!', [
    ['Bento! Você está bem?', 'Tô! Aqui tem aula de verdade! O professor olha pra todo mundo!', 'feliz', 'feliz'],
    ['Vocês estão presos aqui?', 'Não. A gente tá guardado. Lá fora ninguém vê a gente.', 'serio', 'medo'],
    ['Onde está o Dário?', 'Rindo ali no canto. Não tá ouvindo? Parece um porco-espinho.', 'ironia', 'serio'],
  ]),
  dario6: no(29, 'dario', 'triste', 'A minha irmã... ainda guarda o meu lugar?', [
    ['Todo dia. E corta o pão em dois.', 'Com a casca pro meu lado? Ela sabe que eu gosto da casca!', 'fofa', 'fofa'],
    ['Ela sente saudade do seu ronco.', 'Eu não ronco! Ela que ronca! ... Ela disse isso?', 'surpresa', 'ironia'],
    ['Volte com a gente!', 'Eu já voltei uma vez. Gritei do lado dela. Ela só ajeitou a franja. Achou que era vento.', 'triste', 'serio'],
  ]),
  prof6e: no(29, 'ambrosio', 'fofa', 'Sentem-se. Eu devo uma explicação. E um pedido de desculpas pelos sustos.', [
    ['O senhor foi o primeiro a sumir?', 'Fiquei preso na torre por sete dias, e ninguém deu falta. O Livro nasceu por minha causa.', 'triste', 'pensando'],
    ['Por que o senhor apagava as velas?', 'O Livro enxerga pela luz. No escuro, ele pula a página. Era um dia a mais para cada criança.', 'serio', 'desconfiada'],
    ['Por que não contou logo para a gente?', 'Eu conto há quarenta anos. Mas só escuta quem olha. A Lia foi a primeira.', 'fofa', 'bravo'],
  ]),
  atrasado6: no(29, 'ambrosio', 'pensando', 'E o senhor, Nicolau? Nunca estranhou que ninguém vê o senhor?', [
    ['Eu trabalho à noite!', 'Todo mundo diz isso. Eu também dizia.', 'ironia', 'orgulho'],
    ['As crianças dormem quando eu chego.', 'Há séculos. Até o dia em que uma menina desceu a escada e olhou.', 'fofa', 'fofa'],
    ['Do que o senhor está falando?', 'Da carta. Ao aluno que ainda falta. Ela não era para a menina.', 'serio', 'medo'],
  ]),

  // ───────────── 13. Todos presentes ─────────────
  diretora6: no(30, 'pontualina', 'sinistra', 'Meia-noite em ponto. Que beleza. Todos presentes.', [
    ['A senhora se esqueceu do Ambrósio!', 'Am... Esse nome me dá dor de cabeça. Todo dia. Às sete e onze.', 'cansado', 'bravo'],
    ['O Livro está apagando as crianças!', 'O Livro cuida! Uma vez eu não cuidei, e alguém... alguém... quem?', 'medo', 'serio'],
    ['Levante os olhos, Pontualina!', 'Eu não consigo. Se eu olhar, vai faltar alguém.', 'triste', 'fofa'],
  ]),
  livro6: no(30, 'livro', 'sinistra', 'Lia... Lia... Li... L...', [
    ['Presente! Ela está presente!', 'Quem?', 'sinistra', 'bravo'],
    ['Feche esse Livro agora!', 'Eu fecho quando a conta der certo. Falta tirar uma.', 'sinistra', 'furiosa'],
    ['O que você quer?', 'Nenhuma falta. Nenhum barulho. Nenhum aluno.', 'sinistra', 'medo'],
  ], { voz: 'livro' }),
  esquece6: no(30, 'lia', 'medo', 'Papai Noel? Por que o senhor tá me olhando desse jeito?', [
    ['Desculpe, menina. Você se perdeu?', 'Não! Sou eu! A do presente errado! A da birra!', 'chocada', 'fofa'],
    ['Eu conheço você?', 'O senhor conhece a minha mãe, o meu coelho e o meu pior dia!', 'triste', 'pensando'],
    ['Espere. Está na ponta da língua.', 'Olha a sua mão! O senhor escreveu na mão!', 'medo', 'pensando'],
  ]),
  mao6: no(30, 'lia', 'triste', 'Lê a mão! Rápido! Como é que eu me chamo?', [
    ['Bia?', 'Quase! É outra letra! Olha de novo!', 'medo', 'pensando'],
    ['Lua?', 'É bonito, mas não! Olha pra mim! Olha pra minha cara!', 'triste', 'pensando'],
    ['Lia.', 'ISSO! Mais alto! Mais alto!', 'maravilhada', 'chocada', { certo: true }],
  ], { enigma: true }),

  // ───────────── 14. Todo mundo olhando ─────────────
  plano6: no(30, 'ambrosio', 'serio', 'Para acordar os nomes é preciso magia com plateia. A escola inteira olhando. A menina tem coragem?', [
    ['E a regra?', 'Hoje eu retiro a advertência.', 'ironia', 'desconfiada'],
    ['E se der errado?', 'Vai dar errado na frente de todo mundo. É assim que se aprende.', 'fofa', 'medo'],
    ['Eu vou precisar da vassoura.', 'Então é proibido voar... baixo.', 'feliz', 'orgulho'],
  ], { eu: 'lia' }),
  turma6: no(30, 'tiburcio', 'surpresa', 'Todo mundo aqui! De pijama! E agora, a gente olha pra onde?', [
    ['Olhem para quem está do lado!', 'Do lado? ... Ei! Você tem sarda! Você sempre teve sarda?', 'maravilhada', 'orgulho'],
    ['Olhem para a Lia!', 'Ela tá voando! Na frente da diretora! Que lindo! Que perigo!', 'maravilhada', 'orgulho'],
    ['Fiquem de olhos bem abertos!', 'Eu não vou nem piscar! ... Tá ardendo!', 'chocada', 'serio'],
  ]),
  livro6b: no(30, 'livro', 'furiosa', 'Parem de olhar! Vocês estão borrando a minha conta!', [
    ['Bento! Presente!', 'Não... Esse eu já apaguei...', 'medo', 'orgulho'],
    ['Dário! Presente!', 'Trinta e dois... trinta e três... Não! A conta!', 'medo', 'orgulho'],
    ['Ambrósio! Presente!', 'Esse NÃO! Esse foi o primeiro!', 'furiosa', 'orgulho'],
  ], { voz: 'livro' }),
  amigos6: no(30, 'pontualina', 'chocada', 'Ambrósio? ... Você cresceu. Você cresceu, e eu não vi.', [
    ['Olhe bem para ele, diretora.', 'Eu achei que ele tinha ido para casa. Sete dias. Eu fui brincar, e foram sete dias.', 'triste', 'fofa'],
    ['Diga o que ficou guardado.', 'Eu fiz um Livro para nunca mais perder ninguém. E perdi todo mundo. Desculpa.', 'triste', 'serio'],
    ['Ele ficou por perto o tempo todo.', 'Era você. Toda noite alguém apagava a minha vela e puxava o meu cobertor.', 'fofa', 'fofa'],
  ]),

  // ───────────── 15. Presente! ─────────────
  livre6: no(30, 'lia', 'serio', 'O Livro fechou. Agora falta decidir: o que a gente faz com ele?', [
    ['Vamos chamar nome por nome, em voz alta.', 'Um por um, olhando no olho. Vai demorar, né? Que bom que vai demorar.', 'fofa', 'fofa', { fim: 'nome' }],
    ['Vamos apagar o Livro inteiro!', 'Inteiro? Com o nome de todo mundo dentro? ... Ai. Já apagou.', 'chocada', 'orgulho', { fim: 'apaga' }],
    ['Escreva o meu nome no lugar do dela.', 'Nicolau... Mas aí o senhor é que vira aluno! Com prova de matemática e tudo!', 'surpresa', 'serio', { fim: 'aluno' }],
  ]),
  despede6: no(30, 'ambrosio', 'fofa', 'Vou sentir falta de assustar. Eu era bom naquilo.', [
    ['O senhor era ótimo. Eu ainda estou tremendo.', 'Obrigado. Eu ensaiava no espelho. Ele também não me via.', 'feliz', 'feliz'],
    ['E a vaga de professor de feitiço?', 'Ocupada. Depois de quarenta anos. Com crachá e tudo.', 'orgulho', 'pensando'],
    ['Por que a Lia enxergou o senhor?', 'Porque um dia ela esperou acordada por alguém que ninguém vê. Ela tem prática.', 'fofa', 'fofa'],
  ]),
  mae6: no(30, 'mae', 'feliz', 'E aí, filha? Como foi o primeiro dia de aula?', [
    ['Legal. Voei, quase sumi e tem dever.', 'Que bom. Lava a mão. Dever de quê?', 'tedio', 'cansado'],
    ['Mãe, olha pra mim.', 'Tô olhando. ... Você cresceu hoje, sabia? Um tiquinho assim.', 'fofa', 'fofa'],
    ['Fiz um amigo que senta no fundo.', 'Chama ele para lanchar. Quem senta no fundo sempre tem fome.', 'fofa', 'feliz'],
  ], { eu: 'lia' }),
  presente6: no(30, 'lia', 'pensando', 'Papai Noel, a carta era mesmo pro senhor. Por que o senhor faltou tantos anos?', [
    ['Eu achei que ninguém tinha dado falta.', 'Eu dei. Eu sempre dou.', 'fofa', 'triste'],
    ['Eu tinha muito presente para entregar.', 'Presente é o que a gente responde na chamada! O senhor confundiu tudo!', 'ironia', 'orgulho'],
    ['Eu tinha vergonha da barba.', 'Barba de sete anos é estranho mesmo.', 'ironia', 'triste'],
  ]),
};

export const FALAS6 = {
  // 1
  e1_morde:   ['mae', 'Pronto, parou de morder. Agora tá lambendo o selo.', { h: 'surpresa' }],
  e1_le:      ['lia', 'Ao aluno que ainda falta. As aulas começam hoje. Traga vassoura, varinha e alguém que olhe por você.', { h: 'maravilhada' }],
  e1_vai:     ['lia', 'Segura a barba, Papai Noel! A escola é em cima daquela nuvem!', { h: 'feliz' }],
  e1_pousa:   ['noel', 'Ho, ho... quer dizer: oi, galera. É assim que criança fala?', { h: 'orgulho' }],
  e1_placa:   ['lia', 'Escola de Feitiços Vira-Lua. Proibido voar. Ué! Então pra que a vassoura?', { h: 'desconfiada' }],
  // 2
  e2_olho:    ['lia', 'Tá vendo o olho no alto da tela? Fechado, ninguém tá olhando. Aberto, nada de magia!', { h: 'serio' }],
  e2_quadro:  ['barao', 'Aluno novo? Endireite essa gola. Eu estou olhando.', { h: 'ironia' }],
  e2_gato:    ['lia', 'O gato usa boné de inspetor! Que fofo. Que perigo.', { h: 'fofa' }],
  e2_senta:   ['pontualina', 'Sentados! O Livro vai chamar.', { h: 'serio' }],
  e2_l1:      ['livro', 'Tibúrcio. Jurema. Dora.', { h: 'neutro', voz: 'livro' }],
  e2_pres:    ['turma', 'Presente!', { h: 'feliz' }],
  e2_l2:      ['livro', 'Lia.', { h: 'neutro', voz: 'livro' }],
  e2_lia:     ['lia', 'Presente! ... Ué. Ele não chamou o Bento.', { h: 'desconfiada' }],
  e2_fundo:   ['lia', 'Ele tava ali, Papai Noel. No fundo. Agora mesmo!', { h: 'chocada' }],
  e2_carteira:['lia', 'A carteira ainda tá quentinha. E tem um B riscado na madeira.', { h: 'pensando' }],
  // 3
  e3_vai:     ['lia', 'Aula de feitiço sem professor. A gente vai ter que se virar!', { h: 'orgulho' }],
  e3_clarim:  ['lia', 'Desenha a luzinha no ar e fala: Clarim!', { h: 'feliz' }],
  e3_puxa:    ['lia', 'Agora um gancho: Puxavém!', { h: 'feliz' }],
  e3_abre:    ['lia', 'E uma chave: Destranca!', { h: 'feliz' }],
  e3_bom:     ['noel', 'Funcionou! Saiu faísca até da barba!', { h: 'maravilhada' }],
  e3_erra:    ['lia', 'Esse virou espirro. Tenta de novo!', { h: 'ironia' }],
  e3_sobe:    ['piacava', 'Segura firme! E encolhe a barriga nas curvas!', { h: 'medo' }],
  e3_voou:    ['noel', 'Estou voando! Sem rena! Não contem para a Cleide!', { h: 'feliz' }],
  e3_verde:   ['cleide', 'Ficou verde! Eu não acredito. Quer dizer: exatamente como eu planejei.', { h: 'surpresa' }],
  e3_corre:   ['cleide', 'Tá olhando pra mim. A poção tá olhando pra mim. Acabou a aula.', { h: 'medo' }],
  // 4
  e4_fome:    ['lia', 'Hora da merenda! Vamos sentar com alguém que tá sozinho.', { h: 'feliz' }],
  e4_chave:   ['lia', 'A cozinha tá trancada. Destranca! Mas só com o olho fechado, hein?', { h: 'serio' }],
  e4_conta:   ['lia', 'Trinta e dois pratos na fila. E onze sozinhos na bancada, esfriando.', { h: 'pensando' }],
  e4_flagra:  ['pontualina', 'Magia! No corredor! Com plateia! Advertência!', { h: 'bravo' }],
  e4_flagra2: ['barao', 'Eu vi! Eu vi! Eu vou contar!', { h: 'feliz' }],
  e4_dora:    ['dora', 'Moço... se você achar o dono deste lugar, fala que eu guardei.', { h: 'triste' }],
  // 5
  e5_sinal:   ['pontualina', 'Atenção, alunos. Este é o último sinal. Boa noite. Todos presentes.', { h: 'neutro', voz: 'corneta' }],
  e5_fecha:   ['lia', 'As portas trancaram! E a gente tá do lado de fora do dormitório!', { h: 'medo' }],
  e5_sopro:   ['lia', 'As velas... Tão apagando sozinhas. E tão vindo pra cá.', { h: 'medo' }],
  e5_corre:   ['lia', 'Corre! Se esconde! E nada de varinha!', { h: 'medo' }],
  e5_armario: ['lia', 'Entra no armário! Prende a respiração! Prende a barba!', { h: 'medo' }],
  e5_passou:  ['lia', 'Ele parou aqui na frente. Ele... arrumou o tapete. E foi embora.', { h: 'surpresa' }],
  e5_boa:     ['ambrosio', 'Durmam bem, crianças. O Livro ainda está com fome.', { h: 'sinistra', voz: 'professor' }],
  e5_chave:   ['barao', 'A biblioteca nunca tranca. Livro não foge. Quase nunca.', { h: 'ironia' }],
  // 6
  e6_anda:    ['lia', 'A estante se mexeu! Ela tá envergonhada!', { h: 'surpresa' }],
  e6_ordem:   ['traca', 'Quer passar? Arrume as estantes. Elas só abrem caminho para quem lê a lombada.', { h: 'serio' }],
  e6_certo:   ['traca', 'Hummm. Delícia. Quer dizer: correto.', { h: 'feliz' }],
  e6_vem:     ['lia', 'O sopro! Ele tá vindo! Debaixo da mesa!', { h: 'medo' }],
  e6_nome:    ['lia', 'L, I, A. Papai Noel... a próxima sou eu.', { h: 'triste' }],
  e6_noel:    ['noel', 'Nem por cima da minha mochila.', { h: 'bravo' }],
  // 7
  e7_vai:     ['lia', 'A estufa fica no fim do corredor. E os quadros tão todos acordados.', { h: 'desconfiada' }],
  e7_dorme:   ['jurema', 'Dormiu! Agora anda na ponta do pé. Ela tem sono leve e dente pesado.', { h: 'feliz' }],
  e7_acorda:  ['jurema', 'Errou! Acordou a irmã! Pra trás!', { h: 'medo' }],
  e7_bocarra: ['bocarra', 'Que musiquinha boa... Eu vou fechar só um olho. E a boca.', { h: 'dormindo' }],
  e7_bento:   ['bocarra', 'Se acharem o menino, digam que a terra está seca.', { h: 'triste' }],
  e7_corre:   ['jurema', 'Ele tá na porta da estufa! Eu vou fingir que sou uma samambaia!', { h: 'medo' }],
  // 8
  e8_vai:     ['lia', 'A gente precisa contar pra Dora. No dormitório, antes que ela esqueça de novo.', { h: 'serio' }],
  e8_ronco:   ['lia', 'Todo mundo dormindo. Na ponta do pé, Papai Noel. O senhor é bom nisso.', { h: 'fofa' }],
  e8_conta:   ['noel', 'Onze camas arrumadas. Com o cobertor dobrado do mesmo jeito. Alguém cuida delas.', { h: 'pensando' }],
  e8_explode: ['tiburcio', 'Professor! Socorro! Eu espirrei e a pia virou um pato!', { h: 'orgulho' }],
  e8_pato:    ['ambrosio', 'Um pato. De novo. Eu já vou, Tibúrcio.', { h: 'cansado', voz: 'professor' }],
  e8_mao:     ['lia', 'Papai Noel, olha a minha mão contra a vela. Dá pra ver a vela.', { h: 'medo' }],
  // 9
  e9_vira:    ['barao', 'Uma janela! Uma árvore! Uma nuvem! Eu vou chorar tinta!', { h: 'maravilhada' }],
  e9_onde:    ['barao', 'A foto fica na diretoria. Atrás do sino. Ela dorme em cima da mesa, então vão pelo alto.', { h: 'orgulho' }],
  e9_quieto:  ['lia', 'Ela dorme sentada! Com o Livro no colo! Não pisa no gato!', { h: 'medo' }],
  e9_pega:    ['lia', 'Puxavém! ... Vem, foto. Vem quietinha.', { h: 'serio' }],
  e9_nome:    ['lia', 'O professor do escuro tava na foto. Papai Noel, ele estudou aqui!', { h: 'chocada' }],
  e9_foge:    ['piacava', 'Pela janela! Pela janela! Eu nunca pensei que eu fosse dizer isso!', { h: 'medo' }],
  // 10
  e10_sobe:   ['noel', 'Ho, ho, hooo! Ninguém viu isso, viu?', { h: 'feliz' }],
  e10_farol:  ['lia', 'As corujas de pedra acendem o olho! Foge da luz delas!', { h: 'medo' }],
  e10_pega:   ['lia', 'Peguei uma letra! Ela faz cócega!', { h: 'feliz' }],
  e10_cai:    ['piacava', 'Ai! Eu disse curva, não parede!', { h: 'bravo' }],
  e10_janela: ['lia', 'Ali! A janela redonda! Tem luz! Tem... sombra de criança!', { h: 'chocada' }],
  e10_apaga:  ['lia', 'Apagou. Alguém viu a gente e soprou a vela.', { h: 'desconfiada' }],
  // 11
  e11_roda:   ['lia', 'Encaixou! O relógio espirrou!', { h: 'feliz' }],
  e11_anda:   ['noel', 'Sete e onze... sete e doze! Quarenta anos depois, sete e doze!', { h: 'maravilhada' }],
  e11_regra:  ['lia', 'Aqui... um... olha... pelo outro. É isso que tava embaixo da tinta!', { h: 'maravilhada' }],
  e11_some:   ['lia', 'Papai Noel! O meu pé! Cadê o meu pé?', { h: 'chocada' }],
  e11_vem:    ['noel', 'Está bem. Nós vamos com o senhor. Mas eu vou de mão dada com ela.', { h: 'serio' }],
  // 12
  e12_onde:   ['lia', 'Na planta aqui não tem nada. Só um pedaço em branco. Igual ao nome dele.', { h: 'pensando' }],
  e12_abre:   ['ambrosio', 'Não precisa de feitiço. É só empurrar. Ninguém nunca empurrou.', { h: 'fofa' }],
  e12_turma:  ['turma', 'Boa noite, Lia!', { h: 'feliz' }],
  e12_onze:   ['noel', 'Onze crianças. Todas aqui. Com cobertor, pão e lição de casa.', { h: 'maravilhada' }],
  e12_carta:  ['lia', 'Primeira página: Nicolau. Primeiro ano. Faltou.', { h: 'chocada' }],
  e12_noel:   ['noel', 'Eu? Mas... Eu achava que era tímido.', { h: 'chocada' }],
  e12_sino:   ['ambrosio', 'O sino. Ela começou mais cedo. Corram. Hoje até eu corro.', { h: 'medo' }],
  // 13
  e13_corre:  ['ambrosio', 'Desculpem o ritmo. Faz quarenta anos que eu não corro.', { h: 'medo' }],
  e13_le:     ['livro', 'Tibúrcio. Jurema. Dora. Cotinha.', { h: 'sinistra', voz: 'livro' }],
  e13_cresce: ['pontualina', 'Ele nunca ficou desse tamanho. Livro? Livro, senta!', { h: 'medo' }],
  e13_apaga:  ['lia', 'Papai Noel, segura a minha mão! Não solta!', { h: 'medo' }],
  e13_quem:   ['noel', 'Que engraçado. Eu estava segurando alguma coisa.', { h: 'pensando' }],
  e13_mao:    ['noel', 'Tem uma coisa escrita na minha mão. Com glitter.', { h: 'surpresa' }],
  e13_volta:  ['noel', 'LIA! A Lia! A minha Lia! Presente!', { h: 'furiosa' }],
  e13_voltou: ['lia', 'O senhor gritou tão alto que o meu pé voltou.', { h: 'fofa' }],
  // 14
  e14_vai:    ['lia', 'Eu vou voar na frente de todo mundo. De propósito. A minha mãe não pode saber.', { h: 'orgulho' }],
  e14_acende: ['ambrosio', 'Hoje ninguém apaga nada. Acendam todas as velas!', { h: 'orgulho' }],
  e14_olha:   ['turma', 'A gente tá vendo você, Lia!', { h: 'feliz' }],
  e14_nome1:  ['livro', 'Não olhem! Eu conto! Eu conto por vocês!', { h: 'furiosa', voz: 'livro' }],
  e14_nome2:  ['livro', 'Vocês vão se esquecer! Todo mundo esquece!', { h: 'medo', voz: 'livro' }],
  e14_dora:   ['dora', 'DÁRIO! Você tá roncando acordado!', { h: 'maravilhada' }],
  e14_dario:  ['dario', 'E você guardou a casca!', { h: 'feliz' }],
  e14_fecha:  ['livro', 'A conta... não... fecha...', { h: 'triste', voz: 'livro' }],
  e14_prof:   ['ambrosio', 'Boa noite, Pontualina. Eu não faltei. Eu só não fui visto.', { h: 'fofa' }],
  // 15
  e15_manha:  ['pontualina', 'Bom dia. Hoje eu faço a chamada. Com os olhos.', { h: 'fofa' }],
  e15_bento:  ['pontualina', 'Bento.', { h: 'fofa' }],
  e15_bentor: ['bento', 'Presente! Eu tô na frente! Eu sentei na frente!', { h: 'feliz' }],
  e15_amb:    ['pontualina', 'Ambrósio.', { h: 'fofa' }],
  e15_ambr:   ['ambrosio', 'Presente. Desculpe o atraso.', { h: 'fofa' }],
  e15_nic:    ['pontualina', 'Nicolau.', { h: 'fofa' }],
  e15_nicr:   ['noel', 'Presente! Ho, ho... presente!', { h: 'maravilhada' }],
  e15_apaga:  ['tiburcio', 'Ninguém lembra o próprio nome? Então eu me chamo Capitão Trovão!', { h: 'orgulho' }],
  e15_apaga2: ['bento', 'E eu... eu quero ser Bento. Agora fui eu que escolhi.', { h: 'fofa' }],
  e15_apaga3: ['pontualina', 'Muito prazer, turma. Eu sou... Quem quer me ajudar a escolher?', { h: 'feliz' }],
  e15_aluno:  ['pontualina', 'Nicolau, sete vezes oito?', { h: 'serio' }],
  e15_aluno2: ['noel', 'Depende. É para embrulhar?', { h: 'medo' }],
  e15_aluno3: ['lia', 'Eu assinei a sua dispensa, Papai Noel. Mas só até o ano que vem.', { h: 'ironia' }],
  e15_cleide: ['cleide', 'Chefe, eu pedi demissão. A poção queria aumento.', { h: 'tedio' }],
  e15_piaca:  ['piacava', 'Vai com cuidado. E volta. Eu nunca disse isso para ninguém.', { h: 'fofa' }],
  e15_barao:  ['barao', 'Que final! Eu vou contar para todo mundo. Agora eu tenho janela.', { h: 'feliz' }],
  e15_postal: ['lia', 'Caiu um cartão da carta! Vem da Lua. Diz assim: vocês esqueceram uma pessoa aqui.', { h: 'chocada' }],
  e15_lua:    ['noel', 'Da Lua? Eu nunca fui à Lua. ... Eu acho.', { h: 'medo' }],
  // o professor na ronda
  pf_boa:     ['ambrosio', 'Boa noite. Tem alguém acordado?', { h: 'sinistra', voz: 'professor' }],
  pf_cheiro:  ['ambrosio', 'Fósforo apagado. E bolo. Que imprudência.', { h: 'desconfiada', voz: 'professor' }],
  pf_vi:      ['ambrosio', 'Ah. Aí está a menina.', { h: 'sinistra', voz: 'professor' }],
  pf_vi2:     ['ambrosio', 'Por favor, não corram. O chão foi encerado.', { h: 'sinistra', voz: 'professor' }],
  pf_calma:   ['ambrosio', 'Eu tenho todo o tempo do mundo. Vocês não.', { h: 'sinistra', voz: 'professor' }],
  pf_calma2:  ['ambrosio', 'Já é tarde. É muito mais tarde do que parece.', { h: 'sinistra', voz: 'professor' }],
  pf_sumiu:   ['ambrosio', 'Sumiram. Todo mundo some.', { h: 'triste', voz: 'professor' }],
  pf_barulho: ['ambrosio', 'Isso foi um passo. Ou um rato de botas.', { h: 'desconfiada', voz: 'professor' }],
  pf_vela:    ['ambrosio', 'Mais uma. Boa noite, velinha.', { h: 'fofa', voz: 'professor' }],
  pf_vela2:   ['ambrosio', 'Quem acendeu esta vela? O Livro vai ver.', { h: 'bravo', voz: 'professor' }],
  pf_isca:    ['ambrosio', 'Curioso. Aquele barulho sabe assobiar.', { h: 'surpresa', voz: 'professor' }],
  pf_pego:    ['ambrosio', 'Peguei. Para a cama. E escovem os dentes.', { h: 'sinistra', voz: 'professor' }],
  pf_pego2:   ['ambrosio', 'Menos dez pontos. Eu nem sei para quem, mas menos dez.', { h: 'ironia', voz: 'professor' }],
  pf_pego3:   ['ambrosio', 'Correr no corredor. Duas vezes. Que tristeza.', { h: 'cansado', voz: 'professor' }],
  // a Lia avisa
  el_vem:     ['lia', 'Ele tá vindo! Se esconde!', { h: 'medo' }],
  el_olho:    ['lia', 'Agora não! Tem gente olhando!', { h: 'serio' }],
  el_visto:   ['lia', 'Viram a gente fazendo magia! Ele vai vir!', { h: 'medo' }],
  el_isca:    ['lia', 'Assobio! Ele foi olhar pro lado errado!', { h: 'feliz' }],
  el_cheiro:  ['lia', 'Tá cheirando a bolo. Para um pouco com a varinha!', { h: 'medo' }],
  el_safe:    ['lia', 'Ufa. Ele foi embora.', { h: 'feliz' }],
  pv_voa:     ['piacava', 'Lá vamos nós. Cuidado com o lustre.', { h: 'tedio' }],
  pv_teto:    ['piacava', 'Isso é o teto. O teto é duro.', { h: 'bravo' }],
};
// em que pacote de voz cada capítulo mora
export const atoFala6 = (id) => { const c = +(/^e(\d+)_/.exec(id)?.[1] || 0); return !c ? 26 : c <= 3 ? 26 : c <= 6 ? 27 : c <= 9 ? 28 : c <= 12 ? 29 : 30; };

// Caderno da Lia
export const PISTAS6 = {
  envelope6: { t: 'Ao aluno que ainda falta', d: 'A carta não tem o meu nome. Nem o de quem mandou.' },
  cadeira6:  { t: 'A cadeira do fundo', d: 'O Bento sentava aqui. A escola diz que ele nunca existiu.' },
  vaga6:     { t: 'Vaga aberta', d: 'Faz quarenta anos que não tem professor de feitiço.' },
  janela6:   { t: 'A janela sem sala', d: 'Redonda, acesa, entre a biblioteca e o dormitório.' },
  prato6:    { t: 'Onze pratos', d: 'A Dona Cotinha faz comida para gente que ninguém lembra.' },
  velas6:    { t: 'O sopro', d: 'O professor apaga as velas. No escuro, os quadros não veem nada.' },
  matr6:     { t: 'Nomes clarinhos', d: 'Onze apagados. O próximo é pequenininho. É o meu.' },
  chamar6:   { t: 'Chame alto', d: 'A Dona Traça disse: nome só existe quando alguém chama.' },
  vaso6p:    { t: 'Assinado: A.', d: 'Não tenham medo do escuro. Eu deixei a porta encostada.' },
  camas6:    { t: 'Camas quentinhas', d: 'Onze camas sobrando, e alguém dobra os cobertores.' },
  foto6p:    { t: 'Buraco de menino', d: 'A diretora tinha um melhor amigo. A foto esqueceu dele.' },
  sete6:     { t: 'Sete e onze', d: 'O relógio parou nessa hora. Tem sete risquinhos na torre.' },
  regra6p:   { t: 'A regra de verdade', d: 'Aqui um olha pelo outro.' },
  nicolau6:  { t: 'Nicolau, faltou', d: 'A primeira página do Livro. A carta não era para mim.' },
};
export const SUSPEITOS6 = [];
