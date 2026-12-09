/* ============================================================
   POLITICS 27 — motor do jogo (multi-cargos, multi-estados, carreira)
   Estado, efeitos, turnos, crises, eventos, eleição, relatórios.
   ============================================================ */

const EMAILS = [
  ...EMAILS_A,
  ...EMAILS_B,
  ...EMAILS_EXTRA_2027,
  ...EMAILS_EXTRA_2028,
  ...EMAILS_EXTRA_2029,
  ...EMAILS_EXTRA_2030
];
const EMAIL_BY_ID = Object.fromEntries(EMAILS.map(e => [e.id, e]));

const RISK_LABELS = {
  encostas: 'Encostas',
  saneamento: 'Saneamento',
  mobilidade: 'Mobilidade',
  seguranca: 'Segurança',
  contas: 'Contas',
  escandalo: 'Escândalo',
  ambiente: 'Ambiente'
};

const RISK_AREAS = Object.keys(RISK_LABELS);

const RISK_HINTS = {
  encostas: 'Chuva forte na Serra pode cobrar a conta em encostas e deslizamentos.',
  saneamento: 'Esgoto e água parada viram epidemia antes da próxima estação.',
  mobilidade: 'Trem e ônibus param, e a cidade cobra na catraca.',
  seguranca: 'O crime organizado aproveita o vácuo de policiamento.',
  contas: 'Caixa curto vira calote, greve e manchete de calamidade.',
  escandalo: 'A papelada pode virar manchete na edição de domingo.',
  ambiente: 'A Baía e as licenças ambientais cobram juros no verão.'
};

/* Institutos fictícios de pesquisa. O nome muda por semente/turno. */
const POLL_INSTITUTES = ['DataFolha 97', 'Ibope 97', 'Instituto Guanabara', 'Pesquisa Nacional 97', 'DataPalácio'];

/* Aviso preventivo da Defesa Civil: dispara uma vez por área/limiar. */
function checkRiskAlerts(s) {
  if (!s) return [];
  if (!s.flags) s.flags = {};
  const out = [];
  RISK_AREAS.forEach(area => {
    const v = Number(s.risk && s.risk[area]) || 0;
    const level = v >= 75 ? 75 : v >= 55 ? 55 : 0;
    if (!level) return;
    const key = `riskAlert_${area}_${level}`;
    if (s.flags[key]) return;
    s.flags[key] = true;
    out.push({ area, value: v, level });
  });
  return out;
}

const START = {
  caixa: 4.8,
  seg: 52,
  alerj: 39,
  bras: 48,
  esc: 0,
  apr: { capital: 38, baixada: 44, leste: 40, serrana: 46, norte: 45, sul: 42, lagos: 47 }
};

function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }

function mulberry32(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

function seedStream(seed, salt) {
  let h = (Number(seed) || 0) >>> 0;
  const str = String(salt);
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 16777619) >>> 0;
  }
  h = Math.imul(h ^ 0x9e3779b9, 2654435761) >>> 0;
  return mulberry32(h);
}

function pickWeighted(rand, items, weights) {
  const total = weights.reduce((a, b) => a + Math.max(0, b), 0);
  if (!total) return items[0];
  let r = rand() * total;
  for (let i = 0; i < items.length; i++) {
    r -= Math.max(0, weights[i]);
    if (r <= 0) return items[i];
  }
  return items[items.length - 1];
}

/* ---------- Resolução dinâmica de Cargo, Território e Partido ---------- */

function getRoleCfg(s) {
  const id = (s && s.roleId) || 'dep_federal';
  return (typeof ROLES !== 'undefined' && ROLES[id]) || {
    id: 'dep_federal', paradigm: 'legislative', titleM: 'Deputado Federal', titleF: 'Deputada Federal',
    winThreshold: 40, goldThreshold: 56
  };
}

function getTerritoryCfg(s) {
  const role = getRoleCfg(s);
  const tid = role.fixedTerritory || (s && s.territoryId) || 'rj';
  return (typeof TERRITORY_MAP_FALLBACK !== 'undefined' && TERRITORY_MAP_FALLBACK) ||
    (typeof TERRITORIES !== 'undefined' && TERRITORIES[tid]) || {
      id: 'rj', uf: 'RJ', name: 'Rio de Janeiro', capital: 'Rio de Janeiro',
      mainRegionKey: 'capital', palace: 'Palácio Guanabara', assemblyName: 'ALERJ',
      assemblySeats: 70, cityCouncilName: 'Câmara', cityCouncilSeats: 51,
      paperName: 'O GLOBO DO RIO', opponent: { name: 'Bruno Machado', role: 'Oposição' },
      regions: REGIONS, chains: CHAINS, promises: PROMISES, promiseReviews: PROMISE_REVIEWS
    };
}

function getPartyCfg(s) {
  const pid = (s && s.partyId) || 'mdb';
  const custom = s && Array.isArray(s.customParties) ? s.customParties.find(p => p.id === pid) : null;
  if (custom) return custom;
  return (typeof REAL_PARTIES !== 'undefined' && REAL_PARTIES[pid]) || {
    id: 'pfd', short: 'PFD', name: 'Partido Fluminense Democrático', number: '97', color: '#2a6fb0', perk: {}
  };
}

/* ---------- Comissões (Legislativo) ---------- */
function getCommitteeCfg(s) {
  const id = s && s.committees ? s.committees.chair : null;
  if (!id || typeof COMMITTEES === 'undefined') return null;
  return COMMITTEES.find(c => c.id === id) || null;
}

function assignCommittee(s) {
  if (!s) return null;
  if (!s.committees) s.committees = {};
  const role = getRoleCfg(s);
  if (role.paradigm !== 'legislative') return null;
  if (s.committees.chair) return getCommitteeCfg(s);
  const rand = seedStream(s.seed, `committee:${s.roleId}:${s.territoryId}:${s.partyId}`);
  const pick = COMMITTEES[Math.floor(rand() * COMMITTEES.length)] || COMMITTEES[0];
  s.committees.chair = pick.id;
  s.committees.assignedTurn = s.turn;
  return pick;
}

function getCommitteeStepDiscount(s) {
  const c = getCommitteeCfg(s);
  return c && c.perk ? (Number(c.perk.stepDiscount) || 0) : 0;
}

/* ---------- Conselho de Ministros (Executivo) ---------- */
function defaultMinisters() {
  const out = {};
  if (typeof MINISTRIES === 'undefined') return out;
  MINISTRIES.forEach(m => { out[m.id] = m.cast; });
  return out;
}

function getMinisterList(s) {
  const map = (s && s.ministers) || {};
  if (typeof MINISTRIES === 'undefined') return [];
  return MINISTRIES.map(m => {
    const cast = map[m.id] || m.cast;
    return { ...m, cast, trust: Number(s?.trust?.[cast] ?? 50) };
  });
}

function setMinister(s, ministryId, castId) {
  if (!s || !ministryId || !castId) return false;
  if (!s.ministers) s.ministers = defaultMinisters();
  if (s.ministers[ministryId] === castId) return false;
  s.ministers[ministryId] = castId;
  s.history.push({
    turn: s.turn,
    subject: `Conselho de Ministros — ${ministryId}`,
    label: `Novo titular: ${castId}`,
    deltas: [],
    result: 'A pasta trocou de mãos. O novo titular pediu um café e um orçamento.'
  });
  return true;
}

function applyMinisters(s) {
  if (!s || getRoleCfg(s).paradigm !== 'executive') return;
  if (!s.ministers) s.ministers = defaultMinisters();
  getMinisterList(s).forEach(m => {
    const trust = clamp(Number(s.trust?.[m.cast] ?? 50), 0, 100);
    const perf = trust >= 60 ? 1 : (trust < 35 ? -1 : 0);
    if (!perf) return;
    if (m.metric === 'caixa') s.caixa += perf * 0.02;
    else if (s[m.metric] !== undefined) s[m.metric] = clamp(s[m.metric] + perf, 0, 100);
    if (perf < 0) {
      s.risk.escandalo = clamp((s.risk.escandalo || 0) + 1, 0, 100);
    }
  });
}

function getDifficultyCfg(s) {
  const id = (s && s.difficulty) || DEFAULT_DIFFICULTY;
  if (typeof DIFFICULTIES !== 'undefined' && DIFFICULTIES[id]) return DIFFICULTIES[id];
  return {
    id: 'normal', label: 'Normal', stars: 3, desc: '',
    start: { caixa: 0, seg: 0, bras: 0, alerj: 0, aprAll: 0 },
    crisisChanceMult: 1, eventChanceMult: 1, winDelta: 0, goldDelta: 0,
    scandalMult: 1, segDrift: -1, blackSwan: false, undo: true, saveMode: 'multi'
  };
}

/* Sorteia o cisne negro da run pela semente (turno 6–13). */
function planBlackSwan(seed) {
  if (typeof BLACK_SWANS === 'undefined' || !BLACK_SWANS.length) return null;
  const rand = seedStream(seed, 'blackswan');
  const turn = 6 + Math.floor(rand() * 8);
  const swan = BLACK_SWANS[Math.floor(rand() * BLACK_SWANS.length)];
  return { turn, id: swan.id };
}

/* ============================================================
   AGENDADOR DE CONSEQUÊNCIAS
   Base para crises em dominó, emendas-bomba, MP, arcos e cobranças.
   Cada entrada: { id, t, type, payload }. Handlers se registram em
   SCHEDULED_HANDLERS[type] = (s, payload, entry) => string|null.
   ============================================================ */
const SCHEDULED_HANDLERS = {};

function scheduleEvent(s, type, payload = null, turnsAhead = 1) {
  if (!s) return null;
  if (!Array.isArray(s.scheduled)) s.scheduled = [];
  const entry = {
    id: `sch_${s.turn}_${s.scheduled.length}_${type}`,
    t: Math.max(0, Number(s.turn) + Math.max(0, Number(turnsAhead) || 0)),
    type,
    payload: payload || null
  };
  s.scheduled.push(entry);
  return entry;
}

SCHEDULED_HANDLERS.crisis_child = function (s, payload) {
  const area = payload && payload.area;
  const used = s.crisesUsed || [];
  let pool = CRISES.filter(c => c.riskArea === area && !used.includes(c.id));
  if (!pool.length) pool = CRISES.filter(c => !used.includes(c.id));
  if (!pool.length) return null;
  const rand = seedStream(s.seed, `child:${s.turn}:${area || 'any'}`);
  const child = pool[Math.floor(rand() * pool.length)];
  s.crisesUsed.push(child.id);
  s.crisisCount = s.crisesUsed.length;
  s.flags.pendingChildCrisis = child.id;
  return `Dominó: a crise de ${RISK_LABELS[area] || 'antes'} gerou um novo problema.`;
};

/* Fact-check agendado: entra na próxima edição do jornal. */
SCHEDULED_HANDLERS.factcheck = function (s, payload) {
  if (!payload) return null;
  if (!Array.isArray(s.factChecks)) s.factChecks = [];
  s.factChecks.push({
    promise: payload.promise || 'promessa',
    ok: !!payload.ok,
    turn: s.turn
  });
  return `Fact-check publicado sobre "${payload.promise}": ${payload.ok ? 'confere' : 'não confere'}.`;
};

/* Emenda-bomba: a oposição acopla um custo ao projeto aceito. */
SCHEDULED_HANDLERS.poison_pill = function (s, payload) {
  if (!payload) return null;
  const proj = (s.activeProjects || []).find(p => p.id === payload.projectId);
  if (!proj || (proj.stage || 1) >= (proj.maxStage || 3)) return null;
  s.flags.poisonPill = payload;
  return `Emenda-bomba na mesa: "${payload.title}" recebeu um jabuti orçamentário.`;
};

/* Medida provisória do Executivo caduca se não for ratificada. */
SCHEDULED_HANDLERS.mp_expire = function (s, payload) {
  if (!payload) return null;
  const proj = (s.activeProjects || []).find(p => p.id === payload.projectId);
  if (!proj || (proj.stage || 1) >= (proj.maxStage || 3)) return null;
  s.flags.mpExpire = payload;
  return `MP de "${payload.title}" caduca nesta semana se o Congresso não votar.`;
};

/* Veto do Executivo a projeto concluído no Legislativo. */
SCHEDULED_HANDLERS.veto = function (s, payload) {
  if (!payload) return null;
  s.flags.vetoPending = payload;
  return `Veto do Executivo ao projeto "${payload.title}" volta ao plenário.`;
};

/* Arcos narrativos (Bruno e equipe) agendados pela semente. */
SCHEDULED_HANDLERS.arc = function (s, payload) {
  if (!payload) return null;
  s.flags.pendingArc = payload;
  if (payload.id === 'bruno') return 'Bruno Machado volta ao noticiário.';
  return 'O gabinete tem uma conversa pendente.';
};

function getScheduledFor(s, turn) {
  if (!s || !Array.isArray(s.scheduled)) return [];
  return s.scheduled.filter(e => e.t === turn);
}

function processScheduled(s) {
  if (!s || !Array.isArray(s.scheduled) || !s.scheduled.length) return [];
  const due = s.scheduled.filter(e => e.t <= s.turn);
  s.scheduled = s.scheduled.filter(e => e.t > s.turn);
  const notes = [];
  due.forEach(entry => {
    const handler = SCHEDULED_HANDLERS[entry.type];
    if (typeof handler === 'function') {
      try {
        const note = handler(s, entry.payload, entry);
        if (note) notes.push(note);
      } catch (err) {
        console.warn('[Politics 27] Falha no evento agendado', entry.type, err);
      }
    }
  });
  return notes;
}

function getRegionsMap(s) {
  const ter = getTerritoryCfg(s);
  return ter.regions || REGIONS;
}

function getRegionKeys(s) {
  return Object.keys(getRegionsMap(s));
}

function getChainsMap(s) {
  const role = getRoleCfg(s);
  const ter = getTerritoryCfg(s);
  if (role.paradigm === 'legislative' && role.chains) return role.chains;
  if (role.id === 'presidente' && ter.chains) return ter.chains;
  return ter.chains || CHAINS;
}

function getPromisesList(s) {
  const role = getRoleCfg(s);
  const ter = getTerritoryCfg(s);
  if (role.paradigm === 'legislative' && role.promises) return role.promises;
  return ter.promises || PROMISES;
}

function getPromiseReviewsMap(s) {
  const role = getRoleCfg(s);
  const ter = getTerritoryCfg(s);
  if (role.paradigm === 'legislative' && role.promises) {
    if (!role._reviews && typeof makePromiseReviewsFromList === 'function') {
      role._reviews = makePromiseReviewsFromList(role.promises);
    }
    return role._reviews || PROMISE_REVIEWS;
  }
  return ter.promiseReviews || PROMISE_REVIEWS;
}

function getHouseMax(s) {
  const role = getRoleCfg(s);
  const ter = getTerritoryCfg(s);
  const m = role.metrics?.alerj;
  if (m && m.fixedMax) return m.fixedMax;
  if (m && m.maxKey && ter[m.maxKey]) return ter[m.maxKey];
  return ter.assemblySeats || 70;
}

function getMetricLabel(s, key) {
  const role = getRoleCfg(s);
  const ter = getTerritoryCfg(s);
  const m = role.metrics?.[key];
  if (!m) {
    return { caixa: 'Caixa', seg: 'Segurança', apr: 'Aprovação', alerj: ter.assemblyName || 'ALERJ', bras: 'Brasília', esc: 'Escândalo' }[key] || key;
  }
  if (key === 'alerj' && role.id === 'dep_estadual') return ter.assemblyName || m.label;
  if (key === 'alerj' && role.id === 'vereador') return ter.cityCouncilName || m.label;
  if (key === 'alerj' && role.id === 'governador') return ter.assemblyName || m.label;
  return m.label;
}

function createState(promises, seed, cfg = {}) {
  const roleId = (typeof ROLES !== 'undefined' && ROLES[cfg.roleId]) ? cfg.roleId : 'dep_federal';
  const role = (typeof ROLES !== 'undefined' && ROLES[roleId]) || { id: 'dep_federal', paradigm: 'legislative' };
  const territoryId = role.fixedTerritory || cfg.territoryId || 'rj';
  const partyId = cfg.partyId || (typeof STATE_PARTY_RANKING !== 'undefined' && STATE_PARTY_RANKING[territoryId]?.[0]?.id) || 'mdb';
  const mode = cfg.mode || 'career';
  const difficultyId = cfg.difficulty || DEFAULT_DIFFICULTY;
  const diff = (typeof DIFFICULTIES !== 'undefined' && DIFFICULTIES[difficultyId]) || null;
  const career = cfg.career || { terms: [], partyHistory: [partyId], politicalCapital: 0 };
  if (!Array.isArray(career.customParties)) career.customParties = [];

  const ter = (typeof TERRITORIES !== 'undefined' && TERRITORIES[territoryId]) || null;
  const regMap = (ter && ter.regions) || REGIONS;
  const aprInit = {};
  Object.entries(regMap).forEach(([k, r]) => {
    aprInit[k] = r.startApr ?? START.apr[k] ?? 43;
  });

  const baseMetrics = role.startMetrics || { caixa: START.caixa, seg: START.seg, alerj: START.alerj, bras: START.bras };
  const chainsInit = {};
  const chainsMap = (role.paradigm === 'legislative' && role.chains) ? role.chains : ((ter && ter.chains) || CHAINS);
  Object.keys(chainsMap).forEach(k => { chainsInit[k] = 0; });

  const s = {
    mode,
    roleId,
    territoryId,
    partyId,
    customParties: career.customParties,
    difficulty: difficultyId,
    career,
    turn: 0,
    playerName: 'Governador',
    avatar: 'gov1',
    gender: 'm',
    caixa: baseMetrics.caixa,
    seg: baseMetrics.seg,
    alerj: baseMetrics.alerj,
    bras: baseMetrics.bras,
    esc: 0,
    apr: aprInit,
    approval: 0,
    flags: {},
    trust: {
      vania: 55, otavio: 50, braga: 50, lucia: 50, beatriz: 50,
      mauro: 50, caio: 50, vilela: 50, henrique: 55, bruno: 20,
      nelson: 40, marta: 40, vera: 40, vidal: 40, reis: 40,
      ze: 60, assessor: 70, fazenda: 45, empresario: 25
    },
    risk: {
      encostas: 14, saneamento: 20, mobilidade: 16, seguranca: 12,
      contas: 22, escandalo: 0, ambiente: 14
    },
    emailPicks: {},
    crisisCount: 0,
    eventCount: 0,
    chains: chainsInit,
    promises: (promises || []).slice(),
    promiseReviewsDone: [],
    activeProjects: [],
    legislativeBills: [],
    rejectedProjects: [],
    proposalsOffered: [],
    proposalsOfferedTurns: [],
    recurring: [],
    recurringLog: [],
    lastRecurring: null,
    inbox: [],
    emailLog: [],
    history: [],
    pending: [],
    scheduled: [],
    crisesUsed: [],
    eventsUsed: [],
    headlineEditions: [],
    journalHistory: { authors: [], headlines: [], readers: [], notes: [] },
    relations: {},
    polls: [],
    aprHistory: [],
    timeline: [],
    factChecks: [],
    achievements: [],
    teamArcsFired: [],
    heritage: null,
    committees: {},
    ministers: {},
    loans: [],
    budgetTurn: -1,
    tourTurn: -1,
    turnNotes: [],
    salariosAtrasados: 0,
    turnStart: null,
    lastReport: '',
    lastReportTurn: null,
    lastHeadlines: [],
    lastElection: null,
    debate: null,
    crisisPending: null,
    crisisResolving: false,
    eventPending: null,
    eventResolving: false,
    processing: false,
    gameOver: false,
    ending: null,
    seed: seed || Math.floor(Math.random() * 1e9),
    rand: null
  };

  /* Ajusta base da assembleia para estados com casa maior/menor */
  if (role.id === 'governador' || role.id === 'dep_estadual') {
    const seats = getHouseMax(s);
    s.alerj = Math.round(seats * 0.56);
  } else if (role.id === 'vereador') {
    const seats = getHouseMax(s);
    s.alerj = Math.round(seats * 0.54);
  }

  /* Aplica a régua da dificuldade escolhida antes de qualquer bônus */
  if (diff && diff.start) {
    const d = diff.start;
    s.caixa += Number(d.caixa) || 0;
    s.seg = clamp(s.seg + (Number(d.seg) || 0), 0, 100);
    s.bras = clamp(s.bras + (Number(d.bras) || 0), 0, 100);
    s.alerj = clamp(s.alerj + (Number(d.alerj) || 0), 0, getHouseMax(s));
    const aprDelta = Number(d.aprAll) || 0;
    if (aprDelta) Object.keys(s.apr).forEach(k => { s.apr[k] = clamp(s.apr[k] + aprDelta, 0, 100); });
  }

  /* Bônus leve de capital político de mandatos anteriores no Modo Carreira */
  const capBonus = Math.min(8, Number(career.politicalCapital) || 0);
  if (capBonus > 0) {
    s.seg = clamp(s.seg + Math.round(capBonus * 0.5), 0, 100);
    s.bras = clamp(s.bras + Math.round(capBonus * 0.5), 0, 100);
    Object.keys(s.apr).forEach(k => { s.apr[k] = clamp(s.apr[k] + Math.round(capBonus * 0.4), 0, 100); });
  }

  /* Perks de NG+ escolhidos no avanço de carreira (árvore com pré-requisitos) */
  const perks = Array.isArray(career.perks) ? career.perks : [];
  if (perks.includes('caixa')) s.caixa += 0.6;
  if (perks.includes('base')) {
    s.alerj = clamp(s.alerj + 4, 0, getHouseMax(s));
    if (s.trust.vilela !== undefined) s.trust.vilela = clamp(s.trust.vilela + 4, 0, 100);
  }
  if (perks.includes('popular')) Object.keys(s.apr).forEach(k => { s.apr[k] = clamp(s.apr[k] + 3, 0, 100); });
  if (perks.includes('imprensa') && typeof JOURNALISTS !== 'undefined') {
    JOURNALISTS.forEach(j => { s.relations[j.id] = 65; });
  }
  if (perks.includes('maquina')) {
    s.caixa += 1.0;
    s.alerj = clamp(s.alerj + 6, 0, getHouseMax(s));
  }

  /* Aplica bônus inicial do partido real escolhido */
  const party = getPartyCfg(s);
  if (party && party.perk) {
    const pk = party.perk;
    if (pk.caixa) s.caixa += pk.caixa;
    if (pk.seg) s.seg = clamp(s.seg + pk.seg, 0, 100);
    if (pk.bras) s.bras = clamp(s.bras + pk.bras, 0, 100);
    if (pk.alerj) s.alerj = clamp(s.alerj + pk.alerj, 0, getHouseMax(s));
    if (pk.aprAll) Object.keys(s.apr).forEach(k => { s.apr[k] = clamp(s.apr[k] + pk.aprAll, 0, 100); });
    if (pk.aprCapital) {
      const capKey = getTerritoryCfg(s).mainRegionKey || 'capital';
      if (s.apr[capKey] !== undefined) s.apr[capKey] = clamp(s.apr[capKey] + pk.aprCapital, 0, 100);
    }
  }

  s.rand = mulberry32(s.seed);
  s.blackSwan = (diff && diff.blackSwan) ? planBlackSwan(s.seed) : null;
  if (role.paradigm === 'legislative') assignCommittee(s);
  else if (role.paradigm === 'executive') s.ministers = defaultMinisters();
  recomputeApproval(s);
  return s;
}

function getHouseName(s) {
  const role = getRoleCfg(s);
  const ter = getTerritoryCfg(s);
  if (role.id === 'vereador') return ter.cityCouncilName || `Câmara de ${ter.capital}`;
  if (role.id === 'dep_federal') return 'Câmara dos Deputados';
  if (role.id === 'senador') return 'Senado Federal';
  if (role.id === 'presidente') return 'Congresso Nacional';
  return ter.assemblyName || 'ALERJ';
}

function getPalaceName(s) {
  const role = getRoleCfg(s);
  const ter = getTerritoryCfg(s);
  if (role.id === 'vereador') return `Prefeitura de ${ter.capital}`;
  if (role.id === 'dep_federal') return 'Câmara dos Deputados';
  if (role.id === 'senador') return 'Senado Federal';
  if (role.id === 'presidente') return 'Palácio do Planalto';
  return ter.palace || 'Palácio';
}

function adaptTextToContext(text, s) {
  let out = formatGovText(text, s);
  const role = getRoleCfg(s);
  const ter = getTerritoryCfg(s);
  if (role.id === 'governador' && ter.id === 'rj') return out;
  const house = getHouseName(s);
  const palace = getPalaceName(s);
  const mainReg = getRegionsMap(s)[ter.mainRegionKey || Object.keys(getRegionsMap(s))[0]]?.short || ter.capital;
  out = out
    .replace(/\bALERJ\b/g, house)
    .replace(/\bPalácio Guanabara\b/g, palace)
    .replace(/\bBaixada Fluminense\b/g, `região metropolitana de ${ter.capital}`)
    .replace(/\bBaixada\b/g, mainReg)
    .replace(/\bCopacabana\b/g, `orla de ${ter.capital}`)
    .replace(/\bCedae\b/g, 'companhia de água')
    .replace(/\bSuperVia\b/g, 'concessionária ferroviária')
    .replace(/\bEstado do Rio de Janeiro\b/g, ter.name)
    .replace(/\bEstado do Rio\b/g, ter.name)
    .replace(/\bRio de Janeiro\b/g, ter.capital)
    .replace(/\bfluminense\b/gi, role.id === 'presidente' ? 'nacional' : 'estadual');
  return out;
}

function getGovTitle(s) {
  const role = getRoleCfg(s);
  const f = Boolean(s && s.gender === 'f');
  return f ? (role.titleF || 'Governadora') : (role.titleM || 'Governador');
}

function formatGovText(text, s) {
  const f = Boolean(s && s.gender === 'f');
  const role = getRoleCfg(s);
  const ter = getTerritoryCfg(s);
  const party = getPartyCfg(s);
  const title = getGovTitle(s);
  const titleLow = title.toLowerCase();
  const oTitle = f ? `a ${titleLow}` : `o ${titleLow}`;
  const OTitle = f ? `A ${titleLow}` : `O ${titleLow}`;
  const doTitle = f ? `da ${titleLow}` : `do ${titleLow}`;
  const aoTitle = f ? `à ${titleLow}` : `ao ${titleLow}`;
  const execTitle = role.id === 'vereador' ? 'prefeito(a)' : (role.id === 'presidente' ? 'Congresso' : 'governador(a)');
  const houseName = getHouseName(s);
  const palaceName = getPalaceName(s);

  const map = {
    '{o_gov}': oTitle,
    '{O_gov}': OTitle,
    '{gov}': titleLow,
    '{Gov}': title,
    '{cargo}': title,
    '{do_gov}': doTitle,
    '{ao_gov}': aoTitle,
    '{reeleito}': f ? 'REELEITA' : 'REELEITO',
    '{derrotado}': f ? 'DERROTADA' : 'DERROTADO',
    '{preso}': f ? 'PRESA' : 'PRESO',
    '{bem_vindo}': f ? 'Bem-vinda' : 'Bem-vindo',
    '{estado}': ter.name,
    '{uf}': ter.uf,
    '{capital}': ter.capital,
    '{assembleia}': houseName,
    '{palacio}': palaceName,
    '{chefe_exec}': execTitle,
    '{partido}': party.short
  };
  return String(text ?? '').replace(/\{(o_gov|O_gov|gov|Gov|cargo|do_gov|ao_gov|reeleito|derrotado|preso|bem_vindo|estado|uf|capital|assembleia|palacio|chefe_exec|partido)\}/g, m => map[m] || m);
}

function snapshotState(s) {
  return {
    caixa: s.caixa, seg: s.seg, alerj: s.alerj, bras: s.bras, esc: s.esc,
    apr: { ...s.apr }, approval: s.approval, chains: { ...s.chains },
    salariosAtrasados: s.salariosAtrasados
  };
}

function recomputeApproval(s) {
  const regMap = getRegionsMap(s);
  let total = 0, weight = 0;
  for (const k of Object.keys(regMap)) {
    total += (s.apr[k] ?? 45) * (regMap[k].weight || 1);
    weight += (regMap[k].weight || 1);
  }
  s.approval = weight ? total / weight : 0;
}

function fmtMoney(v) {
  const sign = v < 0 ? '-' : '';
  return `${sign}R$ ${Math.abs(v).toFixed(1).replace('.', ',')} bi`;
}

function fmtMonthly(m) {
  const val = Math.round(Math.abs(m));
  const sign = m < 0 ? '−' : '+';
  return `${sign}R$ ${val} mi/mês`;
}

function fmtQuarterly(bi) {
  const sign = bi < 0 ? '−' : '+';
  const abs = Math.abs(bi);
  const dec = abs > 0 && abs < 0.1 ? 2 : 1;
  return `${sign}R$ ${abs.toFixed(dec).replace('.', ',')} bi`;
}

function getActiveRecurring(s) {
  if (!s || !Array.isArray(s.recurring)) return [];
  return s.recurring.filter(r => r.until == null || s.turn <= r.until);
}

function getRecurringMonthlyTotal(s) {
  return getActiveRecurring(s).reduce((sum, r) => sum + (Number(r.monthly) || 0), 0);
}

function fmtDelta(v, suffix = '') {
  if (!v) return '0' + suffix;
  const sign = v > 0 ? '+' : '';
  return `${sign}${v.toFixed(1).replace('.', ',')}${suffix}`;
}

function fmtPct(v) { return `${Math.round(v)}%`; }

function getTurnLabel(t, s = null) {
  const state = s || (typeof G !== 'undefined' ? G : null);
  const role = getRoleCfg(state);
  if (role.turnLabels && role.turnLabels[t]) return role.turnLabels[t];
  return TURN_LABELS[t] || 'Fim do mandato';
}

function getForecast(t, s = null) {
  const role = getRoleCfg(s);
  if (role.id === 'senador') {
    const f = [
      'Pauta de sabatinas e reformas econômicas no Senado Federal.',
      'Negociação da LDO e emendas de comissão com governadores.',
      'Pressão das bases no estado e votações no plenário azul.',
      'Fechamento semestral das emendas e balanço nas regiões.'
    ];
    return f[t % 4];
  }
  if (role.paradigm === 'legislative') {
    const f = [
      'Abertura de comissões e disputa por relatorias no plenário.',
      'Orçamento em pauta: liberação de emendas vira moeda de voto.',
      'Cobrança das bases regionais e audiências públicas na Casa.',
      'Prestação de contas anual de emendas e fechamento da pauta.'
    ];
    return f[t % 4];
  }
  if (role.id === 'presidente') {
    const f = [
      'Verão climático pressiona Defesa Civil e energia no país.',
      'Congresso vota pautas econômicas e cobra emendas no Planalto.',
      'Mercado, câmbio e sindicatos testam o fôlego do governo.',
      '13º e fechamento fiscal anual pressionam o resultado primário.'
    ];
    return f[t % 4];
  }
  return FORECASTS[t % 4];
}

function getFixedEvents(t, s = null) {
  const role = getRoleCfg(s);
  const ter = getTerritoryCfg(s);
  const events = [];
  if (role.id === 'governador' && ter.id === 'rj') {
    if (FIXED_EVENTS[t]) events.push(...FIXED_EVENTS[t]);
    return events;
  }
  const house = getHouseName(s);
  if (role.id === 'vereador') {
    if (t % 4 === 1) events.push(`LDO e orçamento (${house})`);
    if (t % 4 === 3) events.push('Fiscalização de bairros e prestação de contas');
    if (t === 7) events.push('Meio de mandato e Mesa Diretora');
    if (t === 15) events.push(`Eleição municipal (${ter.capital})`);
    return events;
  }
  if (role.id === 'dep_estadual') {
    if (t % 4 === 1) events.push(`Orçamento estadual (${house})`);
    if (t % 4 === 3) events.push('Emendas regionais e CPIs');
    if (t === 7) events.push('Balanço de meio de mandato');
    if (t === 15) events.push(`Eleição estadual (${ter.uf})`);
    return events;
  }
  if (role.id === 'dep_federal') {
    if (t % 4 === 1) events.push('LDO e orçamento (Câmara dos Deputados)');
    if (t % 4 === 3) events.push('Emendas de bancada e comissões');
    if (t === 7) events.push('Eleição da Mesa Diretora em Brasília');
    if (t === 15) events.push(`Eleição federal (${ter.uf})`);
    return events;
  }
  if (role.id === 'senador') {
    if (t % 4 === 1) events.push('Pauta do Pacto Federativo (Senado Federal)');
    if (t === 4 || t === 12) events.push('Sabatina de autoridades (STF/PGR/BC)');
    if (t === 7) events.push('Eleições gerais de meio de mandato (2030)');
    if (t % 4 === 3 && t !== 7) events.push('Empréstimos externos e CAE no Senado');
    if (t === 15) events.push(`Fechamento do mandato de 8 anos (${ter.uf})`);
    return events;
  }
  if (role.id === 'presidente') {
    if (t % 4 === 1) events.push('LDO e meta fiscal (Congresso Nacional)');
    if (t % 4 === 3 && t !== 7) events.push('Fechamento fiscal e 13º nacional');
    if (t === 7) events.push('Eleições municipais e termômetro nacional');
    if (t === 15) events.push('Eleição presidencial');
    return events;
  }
  if (t % 4 === 1) events.push(`Orçamento (${house})`);
  if (t % 4 === 3) events.push('Fechamento fiscal e 13º');
  if (t === 15) events.push('Eleição estadual');
  return events;
}

const PROPOSAL_TURNS = [1, 3, 6, 9, 11];

function drawProjectProposal(s) {
  if (!s || !PROPOSAL_TURNS.includes(s.turn)) return null;
  if (!Array.isArray(s.proposalsOfferedTurns)) s.proposalsOfferedTurns = [];
  if (s.proposalsOfferedTurns.includes(s.turn)) return null;
  const pool = getPromisesList(s);
  const used = new Set([
    ...(s.proposalsOffered || []),
    ...(s.activeProjects || []).map(p => p.id),
    ...(s.rejectedProjects || [])
  ]);
  const avail = pool.filter(p => !used.has(p.id));
  if (!avail.length) return null;
  const rand = seedStream(s.seed, `proposal:${s.turn}`);
  const picked = avail[Math.floor(rand() * avail.length)];
  s.proposalsOfferedTurns.push(s.turn);
  if (!Array.isArray(s.proposalsOffered)) s.proposalsOffered = [];
  s.proposalsOffered.push(picked.id);
  return {
    ...picked,
    title: adaptTextToContext(picked.title, s),
    desc: adaptTextToContext(picked.desc, s),
    target: adaptTextToContext(picked.target, s)
  };
}

function resolveProjectProposal(s, project, decision) {
  if (!s || !project) return { deltas: [], msg: '' };
  if (!Array.isArray(s.activeProjects)) s.activeProjects = [];
  if (!Array.isArray(s.rejectedProjects)) s.rejectedProjects = [];
  const role = getRoleCfg(s);
  const isLeg = role.paradigm === 'legislative';
  const stepDiscount = isLeg && typeof getCommitteeStepDiscount === 'function' ? getCommitteeStepDiscount(s) : 0;
  const costHigh = (isLeg ? -0.15 : -0.35) + stepDiscount;
  const costStd = (isLeg ? -0.08 : -0.15) + stepDiscount;
  const monthlyHigh = isLeg ? -20 : -45;

  if (decision === 'reject') {
    if (!s.rejectedProjects.includes(project.id)) s.rejectedProjects.push(project.id);
    const eff = { alerj: isLeg ? 1 : 2, aprAll: -1 };
    const deltas = applyEffects(s, eff);
    const result = `Você recusou a proposta "${project.title}", poupando recursos para outras frentes.`;
    s.history.push({
      turn: s.turn,
      subject: `Proposta de projeto — ${project.title}`,
      label: 'Recusar proposta',
      deltas,
      result
    });
    return { deltas, result };
  }

  const isPriority = decision === 'priority';
  const recId = `proj_${project.id}`;
  const eff = isPriority ? {
    caixa: costHigh,
    aprAll: 3,
    alerj: isLeg ? 2 : 3,
    recurring: [{ id: recId, label: `Projeto: ${project.title}`, monthly: monthlyHigh, until: Math.min(14, s.turn + 4) }]
  } : {
    caixa: costStd,
    aprAll: 1,
    alerj: 1
  };
  const deltas = applyEffects(s, eff);
  const entry = {
    id: project.id,
    title: project.title,
    desc: project.desc,
    target: project.target,
    flag: project.flag || null,
    acceptedTurn: s.turn,
    stage: isPriority ? 2 : 1,
    maxStage: 3,
    lastAdvanceTurn: s.turn,
    priority: isPriority
  };
  s.activeProjects.push(entry);
  const result = isPriority
    ? `Projeto "${project.title}" aprovado em regime prioritário (etapa ${entry.stage}/3).`
    : `Projeto "${project.title}" incorporado à carteira (etapa ${entry.stage}/3). Avance as etapas em Projetos.`;
  s.history.push({
    turn: s.turn,
    subject: `Proposta de projeto — ${project.title}`,
    label: isPriority ? 'Aceitar com prioridade' : 'Aceitar em ritmo padrão',
    deltas,
    result
  });

  /* Emenda-bomba: oposição tenta acoplar custo ao projeto aceito. */
  if (typeof scheduleEvent === 'function' && typeof seedStream === 'function') {
    const roll = seedStream(s.seed, `poison:${s.turn}:${project.id}`)();
    if (roll < (isLeg ? 0.40 : 0.30)) {
      scheduleEvent(s, 'poison_pill', { projectId: entry.id, title: entry.title }, 2);
    }
  }
  /* Medida provisória: no Executivo, projeto prioritário vira MP com prazo. */
  if (!isLeg && isPriority && typeof scheduleEvent === 'function') {
    scheduleEvent(s, 'mp_expire', { projectId: entry.id, title: entry.title }, 3);
  }
  return { deltas, result, project: entry };
}

function submitLegislativeBill(s, title, summary) {
  if (!s || !['dep_federal', 'senador'].includes(s.roleId)) {
    return { ok: false, msg: 'Esta opção está disponível para deputado federal e senador.' };
  }
  const cleanTitle = String(title || '').trim().slice(0, 80);
  const cleanSummary = String(summary || '').trim().slice(0, 400);
  if (!cleanTitle || !cleanSummary) return { ok: false, msg: 'Preencha o nome e o resumo do projeto.' };

  const bill = {
    id: `bill_${s.roleId}_${s.turn}_${(s.legislativeBills || []).length + 1}`,
    title: cleanTitle,
    summary: cleanSummary,
    roleId: s.roleId,
    turn: s.turn,
    status: 'sent_for_vote'
  };
  if (!Array.isArray(s.legislativeBills)) s.legislativeBills = [];
  s.legislativeBills.push(bill);
  if (Array.isArray(s.history)) s.history.push({
    turn: s.turn,
    subject: `Projeto legislativo — ${cleanTitle}`,
    label: 'Projeto enviado para votação',
    deltas: [],
    result: 'Projeto registrado para votação.'
  });
  return { ok: true, bill };
}

function advanceActiveProject(s, projectId) {
  if (!s || !Array.isArray(s.activeProjects)) return { ok: false, msg: 'Nenhum projeto ativo.' };
  const proj = s.activeProjects.find(p => p.id === projectId);
  if (!proj) return { ok: false, msg: 'Projeto não encontrado.' };
  if (proj.stage >= (proj.maxStage || 3)) return { ok: false, msg: 'Este projeto já foi entregue.' };
  if (proj.lastAdvanceTurn === s.turn) return { ok: false, msg: 'Você já avançou este projeto neste período.' };
  const role = getRoleCfg(s);
  const isLeg = role.paradigm === 'legislative';
  const stepDiscount = isLeg && typeof getCommitteeStepDiscount === 'function' ? getCommitteeStepDiscount(s) : 0;
  const cost = (isLeg ? -0.15 : -0.3) + stepDiscount;
  if (s.caixa + cost < -5.2) return { ok: false, msg: 'Caixa ou verba insuficiente para nova etapa agora.' };
  proj.stage += 1;
  proj.lastAdvanceTurn = s.turn;
  const done = proj.stage >= (proj.maxStage || 3);
  const eff = {
    caixa: cost,
    aprAll: done ? 4 : 2,
    alerj: done ? (isLeg ? 2 : 3) : 1
  };
  if (done && proj.flag) eff.flags = { [proj.flag]: true };
  const deltas = applyEffects(s, eff);
  const result = done
    ? `Projeto "${proj.title}" concluído e entregue à população!`
    : `Projeto "${proj.title}" avançou para a etapa ${proj.stage}/${proj.maxStage || 3}.`;
  s.history.push({
    turn: s.turn,
    subject: `Execução de projeto — ${proj.title}`,
    label: done ? 'Concluir entrega do projeto' : `Avançar para etapa ${proj.stage}/3`,
    deltas,
    result
  });

  /* Veto do Executivo: projeto do Legislativo concluído pode voltar ao plenário. */
  if (done && isLeg && typeof scheduleEvent === 'function' && typeof seedStream === 'function') {
    const roll = seedStream(s.seed, `veto:${s.turn}:${proj.id}`)();
    if (roll < 0.45) {
      scheduleEvent(s, 'veto', { projectId: proj.id, title: proj.title }, 1);
    }
  }

  return { ok: true, msg: result, deltas, done };
}

function getNextDeadlines(s, count = 3) {
  const out = [];
  for (let i = 1; i <= 3; i++) {
    const t = s.turn + i;
    if (t > 15) break;
    getFixedEvents(t, s).forEach(f => out.push({ t, text: f }));
    if (PROPOSAL_TURNS.includes(t)) {
      out.push({ t, text: 'Nova proposta de projeto na mesa' });
    }
  }
  const chains = getChainsMap(s);
  for (const [id, c] of Object.entries(chains)) {
    const next = c.deadlines.find(d => d > s.turn && d <= s.turn + 3);
    if (next && (s.chains[id] || 0) < 3) {
      out.push({ t: next, text: `${c.name}: ${c.stages[Math.min(3, s.chains[id] || 0)]}` });
    }
  }
  const promises = getPromisesList(s);
  if (typeof PROMISE_REVIEW_TURNS !== 'undefined' && Array.isArray(s.promises) && s.promises.length) {
    s.promises.forEach((pid, idx) => {
      const rt = PROMISE_REVIEW_TURNS[idx];
      if (rt != null && rt > s.turn && rt <= s.turn + 3) {
        const p = promises.find(x => x.id === pid);
        if (p) out.push({ t: rt, text: `Cobrança de projeto: ${p.title}` });
      }
    });
  }
  return out.sort((a, b) => a.t - b.t).slice(0, count);
}

function interpolateEmail(email, s) {
  const formatOpt = opt => ({
    ...opt,
    l: adaptTextToContext(opt.l, s),
    r: typeof opt.r === 'function' ? (st => adaptTextToContext(opt.r(st), st)) : adaptTextToContext(opt.r, s)
  });
  return {
    ...email,
    subj: adaptTextToContext(email.subj, s),
    body: adaptTextToContext(email.body, s),
    from: adaptTextToContext(email.from, s),
    opts: (email.opts || []).map(formatOpt)
  };
}

function getEmailsForTurn(s) {
  const role = getRoleCfg(s);
  const ter = getTerritoryCfg(s);
  if (!s.emailPicks) s.emailPicks = {};

  /* RJ Governador mantém exatamente as 40 vagas originais */
  if (role.id === 'governador' && ter.id === 'rj') {
    const slots = EMAIL_SLOTS_BY_TURN[s.turn] || [];
    const picked = [];
    for (const slot of slots) {
      const pool = slot.variants
        .map(id => EMAIL_BY_ID[id])
        .filter(Boolean)
        .filter(e => !e.cond || e.cond(s));
      if (!pool.length) continue;
      const weights = pool.map(e => (typeof e.weight === 'function' ? e.weight(s) : (e.weight ?? 100)));
      const rand = seedStream(s.seed, `mail:${s.turn}:${slot.id}`);
      const email = pickWeighted(rand, pool, weights);
      s.emailPicks[`${s.turn}:${slot.id}`] = email.id;
      if (!picked.some(p => p.id === email.id)) picked.push(email);
    }
    if (!picked.length) {
      EMAILS.filter(e => e.t === s.turn && (!e.cond || e.cond(s))).forEach(e => picked.push(e));
    }
    return picked.slice(0, 3);
  }

  /* Presidente */
  if (role.id === 'presidente') {
    const pool = (PARADIGM_POOLS.president || []).filter(e => e.t === s.turn);
    const extras = EMAIL_SLOTS_BY_TURN[s.turn] || [];
    const picked = pool.map((e, i) => ({ ...e, id: `pres_t${s.turn}_${i}` }));
    if (picked.length < 2 && extras.length) {
      const rand = seedStream(s.seed, `mail:pres:${s.turn}`);
      const slot = extras[0];
      const v = slot.variants.map(id => EMAIL_BY_ID[id]).filter(Boolean);
      if (v.length) picked.push(interpolateEmail(v[Math.floor(rand() * v.length)], s));
    }
    return picked.map(e => interpolateEmail(e, s)).slice(0, 3);
  }

  /* Legislativo (Vereador, Dep. Estadual, Dep. Federal, Senador) */
  if (role.paradigm === 'legislative') {
    const customRolePool = typeof ROLE_EMAIL_POOLS !== 'undefined' && ROLE_EMAIL_POOLS[role.id]
      ? ROLE_EMAIL_POOLS[role.id]
      : PARADIGM_POOLS.legislative;
    const basePool = (customRolePool || []).filter(e => e.t === s.turn).map((e, i) => ({
      ...e,
      id: `leg_${role.id}_t${s.turn}_${i}`
    }));
    const regExtras = (ter.regionalEmails || []).filter(e => e.t === s.turn);
    const all = [...basePool, ...regExtras].map(e => interpolateEmail(e, s));
    return all.slice(0, 3);
  }

  /* Outros estados como Governador: combina e-mails exclusivos do estado + vagas adaptadas do núcleo */
  const regSpecific = (ter.regionalEmails || []).filter(e => e.t === s.turn).map(e => interpolateEmail(e, s));
  const slots = EMAIL_SLOTS_BY_TURN[s.turn] || [];
  const picked = [...regSpecific];

  for (const slot of slots) {
    if (picked.length >= 3) break;
    /* Evita e-mails específicos de cadeias exclusivas do RJ quando estiver em outro estado */
    const pool = slot.variants
      .map(id => EMAIL_BY_ID[id])
      .filter(Boolean)
      .filter(e => !e.cond || e.cond(s))
      .filter(e => !/baia|acu|propag|saracuruna|belford|copacabana|guandu/i.test(e.id + ' ' + e.subj));
    const fallbackPool = pool.length ? pool : slot.variants.map(id => EMAIL_BY_ID[id]).filter(Boolean);
    if (!fallbackPool.length) continue;
    const rand = seedStream(s.seed, `mail:${ter.id}:${s.turn}:${slot.id}`);
    const chosen = fallbackPool[Math.floor(rand() * fallbackPool.length)];
    if (chosen && !picked.some(p => p.id === chosen.id)) {
      picked.push(interpolateEmail(chosen, s));
    }
  }
  return picked.slice(0, 3);
}

function applyEffects(s, effects, opts = {}) {
  if (!effects) return [];
  if (typeof effects === 'function') effects = effects(s);
  const deltas = [];
  const visible = opts.visible !== false;
  const regMap = getRegionsMap(s);
  const regKeys = Object.keys(regMap);
  const chainsMap = getChainsMap(s);
  const chainKeys = Object.keys(chainsMap);

  if (effects.caixa) {
    s.caixa += effects.caixa;
    deltas.push(`${getMetricLabel(s, 'caixa')} ${fmtDelta(effects.caixa)} bi`);
  }
  if (effects.seg) {
    s.seg = clamp(s.seg + effects.seg, 0, 100);
    deltas.push(`${getMetricLabel(s, 'seg')} ${fmtDelta(effects.seg)}`);
  }

  /* Suporte genérico para regiões em qualquer estado (aprAll, aprCapital, ou mapeamento direto) */
  if (effects.aprAll) {
    regKeys.forEach(k => {
      s.apr[k] = clamp((s.apr[k] ?? 45) + effects.aprAll, 0, 100);
    });
    deltas.push(`Aprovação geral ${fmtDelta(effects.aprAll)}`);
  }
  if (effects.aprCapital) {
    const capKey = getTerritoryCfg(s).mainRegionKey || regKeys[0];
    if (regMap[capKey]) {
      s.apr[capKey] = clamp((s.apr[capKey] ?? 45) + effects.aprCapital, 0, 100);
      deltas.push(`${regMap[capKey].short} ${fmtDelta(effects.aprCapital)}`);
    }
  }
  if (effects.apr) {
    for (const [k, v] of Object.entries(effects.apr)) {
      let targetKey = k;
      if (!regMap[targetKey]) {
        /* Mapeia chaves clássicas do RJ para regiões equivalentes de outros estados/BR */
        if (k === 'capital') targetKey = getTerritoryCfg(s).mainRegionKey || regKeys[0];
        else if (k === 'baixada') targetKey = regKeys[1] || regKeys[0];
        else if (k === 'leste') targetKey = regKeys[2] || regKeys[0];
        else if (k === 'serrana') targetKey = regKeys[3] || regKeys[0];
        else if (k === 'norte') targetKey = regKeys[4] || regKeys[0];
        else targetKey = regKeys[0];
      }
      if (!regMap[targetKey]) continue;
      s.apr[targetKey] = clamp((s.apr[targetKey] ?? 45) + v, 0, 100);
      deltas.push(`${regMap[targetKey].short} ${fmtDelta(v)}`);
    }
  }

  if (effects.alerj) {
    const maxH = getHouseMax(s);
    s.alerj = clamp(s.alerj + effects.alerj, 0, maxH);
    deltas.push(`${getMetricLabel(s, 'alerj')} ${fmtDelta(effects.alerj)}`);
  }
  if (effects.bras) {
    s.bras = clamp(s.bras + effects.bras, 0, 100);
    deltas.push(`${getMetricLabel(s, 'bras')} ${fmtDelta(effects.bras)}`);
  }
  if (effects.esc) {
    const escMult = getDifficultyCfg(s).scandalMult || 1;
    const shield = (Array.isArray(s.career?.perks) && s.career.perks.includes('blindagem')) ? 0.8 : 1;
    const escAdj = effects.esc > 0 ? effects.esc * escMult * shield : effects.esc;
    s.esc = clamp(s.esc + escAdj, 0, 100);
    if (s.risk) {
      const rv = escAdj > 0 ? escAdj * 0.8 : escAdj;
      s.risk.escandalo = clamp((s.risk.escandalo || 0) + rv, 0, 100);
    }
    if (visible) deltas.push(effects.esc > 0 ? 'Escândalo: a papelada aumentou' : 'Escândalo: a papelada diminuiu');
  }
  if (s.mode === 'career' && s.career) {
    const reputationShift = (Number(effects.esc) > 0 ? -Math.min(8, Number(effects.esc) * 0.18) : Number(effects.esc) < 0 ? 1 : 0) + (Number(effects.aprAll) < 0 ? -0.5 : 0);
    if (reputationShift) s.career.reputation = clamp((Number(s.career.reputation) || 0) + reputationShift, 0, 100);
  }
  if (effects.flags) {
    for (const [k, v] of Object.entries(effects.flags)) {
      s.flags[k] = v;
      if (k === 'salarios_atrasados' && v) s.salariosAtrasados++;
    }
  }
  if (effects.trust) {
    for (const [k, v] of Object.entries(effects.trust)) {
      if (s.trust[k] === undefined) s.trust[k] = 50;
      s.trust[k] = clamp(s.trust[k] + v, 0, 100);
    }
  }
  if (effects.risk) {
    for (const [k, v] of Object.entries(effects.risk)) {
      if (!RISK_LABELS[k]) continue;
      s.risk[k] = clamp((s.risk[k] || 0) + v, 0, 100);
      if (visible) deltas.push(`Risco ${RISK_LABELS[k]} ${fmtDelta(v)}`);
    }
  }

  const advanceChain = (cid, step) => {
    if (!chainsMap[cid]) return;
    s.chains[cid] = clamp((s.chains[cid] || 0) + step, 0, 3);
    deltas.push(`${chainsMap[cid].name} avançou`);
  };

  if (effects.chainFirst && chainKeys[0]) advanceChain(chainKeys[0], effects.chainFirst);
  if (effects.chainSecond && chainKeys[1]) advanceChain(chainKeys[1], effects.chainSecond);
  if (effects.chainThird && chainKeys[2]) advanceChain(chainKeys[2], effects.chainThird);
  if (effects.chainFourth && chainKeys[3]) advanceChain(chainKeys[3], effects.chainFourth);

  if (effects.chain) {
    for (const [k, v] of Object.entries(effects.chain)) {
      if (chainsMap[k]) {
        advanceChain(k, v);
      } else {
        /* Fallback posicional quando um e-mail do núcleo cita cadeia do RJ em outro território */
        const mapIdx = { propag: 0, trens: 1, baia: 2, acu: 3 }[k] ?? 0;
        const targetCid = chainKeys[mapIdx] || chainKeys[0];
        if (targetCid) advanceChain(targetCid, v);
      }
    }
  }

  if (effects.future) {
    effects.future.forEach(f => {
      const when = f.rel ? s.turn + f.rel : (f.t <= s.turn ? s.turn + f.t : f.t);
      s.pending.push({ t: when, e: f.e });
    });
  }
  if (effects.recurring && Array.isArray(effects.recurring)) {
    if (!Array.isArray(s.recurring)) s.recurring = [];
    if (!Array.isArray(s.recurringLog)) s.recurringLog = [];
    effects.recurring.forEach(item => {
      if (!item || !item.monthly) return;
      const entry = {
        id: item.id || `rec_${s.turn}_${s.recurring.length}`,
        label: item.label || 'Compromisso mensal',
        monthly: Number(item.monthly),
        until: item.until != null ? Number(item.until) : null,
        startedAt: s.turn
      };
      const idx = s.recurring.findIndex(r => r.id === entry.id);
      if (idx >= 0) s.recurring[idx] = entry;
      else s.recurring.push(entry);
      s.recurringLog.push({ ...entry });
      const untilTxt = entry.until != null ? ` (até T${entry.until + 1})` : '';
      deltas.push(`${entry.label}: ${fmtMonthly(entry.monthly)}${untilTxt}`);
    });
  }
  recomputeApproval(s);
  return deltas;
}

function getLocalBoss(s, regionKey) {
  if (!s || typeof LOCAL_FIRST_NAMES === 'undefined') return { name: 'Liderança local', party: '—', mood: 'neutro', trust: 50 };
  const rand = seedStream(s.seed, `boss:${s.territoryId}:${regionKey}`);
  const first = LOCAL_FIRST_NAMES[Math.floor(rand() * LOCAL_FIRST_NAMES.length)];
  const last = LOCAL_LAST_NAMES[Math.floor(rand() * LOCAL_LAST_NAMES.length)];
  const party = LOCAL_PARTIES[Math.floor(rand() * LOCAL_PARTIES.length)];
  const trust = 30 + Math.floor(rand() * 45);
  const mood = trust >= 60 ? 'aliado' : (trust <= 38 ? 'opositor' : 'neutro');
  return { name: `${first} ${last}`, party, trust, mood };
}

function tourRegion(s, regionKey) {
  if (!s) return { ok: false, msg: 'Sem estado.' };
  const regMap = getRegionsMap(s);
  if (!regMap[regionKey]) return { ok: false, msg: 'Região inválida.' };
  if (s.tourTurn === s.turn) return { ok: false, msg: 'Você já fez a gira deste período.' };
  const cost = 0.15;
  if (s.caixa + -cost < -5.5) return { ok: false, msg: 'Sem verba para a gira agora.' };
  s.caixa -= cost;
  s.apr[regionKey] = clamp((s.apr[regionKey] ?? 45) + 2, 0, 100);
  s.tourTurn = s.turn;
  const boss = getLocalBoss(s, regionKey);
  recomputeApproval(s);
  s.history.push({
    turn: s.turn,
    subject: `Gira de prefeitos — ${regMap[regionKey].name}`,
    label: `Visita a ${boss.name} (${boss.party})`,
    deltas: ['Caixa −0,15 bi', `${regMap[regionKey].short} +2`],
    result: `A comitiva passou por ${regMap[regionKey].pop || 'municípios'} da região. ${boss.name} pediu obras e prometeu apoio.`
  });
  return { ok: true, msg: `Gira em ${regMap[regionKey].name}: +2 de aprovação local. ${boss.name} anotou os pedidos.` };
}

function allocateAmendment(s, regionKey) {
  if (!s || getRoleCfg(s).paradigm !== 'legislative') return { ok: false, msg: 'Disponível apenas para cargos legislativos.' };
  const regMap = getRegionsMap(s);
  if (!regMap[regionKey]) return { ok: false, msg: 'Região inválida.' };
  if (s.caixa < -4.5) return { ok: false, msg: 'Verba de gabinete e emendas esgotada neste momento.' };
  const cost = 0.2;
  s.caixa -= cost;
  s.apr[regionKey] = clamp((s.apr[regionKey] ?? 45) + 3, 0, 100);
  s.seg = clamp(s.seg + 1, 0, 100);
  recomputeApproval(s);
  s.history.push({
    turn: s.turn,
    subject: `Emenda parlamentar para ${regMap[regionKey].name}`,
    label: 'Destinação direta de emenda no mapa',
    deltas: [`Verba -0,2 bi`, `${regMap[regionKey].short} +3`, 'Influência +1'],
    result: `Emenda enviada para ${regMap[regionKey].name}. As lideranças locais confirmaram o recebimento.`
  });
  return { ok: true, msg: `Emenda destinada para ${regMap[regionKey].name} (+3% aprovação local).` };
}

function transferParty(s, newPartyId) {
  if (!s || !getPartyListForTerritory(s.territoryId, s).some(p => p.id === newPartyId)) return false;
  if (s.partyId === newPartyId) return false;
  const oldP = getPartyCfg(s);
  const newP = getPartyCfg({ ...s, partyId: newPartyId });
  s.partyId = newPartyId;
  if (!s.career) s.career = { terms: [], partyHistory: [], politicalCapital: 0 };
  if (!Array.isArray(s.career.partyHistory)) s.career.partyHistory = [];
  s.career.partyHistory.push(newPartyId);
  if (Number.isFinite(s.career.reputation)) s.career.reputation = clamp(s.career.reputation - Math.min(8, 2 + s.career.partyHistory.length), 0, 100);

  const deltas = [];
  if (newP.perk?.alerj) {
    s.alerj = clamp(s.alerj + Math.round(newP.perk.alerj * 0.5), 0, getHouseMax(s));
    deltas.push(`${getMetricLabel(s, 'alerj')} ${fmtDelta(Math.round(newP.perk.alerj * 0.5))}`);
  }
  s.history.push({
    turn: s.turn,
    subject: 'Janela partidária — Transferência de partido',
    label: `${oldP.short} → ${newP.short}`,
    deltas,
    result: `Você assinou ficha de filiação ao ${newP.name} (${newP.short} ${newP.number}).`
  });
  return true;
}

function createCustomParty(s, name, short, color) {
  if (!s) return { ok: false, msg: 'Nenhuma partida ativa.' };
  const cleanName = String(name || '').trim().slice(0, 50);
  const cleanShort = String(short || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
  if (cleanName.length < 3 || cleanShort.length < 2) return { ok: false, msg: 'Informe um nome e uma sigla com pelo menos 2 caracteres.' };
  const all = [...Object.values(REAL_PARTIES || {}), ...(s.customParties || [])];
  if (all.some(p => p.short.toUpperCase() === cleanShort)) return { ok: false, msg: 'Essa sigla já está em uso no jogo.' };
  if (!Array.isArray(s.customParties)) s.customParties = [];
  const party = {
    id: `custom_${s.seed}_${s.customParties.length + 1}`, short: cleanShort,
    name: cleanName, number: '—',
    color: /^#[0-9a-f]{6}$/i.test(String(color)) ? color : '#0f766e',
    spectrum: 'Criado nesta carreira', perkDesc: 'Partido criado pelo jogador; sem bônus partidário.',
    perk: {}, seats2026: null, isCustom: true
  };
  s.customParties.push(party);
  if (s.career) s.career.customParties = s.customParties;
  if (!transferParty(s, party.id)) return { ok: false, msg: 'O partido foi criado, mas a filiação não foi registrada.' };
  return { ok: true, party };
}

function applyRecurring(s) {
  const active = getActiveRecurring(s);
  const totalMonthly = active.reduce((sum, r) => sum + (Number(r.monthly) || 0), 0);
  const deltaBi = (totalMonthly * 3) / 1000;
  if (totalMonthly !== 0) {
    s.caixa += deltaBi;
  }
  s.lastRecurring = {
    turn: s.turn,
    totalMonthly,
    deltaBi,
    count: active.length,
    items: active.map(r => ({ ...r }))
  };
  if (Array.isArray(s.recurring)) {
    s.recurring = s.recurring.filter(r => r.until == null || s.turn < r.until);
  }
  if (totalMonthly !== 0) {
    const line = `Compromissos recorrentes: ${fmtQuarterly(deltaBi)} no trimestre (${fmtMonthly(totalMonthly)})`;
    s.turnNotes.push(line);
  }
  recomputeApproval(s);
  return s.lastRecurring;
}

function applyPending(s) {
  const due = s.pending.filter(p => p.t === s.turn);
  s.pending = s.pending.filter(p => p.t !== s.turn);
  const deltas = [];
  due.forEach(p => deltas.push(...applyEffects(s, p.e)));
  return deltas;
}

function applyDrift(s) {
  const role = getRoleCfg(s);
  const diff = getDifficultyCfg(s);
  s.caixa += role.paradigm === 'legislative' ? 0.25 : 0.4;
  s.seg = clamp(s.seg + (diff.segDrift ?? -1), 0, 100);
  const committee = typeof getCommitteeCfg === 'function' ? getCommitteeCfg(s) : null;
  if (committee && committee.perk && committee.perk.alerjPerTurn) {
    s.alerj = clamp(s.alerj + committee.perk.alerjPerTurn, 0, getHouseMax(s));
  }
  if (typeof applyMinisters === 'function') applyMinisters(s);
  applyRiskDrift(s);
  recomputeApproval(s);
}

function applyRiskDrift(s) {
  if (!s.risk) return;
  const season = s.turn % 4;
  const inc = {};

  if (!s.flags.encostas && season === 0) inc.encostas = 7;
  if (!s.flags.saneamento && s.turn >= 4) inc.saneamento = 5;
  if (!s.flags.saude_ok && s.turn >= 8) inc.saneamento = (inc.saneamento || 0) + 3;
  if (s.salariosAtrasados) inc.contas = 8;
  if (s.esc >= 70) inc.escandalo = 9;
  else if (s.esc >= 50) inc.escandalo = 6;
  else if (s.esc >= 30) inc.escandalo = 3;
  if (s.seg < 40) inc.seguranca = 6;

  const chainKeys = Object.keys(s.chains || {});
  if (s.turn > 1 && chainKeys[0] && (s.chains[chainKeys[0]] || 0) === 0) inc.contas = (inc.contas || 0) + 4;
  if (s.turn > 2 && chainKeys[1] && (s.chains[chainKeys[1]] || 0) === 0) inc.mobilidade = 6;
  if (s.turn > 8 && chainKeys[2] && (s.chains[chainKeys[2]] || 0) === 0) inc.ambiente = 5;
  if (s.turn > 6 && chainKeys[3] && (s.chains[chainKeys[3]] || 0) === 0) inc.ambiente = (inc.ambiente || 0) + 3;

  for (const area of RISK_AREAS) {
    const next = (s.risk[area] || 0) + (inc[area] || 0) - 2;
    s.risk[area] = clamp(next, 0, 100);
  }
}

function drawCrisis(s) {
  if (s.turn < 1) return null;
  if ((s.crisesUsed || []).length >= 5) return null;

  const ter = getTerritoryCfg(s);
  const season = s.turn % 4;
  const basePool = ter.id === 'rj' ? CRISES : [...(ter.regionalCrises || []), ...CRISES.filter(c => !/baia|acu|niteroi|petropolis|teresopolis|friburgo|angra|saracuruna/i.test(c.id))];
  const eligible = basePool.filter(c =>
    !s.crisesUsed.includes(c.id) &&
    (c.season === 'any' || !c.season || c.season.includes(season)) &&
    (!c.cond || c.cond(s)) &&
    (s.risk[c.riskArea] || 0) >= (c.minRisk || 0)
  );
  if (!eligible.length) return null;

  const maxRisk = Math.max(...eligible.map(c => s.risk[c.riskArea] || 0));
  const diff = getDifficultyCfg(s);
  const chance = clamp((0.06 + maxRisk / 150) * (diff.crisisChanceMult || 1), 0.02, 0.90);
  const rand = seedStream(s.seed, `crisis:${s.turn}`);
  if (rand() > chance) return null;

  const weights = eligible.map(c => 10 + (s.risk[c.riskArea] || 0));
  const c = pickWeighted(rand, eligible, weights);
  s.crisesUsed.push(c.id);
  s.crisisCount = s.crisesUsed.length;
  return interpolateEmail(c, s);
}

function drawUrgentEvent(s) {
  if (typeof URGENT_EVENTS === 'undefined') return null;
  if (s.turn < 1 || s.turn >= 15) return null;
  if (s.crisisPending) return null;
  if (!Array.isArray(s.eventsUsed)) s.eventsUsed = [];
  if (s.eventsUsed.length >= 4) return null;

  const ter = getTerritoryCfg(s);
  const pool = ter.id === 'rj'
    ? URGENT_EVENTS
    : [...(ter.regionalEvents || []), ...URGENT_EVENTS.filter(ev => !/baia|guandu|metro|dutra/i.test(ev.id))];
  const eligible = pool.filter(ev => !s.eventsUsed.includes(ev.id) && (!ev.cond || ev.cond(s)));
  if (!eligible.length) return null;

  const rand = seedStream(s.seed, `event:${s.turn}`);
  const evChance = clamp(0.34 * (getDifficultyCfg(s).eventChanceMult || 1), 0.05, 0.90);
  if (rand() > evChance) return null;

  const ev = eligible[Math.floor(rand() * eligible.length)];
  s.eventsUsed.push(ev.id);
  s.eventCount = s.eventsUsed.length;
  return interpolateEmail(ev, s);
}

function checkEndings(s) {
  if (s.esc >= 100) return 'pf';
  if (s.seg <= 0) return 'intervencao';
  const maxH = getHouseMax(s);
  const impeachLimit = Math.round(maxH * 0.34);
  if (s.alerj < impeachLimit && s.esc >= 70) return 'impeachment';
  if (s.caixa <= -6) return 'calamidade';
  if (s.salariosAtrasados >= 2) return 'calamidade';
  return null;
}

function getPromiseStatus(s) {
  const all = getPromisesList(s);
  const doneReviews = (s && Array.isArray(s.promiseReviewsDone)) ? s.promiseReviewsDone : [];
  const active = (s && Array.isArray(s.activeProjects)) ? s.activeProjects : [];
  if (active.length) {
    return active.map(ap => {
      const orig = all.find(p => p.id === ap.id);
      const ok = Boolean(ap.stage >= (ap.maxStage || 3) || (orig && typeof orig.check === 'function' && orig.check(s)));
      return {
        id: ap.id,
        title: ap.title || orig?.title || ap.id,
        desc: ap.desc || orig?.desc || '',
        target: ap.target || orig?.target || '',
        stage: ap.stage || 1,
        maxStage: ap.maxStage || 3,
        acceptedTurn: ap.acceptedTurn,
        lastAdvanceTurn: ap.lastAdvanceTurn,
        inherited: !!ap.inherited,
        ok,
        reviewed: doneReviews.includes(ap.id)
      };
    });
  }
  const chosen = (s && Array.isArray(s.promises) && s.promises.length)
    ? s.promises.map(id => all.find(p => p.id === id)).filter(Boolean)
    : [];
  return chosen.map((p, idx) => {
    const reviewTurn = typeof PROMISE_REVIEW_TURNS !== 'undefined' ? PROMISE_REVIEW_TURNS[idx] : null;
    return {
      ...p,
      ok: !!p.check(s),
      reviewTurn,
      reviewed: doneReviews.includes(p.id)
    };
  });
}

function getChainStatus(s) {
  const chains = getChainsMap(s);
  return Object.entries(chains).map(([id, c]) => {
    const stage = s.chains[id] || 0;
    const next = c.deadlines.find(d => d > s.turn);
    return {
      id, ...c, stage,
      progress: Math.min(100, (stage / 2) * 100),
      next: next === undefined ? null : next,
      done: stage >= 2
    };
  });
}

function getScandalHint(s) {
  const role = getRoleCfg(s);
  if (role.paradigm === 'legislative') {
    if (s.esc >= 100) return 'Conselho de Ética e PF na porta.';
    if (s.esc >= 85) return 'Pedido de cassação protocolado.';
    if (s.esc >= 70) return 'Corregedoria abriu processo disciplinar.';
    if (s.esc >= 50) return 'Auditoria pediu notas fiscais do gabinete.';
    if (s.esc >= 30) return 'Há recibos estranhos na prestação de contas.';
    return role.metrics?.esc?.zeroMsg || 'Nada na Corregedoria.';
  }
  if (s.esc >= 100) return 'Acabou. A PF está na porta.';
  if (s.esc >= 85) return 'Eles têm um mandado e um cafezinho.';
  if (s.esc >= 70) return 'A PF quer conversar. Duas vezes.';
  if (s.esc >= 50) return 'O Ministério Público ligou. Não era engano.';
  if (s.esc >= 30) return 'Tem uma papelada estranha na gaveta.';
  return 'Nada nos arquivos. Ainda.';
}

function riskLevel(v) {
  if (v >= 60) return 'CRÍTICO';
  if (v >= 40) return 'ALTO';
  if (v >= 25) return 'ATENÇÃO';
  return 'BAIXO';
}

function getAssessorLine(s) {
  if (s.esc >= 85) return 'Chefe, a PF tá na portaria. Eu disse que você não estava. Eles têm mandado.';
  if (s.esc >= 70) return 'Tem um procurador querendo conversar. Duas vezes. Eu não gosto de repetição.';
  if (s.esc >= 50) return 'Aquele contrato não me cheira bem. E olha que eu sou um disquete.';
  if (s.caixa <= -2.5) return 'O saldo tá no vermelho. O vermelho tá no preto. O preto tá no vermelho.';
  if (s.seg < 30) return 'O indicador tá no osso. O plenário e a rua estão de olho.';
  if (s.approval < 38) return 'O mapa tá laranja. Não é pôr do sol.';
  if (s.approval >= 55) return 'Tá tudo sob controle. Isso me preocupa.';
  return 'Tá tudo sob controle. Isso me preocupa.';
}

function getRisk(s) {
  const risks = [
    { k: getMetricLabel(s, 'caixa'), v: s.caixa, txt: `${getMetricLabel(s, 'caixa')} está apertado.` },
    { k: getMetricLabel(s, 'seg'), v: s.seg / 10, txt: `${getMetricLabel(s, 'seg')} está em nível crítico.` },
    { k: 'Aprovação', v: s.approval, txt: 'A aprovação não decola. O mapa está laranja.' },
    { k: getMetricLabel(s, 'alerj'), v: (s.alerj / getHouseMax(s)) * 70, txt: `Base curta em ${getMetricLabel(s, 'alerj')}.` },
    { k: getMetricLabel(s, 'bras'), v: s.bras, txt: `${getMetricLabel(s, 'bras')} está com paciência curta.` }
  ];
  risks.sort((a, b) => a.v - b.v);
  return risks[0];
}

/* ============================================================
   IMPRENSA — pesquisa eleitoral (tracking) e relação com jornalistas
   ============================================================ */

function computePoll(s, turn = null) {
  const t = turn == null ? (s.turn || 0) : turn;
  const seedNum = Number(s.seed) || 0;
  const others = 3 + (seedNum % 5);
  const rand = seedStream(seedNum, `poll:${t}`);
  const jitter = rand() * 6 - 3;
  const player = clamp(Number(s.approval || 0) + jitter, 0, 100 - others);
  const bruno = clamp(100 - player - others, 0, 100);
  const inst = POLL_INSTITUTES[(seedNum + t) % POLL_INSTITUTES.length];
  return {
    turn: t,
    player: Math.round(player * 10) / 10,
    bruno: Math.round(bruno * 10) / 10,
    others,
    margin: Math.round((player - bruno) * 10) / 10,
    leader: player >= bruno ? 'player' : 'opponent',
    institute: inst
  };
}

function updatePolls(s) {
  if (!s) return [];
  if (!Array.isArray(s.polls)) s.polls = [];
  const entry = computePoll(s, s.turn);
  const idx = s.polls.findIndex(p => p.turn === s.turn);
  if (idx >= 0) s.polls[idx] = entry;
  else s.polls.push(entry);
  if (s.polls.length > 24) s.polls = s.polls.slice(-24);
  return s.polls;
}

function getLatestPoll(s) {
  if (!s) return null;
  if (Array.isArray(s.polls) && s.polls.length) return s.polls[s.polls.length - 1];
  return computePoll(s, s.turn || 0);
}

function getPollTrend(s) {
  const list = (s && Array.isArray(s.polls)) ? s.polls : [];
  if (list.length < 2) return 0;
  return list[list.length - 1].player - list[list.length - 2].player;
}

function recordAprHistory(s) {
  if (!s) return;
  if (!Array.isArray(s.aprHistory)) s.aprHistory = [];
  const entry = { turn: s.turn, approval: s.approval, caixa: s.caixa, apr: { ...s.apr } };
  const idx = s.aprHistory.findIndex(h => h.turn === s.turn);
  if (idx >= 0) s.aprHistory[idx] = entry;
  else s.aprHistory.push(entry);
  if (s.aprHistory.length > 32) s.aprHistory = s.aprHistory.slice(-32);
}

/* Relação 0–100 com cada jornalista. 50 = neutro. */
function getJournalistRelation(s, id) {
  const raw = s && s.relations ? s.relations[id] : null;
  return clamp(Number(raw == null ? 50 : raw), 0, 100);
}

function adjustJournalistRelation(s, id, delta) {
  if (!s || !id) return 50;
  if (!s.relations) s.relations = {};
  const next = clamp(getJournalistRelation(s, id) + Number(delta || 0), 0, 100);
  s.relations[id] = next;
  return next;
}

function getPressBias(s) {
  if (!s || typeof JOURNALISTS === 'undefined') return 0;
  const vals = JOURNALISTS.map(j => getJournalistRelation(s, j.id));
  return (vals.reduce((a, b) => a + b, 0) / vals.length - 50) / 50;
}

/* ============================================================
   PLANILHA 97 — alocação trimestral e crédito
   ============================================================ */

function applyBudget(s, areaId) {
  if (!s || typeof BUDGET_AREAS === 'undefined') return { ok: false, msg: 'Planilha indisponível.' };
  if (s.budgetTurn === s.turn) return { ok: false, msg: 'A planilha deste período já foi fechada.' };
  const area = BUDGET_AREAS.find(a => a.id === areaId);
  if (!area) return { ok: false, msg: 'Área inválida.' };
  if (s.caixa + (area.effects.caixa || 0) < -5.5) return { ok: false, msg: 'Não há caixa nem verba para esse pacote.' };
  const deltas = applyEffects(s, area.effects);
  s.budgetTurn = s.turn;
  s.history.push({
    turn: s.turn,
    subject: `Planilha 97 — ${area.label}`,
    label: 'Fechamento de verba trimestral',
    deltas: deltas.slice(),
    result: `A verba de ${area.label} foi reservada e executada no período.`
  });
  return { ok: true, deltas, msg: `${area.label}: verba reservada. A planilha fechou.` };
}

function takeLoan(s, amountBi = 0.8) {
  if (!s) return { ok: false, msg: 'Sem estado.' };
  if (!Array.isArray(s.loans)) s.loans = [];
  const count = s.loans.length + 1;
  const amount = Math.max(0.2, Number(amountBi) || 0.8);
  const monthly = -Math.round((amount * 1000) / 24);
  const until = Math.min(15, s.turn + 8);
  const rec = { id: `loan_${count}`, label: `Empréstimo bancário #${count}`, monthly, until };
  const deltas = applyEffects(s, {
    caixa: amount,
    bras: -2,
    risk: { contas: 4 },
    recurring: [rec]
  });
  s.loans.push({ turn: s.turn, amount, monthly, until });
  s.history.push({
    turn: s.turn,
    subject: `Empréstimo bancário #${count}`,
    label: `Crédito de ${fmtMoney(amount)}`,
    deltas: deltas.slice(),
    result: 'O banco depositou. A dívida entrou na planilha do próximo governo.'
  });
  return { ok: true, deltas, msg: `${fmtMoney(amount)} entraram no caixa. A parcela mensal é de ${fmtMonthly(monthly)}.` };
}

function getElectionResults(s) {
  if (s.lastElection) return s.lastElection;
  const role = getRoleCfg(s);
  const regMap = getRegionsMap(s);
  const regKeys = Object.keys(regMap);
  const debate = s.flags.debate;
  const debateScore = Number(s.flags.debateScore) || 0;
  const campaign = (s.flags.campaignStrategy && typeof CAMPAIGN_STRATEGIES !== 'undefined')
    ? CAMPAIGN_STRATEGIES.find(c => c.id === s.flags.campaignStrategy) : null;
  const endorsement = (s.flags.endorsement && typeof ENDORSEMENTS !== 'undefined')
    ? ENDORSEMENTS.find(e => e.id === s.flags.endorsement) : null;
  let swing = (s.rand() * 4) - 2;
  if (debate === 'legado') swing += 0.5;
  if (debate === 'futuro') swing += 0.8;
  if (debate === 'ataque') swing -= 0.5;
  swing += clamp(debateScore * 0.35, -1.5, 2.5);
  if (campaign) swing += Number(campaign.swing) || 0;
  if (endorsement) swing += Number(endorsement.swing) || 0;
  const final = clamp(s.approval + swing, 0, 100);
  const diff = getDifficultyCfg(s);
  const winThreshold = clamp((role.winThreshold ?? 50) + (diff.winDelta || 0), 0, 100);
  const goldThreshold = clamp((role.goldThreshold ?? 55) + (diff.goldDelta || 0), 0, 100);
  const win = final >= winThreshold;
  const promises = getPromiseStatus(s);
  const chainsDone = Object.values(s.chains).filter(v => v >= 2).length;
  const doneCount = promises.filter(p => p.ok).length;
  const promisesMet = promises.length ? (Array.isArray(s.activeProjects) && s.activeProjects.length ? doneCount >= Math.min(2, promises.length) : promises.every(p => p.ok)) : false;
  const golden = win && promisesMet && chainsDone >= 2 && final >= goldThreshold && s.esc <= 20;
  const regions = {};
  for (const k of regKeys) {
    let local = clamp((s.apr[k] ?? 45) + (s.rand() * 6 - 3), 0, 100);
    if (campaign && campaign.regions.includes(k)) local = clamp(local + 1.5, 0, 100);
    if (endorsement) {
      if (endorsement.regions.includes(k)) local = clamp(local + (endorsement.bonus || 0), 0, 100);
      if (!endorsement.regions.length && endorsement.bonus) local = clamp(local + endorsement.bonus, 0, 100);
    }
    regions[k] = { approval: local, won: local >= winThreshold };
  }
  const others = 3 + (s.seed % 5);
  const playerPct = clamp(final, 0, 100 - others);
  const brunoPct = clamp(100 - playerPct - others, 0, 100);
  const runoffNeeded = role.paradigm === 'executive' && !win && playerPct < 50 && brunoPct < 50;
  s.lastElection = {
    final, win, golden, winThreshold, regions, swing, promises, chainsDone,
    playerPct, brunoPct, others, debateScore, runoffNeeded,
    campaign: s.flags.campaignStrategy || null,
    endorsement: s.flags.endorsement || null,
    debate: s.flags.debate || null
  };
  return s.lastElection;
}

/* Segundo turno: só para cargos executivos, quando ninguém passa de 50%. */
function getRunoffResults(s) {
  const first = getElectionResults(s);
  if (!first || !first.runoffNeeded) return null;
  if (s.lastRunoff) return s.lastRunoff;
  const rand = seedStream(s.seed, 'runoff');
  const push = Number(s.flags.runoffPush) || 0;
  const swing = (rand() * 6 - 3) + push;
  const playerPct = clamp(first.playerPct + swing, 0, 100);
  const brunoPct = clamp(100 - playerPct, 0, 100);
  const win = playerPct >= 50;
  const golden = false;
  s.lastRunoff = { playerPct, brunoPct, swing, win, golden, first, secondRound: true };
  return s.lastRunoff;
}

function getEndingId(s) {
  const forced = checkEndings(s);
  if (forced) return forced;
  const e = getElectionResults(s);
  if (e.win) return e.golden ? 'ouro' : 'reeleito';
  return 'derrotado';
}

function getEnding(id, s = null) {
  const role = getRoleCfg(s);
  const pool = role.endings || ENDINGS;
  return pool[id] || ENDINGS[id] || ENDINGS.derrotado;
}

function getApprovalColor(v) {
  const a = clamp(v, 0, 100);
  const orange = [217, 119, 42];
  const neutral = [200, 200, 184];
  const blue = [42, 111, 176];
  let from, to, t;
  if (a < 50) { from = orange; to = neutral; t = a / 50; }
  else { from = neutral; to = blue; t = (a - 50) / 50; }
  const c = from.map((x, i) => Math.round(x + (to[i] - x) * t));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}

function generateHeadlines(s) {
  if (typeof generateJournalEdition === 'function') {
    const edition = generateJournalEdition(s);
    s.lastJournalEdition = edition;
    return edition.headlines;
  }
  return [
    { type: 'main', text: 'GOVERNO FECHA TRIMESTRE' },
    { type: 'secondary', text: 'OBRAS: PROMESSAS ANTIGAS VOLTAM À AGENDA' },
    { type: 'note', text: 'Relatório oficial tem 300 páginas.' }
  ];
}

function generateReportData(s) {
  const prev = s.turnStart || snapshotState(s);
  const maxH = getHouseMax(s);
  const activeRec = getActiveRecurring(s);
  const totalMonthly = getRecurringMonthlyTotal(s);
  const decisions = s.history.filter(h => h.turn === s.turn);
  const skipped = (s.inbox || []).filter(e => !e.resolved).length;
  const riskLines = RISK_AREAS
    .filter(a => (s.risk[a] || 0) >= 25)
    .sort((a, b) => (s.risk[b] || 0) - (s.risk[a] || 0))
    .map(a => ({ area: a, label: RISK_LABELS[a], value: Math.round(s.risk[a] || 0), level: riskLevel(s.risk[a] || 0) }));
  return {
    turnLabel: getTurnLabel(s.turn, s),
    roleTitle: getGovTitle(s),
    territoryName: getTerritoryCfg(s).name,
    party: getPartyCfg(s),
    kpis: [
      { key: 'caixa', label: getMetricLabel(s, 'caixa'), prev: fmtMoney(prev.caixa), cur: fmtMoney(s.caixa), delta: `${fmtDelta(s.caixa - prev.caixa)} bi`, dir: s.caixa - prev.caixa },
      { key: 'seg', label: getMetricLabel(s, 'seg'), prev: Math.round(prev.seg), cur: Math.round(s.seg), delta: fmtDelta(s.seg - prev.seg), dir: s.seg - prev.seg },
      { key: 'apr', label: getMetricLabel(s, 'apr'), prev: fmtPct(prev.approval), cur: fmtPct(s.approval), delta: `${fmtDelta(s.approval - prev.approval)}%`, dir: s.approval - prev.approval },
      { key: 'alerj', label: getMetricLabel(s, 'alerj'), prev: `${Math.round(prev.alerj)}/${maxH}`, cur: `${Math.round(s.alerj)}/${maxH}`, delta: fmtDelta(s.alerj - prev.alerj), dir: s.alerj - prev.alerj },
      { key: 'bras', label: getMetricLabel(s, 'bras'), prev: `${Math.round(prev.bras)}/100`, cur: `${Math.round(s.bras)}/100`, delta: fmtDelta(s.bras - prev.bras), dir: s.bras - prev.bras }
    ],
    scandalHint: getScandalHint(s),
    lastRecurring: s.lastRecurring && s.lastRecurring.turn === s.turn ? s.lastRecurring : null,
    totalMonthly,
    activeRec,
    riskLines,
    decisions,
    skipped,
    headlines: s.lastHeadlines || [],
    deadlines: getNextDeadlines(s),
    assessorLine: getAssessorLine(s)
  };
}

function generateReport(s) {
  const prev = s.turnStart || snapshotState(s);
  const decisions = s.history.filter(h => h.turn === s.turn);
  const skipped = (s.inbox || []).filter(e => !e.resolved).length;
  const maxH = getHouseMax(s);
  const lines = [];
  lines.push(`RELATÓRIO — ${getTurnLabel(s.turn, s)}`);
  lines.push(`${getGovTitle(s)}: ${s.playerName} (${getPartyCfg(s).short}) · ${getTerritoryCfg(s).name}`);
  lines.push('='.repeat(52));
  lines.push('');
  lines.push(`${getMetricLabel(s, 'caixa').toUpperCase()}: ${fmtMoney(prev.caixa)} → ${fmtMoney(s.caixa)}   (${fmtDelta(s.caixa - prev.caixa)} bi)`);
  lines.push(`${getMetricLabel(s, 'seg').toUpperCase()}: ${Math.round(prev.seg)} → ${Math.round(s.seg)}`);
  lines.push(`APROVAÇÃO: ${fmtPct(prev.approval)} → ${fmtPct(s.approval)}`);
  lines.push(`${getMetricLabel(s, 'alerj').toUpperCase()}: ${Math.round(s.alerj)}/${maxH}`);
  lines.push(`${getMetricLabel(s, 'bras').toUpperCase()}: ${Math.round(s.bras)}/100`);
  lines.push(`ESCÂNDALO: ${getScandalHint(s)}`);
  if (s.lastRecurring && s.lastRecurring.turn === s.turn && s.lastRecurring.totalMonthly !== 0) {
    lines.push(`RECORRENTES: ${fmtQuarterly(s.lastRecurring.deltaBi)} no período (${fmtMonthly(s.lastRecurring.totalMonthly)})`);
  } else {
    const activeTotal = getRecurringMonthlyTotal(s);
    if (activeTotal !== 0) {
      lines.push(`RECORRENTES: ${fmtMonthly(activeTotal)} (${fmtQuarterly((activeTotal * 3) / 1000)}/período)`);
    }
  }
  lines.push('');
  lines.push('-'.repeat(52));
  lines.push('COMPROMISSOS MENSAIS ATIVOS');
  const activeRec = getActiveRecurring(s);
  if (!activeRec.length) lines.push('  (nenhum compromisso mensal ativo)');
  activeRec.forEach(r => {
    const untilTxt = r.until != null ? `até T${r.until + 1}` : 'permanente';
    lines.push(`  • ${r.label}: ${fmtMonthly(r.monthly)} (${untilTxt})`);
  });
  lines.push('');
  lines.push('-'.repeat(52));
  lines.push('RISCO ACUMULADO');
  const riskLines = RISK_AREAS
    .filter(a => (s.risk[a] || 0) >= 25)
    .sort((a, b) => (s.risk[b] || 0) - (s.risk[a] || 0));
  if (!riskLines.length) lines.push('  (nenhum risco relevante — por enquanto)');
  riskLines.forEach(a => {
    const v = s.risk[a] || 0;
    lines.push(`  • ${RISK_LABELS[a]}: ${riskLevel(v)} (${Math.round(v)}/100)`);
  });
  lines.push('');
  lines.push('-'.repeat(52));
  lines.push('DELIBERAÇÕES');
  if (!decisions.length) lines.push('  (nenhuma decisão registrada)');
  decisions.forEach(d => {
    lines.push(`  • ${d.subject}`);
    lines.push(`    → ${d.label}`);
    if (d.deltas && d.deltas.length) lines.push(`    ${d.deltas.join(' · ')}`);
  });
  if (skipped) lines.push(`  • ${skipped} mensagem(ns) ficaram sem resposta.`);
  lines.push('');
  lines.push('-'.repeat(52));
  lines.push('MANCHETES');
  (s.lastHeadlines || []).forEach(h => lines.push(`  • ${h.text}`));
  lines.push('');
  lines.push('-'.repeat(52));
  lines.push('PRÓXIMOS PRAZOS');
  const deadlines = getNextDeadlines(s);
  if (!deadlines.length) lines.push('  (nenhum prazo imediato)');
  deadlines.forEach(d => lines.push(`  • ${getTurnLabel(d.t, s)} — ${d.text}`));
  lines.push('');
  lines.push('-'.repeat(52));
  lines.push('ASSESSOR');
  lines.push(`  "${getAssessorLine(s)}"`);
  lines.push('');
  lines.push('='.repeat(52));
  lines.push('Documento gerado pelo Politics 27.');
  return lines.join('\n');
}

function validateGameData() {
  const issues = [];
  if (EMAIL_SLOTS.length !== 40) issues.push(`Esperadas 40 vagas, encontradas ${EMAIL_SLOTS.length}.`);
  EMAIL_SLOTS.forEach(slot => {
    if (slot.variants.length !== 5) issues.push(`Vaga ${slot.turn}/${slot.id}: ${slot.variants.length} variantes.`);
    slot.variants.forEach(id => {
      if (!EMAIL_BY_ID[id]) issues.push(`Vaga ${slot.turn}/${slot.id}: e-mail ausente "${id}".`);
    });
  });
  const ids = EMAILS.map(e => e.id);
  const dup = [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];
  if (dup.length) issues.push(`IDs duplicados: ${dup.join(', ')}.`);
  if (ids.length !== 200) issues.push(`Esperados 200 e-mails, encontrados ${ids.length}.`);
  if (CRISES.length !== 40) issues.push(`Esperadas 40 crises, encontradas ${CRISES.length}.`);
  const noRisk = CRISES.filter(c => !c.riskArea || !RISK_LABELS[c.riskArea]);
  if (noRisk.length) issues.push(`Crises sem riskArea válida: ${noRisk.map(c => c.id).join(', ')}.`);
  if (PROMISES.length !== 10) issues.push(`Esperadas 10 promessas, encontradas ${PROMISES.length}.`);
  if (typeof URGENT_EVENTS === 'undefined' || URGENT_EVENTS.length !== 24) issues.push('Esperados 24 eventos urgentes.');
  if (typeof JOURNALISTS === 'undefined' || JOURNALISTS.length !== 12) issues.push('Esperados 12 jornalistas.');
  if (typeof READERS === 'undefined' || READERS.length !== 12) issues.push('Esperados 12 leitores.');
  if (typeof AVATAR_OPTIONS === 'undefined' || AVATAR_OPTIONS.length !== 9) issues.push('Esperados 9 retratos.');

  if (typeof ROLES === 'undefined' || Object.keys(ROLES).length !== 3 || !['dep_federal', 'senador', 'presidente'].every(id => ROLES[id])) issues.push('Esperados os cargos deputado federal, senador e presidente em ROLES.');
  if (typeof DIFFICULTIES === 'undefined' || Object.keys(DIFFICULTIES).length !== 5) {
    issues.push('Esperadas 5 dificuldades em DIFFICULTIES.');
  } else {
    DIFFICULTY_ORDER.forEach(id => {
      const d = DIFFICULTIES[id];
      if (!d) { issues.push(`Dificuldade ausente: ${id}.`); return; }
      if (!d.start || typeof d.crisisChanceMult !== 'number') issues.push(`Dificuldade ${id} incompleta.`);
    });
    /* Balance pass: a régua precisa ficar monotonicamente mais dura. */
    let prev = null;
    DIFFICULTY_ORDER.forEach(id => {
      const d = DIFFICULTIES[id];
      if (!d) return;
      const bench = {
        caixa: Number(d.start?.caixa) || 0,
        win: Number(d.winDelta) || 0,
        crise: Number(d.crisisChanceMult) || 1,
        esc: Number(d.scandalMult) || 1
      };
      if (prev) {
        if (bench.win < prev.win) issues.push(`Balance: ${id} tem winDelta menor que ${prev.id}.`);
        if (bench.crise < prev.crise - 0.001) issues.push(`Balance: ${id} tem crise mais rara que ${prev.id}.`);
        if (bench.esc < prev.esc - 0.001) issues.push(`Balance: ${id} perdoa mais escândalo que ${prev.id}.`);
        if (bench.caixa > prev.caixa + 0.001) issues.push(`Balance: ${id} dá mais caixa que ${prev.id}.`);
      }
      prev = { id, ...bench };
    });
  }
  if (typeof TERRITORIES === 'undefined' || Object.keys(TERRITORIES).length !== 8) issues.push('Esperados 8 territórios em TERRITORIES.');
  if (typeof TERRITORY_MAPS === 'undefined' || Object.keys(TERRITORY_MAPS).length !== 8) issues.push('Esperados 8 mapas SVG em TERRITORY_MAPS.');
  if (typeof REAL_PARTIES === 'undefined' || Object.keys(REAL_PARTIES).length !== 30) issues.push('Esperados 30 partidos reais.');
  if (typeof COMMITTEES !== 'undefined' && COMMITTEES.length !== 4) issues.push('Esperadas 4 comissões em COMMITTEES.');
  if (typeof BUDGET_AREAS !== 'undefined' && BUDGET_AREAS.length !== 4) issues.push('Esperadas 4 áreas na Planilha 97.');
  if (typeof CAMPAIGN_STRATEGIES !== 'undefined' && CAMPAIGN_STRATEGIES.length !== 4) issues.push('Esperadas 4 estratégias de campanha.');
  if (typeof ACHIEVEMENTS !== 'undefined' && ACHIEVEMENTS.length < 4) issues.push('Poucos selos em ACHIEVEMENTS.');
  if (typeof ACHIEVEMENTS !== 'undefined') {
    const seen = new Set();
    ACHIEVEMENTS.forEach(a => {
      if (seen.has(a.id)) issues.push(`Selo duplicado: ${a.id}.`);
      seen.add(a.id);
      if (typeof a.check !== 'function') issues.push(`Selo ${a.id} sem função de verificação.`);
      if (a.minDifficulty && typeof DIFFICULTY_RANK !== 'undefined' && DIFFICULTY_RANK[a.minDifficulty] == null) {
        issues.push(`Selo ${a.id} exige dificuldade desconhecida: ${a.minDifficulty}.`);
      }
    });
    if (!ACHIEVEMENTS.some(a => a.minDifficulty && DIFFICULTY_RANK[a.minDifficulty] >= DIFFICULTY_RANK.dificil)) {
      issues.push('Nenhum selo exige dificuldade Difícil ou superior.');
    }
  }
  if (typeof CAREER_PERKS !== 'undefined') {
    const perkIds = new Set(CAREER_PERKS.map(p => p.id));
    if (CAREER_PERKS.length < 4) issues.push('Árvore de perks com poucos nós.');
    CAREER_PERKS.forEach(p => {
      if (!(Number(p.cost) > 0)) issues.push(`Perk ${p.id} sem custo de capital.`);
      (p.requires || []).forEach(req => {
        if (!perkIds.has(req)) issues.push(`Perk ${p.id} exige ${req}, que não existe.`);
        if (req === p.id) issues.push(`Perk ${p.id} exige a si mesmo.`);
      });
    });
    if (!CAREER_PERKS.some(p => (p.requires || []).length)) issues.push('Árvore de perks sem pré-requisitos (não é uma árvore).');
  }

  if (typeof TERRITORIES !== 'undefined' && typeof TERRITORY_MAPS !== 'undefined') {
    Object.values(TERRITORIES).forEach(t => {
      const m = TERRITORY_MAPS[t.id];
      if (!m) { issues.push(`Mapa ausente para ${t.id}`); return; }
      Object.keys(t.regions || {}).forEach(rk => {
        if (!m.regions[rk]) issues.push(`Região ${rk} sem polígono SVG em ${t.id}`);
      });
      if (!t.promises || t.promises.length !== 10) issues.push(`Território ${t.id} sem 10 promessas.`);
    });
  }
  if (issues.length) console.warn('[Politics 27] Validação:\n' + issues.join('\n'));
  return issues;
}

function getChronicle(s) {
  const lines = [];
  const party = getPartyCfg(s);
  const ter = getTerritoryCfg(s);
  const allPromises = getPromisesList(s);
  lines.push('POLITICS 27 — CRÔNICA DE UM MANDATO');
  lines.push('='.repeat(52));
  lines.push(`${getGovTitle(s)}: ${s.playerName || getGovTitle(s)}`);
  lines.push(`Território: ${ter.name} (${ter.uf}) · Partido: ${party.short} (${party.number})`);
  lines.push(`Modo: ${s.mode === 'career' ? 'Carreira Política' : 'Mandato Livre'} · Semente: ${s.seed}`);
  const projTitles = (s.activeProjects && s.activeProjects.length)
    ? s.activeProjects.map(p => `${p.title} (${p.stage}/${p.maxStage || 3})`)
    : s.promises.map(id => allPromises.find(p => p.id === id)?.title || id);
  lines.push(`Projetos aceitos: ${projTitles.length ? projTitles.join('; ') : 'nenhum projeto aceito ainda'}`);
  if (s.recurringLog && s.recurringLog.length) {
    lines.push('Compromissos mensais assumidos:');
    s.recurringLog.forEach(r => {
      const untilTxt = r.until != null ? `até T${r.until + 1}` : 'permanente';
      lines.push(`  • ${r.label}: ${fmtMonthly(r.monthly)} (${untilTxt})`);
    });
  }
  lines.push('');
  s.history.forEach(h => {
    lines.push(`${getTurnLabel(h.turn, s)} — ${h.subject}`);
    lines.push(`  Decisão: ${h.label}`);
    if (h.deltas && h.deltas.length) lines.push(`  Efeitos: ${h.deltas.join(' · ')}`);
    lines.push('');
  });
  lines.push('-'.repeat(52));
  const endingTitle = s.ending ? formatGovText(getEnding(s.ending, s).title, s) : 'em andamento';
  lines.push(`Resultado final: ${endingTitle}`);
  lines.push(`Aprovação final: ${fmtPct(s.approval)}`);
  lines.push(`${getMetricLabel(s, 'caixa')}: ${fmtMoney(s.caixa)}`);
  lines.push(`${getMetricLabel(s, 'seg')}: ${Math.round(s.seg)}/100`);
  lines.push(`${getMetricLabel(s, 'alerj')}: ${Math.round(s.alerj)}/${getHouseMax(s)}`);
  lines.push(`Escândalo: ${Math.round(s.esc)}/100`);
  lines.push('');
  lines.push('Nada disso é real. Infelizmente, alguns problemas são.');
  return lines.join('\n');
}

/* ============================================================
   SELOS E CARREIRA
   ============================================================ */

const ACHIEVEMENT_STORE = 'SI_GABINETE_ACHIEVEMENTS';

function getAchievementStore() {
  try {
    if (typeof localStorage === 'undefined') return [];
    const raw = localStorage.getItem(ACHIEVEMENT_STORE);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr : [];
  } catch (e) { return []; }
}

function checkAchievements(s, endingId) {
  if (!s || typeof ACHIEVEMENTS === 'undefined') return [];
  const store = new Set(getAchievementStore());
  const owned = new Set(Array.isArray(s.achievements) ? s.achievements : []);
  const rankOf = id => (typeof DIFFICULTY_RANK !== 'undefined' && DIFFICULTY_RANK[id] != null) ? DIFFICULTY_RANK[id] : 0;
  const playerRank = rankOf(s.difficulty || 'normal');
  const fresh = [];
  ACHIEVEMENTS.forEach(a => {
    const need = rankOf(a.minDifficulty || 'estagio');
    if (playerRank < need) return;
    let ok = false;
    try { ok = !!a.check(s, endingId); } catch (e) { ok = false; }
    if (!ok) return;
    if (!owned.has(a.id)) fresh.push(a);
    owned.add(a.id);
    store.add(a.id);
  });
  s.achievements = Array.from(owned);
  try {
    if (typeof localStorage !== 'undefined') localStorage.setItem(ACHIEVEMENT_STORE, JSON.stringify(Array.from(store)));
  } catch (e) { /* sem localStorage */ }
  return fresh;
}

function getAchievementList() {
  const owned = new Set(getAchievementStore());
  if (typeof ACHIEVEMENTS === 'undefined') return [];
  return ACHIEVEMENTS.map(a => ({ ...a, owned: owned.has(a.id) }));
}

function getDifficultyLabel(id) {
  if (typeof DIFFICULTIES !== 'undefined' && DIFFICULTIES[id]) return DIFFICULTIES[id].label;
  return id || '';
}
