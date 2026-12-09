/* ============================================================
   POLITICS 27 — tutorial de primeiro mandato
   Post-its guiados. Cada aplicativo é aberto de verdade; o
   post-it avança fechando o anterior e abrindo o próximo.
   Bloqueia o resto da interface até avançar ou pular.
   ============================================================ */

const TUTORIAL_STEPS = [
  {
    title: 'Bem-vindo ao Politics 27',
    text: 'Você acaba de assumir. Vou abrir cada aplicativo do gabinete, um por um, para você ver o que faz. Clique em “Próximo” para seguir; dá para pular quando quiser.',
    app: null
  },
  {
    title: 'Mensagens',
    text: 'O coração do mandato. Cada e-mail é uma decisão: leia e escolha uma resposta. Ela mexe no caixa, na aprovação, na base e no escândalo. Mensagem sem resposta não gera efeito — mas o eleitor cobra.',
    app: 'inbox'
  },
  {
    title: 'Mapa',
    text: 'Aprovação e risco de cada região. Clique numa região para ver o detalhe e onde vale gastar emenda. O mapa fica laranja quando o eleitor está bravo.',
    app: 'map'
  },
  {
    title: 'Projetos',
    text: 'Os projetos que você aceitou e as pautas estruturantes. É aqui que você avança etapa por etapa, gasta verba e entrega a obra antes do fim do mandato.',
    app: 'projects'
  },
  {
    title: 'Relatorio',
    text: 'O balanço do turno: o que subiu, o que caiu, as manchetes e os alertas de risco. É o primeiro lugar para olhar depois de encerrar um turno.',
    app: 'report'
  },
  {
    title: 'Jornal',
    text: 'As edições do jornal do seu governo. Os colunistas lembram como você os tratou — e escrevem de acordo.',
    app: 'journal'
  },
  {
    title: 'Pesquisa',
    text: 'O tracking de intenção de voto a cada turno. Serve para saber se você venceria a eleição se ela fosse hoje.',
    app: 'polls'
  },
  {
    title: 'Planilha',
    text: 'O fechamento da verba do turno: saúde, segurança, obras ou comunicação. Também é onde você pode pegar empréstimo — e herdar a parcela.',
    app: 'budget'
  },
  {
    title: 'Carreira',
    text: 'Sua galeria de mandatos, selos conquistados, capital político e a árvore de perks do NG+. No Modo Carreira, cada vitória abre o próximo cargo.',
    app: 'career'
  },
  {
    title: 'Gabinete',
    text: 'O elenco: humor, confiança e o Conselho de Ministros. Clique em um retrato para abrir a ficha funcional de cada personagem.',
    app: 'gabinete'
  },
  {
    title: 'Arquivo',
    text: 'Memória do mandato: e-mails respondidos, slots de save e o código exportável para mandar o mandato para um amigo.',
    app: 'archive'
  },
  {
    title: 'Computador',
    text: 'Abre o C:\\GABINETE: semente, arquivos do sistema e o NAO_ABRA.TXT. Sim, você vai abrir.',
    app: 'computer'
  },
  {
    title: 'Calendário',
    text: 'O cronograma completo do mandato: votações, cobranças de promessa, propostas de projeto e a eleição final.',
    app: 'calendar'
  },
  {
    title: 'bugs',
    text: 'Achou um bug? Escreva seu nome e o que aconteceu (até 300 caracteres). O relato vira um arquivo .txt na pasta bugs/ do jogo, para o desenvolvedor ler.',
    app: 'bugs'
  },
  {
    title: 'Sugestoes',
    text: 'Tem ideia de evento, personagem ou mecânica? Mande aqui. Também vira um .txt na pasta sugestoes/ do jogo.',
    app: 'suggestions'
  },
  {
    title: 'Agora é com você',
    text: 'Você pode rever este tutorial quando quiser no Ajuda. Abra o Mensagens e comece a governar. Quando terminar as decisões do turno, use “Encerrar turno” na barra de tarefas.',
    app: null
  }
];

const TUTORIAL_NOTE_RESERVE = 200;
let tutorialState = null;

function tutorialLayer() {
  return document.getElementById('tutorial-layer');
}

function openTutorialApp(appId) {
  if (!tutorialState || !appId) return;
  Array.from(openWindows.keys()).forEach(id => {
    if (id !== appId) closeWindow(id);
  });
  if (!openWindows.has(appId)) openApp(appId);
  tutorialState.appId = appId;
}

function closeTutorialApp() {
  if (!tutorialState) return;
  const id = tutorialState.appId;
  tutorialState.appId = null;
  if (id && openWindows.has(id)) closeWindow(id);
}

function tutorialAppWindow() {
  if (!tutorialState || !tutorialState.appId) return null;
  const w = openWindows.get(tutorialState.appId);
  return w ? w.el : null;
}

function layoutTutorialForStep() {
  const layer = tutorialLayer();
  if (!layer || !tutorialState) return;
  const step = TUTORIAL_STEPS[tutorialState.index];
  const note = layer.querySelector('.tutorial-note');
  if (!note) return;
  const nh = note.offsetHeight || 200;
  const nw = note.offsetWidth || 330;
  const winEl = tutorialAppWindow();

  if (!step.app || !winEl) {
    layer.classList.add('dim');
    note.classList.add('centered');
    note.style.left = '';
    note.style.top = '';
    if (winEl) {
      winEl.style.left = '8px';
      winEl.style.top = '8px';
      winEl.style.width = '';
      winEl.style.height = '';
    }
    return;
  }

  layer.classList.remove('dim');
  note.classList.remove('centered');

  const layerRect = document.getElementById('windows-layer').getBoundingClientRect();
  const taskbarH = 46;
  const bottomLimit = window.innerHeight - taskbarH - 10;
  const noteY = Math.max(10, bottomLimit - nh);

  note.style.left = '14px';
  note.style.top = noteY + 'px';

  const appTop = layerRect.top + 8;
  const maxWindowWidth = Math.max(320, layerRect.width - 16);
  const roomAboveNote = noteY - 10 - appTop;
  const height = roomAboveNote >= 220
    ? roomAboveNote
    : Math.max(190, layerRect.height - 16);

  winEl.classList.remove('maximized');
  winEl.style.left = '8px';
  winEl.style.top = '8px';
  winEl.style.width = Math.min(maxWindowWidth, 760) + 'px';
  winEl.style.height = height + 'px';

  /* Em telas baixas o post-it cobre a parte de baixo da janela:
     mantém o post-it legível e a janela rolável por trás. */
  if (roomAboveNote < 220) {
    note.style.top = Math.max(10, window.innerHeight - taskbarH - nh - 10) + 'px';
  }
}

function renderTutorial() {
  const layer = tutorialLayer();
  if (!layer || !tutorialState) return;
  const step = TUTORIAL_STEPS[tutorialState.index];
  const last = tutorialState.index >= TUTORIAL_STEPS.length - 1;
  layer.innerHTML = `
    <div class="tutorial-note" role="dialog" aria-modal="true" aria-label="Tutorial: ${escapeHtml(step.title)}">
      <span class="tutorial-pin" aria-hidden="true"></span>
      <div class="tutorial-kicker">TUTORIAL · ${tutorialState.index + 1}/${TUTORIAL_STEPS.length}</div>
      <h3 class="tutorial-title">${escapeHtml(step.title)}</h3>
      <p class="tutorial-text">${escapeHtml(step.text)}</p>
      <div class="tutorial-actions">
        <button class="win-btn primary" id="tutorial-next" type="button">${last ? 'Começar a governar' : 'Próximo'}</button>
        <button class="win-btn" id="tutorial-skip" type="button">Pular tutorial</button>
      </div>
    </div>
  `;
  if (step.app) openTutorialApp(step.app);
  else closeTutorialApp();
  layer.querySelector('#tutorial-next').addEventListener('click', tutorialNext);
  layer.querySelector('#tutorial-skip').addEventListener('click', stopTutorial);
  requestAnimationFrame(layoutTutorialForStep);
  setTimeout(layoutTutorialForStep, 40);
}

function tutorialNext() {
  if (!tutorialState) return;
  tutorialState.index += 1;
  if (tutorialState.index >= TUTORIAL_STEPS.length) { stopTutorial(); return; }
  playSound('click');
  renderTutorial();
}

function tutorialKeyHandler(e) {
  if (!tutorialState) return;
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    e.stopImmediatePropagation();
    tutorialNext();
  } else if (e.key === 'Escape' || e.key === 'Tab') {
    e.preventDefault();
    e.stopImmediatePropagation();
  }
}

function startTutorial(opts = {}) {
  if (!G) return;
  if (tutorialState) return;
  tutorialState = { index: 0, appId: null };
  if (typeof window !== 'undefined' && window._tutorialKeyHandler) {
    window.removeEventListener('keydown', window._tutorialKeyHandler, true);
  }
  const desktop = document.getElementById('desktop');
  if (desktop) desktop.classList.add('tutorial-active');
  Array.from(openWindows.keys()).forEach(id => closeWindow(id));
  const layer = document.createElement('div');
  layer.id = 'tutorial-layer';
  layer.className = 'tutorial-layer';
  document.body.appendChild(layer);
  window._tutorialKeyHandler = tutorialKeyHandler;
  window.addEventListener('keydown', tutorialKeyHandler, true);
  window.addEventListener('resize', layoutTutorialForStep);
  renderTutorial();
}

function stopTutorial() {
  if (!tutorialState) return;
  const appId = tutorialState.appId;
  tutorialState = null;
  if (window._tutorialKeyHandler) {
    window.removeEventListener('keydown', window._tutorialKeyHandler, true);
    window._tutorialKeyHandler = null;
  }
  window.removeEventListener('resize', layoutTutorialForStep);
  if (appId && openWindows.has(appId)) closeWindow(appId);
  const desktop = document.getElementById('desktop');
  if (desktop) desktop.classList.remove('tutorial-active');
  const layer = tutorialLayer();
  if (layer) layer.remove();
  if (G && !openWindows.has('inbox')) openInbox();
  if (typeof playSound === 'function') playSound('ok');
}

function tutorialIsOpen() {
  return !!tutorialState;
}

function restartTutorial() {
  if (typeof stopTutorial === 'function') stopTutorial();
  startTutorial();
}
