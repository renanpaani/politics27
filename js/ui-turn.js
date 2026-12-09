/* ============================================================
   POLITICS 27 — turnos, crises, eleição e final
   ============================================================ */

/* ---------- arcos da equipe por limiar de confiança ---------- */
const TEAM_ARCS = [
  {
    id: 'vania_leal',
    test: s => (s.trust.vania ?? 55) >= 68,
    title: () => 'Vânia quer a articulação de vez',
    text: () => 'A chefe de gabinete chega com uma lista de votos já costurada. Ela pede carta branca — e lembra, sem citar, de tudo o que guardou.',
    options: [
      { label: 'Dar carta branca a Vânia', hint: 'Base +2 · Escândalo +1 · Confiança +6', e: { alerj: 2, esc: 1, trust: { vania: 6 } }, subject: 'Carta branca para Vânia', result: 'Vânia assume a articulação sem intermediários. O gabinete anda mais rápido e fala menos.' },
      { label: 'Dividir a lista com a base', hint: 'Base +1 · Aprovação +1 · Confiança +2', e: { alerj: 1, aprAll: 1, trust: { vania: 2 } }, subject: 'Lista de Vânia na base', result: 'A base recebe a lista em partes. Vânia aceita; a desconfiança fica.' },
      { label: 'Recusar e manter o controle', hint: 'Confiança −8 · Aprovação −1', e: { trust: { vania: -8 }, aprAll: -1 }, subject: 'Vânia contida', result: 'Você segura a articulação. Vânia obedece e arquiva.' }
    ]
  },
  {
    id: 'otavio_atrito',
    test: s => (s.trust.otavio ?? 50) < 32,
    title: () => 'Otávio Monteiro ameaça deixar a Fazenda',
    text: () => 'O secretário da Fazenda escreveu um pedido de demissão com data em branco. O caixa está curto e ele quer saber se o governo tem plano.',
    options: [
      { label: 'Segurar Otávio com verba e promessa', hint: 'Caixa −0,20 bi · Confiança +12 · Aprovação +1', e: { caixa: -0.2, trust: { otavio: 12 }, aprAll: 1 }, subject: 'Otávio permanece', result: 'Otávio fica. A planilha ganha fôlego e a Fazenda ganha espaço.' },
      { label: 'Aceitar a demissão e nomear um técnico', hint: 'Brasília −2 · Confiança −6 · Risco contas −3', e: { bras: -2, trust: { otavio: -6 }, risk: { contas: -3 } }, subject: 'Saída de Otávio', result: 'O técnico chega com planilha e sem capital político. O mercado aprova pela metade.' },
      { label: 'Cobrar lealdade publicamente', hint: 'Confiança −12 · Escândalo +2', e: { trust: { otavio: -12 }, esc: 2 }, subject: 'Otávio cobrado em público', result: 'A coletiva vira espetáculo. Otávio fica mais um mês e nunca mais sugere nada.' }
    ]
  },
  {
    id: 'braga_linha_dura',
    test: s => (s.trust.braga ?? 50) >= 72,
    title: () => 'Coronel Braga quer operação de choque',
    text: () => 'O secretário de Segurança apresenta um plano de ocupação com 300 homens e prazo de uma semana. A Igreja e a OAB já sabem.',
    options: [
      { label: 'Autorizar a operação', hint: 'Segurança +4 · Aprovação −2 · Risco segurança −4', e: { seg: 4, aprAll: -2, risk: { seguranca: -4 } }, subject: 'Operação de choque', result: 'A ocupação sai. O indicador melhora e as manchetes de direitos humanos também aparecem.' },
      { label: 'Negociar uma versão menor', hint: 'Caixa −0,15 bi · Segurança +2 · Confiança +3', e: { caixa: -0.15, seg: 2, trust: { braga: 3 } }, subject: 'Operação reduzida', result: 'A operação vira ação pontual. Braga resmunga e cumpre.' },
      { label: 'Vetar o plano e apostar em inteligência', hint: 'Segurança −2 · Aprovação +1 · Confiança −10', e: { seg: -2, aprAll: 1, trust: { braga: -10 } }, subject: 'Plano de choque vetado', result: 'Você veta a ocupação. Braga entrega o cargo de confiança em silêncio.' }
    ]
  },
  {
    id: 'beatriz_estafa',
    test: s => (s.trust.beatriz ?? 50) < 30,
    title: () => 'Dra. Beatriz está no limite',
    text: () => 'A secretária de Saúde aparece em rede nacional com olheiras e números. O hospital de campanha não fecha e ela pede socorro — ou demissão.',
    options: [
      { label: 'Liberar verba emergencial para a Saúde', hint: 'Caixa −0,25 bi · Aprovação +2 · Confiança +10', e: { caixa: -0.25, aprAll: 2, trust: { beatriz: 10 } }, subject: 'Verba emergencial na Saúde', result: 'O hospital respira. O caixa tosse, mas a fila anda.' },
      { label: 'Colocar a comunicação à disposição', hint: 'Aprovação +1 · Confiança +4', e: { aprAll: 1, trust: { beatriz: 4 } }, subject: 'Apoio à Secretaria de Saúde', result: 'A comunicação segura o desgaste. A causa continua sem verba.' },
      { label: 'Substituir a secretária por um gestor de crise', hint: 'Confiança −8 · Brasília +1', e: { trust: { beatriz: -8 }, bras: 1 }, subject: 'Troca na Saúde', result: 'O gestor de crise chega com cronograma. Beatriz sai com razão.' }
    ]
  }
];

function getTeamArc(id) {
  return TEAM_ARCS.find(a => a.id === id) || null;
}

function queueTeamArcs(s) {
  if (!s || s.gameOver) return;
  if (s.flags && s.flags.pendingArc) return;
  if ((s.turn || 0) < 4) return;
  if (!Array.isArray(s.teamArcsFired)) s.teamArcsFired = [];
  const arc = TEAM_ARCS.find(a => !s.teamArcsFired.includes(a.id) && a.test(s));
  if (!arc) return;
  s.teamArcsFired.push(arc.id);
  s.flags.pendingArc = { id: 'team', beat: arc.id };
}

/* ---------- início de trimestre ---------- */

function startTurn() {
  if (!G || G.gameOver) return;

  G.processing = false;
  G.crisisResolving = false;
  G.crisisPending = null;
  G.eventResolving = false;
  G.eventPending = null;
  G.turnStart = snapshotState(G);
  G.turnNotes = [];

  const pendingDeltas = applyPending(G);
  if (pendingDeltas.length) {
    G.turnNotes.push(`Contas do passado: ${pendingDeltas.join(' · ')}`);
  }

  const scheduledNotes = typeof processScheduled === 'function' ? processScheduled(G) : [];
  scheduledNotes.forEach(note => G.turnNotes.push(note));
  if (typeof queueTeamArcs === 'function') queueTeamArcs(G);

  /* Dominó agendado: vira a crise pendente deste período. */
  if (G.flags && G.flags.pendingChildCrisis && !G.crisisPending) {
    const child = typeof CRISES !== 'undefined' ? CRISES.find(c => c.id === G.flags.pendingChildCrisis) : null;
    if (child) {
      G.crisisPending = child;
      delete G.flags.pendingChildCrisis;
    }
  }

  /* Duas crises no mesmo período viram um Gabinete de Crise. */
  if (G.crisisPending && !G.flags.crisisCabinet) {
    const extra = drawCrisis(G);
    if (extra) {
      G.flags.crisisCabinet = [G.crisisPending.id, extra.id];
      G.crisisPending = null;
    }
  }

  const emails = getEmailsForTurn(G);
  G.inbox = emails.map(email => ({
    id: email.id,
    email,
    turn: G.turn,
    resolved: false,
    read: false,
    chosen: null,
    label: '',
    result: '',
    deltas: []
  }));
  if (!G.emailLog) G.emailLog = [];
  G.inbox.forEach(entry => {
    if (!G.emailLog.some(x => x.id === entry.id)) G.emailLog.push(entry);
  });

  refreshAll();
  updateTaskbar();
  openInbox();

  setTimeout(() => {
    if (!G || G.gameOver) return;
    if (pendingDeltas.length) {
      showAssessorBubble(`Chefe, chegou a conta do passado: ${pendingDeltas.join(' · ')}.`);
    } else {
      showAssessorBubble(getForecast(G.turn % 4, G));
    }
  }, 650);

  let crisis = null;
  let urgentEvent = null;
  if (G.turn > 0 && !G.flags.crisisCabinet) {
    if (G.crisisPending) {
      crisis = G.crisisPending;
    } else {
      crisis = drawCrisis(G);
      if (crisis) {
        G.crisisPending = crisis;
      } else {
        urgentEvent = drawUrgentEvent(G);
        if (urgentEvent) G.eventPending = urgentEvent;
      }
    }
  }

  const riskAlerts = typeof checkRiskAlerts === 'function' ? checkRiskAlerts(G) : [];
  const proposal = typeof drawProjectProposal === 'function' ? drawProjectProposal(G) : null;
  const review = getPromiseReviewForTurn(G);
  setTimeout(() => {
    if (!G || G.gameOver) return;
    runTurnInterrupts(proposal, review, crisis, urgentEvent, riskAlerts);
  }, 1100);
}

function getPromiseReviewForTurn(s) {
  if (!s || !Array.isArray(s.promises) || !s.promises.length) return null;
  if (typeof PROMISE_REVIEW_TURNS === 'undefined' || typeof PROMISE_REVIEWS === 'undefined') return null;
  const idx = PROMISE_REVIEW_TURNS.indexOf(s.turn);
  if (idx < 0) return null;
  const promiseId = s.promises && s.promises[idx];
  if (!promiseId) return null;
  if (Array.isArray(s.promiseReviewsDone) && s.promiseReviewsDone.includes(promiseId)) return null;
  const promise = PROMISES.find(p => p.id === promiseId);
  const spec = PROMISE_REVIEWS[promiseId];
  if (!promise || !spec) return null;
  return { promise, spec, idx };
}

function showRiskAlert(alerts) {
  const rows = alerts.map(a => {
    const label = (typeof RISK_LABELS !== 'undefined' && RISK_LABELS[a.area]) || a.area;
    const hint = (typeof RISK_HINTS !== 'undefined' && RISK_HINTS[a.area]) || '';
    const level = a.level >= 75 ? 'alerta vermelho' : 'atenção';
    return `<li><b>${escapeHtml(label)}</b> em ${Math.round(a.value)}/100 — ${escapeHtml(level)}. ${escapeHtml(hint)}</li>`;
  }).join('');
  return showModal({
    title: 'Defesa Civil · boletim preventivo',
    body: `<div class="help-text"><p>O monitoramento cruzou o limiar antes da crise. Ainda dá tempo de agir.</p><ul>${rows}</ul><p class="muted">Reduza o risco com projetos, emendas e decisões de e-mail.</p></div>`,
    actions: [{ label: 'Anotado', value: true, primary: true }],
    className: 'narrow'
  });
}

function showBlackSwan() {
  if (!G || !G.blackSwan) return Promise.resolve();
  const swan = (typeof BLACK_SWANS !== 'undefined' ? BLACK_SWANS.find(x => x.id === G.blackSwan.id) : null) || (typeof BLACK_SWANS !== 'undefined' ? BLACK_SWANS[0] : null);
  if (!swan) return Promise.resolve();
  G.flags.blackSwanDone = true;
  const deltas = applyEffects(G, swan.effects);
  G.history.push({
    turn: G.turn,
    subject: swan.title,
    label: 'Cisne negro',
    deltas: deltas.slice(),
    result: swan.body
  });
  refreshAll();
  return showModal({
    title: 'Cisne negro · ' + swan.title,
    body: `<div class="help-text"><p>${escapeHtml(swan.body)}</p><div class="delta">${deltas.map(escapeHtml).join(' · ')}</div></div>`,
    actions: [{ label: 'Enfrentar', value: true, primary: true }],
    className: 'wide crisis-modal',
    error: true
  });
}

/* ---------- Emenda-bomba, MP e veto (agendador) ---------- */

function dropActiveProject(id) {
  if (!G || !Array.isArray(G.activeProjects)) return;
  G.activeProjects = G.activeProjects.filter(p => p.id !== id);
}

function scheduledChoiceModal({ kicker, title, text, options, className = 'wide review-modal' }) {
  return new Promise(resolve => {
    if (!G || G.gameOver) { resolve(); return; }
    const optsHtml = options.map((o, i) => `
      <button class="option-btn" data-sched-opt="${i}" type="button">
        <b>${escapeHtml(o.label)}</b>
        ${o.hint ? `<span class="opt-cost">${escapeHtml(o.hint)}</span>` : ''}
      </button>
    `).join('');
    const backdrop = createModal({
      title: escapeHtml(title),
      body: `
        <div class="event-banner review">${escapeHtml(kicker)}</div>
        <div class="error-body"><p>${escapeHtml(text)}</p></div>
        <div class="email-options" style="margin-top:10px">${optsHtml}</div>
        <p class="muted" style="font-size:11px;margin-bottom:0">Esta janela não fecha até você decidir.</p>
      `,
      className
    });
    const closeBtn = backdrop.querySelector('[data-modal-close]');
    if (closeBtn) closeBtn.style.display = 'none';
    backdrop.querySelectorAll('[data-sched-opt]').forEach(btn => {
      btn.addEventListener('click', async () => {
        if (btn.disabled) return;
        backdrop.querySelectorAll('[data-sched-opt]').forEach(b => { b.disabled = true; });
        const opt = options[Number(btn.dataset.schedOpt)];
        closeModal(backdrop);
        const eff = typeof opt.e === 'function' ? opt.e(G) : opt.e;
        const deltas = applyEffects(G, eff || {});
        if (opt.dropProject) dropActiveProject(opt.dropProject);
        G.history.push({
          turn: G.turn,
          subject: opt.subject,
          label: opt.label,
          deltas: deltas.slice(),
          result: opt.result
        });
        refreshAll();
        await showResult(opt.result, deltas);
        resolve();
      });
    });
  });
}

async function showPoisonPill() {
  const p = G && G.flags ? G.flags.poisonPill : null;
  if (!p) return;
  delete G.flags.poisonPill;
  await scheduledChoiceModal({
    kicker: 'EMENDA-BOMBA NA MESA',
    title: `Jabuti no projeto — ${p.title}`,
    text: `A oposição acoplou uma emenda cara ao projeto "${p.title}". O texto pode passar, mas a conta e o desgaste vêm junto.`,
    options: [
      {
        label: 'Aceitar a emenda e pagar o jabuti',
        hint: 'Caixa −0,25 bi · Aprovação −1 · Base +2',
        e: { caixa: -0.25, aprAll: -1, alerj: 2 },
        subject: `Emenda-bomba — ${p.title}`,
        result: 'O projeto anda com o jabuti. A base aplaude; o caixa reclama.'
      },
      {
        label: 'Brigar no plenário para retirar a emenda',
        hint: 'Base −3 · Aprovação +1',
        e: { alerj: -3, aprAll: 1 },
        subject: `Emenda-bomba — ${p.title}`,
        result: 'A emenda cai, mas a base cobra o desgaste e a oposição ganha o vídeo.'
      },
      {
        label: 'Deixar o projeto morrer na comissão',
        hint: 'Aprovação −2 · Base +1 · Projeto sai da carteira',
        e: { aprAll: -2, alerj: 1 },
        dropProject: p.projectId,
        subject: `Emenda-bomba — ${p.title}`,
        result: 'O projeto morre na comissão. A conta não veio, mas a entrega também não.'
      }
    ]
  });
}

async function showMpExpire() {
  const p = G && G.flags ? G.flags.mpExpire : null;
  if (!p) return;
  delete G.flags.mpExpire;
  await scheduledChoiceModal({
    kicker: 'MEDIDA PROVISÓRIA NO PRAZO',
    title: `MP caducando — ${p.title}`,
    text: `A MP que tirou o projeto "${p.title}" do papel perde validade se o Congresso não ratificar. Reeditar custa caro; negociar custa base.`,
    options: [
      {
        label: 'Reeditar a medida provisória',
        hint: 'Caixa −0,30 bi',
        e: { caixa: -0.3 },
        subject: `MP — ${p.title}`,
        result: 'A MP é reeditada. O Diário Oficial agradece; o Tesouro, nem tanto.'
      },
      {
        label: 'Negociar a ratificação com o Congresso',
        hint: 'Base −2 · Brasília −1',
        e: { alerj: -2, bras: -1 },
        subject: `MP — ${p.title}`,
        result: 'O Congresso ratifica com emendas. A base perde um pouco; a MP sobrevive.'
      },
      {
        label: 'Deixar a MP caducar',
        hint: 'Aprovação −2 · Projeto sai da carteira',
        e: { aprAll: -2 },
        dropProject: p.projectId,
        subject: `MP — ${p.title}`,
        result: 'A MP caduca. O projeto volta à estaca zero e o eleitor sente o cheiro de indecisão.'
      }
    ]
  });
}

async function showVetoOverride() {
  const p = G && G.flags ? G.flags.vetoPending : null;
  if (!p) return;
  delete G.flags.vetoPending;
  const committee = typeof getCommitteeCfg === 'function' ? getCommitteeCfg(G) : null;
  const bonus = committee && committee.perk ? (Number(committee.perk.vetoBonus) || 0) : 0;
  await scheduledChoiceModal({
    kicker: 'VETO DO EXECUTIVO',
    title: `Veto ao projeto — ${p.title}`,
    text: `O Executivo vetou um artigo do projeto "${p.title}". O veto volta ao plenário e a sua base quer saber se vale a briga.`,
    options: [
      {
        label: 'Mobilizar a base e derrubar o veto',
        hint: `Base −${Math.max(1, 3 - bonus)} · Aprovação +3 · Brasília −2`,
        e: { alerj: -Math.max(1, 3 - bonus), aprAll: 3, bras: -2 },
        subject: `Veto — ${p.title}`,
        result: 'O veto cai no painel. A entrega vira vitória política; o Executivo anota o nome.'
      },
      {
        label: 'Negociar um acordo com o Palácio',
        hint: 'Caixa −0,10 bi · Brasília +2 · Aprovação +1',
        e: { caixa: -0.1, bras: 2, aprAll: 1 },
        subject: `Veto — ${p.title}`,
        result: 'O acordo preserva parte do texto. Ninguém comemora, mas o projeto respira.'
      },
      {
        label: 'Aceitar o veto',
        hint: 'Aprovação −2 · Brasília +1',
        e: { aprAll: -2, bras: 1 },
        subject: `Veto — ${p.title}`,
        result: 'O veto é mantido. A base engole seco e a oposição chama de recuo.'
      }
    ]
  });
}

async function showPendingArc() {
  const p = G && G.flags ? G.flags.pendingArc : null;
  if (!p) return;
  delete G.flags.pendingArc;

  if (p.id === 'bruno' && p.beat === 1) {
    await scheduledChoiceModal({
      kicker: 'ARCO DO ADVERSÁRIO',
      title: 'Bruno Machado lança pré-candidatura',
      text: 'A liderança da oposição anunciou que disputará a próxima eleição. Sua bancada quer uma resposta antes que o noticiário escolha o enquadramento.',
      options: [
        {
          label: 'Responder com entregas e números',
          hint: 'Caixa −0,10 bi · Aprovação +2 · Bruno −3',
          e: { caixa: -0.1, aprAll: 2, trust: { bruno: -3 } },
          subject: 'Bruno lança pré-candidatura',
          result: 'Você responde com planilha e obra. Bruno responde com carisma. A planilha ganha o caderno econômico.'
        },
        {
          label: 'Atacar de volta no palanque',
          hint: 'Capital +1 · Escândalo +2 · Bruno −8',
          e: { apr: { capital: 1 }, esc: 2, trust: { bruno: -8 } },
          subject: 'Bruno lança pré-candidatura',
          result: 'O ataque rende clipe e inimizade. Bruno agradece a audiência.'
        },
        {
          label: 'Ignorar e governar',
          hint: 'Capital −2 · Bruno +2',
          e: { apr: { capital: -2 }, trust: { bruno: 2 } },
          subject: 'Bruno lança pré-candidatura',
          result: 'Você ignora. A oposição ocupa o espaço e o eleitor da Capital acha que você sumiu.'
        }
      ]
    });
    return;
  }

  if (p.id === 'bruno' && p.beat === 2) {
    const canDossier = G.esc >= 20;
    await scheduledChoiceModal({
      kicker: 'ARCO DO ADVERSÁRIO',
      title: 'Bruno quer ser vice — ou quer o seu lugar',
      text: 'Bruno Machado oferece a chapa como vice. O gesto é generoso, o histórico é curto e o dossiê na gaveta é seu.',
      options: [
        {
          label: 'Aceitar Bruno como vice',
          hint: 'Base +3 · Aprovação +1 · Bruno +15',
          e: { alerj: 3, aprAll: 1, trust: { bruno: 15 } },
          subject: 'Bruno como vice',
          result: 'A chapa fica mais larga e mais imprevisível. O vice sorri no palanque e conta os votos.'
        },
        {
          label: 'Recusar e manter distância',
          hint: 'Base −1 · Aprovação −1 · Bruno −6',
          e: { alerj: -1, aprAll: -1, trust: { bruno: -6 } },
          subject: 'Bruno como vice',
          result: 'A recusa é elegante. A oposição chama de medo e o noticiário de "ruptura".'
        },
        ...(canDossier ? [{
          label: 'Usar o dossiê contra ele',
          hint: 'Escândalo +5 · Base +2 · Aprovação +2 · Bruno −20',
          e: { esc: 5, alerj: 2, aprAll: 2, trust: { bruno: -20 } },
          subject: 'Dossiê contra Bruno',
          result: 'O dossiê vaza na hora certa. Bruno recua; a PF anota o seu método.'
        }] : [])
      ]
    });
    return;
  }

  /* Arco do Bruno — terceiro ato: indiciamento, conforme o que você plantou. */
  if (p.id === 'bruno' && p.beat === 3) {
    const dirty = G.esc >= 35 || (G.trust.bruno ?? 20) < 10;
    const indicted = dirty || G.esc >= 20;
    await scheduledChoiceModal({
      kicker: 'ARCO DO ADVERSÁRIO',
      title: indicted ? 'Bruno Machado é indiciado' : 'Bruno Machado escapa do inquérito',
      text: indicted
        ? 'A operação que começou na sua gaveta chegou ao gabinete do adversário. Bruno foi indiciado — e o seu nome aparece nas entrelinhas do inquérito.'
        : 'O inquérito contra Bruno foi arquivado por falta de provas. Ele sai sorrindo e promete responder "na Justiça e nas urnas".',
      options: indicted ? [
        {
          label: 'Deixar a Justiça trabalhar em silêncio',
          hint: 'Aprovação +2 · Base +1 · Escândalo −2',
          e: { aprAll: 2, alerj: 1, esc: -2 },
          subject: 'Bruno indiciado',
          result: 'Você não comenta. O silêncio, em ano eleitoral, soa como estadista.'
        },
        {
          label: 'Blindar o aliado no plenário',
          hint: 'Escândalo +5 · Base +3 · Bruno +18',
          e: { esc: 5, alerj: 3, trust: { bruno: 18 } },
          subject: 'Bruno indiciado',
          result: 'A base fecha questão. O Ministério Público anota mais um nome na folha.'
        },
        {
          label: 'Usar o indiciamento na campanha',
          hint: 'Capital +3 · Aprovação +1 · Escândalo +3 · Bruno −15',
          e: { apr: { capital: 3 }, aprAll: 1, esc: 3, trust: { bruno: -15 } },
          subject: 'Bruno indiciado',
          result: 'O material vira programa eleitoral. Rende voto e rende inquérito.'
        }
      ] : [
        {
          label: 'Cobrar explicações públicas',
          hint: 'Aprovação +2 · Bruno −6',
          e: { aprAll: 2, trust: { bruno: -6 } },
          subject: 'Inquérito de Bruno arquivado',
          result: 'Você cobra transparência. A oposição chama de perseguição.'
        },
        {
          label: 'Virar a página e governar',
          hint: 'Caixa +0,10 bi · Bruno +4',
          e: { caixa: 0.1, trust: { bruno: 4 } },
          subject: 'Inquérito de Bruno arquivado',
          result: 'Você deixa o assunto morrer. A imprensa acha a decisão madura. A militância, covarde.'
        },
        {
          label: 'Reabrir o dossiê na imprensa',
          hint: 'Escândalo +4 · Bruno −12 · Aprovação −1',
          e: { esc: 4, trust: { bruno: -12 }, aprAll: -1 },
          subject: 'Dossiê contra Bruno',
          result: 'A manchete sai. O adversário sangra e o seu método também.'
        }
      ]
    });
    return;
  }

  /* Arcos da equipe disparados por limiar de confiança. */
  if (p.id === 'team' && p.beat) {
    const arc = typeof getTeamArc === 'function' ? getTeamArc(p.beat) : null;
    if (!arc) return;
    const options = arc.options.map(o => ({
      ...o,
      e: typeof o.e === 'function' ? o.e(G) : o.e
    }));
    await scheduledChoiceModal({
      kicker: 'ARCO DA EQUIPE',
      title: arc.title(G),
      text: arc.text(G),
      options
    });
    return;
  }

  /* Arco da equipe: Vânia cobra espaço. */
  await scheduledChoiceModal({
    kicker: 'ARCO DA EQUIPE',
    title: 'Dra. Vânia Porto pede para conversar',
    text: 'A chefe de gabinete quer mais poder na articulação — ou explicações sobre o que anda vazando para a imprensa.',
    options: [
      {
        label: 'Dar mais espaço a Vânia',
        hint: 'Base +1 · Caixa −0,05 bi · Confiança +8',
        e: { alerj: 1, caixa: -0.05, trust: { vania: 8 } },
        subject: 'Conversa com a chefia de gabinete',
        result: 'Vânia assume a articulação. O gabinete funciona melhor e fala menos.'
      },
      {
        label: 'Afastar Vânia do círculo',
        hint: 'Confiança −10 · Escândalo +2',
        e: { trust: { vania: -10 }, esc: 2 },
        subject: 'Conversa com a chefia de gabinete',
        result: 'Vânia sai do círculo. Ela sabe onde ficam os arquivos — e quem os leu.'
      },
      {
        label: 'Ignorar o pedido',
        hint: 'Confiança −4',
        e: { trust: { vania: -4 } },
        subject: 'Conversa com a chefia de gabinete',
        result: 'O pedido fica sem resposta. A chefia de gabinete também.'
      }
    ]
  });
}

async function showCrisisCabinet() {
  const ids = G && G.flags ? G.flags.crisisCabinet : null;
  if (!ids) return;
  delete G.flags.crisisCabinet;
  const crises = ids.map(id => (typeof CRISES !== 'undefined' ? CRISES.find(c => c.id === id) : null)).filter(Boolean);
  if (!crises.length) return;
  const areas = [...new Set(crises.map(c => c.riskArea).filter(Boolean))];
  const areaLabels = areas.map(a => (typeof RISK_LABELS !== 'undefined' && RISK_LABELS[a]) || a).join(' e ') || 'emergência';
  const reduce = {};
  areas.forEach(a => { reduce[a] = -5; });
  const worsen = {};
  areas.forEach(a => { worsen[a] = 4; });

  await scheduledChoiceModal({
    kicker: 'GABINETE DE CRISE — DUAS FRENTES',
    title: `Duas crises ao mesmo tempo — ${areaLabels}`,
    text: `O gabinete não tem equipe para tudo. ${crises.map(c => c.title).join(' e ')} exigem decisão na mesma noite.`,
    options: [
      {
        label: 'Mobilizar tudo e dividir as equipes',
        hint: 'Caixa −0,60 bi · Aprovação −1 · Segurança −1 · Risco das áreas cai',
        e: { caixa: -0.6, aprAll: -1, seg: -1, risk: reduce },
        subject: `Gabinete de crise — ${areaLabels}`,
        result: 'As duas frentes recebem equipe. O caixa sente; as áreas respiram.'
      },
      {
        label: `Priorizar ${crises[0].title}`,
        hint: 'Caixa −0,30 bi · Aprovação −1 · Segurança −1 · Uma área fica esperando',
        e: { caixa: -0.3, aprAll: -1, seg: -1, risk: { [crises[0].riskArea || areas[0]]: -5 } },
        subject: `Gabinete de crise — ${areaLabels}`,
        result: 'Uma frente é atendida; a outra aprende a esperar e a reclamar no jornal.'
      },
      {
        label: `Priorizar ${crises[1] ? crises[1].title : 'a segunda frente'}`,
        hint: 'Caixa −0,30 bi · Aprovação −1 · Segurança −1 · A outra fica esperando',
        e: { caixa: -0.3, aprAll: -1, seg: -1, risk: { [(crises[1] && crises[1].riskArea) || areas[areas.length - 1]]: -5 } },
        subject: `Gabinete de crise — ${areaLabels}`,
        result: 'A segunda frente recebe a equipe. A primeira não perdoa.'
      },
      {
        label: 'Administrar o caos e culpar o governo federal',
        hint: 'Caixa −0,15 bi · Aprovação −3 · Segurança −2 · Risco sobe',
        e: { caixa: -0.15, aprAll: -3, seg: -2, risk: worsen },
        subject: `Gabinete de crise — ${areaLabels}`,
        result: 'O pronunciamento é firme. A água continua subindo e o telefone não para.'
      }
    ]
  });
}

async function runTurnInterrupts(proposal, review, crisis, urgentEvent, riskAlerts = []) {
  if (!G || G.gameOver) return;
  if (riskAlerts && riskAlerts.length) {
    await showRiskAlert(riskAlerts);
    if (!G || G.gameOver) return;
  }
  if (G.blackSwan && G.turn === G.blackSwan.turn && !G.flags.blackSwanDone) {
    await showBlackSwan();
    if (!G || G.gameOver) return;
  }
  if (G.flags && G.flags.poisonPill) {
    await showPoisonPill();
    if (!G || G.gameOver) return;
  }
  if (G.flags && G.flags.mpExpire) {
    await showMpExpire();
    if (!G || G.gameOver) return;
  }
  if (G.flags && G.flags.vetoPending) {
    await showVetoOverride();
    if (!G || G.gameOver) return;
  }
  if (G.flags && G.flags.pendingArc) {
    await showPendingArc();
    if (!G || G.gameOver) return;
  }
  if (G.flags && G.flags.crisisCabinet) {
    await showCrisisCabinet();
    if (!G || G.gameOver) return;
  }
  if (proposal) {
    await showProjectProposal(proposal);
    if (!G || G.gameOver) return;
  }
  if (review) {
    await showPromiseReview(review.promise, review.spec, review.idx);
    if (!G || G.gameOver) return;
  }
  if (crisis && G.crisisPending === crisis) {
    showCrisis(crisis);
  } else if (urgentEvent && G.eventPending === urgentEvent) {
    showUrgentEvent(urgentEvent);
  }
}

/* ---------- fechamento de trimestre ---------- */

async function endTurn() {
  if (!G || G.gameOver || G.processing) return;

  const unresolved = G.inbox.filter(e => !e.resolved).length;
  const pendingCrisis = G.crisisPending;
  const pendingEvent = G.eventPending;

  if (unresolved || pendingCrisis || pendingEvent) {
    const parts = [];
    if (unresolved) parts.push(`${unresolved} mensagem(ns) sem resposta`);
    if (pendingCrisis) parts.push('uma crise sem decisão');
    if (pendingEvent) parts.push('um evento urgente sem decisão');
    const choice = await showModal({
      title: 'Encerrar o turno?',
      body: `
        <div class="error-head">
          <div class="error-icon">?</div>
          <div class="error-body">
            <p>Ainda há ${escapeHtml(parts.join(' e '))}.</p>
            <p>O turno pode ser encerrado assim mesmo. O eleitor não esquece, mas o sistema aceita.</p>
            <p class="muted">Mensagens sem resposta não geram efeito. Crises ou eventos sem resposta geram efeito automático.</p>
          </div>
        </div>
      `,
      actions: [
        { label: 'Voltar e responder', value: false, primary: true },
        { label: 'Encerrar assim mesmo', value: true, danger: true }
      ],
      error: true
    });
    if (!choice) return;
  }

  /* Undo de 1 passo: guarda o estado antes das mutações do turno. */
  if (getDifficultyCfg(G).undo) window._undoSnapshot = cloneGameForUndo(G);
  else window._undoSnapshot = null;

  G.processing = true;
  updateTaskbar();
  playSound('disk');

  await showProcessing();

  if (G.crisisPending) {
    const crisis = G.crisisPending;
    const deltas = applyEffects(G, { apr: { capital: -2, baixada: -2 }, seg: -2 });
    G.history.push({
      turn: G.turn,
      subject: crisis.title,
      label: 'Crise sem resposta',
      deltas: deltas.slice(),
      result: 'A crise ficou sem resposta. A população cobrou.'
    });
    G.crisisPending = null;
  }

  if (G.eventPending) {
    const ev = G.eventPending;
    const effect = ev.kind === 'good' ? { caixa: 0.1 } : { apr: { capital: -2, baixada: -1 } };
    const deltas = applyEffects(G, effect);
    G.history.push({
      turn: G.turn,
      subject: ev.title,
      label: 'Evento sem resposta',
      deltas: deltas.slice(),
      result: ev.kind === 'good' ? 'O evento seguiu o fluxo padrão.' : 'O evento ficou sem resposta e gerou desgaste.'
    });
    G.eventPending = null;
  }

  applyRecurring(G);
  applyDrift(G);
  if (typeof updatePolls === 'function') updatePolls(G);
  if (typeof recordAprHistory === 'function') recordAprHistory(G);
  G.turnNotes.push('Receita do trimestre: +R$ 0,4 bi');
  G.turnNotes.push('Desgaste natural da segurança: −1');

  G.lastHeadlines = generateHeadlines(G);
  if (!G.headlineEditions) G.headlineEditions = [];
  if (G.lastJournalEdition) {
    G.headlineEditions.push(G.lastJournalEdition);
  } else {
    G.headlineEditions.push({ turn: G.turn, editionNumber: G.headlineEditions.length + 1, headlines: G.lastHeadlines });
  }

  const report = generateReport(G);
  G.lastReport = report;
  G.lastReportTurn = G.turn;

  G.processing = false;
  updateTaskbar();
  refreshAll();

  await showTurnReportModal(report);
  if (!G || G.gameOver) return;

  const forced = checkEndings(G);
  if (forced) {
    showEnding(forced);
    return;
  }

  if (G.turn >= 15) {
    startElection();
    return;
  }

  G.turn++;
  startTurn();
}

function showTurnReportModal(report) {
  const visualBody = typeof reportContent === 'function' ? reportContent() : `<div class="notepad">${escapeHtml(report)}</div>`;
  return showModal({
    title: `Fechamento do turno — ${getTurnLabel(G.turn, G)}`,
    body: `
      <div class="turn-report-wrap">${visualBody}</div>
      <p class="muted" style="margin-bottom:0">O relatório fica salvo no aplicativo Relatório e seu progresso é gravado em cookie.</p>
    `,
    actions: [
      { label: 'Ver jornal', value: 'journal' },
      { label: 'Continuar', value: 'next', primary: true }
    ],
    className: 'wide'
  }).then(value => {
    if (value === 'journal') openJournal();
  });
}

/* ---------- crises ---------- */

function showCrisis(crisis) {
  if (!G || G.gameOver || G.crisisResolving) return;
  G.crisisResolving = true;
  playSound('rain');
  playSound('error');

  const options = crisis.opts.map((opt, i) => {
    const preview = effectPreview(opt.e, G);
    return `
      <button class="option-btn" data-crisis-opt="${i}" type="button">
        <b>${escapeHtml(opt.l)}</b>
        ${preview ? `<span class="opt-cost">${escapeHtml(preview)}</span>` : ''}
      </button>
    `;
  }).join('');

  const crisisPid = crisis.who || 'braga';
  const body = `
    <div class="crisis-head">
      <button class="portrait-btn" data-person="${crisisPid}" type="button" title="Abrir ficha de ${escapeHtml(PORTRAITS[crisisPid]?.name || 'servidor')}">
        ${portraitFrame(crisisPid, getMoodFor(crisisPid, G), 72, 96)}
      </button>
      <div class="error-body">
        <p>${escapeHtml(crisis.body).replace(/\n/g, '<br>')}</p>
      </div>
    </div>
    <div class="email-options" style="margin-top:10px">${options}</div>
    <p class="muted" style="font-size:11px;margin-bottom:0">Esta janela não fecha até você decidir. O sistema aprendeu com 1997.</p>
  `;

  const backdrop = createModal({
    title: escapeHtml(crisis.title),
    body,
    className: 'wide crisis-modal',
    error: true
  });

  const closeBtn = backdrop.querySelector('[data-modal-close]');
  if (closeBtn) closeBtn.style.display = 'none';

  backdrop.querySelectorAll('[data-crisis-opt]').forEach(btn => {
    btn.addEventListener('click', async () => {
      if (btn.disabled) return;
      backdrop.querySelectorAll('[data-crisis-opt]').forEach(b => { b.disabled = true; });
      const opt = crisis.opts[Number(btn.dataset.crisisOpt)];
      closeModal(backdrop);
      await resolveCrisis(crisis, opt);
    });
  });
}

async function resolveCrisis(crisis, opt) {
  if (!G || G.gameOver) return;

  const effects = typeof opt.e === 'function' ? opt.e(G) : opt.e;
  const deltas = applyEffects(G, effects);
  const result = typeof opt.r === 'function' ? opt.r(G) : opt.r;

  G.crisisPending = null;
  G.crisisResolving = false;

  G.history.push({
    turn: G.turn,
    subject: crisis.title,
    label: opt.l,
    deltas: deltas.slice(),
    result
  });

  /* Crises em dominó: decisões que empurram o risco agendam um efeito tardio. */
  if (effects && effects.risk && typeof scheduleEvent === 'function') {
    const worst = Object.entries(effects.risk)
      .filter(([k, v]) => Number(v) >= 5 && RISK_LABELS[k])
      .sort((a, b) => Number(b[1]) - Number(a[1]))[0];
    if (worst) {
      scheduleEvent(G, 'crisis_child', { area: worst[0], parent: crisis.id }, 2);
      G.turnNotes.push(`Dominó armado: ${RISK_LABELS[worst[0]]} deve cobrar em 2 períodos.`);
    }
  }

  refreshAll();
  await showResult(result || 'A crise foi respondida.', deltas);
  maybeForcedEnding();
}

/* ---------- eventos urgentes e cobranças de promessa ---------- */

function showUrgentEvent(ev) {
  if (!G || G.gameOver || G.eventResolving) return;
  G.eventResolving = true;
  const isGood = ev.kind === 'good';
  playSound(isGood ? 'ok' : 'error');

  const options = ev.opts.map((opt, i) => {
    const preview = effectPreview(opt.e, G);
    return `
      <button class="option-btn" data-event-opt="${i}" type="button">
        <b>${escapeHtml(opt.l)}</b>
        ${preview ? `<span class="opt-cost">${escapeHtml(preview)}</span>` : ''}
      </button>
    `;
  }).join('');

  const pid = ev.who || 'vania';
  const badge = isGood ? 'BOAS NOTÍCIAS NO MANDATO' : 'ALERTA DE URGÊNCIA';
  const body = `
    <div class="event-banner ${isGood ? 'good' : 'bad'}">${badge}</div>
    <div class="crisis-head">
      <button class="portrait-btn" data-person="${pid}" type="button" title="Abrir ficha de ${escapeHtml(PORTRAITS[pid]?.name || 'servidor')}">
        ${portraitFrame(pid, getMoodFor(pid, G), 72, 96)}
      </button>
      <div class="error-body">
        <p>${escapeHtml(ev.body).replace(/\n/g, '<br>')}</p>
      </div>
    </div>
    <div class="email-options" style="margin-top:10px">${options}</div>
    <p class="muted" style="font-size:11px;margin-bottom:0">Esta janela não fecha até você decidir.</p>
  `;

  const backdrop = createModal({
    title: escapeHtml(ev.title),
    body,
    className: `wide event-modal ${isGood ? 'event-good' : 'event-bad'}`
  });

  const closeBtn = backdrop.querySelector('[data-modal-close]');
  if (closeBtn) closeBtn.style.display = 'none';

  backdrop.querySelectorAll('[data-event-opt]').forEach(btn => {
    btn.addEventListener('click', async () => {
      if (btn.disabled) return;
      backdrop.querySelectorAll('[data-event-opt]').forEach(b => { b.disabled = true; });
      const opt = ev.opts[Number(btn.dataset.eventOpt)];
      closeModal(backdrop);
      await resolveUrgentEvent(ev, opt);
    });
  });
}

async function resolveUrgentEvent(ev, opt) {
  if (!G || G.gameOver) return;
  const effects = typeof opt.e === 'function' ? opt.e(G) : opt.e;
  const deltas = applyEffects(G, effects);
  const result = typeof opt.r === 'function' ? opt.r(G) : opt.r;

  G.eventPending = null;
  G.eventResolving = false;

  G.history.push({
    turn: G.turn,
    subject: `${ev.kind === 'good' ? '[Evento bom]' : '[Evento ruim]'} ${ev.title}`,
    label: opt.l,
    deltas: deltas.slice(),
    result
  });

  refreshAll();
  await showResult(result || 'Evento registrado.', deltas);
  maybeForcedEnding();
}

function showProjectProposal(project) {
  return new Promise(resolve => {
    if (!G || G.gameOver || !project) { resolve(); return; }
    const role = getRoleCfg(G);
    const ter = getTerritoryCfg(G);
    const isLeg = role.paradigm === 'legislative';
    const costHigh = isLeg ? '0,15 bi' : '0,35 bi';
    const costStd = isLeg ? '0,08 bi' : '0,15 bi';
    const monthlyHigh = isLeg ? '-R$ 20 mi/mês' : '-R$ 45 mi/mês';
    const pid = isLeg ? 'mauro' : 'vania';
    const iconName = project.icon || 'doc';

    playSound('click');

    const body = `
      <div class="event-banner proposal">NOVA PROPOSTA NA MESA · ${escapeHtml(getTurnLabel(G.turn, G))}</div>
      <div class="crisis-head">
        <button class="portrait-btn" data-person="${pid}" type="button" title="Abrir ficha de ${escapeHtml(PORTRAITS[pid]?.name || 'equipe')}">
          ${portraitFrame(pid, getMoodFor(pid, G), 72, 96)}
        </button>
        <div class="error-body">
          <p style="margin-top:0"><b><span class="inline-icon">${iconSVG(iconName)}</span> ${escapeHtml(project.title)}</b></p>
          <p>${escapeHtml(project.desc)}</p>
          <p class="muted" style="margin-bottom:0;font-size:11px">Objetivo: ${escapeHtml(project.target)} · Contexto: ${escapeHtml(getGovTitle(G))} (${escapeHtml(ter.uf)})</p>
        </div>
      </div>
      <div class="email-options" style="margin-top:10px">
        <button class="option-btn" data-prop-decision="priority" type="button">
          <b>Aceitar com prioridade (já começa na etapa 2/3)</b>
          <span class="opt-cost">${escapeHtml(getMetricLabel(G, 'caixa'))} -${costHigh} · ${monthlyHigh} por 4 períodos · Aprovação +3</span>
        </button>
        <button class="option-btn" data-prop-decision="accept" type="button">
          <b>Aceitar em ritmo padrão (etapa 1/3)</b>
          <span class="opt-cost">${escapeHtml(getMetricLabel(G, 'caixa'))} -${costStd} · Avance as etapas em Projetos · Aprovação +1</span>
        </button>
        <button class="option-btn" data-prop-decision="reject" type="button">
          <b>Recusar proposta neste mandato</b>
          <span class="opt-cost">Poupa orçamento · ${escapeHtml(getMetricLabel(G, 'alerj'))} +${isLeg ? 1 : 2} · Aprovação -1</span>
        </button>
      </div>
      <p class="muted" style="font-size:11px;margin-bottom:0">Projetos aceitos entram no aplicativo <b>Projetos</b>, onde você decide quando liberar novas etapas.</p>
    `;

    const backdrop = createModal({
      title: `Proposta de projeto — ${escapeHtml(project.title)}`,
      body,
      className: 'wide review-modal'
    });

    const closeBtn = backdrop.querySelector('[data-modal-close]');
    if (closeBtn) closeBtn.style.display = 'none';

    backdrop.querySelectorAll('[data-prop-decision]').forEach(btn => {
      btn.addEventListener('click', async () => {
        if (btn.disabled) return;
        backdrop.querySelectorAll('[data-prop-decision]').forEach(b => { b.disabled = true; });
        const decision = btn.dataset.propDecision;
        closeModal(backdrop);
        const res = resolveProjectProposal(G, project, decision);
        refreshAll();
        await showResult(res.result || 'Decisão registrada.', res.deltas);
        maybeForcedEnding();
        resolve();
      });
    });
  });
}

function showPromiseReview(promise, spec, idx) {
  return new Promise(resolve => {
    if (!G || G.gameOver) { resolve(); return; }
    const fulfilled = !!promise.check(G);
    const opts = fulfilled ? spec.doneOpts : spec.pendingOpts;
    const prompt = fulfilled ? spec.donePrompt : spec.pendingPrompt;
    const pid = spec.who || 'vania';

    playSound('click');

    const optionsHtml = opts.map((opt, i) => {
      const preview = effectPreview(opt.e, G);
      return `
        <button class="option-btn" data-prev-opt="${i}" type="button">
          <b>${escapeHtml(opt.l)}</b>
          ${preview ? `<span class="opt-cost">${escapeHtml(preview)}</span>` : ''}
        </button>
      `;
    }).join('');

    const body = `
      <div class="event-banner review">PRESTAÇÃO DE CONTAS — ${idx + 1}ª PROMESSA DE CAMPANHA · T${G.turn + 1}</div>
      <div class="crisis-head">
        <button class="portrait-btn" data-person="${pid}" type="button" title="Abrir ficha de ${escapeHtml(PORTRAITS[pid]?.name || 'servidor')}">
          ${portraitFrame(pid, getMoodFor(pid, G), 72, 96)}
        </button>
        <div class="error-body">
          <p style="margin-top:0"><b>${escapeHtml(promise.title)}</b> — Status atual: <b style="color:${fulfilled ? '#006000' : '#a00000'}">${fulfilled ? 'CUMPRIDA' : 'PENDENTE'}</b></p>
          <p class="factcheck-inline ${fulfilled ? 'ok' : 'fail'}"><b>Fact-check:</b> ${fulfilled ? 'a entrega confere com o prometido.' : 'a promessa ainda não confere com a entrega.'} <span class="muted">A próxima edição publica a checagem.</span></p>
          <p>${escapeHtml(prompt)}</p>
        </div>
      </div>
      <div class="email-options" style="margin-top:10px">${optionsHtml}</div>
      <p class="muted" style="font-size:11px;margin-bottom:0">Cobrança periódica do mandato (T4, T8, T12). Escolha um encaminhamento para continuar.</p>
    `;

    const backdrop = createModal({
      title: `Prestação de contas — ${escapeHtml(promise.title)}`,
      body,
      className: 'wide review-modal'
    });

    const closeBtn = backdrop.querySelector('[data-modal-close]');
    if (closeBtn) closeBtn.style.display = 'none';

    backdrop.querySelectorAll('[data-prev-opt]').forEach(btn => {
      btn.addEventListener('click', async () => {
        if (btn.disabled) return;
        backdrop.querySelectorAll('[data-prev-opt]').forEach(b => { b.disabled = true; });
        const opt = opts[Number(btn.dataset.prevOpt)];
        closeModal(backdrop);

        const effects = typeof opt.e === 'function' ? opt.e(G) : opt.e;
        const deltas = applyEffects(G, effects);
        const result = typeof opt.r === 'function' ? opt.r(G) : opt.r;

        if (!Array.isArray(G.promiseReviewsDone)) G.promiseReviewsDone = [];
        if (!G.promiseReviewsDone.includes(promise.id)) G.promiseReviewsDone.push(promise.id);

        G.history.push({
          turn: G.turn,
          subject: `Prestação de contas — ${promise.title}`,
          label: opt.l,
          deltas: deltas.slice(),
          result
        });

        if (typeof scheduleEvent === 'function') {
          scheduleEvent(G, 'factcheck', { promise: promise.title, ok: fulfilled }, 1);
          G.turnNotes.push('Fact-check agendado para a próxima edição do jornal.');
        }

        refreshAll();
        await showResult(result || 'Encaminhamento registrado.', deltas);
        maybeForcedEnding();
        resolve();
      });
    });
  });
}

/* ---------- eleição ---------- */

function showCampaignChoice() {
  if (!G || typeof CAMPAIGN_STRATEGIES === 'undefined') return Promise.resolve();
  const stratBody = `
    <div class="help-text">
      <p>A reta final chegou. A campanha tem caixa curto e três frentes possíveis. A escolha muda o voto por região e o fôlego do caixa.</p>
      <ul>${CAMPAIGN_STRATEGIES.map(c => `<li><b>${escapeHtml(c.label)}</b> — R$ ${c.cost.toFixed(2).replace('.', ',')} bi: ${escapeHtml(c.desc)}</li>`).join('')}</ul>
    </div>
  `;
  return showModal({
    title: 'Estratégia de campanha — 2030',
    body: stratBody,
    actions: CAMPAIGN_STRATEGIES.map(c => ({ label: `${c.label} (R$ ${c.cost.toFixed(2).replace('.', ',')} bi)`, value: c.id })),
    className: 'wide'
  }).then(pick => {
    if (!G || !pick) return;
    const cfg = CAMPAIGN_STRATEGIES.find(c => c.id === pick);
    if (!cfg) return;
    if (cfg.cost) applyEffects(G, { caixa: -cfg.cost });
    G.flags.campaignStrategy = cfg.id;
    G.history.push({
      turn: G.turn,
      subject: 'Estratégia de campanha',
      label: cfg.label,
      deltas: cfg.cost ? [`Caixa −${cfg.cost.toFixed(2).replace('.', ',')} bi`] : [],
      result: cfg.desc
    });
    if (typeof ENDORSEMENTS === 'undefined') return;
    return showModal({
      title: 'Apoios e palanques',
      body: `<div class="help-text"><p>Um apoio extra pode decidir a margem. O preço sai do caixa e, às vezes, da biografia.</p><ul>${ENDORSEMENTS.map(e => `<li><b>${escapeHtml(e.label)}</b> — R$ ${e.cost.toFixed(2).replace('.', ',')} bi: ${escapeHtml(e.desc)}</li>`).join('')}</ul></div>`,
      actions: [
        { label: 'Sem apoio extra', value: 'none' },
        ...ENDORSEMENTS.map(e => ({ label: `${e.label} (R$ ${e.cost.toFixed(2).replace('.', ',')} bi)`, value: e.id }))
      ],
      className: 'wide'
    }).then(end => {
      if (!G || !end || end === 'none') return;
      const e = ENDORSEMENTS.find(x => x.id === end);
      if (!e) return;
      const eff = { caixa: -e.cost };
      if (e.id === 'empresarial') eff.esc = 2;
      applyEffects(G, eff);
      G.flags.endorsement = e.id;
      G.history.push({
        turn: G.turn,
        subject: 'Apoio de campanha',
        label: e.label,
        deltas: [`Caixa −${e.cost.toFixed(2).replace('.', ',')} bi`],
        result: e.desc
      });
    });
  });
}

function showRunoffNight(first) {
  if (!G || G.gameOver) return Promise.resolve(first);
  const body = `
    <div class="event-banner review">SEGUNDO TURNO — NINGUÉM PASSOU DE 50%</div>
    <p>A primeira rodada terminou sem maioria. Você tem uma semana para decidir se intensifica ou administra a margem.</p>
    <div class="result-box">
      <b>Primeiro turno:</b> ${Math.round(first.playerPct)}% x ${Math.round(first.brunoPct)}% (outros ${first.others}%)
    </div>
    <p class="muted" style="font-size:11px">Intensificar custa R$ 0,30 bi e empurra a campanha na reta final.</p>
  `;
  return showModal({
    title: 'Segundo turno — decisão de campanha',
    body,
    className: 'wide review-modal',
    actions: [
      { label: 'Intensificar (R$ 0,30 bi)', value: 'push' },
      { label: 'Aceitar a margem', value: 'accept', primary: true }
    ]
  }).then(choice => {
    if (!G) return first;
    if (choice === 'push') {
      applyEffects(G, { caixa: -0.3 });
      G.flags.runoffPush = 1.5;
      delete G.lastRunoff;
    }
    const r2 = getRunoffResults(G);
    return r2 || first;
  });
}

async function startElection() {
  if (!G || G.gameOver) return;
  G.processing = true;
  updateTaskbar();

  const forced = checkEndings(G);
  if (forced) {
    showEnding(forced);
    return;
  }

  if (G.mode === 'career' && G.career && Array.isArray(G.career.elections) && G.career.elections.length) {
    const result = await runCareerElection(G, true);
    if (!G || G.gameOver) return;
    G.processing = false;
    updateTaskbar();
    if (result) showEnding(result.win ? 'reeleito' : 'derrotado');
    return;
  }
  if (!G.flags.campaignStrategy) {
    await showCampaignChoice();
    if (!G || G.gameOver) return;
  }

  const results = getElectionResults(G);
  await showElectionNight(results);
  if (!G || G.gameOver) return;

  let final = results;
  if (results.runoffNeeded) {
    final = await showRunoffNight(results);
    if (!G || G.gameOver) return;
  }

  const endingId = final.win ? (final.golden ? 'ouro' : 'reeleito') : 'derrotado';
  showEnding(endingId);
}

function showElectionNight(results) {
  return new Promise(resolve => {
  const regMap = getRegionsMap(G);
  const keys = Object.keys(regMap);
  const regionRows = keys.map(k => {
    const region = results.regions[k] || { approval: 45, won: false };
    return `
      <tr>
        <td>${escapeHtml(regMap[k].name)}</td>
        <td class="num">${Math.round(region.approval)}%</td>
        <td class="${region.won ? 'win' : 'lose'}">${region.won ? 'VENCEU' : 'PERDEU'}</td>
      </tr>
    `;
  }).join('');

    const promiseCount = results.promises.filter(p => p.ok).length;
    const playerName = G.playerName || 'Governador';
    const party = getPartyCfg(G);
    const ter = getTerritoryCfg(G);
    const body = `
      <div class="processing" style="padding:4px 0 10px">
        <div class="hourglass">${iconSVG('hourglass')}</div>
        <p><b>APURAÇÃO EM CURSO</b></p>
        <div class="bar"><div class="bar-fill" style="width:100%"></div></div>
        <p class="muted">O Tribunal Eleitoral pediu paciência. O Assessor pediu um café.</p>
      </div>
      <div class="election-candidates">
        <div class="cand-card player">
          ${portraitFrame(G.avatar, 'neutral', 72, 96)}
          <div class="cand-info"><b>${escapeHtml(playerName)}</b><span>${escapeHtml(party.short)} · ${escapeHtml(party.number)}</span><strong>${Math.round(results.playerPct)}%</strong></div>
        </div>
        <div class="cand-card bruno">
          ${portraitFrame('bruno', 'happy', 72, 96)}
          <div class="cand-info"><b>${escapeHtml(ter.opponent?.name || 'Bruno Machado')}</b><span>OPOSIÇÃO</span><strong>${Math.round(results.brunoPct)}%</strong></div>
        </div>
        <div class="cand-card others">
          <div class="cand-generic">OUTROS</div>
          <div class="cand-info"><b>Outros candidatos</b><span>—</span><strong>${Math.round(results.others)}%</strong></div>
        </div>
      </div>
      <div class="result-box">
        <b>Aprovação final:</b> ${Math.round(results.final)}% (meta: ${results.winThreshold}%)<br>
        <b>Promessas cumpridas:</b> ${promiseCount}/3<br>
        <b>Projetos/Cadeias concluídas:</b> ${results.chainsDone}/4<br>
        <b>Debate:</b> ${results.debateScore ? `${results.debateScore}/6 pontos` : 'não realizado'}
      </div>
      <table class="election-table">
        <thead><tr><th>Região</th><th>Aprovação</th><th>Resultado</th></tr></thead>
        <tbody>${regionRows}</tbody>
      </table>
      <p class="muted" style="font-size:11px;margin-bottom:0">A apuração é fictícia. A urna eletrônica, não.</p>
    `;

    createModal({
      title: 'Eleição estadual de 2030 — apuração',
      body,
      className: 'wide',
      actions: [
        {
          label: 'Ver o resultado',
          primary: true,
          onClick: () => resolve(true)
        }
      ],
      onClose: () => resolve(null)
    });
  });
}

/* ---------- final ---------- */

function showEnding(id) {
  if (!G) return;
  if (G.ending === id && !document.getElementById('ending-screen').classList.contains('hidden')) return;

  G.gameOver = true;
  G.processing = false;
  G.ending = id;

  const freshBadges = typeof checkAchievements === 'function' ? checkAchievements(G, id) : [];

  document.querySelectorAll('#modal-layer .modal-backdrop').forEach(el => el.remove());
  document.querySelectorAll('.assessor-bubble').forEach(el => el.remove());

  const data = getEnding(id, G);
  const election = G.lastElection;
  const promises = getPromiseStatus(G);
  const chains = getChainStatus(G);
  const fulfilled = promises.filter(p => p.ok).length;
  const ter = getTerritoryCfg(G);
  const party = getPartyCfg(G);
  const regMap = getRegionsMap(G);
  const role = getRoleCfg(G);

  const allBadges = typeof getAchievementList === 'function' ? getAchievementList() : [];
  const freshIds = new Set(freshBadges.map(b => b.id));
  const aprSeries = Array.isArray(G.aprHistory) ? G.aprHistory.map(h => h.approval) : [];
  const caixaSeries = Array.isArray(G.aprHistory) ? G.aprHistory.map(h => h.caixa).filter(v => Number.isFinite(v)) : [];
  const pollSeries = Array.isArray(G.polls) ? G.polls.map(p => p.player) : [];
  const timeline = (G.history || []).slice(-8).reverse();
  const raioxHtml = `
    <div class="ending-raiox">
      <h3>Raio-x do mandato</h3>
      <div class="raiox-grid">
        <div class="raiox-card">
          <span class="raiox-label">Aprovação por período</span>
          ${typeof sparklineSVG === 'function' ? sparklineSVG(aprSeries, { width: 260, height: 54, fill: 'rgba(42,111,176,0.12)' }) : ''}
          <small>${aprSeries.length ? `${Math.round(aprSeries[0])}% → ${Math.round(aprSeries[aprSeries.length - 1])}%` : 'sem histórico'}</small>
        </div>
        <div class="raiox-card">
          <span class="raiox-label">Caixa por período</span>
          ${typeof sparklineSVG === 'function' ? sparklineSVG(caixaSeries, { width: 260, height: 54, color: '#1d6a1d', fill: 'rgba(29,106,29,0.10)' }) : ''}
          <small>${caixaSeries.length ? `${fmtMoney(caixaSeries[0])} → ${fmtMoney(caixaSeries[caixaSeries.length - 1])}` : 'sem histórico'}</small>
        </div>
        <div class="raiox-card">
          <span class="raiox-label">Intenção de voto (pesquisas)</span>
          ${typeof sparklineSVG === 'function' ? sparklineSVG(pollSeries, { width: 260, height: 54, color: '#b53a28', fill: 'rgba(181,58,40,0.10)' }) : ''}
          <small>${pollSeries.length ? `${Math.round(pollSeries[0])}% → ${Math.round(pollSeries[pollSeries.length - 1])}%` : 'sem pesquisas'}</small>
        </div>
      </div>
      <div class="raiox-timeline">
        <h4>Últimas decisões</h4>
        ${timeline.length ? timeline.map(h => `<div class="raiox-dec"><b>${escapeHtml(getTurnLabel(h.turn, G))}</b> ${escapeHtml(h.subject)} — <i>${escapeHtml(h.label)}</i></div>`).join('') : '<p class="muted">Nenhuma decisão registrada.</p>'}
      </div>
    </div>
  `;
  const badgeHtml = allBadges.length ? `
    <div class="ending-badges">
      <h3>Selos de carreira${freshBadges.length ? ` — ${freshBadges.length} novo(s)` : ''}</h3>
      <div class="badge-grid">
        ${allBadges.map(b => `<span class="badge-item ${b.owned ? 'owned' : 'locked'} ${freshIds.has(b.id) ? 'fresh' : ''}" title="${escapeHtml(b.desc)}"><b>${escapeHtml(b.label)}</b><small>${escapeHtml(b.owned ? 'conquistado' : 'bloqueado')}</small>${b.minDifficulty && typeof DIFFICULTY_RANK !== 'undefined' && DIFFICULTY_RANK[b.minDifficulty] >= 3 ? `<em class="badge-req">exige ${escapeHtml(getDifficultyLabel(b.minDifficulty))}</em>` : ''}</span>`).join('')}
      </div>
    </div>
  ` : '';

  const assessorLines = {
    pf: 'Eu avisei, chefe. Mas eu sou só um disquete.',
    intervencao: 'O interventor me desligou. Achei rude.',
    impeachment: 'A base contou errado. Eu contei certo. Ninguém perguntou.',
    calamidade: 'A conta chegou. Eu não tenho bolso.',
    renuncia: 'O sistema perguntou se você queria salvar. Não havia como.',
    derrotado: 'O diretório Legado não tem permissão de leitura.',
    reeleito: 'Mais quatro anos. O servidor não aguenta. Eu também não. Mas vamos.',
    ouro: 'Até que enfim. Vou pedir um upgrade. Vão negar.'
  };

  const stat = (label, value) => `
    <div class="ending-stat">
      <div class="k">${escapeHtml(label)}</div>
      <div class="v">${escapeHtml(value)}</div>
    </div>
  `;

  const promiseLines = promises.map(p => `
    <div class="promise-line">
      <span><span class="inline-icon">${iconSVG(p.icon)}</span> ${escapeHtml(p.title)}</span>
      <span class="${p.ok ? 'ok' : 'fail'}">${p.ok ? 'CUMPRIDA' : 'NÃO CUMPRIDA'}</span>
    </div>
  `).join('');

  const chainLines = chains.map(c => `
    <div class="promise-line">
      <span><span class="inline-icon">${iconSVG(c.icon)}</span> ${escapeHtml(c.name)}</span>
      <span class="${c.done ? 'ok' : 'fail'}">${Math.min(c.stage, 2)}/2 · ${escapeHtml(c.done ? c.stages[3] : (c.stages[c.stage] || 'Encerrada'))}</span>
    </div>
  `).join('');

  const regionResults = election ? `
    <div class="ending-promises">
      <h3>Apuração por região</h3>
      <div class="ending-regions">
        ${Object.keys(regMap).map(k => {
          const region = election.regions[k] || { approval: 45, won: false };
          return `
            <div class="ending-region ${region.won ? 'win' : 'lose'}">
              <span>${escapeHtml(regMap[k].short)}</span>
              <b>${Math.round(region.approval)}%</b>
              <small>${region.won ? 'venceu' : 'perdeu'}</small>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  ` : '';

  const careerRoles = Object.values(ROLES).sort((a, b) => a.careerOrder - b.careerOrder);
  const nextRoles = (G.mode === 'career' && (id === 'reeleito' || id === 'ouro'))
    ? careerRoles.filter(r => r.careerOrder > role.careerOrder)
    : [];
  const futureCapital = (Number(G.career?.politicalCapital) || 0) + (id === 'ouro' ? 4 : 2);
  const perkList = (typeof CAREER_PERKS !== 'undefined' ? CAREER_PERKS : []);
  const perkById = new Map(perkList.map(p => [p.id, p]));
  const perkOptions = perkList.map(p => {
    const reqLabel = (p.requires || []).map(rid => perkById.get(rid)?.label || rid).join(' + ');
    return `
      <label class="perk-check">
        <input type="checkbox" class="perk-box" value="${p.id}" data-cost="${p.cost}" data-requires="${(p.requires || []).join(',')}">
        <span>
          <b>${escapeHtml(p.label)}</b> <i>(${p.cost} capital)</i><br>
          <small>${escapeHtml(p.desc)}</small>
          ${reqLabel ? `<br><small class="perk-req">Requer: ${escapeHtml(reqLabel)}</small>` : ''}
        </span>
      </label>
    `;
  }).join('');
  const nextCareerHtml = nextRoles.length ? `
    <div class="ending-career">
      <h3>Modo Carreira — Próximo Degrau Político</h3>
      <p>Você venceu as urnas em ${escapeHtml(ter.name)}. Escolha o próximo cargo (e se deseja mudar de partido na janela partidária) mantendo nome, retrato e histórico:</p>
      <div class="career-next-controls">
        <label>Próximo cargo:
          <select id="career-next-role">
            ${nextRoles.map(r => `<option value="${r.id}">${escapeHtml(G.gender === 'f' ? r.titleF : r.titleM)} (${escapeHtml(r.shortDesc)})</option>`).join('')}
          </select>
        </label>
        <label>Partido para a próxima disputa:
          <select id="career-next-party">
            ${getPartyListForTerritory(G.territoryId, G).map(p => `<option value="${p.id}" ${p.id === G.partyId ? 'selected' : ''}>${escapeHtml(p.short)} ${escapeHtml(p.number)} — ${escapeHtml(getPartySizeLabel(p))}</option>`).join('')}
          </select>
        </label>
        <label>Perk de legado (capital disponível: ${futureCapital}):
          <div class="career-perk-tree" id="career-next-perks">${perkOptions}</div>
        </label>
      </div>
      <p class="muted" style="font-size:11px">Cada perk consome capital político e vale só para o próximo mandato. Perks de tier 2 e 3 exigem os anteriores.</p>
      <button class="win-btn primary" id="ending-career-next" type="button">Avançar na Carreira</button>
    </div>
  ` : '';

  /* Cartão do mandato — resumo copiável, combina com o link de desafio. */
  const ENDING_MEDALS = {
    ouro: 'Ouro', reeleito: 'Reeleito', derrotado: 'Derrota',
    pf: 'Cassado', intervencao: 'Intervenção', impeachment: 'Impeachment',
    calamidade: 'Calamidade', renuncia: 'Renúncia'
  };
  const medal = ENDING_MEDALS[id] || id;
  const cardLines = [
    'POLITICS 27',
    `${G.gender === 'f' ? role.titleF : role.titleM} · ${ter.uf} · ${party.short} ${party.number}`,
    `${Math.round(G.approval)}% de aprovação · ${medal}`,
    `Semente ${G.seed} · ${getDifficultyCfg(G).label}`
  ];
  if (G.mode === 'career' && G.career && Array.isArray(G.career.terms) && G.career.terms.length) {
    cardLines.push(`Carreira: ${G.career.terms.length + 1}º mandato`);
  }
  const cardText = cardLines.join('\n');
  const mandateCardHtml = `
    <div class="ending-card" id="mandate-card">
      <div class="ending-card-head">Cartão do mandato</div>
      <pre class="ending-card-body">${escapeHtml(cardText)}</pre>
      <button class="win-btn" id="ending-card-copy" type="button">Copiar cartão</button>
    </div>
  `;

  const heroMood = (id === 'reeleito' || id === 'ouro') ? 'happy' : (id === 'renuncia' ? 'worried' : 'angry');
  const heroName = G.playerName || getGovTitle(G);
  const heroFile = (PORTRAITS[G.avatar] && PORTRAITS[G.avatar].file) || 'G?';
  const titleText = formatGovText(data.title, G);
  const subText = formatGovText(data.sub, G);
  const bodyParagraphs = data.body.map(p => formatGovText(p, G));

  const screen = document.getElementById('ending-screen');
  screen.innerHTML = `
    <div class="ending-paper">
      <div class="end-masthead">
        <span class="paper">${escapeHtml(ter.paperName || 'O GLOBO DO RIO')}</span>
        <span>Edição especial · ${escapeHtml(getTurnLabel(G.turn, G))}</span>
      </div>
      <div class="ending-kicker">${escapeHtml(formatGovText(data.kicker, G))}</div>
      <h1 class="ending-title">${escapeHtml(titleText)}</h1>
      <p class="ending-sub">${escapeHtml(subText)}</p>
      <div class="ending-hero">
        ${portraitFrame(G.avatar, heroMood, 96, 128, 'ending-portrait')}
        <div class="ending-hero-info">
          <div class="eh-name">${escapeHtml(heroName)}</div>
          <div class="eh-role">${escapeHtml(getGovTitle(G))} · ${escapeHtml(ter.name)} · ${escapeHtml(party.short)} ${escapeHtml(party.number)}</div>
          <div class="eh-file">FICHA ${escapeHtml(heroFile)} · ARQUIVO 97</div>
        </div>
      </div>
      <div class="ending-body">
        ${bodyParagraphs.map(p => `<p>${escapeHtml(p)}</p>`).join('')}
      </div>
      <div class="ending-stats">
        ${stat('Aprovação final', fmtPct(G.approval))}
        ${stat(getMetricLabel(G, 'caixa'), fmtMoney(G.caixa))}
        ${stat(getMetricLabel(G, 'seg'), `${Math.round(G.seg)}/100`)}
        ${stat('Escândalo', `${Math.round(G.esc)}/100`)}
      </div>
      ${mandateCardHtml}
      <div class="ending-promises">
        <h3>Projetos estratégicos — ${promises.length ? `${fulfilled}/${promises.length} concluídos` : 'nenhum aceito'}</h3>
        ${promises.length ? promiseLines : '<p class="muted" style="margin:4px 0;font-size:12px">Você recusou todas as propostas de projetos durante o mandato.</p>'}
      </div>
      <div class="ending-promises">
        <h3>${role.paradigm === 'legislative' ? 'Projetos de Lei e CPIs' : 'Cadeias de projetos'}</h3>
        ${chainLines}
      </div>
      ${regionResults}
      ${nextCareerHtml}
      ${raioxHtml}
      ${badgeHtml}
      <div class="ending-assessor">
        <b>ASSESSOR:</b> "${escapeHtml(assessorLines[id] || 'Foi um mandato. O país continua aí.')}"
      </div>
      <div class="ending-actions">
        <button class="win-btn" id="ending-chronicle" type="button">Baixar crônica (.txt)</button>
        <button class="win-btn" id="ending-seed" type="button">Repetir esta semente</button>
        <button class="win-btn primary" id="ending-restart" type="button">Novo jogo</button>
      </div>
      <div class="ending-footer">
        Semente ${escapeHtml(String(G.seed))} · ${escapeHtml(getDifficultyCfg(G).label)} · Politics 27 v2.0 · Salvo em cookie · Nada disso é real, infelizmente.
      </div>
    </div>
  `;

  showScreen('ending-screen');
  screen.scrollTop = 0;

  const careerNextBtn = document.getElementById('ending-career-next');
  if (careerNextBtn) {
    careerNextBtn.addEventListener('click', () => {
      const nextRole = document.getElementById('career-next-role').value;
      const nextParty = document.getElementById('career-next-party').value;
      const boxes = Array.from(document.querySelectorAll('#career-next-perks .perk-box:checked'));
      const chosenIds = boxes.map(b => b.value);
      const chosenPerks = chosenIds.map(pid => perkById.get(pid)).filter(Boolean);
      const spent = chosenPerks.reduce((sum, p) => sum + (Number(p.cost) || 0), 0);
      if (spent > futureCapital) {
        playSound('error');
        showAssessorBubble('Capital político insuficiente para essa árvore. Comece pelos perks de tier 1.');
        return;
      }
      const missing = chosenPerks.find(p => (p.requires || []).some(req => !chosenIds.includes(req)));
      if (missing) {
        playSound('error');
        showAssessorBubble(`O perk ${missing.label} exige um perk anterior. A árvore tem ordem.`);
        return;
      }
      const carry = G.career || { terms: [], partyHistory: [G.partyId], politicalCapital: 0 };
      if (!Array.isArray(carry.terms)) carry.terms = [];
      if (!Array.isArray(carry.partyHistory)) carry.partyHistory = [G.partyId];
      carry.terms = [...carry.terms, {
        roleId: G.roleId,
        territoryId: G.territoryId,
        partyId: G.partyId,
        ending: id,
        approval: Math.round(G.approval),
        projects: (G.activeProjects || []).map(p => ({ id: p.id, title: p.title, desc: p.desc, target: p.target, flag: p.flag, stage: p.stage || 1, maxStage: p.maxStage || 3 }))
      }];
      carry.politicalCapital = Math.max(0, futureCapital - spent);
      carry.perks = chosenIds;
      if (!carry.partyHistory.includes(nextParty)) carry.partyHistory.push(nextParty);

      selectedMode = 'career';
      selectedRole = nextRole;
      selectedTerritory = ROLES[nextRole]?.fixedTerritory || G.territoryId;
      selectedParty = nextParty;
      playerName = G.playerName;
      playerAvatar = G.avatar;
      selectedPromises = [];

      window._careerCarryPending = carry;
      startGame([], carry);
    });
  }

  const chronicleBtn = document.getElementById('ending-chronicle');
  if (chronicleBtn) chronicleBtn.addEventListener('click', downloadChronicle);

  const cardCopyBtn = document.getElementById('ending-card-copy');
  if (cardCopyBtn) {
    cardCopyBtn.addEventListener('click', async () => {
      const body = document.querySelector('#mandate-card .ending-card-body');
      const txt = body ? body.textContent : '';
      let ok = false;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(txt);
          ok = true;
        }
      } catch (e) { ok = false; }
      if (!ok) {
        const ta = document.createElement('textarea');
        ta.value = txt;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { ok = documentcCommand('copy'); } catch (e) { ok = false; }
        ta.remove();
      }
      playSound(ok ? 'ok' : 'error');
      cardCopyBtn.textContent = ok ? 'Cartão copiado!' : 'Não deu para copiar';
      setTimeout(() => { cardCopyBtn.textContent = 'Copiar cartão'; }, 1800);
    });
  }

  const restartBtn = document.getElementById('ending-restart');
  if (restartBtn) {
    restartBtn.addEventListener('click', () => {
      if (typeof clearSavedGame === 'function') clearSavedGame();
      const debug = location.search.includes('debug=1') ? '?debug=1' : '';
      location.href = location.pathname + debug;
    });
  }

  const seedBtn = document.getElementById('ending-seed');
  if (seedBtn) {
    seedBtn.addEventListener('click', () => {
      const params = new URLSearchParams();
      if (location.search.includes('debug=1')) params.set('debug', '1');
      params.set('seed', String(G.seed));
      params.set('dif', G.difficulty || 'normal');
      params.set('role', G.roleId);
      params.set('uf', G.territoryId);
      params.set('party', G.partyId);
      location.href = location.pathname + '?' + params.toString();
    });
  }
}
