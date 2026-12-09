/* ============================================================
   POLITICS 27 — núcleo da interface
   Boot, login, setup (cargo/estado/carreira), identidade/partido,
   promessas, janelas redimensionáveis, modais com scale-in/out, som.
   ============================================================ */

let G = null;
let selectedPromises = [];
let selectedMode = 'career';
let selectedRole = 'dep_federal';
let selectedTerritory = 'rj';
let selectedParty = 'pl';
let selectedDifficulty = 'facil';
let playerName = '';
let playerAvatar = 'gov1';
let openWindows = new Map();
let zTop = 20;
let soundOn = true;
let audioCtx = null;
let booted = false;
let bootTimer = null;
let seedParam = null;

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/* Registro de apps: novas janelas se registram sem mexer no switch central. */
const APP_REGISTRY = new Map();
function registerApp(id, opener) {
  if (id && typeof opener === 'function') APP_REGISTRY.set(id, opener);
}

/* Sparkline simples em SVG, usado por pesquisas, raio-x e relatórios. */
function sparklineSVG(values, opts = {}) {
  const w = opts.width || 180;
  const h = opts.height || 36;
  const pad = opts.pad != null ? opts.pad : 3;
  const color = opts.color || '#2a6fb0';
  const fill = opts.fill || 'none';
  const nums = (values || []).map(v => Number(v)).filter(v => Number.isFinite(v));
  if (nums.length < 2) {
    return `<svg class="sparkline" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="sem dados"><line x1="${pad}" y1="${h / 2}" x2="${w - pad}" y2="${h / 2}" stroke="#999" stroke-dasharray="3 3"/></svg>`;
  }
  const min = opts.min != null ? opts.min : Math.min(...nums);
  const max = opts.max != null ? opts.max : Math.max(...nums);
  const span = (max - min) || 1;
  const stepX = (w - pad * 2) / (nums.length - 1);
  const pts = nums.map((v, i) => {
    const x = pad + i * stepX;
    const y = h - pad - ((v - min) / span) * (h - pad * 2);
    return [x, y];
  });
  const line = pts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
  const area = `M ${pts[0][0].toFixed(1)},${h - pad} L ${line.replace(/ /g, ' L ')} L ${pts[pts.length - 1][0].toFixed(1)},${h - pad} Z`;
  return `<svg class="sparkline" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="série de ${nums.length} pontos">
    ${fill !== 'none' ? `<path d="${area}" fill="${fill}" stroke="none"/>` : ''}
    <polyline points="${line}" fill="none" stroke="${color}" stroke-width="${opts.strokeWidth || 1.5}"/>
    <circle cx="${pts[pts.length - 1][0].toFixed(1)}" cy="${pts[pts.length - 1][1].toFixed(1)}" r="2" fill="${color}"/>
  </svg>`;
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

function delay(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }

function showScreen(id) {
  ['boot-screen', 'login-screen', 'setup-screen', 'identity-screen', 'ending-screen'].forEach(s => {
    const el = document.getElementById(s);
    if (el) el.classList.toggle('hidden', s !== id);
  });
  const desktop = document.getElementById('desktop');
  if (desktop) desktop.classList.toggle('hidden', id !== 'desktop');
}

/* ---------- som ---------- */
function ensureAudio() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
}
function playSound(type = 'click') {
  if (!soundOn) return;
  try {
    ensureAudio();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;

    if (type === 'rain') {
      /* ruído branco curto com filtro — chuva na crise */
      const dur = 0.9;
      const buf = audioCtx.createBuffer(1, Math.floor(audioCtx.sampleRate * dur), audioCtx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
      const src = audioCtx.createBufferSource();
      src.buffer = buf;
      const filt = audioCtx.createBiquadFilter();
      filt.type = 'lowpass';
      filt.frequency.value = 900;
      const g = audioCtx.createGain();
      g.gain.setValueAtTime(0.03, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + dur);
      src.connect(filt); filt.connect(g); g.connect(audioCtx.destination);
      src.start(now); src.stop(now + dur);
      return;
    }

    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.connect(g); g.connect(audioCtx.destination);

    if (type === 'error') {
      o.type = 'sawtooth'; o.frequency.value = 110;
      g.gain.setValueAtTime(0.07, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      o.start(now); o.stop(now + 0.28);
    } else if (type === 'ok') {
      o.type = 'sine'; o.frequency.value = 880;
      g.gain.setValueAtTime(0.045, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
      o.start(now); o.stop(now + 0.11);
    } else if (type === 'clack') {
      o.type = 'square'; o.frequency.value = 190;
      g.gain.setValueAtTime(0.02, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.025);
      o.start(now); o.stop(now + 0.025);
    } else if (type === 'disk') {
      /* disquete: dois cliques graves, como ao salvar */
      o.type = 'triangle'; o.frequency.setValueAtTime(640, now);
      o.frequency.setValueAtTime(380, now + 0.07);
      g.gain.setValueAtTime(0.05, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      o.start(now); o.stop(now + 0.16);
    } else if (type === 'modem') {
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(320, now);
      o.frequency.exponentialRampToValueAtTime(1200, now + 0.35);
      g.gain.setValueAtTime(0.035, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
      o.start(now); o.stop(now + 0.4);
    } else {
      o.type = 'square'; o.frequency.value = 440;
      g.gain.setValueAtTime(0.025, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
      o.start(now); o.stop(now + 0.04);
    }
  } catch (e) { /* sem áudio */ }
}

/* ---------- modais com animação scale-in / scale-out ---------- */
function createModal({ title, body, actions = [], className = '', error = false, onClose = null }) {
  const layer = document.getElementById('modal-layer');
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  const modal = document.createElement('div');
  modal.className = 'modal ' + className + (error ? ' error-dialog' : '');
  modal.innerHTML = `
    <div class="modal-title">
      <span>${title}</span>
      <button class="win-close" data-modal-close>×</button>
    </div>
    <div class="modal-body">${body}</div>
    ${actions.length ? '<div class="modal-actions"></div>' : ''}
  `;
  const actionsEl = modal.querySelector('.modal-actions');
  if (actionsEl) actions.forEach(a => {
    const btn = document.createElement('button');
    btn.className = 'win-btn ' + (a.primary ? 'primary' : '') + (a.danger ? ' danger' : '');
    btn.textContent = a.label;
    btn.addEventListener('click', () => {
      closeModal(backdrop);
      if (a.onClick) a.onClick();
    });
    actionsEl.appendChild(btn);
  });
  modal.querySelector('[data-modal-close]').addEventListener('click', () => {
    closeModal(backdrop);
    if (onClose) onClose();
  });
  backdrop.appendChild(modal);
  layer.appendChild(backdrop);
  const first = modal.querySelector('.modal-actions button');
  if (first) setTimeout(() => first.focus(), 30);
  return backdrop;
}

function closeModal(backdrop) {
  if (!backdrop || !backdrop.parentNode || backdrop.dataset.closing) return;
  backdrop.dataset.closing = '1';
  backdrop.classList.add('closing');
  setTimeout(() => {
    if (backdrop.parentNode) backdrop.parentNode.removeChild(backdrop);
  }, 150);
}

function showModal({ title, body, actions = [], className = '', error = false }) {
  return new Promise(resolve => {
    createModal({
      title, body, className, error,
      actions: actions.map(a => ({ ...a, onClick: () => resolve(a.value) })),
      onClose: () => resolve(null)
    });
  });
}

function showResult(text, deltas = []) {
  playSound('ok');
  return showModal({
    title: 'Resposta registrada',
    body: `
      <div class="result-box">
        ${escapeHtml(text).replace(/\n/g, '<br>')}
        ${deltas.length ? `<div class="delta">${deltas.map(escapeHtml).join(' · ')}</div>` : ''}
      </div>
      <p class="muted">O Assessor anotou e salvou no cookie.</p>
    `,
    actions: [{ label: 'OK', value: true, primary: true }],
    className: 'narrow'
  });
}

/* ---------- atalhos de teclado e menu de contexto ---------- */
function isTypingTarget(el) {
  if (!el) return false;
  const tag = (el.tagName || '').toLowerCase();
  return tag === 'input' || tag === 'textarea' || tag === 'select' || el.isContentEditable;
}

function cloneGameForUndo(s) {
  const out = {};
  Object.keys(s).forEach(k => {
    const v = s[k];
    if (typeof v === 'function') return;
    try { out[k] = JSON.parse(JSON.stringify(v)); } catch (e) { out[k] = v; }
  });
  return out;
}

function undoLastTurn() {
  if (!G || G.processing) return;
  if (!getDifficultyCfg(G).undo) {
    playSound('error');
    showResult('No modo 1997 não existe Ctrl+Z. A história é definitiva.', []);
    return;
  }
  if (!window._undoSnapshot) {
    playSound('error');
    showResult('Não há turno para desfazer. Jogue um turno primeiro.', []);
    return;
  }
  const snap = window._undoSnapshot;
  window._undoSnapshot = null;
  G = snap;
  if (typeof mulberry32 === 'function') G.rand = mulberry32(G.seed);
  document.querySelectorAll('#modal-layer .modal-backdrop').forEach(el => el.remove());
  refreshAll();
  if (typeof updateTaskbar === 'function') updateTaskbar();
  playSound('disk');
  showResult('Último turno desfeito. O Assessor fingiu que não viu.', []);
}

function getActiveModal() {
  const list = document.querySelectorAll('#modal-layer .modal-backdrop:not([data-closing])');
  return list.length ? list[list.length - 1] : null;
}

function initShortcuts() {
  if (window._shortcutsBound) return;
  window._shortcutsBound = true;
  document.addEventListener('keydown', e => {
    if (isTypingTarget(e.target)) return;
    if ((e.ctrlKey || e.metaKey) && String(e.key).toLowerCase() === 'z') {
      e.preventDefault();
      undoLastTurn();
      return;
    }
    const modal = getActiveModal();
    if (e.key === 'Escape') {
      if (modal) { e.preventDefault(); closeModal(modal); }
      return;
    }
    if (e.key === 'Enter') {
      if (modal) {
        const btns = modal.querySelectorAll('.modal-actions button');
        if (btns.length) {
          e.preventDefault();
          const primary = modal.querySelector('.modal-actions button.primary');
          (primary || btns[btns.length - 1]).click();
        }
        return;
      }
      const desktop = document.getElementById('desktop');
      const endBtn = document.getElementById('end-turn-btn');
      if (desktop && !desktop.classList.contains('hidden') && endBtn && !endBtn.disabled && G && !G.processing) {
        e.preventDefault();
        endBtn.click();
      }
      return;
    }
    if (modal && /^[1-9]$/.test(e.key)) {
      const btns = modal.querySelectorAll('.modal-actions button');
      const idx = Number(e.key) - 1;
      if (btns[idx]) { e.preventDefault(); btns[idx].click(); }
    }
  });
}

function showContextMenu(x, y, target) {
  const old = document.querySelector('.ctx-menu');
  if (old) old.remove();
  const items = [];
  const isDesktopBg = target.id === 'desktop' || target.classList.contains('desktop-icons') || target.classList.contains('windows-layer');
  if (target.classList.contains('desktop-icon')) {
    const app = target.dataset.app;
    items.push({ label: 'Abrir', action: () => openApp(app) });
    items.push({ label: 'Renomear atalho', action: () => renameDesktopIcon(app) });
    items.push({ label: 'Organizar ícones automaticamente', action: () => organizeDesktopIcons() });
    items.push({ label: 'Propriedades', action: () => showResult('Atalho do Politics 27. Este item não pode ser desinstalado — o Assessor cuida disso.', []) });
  } else if (isDesktopBg) {
    items.push({ label: 'Organizar ícones automaticamente', action: () => organizeDesktopIcons() });
    items.push({ label: 'Novo post-it', action: () => createNote('') });
  } else if (target.classList.contains('postit')) {
    items.push({ label: 'Trocar a cor', action: () => { const b = target.querySelector('[data-note-color]'); if (b) b.click(); } });
    items.push({ label: 'Jogar na Lixeira', action: () => { const b = target.querySelector('[data-note-del]'); if (b) b.click(); } });
  } else if (target.classList.contains('win-window')) {
    const id = target.id.replace(/^win-/, '');
    items.push({ label: 'Minimizar', action: () => minimizeWindow(id) });
    items.push({ label: 'Maximizar / restaurar', action: () => toggleMaximizeWindow(id) });
    items.push({ label: 'Fechar', action: () => closeWindow(id) });
  }
  if (!items.length) return;
  const menu = document.createElement('div');
  menu.className = 'ctx-menu';
  menu.innerHTML = items.map((it, i) =>
    `<button class="ctx-item" data-idx="${i}" type="button" ${it.disabled ? 'disabled' : ''}>${escapeHtml(it.label)}</button>`
  ).join('');
  document.body.appendChild(menu);
  menu.style.left = Math.max(4, Math.min(x, window.innerWidth - 190)) + 'px';
  menu.style.top = Math.max(4, Math.min(y, window.innerHeight - menu.offsetHeight - 8)) + 'px';
  menu.querySelectorAll('[data-idx]').forEach(btn => {
    btn.addEventListener('click', () => {
      const it = items[Number(btn.dataset.idx)];
      menu.remove();
      if (it && it.action) it.action();
    });
  });
}

function initContextMenu() {
  if (window._ctxBound) return;
  window._ctxBound = true;
  document.addEventListener('contextmenu', e => {
    const target = e.target.closest('.desktop-icon, .win-window, .postit');
    if (target) {
      e.preventDefault();
      showContextMenu(e.clientX, e.clientY, target);
      return;
    }
    const desktop = document.getElementById('desktop');
    if (desktop && !desktop.classList.contains('hidden')) {
      const insideOverlay = e.target.closest('.panel, .taskbar, .assessor, .assessor-bubble, .start-menu, .modal-layer, .screensaver');
      if (insideOverlay) return;
      e.preventDefault();
      showContextMenu(e.clientX, e.clientY, e.target.id === 'desktop' ? e.target : document.getElementById('desktop-icons'));
    }
  });
  document.addEventListener('click', e => {
    if (e.target.closest('.ctx-menu')) return;
    const m = document.querySelector('.ctx-menu');
    if (m) m.remove();
  });
}

/* ---------- protetor de tela ---------- */
let screensaverTimer = null;
let screensaverRAF = null;

function startScreensaver() {
  if (!G) return;
  let ov = document.getElementById('screensaver');
  if (!ov) {
    ov = document.createElement('div');
    ov.id = 'screensaver';
    ov.className = 'screensaver hidden';
    ov.innerHTML = `
      <div class="screensaver-logo" id="screensaver-logo">
        <div class="screensaver-bar"><span>POLITICS 27</span><span>PAUSA</span></div>
        <div class="screensaver-face">
          <span class="ss-g">POLITICS</span><span class="ss-97">27</span>
          <small>Seu próximo mandato começa aqui</small>
        </div>
      </div>
      <div class="screensaver-hint">Clique ou pressione qualquer tecla para continuar</div>
    `;
    document.body.appendChild(ov);
  }
  ov.classList.remove('hidden');
  const logo = ov.querySelector('#screensaver-logo');
  let x = 60, y = 60, dx = 1.4, dy = 1.1;
  cancelAnimationFrame(screensaverRAF);
  const step = () => {
    if (ov.classList.contains('hidden')) return;
    const maxX = Math.max(4, ov.clientWidth - logo.offsetWidth - 8);
    const maxY = Math.max(4, ov.clientHeight - logo.offsetHeight - 8);
    x += dx; y += dy;
    if (x < 4 || x > maxX) { dx *= -1; x = Math.max(4, Math.min(maxX, x)); }
    if (y < 4 || y > maxY) { dy *= -1; y = Math.max(4, Math.min(maxY, y)); }
    logo.style.transform = `translate(${x}px, ${y}px)`;
    screensaverRAF = requestAnimationFrame(step);
  };
  step();
}

function stopScreensaver() {
  const ov = document.getElementById('screensaver');
  if (!ov || ov.classList.contains('hidden')) return false;
  ov.classList.add('hidden');
  cancelAnimationFrame(screensaverRAF);
  return true;
}

function resetScreensaver() {
  if (screensaverTimer) clearTimeout(screensaverTimer);
  screensaverTimer = null;
  const desktop = document.getElementById('desktop');
  if (!G || !desktop || desktop.classList.contains('hidden')) return;
  screensaverTimer = setTimeout(startScreensaver, 120000);
}

function initScreensaver() {
  if (window._screensaverBound) return;
  window._screensaverBound = true;
  ['mousemove', 'mousedown', 'keydown', 'touchstart'].forEach(evt => {
    document.addEventListener(evt, () => {
      if (stopScreensaver()) return;
      resetScreensaver();
    }, { passive: true });
  });
}

function showProcessing() {
  return new Promise(resolve => {
    const hourglass = typeof iconSVG === 'function' ? iconSVG('hourglass') : '';
    const backdrop = createModal({
      title: 'Politics 27',
      body: `
        <div class="processing">
          <div class="hourglass">${hourglass}</div>
          <p><b>Processando o período...</b></p>
          <div class="bar"><div class="bar-fill" style="width:0%"></div></div>
          <p class="muted">Calculando a conta. Ela raramente fecha.</p>
        </div>
      `
    });
    const fill = backdrop.querySelector('.bar-fill');
    let p = 0;
    const iv = setInterval(() => {
      p += 8 + Math.random() * 14;
      if (p > 100) p = 100;
      fill.style.width = p + '%';
      if (p >= 100) {
        clearInterval(iv);
        setTimeout(() => { closeModal(backdrop); resolve(); }, 280);
      }
    }, 110);
  });
}

/* ---------- janelas móveis, redimensionáveis e animadas ---------- */
function centerWindowInCabinet(el, prefWidth, prefHeight) {
  const layer = document.getElementById('windows-layer');
  if (!layer || !el) return;
  const layerRect = layer.getBoundingClientRect();
  const layerW = layer.clientWidth || 800;
  const layerH = layer.clientHeight || 560;
  const width = Math.min(prefWidth || 540, Math.max(280, layerW - 16));
  const height = Math.min(prefHeight || 470, Math.max(220, layerH - 16));
  const panel = document.getElementById('panel');
  let left;
  if (window.innerWidth > 980 && panel) {
    const cabinetW = Math.max(layerW, window.innerWidth - (panel.offsetWidth || 0));
    const rawLeft = Math.round((cabinetW - width) / 2) - Math.round(layerRect.left);
    const minLeft = Math.min(8, -Math.round(layerRect.left) + 8);
    const maxLeft = Math.max(minLeft, layerW - width - 8);
    left = clamp(rawLeft, minLeft, maxLeft);
  } else {
    left = Math.max(8, Math.round((layerW - width) / 2));
  }
  const top = Math.max(8, Math.round((layerH - height) / 2));
  el.style.width = width + 'px';
  el.style.height = height + 'px';
  el.style.left = left + 'px';
  el.style.top = top + 'px';
}

function openWindow(id, title, content, opts = {}) {
  if (openWindows.has(id)) {
    const existing = openWindows.get(id);
    existing.el.classList.remove('closing');
    if (opts.noScroll) existing.el.classList.add('no-scroll');
    if (opts.centered !== undefined) existing.centered = !!opts.centered;
    if (opts.width) existing.prefWidth = opts.width;
    if (opts.height) existing.prefHeight = opts.height;
    updateWindow(id, content);
    focusWindow(id);
    if (existing.centered && !existing.el.classList.contains('maximized')) {
      centerWindowInCabinet(existing.el, existing.prefWidth, existing.prefHeight);
    }
    tileWindows();
    return existing.el;
  }
  const layer = document.getElementById('windows-layer');
  const layerW = layer.clientWidth || 800;
  const layerH = layer.clientHeight || 560;
  const width = Math.min(opts.width || 620, Math.max(290, layerW - 16));
  const height = Math.min(opts.height || 480, Math.max(220, layerH - 16));
  const full = opts.full || false;
  const centered = !!opts.centered;
  const tiled = !!opts.noScroll;
  const n = openWindows.size;
  const left = full || tiled ? 8 : Math.min(8 + (n % 4) * 24, Math.max(8, layerW - width - 8));
  const top = full || tiled ? 8 : Math.min(8 + (n % 4) * 24, Math.max(8, layerH - height - 8));
  const el = document.createElement('div');
  el.className = 'win-window win-opening' + (opts.noScroll ? ' no-scroll' : '');
  el.id = 'win-' + id;
  el.style.width = full ? (layerW - 16) + 'px' : width + 'px';
  el.style.height = full ? (layerH - 16) + 'px' : height + 'px';
  el.style.left = left + 'px';
  el.style.top = top + 'px';
  el.innerHTML = `
    <div class="win-title">
      <span class="win-title-text">${title}</span>
      <span class="win-title-btns">
        <button class="win-ctrl win-min" data-min="${id}" type="button" title="Minimizar" aria-label="Minimizar"><span class="ctrl-ico min"></span></button>
        <button class="win-ctrl win-max" data-max="${id}" type="button" title="Maximizar / restaurar" aria-label="Maximizar ou restaurar"><span class="ctrl-ico max"></span></button>
        <button class="win-close" data-close="${id}" type="button" title="Fechar" aria-label="Fechar"><span class="ctrl-ico close">×</span></button>
      </span>
    </div>
    <div class="win-body">${content}</div>
    <div class="win-resize-handle" title="Arraste para redimensionar"></div>
  `;
  layer.appendChild(el);
  if (centered && !full) centerWindowInCabinet(el, opts.width || width, opts.height || height);
  setTimeout(() => el.classList.remove('win-opening'), 180);
  makeDraggable(el);
  makeResizable(el);
  el.addEventListener('mousedown', () => focusWindow(id));
  el.querySelector('[data-close]').addEventListener('click', e => {
    e.stopPropagation();
    closeWindow(id);
  });
  el.querySelector('[data-min]').addEventListener('click', e => {
    e.stopPropagation();
    minimizeWindow(id);
  });
  el.querySelector('[data-max]').addEventListener('click', e => {
    e.stopPropagation();
    toggleMaximizeWindow(id);
  });
  openWindows.set(id, {
    el,
    title,
    full: !!full,
    noScroll: !!opts.noScroll,
    centered,
    prefWidth: opts.width || width,
    prefHeight: opts.height || height
  });
  focusWindow(id);
  tileWindows();
  updateTaskbar();
  return el;
}

/* Auto-organização: apps compactos lado a lado em grade, sem rolagem interna.
   Apps de conteúdo (Correio, Projetos, Relatório...) seguem em cascata normal. */
function tileWindows() {
  const layer = document.getElementById('windows-layer');
  if (!layer) return;
  const layerW = layer.clientWidth || 800;
  const layerH = layer.clientHeight || 560;
  const allNormal = Array.from(openWindows.entries())
    .filter(([, w]) => !w.full && !w.el.classList.contains('maximized') && !w.el.classList.contains('focused-full'));
  if (layerW < 700) {
    /* Mobile: uma janela por vez, ocupando a camada (ou centralizada se for janela compacta). */
    allNormal.forEach(([, win]) => {
      if (win.centered) {
        centerWindowInCabinet(win.el, win.prefWidth, win.prefHeight);
        return;
      }
      win.el.style.width = (layerW - 16) + 'px';
      win.el.style.height = (layerH - 16) + 'px';
      win.el.style.left = '8px';
      win.el.style.top = '8px';
    });
    return;
  }
  const entries = allNormal.filter(([, w]) => !w.centered);
  if (!entries.length) return;
  const n = entries.length;
  const gap = 8;
  let cols, rows;
  if (n <= 2) { cols = n; rows = 1; }
  else if (n <= 4) { cols = 2; rows = 2; }
  else if (n <= 6) { cols = 2; rows = Math.ceil(n / 2); }
  else { cols = 3; rows = Math.ceil(n / 3); }
  const cellW = Math.floor((layerW - 16 - gap * (cols - 1)) / cols);
  const cellH = Math.floor((layerH - 16 - gap * (rows - 1)) / rows);
  const w = Math.max(340, Math.min(cellW, 640));
  const h = Math.max(300, cellH);
  entries.forEach(([id, win], i) => {
    const c = i % cols;
    const r = Math.floor(i / cols);
    win.el.style.width = w + 'px';
    win.el.style.height = h + 'px';
    win.el.style.left = (8 + c * (w + gap)) + 'px';
    win.el.style.top = (8 + r * (h + gap)) + 'px';
  });
}

function updateWindow(id, content) {
  const w = openWindows.get(id);
  if (!w) return;
  w.el.querySelector('.win-body').innerHTML = content;
}

function closeWindow(id) {
  const w = openWindows.get(id);
  if (!w || w.closing) return;
  w.closing = true;
  w.el.classList.add('closing');
  openWindows.delete(id);
  tileWindows();
  updateTaskbar();
  setTimeout(() => {
    if (w.el && w.el.parentNode) w.el.remove();
  }, 150);
}

function minimizeWindow(id) {
  const w = openWindows.get(id);
  if (!w) return;
  w.el.style.display = 'none';
  w.el.classList.remove('focused');
  updateTaskbar();
}

function toggleMaximizeWindow(id) {
  const w = openWindows.get(id);
  if (!w) return;
  const el = w.el;
  if (el.classList.contains('maximized')) {
    el.classList.remove('maximized');
    const r = w.restore || {};
    el.style.left = r.left || '8px';
    el.style.top = r.top || '8px';
    el.style.width = r.width || '620px';
    el.style.height = r.height || '480px';
  } else {
    w.restore = {
      left: el.style.left, top: el.style.top,
      width: el.style.width, height: el.style.height
    };
    el.classList.add('maximized');
    el.style.left = '0px';
    el.style.top = '0px';
    el.style.width = '100%';
    el.style.height = '100%';
  }
  focusWindow(id);
}

function focusWindow(id) {
  const w = openWindows.get(id);
  if (!w) return;
  openWindows.forEach((other, otherId) => {
    other.el.classList.toggle('focused', otherId === id);
    const t = other.el.querySelector('.win-title');
    if (t) t.classList.toggle('inactive', otherId !== id);
  });
  w.el.style.display = 'flex';
  w.el.style.zIndex = ++zTop;
  updateTaskbar();
}

function makeDraggable(el) {
  const title = el.querySelector('.win-title');
  let dragging = false, sx = 0, sy = 0, ox = 0, oy = 0;
  title.addEventListener('pointerdown', e => {
    if (e.target.closest('.win-title-btns')) return;
    if (window.innerWidth < 700) return;
    dragging = true;
    sx = e.clientX; sy = e.clientY;
    ox = el.offsetLeft; oy = el.offsetTop;
    title.setPointerCapture(e.pointerId);
  });
  title.addEventListener('pointermove', e => {
    if (!dragging) return;
    const layer = el.parentElement;
    const maxX = Math.max(0, layer.clientWidth - 80);
    const maxY = Math.max(0, layer.clientHeight - 40);
    el.style.left = Math.max(0, Math.min(maxX, ox + e.clientX - sx)) + 'px';
    el.style.top = Math.max(0, Math.min(maxY, oy + e.clientY - sy)) + 'px';
  });
  title.addEventListener('pointerup', e => {
    /* Arrastar até o topo "gruda" a janela maximizada, como nos anos 90. */
    if (dragging && e.clientY <= 12) toggleMaximizeWindow(el.id.slice(4));
    dragging = false;
  });
  title.addEventListener('pointercancel', () => { dragging = false; });
  title.addEventListener('dblclick', e => {
    if (e.target.closest('.win-title-btns')) return;
    toggleMaximizeWindow(el.id.slice(4));
  });
}

function makeResizable(el) {
  const handle = el.querySelector('.win-resize-handle');
  if (!handle) return;
  let resizing = false, sx = 0, sy = 0, sw = 0, sh = 0;
  handle.addEventListener('pointerdown', e => {
    if (window.innerWidth < 620) return;
    e.stopPropagation();
    resizing = true;
    sx = e.clientX; sy = e.clientY;
    sw = el.offsetWidth; sh = el.offsetHeight;
    handle.setPointerCapture(e.pointerId);
  });
  handle.addEventListener('pointermove', e => {
    if (!resizing) return;
    const layer = el.parentElement;
    const maxW = Math.max(320, (layer?.clientWidth || 900) - el.offsetLeft - 4);
    const maxH = Math.max(240, (layer?.clientHeight || 600) - el.offsetTop - 4);
    el.style.width = clamp(sw + (e.clientX - sx), 320, maxW) + 'px';
    el.style.height = clamp(sh + (e.clientY - sy), 240, maxH) + 'px';
  });
  handle.addEventListener('pointerup', () => { resizing = false; });
  handle.addEventListener('pointercancel', () => { resizing = false; });
}

/* ---------- refresh & auto-save ---------- */
function refreshAll() {
  if (!G) return;
  if (typeof renderPanel === 'function') renderPanel();
  if (typeof renderDesktopIcons === 'function') renderDesktopIcons();
  if (typeof refreshInbox === 'function') refreshInbox();
  if (typeof refreshMapWindow === 'function') refreshMapWindow();
  if (typeof refreshProjectsWindow === 'function') refreshProjectsWindow();
  if (typeof refreshReportWindow === 'function') refreshReportWindow();
  if (typeof refreshPollsWindow === 'function') refreshPollsWindow();
  if (typeof refreshBudgetWindow === 'function') refreshBudgetWindow();
  if (typeof refreshCareerWindow === 'function') refreshCareerWindow();
  if (typeof updateTaskbar === 'function') updateTaskbar();
  if (typeof saveGameToCookie === 'function') saveGameToCookie(G);
}

function openApp(app) {
  const registered = APP_REGISTRY.get(app);
  if (registered) { registered(); return; }
  switch (app) {
    case 'inbox': openInbox(); break;
    case 'map': openMap(); break;
    case 'projects': openProjects(); break;
    case 'report': openReport(); break;
    case 'journal': openJournal(); break;
    case 'archive': openArchive(); break;
    case 'gabinete': openGabinete(); break;
    case 'computer': openComputer(); break;
    case 'calendar': openCalendar(); break;
    case 'polls': openPolls(); break;
    case 'budget': openBudget(); break;
    case 'career': openCareer(); break;
    case 'bugs': openBugs(); break;
    case 'suggestions': openSuggestions(); break;
    case 'newnote': createNote(''); break;
    case 'trash': openTrash(); break;
    case 'help': openHelp(); break;
    case 'power': confirmResign(); break;
  }
}

/* ---------- boot / login / setup / identidade / promessas ---------- */
function initBoot() {
  const terCfg = (typeof TERRITORIES !== 'undefined' && TERRITORIES[selectedTerritory]) || null;
  const roleCfg = (typeof ROLES !== 'undefined' && ROLES[selectedRole]) || null;
  const house = roleCfg ? String(roleCfg.shortDesc || 'Gabinete').split(' · ')[0] : 'Gabinete';
  const text = [
    'POLITICS 27 · SIMULADOR POLÍTICO',
    'BRASIL · CARREIRA, CAMPANHA E GOVERNO',
    '',
    'Preparando sua próxima jornada...',
    'Carregando cenários e territórios... pronto',
    'Organizando cargos e caminhos políticos... pronto',
    `Configurando ${house}${terCfg ? ' em ' + terCfg.uf : ''}... pronto`,
    'Sincronizando seu progresso... pronto',
    '',
    'Clique ou pressione qualquer tecla para começar.'
  ].join('\n');
  const el = document.getElementById('boot-text');
  let i = 0;
  bootTimer = setInterval(() => {
    i += 4;
    el.textContent = text.slice(0, i);
    if (i >= text.length) clearInterval(bootTimer);
  }, 10);
  const skip = document.getElementById('boot-skip');
  skip.addEventListener('click', e => { e.stopPropagation(); goLogin(); });
  document.getElementById('boot-screen').addEventListener('click', goLogin);
  document.addEventListener('keydown', e => {
    if (!document.getElementById('boot-screen').classList.contains('hidden')) {
      e.preventDefault();
      goLogin();
    }
  });
}

function goLogin() {
  if (booted) return;
  booted = true;
  if (bootTimer) clearInterval(bootTimer);
  showScreen('login-screen');
  updateLoginSaveUI();
}

function updateLoginSaveUI() {
  const contBtn = document.getElementById('login-continue-btn');
  const info = document.getElementById('login-save-info');
  if (!contBtn || typeof getSaveSummary !== 'function') return;
  const summary = getSaveSummary();
  if (summary) {
    const r = ROLES[summary.roleId];
    const t = TERRITORIES[summary.territoryId];
    const p = REAL_PARTIES[summary.partyId];
    contBtn.classList.remove('hidden');
    contBtn.textContent = `Continuar (${summary.name})`;
    if (info) {
      const d = (typeof DIFFICULTIES !== 'undefined' && DIFFICULTIES[summary.difficulty]) || null;
      info.textContent = `Save em cookie encontrado: ${r ? r.titleM : summary.roleId} · ${t ? t.uf : summary.territoryId} · ${p ? p.short : ''} · ${d ? d.label : 'Normal'} · ${getTurnLabel(summary.turn, summary)}`;
    }
  }
}

function initLogin() {
  document.getElementById('login-btn').addEventListener('click', () => {
    const btn = document.getElementById('login-btn');
    btn.textContent = 'Entrando...';
    btn.disabled = true;
    playSound('ok');
    setTimeout(() => {
      btn.textContent = 'Jogar';
      btn.disabled = false;
      showScreen('setup-screen');
      renderSetup();
    }, 320);
  });

  const contBtn = document.getElementById('login-continue-btn');
  if (contBtn) {
    contBtn.addEventListener('click', () => {
      const loaded = loadGameFromCookie();
      if (!loaded) {
        playSound('error');
        return;
      }
      G = loaded;
      playerName = G.playerName;
      playerAvatar = G.avatar;
      selectedRole = G.roleId;
      selectedTerritory = G.territoryId;
      selectedParty = G.partyId;
      selectedDifficulty = G.difficulty || 'normal';
      if (typeof resetNotes === 'function') resetNotes();
      showScreen('desktop');
      initDesktop();
      if (G.gameOver && G.ending) {
        showEnding(G.ending);
      } else if (!G.inbox || !G.inbox.length) {
        startTurn();
      } else {
        refreshAll();
        openInbox();
      }
      showAssessorBubble(`Cookie carregado: bem-${G.gender === 'f' ? 'vinda' : 'vindo'} de volta, ${G.playerName}.`);
    });
  }
}

function renderSetup() {
  const modeWrap = document.getElementById('mode-switch');
  const roleGrid = document.getElementById('role-grid');
  const terGrid = document.getElementById('territory-grid');
  const terSec = document.getElementById('territory-section');
  const summary = document.getElementById('setup-summary');

  $$('.mode-btn', modeWrap).forEach(b => b.classList.toggle('selected', b.dataset.mode === selectedMode));

  const diffGrid = document.getElementById('difficulty-grid');
  if (diffGrid) {
    diffGrid.innerHTML = DIFFICULTY_ORDER.map(id => {
      const d = DIFFICULTIES[id];
      const stars = '★'.repeat(d.stars) + '☆'.repeat(Math.max(0, 5 - d.stars));
      const mods = [];
      if (d.start.caixa) mods.push(`${d.start.caixa > 0 ? '+' : ''}${d.start.caixa.toFixed(1).replace('.', ',')} bi`);
      if (d.start.aprAll) mods.push(`${d.start.aprAll > 0 ? '+' : ''}${d.start.aprAll} apr`);
      if (d.winDelta) mods.push(`${d.winDelta > 0 ? '+' : ''}${d.winDelta} meta`);
      if (!mods.length) mods.push('régua padrão');
      return `
        <button class="difficulty-card ${id === selectedDifficulty ? 'selected' : ''}" data-diff="${id}" type="button">
          <b>${escapeHtml(d.label)}</b>
          <span class="diff-stars">${stars}</span>
          <span class="diff-desc">${escapeHtml(d.desc)}</span>
          <span class="diff-mod">${escapeHtml(mods.join(' · '))}</span>
        </button>
      `;
    }).join('');
  }

  const rolesOrdered = ['dep_federal', 'senador', 'presidente'].map(id => ROLES[id]).filter(Boolean);
  roleGrid.innerHTML = rolesOrdered.map(r => `
    <button class="role-card ${r.id === selectedRole ? 'selected' : ''}" data-role="${r.id}" type="button">
      <div class="rc-top"><b>${escapeHtml(r.titleM)} / ${escapeHtml(r.titleF)}</b><span class="rc-tag">${r.paradigm === 'legislative' ? 'Legislativo' : 'Executivo'}</span></div>
      <div class="rc-sub">${escapeHtml(r.shortDesc)}</div>
      <div class="rc-desc">${escapeHtml(r.longDesc)}</div>
    </button>
  `).join('');

  const roleCfg = ROLES[selectedRole];
  if (roleCfg && roleCfg.fixedTerritory) {
    selectedTerritory = roleCfg.fixedTerritory;
    terSec.classList.add('hidden');
  } else {
    terSec.classList.remove('hidden');
    if (selectedTerritory === 'br') selectedTerritory = 'rj';
  }

  const stateIds = Object.keys(TERRITORIES).filter(tid => TERRITORIES[tid].uf !== 'BR' && TERRITORY_MAPS[tid]);
  terGrid.innerHTML = stateIds.map(tid => {
    const t = TERRITORIES[tid];
    const mapCfg = TERRITORY_MAPS[tid];
    const miniPaths = Object.values(mapCfg.regions).map(rg => {
      const ps = Array.isArray(rg.paths) && rg.paths.length ? rg.paths : [rg.d];
      return ps.map(pd => `<path d="${pd}" fill="#6e96aa" stroke="#083b52" stroke-width="0.9"/>`).join('');
    }).join('');
    return `
      <button class="ter-card ${tid === selectedTerritory ? 'selected' : ''}" data-ter="${tid}" type="button">
        <svg viewBox="${mapCfg.viewBox}" class="ter-mini-svg">${miniPaths}</svg>
        <div class="ter-info"><b>${escapeHtml(t.uf)}</b><span>${escapeHtml(t.name)}</span></div>
      </button>
    `;
  }).join('');

  const curTer = TERRITORIES[selectedTerritory];
  if (summary && roleCfg && curTer) {
    const diffCfg = getDifficultyCfgById(selectedDifficulty);
    summary.textContent = `${selectedMode === 'career' ? 'Modo Carreira' : 'Mandato Livre'}: ${roleCfg.titleM}/${roleCfg.titleF} · ${curTer.name} (${curTer.uf}) · ${roleCfg.durationLabel} · ${diffCfg.label}`;
  }
}

function initSetup() {
  const modeWrap = document.getElementById('mode-switch');
  const roleGrid = document.getElementById('role-grid');
  const terGrid = document.getElementById('territory-grid');
  const diffGrid = document.getElementById('difficulty-grid');
  const cont = document.getElementById('setup-continue');
  if (!modeWrap) return;

  modeWrap.addEventListener('click', e => {
    const btn = e.target.closest('[data-mode]');
    if (!btn) return;
    selectedMode = btn.dataset.mode;
    if (selectedMode === 'career' && !['dep_federal', 'senador', 'presidente'].includes(selectedRole)) selectedRole = 'dep_federal';
    playSound('click');
    renderSetup();
  });

  roleGrid.addEventListener('click', e => {
    const card = e.target.closest('[data-role]');
    if (!card) return;
    selectedRole = card.dataset.role;
    playSound('click');
    renderSetup();
  });

  if (diffGrid) {
    diffGrid.addEventListener('click', e => {
      const card = e.target.closest('[data-diff]');
      if (!card) return;
      selectedDifficulty = card.dataset.diff;
      playSound('click');
      renderSetup();
    });
  }

  terGrid.addEventListener('click', e => {
    const card = e.target.closest('[data-ter]');
    if (!card) return;
    selectedTerritory = card.dataset.ter;
    playSound('click');
    renderSetup();
  });

  cont.addEventListener('click', () => {
    const list = getPartyListForTerritory(selectedTerritory);
    /* Mantém a escolha vinda do link de desafio; só cai no primeiro partido se ela não existir no estado. */
    if (list.length && !list.some(p => p.id === selectedParty)) selectedParty = list[0].id;
    playSound('ok');
    showScreen('identity-screen');
    renderIdentity();
  });
}

function renderIdentity() {
  const roleCfg = ROLES[selectedRole];
  const terCfg = TERRITORIES[selectedTerritory];
  const heading = document.getElementById('identity-heading');
  if (heading && roleCfg && terCfg) {
    heading.textContent = `${roleCfg.titleM} / ${roleCfg.titleF} — ${terCfg.name}`;
  }
  const input = document.getElementById('identity-name');
  if (input && !input.value && playerName && playerName !== 'Candidata(o)') input.value = playerName;

  const pGrid = document.getElementById('party-grid');
  if (pGrid) {
    const parties = getPartyListForTerritory(selectedTerritory);
    pGrid.innerHTML = parties.map(p => `
      <button class="party-card ${p.id === selectedParty ? 'selected' : ''}" data-party="${p.id}" type="button">
        <div class="pc-head">
          <span class="party-badge" style="background:${p.color}">${escapeHtml(p.short)} ${escapeHtml(p.number)}</span>
          <small>${escapeHtml(getPartySizeLabel(p))}</small>
        </div>
        <div class="pc-note">${escapeHtml(p.stateNote)}</div>
        <div class="pc-perk">${escapeHtml(p.perkDesc)}</div>
      </button>
    `).join('') + '<p class="party-data-note">Apuração consultada em 04/12/2026: 505 de 513 cadeiras distribuídas; oito aguardavam atualização nos arquivos consultados. <a href="https://resultados.tse.jus.br/oficial/app/index.html#/eleicao/resultados" target="_blank" rel="noopener">Consultar resultados do TSE</a></p>';
  }

  const grid = document.getElementById('avatar-grid');
  if (!grid) return;
  grid.innerHTML = AVATAR_OPTIONS.map(a => `
    <button class="avatar-card ${a.id === playerAvatar ? 'selected' : ''}" data-avatar="${a.id}" type="button">
      ${portraitFrame(a.id, 'neutral', 46, 60)}
      <span class="avatar-label">${escapeHtml(a.label)}</span>
    </button>
  `).join('');
}

function initIdentity() {
  const pGrid = document.getElementById('party-grid');
  if (pGrid) {
    pGrid.addEventListener('click', e => {
      const card = e.target.closest('[data-party]');
      if (!card) return;
      selectedParty = card.dataset.party;
      $$('.party-card', pGrid).forEach(c => c.classList.toggle('selected', c.dataset.party === selectedParty));
      playSound('click');
    });
  }

  const grid = document.getElementById('avatar-grid');
  if (!grid) return;
  grid.addEventListener('click', e => {
    const card = e.target.closest('[data-avatar]');
    if (!card) return;
    playerAvatar = card.dataset.avatar;
    $$('.avatar-card', grid).forEach(c => c.classList.toggle('selected', c.dataset.avatar === playerAvatar));
    playSound('click');
  });

  const backBtn = document.getElementById('identity-back');
  if (backBtn) {
    backBtn.addEventListener('click', () => {
      showScreen('setup-screen');
      renderSetup();
    });
  }

  const input = document.getElementById('identity-name');
  const go = () => {
    const name = (input.value || '').trim();
    if (name.length < 2) {
      playSound('error');
      input.focus();
      input.classList.add('shake');
      setTimeout(() => input.classList.remove('shake'), 420);
      document.getElementById('identity-hint').textContent = 'O crachá precisa de um nome com pelo menos 2 letras.';
      return;
    }
    playerName = name.slice(0, 28);
    selectedPromises = [];
    document.getElementById('identity-hint').textContent = 'Crachá emitido. Preparando sua primeira campanha...';
    playSound('ok');
    setTimeout(() => {
      const carry = window._careerCarryPending || null;
      window._careerCarryPending = null;
      startGame([], carry);
    }, 220);
  };
  document.getElementById('identity-continue').addEventListener('click', go);
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') { e.preventDefault(); go(); }
  });
}

let promisesBound = false;
function renderPromises() {
  const grid = document.getElementById('promises-grid');
  const tempState = { roleId: selectedRole, territoryId: selectedTerritory };
  const list = getPromisesList(tempState);

  document.getElementById('promises-count').textContent = `${selectedPromises.length} de 3 escolhidas`;
  document.getElementById('promises-start').disabled = selectedPromises.length !== 3;

  grid.innerHTML = list.map(p => `
    <button class="promise-card ${selectedPromises.includes(p.id) ? 'selected' : ''}" data-promise="${p.id}" type="button">
      <span class="p-icon">${iconSVG(p.icon)}</span>
      <span class="p-title">${escapeHtml(p.title)}</span>
      <span class="p-desc">${escapeHtml(p.desc)}</span>
      <span class="p-target">${escapeHtml(p.target)}</span>
    </button>
  `).join('');

  if (promisesBound) return;
  promisesBound = true;

  grid.addEventListener('click', e => {
    const card = e.target.closest('[data-promise]');
    if (!card) return;
    const id = card.dataset.promise;
    if (selectedPromises.includes(id)) {
      selectedPromises = selectedPromises.filter(x => x !== id);
    } else {
      if (selectedPromises.length >= 3) {
        playSound('error');
        return;
      }
      selectedPromises.push(id);
    }
    $$('.promise-card', grid).forEach(c => c.classList.toggle('selected', selectedPromises.includes(c.dataset.promise)));
    document.getElementById('promises-count').textContent = `${selectedPromises.length} de 3 escolhidas`;
    document.getElementById('promises-start').disabled = selectedPromises.length !== 3;
    playSound('click');
  });

  document.getElementById('promises-start').addEventListener('click', () => {
    if (selectedPromises.length !== 3) return;
    const carry = window._careerCarryPending || null;
    window._careerCarryPending = null;
    startGame(selectedPromises, carry);
  });
}

/* Herança entre mandatos: projetos do mandato anterior podem continuar
   (mesmo território) ou cair no esquecimento (troca de cargo/território). */
function applyCareerHeritage(s, carry) {
  if (!s || !carry || !Array.isArray(carry.terms) || !carry.terms.length) return;
  const prev = carry.terms[carry.terms.length - 1];
  if (!prev) return;
  const projects = Array.isArray(prev.projects) ? prev.projects : [];
  const sameTerritory = prev.territoryId === s.territoryId;
  const inherited = [];
  const failed = [];
  projects.forEach(p => {
    const stage = Number(p.stage) || 1;
    const maxStage = Number(p.maxStage) || 3;
    if (stage >= maxStage) { failed.push({ ...p, reason: 'já entregue no mandato anterior' }); return; }
    const roll = (typeof seedStream === 'function')
      ? seedStream(s.seed + 17, `heritage:${prev.roleId}:${p.id}`)()
      : 0.5;
    const keep = roll < (sameTerritory ? 0.72 : 0.38);
    if (!keep) { failed.push({ ...p, reason: sameTerritory ? 'engavetado na transição' : 'perdeu a base política com a mudança de cargo' }); return; }
    if ((s.activeProjects || []).some(x => x.id === p.id)) return;
    const entry = {
      id: p.id,
      title: p.title,
      desc: p.desc || 'Projeto herdado do mandato anterior.',
      target: p.target || '',
      flag: p.flag || null,
      acceptedTurn: 0,
      stage,
      maxStage,
      lastAdvanceTurn: -1,
      priority: false,
      inherited: true
    };
    s.activeProjects.push(entry);
    inherited.push(entry);
  });
  s.heritage = {
    fromRoleId: prev.roleId,
    fromTerritoryId: prev.territoryId,
    fromEnding: prev.ending,
    sameTerritory,
    inherited: inherited.map(p => p.title),
    failed
  };
  if (inherited.length || failed.length) {
    s.history.push({
      turn: 0,
      subject: 'Herança do mandato anterior',
      label: `Transição — ${getRoleCfg(s).titleM || 'novo cargo'}`,
      deltas: [],
      result: inherited.length
        ? `Projetos que atravessaram a posse: ${inherited.map(p => p.title).join('; ')}.`
        : 'Nenhum projeto atravessou a posse. A prateleira recomeça vazia.'
    });
    s.flags.heritageNotice = true;
  }
}

function startGame(promises, careerCarry = null) {
  openWindows.forEach((w, id) => { if (w.el) w.el.remove(); });
  openWindows.clear();

  const cfg = {
    roleId: selectedRole,
    territoryId: selectedTerritory,
    partyId: selectedParty,
    difficulty: selectedDifficulty,
    mode: selectedMode,
    career: careerCarry || { terms: [], partyHistory: [selectedParty], politicalCapital: 0, reputation: 25, influence: 8, experience: 0, elections: [], candidates: [] }
  };

  G = createState(promises, seedParam || undefined, cfg);
  G.playerName = playerName || getGovTitle(G);
  G.avatar = playerAvatar || 'gov1';
  G.gender = (PORTRAITS[G.avatar] && PORTRAITS[G.avatar].gender) || 'm';
  if (careerCarry) applyCareerHeritage(G, careerCarry);
  if (typeof updatePolls === 'function') updatePolls(G);
  if (typeof recordAprHistory === 'function') recordAprHistory(G);
  if (typeof scheduleEvent === 'function') {
    scheduleEvent(G, 'arc', { id: 'bruno', beat: 1 }, 5);
    scheduleEvent(G, 'arc', { id: 'bruno', beat: 2 }, 10);
    scheduleEvent(G, 'arc', { id: 'bruno', beat: 3 }, 13);
    scheduleEvent(G, 'arc', { id: 'staff', beat: 1 }, 7);
  }
  if (typeof validateGameData === 'function') validateGameData();
  if (typeof resetNotes === 'function') resetNotes();
  showScreen('desktop');
  initDesktop();
  if (typeof resetScreensaver === 'function') resetScreensaver();
  const beginMandate = () => {
    if (!G) return;
    startTurn();
  };
  if (selectedMode === 'career' && typeof runCareerElection === 'function') runCareerElection(G).then(beginMandate);
  else beginMandate();
  const ter = getTerritoryCfg(G);
  setTimeout(() => showAssessorBubble(formatGovText(`{bem_vindo}, ${G.playerName}. {cargo} (${ter.uf}) pelo {partido}.`, G)), 900);
  if (G.heritage && G.heritage.inherited && G.heritage.inherited.length) {
    setTimeout(() => {
      if (G && !G.gameOver) showAssessorBubble(`Herança da última gestão: ${G.heritage.inherited.join('; ')}. O projeto é seu agora.`);
    }, 4800);
  } else if (G.heritage && G.heritage.failed && G.heritage.failed.length) {
    setTimeout(() => {
      if (G && !G.gameOver) showAssessorBubble('Nenhum projeto do mandato anterior sobreviveu à posse. A prateleira está vazia.');
    }, 4800);
  }

  /* Tutorial de primeiro mandato: só em campanha nova, nunca ao avançar carreira. */
  if (!careerCarry && selectedMode !== 'career' && typeof startTutorial === 'function') {
    setTimeout(() => {
      if (G && !G.gameOver && typeof tutorialIsOpen === 'function' && !tutorialIsOpen()) startTutorial();
    }, 1600);
  }
}

/* ---------- init ---------- */
function init() {
  const params = new URLSearchParams(location.search);
  const seed = params.get('seed');
  if (seed) seedParam = Number(seed) || undefined;

  const roleParam = params.get('role');
  if (roleParam && ROLES[roleParam]) {
    selectedRole = roleParam;
    selectedMode = 'career';
  }
  const ufParam = params.get('uf');
  if (ufParam && TERRITORIES[ufParam]) selectedTerritory = ufParam;
  const partyParam = params.get('party');
  if (partyParam && REAL_PARTIES[partyParam]) selectedParty = partyParam;
  const difParam = params.get('dif');
  if (difParam) {
    if (DIFFICULTIES[difParam]) selectedDifficulty = difParam;
    else if (/^[1-5]$/.test(difParam)) selectedDifficulty = DIFFICULTY_ORDER[Number(difParam) - 1];
  }

  const banner = document.getElementById('challenge-banner');
  if (banner && (seedParam || difParam)) {
    const bits = [];
    if (seedParam) bits.push(`Semente ${seedParam}`);
    bits.push((DIFFICULTIES[selectedDifficulty] || DIFFICULTIES.normal).label);
    if (roleParam && ROLES[selectedRole]) bits.push(ROLES[selectedRole].titleM);
    if (ufParam && TERRITORIES[selectedTerritory]) bits.push(TERRITORIES[selectedTerritory].uf);
    if (partyParam && REAL_PARTIES[selectedParty]) bits.push(REAL_PARTIES[selectedParty].short);
    banner.innerHTML = `<b>Desafio:</b> ${escapeHtml(bits.filter(Boolean).join(' · '))} — mesmo mundo, mesma régua.`;
    banner.classList.remove('hidden');
  }

  initBoot();
  initLogin();
  initSetup();
  initIdentity();
  initShortcuts();
  initContextMenu();
  initScreensaver();
  document.addEventListener('click', e => {
    if (e.target.closest('button')) playSound('click');
    const person = e.target.closest('[data-person]');
    if (person) {
      e.preventDefault();
      openPersonCard(person.dataset.person);
    }
  });
}

document.addEventListener('DOMContentLoaded', init);
