/* Carreira eleitoral: filiação, disputa partidária e campanha curta. */
const CAREER_ACTIONS = [
  { id: 'rally', name: 'Comício', cost: 0.16, recognition: 1, votes: 5, detail: 'Mobiliza sua base e aumenta o apoio local.' },
  { id: 'media', name: 'Propaganda eleitoral', cost: 0.22, recognition: 7, votes: 2, detail: 'Amplia o reconhecimento em todo o território.' },
  { id: 'alliance', name: 'Aliança política', cost: 0.08, recognition: 1, votes: 5, reputation: 2, detail: 'Busca apoio de liderança e fortalece a chapa.' },
  { id: 'visit', name: 'Visita a municípios', cost: 0.09, recognition: 2, votes: 4, detail: 'Aproxima a candidatura de uma região escolhida.' },
  { id: 'interview', name: 'Entrevista', cost: 0.03, recognition: 5, votes: 1, detail: 'Aumenta o reconhecimento; a reputação influencia o resultado.' },
  { id: 'debate', name: 'Debate', cost: 0.04, recognition: 2, votes: 3, detail: 'Compara preparo, popularidade e reputação com os adversários.' }
];

function careerEnsure(state) {
  const c = state.career || (state.career = {});
  c.terms ||= [];
  c.partyHistory ||= [state.partyId];
  c.elections ||= [];
  c.candidates ||= [];
  c.reputation = Number.isFinite(c.reputation) ? c.reputation : 35;
  c.influence = Number.isFinite(c.influence) ? c.influence : 18;
  c.experience = Number.isFinite(c.experience) ? c.experience : 0;
  const openingFunds = { estagio: 1.05, facil: 0.85, normal: 0.72, dificil: 0.62, ferro: 0.52 }[state.difficulty] || 0.72;
  c.resources = Number.isFinite(c.resources) ? c.resources : openingFunds;
  c.promises ||= [];
  if (!c.partyChair) {
    const rand = careerSeed(state, 'party-chair');
    const first = ['Marina', 'Rafael', 'Caio', 'Lívia', 'André', 'Cecília'];
    const last = ['Almeida', 'Barbosa', 'Mendes', 'Ferreira', 'Nogueira', 'Azevedo'];
    c.partyChair = { name: `${first[Math.floor(rand() * first.length)]} ${last[Math.floor(rand() * last.length)]}`, support: 35 };
  }
  return c;
}

function careerSeed(state, salt) {
  let n = Number(state.seed) || 97;
  for (const ch of String(salt)) n = (n * 31 + ch.charCodeAt(0)) >>> 0;
  return () => { n = (1664525 * n + 1013904223) >>> 0; return n / 4294967296; };
}

function careerCreateRivals(state) {
  const c = careerEnsure(state);
  if (c.candidates.length) { c.candidates.forEach(person => { person.office = state.roleId; }); return c.candidates; }
  const first = ['Marina', 'Rafael', 'Caio', 'Lívia', 'André', 'Cecília', 'Jonas', 'Paula'];
  const last = ['Almeida', 'Barbosa', 'Mendes', 'Ferreira', 'Nogueira', 'Azevedo', 'Lima', 'Pires'];
  const rand = careerSeed(state, 'politicians');
  const party = getPartyCfg(state);
  const partyIds = typeof REAL_PARTIES !== 'undefined' ? Object.keys(REAL_PARTIES) : [state.partyId];
  c.candidates = Array.from({ length: 3 }, (_, i) => {
    const partyId = i === 0 ? state.partyId : partyIds[Math.floor(rand() * partyIds.length)];
    return {
    id: `rival-${i + 1}`, name: `${first[Math.floor(rand() * first.length)]} ${last[Math.floor(rand() * last.length)]}`,
    partyId, party: partyId === state.partyId ? party.short : (REAL_PARTIES[partyId]?.short || ''), office: state.roleId, popularity: 39 + Math.floor(rand() * 15),
    reputation: 24 + Math.floor(rand() * 19), experience: Math.floor(rand() * 5),
    influence: 18 + Math.floor(rand() * 18), electoralStrength: 30 + Math.floor(rand() * 16), resources: 0.55 + rand() * 0.8,
    relation: 'rival'
    };
  });
  return c.candidates;
}

function careerModal(title, body, actions) {
  return showModal({ title, body, actions, className: 'wide' });
}

async function careerApplyAction(state, action, round, slot) {
  const c = careerEnsure(state);
  const targets = typeof getRegionsMap === 'function' ? getRegionsMap(state) : {};
  const keys = Object.keys(targets);
  let target = keys.length ? keys[(round + slot + Number(state.seed || 0)) % keys.length] : null;
  if (action.id === 'visit' || action.id === 'rally') {
    if (keys.length) {
      const picked = await careerModal(`${action.name} — escolha uma região`, '<p>A ação concentra apoio eleitoral na região escolhida.</p>', keys.map(k => ({ label: targets[k].name, value: k })));
      if (picked && targets[picked]) target = picked;
    }
  }
  const cost = Math.min(action.cost, Math.max(0, c.resources));
  c.resources = Math.max(0, c.resources - cost);
  const affordability = cost < action.cost ? 0.45 : 1;
  const rep = Number(c.reputation) || 0;
  let gain = action.votes * affordability;
  if (action.id === 'interview') gain += (rep - 35) * 0.07;
  if (action.id === 'debate') {
    const skill = (Number(state.seg) || 45) * 0.035 + rep * 0.04 + (Number(state.approval) || 45) * 0.025;
    const enemy = Math.max(...c.candidates.map(x => x.experience * 1.2 + x.reputation * 0.35), 12);
    gain += Math.max(-3, Math.min(4, (skill - enemy) * 0.12));
  }
  c.popularity = Math.min(90, (Number(c.popularity) || 40) + (action.id === 'rally' ? 1 : 0.35) * affordability);
  c.recognition = Math.min(60, (Number(c.recognition) || 10) + action.recognition * affordability);
  c.campaignVotes = (Number(c.campaignVotes) || 0) + gain;
  if (action.reputation) c.reputation = Math.min(100, c.reputation + action.reputation);
  if ((action.id === 'visit' || action.id === 'rally') && target) {
    c.regionalStrength ||= {};
    c.regionalStrength[target] = (c.regionalStrength[target] || 0) + gain;
  }
  state.history ||= [];
  state.history.push({ turn: state.turn || 0, subject: 'Campanha eleitoral', label: action.name, deltas: [`Verba −R$ ${cost.toFixed(2)} bi`], result: action.detail });
  return { action, target, cost, gain };
}

function careerPoll(state, round) {
  const c = careerEnsure(state);
  const noise = careerSeed(state, `poll-${round}`)() * 2 - 1;
  const player = Math.max(5, Math.min(75, 25 + (Number(c.popularity) - 40) * 0.32 + (Number(c.recognition) - 10) * 0.2 + (Number(c.campaignVotes) || 0) * 0.55 + noise));
  const rivals = careerCreateRivals(state).map(r => ({ name: r.name, pct: Math.max(4, 25 + (r.popularity - 40) * 0.25 + (r.electoralStrength - 40) * 0.22 - (Number(c.campaignVotes) || 0) * 0.1) }));
  const total = player + rivals.reduce((s, r) => s + r.pct, 0);
  return [{ name: state.playerName, pct: player * 100 / total }, ...rivals.map(r => ({ name: r.name, pct: r.pct * 100 / total }))].sort((a, b) => b.pct - a.pct);
}

async function careerNomination(state) {
  const c = careerEnsure(state);
  const party = getPartyCfg(state);
  careerCreateRivals(state);
  let attempt = 0;
  while (true) {
    const options = [
      { label: 'Costurar apoio entre lideranças', value: 'lobby' },
      { label: 'Mobilizar filiados e bases locais', value: 'base' },
      { label: 'Apresentar resultados e experiência', value: 'record' }
    ];
    const selected = await careerModal('Convenção partidária', `<p>Você disputa a indicação de ${escapeHtml(party.short)}. A presidente partidária ${escapeHtml(c.partyChair.name)} considera popularidade, reputação, experiência e influência interna.</p><p><b>${escapeHtml(state.playerName)}</b>: reputação ${Math.round(c.reputation)}, influência ${Math.round(c.influence)}, experiência ${c.experience} mandato(s), apoio da liderança ${Math.round(c.partyChair.support)}.</p><p>Escolha como construir apoio para a candidatura.</p>`, options);
    if (!selected) return false;
    if (selected === 'lobby') { c.influence += 7; c.partyChair.support = Math.min(100, c.partyChair.support + 5); }
    if (selected === 'base') { c.popularity = (c.popularity || 40) + 2; c.influence += 4; c.partyChair.support = Math.min(100, c.partyChair.support + 2); }
    if (selected === 'record') { c.reputation += 4; c.influence += 2; c.partyChair.support = Math.min(100, c.partyChair.support + 3); }
    const challenger = careerCreateRivals(state).filter(x => x.partyId === state.partyId).sort((a, b) => (b.influence + b.reputation * .45 + b.experience * 2) - (a.influence + a.reputation * .45 + a.experience * 2))[0];
    const score = c.influence + c.reputation * .45 + c.experience * 2 + (c.popularity || 40) * .2 + c.partyChair.support * .25;
    const rivalScore = challenger ? challenger.influence + challenger.reputation * .45 + challenger.experience * 2 + challenger.popularity * .2 : 24;
    const roll = careerSeed(state, `primary-${attempt++}`)() * 8 - 4;
    if (score + roll >= rivalScore) {
      c.nomination = { won: true, challenger: challenger?.name || 'Convenção do partido', score: Math.round(score) };
      state.history.push({ turn: 0, subject: 'Disputa partidária', label: 'Candidatura indicada', deltas: [], result: 'A convenção confirmou sua candidatura.' });
      return true;
    }
    c.reputation = Math.max(0, c.reputation - 1);
    const retry = await careerModal('Indicação não conquistada', `<p>A convenção escolheu outra liderança. Sua carreira continua: você pode fortalecer sua posição no partido e disputar uma nova indicação.</p><p>Influência atual: ${Math.round(c.influence)} · reputação: ${Math.round(c.reputation)}.</p>`, [{ label: 'Continuar na vida partidária', value: 'retry', primary: true }, { label: 'Sair da disputa', value: 'exit' }]);
    if (retry !== 'retry') return false;
    c.influence += 3;
    c.experience += attempt > 2 ? 1 : 0;
  }
}

async function careerCampaign(state, replenish = false) {
  const c = careerEnsure(state);
  c.campaignVotes = 0;
  c.recognition = 10;
  c.popularity = Number.isFinite(c.popularity) ? c.popularity : Object.values(state.apr || {}).reduce((s, x) => s + Number(x), 0) / Math.max(1, Object.keys(state.apr || {}).length);
  c.regionalStrength = {};
  if (replenish) c.resources = Math.min(1.1, c.resources + 0.55);
  for (let round = 1; round <= 3; round++) {
    const used = [];
    for (let slot = 0; slot < 2; slot++) {
      const diffBoost = { estagio: 0.65, facil: 0.85, normal: 1, dificil: 1.18, ferro: 1.32 }[state.difficulty] || 1;
      const pick = await careerModal(`Campanha — rodada ${round}/3`, `<p>Ações restantes nesta rodada: <b>${2 - slot}</b>. Verba eleitoral disponível: <b>R$ ${c.resources.toFixed(2)} bi</b>.</p><p>Os outros partidos também fazem campanha entre suas ações.</p>`, CAREER_ACTIONS.map(a => ({ label: `${a.name} (R$ ${a.cost.toFixed(2)} bi)`, value: a.id })));
      if (!pick) return null;
      const action = CAREER_ACTIONS.find(a => a.id === pick);
      if (action) used.push(await careerApplyAction(state, action, round, slot));
      careerCreateRivals(state).forEach((r, i) => {
        const n = careerSeed(state, `ai-${round}-${slot}-${i}`)();
        r.resources = Math.max(0, r.resources - 0.06);
        r.popularity = Math.min(88, r.popularity + n * diffBoost);
        r.electoralStrength += n * 0.4 * diffBoost;
      });
    }
    const poll = careerPoll(state, round);
    c.polls ||= [];
    c.polls.push({ round, poll });
    await careerModal(`Pesquisa eleitoral — rodada ${round}`, `<table class="election-table"><thead><tr><th>Candidatura</th><th>Intenção de voto</th></tr></thead><tbody>${poll.map((p, i) => `<tr><td>${i + 1}. ${escapeHtml(p.name)}</td><td>${p.pct.toFixed(1)}%</td></tr>`).join('')}</tbody></table><p class="muted">${used.map(x => `${x.action.name}: +${x.gain.toFixed(1)} força`).join(' · ')}</p>`, [{ label: round === 3 ? 'Ir à apuração' : 'Avançar rodada', value: 'next', primary: true }]);
  }
  return careerPoll(state, 3);
}

async function careerRunoff(state, poll) {
  const c = careerEnsure(state);
  const candidates = poll.slice(0, 2);
  const pick = await careerModal('Segundo turno presidencial', `<p>Ninguém obteve maioria absoluta dos votos válidos. A disputa agora fica entre <b>${escapeHtml(candidates[0].name)}</b> (${candidates[0].pct.toFixed(1)}%) e <b>${escapeHtml(candidates[1].name)}</b> (${candidates[1].pct.toFixed(1)}%).</p><p>Negocie apoio entre os turnos ou intensifique a campanha.</p>`, [{ label: 'Negociar apoio político', value: 'alliance' }, { label: 'Intensificar campanha (R$ 0,25 bi)', value: 'push' }]);
  let boost = 0;
  if (pick === 'alliance') { c.reputation = Math.min(100, c.reputation + 2); boost = 4; }
  else if (pick === 'push') { c.resources = Math.max(0, c.resources - .25); boost = c.resources > 0 ? 3 : 1; }
  const player = candidates.find(x => x.name === state.playerName);
  const opponent = candidates.find(x => x.name !== state.playerName);
  const chance = Math.max(30, Math.min(70, 50 + ((player?.pct || 0) - (opponent?.pct || 0)) * 0.8 + boost));
  return [{ name: state.playerName, pct: chance }, { name: opponent?.name || 'Adversário', pct: 100 - chance }];
}

function careerTally(state, poll) {
  const c = careerEnsure(state);
  const role = state.roleId;
  const player = poll.find(x => x.name === state.playerName);
  let win = !!player && player === poll[0];
  let rule = 'maioria simples na circunscrição';
  let seatNote = '';
  if (role === 'presidente') {
    rule = 'maioria absoluta dos votos válidos; segundo turno entre os dois mais votados';
    win = player?.pct > 50;
    if (poll.length === 2) seatNote = 'Segundo turno realizado após negociação de apoio e campanha curta.';
  } else if (role === 'senador') {
    const elapsedYears = (c.terms || []).reduce((sum, term) => sum + (term.roleId === 'senador' ? 8 : 4), 0);
    const electionYear = 2026 + elapsedYears + (state.turn >= 14 ? (role === 'senador' ? 8 : 4) : 0);
    const vacancies = (electionYear - 2026) % 8 === 0 ? 2 : 1;
    win = !!player && poll.indexOf(player) < vacancies;
    seatNote = `${vacancies} ${vacancies === 1 ? 'vaga (renovação de um terço)' : 'vagas (renovação de dois terços)'} na eleição de ${electionYear}.`;
    rule = 'voto majoritário estadual; vencem os mais votados até o número de vagas';
  } else if (role === 'dep_federal') {
    rule = 'distribuição proporcional simplificada por quociente eleitoral e votação partidária';
    const partyCfg = getPartyCfg(state);
    const ranking = (STATE_PARTY_RANKING[state.territoryId] || STATE_PARTY_RANKING.br || []).findIndex(item => item.id === state.partyId);
    const partyRank = ranking >= 0 ? ranking + 1 : 6;
    const partyStrength = Math.max(1, 2 * (13 - partyRank));
    const stateElectorate = 100;
    const quotient = stateElectorate / 10;
    const candidateVotes = (player?.pct || 0) * 0.7;
    const partyVotes = partyStrength * 0.3 + candidateVotes;
    const seats = Math.floor(partyVotes / quotient);
    win = seats > 0 && candidateVotes >= quotient * 0.1;
    seatNote = `Votação partidária estimada ${partyVotes.toFixed(1)}; quociente ${quotient.toFixed(1)}; ${seats} vaga(s) estimada(s).`;
  }
  const result = { role, win, playerPct: player?.pct || 0, poll, rule, seatNote, electionYear: 2026 + (c.terms || []).reduce((sum, term) => sum + (term.roleId === 'senador' ? 8 : 4), 0) + (state.turn >= 14 ? (role === 'senador' ? 8 : 4) : 0), turn: state.turn || 0, promises: (state.promises || []).slice(), partyId: state.partyId };
  c.elections.push(result);
  let reputationDelta = win ? 5 : -2;
  if (c.experience > 0 && typeof getPromiseStatus === 'function') {
    const fulfilled = getPromiseStatus(state).filter(p => p.ok).length;
    reputationDelta += fulfilled * 2 - (state.promises?.length || 0) - fulfilled;
  }
  c.reputation = Math.max(0, Math.min(100, c.reputation + reputationDelta));
  if (win) c.experience++;
  return result;
}

async function runCareerElection(state, replenish = false) {
  if (!state || state.mode !== 'career') return;
  const c = careerEnsure(state);
  const ok = await careerNomination(state);
  if (!ok) {
    await careerModal('Carreira partidária', '<p>Você segue filiado, com reputação e influência preservadas. Abra Arquivo e salve sua carreira para retomá-la.</p>', [{ label: 'Continuar carreira', value: 'continue', primary: true }]);
    c.influence += 4;
    return runCareerElection(state);
  }
  const poll = await careerCampaign(state, replenish);
  if (!poll) return;
  let finalPoll = poll;
  if (state.roleId === 'presidente' && (poll.find(x => x.name === state.playerName)?.pct || 0) <= 50) finalPoll = await careerRunoff(state, poll);
  const result = careerTally(state, finalPoll);
  if (!result.win) {
    const next = await careerModal('Resultado da eleição', `<p>Você recebeu <b>${result.playerPct.toFixed(1)}%</b> e perdeu a disputa. A carreira continua; sua reputação política é ${Math.round(c.reputation)}.</p><p>Regra: ${escapeHtml(result.rule)}. ${escapeHtml(result.seatNote)}</p>`, [{ label: 'Continuar carreira e tentar novamente', value: 'continue', primary: true }]);
    if (next) { c.influence += 5; c.experience++; return runCareerElection(state, true); }
  } else {
    await careerModal('Diplomação', `<p><b>${escapeHtml(state.playerName)}</b> conquistou o mandato de ${escapeHtml(getRoleCfg(state).titleM)} com ${result.playerPct.toFixed(1)}% na pesquisa final.</p><p>${escapeHtml(result.rule)}. ${escapeHtml(result.seatNote)}</p><p>Reputação política: ${Math.round(c.reputation)} · mandato iniciado.</p>`, [{ label: 'Iniciar mandato', value: 'start', primary: true }]);
  }
  return result;
}
