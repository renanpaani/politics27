/* ============================================================
   POLITICS 27 — dados de base
   Regiões, mapa, promessas, cadeias, finais, elenco.
   ============================================================ */

const TURN_LABELS = [
  'T1 · Jan–Mar/2027', 'T2 · Abr–Jun/2027', 'T3 · Jul–Set/2027', 'T4 · Out–Dez/2027',
  'T5 · Jan–Mar/2028', 'T6 · Abr–Jun/2028', 'T7 · Jul–Set/2028', 'T8 · Out–Dez/2028',
  'T9 · Jan–Mar/2029', 'T10 · Abr–Jun/2029', 'T11 · Jul–Set/2029', 'T12 · Out–Dez/2029',
  'T13 · Jan–Mar/2030', 'T14 · Abr–Jun/2030', 'T15 · Jul–Set/2030', 'T16 · Out–Dez/2030'
];

const TURN_YEARS = [2027, 2027, 2027, 2027, 2028, 2028, 2028, 2028, 2029, 2029, 2029, 2029, 2030, 2030, 2030, 2030];

/* ============================================================
   DIFICULDADES
   A semente define o mundo (eventos, crises, e-mails, debate).
   A dificuldade define a régua (caixa, aprovação, risco, vitória).
   ============================================================ */
const DIFFICULTIES = {
  estagio: {
    id: 'estagio', order: 0, label: 'Aprendiz', stars: 1,
    desc: 'Crises menos frequentes, oposição moderada e economia mais estável.',
    start: { caixa: 1.0, seg: 6, bras: 6, alerj: 6, aprAll: 6 },
    crisisChanceMult: 0.55,
    eventChanceMult: 1.10,
    winDelta: -6, goldDelta: -6,
    scandalMult: 0.70,
    segDrift: 0,
    blackSwan: false,
    undo: true,
    saveMode: 'multi'
  },
  facil: {
    id: 'facil', order: 1, label: 'Normal', stars: 2,
    desc: 'Oposição ativa, negociações partidárias e eleições disputadas.',
    start: { caixa: 0.5, seg: 3, bras: 3, alerj: 3, aprAll: 3 },
    crisisChanceMult: 0.80,
    eventChanceMult: 1.05,
    winDelta: -3, goldDelta: -3,
    scandalMult: 0.85,
    segDrift: -1,
    blackSwan: false,
    undo: true,
    saveMode: 'multi'
  },
  normal: {
    id: 'normal', order: 2, label: 'Difícil', stars: 3,
    desc: 'Menos recursos, crises mais frequentes e Congresso mais resistente.',
    start: { caixa: 0, seg: 0, bras: 0, alerj: 0, aprAll: 0 },
    crisisChanceMult: 1.00,
    eventChanceMult: 1.00,
    winDelta: 0, goldDelta: 0,
    scandalMult: 1.00,
    segDrift: -1,
    blackSwan: false,
    undo: true,
    saveMode: 'multi'
  },
  dificil: {
    id: 'dificil', order: 3, label: 'Muito Difícil', stars: 4,
    desc: 'Recursos escassos, adversários fortes e crises sucessivas possíveis.',
    start: { caixa: -0.5, seg: -3, bras: -3, alerj: -3, aprAll: -3 },
    crisisChanceMult: 1.25,
    eventChanceMult: 0.95,
    winDelta: 2, goldDelta: 3,
    scandalMult: 1.20,
    segDrift: -2,
    blackSwan: true,
    undo: true,
    saveMode: 'multi'
  },
  ferro: {
    id: 'ferro', order: 4, label: 'Realismo extremo', stars: 5,
    desc: 'Recursos e margem de erro reduzidos, com consequências duradouras.',
    start: { caixa: -1.0, seg: -5, bras: -5, alerj: -5, aprAll: -5 },
    crisisChanceMult: 1.50,
    eventChanceMult: 0.90,
    winDelta: 4, goldDelta: 5,
    scandalMult: 1.35,
    segDrift: -3,
    blackSwan: true,
    undo: false,
    saveMode: 'single'
  }
};

const DIFFICULTY_ORDER = ['estagio', 'facil', 'normal', 'dificil', 'ferro'];
const DEFAULT_DIFFICULTY = 'facil';

function getDifficultyCfgById(id) {
  return DIFFICULTIES[id] || DIFFICULTIES[DEFAULT_DIFFICULTY];
}

const REGIONS = {
  capital: {
    name: 'Capital', short: 'Capital', weight: 38, pop: '6,2 mi',
    good: 'Turismo, serviços, Carnaval, Réveillon',
    bad: 'Crime organizado, mídia em cima de você',
    x: 17, y: 25
  },
  baixada: {
    name: 'Baixada Fluminense', short: 'Baixada', weight: 23, pop: '3,7 mi',
    good: 'Muito eleitor, comércio popular',
    bad: 'Enchentes, falta de saneamento, milícia, trem lotado',
    x: 13, y: 19
  },
  leste: {
    name: 'Leste Metropolitano', short: 'Leste', weight: 14, pop: '2,3 mi',
    good: 'Polo de gás, barcas, Niterói',
    bad: 'Violência, desigualdade, estradas',
    x: 23, y: 23
  },
  serrana: {
    name: 'Região Serrana', short: 'Serrana', weight: 6, pop: '1,0 mi',
    good: 'Turismo de serra, agricultura',
    bad: 'Chuvas de verão e deslizamentos',
    x: 8, y: 13
  },
  norte: {
    name: 'Norte Fluminense', short: 'Norte', weight: 9, pop: '1,5 mi',
    good: 'Royalties do petróleo, Porto do Açu',
    bad: 'Depende do preço do barril',
    x: 20, y: 7
  },
  sul: {
    name: 'Sul Fluminense', short: 'Sul', weight: 7, pop: '1,2 mi',
    good: 'Siderurgia, indústria, Ilha Grande',
    bad: 'Demissões, poluição',
    x: 7, y: 21
  },
  lagos: {
    name: 'Região dos Lagos', short: 'Lagos', weight: 3, pop: '0,6 mi',
    good: 'Turismo de praia, royalties menores',
    bad: 'Saneamento, cresce sem planejamento',
    x: 28, y: 25
  }
};

const REGION_KEYS = Object.keys(REGIONS);

/* Mapa em pixel art: 30 colunas x 28 linhas.
   . água | C Capital | B Baixada | L Leste | G Lagos | S Serrana | N Norte | U Sul */
const MAP_GRID = [
  '..............................',
  '...........NNNNNNNN...........',
  '..........NNNNNNNNNN..........',
  '.........NNNNNNNNNNNN.........',
  '........NNNNNNNNNNNNNN........',
  '.......SSNNNNNNNNNNNNNN.......',
  '......SSSSNNNNNNNNNNNNN.......',
  '.....SSSSSSNNNNNNNNNNNNN......',
  '....SSSSSSSSNNNNNNNNNNNN......',
  '....SSSSSSSSSNNNNNNNNNN.......',
  '...UUSSSSSSSSSBBBBBBBBB.......',
  '...UUUUSSSSSSBBBBBBBBBBB......',
  '..UUUUUUUSSSBBBBBBBBBBBBB.....',
  '..UUUUUUUUUBBBBBBBBBCCCCC.....',
  '..UUUUUUUUUBBBBBBCCCCCCCCC....',
  '...UUUUUUUUBBBBBCCCCCCCCCCC...',
  '...UUUUUUUUUBBBCCCCCCCCCCLLL..',
  '....UUUUUUUUUBCCCCCCCCLLLLLL..',
  '.....UUUUUUUUCCCCCCCLLLLLLGGG.',
  '......UUUUUUUCCCCLLLLLLLGGGGG.',
  '.......UUUUUCCCCLLLLLLGGGGGGG.',
  '........UUUUCCCCLLLLLGGGGGGG..',
  '.........UUUCCCLLLLLGGGGGG....',
  '..........UUCCCLLLLGGGGG......',
  '...........UCCCCLLLGGGG.......',
  '............CCCCLLGGG.........',
  '.............CCCCGG...........',
  '..............CCCC............'
];

const MAP_CHARS = { C: 'capital', B: 'baixada', L: 'leste', G: 'lagos', S: 'serrana', N: 'norte', U: 'sul' };

/* Mapa vetorial estilizado do Estado do Rio de Janeiro (420x280)
   Contorno fiel às 7 regiões: Sul, Serrana, Baixada, Capital, Leste, Lagos e Norte. */
const RJ_MAP_VIEWBOX = '0 0 420 280';

const RJ_MAP_BG_LAND = [
  'M 0,0 L 420,0 L 420,76 L 402,76 L 386,58 L 372,22 L 348,14 L 314,20 L 298,40 L 284,48 L 254,60 L 222,74 L 188,88 L 154,114 L 122,126 L 86,144 L 46,162 L 24,186 L 14,226 L 0,242 Z'
];

const RJ_GUANABARA_BAY = 'M 192,188 L 200,174 L 214,174 L 220,186 L 218,204 L 206,216 L 195,212 L 194,198 Z';

const RJ_MAP_REGIONS = {
  sul: {
    d: 'M 24,186 L 46,162 L 86,144 L 122,126 L 150,152 L 158,184 L 154,208 L 136,210 L 116,208 L 96,212 L 74,210 L 58,220 L 40,224 L 24,234 L 14,226 Z',
    lx: 84, ly: 184, cx: 88, cy: 170, city: 'Volta Redonda'
  },
  serrana: {
    d: 'M 122,126 L 154,114 L 188,88 L 222,74 L 254,60 L 274,78 L 276,108 L 266,136 L 244,150 L 218,146 L 192,148 L 166,154 L 150,152 Z',
    lx: 210, ly: 118, cx: 194, cy: 132, city: 'Petrópolis'
  },
  baixada: {
    d: 'M 150,152 L 166,154 L 192,148 L 218,146 L 224,162 L 214,174 L 200,174 L 192,188 L 182,190 L 164,196 L 158,184 Z',
    lx: 182, ly: 170, cx: 184, cy: 180, city: 'Duque de Caxias'
  },
  capital: {
    d: 'M 158,184 L 164,196 L 182,190 L 192,188 L 194,198 L 195,212 L 204,218 L 192,226 L 172,224 L 156,220 L 146,210 L 154,208 Z',
    lx: 174, ly: 212, cx: 190, cy: 214, city: 'Rio de Janeiro'
  },
  leste: {
    d: 'M 218,146 L 244,150 L 266,136 L 278,154 L 284,182 L 274,208 L 248,216 L 222,218 L 206,216 L 218,204 L 220,186 L 214,174 L 224,162 Z',
    lx: 250, ly: 182, cx: 226, cy: 204, city: 'Niterói'
  },
  lagos: {
    d: 'M 278,154 L 306,150 L 336,154 L 354,172 L 364,188 L 352,202 L 326,204 L 298,210 L 274,208 L 284,182 Z',
    lx: 318, ly: 182, cx: 342, cy: 192, city: 'Cabo Frio'
  },
  norte: {
    d: 'M 254,60 L 284,48 L 298,40 L 314,20 L 348,14 L 372,22 L 386,58 L 402,76 L 398,104 L 384,126 L 356,144 L 336,154 L 306,150 L 278,154 L 266,136 L 276,108 L 274,78 Z',
    lx: 332, ly: 96, cx: 360, cy: 84, city: 'Campos / Açu'
  }
};

const PROMISES = [
  { id: 'baia', icon: 'water', title: 'Despoluir a Baía', desc: 'Prometer a limpeza da Baía de Guanabara e entregar o projeto até 2030.', target: 'Cadeia da Baía concluída', check: s => s.chains.baia >= 2 },
  { id: 'seguranca', icon: 'shield', title: 'Reduzir a violência', desc: 'Baixar os índices de criminalidade sem intervenção federal.', target: 'Segurança >= 60', check: s => s.seg >= 60 },
  { id: 'saude', icon: 'health', title: 'Zerar a fila da saúde', desc: 'Colocar o programa de saúde de pé e reduzir as filas nos hospitais.', target: 'Programa de saúde aprovado', check: s => !!s.flags.saude_ok },
  { id: 'serra', icon: 'mountain', title: 'Concluir as obras da Serra', desc: 'Investir em contenção de encostas antes que a chuva cobre a conta.', target: 'Obras de contenção iniciadas', check: s => !!s.flags.encostas },
  { id: 'trens', icon: 'train', title: 'Melhorar os trens', desc: 'Salvar os ramais da Baixada e melhorar a malha ferroviária.', target: 'Cadeia dos trens concluída', check: s => s.chains.trens >= 2 },
  { id: 'acu', icon: 'anchor', title: 'Gerar empregos no Açu', desc: 'Expandir o Porto do Açu com contrapartidas ambientais e empregos locais.', target: 'Açu expandido com empregos', check: s => s.chains.acu >= 2 && !!s.flags.acu_empregos },
  { id: 'saneamento', icon: 'pipe', title: 'Sanear a Baixada', desc: 'Tirar o esgoto a céu aberto dos municípios da Baixada Fluminense.', target: 'Obra de saneamento iniciada', check: s => !!s.flags.saneamento },
  { id: 'merenda', icon: 'book', title: 'Merenda e material escolar', desc: 'Garantir merenda regular e material didático em toda a rede estadual.', target: 'Programa de merenda garantido', check: s => !!s.flags.merenda_ok },
  { id: 'passagem', icon: 'ticket', title: 'Congelar a passagem', desc: 'Segurar o reajuste de trens, metrô e barcas com subsídio estadual.', target: 'Tarifa congelada com subsídio', check: s => !!s.flags.passagem_ok },
  { id: 'credito', icon: 'coin', title: 'Crédito para o pequeno negócio', desc: 'Abrir linha de crédito e alívio fiscal para microempresas do estado.', target: 'Linha de crédito implementada', check: s => !!s.flags.credito_ok }
];

const PROMISE_REVIEW_TURNS = [3, 7, 11];

const PROMISE_REVIEWS = {
  baia: {
    who: 'caio',
    pendingPrompt: 'A população cobra resultados da promessa de despoluição da Baía. Os coletores pararam na fase de projeto e o cheiro continua na ponte.',
    donePrompt: 'As obras da Baía já entraram nos trilhos. O ambientalista e o setor turístico perguntam qual será o próximo passo antes da eleição.',
    pendingOpts: [
      { l: 'Priorizar a despoluição agora', e: { caixa: -0.45, chain: { baia: 1 }, apr: { baixada: 3, leste: 3, capital: 2 }, risk: { ambiente: -5 }, trust: { caio: 5 }, recurring: [{ id: 'rev_baia', label: 'Aceleração da Baía', monthly: -45, until: 14 }] }, r: 'Verba liberada. As dragas e estações entram no ritmo de campanha.' },
      { l: 'Manter o combinado no cronograma', e: { caixa: -0.15, apr: { leste: 1, baixada: 1 }, trust: { caio: 1 } }, r: 'O ritmo segue dentro do previsto, sem surpresa no caixa nem milagre na água.' },
      { l: 'Adiar os repasses da Baía', e: { caixa: 0.2, apr: { baixada: -3, leste: -3 }, risk: { ambiente: 5 }, trust: { caio: -5 } }, r: 'O caixa agradece o fôlego, mas o jornal já prepara a foto da espuma na orla.' }
    ],
    doneOpts: [
      { l: 'Ampliar estações e monitoramento', e: { caixa: -0.3, apr: { leste: 3, capital: 2 }, risk: { ambiente: -4 }, trust: { caio: 4 } }, r: 'A rede ganha novos pontos de coleta. O resultado vira peça de vitrine.' },
      { l: 'Manter a operação atual', e: { apr: { leste: 1 }, trust: { caio: 1 } }, r: 'As estações seguem operando sem novos custos.' },
      { l: 'Capitalizar a entrega na imprensa', e: { apr: { capital: 3, baixada: 2, leste: 2 }, alerj: 2 }, r: 'O governo exibe os índices de oxigênio da água no horário nobre.' }
    ]
  },
  seguranca: {
    who: 'braga',
    pendingPrompt: 'A promessa de reduzir a violência está sendo cobrada nas ruas e nos telejornais. A Segurança ainda não atingiu a meta de 60 pontos.',
    donePrompt: 'Os índices de segurança bateram a meta prometida. A cúpula da PM quer saber como sustentar os números até o fim do mandato.',
    pendingOpts: [
      { l: 'Priorizar inteligência e policiamento', e: { caixa: -0.4, seg: 8, apr: { capital: 2, baixada: 2 }, risk: { seguranca: -6 }, trust: { braga: 5 }, recurring: [{ id: 'rev_seg', label: 'Reforço de policiamento e inteligência', monthly: -55, until: 14 }] }, r: 'O reforço vai para a rua com integração de dados. A sensação de segurança melhora.' },
      { l: 'Manter o combinado com a corporação', e: { caixa: -0.15, seg: 3, trust: { braga: 2 } }, r: 'O patrulhamento segue no ritmo possível dentro do orçamento atual.' },
      { l: 'Adiar novas contratações', e: { caixa: 0.2, seg: -4, apr: { capital: -3, baixada: -3 }, risk: { seguranca: 6 }, trust: { braga: -5 } }, r: 'Você segura a folha, mas a oposição ocupa o noticiário policial.' }
    ],
    doneOpts: [
      { l: 'Ampliar o cinturão de inteligência', e: { caixa: -0.25, seg: 4, apr: { baixada: 2, capital: 2 }, risk: { seguranca: -4 } }, r: 'Novas câmeras e delegacias integradas reforçam a queda nos índices.' },
      { l: 'Manter o efetivo nas ruas', e: { seg: 2, trust: { braga: 2 } }, r: 'O comando mantém o plano sem abrir frente nova de gasto.' },
      { l: 'Capitalizar os números em campanha', e: { apr: { capital: 3, baixada: 3, leste: 2 }, alerj: 2 }, r: 'Os gráficos de redução criminal viram peça central de comunicação.' }
    ]
  },
  saude: {
    who: 'beatriz',
    pendingPrompt: 'Os pacientes da fila única cobram a promessa de zerar a espera. A Saúde ainda aguarda o programa estruturante prometido.',
    donePrompt: 'O programa de saúde já está em pé e a fila começou a andar. A secretária Beatriz pergunta se o governo vai expandir ou consolidar.',
    pendingOpts: [
      { l: 'Priorizar o programa de saúde agora', e: { caixa: -0.45, flags: { saude_ok: true }, apr: { capital: 3, baixada: 3, leste: 2 }, risk: { saneamento: -4 }, trust: { beatriz: 6 }, recurring: [{ id: 'rev_saude', label: 'Mutirão contínuo de cirurgias', monthly: -50, until: 15 }] }, r: 'O programa sai do papel com custeio mensal. Os primeiros hospitais zeram a fila.' },
      { l: 'Manter o combinado nos mutirões', e: { caixa: -0.15, apr: { capital: 1, baixada: 1 }, trust: { beatriz: 1 } }, r: 'Os mutirões aliviam a urgência, mas o programa definitivo ainda espera.' },
      { l: 'Adiar a abertura de leitos', e: { caixa: 0.2, apr: { capital: -3, baixada: -3 }, risk: { saneamento: 4 }, trust: { beatriz: -6 } }, r: 'O caixa segura o trimestre; a fila volta para a capa do jornal.' }
    ],
    doneOpts: [
      { l: 'Ampliar policlínicas no interior', e: { caixa: -0.3, apr: { norte: 3, sul: 3, serrana: 2 }, trust: { beatriz: 4 } }, r: 'O programa chega ao interior e consolida a entrega.' },
      { l: 'Manter o ritmo das cirurgias', e: { apr: { capital: 1, baixada: 1 }, trust: { beatriz: 2 } }, r: 'A rede sustenta o fluxo sem pressão extra no Tesouro.' },
      { l: 'Capitalizar a queda da fila', e: { apr: { capital: 3, baixada: 3, leste: 2 }, alerj: 2 }, r: 'Pacientes atendidos viram destaque nos informes oficiais.' }
    ]
  },
  serra: {
    who: 'braga',
    pendingPrompt: 'Prefeitos da Região Serrana cobram a promessa de contenção de encostas antes do próximo ciclo de chuvas fortes.',
    donePrompt: 'As obras de contenção na Serra já começaram. A Defesa Civil pede definição sobre a fase complementar.',
    pendingOpts: [
      { l: 'Priorizar a contenção nas encostas', e: { caixa: -0.4, flags: { encostas: true }, apr: { serrana: 5, sul: 2 }, risk: { encostas: -8 }, trust: { braga: 5 }, recurring: [{ id: 'rev_serra', label: 'Manutenção de encostas da Serra', monthly: -35, until: 13 }] }, r: 'Máquinas sobem a serra e a promessa entra em execução.' },
      { l: 'Manter o combinado com as prefeituras', e: { caixa: -0.15, apr: { serrana: 2 }, risk: { encostas: -2 } }, r: 'Limpeza de drenagem em dia, mas a obra pesada segue pendente.' },
      { l: 'Adiar as obras para o próximo ano', e: { caixa: 0.2, apr: { serrana: -5 }, risk: { encostas: 7 }, trust: { braga: -5 } }, r: 'A Fazenda respira; a Serra olha para o céu com apreensão.' }
    ],
    doneOpts: [
      { l: 'Ampliar sirenes e drenagem', e: { caixa: -0.25, apr: { serrana: 4, baixada: 2 }, risk: { encostas: -5 } }, r: 'Mais vinte encostas recebem monitoramento e drenagem.' },
      { l: 'Manter a fiscalização das obras', e: { apr: { serrana: 2 }, risk: { encostas: -2 } }, r: 'A Defesa Civil acompanha o cronograma sem custo adicional.' },
      { l: 'Capitalizar as encostas protegidas', e: { apr: { serrana: 4, capital: 2 }, alerj: 1 }, r: 'A entrega vira exemplo de prevenção em todo o estado.' }
    ]
  },
  trens: {
    who: 'mauro',
    pendingPrompt: 'Os passageiros dos ramais da Baixada cobram a promessa de melhorar os trens. As composições seguem atrasando no horário de pico.',
    donePrompt: 'A cadeia dos trens já foi resolvida e os ramais operam melhor. Transportes pergunta se é hora de avançar na frota.',
    pendingOpts: [
      { l: 'Priorizar a recuperação dos ramais', e: { caixa: -0.45, chain: { trens: 1 }, apr: { baixada: 4, leste: 2 }, risk: { mobilidade: -6 }, trust: { mauro: 5 }, recurring: [{ id: 'rev_trens', label: 'Recuperação de via permanente', monthly: -55, until: 14 }] }, r: 'Trens voltam a cumprir grade e a promessa anda sobre trilhos.' },
      { l: 'Manter a cobrança contratual', e: { caixa: -0.1, apr: { baixada: 1 }, trust: { mauro: 1 } }, r: 'A agência reguladora aplica multas pontuais, sem grande mudança no embarque.' },
      { l: 'Adiar o aporte ferroviário', e: { caixa: 0.2, apr: { baixada: -4, capital: -2 }, risk: { mobilidade: 6 }, trust: { mauro: -5 } }, r: 'O caixa alivia, mas a estação lotada vira assunto diário na TV.' }
    ],
    doneOpts: [
      { l: 'Ampliar trens com ar-condicionado', e: { caixa: -0.3, apr: { baixada: 4, capital: 2 }, risk: { mobilidade: -4 } }, r: 'Novas composições climatizadas entram na linha tronco.' },
      { l: 'Manter a regularidade da operação', e: { apr: { baixada: 2 }, trust: { mauro: 2 } }, r: 'Os ramais seguem pontuais dentro do orçamento.' },
      { l: 'Capitalizar a melhoria na Baixada', e: { apr: { baixada: 4, leste: 2 }, alerj: 2 }, r: 'Pesquisas mostram salto imediato de aprovação nos municípios do trem.' }
    ]
  },
  acu: {
    who: 'nelson',
    pendingPrompt: 'Lideranças do Norte Fluminense cobram os empregos prometidos no Porto do Açu. Os canteiros aguardam definição do estado.',
    donePrompt: 'O Açu já gera os empregos prometidos. O setor logístico pede decisão sobre a segunda etapa.',
    pendingOpts: [
      { l: 'Priorizar o distrito industrial do Açu', e: { caixa: -0.35, chain: { acu: 1 }, flags: { acu_empregos: true }, apr: { norte: 5, lagos: 2 }, trust: { nelson: 6 }, recurring: [{ id: 'rev_acu', label: 'Incentivo logístico do Açu', monthly: -30, until: 13 }] }, r: 'O polo industrial destrava contratações locais com contrapartida ambiental.' },
      { l: 'Manter a mesa de negociação', e: { caixa: -0.1, apr: { norte: 2 }, trust: { nelson: 1 } }, r: 'As empresas mantêm o cronograma mínimo sem acelerar vagas.' },
      { l: 'Adiar incentivos ao porto', e: { caixa: 0.15, apr: { norte: -4 }, alerj: -2, trust: { nelson: -6 } }, r: 'O caixa respira, mas o Norte acusa o Palácio de esquecer a região.' }
    ],
    doneOpts: [
      { l: 'Ampliar qualificação técnica local', e: { caixa: -0.2, apr: { norte: 4, lagos: 2 }, flags: { educacao: true } }, r: 'Escolas técnicas formam mão de obra da própria região.' },
      { l: 'Manter os termos do acordo', e: { apr: { norte: 2 }, trust: { nelson: 2 } }, r: 'O porto opera normalmente sem novos gastos públicos.' },
      { l: 'Capitalizar a geração de vagas', e: { apr: { norte: 4, capital: 1 }, alerj: 2 }, r: 'A cerimônia de novas contratações ganha espaço no noticiário econômico.' }
    ]
  },
  saneamento: {
    who: 'caio',
    pendingPrompt: 'Moradores da Baixada cobram a promessa de saneamento básico. Ruas continuam com valão aberto e alagamento a cada chuva.',
    donePrompt: 'As frentes de saneamento na Baixada já foram iniciadas. A secretaria de Ambiente pergunta como acelerar os resultados.',
    pendingOpts: [
      { l: 'Priorizar redes coletoras na Baixada', e: { caixa: -0.4, flags: { saneamento: true }, apr: { baixada: 5, leste: 2 }, risk: { saneamento: -7 }, trust: { caio: 6 }, recurring: [{ id: 'rev_san', label: 'Rede de saneamento da Baixada', monthly: -45, until: 14 }] }, r: 'As frentes de esgoto entram em cinco municípios e tiram a promessa do papel.' },
      { l: 'Manter o combinado com obras pontuais', e: { caixa: -0.15, apr: { baixada: 2 }, risk: { saneamento: -2 } }, r: 'A manutenção evita o pior, mas não resolve o passivo estrutural.' },
      { l: 'Adiar o pacote de saneamento', e: { caixa: 0.2, apr: { baixada: -4 }, risk: { saneamento: 7 }, trust: { caio: -5 } }, r: 'Você poupa recursos agora e herda protestos nos bairros alagados.' }
    ],
    doneOpts: [
      { l: 'Ampliar ligações domiciliares', e: { caixa: -0.25, apr: { baixada: 4, leste: 2 }, risk: { saneamento: -4 } }, r: 'Mais 40 mil casas são conectadas à rede tratada.' },
      { l: 'Manter o ritmo das frentes', e: { apr: { baixada: 2 }, risk: { saneamento: -2 } }, r: 'As obras avançam no ritmo previsto.' },
      { l: 'Capitalizar a entrega na Baixada', e: { apr: { baixada: 5, capital: 1 }, alerj: 2 }, r: 'As ruas pavimentadas após o esgoto viram vitrine popular.' }
    ]
  },
  merenda: {
    who: 'lucia',
    pendingPrompt: 'Diretores e mães cobram a promessa de merenda regular e material escolar completo em toda a rede estadual.',
    donePrompt: 'A merenda e os kits escolares estão em dia. A Educação pergunta qual será o próximo passo para o ano letivo.',
    pendingOpts: [
      { l: 'Priorizar merenda e kits escolares', e: { caixa: -0.35, flags: { merenda_ok: true, educacao: true }, apr: { capital: 2, baixada: 3, leste: 2 }, trust: { lucia: 6 }, recurring: [{ id: 'rev_merenda', label: 'Fornecimento contínuo de merenda e kits', monthly: -35, until: 15 }] }, r: 'Contratos destravados com agricultura familiar. As escolas recebem os kits.' },
      { l: 'Manter o combinado de entregas mínimas', e: { caixa: -0.12, apr: { baixada: 1, leste: 1 }, trust: { lucia: 1 } }, r: 'A merenda básica chega, mas o material didático segue incompleto.' },
      { l: 'Adiar a licitação dos kits', e: { caixa: 0.18, apr: { capital: -2, baixada: -3 }, risk: { contas: 3 }, trust: { lucia: -6 } }, r: 'A economia aparece no caixa; a escola sem lanche aparece no jornal.' }
    ],
    doneOpts: [
      { l: 'Ampliar cardápio e laboratórios', e: { caixa: -0.22, apr: { baixada: 3, serrana: 2, norte: 2 }, trust: { lucia: 4 } }, r: 'Escolas do interior recebem reforço nutricional e livros novos.' },
      { l: 'Manter os contratos em dia', e: { apr: { capital: 1, baixada: 2 }, trust: { lucia: 2 } }, r: 'A rede opera sem desabastecimento.' },
      { l: 'Capitalizar a rede abastecida', e: { apr: { capital: 3, baixada: 3, leste: 2 }, alerj: 2 }, r: 'A presença escolar sobe e o governo colhe elogios de pais e professores.' }
    ]
  },
  passagem: {
    who: 'mauro',
    pendingPrompt: 'Passageiros pressionam pela promessa de congelar a passagem. As operadoras ameaçam pedir reajuste na Justiça.',
    donePrompt: 'A tarifa congelada aliviou o bolso do passageiro. A Fazenda pergunta se o subsídio deve continuar igual.',
    pendingOpts: [
      { l: 'Priorizar o congelamento tarifário', e: { caixa: -0.4, flags: { passagem_ok: true }, apr: { baixada: 4, capital: 3, leste: 3 }, risk: { mobilidade: -5 }, trust: { mauro: 5 }, recurring: [{ id: 'rev_passagem', label: 'Subsídio de congelamento tarifário', monthly: -55, until: 14 }] }, r: 'O subsídio entra em vigor e a catraca não sobe.' },
      { l: 'Manter reajuste abaixo da inflação', e: { caixa: -0.15, apr: { baixada: 1, capital: 1 }, trust: { mauro: 1 } }, r: 'O aumento é menor que o pedido, mas o eleitor nota que subiu.' },
      { l: 'Adiar o subsídio e liberar reajuste', e: { caixa: 0.2, apr: { baixada: -4, capital: -3, leste: -2 }, risk: { mobilidade: 5 }, trust: { mauro: -5 } }, r: 'O Tesouro economiza; o protesto toma as estações.' }
    ],
    doneOpts: [
      { l: 'Ampliar integração bilhete único', e: { caixa: -0.25, apr: { baixada: 3, leste: 3 }, risk: { mobilidade: -3 } }, r: 'A integração inclui mais linhas alimentadoras na Baixada.' },
      { l: 'Manter a tarifa congelada', e: { apr: { baixada: 2, capital: 1 }, trust: { mauro: 2 } }, r: 'O passageiro segue pagando o mesmo valor sem sobressaltos.' },
      { l: 'Capitalizar a tarifa congelada', e: { apr: { baixada: 4, capital: 3, leste: 2 }, alerj: 2 }, r: 'O alívio no transporte vira bandeira popular da gestão.' }
    ]
  },
  credito: {
    who: 'otavio',
    pendingPrompt: 'Associações comerciais cobram a promessa de crédito para o pequeno negócio. O juro bancário está travando o comércio de bairro.',
    donePrompt: 'A linha de crédito para pequenos negócios já está rodando. A Fazenda traz números de adimplência acima do esperado.',
    pendingOpts: [
      { l: 'Priorizar fundo de microcrédito estadual', e: { caixa: -0.35, flags: { credito_ok: true }, apr: { capital: 3, baixada: 3, norte: 2, sul: 2 }, alerj: 2, trust: { otavio: 2 }, recurring: [{ id: 'rev_credito', label: 'Subvenção do crédito popular', monthly: -40, until: 14 }] }, r: 'O fundo estadual libera capital de giro com juro baixo e cumpre a promessa.' },
      { l: 'Manter orientação e desburocratização', e: { caixa: -0.1, apr: { capital: 1, sul: 1 } }, r: 'Menos papelada ajuda quem já tem conta, mas falta crédito barato.' },
      { l: 'Adiar o programa de crédito', e: { caixa: 0.15, apr: { capital: -2, baixada: -2, sul: -2 }, alerj: -2, trust: { otavio: 1 } }, r: 'O caixa segura, mas feirantes e lojistas cobram a promessa de palanque.' }
    ],
    doneOpts: [
      { l: 'Ampliar teto para comércio e turismo', e: { caixa: -0.2, apr: { lagos: 3, serrana: 3, capital: 2 } }, r: 'Pousadas e comércios do interior entram na linha de crédito.' },
      { l: 'Manter o fundo em operação', e: { apr: { capital: 1, baixada: 1 } }, r: 'Os repasses seguem girando com baixo risco fiscal.' },
      { l: 'Capitalizar os negócios abertos', e: { apr: { capital: 3, baixada: 3, sul: 2 }, alerj: 2 }, r: 'Histórias de lojistas atendidos ganham destaque na imprensa local.' }
    ]
  }
};

const CHAINS = {
  propag: {
    name: 'Propag', icon: 'doc',
    stages: ['Adesão', '1ª revisão', '2ª revisão', 'Balanço'],
    deadlines: [1, 5, 9, 13],
    desc: 'O programa de renegociação da dívida com a União. Cumprir as regras exige investir em educação; furar libera caixa agora e multa depois.'
  },
  trens: {
    name: 'Trens', icon: 'train',
    stages: ['Ameaça de corte', 'Acidente', 'Estatização/PPP', 'Legado'],
    deadlines: [2, 6, 10, 14],
    desc: 'A concessionária herdou as dívidas da SuperVia e ameaça cortar ramais. Socorrer, multar, estatizar ou fazer PPP: cada caminho tem um preço.'
  },
  baia: {
    name: 'Baía de Guanabara', icon: 'water',
    stages: ['Promessa', 'Obra', 'Fiscalização', 'Resultado'],
    deadlines: [8, 11, 13, 15],
    desc: 'A promessa de despoluir a Baía atravessa o mandato. É uma cadeia longa, cara e com muito retorno de aprovação — se você cumprir.'
  },
  acu: {
    name: 'Porto do Açu', icon: 'anchor',
    stages: ['Licença', 'Expansão', 'Conflito', 'Resultado'],
    deadlines: [6, 9, 13, 15],
    desc: 'O porto quer crescer. Emprego, royalties e um passivo ambiental de décadas. A decisão é sua; a costa é de todos.'
  }
};

const CAST = [
  ['vania', 'Dra. Vânia Porto', 'Chefia de Gabinete', 'Resolve tudo com "conforme conversado".'],
  ['otavio', 'Dr. Otávio Salles', 'Fazenda', 'Ortodoxo. A calculadora nunca funciona.'],
  ['braga', 'Cel. Ricardo Braga', 'Segurança', 'Chama toda operação de "cirúrgica".'],
  ['lucia', 'Profa. Lúcia Andrade', 'Educação', 'Toda greve é "a última".'],
  ['beatriz', 'Dra. Beatriz Nunes', 'Saúde', 'A fila é um personagem.'],
  ['mauro', 'Eng. Mauro Tavares', 'Transportes', 'Ama trens, odeia a concessionária.'],
  ['caio', 'Dr. Caio Mendes', 'Ambiente', 'Trata a Baía como paciente terminal.'],
  ['vilela', 'Dep. Sérgio Vilela', 'Líder do governo na ALERJ', '"Temos 36... mais ou menos."'],
  ['henrique', 'Dr. Henrique Sales', 'Liderança partidária', 'Articula antes de o partido saber que precisa.'],
  ['bruno', 'Bruno Machado', 'Liderança da oposição', 'Opositor carismático. Quer disputar a próxima eleição.'],
  ['nelson', 'Nelson Peixoto', 'Empresário do Açu', '"Geração de emprego" para tudo.'],
  ['marta', 'Marta Ribeiro', 'Sindicalista', '"A categoria está mobilizada."'],
  ['vera', 'Vera Lúcia', 'Mídia', '"A população quer saber."'],
  ['vidal', 'Delegado Marcos Vidal', 'Polícia Federal', 'Não sorri em fotos. Nem fora delas.'],
  ['reis', 'Promotor Augusto Reis', 'Ministério Público', 'Tem uma pasta só com o seu nome.'],
  ['ze', 'Zé do Suporte', 'TI', 'Já tentou desligar e ligar de novo?'],
  ['assessor', 'Assessor', 'Disquete com olhos', 'Sarcasmo, prazos e consciência.']
];

/* Comissões do Legislativo. Uma cadeira por mandato, sorteada pela semente. */
const COMMITTEES = [
  {
    id: 'orcamento', name: 'Comissão de Orçamento', short: 'Orçamento', icon: 'coin',
    desc: 'Controla a LDO e as emendas impositivas. Cada etapa de projeto custa menos.',
    perk: { stepDiscount: 0.05, amendmentApr: 1 }
  },
  {
    id: 'ccj', name: 'Constituição e Justiça', short: 'CCJ', icon: 'doc',
    desc: 'Dá parecer sobre tudo. Facilita derrubar vetos e aprovar pautas polêmicas.',
    perk: { stepDiscount: 0.02, vetoBonus: 2, alerjPerTurn: 1 }
  },
  {
    id: 'fiscalizacao', name: 'Fiscalização e Controle', short: 'Fiscalização', icon: 'shield',
    desc: 'Convoca CPIs e ouve autoridades. Reduz risco de escândalo e rende manchetes.',
    perk: { scandalGuard: 2, riskGuard: 1 }
  },
  {
    id: 'social', name: 'Educação, Saúde e Assistência', short: 'Social', icon: 'health',
    desc: 'Pauta popular por excelência. Projetos sociais rendem mais aprovação.',
    perk: { socialApr: 1, stepDiscount: 0.02 }
  }
];

/* Chefes locais fictícios, gerados pela semente. */
const LOCAL_FIRST_NAMES = ['Zeca', 'Dona Marli', 'Toninho', 'Rita', 'Sérgio', 'Neide', 'Beto', 'Cida', 'Jorge', 'Léa', 'Paulinho', 'Ivone'];
const LOCAL_LAST_NAMES = ['da Silva', 'Pereira', 'de Souza', 'Ramos', 'Nascimento', 'Cardoso', 'Ferreira', 'Almeida', 'Barbosa', 'Teixeira'];
const LOCAL_PARTIES = ['MDB', 'PL', 'PT', 'PP', 'PSD', 'PDT', 'UNIÃO', 'REPUBLICANOS', 'PSDB', 'PSB'];

/* Árvore de perks de NG+ comprada com capital político.
   tier 1 = raiz; tier 2/3 exigem os perks anteriores (requires). */
const CAREER_PERKS = [
  { id: 'base', label: 'Base fiel', cost: 2, tier: 1, requires: [], desc: 'Começa com +4 votos na Casa e +4 de confiança do líder.' },
  { id: 'caixa', label: 'Caixa secreto', cost: 2, tier: 1, requires: [], desc: 'Começa com +R$ 0,6 bi em caixa. Ninguém pergunta de onde veio.' },
  { id: 'imprensa', label: 'Imprensa amiga', cost: 3, tier: 2, requires: ['base'], desc: 'Jornalistas começam com +15 de relação. A manchete pesa menos.' },
  { id: 'popular', label: 'Palanque vivo', cost: 3, tier: 2, requires: ['base'], desc: 'Começa com +3 de aprovação em todas as regiões.' },
  { id: 'maquina', label: 'Máquina de emendas', cost: 4, tier: 3, requires: ['imprensa', 'caixa'], desc: 'Começa com +R$ 1,0 bi e +6 votos. A base vira engrenagem.' },
  { id: 'blindagem', label: 'Blindagem de gabinete', cost: 4, tier: 3, requires: ['imprensa'], desc: 'Escândalos crescem 20% mais devagar durante o mandato.' }
];

/* Ordem/limiar mínimo das dificuldades (usado pelos selos). */
const DIFFICULTY_RANK = { estagio: 0, facil: 1, normal: 2, dificil: 3, ferro: 4 };

/* Pastas do Executivo para o Conselho de Ministros. */
const MINISTRIES = [
  { id: 'fazenda', label: 'Fazenda', icon: 'coin', metric: 'caixa', cast: 'otavio' },
  { id: 'seguranca', label: 'Segurança', icon: 'shield', metric: 'seg', cast: 'braga' },
  { id: 'saude', label: 'Saúde', icon: 'health', metric: 'seg', cast: 'beatriz' },
  { id: 'educacao', label: 'Educação', icon: 'book', metric: 'bras', cast: 'lucia' },
  { id: 'transportes', label: 'Transportes', icon: 'train', metric: 'seg', cast: 'mauro' },
  { id: 'ambiente', label: 'Ambiente', icon: 'water', metric: 'bras', cast: 'caio' }
];

/* Pacotes trimestrais da Planilha 97. */
const BUDGET_AREAS = [
  {
    id: 'saude', label: 'Saúde e Saneamento', icon: 'health', cost: 0.15,
    desc: 'Mutirões, insumos e manutenção da rede. Segura a fila e reduz risco sanitário.',
    effects: { caixa: -0.15, apr: { capital: 2, baixada: 2, leste: 1 }, risk: { saneamento: -3 }, trust: { beatriz: 3 } }
  },
  {
    id: 'seguranca', label: 'Segurança e Inteligência', icon: 'shield', cost: 0.15,
    desc: 'Policiamento integrado e câmeras. Melhora o indicador e o humor da corporação.',
    effects: { caixa: -0.15, seg: 3, apr: { capital: 1, baixada: 1 }, risk: { seguranca: -4 }, trust: { braga: 3 } }
  },
  {
    id: 'obras', label: 'Obras e Drenagem', icon: 'mountain', cost: 0.2,
    desc: 'Encostas, drenagem e mobilidade. Obra cara, mas o verão cobra juros.',
    effects: { caixa: -0.2, aprAll: 1, risk: { encostas: -3, mobilidade: -2 }, trust: { mauro: 2 } }
  },
  {
    id: 'comunicacao', label: 'Comunicação e Imprensa', icon: 'journal', cost: 0.1,
    desc: 'Anúncios, coletivas e prestação de contas. Aprovação sobe; o jornalista anota.',
    effects: { caixa: -0.1, aprAll: 2, trust: { vera: 3 } }
  }
];

/* Estratégias de campanha e apoios para a reta final. */
const CAMPAIGN_STRATEGIES = [
  { id: 'tv', label: 'TV e rádio', cost: 0.3, swing: 1.4, regions: ['capital', 'serrana', 'sul'], desc: 'Alcance alto e custo alto. Fala com o eleitor mais velho e com o interior.' },
  { id: 'rua', label: 'Rua e corpo a corpo', cost: 0.2, swing: 1.0, regions: ['baixada', 'leste', 'norte'], desc: 'Aperto de mão e palanque. Rende na periferia e nas cidades médias.' },
  { id: 'web', label: 'Internet e redes', cost: 0.1, swing: 0.7, regions: ['capital', 'lagos'], desc: 'Barato e rápido. Fala com o eleitor jovem e com a classe média urbana.' },
  { id: 'none', label: 'Sem gasto de campanha', cost: 0, swing: -0.6, regions: [], desc: 'Guarda o caixa. O eleitor entende; a oposição também.' }
];

const ENDORSEMENTS = [
  { id: 'lideranca_local', label: 'Apoio de liderança local', cost: 0.15, swing: 0.4, regions: ['capital'], bonus: 2, desc: 'Rede comunitária e palanque na capital.' },
  { id: 'partido', label: 'Apoio do diretório estadual', cost: 0.1, swing: 0.8, regions: [], bonus: 0, desc: 'Tempo de TV e estrutura partidária em todo o estado.' },
  { id: 'sindical', label: 'Apoio sindical', cost: 0.15, swing: 0.3, regions: ['baixada', 'leste'], bonus: 2, desc: 'Corpo a corpo nos bairros operários e na Baixada.' },
  { id: 'empresarial', label: 'Apoio do empresariado', cost: 0.2, swing: 0.5, regions: ['capital', 'sul'], bonus: 2, desc: 'Verba, mídia paga e a bênção do mercado. E um pouco de escândalo.' }
];

/* Selos de carreira. Persistem entre mandatos no mesmo navegador.
   minDifficulty impede que o selo seja obtido abaixo da régua exigida. */
const ACHIEVEMENTS = [
  { id: 'primeiro', label: 'Primeiro Mandato', desc: 'Concluiu um mandato inteiro.', minDifficulty: 'estagio', check: (s, ending) => !!ending },
  { id: 'ouro', label: 'Mandato de Ouro', desc: 'Terminou com o final dourado.', minDifficulty: 'estagio', check: (s, ending) => ending === 'ouro' },
  { id: 'limpo', label: 'Ficha Limpa', desc: 'Terminou com escândalo baixo e sem cassação.', minDifficulty: 'normal', check: (s, ending) => s.esc <= 15 && !['pf', 'impeachment'].includes(ending) },
  { id: 'popular', label: 'Popular', desc: 'Fechou o mandato com 65% ou mais de aprovação.', minDifficulty: 'normal', check: s => s.approval >= 65 },
  { id: 'construtor', label: 'Construtor', desc: 'Concluiu três projetos estratégicos.', minDifficulty: 'normal', check: s => (s.activeProjects || []).filter(p => (p.stage || 1) >= (p.maxStage || 3)).length >= 3 },
  { id: 'pautas', label: 'Gestor de Pautas', desc: 'Concluiu três cadeias estruturantes.', minDifficulty: 'normal', check: s => Object.values(s.chains || {}).filter(v => v >= 2).length >= 3 },
  { id: 'ferro', label: 'Pele de Aço', desc: 'Venceu no Difícil ou no 1997.', minDifficulty: 'dificil', check: (s, ending) => ['dificil', 'ferro'].includes(s.difficulty) && ['reeleito', 'ouro'].includes(ending) },
  { id: 'sobrevivente', label: 'Sobrevivente', desc: 'Terminou sem PF, intervenção, impeachment ou calamidade.', minDifficulty: 'facil', check: (s, ending) => !['pf', 'intervencao', 'impeachment', 'calamidade'].includes(ending) },
  { id: 'lenda', label: 'Lenda do Gabinete', desc: 'Mandato de Ouro no 1997 (Ironman).', minDifficulty: 'ferro', check: (s, ending) => s.difficulty === 'ferro' && ending === 'ouro' }
];

const FORECASTS = [
  'Chuva acima da média na Serra e na Baixada. Carnaval com público recorde. A Defesa Civil está em alerta.',
  'Orçamento na ALERJ. A base quer emendas; a oposição quer o seu cargo. Brasília observa o Propag.',
  'Assembleias dos servidores. O risco de greve sobe junto com a temperatura. A Fazenda finge que não é com ela.',
  '13º dos servidores. Réveillon. O caixa entra no vermelho antes do champanhe. O comércio agradece.'
];

/* Cisnes negros: choques raros, sorteados pela semente nas dificuldades altas. */
const BLACK_SWANS = [
  {
    id: 'pandemia',
    title: 'Pandemia regional',
    body: 'Um surto respiratório fecha escolas e lota hospitais. O governo federal manda apoio, mas a conta e a cobrança ficam com o estado.',
    effects: { caixa: -0.6, seg: -4, aprAll: -3, risk: { saneamento: 8 } }
  },
  {
    id: 'petroleo',
    title: 'Petróleo dispara',
    body: 'O barril sobe com corte de produção no exterior. Royalties e receita extra entram, mas combustível e frete encarecem tudo.',
    effects: { caixa: 0.7, apr: { norte: 3, capital: 1 }, risk: { contas: -4 } }
  },
  {
    id: 'cambio',
    title: 'Câmbio em fuga',
    body: 'O dólar salta em uma semana. Importados sobem, a inflação aparece e o mercado cobra austeridade.',
    effects: { caixa: -0.7, aprAll: -2, risk: { contas: 8 } }
  },
  {
    id: 'seca',
    title: 'Seca histórica',
    body: 'A estiagem atravessa estações. O interior perde safra, a água raciona e a conta de energia sobe.',
    effects: { caixa: -0.4, apr: { serrana: -3, sul: -2 }, risk: { ambiente: 6, contas: 3 } }
  },
  {
    id: 'chuva_extrema',
    title: 'Chuva extrema',
    body: 'Um evento climático fora da série histórica despeja em 24 horas o que chovia em um mês. A Defesa Civil não tem plano B.',
    effects: { caixa: -0.5, apr: { serrana: -5, baixada: -3 }, risk: { encostas: 10, mobilidade: 4 } }
  }
];

const FIXED_EVENTS = {
  1: ['Orçamento na ALERJ'],
  3: ['13º dos servidores (decisão via e-mail — até −R$ 1,8 bi)'],
  5: ['Orçamento na ALERJ', 'Revisão do Propag'],
  7: ['13º dos servidores (decisão via e-mail — até −R$ 1,8 bi)'],
  9: ['Orçamento na ALERJ', 'Revisão do Propag'],
  11: ['13º dos servidores (decisão via e-mail — até −R$ 1,8 bi)'],
  13: ['Orçamento na ALERJ', 'Revisão do Propag'],
  15: ['13º dos servidores (decisão via e-mail — até −R$ 1,8 bi)', 'Eleição estadual']
};

const ENDINGS = {
  pf: {
    kicker: 'OPERAÇÃO POLITICS 27',
    title: '{preso} PELA PF',
    sub: 'A Polícia Federal cumpriu mandados no Palácio na manhã desta terça. {O_gov} deixou o prédio algemado, sob aplausos e vaias.',
    body: [
      'O escândalo começou com um contrato de merenda, passou por uma obra de encosta e terminou num extrato de offshore. O Assessor tentou avisar. Ninguém desinstala a consciência.',
      'Na delegacia, {o_gov} pediu para ligar para o advogado. O telefone era um orelhão. A ficha criminal é nova; o Rio, não.',
      'O vice assume. Promete "choque de gestão". O primeiro ato é trocar os computadores. O orçamento não permite.'
    ]
  },
  intervencao: {
    kicker: 'DECRETO ASSINADO EM BRASÍLIA',
    title: 'INTERVENÇÃO FEDERAL',
    sub: 'A Segurança zerou. O governo federal decretou intervenção na área de segurança pública do Estado do Rio.',
    body: [
      'O Palácio amanheceu cercado. O interventor chegou de Brasília com uma equipe de 40 pessoas e um discurso de 12 minutos. Ninguém entendeu o discurso.',
      'A ALERJ foi suspensa. O orçamento, congelado. {O_gov} virou uma linha no rodapé do jornal: "autoridade local não foi encontrada".',
      'O Assessor foi desligado pelo interventor. "Era um vírus", disse ele. Era o único que sabia onde ficavam os backups.'
    ]
  },
  impeachment: {
    kicker: 'ALERJ APROVA POR 45 A 24',
    title: 'IMPEACHMENT',
    sub: 'A base aliada desmoronou. A ALERJ abriu o processo e afastou {o_gov} por 180 dias. O Senado confirmou a cassação.',
    body: [
      'A sessão durou 11 horas. O líder do governo tentou contar os votos três vezes. Na terceira, percebeu que estava contando a oposição.',
      'O afastamento foi transmitido ao vivo. A audiência foi menor que a do Carnaval e maior que a do orçamento.',
      'O vice assume com a missão de "reunificar a base". A base já está reunificada: contra você.'
    ]
  },
  calamidade: {
    kicker: 'SALÁRIOS ATRASADOS, CONTAS BLOQUEADAS',
    title: 'CALAMIDADE FINANCEIRA',
    sub: 'O caixa afundou. Servidores receberam em parcelas, fornecedores pararam, e o estado entrou em calamidade financeira.',
    body: [
      'O Palácio cortou o café, depois a luz do terceiro andar, depois os pagamentos. A folha virou calendário: 30% em janeiro, 30% em fevereiro, o resto "a definir".',
      'A greve geral começou na saúde e terminou na polícia. O governo federal mandou um pacote de ajuda e uma equipe de comunicação. A equipe pediu demissão.',
      'O Rio sobrevive. {O_gov}, politicamente, não. A conta ficou para o próximo mandato — e para os servidores.'
    ]
  },
  renuncia: {
    kicker: 'O POLITICS 27 FOI DESLIGADO',
    title: 'RENÚNCIA',
    sub: 'Você clicou em "Desligar...". O sistema perguntou se queria salvar. Não havia como. O Palácio ficou em silêncio.',
    body: [
      'A carta de renúncia tinha três linhas e um erro de português. O Assessor leu, suspirou e disse: "Eu avisei, chefe. Mas eu sou só um disquete."',
      'O vice assumiu no mesmo dia. A primeira medida foi trocar os computadores. A segunda foi pedir um empréstimo para pagar a troca.',
      'Você saiu pela porta dos fundos. O estagiário da TI acenou. Foi a despedida mais sincera do mandato.'
    ]
  },
  derrotado: {
    kicker: 'APURAÇÃO CONFIRMA',
    title: '{derrotado} NAS URNAS',
    sub: 'A aprovação não chegou a 50%. O adversário venceu com a promessa de "choque de gestão". O Rio respira; {o_gov}, não.',
    body: [
      'A apuração começou no litoral e terminou na Baixada. A Baixada foi o retrato do mandato: perto, mas não o suficiente.',
      'O discurso de concessão foi curto. O adversário prometeu "um novo tempo". O tempo, no Rio, costuma ser o mesmo.',
      'O Assessor foi arquivado num diretório chamado "Legado". O diretório não tem permissão de leitura.'
    ]
  },
  reeleito: {
    kicker: 'O RIO VOTA EM VOCÊ. DE NOVO.',
    title: '{reeleito}',
    sub: 'A aprovação passou de 50%. Você venceu a eleição de 2030 e terá mais quatro anos para terminar o que começou.',
    body: [
      'A vitória veio com margem estreita e uma conta grande. O primeiro ato do novo mandato é a posse. O segundo é abrir a planilha.',
      'O Assessor fez um discurso emocionado. Durou 40 segundos e terminou com "agora são mais quatro anos de Politics 27".',
      'O Rio ainda tem milícia, esgoto, trem ruim e chuva. Mas também tem uma coisa rara: continuidade. Agora é não estragar.'
    ]
  },
  ouro: {
    kicker: 'UM FINAL QUE NINGUÉM ESPERAVA',
    title: 'O RIO DÁ CERTO',
    sub: 'As promessas foram cumpridas, as cadeias fecharam e a aprovação veio com folga. O Rio não virou a Suíça, mas parou de andar para trás.',
    body: [
      'A Baía ainda tem esgoto, mas tem peixe de volta. O trem ainda atrasa, mas chega. O Açu gera emprego e paga compensação. A Serra não enterrou ninguém neste verão.',
      'O jornal internacional chamou o Rio de "case de sucesso". O Assessor corrigiu: "case de sobrevivência". {O_gov} não corrigiu.',
      'No discurso da vitória, você disse que o segredo foi não prometer milagre. O público riu. O secretário da Fazenda não. A conta do próximo governo já está na mesa.'
    ]
  }
};
