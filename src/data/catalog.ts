export type Universe = 'luz' | 'trevas';
export type ThemeMode = 'luz' | 'crepusculo' | 'trevas';
export type ProductCategory = 'vela' | 'sabonete';

export interface Product {
  id: string;
  code: string;
  name: string;
  universe: Universe;
  category: ProductCategory;
  notes: string;
  spec: string;
  description: string;
  price: number;
  image: string;
  alt: string;
}

export interface KitDuo {
  id: string;
  name: string;
  subtitle: string;
  itemsIncluded: string[];
  description: string;
  price: number;
  separatePrice: number;
  image: string;
  alt: string;
}

export interface QuizOption {
  label: string;
  detail: string;
  scores: {
    luz: number;
    trevas: number;
    duo: number;
  };
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: QuizOption[];
}

export const FREE_SHIPPING_THRESHOLD = 220;
export const FLAT_SHIPPING = 22;

export const formatBRL = (value: number): string =>
  value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });

export interface SignatureBox {
  id: string;
  universe: Universe;
  name: string;
  eyebrow: string;
  subtitle: string;
  price: number;
  referenceValue: number;
  imagePrimary: string;
  altPrimary: string;
  imageAltar: string;
  altAltar: string;
  altarTitle: string;
  altarDesc: string;
  contents: string[];
  proofs: string[];
}

export const SIGNATURE_BOX_LUZ: SignatureBox = {
  id: 'caixa-ritual-luz',
  universe: 'luz',
  name: 'Caixa Ritual Luz',
  eyebrow: 'Edição de Assinatura · Universo Luz · Lotes Numerados',
  subtitle:
    'A claridade matinal em edição cerimonial: caixa rígida marfim acetinada com tampa estampada a ouro, papel de seda claro, palha natural e três criações solares numeradas à mão.',
  price: 268,
  referenceValue: 318,
  imagePrimary: '/images/caixa-ritual-luz.jpg',
  altPrimary:
    'Caixa rígida marfim Carboni aberta sobre travertino claro revelando a vela escultural creme Guardiã da Luz, a vela No. 01 Alvorada em vidro fosco, o sabonete claro carimbado e o cartão Cuidados & Ritual com selo de cera claro.',
  imageAltar: '/images/vela-guardia-luz-altar.jpg',
  altAltar:
    'Vela escultural Guardiã da Luz em cera creme acesa sobre areia clara em tigela de travertino com flores brancas, eucalipto e conchas.',
  altarTitle: 'Guardiã da Luz em altar de travertino',
  altarDesc:
    'Vela escultural em cera marfim artesanal para queima segura sobre areia clara, acompanhada por flores brancas e pequenas chamas.',
  contents: [
    'Vela Escultural Guardiã da Luz em cera marfim artesanal (210g)',
    'Vela CARBONI No. 01 Alvorada em vidro fosco com pavio de madeira (190g)',
    'Sabonete Maré Clara com carimbo central Carboni em relevo (115g)',
    'Cartão impresso Cuidados & Ritual lacrado com selo de cera marfim',
    'Caixa rígida marfim acetinada com selo dourado na tampa, pronta para presentear',
  ],
  proofs: [
    'Lotes numerados de até 40 caixas',
    'Vertida e carimbada à mão no ateliê',
    'Pronta para presentear sem embalagem extra',
  ],
};

export const SIGNATURE_BOX_TREVAS: SignatureBox = {
  id: 'caixa-ritual-trevas',
  universe: 'trevas',
  name: 'Caixa Ritual Trevas',
  eyebrow: 'Edição de Assinatura · Universo Trevas · Lotes Numerados',
  subtitle:
    'A matéria-prima da noite em estado cerimonial: caixa rígida preta fosca com tampa estampada a ouro, papel de seda preto, palha de papel escura e três criações autorais numeradas à mão.',
  price: 268,
  referenceValue: 318,
  imagePrimary: '/images/caixa-ritual-trevas.jpg',
  altPrimary:
    'Caixa rígida preta fosca Carboni aberta sobre pedra escura revelando a vela escultural negra, a vela em pote âmbar No. 03 Âmbar & Mirra, o sabonete preto com veios dourados e o cartão Cuidados & Ritual com selo de cera.',
  imageAltar: '/images/vela-guardia-altar.jpg',
  altAltar:
    'Vela escultural Guardiã da Noite acesa sobre areia mineral em tigela de mármore escura com o selo circular Carboni gravado em dourado antigo.',
  altarTitle: 'Guardiã da Noite em altar de pedra',
  altarDesc:
    'Vela escultural em cera preta acompanhada por tigela de mármore com gravação Carboni para queima segura sobre areia mineral.',
  contents: [
    'Vela Escultural Guardiã da Noite em cera negra artesanal (210g)',
    'Vela CARBONI No. 03 Âmbar & Mirra em pote âmbar com pavio de madeira (190g)',
    'Sabonete Carvão & Ouro com veios minerais e carimbo central (115g)',
    'Cartão impresso Cuidados & Ritual lacrado com selo de cera preto',
    'Caixa rígida preta fosca com selo dourado na tampa, pronta para presentear',
  ],
  proofs: [
    'Lotes numerados de até 40 caixas',
    'Vertida e carimbada à mão no ateliê',
    'Pronta para presentear sem embalagem extra',
  ],
};

export const SIGNATURE_BOXES: Record<Universe, SignatureBox> = {
  luz: SIGNATURE_BOX_LUZ,
  trevas: SIGNATURE_BOX_TREVAS,
};

export const PRODUCTS: Product[] = [
  {
    id: 'vela-alvorada',
    code: 'No. 01',
    name: 'Vela Alvorada',
    universe: 'luz',
    category: 'vela',
    notes: 'Bergamota, brisa marinha, camomila e linho claro',
    spec: '190g · ~40h de queima',
    description:
      'Cera vegetal creme em vidro marfim fosco com pavio de madeira e selo Carboni centrado no rótulo.',
    price: 94,
    image: '/images/prod-vela-alvorada.jpg',
    alt: 'Vela Alvorada em vidro marfim fosco sobre travertino claro com rótulo minimalista Carboni, bergamota e camomila.',
  },
  {
    id: 'vela-jardim-solar',
    code: 'No. 02',
    name: 'Vela Jardim Solar',
    universe: 'luz',
    category: 'vela',
    notes: 'Flor de laranjeira, eucalipto prateado e néctar branco',
    spec: '190g · ~40h de queima',
    description:
      'Vidro âmbar claro banhado pela luz da manhã, unindo frescor verde e suavidade floral.',
    price: 98,
    image: '/images/prod-vela-jardim-solar.jpg',
    alt: 'Vela Jardim Solar em vidro âmbar claro acesa ao lado de folhas de eucalipto e flores de laranjeira.',
  },
  {
    id: 'sabonete-mare-clara',
    code: 'Banho 01',
    name: 'Sabonete Maré Clara',
    universe: 'luz',
    category: 'sabonete',
    notes: 'Sal marinho fino, flores brancas e manteiga de karité',
    spec: '115g · Barra artesanal',
    description:
      'Barra marmorizada em marfim e azul-névoa com o selo Carboni carimbado em baixo-relevo no centro.',
    price: 46,
    image: '/images/prod-sabonete-mare-clara.jpg',
    alt: 'Sabonete artesanal Maré Clara marfim e azul-névoa sobre travertino com o selo Carboni carimbado ao centro.',
  },
  {
    id: 'sabonete-ervas-aveia',
    code: 'Banho 02',
    name: 'Sabonete Ervas & Aveia',
    universe: 'luz',
    category: 'sabonete',
    notes: 'Eucalipto, alecrim macerado e aveia coloidal',
    spec: '115g · Barra artesanal',
    description:
      'Textura botânica suave em sálvia clara e creme, curada lentamente para limpeza gentil.',
    price: 48,
    image: '/images/prod-sabonete-ervas-aveia.jpg',
    alt: 'Sabonete artesanal Ervas e Aveia em sálvia pálida com grãos de aveia e selo Carboni gravado no centro.',
  },
  {
    id: 'vela-mirra-negra',
    code: 'No. 04',
    name: 'Vela Mirra Negra',
    universe: 'trevas',
    category: 'vela',
    notes: 'Mirra escura, incenso olíbano e cedro carbonizado',
    spec: '190g · ~42h de queima',
    description:
      'Vidro preto fosco com rótulo de papel escuro e selo dourado antigo, pensada para a quietude noturna.',
    price: 104,
    image: '/images/prod-vela-mirra-negra.jpg',
    alt: 'Vela Mirra Negra em vidro preto fosco acesa sobre ardósia com resina de mirra e rótulo dourado Carboni.',
  },
  {
    id: 'vela-vinho-especiarias',
    code: 'No. 05',
    name: 'Vela Vinho & Especiarias',
    universe: 'trevas',
    category: 'vela',
    notes: 'Vinho tinto encorpado, canela em casca e anis-estrelado',
    spec: '190g · ~42h de queima',
    description:
      'Vidro vinho translúcido que filtra a chama do pavio de madeira em brilho quente e profundo.',
    price: 108,
    image: '/images/prod-vela-vinho-especiarias.jpg',
    alt: 'Vela Vinho e Especiarias em vidro bordô profundo acesa ao lado de canela, anis e rosas secas.',
  },
  {
    id: 'sabonete-rosa-sombria',
    code: 'Banho 03',
    name: 'Sabonete Rosa Sombria',
    universe: 'trevas',
    category: 'sabonete',
    notes: 'Rosa damascena seca, cravo-da-índia e argila escura',
    spec: '115g · Barra artesanal',
    description:
      'Barra em tom vinho-escuro e grafite com o selo circular Carboni carimbado a ouro no centro.',
    price: 52,
    image: '/images/prod-sabonete-rosa-sombria.jpg',
    alt: 'Sabonete escuro Rosa Sombria sobre ardósia negra com selo Carboni dourado e botões de rosa seca.',
  },
  {
    id: 'sabonete-carvao-ouro',
    code: 'Banho 04',
    name: 'Sabonete Carvão & Ouro',
    universe: 'trevas',
    category: 'sabonete',
    notes: 'Carvão ativado vegetal, café torrado e canela sutil',
    spec: '115g · Barra artesanal',
    description:
      'Matéria negra rústica atravessada por veios minerais dourados e carimbo central Carboni.',
    price: 54,
    image: '/images/prod-sabonete-carvao-ouro.jpg',
    alt: 'Sabonete artesanal preto Carvão e Ouro com veios dourados e selo Carboni estampado ao centro.',
  },
];

export const KITS_DUOS: KitDuo[] = [
  {
    id: 'duo-eclipse',
    name: 'Duo Eclipse',
    subtitle: 'Duas velas · Alvorada & Mirra Negra',
    itemsIncluded: ['1× Vela Alvorada (190g)', '1× Vela Mirra Negra (190g)'],
    description:
      'A travessia completa do dia à noite: o frescor cítrico-marinho para abrir as janelas e a resina densa para recolher a casa.',
    price: 178,
    separatePrice: 198,
    image: '/images/kit-duo-eclipse.jpg',
    alt: 'Vela Alvorada clara ao lado da Vela Mirra Negra escura em contraste sobre pedra.',
  },
  {
    id: 'duo-travessia',
    name: 'Duo Travessia',
    subtitle: 'Dois sabonetes · Maré Clara & Carvão & Ouro',
    itemsIncluded: ['1× Sabonete Maré Clara (115g)', '1× Sabonete Carvão & Ouro (115g)'],
    description:
      'O contraste tátil e olfativo no banho: espuma luminosa de sal e flores pela manhã; carvão e especiarias quentes ao cair da tarde.',
    price: 88,
    separatePrice: 100,
    image: '/images/kit-duo-travessia.jpg',
    alt: 'Sabonete Maré Clara claro ao lado do Sabonete Carvão e Ouro escuro com selos Carboni carimbados.',
  },
  {
    id: 'duo-ciclo-completo',
    name: 'Duo Ciclo Completo',
    subtitle: 'Quatro peças · Jardim Solar, Ervas, Vinho & Rosa',
    itemsIncluded: [
      '1× Vela Jardim Solar (190g)',
      '1× Sabonete Ervas & Aveia (115g)',
      '1× Vela Vinho & Especiarias (190g)',
      '1× Sabonete Rosa Sombria (115g)',
    ],
    description:
      'Um par de manhãs botânicas e um par de noites especiadas para instaurar o ritmo entre claridade e recolhimento.',
    price: 274,
    separatePrice: 306,
    image: '/images/kit-duo-ciclo.jpg',
    alt: 'Conjunto com duas velas e dois sabonetes Carboni das coleções Luz e Trevas sobre travertino e ardósia.',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'horario',
    prompt: 'Em qual momento do dia você mais sente necessidade de pausar e marcar o tempo?',
    options: [
      {
        label: 'Nas primeiras horas da manhã',
        detail: 'Quando a luz entra pela janela e o ambiente pede clareza, frescor e abertura.',
        scores: { luz: 2, trevas: 0, duo: 1 },
      },
      {
        label: 'No fim da noite, com a casa silenciosa',
        detail: 'Quando as luzes se reduzem e o espaço pede densidade, calor e recolhimento.',
        scores: { luz: 0, trevas: 2, duo: 1 },
      },
      {
        label: 'Na transição entre o fim do expediente e a noite',
        detail: 'Gosto de marcar tanto o começo quanto o encerramento do dia.',
        scores: { luz: 1, trevas: 1, duo: 2 },
      },
    ],
  },
  {
    id: 'sensacao',
    prompt: 'Qual atmosfera visual e tátil atrai você neste instante?',
    options: [
      {
        label: 'Linho cru, pedra clara, ar salino e amplitude',
        detail: 'Superfícies respiráveis, luminosidade suave e sensação de jardim aberto.',
        scores: { luz: 2, trevas: 0, duo: 0 },
      },
      {
        label: 'Veludo vinho, ardósia escura, sombra e chama baixa',
        detail: 'Profundidade visual, textura mineral e presença contemplativa.',
        scores: { luz: 0, trevas: 2, duo: 0 },
      },
      {
        label: 'O contraste exato entre os dois extremos',
        detail: 'Alternar claridade e sombra conforme o ritmo da semana.',
        scores: { luz: 0, trevas: 0, duo: 3 },
      },
    ],
  },
  {
    id: 'aroma',
    prompt: 'Qual família olfativa permanece na sua memória por mais tempo?',
    options: [
      {
        label: 'Cítricos luminosos, ervas frescas e flor de laranjeira',
        detail: 'Notas secas, limpas e botânicas sem dulçor excessivo.',
        scores: { luz: 2, trevas: 0, duo: 1 },
      },
      {
        label: 'Mirra, madeiras queimadas, vinho tinto e especiarias',
        detail: 'Acordes resinosos, secos, quentes e envolventes.',
        scores: { luz: 0, trevas: 2, duo: 1 },
      },
      {
        label: 'Depende da hora: frescor ao acordar, resina ao anoitecer',
        detail: 'Prefiro ter duas assinaturas distintas para cada metade do ciclo.',
        scores: { luz: 1, trevas: 1, duo: 3 },
      },
    ],
  },
];

export const RITUALS = {
  luz: {
    eyebrow: 'Albedo · Ritual da Manhã',
    title: 'Abrir a claridade',
    summary: 'Três gestos breves para alinhar espaço, água e olfato ao início do dia.',
    steps: [
      {
        num: '01',
        title: 'Ar novo e luz natural',
        text: 'Abra a janela antes das telas. Deixe a temperatura da manhã atravessar o ambiente por dois minutos.',
      },
      {
        num: '02',
        title: 'Banho de sal e ervas',
        text: 'Use a barra Maré Clara ou Ervas & Aveia em água morna para despertar a pele com notas secas e verdes.',
      },
      {
        num: '03',
        title: 'Chama breve de alvorada',
        text: 'Acenda a Vela Alvorada enquanto prepara o café; o pavio de madeira marca o começo sem pressa.',
      },
    ],
  },
  trevas: {
    eyebrow: 'Nigredo · Ritual da Noite',
    title: 'Recolher a sombra',
    summary: 'Três gestos breves para diminuir estímulos luminosos e ancorar o fim do dia.',
    steps: [
      {
        num: '01',
        title: 'Baixar a temperatura de luz',
        text: 'Substitua luzes brancas de teto por luminárias baixas ou apenas pela chama viva de uma vela.',
      },
      {
        num: '02',
        title: 'Banho de carvão e especiarias',
        text: 'Lave o peso do dia com Carvão & Ouro ou Rosa Sombria, permitindo que o vapor difunda cravo e café.',
      },
      {
        num: '03',
        title: 'Mirra e silêncio',
        text: 'Acenda a Vela Mirra Negra por 45 a 90 minutos enquanto lê ou descansa longe de notificações.',
      },
    ],
  },
};

export const SCIENCE_PILLARS = [
  {
    index: 'I',
    title: 'Contraste Claro / Escuro',
    text: 'A percepção humana responde a transições, não a estímulos planos. Alternar superfícies claras e ambientes em penumbra ajuda a distinguir trabalho ativo de repouso sem esforço consciente.',
  },
  {
    index: 'II',
    title: 'Ritmo Circadiano & Temperatura de Cor',
    text: 'Luz fria e abundante pela manhã sinaliza estado de vigília; à noite, o espectro quente e baixo da chama — próximo a 1800 K — evita o choque visual da iluminação branca intensa.',
  },
  {
    index: 'III',
    title: 'Olfato e Memória Associativa',
    text: 'O bulbo olfativo conecta-se diretamente ao sistema límbico e ao hipocampo. Repetir um aroma específico no mesmo horário cria um marcador ambiental confiável de início ou encerramento.',
  },
  {
    index: 'IV',
    title: 'Ritual, Escolha e Identidade',
    text: 'Escolher deliberadamente entre Luz e Trevas transforma um hábito automático em gesto próprio. Velas e sabonetes são cosméticos e objetos de ambiente — sem promessas médicas ou terapêuticas.',
  },
];

export const TESTIMONIALS = [
  {
    author: 'Helena M.',
    city: 'São Paulo',
    universe: 'Universo Luz · Vela Alvorada',
    quote:
      'Acendo a Alvorada enquanto preparo o primeiro café. O cheiro de bergamota e camomila é seco e limpo, sem nada enjoativo.',
  },
  {
    author: 'Eduardo V.',
    city: 'Curitiba',
    universe: 'Caixa Ritual Trevas',
    quote:
      'A apresentação da caixa já comunica cuidado antes mesmo de acender. O pavio de madeira da No. 03 cria uma luz baixa que mudou minhas noites de leitura.',
  },
  {
    author: 'Camila R.',
    city: 'Belo Horizonte',
    universe: 'Duo Travessia',
    quote:
      'Ter uma barra clara pela manhã e o sabonete de carvão à noite virou um pequeno divisor de águas na rotina da casa.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Qual cera é utilizada nas velas Carboni?',
    answer:
      'Todas as velas são vertidas em pequenos lotes com blend 100% vegetal (coco e arroz), livre de parafina mineral, com pavio de madeira de reflorestamento ou algodão trançado conforme o molde.',
  },
  {
    question: 'Como devo queimar a vela escultural Guardiã da Noite com segurança?',
    answer:
      'Por ser uma vela moldada sem recipiente, ela deve ser acesa sempre sobre uma base rígida, rasa e resistente ao calor — como uma tigela de pedra, mármore ou cerâmica com areia mineral, longe de correntes de ar e materiais inflamáveis.',
  },
  {
    question: 'O selo impresso nos sabonetes sai na primeira lavagem?',
    answer:
      'O selo Carboni é carimbado em baixo-relevo diretamente na barra curada; nas versões escuras recebe um leve pigmento mineral dourado seguro para a pele, que acompanha os primeiros usos antes da barra se arredondar naturalmente.',
  },
  {
    question: 'Como funciona o frete grátis e o envio?',
    answer:
      'Pedidos a partir de R$ 220,00 contam com frete grátis automático no carrinho. Abaixo desse valor, aplica-se a taxa fixa demonstrativa de R$ 22,00 para todo o país.',
  },
  {
    question: 'Os produtos Carboni possuem ação medicinal ou terapêutica?',
    answer:
      'Não. As velas são objetos aromáticos de ambientação e os sabonetes são cosméticos artesanais de limpeza. A narrativa científica e psicológica refere-se à percepção sensorial, contraste luminoso e memória olfativa, sem promessas médicas.',
  },
  {
    question: 'Esta loja realiza cobrança real neste momento?',
    answer:
      'Não. Este é um catálogo interativo demonstrativo com carrinho funcional no navegador e preços editáveis em R$. Ao finalizar o pedido, o fluxo exibe uma confirmação simulada sem transação financeira real.',
  },
];
