/* ============================================================
   POLITICS 27 — sistema de save em Cookie + espelho local
   Serializa o estado essencial em cookies chunkados (gabinete97_c0..cN)
   para persistência real em cookie no localhost, e mantém cópia completa
   de histórico/edições em localStorage quando disponível.
   ============================================================ */

const COOKIE_PREFIX = 'gabinete97_c';
const COOKIE_META = 'gabinete97_meta';
const LOCAL_FULL_KEY = 'gabinete97_full';
const COOKIE_MAX_AGE = 60 * 60 * 24 * 30; // 30 dias
const COOKIE_CHUNK_SIZE = 3200;

function readCookieMap() {
  const out = {};
  if (typeof document === 'undefined' || !document.cookie) return out;
  document.cookie.split(';').forEach(part => {
    const idx = part.indexOf('=');
    if (idx < 0) return;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    if (k) out[k] = v;
  });
  return out;
}

function writeCookieRaw(name, value, maxAge = COOKIE_MAX_AGE) {
  if (typeof document === 'undefined') return;
  document.cookie = `${name}=${value}; path=/; max-age=${maxAge}; SameSite=Lax`;
}

function clearSavedGame() {
  const map = readCookieMap();
  Object.keys(map).forEach(k => {
    if (k === COOKIE_META || k.startsWith(COOKIE_PREFIX)) {
      writeCookieRaw(k, '', 0);
    }
  });
  try {
    if (typeof localStorage !== 'undefined') localStorage.removeItem(LOCAL_FULL_KEY);
  } catch (e) { /* sem localStorage */ }
}

function compactStateForCookie(s) {
  return {
    v: 4,
    savedAt: Date.now(),
    mode: s.mode || 'career',
    roleId: s.roleId || 'dep_federal',
    territoryId: s.territoryId || 'rj',
    partyId: s.partyId || 'mdb',
    difficulty: s.difficulty || 'facil',
    career: s.career || { terms: [], partyHistory: [] },
    customParties: s.customParties || [],
    turn: s.turn,
    playerName: s.playerName,
    avatar: s.avatar,
    gender: s.gender,
    caixa: +Number(s.caixa).toFixed(3),
    seg: Math.round(s.seg * 10) / 10,
    alerj: Math.round(s.alerj * 10) / 10,
    bras: Math.round(s.bras * 10) / 10,
    esc: Math.round(s.esc * 10) / 10,
    apr: s.apr,
    flags: s.flags || {},
    trust: s.trust || {},
    risk: s.risk || {},
    chains: s.chains || {},
    promises: s.promises || [],
    promiseReviewsDone: s.promiseReviewsDone || [],
    activeProjects: s.activeProjects || [],
    legislativeBills: s.legislativeBills || [],
    rejectedProjects: s.rejectedProjects || [],
    proposalsOffered: s.proposalsOffered || [],
    proposalsOfferedTurns: s.proposalsOfferedTurns || [],
    recurring: s.recurring || [],
    recurringLog: (s.recurringLog || []).slice(-12),
    pending: s.pending || [],
    scheduled: s.scheduled || [],
    blackSwan: s.blackSwan || null,
    achievements: s.achievements || [],
    teamArcsFired: s.teamArcsFired || [],
    heritage: s.heritage || null,
    relations: s.relations || {},
    polls: s.polls || [],
    aprHistory: s.aprHistory || [],
    committees: s.committees || {},
    ministers: s.ministers || {},
    loans: s.loans || [],
    budgetTurn: s.budgetTurn ?? -1,
    tourTurn: s.tourTurn ?? -1,
    timeline: s.timeline || [],
    crisesUsed: s.crisesUsed || [],
    eventsUsed: s.eventsUsed || [],
    salariosAtrasados: s.salariosAtrasados || 0,
    seed: s.seed,
    gameOver: !!s.gameOver,
    ending: s.ending || null,
    history: (s.history || []).slice(-18).map(h => ({
      t: h.turn, s: h.subject, l: h.label, d: h.deltas || []
    }))
  };
}

function saveGameToCookie(s) {
  if (!s || typeof document === 'undefined') return false;
  try {
    const compact = compactStateForCookie(s);
    const encoded = encodeURIComponent(JSON.stringify(compact));
    const oldMap = readCookieMap();
    Object.keys(oldMap).forEach(k => {
      if (k.startsWith(COOKIE_PREFIX)) writeCookieRaw(k, '', 0);
    });

    const chunks = Math.ceil(encoded.length / COOKIE_CHUNK_SIZE);
    for (let i = 0; i < chunks; i++) {
      writeCookieRaw(`${COOKIE_PREFIX}${i}`, encoded.slice(i * COOKIE_CHUNK_SIZE, (i + 1) * COOKIE_CHUNK_SIZE));
    }

    const meta = {
      n: chunks,
      name: s.playerName || 'Candidata(o)',
      roleId: s.roleId || 'dep_federal',
      territoryId: s.territoryId || 'rj',
      partyId: s.partyId || 'mdb',
      difficulty: s.difficulty || 'facil',
      turn: s.turn,
      mode: s.mode || 'career',
      savedAt: compact.savedAt
    };
    writeCookieRaw(COOKIE_META, encodeURIComponent(JSON.stringify(meta)));

    /* Espelho completo opcional para preservar inbox/edições inteiras do jornal */
    try {
      if (typeof localStorage !== 'undefined') {
        const full = {
          ...compact,
          inbox: s.inbox || [],
          emailLog: s.emailLog || [],
          headlineEditions: s.headlineEditions || [],
          journalHistory: s.journalHistory || { authors: [], headlines: [], readers: [], notes: [] },
          fullHistory: s.history || [],
          lastReport: s.lastReport || '',
          lastReportTurn: s.lastReportTurn,
          turnStart: s.turnStart || null
        };
        localStorage.setItem(LOCAL_FULL_KEY, JSON.stringify(full));
      }
    } catch (e) { /* ignora cota de localStorage */ }

    return true;
  } catch (err) {
    console.warn('[Politics 27] Falha ao salvar em cookie:', err);
    return false;
  }
}

function getSaveSummary() {
  const map = readCookieMap();
  if (!map[COOKIE_META]) return null;
  try {
    return JSON.parse(decodeURIComponent(map[COOKIE_META]));
  } catch (e) {
    return null;
  }
}

function hasSavedGame() {
  return !!getSaveSummary();
}

function loadGameFromCookie() {
  const map = readCookieMap();
  const meta = getSaveSummary();
  if (!meta || !meta.n) return null;
  let raw = '';
  for (let i = 0; i < meta.n; i++) {
    if (map[`${COOKIE_PREFIX}${i}`] === undefined) return null;
    raw += map[`${COOKIE_PREFIX}${i}`];
  }
  let data;
  try {
    data = JSON.parse(decodeURIComponent(raw));
  } catch (e) {
    return null;
  }
  let full = null;
  try {
    if (typeof localStorage !== 'undefined') {
      const ls = localStorage.getItem(LOCAL_FULL_KEY);
      if (ls) {
        const parsed = JSON.parse(ls);
        if (parsed && parsed.seed === data.seed && parsed.turn === data.turn) full = parsed;
      }
    }
  } catch (e) { /* usa apenas cookie */ }
  return loadGameFromData(data, full);
}

function loadGameFromData(data, full = null) {
  if (!data) return null;
  try {
    const legacyDifficulty = data.v < 4 ? ({ normal: 'facil', dificil: 'normal' }[data.difficulty] || data.difficulty || 'facil') : (data.difficulty || 'facil');
    const career = data.career || { terms: [], partyHistory: [] };
    if (data.v < 4 && !career.elections?.length) career.elections = [{ migrated: true, win: true }];
    const s = createState(data.promises || [], data.seed, {
      roleId: ['dep_federal', 'senador', 'presidente'].includes(data.roleId) ? data.roleId : 'dep_federal',
      territoryId: data.territoryId || 'rj',
      partyId: data.partyId || 'mdb',
      difficulty: legacyDifficulty,
      mode: 'career',
      career
    });

    s.turn = data.turn || 0;
    s.playerName = data.playerName || 'Candidata(o)';
    s.avatar = data.avatar || 'gov1';
    s.gender = data.gender || 'm';
    s.caixa = Number(data.caixa ?? s.caixa);
    s.seg = Number(data.seg ?? s.seg);
    s.alerj = Number(data.alerj ?? s.alerj);
    s.bras = Number(data.bras ?? s.bras);
    s.esc = Number(data.esc ?? 0);
    s.apr = { ...s.apr, ...(data.apr || {}) };
    s.flags = data.flags || {};
    s.trust = { ...s.trust, ...(data.trust || {}) };
    s.risk = { ...s.risk, ...(data.risk || {}) };
    s.chains = { ...s.chains, ...(data.chains || {}) };
    s.promiseReviewsDone = data.promiseReviewsDone || [];
    s.activeProjects = Array.isArray(data.activeProjects) ? data.activeProjects : [];
    s.legislativeBills = Array.isArray(data.legislativeBills) ? data.legislativeBills : [];
    s.rejectedProjects = Array.isArray(data.rejectedProjects) ? data.rejectedProjects : [];
    s.proposalsOffered = Array.isArray(data.proposalsOffered) ? data.proposalsOffered : [];
    s.proposalsOfferedTurns = Array.isArray(data.proposalsOfferedTurns) ? data.proposalsOfferedTurns : [];
    s.recurring = data.recurring || [];
    s.recurringLog = data.recurringLog || [];
    s.pending = data.pending || [];
    s.crisesUsed = data.crisesUsed || [];
    s.crisisCount = s.crisesUsed.length;
    s.eventsUsed = data.eventsUsed || [];
    s.eventCount = s.eventsUsed.length;
    s.salariosAtrasados = data.salariosAtrasados || 0;
    s.roleId = ['dep_federal', 'senador', 'presidente'].includes(data.roleId) ? data.roleId : 'dep_federal';
    s.customParties = Array.isArray(data.customParties) ? data.customParties : (Array.isArray(career.customParties) ? career.customParties : []);
    s.career.customParties = s.customParties;
    s.difficulty = legacyDifficulty;
    s.mode = 'career';
    s.blackSwan = data.blackSwan || ((getDifficultyCfg(s).blackSwan && typeof planBlackSwan === 'function') ? planBlackSwan(s.seed) : null);
    s.gameOver = !!data.gameOver;
    s.ending = data.ending || null;
    s.scheduled = Array.isArray(data.scheduled) ? data.scheduled : [];
    s.achievements = Array.isArray(data.achievements) ? data.achievements : [];
    s.teamArcsFired = Array.isArray(data.teamArcsFired) ? data.teamArcsFired : [];
    s.heritage = data.heritage || null;
    s.relations = data.relations || {};
    s.polls = Array.isArray(data.polls) ? data.polls : [];
    s.aprHistory = Array.isArray(data.aprHistory) ? data.aprHistory : [];
    s.committees = data.committees || {};
    s.ministers = data.ministers || {};
    s.loans = Array.isArray(data.loans) ? data.loans : [];
    s.budgetTurn = data.budgetTurn ?? -1;
    s.tourTurn = data.tourTurn ?? -1;
    s.timeline = Array.isArray(data.timeline) ? data.timeline : [];

    if (full) {
      s.inbox = full.inbox || [];
      s.emailLog = full.emailLog || [];
      s.headlineEditions = full.headlineEditions || [];
      s.journalHistory = full.journalHistory || s.journalHistory;
      s.history = full.fullHistory || [];
      s.lastReport = full.lastReport || '';
      s.lastReportTurn = full.lastReportTurn ?? null;
      s.turnStart = full.turnStart || snapshotState(s);
    } else {
      s.history = (data.history || []).map(h => ({
        turn: h.t, subject: h.s, label: h.l, deltas: h.d || [], result: ''
      }));
      s.turnStart = snapshotState(s);
    }

    recomputeApproval(s);
    return s;
  } catch (err) {
    console.warn('[Politics 27] Falha ao carregar estado:', err);
    return null;
  }
}

/* ---------- Arquivo 97: slots locais e código exportável ---------- */
const SLOT_PREFIX = 'SI_GABINETE_SLOT_';
const SLOT_META_PREFIX = 'SI_GABINETE_SLOTMETA_';
const SLOT_COUNT = 6;

function saveGameToSlot(s, n) {
  if (!s || typeof localStorage === 'undefined') return false;
  try {
    const payload = JSON.stringify(compactStateForCookie(s));
    localStorage.setItem(SLOT_PREFIX + n, payload);
    localStorage.setItem(SLOT_META_PREFIX + n, JSON.stringify({
      savedAt: Date.now(),
      name: s.playerName || 'Mandato',
      roleId: s.roleId,
      difficulty: s.difficulty || 'facil',
      turn: s.turn
    }));
    return true;
  } catch (e) { return false; }
}

function listSaveSlots() {
  const out = [];
  if (typeof localStorage === 'undefined') return out;
  for (let i = 1; i <= SLOT_COUNT; i++) {
    let meta = null;
    try {
      const raw = localStorage.getItem(SLOT_META_PREFIX + i);
      meta = raw ? JSON.parse(raw) : null;
    } catch (e) { meta = null; }
    out.push({ slot: i, meta });
  }
  return out;
}

function loadGameFromSlot(n) {
  if (typeof localStorage === 'undefined') return null;
  try {
    const raw = localStorage.getItem(SLOT_PREFIX + n);
    if (!raw) return null;
    const data = JSON.parse(raw);
    return loadGameFromData(data, null);
  } catch (e) { return null; }
}

function deleteSaveSlot(n) {
  if (typeof localStorage === 'undefined') return false;
  try {
    localStorage.removeItem(SLOT_PREFIX + n);
    localStorage.removeItem(SLOT_META_PREFIX + n);
    return true;
  } catch (e) { return false; }
}

function exportSaveCode(s) {
  if (!s) return '';
  try {
    return btoa(unescape(encodeURIComponent(JSON.stringify(compactStateForCookie(s)))));
  } catch (e) { return ''; }
}

function importSaveCode(code) {
  if (!code) return null;
  try {
    const json = decodeURIComponent(escape(atob(String(code).trim())));
    return loadGameFromData(JSON.parse(json), null);
  } catch (e) { return null; }
}
