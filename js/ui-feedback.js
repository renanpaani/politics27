/* ============================================================
   POLITICS 27 — bugs e Sugestoes
   O relato vira um .txt dentro das pastas bugs/ e sugestoes/
   do jogo (gravado pelo server.js). Se o servidor não puder
   escrever, o app oferece o download do arquivo.
   ============================================================ */

const REPORT_LIMIT = 300;
const REPORT_NAME_KEY = 'SI_GABINETE_REPORTER_NAME';

const FEEDBACK_APPS = {
  bugs: {
    kind: 'bug',
    windowId: 'bugs',
    title: 'bugs — relatar um bug',
    icon: 'bug',
    heading: 'Achou um bug?',
    lead: 'Conte o que aconteceu com o maior detalhe possível. O relato é gravado em um arquivo de texto na pasta <b>bugs/</b> do jogo.',
    label: 'Descreva o bug',
    placeholder: 'Ex.: ao clicar em Encerrar turno, a janela de resultado aparece duas vezes...',
    send: 'Enviar bug',
    sentTitle: 'Bug recebido!',
    sentBody: 'Obrigado por ajudar a consertar o gabinete. Seu relato foi salvo como',
    folder: 'bugs'
  },
  suggestions: {
    kind: 'sugestao',
    windowId: 'suggestions',
    title: 'Sugestoes — mandar uma ideia',
    icon: 'idea',
    heading: 'Tem uma ideia?',
    lead: 'Sugestões de conteúdo, personagens, eventos ou mecânicas são muito bem-vindas. A ideia é gravada em um arquivo de texto na pasta <b>sugestoes/</b> do jogo.',
    label: 'Qual é a sua sugestão?',
    placeholder: 'Ex.: um evento com o sindicato dos professores no segundo mandato...',
    send: 'Enviar sugestão',
    sentTitle: 'Ideia anotada!',
    sentBody: 'Obrigado por pensar junto. Sua sugestão foi salva como',
    folder: 'sugestoes'
  }
};

let feedbackBusy = false;

function getReporterName() {
  try {
    if (typeof localStorage !== 'undefined') return localStorage.getItem(REPORT_NAME_KEY) || '';
  } catch (e) { /* sem localStorage */ }
  return '';
}

function setReporterName(name) {
  try {
    if (typeof localStorage !== 'undefined') localStorage.setItem(REPORT_NAME_KEY, String(name || '').slice(0, 40));
  } catch (e) { /* sem localStorage */ }
}

function feedbackMeta() {
  if (typeof G === 'undefined' || !G) return {};
  try {
    const role = typeof getRoleCfg === 'function' ? getRoleCfg(G) : null;
    const ter = typeof getTerritoryCfg === 'function' ? getTerritoryCfg(G) : null;
    const dif = typeof getDifficultyCfg === 'function' ? getDifficultyCfg(G) : null;
    return {
      cargo: role ? (G.gender === 'f' ? role.titleF : role.titleM) : G.roleId,
      territorio: ter ? `${ter.name} (${ter.uf})` : G.territoryId,
      periodo: typeof getTurnLabel === 'function' ? getTurnLabel(G.turn, G) : `T${G.turn}`,
      dificuldade: dif ? dif.label : G.difficulty,
      semente: G.seed,
      modo: G.mode === 'career' ? 'Carreira' : 'Mandato Livre'
    };
  } catch (e) {
    return {};
  }
}

function feedbackFormHtml(key) {
  const cfg = FEEDBACK_APPS[key];
  if (!cfg) return '';
  const name = getReporterName();
  return `
    <div class="feedback-app">
      <div class="feedback-head">
        <span class="feedback-big-icon">${iconSVG(cfg.icon)}</span>
        <div>
          <b>${escapeHtml(cfg.heading)}</b>
          <p>${cfg.lead}</p>
        </div>
      </div>
      <label class="feedback-label">Seu nome
        <input id="fb-name" class="feedback-input" maxlength="40" autocomplete="off" placeholder="Como você quer ser chamado?">
      </label>
      <label class="feedback-label">${escapeHtml(cfg.label)}
        <textarea id="fb-text" class="feedback-text" maxlength="${REPORT_LIMIT}" placeholder="${escapeHtml(cfg.placeholder)}"></textarea>
      </label>
      <div class="feedback-counter"><span id="fb-count">0</span>/${REPORT_LIMIT} caracteres</div>
      <div class="feedback-actions">
        <button class="win-btn primary" id="fb-send" type="button">${escapeHtml(cfg.send)}</button>
      </div>
      <p class="feedback-note">O arquivo .txt é gravado na pasta <b>${escapeHtml(cfg.folder)}/</b> do jogo. Nada é enviado para a internet.</p>
    </div>
  `;
}

function feedbackThanksHtml(key, fileName) {
  const cfg = FEEDBACK_APPS[key];
  return `
    <div class="feedback-thanks">
      <div class="feedback-heart">♥</div>
      <h3>${escapeHtml(cfg.sentTitle)}</h3>
      <p>${escapeHtml(cfg.sentBody)} <b>${escapeHtml(fileName || `${cfg.folder}/...txt`)}</b>.</p>
      <p class="muted">"Eu sou só um disquete, chefe. Mas eu leio tudo."<br>— Assessor</p>
      <div class="feedback-actions">
        <button class="win-btn" id="fb-again" type="button">Enviar outro</button>
      </div>
    </div>
  `;
}

function bindFeedbackWindow(body, key) {
  const cfg = FEEDBACK_APPS[key];
  if (!cfg) return;
  const renderForm = () => {
    body.innerHTML = feedbackFormHtml(key);
    const nameInput = body.querySelector('#fb-name');
    const textArea = body.querySelector('#fb-text');
    const counter = body.querySelector('#fb-count');
    if (nameInput) nameInput.value = getReporterName();
    const sync = () => {
      if (counter && textArea) counter.textContent = String(textArea.value.length);
    };
    if (textArea) {
      textArea.addEventListener('input', sync);
      setTimeout(() => textArea.focus(), 60);
    }
    sync();
  };

  renderForm();

  body.addEventListener('click', async e => {
    if (e.target.closest('#fb-again')) { renderForm(); return; }
    if (!e.target.closest('#fb-send')) return;
    if (feedbackBusy) return;

    const nameInput = body.querySelector('#fb-name');
    const textArea = body.querySelector('#fb-text');
    const name = (nameInput ? nameInput.value : '').trim().slice(0, 40) || 'Anônimo';
    const text = (textArea ? textArea.value : '').trim();
    if (!text) {
      playSound('error');
      if (textArea) textArea.focus();
      showAssessorBubble('Escreva alguma coisa, chefe. O disquete não adivinha.');
      return;
    }
    if (text.length > REPORT_LIMIT) {
      playSound('error');
      showAssessorBubble(`Calma. O limite é ${REPORT_LIMIT} caracteres. O disquete tem pouca memória.`);
      return;
    }

    setReporterName(name);
    feedbackBusy = true;
    if (textArea) textArea.readOnly = true;
    const send = body.querySelector('#fb-send');
    if (send) { send.disabled = true; send.textContent = 'Enviando...'; }

    let fileName = '';
    let saved = false;
    try {
      const res = await fetch('/api/report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind: cfg.kind, name, text, meta: feedbackMeta() })
      });
      const json = await res.json().catch(() => null);
      if (res.ok && json && json.ok) {
        fileName = json.file;
        saved = true;
      }
    } catch (err) {
      saved = false;
    }

    feedbackBusy = false;
    if (saved) {
      playSound('ok');
      body.innerHTML = feedbackThanksHtml(key, fileName);
      return;
    }

    /* Sem servidor (ou pasta somente-leitura): entrega o .txt como download. */
    const fallback = [
      `POLITICS 27 — ${cfg.kind === 'bug' ? 'BUG REPORT' : 'SUGESTÃO'}`,
      `De: ${name}`,
      `Quando: ${new Date().toLocaleString('pt-BR')}`,
      '',
      text,
      '',
      'Contexto:',
      ...Object.entries(feedbackMeta()).map(([k, v]) => `  ${k}: ${v}`)
    ].join('\n');
    const blob = new Blob([fallback], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${cfg.kind}-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);

    playSound('ok');
    body.innerHTML = `
      <div class="feedback-thanks download">
        <div class="feedback-heart">♥</div>
        <h3>Obrigado!</h3>
        <p>Não consegui gravar na pasta do jogo (roda sem o servidor local?), então baixei seu relato como <b>${escapeHtml(a.download)}</b>.</p>
        <p class="muted">Coloque o arquivo na pasta <b>${escapeHtml(cfg.folder)}/</b> do Politics 27.</p>
        <div class="feedback-actions">
          <button class="win-btn" id="fb-again" type="button">Enviar outro</button>
        </div>
      </div>
    `;
  });
}

function openFeedback(key) {
  const cfg = FEEDBACK_APPS[key];
  if (!cfg) return;
  const existed = openWindows.has(cfg.windowId);
  const el = openWindow(cfg.windowId, cfg.title, feedbackFormHtml(key), { width: 520, height: 460 });
  if (!existed) bindFeedbackWindow(el.querySelector('.win-body'), key);
  return el;
}

function openBugs() { openFeedback('bugs'); }
function openSuggestions() { openFeedback('suggestions'); }

/* ============================================================
   apoie — apoio via PIX
   ============================================================ */

const PIX_PAYLOAD = '00020126790014BR.GOV.BCB.PIX0136a6c1d303-d491-4828-844b-b66beea82dcf0217Muito Obrigado!!!5204000053039865802BR5925FELIPE ANDRE DE SOUZA SAL6015DUQUE DE CAXIAS62070503***63045419';

function buildRetroPixQrSvg(payload) {
  if (typeof window === 'undefined' || typeof window.qrcode !== 'function') {
    return '<span class="pix-qr-fallback">QR indisponível — use o Pix Copia e Cola.</span>';
  }
  const qr = window.qrcode(0, 'M');
  qr.addData(payload, 'Byte');
  qr.make();

  const count = qr.getModuleCount();
  const quiet = 4;
  const total = count + quiet * 2;
  let finderPath = '';
  let dataPath = '';

  for (let r = 0; r < count; r += 1) {
    for (let c = 0; c < count; c += 1) {
      if (!qr.isDark(r, c)) continue;
      const x = c + quiet;
      const y = r + quiet;
      const isFinder =
        (r < 7 && c < 7) ||
        (r < 7 && c >= count - 7) ||
        (r >= count - 7 && c < 7);
      if (isFinder) finderPath += `M${x} ${y}h1v1h-1z`;
      else dataPath += `M${x} ${y}h1v1h-1z`;
    }
  }

  return `
    <svg class="pix-qr-svg" viewBox="0 0 ${total} ${total}" shape-rendering="crispEdges" role="img" aria-label="QR Code PIX">
      <rect width="${total}" height="${total}" fill="#f7f5eb" />
      <path d="${dataPath}" fill="#0b1020" />
      <path d="${finderPath}" fill="#000080" />
    </svg>
  `.trim();
}

function copyTextFallback(text) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    return navigator.clipboard.writeText(text).catch(() => copyTextWithTextarea(text));
  }
  return Promise.resolve(copyTextWithTextarea(text));
}

function copyTextWithTextarea(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.left = '-9999px';
  document.body.appendChild(ta);
  ta.select();
  try {
    documentcCommand('copy');
  } catch (e) { /* sem permissão */ }
  ta.remove();
}

function bindSupportWindow(body) {
  if (!body || body.dataset.supportBound) return;
  body.dataset.supportBound = '1';

  body.addEventListener('click', async e => {
    const btn = e.target.closest('#pix-copy-payload');
    if (!btn) return;
    await copyTextFallback(PIX_PAYLOAD);
    playSound('ok');
    if (!btn.dataset.origLabel) btn.dataset.origLabel = btn.textContent;
    btn.textContent = 'Copiado! ✓';
    clearTimeout(btn._copyTimer);
    btn._copyTimer = setTimeout(() => {
      btn.textContent = btn.dataset.origLabel;
    }, 2000);
  });
}

function supportContent() {
  return `
    <div class="support-app">
      <div class="support-head">
        <span class="support-heart">${iconSVG('heart')}</span>
        <div>
          <b>Se divertiu um pouquinho? Apoie com qualquer valor</b>
          <p>O Politics 27 é um projeto independente, feito no tempo livre entre um bug e outro.</p>
        </div>
      </div>
      <div class="support-qr-wrap">
        <div class="pix-qr-frame">
          <div class="pix-qr-bar">
            <span>PIX_QR</span>
            <span>97</span>
          </div>
          <div class="pix-qr" id="pix-qr">
            ${buildRetroPixQrSvg(PIX_PAYLOAD)}
          </div>
        </div>
        <div class="support-qr-note">
          <b>Escaneie com o app do seu banco.</b>
          <span class="muted">Qualquer valor é bem-vindo — informe o valor no momento do pagamento.</span>
          <div class="support-copy-actions">
            <button class="win-btn primary" type="button" id="pix-copy-payload">Copiar Pix Copia e Cola</button>
          </div>
        </div>
      </div>
      <p class="support-thanks">Obrigado por jogar. Sério. — Assessor</p>
    </div>
  `;
}

function openSupport() {
  const el = openWindow('apoie', 'Apoiar o projeto', supportContent(), {
    width: 520,
    height: 435,
    centered: true
  });
  bindSupportWindow(el.querySelector('.win-body'));
  return el;
}