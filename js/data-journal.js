/* ============================================================
   POLITICS 27 — sistema de edição do jornal O GLOBO DO RIO
   12 jornalistas, 12 leitores, 3 tons (favorável, neutro, crítico),
   texto gerado a partir do estado real, sem repetir os últimos nomes/manchetes.
   ============================================================ */

const JOURNALISTS = [
  { id: 'j01', name: 'Marina Vasconcelos', role: 'Colunista de Política', specialty: 'ALERJ e bastidores' },
  { id: 'j02', name: 'Rafael Bittencourt', role: 'Repórter Especial', specialty: 'Contas públicas' },
  { id: 'j03', name: 'Clarice Mendonça', role: 'Editora de Metrópole', specialty: 'Baixada e transportes' },
  { id: 'j04', name: 'Tiago Alencar', role: 'Repórter Policial', specialty: 'Segurança e milícia' },
  { id: 'j05', name: 'Helena Queiroz', role: 'Analista Econômica', specialty: 'Royalties e Fazenda' },
  { id: 'j06', name: 'Eduardo Paiva', role: 'Setorista do Palácio', specialty: 'Chefia de Gabinete' },
  { id: 'j07', name: 'Camila Barreto', role: 'Colunista Social e Urbana', specialty: 'Cultura e Turismo' },
  { id: 'j08', name: 'Leonardo Peixoto', role: 'Repórter Investigativo', specialty: 'Contratos e MP' },
  { id: 'j09', name: 'Patrícia Tavares', role: 'Editora de Saúde e Ensino', specialty: 'Hospitais e escolas' },
  { id: 'j10', name: 'Gabriel Nogueira', role: 'Correspondente Regional', specialty: 'Norte, Sul e Serra' },
  { id: 'j11', name: 'Renata Magalhães', role: 'Editorialista', specialty: 'Conjuntura estadual' },
  { id: 'j12', name: 'Bruno Coelho', role: 'Cronista Urbano', specialty: 'Cotidiano fluminense' }
];

const READERS = [
  { id: 'r01', name: 'Sônia Aparecida', neighborhood: 'Belford Roxo · Baixada' },
  { id: 'r02', name: 'Seu Raimundo', neighborhood: 'Tijuca · Capital' },
  { id: 'r03', name: 'Cláudia Ferreira', neighborhood: 'Icaraí · Leste Metropolitano' },
  { id: 'r04', name: 'Marcos Vinícius', neighborhood: 'Nova Iguaçu · Baixada' },
  { id: 'r05', name: 'Dona Tereza', neighborhood: 'Petrópolis · Região Serrana' },
  { id: 'r06', name: 'Jefferson Oliveira', neighborhood: 'Campo Grande · Capital' },
  { id: 'r07', name: 'Aline Costa', neighborhood: 'Campos dos Goytacazes · Norte' },
  { id: 'r08', name: 'Wagner Pereira', neighborhood: 'Volta Redonda · Sul Fluminense' },
  { id: 'r09', name: 'Luciana Rocha', neighborhood: 'Cabo Frio · Região dos Lagos' },
  { id: 'r10', name: 'Paulo Henrique', neighborhood: 'São Gonçalo · Leste Metropolitano' },
  { id: 'r11', name: 'Márcia Gomes', neighborhood: 'Madureira · Capital' },
  { id: 'r12', name: 'Antônio Carlos', neighborhood: 'Duque de Caxias · Baixada' }
];

const JOURNAL_TONE_LABELS = {
  favoravel: 'Edição Favorável',
  neutro: 'Edição Equilibrada',
  critico: 'Edição Crítica'
};

const JOURNAL_NOTES_POOL = [
  'Servidor encontra disquete de 1997 com a senha do Wi-Fi no terceiro andar. Ninguém consegue ler.',
  'Ar-condicionado do salão nobre quebra pela 14ª vez. Licitação emergencial vira pauta do dia.',
  'Assessor é visto piscando durante coletiva. Assessoria nega emoção e culpa oscilação elétrica.',
  'Estagiário descobre que o sistema funciona melhor depois de desligar o estabilizador. É elogiado.',
  'Palácio encomenda 200 cadeiras ergonômicas. Nenhuma gira, mas todas têm número de patrimônio.',
  'Relatório oficial sai com 300 páginas e uma conclusão única na última linha: "aguardando dotação".',
  'Elevador privativo da ala oeste para no segundo andar com três deputados e uma bandeja de café.',
  'Placa de "Obra em Andamento" completa aniversário em terreno vazio na Avenida Brasil.',
  'Secretaria de Comunicação inaugura mural de metas com post-its coloridos; dois já caíram atrás da mesa.',
  'Impressora matricial do Gabinete consome três caixas de formulário contínuo para imprimir um memorando.'
];

function journalPickFresh(rand, pool, recentList, keyFn) {
  const filtered = pool.filter(item => !recentList.includes(keyFn(item)));
  const candidates = filtered.length ? filtered : pool;
  return candidates[Math.floor(rand() * candidates.length)];
}

function journalPushRecent(arr, val, limit = 3) {
  if (!val) return;
  arr.push(val);
  while (arr.length > limit) arr.shift();
}

function computeJournalTone(s, rand, pressBias = 0) {
  const recMonthly = typeof getRecurringMonthlyTotal === 'function' ? getRecurringMonthlyTotal(s) : 0;
  let score = 0;
  if (s.approval >= 54) score += 2;
  else if (s.approval < 42) score -= 2;
  if (s.caixa >= 2.0) score += 1;
  else if (s.caixa <= -2.0) score -= 2;
  if (s.seg >= 55) score += 1;
  else if (s.seg < 35) score -= 2;
  if (s.esc >= 55) score -= 3;
  else if (s.esc <= 15) score += 1;
  const maxH = typeof getHouseMax === 'function' ? getHouseMax(s) : 70;
  if (s.alerj >= maxH * 0.62) score += 1;
  else if (s.alerj < maxH * 0.46) score -= 1;
  if (recMonthly <= -300) score -= 1;
  score += Math.max(-2, Math.min(2, Number(pressBias) * 2));

  const weights = score >= 2
    ? { favoravel: 55, neutro: 30, critico: 15 }
    : score <= -2
      ? { favoravel: 12, neutro: 28, critico: 60 }
      : { favoravel: 28, neutro: 44, critico: 28 };

  const tones = ['favoravel', 'neutro', 'critico'];
  return pickWeighted(rand, tones, tones.map(t => weights[t]));
}

function buildMainPool(s, tone, context) {
  const gov = typeof getGovTitle === 'function' ? getGovTitle(s).toUpperCase() : 'GOVERNADOR';
  const ter = typeof getTerritoryCfg === 'function' ? getTerritoryCfg(s) : { name: 'Estado', assemblyName: 'ALERJ', palace: 'Palácio' };
  const houseLabel = (typeof getHouseName === 'function' ? getHouseName(s) : (ter.assemblyName || 'ALERJ')).toUpperCase();
  const maxH = typeof getHouseMax === 'function' ? getHouseMax(s) : 70;
  const { regionBest, regionWorst, worstDelta, bestDelta, recMonthly } = context;
  const pool = [];

  if (tone === 'favoravel') {
    if (bestDelta >= 2) {
      pool.push({
        text: `GESTÃO AVANÇA NA ${regionBest.toUpperCase()} E GANHA FÔLEGO EM ${ter.uf}`,
        sub: `Indicadores de ${regionBest} puxam a aprovação para ${Math.round(s.approval)}% no fechamento do ciclo.`
      });
    }
    if (s.caixa >= 1.5) {
      pool.push({
        text: `CONTAS NO AZUL DÃO RESPIRO AO GABINETE NA VIRADA DO CICLO`,
        sub: `Saldo fecha em ${fmtMoney(s.caixa)} e reduz pressão imediata da equipe econômica.`
      });
    }
    if (s.seg >= 55) {
      pool.push({
        text: `${gov} COLHE ALÍVIO NAS PESQUISAS COM AVANÇO EM INDICADORES`,
        sub: `Índice principal marca ${Math.round(s.seg)} pontos e fortalece discurso oficial.`
      });
    }
    pool.push(
      {
        text: `${gov} CONSOLIDA AGENDA E AMPLIA MARGEM NA ${houseLabel}`,
        sub: `Com ${Math.round(s.alerj)}/${maxH} votos alinhados, mandato ganha fôlego para atravessar o calendário.`
      },
      {
        text: `AVANÇO EM METAS DÁ NOVO RITMO À ATUAÇÃO POLÍTICA EM ${ter.name.toUpperCase()}`,
        sub: `Levantamento regional aponta melhora na percepção do eleitorado sobre entregas locais.`
      },
      {
        text: `GABINETE EXIBE ENTREGAS E SEGURA PRESSÃO DA OPOSIÇÃO`,
        sub: `Mesmo sob cobrança por resultados, núcleo político fecha o período sem sobressaltos.`
      }
    );
  } else if (tone === 'critico') {
    if (s.esc >= 50) {
      pool.push({
        text: `SUSPEITAS EM CONTRATOS E EMENDAS CERCAM O GABINETE E MOBILIZAM OPOSIÇÃO`,
        sub: `Bastidores da ${houseLabel} e órgãos de controle ampliam pressão sobre a condução política.`
      });
    }
    if (s.caixa <= -2.0) {
      pool.push({
        text: `SALDO ENTRA NO VERMELHO E EXPÕE RISCO DE PARALISIA`,
        sub: `Saldo recua para ${fmtMoney(s.caixa)} e acende alerta máximo para o próximo período.`
      });
    }
    if (s.seg < 35) {
      pool.push({
        text: `DESGASTE CRESCE E PRESSIONA ${gov} POR RESPOSTAS IMEDIATAS`,
        sub: `Indicador cai a ${Math.round(s.seg)}/100 e amplia cobranças nas ruas e no plenário.`
      });
    }
    if (worstDelta <= -2) {
      pool.push({
        text: `DESGASTE EM ${regionWorst.toUpperCase()} DERRUBA APROVAÇÃO DO MANDATO`,
        sub: `Queda em ${regionWorst} expõe fadiga do eleitor com promessas paradas.`
      });
    }
    if (recMonthly <= -200) {
      pool.push({
        text: `CONTA MENSAL CRESCE E APERTA MARGEM ORÇAMENTÁRIA`,
        sub: `Compromissos recorrentes já somam ${fmtMonthly(recMonthly)} e reduzem espaço para novos investimentos.`
      });
    }
    pool.push(
      {
        text: `${gov} ENFRENTA DESGASTE E VÊ COBRANÇA CRESCER NA ${houseLabel}`,
        sub: `Com ${Math.round(s.alerj)}/${maxH} votos alinhados, base patina para conter críticas.`
      },
      {
        text: `PROBLEMAS ACUMULADOS TESTAM PACIÊNCIA DO ELEITORADO DE ${ter.uf}`,
        sub: `Com aprovação em ${Math.round(s.approval)}%, mandato entra no novo ciclo sob fogo cruzado.`
      }
    );
  } else {
    pool.push(
      {
        text: `${gov} FECHA PERÍODO ENTRE ALÍVIO PONTUAL E CONTAS APERTADAS`,
        sub: `Balanço mostra aprovação em ${Math.round(s.approval)}% e saldo de ${fmtMoney(s.caixa)} no fechamento.`
      },
      {
        text: `GABINETE ADMINISTRA BASE NA ${houseLabel} ENQUANTO COBRANÇA SE MANTÉM`,
        sub: `Articulação sustenta ${Math.round(s.alerj)}/${maxH} votos no plenário e tenta equilibrar demandas regionais.`
      },
      {
        text: `BALANÇO EXPÕE AVANÇOS EM ÁREAS E GARGALOS EM OUTRAS`,
        sub: `Enquanto ${regionBest} reage, ${regionWorst} cobra respostas rápidas.`
      },
      {
        text: `${gov} NEGOCIA PRIORIDADES PARA EVITAR TRAVAMENTO NO PRÓXIMO CICLO`,
        sub: `Equipe divide atenções entre orçamento e cumprimento das metas prometidas.`
      }
    );
  }
  return pool;
}

function buildMainParagraphs(s, tone, context) {
  const { regionBest, regionWorst, recMonthly, promisesOk, promisesTotal, lastCrisis, lastEvent } = context;
  const oGov = typeof formatGovText === 'function' ? formatGovText('{o_gov}', s) : 'o governador';
  const ter = typeof getTerritoryCfg === 'function' ? getTerritoryCfg(s) : { name: 'Estado', palace: 'Palácio', assemblyName: 'ALERJ' };
  const maxH = typeof getHouseMax === 'function' ? getHouseMax(s) : 70;
  const houseLabel = typeof getHouseName === 'function' ? getHouseName(s) : ter.assemblyName;

  const p1 = tone === 'favoravel'
    ? `No balanço de ${getTurnLabel(s.turn, s)}, ${oGov} buscou capitalizar os números de ${regionBest} e sustentar a aprovação em ${Math.round(s.approval)}% em ${ter.name}. Aliados atribuem o respiro à articulação com os ${Math.round(s.alerj)}/${maxH} votos da base na ${houseLabel}.`
    : tone === 'critico'
      ? `O fechamento de ${getTurnLabel(s.turn, s)} deixou pouco espaço para comemoração. Com aprovação média de ${Math.round(s.approval)}% e cobrança forte em ${regionWorst}, a equipe e ${oGov} passaram a semana tentando explicar o saldo de ${fmtMoney(s.caixa)}.`
      : `Ao encerrar ${getTurnLabel(s.turn, s)}, ${oGov} contabilizou aprovação de ${Math.round(s.approval)}% e saldo em ${fmtMoney(s.caixa)}. Enquanto ${regionBest} apresentou reação mais favorável, lideranças de ${regionWorst} reforçaram a pauta de cobranças.`;

  const fiscalNote = recMonthly !== 0
    ? `Na planilha financeira, o peso dos compromissos mensais recorrentes atingiu ${fmtMonthly(recMonthly)} (${fmtQuarterly((recMonthly * 3) / 1000)} por período), exigindo cálculo fino para os próximos meses.`
    : `Sem novos compromissos mensais permanentes em vigor neste fechamento, o gabinete mantém atenção voltada aos próximos vencimentos e emendas.`;

  let eventNote = promisesTotal > 0
    ? `Nos projetos assumidos pelo gabinete, ${promisesOk} de ${promisesTotal} metas constam como concluídas no painel.`
    : `O gabinete segue analisando propostas de projetos estratégicos para a segunda metade do calendário.`;
  if (lastCrisis) {
    eventNote = `O período também foi marcado pela crise "${lastCrisis.subject}", cuja resposta ("${lastCrisis.label}") segue repercutindo nos bastidores (${promisesTotal > 0 ? `${promisesOk}/${promisesTotal} projetos entregues` : 'carteira em construção'}).`;
  } else if (lastEvent) {
    eventNote = `O noticiário destacou ainda o evento urgente "${lastEvent.subject.replace(/^\[Evento (?:bom|ruim)\]\s*/i, '')}", além do placar de ${promisesTotal > 0 ? `${promisesOk}/${promisesTotal} projetos entregues` : 'projetos em análise'}.`;
  }

  const metricName = typeof getMetricLabel === 'function' ? getMetricLabel(s, 'seg') : 'Segurança';
  const instName = typeof getMetricLabel === 'function' ? getMetricLabel(s, 'bras') : 'Brasília';
  const secNote = `Em ${metricName}, o placar marca ${Math.round(s.seg)}/100, enquanto ${instName} acompanha o índice de ${Math.round(s.bras)}/100.`;
  return [p1, fiscalNote, `${eventNote} ${secNote}`];
}

function buildSecondaryPool(s, tone) {
  const pool = [];
  const chains = typeof getChainsMap === 'function' ? getChainsMap(s) : CHAINS;
  Object.entries(chains).forEach(([cid, c]) => {
    if ((s.chains[cid] || 0) >= 2) {
      pool.push({ text: `${c.name.toUpperCase()}: PROJETO AVANÇA E ENTRA NA VITRINE DO MANDATO`, body: `${c.desc}` });
    }
  });

  if (tone === 'critico') {
    pool.push(
      { text: 'FILAS E MANUTENÇÃO MANTÊM PRESSÃO SOBRE SERVIÇOS PÚBLICOS', body: 'Sindicatos e associações de usuários entregam nova pauta de reivindicações ao gabinete.' },
      { text: 'OPOSIÇÃO PROTOCOLA PEDIDOS DE INFORMAÇÃO SOBRE GASTOS DO PERÍODO', body: 'Parlamentares miram contratos e cobram audiência pública no plenário.' }
    );
  } else if (tone === 'favoravel') {
    pool.push(
      { text: 'LIDERANÇAS LOCAIS CELEBRAM REPASSES E ABERTURA DE FRENTES', body: 'Gestores regionais destacam agilidade na liberação de recursos.' },
      { text: 'SETOR DE SERVIÇOS REAGE E AJUDA ARRECADAÇÃO LOCAL', body: 'Movimento econômico dá fôlego extra às contas públicas.' }
    );
  } else {
    pool.push(
      { text: 'PROJETOS REGIONAIS ENTRAM EM REVISÃO DE CRONOGRAMA', body: 'Equipes ajustam metas físicas de acordo com a disponibilidade orçamentária.' },
      { text: 'BASES COBRAM CALENDÁRIO DE ENTREGAS NO INTERIOR', body: 'Lideranças locais aguardam definição sobre recursos de infraestrutura e saúde.' }
    );
  }
  return pool;
}

function buildOpinion(s, tone, journalist) {
  const oGov = typeof formatGovText === 'function' ? formatGovText('{o_gov}', s) : 'o governador';
  const ter = typeof getTerritoryCfg === 'function' ? getTerritoryCfg(s) : { name: 'Estado' };
  const house = typeof getHouseName === 'function' ? getHouseName(s) : 'Casa Legislativa';
  const palace = typeof getPalaceName === 'function' ? getPalaceName(s) : 'Palácio';
  const halfH = Math.round((typeof getHouseMax === 'function' ? getHouseMax(s) : 70) * 0.5);
  const specLabel = typeof adaptTextToContext === 'function' ? adaptTextToContext(journalist.specialty, s) : journalist.specialty;
  if (tone === 'favoravel') {
    return {
      title: `Análise — ${specLabel}`,
      text: `O período mostra que ${oGov} conseguiu transformar entregas pontuais em capital político em ${ter.name}. Ainda há contas sensíveis pela frente, sobretudo quando a margem aperta, mas a combinação de articulação na ${house} com resposta rápida nas crises manteve o mandato no controle da pauta.`
    };
  }
  if (tone === 'critico') {
    return {
      title: `Análise — ${specLabel}`,
      text: `Não falta diagnóstico no ${palace}; falta margem de erro. Entre a pressão dos compromissos mensais, a impaciência da ${s.alerj < halfH ? `${house} dividida` : 'rua'} e as cobranças sobre projetos parados, ${oGov} entra no próximo ciclo tendo de escolher quem ficará sem verba.`
    };
  }
  return {
    title: `Análise — ${specLabel}`,
    text: `O eleitorado de ${ter.name} raramente dá trégua a quem ocupa o posto, e ${getTurnLabel(s.turn, s)} confirmou a regra. Sem colapso imediato, mas longe de qualquer folga confortável, o mandato avança onde há recurso e improvisa onde o cobertor continua curto.`
  };
}

function buildReaderLetter(s, tone, reader, context) {
  const { regionWorst, regionBest } = context;
  const palace = typeof getPalaceName === 'function' ? getPalaceName(s) : 'Palácio';
  if (tone === 'favoravel') {
    return `Aqui em ${reader.neighborhood} deu para notar melhora no atendimento e na circulação nesta semana. Ainda falta muito para resolver tudo, principalmente perto de ${regionWorst}, mas quando o trabalho funciona a gente também precisa reconhecer. — ${reader.name}`;
  }
  if (tone === 'critico') {
    return `Todo trimestre o discurso em ${palace} diz que a conta está sob controle, mas quem pega condução e espera consulta em ${reader.neighborhood} continua vendo o problema do mesmo tamanho. Enquanto ${regionBest} aparece na propaganda, aqui seguimos esperando resposta concreta. — ${reader.name}`;
  }
  return `Li o balanço do período e fica a sensação de que metade das coisas andou e a outra metade ficou para depois. Em ${reader.neighborhood}, o morador só quer saber quando a promessa vira obra entregue e sem aumento no custo de vida. — ${reader.name}`;
}

function generateJournalEdition(s) {
  if (!s.journalHistory) s.journalHistory = { authors: [], headlines: [], readers: [], notes: [] };
  const jh = s.journalHistory;
  const rand = seedStream(s.seed, `journal:${s.turn}`);

  const regMap = typeof getRegionsMap === 'function' ? getRegionsMap(s) : REGIONS;
  const regKeys = Object.keys(regMap);
  const ter = typeof getTerritoryCfg === 'function' ? getTerritoryCfg(s) : { readers: READERS, paperName: 'O GLOBO DO RIO' };
  const readersPool = (ter.readers && ter.readers.length) ? ter.readers : READERS;

  const prev = s.turnStart || snapshotState(s);
  const deltas = regKeys.map(k => ({ k, d: (s.apr[k] ?? 45) - (prev.apr[k] ?? 45) })).sort((a, b) => a.d - b.d);
  const worst = deltas[0];
  const best = deltas[deltas.length - 1];
  const context = {
    regionWorst: regMap[worst.k].short,
    regionBest: regMap[best.k].short,
    worstDelta: worst.d,
    bestDelta: best.d,
    recMonthly: typeof getRecurringMonthlyTotal === 'function' ? getRecurringMonthlyTotal(s) : 0,
    promisesOk: typeof getPromiseStatus === 'function' ? getPromiseStatus(s).filter(p => p.ok).length : 0,
    promisesTotal: typeof getPromiseStatus === 'function' ? getPromiseStatus(s).length : 0,
    lastCrisis: (s.history || []).slice().reverse().find(h => h.turn === s.turn && /^ERRO FATAL/i.test(h.subject || '')),
    lastEvent: (s.history || []).slice().reverse().find(h => h.turn === s.turn && /^\[Evento/i.test(h.subject || ''))
  };

  const tone = computeJournalTone(s, rand, typeof getPressBias === 'function' ? getPressBias(s) : 0);

  const mainAuthor = journalPickFresh(rand, JOURNALISTS, jh.authors, j => j.id);
  const opinionCandidates = JOURNALISTS.filter(j => j.id !== mainAuthor.id);
  const opinionAuthor = journalPickFresh(rand, opinionCandidates, jh.authors, j => j.id);
  const reader = journalPickFresh(rand, readersPool, jh.readers, r => r.id);

  const expPool = JOURNALISTS.filter(j => j.id !== mainAuthor.id && j.id !== opinionAuthor.id);
  const editor = expPool[Math.floor(rand() * expPool.length)] || JOURNALISTS[0];
  const redatorPool = expPool.filter(j => j.id !== editor.id);
  const redator = redatorPool[Math.floor(rand() * redatorPool.length)] || JOURNALISTS[1];
  const revisaoPool = redatorPool.filter(j => j.id !== redator.id);
  const revisao = revisaoPool[Math.floor(rand() * revisaoPool.length)] || JOURNALISTS[2];

  const mainPool = buildMainPool(s, tone, context);
  const mainPick = journalPickFresh(rand, mainPool, jh.headlines, h => h.text);
  const secPool = buildSecondaryPool(s, tone);
  const secPick = journalPickFresh(rand, secPool, jh.headlines, h => h.text);
  const noteText = journalPickFresh(rand, JOURNAL_NOTES_POOL, jh.notes, n => n);

  journalPushRecent(jh.authors, mainAuthor.id, 3);
  journalPushRecent(jh.authors, opinionAuthor.id, 3);
  journalPushRecent(jh.headlines, mainPick.text, 3);
  journalPushRecent(jh.readers, reader.id, 3);
  journalPushRecent(jh.notes, noteText, 3);

  /* Relação com a imprensa: edição favorável aproxima, crítica afasta. */
  if (typeof adjustJournalistRelation === 'function') {
    const dir = tone === 'favoravel' ? 3 : (tone === 'critico' ? -3 : 0);
    if (dir) {
      adjustJournalistRelation(s, mainAuthor.id, dir);
      adjustJournalistRelation(s, opinionAuthor.id, dir);
    }
  }

  /* Fact-check pendente entra nesta edição e é consumido. */
  let factCheck = null;
  if (Array.isArray(s.factChecks) && s.factChecks.length) {
    factCheck = s.factChecks.pop();
    s.factChecks = [];
  }

  const editionNumber = (s.headlineEditions ? s.headlineEditions.length : 0) + 1;
  const opinion = buildOpinion(s, tone, opinionAuthor);
  const letterText = buildReaderLetter(s, tone, reader, context);
  const paragraphs = buildMainParagraphs(s, tone, context);

  return {
    turn: s.turn,
    editionNumber,
    paperName: ter.paperName || 'O GLOBO DO RIO',
    tone,
    toneLabel: JOURNAL_TONE_LABELS[tone],
    main: {
      text: mainPick.text,
      sub: mainPick.sub,
      byline: `${mainAuthor.name} (${mainAuthor.role})`,
      authorId: mainAuthor.id,
      paragraphs
    },
    secondary: {
      text: secPick.text,
      body: secPick.body
    },
    opinion: {
      title: opinion.title,
      text: opinion.text,
      author: `${opinionAuthor.name} — ${opinionAuthor.role}`,
      authorId: opinionAuthor.id
    },
    letter: {
      text: letterText,
      reader: `${reader.name} (${reader.neighborhood})`,
      readerId: reader.id
    },
    note: { text: noteText },
    factCheck,
    expediente: {
      editor: editor.name,
      redator: redator.name,
      revisao: revisao.name
    },
    headlines: [
      { type: 'main', text: mainPick.text },
      { type: 'secondary', text: secPick.text },
      { type: 'note', text: noteText }
    ]
  };
}
