// Temporada 5, "O Sapato Errado": mais 180 diálogos, numerados de 551 a 730. Cuidado: tem spoiler.
// Mesmo formato das outras temporadas: cada opção é [pergunta, resposta, humor de quem responde, humor de quem pergunta, extras].

export const PERSONAGENS5 = {
  maef:   { nome: 'Mãe da Lia',      cor: '#b3262e' },
  sonia:  { nome: 'Tia Sônia',       cor: '#7a6ab8' },
  dalva:  { nome: 'Vó Dalva',        cor: '#b5652a' },
  luzinha:{ nome: 'Menina na TV',    cor: '#5a7a9a' },
  dalvaj: { nome: 'Moça na TV',      cor: '#6a5a8a' },
  pai5:   { nome: 'Pai da Lia',      cor: '#3a6a9a' },
};

let n = 550;
const no = (ato, quem, h, fala, ops, extra = {}) => ({ ato, quem, h, fala, opcoes: ops.map(([noel, r, hr, hn, x]) => ({ n: ++n, noel, r, h: hr, hn, ...x })), ...extra });

export const NOS5 = {
  // ───────────── 1. A menina do sofá ─────────────
  tv5: no(21, 'tele', 'feliz', 'Oi, Lia. Não adianta mudar de canal. Eu sou todos os canais.', [
    ['Quem é você?', 'A televisão da casa. Trinta anos ligada nesta sala. Eu vi tudo.', 'orgulho', 'medo'],
    ['Eu vou te desligar da tomada.', 'Pode olhar. Eu já tô fora da tomada.', 'sinistra', 'bravo'],
    ['Você passa desenho?', 'Passo. Mas antes vem o aviso: amanhã é Dia das Mães.', 'serio', 'fofa'],
  ], { voz: 'radio', eu: 'lia' }),
  chega5: no(21, 'lia', 'medo', 'Papai Noel, a televisão disse que nesta casa o Dia das Mães nunca acaba bem.', [
    ['Televisão exagera, Lia. É para vender sabão.', 'Ela sabia o meu nome. Sabão não sabe o meu nome.', 'desconfiada', 'ironia'],
    ['Nunca acaba bem como?', 'Ela disse: pergunta pro sapato. Aí ela piscou. Televisão pisca?', 'pensando', 'pensando'],
    ['Você já tem o presente da sua mãe?', 'Tenho um desenho. Mas desenho eu dou desde os três anos. Ela não tem mais geladeira livre.', 'triste', 'fofa'],
  ]),
  casarao5: no(21, 'lia', 'orgulho', 'A gente se mudou! Esta era a casa da minha vó. Tem três andares, um porão e um sótão.', [
    ['Três andares! E o elevador?', 'É a minha mãe carregando as compras.', 'ironia', 'maravilhada'],
    ['E a sua avó, mora onde?', 'Ninguém fala dela. Quando eu pergunto, a minha mãe lava louça. Até a limpa.', 'pensando', 'pensando'],
    ['O que tem no sótão?', 'Nada. Mas de noite o nada anda pra lá e pra cá.', 'medo', 'desconfiada'],
  ]),
  rena5: no(21, 'cleide', 'tedio', 'Chefe, é maio. Eu tô de férias. Eu tava de chinelo.', [
    ['É só uma entrega, Cleide. Uma mãe só.', 'Uma mãe só dá mais trabalho que mil crianças.', 'serio', 'fofa'],
    ['Você já ligou para a sua mãe?', 'Já. Ela perguntou se eu tô comendo capim direito.', 'fofa', 'ironia'],
    ['Fique no telhado de vigia.', 'Fico. Mas já tem alguém andando aqui embaixo da telha.', 'desconfiada', 'serio'],
  ]),

  // ───────────── 2. O que as mães querem ─────────────
  mae5a: no(21, 'mae', 'cansado', 'Bom dia. Desculpa a cara. Eu saí do plantão às seis. Ou era ontem?', [
    ['A senhora não dormiu?', 'Dormi no elevador. Entre o segundo e o terceiro andar.', 'cansado', 'surpresa'],
    ['Feliz Dia das Mães!', 'Ah, é hoje? Então hoje eu lavo a louça de roupa bonita.', 'ironia', 'feliz'],
    ['Eu posso ajudar em alguma coisa?', 'O senhor é a primeira visita que pergunta isso. Eu até esqueci a resposta.', 'surpresa', 'fofa'],
  ]),
  mae5b: no(21, 'mae', 'fofa', 'A Lia pediu pro senhor descobrir o que eu quero de presente, não foi? Ela cochicha gritando.', [
    ['Foi. O que a senhora quer?', 'Nada, imagina! ... Um sapato, talvez. Baixinho. Eu fico doze horas em pé.', 'pensando', 'fofa'],
    ['E de que cor a senhora gosta?', 'Vermelho. Já quis muito um sapato vermelho. Quer dizer... já dei um.', 'triste', 'feliz'],
    ['Qual é o seu número?', 'Trinta e sete. Desde os quinze anos. É a única coisa que não mudou.', 'ironia', 'serio'],
  ], { livre: true }),
  mae5c: no(21, 'mae', 'serio', 'Só um pedido. A casa é grande, mas não subam no sótão, por favor.', [
    ['O que tem lá em cima?', 'Caixa, pó e assunto antigo. Os três me fazem espirrar.', 'serio', 'pensando'],
    ['A Lia ouve passos de noite.', 'É a madeira. Casa velha estala. Eu também.', 'desconfiada', 'medo'],
    ['Esta casa era da sua mãe?', 'Era. Olha, a louça! Tanta louça!', 'medo', 'fofa'],
  ]),
  sonia5a: no(21, 'sonia', 'dormindo', 'Hein? Eu não tava dormindo. Eu tava vigiando de olho fechado.', [
    ['Tia Sônia, a senhora ouviu passos no sótão?', 'Passos? Não. Que passos? Eu não escondi nada!', 'medo', 'pensando'],
    ['A senhora vai dar o quê para a sua irmã?', 'O de sempre: eu não vou roncar das duas às três.', 'orgulho', 'ironia'],
    ['Por que ninguém fala da vó da Lia?', 'Ih, olha a hora! É hora de... de outra hora!', 'chocada', 'desconfiada'],
  ]),

  // ───────────── 3. Número trinta e sete ─────────────
  wander5: no(21, 'wanderley', 'desconfiada', 'O senhor de novo? Hoje é Dia das Mães. O Natal é no outro corredor, em dezembro.', [
    ['Eu vim comprar um sapato.', 'O senhor e o resto do Brasil. Pega a senha. É a quatro mil e doze.', 'ironia', 'feliz'],
    ['O senhor já deu o presente da sua mãe?', 'Dei um crachá. Agora ela entra aqui sem fila.', 'orgulho', 'fofa'],
    ['Está tudo calmo por aqui?', 'Tava. Aí uma senhora de boné comprou uma caixa vazia. Quem compra caixa vazia?', 'pensando', 'pensando'],
  ]),
  keyla5: no(21, 'keyla', 'feliz', 'Bem-vindo à Pé de Valsa! Hoje todo sapato sai com cartão, laço e culpa!', [
    ['Eu quero o par que a mãe da Lia merece.', 'Então são três perguntas: que cor, que altura e que número?', 'feliz', 'orgulho'],
    ['Você trabalha aqui também?', 'Eu trabalho em tudo. Eu sou a minha própria colega.', 'ironia', 'surpresa'],
    ['E se não servir?', 'Troca em até sete dias. Trauma a gente não troca.', 'serio', 'medo'],
  ]),
  neide5: no(21, 'neide', 'ironia', 'O casarão da ladeira? Eu conheço. Era da Dalva. Dirigia caminhão melhor que muito homem.', [
    ['A senhora conheceu a vó da Lia?', 'Jogava dominó comigo. Um domingo de maio ela pegou a estrada e nunca mais bateu uma pedra.', 'triste', 'surpresa'],
    ['O que aconteceu naquele domingo?', 'Gritaria por causa de sapato. Sapato, meu filho! Eu pensei: isso não é por causa de sapato.', 'pensando', 'pensando'],
    ['Ela tinha quantas filhas?', 'Duas. Uma que guardava tudo no peito e uma que guardava tudo no armário.', 'ironia', 'desconfiada'],
  ], { livre: true }),
  caixa5: no(21, 'keyla', 'maravilhada', 'Vermelho, baixinho, trinta e sete! O senhor acertou tudo. Quer o laço que não desmancha?', [
    ['Quero. Hoje nada pode dar errado.', 'Nossa. Ninguém devia falar isso em voz alta.', 'medo', 'orgulho'],
    ['Pode conferir o número outra vez?', 'Três e sete. Olha aqui. Se mudar no caminho, não fui eu.', 'serio', 'serio'],
    ['Embrulhe com carinho.', 'Embrulhei com fita. O carinho o senhor põe na entrega.', 'fofa', 'fofa'],
  ]),

  // ───────────── 4. Não serviu ─────────────
  entrega5: no(22, 'mae', 'maravilhada', 'Pra mim? Uma caixa com laço? Eu achei que hoje só ia ganhar louça.', [
    ['Abra! Foi a Lia que escolheu.', 'Filha... você lembrou da cor. Vermelho.', 'fofa', 'feliz'],
    ['A senhora merece muito mais.', 'Eu mereço dormir. Mas sapato eu também aceito.', 'ironia', 'fofa'],
    ['Com cuidado, é laço que não desmancha.', 'Desmanchou. Eu sou enfermeira, eu desfaço nó no escuro.', 'orgulho', 'surpresa'],
  ]),
  naoserve5: no(22, 'maef', 'sinistra', 'Não... serve. É ele. É o mesmo sapato. É O MESMO SAPATO!', [
    ['Calma! A loja troca em sete dias!', 'Trinta anos! Trinta anos, e ele voltou!', 'furiosa', 'medo'],
    ['Talvez com uma meia mais fina?', 'Eu lavo! Eu passo! Eu cozinho! E o sapato NÃO SERVE!', 'furiosa', 'medo'],
    ['A senhora está crescendo ou é a luz?', 'Vocês dois. Já. Pro. CASTIGO!', 'furiosa', 'chocada'],
  ], { voz: 'monstro' }),
  corre5: no(22, 'lia', 'medo', 'É birra! Birra de mãe! A minha é pequenininha perto dessa!', [
    ['Então isso é de família?', 'É! Eu puxei dela! Ela puxou de quem?', 'chocada', 'surpresa'],
    ['Como se para uma birra de mãe?', 'A minha para com abraço. Mas ela tá com um chinelo na mão!', 'medo', 'medo'],
    ['Onde a gente se esconde?', 'No meu quarto! Lá ela nunca entra brava. Ela prometeu!', 'serio', 'medo'],
  ]),
  regras5: no(22, 'lia', 'serio', 'Eu conheço a minha mãe. Tem três lugares em que ela não entra: aqui, o porão e onde tem pelo.', [
    ['Por que ela não entra onde tem pelo?', 'Ela espirra. Um dia ela espirrou o jantar inteiro.', 'ironia', 'pensando'],
    ['E por que não entra no porão?', 'Não sei. Ela só para na porta e fica olhando. Com cara de sete anos.', 'pensando', 'pensando'],
    ['Reparou que ela anda devagar no escuro?', 'Ela vai contando os passos. Baixinho. Um, dois, três...', 'medo', 'desconfiada'],
  ]),

  // ───────────── 5. A caixa trocada ─────────────
  radio5: no(22, 'cleide', 'ironia', 'Alô, alô, telhado falando. Chefe, a senhora aí de baixo tá soltando fumaça pela chaminé errada.', [
    ['Cleide, ela virou uma fera de chinelo!', 'Chinelo? Chefe, eu enfrento dinossauro. Chinelo, não.', 'medo', 'medo'],
    ['Você viu alguém mexer no presente?', 'Vi a caixa sozinha na sala, enquanto vocês punham a gravata. Depois eu cochilei. Profissionalmente.', 'pensando', 'pensando'],
    ['Quem anda embaixo da telha?', 'Alguém de bota. E cantando baixinho música de estrada.', 'desconfiada', 'desconfiada'],
  ], { voz: 'radio' }),
  numero5: no(22, 'lia', 'chocada', 'Papai Noel! Olha a sola! Tá escrito trinta e três! A gente comprou trinta e sete!', [
    ['A vendedora se enganou?', 'Não. Olha: a sola tá gasta e o couro tá velho. Esse sapato é antigo.', 'pensando', 'surpresa'],
    ['O sapato encolheu na chuva.', 'Não choveu. E sapato não encolhe quatro números. Eu já lavei um.', 'ironia', 'pensando'],
    ['Alguém trocou o par!', 'Aqui dentro. Enquanto a gente tava na cozinha. Tem alguém nesta casa, Papai Noel.', 'medo', 'chocada'],
  ]),
  bilhete5: no(22, 'lia', 'desconfiada', 'Tinha um papel no fundo da caixa. Tá rasgado. Diz assim: guardei todos esses anos. Me des...', [
    ['Me des... Me desentupa?', 'Papai Noel, ninguém escreve isso num cartão.', 'ironia', 'pensando'],
    ['Me desculpe! Só pode ser.', 'Quem pede desculpa trocando sapato?', 'pensando', 'orgulho'],
    ['Falta a outra metade.', 'Então a gente acha. Quem rasgou um papel deixou um pedaço em algum lugar.', 'serio', 'serio'],
  ]),
  passos5: no(22, 'lia', 'medo', 'Escutou? Em cima do segundo andar. Tum. Tum. Tum. E a minha mãe tá aqui embaixo.', [
    ['Então quem está lá em cima?', 'Alguém que usa bota e para quando a gente para.', 'medo', 'medo'],
    ['Deve ser a tia Sônia.', 'A tia Sônia não sobe nem na balança.', 'ironia', 'pensando'],
    ['Vamos lá ver!', 'O sótão tá trancado. E a gente precisa de um jeito de andar pela casa sem levar chinelada.', 'pensando', 'orgulho'],
  ]),

  // ───────────── 6. O gato que manda na casa ─────────────
  espirro5: no(22, 'maef', 'furiosa', 'Eu sei que vocês estão aí dentro! Saiam já do meio desse pel... pel... ATCHIM!', [
    ['Saúde!', 'Obrigada! ... EU AINDA ESTOU BRAVA!', 'furiosa', 'fofa'],
    ['A gente só quer conversar!', 'Conversar! Agora todo mundo quer conversar! Cadê vocês na hora da louça?', 'triste', 'medo'],
    ['Aqui não tem ninguém. Miau.', 'Gato não usa cinto! ATCHIM!', 'desconfiada', 'ironia'],
  ], { voz: 'monstro' }),
  gato5: no(22, 'lia', 'fofa', 'Esse é o Bolota. Ele veio junto com a casa. Ninguém sabe quantos anos ele tem.', [
    ['Ele está me julgando.', 'Ele julga todo mundo. Pro senhor ele deu nota seis.', 'ironia', 'desconfiada'],
    ['Ele pode vir com a gente?', 'Só se gostar da gente. Ele gosta de sardinha, de novelo e de ninguém. Nessa ordem.', 'pensando', 'feliz'],
    ['Olhe a coleira dele.', 'Tem uma plaquinha: Bolota, da Luzia. Luzia é a minha mãe! Mas ela diz que não gosta de gato.', 'surpresa', 'pensando'],
  ]),
  armario5: no(22, 'sonia', 'medo', 'Psiu! Fecha a porta! A minha irmã em dia de birra não reconhece nem parente!', [
    ['A senhora já viu isso antes?', 'Já. Há trinta anos. Mas não era ela que tava brava. Era a nossa mãe.', 'triste', 'surpresa'],
    ['Foi a senhora que trocou o sapato?', 'Eu? Eu não troco nem de pijama!', 'chocada', 'desconfiada'],
    ['O que a senhora está segurando?', 'Nada! Uma chave! De nada! Do porão! Ai, falei. Toma, leva.', 'medo', 'pensando'],
  ]),
  pelo5: no(22, 'lia', 'orgulho', 'O Bolota gostou do senhor! Se ele for no seu saco, a minha mãe chega perto e espirra. É um escudo de gato!', [
    ['E se ele cansar?', 'Aí ele volta pra almofada, e a gente busca de novo.', 'feliz', 'pensando'],
    ['Um herói com um gato no saco.', 'Um saco com um herói do lado. O gato é que manda.', 'ironia', 'orgulho'],
    ['Por que ela diz que não gosta dele?', 'Eu acho que ela gosta. Tem foto que ela vira pra parede só quando passa perto.', 'pensando', 'fofa'],
  ]),

  // ───────────── 7. A porta que ela não abre ─────────────
  porao5: no(23, 'lia', 'medo', 'Eu nunca desci aqui. A minha mãe diz que tem barata. Mas ela não tem medo de barata.', [
    ['Então ela tem medo de quê?', 'De alguma coisa que não corre quando acende a luz.', 'pensando', 'serio'],
    ['Segure na minha mão.', 'Tá gelada. A sua ou a minha?', 'medo', 'fofa'],
    ['É só um porão, Lia. Toda casa tem um.', 'Toda casa tem um porão. Mas esse tem desenho na parede.', 'desconfiada', 'orgulho'],
  ]),
  parede5: no(23, 'lia', 'surpresa', 'São risquinhos de giz. Um, dois, três... duzentos e doze. Alguém ficou aqui contando.', [
    ['Contando os dias?', 'Não. Olha embaixo: passos da mamãe. Alguém contou os passos de alguém.', 'triste', 'medo'],
    ['Uma criança desenhou isto.', 'Com um gato do lado. O gato é o Bolota! Tem até a cara de nota seis.', 'chocada', 'pensando'],
    ['Está assinado?', 'Um L. Eu não fui. Meu L tem perninha.', 'pensando', 'serio'],
  ]),
  cofre5: no(23, 'lia', 'pensando', 'Um porquinho quebrado e um recibo. Um par de sapatos vermelhos. Número trinta e três. Pago em moedinha.', [
    ['Qual é a data?', 'Dia das Mães. Trinta anos atrás. Papai Noel... a minha mãe tinha sete anos.', 'chocada', 'serio'],
    ['Ela comprou para ela mesma?', 'Não. Criança de sete anos não calça trinta e três. Era presente.', 'pensando', 'pensando'],
    ['Quanta moedinha!', 'Um ano inteiro sem comprar bala. Isso é amor. Eu não aguentei nem uma tarde.', 'fofa', 'maravilhada'],
  ]),
  luz5: no(23, 'cleide', 'desconfiada', 'Chefe, quando a luz piscou, as pisadas do telhado também pararam. Seja quem for, tem medo do escuro. Ou respeito.', [
    ['A mãe da Lia também para no escuro.', 'Então são duas. Duas pessoas contando passo na mesma casa. Que família animada.', 'pensando', 'surpresa'],
    ['Você consegue ver pela janelinha do sótão?', 'Vi uma térmica, um dominó e um boné. Ou é gente, ou é um mecânico fantasma.', 'ironia', 'pensando'],
    ['Alguém entrou pela porta da frente?', 'Só o gato. Ele me olhou e eu me desculpei. Nem sei por quê.', 'medo', 'serio'],
  ], { voz: 'radio' }),

  // ───────────── 8. A testemunha ─────────────
  tele5a: no(23, 'tele', 'orgulho', 'Até que enfim! Trinta anos, e ninguém nunca perguntou nada para a televisão.', [
    ['A senhora viu quem trocou o sapato?', 'Vi uma bota, um boné e uma caixa. O rosto ficou fora do quadro. Eu não escolho o enquadramento.', 'triste', 'serio'],
    ['Por que a senhora assustou a Lia?', 'Eu disse oi! É o meu jeito de dizer oi! Eu só tenho voz de noticiário!', 'chocada', 'bravo'],
    ['O que aconteceu há trinta anos?', 'Agora sim, uma boa pergunta. Fiquem depois dos comerciais. Não tem comercial. É só suspense.', 'sinistra', 'pensando'],
  ], { voz: 'radio' }),
  tele5b: no(23, 'tele', 'triste', 'Foi assim. A menina deu o presente. O sapato não serviu. E a mãe dela, que tinha dirigido a noite inteira, gritou.', [
    ['Ela gritou com a menina?', 'Gritou com o sapato. Mas quem estava segurando o sapato era a menina.', 'triste', 'triste'],
    ['E depois?', 'A menina correu. A luz caiu. A mãe procurou no escuro, bem devagar, contando os passos.', 'serio', 'medo'],
    ['E elas fizeram as pazes?', 'De manhã cada uma fingiu que nada aconteceu. É o pior tipo de paz. Não tem cola.', 'triste', 'fofa'],
  ], { voz: 'radio' }),
  tele5c: no(23, 'tele', 'serio', 'Última notícia. Depois que a mãe pegou a estrada, chegaram cartas. Muitas. Alguém recolhia antes de todo mundo.', [
    ['Quem recolhia?', 'Alguém de pantufa. Eu só vejo pé, eu moro num móvel baixo.', 'ironia', 'serio'],
    ['Onde estão as cartas?', 'Nesta casa. Papel não sai andando. Quem sai andando é gente.', 'pensando', 'pensando'],
    ['Por que a senhora não contou antes?', 'Eu conto toda noite! Mas vocês apertam o mudo!', 'bravo', 'desconfiada'],
  ], { voz: 'radio' }),
  verdade5: no(23, 'lia', 'triste', 'Então a menina da televisão era a minha mãe. Ela já foi do meu tamanho e já teve medo do escuro.', [
    ['Todo mundo já foi do seu tamanho.', 'Até o senhor?', 'surpresa', 'fofa'],
    ['Ela nunca contou isso para você?', 'Não. Ela só diz: esquece, filha, tá tudo bem. Quando ela diz isso, não tá.', 'triste', 'triste'],
    ['Agora a gente sabe por que ela ficou brava.', 'Ela não ficou brava com a gente. Ela ficou brava com sete anos de idade.', 'pensando', 'serio'],
  ]),

  // ───────────── 9. O quarto da menina ─────────────
  quarto5: no(23, 'lia', 'maravilhada', 'É o quarto dela! Tá tudo do mesmo jeito. Até a cama arrumada. Quem arruma a cama de um quarto trancado?', [
    ['Alguém que sente saudade.', 'Tem cheiro de sabonete. Alguém esteve aqui hoje.', 'pensando', 'fofa'],
    ['Não tem um grão de pó.', 'O meu quarto é destrancado e tem mais pó que esse.', 'ironia', 'surpresa'],
    ['Olhe os pôsteres!', 'Ela gostava de caminhão! A minha mãe! Ela dirige a trinta por hora!', 'chocada', 'feliz'],
  ]),
  diario5: no(23, 'lia', 'fofa', 'Achei o diário. Eu sei que é feio ler diário. Mas ela escreveu na capa: para quando alguém perguntar.', [
    ['Então a gente está perguntando.', 'Diz assim: quando eu for mãe, eu nunca vou entrar brava no quarto da minha filha.', 'triste', 'serio'],
    ['Leia só um pedacinho.', 'Hoje o sapato não serviu. Eu acho que eu também não servi.', 'triste', 'pensando'],
    ['Pule para o fim.', 'A última página diz: mãe, eu fiquei no porão até a luz voltar. Você passou na porta e não me viu.', 'triste', 'fofa'],
  ]),
  retrato5: no(23, 'lia', 'desconfiada', 'Nessa foto tem a minha mãe, a tia Sônia, o Bolota e uma moça de boné. O rosto da moça tá tampado com um adesivo.', [
    ['Vamos tirar o adesivo?', 'Embaixo tem outro adesivo. Alguém tava muito decidido.', 'ironia', 'pensando'],
    ['O boné é igual ao que a Cleide viu!', 'E no shopping! Uma senhora de boné comprou uma caixa vazia!', 'chocada', 'surpresa'],
    ['Ela está segurando uma chave.', 'De caminhão. E usa bota. Tum, tum, tum.', 'medo', 'serio'],
  ]),
  porta5: no(23, 'maef', 'triste', 'Quem abriu essa porta? Essa porta não abre! Eu perdi essa chave de propósito!', [
    ['Luzia, a gente leu o diário.', 'Então vocês sabem. ... ENTÃO VOCÊS SABEM DEMAIS!', 'furiosa', 'triste'],
    ['Este quarto é lindo.', 'Era. Eu ia ser caminhoneira. Igual à... igual a ninguém!', 'triste', 'fofa'],
    ['A senhora ainda está brava com o sapato?', 'Nunca foi o sapato! ... Por que eu disse isso? CASTIGO!', 'chocada', 'serio'],
  ], { voz: 'monstro' }),

  // ───────────── 10. Trinta envelopes ─────────────
  carta5: no(24, 'lia', 'pensando', 'Carta escondida. Se eu fosse a tia Sônia, onde eu esconderia? Num lugar em que a minha mãe nunca mexe.', [
    ['Ela mexe em tudo. Ela arruma a casa inteira.', 'Menos o que é da tia. Ela desistiu da tia em dois mil e nove.', 'ironia', 'pensando'],
    ['Por que tem que ser a tia Sônia?', 'Pantufa, chave e cara de quem comeu o último pedaço.', 'desconfiada', 'surpresa'],
    ['São quantas cartas?', 'Uma por ano. Trinta Dias das Mães. Trinta selos que ninguém viu.', 'triste', 'serio'],
  ]),
  sonia5b: no(24, 'sonia', 'triste', 'Tá bom! Fui eu! Eu escondi as cartas! Podem me levar! Mas deixem eu pegar o travesseiro!', [
    ['Por que a senhora fez isso?', 'Eu tinha dez anos. Achei que, se as duas não se falassem, ninguém ia gritar nunca mais.', 'triste', 'serio'],
    ['A senhora leu alguma?', 'Nenhuma. Eu juro. Eu só guardava. Cada ano pesava mais, e eram só papel.', 'triste', 'desconfiada'],
    ['Trinta anos, tia Sônia!', 'O senhor acha que eu durmo tanto por quê? É o único lugar onde eu não lembro.', 'cansado', 'chocada'],
  ]),
  sonia5c: no(24, 'sonia', 'medo', 'Mas o sapato não fui eu! Hoje cedo eu vi uma pessoa na escada. Eu achei que era sonho e virei pro outro lado.', [
    ['Como era essa pessoa?', 'Boné, bota e a mesma tosse da mamãe. Por isso eu achei que era sonho.', 'triste', 'pensando'],
    ['E a senhora não contou para ninguém?', 'Eu ia contar! Aí veio a birra, aí veio o armário, aí veio o sono.', 'medo', 'bravo'],
    ['Como se sobe para o sótão?', 'Pela rouparia. A escada desce com um gancho. O gancho tá... comigo. Eu escondo tudo, desculpa.', 'triste', 'serio'],
  ]),
  maos5: no(24, 'lia', 'fofa', 'Papai Noel, quando eu fizer trinta anos, eu quero que a minha mãe ainda atenda o telefone.', [
    ['Ela vai atender no primeiro toque.', 'E eu vou ligar mesmo se o sapato não servir.', 'feliz', 'fofa'],
    ['Você tem medo de brigar com ela?', 'Tenho medo de não brigar e ficar quieta. Igual todo mundo aqui.', 'triste', 'pensando'],
    ['Vamos consertar isso hoje.', 'Hoje ainda é Dia das Mães. Faltam cinco horas. Corre!', 'serio', 'orgulho'],
  ]),

  // ───────────── 11. Quem anda no sótão ─────────────
  escada5: no(24, 'lia', 'medo', 'A escada desceu. Tem luz lá em cima. E alguém parou de cantar.', [
    ['Eu subo primeiro.', 'O senhor sobe primeiro e eu empurro. Da outra vez o senhor entalou.', 'ironia', 'orgulho'],
    ['Olá? É de paz!', 'Silêncio. Quem tá de paz responde. Ou tá com vergonha.', 'pensando', 'fofa'],
    ['E se for um fantasma?', 'Fantasma não toma café. Sente o cheiro.', 'desconfiada', 'medo'],
  ]),
  dalva5a: no(24, 'dalva', 'surpresa', 'Epa! Baixa essa lanterna, barbudo! Eu não sou ladra! Eu sou a mãe da dona da casa!', [
    ['Vó Dalva?', 'Vó? ... Essa pequena é... Ela tem o nariz da Luzia.', 'maravilhada', 'surpresa'],
    ['A senhora mora aqui no sótão?', 'Desde ontem de noite. Eu cheguei, vi a luz acesa, e a coragem ficou no caminhão.', 'triste', 'pensando'],
    ['Foi a senhora que assustou a casa inteira!', 'Eu andei na ponta da bota! Bota não tem ponta, foi isso.', 'ironia', 'bravo'],
  ]),
  dalva5b: no(24, 'dalva', 'triste', 'Fui eu, sim. Eu troquei o sapato. Era pra ser bonito. Era pra ela ver que eu guardei.', [
    ['Aquele era o sapato que ela deu?', 'O próprio. Trinta e três. Eu calço trinta e nove. Rodou o país inteiro no painel do meu caminhão.', 'fofa', 'surpresa'],
    ['A senhora deixou um bilhete.', 'Deixei! Dizia: me desculpe, filha. Rasgou na fita. Achei metade grudada na bota.', 'triste', 'serio'],
    ['Por que não falou com ela?', 'Eu estaciono na esquina todo ano. Fico olhando a porta. E todo ano eu ligo o motor.', 'triste', 'pensando'],
  ]),
  dalva5c: no(24, 'dalva', 'serio', 'Eu escrevi todo ano. Trinta cartas. Ela nunca respondeu. Então eu entendi que era não.', [
    ['Ela nunca recebeu nenhuma.', 'Nenhuma? ... Então ela achou que eu nunca escrevi. Ai, minha Nossa Senhora da Boleia.', 'chocada', 'triste'],
    ['Alguém escondeu as cartas.', 'Quem? ... A Soninha? Ela tinha dez aninhos. Ela só queria silêncio.', 'triste', 'serio'],
    ['A senhora respondeu ao grito dela?', 'Que grito? Quem gritou fui eu. A birra é minha. Eu passei pra ela junto com o queixo.', 'triste', 'pensando'],
  ]),

  // ───────────── 12. Quem foi? ─────────────
  quem5: no(24, 'lia', 'orgulho', 'Eu já sei quase tudo. Agora a gente tem que contar pra minha mãe direito, sem errar nada. Ela só vai ouvir uma vez.', [
    ['E se a gente errar?', 'Aí ela joga o chinelo. E ela tem mira de mãe.', 'medo', 'medo'],
    ['Abra o caderno, detetive.', 'Quem trocou o sapato. Quem escondeu as cartas. E o que a minha mãe quer de verdade.', 'serio', 'orgulho'],
    ['Qual é a pergunta mais difícil?', 'A última. Ninguém perguntou pra ela. Nem eu.', 'triste', 'pensando'],
  ]),
  dalva5d: no(24, 'dalva', 'medo', 'Eu dirijo na neblina, na serra e de ré. Mas descer essa escada e falar com a minha filha... me falta freio.', [
    ['A senhora só precisa dizer uma palavra.', 'Desculpa. Eu treinei com o retrovisor. Ele também não respondeu.', 'triste', 'fofa'],
    ['E se eu trouxer ela até aqui?', 'Ela não anda no escuro. E no claro ela morde.', 'pensando', 'pensando'],
    ['O que ela gostava de ouvir quando era pequena?', 'Eu contava os passos dela até a cama. Um, dois, três. No doze eu dava um beijo.', 'fofa', 'fofa'],
  ]),
  sonia5d: no(24, 'sonia', 'serio', 'Eu levo as cartas. Todas. Se eu cair na escada, salvem as cartas primeiro.', [
    ['É muita coragem, tia Sônia.', 'É muito café. Eu tomei a garrafa inteira da mamãe.', 'maluca', 'orgulho'],
    ['A senhora está pronta para pedir desculpa?', 'Tô. Eu ensaiei dormindo. Saiu ótimo.', 'orgulho', 'serio'],
    ['Olhe só quem acordou!', 'Trinta anos de sono. Tô novinha. Um pouco amassada.', 'feliz', 'maravilhada'],
  ]),
  cleide5: no(24, 'cleide', 'serio', 'Chefe, o plano é o seguinte: o senhor apaga a casa inteira, e eu não saio daqui. Gostei desse plano.', [
    ['No escuro ela anda devagar.', 'E escuta melhor. No claro, todo mundo só vê a cara feia do outro.', 'pensando', 'serio'],
    ['Eu vou ter que falar com ela de perto.', 'Leve o gato. E leve a verdade. O gato espirra, a verdade não.', 'ironia', 'medo'],
    ['Reze por mim, Cleide.', 'Já rezei. Pedi pra São Cristóvão e pra uma promoção de capim.', 'fofa', 'medo'],
  ], { voz: 'radio' }),

  // ───────────── 13. Doze passos no escuro ─────────────
  escuro5a: no(25, 'maef', 'medo', 'Quem apagou a luz? Quem tá aí? ... Um. Dois. Três. Quatro...', [
    ['Cinco. Seis. Sete.', 'Quem ensinou isso pra você? Quem ensinou essa conta?', 'chocada', 'fofa'],
    ['Eu não vou correr. Eu estou aqui.', 'Todo mundo corre. Eu corri. Eu corri tanto que ainda não parei.', 'triste', 'serio'],
    ['A senhora está com medo?', 'Mãe não tem medo. Mãe acende a luz pros outros. ... Quem acende pra mim?', 'triste', 'fofa'],
  ], { voz: 'monstro' }),
  escuro5b: no(25, 'mae', 'triste', 'Eu fiquei uma noite inteira no porão. Eu ouvia ela passando. E pensei: se ela me amasse, ela me achava.', [
    ['Ela procurou a senhora a noite inteira.', 'No escuro? ... Era ela contando? Eu achei que era eu.', 'surpresa', 'serio'],
    ['A senhora era muito pequena.', 'Eu ainda sou. Eu só uso um jaleco por cima.', 'triste', 'triste'],
    ['Por que nunca contou isso para a Lia?', 'Porque mãe tem que servir. Eu tinha medo de não servir também.', 'triste', 'pensando'],
  ]),
  escuro5c: no(25, 'mae', 'cansado', 'E hoje eu gritei com a minha filha por causa de um sapato. Igualzinho. Eu virei a parte da história de que eu tinha medo.', [
    ['Mas a senhora parou.', 'Parei. ... Parei, não foi? Doze passos e eu parei.', 'surpresa', 'fofa'],
    ['A Lia não está brava.', 'Ela tá com medo? Fala a verdade.', 'medo', 'serio'],
    ['O que a senhora quer de verdade?', 'Eu? ... Que alguém sente comigo e pergunte como foi o meu dia. E espere a resposta.', 'triste', 'fofa'],
  ]),
  mao5: no(25, 'mae', 'fofa', 'O senhor disse que tem alguém me esperando lá em cima. No escuro eu não vou. A não ser que alguém conte comigo.', [
    ['Eu conto. Um passo de cada vez.', 'Então conta alto. E não solta a minha mão. O senhor tem luva de forno?', 'ironia', 'fofa'],
    ['Quer levar o gato?', 'O Bolota? ... Ele ainda tá vivo? Meu gatinho! A... a... atchim!', 'maravilhada', 'feliz'],
    ['Não quer saber quem é?', 'Eu acho que eu sei. Eu tô ouvindo a tosse dela há dois dias. Eu lavei toda a louça da casa.', 'triste', 'surpresa'],
  ]),

  // ───────────── 14. Trinta anos de escada ─────────────
  encontro5a: no(25, 'dalva', 'medo', 'Luzia. Eu... Eu trouxe... A estrada tava... Desculpa. Desculpa, filha. O sapato era lindo.', [
    ['Respire, Dona Dalva.', 'Eu gritei com o cansaço, e o cansaço tava do seu lado. Você só tinha sete anos.', 'triste', 'fofa'],
    ['Conte do painel do caminhão.', 'Ele foi comigo de norte a sul. Toda lombada ele pulava. Eu dizia: calma, Luzia.', 'fofa', 'feliz'],
    ['Fale da noite em que faltou luz.', 'Eu passei na porta do porão doze vezes. Eu ouvi o gato. Eu devia ter descido.', 'triste', 'serio'],
  ]),
  encontro5b: no(25, 'mae', 'triste', 'Trinta anos, mãe. Eu achei que você tinha ido embora por causa de um sapato.', [
    ['Ela escreveu para a senhora todo ano.', 'Escreveu? Que carta? ... Sônia. Por que você tá chorando em cima de uma caixa?', 'chocada', 'serio'],
    ['As duas estavam esperando a outra.', 'Na mesma casa. Uma em cima, outra embaixo, e a louça no meio.', 'ironia', 'pensando'],
    ['A senhora não precisa perdoar hoje.', 'Não. Mas eu posso começar hoje. Amanhã eu tenho plantão.', 'fofa', 'fofa'],
  ]),
  perdao5: no(25, 'sonia', 'triste', 'Luzia, fui eu que escondi. Eu queria que vocês parassem de brigar. Aí vocês pararam de tudo.', [
    ['Ela era criança, Dona Luzia.', 'E depois eu fiquei com vergonha. Vergonha cresce mais que criança.', 'triste', 'fofa'],
    ['Entregue as cartas.', 'Tão em ordem. Eu nunca li. Só uma, que tava aberta. Era sobre dominó.', 'medo', 'serio'],
    ['Agora é a hora do abraço?', 'Eu posso? Eu tô de pijama desde quinta.', 'fofa', 'maravilhada'],
  ]),
  sapato5: no(25, 'lia', 'pensando', 'Tá, mas e o sapato? Ele não serve na vó, não serve na mãe e nem no Papai Noel. Ele deve servir em alguém!', [
    ['Eu nem experimentei.', 'Experimentou, sim. Eu vi. O senhor ficou preso no bico.', 'ironia', 'orgulho'],
    ['E em você, Lia?', 'Em mim? Eu calço vinte e nove! ... Mas com três meias...', 'surpresa', 'fofa'],
    ['Talvez ele esteja esperando.', 'Trinta anos esperando um pé? Que sapato paciente.', 'maravilhada', 'pensando'],
  ]),

  // ───────────── 15. Como foi o seu dia? ─────────────
  cafe5: no(25, 'mae', 'feliz', 'Ninguém levanta. Hoje quem senta sou eu. ... Gente, a cadeira é macia. Vocês sabiam?', [
    ['Como foi o seu dia, Dona Luzia?', 'Longo. Trinta anos. Mas terminou bem. Senta que eu conto tudo.', 'fofa', 'fofa'],
    ['Quem vai lavar a louça?', 'O senhor, a Sônia e o gato. Eu fiz a escala. Tem carimbo.', 'orgulho', 'medo'],
    ['E o sapato trinta e sete?', 'Tava embaixo da escada. Serviu. Macio. Mas hoje eu quero ficar descalça.', 'feliz', 'feliz'],
  ]),
  tele5d: no(25, 'tele', 'feliz', 'Boa noite, menina do sofá. Encerramos a nossa programação com um final feliz. Audiência: cinco pessoas e um gato.', [
    ['Você não é malvada, né?', 'Eu sou só antiga. As pessoas confundem.', 'fofa', 'desconfiada'],
    ['Agora passa desenho?', 'Um só. Depois escovar os dentes. Eu também sou um pouco mãe.', 'orgulho', 'feliz'],
    ['Obrigada por contar tudo.', 'Obrigada por não apertar o mudo.', 'fofa', 'fofa'],
  ], { voz: 'radio', eu: 'lia' }),
  pai5: no(25, 'pai5', 'surpresa', 'Cheguei! Desculpa a demora, tinha trânsito! Por que tem um caminhão, um trenó e a sogra na garagem?', [
    ['É uma longa história.', 'Tem algum sapato nela? Toda história desta casa tem sapato.', 'desconfiada', 'ironia'],
    ['O senhor lembrou do presente?', 'Que pres... Claro! Tá no carro! Eu vou no carro! Eu já volto do carro!', 'medo', 'desconfiada'],
    ['Entre, tem café.', 'A Luzia tá sentada? Ela sabe sentar? Alguém tira uma foto!', 'chocada', 'feliz'],
  ]),
  fim5: no(25, 'lia', 'fofa', 'Papai Noel, o senhor tem mãe?', [
    ['Tenho. Ela me chama de Nicolau.', 'E o senhor já ligou pra ela hoje? ... Papai Noel! Já são onze e meia!', 'chocada', 'fofa'],
    ['Tive. Foi ela que tricotou este gorro.', 'Então ela tá na sua cabeça todo dia. Que nem música.', 'fofa', 'triste'],
    ['Por que você está perguntando?', 'Porque ninguém pergunta. Eu decidi que agora eu pergunto.', 'orgulho', 'surpresa'],
  ]),
};
if (n !== 730) console.warn('roteiro 5: contagem', n);

// falas avulsas: id: [quem, texto, {h: humor, voz: tratamento}]
export const FALAS5 = {
  // 1
  m1_liga:    ['tele', 'Boa noite. Interrompemos a programação para falar com a menina do sofá.', { h: 'sinistra', voz: 'radio' }],
  m1_chama:   ['lia', 'Papai Noel! Papai Noel! É emergência! É de televisão!', { h: 'medo' }],
  m1_chamine: ['noel', 'Ho, ho, ai. Quem põe chaminé estreita numa casa deste tamanho?', { h: 'cansado' }],
  m1_plano:   ['lia', 'O plano é este: a gente descobre o que a minha mãe quer, compra e entrega. Tipo Natal, só que pra mãe!', { h: 'orgulho' }],
  m1_passos:  ['lia', 'Escutou? O nada tá andando de novo.', { h: 'medo' }],
  // 2
  m2_cozinha: ['lia', 'Ela tá na cozinha. Disfarça. Finge que é uma visita normal.', { h: 'ironia' }],
  m2_disfarca:['noel', 'Bom dia, eu sou uma visita normal.', { h: 'orgulho' }],
  m2_retrato: ['noel', 'Um retrato virado para a parede. Que estranho.', { h: 'pensando' }],
  m2_porta:   ['lia', 'Essa é a porta do porão. A minha mãe para aqui e fica olhando. Todo dia.', { h: 'pensando' }],
  m2_sapato:  ['lia', 'Já sei! Sapato vermelho, baixinho, trinta e sete. Pro shopping!', { h: 'maravilhada' }],
  // 3
  m3_chega:   ['noel', 'Meu Deus. Isto está pior que o vinte e quatro de dezembro.', { h: 'chocada' }],
  m3_salto:   ['keyla', 'Salto agulha! Lindo! Dá pra ver o segundo andar e a dor.', { h: 'feliz' }],
  m3_grande:  ['keyla', 'Esse é quarenta e quatro. Serve de sapato ou de caiaque.', { h: 'ironia' }],
  m3_cor:     ['keyla', 'Esse é verde. O senhor é daltônico ou é o costume?', { h: 'ironia' }],
  m3_pequeno: ['keyla', 'Esse é trinta e três. Bonito, mas só cabe o dedão. Anota esse número, vai que volta.', { h: 'pensando' }],
  m3_certo:   ['noel', 'Vermelho, baixinho e trinta e sete. É este!', { h: 'maravilhada' }],
  m3_bone:    ['noel', 'Aquela senhora de boné... ela estava olhando para a nossa caixa.', { h: 'desconfiada' }],
  // 4
  m4_surpresa:['lia', 'Fica aí no pedestal da sala, caixa. A gente vai buscar a minha mãe.', { h: 'feliz' }],
  m4_tum:     ['noel', 'Você ouviu alguma coisa na sala?', { h: 'desconfiada' }],
  m4_abre:    ['mae', 'Vamos ver... Entrou o dedão. Agora entra o resto. Entra... Entra...', { h: 'pensando' }],
  m4_olha:    ['mae', 'Esse sapato. Onde vocês acharam esse sapato?', { h: 'chocada' }],
  m4_corre:   ['lia', 'CORRE, PAPAI NOEL!', { h: 'medo' }],
  m4_luz:     ['lia', 'Apaga a luz! No escuro ela anda bem devagar!', { h: 'medo' }],
  m4_quarto:  ['maef', 'Eu... não entro... brava... aqui. Mas eu espero!', { h: 'furiosa', voz: 'monstro' }],
  m4_ufa:     ['noel', 'Ela parou na porta. Ela parou mesmo.', { h: 'surpresa' }],
  // 5
  m5_vai:     ['lia', 'A caixa ficou na sala e o sapato caiu na entrada. A gente precisa dos dois.', { h: 'serio' }],
  m5_caixa:   ['noel', 'A caixa! Tem um papel aqui no fundo.', { h: 'pensando' }],
  m5_pe:      ['noel', 'Achei o sapato. Ele é mais leve do que era na loja.', { h: 'desconfiada' }],
  m5_volta:   ['lia', 'Pronto! Agora volta pro meu quarto, quietinho!', { h: 'medo' }],
  // 6
  m6_vai:     ['lia', 'Do lado do meu quarto fica a sala de costura. O Bolota mora lá. É só pelo pra todo lado!', { h: 'feliz' }],
  m6_sardinha:['noel', 'Uma lata de sardinha. O Bolota vai me dar nota sete.', { h: 'orgulho' }],
  m6_novelo:  ['noel', 'Um novelo vermelho. Combina comigo.', { h: 'feliz' }],
  m6_escova:  ['noel', 'Uma escovinha com uma etiqueta: Bolota. Estava no criado-mudo dela.', { h: 'surpresa' }],
  m6_ronrona: ['lia', 'Ele ronronou! Ele nunca ronrona! Só pro sol!', { h: 'maravilhada' }],
  m6_atchim:  ['maef', 'Pelo! Tem pelo em você! A... a... ATCHIM!', { h: 'chocada', voz: 'monstro' }],
  // 7
  m7_vai:     ['lia', 'A porta do porão fica na área de serviço, atrás da cozinha.', { h: 'serio' }],
  m7_abre:    ['noel', 'Doze degraus. Alguém numerou de giz.', { h: 'pensando' }],
  m7_para:    ['maef', 'Aí embaixo não. Aí embaixo... não.', { h: 'medo', voz: 'monstro' }],
  m7_caiu:    ['noel', 'Pronto, caiu a luz da casa. Agora eu preciso arrumar este quadro.', { h: 'medo' }],
  m7_voltou:  ['lia', 'Voltou! Papai Noel eletricista!', { h: 'maravilhada' }],
  // 8
  m8_vai:     ['lia', 'A televisão disse que viu tudo. Mas ela tá sem antena, sem botão e sem válvula.', { h: 'pensando' }],
  m8_antena:  ['noel', 'A antena estava segurando um pé de tomate.', { h: 'ironia' }],
  m8_botao:   ['noel', 'O botão do canal estava marcando a página de um livro.', { h: 'surpresa' }],
  m8_valvula: ['noel', 'A válvula. Quentinha. Como se alguém tivesse acabado de usar.', { h: 'desconfiada' }],
  m8_g1:      ['luzinha', 'Mãe! Feliz Dia das Mães! Eu juntei moedinha o ano inteiro!', { h: 'feliz', voz: 'radio' }],
  m8_g2:      ['dalvaj', 'Não serve, Luzia! Não serve! Eu dirigi a noite toda e nada serve!', { h: 'furiosa', voz: 'radio' }],
  m8_g3:      ['luzinha', 'Desculpa, mãe. Desculpa.', { h: 'triste', voz: 'radio' }],
  m8_g4:      ['dalvaj', 'Luzia? Filha? Cadê você? ... Um. Dois. Três. Quatro.', { h: 'triste', voz: 'radio' }],
  // 9
  m9_vai:     ['lia', 'No segundo andar tem um quarto que tá sempre trancado. Na porta tem um cadeado de três números.', { h: 'desconfiada' }],
  m9_porta:   ['noel', 'Tem um papelzinho: a minha idade, os gatos do quadro, a hora em que o relógio parou.', { h: 'pensando' }],
  m9_idade:   ['noel', 'Riscos de altura no batente. O último diz: Luzia, sete anos.', { h: 'fofa' }],
  m9_gatos:   ['noel', 'Um quadro com gatos. Um deles está escondido atrás da cortina.', { h: 'ironia' }],
  m9_relogio: ['noel', 'O relógio parou às nove. Alguém escreveu embaixo: foi quando a luz acabou.', { h: 'triste' }],
  m9_abre:    ['lia', 'Abriu!', { h: 'maravilhada' }],
  m9_metade:  ['noel', 'Lia, olhe embaixo do travesseiro. É a outra metade de um papel. Diz: ...culpe, filha.', { h: 'surpresa' }],
  // 10
  m10_vai:    ['lia', 'São quatro maços. A gente procura onde a minha mãe nunca mexe.', { h: 'serio' }],
  m10_c1:     ['dalva', 'Luzia, aqui faz calor. Vi um gato igual ao Bolota e comprei sardinha pra ele. Feliz dia, mesmo sem ser mãe ainda.', { h: 'fofa' }],
  m10_c2:     ['dalva', 'Luzia, soube que você virou enfermeira. Contei pra todo mundo no posto. Pra todo mundo mesmo.', { h: 'orgulho' }],
  m10_c3:     ['dalva', 'Luzia, soube que nasceu uma menina. Parei o caminhão e chorei no acostamento. Buzinaram. Deixei buzinar.', { h: 'fofa' }],
  m10_c4:     ['dalva', 'Luzia, este ano eu vou entrar. Eu juro que este ano eu toco a campainha.', { h: 'serio' }],
  m10_piano:  ['noel', 'Dentro do piano! Por isso ele desafina na letra S.', { h: 'surpresa' }],
  m10_gelo:   ['noel', 'No congelador, atrás do pudim de dois mil e onze.', { h: 'chocada' }],
  m10_livro:  ['noel', 'Um livro falso: Como Acordar Cedo. Claro que ninguém abriu.', { h: 'ironia' }],
  m10_cesto:  ['noel', 'No fundo do cesto de roupa. Embaixo de um pijama com opinião própria.', { h: 'cansado' }],
  m10_sonia:  ['lia', 'Tia Sônia. Sai do armário. A gente achou as cartas.', { h: 'serio' }],
  // 11
  m11_vai:    ['lia', 'Rouparia, no segundo andar. Agora a gente tem o gancho.', { h: 'orgulho' }],
  m11_canta:  ['dalva', 'Lá, lá, lá... a estrada é comprida e o café tá no fim...', { h: 'triste' }],
  m11_sobe:   ['noel', 'Pronto. Quase não entalei.', { h: 'orgulho' }],
  m11_nariz:  ['dalva', 'Vem cá, pequena. Deixa eu te ver. Eu só te conheço de longe, da esquina.', { h: 'fofa' }],
  m11_oi:     ['lia', 'Oi, vó. Eu sou a Lia. Eu tenho sete anos e um caderno.', { h: 'fofa' }],
  // 12
  m12_certo:  ['lia', 'É isso! Tudo encaixa!', { h: 'maravilhada' }],
  m12_errado: ['lia', 'Hum... não. Olha o caderno de novo.', { h: 'pensando' }],
  m12_plano:  ['noel', 'Eu desço até o quadro de luz e apago a casa. Depois eu acho a sua mãe e conto os passos com ela.', { h: 'serio' }],
  m12_lia:    ['lia', 'E eu fico com a vó. Não deixa ela ligar o motor.', { h: 'serio' }],
  // 13
  m13_desce:  ['noel', 'Coragem, Nicolau. É só um porão, um disjuntor e uma mãe.', { h: 'medo' }],
  m13_apaga:  ['noel', 'Um, dois, três... boa noite, casa.', { h: 'serio' }],
  m13_conta:  ['maef', 'Um. Dois. Três. Quatro.', { h: 'medo', voz: 'monstro' }],
  m13_acha:   ['noel', 'Achei a senhora.', { h: 'fofa' }],
  m13_longe:  ['mae', 'Espera! Mais devagar! Eu perdi a conta!', { h: 'medo' }],
  m13_p3:     ['mae', 'Um, dois, três. Tô indo. Tô indo.', { h: 'fofa' }],
  m13_p6:     ['mae', 'Seis. Eu nunca passei do seis.', { h: 'surpresa' }],
  m13_p9:     ['mae', 'Nove. Tem cheiro de café. É o café dela.', { h: 'triste' }],
  m13_p12:    ['mae', 'Doze.', { h: 'fofa' }],
  // 14
  m14_doze:   ['dalva', 'Doze. No doze eu dava um beijo.', { h: 'triste' }],
  m14_abraco: ['mae', 'Você demorou, mãe.', { h: 'triste' }],
  m14_sei:    ['dalva', 'Eu sei. Eu dirijo devagar.', { h: 'fofa' }],
  m14_luz:    ['lia', 'Alguém pode acender a luz? Eu quero ver todo mundo chorando.', { h: 'fofa' }],
  m14_naodalva:['dalva', 'Nem com calçadeira e reza.', { h: 'ironia' }],
  m14_naomae: ['mae', 'Continua não servindo. E hoje eu tô achando graça.', { h: 'feliz' }],
  m14_naonoel:['noel', 'Entrou! ... Lia, chame os bombeiros.', { h: 'chocada' }],
  m14_naosonia:['sonia', 'Meu pé tá dormindo. Também.', { h: 'cansado' }],
  m14_serve:  ['lia', 'SERVIU! Com três meias, mas serviu!', { h: 'maravilhada' }],
  m14_dela:   ['mae', 'Então ele era seu, filha. Só chegou trinta anos antes.', { h: 'fofa' }],
  // 15
  m15_mesa:   ['dalva', 'Quem quer dominó? Quem perder lava a louça!', { h: 'feliz' }],
  m15_leu:    ['mae', 'Eu vou ler uma carta por noite. Dá pra trinta noites. Depois ela que escreva mais.', { h: 'fofa' }],
  m15_buzina: ['cleide', 'Chefe, a senhora do caminhão me deu carona no estacionamento. Eu quero trocar de emprego.', { h: 'maravilhada' }],
  m15_liga:   ['noel', 'Alô? Mamãe? É o Nicolau. ... Não, eu tô de casaco. ... Tô comendo, sim. Como foi o seu dia?', { h: 'fofa' }],
  m15_gravata:['pai5', 'Achei o presente! É... um pneu. Um pneu com laço. Feliz Dia das Mães?', { h: 'medo' }],
  m15_tele:   ['tele', 'Não percam, em agosto: Dia dos Pais. Ele não faz ideia.', { h: 'sinistra', voz: 'radio' }],
  // perseguição
  mf_vi:      ['maef', 'ACHEI VOCÊS!', { h: 'furiosa', voz: 'monstro' }],
  mf_volta:   ['maef', 'Volta aqui! Eu vou contar até três!', { h: 'furiosa', voz: 'monstro' }],
  mf_tres:    ['maef', 'Um... dois... dois e meio...', { h: 'furiosa', voz: 'monstro' }],
  mf_sumiu:   ['maef', 'Sumiram. Igual às meias.', { h: 'desconfiada', voz: 'monstro' }],
  mf_barulho: ['maef', 'Que barulho foi esse?', { h: 'desconfiada', voz: 'monstro' }],
  mf_luz:     ['maef', 'Quem apagou a luz? Eu não sou sócia da companhia elétrica!', { h: 'medo', voz: 'monstro' }],
  mf_conta:   ['maef', 'Um... dois... três... devagar... devagar...', { h: 'medo', voz: 'monstro' }],
  mf_toalha:  ['maef', 'Quem deixou essa toalha molhada em cima da cama?', { h: 'bravo', voz: 'monstro' }],
  mf_louca:   ['maef', 'Tanta louça... tanta louça...', { h: 'triste', voz: 'monstro' }],
  mf_casaco:  ['maef', 'E ninguém levou o casaco!', { h: 'bravo', voz: 'monstro' }],
  mf_dono:    ['maef', 'Não sou dona do mundo, mas sou mãe da filha do dono!', { h: 'furiosa', voz: 'monstro' }],
  mf_pego:    ['maef', 'Castigo! Pra parede! E pensa no que você fez!', { h: 'furiosa', voz: 'monstro' }],
  mf_pego2:   ['maef', 'Já escovou os dentes? E a barba? Volta e escova!', { h: 'furiosa', voz: 'monstro' }],
  mf_pego3:   ['maef', 'Leva um casaco! E uma banana! E some da minha frente!', { h: 'furiosa', voz: 'monstro' }],
  mf_porta:   ['maef', 'Aí eu não entro. Mas uma hora vocês sentem fome.', { h: 'furiosa', voz: 'monstro' }],
  ml_vem:     ['lia', 'Ela tá vindo! Apaga a luz ou corre!', { h: 'medo' }],
  ml_escuro:  ['lia', 'No escuro ela vai devagar. Aproveita!', { h: 'serio' }],
  ml_safe:    ['lia', 'Ufa. Aqui ela não entra.', { h: 'feliz' }],
};
// em que pacote de voz cada capítulo mora
export const atoFala5 = (id) => { const c = +(/^m(\d+)_/.exec(id)?.[1] || 0); return !c ? 21 : c <= 3 ? 21 : c <= 6 ? 22 : c <= 9 ? 23 : c <= 12 ? 24 : 25; };

// Caderno da Lia
export const PISTAS5 = {
  sotao5:   { t: 'O nada anda', d: 'Tem alguém no sótão. A minha mãe diz que é a madeira.' },
  vo5:      { t: 'A vó que ninguém fala', d: 'A casa era dela. Quando eu pergunto, a minha mãe lava louça.' },
  caixa5:   { t: 'Caixa vazia', d: 'Uma senhora de boné comprou uma caixa de sapato sem sapato.' },
  num5:     { t: 'Trinta e três', d: 'A gente comprou 37. Dentro da caixa tinha um 33 velho. Trocaram aqui em casa!' },
  papel5:   { t: 'Papel rasgado', d: 'Guardei todos esses anos. Me des... Falta a outra metade.' },
  coleira5: { t: 'Bolota, da Luzia', d: 'O gato era da minha mãe. E ela diz que não gosta de gato.' },
  giz5:     { t: '212 risquinhos', d: 'Alguém ficou no porão contando os passos da mamãe.' },
  recibo5:  { t: 'Pago em moedinha', d: 'Um sapato vermelho, 33, no Dia das Mães, trinta anos atrás.' },
  tv5p:     { t: 'A TV viu tudo', d: 'A menina deu o sapato, não serviu, a mãe gritou, e a luz caiu.' },
  pantufa5: { t: 'Alguém de pantufa', d: 'Chegaram cartas. Alguém pegava antes de todo mundo.' },
  diario5p: { t: 'O diário', d: 'Quando eu for mãe, eu nunca vou entrar brava no quarto da minha filha.' },
  bone5:    { t: 'Boné e bota', d: 'Na foto, no shopping e no sótão. É a mesma pessoa.' },
  cartas5p: { t: 'Trinta cartas', d: 'Uma por ano. Ela nunca recebeu nenhuma.' },
  passo5:   { t: 'No doze, um beijo', d: 'Doze passos até a cama. É por isso que ela conta no escuro.' },
};
export const SUSPEITOS5 = [];
