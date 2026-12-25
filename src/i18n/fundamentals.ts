import { estilos } from './terms';
import type { Video } from '../content.config';
import type { Lang } from './ui';

// Content of /fundamentos/: interface strings (fu) plus the editorial data, every text in { pt, en }.
// Every fact was checked in the sources listed at the end of the page (see `sources`).
type T = { pt: string; en: string };
type Estilo = (typeof estilos)[number];

const strings = {
  en: {
    title: 'Fundamentals',
    eyebrow: 'Before the strike · Fundamentals',
    intro: 'What holds a strike up: kihon, kata and kumite, the principles, the stances. Then the three styles, the rules, the belts, how to behave in a dojo and where karate came from.',
    toc: 'On this page',
    'toc.coracao': 'The heart',
    'toc.bases': 'Stances',
    'toc.estilos': 'Three styles',
    'toc.regras': 'Rules',
    'toc.regrasTrad': 'No points',
    'toc.faixas': 'Belts',
    'toc.dojo': 'In the dojo',
    'toc.praticas': "Do and don't",
    'toc.historia': 'History',
    'toc.assistir': 'Watch',
    'toc.fontes': 'Sources',

    'coracao.title': 'The heart of karate',
    'coracao.lead': 'Karate means “empty hand”: no weapon but the body. The rest is repeating the same thing thousands of times, until one strike is enough.',
    'coracao.kkkNote': 'The Japan Karate Association puts it like this: kihon is kata is kumite. Without one, the other two lose their meaning.',
    'coracao.lead3': 'The strike, the distance, the presence',
    'coracao.train': 'Train it in',
    'coracao.char': 'Character',
    'coracao.charLead': 'Gichin Funakoshi, the founder of Shotokan, left Twenty Precepts. Few of them talk about technique. These four go with you out of the dojo. The translation is ours.',
    'coracao.body': 'The body behind the strike',
    'coracao.sen': 'The instant to go in',
    'coracao.senLead': 'Sen means initiative. You can take it after the attack, together with it, or before it is born. Schools use these names in different ways: learn the three instants and ask what your dojo calls them.',
    'coracao.them': 'Them',
    'coracao.you': 'You',
    'coracao.intent': 'Decides to attack',
    'coracao.attack': 'Attack',
    'coracao.defend': 'Block or evade',
    'coracao.strike': 'Your strike',
    'coracao.lands': 'Yours lands',
    'coracao.play': 'Train it in the explorer',
    'coracao.card': 'Now train',
    'coracao.cardBody': 'Reading forges nobody. Pick one technique and repeat it. Learn one kata. Then come back to read the distance, decide and go in.',
    'coracao.explore': 'Train kumite',
    'coracao.katas': 'Learn a kata',

    'bases.title': 'Stances',
    'bases.lead': 'The stance (dachi) is where the strength comes from. In each drawing you see the feet from above, with the front at the top. The fuller the foot, the more weight on it. A dotted foot has the heel up or is off the floor.',
    'bases.note': 'The weights are a guide. Each school and each teacher adjusts length, height and weight a little.',
    'bases.split': '{f}% front, {b}% back',
    'bases.even': '50% on each foot',
    'bases.one': 'All the weight on one foot',
    'bases.styles': 'Used in',

    'estilos.title': 'Three styles',
    'estilos.lead': 'They share the same roots and most of the techniques. What changes is the distance they like, how they breathe and how they test themselves. None is better: visit a class of each if you can.',
    'estilos.note': 'This is the general picture. Each association and each dojo has its own way, and many schools mix training from more than one rulebook.',

    'regras.title': 'Rules',
    'regras.lead': 'The same kick can be worth three points, end the fight or be a foul. It depends on the rulebook. These are the three you will meet most.',
    'regras.note': 'Rules change often and children have their own versions, with more protection. Before you compete, read the current rulebook of your event.',
    'regras.tradTitle': 'No point rules',
    'regras.tradLead': 'In traditional training nobody counts and nobody wins the class. A strike lands and the exchange goes on.',
    'regras.tradLink': 'See traditional karate',
    'regras.tradSwitch': 'See the competition rules',

    'faixas.title': 'Belts',
    'faixas.lead': 'Kyu are the grades before black belt, and the number goes down: 10, 9, 8… Dan are the black belt grades, and the number goes up: 1, 2, 3… The colors change between associations and between dojos, even inside the same style. The tables below are examples from one association each. Your dojo decides yours.',
    'faixas.grade': 'Grade',
    'faixas.belt': 'Belt',
    'faixas.br': 'In Brazil',
    'faixas.brBody': 'We did not find one color table for the whole country. Each federation and association publishes its own. One example is the Shotokan program of the CBKT, the Brazilian traditional karate confederation, and its federation in Paraná, from 8 kyu to black:',
    'faixas.legend': 'The belt that turned black from never being washed is a nice story, and nothing confirms it. The grades came from judo: Jigoro Kano created the system, and Funakoshi brought it into karate.',

    'dojo.title': 'In the dojo',
    'dojo.lead': 'Do means way and jo means place. The etiquette is there so that people can hit hard near each other and go home as friends.',
    'dojo.reiho': 'Etiquette (reiho)',
    'dojo.kun': 'Dojo kun',
    'dojo.kunLead': 'Many Shotokan dojos recite these five lines at the end of class. Each one starts with “hitotsu”, which means “one”, or “first”: no line is worth more than another. The translation is ours.',
    'dojo.kunKyokushin': 'In Kyokushin',
    'dojo.kunKyokushinBody': 'The Kyokushin dojo kun has seven lines. In short: train body and spirit until they are firm, look for the real meaning of the martial way, keep self-control, be polite and refuse violence, stay humble, grow in wisdom and strength, and follow this path for life.',
    'dojo.gi': 'Uniform and hygiene',
    'dojo.class': 'How a class goes',
    'dojo.classLead': 'The order changes from dojo to dojo, but most classes have these parts.',

    'praticas.title': "Do and don't",
    'praticas.lead': 'You only get good if you can come back tomorrow, and your partner too.',
    'praticas.do': 'Do',
    'praticas.dont': "Don't",

    'historia.title': 'History',
    'historia.lead': 'Early karate was taught in person and left few papers, so many dates are uncertain. When something is a story with no proof, it is marked as a legend.',
    'historia.today': 'Today',
    'historia.legend': 'Legend',

    'assistir.title': 'Watch',
    'assistir.lead': 'Four teachers showing what the text can only describe.',

    'fontes.title': 'Sources',
    'fontes.lead': 'Where the facts on this page come from.',
    'fontes.report': 'Found a mistake? Tell us',
  },
  pt: {
    title: 'Fundamentos',
    eyebrow: 'Antes do golpe · Fundamentos',
    intro: 'O que sustenta um golpe: kihon, kata e kumite, os princípios, as bases. Depois, os três estilos, as regras, as faixas, como se portar no dojo e de onde veio o karatê.',
    toc: 'Nesta página',
    'toc.coracao': 'O coração',
    'toc.bases': 'Bases',
    'toc.estilos': 'Três estilos',
    'toc.regras': 'Regras',
    'toc.regrasTrad': 'Sem pontos',
    'toc.faixas': 'Faixas',
    'toc.dojo': 'No dojo',
    'toc.praticas': 'Faça e não faça',
    'toc.historia': 'História',
    'toc.assistir': 'Para assistir',
    'toc.fontes': 'Fontes',

    'coracao.title': 'O coração do karatê',
    'coracao.lead': 'Karatê quer dizer “mão vazia”: nenhuma arma além do corpo. O resto é repetir a mesma coisa milhares de vezes, até um golpe só bastar.',
    'coracao.kkkNote': 'A Japan Karate Association diz assim: kihon é kata, kata é kumite. Sem um, os outros dois perdem o sentido.',
    'coracao.lead3': 'O golpe, a distância, a presença',
    'coracao.train': 'Treine em',
    'coracao.char': 'Caráter',
    'coracao.charLead': 'Gichin Funakoshi, fundador do Shotokan, deixou Vinte Preceitos. Poucos falam de técnica. Estes quatro saem do dojo com você. A tradução é nossa.',
    'coracao.body': 'O corpo por trás do golpe',
    'coracao.sen': 'O instante de entrar',
    'coracao.senLead': 'Sen quer dizer iniciativa. Você pode tomá-la depois do ataque, junto com ele ou antes de ele nascer. As escolas usam estes nomes de jeitos diferentes: aprenda os três instantes e pergunte como o seu dojo chama cada um.',
    'coracao.them': 'Ele',
    'coracao.you': 'Você',
    'coracao.intent': 'Decide atacar',
    'coracao.attack': 'Ataque',
    'coracao.defend': 'Defesa ou esquiva',
    'coracao.strike': 'Seu golpe',
    'coracao.lands': 'O seu acerta',
    'coracao.play': 'Treinar no explorador',
    'coracao.card': 'Agora treine',
    'coracao.cardBody': 'Ler não forja ninguém. Escolha uma técnica e repita. Aprenda um kata. Depois volte para ler a distância, decidir e entrar.',
    'coracao.explore': 'Treinar kumite',
    'coracao.katas': 'Aprender um kata',

    'bases.title': 'Bases',
    'bases.lead': 'A base (dachi) é de onde sai a força. Em cada desenho você vê os pés de cima, e a frente fica no alto da imagem. Quanto mais cheio o pé, mais peso nele. Pé pontilhado está com o calcanhar no ar ou fora do chão.',
    'bases.note': 'Os pesos são uma referência. Cada escola e cada professor ajusta um pouco o comprimento, a altura e o peso.',
    'bases.split': '{f}% na frente, {b}% atrás',
    'bases.even': '50% em cada pé',
    'bases.one': 'Todo o peso em um pé',
    'bases.styles': 'Usada em',

    'estilos.title': 'Três estilos',
    'estilos.lead': 'Eles têm as mesmas raízes e a maior parte das técnicas em comum. O que muda é a distância preferida, a respiração e o jeito de se testar. Nenhum é melhor: se puder, visite uma aula de cada.',
    'estilos.note': 'Este é o quadro geral. Cada associação e cada dojo tem o seu jeito, e muitas escolas treinam para mais de uma regra.',

    'regras.title': 'Regras',
    'regras.lead': 'O mesmo chute pode valer três pontos, acabar a luta ou ser falta. Depende do regulamento. Estes são os três que você mais vai encontrar.',
    'regras.note': 'As regras mudam com frequência e as crianças têm versões próprias, com mais proteção. Antes de competir, leia o regulamento atual do seu evento.',
    'regras.tradTitle': 'Sem regra de pontos',
    'regras.tradLead': 'No treino tradicional ninguém conta pontos e ninguém ganha a aula. O golpe acerta e a troca continua.',
    'regras.tradLink': 'Ver o karatê tradicional',
    'regras.tradSwitch': 'Ver as regras de competição',

    'faixas.title': 'Faixas',
    'faixas.lead': 'Kyu são os graus antes da faixa preta, e o número diminui: 10, 9, 8… Dan são os graus da faixa preta, e o número aumenta: 1, 2, 3… As cores mudam entre associações e entre dojos, até dentro do mesmo estilo. As tabelas abaixo são exemplos, cada uma de uma associação. Quem define a sua é o seu dojo.',
    'faixas.grade': 'Grau',
    'faixas.belt': 'Faixa',
    'faixas.br': 'No Brasil',
    'faixas.brBody': 'Não encontramos uma tabela de cores única para o país. Cada federação e associação publica a sua. Um exemplo é o programa de Shotokan da CBKT, a confederação de karatê-dô tradicional, e da federação dela no Paraná, do 8 kyu à preta:',
    'faixas.legend': 'A faixa que ficou preta por nunca ser lavada é uma boa história, e nada a confirma. Os graus vieram do judô: Jigoro Kano criou o sistema, e Funakoshi o levou para o karatê.',

    'dojo.title': 'No dojo',
    'dojo.lead': 'Do quer dizer caminho e jo quer dizer lugar. A etiqueta existe para que as pessoas possam bater forte perto umas das outras e voltar para casa amigas.',
    'dojo.reiho': 'Etiqueta (reiho)',
    'dojo.kun': 'Dojo kun',
    'dojo.kunLead': 'Muitos dojos de Shotokan recitam estas cinco linhas no fim da aula. Cada uma começa com “hitotsu”, que quer dizer “um”, ou “primeiro”: nenhuma vale mais do que a outra. A tradução é nossa.',
    'dojo.kunKyokushin': 'No Kyokushin',
    'dojo.kunKyokushinBody': 'O dojo kun do Kyokushin tem sete linhas. Em resumo: treinar corpo e espírito até ficarem firmes, buscar o sentido verdadeiro do caminho marcial, manter o autocontrole, ser educado e recusar a violência, continuar humilde, crescer em sabedoria e força, e seguir esse caminho a vida toda.',
    'dojo.gi': 'Kimono e higiene',
    'dojo.class': 'Como é uma aula',
    'dojo.classLead': 'A ordem muda de dojo para dojo, mas quase toda aula tem estas partes.',

    'praticas.title': 'Faça e não faça',
    'praticas.lead': 'Você só evolui se puder voltar amanhã, e o seu parceiro também.',
    'praticas.do': 'Faça',
    'praticas.dont': 'Não faça',

    'historia.title': 'História',
    'historia.lead': 'O karatê antigo era ensinado de pessoa para pessoa e deixou poucos papéis, por isso muitas datas são incertas. O que é história sem prova está marcado como lenda.',
    'historia.today': 'Hoje',
    'historia.legend': 'Lenda',

    'assistir.title': 'Para assistir',
    'assistir.lead': 'Quatro professores mostrando o que o texto só consegue descrever.',

    'fontes.title': 'Fontes',
    'fontes.lead': 'De onde vêm os fatos desta página.',
    'fontes.report': 'Achou um erro? Avise a gente',
  },
} satisfies Record<Lang, Record<string, string>>;

export const fu = (lang: Lang) => (key: keyof (typeof strings)['en']) => strings[lang][key];

/** Section ids stay in Portuguese in both languages, like the URL segments. */
export const sections = ['coracao', 'bases', 'estilos', 'regras', 'faixas', 'dojo', 'praticas', 'historia', 'assistir', 'fontes'] as const;

// ---- 1. the heart ------------------------------------------------------------------------------
export const threeK: { kanji: string; name: string; gloss: T; text: T; link: 'techniques' | 'katas' | 'explorer'; cta: T }[] = [
  {
    kanji: '基本', name: 'Kihon', gloss: { pt: 'o básico', en: 'the basics' }, link: 'techniques', cta: { pt: 'Ver as técnicas', en: 'See the techniques' },
    text: { pt: 'Um soco, uma defesa, uma base. Em linha, por contagem, suando. Você repete até o corpo fazer sozinho.', en: 'One punch, one block, one stance. In line, by count, sweating. You repeat until the body does it by itself.' },
  },
  {
    kanji: '型', name: 'Kata', gloss: { pt: 'a forma', en: 'the form' }, link: 'katas', cta: { pt: 'Ver os katas', en: 'See the kata' },
    text: { pt: 'Os golpes ligados, com um caminho no chão e um ritmo. Você está só, e mesmo assim cada golpe tem alguém na frente.', en: 'The strikes joined together, with a path on the floor and a rhythm. You are alone, and still every strike has someone in front of it.' },
  },
  {
    kanji: '組手', name: 'Kumite', gloss: { pt: 'a luta', en: 'the fight' }, link: 'explorer', cta: { pt: 'Treinar kumite', en: 'Train kumite' },
    text: { pt: 'Agora tem alguém na sua frente de verdade. A mesma técnica, com distância, pressa e medo. Aqui você descobre o que já é seu.', en: 'Now someone really is in front of you. The same technique, with distance, hurry and fear. Here you find out what is already yours.' },
  },
];

/** `trad` replaces `text` in traditional mode. `states` ("situation/role") and `techs` are where to train it. */
export interface Principle { kanji: string; name: string; gloss: T; text: T; trad?: T; states?: string[]; techs?: string[] }
export const strikePrinciples: Principle[] = [
  {
    kanji: '極め', name: 'Kime', gloss: { pt: 'a decisão no impacto', en: 'decision at impact' },
    text: {
      pt: 'O corpo inteiro chega no mesmo instante: pé, quadril, punho e ar. Firma no impacto e solta logo depois. É o que separa um golpe de um braço esticado.',
      en: 'The whole body arrives at the same instant: foot, hip, fist and breath. It firms up at impact and lets go right after. It is what separates a strike from a stretched arm.',
    },
    trad: {
      pt: 'Um golpe treinado para bastar: ikken hissatsu, “matar com um golpe”. É a seriedade do treino, não o objetivo. Masatoshi Nakayama, da JKA, avisava que entender ao pé da letra é perigoso e errado. No parceiro, o golpe para antes do alvo.',
      en: 'A strike trained to be enough: ikken hissatsu, “to kill with one blow”. It is how seriously you train, not the aim. Masatoshi Nakayama, of the JKA, warned that taking it literally is dangerous and wrong. On a partner, the strike stops before the target.',
    },
    techs: ['gyaku-zuki', 'oi-zuki'],
  },
  {
    kanji: '間合い', name: 'Maai', gloss: { pt: 'a distância', en: 'distance' },
    text: {
      pt: 'O espaço entre você e o adversário, medido em passos. Fique onde ele precisa de um passo inteiro para alcançar você: esse passo é o seu aviso. Quando for entrar, entre sem hesitar.',
      en: 'The space between you and the opponent, measured in steps. Stay where they need a full step to reach you: that step is your warning. When you go in, go in without hesitating.',
    },
    trad: {
      pt: 'De longe, ele não alcança você. De perto, valem cotovelo, joelho e a mão que segura. No meio do caminho, parado, você só apanha. Entre de vez ou saia.',
      en: 'From far, they can’t reach you. Up close there are elbows, knees and hands that grab. Standing still halfway, you only get hit. Go all the way in, or get out.',
    },
    states: ['longa/neutro', 'media/neutro', 'curta/neutro'],
  },
  {
    kanji: '残心', name: 'Zanshin', gloss: { pt: 'a atenção que fica', en: 'awareness that remains' },
    text: {
      pt: 'O golpe acabou, a atenção não. Volte à guarda e continue olhando para ele. Na WKF é critério de ponto: se você vira as costas depois do golpe, ele não vale.',
      en: 'The strike is over, your attention is not. Return to guard and keep looking at them. In WKF it is a scoring criterion: turn your back after the technique and it does not count.',
    },
    trad: {
      pt: 'O golpe acertou e nada acabou. Ele pode responder, e pode haver outro. Guarda no lugar, olho nele, até ele parar ou você sair. Nem raiva, nem alívio.',
      en: 'The strike landed and nothing is over. They may answer, and there may be someone else. Guard in place, eyes on them, until they stop or you leave. No anger, no relief.',
    },
    states: ['caido/ataque'],
  },
];

export const precepts: { quote: T; text: T }[] = [
  {
    quote: { pt: 'O karatê começa com rei e termina com rei.', en: 'Karate begins with rei and ends with rei.' },
    text: { pt: 'Rei é respeito, e se mostra na saudação. Vale para o sensei, para o parceiro e para quem acabou de acertar você.', en: 'Rei is respect, and you show it by bowing. To the sensei, to your partner, and to whoever has just hit you.' },
  },
  {
    quote: { pt: 'Não existe primeiro ataque no karatê.', en: 'There is no first attack in karate.' },
    text: { pt: 'Não quer dizer lutar com medo. Quer dizer que você não começa a briga e não usa a técnica sem precisar.', en: 'It does not mean fighting scared. It means you don’t start the fight and don’t use the technique without need.' },
  },
  {
    quote: { pt: 'Primeiro conheça a si mesmo. Depois, os outros.', en: 'First know yourself. Then, others.' },
    text: { pt: 'O medo, a pressa e o orgulho aparecem antes do adversário. O treino mostra os seus.', en: 'Fear, hurry and pride show up before the opponent does. Training shows you yours.' },
  },
  {
    quote: { pt: 'O karatê é como água quente: sem fogo, esfria.', en: 'Karate is like hot water: without a flame, it cools.' },
    text: { pt: 'Duas aulas por semana, por anos, valem mais do que um mês de empolgação.', en: 'Two classes a week, for years, are worth more than one month of excitement.' },
  },
];

export const bodyPrinciples: Principle[] = [
  {
    kanji: '構え', name: 'Kamae', gloss: { pt: 'a guarda', en: 'the guard' },
    text: {
      pt: 'Mãos, pés e olhar prontos. Uma boa guarda fecha a linha reta até você e deixa uma mão livre para responder. Quando a guarda dele abre, o alvo aparece.',
      en: 'Hands, feet and eyes ready. A good guard closes the straight line to you and leaves one hand free to answer. When their guard opens, the target shows.',
    },
    states: ['media/neutro', 'guarda-aberta/ataque'],
  },
  {
    kanji: '腰の回転', name: 'Koshi no kaiten', gloss: { pt: 'a rotação do quadril', en: 'hip rotation' },
    text: {
      pt: 'A força sobe do chão, passa pelo quadril e chega à mão por último. Se o braço sai antes do quadril, você bate só com o braço. É o que faz do gyaku-zuki um contra-ataque tão forte.',
      en: 'Power rises from the floor, passes through the hips and reaches the hand last. If the arm leaves before the hips, you hit with the arm alone. This is what makes gyaku-zuki such a strong counter.',
    },
    states: ['ataque-neutralizado/ataque'], techs: ['gyaku-zuki'],
  },
  {
    kanji: '引き手', name: 'Hikite', gloss: { pt: 'a mão que puxa', en: 'the pulling hand' },
    text: {
      pt: 'A mão que volta ao quadril enquanto a outra bate. No básico, ela ensina os dois lados do corpo a trabalhar juntos. De perto, ela segura e puxa o braço dele para o seu golpe.',
      en: 'The hand that returns to the hip while the other one strikes. In basics it teaches both sides of the body to work together. Up close, it holds and pulls their arm into your strike.',
    },
    states: ['agarre/ataque'],
  },
  {
    kanji: '崩し', name: 'Kuzushi', gloss: { pt: 'o desequilíbrio', en: 'breaking balance' },
    text: {
      pt: 'Quem está procurando o chão não ataca nem defende bem. Tire o equilíbrio dele com uma varredura, um puxão ou a sua pressão, e bata antes de ele se arrumar.',
      en: 'Someone searching for the floor can neither attack nor defend well. Take their balance with a sweep, a pull or your pressure, and strike before they recover.',
    },
    states: ['desequilibrado/ataque'],
  },
];

/** Bars are [start, end] in % of the exchange; `lands` is where your strike arrives. */
type Bar = { kind: 'intent' | 'attack' | 'defend' | 'strike'; at: [number, number] };
export const senMoments: { kanji: string; name: string; gloss: T; text: T; trad: T; states: string[]; play: string; them: Bar[]; you: Bar[]; lands: number }[] = [
  {
    kanji: '後の先', name: 'Go no sen', gloss: { pt: 'depois do ataque', en: 'after the attack' },
    text: {
      pt: 'Ele ataca, você bloqueia ou sai da linha, e responde enquanto ele ainda está esticado. Costuma ser o primeiro que se aprende. O erro comum é defender e parar: a defesa já é o começo do seu golpe.',
      en: 'They attack, you block or leave the line, and you answer while they are still extended. It is usually the first one you learn. The common mistake is to defend and stop: the defense is already the start of your strike.',
    },
    trad: {
      pt: 'Num ataque de verdade ninguém avisa. Proteja a cabeça, saia da linha e responda na hora, sem esperar o segundo golpe. O primeiro pode acertar você. Continue.',
      en: 'In a real attack nobody warns you. Protect your head, leave the line and answer at once, without waiting for the second strike. The first one may hit you. Go on.',
    },
    states: ['ataque-em-linha/defesa', 'ataque-neutralizado/ataque'], play: 'ataque-em-linha/defesa',
    them: [{ kind: 'intent', at: [6, 26] }, { kind: 'attack', at: [26, 56] }],
    you: [{ kind: 'defend', at: [36, 58] }, { kind: 'strike', at: [58, 86] }], lands: 86,
  },
  {
    kanji: '先の先', name: 'Sen no sen', gloss: { pt: 'junto com o ataque', en: 'together with the attack' },
    text: {
      pt: 'Ele avança e você avança também, sem bloquear antes. O seu golpe chega primeiro porque é mais curto ou ocupa a linha dele. Pede olho treinado: comece com ataques combinados e velocidade baixa.',
      en: 'They come forward and so do you, without blocking first. Yours arrives first because it is shorter or takes over their line. It needs a trained eye: start with agreed attacks at low speed.',
    },
    trad: {
      pt: 'Quem ataca com raiva abre a guarda. Você avança no meio do ataque e ocupa a linha dele. Se for, vá inteiro: meio passo é pior do que nenhum.',
      en: 'Someone who attacks in anger opens their guard. You step into the attack and take over their line. If you go, go whole: half a step is worse than none.',
    },
    states: ['ataque-em-linha/defesa'], play: 'ataque-em-linha/defesa',
    them: [{ kind: 'intent', at: [6, 26] }, { kind: 'attack', at: [26, 66] }],
    you: [{ kind: 'strike', at: [32, 58] }], lands: 58,
  },
  {
    kanji: '先先の先', name: 'Sen-sen no sen', gloss: { pt: 'antes do ataque', en: 'before the attack' },
    text: {
      pt: 'Ele já decidiu atacar, mas ainda não saiu do lugar. Você percebe e bate nesse intervalo. Não é adivinhar: é ler o peso que muda, o ombro que sobe, a respiração. Leva anos.',
      en: 'They have decided to attack but have not moved yet. You notice and strike in that gap. It is not guessing: you read the weight shifting, the shoulder rising, the breath. It takes years.',
    },
    trad: {
      pt: 'O mais difícil de julgar. Fora do dojo, agir antes só se justifica quando o ataque está para sair e não dá para ir embora. Se ainda dá, vá embora: é a melhor leitura que existe.',
      en: 'The hardest one to judge. Outside the dojo, acting first is justified only when the attack is about to come and you cannot leave. If you still can, leave: there is no better reading.',
    },
    states: ['media/neutro', 'ataque-em-linha/ataque'], play: 'media/neutro',
    them: [{ kind: 'intent', at: [6, 40] }],
    you: [{ kind: 'strike', at: [16, 42] }], lands: 42,
  },
];

// ---- 2. stances --------------------------------------------------------------------------------
export const stanceGroups: { title: T; ids: string[] }[] = [
  { title: { pt: 'De pé, para saudar e esperar', en: 'Upright, to bow and to wait' }, ids: ['heisoku-dachi', 'musubi-dachi', 'heiko-dachi', 'hachiji-dachi'] },
  { title: { pt: 'Longas e baixas', en: 'Long and low' }, ids: ['zenkutsu-dachi', 'kokutsu-dachi', 'kiba-dachi', 'shiko-dachi', 'fudo-dachi', 'hangetsu-dachi'] },
  { title: { pt: 'Curtas, para lutar de perto e se mover', en: 'Short, to fight up close and move' }, ids: ['kumite-dachi', 'moto-dachi', 'sanchin-dachi', 'neko-ashi-dachi'] },
  { title: { pt: 'De passagem', en: 'In transition' }, ids: ['renoji-dachi', 'kosa-dachi', 'tsuru-ashi-dachi'] },
];

// ---- 3 and 4. side-by-side comparisons ---------------------------------------------------------
/** One line of a comparison. `list` for enumerations; `techs`/`katas` are ids that become links; `cite` = article. */
export interface Cell { text?: T; list?: T[]; techs?: string[]; cite?: T }
export interface Column<R extends string> { title: string; kanji?: string; sub: T; cells: Record<R, Cell> }

export const styleRows = {
  founder: { pt: 'Fundador', en: 'Founder' },
  origin: { pt: 'Origem', en: 'Origin' },
  distance: { pt: 'Distância', en: 'Distance' },
  stances: { pt: 'Bases', en: 'Stances' },
  breathing: { pt: 'Respiração', en: 'Breathing' },
  techniques: { pt: 'Técnicas típicas', en: 'Typical techniques' },
  kumite: { pt: 'Kumite (luta)', en: 'Kumite (sparring)' },
  kata: { pt: 'Kata', en: 'Kata' },
  class: { pt: 'Uma aula', en: 'A class' },
} satisfies Record<string, T>;

export const styles: Record<Estilo, Omit<Column<keyof typeof styleRows>, 'title' | 'kanji'>> = {
  shotokan: {
    sub: { pt: 'Longe, rápido e decisivo.', en: 'Long, fast and decisive.' },
    cells: {
      founder: { text: { pt: 'Gichin Funakoshi (1868-1957). Levou o karatê de Okinawa a Tóquio em 1922. O dojo Shotokan abriu em 1939.', en: 'Gichin Funakoshi (1868-1957). He took karate from Okinawa to Tokyo in 1922. The Shotokan dojo opened in 1939.' } },
      origin: { text: { pt: 'Shuri, em Okinawa, onde ele treinou com Azato e Itosu. Shoto, o vento nos pinheiros, era o pseudônimo dele; kan é casa.', en: 'Shuri, in Okinawa, where he trained with Azato and Itosu. Shoto, the wind in the pines, was his pen name; kan means house.' } },
      distance: { text: { pt: 'Longa e de um passo. Entra de longe com um golpe só.', en: 'Long and one-step. It enters from far away with a single strike.' } },
      stances: { text: { pt: 'Longas e baixas: zenkutsu, kokutsu e kiba.', en: 'Long and low: zenkutsu, kokutsu and kiba.' } },
      breathing: { text: { pt: 'Natural. O ar sai curto, junto com o golpe.', en: 'Natural. The air leaves short, together with the strike.' } },
      techniques: { techs: ['gyaku-zuki', 'oi-zuki', 'mae-geri', 'yoko-geri-kekomi', 'gedan-barai'] },
      kumite: { text: { pt: 'Contato controlado. Na JKA, um golpe limpo decide (shobu ippon). Muitos dojos também competem na WKF, por pontos.', en: 'Controlled contact. In the JKA one clean technique decides (shobu ippon). Many dojos also compete in WKF, on points.' } },
      kata: { text: { pt: 'Cinco Heian, três Tekki e outros 17: a lista da JKA tem 25.', en: 'Five Heian, three Tekki and 17 more: the JKA list has 25.' } },
      class: { text: { pt: 'Muito kihon (o básico) em linha, indo e voltando pelo dojo, base baixa e quadril trabalhando. Depois kata e luta combinada.', en: 'Plenty of kihon (basics) in lines, up and down the dojo, low stances and working hips. Then kata and pre-arranged sparring.' } },
    },
  },
  'goju-ryu': {
    sub: { pt: 'Perto, enraizado e circular.', en: 'Close, rooted and circular.' },
    cells: {
      founder: { text: { pt: 'Chojun Miyagi (1888-1953). O nome surge por volta de 1930 e foi registrado em 1933.', en: 'Chojun Miyagi (1888-1953). The name appears around 1930 and was registered in 1933.' } },
      origin: { text: { pt: 'Naha, em Okinawa. Miyagi foi aluno de Kanryo Higaonna, que treinou em Fuzhou, na China. Goju, “rígido e flexível”, vem de um poema do Bubishi, um manual chinês.', en: 'Naha, in Okinawa. Miyagi was a student of Kanryo Higaonna, who trained in Fuzhou, China. Goju, “hard and soft”, comes from a poem in the Bubishi, a Chinese manual.' } },
      distance: { text: { pt: 'Curta, muitas vezes com os braços já em contato.', en: 'Close, often with the arms already touching.' } },
      stances: { text: { pt: 'Curtas e firmes: sanchin, shiko e neko-ashi.', en: 'Short and solid: sanchin, shiko and neko-ashi.' } },
      breathing: { text: { pt: 'Treinada como técnica. No kata Sanchin ela é forte e se ouve; no Tensho acompanha o movimento suave das mãos.', en: 'Trained as a technique. In the kata Sanchin it is strong and you can hear it; in Tensho it follows the soft movement of the hands.' } },
      techniques: { techs: ['mawashi-uke', 'kakie', 'shita-zuki', 'hiji-ate', 'kansetsu-geri'] },
      kumite: { text: { pt: 'Kakie (braços colados), sequências combinadas e irikumi, a luta livre. Muitos dojos também competem na WKF.', en: 'Kakie (sticking arms), pre-arranged sequences and irikumi, free sparring. Many dojos also compete in WKF.' } },
      kata: { text: { pt: 'Doze: Sanchin, Tensho, dois Gekisai e outros oito, de Saifa a Suparinpei.', en: 'Twelve: Sanchin, Tensho, two Gekisai and eight more, from Saifa to Suparinpei.' } },
      class: { text: { pt: 'Sanchin para corrigir postura, fortalecimento com aparelhos tradicionais (hojo undo) e kata estudado em dupla.', en: 'Sanchin to correct posture, strengthening with traditional tools (hojo undo) and kata studied in pairs.' } },
    },
  },
  kyokushin: {
    sub: { pt: 'Contato total e resistência.', en: 'Full contact and endurance.' },
    cells: {
      founder: { text: { pt: 'Masutatsu Oyama (1923-1994). Abriu o Oyama Dojo em 1954 e fundou a Kyokushinkaikan em 1964.', en: 'Masutatsu Oyama (1923-1994). He opened the Oyama Dojo in 1954 and founded the Kyokushinkaikan in 1964.' } },
      origin: { text: { pt: 'Tóquio. Oyama treinou com Funakoshi e com Gogen Yamaguchi, do Goju-ryu, e juntou as duas raízes. Kyokushin quer dizer “verdade suprema”.', en: 'Tokyo. Oyama trained with Funakoshi and with Gogen Yamaguchi, of Goju-ryu, and joined the two roots. Kyokushin means “ultimate truth”.' } },
      distance: { text: { pt: 'Curta e de um passo. Fica perto e troca golpes.', en: 'Close and one-step. It stays near and trades strikes.' } },
      stances: { text: { pt: 'Alta na luta; sanchin, kiba e zenkutsu no básico.', en: 'High in sparring; sanchin, kiba and zenkutsu in basics.' } },
      breathing: { text: { pt: 'Duas formas treinadas: ibuki, forte e audível, e nogare, calma e silenciosa.', en: 'Two trained forms: ibuki, strong and audible, and nogare, calm and silent.' } },
      techniques: { techs: ['gedan-mawashi-geri', 'shita-zuki', 'hiza-geri', 'mawashi-geri', 'kakato-otoshi'] },
      kumite: { text: { pt: 'Knockdown: força total no corpo e nas pernas, chutes na cabeça, sem soco no rosto. No dojo, o treino também tem luta leve.', en: 'Knockdown: full power to body and legs, kicks to the head, no punches to the face. In the dojo, training includes light sparring too.' } },
      kata: { text: { pt: 'Das duas raízes: Taikyoku e Pinan de um lado; Sanchin, Gekisai e Saifa do outro.', en: 'From both roots: Taikyoku and Pinan on one side; Sanchin, Gekisai and Saifa on the other.' } },
      class: { text: { pt: 'Kihon parado com contagem forte, combinações andando, kata, luta e condicionamento: flexão, agachamento, abdominal.', en: 'Standing kihon with loud counting, moving combinations, kata, sparring and conditioning: push-ups, squats, sit-ups.' } },
    },
  },
};

export const ruleRows = {
  win: { pt: 'Como se vence', en: 'How you win' },
  scores: { pt: 'O que vale', en: 'What scores' },
  contact: { pt: 'Contato', en: 'Contact' },
  forbidden: { pt: 'Proibido', en: 'Forbidden' },
  time: { pt: 'Tempo', en: 'Time' },
  protection: { pt: 'Proteção', en: 'Protection' },
} satisfies Record<string, T>;

export const rules: Column<keyof typeof ruleRows>[] = [
  {
    title: 'WKF',
    sub: { pt: 'Luta por pontos. Regras de kumite 2026.', en: 'Fighting on points. Kumite rules 2026.' },
    cells: {
      win: {
        text: { pt: 'Quem abre 8 pontos de vantagem, ou quem tem mais pontos no fim. No empate, ganha quem marcou primeiro sem o outro marcar junto (senshu); fugir da luta nos últimos 15 segundos faz perder essa vantagem. Sem senshu, contam mais ippon, mais waza-ari e o voto dos árbitros (hantei).', en: 'Whoever leads by 8 points, or has more points at the end. In a tie, the first to score without the other scoring at the same time wins (senshu); avoiding the fight in the last 15 seconds loses that advantage. Without senshu: more ippon, more waza-ari, then the officials’ vote (hantei).' },
        cite: { pt: 'art. 12.2', en: 'art. 12.2' },
      },
      scores: {
        list: [
          { pt: 'Yuko, 1 ponto: golpe de mão no tronco ou na cabeça', en: 'Yuko, 1 point: hand technique to the torso or head' },
          { pt: 'Waza-ari, 2 pontos: chute no tronco', en: 'Waza-ari, 2 points: kick to the torso' },
          { pt: 'Ippon, 3 pontos: chute na cabeça, ou golpe de mão em quem está caído', en: 'Ippon, 3 points: kick to the head, or hand technique on an opponent who is down' },
        ],
        cite: { pt: 'art. 8.6', en: 'art. 8.6' },
      },
      contact: {
        text: { pt: 'Impacto controlado no tronco. Na cabeça, só toque de pele: o golpe vale parando a até 5 cm (chute) ou 2 cm (mão); no cadete e no sub-14, 10 cm e 5 cm. Na garganta, nenhum contato.', en: 'Controlled impact to the torso. To the head, skin touch only: it scores when stopped within 5 cm (kick) or 2 cm (hand); for cadets and under 14, 10 cm and 5 cm. To the throat, no contact at all.' },
        cite: { pt: 'arts. 8.7 e 8.8', en: 'arts. 8.7 and 8.8' },
      },
      forbidden: {
        list: [
          { pt: 'Contato excessivo', en: 'Excessive contact' },
          { pt: 'Atacar braços, pernas, virilha, articulações ou peito do pé', en: 'Attacking arms, legs, groin, joints or instep' },
          { pt: 'Usar cabeça, joelho ou cotovelo', en: 'Using head, knees or elbows' },
          { pt: 'Mão aberta no rosto', en: 'Open hand to the face' },
          { pt: 'Projeção perigosa', en: 'Dangerous throws' },
        ],
        cite: { pt: 'art. 9.1.1', en: 'art. 9.1.1' },
      },
      time: {
        text: { pt: 'Adulto e sub-21: 3 min. Cadete e júnior: 2 min. Sub-14: 1 min 30 s.', en: 'Senior and under 21: 3 min. Cadet and junior: 2 min. Under 14: 1 min 30 s.' },
        cite: { pt: 'art. 5.1', en: 'art. 5.1' },
      },
      protection: {
        text: { pt: 'Luvas, protetor bucal, protetor de tronco, caneleira e protetor de pé. Coquilha para homens. Abaixo de 14 anos, também capacete e colete por fora.', en: 'Mitts, gum shield, body protector, shin pads and foot protectors. Groin guard for men. Under 14, also a helmet and an outer body protector.' },
        cite: { pt: 'art. 2.2.7', en: 'art. 2.2.7' },
      },
    },
  },
  {
    title: 'JKA',
    sub: { pt: 'Shobu ippon: um golpe decide. Regulamento de 2025.', en: 'Shobu ippon: one strike decides. Rules of 2025.' },
    cells: {
      win: {
        text: { pt: 'O primeiro a fazer um ippon, ou dois waza-ari, que somam um ippon. Algumas provas pedem dois ippon (sanbon shobu). Se ninguém fecha no tempo, os árbitros decidem.', en: 'The first to score one ippon, or two waza-ari, which add up to one. Some events ask for two ippon (sanbon shobu). If nobody gets there in time, the judges decide.' },
        cite: { pt: 'itens 19, 21 e 22', en: 'items 19, 21 and 22' },
      },
      scores: {
        list: [
          { pt: 'Ippon: soco, golpe de mão ou chute com potência, distância, tempo, postura e espírito certos', en: 'Ippon: a punch, strike or kick with the right power, distance, timing, posture and spirit' },
          { pt: 'Waza-ari: golpe bem feito que ainda não chega a ippon', en: 'Waza-ari: a good technique that falls short of ippon' },
          { pt: 'Os dois acertam juntos (aiuchi): ninguém marca', en: 'Both land together (aiuchi): nobody scores' },
        ],
        cite: { pt: 'item 21', en: 'item 21' },
      },
      contact: {
        text: { pt: 'Todo golpe com controle. Um toque leve é permitido, sem machucar. Se o golpe sem controle feriu, o ponto pode ser cancelado.', en: 'Every strike under control. A light touch is allowed, without damage. If an uncontrolled strike caused injury, the point may be cancelled.' },
        cite: { pt: 'itens 19 e 21', en: 'items 19 and 21' },
      },
      forbidden: {
        list: [
          { pt: 'Contato excessivo e golpes descontrolados', en: 'Excessive contact and wild swings' },
          { pt: 'Mirar virilha ou articulações', en: 'Targeting the groin or joints' },
          { pt: 'Ponta dos dedos (nukite) nos olhos', en: 'Spear hand (nukite) to the eyes' },
          { pt: 'Cabeçada', en: 'Head butts' },
          { pt: 'Agarrar, segurar ou gastar tempo', en: 'Grabbing, holding or wasting time' },
          { pt: 'Projeção perigosa', en: 'Dangerous throws' },
        ],
        cite: { pt: 'item 24', en: 'item 24' },
      },
      time: {
        text: { pt: '2 min. A final masculina adulta de um campeonato mundial ou nacional tem 5 min.', en: '2 min. The adult male final of a world or national championship lasts 5 min.' },
        cite: { pt: 'item 31', en: 'item 31' },
      },
      protection: {
        text: { pt: 'Luvas, protetor bucal transparente e protetor de tórax.', en: 'Gloves, a transparent mouth guard and a chest protector.' },
        cite: { pt: 'item 33', en: 'item 33' },
      },
    },
  },
  {
    title: 'Knockdown',
    sub: { pt: 'Kyokushin, contato total. Regras da WKO Shinkyokushinkai, 2026.', en: 'Kyokushin, full contact. WKO Shinkyokushinkai rules, 2026.' },
    cells: {
      win: {
        text: { pt: 'Por ippon. Sem ippon, os árbitros olham nesta ordem: waza-ari, dano, golpes efetivos e quantidade, espírito. Empatou, há prorrogação e depois o peso: vence o mais leve se a diferença for de 10 kg (homens) ou 8 kg (mulheres).', en: 'By ippon. Without one, the judges look in this order: waza-ari, damage, effective strikes and volume, spirit. If tied, there are extensions and then body weight: the lighter one wins if the gap is 10 kg (men) or 8 kg (women).' },
        cite: { pt: 'seções Ippon, Decisão e Prorrogação', en: 'sections Ippon, Decision and Extension' },
      },
      scores: {
        list: [
          { pt: 'Ippon: derrubar por 3 segundos ou mais com golpe legal, ou somar dois waza-ari', en: 'Ippon: a legal strike that downs them for 3 seconds or more, or two waza-ari' },
          { pt: 'Waza-ari: queda de menos de 3 segundos, ou perda de equilíbrio pelo dano', en: 'Waza-ari: down for less than 3 seconds, or losing balance from damage' },
          { pt: 'Waza-ari: varredura que derruba, seguida de soco para baixo no tempo certo', en: 'Waza-ari: a sweep that puts them down, followed by a well-timed downward punch' },
        ],
        cite: { pt: 'seções Ippon e Waza-ari', en: 'sections Ippon and Waza-ari' },
      },
      contact: {
        text: { pt: 'Força total no tronco e nas pernas. Chute na cabeça é permitido.', en: 'Full power to the torso and legs. Kicks to the head are allowed.' },
        cite: { pt: 'seções Ippon e Faltas', en: 'sections Ippon and Fouls' },
      },
      forbidden: {
        list: [
          { pt: 'Mão ou cotovelo no rosto ou no pescoço', en: 'Hands or elbows to the face or neck' },
          { pt: 'Cotovelada de cima para baixo no ombro ou na clavícula', en: 'Downward elbow to the shoulder or collarbone' },
          { pt: 'Virilha e cabeçada', en: 'Groin strikes and head butts' },
          { pt: 'Chute na articulação do joelho', en: 'Kicks to the knee joint' },
          { pt: 'Agarrar, prender a perna do chute, enganchar, empurrar ou abraçar', en: 'Grabbing, catching the kicking leg, hooking, pushing or hugging' },
          { pt: 'Projeção, ataque pelas costas ou em quem caiu', en: 'Throws, attacks from behind or on a downed opponent' },
        ],
        cite: { pt: 'seção Faltas', en: 'section Fouls' },
      },
      time: {
        text: { pt: 'Homens: 2 min até a 3ª rodada, 3 min da 4ª em diante. Mulheres: 2 min. Prorrogações de 2 min.', en: 'Men: 2 min up to round 3, 3 min from round 4 on. Women: 2 min. Extensions of 2 min.' },
        cite: { pt: 'tabela de tempos', en: 'time table' },
      },
      protection: {
        text: { pt: 'Homens: coquilha. Mulheres: protetor de seios, de virilha e caneleira. Outras categorias usam mais proteção.', en: 'Men: groin cup. Women: chest, groin and shin guards. Other divisions wear more protection.' },
        cite: { pt: 'tabela de proteção', en: 'protection table' },
      },
    },
  },
];
/** Traditional mode, in place of the rules. */
export const noPoints: Entry[] = [
  { title: { pt: 'Quando acaba', en: 'When it ends' }, text: { pt: 'Quando um dos dois para, ou quando o sensei diz “yame” (pare).', en: 'When one of the two stops, or when the sensei says “yame” (stop).' } },
  { title: { pt: 'O que continua proibido', en: 'What is still forbidden' }, text: { pt: 'Perder o controle. Golpe em garganta, pescoço, olhos, nuca ou joelho para antes do alvo, sempre.', en: 'Losing control. A strike to the throat, neck, eyes, back of the head or knee stops before the target, always.' } },
  { title: { pt: 'Fora do dojo', en: 'Outside the dojo' }, text: { pt: 'O objetivo é ir embora. A lei brasileira só aceita a força necessária contra um ataque que está acontecendo ou prestes a acontecer (Código Penal, art. 25).', en: 'The aim is to get away. Brazilian law, for example, accepts only the force needed against an attack that is happening or about to happen (Penal Code, art. 25). Learn the law where you live.' } },
  { title: { pt: 'Luta dura com regra', en: 'Hard fighting with rules' }, text: { pt: 'Também existe. O knockdown do Kyokushin é contato total, sem pontos, mas é competição: tem árbitro, tempo e faltas.', en: 'It exists too. Kyokushin knockdown is full contact, without points, but it is a contest: it has referees, a clock and fouls.' } },
];
export const rulesNote: T = {
  pt: 'O Kyokushin tem várias organizações internacionais, como a IKO e a WKO, e cada uma publica a sua versão das regras.',
  en: 'Kyokushin has several international organizations, such as the IKO and the WKO, and each one publishes its own version of the rules.',
};

// ---- 5. belts ----------------------------------------------------------------------------------
export type Colour = 'white' | 'gray' | 'yellow' | 'orange' | 'red' | 'green' | 'lightblue' | 'blue' | 'darkblue' | 'purple' | 'brown' | 'black';
export const colourName: Record<Colour, T> = {
  white: { pt: 'Branca', en: 'White' },
  gray: { pt: 'Cinza', en: 'Gray' },
  yellow: { pt: 'Amarela', en: 'Yellow' },
  orange: { pt: 'Laranja', en: 'Orange' },
  red: { pt: 'Vermelha', en: 'Red' },
  green: { pt: 'Verde', en: 'Green' },
  lightblue: { pt: 'Azul-clara', en: 'Light blue' },
  blue: { pt: 'Azul', en: 'Blue' },
  darkblue: { pt: 'Azul-escura', en: 'Dark blue' },
  purple: { pt: 'Roxa', en: 'Purple' },
  brown: { pt: 'Marrom', en: 'Brown' },
  black: { pt: 'Preta', en: 'Black' },
};
/** One row of a belt table. `tips` = stripes at the end of the belt; `name` replaces the colour name. */
export interface Grade { grade: T; colour: Colour; tips?: { n: number; colour: Colour }; name?: T }
const kyu = (n: string): T => ({ pt: `${n} kyu`, en: `${n} kyu` });

export const beltTables: { estilo: Estilo; org: string; sub: T; grades: Grade[] }[] = [
  {
    estilo: 'shotokan', org: 'JKA Brasil',
    sub: { pt: 'Guia de graduação da JKA Brasil. A sede japonesa publica os graus, sem as cores.', en: 'Grading guide of JKA Brasil. The Japanese headquarters publishes the grades, without colors.' },
    grades: [
      { grade: kyu('10'), colour: 'white' },
      { grade: kyu('9'), colour: 'yellow' },
      { grade: kyu('8'), colour: 'orange' },
      { grade: kyu('7'), colour: 'green' },
      { grade: kyu('6'), colour: 'lightblue' },
      { grade: kyu('5'), colour: 'purple' },
      { grade: kyu('4'), colour: 'darkblue' },
      { grade: { pt: '3 a 1 kyu', en: '3 to 1 kyu' }, colour: 'brown' },
      { grade: { pt: '1 a 10 dan', en: '1 to 10 dan' }, colour: 'black' },
    ],
  },
  {
    estilo: 'goju-ryu', org: 'EGKA (IOGKF)',
    sub: { pt: 'Programa da associação inglesa filiada à IOGKF, a federação de Okinawa Goju-ryu.', en: 'Syllabus of the English association affiliated to the IOGKF, the Okinawan Goju-ryu federation.' },
    grades: [
      { grade: kyu('10'), colour: 'white', name: { pt: 'Branca, com pontas', en: 'White, with stripes' } },
      { grade: kyu('9'), colour: 'yellow' },
      { grade: kyu('8'), colour: 'orange' },
      { grade: kyu('7'), colour: 'green' },
      { grade: kyu('6'), colour: 'blue' },
      { grade: kyu('5'), colour: 'purple' },
      { grade: kyu('4'), colour: 'purple', tips: { n: 1, colour: 'white' }, name: { pt: 'Roxa, ponta branca', en: 'Purple, white stripe' } },
      { grade: kyu('3'), colour: 'brown' },
      { grade: kyu('2'), colour: 'brown', tips: { n: 1, colour: 'black' }, name: { pt: 'Marrom, 1 ponta preta', en: 'Brown, 1 black stripe' } },
      { grade: kyu('1'), colour: 'brown', tips: { n: 2, colour: 'black' }, name: { pt: 'Marrom, 2 pontas pretas', en: 'Brown, 2 black stripes' } },
      { grade: { pt: '1 dan em diante', en: '1 dan and up' }, colour: 'black' },
    ],
  },
  {
    estilo: 'kyokushin', org: 'IKO Kyokushinkaikan',
    sub: { pt: 'Programa técnico de 2022. Outras organizações de Kyokushin mudam a ordem ou as cores.', en: 'Technical syllabus of 2022. Other Kyokushin organizations change the order or the colors.' },
    grades: [
      { grade: { pt: 'Sem kyu', en: 'No kyu' }, colour: 'white' },
      { grade: { pt: '10 e 9 kyu', en: '10 and 9 kyu' }, colour: 'orange' },
      { grade: { pt: '8 e 7 kyu', en: '8 and 7 kyu' }, colour: 'blue' },
      { grade: { pt: '6 e 5 kyu', en: '6 and 5 kyu' }, colour: 'yellow' },
      { grade: { pt: '4 e 3 kyu', en: '4 and 3 kyu' }, colour: 'green' },
      { grade: { pt: '2 e 1 kyu', en: '2 and 1 kyu' }, colour: 'brown' },
      { grade: { pt: '1 dan em diante', en: '1 dan and up' }, colour: 'black' },
    ],
  },
];
/** CBKT/FKTPr: 8th to 1st kyu, then black. */
export const brazilBelts: Colour[] = ['gray', 'blue', 'yellow', 'red', 'orange', 'green', 'purple', 'brown', 'black'];

// ---- 6. dojo -----------------------------------------------------------------------------------
export interface Entry { title: T; text: T }
export const reiho: Entry[] = [
  {
    title: { pt: 'A saudação (rei)', en: 'The bow (rei)' },
    text: {
      pt: 'Calcanhares juntos, costas retas, incline o tronco e volte sem pressa. Saúde ao entrar e ao sair do dojo, no começo e no fim da aula, e antes e depois de treinar com alguém. É respeito, não religião.',
      en: 'Heels together, back straight, lean the torso and come back without hurry. Bow when you enter and leave the dojo, at the start and end of class, and before and after training with someone. It is respect, not religion.',
    },
  },
  {
    title: { pt: 'Sentar em seiza', en: 'Sitting in seiza' },
    text: {
      pt: 'De joelhos, sentado sobre os calcanhares, costas retas e mãos nas coxas. Dói no começo. Se você tem problema no joelho, avise o sensei e sente de outro jeito.',
      en: 'Kneeling, sitting on your heels, back straight and hands on your thighs. It hurts at first. If you have a knee problem, tell the sensei and sit another way.',
    },
  },
  {
    title: { pt: 'O que se diz', en: 'What people say' },
    text: {
      pt: '“Onegai shimasu” (por favor, treine comigo) no começo, “arigato gozaimashita” (muito obrigado) no fim, e “hai” (sim) quando o sensei explica.',
      en: '“Onegai shimasu” (please train with me) at the start, “arigato gozaimashita” (thank you very much) at the end, and “hai” (yes) when the sensei explains.',
    },
  },
  {
    title: { pt: 'E o “oss”?', en: 'What about “oss”?' },
    text: {
      pt: 'A palavra é a marca do Kyokushin, que a liga a respeito, gratidão e perseverança. Em outros dojos o costume muda, e em alguns não se usa. Na dúvida, escute primeiro e responda “hai”.',
      en: 'The word is a mark of Kyokushin, which links it to respect, appreciation and perseverance. In other dojos the custom changes, and some do not use it. When in doubt, listen first and answer “hai”.',
    },
  },
  {
    title: { pt: 'O kiai', en: 'The kiai' },
    text: {
      pt: 'O grito curto na hora do golpe. Sai da barriga, junto com o ar, e firma o corpo inteiro. Não tenha vergonha: quem prende a voz prende o golpe.',
      en: 'The short shout at the moment of the strike. It comes from the belly, with the air, and firms up the whole body. Don’t be shy: if you hold back your voice, you hold back the strike.',
    },
  },
  {
    title: { pt: 'Chegou atrasado', en: 'Arriving late' },
    text: {
      pt: 'Espere ajoelhado na entrada até o sensei chamar. Precisa sair no meio da aula? Avise antes.',
      en: 'Wait kneeling by the entrance until the sensei calls you. Need to leave in the middle of class? Say so first.',
    },
  },
];

export const dojoKun: { jp: string; romaji: string; text: T }[] = [
  { jp: '人格の完成に努むる事', romaji: 'Jinkaku no kansei ni tsutomuru koto', text: { pt: 'Esforçar-se para completar o caráter.', en: 'Strive to complete your character.' } },
  { jp: '誠の道を守る事', romaji: 'Makoto no michi o mamoru koto', text: { pt: 'Guardar o caminho da sinceridade.', en: 'Keep to the way of sincerity.' } },
  { jp: '努力の精神を養ふ事', romaji: 'Doryoku no seishin o yashinau koto', text: { pt: 'Cultivar o espírito de esforço.', en: 'Cultivate the spirit of effort.' } },
  { jp: '礼儀を重んずる事', romaji: 'Reigi o omonzuru koto', text: { pt: 'Dar valor à cortesia e ao respeito.', en: 'Value courtesy and respect.' } },
  { jp: '血気の勇を戒むる事', romaji: 'Kekki no yu o imashimuru koto', text: { pt: 'Conter a coragem de sangue quente.', en: 'Hold back hot-blooded courage.' } },
];

export const gi: T[] = [
  { pt: 'Kimono (dogi) lavado a cada treino e sem rasgos. O lado esquerdo fecha por cima do direito.', en: 'Uniform (dogi) washed after every session and mended. The left side closes over the right.' },
  { pt: 'Unhas dos pés e das mãos curtas. Uma unha comprida corta o parceiro.', en: 'Short nails on hands and feet. A long nail cuts your partner.' },
  { pt: 'Pés limpos: o treino é descalço. Chinelo até a porta do dojo.', en: 'Clean feet: you train barefoot. Wear sandals up to the dojo door.' },
  { pt: 'Sem anel, brinco, corrente ou relógio.', en: 'No rings, earrings, chains or watches.' },
  { pt: 'Corte aberto fica coberto. Doença de pele ou febre, fique em casa.', en: 'Cover open cuts. With a skin infection or a fever, stay home.' },
  { pt: 'Ajude a limpar o dojo. Faz parte do treino.', en: 'Help clean the dojo. It is part of the training.' },
];

export const classSteps: Entry[] = [
  { title: { pt: 'Saudação', en: 'Bowing in' }, text: { pt: 'A turma se alinha por graduação, senta em seiza, fica um momento em silêncio (mokuso) e saúda.', en: 'The class lines up by grade, sits in seiza, stays silent for a moment (mokuso) and bows.' } },
  { title: { pt: 'Aquecimento', en: 'Warm-up' }, text: { pt: 'Articulações, corrida leve, alongamento em movimento.', en: 'Joints, light running, moving stretches.' } },
  { title: { pt: 'Kihon', en: 'Kihon' }, text: { pt: 'O básico repetido: socos, defesas, chutes e bases, parado e andando.', en: 'The basics repeated: punches, blocks, kicks and stances, standing and moving.' } },
  { title: { pt: 'Kata', en: 'Kata' }, text: { pt: 'A sequência no chão, primeiro por contagem, depois no seu ritmo.', en: 'The sequence on the floor, first by count, then at your own rhythm.' } },
  { title: { pt: 'Kumite', en: 'Kumite' }, text: { pt: 'Em dupla: ataques combinados para quem começa, luta livre para quem já controla.', en: 'In pairs: agreed attacks for beginners, free sparring for those who already have control.' } },
  { title: { pt: 'Encerramento', en: 'Closing' }, text: { pt: 'Condicionamento em alguns dojos, saudação final e, em muitos, o dojo kun.', en: 'Conditioning in some dojos, the final bow and, in many, the dojo kun.' } },
];

// ---- 7. practices ------------------------------------------------------------------------------
/** `so`: only in that mode; each list keeps six items in both. */
export interface Practice extends Entry { so?: 'tradicional' | 'competitivo' }
export const goodPractices: Practice[] = [
  { title: { pt: 'Controle antes de força', en: 'Control before power' }, text: { pt: 'Pare o golpe onde você escolheu. Quem controla pode treinar rápido com qualquer pessoa.', en: 'Stop the strike where you chose to. If you have control, you can train fast with anybody.' } },
  { so: 'competitivo', title: { pt: 'Use a proteção', en: 'Wear your protection' }, text: { pt: 'Protetor bucal sempre que houver luta. Luva, caneleira e coquilha conforme a regra do dojo.', en: 'A mouth guard whenever there is sparring. Mitts, shin pads and groin guard according to the dojo rule.' } },
  { so: 'tradicional', title: { pt: 'Levou? Continue', en: 'Got hit? Go on' }, text: { pt: 'Um golpe no corpo não encerra nada. Respire, guarda no lugar, responda. Na cabeça é diferente: pare na hora.', en: 'A strike to the body ends nothing. Breathe, guard in place, answer. To the head is different: stop at once.' } },
  { title: { pt: 'Combine a intensidade', en: 'Agree on the intensity' }, text: { pt: 'Diga antes de começar: leve, médio, qual alvo, quantos golpes. Se um dos dois pedir menos, é menos.', en: 'Say it before you start: light, medium, which target, how many strikes. If either of you asks for less, it is less.' } },
  { title: { pt: 'Feche bem o punho', en: 'Make a proper fist' }, text: { pt: 'Polegar por fora, punho reto, contato nos dois primeiros nós. Mão mal fechada machuca os dedos.', en: 'Thumb outside, straight wrist, contact on the first two knuckles. A badly closed hand injures the fingers.' } },
  { title: { pt: 'Devagar, depois rápido', en: 'Slow, then fast' }, text: { pt: 'Acerte a forma devagar, dez vezes de cada lado. A velocidade vem em cima do que já está certo.', en: 'Get the shape right slowly, ten times on each side. Speed goes on top of what is already right.' } },
  { title: { pt: 'Avise que está machucado', en: 'Say when you are hurt' }, text: { pt: 'Conte ao sensei e ao parceiro antes do treino. Sempre dá para trabalhar outra parte.', en: 'Tell the sensei and your partner before training. There is always another part to work on.' } },
];
export const badPractices: Practice[] = [
  { title: { pt: 'Golpear joelho, pescoço ou garganta', en: 'Striking the knee, neck or throat' }, text: { pt: 'Olhos e nuca também. Essas técnicas existem no kata, mas em dupla você só mostra o caminho, devagar e sem tocar, com o sensei por perto.', en: 'Eyes and the back of the head too. These techniques exist in kata, but with a partner you only show the path, slowly and without touching, with the sensei nearby.' } },
  { title: { pt: 'Bater no makiwara cedo demais', en: 'Hitting the makiwara too early' }, text: { pt: 'O makiwara é um poste acolchoado para endurecer o golpe. Sem punho alinhado, ele só machuca a mão. Espere o sensei liberar e comece leve, com poucas repetições.', en: 'The makiwara is a padded post used to firm up the strike. Without an aligned wrist it only hurts your hand. Wait for the sensei’s go-ahead and start light, with few repetitions.' } },
  { so: 'tradicional', title: { pt: 'Procurar briga', en: 'Looking for a fight' }, text: { pt: 'Quem precisa provar a técnica na rua ainda não a tem. Deu para ir embora? Vá.', en: 'If you need to prove your technique on the street, you don’t have it yet. Can you leave? Leave.' } },
  { so: 'competitivo', title: { pt: 'Aprender kata só por vídeo', en: 'Learning kata from video alone' }, text: { pt: 'O vídeo, e este site, ajudam a lembrar a ordem. Ninguém ali vê o seu joelho torto ou o seu ombro alto. Leve para o sensei corrigir.', en: 'Video, and this site, help you remember the order. Nobody there can see your crooked knee or your raised shoulder. Take it to your sensei to correct.' } },
  { title: { pt: 'Lutar machucado', en: 'Sparring hurt' }, text: { pt: 'Dor que muda o seu jeito de andar é dia de assistir à aula. Levou uma pancada forte na cabeça? Pare na hora e procure um médico.', en: 'Pain that changes how you walk means a day to watch the class. Took a hard knock to the head? Stop at once and see a doctor.' } },
  { title: { pt: 'Descontar no parceiro', en: 'Taking it out on your partner' }, text: { pt: 'O golpe dele veio forte demais? Avise. Devolver mais forte só machuca os dois.', en: 'Was their strike too hard? Say so. Hitting back harder only hurts both of you.' } },
  { title: { pt: 'Varrer ou projetar sem combinar', en: 'Sweeping or throwing without agreeing' }, text: { pt: 'Quem não sabe cair bate a cabeça. Primeiro a queda (ukemi), depois a varredura, e você segura o parceiro até o chão.', en: 'People who cannot fall hit their heads. First the breakfall (ukemi), then the sweep, and you hold your partner all the way down.' } },
];

// ---- 8. history --------------------------------------------------------------------------------
export const timeline: { year: T; title: T; text: T; legend?: T }[] = [
  {
    year: { pt: 'Séc. XV', en: '1400s' }, title: { pt: 'Te, a mão de Okinawa', en: 'Te, the hand of Okinawa' },
    text: {
      pt: 'Okinawa era o centro do reino de Ryukyu, que vivia do comércio com a China. As artes marciais chinesas chegam por essa rota e se misturam à luta local, chamada de ti ou te, “mão”. O nome tode, “mão da China”, vem daí.',
      en: 'Okinawa was the heart of the Ryukyu kingdom, which lived on trade with China. Chinese martial arts arrive along that route and mix with the local fighting, called ti or te, “hand”. The name tode, “China hand”, comes from there.',
    },
    legend: {
      pt: 'Camponeses proibidos de ter armas teriam criado o karatê em segredo. O governo de Okinawa aponta outra origem: a defesa pessoal que a classe guerreira de Ryukyu aprendia.',
      en: 'Farmers banned from owning weapons are said to have created karate in secret. The Okinawan government points elsewhere: to the self-defense learned by Ryukyu’s warrior class.',
    },
  },
  {
    year: { pt: 'Séc. XIX', en: '1800s' }, title: { pt: 'Shuri, Naha e Tomari', en: 'Shuri, Naha and Tomari' },
    text: {
      pt: 'Três cidades vizinhas dão nome a três jeitos de treinar: Shuri-te, Naha-te e Tomari-te. Matsumura ensina em Shuri, Matsumora em Tomari e Higaonna em Naha. Do lado de Shuri vem o Shotokan; do lado de Naha, o Goju-ryu.',
      en: 'Three neighboring towns give their names to three ways of training: Shuri-te, Naha-te and Tomari-te. Matsumura teaches in Shuri, Matsumora in Tomari and Higaonna in Naha. Shotokan comes from the Shuri side; Goju-ryu from the Naha side.',
    },
  },
  {
    year: { pt: 'Anos 1870', en: '1870s' }, title: { pt: 'Higaonna vai à China', en: 'Higaonna goes to China' },
    text: {
      pt: 'Ainda jovem, Kanryo Higaonna vai a Fuzhou e treina por mais de dez anos. Volta e ensina em Naha, onde Chojun Miyagi vira seu aluno. As fontes discordam sobre a idade e as datas.',
      en: 'Still young, Kanryo Higaonna goes to Fuzhou and trains for more than ten years. He returns and teaches in Naha, where Chojun Miyagi becomes his student. Sources disagree about his age and the dates.',
    },
    legend: { pt: 'Conta-se que ele foi à China para vingar a morte do pai.', en: 'It is said that he went to China to avenge his father’s death.' },
  },
  {
    year: { pt: '1908', en: '1908' }, title: { pt: 'Itosu e a escola', en: 'Itosu and the schools' },
    text: {
      pt: 'Anko Itosu começa a ensinar karatê numa escola primária de Shuri em 1901 e cria os cinco katas Pinan para os alunos; no Shotokan eles se chamam Heian. Em 1908 resume o que pensa em dez pontos, numa carta às autoridades de ensino de Okinawa.',
      en: 'Anko Itosu starts teaching karate at a primary school in Shuri in 1901 and creates the five Pinan kata for the students; Shotokan calls them Heian. In 1908 he sums up his thinking in ten points, in a letter to Okinawa’s education office.',
    },
  },
  {
    year: { pt: '1922', en: '1922' }, title: { pt: 'Funakoshi em Tóquio', en: 'Funakoshi in Tokyo' },
    text: {
      pt: 'Gichin Funakoshi, professor de escola, demonstra karatê em Tóquio e fica para ensinar. Jigoro Kano, do judô, o recebe no Kodokan. Em abril de 1924, Funakoshi entrega os primeiros dan do karatê.',
      en: 'Gichin Funakoshi, a schoolteacher, demonstrates karate in Tokyo and stays to teach. Jigoro Kano, of judo, receives him at the Kodokan. In April 1924 Funakoshi awards karate’s first dan grades.',
    },
  },
  {
    year: { pt: '1933', en: '1933' }, title: { pt: 'Goju-ryu ganha nome', en: 'Goju-ryu gets its name' },
    text: {
      pt: 'Chojun Miyagi registra o Goju-ryu no Butoku-kai, a entidade japonesa das artes marciais. Em 1940 ele cria os dois katas Gekisai, mais simples, para o karatê chegar a mais gente.',
      en: 'Chojun Miyagi registers Goju-ryu with the Butoku-kai, Japan’s martial arts body. In 1940 he creates the two Gekisai kata, simpler ones, so that karate can reach more people.',
    },
  },
  {
    year: { pt: '1936', en: '1936' }, title: { pt: 'De “mão da China” a “mão vazia”', en: 'From “China hand” to “empty hand”' },
    text: {
      pt: 'As duas palavras podem se ler karate. Em 25 de outubro, mestres de Okinawa adotam a escrita “mão vazia”. Desde 2005 a data é o Dia do Karatê em Okinawa.',
      en: 'Both words can be read karate. On 25 October, Okinawan masters adopt the “empty hand” spelling. Since 2005 the date has been Karate Day in Okinawa.',
    },
  },
  {
    year: { pt: 'Anos 1950', en: '1950s' }, title: { pt: 'O karatê no Brasil', en: 'Karate in Brazil' },
    text: {
      pt: 'O karatê vem com os imigrantes japoneses, que chegam a partir de 1908, e fica por décadas dentro da colônia. Yoshihide Shinzato (Shorin-ryu) chega em 1954 e ensina em Santos. O primeiro dojo aberto a todos costuma ser atribuído a Mitsusuke Harada, do Shotokan, em São Paulo, em meados dos anos 1950: as fontes discordam sobre o ano. Akamine, do Goju-ryu, abre o dele pouco depois. Em 1972 chega Seiji Isobe, enviado pela Kyokushinkaikan.',
      en: 'Karate comes with Japanese immigrants, who start arriving in 1908, and stays inside the community for decades. Yoshihide Shinzato (Shorin-ryu) arrives in 1954 and teaches in Santos. The first dojo open to everyone is usually credited to Mitsusuke Harada, of Shotokan, in São Paulo, in the mid-1950s: sources disagree about the year. Akamine, of Goju-ryu, opens his soon after. In 1972 Seiji Isobe arrives, sent by the Kyokushinkaikan.',
    },
  },
  {
    year: { pt: '1957', en: '1957' }, title: { pt: 'JKA', en: 'JKA' },
    text: {
      pt: 'A Japan Karate Association, criada no fim dos anos 1940 com Funakoshi como referência, é reconhecida pelo governo japonês. Seus instrutores espalham o Shotokan pelo mundo.',
      en: 'The Japan Karate Association, created in the late 1940s with Funakoshi as its reference, is recognized by the Japanese government. Its instructors spread Shotokan around the world.',
    },
  },
  {
    year: { pt: '1964', en: '1964' }, title: { pt: 'Oyama e o Kyokushin', en: 'Oyama and Kyokushin' },
    text: {
      pt: 'Masutatsu Oyama funda a Kyokushinkaikan. Em 1969 acontece o primeiro aberto do Japão com regras de knockdown e, em 1975, o primeiro aberto mundial.',
      en: 'Masutatsu Oyama founds the Kyokushinkaikan. In 1969 the first All Japan Open under knockdown rules takes place and, in 1975, the first World Open.',
    },
    legend: { pt: 'As lutas de Oyama com touros são contadas pela própria organização, que cita um filme de 1954. O número de touros muda conforme quem conta.', en: 'Oyama’s fights with bulls are told by his own organization, which cites a 1954 film. The number of bulls changes with the teller.' },
  },
  {
    year: { pt: '1970', en: '1970' }, title: { pt: 'O primeiro mundial', en: 'The first world championships' },
    text: {
      pt: 'Tóquio recebe o primeiro campeonato mundial, em outubro, junto com a criação da WUKO, a união que mais tarde vira WKF.',
      en: 'Tokyo hosts the first world championships, in October, together with the creation of WUKO, the union that later becomes the WKF.',
    },
  },
  {
    year: { pt: '2021', en: '2021' }, title: { pt: 'Olimpíada de Tóquio 2020', en: 'Tokyo 2020 Olympics' },
    text: {
      pt: 'Adiados pela pandemia, os Jogos trazem o karatê pela primeira vez, de 5 a 7 de agosto, no Nippon Budokan: oito provas de kata e kumite. O karatê não esteve em Paris 2024 e não está entre os esportes escolhidos para Los Angeles 2028.',
      en: 'Postponed by the pandemic, the Games include karate for the first time, from 5 to 7 August, at the Nippon Budokan: eight kata and kumite events. Karate was not in Paris 2024 and is not among the sports chosen for Los Angeles 2028.',
    },
  },
];
export const today: T = {
  pt: 'Dezenas de estilos, várias federações e uma coisa em comum: alguém repetindo o mesmo soco, tentando fazer melhor do que ontem.',
  en: 'Dozens of styles, several federations and one thing in common: someone repeating the same punch, trying to do it better than yesterday.',
};

// ---- 9. videos ---------------------------------------------------------------------------------
export const fundamentalsVideos: Video[] = [
  { youtube: 'fyHPl5fQmBI', duracao: '6:32', canal: 'SKIF Official國際松濤館空手道連盟 公式', idioma: 'ja', estilo: 'shotokan', titulo: { pt: 'Como criar kime, com Ryusho Suzuki (SKIF)', en: 'How to create kime, with Ryusho Suzuki (SKIF)' } },
  { youtube: 'M1FJX7ipLgg', duracao: '17:15', canal: 'Karate-do Taishijuku 大志塾', idioma: 'ja', estilo: 'shotokan', titulo: { pt: 'Como usar a pelve e o quadril, com Tatsuya Naka (JKA)', en: 'How to use your pelvis and hips, with Tatsuya Naka (JKA)' } },
  { youtube: '8nsskfQ1ZwY', duracao: '7:36', canal: 'Karate-do Taishijuku 大志塾', idioma: 'ja', estilo: 'shotokan', titulo: { pt: 'Perceber o instante em que o adversário começa a se mover, com Tatsuya Naka', en: 'Noticing the instant the opponent starts to move, with Tatsuya Naka' } },
  { youtube: 'z0r778VsnjM', duracao: '32:21', canal: 'Karate X Andre Maraschin', idioma: 'pt', estilo: 'shotokan', titulo: { pt: 'Primeira aula: guarda, base, soco e chute frontal', en: 'First class: guard, stance, punch and front kick' } },
];

// ---- 10. sources --------------------------------------------------------------------------------
export const sources: { topic: T; items: { name: string; note: T; url: string }[] }[] = [
  {
    topic: { pt: 'Regras', en: 'Rules' },
    items: [
      { name: 'WKF Kumite Competition Rules 2026', note: { pt: 'versão em português no site da CBK', en: 'Portuguese version on the CBK site' }, url: 'https://www.karatedobrasil.com/_files/ugd/03d59d_d262a0207678485c8e33db10da458ccd.pdf' },
      { name: 'JKA Tournament Rules & Regulations', note: { pt: 'revisão de 1 de abril de 2025', en: 'revision of 1 April 2025' }, url: 'https://www.jka.or.jp/wp/wp-content/uploads/2017/05/Tournament-Rules-Regulations-20250401.pdf' },
      { name: 'WKO Shinkyokushinkai', note: { pt: 'regulamento de 2026, em japonês', en: '2026 rulebook, in Japanese' }, url: 'https://www.shinkyokushinkai.co.jp/rules/kiyaku/' },
    ],
  },
  {
    topic: { pt: 'Faixas', en: 'Belts' },
    items: [
      { name: 'JKA Brasil', note: { pt: 'guia para graduação', en: 'grading guide, in Portuguese' }, url: 'https://jkabrasil.com.br/guia-para-graduacao-kyu-dan/' },
      { name: 'JKA', note: { pt: 'graus de kyu e dan', en: 'kyu and dan grades' }, url: 'https://www.jka.or.jp/en/about-jka/dan-ranking/' },
      { name: 'EGKA', note: { pt: 'programa de exames, Goju-ryu', en: 'grading syllabus, Goju-ryu' }, url: 'https://egka.org.uk/syllabus/' },
      { name: 'IKO Kyokushinkaikan', note: { pt: 'programa técnico de 2022', en: 'technical syllabus 2022' }, url: 'https://swisskyokushinkai.org/data/files/ikotechnicalsyllabus2022.pdf' },
      { name: 'CBKT / FKTPr', note: { pt: 'programa de faixas, no site da UEM', en: 'belt program, on the UEM university site, in Portuguese' }, url: 'https://def.uem.br/cdr/comunidade-externa/karate-do-tradicional/copy_of_ProgramadeFaixasCBKTFKTPr.pdf/at_download/file' },
      { name: 'USA Judo', note: { pt: 'Kano e a origem dos graus dan, em inglês', en: 'Kano and the origin of dan grades' }, url: 'https://www.usajudo.com/membership/promotions/philosophy-of-black-belt-promotions' },
    ],
  },
  {
    topic: { pt: 'Princípios e dojo', en: 'Principles and dojo' },
    items: [
      { name: 'JKA, Techniques', note: { pt: 'kihon, kata, kumite e kime, em inglês', en: 'kihon, kata, kumite and kime' }, url: 'https://www.jka.or.jp/en/about-jka/techniques/' },
      { name: 'JKA, Philosophy', note: { pt: 'os Vinte Preceitos e o dojo kun, em inglês', en: 'the Twenty Precepts and the dojo kun' }, url: 'https://www.jka.or.jp/en/about-jka/philosophy/' },
      { name: 'JKA, Dojo kun', note: { pt: 'original em japonês', en: 'original, in Japanese' }, url: 'https://www.jka.or.jp/wp/wp-content/uploads/2022/06/7a361015440653956d4e9a15bfc7604c.pdf' },
      { name: 'Barreira e Massimi, Memorandum, UFMG, 2006', note: { pt: 'kime, controle e ikken hissatsu em Nakayama', en: 'kime, control and ikken hissatsu in Nakayama, in Portuguese' }, url: 'https://periodicos.ufmg.br/index.php/memorandum/article/download/6724/4297/22312' },
      { name: 'Katsuhide Kusahara, JKA', note: { pt: 'go no sen e “não existe primeiro ataque”, em inglês', en: 'go no sen and “there is no first attack”' }, url: 'https://www.jka.or.jp/en/monthly-column/2-from-art-to-pathkusahara-katsuhide-chairman-of-jka-2-2-2-2-2-2/' },
      { name: 'Kendo Guide', note: { pt: 'os três sen, na escola da espada, em inglês', en: 'the three sen, in the way of the sword' }, url: 'https://www.kendo-guide.com/terminology_sen.html' },
      { name: 'IKO Kyokushinkaikan', note: { pt: 'dojo kun do Kyokushin e “osu”, em inglês', en: 'Kyokushin dojo kun and “osu”' }, url: 'https://www.kyokushinkaikan.org/en/philosophy/' },
      { name: 'Código Penal, art. 25', note: { pt: 'legítima defesa', en: 'self-defense in Brazilian law, in Portuguese' }, url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm' },
    ],
  },
  {
    topic: { pt: 'História', en: 'History' },
    items: [
      { name: '沖縄県', note: { pt: 'governo de Okinawa: origem do karatê, em japonês', en: 'Okinawa Prefecture: origins of karate, in Japanese' }, url: 'https://www.pref.okinawa.jp/bunkakoryu/bunkageijutsu/1009556/1009629/1018649/1009644.html' },
      { name: '空手の日', note: { pt: 'governo de Okinawa: 25 de outubro de 1936 e o Dia do Karatê, em japonês', en: 'Okinawa Prefecture: 25 October 1936 and Karate Day, in Japanese' }, url: 'https://www.pref.okinawa.jp/bunkakoryu/bunkageijutsu/1009556/1009629/1018652/1009632.html' },
      { name: 'Gottner, Távol-keleti Tanulmányok, ELTE', note: { pt: 'a carta de Itosu de 1908, em húngaro', en: 'Itosu’s letter of 1908, in Hungarian' }, url: 'https://ojs.elte.hu/tkt/article/download/4885/3871/10548' },
      { name: 'JKA, Funakoshi', note: { pt: '1922, os primeiros dan e o dojo de 1939, em inglês', en: '1922, the first dan and the dojo of 1939' }, url: 'https://www.jka.or.jp/en/about-jka/supreme-master-funakoshi-gichin/' },
      { name: 'JKA, History', note: { pt: 'fundação e reconhecimento em 1957, em inglês', en: 'founding and recognition in 1957' }, url: 'https://www.jka.or.jp/en/about-jka/history/' },
      { name: 'IOGKF, Miyagi', note: { pt: 'registro no Butoku-kai em 1933, em inglês', en: 'Butoku-kai registration in 1933' }, url: 'https://iogkf.com/sensei-miyagi-chojun/' },
      { name: 'IOGKF', note: { pt: 'história do Goju-ryu', en: 'history of Goju-ryu' }, url: 'https://iogkf.com/goju-ryu-history/' },
      { name: 'IKO Kyokushinkaikan', note: { pt: 'história da organização', en: 'history of the organization' }, url: 'https://www.kyokushinkaikan.org/en/philosophy/history/' },
      { name: 'Olympedia, WKF', note: { pt: 'WUKO e o primeiro mundial, em inglês', en: 'WUKO and the first world championships' }, url: 'https://www.olympedia.org/organizations/379' },
      { name: 'Olympedia', note: { pt: 'karatê em Tóquio 2020', en: 'karate at Tokyo 2020' }, url: 'https://www.olympedia.org/editions/61/sports/KTE' },
      { name: 'IOC', note: { pt: 'esportes escolhidos para Los Angeles 2028, em inglês', en: 'sports chosen for Los Angeles 2028' }, url: 'https://olympics.com/ioc/news/ioc-session-approves-la28-s-proposal-for-five-additional-sports' },
      { name: 'Journal of Combative Sport, 2000', note: { pt: 'Shinzato, Harada e Akamine no Brasil, em inglês', en: 'Shinzato, Harada and Akamine in Brazil' }, url: 'https://ejmas.com/jcs/jcsart_alcantara1_1200.htm' },
      { name: 'Frosi e Mazo, RBEFE, 2011', note: { pt: 'história do karatê contada no Brasil', en: 'karate history as told in Brazil, in Portuguese' }, url: 'https://periodicos.usp.br/rbefe/article/download/16816/18529/19967' },
      { name: 'Recorde, UFRJ, 2026', note: { pt: 'o karatê no Brasil', en: 'karate in Brazil, in Portuguese' }, url: 'https://revistas.ufrj.br/index.php/Recorde/article/download/66627/49424/248003' },
    ],
  },
];
