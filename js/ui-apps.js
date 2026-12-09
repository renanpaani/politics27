/* ============================================================
   POLITICS 27 — aplicativos do desktop
   Caixa de entrada, e-mails, mapa, projetos, relatório, jornal,
   ajuda e desligar.
   ============================================================ */

let selectedRegion = 'capital';
let journalEdition = -1;

/* ---------- utilidades de conteúdo ---------- */

function shortTurn(t) {
  return `T${t + 1}`;
}

function approvalWord(v) {
  if (v < 30) return 'Crítica';
  if (v < 40) return 'Ruim';
  if (v < 50) return 'Instável';
  if (v < 60) return 'Boa';
  return 'Sólida';
}

function effectPreview(effects, s) {
  if (!effects) return '';
  try {
    if (typeof effects === 'function') effects = effects(s);
  } catch (err) {
    return '';
  }
  if (!effects) return '';
  const parts = [];
  const regMap = typeof getRegionsMap === 'function' ? getRegionsMap(s) : REGIONS;
  const regKeys = Object.keys(regMap);
  const caixaLbl = typeof getMetricLabel === 'function' ? getMetricLabel(s, 'caixa') : 'Caixa';
  const segLbl = typeof getMetricLabel === 'function' ? getMetricLabel(s, 'seg') : 'Segurança';
  const houseLbl = typeof getMetricLabel === 'function' ? getMetricLabel(s, 'alerj') : 'ALERJ';
  const brasLbl = typeof getMetricLabel === 'function' ? getMetricLabel(s, 'bras') : 'Brasília';

  if (effects.caixa) parts.push(`${caixaLbl} ${fmtDelta(effects.caixa)} bi`);
  if (effects.seg) parts.push(`${segLbl} ${fmtDelta(effects.seg)}`);
  if (effects.aprAll) parts.push(`Aprovação geral ${fmtDelta(effects.aprAll)}`);
  if (effects.aprCapital) {
    const capKey = (typeof getTerritoryCfg === 'function' ? getTerritoryCfg(s).mainRegionKey : null) || regKeys[0];
    if (regMap[capKey]) parts.push(`${regMap[capKey].short} ${fmtDelta(effects.aprCapital)}`);
  }
  if (effects.apr) {
    for (const [k, v] of Object.entries(effects.apr)) {
      let tk = k;
      if (!regMap[tk]) {
        if (k === 'capital') tk = (typeof getTerritoryCfg === 'function' ? getTerritoryCfg(s).mainRegionKey : null) || regKeys[0];
        else if (k === 'baixada') tk = regKeys[1] || regKeys[0];
        else if (k === 'leste') tk = regKeys[2] || regKeys[0];
        else if (k === 'serrana') tk = regKeys[3] || regKeys[0];
        else if (k === 'norte') tk = regKeys[4] || regKeys[0];
        else tk = regKeys[0];
      }
      if (regMap[tk]) parts.push(`${regMap[tk].short} ${fmtDelta(v)}`);
    }
  }
  if (effects.alerj) parts.push(`${houseLbl} ${fmtDelta(effects.alerj)}`);
  if (effects.bras) parts.push(`${brasLbl} ${fmtDelta(effects.bras)}`);
  if (effects.esc) parts.push('Risco de escândalo');
  if (effects.risk) {
    const sobe = [], cai = [];
    for (const [k, v] of Object.entries(effects.risk)) {
      if (!RISK_LABELS[k] || !v) continue;
      (v > 0 ? sobe : cai).push(RISK_LABELS[k]);
    }
    if (sobe.length) parts.push(`Risco ${sobe.join('/')} sobe`);
    if (cai.length) parts.push(`Risco ${cai.join('/')} cai`);
  }
  if (effects.chain) parts.push('Projeto avança');
  if (effects.flags && Object.keys(effects.flags).length) parts.push('Compromisso registrado');
  if (effects.trust) parts.push('Confiança dos aliados muda');
  if (effects.future) parts.push('Conta futura');
  if (effects.recurring && Array.isArray(effects.recurring)) {
    effects.recurring.forEach(r => {
      if (!r || !r.monthly) return;
      const untilTxt = r.until != null ? ` até T${r.until + 1}` : '/mês contínuo';
      parts.push(`${fmtMonthly(r.monthly)}${untilTxt}`);
    });
  }
  return parts.join(' · ');
}

function deltasLine(deltas) {
  if (!deltas || !deltas.length) return '';
  return `<div class="delta">${deltas.map(escapeHtml).join(' · ')}</div>`;
}

/* ============================================================
   CAIXA DE ENTRADA
   ============================================================ */

function inboxContent() {
  if (!G) return '';
  const total = G.inbox.length;
  const unread = G.inbox.filter(e => !e.read).length;
  const resolved = G.inbox.filter(e => e.resolved).length;
  const rows = G.inbox.map(entry => {
    const email = entry.email;
    const isUnread = !entry.read;
    const pid = portraitIdFor(email.who, email.from);
    const mood = getMoodFor(pid, G);
    const tag = entry.resolved
      ? '<span class="tag" style="background:#2a6fb0">RESPONDIDO</span>'
      : (isUnread ? '<span class="tag">NOVO</span>' : '');
    return `
      <div class="email-row ${isUnread ? 'unread' : ''}" data-email-id="${escapeHtml(entry.id)}" role="button" tabindex="0">
        <span class="dot" style="${isUnread ? '' : 'visibility:hidden'}"></span>
        <span class="email-thumb">${portraitFrame(pid, mood, 30, 40)}</span>
        <span class="from">${escapeHtml(email.who)} <span class="muted">· ${escapeHtml(email.from)}</span></span>
        <span class="date">${shortTurn(email.t)} · ${escapeHtml((getTurnLabel(email.t).split(' · ')[1] || '').split('/')[0])}</span>
        <span class="subj">${escapeHtml(email.subj)} ${tag}</span>
      </div>
    `;
  }).join('');

  return `
    <div class="inbox-toolbar">
      <span><b>${total}</b> mensagens · <b>${unread}</b> não lidas · <b>${resolved}</b> respondidas</span>
      <button class="win-btn small" data-inbox-action="refresh" type="button">Atualizar</button>
    </div>
    ${total ? `<div class="email-list">${rows}</div>` : `
      <div class="email-empty">
        <p><b>Caixa vazia.</b></p>
        <p>O silêncio também é uma decisão. Geralmente, a pior.</p>
      </div>
    `}
    <div class="inbox-footer">
      <span class="muted">Clique em uma mensagem para responder. O prazo é o turno.</span>
      <span class="muted">Encerre pelo botão da barra de tarefas.</span>
    </div>
  `;
}

function openInbox() {
  if (!G) return;
  const existed = openWindows.has('inbox');
  const el = openWindow('inbox', 'Mensagens — caixa de entrada', inboxContent(), { width: 660, height: 470 });
  if (!existed) {
    const body = el.querySelector('.win-body');
    body.addEventListener('click', e => {
      const row = e.target.closest('[data-email-id]');
      if (row) {
        const entry = G.inbox.find(x => x.id === row.dataset.emailId);
        if (entry) openEmailModal(entry);
        return;
      }
      const action = e.target.closest('[data-inbox-action]');
      if (!action) return;
      if (action.dataset.inboxAction === 'refresh') refreshAll();
    });
    body.addEventListener('keydown', e => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const row = e.target.closest('[data-email-id]');
      if (!row) return;
      e.preventDefault();
      const entry = G.inbox.find(x => x.id === row.dataset.emailId);
      if (entry) openEmailModal(entry);
    });
  }
  return el;
}

function refreshInbox() {
  if (!G || !openWindows.has('inbox')) return;
  updateWindow('inbox', inboxContent());
}

function openEmailModal(entry) {
  if (!G || !entry) return;
  const email = entry.email;
  entry.read = true;
  refreshInbox();

  const pid = portraitIdFor(email.who, email.from);
  const mood = getMoodFor(pid, G);
  const locked = entry.turn !== undefined && entry.turn !== G.turn;

  const head = `
    <div class="email-head dossier-head">
      <button class="portrait-btn" data-person="${pid}" type="button" title="Abrir ficha de ${escapeHtml(email.who)}">
        ${portraitFrame(pid, mood, 84, 112)}
      </button>
      <div class="dossier-meta">
        <div class="subject">${escapeHtml(email.subj)}</div>
        <div><b>De:</b> ${escapeHtml(email.who)} — ${escapeHtml(email.from)}</div>
        <div><b>Para:</b> ${escapeHtml(G.playerName || 'Governador')}, Excelência</div>
        <div><b>Data:</b> ${escapeHtml(getTurnLabel(email.t))}</div>
        <div class="dossier-file">FICHA ${escapeHtml((PORTRAITS[pid] && PORTRAITS[pid].file) || '—')} · ARQUIVO 97</div>
      </div>
    </div>
  `;

  let body = head + `<div class="email-body">${escapeHtml(email.body)}</div>`;

  const atts = (email.att || []).flatMap(k => ATTACHMENTS[k] || []);
  if (atts.length) {
    body += `
      <div class="attachments">
        <div class="att-title">Anexos (${atts.length})</div>
        <div class="att-list">
          ${atts.map(a => `
            <button class="att-chip" data-att="${escapeHtml(a.id)}" type="button">
              <span class="att-chip-icon">${iconSVG(a.type === 'map' ? 'map' : a.type === 'contract' ? 'contract' : a.type === 'chart' || a.type === 'spreadsheet' ? 'report' : a.type === 'photo' ? 'gabinete' : 'doc')}</span>
              <span class="att-chip-text"><b>${escapeHtml(a.title)}</b><small>${escapeHtml(String(a.type).toUpperCase())}</small></span>
            </button>
          `).join('')}
        </div>
      </div>
    `;
  }

  if (entry.resolved) {
    body += `
      <div class="result-box">
        <b>Decisão registrada:</b> ${escapeHtml(entry.label || '')}<br><br>
        ${escapeHtml(entry.result || 'Sem resposta registrada.').replace(/\n/g, '<br>')}
        ${deltasLine(entry.deltas)}
      </div>
      <p class="muted">Esta mensagem já foi respondida. O Assessor guardou o comprovante.</p>
    `;
  } else if (locked) {
    body += `
      <div class="result-box">
        <b>Prazo encerrado.</b> O trimestre virou. A mensagem ficou sem resposta e o eleitor anotou.
      </div>
    `;
  } else {
    const options = email.opts
      .map((opt, i) => ({ opt, i }))
      .filter(({ opt }) => !opt.show || opt.show(G))
      .map(({ opt, i }) => {
        const preview = effectPreview(opt.e, G);
        return `
          <button class="option-btn" data-opt="${i}" type="button">
            <b>${escapeHtml(opt.l)}</b>
            ${preview ? `<span class="opt-cost">${escapeHtml(preview)}</span>` : ''}
          </button>
        `;
      }).join('');
    body += `<div class="email-options">${options}</div>`;
  }

  const backdrop = createModal({
    title: escapeHtml(email.subj),
    body,
    className: 'wide email-modal'
  });

  if (!entry.resolved && !locked) {
    backdrop.querySelectorAll('[data-opt]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.disabled) return;
        backdrop.querySelectorAll('[data-opt]').forEach(b => { b.disabled = true; });
        closeModal(backdrop);
        chooseEmailOption(entry, Number(btn.dataset.opt));
      });
    });
  }

  backdrop.querySelectorAll('[data-att]').forEach(btn => {
    btn.addEventListener('click', () => {
      const att = atts.find(a => a.id === btn.dataset.att);
      if (att) openAttachment(att);
    });
  });
}

async function chooseEmailOption(entry, index) {
  if (!G || G.gameOver || entry.resolved) return;
  const email = entry.email;
  const opt = email.opts[index];
  if (!opt) return;

  const effects = typeof opt.e === 'function' ? opt.e(G) : opt.e;
  const deltas = applyEffects(G, effects);
  const result = typeof opt.r === 'function' ? opt.r(G) : opt.r;

  entry.resolved = true;
  entry.chosen = index;
  entry.label = opt.l;
  entry.result = result;
  entry.deltas = deltas.slice();

  G.history.push({
    turn: G.turn,
    subject: email.subj,
    label: opt.l,
    deltas: deltas.slice(),
    result,
    emailId: email.id
  });

  refreshAll();
  await showResult(result || 'Registrado.', deltas);

  if (opt.sp === 'election') { startElection(); return; }
  if (opt.sp === 'resign') { showEnding('renuncia'); return; }
  if (opt.sp === 'debate') { startDebate(); return; }
  maybeForcedEnding();
}

function maybeForcedEnding() {
  if (!G || G.gameOver) return false;
  const forced = checkEndings(G);
  if (forced) {
    setTimeout(() => showEnding(forced), 250);
    return true;
  }
  return false;
}

/* ============================================================
   MAPA
   ============================================================ */

let mapMode = 'approval';
let mapReplayTurn = null;

const REGION_RISK_MAP = {
  encostas: ['serrana', 'sul'],
  saneamento: ['baixada', 'leste'],
  mobilidade: ['capital', 'baixada', 'leste'],
  seguranca: ['capital', 'baixada'],
  contas: ['capital', 'baixada', 'leste', 'norte', 'sul', 'serrana', 'lagos'],
  escandalo: ['capital'],
  ambiente: ['lagos', 'leste', 'sul']
};

function regionRiskScore(s, key) {
  if (!s || !s.risk) return 0;
  let max = 0;
  Object.entries(REGION_RISK_MAP).forEach(([area, keys]) => {
    if (keys.includes(key)) max = Math.max(max, Number(s.risk[area] || 0));
  });
  return max;
}

function regionPromiseScore(s, key) {
  const reg = (getRegionsMap(s) || {})[key] || {};
  const tokens = [reg.short, reg.name, reg.city].filter(Boolean).map(x => String(x).toLowerCase());
  if (!tokens.length) return 50;
  const projects = (s && Array.isArray(s.activeProjects)) ? s.activeProjects : [];
  let done = 0, active = 0;
  projects.forEach(p => {
    const blob = `${p.title || ''} ${p.desc || ''} ${p.target || ''}`.toLowerCase();
    if (!tokens.some(t => blob.includes(t))) return;
    if ((p.stage || 1) >= (p.maxStage || 3)) done += 1;
    else active += 1;
  });
  return clamp(45 + done * 22 + active * 8, 0, 100);
}

function getRiskColor(v) {
  const t = clamp(v, 0, 100) / 100;
  const from = [200, 200, 184];
  const to = [192, 48, 48];
  const c = from.map((x, i) => Math.round(x + (to[i] - x) * t));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}

function getAprAtTurn(s, key) {
  const hist = (s && Array.isArray(s.aprHistory)) ? s.aprHistory : [];
  if (!hist.length) return s.apr[key] ?? 45;
  const target = mapReplayTurn == null ? s.turn : mapReplayTurn;
  const sorted = hist.slice().sort((a, b) => a.turn - b.turn);
  let pick = sorted[0];
  sorted.forEach(h => { if (h.turn <= target) pick = h; });
  return (pick.apr && pick.apr[key] != null) ? pick.apr[key] : (s.apr[key] ?? 45);
}

function renderRioMapSVG({ mode = 'approval', selectedKey = 'capital', highlightKey = null, state = null } = {}) {
  const s = state || G;
  const ter = getTerritoryCfg(s);
  const mapCfg = (typeof TERRITORY_MAPS !== 'undefined' && TERRITORY_MAPS[ter.id]) || TERRITORY_MAPS.rj;
  const regMap = getRegionsMap(s);
  const orderedKeys = Object.keys(regMap);

  const gridLines = [
    ...[80, 160, 240].map(y => `<line x1="0" y1="${y}" x2="460" y2="${y}" class="map-grid-line"/>`),
    ...[92, 184, 276, 368].map(x => `<line x1="${x}" y1="0" x2="${x}" y2="320" class="map-grid-line"/>`)
  ].join('');

  const bgLand = (mapCfg.neighborLand || []).map(d => `<path d="${d}" class="map-bg-land"/>`).join('');
  const waterFeats = (mapCfg.waterFeatures || []).map(w => `<path d="${w.d}" class="${w.cls || 'map-bay'}" pointer-events="none"/>`).join('');

  const paths = orderedKeys.map(k => {
    const geom = mapCfg.regions[k];
    const reg = regMap[k];
    if (!geom || !reg) return '';
    const apr = mode === 'replay' ? getAprAtTurn(s, k) : (s ? (s.apr[k] ?? 45) : 50);
    let fill;
    if (mode === 'highlight') fill = (k === highlightKey ? '#c04040' : '#7b8d7e');
    else if (mode === 'risk') fill = getRiskColor(regionRiskScore(s, k));
    else if (mode === 'promises') fill = getApprovalColor(regionPromiseScore(s, k));
    else fill = getApprovalColor(apr);
    const isSelected = (mode === 'approval' || mode === 'replay') && k === selectedKey;
    const cls = `map-region${isSelected ? ' selected' : ''}`;
    let titleText = `${reg.name}: ${Math.round(apr)}%`;
    if (mode === 'risk') titleText = `${reg.name}: risco ${Math.round(regionRiskScore(s, k))}/100`;
    if (mode === 'promises') titleText = `${reg.name}: entrega ${Math.round(regionPromiseScore(s, k))}/100`;
    const subPaths = Array.isArray(geom.paths) && geom.paths.length ? geom.paths : [geom.d];
    return `
      <g class="${cls}" data-region="${k}">
        <title>${escapeHtml(titleText)}</title>
        ${subPaths.map(pd => `<path d="${pd}" fill="${fill}" class="map-poly"/>`).join('')}
      </g>
    `;
  }).join('');

  const selectedPath = (() => {
    if ((mode !== 'approval' && mode !== 'replay') || !selectedKey || !mapCfg.regions[selectedKey]) return '';
    const geom = mapCfg.regions[selectedKey];
    const subPaths = Array.isArray(geom.paths) && geom.paths.length ? geom.paths : [geom.d];
    return `<g class="map-region-outline" pointer-events="none">${subPaths.map(pd => `<path d="${pd}" fill="none"/>`).join('')}</g>`;
  })();

  const cityDots = orderedKeys.map(k => {
    const geom = mapCfg.regions[k];
    if (!geom) return '';
    return `<rect x="${geom.cx - 2}" y="${geom.cy - 2}" width="4" height="4" class="map-city-dot" pointer-events="none"/>`;
  }).join('');

  const labels = orderedKeys.map(k => {
    const geom = mapCfg.regions[k];
    const reg = regMap[k];
    if (!geom || !reg) return '';
    let subVal = Math.round(s ? (s.apr[k] ?? 45) : 50);
    if (mode === 'replay') subVal = Math.round(getAprAtTurn(s, k));
    else if (mode === 'risk') subVal = Math.round(regionRiskScore(s, k));
    else if (mode === 'promises') subVal = Math.round(regionPromiseScore(s, k));
    const sub = mode === 'highlight' ? '' : `<tspan x="${geom.lx}" dy="10" class="map-pct">${subVal}${mode === 'approval' || mode === 'replay' ? '%' : ''}</tspan>`;
    return `
      <text x="${geom.lx}" y="${geom.ly}" text-anchor="middle" class="map-label" pointer-events="none">
        ${escapeHtml(reg.short.toUpperCase())}${sub}
      </text>
    `;
  }).join('');

  const compass = `
    <g class="map-compass" transform="translate(424,282)" pointer-events="none">
      <rect x="-18" y="-18" width="36" height="36" fill="#083b52" stroke="#5aa0c0" stroke-width="1"/>
      <path d="M0 -12 L4 0 L0 12 L-4 0 Z" fill="#e8e8d8"/>
      <path d="M-12 0 L0 -4 L12 0 L0 4 Z" fill="#8bbcd4"/>
      <text x="0" y="-12" dy="-1" text-anchor="middle" class="map-compass-n">N</text>
    </g>
    <text x="348" y="308" text-anchor="middle" class="map-ocean-label" pointer-events="none">${escapeHtml(mapCfg.oceanLabel || 'OCEANO ATLÂNTICO')}</text>
    <text x="20" y="24" text-anchor="start" class="map-neighbor-label" pointer-events="none">${escapeHtml(mapCfg.neighborLabel || '')}</text>
  `;

  return `
    <svg viewBox="${mapCfg.viewBox || '0 0 460 320'}" shape-rendering="crispEdges" class="map-svg" role="img" aria-label="Mapa de ${escapeHtml(ter.name)}">
      <rect x="0" y="0" width="460" height="320" class="map-water"/>
      ${gridLines}
      ${bgLand}
      ${paths}
      ${waterFeats}
      ${selectedPath}
      ${cityDots}
      ${labels}
      ${compass}
    </svg>
  `;
}

function mapContent() {
  if (!G) return '';
  const ter = getTerritoryCfg(G);
  const role = getRoleCfg(G);
  const regMap = getRegionsMap(G);
  const mapCfg = (typeof TERRITORY_MAPS !== 'undefined' && TERRITORY_MAPS[ter.id]) || TERRITORY_MAPS.rj;
  if (!regMap[selectedRegion]) selectedRegion = ter.mainRegionKey || Object.keys(regMap)[0];
  const selected = regMap[selectedRegion] || Object.values(regMap)[0];
  const selectedApr = G.apr[selectedRegion] ?? 45;
  const selectedGeom = mapCfg.regions[selectedRegion] || Object.values(mapCfg.regions)[0];
  const history = Array.isArray(G.aprHistory) ? G.aprHistory : [];
  const lastTurn = history.length ? Math.max(...history.map(h => h.turn)) : G.turn;
  if (mapReplayTurn == null) mapReplayTurn = lastTurn;

  const prev = G.turnStart || snapshotState(G);
  const trend = (G.apr[selectedRegion] ?? 45) - (prev.apr[selectedRegion] ?? 45);
  const trendText = trend === 0 ? 'estável' : `${trend > 0 ? '+' : ''}${Math.round(trend)} pontos no período`;
  const amendmentBtn = role.paradigm === 'legislative'
    ? `<button class="win-btn primary" data-map-amendment="${escapeHtml(selectedRegion)}" type="button" style="margin-top:8px;width:100%">Destinar emenda para ${escapeHtml(selected.short)} (−R$ 0,2 bi)</button>`
    : '';
  const boss = typeof getLocalBoss === 'function' ? getLocalBoss(G, selectedRegion) : null;
  const tourBtn = `<button class="win-btn" data-map-tour="${escapeHtml(selectedRegion)}" type="button" style="margin-top:6px;width:100%" ${G.tourTurn === G.turn ? 'disabled' : ''}>Visita a lideranças locais em ${escapeHtml(selected.short)} (−R$ 0,15 bi)${G.tourTurn === G.turn ? ' · já feita' : ''}</button>`;

  const modeBtn = (id, label) => `<button class="map-mode-btn ${mapMode === id ? 'selected' : ''}" data-map-mode="${id}" type="button">${label}</button>`;
  const legend = mapMode === 'risk'
    ? `<span class="legend"><span class="legend-swatch" style="background:${getRiskColor(20)}"></span> baixo <span class="legend-swatch" style="background:${getRiskColor(70)}"></span> alto</span>`
    : mapMode === 'promises'
      ? `<span class="legend"><span class="legend-swatch" style="background:${getApprovalColor(20)}"></span> atrasada <span class="legend-swatch" style="background:${getApprovalColor(80)}"></span> entregue</span>`
      : `<span class="legend"><span class="legend-swatch" style="background:${getApprovalColor(20)}"></span> baixa <span class="legend-swatch" style="background:${getApprovalColor(50)}"></span> neutra <span class="legend-swatch" style="background:${getApprovalColor(80)}"></span> alta</span>`;

  const replayBar = mapMode === 'replay' ? `
    <div class="map-replay">
      <button class="win-btn small" data-map-replay="-1" type="button" ${mapReplayTurn <= 0 ? 'disabled' : ''}>◀</button>
      <input type="range" min="0" max="${lastTurn}" value="${mapReplayTurn}" id="map-replay-range" aria-label="Turno do replay">
      <button class="win-btn small" data-map-replay="1" type="button" ${mapReplayTurn >= lastTurn ? 'disabled' : ''}>▶</button>
      <span class="map-replay-label">${escapeHtml(getTurnLabel(mapReplayTurn, G))}</span>
    </div>
  ` : '';

  let sideExtra = '';
  if (mapMode === 'risk') {
    const score = Math.round(regionRiskScore(G, selectedRegion));
    sideExtra = `<p><b>Risco local:</b> ${score}/100 (${riskLevel(score)})</p>
      <p class="muted" style="font-size:11px">Risco é a soma dos focos que afetam a região. Acima de 55, a Defesa Civil alerta.</p>`;
  } else if (mapMode === 'promises') {
    const score = Math.round(regionPromiseScore(G, selectedRegion));
    sideExtra = `<p><b>Entrega de projetos:</b> ${score}/100</p>
      <p class="muted" style="font-size:11px">Conta projetos ativos e concluídos que citam a região. Projeto sem região no texto não entra.</p>`;
  } else if (mapMode === 'replay') {
    const aprAt = Math.round(getAprAtTurn(G, selectedRegion));
    sideExtra = `<p><b>Aprovação em ${escapeHtml(getTurnLabel(mapReplayTurn, G))}:</b> ${aprAt}%</p>
      <p class="muted" style="font-size:11px">Replay do mandato a partir do histórico gravado a cada fechamento.</p>`;
  }

  return `
    <div class="map-toolbar">
      <span><b>${escapeHtml(ter.name.toUpperCase())} (${escapeHtml(ter.uf)}) — ${mapMode === 'risk' ? 'RISCO' : mapMode === 'promises' ? 'PROMESSAS' : mapMode === 'replay' ? 'REPLAY' : 'APROVAÇÃO'}</b></span>
      ${legend}
    </div>
    <div class="map-modes">
      ${modeBtn('approval', 'Aprovação')}${modeBtn('risk', 'Risco')}${modeBtn('promises', 'Promessas')}${modeBtn('replay', 'Replay')}
    </div>
    ${replayBar}
    <div class="map-layout">
      <div class="map-wrap">
        ${renderRioMapSVG({ mode: mapMode, selectedKey: selectedRegion, state: G })}
      </div>
      <div class="map-side">
        <div class="region-info">
          <h4>${escapeHtml(selected.name)} <span class="ri-approval" style="color:${getApprovalColor(selectedApr)}">${Math.round(selectedApr)}%</span></h4>
          <div class="ri-grid">
            <div><b>Polo:</b> ${escapeHtml(selectedGeom.city)}</div>
            <div><b>Peso:</b> ${selected.weight}%</div>
            <div><b>População:</b> ${escapeHtml(selected.pop)}</div>
            <div><b>Situação:</b> ${approvalWord(selectedApr)}</div>
            <div style="grid-column:1/-1"><b>Tendência:</b> ${escapeHtml(trendText)}</div>
          </div>
          <p><b>Fortaleza:</b> ${escapeHtml(selected.good)}</p>
          <p><b>Problema:</b> ${escapeHtml(selected.bad)}</p>
          ${boss ? `<p><b>Liderança local:</b> ${escapeHtml(boss.name)} (${escapeHtml(boss.party)}) — ${escapeHtml(boss.mood)}, confiança ${boss.trust}</p>` : ''}
          ${sideExtra}
          ${amendmentBtn}
          ${tourBtn}
        </div>
        <div class="panel-note" style="margin-top:8px">
          Clique em uma região para ver os detalhes. As camadas mostram aprovação, risco acumulado, entrega de promessas ou o replay do mandato.
        </div>
      </div>
    </div>
  `;
}

function openMap() {
  if (!G) return;
  const ter = getTerritoryCfg(G);
  const existed = openWindows.has('map');
  const el = openWindow('map', `Mapa — ${ter.name} (${ter.uf})`, mapContent(), { full: true });
  if (!existed) {
    const body = el.querySelector('.win-body');
    body.addEventListener('click', e => {
      const modeBtn = e.target.closest('[data-map-mode]');
      if (modeBtn) {
        mapMode = modeBtn.dataset.mapMode;
        if (mapMode === 'replay') {
          const hist = Array.isArray(G.aprHistory) ? G.aprHistory : [];
          mapReplayTurn = hist.length ? Math.max(...hist.map(h => h.turn)) : G.turn;
        }
        updateWindow('map', mapContent());
        playSound('click');
        return;
      }
      const rep = e.target.closest('[data-map-replay]');
      if (rep) {
        const hist = Array.isArray(G.aprHistory) ? G.aprHistory : [];
        const last = hist.length ? Math.max(...hist.map(h => h.turn)) : G.turn;
        mapReplayTurn = clamp((mapReplayTurn == null ? last : mapReplayTurn) + Number(rep.dataset.mapReplay), 0, last);
        updateWindow('map', mapContent());
        playSound('click');
        return;
      }
      const tourBtn = e.target.closest('[data-map-tour]');
      if (tourBtn) {
        const res = tourRegion(G, tourBtn.dataset.mapTour);
        if (res.ok) {
          refreshAll();
          updateWindow('map', mapContent());
          playSound('ok');
          showAssessorBubble(res.msg);
        } else {
          playSound('error');
          showAssessorBubble(res.msg);
        }
        return;
      }
      const amend = e.target.closest('[data-map-amendment]');
      if (amend) {
        const res = allocateAmendment(G, amend.dataset.mapAmendment);
        if (res.ok) {
          refreshAll();
          playSound('ok');
          showAssessorBubble(res.msg);
        } else {
          playSound('error');
          showAssessorBubble(res.msg);
        }
        return;
      }
      const cell = e.target.closest('[data-region]');
      if (!cell) return;
      selectedRegion = cell.dataset.region;
      updateWindow('map', mapContent());
      playSound('click');
    });
    body.addEventListener('input', e => {
      if (e.target.id !== 'map-replay-range') return;
      mapReplayTurn = Number(e.target.value) || 0;
      updateWindow('map', mapContent());
    });
  }
  return el;
}

function refreshMapWindow() {
  if (!G || !openWindows.has('map')) return;
  updateWindow('map', mapContent());
}

/* ============================================================
   PROJETOS
   ============================================================ */

function promiseProgress(p) {
  if (p.ok) return 100;
  if (p.chainKey && G.chains[p.chainKey] !== undefined) {
    return Math.min(100, ((G.chains[p.chainKey] || 0) / 2) * 100);
  }
  if (p.flagKey) return G.flags[p.flagKey] ? 100 : 0;
  switch (p.id) {
    case 'baia': return Math.min(100, ((G.chains.baia || 0) / 2) * 100);
    case 'trens': return Math.min(100, ((G.chains.trens || 0) / 2) * 100);
    case 'acu': return Math.min(100, ((G.chains.acu || 0) / 2) * 100);
    case 'serra': return G.flags.encostas ? 100 : 0;
    case 'saude': return G.flags.saude_ok ? 100 : 0;
    case 'seguranca':
    case 'influencia':
    case 'lideranca':
    case 'prestigio': return clamp(((G.seg - 40) / 20) * 100, 0, 100);
    case 'saneamento': return G.flags.saneamento ? 100 : 0;
    case 'merenda': return G.flags.merenda_ok ? 100 : 0;
    case 'passagem': return G.flags.passagem_ok ? 100 : 0;
    case 'credito': return G.flags.credito_ok ? 100 : 0;
    default: return 0;
  }
}

function projectsContent() {
  if (!G) return '';
  const role = getRoleCfg(G);
  const isLeg = role.paradigm === 'legislative';
  const committee = typeof getCommitteeCfg === 'function' ? getCommitteeCfg(G) : null;
  const stepDiscount = isLeg && typeof getCommitteeStepDiscount === 'function' ? getCommitteeStepDiscount(G) : 0;
  const stepCostBi = (isLeg ? -0.15 : -0.30) + stepDiscount;
  const stepCostLabel = `−${Math.abs(stepCostBi).toFixed(2).replace('.', ',')} bi`;
  const promises = getPromiseStatus(G);
  const chains = getChainStatus(G);
  const fulfilled = promises.filter(p => p.ok).length;
  const doneChains = chains.filter(c => c.done).length;
  const deadlines = getNextDeadlines(G, 4);
  const canSubmitBill = ['dep_federal', 'senador'].includes(G.roleId);
  const legislativeBills = Array.isArray(G.legislativeBills) ? G.legislativeBills.slice().reverse() : [];
  const billComposer = canSubmitBill ? `
    <section class="bill-composer">
      <div><h3>Novo projeto legislativo</h3><p>Redija uma proposta e registre o envio para votação nesta partida.</p></div>
      <form id="legislative-bill-form">
        <label>Nome do projeto<input name="title" maxlength="80" required placeholder="Ex.: Projeto de ..."></label>
        <label>Resumo<textarea name="summary" maxlength="400" rows="3" required placeholder="Descreva a proposta em até 400 caracteres."></textarea></label>
        <div class="bill-form-footer"><small>O projeto enviado ficará registrado no mandato.</small><button class="win-btn primary" type="submit">Enviar para votação</button></div>
      </form>
    </section>
  ` : '';
  const billCards = legislativeBills.length ? legislativeBills.map(b => `
    <article class="project-card bill-card">
      <h4><span>${escapeHtml(b.title)}</span><span class="pc-status">ENVIADO PARA VOTAÇÃO</span></h4>
      <p class="pc-desc">${escapeHtml(b.summary)}</p>
      <div class="pc-deadline">${escapeHtml(b.roleId === 'senador' ? 'Senado Federal' : 'Câmara dos Deputados')} · ${escapeHtml(getTurnLabel(b.turn, G))}</div>
    </article>
  `).join('') : '<p class="muted" style="font-size:12px;margin:4px 0">Nenhum projeto enviado para votação nesta partida.</p>';

  const promiseCards = promises.length
    ? promises.map(p => {
        const pct = p.stage ? Math.round((p.stage / (p.maxStage || 3)) * 100) : Math.round(promiseProgress(p));
        const stageTxt = p.stage ? `Etapa ${p.stage}/${p.maxStage || 3}` : (p.ok ? 'Concluído' : 'Em andamento');
        const alreadyThisTurn = p.lastAdvanceTurn === G.turn;
        const advBtn = (!p.ok && p.stage)
          ? (alreadyThisTurn
              ? `<button class="win-btn small" type="button" disabled>Avançado neste período</button>`
              : `<button class="win-btn small primary" data-advance-project="${escapeHtml(p.id)}" type="button">Avançar etapa (${stepCostLabel})</button>`)
          : '';
        return `
          <div class="project-card ${p.inherited ? 'pc-inherited' : ''}">
            <h4><span><span class="inline-icon">${iconSVG(p.icon || 'doc')}</span> ${escapeHtml(p.title)}</span><span class="pc-status" style="color:${p.ok ? '#006000' : '#8a4a00'}">${p.ok ? 'CONCLUÍDO' : stageTxt.toUpperCase()}</span></h4>
            ${p.inherited ? '<div class="pc-heritage-tag">HERDADO DO MANDATO ANTERIOR</div>' : ''}
            <div class="pc-desc">${escapeHtml(p.desc)}</div>
            <div class="progress"><div class="progress-fill" style="width:${pct}%"></div></div>
            <div class="pc-deadline" style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
              <span>Meta: ${escapeHtml(p.target)} · ${escapeHtml(stageTxt)}</span>
              ${advBtn}
            </div>
          </div>
        `;
      }).join('')
    : '<p class="muted" style="font-size:12px;margin:4px 0">Nenhum projeto estratégico aceito ainda. Novas propostas chegam durante o mandato (em T2, T4, T7, T10 e T12) para você aceitar ou recusar.</p>';

  const rejectedList = Array.isArray(G.rejectedProjects) && G.rejectedProjects.length
    ? `<p class="muted" style="font-size:11px;margin:8px 0 0">Propostas recusadas no mandato: ${G.rejectedProjects.map(id => escapeHtml(getPromisesList(G).find(x => x.id === id)?.title || id)).join(', ')}.</p>`
    : '';

  const heritage = G.heritage || null;
  const heritageHtml = heritage ? `
    <div class="heritage-box">
      <h3>Herança do mandato anterior</h3>
      <p class="heritage-meta">
        ${heritage.sameTerritory ? 'Mesmo território' : 'Território/cargo diferentes'} ·
        final anterior: <b>${escapeHtml(heritage.fromEnding || '—')}</b>
      </p>
      ${heritage.inherited && heritage.inherited.length
        ? `<p class="heritage-ok"><b>Projetos que atravessaram a posse:</b> ${heritage.inherited.map(escapeHtml).join('; ')}.</p>`
        : '<p class="muted">Nenhum projeto atravessou a posse.</p>'}
      ${heritage.failed && heritage.failed.length
        ? `<p class="heritage-fail"><b>Ficaram pelo caminho:</b> ${heritage.failed.map(f => `${escapeHtml(f.title)} (${escapeHtml(f.reason || 'engavetado')})`).join('; ')}.</p>`
        : ''}
    </div>
  ` : '';

  const chainCards = chains.map(c => `
    <div class="project-card">
      <h4><span><span class="inline-icon">${iconSVG(c.icon)}</span> ${escapeHtml(c.name)}</span><span class="pc-status" style="color:${c.done ? '#006000' : '#8a4a00'}">${c.done ? 'CONCLUÍDA' : 'EM ANDAMENTO'}</span></h4>
      <div class="pc-desc">${escapeHtml(c.desc)}</div>
      <div class="progress"><div class="progress-fill" style="width:${Math.round(c.progress)}%"></div></div>
      <div class="pc-deadline">
        Etapa: ${escapeHtml(c.done ? c.stages[3] : (c.stages[c.stage] || 'Concluída'))}
        ${c.done ? ' · cadeia concluída' : (c.next !== null ? ` · Próximo prazo: ${escapeHtml(getTurnLabel(c.next, G))}` : ' · prazo encerrado')}
      </div>
    </div>
  `).join('');

  const activeRec = getActiveRecurring(G);
  const recMonthly = getRecurringMonthlyTotal(G);
  const recQuarterly = (recMonthly * 3) / 1000;
  const recCards = activeRec.length
    ? activeRec.map(r => `
        <div class="project-card">
          <h4><span>${escapeHtml(r.label)}</span><span class="pc-status" style="color:${r.monthly < 0 ? '#a00000' : '#006000'}">${escapeHtml(fmtMonthly(r.monthly))}</span></h4>
          <div class="pc-desc">Impacto por período: <b>${escapeHtml(fmtQuarterly((r.monthly * 3) / 1000))}</b></div>
          <div class="pc-deadline">${r.until != null ? `Vigente até ${escapeHtml(getTurnLabel(r.until, G))}` : 'Compromisso contínuo até o fim do mandato'}</div>
        </div>
      `).join('')
    : '<p class="muted" style="font-size:12px;margin:4px 0">Nenhum compromisso mensal ativo no momento.</p>';

  return `
    <div class="projects-summary">
      <span><b>${fulfilled}/${promises.length || 0}</b> projetos concluídos</span>
      <span><b>${doneChains}/${chains.length}</b> pautas estruturantes</span>
      <span><b>${escapeHtml(fmtMonthly(recMonthly))}</b> recorrente</span>
      <span><b>${Math.round(G.approval)}%</b> de aprovação</span>
      ${committee ? `<span><b>${escapeHtml(committee.short)}</b> presidida</span>` : ''}
    </div>
    ${committee ? `<p class="committee-note">${escapeHtml(committee.name)}: ${escapeHtml(committee.desc)}</p>` : ''}
    ${billComposer}
    ${canSubmitBill ? `<h3 class="bill-list-title">PROJETOS ENVIADOS PARA VOTAÇÃO</h3><div class="projects-grid">${billCards}</div>` : ''}
    ${heritageHtml}
    <h3 style="margin:10px 0 6px;font-size:14px">PROJETOS DO MANDATO (PROPOSTOS NA RUN)</h3>
    <div class="projects-grid">${promiseCards}</div>
    ${rejectedList}
    <h3 style="margin:14px 0 6px;font-size:14px">COMPROMISSOS MENSAIS (${escapeHtml(fmtQuarterly(recQuarterly))}/período)</h3>
    <div class="projects-grid">${recCards}</div>
    <h3 style="margin:14px 0 6px;font-size:14px">${isLeg ? 'PAUTAS LEGISLATIVAS E CPIs' : 'CADEIAS DE PROJETOS'}</h3>
    <div class="projects-grid">${chainCards}</div>
    <h3 style="margin:14px 0 6px;font-size:14px">PRÓXIMOS PRAZOS</h3>
    <ul class="panel-deadlines" style="font-size:12px">
      ${deadlines.length ? deadlines.map(d => `<li>${escapeHtml(getTurnLabel(d.t, G))} — ${escapeHtml(d.text)}</li>`).join('') : '<li>Nenhum prazo imediato.</li>'}
    </ul>
  `;
}

function openProjects() {
  if (!G) return;
  const existed = openWindows.has('projects');
  const el = openWindow('projects', 'Projetos — carteira de projetos e pautas', projectsContent(), { width: 640, height: 540 });
  if (!existed) {
    const body = el.querySelector('.win-body');
    body.addEventListener('click', e => {
      const adv = e.target.closest('[data-advance-project]');
      if (adv) {
        const res = advanceActiveProject(G, adv.dataset.advanceProject);
        if (res.ok) {
          refreshAll();
          playSound('ok');
          showAssessorBubble(res.msg);
        } else {
          playSound('error');
          showAssessorBubble(res.msg);
        }
        return;
      }
      const action = e.target.closest('[data-projects-action]');
      if (!action) return;
      if (action.dataset.projectsAction === 'map') openMap();
      if (action.dataset.projectsAction === 'inbox') openInbox();
    });
    body.addEventListener('submit', e => {
      const form = e.target.closest('#legislative-bill-form');
      if (!form) return;
      e.preventDefault();
      const fields = new FormData(form);
      const result = submitLegislativeBill(G, fields.get('title'), fields.get('summary'));
      if (!result.ok) {
        playSound('error');
        showAssessorBubble(result.msg);
        return;
      }
      saveGameToCookie(G);
      refreshProjectsWindow();
      playSound('ok');
      showAssessorBubble('Projeto registrado para votação e salvo no mandato.');
    });
  }
  return el;
}

function refreshProjectsWindow() {
  if (!G || !openWindows.has('projects')) return;
  updateWindow('projects', projectsContent());
}

/* ============================================================
   RELATÓRIO
   ============================================================ */

let reportTextMode = false;

function reportContent() {
  if (!G) return '';
  if (reportTextMode) {
    const report = generateReport(G);
    return `
      <div class="report-head-bar">
        <span><b>MODO TEXTO PURO</b> · ${escapeHtml(getTurnLabel(G.turn, G))}</span>
        <button class="win-btn small" data-report-action="toggle-view" type="button">Voltar ao visual</button>
      </div>
      <div class="notepad">${escapeHtml(report)}</div>
      <div class="report-actions">
        <button class="win-btn" data-report-action="refresh" type="button">Atualizar</button>
        <button class="win-btn primary" data-report-action="chronicle" type="button">Baixar crônica (.txt)</button>
      </div>
    `;
  }

  const d = generateReportData(G);
  const kpiCards = d.kpis.map(k => {
    const dirCls = k.dir > 0 ? 'up' : (k.dir < 0 ? 'down' : 'flat');
    const arrow = k.dir > 0 ? '▲' : (k.dir < 0 ? '▼' : '•');
    return `
      <div class="rep-kpi">
        <div class="rk-label">${escapeHtml(k.label)}</div>
        <div class="rk-vals">${escapeHtml(String(k.prev))} → <b>${escapeHtml(String(k.cur))}</b></div>
        <div class="rk-delta ${dirCls}">${arrow} ${escapeHtml(k.delta)}</div>
      </div>
    `;
  }).join('');

  const recHtml = d.activeRec.length
    ? d.activeRec.map(r => `
        <div class="rep-rec-row">
          <span>${escapeHtml(r.label)}</span>
          <b class="${r.monthly < 0 ? 'neg' : 'pos'}">${escapeHtml(fmtMonthly(r.monthly))} (${r.until != null ? `até T${r.until + 1}` : 'contínuo'})</b>
        </div>
      `).join('')
    : '<p class="muted" style="margin:4px 0;font-size:11px">Nenhum compromisso mensal ativo.</p>';

  const riskHtml = d.riskLines.length
    ? d.riskLines.map(r => `<span class="rep-risk-chip lvl-${r.level.toLowerCase()}">${escapeHtml(r.label)}: <b>${escapeHtml(r.level)}</b> (${r.value})</span>`).join('')
    : '<span class="muted" style="font-size:11px">Nenhum risco relevante no momento.</span>';

  const decHtml = d.decisions.length
    ? d.decisions.map(item => `
        <div class="rep-dec-item">
          <div class="rdi-subj">${escapeHtml(item.subject)}</div>
          <div class="rdi-choice">→ ${escapeHtml(item.label)}</div>
          ${item.deltas && item.deltas.length ? `<div class="rdi-deltas">${item.deltas.map(escapeHtml).join(' · ')}</div>` : ''}
        </div>
      `).join('')
    : '<p class="muted" style="margin:4px 0;font-size:11px">Nenhuma decisão registrada neste período.</p>';

  return `
    <div class="report-visual">
      <div class="rep-banner">
        <div>
          <div class="rb-title">BALANÇO OFICIAL · ${escapeHtml(d.turnLabel)}</div>
          <div class="rb-sub">${escapeHtml(d.roleTitle)}: ${escapeHtml(G.playerName)} · ${escapeHtml(d.territoryName)} · ${escapeHtml(d.party.short)} ${escapeHtml(d.party.number)}</div>
        </div>
        <button class="win-btn small" data-report-action="toggle-view" type="button">Ver texto (.txt)</button>
      </div>

      <div class="rep-kpis">${kpiCards}</div>

      <div class="rep-grid-2">
        <div class="rep-card">
          <h4>Compromissos Mensais (${escapeHtml(fmtMonthly(d.totalMonthly))})</h4>
          ${d.lastRecurring && d.lastRecurring.totalMonthly !== 0 ? `<div class="rep-highlight">Aplicado no fechamento: <b>${escapeHtml(fmtQuarterly(d.lastRecurring.deltaBi))}</b></div>` : ''}
          <div class="rep-rec-list">${recHtml}</div>
        </div>
        <div class="rep-card">
          <h4>Risco Acumulado & Auditoria</h4>
          <div class="rep-scandal"><b>Status:</b> ${escapeHtml(d.scandalHint)}</div>
          <div class="rep-risks">${riskHtml}</div>
        </div>
      </div>

      <div class="rep-card">
        <h4>Deliberações do Período (${d.decisions.length})</h4>
        <div class="rep-decs">${decHtml}</div>
        ${d.skipped ? `<div class="rep-warn">${d.skipped} mensagem(ns) ficaram sem resposta.</div>` : ''}
      </div>

      <div class="rep-grid-2">
        <div class="rep-card">
          <h4>Manchetes</h4>
          <ul class="rep-ul">${(d.headlines || []).map(h => `<li>${escapeHtml(h.text)}</li>`).join('') || '<li>Nenhuma edição fechada ainda.</li>'}</ul>
        </div>
        <div class="rep-card">
          <h4>Próximos Prazos</h4>
          <ul class="rep-ul">${(d.deadlines || []).map(x => `<li><b>${escapeHtml(getTurnLabel(x.t, G))}:</b> ${escapeHtml(x.text)}</li>`).join('') || '<li>Sem prazos imediatos.</li>'}</ul>
        </div>
      </div>

      <div class="rep-assessor"><b>ASSESSOR:</b> "${escapeHtml(d.assessorLine)}"</div>
    </div>
    <div class="report-actions">
      <button class="win-btn" data-report-action="refresh" type="button">Atualizar</button>
      <button class="win-btn primary" data-report-action="chronicle" type="button">Baixar crônica (.txt)</button>
    </div>
  `;
}

function openReport() {
  if (!G) return;
  const existed = openWindows.has('report');
  const el = openWindow('report', 'Relatórios — balanço do período', reportContent(), { width: 700, height: 560 });
  if (!existed) {
    const body = el.querySelector('.win-body');
    body.addEventListener('click', e => {
      const action = e.target.closest('[data-report-action]');
      if (!action) return;
      if (action.dataset.reportAction === 'toggle-view') {
        reportTextMode = !reportTextMode;
        updateWindow('report', reportContent());
      }
      if (action.dataset.reportAction === 'refresh') updateWindow('report', reportContent());
      if (action.dataset.reportAction === 'chronicle') downloadChronicle();
    });
  }
  return el;
}

function refreshReportWindow() {
  if (!G || !openWindows.has('report')) return;
  updateWindow('report', reportContent());
}

function downloadChronicle() {
  if (!G) return;
  const text = getChronicle(G);
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'gabinete97-cronica.txt';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1200);
  playSound('ok');
}

/* ============================================================
   JORNAL
   ============================================================ */

function journalContent() {
  if (!G) return '';
  const editions = G.headlineEditions || [];
  let edition;

  if (editions.length) {
    if (journalEdition < 0 || journalEdition >= editions.length) journalEdition = editions.length - 1;
    edition = editions[journalEdition];
  } else {
    const ter = getTerritoryCfg(G);
    const oGov = formatGovText('{o_gov}', G);
    const govCap = getGovTitle(G).toUpperCase();
    const houseName = formatGovText('{assembleia}', G);
    const palaceName = formatGovText('{palacio}', G);
    const firstReader = (ter.readers && ter.readers[0]) || { name: 'Seu Raimundo', neighborhood: `${ter.capital}` };
    edition = {
      turn: G.turn,
      editionNumber: 1,
      paperName: ter.paperName || 'O GLOBO DO RIO',
      tone: 'neutro',
      toneLabel: 'Edição de Posse',
      main: {
        text: `POSSE: ${govCap} PROMETE RESULTADOS E CONTAS ABERTAS`,
        sub: `Posse na ${houseName} reúne aliados, oposição e cobrança imediata sobre as três promessas de campanha.`,
        byline: 'Marina Vasconcelos (Colunista de Política)',
        paragraphs: [
          `No primeiro dia do mandato em ${ter.name}, ${oGov} assumiu o posto no ${palaceName} diante de uma caixa de entrada cheia e de computadores que ainda rodam Politics 27.`,
          `Na planilha inicial, o saldo de ${fmtMoney(G.caixa)} abre espaço para decisões imediatas, mas o calendário já marca votações importantes na ${houseName}.`,
          `Nos corredores, o Assessor registrou a posse sem travar o disco — o que a coordenação de TI considerou um bom presságio.`
        ]
      },
      secondary: {
        text: `${houseName.toUpperCase()} OUVE DISCURSO DE 42 MINUTOS E UM PEDIDO DE PACIÊNCIA`,
        body: 'Líderes da base e da oposição prometem acompanhar de perto as primeiras entregas do período.'
      },
      opinion: {
        title: 'Análise — Conjuntura política',
        text: `Todo novo mandato começa com crédito de discurso e prazo curto. O desafio para ${oGov} será transformar promessas em entregas antes que a conta aperte na planilha.`,
        author: 'Renata Magalhães — Editorialista'
      },
      letter: {
        text: `A gente espera que dessa vez o transporte funcione no horário e os serviços públicos atendam sem precisar de promessa de véspera de eleição. — ${firstReader.name}`,
        reader: `${firstReader.name} (${firstReader.neighborhood})`
      },
      note: { text: `Sistema do ${palaceName} volta a travar; TI culpa a chuva, a lua e o estagiário.` },
      expediente: {
        editor: 'Clarice Mendonça',
        redator: 'Eduardo Paiva',
        revisao: 'Bruno Coelho'
      }
    };
  }

  const ter = getTerritoryCfg(G);
  const paperTitle = (edition && edition.paperName) || ter.paperName || 'O GLOBO DO RIO';
  const dateLabel = getTurnLabel(edition.turn, G);
  const year = (dateLabel.split('/')[1] || '2027');
  const main = edition.main || { text: (edition.headlines?.[0]?.text || ''), sub: '', byline: 'Redação', paragraphs: [] };
  const secondary = edition.secondary || { text: (edition.headlines?.[1]?.text || ''), body: '' };
  const note = edition.note || { text: (edition.headlines?.[2]?.text || '') };
  const toneClass = edition.tone === 'favoravel' ? 'tone-good' : (edition.tone === 'critico' ? 'tone-bad' : 'tone-neutral');
  const edNum = edition.editionNumber || (journalEdition >= 0 ? journalEdition + 1 : 1);

  const nav = editions.length > 1 ? `
    <div class="journal-nav">
      <button class="win-btn small" data-journal="prev" type="button" ${journalEdition <= 0 ? 'disabled' : ''}>◀ Anterior</button>
      <span class="muted">Edição nº ${edNum} (${journalEdition + 1} de ${editions.length})</span>
      <button class="win-btn small" data-journal="next" type="button" ${journalEdition >= editions.length - 1 ? 'disabled' : ''}>Próxima ▶</button>
    </div>
  ` : '';

  const opinionHtml = edition.opinion ? `
    <div class="journal-box journal-opinion">
      <div class="jb-kicker">COLUNA DE OPINIÃO · ${escapeHtml(edition.opinion.title || 'Análise')}</div>
      <p>${escapeHtml(edition.opinion.text)}</p>
      <div class="jb-author">${escapeHtml(edition.opinion.author)}</div>
    </div>
  ` : '';

  const letterHtml = edition.letter ? `
    <div class="journal-box journal-letter">
      <div class="jb-kicker">CARTA DO LEITOR · ${escapeHtml(edition.letter.reader)}</div>
      <p>${escapeHtml(edition.letter.text)}</p>
    </div>
  ` : '';

  const factHtml = edition.factCheck ? `
    <div class="journal-box journal-factcheck ${edition.factCheck.ok ? 'ok' : 'fail'}">
      <div class="jb-kicker">FACT-CHECK · PROMESSA DE CAMPANHA</div>
      <p><b>${escapeHtml(edition.factCheck.promise)}:</b> ${edition.factCheck.ok ? 'a entrega confere com o prometido.' : 'a promessa não confere com a entrega até aqui.'}</p>
    </div>
  ` : '';

  const exp = edition.expediente;
  const expedienteHtml = exp ? `
    <div class="journal-expediente">
      <span><b>Expediente:</b> Edição nº ${edNum}</span>
      <span><b>Editoria:</b> ${escapeHtml(exp.editor)}</span>
      <span><b>Redação:</b> ${escapeHtml(exp.redator)}</span>
      <span><b>Revisão:</b> ${escapeHtml(exp.revisao)}</span>
    </div>
  ` : '';

  return `
    ${nav}
    <div class="journal">
      <div class="masthead">
        <span class="paper">${escapeHtml(paperTitle)}</span>
        <span class="date">${escapeHtml(dateLabel)} · Edição nº ${edNum} <span class="journal-tone ${toneClass}">${escapeHtml(edition.toneLabel || 'Edição Geral')}</span></span>
      </div>
      <div class="headline-main">${escapeHtml(main.text)}</div>
      ${main.byline ? `<div class="headline-byline">Por ${escapeHtml(main.byline)}</div>` : ''}
      ${main.sub ? `<div class="headline-sub">${escapeHtml(main.sub)}</div>` : ''}
      <div class="col">
        ${(main.paragraphs || []).map(p => `<p>${escapeHtml(p)}</p>`).join('')}
      </div>
      <div class="headline-secondary">
        <span>${escapeHtml(secondary.text)}</span>
        ${secondary.body ? `<p class="hs-body">${escapeHtml(secondary.body)}</p>` : ''}
      </div>
      <div class="journal-extras">
        ${opinionHtml}
        ${letterHtml}
        ${factHtml}
      </div>
      <div class="headline-note"><b>Nota de rodapé:</b> ${escapeHtml(note.text)}</div>
      ${expedienteHtml}
      <span class="stamp">EDIÇÃO Nº ${edNum} · ${escapeHtml(year)}</span>
    </div>
    <p class="muted" style="font-size:12px;margin:8px 0 0">Jornal fictício. Os problemas, não. O horóscopo ${escapeHtml(formatGovText('{do_gov}', G))} também não.</p>
  `;
}

function openJournal() {
  if (!G) return;
  const existed = openWindows.has('journal');
  if (!existed) {
    const editions = G.headlineEditions || [];
    journalEdition = editions.length ? editions.length - 1 : -1;
  }
  const ter = getTerritoryCfg(G);
  const el = openWindow('journal', `Jornal — ${ter.paperName || 'Jornal'}`, journalContent(), { width: 760, height: 590 });
  if (!existed) {
    const body = el.querySelector('.win-body');
    body.addEventListener('click', e => {
      const btn = e.target.closest('[data-journal]');
      if (!btn) return;
      const editions = G.headlineEditions || [];
      if (!editions.length) return;
      if (btn.dataset.journal === 'prev') journalEdition = Math.max(0, journalEdition - 1);
      if (btn.dataset.journal === 'next') journalEdition = Math.min(editions.length - 1, journalEdition + 1);
      updateWindow('journal', journalContent());
    });
  }
  return el;
}

/* ============================================================
   PESQUISA ELEITORAL (tracking)
   ============================================================ */

function pollsContent() {
  if (!G) return '';
  const poll = getLatestPoll(G);
  const list = Array.isArray(G.polls) ? G.polls : [];
  const trend = typeof getPollTrend === 'function' ? getPollTrend(G) : 0;
  const series = list.map(p => p.player);
  const trendTxt = trend === 0 ? 'estável' : `${trend > 0 ? '+' : ''}${trend.toFixed(1).replace('.', ',')} pontos`;
  const trendCls = trend > 0 ? 'up' : (trend < 0 ? 'down' : 'flat');
  const leadTxt = poll.margin >= 0
    ? `Você lidera por ${poll.margin.toFixed(1).replace('.', ',')} pontos.`
    : `A oposição lidera por ${Math.abs(poll.margin).toFixed(1).replace('.', ',')} pontos.`;
  const regMap = getRegionsMap(G);
  const drift = poll.player - G.approval;
  const regRows = Object.entries(regMap).map(([k, r]) => {
    const local = clamp((G.apr[k] ?? 45) + drift, 0, 100);
    const won = local >= (getRoleCfg(G).winThreshold ?? 50);
    return `<tr><td>${escapeHtml(r.short)}</td><td class="num">${Math.round(local)}%</td><td class="${won ? 'win' : 'lose'}">${won ? '▲' : '▼'}</td></tr>`;
  }).join('');
  const histRows = list.slice(-5).reverse().map(p => `
    <tr>
      <td>${escapeHtml(getTurnLabel(p.turn, G))}</td>
      <td class="num">${p.player.toFixed(1).replace('.', ',')}%</td>
      <td class="num">${p.bruno.toFixed(1).replace('.', ',')}%</td>
      <td>${escapeHtml(p.institute)}</td>
    </tr>
  `).join('');

  return `
    <div class="poll-hero">
      <div class="poll-institute">
        <b>${escapeHtml(poll.institute)}</b>
        <span class="muted">${escapeHtml(getTurnLabel(poll.turn, G))} · margem ±3</span>
      </div>
      <div class="poll-numbers">
        <div class="poll-cand player">
          <span class="pc-name">${escapeHtml(G.playerName || 'Governo')}</span>
          <strong>${poll.player.toFixed(1).replace('.', ',')}%</strong>
          <span class="poll-trend ${trendCls}">${trend > 0 ? '▲' : trend < 0 ? '▼' : '•'} ${escapeHtml(trendTxt)}</span>
        </div>
        <div class="poll-cand opponent">
          <span class="pc-name">${escapeHtml(getTerritoryCfg(G).opponent?.name || 'Oposição')}</span>
          <strong>${poll.bruno.toFixed(1).replace('.', ',')}%</strong>
          <span class="poll-others">outros ${poll.others}%</span>
        </div>
      </div>
      <p class="poll-lead ${poll.margin >= 0 ? 'good' : 'bad'}">${escapeHtml(leadTxt)}</p>
      <div class="poll-chart">
        ${sparklineSVG(series, { width: 420, height: 30, fill: 'rgba(42,111,176,0.12)' })}
      </div>
    </div>
    <div class="poll-grid">
      <div class="poll-card">
        <h4>Regiões</h4>
        <table class="poll-table">
          <thead><tr><th>Região</th><th>Int.</th><th></th></tr></thead>
          <tbody>${regRows}</tbody>
        </table>
      </div>
      <div class="poll-card">
        <h4>Histórico</h4>
        <table class="poll-table">
          <thead><tr><th>Per.</th><th>Você</th><th>Opos.</th><th>Instituto</th></tr></thead>
          <tbody>${histRows || '<tr><td colspan="4" class="muted">Sem histórico.</td></tr>'}</tbody>
        </table>
      </div>
    </div>
    <p class="muted" style="font-size:9px;margin:4px 0 0">Pesquisa fictícia, gerada pela semente. A margem de erro é real; o instituto, não.</p>
  `;
}

function openPolls() {
  if (!G) return;
  openWindow('polls', 'Pesquisas — intenção de voto', pollsContent(), { width: 620, height: 470, noScroll: true });
}

function refreshPollsWindow() {
  if (!G || !openWindows.has('polls')) return;
  updateWindow('polls', pollsContent());
}

/* ============================================================
   PLANILHA — orçamento e crédito
   ============================================================ */

function budgetContent() {
  if (!G) return '';
  const used = G.budgetTurn === G.turn;
  const areas = typeof BUDGET_AREAS !== 'undefined' ? BUDGET_AREAS : [];
  const cards = areas.map(a => `
    <button class="budget-card ${used ? 'used' : ''}" data-budget="${escapeHtml(a.id)}" type="button" ${used ? 'disabled' : ''}>
      <div class="bc-head"><span>${iconSVG(a.icon)} <b>${escapeHtml(a.label)}</b></span><span class="bc-cost">−${a.cost.toFixed(2).replace('.', ',')} bi</span></div>
      <div class="bc-effects" title="${escapeHtml(a.desc)}">${escapeHtml(effectPreview(a.effects, G) || '')}</div>
    </button>
  `).join('');
  const loans = Array.isArray(G.loans) ? G.loans : [];
  const loanRows = loans.length
    ? loans.map(l => `<li>${escapeHtml(getTurnLabel(l.turn, G))}: ${escapeHtml(fmtMoney(l.amount))} · ${escapeHtml(fmtMonthly(l.monthly))}</li>`).join('')
    : '<li>Nenhum empréstimo ativo.</li>';

  return `
    <div class="budget-head">
      <div>
        <b>Fechamento trimestral</b>
        <span class="muted">Caixa: ${escapeHtml(fmtMoney(G.caixa))}</span>
      </div>
      <span class="budget-status ${used ? 'closed' : 'open'}">${used ? 'FECHADA' : 'ABERTA'}</span>
    </div>
    <div class="budget-grid">${cards}</div>
    <div class="budget-loan">
      <div>
        <b>Crédito bancário</b>
        <p class="muted" style="font-size:9px;margin:1px 0">R$ 0,8 bi agora · parcela por 8 períodos · risco sobe.</p>
      </div>
      <button class="win-btn danger" data-loan="0.8" type="button">Tomar R$ 0,8 bi</button>
    </div>
    <div class="budget-loan-list">
      <h4>Empréstimos ativos</h4>
      <ul>${loanRows}</ul>
    </div>
    <p class="muted" style="font-size:9px;margin:5px 0 0">A planilha fecha uma vez por período. O banco não fecha nunca.</p>
  `;
}

function openBudget() {
  if (!G) return;
  const existed = openWindows.has('budget');
  const el = openWindow('budget', 'Orçamento — período', budgetContent(), { width: 620, height: 470, noScroll: true });
  if (!existed) {
    const body = el.querySelector('.win-body');
    body.addEventListener('click', e => {
      const card = e.target.closest('[data-budget]');
      if (card) {
        const res = applyBudget(G, card.dataset.budget);
        if (res.ok) {
          refreshAll();
          updateWindow('budget', budgetContent());
          playSound('ok');
          showAssessorBubble(res.msg);
        } else {
          playSound('error');
          showAssessorBubble(res.msg);
        }
        return;
      }
      const loan = e.target.closest('[data-loan]');
      if (!loan) return;
      const res = takeLoan(G, Number(loan.dataset.loan));
      if (res.ok) {
        refreshAll();
        updateWindow('budget', budgetContent());
        playSound('disk');
        showAssessorBubble(res.msg);
      } else {
        playSound('error');
        showAssessorBubble(res.msg);
      }
    });
  }
  return el;
}

function refreshBudgetWindow() {
  if (!G || !openWindows.has('budget')) return;
  updateWindow('budget', budgetContent());
}

/* ============================================================
   AJUDA
   ============================================================ */

/* ---------- Meu Computador / C:\GABINETE ---------- */
function openComputer() {
  if (!G) return;
  const content = `
    <div class="explorer">
      <div class="explorer-path"><b>C:\\GABINETE</b> <span class="muted">— 4 objeto(s)</span></div>
      <div class="explorer-list">
        <button class="explorer-item" data-file="leiame" type="button">
          <span class="explorer-icon">${iconSVG('doc')}</span>
          <span class="explorer-meta"><b>LEIAME.TXT</b><small>Instruções do sistema. Não apague.</small></span>
        </button>
        <button class="explorer-item" data-file="promessas" type="button">
          <span class="explorer-icon">${iconSVG('contract')}</span>
          <span class="explorer-meta"><b>PROMESSAS.DOC</b><small>O que você prometeu e o que entregou.</small></span>
        </button>
        <button class="explorer-item" data-file="seed" type="button">
          <span class="explorer-icon">${iconSVG('archive')}</span>
          <span class="explorer-meta"><b>SEED.TXT</b><small>O número deste mundo.</small></span>
        </button>
        <button class="explorer-item" data-file="cheats" type="button">
          <span class="explorer-icon">${iconSVG('help')}</span>
          <span class="explorer-meta"><b>NAO_ABRA.TXT</b><small>...</small></span>
        </button>
      </div>
      <p class="muted explorer-foot">Disco C: · 1,44 MB livres · FAT16 · Última desfragmentação: nunca</p>
    </div>
  `;
  openWindow('computer', 'Arquivos do mandato', content, { width: 500, height: 400, noScroll: true });
  const el = document.getElementById('win-computer');
  if (!el) return;
  el.querySelectorAll('[data-file]').forEach(btn => {
    btn.addEventListener('click', () => openComputerFile(btn.dataset.file));
  });
}

function openComputerFile(kind) {
  if (!G) return;
  if (kind === 'promessas') {
    const list = getPromiseStatus(G);
    const rows = list.length
      ? list.map(p => `<div class="promise-line"><span>${escapeHtml(p.title)}</span><span class="${p.ok ? 'ok' : 'fail'}">${p.ok ? 'CUMPRIDA' : 'PENDENTE'}</span></div>`).join('')
      : '<p class="muted">Nenhuma promessa registrada.</p>';
    return showModal({
      title: 'PROMESSAS.DOC',
      body: `<div class="help-text">${rows}</div>`,
      actions: [{ label: 'Fechar', value: true, primary: true }],
      className: 'narrow'
    });
  }
  if (kind === 'seed') {
    const url = `${location.origin}${location.pathname}?seed=${G.seed}&dif=${G.difficulty || 'normal'}&role=${G.roleId}&uf=${G.territoryId}&party=${G.partyId}`;
    return showModal({
      title: 'SEED.TXT',
      body: `<div class="help-text"><p>Semente deste mundo: <b>${escapeHtml(String(G.seed))}</b>.</p><p>Dificuldade: <b>${escapeHtml(getDifficultyCfg(G).label)}</b>.</p><p>Link para repetir a mesma run:</p><p><code style="word-break:break-all">${escapeHtml(url)}</code></p></div>`,
      actions: [{ label: 'Fechar', value: true, primary: true }],
      className: 'narrow'
    });
  }
  if (kind === 'cheats') {
    return showModal({
      title: 'NAO_ABRA.TXT',
      body: `<div class="help-text"><p>Você abriu. O Assessor anotou.</p><ul><li><b>Enter</b> encerra o período (quando não há modal).</li><li><b>1–3</b> escolhem a opção do modal.</li><li><b>Esc</b> fecha o modal.</li><li><b>Ctrl+Z</b> desfaz o último turno (menos no modo 1997).</li><li><b>?debug=1</b> na URL abre o painel de testes.</li></ul><p class="muted">Não conte a ninguém.</p></div>`,
      actions: [{ label: 'Fechar', value: true, primary: true }],
      className: 'narrow'
    });
  }
  return showModal({
    title: 'LEIAME.TXT',
    body: `<div class="help-text"><p>POLITICS 27 — Sistema Político Brasileiro, versão 2.0.</p><p>Este diretório guarda os arquivos do mandato de <b>${escapeHtml(G.playerName || '')}</b> em <b>${escapeHtml(getTerritoryCfg(G).name)}</b>.</p><p>Não mova a pasta GABINETE. O atalho da área de trabalho aponta para cá e o Assessor não sabe consertar isso.</p></div>`,
    actions: [{ label: 'Fechar', value: true, primary: true }],
    className: 'narrow'
  });
}

/* ---------- Calendário 97 ---------- */
function openCalendar() {
  if (!G) return;
  const role = getRoleCfg(G);
  const chains = getChainsMap(G);
  const chainList = Object.entries(chains).map(([k, c]) => ({ key: k, name: c.name, deadlines: c.deadlines || [] }));
  const now = G.turn;
  const scheduled = Array.isArray(G.scheduled) ? G.scheduled : [];

  const scheduledLabel = (entry) => {
    const t = entry.type;
    if (t === 'crisis_child') return 'Dominó de crise';
    if (t === 'poison_pill') return 'Emenda-bomba';
    if (t === 'mp_expire') return 'MP caduca';
    if (t === 'arc') return 'Arco de personagem';
    if (t === 'factcheck') return 'Fact-check';
    if (t === 'veto') return 'Veto no plenário';
    return 'Consequência agendada';
  };

  const cards = [];
  for (let t = 0; t < 16; t++) {
    const items = [];
    getFixedEvents(t, G).forEach(ev => items.push({ kind: 'fixed', text: ev }));
    chainList.forEach(c => {
      if (c.deadlines.includes(t)) items.push({ kind: 'deadline', text: `Prazo: ${c.name}` });
    });
    if ([3, 7, 11].includes(t)) items.push({ kind: 'review', text: 'Prestação de contas' });
    if ([1, 3, 6, 9, 11].includes(t)) items.push({ kind: 'proposal', text: 'Proposta de projeto' });
    if (t === 15) items.push({ kind: 'election', text: `Eleição ${role.electionYear || 2030}` });
    scheduled.filter(e => e.t === t).forEach(e => items.push({ kind: 'scheduled', text: scheduledLabel(e) }));
    const isNow = t === now;
    const [turnCode, periodText] = getTurnLabel(t, G).split(' · ');
    cards.push(`
      <div class="cal-card ${isNow ? 'now' : ''} ${t < now ? 'past' : ''}">
        <div class="cal-head">
          <b>${escapeHtml(turnCode)}</b>
          ${isNow
            ? '<span class="cal-now">AGORA</span>'
            : `<span class="cal-period">${escapeHtml(periodText || '')}</span>`}
        </div>
        ${items.length
          ? `<ul class="cal-items">${items.map(it => `<li class="cal-${it.kind}" title="${escapeHtml(it.text)}">${escapeHtml(it.text)}</li>`).join('')}</ul>`
          : '<p class="cal-empty">—</p>'}
      </div>
    `);
  }

  const content = `
    <div class="calendar">
      <div class="calendar-head">
        <b>Calendário do mandato</b>
        <span class="muted">${escapeHtml(role.durationLabel || '16 períodos')} · ${escapeHtml(getTerritoryCfg(G).uf)}</span>
      </div>
      <div class="calendar-grid">${cards.join('')}</div>
      <p class="muted calendar-foot">Prazos das cadeias, eventos fixos, propostas e consequências agendadas. O que está em cinza já passou.</p>
    </div>
  `;
  openWindow('calendar', 'Agenda do mandato', content, { width: 640, height: 540, noScroll: true });
}

function openHelp() {
  if (!G) return;
  const role = getRoleCfg(G);
  const ter = getTerritoryCfg(G);
  const house = getHouseName(G);
  const palace = getPalaceName(G);
  const regMap = getRegionsMap(G);
  const regEntries = Object.values(regMap);
  const chains = Object.values(getChainsMap(G));
  const caixaLbl = getMetricLabel(G, 'caixa');
  const segLbl = getMetricLabel(G, 'seg');
  const houseLbl = getMetricLabel(G, 'alerj');
  const brasLbl = getMetricLabel(G, 'bras');
  const maxH = getHouseMax(G);
  const impeachH = Math.round(maxH * 0.34);
  const quorumH = Math.round(maxH * 0.51);
  const winThreshold = role.winThreshold ?? 50;

  const body = `
    <div class="help-text">
      <h3>O que é isto?</h3>
      <p>Você atua como <b>${escapeHtml(getGovTitle(G))}</b> em <b>${escapeHtml(ter.name)} (${escapeHtml(ter.uf)})</b>, com mandato até a eleição de ${role.electionYear || 2030}. São 16 períodos no ${escapeHtml(palace)} — e o computador do gabinete nunca foi atualizado.</p>
      <p>Seu objetivo é <b>entregar projetos</b>, manter a aprovação acima de ${winThreshold}% e chegar à eleição com a conta no azul, a base na mão e a ficha limpa.</p>

      <h3>Comece por aqui (primeiro período)</h3>
      <ol>
        <li>Abra o <b>Correio</b> e responda todos os e-mails. Cada um é uma decisão.</li>
        <li>Veja o <b>Mapa</b> para saber quais regiões estão bravas e onde vale gastar emenda.</li>
        <li>Se aparecer uma proposta de projeto, aceite ou recuse pensando no caixa e na metade do mandato.</li>
        <li>Passe no <b>Gabinete</b>: confiança baixa vira arco narrativo, vazamento e crise.</li>
        <li>Quando não houver mais nada urgente, clique em <b>Encerrar turno</b> na barra de tarefas.</li>
      </ol>

      <h3>Os números</h3>
      <ul>
        <li><b>${escapeHtml(caixaLbl)}:</b> receita/verba menos despesas e compromissos mensais. Abaixo de −R$ 6 bi, calamidade.</li>
        <li><b>${escapeHtml(segLbl)}:</b> indicador de estabilidade/força política. Se zerar, há crise grave de governabilidade.</li>
        <li><b>Aprovação:</b> média ponderada das ${regEntries.length} regiões no mapa. Acima de ${winThreshold}% você conquista o mandato/reeleição.</li>
        <li><b>${escapeHtml(houseLbl)}:</b> ${quorumH}/${maxH} votos sustentam pautas; abaixo de ${impeachH} com escândalo alto há risco de cassação/impeachment.</li>
        <li><b>${escapeHtml(brasLbl)}:</b> articulação institucional e fôlego federativo.</li>
        <li><b>Escândalo:</b> escondido até o painel revelar dicas. Em 100, a Polícia Federal bate na porta.</li>
      </ul>

      <h3>Como jogar, passo a passo</h3>
      <ul>
        <li>Leia os e-mails da <b>Caixa de Entrada</b> e escolha uma resposta por mensagem.</li>
        <li>Cada escolha mexe em <b>${escapeHtml(caixaLbl)}</b>, <b>${escapeHtml(segLbl)}</b>, na aprovação regional, em <b>${escapeHtml(houseLbl)}</b>, em <b>${escapeHtml(brasLbl)}</b> e no risco de escândalo.</li>
        <li>Algumas decisões criam <b>compromissos recorrentes</b> (em R$ milhões/mês), cobrados automaticamente a cada fechamento.</li>
        <li>Durante o mandato, surgem <b>propostas de projetos estratégicos</b> para você aceitar ou recusar — os projetos aceitos podem avançar etapa a etapa em <b>Projetos</b>.</li>
        <li>O botão <b>Encerrar turno</b> fecha a conta. E-mails sem resposta não geram efeito — e o eleitor cobra.</li>
        <li><b>Crises</b> e <b>eventos urgentes</b> (bons ou ruins) podem abrir sem aviso, nunca no mesmo período entre si.</li>
        <li><b>Promessas</b> são cobradas em períodos fixos: cumprir rende aprovação, falhar rende manchete.</li>
      </ul>

      <h3>Risco acumulado</h3>
      <p>Cada área acumula <b>risco</b>: encostas, saneamento, mobilidade, segurança, contas, escândalo e ambiente. Decisões negligentes sobem o risco; obras, acordos e boa gestão reduzem. O <b>Relatorio</b> aponta as áreas em atenção, alto ou crítico — com limite máximo de <b>5 crises por mandato</b>.</p>

      <h3>As regiões</h3>
      <ul>
        ${regEntries.map(r => `<li><b>${escapeHtml(r.name)}</b> — peso ${r.weight}%${r.pop ? `, ${escapeHtml(r.pop)}` : ''}. ${escapeHtml(r.bad)}.</li>`).join('')}
      </ul>

      <h3>Projetos e pautas prioritárias</h3>
      <p>Não há lista pré-definida antes da posse: os projetos chegam durante o mandato para sua decisão, além de ${chains.length} pautas estruturantes (${chains.map(c => `<b>${escapeHtml(c.name)}</b>`).join(', ')}). Acompanhe e avance tudo em <b>Projetos</b>. Projetos concluídos viram aprovação e, no fim, entram na avaliação do mandato.</p>

      <h3>Os aplicativos do gabinete</h3>
      <ul>
        <li><b>Correio</b> — a caixa de entrada do mandato, com uma decisão por e-mail.</li>
        <li><b>Mapa</b> — mapa do território com aprovação, risco, promessas e replay do mandato.</li>
        <li><b>Projetos</b> — carteira de projetos, pautas estruturantes e comissão do Legislativo.</li>
        <li><b>Relatorio</b> — balanço de cada período, riscos e manchetes.</li>
        <li><b>Jornal</b> — edições do jornal, com colunistas que lembram como você os trata.</li>
        <li><b>Pesquisa</b> — tracking de intenção de voto a cada período.</li>
        <li><b>Planilha</b> — fechamento trimestral de verba e crédito bancário.</li>
        <li><b>Carreira</b> — galeria de mandatos, selos, capital político e árvore de perks.</li>
        <li><b>Gabinete</b> — elenco, confiança e Conselho de Ministros.</li>
        <li><b>Arquivo</b> — memória do mandato, slots de save e código exportável.</li>
        <li><b>Computador</b> — C:\\GABINETE com a semente e o NAO_ABRA.TXT.</li>
        <li><b>Calendário</b> — cronograma completo do mandato.</li>
        <li><b>bugs</b> — relatar um bug (grava um .txt na pasta bugs/ do jogo).</li>
        <li><b>Sugestoes</b> — mandar uma ideia (grava um .txt na pasta sugestoes/).</li>
      </ul>

      <h3>Controles e atalhos</h3>
      <ul>
        <li><b>Enter</b> encerra o turno quando nenhuma janela estiver pedindo decisão (use com cuidado).</li>
        <li><b>Esc</b> fecha a janela/modal ativa. <b>1–9</b> escolhem a opção correspondente num modal.</li>
        <li><b>Ctrl+Z</b> desfaz o último turno nas dificuldades que permitem (não no 1997).</li>
        <li>Arraste janelas pela barra de título e redimensione pelo canto inferior direito.</li>
        <li>Arraste os ícones do desktop; clique direito neles para renomear ou organizar.</li>
        <li>Duplo clique no papel de parede cria um post-it. O som liga/desliga na barra de tarefas.</li>
      </ul>

      <h3>Pessoas, partido e confiança</h3>
      <p>Cada personagem tem humor e confiança no mandato dentro de <b>Gabinete</b> (clique no retrato para ver a ficha funcional). Confiança muito baixa pode virar atrito, vazamento e até demissão. No Modo Carreira, a <b>Janela Partidária</b> permite trocar de legenda no diretório de ${escapeHtml(ter.uf)}.</p>

      <h3>Debate, dossiê e post-its</h3>
      <p>Na reta final, você encara o debate contra Bruno Machado em três rodadas. Com escândalo acumulado (20+), o <b>dossiê</b> pode ser aberto no debate: rende pontos na hora e cobra o custo em escândalo. Você também pode criar post-its coloridos no desktop e redimensionar qualquer janela livremente.</p>

      <h3>Desktop, carreira e legado</h3>
      <p>Os atalhos ocupam a área de trabalho inteira: arraste qualquer ícone para onde quiser (a posição fica salva), ou clique com o botão direito para <b>renomear</b> e <b>organizar automaticamente</b>. No Modo Carreira, mandatos vencidos geram <b>capital político</b> para uma <b>árvore de perks</b> no próximo cargo, e os projetos inacabados podem atravessar a posse — o segundo mandato lembra do primeiro.</p>

      <h3>Salvar, continuar e mandar para um amigo</h3>
      <p>O progresso é salvo automaticamente no navegador (cookie local + backup). No <b>Arquivo</b> você tem 6 slots locais, pode carregar um deles e usar <b>Exportar código</b> / <b>Importar código</b> para mandar o mandato em base64.</p>

      <h3>Dificuldades</h3>
      <ul>
        ${DIFFICULTY_ORDER.map(id => {
          const d = DIFFICULTIES[id];
          if (!d) return '';
          const now = id === G.difficulty ? ' <b>(atual)</b>' : '';
          return `<li><b>${escapeHtml(d.label)}</b> (${'★'.repeat(d.stars || 1)}) — ${escapeHtml(d.desc)}${now}</li>`;
        }).join('')}
      </ul>

      <h3>Encontrou um bug ou tem uma ideia?</h3>
      <p>Use o <b>bugs</b> ou o <b>Sugestoes</b> no desktop. Você escreve seu nome e a mensagem (até 300 caracteres) e o jogo grava um arquivo .txt nas pastas <b>bugs/</b> ou <b>sugestoes/</b>, ao lado do jogo. Precisa estar rodando pelo servidor local (jogar.bat).</p>

      <h3>Finais</h3>
      <p>Existem oito desfechos possíveis: reeleição/vitória, final dourado, derrota nas urnas, renúncia, impeachment/cassação, colapso institucional, prisão pela PF e calamidade financeira.</p>

      <div class="help-tutorial-row">
        <button class="win-btn primary" id="help-tutorial-btn" type="button">Rever o tutorial</button>
        <span class="muted">Passo a passo dos aplicativos, um por um.</span>
      </div>

      <p class="muted" style="margin-top:10px">Politics 27 · Cargo atual: ${escapeHtml(role.label)} em ${escapeHtml(ter.name)} (${escapeHtml(house)}) · Nenhum político real foi consultado.</p>
    </div>
  `;
  const existed = openWindows.has('help');
  const el = openWindow('help', 'Ajuda — manual do mandato', body, { width: 680, height: 560 });
  if (!existed) {
    el.querySelector('.win-body').addEventListener('click', e => {
      if (e.target.closest('#help-tutorial-btn') && typeof restartTutorial === 'function') {
        restartTutorial();
      }
    });
  }
  return el;
}

/* ============================================================
   ANEXOS — documentos, fotos e planilhas em pixel art
   ============================================================ */

function photoSceneSVG(scene) {
  if (scene === 'train') {
    return `
      <svg viewBox="0 0 120 80" shape-rendering="crispEdges" class="att-photo-svg" role="img" aria-label="Foto de campo do ramal ferroviário">
        <rect width="120" height="80" fill="#8a9aa0"/>
        <rect y="0" width="120" height="18" fill="#6a7a88"/>
        <rect y="18" width="120" height="30" fill="#a8b0a0"/>
        <rect y="48" width="120" height="32" fill="#5a5a4a"/>
        <rect x="0" y="52" width="120" height="3" fill="#3a3a30"/>
        <rect x="0" y="62" width="120" height="3" fill="#3a3a30"/>
        <rect x="8" y="34" width="74" height="18" fill="#d8d8d0" stroke="#222" stroke-width="2"/>
        <rect x="12" y="38" width="14" height="8" fill="#2a3a5a"/>
        <rect x="30" y="38" width="14" height="8" fill="#2a3a5a"/>
        <rect x="48" y="38" width="14" height="8" fill="#2a3a5a"/>
        <rect x="66" y="38" width="10" height="8" fill="#2a3a5a"/>
        <rect x="8" y="30" width="74" height="4" fill="#b04a2a"/>
        <rect x="8" y="52" width="6" height="6" fill="#333"/>
        <rect x="74" y="52" width="6" height="6" fill="#333"/>
        <rect x="0" y="56" width="120" height="3" fill="#777"/>
        <rect x="86" y="24" width="3" height="10" fill="#444"/>
        <rect x="83" y="21" width="9" height="4" fill="#c8c8c8"/>
        <rect x="90" y="30" width="8" height="2" fill="#c8c8c8"/>
        <rect x="0" y="70" width="120" height="10" fill="#4a4a3a"/>
        <rect x="14" y="72" width="3" height="6" fill="#2a2a20"/>
        <rect x="30" y="72" width="3" height="6" fill="#2a2a20"/>
        <rect x="46" y="72" width="3" height="6" fill="#2a2a20"/>
        <rect x="62" y="72" width="3" height="6" fill="#2a2a20"/>
        <rect x="0" y="0" width="120" height="2" fill="#000" opacity=".35"/>
      </svg>
    `;
  }
  return `
    <svg viewBox="0 0 120 80" shape-rendering="crispEdges" class="att-photo-svg" role="img" aria-label="Registro aéreo da encosta">
      <rect width="120" height="80" fill="#b8c8d0"/>
      <rect y="0" width="120" height="16" fill="#9aaab8"/>
      <path d="M0 64 L26 26 L44 44 L62 18 L92 58 L120 34 L120 80 L0 80 Z" fill="#4a6a3a"/>
      <path d="M26 26 L20 36 L28 38 L36 33 Z" fill="#d8e0d8"/>
      <path d="M62 18 L54 30 L64 33 L74 27 Z" fill="#e8e8e0"/>
      <path d="M0 64 L120 58 L120 80 L0 80 Z" fill="#3a5a2a"/>
      <rect x="10" y="50" width="6" height="4" fill="#d8c8a0"/>
      <rect x="22" y="54" width="6" height="4" fill="#d8c8a0"/>
      <rect x="36" y="48" width="6" height="4" fill="#d8c8a0"/>
      <rect x="50" y="56" width="6" height="4" fill="#d8c8a0"/>
      <rect x="66" y="46" width="6" height="4" fill="#d8c8a0"/>
      <rect x="82" y="52" width="6" height="4" fill="#d8c8a0"/>
      <rect x="96" y="44" width="6" height="4" fill="#d8c8a0"/>
      <path d="M4 18 L1 34 M20 20 L17 38 M36 18 L33 34 M52 20 L49 36 M68 18 L65 34 M84 20 L81 36 M100 18 L97 34 M116 20 L113 36" stroke="#7a9ab8" stroke-width="1"/>
      <rect x="42" y="60" width="14" height="6" fill="#c04040" opacity=".7"/>
      <rect x="46" y="58" width="6" height="10" fill="#c04040" opacity=".7"/>
      <rect x="0" y="0" width="120" height="2" fill="#000" opacity=".3"/>
    </svg>
  `;
}

function attachmentArt(att) {
  if (att.type === 'photo') return photoSceneSVG(att.scene);
  if (att.type === 'chart') {
    const max = att.max || 100;
    return `
      <div class="att-chart">
        ${att.bars.map(b => `
          <div class="att-bar-row">
            <span class="att-bar-label">${escapeHtml(b.label)}</span>
            <span class="att-bar-track"><i style="width:${Math.round((b.value / max) * 100)}%"></i></span>
            <b class="att-bar-val">${b.value}</b>
          </div>
        `).join('')}
        <div class="att-caption">${escapeHtml(att.caption || '')}</div>
      </div>
    `;
  }
  if (att.type === 'spreadsheet') {
    return `
      <div class="att-sheet">
        <table>
          <thead><tr>${att.headers.map(h => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead>
          <tbody>${att.rows.map(r => `<tr>${r.map(c => `<td>${escapeHtml(c)}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>
        <div class="att-caption">${escapeHtml(att.caption || '')}</div>
      </div>
    `;
  }
  if (att.type === 'map') {
    return `
      <div class="att-map">
        ${renderRioMapSVG({ mode: 'highlight', highlightKey: att.region, state: G })}
        <div class="att-caption">${escapeHtml(att.caption || '')}</div>
      </div>
    `;
  }
  const stamp = att.stamp ? `<div class="att-stamp">${escapeHtml(att.stamp)}</div>` : '';
  return `
    <div class="att-doc ${att.type === 'contract' ? 'att-contract' : ''}">
      ${stamp}
      <pre>${escapeHtml((att.lines || []).join('\n'))}</pre>
      ${att.sign ? `<div class="att-sign">${escapeHtml(att.sign)}</div>` : ''}
    </div>
  `;
}

function openAttachment(att) {
  const body = `
    <div class="attachment-view">
      ${attachmentArt(att)}
      ${att.caption && att.type !== 'chart' && att.type !== 'map' && att.type !== 'spreadsheet' ? `<div class="att-caption">${escapeHtml(att.caption)}</div>` : ''}
    </div>
    <p class="muted" style="margin-bottom:0">Anexo do Arquivo 97. Digitalizado em 1997; a digitalização ainda está em curso.</p>
  `;
  createModal({
    title: escapeHtml(att.title),
    body,
    className: 'wide attachment-modal'
  });
}

/* ============================================================
   CARREIRA — galeria de mandatos e selos
   ============================================================ */

function careerContent() {
  if (!G) return '';
  const career = G.career || { terms: [], politicalCapital: 0 };
  const terms = Array.isArray(career.terms) ? career.terms.slice().reverse() : [];
  const rows = terms.length
    ? terms.map(t => {
        const r = (typeof ROLES !== 'undefined' && ROLES[t.roleId]) || null;
        const ter = (typeof TERRITORIES !== 'undefined' && TERRITORIES[t.territoryId]) || null;
        const party = (typeof REAL_PARTIES !== 'undefined' && REAL_PARTIES[t.partyId]) || null;
        const projLine = Array.isArray(t.projects) && t.projects.length
          ? `<small class="career-legacy">Legado: ${t.projects.map(p => `${escapeHtml(p.title)} (${p.stage}/${p.maxStage})`).join('; ')}</small>`
          : '';
        return `
          <div class="career-row">
            <span class="career-seal">${iconSVG(r ? (r.paradigm === 'legislative' ? 'doc' : 'shield') : 'archive')}</span>
            <span class="career-main">
              <b>${escapeHtml(r ? r.titleM : t.roleId)}${ter ? ` · ${escapeHtml(ter.uf)}` : ''}</b>
              <small>${escapeHtml(party ? `${party.short} ${party.number}` : (t.partyId || ''))} · ${escapeHtml(String(t.approval || 0))}% de aprovação</small>
              <small class="muted">Final: ${escapeHtml(t.ending || 'em andamento')}</small>
              ${projLine}
            </span>
            <span class="career-result ${['reeleito', 'ouro'].includes(t.ending) ? 'ok' : 'fail'}">${escapeHtml(t.ending || '—')}</span>
          </div>
        `;
      }).join('')
    : '<p class="muted">Nenhum mandato concluído ainda. O primeiro é sempre o mais difícil de explicar no jantar de família.</p>';

  const badges = typeof getAchievementList === 'function' ? getAchievementList() : [];
  const badgeHtml = badges.map(b => {
    const req = b.minDifficulty && typeof DIFFICULTY_RANK !== 'undefined' && DIFFICULTY_RANK[b.minDifficulty] >= 3
      ? `<em class="badge-req">exige ${escapeHtml(typeof getDifficultyLabel === 'function' ? getDifficultyLabel(b.minDifficulty) : b.minDifficulty)}</em>`
      : '';
    return `<span class="badge-item ${b.owned ? 'owned' : 'locked'}" title="${escapeHtml(b.desc)}"><b>${escapeHtml(b.label)}</b><small>${escapeHtml(b.owned ? 'conquistado' : 'bloqueado')}</small>${req}</span>`;
  }).join('');
  const current = roleCfgSummary();
  const perkList = (typeof CAREER_PERKS !== 'undefined' ? CAREER_PERKS : []);
  const activePerks = Array.isArray(career.perks) ? career.perks : [];
  const perkHtml = perkList.length
    ? [1, 2, 3].map(tier => {
        const nodes = perkList.filter(p => (p.tier || 1) === tier);
        if (!nodes.length) return '';
        return `
          <div class="perk-tier">
            <span class="perk-tier-label">Tier ${tier}</span>
            ${nodes.map(p => `
              <span class="perk-node ${activePerks.includes(p.id) ? 'owned' : 'locked'}" title="${escapeHtml(`${p.desc} Custo: ${p.cost} capital.`)}">
                <b>${escapeHtml(p.label)}</b>
                <small>${activePerks.includes(p.id) ? 'ATIVO' : `${p.cost} capital`}</small>
              </span>
            `).join('')}
          </div>
        `;
      }).join('')
    : '<span class="muted">Sem perks cadastrados.</span>';

  return `
    <div class="career-head">
      <div>
        <b>${escapeHtml(G.playerName || 'Carreira política')}</b>
        <span class="muted">${escapeHtml(current)}</span>
      </div>
      <span class="career-capital">Capital político: <b>${Number(career.politicalCapital) || 0}</b></span>
    </div>
    <h3 class="career-title">Galeria de mandatos</h3>
    <div class="career-list">${rows}</div>
    <h3 class="career-title">Selos</h3>
    <div class="badge-grid">${badgeHtml || '<span class="muted">Sem selos cadastrados.</span>'}</div>
    <h3 class="career-title">Árvore de perks (NG+)</h3>
    <div class="perk-tree">${perkHtml}</div>
    <p class="muted" style="font-size:11px;margin:10px 0 0">Cada mandato vencido vira capital político para o próximo. O histórico não é apagado nem na derrota.</p>
  `;
}

function roleCfgSummary() {
  const role = getRoleCfg(G);
  const ter = getTerritoryCfg(G);
  return `${G.gender === 'f' ? role.titleF : role.titleM} · ${ter.name} (${ter.uf}) · ${getDifficultyCfg(G).label}`;
}

function openCareer() {
  if (!G) return;
  openWindow('career', 'Carreira — mandatos e selos', careerContent(), { width: 640, height: 480, noScroll: true });
}

function refreshCareerWindow() {
  if (!G || !openWindows.has('career')) return;
  updateWindow('career', careerContent());
}

/* ============================================================
   ARQUIVO — memória e slots
   ============================================================ */

function archiveSlotsHtml() {
  const slots = typeof listSaveSlots === 'function' ? listSaveSlots() : [];
  const rows = slots.map(s => {
    const m = s.meta;
    return `
      <div class="slot-row">
        <span class="slot-num">${s.slot}</span>
        <span class="slot-info">
          ${m ? `<b>${escapeHtml(m.name || 'Mandato')}</b><small>${escapeHtml((ROLES[m.roleId]?.titleM) || m.roleId || '')} · ${escapeHtml(m.difficulty || 'normal')} · ${escapeHtml(String(m.turn ?? ''))}º período</small>` : '<span class="muted">Slot vazio</span>'}
        </span>
        <span class="slot-actions">
          <button class="win-btn small" data-slot-save="${s.slot}" type="button">Salvar</button>
          <button class="win-btn small" data-slot-load="${s.slot}" type="button" ${m ? '' : 'disabled'}>Carregar</button>
          <button class="win-btn small danger" data-slot-del="${s.slot}" type="button" ${m ? '' : 'disabled'}>×</button>
        </span>
      </div>
    `;
  }).join('');
  return `
    <div class="archive-slots">
      <div class="slots-head"><b>Slots do Arquivo 97</b><span class="muted">${typeof SLOT_COUNT !== 'undefined' ? SLOT_COUNT : slots.length} vagas locais · exporte para mandar a um amigo</span></div>
      ${rows}
      <div class="slots-actions">
        <button class="win-btn small" data-save-export type="button">Exportar código</button>
        <button class="win-btn small" data-save-import type="button">Importar código</button>
      </div>
    </div>
  `;
}

function archiveContent() {
  if (!G) return '';
  const log = (G.emailLog || []).slice().reverse();
  if (!log.length) {
    return `
      ${archiveSlotsHtml()}
      <div class="email-empty">
        <p><b>Arquivo vazio.</b></p>
        <p>Nenhuma mensagem foi arquivada. O governo ainda não tem passado.</p>
      </div>
    `;
  }
  const rows = log.map(entry => {
    const email = entry.email;
    const pid = portraitIdFor(email.who, email.from);
    const mood = getMoodFor(pid, G);
    const status = entry.resolved
      ? `<span class="arc-status ok">RESPONDIDA</span>`
      : `<span class="arc-status fail">SEM RESPOSTA</span>`;
    return `
      <div class="archive-row" data-archive-id="${escapeHtml(entry.id)}" role="button" tabindex="0">
        <span class="email-thumb">${portraitFrame(pid, mood, 30, 40)}</span>
        <span class="arc-main">
          <b>${escapeHtml(email.subj)}</b>
          <small>${escapeHtml(email.who)} · ${escapeHtml(email.from)}</small>
          <small class="arc-choice">${entry.resolved ? escapeHtml(entry.label || '') : 'Aguardando decisão'}</small>
        </span>
        <span class="arc-turn">${escapeHtml(shortTurn(email.t))}</span>
        ${status}
      </div>
    `;
  }).join('');
  return `
    ${archiveSlotsHtml()}
    <div class="inbox-toolbar">
      <span><b>${log.length}</b> mensagens arquivadas · <b>${log.filter(e => e.resolved).length}</b> respondidas</span>
      <button class="win-btn small" data-archive-action="refresh" type="button">Atualizar</button>
    </div>
    <div class="archive-list">${rows}</div>
    <p class="muted" style="font-size:11px;margin:8px 0 0">O Arquivo 97 guarda tudo. Inclusive o que você preferia esquecer.</p>
  `;
}

function adoptLoadedGame(loaded, msg) {
  if (!loaded) return false;
  G = loaded;
  playerName = G.playerName || playerName;
  playerAvatar = G.avatar || playerAvatar;
  selectedRole = G.roleId;
  selectedTerritory = G.territoryId;
  selectedParty = G.partyId;
  selectedDifficulty = G.difficulty || 'normal';
  if (typeof resetNotes === 'function') resetNotes();
  refreshAll();
  updateWindow('archive', archiveContent());
  if (msg) showAssessorBubble(msg);
  return true;
}

function openArchive() {
  if (!G) return;
  const existed = openWindows.has('archive');
  const el = openWindow('archive', 'Arquivo — memória e slots', archiveContent(), { width: 700, height: 520 });
  if (!existed) {
    const body = el.querySelector('.win-body');
    body.addEventListener('click', e => {
      const slotSave = e.target.closest('[data-slot-save]');
      if (slotSave) {
        const n = Number(slotSave.dataset.slotSave);
        if (saveGameToSlot(G, n)) {
          playSound('disk');
          updateWindow('archive', archiveContent());
          showAssessorBubble(`Mandato salvo no slot ${n}. O disquete faz barulho, mas funciona.`);
        } else {
          playSound('error');
          showAssessorBubble('Não deu para salvar. O slot está cheio de passado.');
        }
        return;
      }
      const slotLoad = e.target.closest('[data-slot-load]');
      if (slotLoad) {
        const loaded = loadGameFromSlot(Number(slotLoad.dataset.slotLoad));
        if (loaded) {
          adoptLoadedGame(loaded, 'Mandato carregado do slot. O calendário voltou no tempo.');
          playSound('ok');
        } else {
          playSound('error');
          showAssessorBubble('Slot vazio ou corrompido. A burocracia é assim.');
        }
        return;
      }
      const slotDel = e.target.closest('[data-slot-del]');
      if (slotDel) {
        deleteSaveSlot(Number(slotDel.dataset.slotDel));
        updateWindow('archive', archiveContent());
        playSound('error');
        return;
      }
      if (e.target.closest('[data-save-export]')) {
        const code = exportSaveCode(G);
        showModal({
          title: 'Exportar mandato — código',
          body: `<div class="help-text"><p>Copie o código abaixo e mande para alguém (ou guarde num .txt).</p><textarea id="save-code" class="save-code" readonly>${escapeHtml(code)}</textarea></div>`,
          actions: [{ label: 'Fechar', value: true, primary: true }],
          className: 'wide'
        }).then(() => {});
        setTimeout(() => {
          const ta = document.getElementById('save-code');
          if (ta) { ta.focus(); ta.select(); }
        }, 60);
        return;
      }
      if (e.target.closest('[data-save-import]')) {
        const code = window.prompt('Cole o código do mandato:');
        if (!code) return;
        const loaded = importSaveCode(code);
        if (loaded) {
          adoptLoadedGame(loaded, 'Código importado. O mandato veio de outro disquete.');
          playSound('ok');
        } else {
          playSound('error');
          showAssessorBubble('Código inválido. Nem o Zé do Suporte assume esse arquivo.');
        }
        return;
      }
      const action = e.target.closest('[data-archive-action]');
      if (action) { updateWindow('archive', archiveContent()); return; }
      const row = e.target.closest('[data-archive-id]');
      if (!row) return;
      const entry = (G.emailLog || []).find(x => x.id === row.dataset.archiveId);
      if (entry) openEmailModal(entry);
    });
    body.addEventListener('keydown', e => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const row = e.target.closest('[data-archive-id]');
      if (!row) return;
      e.preventDefault();
      const entry = (G.emailLog || []).find(x => x.id === row.dataset.archiveId);
      if (entry) openEmailModal(entry);
    });
  }
  return el;
}

/* ============================================================
   GABINETE — elenco, humor e confiança
   ============================================================ */

function gabineteContent() {
  if (!G) return '';
  const ids = [G.avatar, ...CAST_ORDER.filter(id => id !== G.avatar && PORTRAITS[id])];
  const cards = ids.map(id => {
    const spec = PORTRAITS[id];
    const mood = getMoodFor(id, G);
    const trust = trustFor(id, G);
    const name = personDisplayName(id);
    const ter = getTerritoryCfg(G);
    const role = id === G.avatar
      ? `${getGovTitle(G)} (${ter.uf})`
      : (typeof adaptTextToContext === 'function' ? adaptTextToContext(spec.role, G) : spec.role);
    const trustColor = trust >= 55 ? '#006000' : trust >= 40 ? '#8a6a00' : '#a00000';
    return `
      <button class="gab-card" data-person="${id}" type="button" title="Abrir ficha de ${escapeHtml(name)}">
        ${portraitFrame(id, mood, 72, 96, 'gab-portrait')}
        <span class="gab-name">${escapeHtml(name)}</span>
        <span class="gab-role">${escapeHtml(role)}</span>
        <span class="gab-mood">${escapeHtml(moodLabel(mood))}</span>
        <span class="gab-trust"><i style="width:${trust}%;background:${trustColor}"></i></span>
      </button>
    `;
  }).join('');
  const allies = ids.filter(id => trustFor(id, G) >= 55).length;
  const hostile = ids.filter(id => trustFor(id, G) < 40).length;
  const party = getPartyCfg(G);
  const ter = getTerritoryCfg(G);
  const roleCfg = getRoleCfg(G);
  const ministerHtml = roleCfg.paradigm === 'executive' && typeof getMinisterList === 'function' ? `
    <div class="gab-ministers">
      <h3>Conselho de Ministros</h3>
      <p class="muted" style="font-size:10px;margin:2px 0 6px">A confiança do titular move a pasta. Trocar custa R$ 0,10 bi e um pouco de paciência.</p>
      <div class="minister-grid">
        ${getMinisterList(G).map(m => `
          <div class="minister-card">
            <span class="minister-label">${iconSVG(m.icon)} <b>${escapeHtml(m.label)}</b></span>
            <small>${escapeHtml(personDisplayName(m.cast))} · confiança ${Math.round(m.trust)}</small>
            <div class="minister-controls">
              <select data-minister-select="${escapeHtml(m.id)}">
                ${CAST_ORDER.filter(id => PORTRAITS[id] && id !== G.avatar).map(id => `<option value="${escapeHtml(id)}" ${id === m.cast ? 'selected' : ''}>${escapeHtml(personDisplayName(id))}</option>`).join('')}
              </select>
              <button class="win-btn small" data-minister="${escapeHtml(m.id)}" type="button">Nomear</button>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  ` : '';
  const partySelect = G.mode === 'career' ? `
    <div class="gab-party-transfer">
      <span><b>Janela Partidária:</b> troque de partido no estado (${escapeHtml(ter.uf)})</span>
      <div class="gpt-controls">
        <select id="gab-party-select">
          ${getPartyListForTerritory(G.territoryId, G).map(p => `<option value="${p.id}" ${p.id === G.partyId ? 'selected' : ''}>${escapeHtml(p.short)} ${escapeHtml(p.number)} — ${escapeHtml(getPartySizeLabel(p))}</option>`).join('')}
        </select>
        <button class="win-btn small primary" data-gab-transfer type="button">Filiação</button>
      </div>
      <p class="party-data-note">Apuração consultada em 04/12/2026: 505 de 513 cadeiras distribuídas; oito aguardavam atualização nos arquivos consultados. <a href="https://resultados.tse.jus.br/oficial/app/index.html#/eleicao/resultados" target="_blank" rel="noopener">Consultar resultados do TSE</a></p>
    </div>
  ` : '';
  const partyCreate = `
    <section class="party-create-card">
      <h3>Criar partido para esta carreira</h3>
      <form id="party-create-form">
        <label>Nome<input name="partyName" maxlength="50" required placeholder="Nome completo"></label>
        <label>Sigla<input name="partyShort" maxlength="8" minlength="2" required placeholder="SIGLA"></label>
        <label>Cor<input name="partyColor" type="color" value="#0f766e" aria-label="Cor do partido"></label>
        <button class="win-btn small primary" type="submit">Criar e se filiar</button>
      </form>
      <small>Partido fictício da carreira: sem legenda oficial nem bancada histórica.</small>
    </section>
  `;

  return `
    <div class="gab-summary">
      <span><b>${escapeHtml(G.playerName || getGovTitle(G))}</b> · ${escapeHtml(party.short)} ${escapeHtml(party.number)} · ${escapeHtml(ter.uf)}</span>
      <span><b>${allies}</b> aliados</span>
      <span><b>${hostile}</b> hostis</span>
      <span class="muted">Clique em um retrato para ver a ficha funcional.</span>
    </div>
    ${partySelect}
    ${partyCreate}
    ${ministerHtml}
    <div class="gab-grid">${cards}</div>
  `;
}

function openGabinete() {
  if (!G) return;
  const existed = openWindows.has('gabinete');
  const el = openWindow('gabinete', 'Equipe — elenco e partido', gabineteContent(), { width: 720, height: 550 });
  if (!existed) {
    const body = el.querySelector('.win-body');
    body.addEventListener('click', e => {
      const minBtn = e.target.closest('[data-minister]');
      if (minBtn) {
        const mid = minBtn.dataset.minister;
        const sel = body.querySelector(`[data-minister-select="${mid}"]`);
        if (sel && setMinister(G, mid, sel.value)) {
          applyEffects(G, { caixa: -0.1 });
          refreshAll();
          updateWindow('gabinete', gabineteContent());
          playSound('ok');
          showAssessorBubble(`Pasta de ${mid} entregue a ${personDisplayName(sel.value)}. O café já estava pronto.`);
        }
        return;
      }
      const btn = e.target.closest('[data-gab-transfer]');
      if (!btn) return;
      const sel = body.querySelector('#gab-party-select');
      if (sel && transferParty(G, sel.value)) {
        refreshAll();
        updateWindow('gabinete', gabineteContent());
        playSound('ok');
        showAssessorBubble(`Filiação ao ${getPartyCfg(G).short} registrada na carreira.`);
      }
    });
    body.addEventListener('submit', e => {
      const form = e.target.closest('#party-create-form');
      if (!form) return;
      e.preventDefault();
      const fields = new FormData(form);
      const result = createCustomParty(G, fields.get('partyName'), fields.get('partyShort'), fields.get('partyColor'));
      if (!result.ok) {
        playSound('error');
        showAssessorBubble(result.msg);
        return;
      }
      saveGameToCookie(G);
      refreshAll();
      updateWindow('gabinete', gabineteContent());
      playSound('ok');
      showAssessorBubble(`Partido ${result.party.short} criado e filiação registrada nesta carreira.`);
    });
  }
  return el;
}

/* ============================================================
   DESLIGAR
   ============================================================ */

async function confirmResign() {
  if (!G || G.gameOver) return;
  const choice = await showModal({
    title: 'Desligar o Politics 27',
    body: `
      <div class="error-head">
        <div class="error-icon">!</div>
        <div class="error-body">
          <p><b>O sistema perguntou se você quer salvar o mandato.</b></p>
          <p>Não há como salvar. Nunca houve. O botão existe desde 1997 e ninguém teve coragem de removê-lo.</p>
          <p class="muted">Desligar agora encerra a partida com o final de renúncia.</p>
        </div>
      </div>
    `,
    actions: [
      { label: 'Cancelar', value: false, primary: true },
      { label: 'Desligar...', value: true, danger: true }
    ],
    error: true
  });
  if (choice) showEnding('renuncia');
}
