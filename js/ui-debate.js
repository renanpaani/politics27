/* ============================================================
   POLITICS 27 — debate final de 2030
   Três rodadas, seis pontos, um adversário que já decorou o nome.
   ============================================================ */

function getDebateRounds(s) {
  const role = typeof getRoleCfg === 'function' ? getRoleCfg(s) : { id: 'governador', paradigm: 'executive', electionYear: 2030 };
  const ter = typeof getTerritoryCfg === 'function' ? getTerritoryCfg(s) : { name: 'Estado', capital: 'Capital', uf: 'UF' };
  const house = typeof getHouseName === 'function' ? getHouseName(s) : 'ALERJ';
  const regMap = typeof getRegionsMap === 'function' ? getRegionsMap(s) : {};
  const regList = Object.values(regMap);
  const keyRegion = regList[1]?.name || regList[0]?.name || ter.capital;

  if (role.id === 'vereador') {
    return [
      {
        topic: 'Fiscalização e bairros',
        q: `Os moradores de ${keyRegion} reclamam de transporte precário e obras paradas na gestão de ${ter.capital}. Qual foi a sua entrega concreta na ${house}?`,
        answers: [
          { l: 'Publicar relatório de fiscalização e emenda com metas por bairro', pts: 2, stance: 'legado', note: 'Você apresenta documentos e endereços das obras. Bruno tenta desconversar com bordão.' },
          { l: 'Pressionar a Prefeitura por decreto emergencial na linha de ônibus', pts: 1, stance: 'ataque', note: 'A resposta soa firme, mas o mediador pergunta o impacto no orçamento municipal.' },
          { l: 'Dizer que vereador não executa obra e jogar tudo no prefeito', pts: 0, stance: 'ataque', note: 'O estúdio reage mal: o eleitor esperava protagonismo legislativo, não desculpa.' }
        ]
      },
      {
        topic: 'Orçamento municipal',
        q: `Na votação da LOA em ${house}, a oposição diz que as emendas impositivas travaram o caixa da cidade. Como você responde?`,
        answers: [
          { l: 'Detalhar as prioridades técnicas em saúde e drenagem no orçamento', pts: 2, stance: 'legado', note: 'Os números convencem a bancada independente e dão tom sério ao debate.' },
          { l: 'Defender ampliação de crédito municipal com parceiros privados', pts: 1, stance: 'futuro', note: 'A proposta divide opiniões, mas evita desgaste direto.' },
          { l: `Culpar o governo estadual pelos repasses de ${ter.uf}`, pts: 0, stance: 'ataque', note: 'O moderador lembra que a discussão é sobre a LDO municipal.' }
        ]
      },
      {
        topic: 'Renovação na Câmara',
        q: `Por que o eleitor de ${ter.capital} deveria renovar seu mandato para o ciclo de ${role.electionYear || 2030}?`,
        answers: [
          { l: 'Porque construímos projetos com prestação de contas bairro a bairro', pts: 2, stance: 'futuro', note: 'A resposta é sóbria. O eleitor cansado prefere trabalho verificável a promessa vazia.' },
          { l: `Porque nossos números mostram avanço real em ${ter.capital}`, pts: 1, stance: 'legado', note: 'Os dados ajudam, embora o eleitor ainda cobre as pendências locais.' },
          { l: 'Porque o adversário não conhece a cidade', pts: 0, stance: 'ataque', note: 'O ataque rende clipe curto, mas tira espaço das suas propostas.' }
        ]
      }
    ];
  }

  if (role.paradigm === 'legislative') {
    const scopeLabel = role.id === 'dep_federal' ? `bancada de ${ter.uf}` : role.id === 'senador' ? `mandato pelo ${ter.uf}` : `mandato na ${house}`;
    return [
      {
        topic: role.id === 'senador' ? 'Pacto Federativo e Sabatinas' : 'Atuação parlamentar',
        q: `Lideranças de ${keyRegion} cobram peso político do seu ${scopeLabel}. Como você justifica seus votos e prioridades na ${house}?`,
        answers: [
          { l: 'Apresentar histórico de relatorias, projetos aprovados e contrapartidas claras', pts: 2, stance: 'legado', note: 'Você mostra resultados e emendas auditadas. Bruno perde o foco da réplica.' },
          { l: 'Defender revisão imediata do pacto de recursos em favor das regiões', pts: 1, stance: 'futuro', note: 'Boa repercussão regional, mas o moderador questiona a viabilidade no plenário.' },
          { l: 'Responsabilizar exclusivamente o Executivo pela lentidão das entregas', pts: 0, stance: 'ataque', note: 'O mediador lembra que o Parlamento também molda o orçamento.' }
        ]
      },
      {
        topic: 'Contas e transparência',
        q: `Críticos questionam o destino das emendas parlamentares e a pressão fiscal sobre ${ter.name}. Como responder?`,
        answers: [
          { l: 'Abrir rastreamento público de cada emenda e cortar gastos redundantes', pts: 2, stance: 'legado', note: 'A clareza desarma o adversário e arranca aceno positivo dos analistas.' },
          { l: 'Propor fundo estruturante de longo prazo com regras de contrapartida', pts: 1, stance: 'futuro', note: 'O argumento é técnico, mas parte da plateia sente falta de prazo.' },
          { l: 'Dizer que todas as bancadas fazem igual e não há o que mudar', pts: 0, stance: 'ataque', note: 'Frase ruim para corte de jornal; a rejeição sobe na hora.' }
        ]
      },
      {
        topic: 'Próximo ciclo',
        q: `Por que o eleitor de ${ter.name} deve reconduzir seu nome em ${role.electionYear || 2030}?`,
        answers: [
          { l: 'Porque os projetos em andamento precisam de continuidade e fiscalização firme', pts: 2, stance: 'futuro', note: 'Postura equilibrada e convincente frente ao eleitorado indeciso.' },
          { l: `Porque nossos indicadores em ${ter.name} melhoraram com nosso trabalho`, pts: 1, stance: 'legado', note: 'A defesa funciona bem nos redutos já conquistados.' },
          { l: 'Para impedir que o grupo adversário assuma a vaga', pts: 0, stance: 'ataque', note: 'Discurso negativo sem proposta concreta cansa o estúdio.' }
        ]
      }
    ];
  }

  if (role.id === 'presidente') {
    return [
      {
        topic: 'Economia e Segurança Nacional',
        q: 'Os estados pressionam por reforço na segurança e alívio na dívida pública, enquanto o Congresso cobra liberação de verbas. O que responde?',
        answers: [
          { l: 'Pactuar inteligência integrada e metas fiscais previsíveis com estados', pts: 2, stance: 'legado', note: 'Você apresenta programa, meta e cronograma. Bruno responde com slogan.' },
          { l: 'Decretar força nacional imediata e crédito extraordinário nas capitais', pts: 1, stance: 'ataque', note: 'A fala soa dura, mas o mercado reage ao custo da medida.' },
          { l: 'Atribuir o desgaste exclusivamente ao Banco Central e aos governadores', pts: 0, stance: 'ataque', note: 'O moderador cobra liderança do Planalto. Bruno aproveita o espaço.' }
        ]
      },
      {
        topic: 'Contas da União',
        q: `O déficit volta à manchete e a ${house} ameaça travar a LDO. Como fechar a conta sem paralisar o país?`,
        answers: [
          { l: 'Revisar subsídios, preservar saúde/educação e negociar reforma tributária', pts: 2, stance: 'legado', note: 'Você cita números reais. O Assessor pisca em aprovação.' },
          { l: 'Ampliar parcerias de infraestrutura para destravar investimentos', pts: 1, stance: 'futuro', note: 'A ideia agrada parte do setor produtivo, mas enfrenta ceticismo sindical.' },
          { l: 'Ignorar a meta fiscal e imprimir crédito sem contrapartida', pts: 0, stance: 'ataque', note: 'Silêncio desconfortável no estúdio; o mediador mostra a curva de juros.' }
        ]
      },
      {
        topic: 'Projeto de país',
        q: `Por que o eleitor brasileiro deveria lhe dar mais quatro anos no Planalto?`,
        answers: [
          { l: 'Porque começamos reformas estruturais que precisam terminar', pts: 2, stance: 'futuro', note: 'A sobriedade contrasta com as promessas fáceis do adversário.' },
          { l: 'Porque o Brasil fechou o mandato com entregas concretas', pts: 1, stance: 'legado', note: 'Os dados ajudam, mas a disputa segue acirrada.' },
          { l: 'Porque o adversário representaria retrocesso', pts: 0, stance: 'ataque', note: 'Rende corte na internet, mas não decide voto indeciso.' }
        ]
      }
    ];
  }

  return [
    {
      topic: 'Segurança pública',
      q: `Você prometeu reduzir a violência em ${ter.name}. A corporação está no limite, ${keyRegion} cobra e o adversário diz que falta comando. O que responde?`,
      answers: [
        { l: 'Investir em inteligência, formação e prevenção', pts: 2, stance: 'legado', note: 'Você apresenta programa, meta e prazo. Bruno responde com slogan. A plateia anota.' },
        { l: 'Operação policial imediata em todas as regiões críticas', pts: 1, stance: 'ataque', note: 'A resposta é firme. O moderador pergunta quem paga a conta. Você não responde.' },
        { l: 'A culpa é do governo federal, que cortou repasses', pts: 0, stance: 'ataque', note: 'O moderador lembra que segurança também é responsabilidade estadual. O estúdio ri. Bruno agradece.' }
      ]
    },
    {
      topic: 'Contas públicas',
      q: `O caixa não fecha. O 13º está na mesa e a ${house} ameaça travar o orçamento. Como você fecha a conta?`,
      answers: [
        { l: 'Cortar privilégios e revisar contratos', pts: 2, stance: 'legado', note: 'Você cita números. A plateia presta atenção. O Assessor pisca em aprovação.' },
        { l: 'Empréstimo com prazo longo e investimento', pts: 1, stance: 'futuro', note: 'A resposta é plausível. O adversário chama de "conta para o próximo mandato".' },
        { l: `A conta é de Brasília, não de ${ter.name}`, pts: 0, stance: 'ataque', note: 'O moderador mostra a planilha. A planilha é sua. O estúdio fica em silêncio.' }
      ]
    },
    {
      topic: 'Legado e futuro',
      q: 'Por que o eleitor deveria lhe dar mais quatro anos?',
      answers: [
        { l: 'Porque começamos o que precisa terminar', pts: 2, stance: 'futuro', note: 'A resposta é sóbria. Bruno promete milagre. O eleitor cansado prefere a sobriedade.' },
        { l: `Porque os números mostram que ${ter.name} melhorou`, pts: 1, stance: 'legado', note: 'Os números ajudam. A memória do eleitor também tem números.' },
        { l: 'Porque o adversário é pior', pts: 0, stance: 'ataque', note: 'O ataque rende meme. O meme não vota. O eleitor também não gostou.' }
      ]
    }
  ];
}

function startDebate() {
  if (!G || G.gameOver) return;

  const rounds = getDebateRounds(G);
  const role = typeof getRoleCfg === 'function' ? getRoleCfg(G) : { electionYear: 2030 };
  const party = typeof getPartyCfg === 'function' ? getPartyCfg(G) : { short: 'PFD', number: '97' };
  const title = typeof getGovTitle === 'function' ? getGovTitle(G) : 'Governador';
  const year = role.electionYear || 2030;

  const st = { round: 0, score: 0, picks: [], feedback: null, dossierUsed: false };
  const canDossier = () => !st.dossierUsed && G.esc >= 20;
  const backdrop = createModal({
    title: `Debate final — eleição de ${year}`,
    body: '<div class="debate-root" id="debate-root"></div>',
    className: 'wide debate-modal'
  });
  const closeBtn = backdrop.querySelector('[data-modal-close]');
  if (closeBtn) closeBtn.style.display = 'none';
  const root = backdrop.querySelector('#debate-root');

  const header = () => `
    <div class="debate-stage">
      <div class="debate-cand player">
        ${portraitFrame(G.avatar, 'neutral', 64, 86)}
        <div class="dc-info"><b>${escapeHtml(G.playerName || title)}</b><span>${escapeHtml(party.short)} · ${escapeHtml(party.number)}</span></div>
      </div>
      <div class="debate-vs">VS</div>
      <div class="debate-cand bruno">
        ${portraitFrame('bruno', 'happy', 64, 86)}
        <div class="dc-info"><b>Bruno Machado</b><span>MNR · 30</span></div>
      </div>
    </div>
    <div class="debate-score">
      <span>Rodada ${Math.min(st.round + 1, rounds.length)} de ${rounds.length}</span>
      <span class="debate-pips">${Array.from({ length: 6 }, (_, i) => `<i class="${i < st.score ? 'on' : ''}"></i>`).join('')}</span>
      <span>${st.score}/6</span>
    </div>
  `;

  const finish = () => {
    const total = st.score;
    G.flags.debateScore = total;
    G.debate = { score: total, picks: st.picks.slice() };
    const counts = {};
    st.picks.forEach(p => { counts[p.stance] = (counts[p.stance] || 0) + 1; });
    const dominant = Object.keys(counts).sort((a, b) => counts[b] - counts[a])[0];
    if (dominant) G.flags.debate = dominant;
    G.trust.vera = clamp((G.trust.vera ?? 40) + (total >= 4 ? 4 : -2), 0, 100);
    G.trust.vania = clamp((G.trust.vania ?? 55) + (total >= 4 ? 2 : -1), 0, 100);
    G.history.push({
      turn: G.turn,
      subject: `Debate final — ${year}`,
      label: `Desempenho: ${total}/6`,
      deltas: [`Debate ${total}/6`],
      result: total >= 5 ? 'Você dominou o debate. O adversário passou a noite respondendo.' : total >= 3 ? 'O debate foi equilibrado. Ninguém mudou de voto, mas ninguém desligou a TV.' : 'O debate foi ruim. O adversário sorriu e o Assessor fingiu que não viu.'
    });
    refreshAll();
    closeModal(backdrop);
    showAssessorBubble(total >= 5 ? 'Chefe, o debate foi bom. Isso me preocupa.' : total >= 3 ? 'Empatou. Em ano eleitoral, empatar é quase perder.' : 'Chefe, o Bruno saiu maior do debate. E ele já era grande.');
  };

  const renderFeedback = () => {
    const fb = st.feedback;
    root.innerHTML = `
      ${header()}
      <div class="debate-feedback">
        <div class="df-answer">${escapeHtml(fb.answer.l)}</div>
        <p>${escapeHtml(fb.answer.note)}</p>
        <div class="df-points">${fb.answer.pts > 0 ? `+${fb.answer.pts} ponto(s)` : 'Nenhum ponto'}</div>
        <button class="win-btn primary" data-debate-next type="button">${st.round + 1 >= rounds.length ? 'Ver o resultado' : 'Próxima pergunta'}</button>
      </div>
    `;
    root.querySelector('[data-debate-next]').addEventListener('click', () => {
      st.feedback = null;
      st.round++;
      render();
    });
  };

  const renderSummary = () => {
    const total = st.score;
    const verdict = total >= 5 ? 'Vitória no debate' : total >= 3 ? 'Empate técnico' : 'Derrota no debate';
    root.innerHTML = `
      ${header()}
      <div class="debate-summary">
        <h3>${escapeHtml(verdict)}</h3>
        <p>${total >= 5 ? 'Você controlou o tempo, os números e a paciência do moderador. O adversário passou a noite respondendo.' : total >= 3 ? 'Ninguém mudou de voto. O eleitor cansado agradeceu o intervalo.' : 'O adversário sorriu, o moderador insistiu e o seu tempo acabou antes da resposta.'}</p>
        <div class="debate-review">
          ${st.picks.map((p, i) => `<div><b>${i + 1}.</b> ${escapeHtml(p.l)} <span>+${p.pts}</span></div>`).join('')}
        </div>
        <div class="df-points">${total}/6 pontos · o desempenho entra na apuração</div>
        <button class="win-btn primary" data-debate-finish type="button">Encerrar debate</button>
      </div>
    `;
    root.querySelector('[data-debate-finish]').addEventListener('click', finish);
  };

  const render = () => {
    if (st.feedback) { renderFeedback(); return; }
    if (st.round >= rounds.length) { renderSummary(); return; }
    const round = rounds[st.round];
    root.innerHTML = `
      ${header()}
      <div class="debate-question">
        <div class="dq-topic">${escapeHtml(round.topic)}</div>
        <p>${escapeHtml(round.q)}</p>
      </div>
      <div class="debate-answers">
        ${round.answers.map((a, i) => `
          <button class="option-btn debate-answer" data-debate-answer="${i}" type="button">
            <b>${escapeHtml(a.l)}</b>
          </button>
        `).join('')}
      </div>
      ${canDossier() ? `
        <div class="debate-dossier">
          <button class="option-btn danger" data-debate-dossier type="button">
            <b>Abrir o dossiê contra Bruno</b>
            <span class="opt-cost">+2 pontos · Escândalo +4 · Bruno −10 · uso único</span>
          </button>
        </div>
      ` : ''}
      <p class="muted" style="font-size:11px;margin-bottom:0">O microfone está aberto. O adversário também.</p>
    `;
    root.querySelectorAll('[data-debate-answer]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.disabled) return;
        const answer = round.answers[Number(btn.dataset.debateAnswer)];
        st.score += answer.pts;
        st.picks.push(answer);
        st.feedback = { answer };
        render();
      });
    });
    const dossierBtn = root.querySelector('[data-debate-dossier]');
    if (dossierBtn) {
      dossierBtn.addEventListener('click', () => {
        if (st.dossierUsed) return;
        st.dossierUsed = true;
        st.score += 2;
        const answer = {
          l: 'Abrir o dossiê contra Bruno',
          pts: 2,
          stance: 'dossie',
          note: 'Você cita datas, contratos e o nome de um assessor do adversário. O estúdio silencia. Bruno perde a linha — e a campanha dele perde a linha também. O custo vem na forma de um inquérito.'
        };
        st.picks.push(answer);
        if (typeof applyEffects === 'function') applyEffects(G, { esc: 4, trust: { bruno: -10 } });
        st.feedback = { answer };
        render();
      });
    }
  };

  render();
}
