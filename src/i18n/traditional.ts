import type { Lang } from './ui';

// Content of /tradicional/: interface strings (tk) and the editorial data, every text in { pt, en }.
// Every fact was checked in the sources listed at the end of the page (see `sources`).
type T = { pt: string; en: string };

const strings = {
  en: {
    title: 'Traditional karate: vital points, hard training and self-defense',
    description: 'What changes when there is no score: ikken hissatsu, the vital points of the body, makiwara and hojo undo, contact kumite, discipline and self-defense.',
    eyebrow: 'Traditional karate',
    'hero.1': 'A hit',
    'hero.2': 'is not',
    'hero.3': 'a win.',
    lead: 'In a point match, one clean technique stops everything. Here nothing stops. You can take the punch, stay on your feet and still put the other one down. So you train to hit with everything, and to take it.',
    'cta.play': 'Train kumite in this mode',
    'cta.vitals': 'The vital points',
    index: 'On this page',
    scene: 'A hit, without a score',

    'compare.sport': 'Sport',
    'compare.trad': 'Traditional',
    'compare.note': 'There is ground in between. In the JKA’s shobu ippon, one clean technique, thrown whole and stopped just short of the vital point, decides the match. It comes from this side. And no two traditional dojos are the same: ask yours how it trains.',

    'ikken.literal': 'one strike, certain death',
    'sente.title': 'There is no first attack in karate',

    'vital.front': 'Front',
    'vital.back': 'Back',
    'vital.view': 'Side of the body',
    'vital.chart': 'Vital points on the body',
    'vital.why': 'Why it is fragile',
    'vital.protect': 'How to protect it',
    'vital.rules': 'In sport rules',
    'vital.tech': 'Techniques that aim here',
    'vital.prev': 'Previous point',
    'vital.next': 'Next point',
    'vital.care': 'You learn where the body breaks for two reasons: to cover those places first, and to know where your hand must stop. In training, every technique to these points ends before contact, with a partner who agreed to it and a teacher watching.',

    'forge.side': 'punches with each hand',
    'forge.care': 'Care',

    'full.title': 'It isn’t over',
    'full.lead': 'Many people who trained hard years ago believe nobody fights like this any more. They do, every year, and in Brazil too. These fights have rules and a referee, and people go down.',

    'rei.kun': 'The dojo kun, said out loud at the end of class',
    'rei.leave': 'Leave the dojo if',
    'rei.limit': 'Hard is not abusive',

    'self.law': 'The law in Brazil',
    'self.lawSource': 'Brazilian Penal Code, article 25 (our translation)',

    'end.title': 'Now train',
    'end.play': 'Kumite',
    'end.playBody': 'Take a hit, answer, and see when it ends. The explorer in traditional mode.',
    'end.kata': 'Kata',
    'end.kataBody': 'Every movement was made for someone in front of you. Learn the sequence, then ask what each one is for.',
    'end.bunkai': 'With bunkai (what the movements are for)',
    'end.fund': 'Fundamentals',
    'end.fundBody': 'Stance, hips, breathing, distance. Without them nothing on this page works.',
    sources: 'Sources',
    'sources.lead': 'Books, federations, rulebooks, laws and medical references. Where we translated, we say so.',
  },
  pt: {
    title: 'Karatê tradicional: pontos vitais, treino duro e defesa pessoal',
    description: 'O que muda quando não há placar: ikken hissatsu, os pontos vitais do corpo, makiwara e hojo undo, kumite com contato, disciplina e defesa pessoal.',
    eyebrow: 'Karatê tradicional',
    'hero.1': 'Acertar',
    'hero.2': 'não é',
    'hero.3': 'vencer.',
    lead: 'Na luta por pontos, um golpe limpo para tudo. Aqui nada para. Você pode levar o soco, continuar de pé e ainda derrubar quem bateu. Por isso se treina para bater com o corpo inteiro, e para aguentar.',
    'cta.play': 'Treinar kumite neste modo',
    'cta.vitals': 'Os pontos vitais',
    index: 'Nesta página',
    scene: 'Um golpe, sem placar',

    'compare.sport': 'Esporte',
    'compare.trad': 'Tradicional',
    'compare.note': 'Existe um meio do caminho. No shobu ippon da JKA, um único golpe limpo, dado inteiro e parado logo antes do ponto vital, decide a luta. Ele nasceu deste lado. E nenhum dojo tradicional é igual ao outro: pergunte como o seu treina.',

    'ikken.literal': 'um golpe, morte certa',
    'sente.title': 'No karatê não existe primeiro ataque',

    'vital.front': 'Frente',
    'vital.back': 'Costas',
    'vital.view': 'Lado do corpo',
    'vital.chart': 'Pontos vitais no corpo',
    'vital.why': 'Por que é frágil',
    'vital.protect': 'Como proteger',
    'vital.rules': 'Nas regras do esporte',
    'vital.tech': 'Técnicas que miram aqui',
    'vital.prev': 'Ponto anterior',
    'vital.next': 'Próximo ponto',
    'vital.care': 'Você aprende onde o corpo quebra por dois motivos: para cobrir esses lugares primeiro e para saber onde a sua mão tem que parar. No treino, todo golpe nesses pontos termina antes do contato, com um parceiro que combinou e um professor olhando.',

    'forge.side': 'socos com cada mão',
    'forge.care': 'Cuidado',

    'full.title': 'Não acabou',
    'full.lead': 'Muita gente que treinou duro anos atrás acha que ninguém mais luta assim. Luta, todo ano, e no Brasil também. São lutas com regra e árbitro, e gente cai.',

    'rei.kun': 'O dojo kun, dito em voz alta no fim da aula',
    'rei.leave': 'Saia do dojo se',
    'rei.limit': 'Dureza não é abuso',

    'self.law': 'A lei no Brasil',
    'self.lawSource': 'Código Penal, artigo 25',

    'end.title': 'Agora treine',
    'end.play': 'Kumite',
    'end.playBody': 'Leve o golpe, responda e veja quando acaba. É o explorador no modo tradicional.',
    'end.kata': 'Kata',
    'end.kataBody': 'Cada movimento foi feito para alguém na sua frente. Aprenda a sequência, depois pergunte para que serve cada um.',
    'end.bunkai': 'Com bunkai (para que servem os movimentos)',
    'end.fund': 'Fundamentos',
    'end.fundBody': 'Base, quadril, respiração, distância. Sem isso, nada desta página funciona.',
    sources: 'Fontes',
    'sources.lead': 'Livros, federações, regulamentos, leis e referências médicas. Onde a tradução é nossa, está dito.',
  },
} satisfies Record<Lang, Record<string, string>>;

export const tk = (lang: Lang) => (key: keyof (typeof strings)['en']) => strings[lang][key];

/** The seven parts, in order. `kanji` is drawn huge next to the title. */
export const parts = {
  muda: { n: '一', kanji: '武', title: { pt: 'O que muda', en: 'What changes' } },
  golpe: { n: '二', kanji: '一拳必殺', title: { pt: 'Um golpe', en: 'One strike' } },
  vitais: { n: '三', kanji: '急所', title: { pt: 'Pontos vitais', en: 'Vital points' } },
  forja: { n: '四', kanji: '鍛錬', title: { pt: 'Forjar o corpo', en: 'Forging the body' } },
  kumite: { n: '五', kanji: '組手', title: { pt: 'Kumite sem placar', en: 'Kumite without a score' } },
  disciplina: { n: '六', kanji: '礼', title: { pt: 'Disciplina', en: 'Discipline' } },
  defesa: { n: '七', kanji: '護身', title: { pt: 'Defesa pessoal', en: 'Self-defense' } },
} satisfies Record<string, { n: string; kanji: string; title: T }>;
export type Part = keyof typeof parts;

// Four hard cuts: the whole premise, in the order it happens.
export const scene: T[] = [
  { pt: 'O golpe dele entra.', en: 'Their strike lands.' },
  { pt: 'Ninguém para a luta.', en: 'Nobody stops the fight.' },
  { pt: 'Você continua de pé.', en: 'You are still standing.' },
  { pt: 'Agora é você.', en: 'Now it’s you.' },
];

export const compare: { q: T; sport: T; trad: T }[] = [
  {
    q: { pt: 'Para quê', en: 'What for' },
    sport: { pt: 'Vencer a luta, dentro da regra, sem machucar o adversário.', en: 'To win the match, inside the rules, without injuring the opponent.' },
    trad: { pt: 'Formar a pessoa e saber se defender. Ganhar de alguém não é o fim.', en: 'To shape the person and be able to defend yourself. Beating someone is not the goal.' },
  },
  {
    q: { pt: 'Um golpe certo', en: 'A clean hit' },
    sport: { pt: 'É ponto. O árbitro para, marca e manda recomeçar.', en: 'Is a point. The referee stops, scores it and restarts.' },
    trad: { pt: 'Não decide nada. Quem levou ainda está de pé e pode responder.', en: 'Decides nothing. Whoever took it is still standing and can answer.' },
  },
  {
    q: { pt: 'Quando acaba', en: 'When it ends' },
    sport: { pt: 'Quando o tempo ou o placar decide.', en: 'When the clock or the score says so.' },
    trad: { pt: 'Quando alguém não consegue continuar, ou para. No dojo, quando o sensei manda.', en: 'When someone can’t go on, or stops. In the dojo, when the sensei says so.' },
  },
  {
    q: { pt: 'Onde se mira', en: 'Where you aim' },
    sport: { pt: 'Cabeça e tronco, só da pelve para cima. Na garganta, nenhum contato.', en: 'Head and torso, only above the pelvis. At the throat, no contact at all.' },
    trad: { pt: 'Pescoço e pontos vitais primeiro. Depois o que está perto: costelas, virilha, joelho, canela, pé.', en: 'Neck and vital points first. Then whatever is close: ribs, groin, knee, shin, foot.' },
  },
  {
    q: { pt: 'A que distância', en: 'From how far' },
    sport: { pt: 'De longe. Entra, marca e sai.', en: 'From far away. In, score, out.' },
    trad: { pt: 'De perto. Agarrar, puxar, varrer, usar cotovelo e joelho.', en: 'From up close. Grab, pull, sweep, use elbows and knees.' },
  },
  {
    q: { pt: 'Quanto contato', en: 'How much contact' },
    sport: { pt: 'Toque de pele no rosto, impacto controlado no tronco.', en: 'Skin touch to the face, controlled impact to the body.' },
    trad: { pt: 'O golpe sai inteiro. No treino, a força toda chega um palmo antes do ponto vital, ou no corpo de quem está pronto para receber.', en: 'The strike goes out whole. In training, all of it arrives a hand’s width before the vital point, or on the body of someone ready to take it.' },
  },
];

export const ikken: T[] = [
  {
    pt: 'Ao pé da letra é isso, e quase ninguém o entende assim. A frase descreve como se treina: cada soco como se não houvesse um segundo. O corpo todo chega junto, no mesmo instante, e você não guarda nada para depois.',
    en: 'That is what the words say, and almost nobody means them that way. They describe how you train: every punch as if there were no second one. The whole body arrives together, in the same instant, and you save nothing for later.',
  },
  {
    pt: 'O manual de instrutores da JKA troca a última palavra e escreve 一撃必極, um golpe que com certeza chega ao kime, a força toda num ponto só. É repetição, uma por uma, com atenção em cada uma.',
    en: 'The JKA instructors’ manual changes the last word and writes 一撃必極, one strike that surely reaches kime, all your force in a single point. It means repetition, one by one, with your mind on each.',
  },
  {
    pt: 'E é uma atitude, não uma promessa. Adrenalina, roupa grossa, um passo errado: o seu melhor soco pode não derrubar ninguém. Quem treina de verdade bate para acabar ali e fica pronto para o caso de não acabar. Isso é zanshin, a atenção que continua depois do golpe.',
    en: 'And it is an attitude, not a promise. Adrenaline, thick clothes, one wrong step: your best punch may drop nobody. People who really train hit to end it there, and stay ready in case it doesn’t. That is zanshin, the attention that goes on after the strike.',
  },
];

export const sente: { who: string; when: T; quote: T; note: T }[] = [
  {
    who: 'Gichin Funakoshi',
    when: { pt: 'segundo dos vinte preceitos', en: 'second of the twenty precepts' },
    quote: { pt: 'No karatê não existe primeiro ataque.', en: 'There is no first attack in karate.' },
    note: { pt: 'Num artigo de 1935, ele chamou essa frase de essência do karatê-do.', en: 'In an article of 1935 he called this line the essence of karate-do.' },
  },
  {
    who: 'Choki Motobu',
    when: { pt: 'Watashi no karate-jutsu, 1932', en: 'Watashi no karate-jutsu, 1932' },
    quote: { pt: 'Numa luta, é preciso atacar primeiro.', en: 'In a fight one must attack first.' },
    note: { pt: 'Para ele, quem lê a frase ao pé da letra está enganado: ela proíbe machucar alguém sem motivo. Mas, se a briga é inevitável, a iniciativa tem que ser sua.', en: 'To him, reading the line literally is a mistake: it forbids harming someone for no good reason. But once a fight can’t be avoided, the initiative must be yours.' },
  },
  {
    who: 'Kenwa Mabuni',
    when: { pt: 'com Genwa Nakasone, 1938', en: 'with Genwa Nakasone, 1938' },
    quote: { pt: 'Uma atitude de quem não tem vontade de brigar.', en: 'A mental attitude of not being eager or inclined to fight.' },
    note: { pt: 'Fica no meio: não procure confusão, seja calmo e humilde. Diante de um ataque certo, antecipar-se não quebra o preceito.', en: 'He stands in between: don’t look for trouble, be calm and humble. Facing a certain attack, getting there first does not break the precept.' },
  },
];
export const senteEnd: T = {
  pt: 'Eles discordam sobre o segundo em que a luta já é inevitável. Sobre tudo o que vem antes, dizem a mesma coisa: não é você quem procura a briga.',
  en: 'They disagree about the second when the fight can no longer be avoided. About everything before it they say the same: you are not the one who looks for it.',
};

export const regions = {
  pescoco: { pt: 'Pescoço', en: 'Neck' },
  cabeca: { pt: 'Cabeça', en: 'Head' },
  tronco: { pt: 'Tronco', en: 'Torso' },
  pernas: { pt: 'Pernas', en: 'Legs' },
} satisfies Record<string, T>;

/** How to cover each point and what the rulebooks do about it (WKF 2026, WKO Shinkyokushinkai 2026, Kudo 2025). Keys = ids of vitais.yaml. */
export const vitalNotes: Record<string, { protect: T; rules: T }> = {
  garganta: {
    protect: { pt: 'Queixo baixo e ombros um pouco altos, mãos entre você e ele. Se agarrarem o seu pescoço, tire as mãos primeiro, bata depois.', en: 'Chin down, shoulders slightly up, hands between you and them. If they grab your neck, clear the hands first and strike after.' },
    rules: { pt: 'WKF: nenhum contato. Kyokushin: mão ou cotovelo no pescoço é falta. Kudo: golpe na garganta é falta.', en: 'WKF: no contact. Kyokushin: a hand or elbow to the neck is a foul. Kudo: striking the throat is a foul.' },
  },
  'lateral-do-pescoco': {
    protect: { pt: 'Ombro alto e braço colado na cabeça do lado do golpe. A mão que não bate fica no rosto, nunca na cintura.', en: 'Shoulder up and arm tight to the head on the side of the blow. The hand that isn’t striking stays by the face, not on the hip.' },
    rules: { pt: 'Kyokushin: chute vale, mão ou cotovelo é falta.', en: 'Kyokushin: kicks count, a hand or elbow is a foul.' },
  },
  nuca: {
    protect: { pt: 'Não dê as costas e não abaixe a cabeça para fugir do golpe. Se cair, cubra a nuca com as mãos e levante logo.', en: 'Don’t turn your back and don’t duck your head to escape a blow. If you fall, cover the back of the neck with your hands and get up fast.' },
    rules: { pt: 'Kudo: golpe atrás da cabeça ou na coluna é falta.', en: 'Kudo: striking the back of the head or the spine is a foul.' },
  },
  tempora: {
    protect: { pt: 'Mãos altas, cotovelos fechados. O golpe em curva vem de fora do seu campo de visão: olhe para o peito dele, não para a mão.', en: 'Hands high, elbows in. A curved strike comes from outside your sight: look at their chest, not at the hand.' },
    rules: { pt: 'WKF: só toque de pele. Kyokushin: mão ou cotovelo na cabeça é falta, chute vale.', en: 'WKF: skin touch only. Kyokushin: a hand or elbow to the head is a foul, a kick counts.' },
  },
  olhos: {
    protect: { pt: 'Mão aberta na frente do rosto e distância. Não estique o pescoço na direção dele.', en: 'An open hand in front of your face, and distance. Don’t crane your neck towards them.' },
    rules: { pt: 'WKF: mão aberta no rosto é falta. Kyokushin: mão no rosto é falta.', en: 'WKF: an open hand to the face is a foul. Kyokushin: a hand to the face is a foul.' },
  },
  nariz: {
    protect: { pt: 'Queixo baixo, para o golpe pegar na testa e não no meio do rosto.', en: 'Chin down, so the blow meets your forehead and not the middle of your face.' },
    rules: { pt: 'WKF: vale com controle, sem impacto. Kyokushin: mão no rosto é falta.', en: 'WKF: counts with control, without impact. Kyokushin: a hand to the face is a foul.' },
  },
  queixo: {
    protect: { pt: 'Queixo perto do peito, dentes fechados, pescoço forte. Boca aberta quebra mais fácil.', en: 'Chin near the chest, teeth together, strong neck. An open mouth breaks more easily.' },
    rules: { pt: 'WKF: só toque de pele. Kyokushin: só chute ou joelho.', en: 'WKF: skin touch only. Kyokushin: kicks and knees only.' },
  },
  clavicula: {
    protect: { pt: 'Ombros soltos e em movimento, antebraço no caminho do que vem de cima. Caindo, role: não apoie o ombro.', en: 'Loose, moving shoulders, a forearm in the way of anything coming down. When you fall, roll: don’t land on the shoulder.' },
    rules: { pt: 'Kyokushin: cotovelo de cima para baixo na clavícula é falta.', en: 'Kyokushin: a downward elbow to the collarbone is a foul.' },
  },
  'plexo-solar': {
    protect: { pt: 'Cotovelo na frente e o ar saindo curto na hora do impacto. É para isso que se treina respiração.', en: 'Elbow in front, and a short breath out at the moment of impact. This is what breathing practice is for.' },
    rules: { pt: 'Vale na WKF, com contato controlado, e no Kyokushin, com força.', en: 'It counts in the WKF, with controlled contact, and in Kyokushin, at full force.' },
  },
  'costelas-flutuantes': {
    protect: { pt: 'Cotovelos colados no corpo. Depois de socar, a mão volta pelo mesmo caminho e fecha o buraco.', en: 'Elbows close to the body. After a punch, the hand comes back the same way and closes the gap.' },
    rules: { pt: 'Vale na WKF, com contato controlado, e no Kyokushin, com força.', en: 'It counts in the WKF, with controlled contact, and in Kyokushin, at full force.' },
  },
  rins: {
    protect: { pt: 'Não gire de costas sem necessidade. De perto, mantenha os cotovelos baixos e fique de frente.', en: 'Don’t turn your back without need. Up close, keep your elbows low and stay facing them.' },
    rules: { pt: 'Kudo: golpe nos rins é falta.', en: 'Kudo: striking the kidneys is a foul.' },
  },
  virilha: {
    protect: { pt: 'Joelhos um pouco para dentro, como em Sanchin-dachi, e a perna da frente pronta para subir.', en: 'Knees slightly in, as in Sanchin-dachi, and the front leg ready to lift.' },
    rules: { pt: 'WKF: fora da área de ponto. Kyokushin e Kudo: falta.', en: 'WKF: outside the scoring area. Kyokushin and Kudo: a foul.' },
  },
  coxa: {
    protect: { pt: 'Vire o joelho para fora e levante a canela para receber, ou saia da linha. Não deixe o peso parado na perna da frente.', en: 'Turn the knee out and lift the shin to meet it, or step off the line. Don’t leave your weight sitting on the front leg.' },
    rules: { pt: 'WKF: fora da área de ponto. Kyokushin: vale, e decide muita luta.', en: 'WKF: outside the scoring area. Kyokushin: allowed, and it decides many fights.' },
  },
  joelho: {
    protect: { pt: 'Joelho dobrado, nunca travado, e pé pronto para sair do chão.', en: 'Knee bent, never locked, and the foot ready to leave the floor.' },
    rules: { pt: 'Kyokushin: chute na articulação é falta. Kudo: de frente ou de lado, falta.', en: 'Kyokushin: a kick to the joint is a foul. Kudo: from the front or the side, a foul.' },
  },
  canela: {
    protect: { pt: 'Pouco peso na perna da frente, para tirar a tempo.', en: 'Little weight on the front leg, so it can move in time.' },
    rules: { pt: 'WKF: fora da área de ponto.', en: 'WKF: outside the scoring area.' },
  },
  'peito-do-pe': {
    protect: { pt: 'Se ele agarrou você, mexa os pés. Pé parado é alvo.', en: 'If they are holding you, keep your feet moving. A still foot is a target.' },
    rules: { pt: 'WKF: fora da área de ponto.', en: 'WKF: outside the scoring area.' },
  },
};

export const forgeLead: T = {
  pt: 'O manual da JKA manda bater no makiwara, o poste de treino, em séries de 30 com a direita e 30 com a esquerda. Primeiro uma série. Com o tempo, cinco. Depois, dez.',
  en: 'The JKA manual has you hit the makiwara, the striking post, in sets of 30 with the right hand and 30 with the left. One set at first. In time, five. Then ten.',
};
export const forge: { id: string; name: string; kanji: string; text: T; care: T }[] = [
  {
    id: 'kihon', name: 'Kihon', kanji: '基本',
    text: { pt: 'O básico, pela centésima vez. Um soco, uma defesa, uma base, contando em voz alta. O tédio faz parte: é quando você para de pensar no braço que o quadril aprende.', en: 'The basics, for the hundredth time. One punch, one block, one stance, counting out loud. Boredom is part of it: the hips learn when you stop thinking about the arm.' },
    care: { pt: 'Cem erradas ensinam o erro. Quando a forma cair, pare e recomece devagar.', en: 'A hundred bad ones teach the mistake. When your form drops, stop and start again slowly.' },
  },
  {
    id: 'makiwara', name: 'Makiwara', kanji: '巻藁',
    text: { pt: 'Um poste que cede e empurra de volta. Ele mostra na hora se o punho está reto, se o quadril chegou junto e se a distância é sua. O calo é consequência, não é o objetivo.', en: 'A post that gives and pushes back. It tells you at once if the wrist is straight, if the hips arrived together and if the distance is yours. The callus is a result, not the goal.' },
    care: { pt: 'Sem pressa: o mesmo manual avisa que pele rasgada e punho machucado param o treino por dias. Num estudo com 22 instrutores havia dez fraturas nas mãos, e nenhum sinal de artrose precoce. Criança não bate em makiwara.', en: 'No hurry: the same manual warns that torn skin and a sore wrist stop your training for days. A study of 22 instructors found ten hand fractures, and no sign of early arthritis. Children don’t hit the makiwara.' },
  },
  {
    id: 'hojo-undo', name: 'Hojo undo', kanji: '補助運動',
    text: { pt: 'Exercícios de apoio com ferramentas de Okinawa, parte do treino de Goju-ryu. O chi-ishi é uma pedra na ponta de um cabo: punho e ombro. Os nigiri-game são jarros que se carregam pela borda, só com os dedos, andando em Sanchin.', en: 'Supporting exercises with Okinawan tools, part of Goju-ryu training. The chi-ishi is a stone on the end of a handle, for wrist and shoulder. The nigiri-game are jars carried by the rim, with the fingers alone, stepping in Sanchin.' },
    care: { pt: 'Comece com o jarro vazio e a pedra leve. Peso torto no fim de um cabo machuca ombro antes de fortalecer.', en: 'Start with an empty jar and a light stone. Uneven weight at the end of a handle hurts a shoulder before it strengthens it.' },
  },
  {
    id: 'kote-kitae', name: 'Kote kitae', kanji: '小手鍛え',
    text: { pt: 'Dois parceiros batem antebraço com antebraço, no mesmo ritmo, até o braço parar de reclamar. Motobu já descrevia, em 1926, um poste só para fortalecer os braços.', en: 'Two partners knock forearm against forearm, in the same rhythm, until the arm stops complaining. In 1926 Motobu already described a post just for strengthening the arms.' },
    care: { pt: 'Quem apanha mais dita a força. Dor no osso que fica de um dia para o outro é sinal de parar.', en: 'Whoever feels it more sets the force. Bone pain that is still there the next day means stop.' },
  },
  {
    id: 'sanchin', name: 'Sanchin', kanji: '三戦',
    text: { pt: 'Um kata curto, feito devagar, com o corpo inteiro firme e a respiração funda. No shime, o professor testa a postura com as mãos: ombros, costas, pernas. Ele procura o que está solto.', en: 'A short kata, done slowly, with the whole body firm and the breath deep. In shime, the teacher tests your posture by hand: shoulders, back, legs. They are looking for what is loose.' },
    care: { pt: 'Não prenda o ar: fazer força com a respiração presa faz a pressão subir muito. Pressão alta, problema de coração ou gravidez pedem conversa com o médico. E shime é teste, não é surra.', en: 'Don’t hold your breath: straining with the breath held sends blood pressure very high. High blood pressure, heart trouble or pregnancy call for a talk with your doctor. And shime is a test, not a beating.' },
  },
];

export const kumite: { name: string; kanji: string; text: T; tech?: string }[] = [
  {
    name: 'Ippon kumite', kanji: '一本組手',
    text: { pt: 'Um ataque só, anunciado. Um passo, um soco de verdade. Você defende e responde uma vez. O manual da JKA diz que a versão livre, jiyu ippon, não é um degrau para a luta: é o próprio objetivo.', en: 'A single attack, announced. One step, one real punch. You block and answer once. The JKA manual says the freer version, jiyu ippon, is not a step towards fighting: it is the goal itself.' },
  },
  {
    name: 'Kakie', kanji: 'カキエ', tech: 'kakie',
    text: { pt: 'Goju-ryu. Os punhos se tocam e um empurra o outro, sem parar, sem força bruta. Você aprende a sentir no braço o que o olho não vê a tempo. Dali saem a puxada, a chave e o golpe curto.', en: 'Goju-ryu. Wrists touch and one pushes the other, without a break, without brute force. You learn to feel in your arm what the eye sees too late. From there come the pull, the lock and the short strike.' },
  },
  {
    name: 'Kakedameshi', kanji: '掛け試し',
    text: { pt: 'O desafio, em Naha, até meados da era Meiji, no fim do século 19. Começava com os braços cruzados um no outro. A escola Motobu conta que não era briga de rua: em geral havia acordo, regras e uma testemunha.', en: 'The challenge match, in Naha, until the middle of the Meiji era, in the late 1800s. It began with arms crossed against each other. The Motobu school says it was no street brawl: as a rule there was consent, rules and a witness.' },
  },
  {
    name: 'Jiyu kumite', kanji: '自由組手',
    text: { pt: 'Luta livre no dojo. Sem placar, com o contato que os dois combinaram e o sensei permite. Você leva golpe, respira e volta. É ali que aparece o que o kihon deixou pronto.', en: 'Free fighting in the dojo. No score, with the contact both agreed to and the sensei allows. You get hit, you breathe, you come back. That is where you find out what kihon has made ready.' },
  },
];

export const fullContact: { name: string; kanji: string; rule: T; now: T }[] = [
  {
    name: 'Kyokushin', kanji: '極真',
    rule: { pt: 'Sem luvas. Soco, cotovelo e joelho no corpo, chute na perna e na cabeça, tudo com força. Mão no rosto é falta. Quem derruba por três segundos vence.', en: 'No gloves. Punches, elbows and knees to the body, kicks to the legs and the head, all at full force. A hand to the face is a foul. Put someone down for three seconds and you win.' },
    now: { pt: 'O primeiro Aberto do Japão foi em 1969; o 57º, da Kyokushinkaikan, em 2025. No outro ramo grande, o Shinkyokushin, o 14º Mundial Aberto está marcado para outubro de 2027.', en: 'The first All-Japan Open was in 1969; Kyokushinkaikan held the 57th in 2025. In the other big branch, Shinkyokushin, the 14th World Open is set for October 2027.' },
  },
  {
    name: 'Brasil', kanji: '新極真',
    rule: { pt: 'O Shinkyokushin tem campeonato brasileiro de kumite e kata.', en: 'Shinkyokushin holds a Brazilian championship, in kumite and kata.' },
    now: { pt: 'O 32º foi em Barueri (SP), em 18 de outubro de 2025, com 330 participantes.', en: 'The 32nd was in Barueri, São Paulo, on 18 October 2025, with 330 participants.' },
  },
  {
    name: 'Kudo', kanji: '空道',
    rule: { pt: 'Nasceu na Daido Juku. Capacete com viseira e luva curta. Valem soco no rosto, cotovelo, cabeçada, projeção, chave e estrangulamento, com pouco tempo no chão.', en: 'Born in Daido Juku. A helmet with a face shield and short gloves. Punches to the face, elbows, headbutts, throws, locks and chokes are all allowed, with little time on the ground.' },
    now: { pt: 'Em maio de 2026, a Azuma Cup, em Vladivostok, reuniu cerca de 300 atletas.', en: 'In May 2026 the Azuma Cup, in Vladivostok, brought together about 300 athletes.' },
  },
  {
    name: 'Enshin', kanji: '円心',
    rule: { pt: 'Contato total, sem luvas, no estilo do sabaki: sair da linha do golpe e responder do lado cego.', en: 'Full contact, no gloves, in the manner of sabaki: step off the line and answer from the blind side.' },
    now: { pt: 'O Sabaki Challenge é todo ano, no Colorado, aberto a outros estilos. O de 2026 foi marcado para maio.', en: 'The Sabaki Challenge is held every year in Colorado, open to other styles. The 2026 one was set for May.' },
  },
];

export const discipline: { name: string; kanji: string; text: T }[] = [
  { name: 'Seiza', kanji: '正座', text: { pt: 'Todos ajoelhados, em fila, por ordem de graduação. As pernas doem. Ninguém se mexe.', en: 'Everyone kneeling, in line, in order of rank. Your legs hurt. Nobody moves.' } },
  { name: 'Mokuso', kanji: '黙想', text: { pt: 'Olhos fechados, respiração, silêncio. O dia fica do lado de fora.', en: 'Eyes closed, breathing, silence. The day stays outside.' } },
  { name: 'Rei', kanji: '礼', text: { pt: 'Saudação à frente do dojo, ao sensei e uns aos outros. O faixa preta também se curva para o branca.', en: 'A bow to the front of the dojo, to the sensei and to each other. The black belt bows to the white belt too.' } },
  { name: 'Senpai', kanji: '先輩', text: { pt: 'Quem chegou antes puxa a fila, varre o chão com todo mundo e cuida de quem chegou depois. Hierarquia é responsabilidade.', en: 'Whoever came before leads the line, sweeps the floor with everybody and looks after whoever came later. Rank is responsibility.' } },
];
export const limit: T[] = [
  {
    pt: 'Treino duro você escolheu, entende para que serve e pode interromper. Abuso serve a quem manda. Tradição não é desculpa: em 2013 o comitê olímpico e as principais entidades esportivas do Japão declararam que bater, chutar, humilhar e ameaçar não têm lugar no esporte, seja qual for o motivo.',
    en: 'Hard training is something you chose, you know what it is for and you can stop. Abuse serves the one in charge. Tradition is no excuse: in 2013 Japan’s Olympic committee and main sports bodies declared that hitting, kicking, humiliating and threatening have no place in sport, whatever the reason.',
  },
];
export const leave: T[] = [
  { pt: 'Alguém é punido com golpe, ou bate em quem não pode se defender.', en: 'Someone is punished with blows, or hits people who can’t defend themselves.' },
  { pt: 'Você não pode parar quando está machucado, ou perguntar vira ofensa.', en: 'You can’t stop when you are hurt, or asking a question is taken as an insult.' },
  { pt: 'O instrutor humilha, ameaça, ou faz comentário ou toque sexual.', en: 'The instructor humiliates, threatens, or makes sexual comments or touches people that way.' },
  { pt: 'Criança treina contato pesado, ou os pais não podem assistir.', en: 'Children do heavy contact, or parents aren’t allowed to watch.' },
  { pt: 'Pancada na cabeça é tratada como frescura.', en: 'A blow to the head is treated as nothing.' },
];
export const help: T = {
  pt: 'No Brasil, o Disque 100 recebe denúncia de violência contra criança e adolescente, de graça, 24 horas, sem você precisar dizer quem é.',
  en: 'In Brazil, Disque 100 takes reports of violence against children, free, 24 hours a day, and you can stay anonymous. Elsewhere, look for your country’s child protection line.',
};

export const self: { title: T; text: T }[] = [
  { title: { pt: 'Evite.', en: 'Avoid it.' }, text: { pt: 'Atravesse a rua, entregue o celular, engula a ofensa. A melhor luta é a que não aconteceu, e contra faca ou arma nenhum treino garante nada.', en: 'Cross the street, hand over the phone, swallow the insult. The best fight is the one that didn’t happen, and against a knife or a gun no training guarantees anything.' } },
  { title: { pt: 'Saia.', en: 'Get out.' }, text: { pt: 'Mãos abertas na frente, voz alta, distância. Procure a porta e gente por perto, não o ângulo para bater.', en: 'Open hands in front, loud voice, distance. Look for the door and for people, not for the angle to strike.' } },
  { title: { pt: 'Proteja o pescoço.', en: 'Protect the neck.' }, text: { pt: 'Se não deu para sair, queixo baixo e mãos no rosto. Garganta, nuca e cabeça primeiro. Você aguenta uma pancada no braço.', en: 'If you couldn’t get out, chin down and hands by your face. Throat, back of the neck and head first. You can take a blow on the arm.' } },
  { title: { pt: 'Bata e vá embora.', en: 'Hit and leave.' }, text: { pt: 'Um golpe inteiro no que estiver aberto, e outro se precisar. No instante em que der para sair, saia. Parou o ataque, parou você. Depois, ligue 190.', en: 'One whole strike at whatever is open, and another if you need it. The moment you can go, go. When the attack stops, you stop. Then call the police.' } },
];
export const law: { quote: T; text: T } = {
  quote: {
    pt: 'Entende-se em legítima defesa quem, usando moderadamente dos meios necessários, repele injusta agressão, atual ou iminente, a direito seu ou de outrem.',
    en: 'Self-defense is when someone, using the necessary means in moderation, repels an unjust attack, present or about to happen, against their own right or another person’s.',
  },
  text: {
    pt: 'Quer dizer: a agressão está acontecendo ou vai acontecer agora, e você usa só o que precisa para ela parar. Bater em quem já desistiu ou caiu não é defesa: o artigo 23 diz que quem se excede responde por isso. Isto é uma explicação geral, não é orientação de advogado.',
    en: 'So the attack is happening or about to happen now, and you use only what it takes to stop it. Hitting someone who gave up or went down is not defense: article 23 says whoever goes too far answers for it. This is Brazilian law; other countries draw the line in other places, so find out about yours. It is a general explanation, not legal advice.',
  },
};

const jka = 'https://www.jka.or.jp/wp/wp-content/uploads/2017/05/84da10ac2cc10256958370143349d4d1.pdf';
export const sources: { topic: T; items: { name: string; note: T; url?: string }[] }[] = [
  {
    topic: { pt: 'Um golpe, primeiro ataque', en: 'One strike, first attack' },
    items: [
      { name: 'JKA, 講習教材', note: { pt: 'manual de instrutores, 2008: ideal do karatê, makiwara, kumite e pontos vitais, em japonês', en: 'instructors’ manual, 2008: the ideal of karate, makiwara, kumite and vital points, in Japanese' }, url: jka },
      { name: 'JKA, Philosophy', note: { pt: 'os vinte preceitos e o dojo kun', en: 'the twenty precepts and the dojo kun' }, url: 'https://www.jka.or.jp/?p=5948' },
      { name: 'JKA Shotokan, Stanford', note: { pt: 'ikken hissatsu no ensino da JKA', en: 'ikken hissatsu in JKA teaching' }, url: 'https://karate.groups.stanford.edu/about/what-karate' },
      { name: 'Mark Tankosich, Karate ni sente nashi', note: { pt: 'traduz para o inglês Motobu (1932) e Mabuni e Nakasone (1938) e cita Funakoshi (1935)', en: 'translates Motobu (1932) and Mabuni and Nakasone (1938) and quotes Funakoshi (1935)' }, url: 'https://www.marktankosich.com/?p=78' },
    ],
  },
  {
    topic: { pt: 'Treino e kumite', en: 'Training and kumite' },
    items: [
      { name: 'Choki Motobu, Okinawa Kenpo Karate-jutsu', note: { pt: 'livro de 1926, tradução de Eric Shahan, 2018', en: 'book of 1926, translated by Eric Shahan, 2018' } },
      { name: 'Motobu-ryu, 掛け手', note: { pt: 'kakede e kakedameshi, em japonês', en: 'kakede and kakedameshi, in Japanese' }, url: 'https://motobu-ryu.org/本部拳法/本部拳法の技術体系/掛け手/' },
      { name: 'Motobu-ryu, Technical System', note: { pt: 'luta de perto e agarre', en: 'close range and grabbing' }, url: 'https://motobu-ryu.org/motobu-kenpo/technical-system' },
      { name: 'Chojun Miyagi, 1936', note: { pt: 'esboço histórico do karatê-do, com o método de ensino, tradução da escola Sanzinsoo', en: 'historical outline of karate-do, with the teaching method, translated by Sanzinsoo' }, url: 'https://www.oocities.org/sanzinsoo/outline.html' },
      { name: 'IOGKF, Sanchin: The Jewel of Goju-ryu', note: { pt: 'Linda Marchant: jarros, chi-ishi e shime', en: 'Linda Marchant: jars, chi-ishi and shime' }, url: 'https://iogkf.com/2015/03/sanchin-the-jewel-of-goju-ryu/' },
      { name: 'Crosby, British Journal of Sports Medicine, 1985', note: { pt: 'as mãos de 22 instrutores', en: 'the hands of 22 instructors' }, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1478227' },
      { name: 'Narloch e Brandstater, 1995', note: { pt: 'respiração presa e pressão arterial, em levantamento de peso', en: 'held breath and blood pressure, in weight lifting' }, url: 'https://pubmed.ncbi.nlm.nih.gov/7741618/' },
    ],
  },
  {
    topic: { pt: 'Regras e lutas de hoje', en: 'Rules and fights today' },
    items: [
      { name: 'WKF Kumite Competition Rules 2026', note: { pt: 'versão em português no site da CBK', en: 'Portuguese version on the CBK site' }, url: 'https://www.karatedobrasil.com/_files/ugd/03d59d_d262a0207678485c8e33db10da458ccd.pdf' },
      { name: 'WKO Shinkyokushinkai, 2026', note: { pt: 'regras do Karate Dream Festival', en: 'Karate Dream Festival rules' }, url: 'https://www.wko.or.jp/wp-content/uploads/2026/07/KDF2026_Kumite_Competition-Rules.pdf' },
      { name: 'WKO, Kenji Midori', note: { pt: 'carta de dezembro de 2026, sobre o Mundial de 2027', en: 'letter of December 2026, on the 2027 World Open' }, url: 'https://www.wko.or.jp/news/message261216/' },
      { name: 'WKO, 32nd Brazilian Championship', note: { pt: 'Barueri, 2025', en: 'Barueri, 2025' }, url: 'https://www.wko.or.jp/news/32ndbrazilinchampionship/' },
      { name: 'IKO Kyokushinkaikan', note: { pt: 'história e resultados', en: 'history and results' }, url: 'https://www.kyokushinkaikan.org/en/news/past_tournaments/' },
      { name: 'KIF, Kudo Tournament Rules', note: { pt: 'revisão de novembro de 2025', en: 'revision of November 2025' }, url: 'https://ku-do.org/wp-content/uploads/2025/06/KIF-Tournament-Rules.pdf' },
      { name: 'KIF, Azuma Cup Report', note: { pt: 'Vladivostok, 2026', en: 'Vladivostok, 2026' }, url: 'https://ku-do.org/wp-content/uploads/2026/06/Kudo-Azuma-Cup-Report.pdf' },
      { name: 'Enshin Karate', note: { pt: 'o Sabaki Challenge, em inglês', en: 'the Sabaki Challenge' }, url: 'https://enshin.com/' },
    ],
  },
  {
    topic: { pt: 'Corpo', en: 'The body' },
    items: [
      { name: 'StatPearls, Laryngeal Fracture', note: { pt: 'trauma da laringe, em inglês', en: 'trauma to the larynx' }, url: 'https://www.ncbi.nlm.nih.gov/books/NBK562276/' },
      { name: 'StatPearls, Middle Meningeal Artery', note: { pt: 'a artéria da têmpora, em inglês', en: 'the artery at the temple' }, url: 'https://www.ncbi.nlm.nih.gov/books/NBK518982/' },
      { name: 'Manual Merck', note: { pt: 'costelas, em inglês', en: 'ribs' }, url: 'https://www.merckmanuals.com/home/injuries-and-poisoning/chest-injuries/rib-fractures' },
      { name: 'Manual Merck', note: { pt: 'clavícula, em inglês', en: 'collarbone' }, url: 'https://www.merckmanuals.com/home/injuries-and-poisoning/fractures/collarbone-fractures' },
      { name: 'Manual Merck', note: { pt: 'rins, em inglês', en: 'kidneys' }, url: 'https://www.merckmanuals.com/professional/injuries-poisoning/genitourinary-tract-trauma/renal-trauma' },
      { name: 'Manual Merck', note: { pt: 'coluna, em inglês', en: 'spine' }, url: 'https://www.merckmanuals.com/professional/injuries-poisoning/spinal-trauma/spinal-trauma' },
    ],
  },
  {
    topic: { pt: 'Disciplina e lei', en: 'Discipline and law' },
    items: [
      { name: 'JKA Shotokan, Stanford', note: { pt: 'protocolo do dojo, em inglês', en: 'dojo protocol' }, url: 'https://karate.groups.stanford.edu/resources/dojo-protocol' },
      { name: 'Japanese Olympic Committee, 2013', note: { pt: 'declaração contra a violência no esporte, em inglês', en: 'Declaration on the Elimination of Violence in Sports' }, url: 'https://joc.or.jp/english/aboutjoc/statement/130425.html' },
      { name: 'Código Penal', note: { pt: 'artigos 23 e 25, no site do Planalto', en: 'Brazilian Penal Code, articles 23 and 25, in Portuguese' }, url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm' },
      { name: 'Disque 100', note: { pt: 'Ministério dos Direitos Humanos e da Cidadania', en: 'Brazilian Ministry of Human Rights, in Portuguese' }, url: 'https://www.gov.br/mdh/pt-br/acesso-a-informacao/disque-100' },
    ],
  },
];
