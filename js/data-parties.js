/* Câmara federal eleita em 2026, conferida em 04/12/2026.
   Fonte: https://statmapa.com/temas/eleicoes/deputado-federal/
   Dados consultados distribuíam 505 das 513 cadeiras; oito aguardavam atualização.
   Siglas, nomes e números: https://www.tse.jus.br/partidos/partidos-registrados-no-tse/registrados-no-tse
*/
/* ============================================================
   POLITICS 27 — cadastro partidário e cadeiras eleitas em 2026
   ============================================================ */

const REAL_PARTIES = {
  mdb: {
    id: 'mdb', short: 'MDB', name: 'Movimento Democrático Brasileiro', number: '15',
    color: '#2e8b57', spectrum: 'Centro', seats2026: 36,
    perkDesc: '+4 votos no plenário e +3 em Brasília/articulação.',
    perk: { alerj: 4, bras: 3 }
  },
  pt: {
    id: 'pt', short: 'PT', name: 'Partido dos Trabalhadores', number: '13',
    color: '#c41e24', spectrum: 'Esquerda', seats2026: 70,
    perkDesc: '+4 aprovação nas regiões populares e +3 em Brasília.',
    perk: { aprAll: 2, bras: 3 }
  },
  pp: {
    id: 'pp', short: 'PP', name: 'Progressistas', number: '11',
    color: '#1e5ba8', spectrum: 'Centro-direita', seats2026: 41,
    perkDesc: '+5 votos de base e +0,2 bi de fôlego inicial.',
    perk: { alerj: 5, caixa: 0.2 }
  },
  pl: {
    id: 'pl', short: 'PL', name: 'Partido Liberal', number: '22',
    color: '#1d3c78', spectrum: 'Direita', seats2026: 120,
    perkDesc: '+5 em Segurança e +3 votos de base no plenário.',
    perk: { seg: 5, alerj: 3 }
  },
  psd: {
    id: 'psd', short: 'PSD', name: 'Partido Social Democrático', number: '55',
    color: '#2673a8', spectrum: 'Centro', seats2026: 43,
    perkDesc: '+3 votos no plenário e +4 de articulação institucional.',
    perk: { alerj: 3, bras: 4 }
  },
  uniao: {
    id: 'uniao', short: 'UNIÃO', name: 'União Brasil', number: '44',
    color: '#204f96', spectrum: 'Centro-direita', seats2026: 43,
    perkDesc: '+4 votos no plenário e +0,25 bi no caixa/verba inicial.',
    perk: { alerj: 4, caixa: 0.25 }
  },
  pdt: {
    id: 'pdt', short: 'PDT', name: 'Partido Democrático Trabalhista', number: '12',
    color: '#b53a28', spectrum: 'Centro-esquerda', seats2026: 4,
    perkDesc: '+3 aprovação geral e +2 em educação/articulação.',
    perk: { aprAll: 3, alerj: 2 }
  },
  psdb: {
    id: 'psdb', short: 'PSDB', name: 'Partido da Social Democracia Brasileira', number: '45',
    color: '#2468b4', spectrum: 'Centro', seats2026: 11,
    perkDesc: '+0,3 bi no caixa/verba e +2 em gestão fiscal.',
    perk: { caixa: 0.3, bras: 2 }
  },
  psb: {
    id: 'psb', short: 'PSB', name: 'Partido Socialista Brasileiro', number: '40',
    color: '#c94a29', spectrum: 'Centro-esquerda', seats2026: 15,
    perkDesc: '+3 aprovação geral e +3 em Brasília/Executivo.',
    perk: { aprAll: 2, bras: 3, alerj: 2 }
  },
  republicanos: {
    id: 'republicanos', short: 'REPUBLICANOS', name: 'Republicanos', number: '10',
    color: '#1a668a', spectrum: 'Direita', seats2026: 41,
    perkDesc: '+3 em Segurança, +3 votos de base e +0,15 bi.',
    perk: { seg: 3, alerj: 3, caixa: 0.15 }
  },
  psol: {
    id: 'psol', short: 'PSOL', name: 'Partido Socialismo e Liberdade', number: '50',
    color: '#b8860b', spectrum: 'Esquerda', seats2026: 14,
    perkDesc: '+4 aprovação na capital e risco inicial de escândalo menor.',
    perk: { aprCapital: 4, seg: 1, alerj: -1 }
  },
  novo: {
    id: 'novo', short: 'NOVO', name: 'Partido Novo', number: '30',
    color: '#d96b1f', spectrum: 'Direita liberal', seats2026: 10,
    perkDesc: '+0,45 bi de caixa inicial e −2 votos de base inicial.',
    perk: { caixa: 0.45, alerj: -2 }
  },
  pcdob: { id: 'pcdob', short: 'PCdoB', name: 'Partido Comunista do Brasil', number: '65', color: '#d71920', spectrum: 'Esquerda', seats2026: 10, perkDesc: 'Sem bônus partidário adicional nesta versão.', perk: {} },
  pv: { id: 'pv', short: 'PV', name: 'Partido Verde', number: '43', color: '#168b45', spectrum: 'Centro', seats2026: 7, perkDesc: 'Sem bônus partidário adicional nesta versão.', perk: {} },
  pode: { id: 'pode', short: 'PODE', name: 'Podemos', number: '20', color: '#2874a6', spectrum: 'Centro', seats2026: 26, perkDesc: 'Sem bônus partidário adicional nesta versão.', perk: {} },
  avante: { id: 'avante', short: 'AVANTE', name: 'Avante', number: '70', color: '#ef6c28', spectrum: 'Centro', seats2026: 5, perkDesc: 'Sem bônus partidário adicional nesta versão.', perk: {} },
  cidadania: { id: 'cidadania', short: 'CIDADANIA', name: 'Cidadania', number: '23', color: '#e4a623', spectrum: 'Centro', seats2026: null, perkDesc: 'Sem bônus partidário adicional nesta versão.', perk: {} },
  rede: { id: 'rede', short: 'REDE', name: 'Rede Sustentabilidade', number: '18', color: '#2f8e55', spectrum: 'Centro', seats2026: 1, perkDesc: 'Sem bônus partidário adicional nesta versão.', perk: {} },
  prd: { id: 'prd', short: 'PRD', name: 'Partido Renovação Democrática', number: '25', color: '#236c91', spectrum: 'Centro', seats2026: 5, perkDesc: 'Sem bônus partidário adicional nesta versão.', perk: {} },
  solidariedade: { id: 'solidariedade', short: 'SOLIDARIEDADE', name: 'Solidariedade', number: '77', color: '#e6ad22', spectrum: 'Centro', seats2026: 2, perkDesc: 'Sem bônus partidário adicional nesta versão.', perk: {} },
  missao: { id: 'missao', short: 'MISSÃO', name: 'Partido Missão', number: '14', color: '#222222', spectrum: 'Sem classificação', seats2026: 1, perkDesc: 'Sem bônus partidário adicional nesta versão.', perk: {} },
  agir: { id: 'agir', short: 'AGIR', name: 'Agir', number: '36', color: '#f4b223', spectrum: 'Sem classificação', seats2026: null, perkDesc: 'Sem bônus partidário adicional nesta versão.', perk: {} },
  mobiliza: { id: 'mobiliza', short: 'MOBILIZA', name: 'Mobilização Nacional', number: '33', color: '#0095a8', spectrum: 'Sem classificação', seats2026: null, perkDesc: 'Sem bônus partidário adicional nesta versão.', perk: {} },
  dc: { id: 'dc', short: 'DC', name: 'Democracia Cristã', number: '27', color: '#263f79', spectrum: 'Sem classificação', seats2026: null, perkDesc: 'Sem bônus partidário adicional nesta versão.', perk: {} },
  democrata: { id: 'democrata', short: 'DEMOCRATA', name: 'Democrata', number: '35', color: '#343a40', spectrum: 'Sem classificação', seats2026: null, perkDesc: 'Sem bônus partidário adicional nesta versão.', perk: {} },
  pcb: { id: 'pcb', short: 'PCB', name: 'Partido Comunista Brasileiro', number: '21', color: '#b71c1c', spectrum: 'Sem classificação', seats2026: null, perkDesc: 'Sem bônus partidário adicional nesta versão.', perk: {} },
  prtb: { id: 'prtb', short: 'PRTB', name: 'Partido Renovador Trabalhista Brasileiro', number: '28', color: '#253b75', spectrum: 'Sem classificação', seats2026: null, perkDesc: 'Sem bônus partidário adicional nesta versão.', perk: {} },
  pco: { id: 'pco', short: 'PCO', name: 'Partido da Causa Operária', number: '29', color: '#d21c1c', spectrum: 'Sem classificação', seats2026: null, perkDesc: 'Sem bônus partidário adicional nesta versão.', perk: {} },
  pstu: { id: 'pstu', short: 'PSTU', name: 'Partido Socialista dos Trabalhadores Unificado', number: '16', color: '#e12b2b', spectrum: 'Sem classificação', seats2026: null, perkDesc: 'Sem bônus partidário adicional nesta versão.', perk: {} },
  up: { id: 'up', short: 'UP', name: 'Unidade Popular', number: '80', color: '#c52026', spectrum: 'Sem classificação', seats2026: null, perkDesc: 'Sem bônus partidário adicional nesta versão.', perk: {} }
};

/* Principais partidos ordenados pelos maiores contingentes de filiados / força eleitoral em cada UF */
const STATE_PARTY_RANKING = {
  rj: [
    { id: 'pl', note: 'Maior bancada e forte capilaridade na Baixada e Capital' },
    { id: 'mdb', note: 'Tradicional rede de prefeituras fluminenses' },
    { id: 'uniao', note: 'Grande contingente de filiados na Região Metropolitana' },
    { id: 'pp', note: 'Forte presença no interior e base da ALERJ' },
    { id: 'pt', note: 'Base histórica sindical, universitária e metropolitana' },
    { id: 'psd', note: 'Apoio em prefeituras estratégicas e Leste' },
    { id: 'pdt', note: 'Tradição trabalhista fluminense desde Brizola' },
    { id: 'republicanos', note: 'Capilaridade forte na Zona Oeste e Baixada' },
    { id: 'psol', note: 'Votação concentrada na Capital e Niterói' },
    { id: 'psdb', note: 'Base no interior serrano e setor de serviços' },
    { id: 'psb', note: 'Presença regional na Baixada e Norte' },
    { id: 'novo', note: 'Núcleo empresarial e Zona Sul da Capital' }
  ],
  sp: [
    { id: 'mdb', note: 'Maior número de filiados e diretórios municipais em SP' },
    { id: 'pt', note: 'Base histórica no ABC, Capital e sindicatos' },
    { id: 'psdb', note: 'Rede tradicional em prefeituras do interior paulista' },
    { id: 'pl', note: 'Maior bancada na ALESP e forte presença no interior' },
    { id: 'psd', note: 'Maior número de prefeituras paulistas' },
    { id: 'republicanos', note: 'Forte estrutura na Grande SP e interior' },
    { id: 'pp', note: 'Base consolidada no agronegócio do interior' },
    { id: 'uniao', note: 'Capilaridade relevante na Capital e Campinas' },
    { id: 'psb', note: 'Presença forte no litoral e Região Metropolitana' },
    { id: 'pdt', note: 'Tradição trabalhista em polos industriais' },
    { id: 'psol', note: 'Forte votação na Capital e Grande SP' },
    { id: 'novo', note: 'Base em polos tecnológicos e setor financeiro' }
  ],
  ba: [
    { id: 'pt', note: 'Principal força eleitoral e enorme base filiada na Bahia' },
    { id: 'psd', note: 'Maior rede de prefeitos no interior baiano' },
    { id: 'uniao', note: 'Forte estrutura em Salvador e municípios do centro-sul' },
    { id: 'pp', note: 'Tradicional presença na ALBA e no Oeste/Sertão' },
    { id: 'mdb', note: 'Diretórios consolidados em todo o interior' },
    { id: 'pdt', note: 'Presença histórica em Salvador e Recôncavo' },
    { id: 'psb', note: 'Apoio no Norte baiano e São Francisco' },
    { id: 'republicanos', note: 'Base crescente na RMS e interior' },
    { id: 'pl', note: 'Presença concentrada no Oeste e grandes cidades' },
    { id: 'psdb', note: 'Núcleos municipais no Sul e Chapada' },
    { id: 'psol', note: 'Presença universitária em Salvador' },
    { id: 'novo', note: 'Núcleo urbano em Salvador e polo agro' }
  ],
  mt: [
    { id: 'mdb', note: 'Maior número de filiados históricos em Mato Grosso' },
    { id: 'pl', note: 'Principal força eleitoral no Médio-Norte e Sul do agro' },
    { id: 'uniao', note: 'Forte estrutura estadual na Baixada Cuiabana' },
    { id: 'pp', note: 'Base consolidada em municípios produtores de grãos' },
    { id: 'psd', note: 'Presença forte na ALMT e prefeituras do Norte' },
    { id: 'republicanos', note: 'Crescimento em Cuiabá, Várzea Grande e Sinop' },
    { id: 'pt', note: 'Base em sindicatos rurais, servidores e Cuiabá' },
    { id: 'psdb', note: 'Diretórios tradicionais no Araguaia e Pantanal' },
    { id: 'pdt', note: 'Presença regional no Sul e Pantanal' },
    { id: 'psb', note: 'Núcleos em cidades-polo do interior' },
    { id: 'novo', note: 'Setor agroexportador e empresarial' },
    { id: 'psol', note: 'Atuação focada em Cuiabá e meio ambiente' }
  ],
  rs: [
    { id: 'mdb', note: 'Maior partido em filiados e prefeituras no Rio Grande do Sul' },
    { id: 'pp', note: 'Segunda maior força histórica na Serra, Planalto e Campanha' },
    { id: 'pt', note: 'Grande base metropolitana, sindical e na Fronteira' },
    { id: 'pdt', note: 'Tradição trabalhista gaúcha com forte capilaridade' },
    { id: 'psdb', note: 'Forte presença institucional e em cidades-polo' },
    { id: 'pl', note: 'Crescimento forte na Serra, Vale dos Sinos e Interior' },
    { id: 'psd', note: 'Base municipalista crescente no Norte e Centro' },
    { id: 'psb', note: 'Presença em Porto Alegre e Região Metropolitana' },
    { id: 'uniao', note: 'Diretórios regionais no Litoral e Planalto' },
    { id: 'republicanos', note: 'Forte atuação em Porto Alegre e Metro' },
    { id: 'novo', note: 'Base empresarial em Porto Alegre e Serra' },
    { id: 'psol', note: 'Forte votação na Capital e meio universitário' }
  ],
  ce: [
    { id: 'pt', note: 'Maior força estadual atual e ampla base no Cariri e RMF' },
    { id: 'pdt', note: 'Histórica capilaridade em todo o Ceará e Sobral' },
    { id: 'mdb', note: 'Tradicional rede de lideranças no Sertão Central' },
    { id: 'psd', note: 'Forte presença de prefeitos no interior cearense' },
    { id: 'pp', note: 'Base consolidada na ALECE e municípios do Norte' },
    { id: 'uniao', note: 'Presença relevante em Fortaleza e Litoral' },
    { id: 'psb', note: 'Base forte na Região Norte e Metropolitana' },
    { id: 'pl', note: 'Votação expressiva em Fortaleza e Região Metropolitana' },
    { id: 'republicanos', note: 'Diretórios ativos em Fortaleza e Cariri' },
    { id: 'psdb', note: 'Base tradicional em municípios do Litoral' },
    { id: 'psol', note: 'Atuação concentrada em Fortaleza' },
    { id: 'novo', note: 'Núcleo urbano na Capital' }
  ],
  mg: [
    { id: 'mdb', note: 'Maior número de filiados e diretórios municipais em Minas' },
    { id: 'pt', note: 'Grande base na RMBH, Vale do Aço, Norte e Jequitinhonha' },
    { id: 'psd', note: 'Maior rede atual de prefeituras mineiras e bancada na ALMG' },
    { id: 'pp', note: 'Forte presença no Sul de Minas e Triângulo' },
    { id: 'pl', note: 'Grande votação na RMBH, Triângulo e Zona da Mata' },
    { id: 'psdb', note: 'Tradicional estrutura administrativa no estado' },
    { id: 'uniao', note: 'Capilaridade no Triângulo e Centro-Oeste mineiro' },
    { id: 'republicanos', note: 'Presença forte na RMBH e cidades médias' },
    { id: 'pdt', note: 'Base trabalhista na Zona da Mata e RMBH' },
    { id: 'novo', note: 'Forte base em Belo Horizonte e setor produtivo' },
    { id: 'psb', note: 'Presença em polos regionais de Minas' },
    { id: 'psol', note: 'Núcleos urbanos em BH e Juiz de Fora' }
  ],
  br: [
    { id: 'mdb', note: 'Maior número de filiados do país e forte capilaridade municipal' },
    { id: 'pt', note: 'Segunda maior base de filiados e forte presença nacional' },
    { id: 'pp', note: 'Grande peso no Congresso e prefeituras pelo Brasil' },
    { id: 'pl', note: 'Maior bancada na Câmara dos Deputados' },
    { id: 'psd', note: 'Maior número de prefeituras no país e força no Senado' },
    { id: 'uniao', note: 'Uma das maiores bancadas federais e fundos partidários' },
    { id: 'psdb', note: 'Capilaridade histórica nacional' },
    { id: 'pdt', note: 'Presença nacional tradicional' },
    { id: 'republicanos', note: 'Bancada expressiva no Congresso e grandes centros' },
    { id: 'psb', note: 'Base consolidada no Nordeste e Sudeste' },
    { id: 'psol', note: 'Presença concentrada nas capitais' },
    { id: 'novo', note: 'Atuação focada em grandes centros e pauta fiscal' }
  ]
};

function getPartyListForTerritory(territoryId, state = null) {
  const ordered = Object.values(REAL_PARTIES);
  ordered.sort((a, b) => (b.seats2026 ?? -1) - (a.seats2026 ?? -1) || a.short.localeCompare(b.short, 'pt-BR'));
  const custom = Array.isArray(state?.customParties) ? state.customParties : [];
  return [...ordered, ...custom].map((p, idx) => ({ ...p, rank: idx + 1,
    stateNote: p.isCustom ? 'Criado por você nesta carreira' : 'Legenda partidária registrada no TSE'
  }));
}

function getPartySizeLabel(p) {
  if (p?.isCustom) return 'Partido da carreira';
  if (p?.seats2026 == null) return 'Sem cadeira confirmada';
  return `${p.seats2026} ${p.seats2026 === 1 ? 'cadeira' : 'cadeiras'} na Câmara em 2026`;
}
