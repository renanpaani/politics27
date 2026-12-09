/* ============================================================
   POLITICS 27 — desktop, painel, taskbar, assessor, debug
   ============================================================ */

/* ---------- ícones ---------- */
function iconSVG(type) {
  const icons = {
    inbox: '<rect x="4" y="7" width="24" height="18" rx="4"/><path d="m5 9 11 8 11-8"/>', map: '<path d="m4 7 8-3 8 3 8-3v22l-8 3-8-3-8 3z"/><path d="M12 4v22M20 7v22"/>', projects: '<path d="M4 9h9l3 3h12v14H4z"/><path d="M4 13h24"/>', report: '<path d="M5 27V5h22v22z"/><path d="M10 22v-6m6 6V10m6 12v-9"/>', journal: '<rect x="4" y="5" width="24" height="22" rx="3"/><path d="M9 10h14M9 15h5m4 0h5M9 20h14"/>', help: '<circle cx="16" cy="16" r="12"/><path d="M12.5 12a3.6 3.6 0 1 1 6.1 2.6c-1.7 1.5-2.6 2-2.6 4m0 4h.01"/>', newnote: '<path d="M7 4h13l5 5v19H7z"/><path d="M20 4v6h5M11 16h10m-10 5h8"/>', trash: '<path d="M5 8h22M12 8V5h8v3m-12 0 1 19h14l1-19M13 13v9m6-9v9"/>', power: '<path d="M16 3v13"/><path d="M9 7.5a11 11 0 1 0 14 0"/>', computer: '<rect x="3" y="4" width="26" height="19" rx="3"/><path d="M12 28h8m-4-5v5M8 9h16"/>', calendar: '<rect x="4" y="6" width="24" height="22" rx="3"/><path d="M10 3v6m12-6v6M4 12h24m-17 5h3m4 0h3m-10 5h3m4 0h3"/>', chart: '<path d="M5 27V5m0 22h23"/><path d="m9 21 5-6 4 3 7-9"/>', water: '<path d="M16 3C12 10 7 15 7 20a9 9 0 0 0 18 0c0-5-5-10-9-17z"/><path d="M12 21c.5 2 2 3 4 3"/>', shield: '<path d="M16 3 27 7v8c0 7-5 12-11 15C10 27 5 22 5 15V7z"/><path d="m11 16 4 4 8-9"/>', health: '<rect x="4" y="5" width="24" height="22" rx="4"/><path d="M16 10v12m-6-6h12"/>', mountain: '<path d="m3 26 9-16 5 8 4-6 8 14z"/><path d="m9 15 3-5 3 5"/>', train: '<rect x="7" y="3" width="18" height="23" rx="5"/><path d="M10 8h12v8H10zm1 18-3 4m13-4 3 4M10 21h.01m12 0h.01"/>', anchor: '<circle cx="16" cy="6" r="3"/><path d="M16 9v17m-7-12h14M5 19a11 11 0 0 0 22 0m-22 0-3 3m3-3 3 3m19-3-3 3m3-3-3 3"/>', pipe: '<path d="M4 8v8a4 4 0 0 0 4 4h7a4 4 0 0 1 4 4v2m-15-8v-5m6 5v-5m14 16h-5m5-6h-5"/>', book: '<path d="M5 5h10a4 4 0 0 1 4 4v18a4 4 0 0 0-4-4H5z"/><path d="M27 5H19v22a4 4 0 0 1 4-4h4z"/>', ticket: '<path d="M4 8h24v5a3 3 0 0 0 0 6v5H4v-5a3 3 0 0 0 0-6z"/><path d="M17 11v2m0 3v2m0 3v1"/>', coin: '<circle cx="16" cy="16" r="12"/><path d="M20 11c-1-2-7-3-8 1-1 4 8 2 8 7s-7 5-10 2m6-13v16"/>', doc: '<path d="M7 3h12l6 6v20H7z"/><path d="M19 3v7h6M11 16h10m-10 5h10"/>', hourglass: '<path d="M7 4h18M7 28h18M9 5c0 6 2 8 7 11-5 3-7 5-7 11m14-22c0 6-2 8-7 11 5 3 7 5 7 11"/>', sound: '<path d="M4 13h5l7-6v18l-7-6H4z"/><path d="M21 12a6 6 0 0 1 0 8m3-12a11 11 0 0 1 0 16"/>', mute: '<path d="M4 13h5l7-6v18l-7-6H4z"/><path d="m22 12 7 8m0-8-7 8"/>', archive: '<path d="M4 8h24v19H4zM3 4h26v5H3z"/><path d="M12 14h8m-8 5h8"/>', gabinete: '<circle cx="12" cy="11" r="4"/><path d="M4 27v-2a8 8 0 0 1 16 0v2zm16-18a4 4 0 0 1 0 8m1 3a7 7 0 0 1 7 7"/>', people: '<circle cx="12" cy="10" r="4"/><circle cx="23" cy="12" r="3"/><path d="M3 27a9 9 0 0 1 18 0m1-5a7 7 0 0 1 7 5"/>', debate: '<path d="M4 6h16v12H9l-5 4z"/><path d="M13 12h15v12h-4l-5 4v-4h-6"/>', contract: '<path d="M7 3h12l6 6v20H7z"/><path d="M19 3v7h6m-14 5h10m-10 4h7"/><path d="m13 24 2 2 5-5"/>', bug: '<path d="M12 10a4 4 0 0 1 8 0v2a7 7 0 0 1 4 6v3a7 7 0 0 1-14 0v-3a7 7 0 0 1 4-6z"/><path d="M4 17h6m12 0h6M5 25h6m12 0h6M8 10 5 7m19 3 3-3m-11 5v11"/>', idea: '<path d="M12 21h8m-7 4h6m-3-22a9 9 0 0 0-5 16c1 1 1 2 1 2h8s0-1 1-2a9 9 0 0 0-5-16z"/>', heart: '<path d="M27 11c0 7-11 15-11 15S5 18 5 11a6 6 0 0 1 11-3 6 6 0 0 1 11 3z"/>', next: '<path d="M5 16h21m-8-8 8 8-8 8"/>'
  };
  return '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (icons[type] || icons.doc) + '</svg>';
}

/* Ícones da área de trabalho: espalhados pelo desktop inteiro, arrastáveis. */
const DESKTOP_ICON_LAYOUT_KEY = 'SI_GABINETE_ICON_LAYOUT_V2';
const DESKTOP_ICON_LABEL_KEY = 'SI_GABINETE_ICON_LABELS';
let desktopIconPositions = null;
let desktopIconLabels = {};
let desktopIconDrag = null;
let desktopIconMoved = false;

function getDesktopIcons() {
  return [
    { id: 'inbox', label: 'Mensagens', app: 'inbox' },
    { id: 'map', label: 'Mapa', app: 'map' },
    { id: 'projects', label: 'Projetos', app: 'projects' },
    { id: 'report', label: 'Relatórios', app: 'report' },
    { id: 'journal', label: 'Jornal', app: 'journal' },
    { id: 'chart', label: 'Pesquisas', app: 'polls' },
    { id: 'coin', label: 'Orçamento', app: 'budget' },
    { id: 'people', label: 'Carreira', app: 'career' },
    { id: 'gabinete', label: 'Equipe', app: 'gabinete' },
    { id: 'archive', label: 'Arquivo', app: 'archive' },
    { id: 'computer', label: 'Arquivos', app: 'computer' },
    { id: 'calendar', label: 'Agenda', app: 'calendar' },
    { id: 'bug', label: 'Reportar problema', app: 'bugs' },
    { id: 'idea', label: 'Sugestões', app: 'suggestions' },
    { id: 'newnote', label: 'Anotações', app: 'newnote' },
    { id: 'trash', label: 'Excluídos', app: 'trash' },
    { id: 'help', label: 'Ajuda', app: 'help' },
    { id: 'power', label: 'Encerrar', app: 'power' }
  ];
}

function getIconCell() {
  return { w: 110, h: 92 };
}

function desktopIconArea() {
  const layer = document.getElementById('desktop-icons');
  if (!layer) return { w: 800, h: 560 };
  const rect = layer.getBoundingClientRect();
  let w = rect.width || window.innerWidth;
  const panel = document.getElementById('panel');
  if (panel && window.innerWidth > 980) w -= panel.offsetWidth || 0;
  return { w: Math.max(120, w), h: Math.max(140, rect.height || 560) };
}

function loadDesktopIconLayout() {
  try {
    if (typeof localStorage !== 'undefined') {
      const raw = localStorage.getItem(DESKTOP_ICON_LAYOUT_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') desktopIconPositions = parsed;
      }
      const lraw = localStorage.getItem(DESKTOP_ICON_LABEL_KEY);
      if (lraw) {
        const parsed = JSON.parse(lraw);
        if (parsed && typeof parsed === 'object') desktopIconLabels = parsed;
      }
    }
  } catch (e) { /* layout padrão */ }
  if (!desktopIconPositions || typeof desktopIconPositions !== 'object') desktopIconPositions = {};
}

function saveDesktopIconLayout() {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(DESKTOP_ICON_LAYOUT_KEY, JSON.stringify(desktopIconPositions || {}));
    localStorage.setItem(DESKTOP_ICON_LABEL_KEY, JSON.stringify(desktopIconLabels || {}));
  } catch (e) { /* sem localStorage */ }
}

function computeDefaultIconLayout(apps, area, cell) {
  const n = apps.length;
  const margin = 6;
  const usableW = Math.max(cell.w, area.w - margin * 2);
  const usableH = Math.max(cell.h, area.h - margin * 2);
  const cols = Math.max(1, Math.min(n, Math.floor(usableW / cell.w)));
  const rows = Math.max(1, Math.ceil(n / cols));
  const colGap = cols > 1 ? (usableW - cell.w) / (cols - 1) : 0;
  const rowStep = rows > 1
    ? Math.min(cell.h + 8, (usableH - cell.h) / (rows - 1))
    : 0;
  const pos = {};
  apps.forEach((app, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    pos[app] = {
      x: Math.round(margin + col * colGap),
      y: Math.round(margin + row * Math.max(cell.h + 4, rowStep))
    };
  });
  return pos;
}

function iconSlotsCollide(a, b, cell) {
  return Math.abs(a.x - b.x) < cell.w * 0.75 && Math.abs(a.y - b.y) < cell.h * 0.75;
}

function iconSlotsOverlap(a, b) {
  return Math.abs(a.x - b.x) < 40 && Math.abs(a.y - b.y) < 32;
}

function findFreeIconSlot(area, cell, used) {
  for (let y = 6; y <= area.h - cell.h; y += cell.h) {
    for (let x = 6; x <= area.w - cell.w; x += cell.w) {
      const candidate = { x, y };
      if (!used.some(pos => iconSlotsCollide(candidate, pos, cell))) return candidate;
    }
  }
  return null;
}

function ensureIconLayout(apps, area, cell) {
  if (!desktopIconPositions) loadDesktopIconLayout();
  const def = computeDefaultIconLayout(apps, area, cell);
  const used = [];
  let changed = false;
  apps.forEach(app => {
    const p = desktopIconPositions[app];
    if (p && Number.isFinite(p.x) && Number.isFinite(p.y)) {
      const cx = clamp(p.x, 0, area.w - cell.w);
      const cy = clamp(p.y, 0, area.h - cell.h);
      const pos = { x: cx, y: cy };
      if (cx !== p.x || cy !== p.y) { desktopIconPositions[app] = pos; changed = true; }
      used.push(pos);
      return;
    }
  });
  apps.forEach(app => {
    const p = desktopIconPositions[app];
    if (p && Number.isFinite(p.x) && Number.isFinite(p.y)) return;
    let candidate = def[app];
    if (used.some(pos => iconSlotsCollide(candidate, pos, cell))) {
      candidate = findFreeIconSlot(area, cell, used) || candidate;
    }
    desktopIconPositions[app] = candidate;
    used.push(candidate);
    changed = true;
  });

  /* Corrige apenas sobreposições exatas (slots antigos duplicados). */
  const placed = [];
  apps.forEach(app => {
    const p = desktopIconPositions[app];
    if (!p) return;
    if (placed.some(q => iconSlotsOverlap(p, q))) {
      const free = findFreeIconSlot(area, cell, placed);
      if (free) {
        desktopIconPositions[app] = free;
        placed.push(free);
        changed = true;
        return;
      }
    }
    placed.push(p);
  });

  if (changed) saveDesktopIconLayout();
}

function setDesktopIconPosition(app, x, y) {
  if (!app) return;
  if (!desktopIconPositions) loadDesktopIconLayout();
  desktopIconPositions[app] = { x: Math.round(x), y: Math.round(y) };
  saveDesktopIconLayout();
}

function organizeDesktopIcons() {
  desktopIconPositions = {};
  saveDesktopIconLayout();
  renderDesktopIcons();
}

function renameDesktopIcon(app) {
  const def = getDesktopIcons().find(i => i.app === app);
  if (!def) return;
  const current = (desktopIconLabels && desktopIconLabels[app]) || def.label;
  const reply = window.prompt('Novo nome do atalho:', current);
  if (reply == null) return;
  const clean = reply.trim().slice(0, 24);
  if (!desktopIconLabels) desktopIconLabels = {};
  if (clean && clean !== def.label) desktopIconLabels[app] = clean;
  else delete desktopIconLabels[app];
  saveDesktopIconLayout();
  renderDesktopIcons();
}

function renderDesktopIcons() {
  const icons = getDesktopIcons();
  const unread = G ? G.inbox.filter(e => !e.resolved).length : 0;
  const trashCount = typeof noteTrash !== 'undefined' ? noteTrash.length : 0;
  const el = document.getElementById('desktop-icons');
  if (!el) return;
  const area = desktopIconArea();
  const cell = getIconCell();
  ensureIconLayout(icons.map(i => i.app), area, cell);
  const iconW = Math.max(cell.w - 8, 90);
  el.innerHTML = icons.map(i => {
    const pos = desktopIconPositions[i.app] || { x: 6, y: 6 };
    const label = ((desktopIconLabels && desktopIconLabels[i.app]) || i.label).replace(/\.exe\b/gi, '');
    return `
    <div class="desktop-icon" data-app="${i.app}" role="button" tabindex="0" aria-label="${escapeHtml(label)}" style="left:${pos.x}px;top:${pos.y}px;width:${iconW}px">
      <span class="icon-img">${iconSVG(i.id)}</span>
      <span class="icon-label" title="${escapeHtml(label)}">${escapeHtml(label)}</span>
      ${i.id === 'inbox' && unread ? `<span class="badge">${unread}</span>` : ''}
      ${i.id === 'trash' && trashCount ? `<span class="badge">${trashCount}</span>` : ''}
    </div>
  `;
  }).join('');;
}

function initDesktopIconDrag() {
  if (window._iconDragBound) return;
  window._iconDragBound = true;
  const layer = document.getElementById('desktop-icons');
  if (!layer) return;

  layer.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    const el = e.target.closest('.desktop-icon');
    if (!el) return;
    const rect = el.getBoundingClientRect();
    desktopIconMoved = false;
    desktopIconDrag = {
      el, app: el.dataset.app,
      offX: e.clientX - rect.left,
      offY: e.clientY - rect.top,
      sx: e.clientX, sy: e.clientY,
      moved: false
    };
    try { el.setPointerCapture(e.pointerId); } catch (err) { /* sem capture */ }
  });

  layer.addEventListener('pointermove', e => {
    if (!desktopIconDrag) return;
    const d = desktopIconDrag;
    if (!d.moved && Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < 4) return;
    d.moved = true;
    d.el.classList.add('dragging');
    const layerRect = layer.getBoundingClientRect();
    const area = desktopIconArea();
    const cell = getIconCell();
    const x = clamp(e.clientX - layerRect.left - d.offX, 0, area.w - cell.w);
    const y = clamp(e.clientY - layerRect.top - d.offY, 0, area.h - cell.h);
    d.el.style.left = x + 'px';
    d.el.style.top = y + 'px';
  });

  const finish = () => {
    if (!desktopIconDrag) return;
    const d = desktopIconDrag;
    d.el.classList.remove('dragging');
    desktopIconDrag = null;
    if (d.moved) {
      desktopIconMoved = true;
      setDesktopIconPosition(d.app, parseFloat(d.el.style.left) || 0, parseFloat(d.el.style.top) || 0);
      playSound('click');
    }
  };
  window.addEventListener('pointerup', finish);
  window.addEventListener('pointercancel', finish);
  window.addEventListener('resize', () => {
    clearTimeout(window._iconResizeTimer);
    window._iconResizeTimer = setTimeout(() => { if (typeof renderDesktopIcons === 'function') renderDesktopIcons(); }, 180);
  });
}

function initDesktop() {
  initPanel();
  initTaskbar();
  initAssessor();
  loadDesktopIconLayout();
  renderDesktopIcons();
  if (typeof initNotes === 'function') initNotes();
  renderPanel();
  updateTaskbar();

  initDesktopIconDrag();
  const icons = document.getElementById('desktop-icons');
  if (icons && !icons.dataset.bound) {
    icons.dataset.bound = '1';
    icons.addEventListener('click', e => {
      const icon = e.target.closest('[data-app]');
      if (!icon) return;
      if (desktopIconMoved) { desktopIconMoved = false; return; }
      openApp(icon.dataset.app);
    });
    icons.addEventListener('keydown', e => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const icon = e.target.closest('[data-app]');
      if (icon) { e.preventDefault(); openApp(icon.dataset.app); }
    });
  }
}

/* ---------- painel ---------- */
function initPanel() {
  const panel = document.getElementById('panel');
  panel.addEventListener('click', e => {
    if (e.target.closest('[data-action="end-turn"]')) endTurn();
    if (e.target.closest('[data-action="assessor"]')) openAssessor();
  });
}

function renderPanel() {
  if (!G) return;
  const panel = document.getElementById('panel');
  if (!panel) return;
  const role = getRoleCfg(G);
  const ter = getTerritoryCfg(G);
  const party = getPartyCfg(G);
  const maxH = getHouseMax(G);
  const caixaPct = clamp(((G.caixa + 6) / 16) * 100, 0, 100);
  const caixaClass = G.caixa < -2.5 ? 'bad' : G.caixa < 0 ? 'warn' : '';
  const segClass = G.seg < 30 ? 'bad' : G.seg < 50 ? 'warn' : '';
  const winT = role.winThreshold ?? 50;
  const aprClass = G.approval < (winT - 10) ? 'bad' : G.approval < winT ? 'warn' : 'blue';
  const alerjPct = clamp((G.alerj / maxH) * 100, 0, 100);
  const alerjClass = G.alerj < maxH * 0.4 ? 'bad' : G.alerj < maxH * 0.52 ? 'warn' : 'blue';
  const brasClass = G.bras < 35 ? 'bad' : G.bras < 50 ? 'warn' : 'blue';
  const deadlines = getNextDeadlines(G, 4);
  const projList = getPromiseStatus(G);
  const promisesOk = projList.filter(p => p.ok).length;
  const projNote = projList.length ? `Projetos concluídos: ${promisesOk}/${projList.length}.` : 'Projetos entram na mesa durante o mandato.';

  panel.innerHTML = `
    <div class="panel-title"><span>VISÃO GERAL · ${escapeHtml(ter.uf)}</span><span>Politics 27</span></div>
    <div class="panel-gov" data-person="${G.avatar}" role="button" tabindex="0" title="Abrir ficha funcional">
      ${portraitFrame(G.avatar, 'neutral', 42, 56)}
      <div class="pg-info">
        <b>${escapeHtml(G.playerName || getGovTitle(G))}</b>
        <span>${escapeHtml(getGovTitle(G))} · ${escapeHtml(party.short)} ${escapeHtml(party.number)}</span>
        <span class="pg-turn">${escapeHtml(ter.name)} · ${escapeHtml(getTurnLabel(G.turn, G))}</span>
      </div>
    </div>
    <div class="panel-turn"><span>${escapeHtml(getTurnLabel(G.turn, G))}</span><span>${Math.round(G.approval)}%</span></div>
    ${G.mode === 'career' && G.career ? `<div class="panel-turn"><span>Reputação política</span><b>${Math.round(G.career.reputation || 0)}/100</b></div>` : ''}

    <div class="panel-section">
      <h4>${escapeHtml(getMetricLabel(G, 'caixa'))} <span class="val">${fmtMoney(G.caixa)}</span></h4>
      <div class="bar"><div class="bar-fill ${caixaClass}" style="width:${caixaPct}%"></div></div>
      <div class="panel-note">${escapeHtml(role.metrics?.caixa?.hint || 'Receita menos despesas.')}</div>
    </div>

    <div class="panel-section">
      <h4>${escapeHtml(getMetricLabel(G, 'seg'))} <span class="val">${Math.round(G.seg)}/100</span></h4>
      <div class="bar"><div class="bar-fill ${segClass}" style="width:${G.seg}%"></div></div>
      <div class="panel-note">${escapeHtml(role.metrics?.seg?.hint || '')}</div>
    </div>

    <div class="panel-section">
      <h4>${escapeHtml(getMetricLabel(G, 'apr'))} <span class="val">${Math.round(G.approval)}%</span></h4>
      <div class="bar"><div class="bar-fill ${aprClass}" style="width:${G.approval}%"></div></div>
      <div class="panel-note">${escapeHtml(role.metrics?.apr?.hint || '')}</div>
    </div>

    <div class="panel-section">
      <h4>${escapeHtml(getMetricLabel(G, 'alerj'))} <span class="val">${Math.round(G.alerj)}/${maxH}</span></h4>
      <div class="bar"><div class="bar-fill ${alerjClass}" style="width:${alerjPct}%"></div></div>
      <div class="panel-note">${escapeHtml(role.metrics?.alerj?.hint || '')}</div>
    </div>

    <div class="panel-section">
      <h4>${escapeHtml(getMetricLabel(G, 'bras'))} <span class="val">${Math.round(G.bras)}/100</span></h4>
      <div class="bar"><div class="bar-fill ${brasClass}" style="width:${G.bras}%"></div></div>
      <div class="panel-note">${escapeHtml(role.metrics?.bras?.hint || '')}</div>
    </div>

    <div class="panel-section">
      <h4>${escapeHtml(getMetricLabel(G, 'esc'))} <span class="val">???</span></h4>
      <div class="panel-note"><b>${escapeHtml(getScandalHint(G))}</b></div>
      <div class="panel-note">${escapeHtml(projNote)}</div>
    </div>

    <div class="panel-hint" data-action="assessor" role="button" tabindex="0">
      <b>ASSISTENTE:</b> ${escapeHtml(getAssessorLine(G))}
    </div>

    <div class="panel-section">
      <h4>Próximos prazos</h4>
      <ul class="panel-deadlines">
        ${deadlines.length ? deadlines.map(d => `<li>${escapeHtml(getTurnLabel(d.t, G))} — ${escapeHtml(d.text)}</li>`).join('') : '<li>Nenhum prazo imediato.</li>'}
      </ul>
    </div>
  `;
}

/* ---------- taskbar ---------- */
function initTaskbar() {
  const tb = document.getElementById('taskbar');
  tb.innerHTML = `
    <button class="win-btn start-btn" id="start-btn" type="button">
      <span class="brand-mark">P27</span> Menu
    </button>
    <div class="task-divider"></div>
    <div class="task-buttons" id="task-buttons"></div>
    <div class="task-right">
      <span class="task-clock" id="task-clock">T1 · 2027</span>
      <button class="win-btn undo-btn hidden" id="undo-btn" type="button" title="Desfazer o último turno (Ctrl+Z)">↶</button>
      <button class="win-btn end-turn-btn" id="end-turn-btn" type="button">Encerrar turno</button>
      <button class="win-btn sound-btn" id="sound-btn" type="button" title="Ligar/desligar som">${iconSVG('sound')}</button>
      ${location.search.includes('debug=1') ? '<button class="win-btn debug-btn" id="debug-btn" type="button">DEBUG</button>' : ''}
    </div>
  `;
  document.getElementById('start-btn').addEventListener('click', e => {
    e.stopPropagation();
    toggleStartMenu();
  });
  document.getElementById('task-buttons').addEventListener('click', e => {
    const btn = e.target.closest('[data-win]');
    if (!btn) return;
    const id = btn.dataset.win;
    const w = openWindows.get(id);
    if (!w) return;
    if (w.el.classList.contains('focused')) {
      w.el.style.display = 'none';
      w.el.classList.remove('focused');
      updateTaskbar();
    } else {
      focusWindow(id);
    }
  });
  document.getElementById('end-turn-btn').addEventListener('click', endTurn);
  const undoBtn = document.getElementById('undo-btn');
  if (undoBtn) undoBtn.addEventListener('click', undoLastTurn);
  document.getElementById('sound-btn').addEventListener('click', () => {
    soundOn = !soundOn;
    document.getElementById('sound-btn').innerHTML = iconSVG(soundOn ? 'sound' : 'mute');
    if (soundOn) playSound('ok');
  });
  const debugBtn = document.getElementById('debug-btn');
  if (debugBtn) debugBtn.addEventListener('click', openDebug);

  document.addEventListener('click', e => {
    const menu = document.querySelector('.start-menu');
    if (!menu) return;
    if (e.target.closest('.start-menu') || e.target.closest('#start-btn')) return;
    menu.remove();
  });
}

function updateTaskbar() {
  if (!G) return;
  const tb = document.getElementById('task-buttons');
  if (!tb) return;
  tb.innerHTML = Array.from(openWindows.entries()).map(([id, w]) => `
    <button class="win-btn task-btn ${w.el.classList.contains('focused') ? 'active' : ''}" data-win="${id}" type="button">
      ${escapeHtml(w.title)}
    </button>
  `).join('');
  const clock = document.getElementById('task-clock');
  if (clock) {
    const label = getTurnLabel(G.turn, G);
    const parts = label.split(' · ');
    clock.textContent = `${parts[0]} · ${(parts[1] || '').split('/')[1] || ''}`;
  }
  const endBtn = document.getElementById('end-turn-btn');
  if (endBtn) endBtn.disabled = !!G.processing;
  const undoBtn = document.getElementById('undo-btn');
  if (undoBtn) {
    const canUndo = !!window._undoSnapshot && getDifficultyCfg(G).undo && !G.processing;
    undoBtn.classList.toggle('hidden', !canUndo);
  }
  const soundBtn = document.getElementById('sound-btn');
  if (soundBtn) soundBtn.innerHTML = iconSVG(soundOn ? 'sound' : 'mute');
}

/* Plantão removido: a taskbar não exibe mais manchetes girando. */

function toggleStartMenu() {
  const existing = document.querySelector('.start-menu');
  if (existing) { existing.remove(); return; }
  const menu = document.createElement('div');
  menu.className = 'start-menu';
  menu.innerHTML = `
    <div class="sm-side">POLITICS 27</div>
    <div class="sm-items">
      <button data-app="inbox" type="button"><span class="sm-icon">${iconSVG('inbox')}</span> Mensagens</button>
      <button data-app="map" type="button"><span class="sm-icon">${iconSVG('map')}</span> Mapa</button>
      <button data-app="projects" type="button"><span class="sm-icon">${iconSVG('projects')}</span> Projetos</button>
      <button data-app="report" type="button"><span class="sm-icon">${iconSVG('report')}</span> Relatórios</button>
      <button data-app="journal" type="button"><span class="sm-icon">${iconSVG('journal')}</span> Jornal</button>
      <button data-app="polls" type="button"><span class="sm-icon">${iconSVG('chart')}</span> Pesquisas</button>
      <button data-app="budget" type="button"><span class="sm-icon">${iconSVG('coin')}</span> Orçamento</button>
      <button data-app="career" type="button"><span class="sm-icon">${iconSVG('people')}</span> Carreira</button>
      <button data-app="gabinete" type="button"><span class="sm-icon">${iconSVG('gabinete')}</span> Equipe</button>
      <button data-app="archive" type="button"><span class="sm-icon">${iconSVG('archive')}</span> Arquivo</button>
      <button data-app="computer" type="button"><span class="sm-icon">${iconSVG('computer')}</span> Arquivos</button>
      <button data-app="calendar" type="button"><span class="sm-icon">${iconSVG('calendar')}</span> Agenda</button>
      <button data-app="bugs" type="button"><span class="sm-icon">${iconSVG('bug')}</span> Reportar problema</button>
      <button data-app="suggestions" type="button"><span class="sm-icon">${iconSVG('idea')}</span> Sugestões</button>
      <button data-app="newnote" type="button"><span class="sm-icon">${iconSVG('newnote')}</span> Anotações</button>
      <button data-app="trash" type="button"><span class="sm-icon">${iconSVG('trash')}</span> Itens excluídos${typeof noteTrash !== 'undefined' && noteTrash.length ? ` (${noteTrash.length})` : ''}</button>
      <button data-app="help" type="button"><span class="sm-icon">${iconSVG('help')}</span> Ajuda</button>
      <div class="sm-sep"></div>
      <button data-action="end-turn" type="button"><span class="sm-icon">${iconSVG('next')}</span> Encerrar turno</button>
      <button data-action="resign" type="button"><span class="sm-icon">${iconSVG('power')}</span> Sair</button>
    </div>
  `;
  document.getElementById('desktop').appendChild(menu);
  menu.addEventListener('click', e => {
    const btn = e.target.closest('button');
    if (!btn) return;
    menu.remove();
    if (btn.dataset.app) openApp(btn.dataset.app);
    if (btn.dataset.action === 'end-turn') endTurn();
    if (btn.dataset.action === 'resign') confirmResign();
  });
}

/* ---------- assessor ---------- */
function assessorSVG() {
  return `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs><linearGradient id="assistant-gradient" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#2dd4bf"/><stop offset="1" stop-color="#0f766e"/></linearGradient></defs>
    <rect x="5" y="5" width="54" height="54" rx="19" fill="url(#assistant-gradient)"/>
    <path d="M32 12v6m-8-6h16" stroke="#d1fae5" stroke-width="2.5" stroke-linecap="round"/>
    <rect x="14" y="20" width="36" height="29" rx="11" fill="#f8fffe"/>
    <circle cx="25" cy="33" r="3" fill="#0f766e" class="eye"/><circle cx="39" cy="33" r="3" fill="#0f766e" class="eye"/>
    <path d="M25 41c4 4 10 4 14 0" fill="none" stroke="#0f766e" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="11" cy="29" r="2" fill="#99f6e4"/><circle cx="53" cy="39" r="2" fill="#99f6e4"/>
  </svg>`;
}
function initAssessor() {
  const el = document.getElementById('assessor');
  el.innerHTML = assessorSVG();
  el.addEventListener('click', openAssessor);
  el.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openAssessor(); }
  });
}

function showAssessorBubble(text) {
  const old = document.querySelector('.assessor-bubble');
  if (old) old.remove();
  const bubble = document.createElement('div');
  bubble.className = 'assessor-bubble';
  bubble.innerHTML = `<button class="close-bubble" type="button" aria-label="Fechar">×</button>${escapeHtml(text)}`;
  bubble.querySelector('.close-bubble').addEventListener('click', () => bubble.remove());
  document.getElementById('desktop').appendChild(bubble);
  setTimeout(() => { if (bubble.parentNode) bubble.remove(); }, 9000);
}

function openAssessor() {
  if (!G) return;
  const risk = getRisk(G);
  const deadlines = getNextDeadlines(G, 2);
  const body = `
    <div class="result-box">
      <b>Maior risco:</b> ${escapeHtml(risk.txt)}<br><br>
      <b>Próximo prazo:</b> ${deadlines.length ? deadlines.map(d => `${getTurnLabel(d.t, G)} — ${escapeHtml(d.text)}`).join('<br>') : 'Nenhum prazo imediato.'}<br><br>
      <b>Escândalo:</b> ${escapeHtml(getScandalHint(G))}<br><br>
      <b>Dica:</b> ${escapeHtml(getAssessorLine(G))}
    </div>
    <p class="muted">"Eu anoto tudo. Alguém precisa fazer isso."</p>
  `;
  showModal({
    title: 'Assistente — dicas',
    body,
    actions: [
      { label: 'Abrir mapa', value: 'map' },
      { label: 'Projetos', value: 'projects' },
      { label: 'Fechar', value: null, primary: true }
    ],
    className: 'narrow'
  }).then(v => {
    if (v === 'map') openMap();
    if (v === 'projects') openProjects();
  });
}

/* ---------- debug ---------- */
function openDebug() {
  if (!G) return;
  const activeRec = getActiveRecurring(G);
  const recMonthly = getRecurringMonthlyTotal(G);
  const backdrop = createModal({
    title: 'DEBUG — não abra na frente do eleitor',
    body: `
      <div class="debug-readout" id="debug-readout">turno=${G.turn} (${getTurnLabel(G.turn, G)}) caixa=${G.caixa.toFixed(1)} seg=${G.seg} alerj=${G.alerj} bras=${G.bras} esc=${G.esc} apr=${G.approval.toFixed(1)}<br>recorrente=${fmtMonthly(recMonthly)} (${activeRec.length} ativos) · crises=${(G.crisesUsed || []).length}/5 · eventos=${(G.eventsUsed || []).length}/4 · projetos=${(G.activeProjects || []).length}<br>semente=${G.seed} · e-mails=${Object.entries(G.emailPicks || {}).filter(([k]) => k.startsWith(G.turn + ':')).map(([k, v]) => k.split(':')[1] + '=' + v).join(', ') || '(nenhum)'}</div>
      <div class="debug-grid">
        <button class="win-btn" data-debug="reveal" type="button">Revelar escândalo</button>
        <button class="win-btn" data-debug="risk" type="button">Revelar riscos</button>
        <button class="win-btn" data-debug="recurring" type="button">Ver recorrentes</button>
        <button class="win-btn" data-debug="crisis" type="button">Forçar crise</button>
        <button class="win-btn" data-debug="ev_good" type="button">Evento bom</button>
        <button class="win-btn" data-debug="ev_bad" type="button">Evento ruim</button>
        <button class="win-btn" data-debug="cash" type="button">Caixa +5</button>
        <button class="win-btn" data-debug="approval" type="button">Aprovação 55</button>
        <button class="win-btn" data-debug="turn" type="button">Turno +1</button>
        <button class="win-btn" data-debug="election" type="button">Ir para eleição</button>
      </div>
    `,
    actions: [{ label: 'Fechar', value: null, primary: true }],
    className: 'narrow'
  });
  backdrop.querySelectorAll('[data-debug]').forEach(btn => {
    btn.addEventListener('click', () => {
      const action = btn.dataset.debug;
      const readout = backdrop.querySelector('#debug-readout');
      if (action === 'reveal') {
        readout.textContent = `ESCÂNDALO REVELADO: ${G.esc}/100 — ${getScandalHint(G)}`;
      } else if (action === 'risk') {
        readout.innerHTML = RISK_AREAS.map(a => `${RISK_LABELS[a]}=${Math.round(G.risk[a] || 0)} (${riskLevel(G.risk[a] || 0)})`).join(' · ');
      } else if (action === 'recurring') {
        const list = getActiveRecurring(G);
        readout.textContent = list.length ? list.map(r => `${r.label}: ${fmtMonthly(r.monthly)}`).join(' | ') : 'Nenhum compromisso mensal ativo.';
      } else if (action === 'crisis') {
        closeModal(backdrop);
        const c = drawCrisis(G);
        if (c) showCrisis(c); else showResult('Nenhuma crise elegível neste turno.', []);
      } else if (action === 'ev_good' || action === 'ev_bad') {
        closeModal(backdrop);
        const kind = action === 'ev_good' ? 'good' : 'bad';
        const used = G.eventsUsed || [];
        const pool = typeof URGENT_EVENTS !== 'undefined' ? URGENT_EVENTS.filter(ev => ev.kind === kind && !used.includes(ev.id)) : [];
        if (pool.length) {
          const ev = pool[0];
          G.eventsUsed.push(ev.id);
          G.eventCount = G.eventsUsed.length;
          G.eventPending = ev;
          showUrgentEvent(ev);
        } else {
          showResult('Nenhum evento disponível desse tipo.', []);
        }
      } else if (action === 'cash') {
        G.caixa += 5;
        refreshAll();
        readout.textContent = `caixa=${G.caixa.toFixed(1)}`;
      } else if (action === 'approval') {
        REGION_KEYS.forEach(k => G.apr[k] = 55);
        recomputeApproval(G);
        refreshAll();
        readout.textContent = `apr=${G.approval.toFixed(1)}`;
      } else if (action === 'turn') {
        closeModal(backdrop);
        G.turn = Math.min(15, G.turn + 1);
        startTurn();
      } else if (action === 'election') {
        closeModal(backdrop);
        startElection();
      }
    });
  });
}
