/* ============================================================
   POLITICS 27 — post-its do governador e lixeira
   ============================================================ */

let notes = [];
let noteTrash = [];
let noteSeq = 1;
let noteZ = 1;
let notesReady = false;
let noteDrag = null;

const NOTE_COLORS = ['yellow', 'pink', 'green', 'blue'];
const NOTE_COLOR_NAMES = {
  yellow: 'amarelo',
  pink: 'rosa',
  green: 'verde',
  blue: 'azul'
};

function notesLayer() {
  return document.getElementById('notes-layer');
}

function resetNotes() {
  notes = [];
  noteTrash = [];
  noteSeq = 1;
  noteZ = 1;
  noteDrag = null;
  const layer = notesLayer();
  if (layer) layer.innerHTML = '';
}

function initNotes() {
  if (notesReady) return;
  notesReady = true;

  const layer = notesLayer();
  const desktop = document.getElementById('desktop');
  if (!layer || !desktop) return;

  /* duplo clique no papel de parede cria um post-it */
  desktop.addEventListener('dblclick', e => {
    if (e.target.closest('.win-window') || e.target.closest('.postit') ||
        e.target.closest('.panel') || e.target.closest('.taskbar') ||
        e.target.closest('.desktop-icon') || e.target.closest('.start-menu') ||
        e.target.closest('.assessor') || e.target.closest('.assessor-bubble') ||
        e.target.closest('.note-toast')) return;
    const rect = layer.getBoundingClientRect();
    createNote('', {
      x: e.clientX - rect.left - 100,
      y: e.clientY - rect.top - 24
    });
  });

  /* texto */
  layer.addEventListener('input', e => {
    const area = e.target.closest('.postit-text');
    if (!area) return;
    const note = findNote(area.closest('.postit')?.dataset.noteId);
    if (note) note.text = area.value;
  });

  /* botões e foco */
  layer.addEventListener('click', e => {
    const postit = e.target.closest('.postit');
    if (!postit) return;
    const note = findNote(postit.dataset.noteId);
    if (!note) return;

    if (e.target.closest('[data-note-del]')) {
      deleteNote(note.id);
      return;
    }
    if (e.target.closest('[data-note-collapse]')) {
      note.collapsed = !note.collapsed;
      playSound('click');
      renderNotes();
      return;
    }
    if (e.target.closest('[data-note-color]')) {
      cycleNoteColor(note);
      return;
    }
    focusNote(note.id);
  });

  /* arrastar / redimensionar */
  layer.addEventListener('pointerdown', e => {
    const postit = e.target.closest('.postit');
    if (!postit) return;
    const note = findNote(postit.dataset.noteId);
    if (!note) return;

    if (e.target.closest('[data-note-del]') || e.target.closest('[data-note-color]') || e.target.closest('[data-note-collapse]')) return;

    const resize = !!e.target.closest('[data-note-resize]');
    const head = e.target.closest('.postit-head');
    if (!resize && !head) return;

    focusNote(note.id);
    const layerRect = layer.getBoundingClientRect();
    const noteRect = postit.getBoundingClientRect();
    noteDrag = {
      mode: resize ? 'resize' : 'move',
      note,
      layerRect,
      offsetX: e.clientX - noteRect.left,
      offsetY: e.clientY - noteRect.top,
      startX: e.clientX,
      startY: e.clientY,
      startW: note.w,
      startH: note.h
    };
    postit.classList.add('dragging');
    e.preventDefault();
  });

  window.addEventListener('pointermove', e => {
    if (!noteDrag) return;
    const { note, layerRect } = noteDrag;
    const postit = layer.querySelector(`[data-note-id="${note.id}"]`);
    if (!postit) return;

    if (noteDrag.mode === 'move') {
      const maxX = Math.max(0, layerRect.width - note.w);
      const maxY = Math.max(0, layerRect.height - note.h);
      note.x = clamp(e.clientX - layerRect.left - noteDrag.offsetX, 0, maxX);
      note.y = clamp(e.clientY - layerRect.top - noteDrag.offsetY, 0, maxY);
      postit.style.left = note.x + 'px';
      postit.style.top = note.y + 'px';
    } else {
      const maxW = Math.max(160, layerRect.width - note.x);
      const maxH = Math.max(120, layerRect.height - note.y);
      note.w = clamp(noteDrag.startW + (e.clientX - noteDrag.startX), 160, maxW);
      note.h = clamp(noteDrag.startH + (e.clientY - noteDrag.startY), 120, maxH);
      postit.style.width = note.w + 'px';
      postit.style.height = note.h + 'px';
    }
  });

  window.addEventListener('pointerup', () => {
    if (!noteDrag) return;
    const postit = layer.querySelector(`[data-note-id="${noteDrag.note.id}"]`);
    if (postit) postit.classList.remove('dragging');
    noteDrag = null;
  });

  /* primeiro post-it: recado do Assessor */
  const width = layer.clientWidth || 800;
  const height = layer.clientHeight || 600;
  const mobile = window.innerWidth <= 500;
  createNote(
    'Chefe,\n\nanote aqui o que o povo não pode esquecer. Arraste pelo topo. O × manda para a Lixeira.',
    mobile
      ? { x: 8, y: Math.max(8, height - 230), w: 190, h: 160, color: 'yellow', focus: false }
      : { x: Math.max(8, width - 238), y: 104, h: 186, color: 'yellow', focus: false }
  );
}

function findNote(id) {
  return notes.find(n => n.id === id) || null;
}

function nextNoteColor() {
  return NOTE_COLORS[notes.length % NOTE_COLORS.length];
}

function createNote(text = '', opts = {}) {
  const layer = notesLayer();
  if (!layer) return null;

  const w = opts.w || 214;
  const h = opts.h || 172;
  const maxX = Math.max(8, (layer.clientWidth || 800) - w - 8);
  const maxY = Math.max(8, (layer.clientHeight || 600) - h - 8);
  const baseY = window.innerWidth <= 980 ? 104 : 20;
  const x = clamp(Number.isFinite(opts.x) ? opts.x : maxX - (notes.length % 4) * 18, 8, maxX);
  const y = clamp(Number.isFinite(opts.y) ? opts.y : baseY + (notes.length % 6) * 22, 8, maxY);

  const note = {
    id: 'note-' + (noteSeq++),
    text,
    color: opts.color || nextNoteColor(),
    x,
    y,
    w,
    h,
    z: ++noteZ,
    collapsed: window.innerWidth < 500
  };

  notes.push(note);
  renderNotes();

  if (opts.focus !== false && !note.collapsed) {
    focusNote(note.id);
    const area = layer.querySelector(`[data-note-id="${note.id}"] .postit-text`);
    if (area) setTimeout(() => area.focus(), 30);
  }
  renderDesktopIcons();
  playSound('click');
  return note;
}

function renderNotes() {
  const layer = notesLayer();
  if (!layer) return;

  layer.innerHTML = notes.map((note, index) => `
    <div class="postit postit-${note.color} ${note.collapsed ? 'postit-collapsed' : ''}" data-note-id="${note.id}" style="--note-i:${index};left:${note.x}px;top:${note.y}px;width:${note.w}px;height:${note.h}px;z-index:${note.z}">
      <div class="postit-head" title="Arraste para mover">
        <span class="postit-pin"></span>
        <span class="postit-title">${escapeHtml(NOTE_COLOR_NAMES[note.color] || 'nota')}</span>
        <span class="postit-preview">${escapeHtml((note.text || '').trim().slice(0, 32) || 'vazio')}</span>
        <span class="postit-tools">
          <button class="postit-color" data-note-color type="button" title="Trocar a cor" aria-label="Trocar a cor">●</button>
          <button class="postit-collapse" data-note-collapse type="button" title="${note.collapsed ? 'Expandir' : 'Minimizar'}" aria-label="${note.collapsed ? 'Expandir' : 'Minimizar'}">${note.collapsed ? '+' : '–'}</button>
          <button class="postit-del" data-note-del type="button" title="Jogar na Lixeira" aria-label="Jogar na Lixeira">×</button>
        </span>
      </div>
      <textarea class="postit-text" spellcheck="false" placeholder="Escreva aqui..." aria-label="Texto do post-it"></textarea>
      <div class="postit-foot">
        <span>${getTurnLabel(G ? G.turn : 0)}</span>
        <span class="postit-resize" data-note-resize title="Redimensionar"></span>
      </div>
    </div>
  `).join('');

  notes.forEach(note => {
    const el = layer.querySelector(`[data-note-id="${note.id}"]`);
    if (!el) return;
    const area = el.querySelector('.postit-text');
    if (area) area.value = note.text || '';
  });
}

function focusNote(id) {
  const note = findNote(id);
  const layer = notesLayer();
  if (!note || !layer) return;
  note.z = ++noteZ;
  const el = layer.querySelector(`[data-note-id="${note.id}"]`);
  if (el) el.style.zIndex = note.z;
}

function cycleNoteColor(note) {
  const idx = NOTE_COLORS.indexOf(note.color);
  note.color = NOTE_COLORS[(idx + 1) % NOTE_COLORS.length];
  const el = notesLayer()?.querySelector(`[data-note-id="${note.id}"]`);
  if (!el) return;
  NOTE_COLORS.forEach(c => el.classList.remove('postit-' + c));
  el.classList.add('postit-' + note.color);
  const label = el.querySelector('.postit-title');
  if (label) label.textContent = NOTE_COLOR_NAMES[note.color] || 'nota';
  playSound('click');
}

function deleteNote(id) {
  const idx = notes.findIndex(n => n.id === id);
  if (idx < 0) return;
  const [note] = notes.splice(idx, 1);
  noteTrash.push({
    ...note,
    deletedAt: Date.now(),
    turn: G ? G.turn : 0
  });
  renderNotes();
  renderDesktopIcons();
  refreshTrashWindow();
  noteToast('Post-it na Lixeira. A burocracia tem memória.');
  playSound('error');
}

function restoreNote(id) {
  const idx = noteTrash.findIndex(n => n.id === id);
  if (idx < 0) return;
  const [note] = noteTrash.splice(idx, 1);
  const layer = notesLayer();
  if (layer) {
    note.x = clamp(note.x, 8, Math.max(8, layer.clientWidth - note.w - 8));
    note.y = clamp(note.y, 8, Math.max(8, layer.clientHeight - note.h - 8));
  }
  note.z = ++noteZ;
  notes.push(note);
  renderNotes();
  renderDesktopIcons();
  refreshTrashWindow();
  focusNote(note.id);
  noteToast('Post-it recuperado. Ninguém viu nada.');
  playSound('ok');
}

function permanentlyDeleteNote(id) {
  const idx = noteTrash.findIndex(n => n.id === id);
  if (idx < 0) return;
  noteTrash.splice(idx, 1);
  refreshTrashWindow();
  renderDesktopIcons();
  noteToast('Post-it excluído de vez. Sem velório.');
  playSound('error');
}

async function emptyNoteTrash() {
  if (!noteTrash.length) return;
  const ok = await showModal({
    title: 'Esvaziar a Lixeira?',
    body: `
      <div class="error-head">
        <div class="error-icon">!</div>
        <div class="error-body">
          <p>Isso apaga <b>${noteTrash.length}</b> post-it(s) para sempre.</p>
          <p class="muted">Nem o Assessor guarda cópia. Ele diz que guarda, mas não guarda.</p>
        </div>
      </div>
    `,
    actions: [
      { label: 'Cancelar', value: false, primary: true },
      { label: 'Esvaziar', value: true, danger: true }
    ],
    error: true
  });
  if (!ok) return;
  noteTrash = [];
  refreshTrashWindow();
  renderDesktopIcons();
  noteToast('Lixeira vazia. Sem testemunhas.');
}

/* ---------- janela da lixeira ---------- */

function trashContent() {
  if (!noteTrash.length) {
    return `
      <div class="trash-empty">
        <div class="trash-empty-icon">${iconSVG('trash')}</div>
        <p><b>A Lixeira está vazia.</b></p>
        <p>Nenhum post-it foi apagado. Ou o governo conseguiu esconder tudo.</p>
      </div>
    `;
  }

  const rows = noteTrash.slice().reverse().map(note => `
    <div class="trash-row">
      <span class="trash-swatch postit-${note.color}"></span>
      <div class="trash-main">
        <div class="trash-text">${escapeHtml((note.text || '').trim() || '(post-it em branco)')}</div>
        <div class="trash-meta">Apagado em ${escapeHtml(getTurnLabel(note.turn))}</div>
      </div>
      <div class="trash-actions">
        <button class="win-btn small" data-trash-restore="${note.id}" type="button">Restaurar</button>
        <button class="win-btn small danger" data-trash-delete="${note.id}" type="button">Excluir</button>
      </div>
    </div>
  `).join('');

  return `
    <div class="trash-head">
      <span><b>${noteTrash.length}</b> post-it(s) na Lixeira. Nada foi incinerado ainda.</span>
      <button class="win-btn small danger" data-trash-empty type="button">Esvaziar lixeira</button>
    </div>
    <div class="trash-list">${rows}</div>
    <p class="muted" style="margin:8px 0 0;font-size:11px">Restaurar devolve o post-it ao desktop. Excluir apaga de vez.</p>
  `;
}

function openTrash() {
  if (!G) return;
  const existed = openWindows.has('trash');
  const el = openWindow('trash', 'Itens excluídos — anotações removidas', trashContent(), { width: 500, height: 400, noScroll: true });
  if (!existed) {
    const body = el.querySelector('.win-body');
    body.addEventListener('click', e => {
      const restore = e.target.closest('[data-trash-restore]');
      if (restore) { restoreNote(restore.dataset.trashRestore); return; }
      const del = e.target.closest('[data-trash-delete]');
      if (del) { permanentlyDeleteNote(del.dataset.trashDelete); return; }
      if (e.target.closest('[data-trash-empty]')) emptyNoteTrash();
    });
  }
  return el;
}

function refreshTrashWindow() {
  if (!G || !openWindows.has('trash')) return;
  updateWindow('trash', trashContent());
}

/* ---------- recado rápido ---------- */

function noteToast(text) {
  const desktop = document.getElementById('desktop');
  if (!desktop) return;
  const old = desktop.querySelector('.note-toast');
  if (old) old.remove();
  const toast = document.createElement('div');
  toast.className = 'note-toast';
  toast.textContent = text;
  desktop.appendChild(toast);
  setTimeout(() => toast.remove(), 2800);
}
