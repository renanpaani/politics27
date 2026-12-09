/* ============================================================
   POLITICS 27 — cargos políticos e suas mecânicas próprias
   Executivo: Presidente · Legislativo: Deputado Federal e Senador
   ============================================================ */

const ROLES = {
  dep_federal: {
    id: 'dep_federal',
    careerOrder: 2,
    paradigm: 'legislative',
    needsState: true,
    titleM: 'Deputado Federal',
    titleF: 'Deputada Federal',
    shortDesc: 'Câmara dos Deputados em Brasília (/513) · 4 anos',
    longDesc: 'Traga emendas federais para seu estado, relate reformas nacionais na Câmara e dispute espaço nas bancadas temáticas.',
    durationLabel: '16 trimestres (2027–2030)',
    electionRule: 'Proporcional no estado: 40%+ reelege; 56%+ = Líder de Bancada',
    winThreshold: 40,
    goldThreshold: 56,
    startMetrics: { caixa: 3.0, seg: 52, alerj: 265, bras: 52 },
    metrics: {
      caixa: { label: 'Emendas Federais', unit: 'bi', hint: 'Emendas individuais e de bancada para enviar ao seu estado.', min: -6, max: 10 },
      seg: { label: 'Influência em Brasília', unit: '/100', hint: 'Peso no Colégio de Líderes e relatorias da Câmara.' },
      apr: { label: 'Aprovação no Estado', hint: 'Popularidade nas regiões do seu estado. 40%+ renova seu mandato.' },
      alerj: { label: 'Votos na Câmara (/513)', fixedMax: 513, hint: '257 votos aprovam leis ordinárias; 308 aprovam PECs.' },
      bras: { label: 'Relação com o Planalto', hint: 'Define a velocidade de liberação das emendas pelo Planalto.' },
      esc: { label: 'Conselho / STF / PGR', zeroMsg: 'Sem inquérito em Brasília.', highMsg: 'PGR pediu abertura de inquérito no STF!' }
    },
    chains: {
      pec_federativa: { name: 'PEC do Pacto Federativo', icon: 'doc', stages: ['Protocolo', 'CCJ', 'Comissão Especial', 'Promulgação'], deadlines: [2, 6, 10, 14], desc: 'Ampliar repasses da União para estados e municípios.' },
      emenda_infra_uf: { name: 'Emenda de Bancada para Infraestrutura', icon: 'train', stages: ['Reunião Bancada', 'LOA', 'Empenho', 'Obra no Estado'], deadlines: [3, 7, 11, 14], desc: 'Carimbar bilhões federais para obras estratégicas no seu estado.' },
      pl_seg_federal: { name: 'Marco Nacional de Segurança', icon: 'shield', stages: ['Texto Base', 'Câmara', 'Senado', 'Sanção'], deadlines: [4, 8, 12, 15], desc: 'Integração de dados policiais e bloqueio de bens de facções.' },
      pl_credito_mpme: { name: 'PL Crédito Nacional às Pequenas Empresas', icon: 'coin', stages: ['Projeto', 'CFT', 'Plenário', 'Lei'], deadlines: [5, 9, 13, 15], desc: 'Reduzir encargos e ampliar o Pronampe permanente.' }
    },
    promises: [
      { id: 'pacto', icon: 'doc', title: 'Aprovar PEC do Pacto Federativo', desc: 'Trazer mais recursos automáticos da União para seu estado.', target: 'PEC avançada', chainKey: 'pec_federativa', check: s => (s.chains.pec_federativa || 0) >= 2 },
      { id: 'bancada', icon: 'train', title: 'Garantir Emenda de Bancada para Obras', desc: 'Executar grandes obras federais no estado de origem.', target: 'Emenda executada', chainKey: 'emenda_infra_uf', check: s => (s.chains.emenda_infra_uf || 0) >= 2 },
      { id: 'marco_seg', icon: 'shield', title: 'Aprovar Marco Nacional de Segurança', desc: 'Endurecer combate financeiro ao crime organizado.', target: 'Marco aprovado', chainKey: 'pl_seg_federal', check: s => (s.chains.pl_seg_federal || 0) >= 2 },
      { id: 'mpme', icon: 'coin', title: 'Aprovar Lei Permanente de Crédito', desc: 'Expandir crédito barato para microempreendedores.', target: 'PL aprovado', chainKey: 'pl_credito_mpme', check: s => (s.chains.pl_credito_mpme || 0) >= 2 },
      { id: 'lideranca', icon: 'shield', title: 'Integrar o Colégio de Líderes', desc: 'Manter influência em Brasília acima de 60 pontos.', target: 'Influência >= 60', check: s => s.seg >= 60 },
      { id: 'saude', icon: 'health', title: 'Verba Federal para Hospitais e SUS', desc: 'Destinar emendas da saúde para cirurgias no estado.', target: 'Saúde atendida', flagKey: 'saude_ok', check: s => !!s.flags.saude_ok },
      { id: 'merenda', icon: 'book', title: 'Reforçar Fundeb e Merenda Escolar', desc: 'Aprovar recomposição do PNAE e ensino técnico.', target: 'Educação reforçada', flagKey: 'merenda_ok', check: s => !!s.flags.merenda_ok },
      { id: 'saneamento', icon: 'pipe', title: 'PAC Saneamento no Estado', desc: 'Trazer verba federal para redes de esgoto locais.', target: 'Saneamento destravado', flagKey: 'saneamento', check: s => !!s.flags.saneamento },
      { id: 'passagem', icon: 'ticket', title: 'Fundo Nacional de Transporte Público', desc: 'Aprovar subsídio federal ao transporte coletivo.', target: 'Fundo aprovado', flagKey: 'passagem_ok', check: s => !!s.flags.passagem_ok },
      { id: 'credito', icon: 'coin', title: 'Isenção Fiscal para Pequenos Negócios', desc: 'Ampliar teto do Simples Nacional no Congresso.', target: 'Teto ampliado', flagKey: 'credito_ok', check: s => !!s.flags.credito_ok }
    ],
    endings: {
      pf: { kicker: 'INQUÉRITO NO STF', title: '{preso} PELA PF', sub: 'Operação autorizada pelo Supremo cumpriu mandados no gabinete da Câmara.', body: ['Desvios em emendas parlamentares e rachadinha levaram à suspensão imediata do mandato.', 'A Câmara votou a perda de cargo no plenário principal.', 'O Assessor salvou cópias dos e-mails que deveriam ter sido arquivados.'] },
      intervencao: { kicker: 'SEM ESPAÇO NO PLENÁRIO', title: 'RELEGADO AO BAIXO CLERO', sub: 'Sua influência em Brasília zerou. Nenhuma relatoria passou pelas suas mãos.', body: ['Sem microfone nas sessões e ignorado pelos ministérios, o mandato perdeu relevância.', 'Os prefeitos do seu estado passaram a procurar outro deputado da bancada.'] },
      impeachment: { kicker: 'CONSELHO DE ÉTICA DA CÂMARA', title: 'MANDATO CASSADO', sub: 'Por quebra de decoro, os 513 deputados decidiram pela cassação de {o_gov}.', body: ['O painel da Câmara registrou maioria absoluta pela cassação.', 'O suplente assumiu antes da votação da LDO seguinte.'] },
      calamidade: { kicker: 'EMENDAS BLOQUEADAS', title: 'ORÇAMENTO TRAVADO', sub: 'Suspensão judicial de emendas por falta de rastreabilidade paralisou a atuação nas bases.', body: ['Sem entrega nos municípios, a base política secou no último ano de mandato.'] },
      renuncia: { kicker: 'RENÚNCIA EM BRASÍLIA', title: 'RENÚNCIA', sub: 'Você renunciou ao mandato na Câmara dos Deputados para encerrar o Politics 27.', body: ['O Diário Oficial publicou a vacância na manhã seguinte.'] },
      derrotado: { kicker: 'APURAÇÃO NO ESTADO', title: '{derrotado} NAS URNAS', sub: 'Os votos no seu estado não bastaram para renovar a cadeira em Brasília.', body: ['O eleitor cobrou entregas concretas das emendas prometidas para as regiões.'] },
      reeleito: { kicker: 'DIPLOMADO EM BRASÍLIA', title: '{reeleito} PARA A CÂMARA', sub: 'Você garantiu mais quatro anos na Câmara dos Deputados com votação sólida.', body: ['As bases regionais responderam bem às entregas e às pautas defendidas em Brasília.'] },
      ouro: { kicker: 'PUXADOR(A) DE VOTOS', title: 'LÍDER DE BANCADA CONSAGRADO(A)', sub: 'Com mais de 56% de aprovação e grandes leis aprovadas, você se tornou referência nacional do estado.', body: ['Emendas executadas, reformas aprovadas e ficha limpa abriram caminho direto para o Senado ou Governo.'] }
    }
  },

  senador: {
    id: 'senador',
    careerOrder: 3,
    paradigm: 'legislative',
    needsState: true,
    titleM: 'Senador',
    titleF: 'Senadora',
    shortDesc: 'Senado Federal (/81) · Mandato de 8 anos (16 semestres)',
    longDesc: 'Mandato de 8 anos (2027–2034) dividido em 16 semestres: sabatine ministros do STF e PGR, presida CPIs e negocie o pacto federativo.',
    durationLabel: '16 semestres — 8 anos (2027–2034)',
    electionRule: 'Majoritária no estado: >= 48% vence nova disputa ao Senado',
    winThreshold: 48,
    goldThreshold: 56,
    turnLabels: [
      'S1 · 2027/1', 'S2 · 2027/2', 'S3 · 2028/1', 'S4 · 2028/2',
      'S5 · 2029/1', 'S6 · 2029/2', 'S7 · 2030/1', 'S8 · 2030/2',
      'S9 · 2031/1', 'S10 · 2031/2', 'S11 · 2032/1', 'S12 · 2032/2',
      'S13 · 2033/1', 'S14 · 2033/2', 'S15 · 2034/1', 'S16 · 2034/2'
    ],
    startMetrics: { caixa: 3.4, seg: 54, alerj: 44, bras: 54 },
    metrics: {
      caixa: { label: 'Emendas Senatoriais', unit: 'bi', hint: 'Cota de emendas de bancada e comissões para investir no seu estado.', min: -6, max: 11 },
      seg: { label: 'Prestígio no Senado', unit: '/100', hint: 'Peso na CCJ, CAE e sabatinas de autoridades da República.' },
      apr: { label: 'Aprovação no Estado', hint: 'Eleição majoritária após 8 anos: precisa de 48%+ para vencer.' },
      alerj: { label: 'Votos no Senado (/81)', fixedMax: 81, hint: '41 votos aprovam leis e sabatinas; 49 aprovam PECs.' },
      bras: { label: 'Relação Planalto / STF', hint: 'Equilíbrio institucional entre Executivo, Supremo e governadores.' },
      esc: { label: 'Conselho de Ética / PGR', zeroMsg: 'Nada no Conselho de Ética.', highMsg: 'Processo disciplinar e inquérito abertos no Senado!' }
    },
    chains: {
      sabatina_stf: { name: 'Sabatinas STF & PGR (CCJ)', icon: 'doc', stages: ['Relatoria', 'Audiência', 'CCJ', 'Plenário /81'], deadlines: [2, 6, 10, 14], desc: 'Conduzir sabatinas de ministros do STF, PGR e Banco Central.' },
      pacto_divida: { name: 'Pacto das Dívidas Estaduais', icon: 'coin', stages: ['Diagnóstico', 'CAE', 'Negociação', 'Lei Federal'], deadlines: [3, 7, 11, 14], desc: 'Renegociar dívidas dos estados com a União sem quebrar o Tesouro.' },
      cpi_nacional: { name: 'CPI Nacional no Senado', icon: 'shield', stages: ['Instalação', 'Quebras Sigilo', 'Depoimentos', 'Relatório Final'], deadlines: [4, 8, 12, 15], desc: 'CPI de grande impacto nacional sobre segurança, fraudes ou meio ambiente.' },
      infra_estrategica: { name: 'Grande Obra Estruturante do Estado', icon: 'train', stages: ['Bancada', 'Orçamento', 'Licitação', 'Entrega'], deadlines: [5, 9, 13, 15], desc: 'Viabilizar porto, ferrovia ou macrodrenagem de longo prazo no estado.' }
    },
    promises: [
      { id: 'sabatina', icon: 'doc', title: 'Liderar Sabatinas e Reformas na CCJ', desc: 'Atuar com firmeza nas indicações ao STF, PGR e Banco Central.', target: 'Ciclo de sabatinas concluído', chainKey: 'sabatina_stf', check: s => (s.chains.sabatina_stf || 0) >= 2 },
      { id: 'dividas', icon: 'coin', title: 'Aprovar Novo Pacto Federativo das Dívidas', desc: 'Garantir fôlego financeiro aos estados na CAE.', target: 'Pacto aprovado', chainKey: 'pacto_divida', check: s => (s.chains.pacto_divida || 0) >= 2 },
      { id: 'cpi_nac', icon: 'shield', title: 'Entregar Relatório da CPI Nacional', desc: 'Concluir investigação de peso no Senado sem pizza.', target: 'CPI concluída', chainKey: 'cpi_nacional', check: s => (s.chains.cpi_nacional || 0) >= 2 },
      { id: 'obra_uf', icon: 'train', title: 'Viabilizar Grande Obra no Estado', desc: 'Tirar do papel projeto estruturante de 8 anos no estado.', target: 'Obra estruturante entregue', chainKey: 'infra_estrategica', check: s => (s.chains.infra_estrategica || 0) >= 2 },
      { id: 'prestigio', icon: 'shield', title: 'Disputar a Mesa e Prestígio no Senado', desc: 'Manter prestígio na Casa acima de 60 pontos.', target: 'Prestígio >= 60', check: s => s.seg >= 60 },
      { id: 'saude', icon: 'health', title: 'Financiar Hospitais de Alta Complexidade', desc: 'Carimbar recursos federais para a saúde do estado.', target: 'Saúde reforçada', flagKey: 'saude_ok', check: s => !!s.flags.saude_ok },
      { id: 'merenda', icon: 'book', title: 'Expandir Institutos Federais e Educação', desc: 'Trazer campi federais e apoio escolar ao interior.', target: 'Educação expandida', flagKey: 'merenda_ok', check: s => !!s.flags.merenda_ok },
      { id: 'saneamento', icon: 'pipe', title: 'Recursos Federais de Saneamento', desc: 'Garantir contrapartida da União para água e esgoto.', target: 'Saneamento viabilizado', flagKey: 'saneamento', check: s => !!s.flags.saneamento },
      { id: 'passagem', icon: 'ticket', title: 'Fundo Constitucional de Mobilidade', desc: 'Defender investimento contínuo em trilhos e metrôs.', target: 'Mobilidade defendida', flagKey: 'passagem_ok', check: s => !!s.flags.passagem_ok },
      { id: 'credito', icon: 'coin', title: 'Juros Menores e Crédito Produtivo', desc: 'Aprovar marco de crédito para pequenas empresas e agro.', target: 'Crédito aprovado', flagKey: 'credito_ok', check: s => !!s.flags.credito_ok }
    ],
    endings: {
      pf: { kicker: 'OPERAÇÃO NO SENADO', title: '{preso} PELA PF', sub: 'Após 8 anos de tensões, a PF cumpriu mandados autorizados pelo STF no gabinete senatorial.', body: ['As quebras de sigilo atingiram emendas de comissão e acordos antigos.', 'O Senado declarou a perda de mandato.'] },
      intervencao: { kicker: 'ISOLAMENTO DE 8 ANOS', title: 'SENADOR(A) SEM VOZ', sub: 'Seu prestígio zerou e nenhuma comissão confiou relatoria ao seu gabinete.', body: ['O mandato de oito anos arrastou-se sem protagonismo nem entregas ao estado.'] },
      impeachment: { kicker: 'CONSELHO DE ÉTICA DO SENADO', title: 'CASSADO(A) PELOS PARES', sub: 'Por mais de 41 votos, o Senado Federal cassou o mandato de {o_gov}.', body: ['O suplente assumiu a vaga e o cargo entrou na lista de maiores quedas da década.'] },
      calamidade: { kicker: 'EMENDAS SUSPENSA', title: 'COLAPSO DE REPASSES', sub: 'Bloqueio de emendas e rejeição de contas travaram todo o mandato.', body: ['Sem entregas durante dois ciclos presidenciais, a base estadual evaporou.'] },
      renuncia: { kicker: 'RENÚNCIA NO PLENÁRIO AZUL', title: 'RENÚNCIA', sub: 'Você renunciou ao cargo no Senado Federal e encerrou a sessão.', body: ['O primeiro suplente assumiu o mandato restante imediatamente.'] },
      derrotado: { kicker: 'ELEIÇÃO MAJORITÁRIA DE 2034', title: '{derrotado} NO ESTADO', sub: 'Após 8 anos de mandato, o eleitorado preferiu renovar a cadeira do Senado.', body: ['A disputa majoritária cobrou cada votação polêmica das duas legislaturas.'] },
      reeleito: { kicker: 'VAGA MAJORITÁRIA RENOVADA', title: '{reeleito} PARA MAIS 8 ANOS', sub: 'Em eleição majoritária acirrada, o estado renovou sua confiança para mais um ciclo no Senado.', body: ['Os prefeitos e eleitores reconheceram a presença nos 16 semestres.', 'Seu nome entra no radar direto da disputa pela Presidência da República.'] },
      ouro: { kicker: 'ESTADISTA DA REPÚBLICA', title: 'PRESIDÊNCIA DO SENADO', sub: 'Prestígio máximo, grandes pactos aprovados e vitória acima de 56% no voto majoritário.', body: ['Após oito anos impecáveis, {o_gov} sai como um dos nomes mais fortes do país para disputar a Presidência.'] }
    }
  },

  presidente: {
    id: 'presidente',
    careerOrder: 5,
    paradigm: 'executive',
    needsState: false,
    fixedTerritory: 'br',
    titleM: 'Presidente',
    titleF: 'Presidenta',
    shortDesc: 'Palácio do Planalto · Brasil · 4 anos (16 trimestres)',
    longDesc: 'Comande o país inteiro: feche o resultado fiscal, conduza economia e segurança, articule o Congresso (513/81) e negocie com STF e mercado.',
    durationLabel: '16 trimestres (2027–2030)',
    electionRule: 'Majoritária nacional: 50%+ no Brasil reelege; 55%+ + metas = Brasil Dá Certo',
    winThreshold: 50,
    goldThreshold: 55,
    startMetrics: { caixa: 5.2, seg: 54, alerj: 270, bras: 52 },
    metrics: {
      caixa: { label: 'Resultado Fiscal', unit: 'bi', hint: 'Margem fiscal da União (x10 bi). Abaixo de -6, colapso fiscal e paralisia.', min: -6, max: 12 },
      seg: { label: 'Economia & Ordem', unit: '/100', hint: 'Estabilidade econômica, emprego e segurança nacional. Se zerar, colapso.' },
      apr: { label: 'Aprovação Nacional', hint: 'Média ponderada das 7 macrorregiões do Brasil. 50% reelege.' },
      alerj: { label: 'Congresso (/513)', fixedMax: 513, hint: '257 votos sustentam o governo; abaixo de 171 abre caminho ao impeachment.' },
      bras: { label: 'STF · Mercado · Exterior', hint: 'Confiança institucional, câmbio, Supremo e diplomacia.' },
      esc: { label: 'PGR / Impeachment', zeroMsg: 'Nada na PGR.', highMsg: 'PGR e Congresso abriram processo!' }
    },
    endings: {
      pf: { kicker: 'DENÚNCIA DA PGR ACEITA', title: 'AFASTADO(A) PELA JUSTIÇA', sub: 'Após denúncia da PGR e operação no Planalto, {o_gov} foi afastado(a) do cargo.', body: ['As investigações sobre desvios em emendas e estatais atingiram o terceiro andar do Planalto.', 'O vice assumiu a Presidência com discurso de "pacificação nacional".', 'O Assessor virou peça de prova no processo digital.'] },
      intervencao: { kicker: 'COLAPSO ECONÔMICO E DE ORDEM', title: 'CRISE INSTITUCIONAL SEVERA', sub: 'A economia e a segurança nacional entraram em colapso. Greves e desabastecimento tomaram o país.', body: ['Com inflação disparada e estradas paradas em todos os estados, o Congresso assumiu o comando fiscal.', 'O governo perdeu capacidade de governar antes mesmo da eleição.'] },
      impeachment: { kicker: 'CÂMARA AUTORIZA POR 342+ VOTOS', title: 'IMPEACHMENT PRESIDENCIAL', sub: 'A base no Congresso ruiu. Câmara e Senado confirmaram o afastamento definitivo de {o_gov}.', body: ['A sessão histórica durou até a madrugada com placar eletrônico transmitido em rede nacional.', 'O vice assumiu com a missão de recompor a maioria dos 513 deputados.'] },
      calamidade: { kicker: 'CRISE CAMBIAL E CALOTE', title: 'INSOLVÊNCIA NACIONAL', sub: 'O rombo fiscal estancou o crédito, derrubou a moeda e paralisou pagamentos federais.', body: ['Ministérios fecharam as portas e estados entraram em emergência financeira.', 'O país precisou de pacote emergencial para reabrir os serviços essenciais.'] },
      renuncia: { kicker: 'PRONUNCIAMENTO EM REDE NACIONAL', title: 'RENÚNCIA NO PLANALTO', sub: 'Você desceu a rampa antes do prazo e desligou o Politics 27 pela última vez.', body: ['A carta de renúncia tinha quatro linhas. O vice assumiu na mesma noite.'] },
      derrotado: { kicker: 'APURAÇÃO DO TSE CONFIRMA', title: '{derrotado} NA ELEIÇÃO PRESIDENCIAL', sub: 'A votação nacional não passou de 50%. A oposição venceu a disputa pelo Planalto.', body: ['O Nordeste e o Sudeste decidiram na margem estreita de votos.', 'Você entrega a faixa em janeiro com a planilha ainda aberta.'] },
      reeleito: { kicker: 'O BRASIL RENOVA O MANDATO', title: '{reeleito} PARA O PLANALTO', sub: 'Com mais de 50% dos votos válidos, você venceu a eleição presidencial e terá mais quatro anos.', body: ['Apesar das crises, a maioria reconheceu a estabilidade conquistada.', 'O próximo ciclo começa com o mesmo Congresso cobrando espaço.'] },
      ouro: { kicker: 'UM BRASIL QUE DEU CERTO', title: 'O BRASIL DÁ CERTO', sub: 'Metas cumpridas, grandes reformas fechadas, aprovação acima de 55% e contas equilibradas.', body: ['Da Amazônia ao Sul, os indicadores reagiram sem romper as instituições.', 'O Assessor pediu aposentadoria especial por serviços prestados à República.'] }
    }
  }
};

/* ---------- Pools compartilhados por paradigma (para Presidente e Legislativo) ---------- */
const PARADIGM_POOLS = {
  legislative: [
    {
      t: 0, from: 'Mesa Diretora', who: 'vilela', subj: 'Instalação das comissões e escolha de relatorias',
      body: 'A legislatura começa na {assembleia}. Você precisa escolher em qual frente concentrar seu capital político neste início de mandato em {estado}.',
      opts: [
        { l: 'Disputar relatoria de orçamento e finanças', e: { caixa: 0.25, seg: 6, alerj: 3, bras: -2 }, r: 'Você conquista vaga estratégica e amplia o peso das suas emendas.' },
        { l: 'Priorizar comissão social (saúde e educação)', e: { aprAll: 3, seg: 4, flags: { saude_ok: true } }, r: 'O gabinete ganha pauta popular logo na primeira semana.' },
        { l: 'Fazer oposição dura no microfone do plenário', e: { aprCapital: 4, alerj: -3, bras: -5, seg: 3 }, r: 'O vídeo viraliza nas redes, mas o Executivo fecha a porta.' }
      ]
    },
    {
      t: 1, from: 'Liderança da Bancada', who: 'vania', subj: 'Votação do orçamento e liberação de emendas',
      body: 'O orçamento chegou ao plenário da {assembleia}. O {palacio} oferece liberar suas emendas em troca de voto fechado com a base.',
      opts: [
        { l: 'Negociar liberação de emendas para sua base', e: { caixa: 0.4, bras: 6, alerj: 4, aprAll: 2 }, r: 'As emendas são empenhadas e chegam aos municípios.' },
        { l: 'Votar de forma independente cobrando transparência', e: { caixa: -0.1, aprAll: 2, seg: 5, bras: -4 }, r: 'Você mantém independência e ganha respeito na imprensa.' },
        { l: 'Obstruir a pauta com a oposição', e: { alerj: -4, bras: -6, aprCapital: 3, esc: -2 }, r: 'A sessão vara a madrugada e trava projetos do governo.' }
      ]
    },
    {
      t: 2, from: 'Assessoria Legislativa', who: 'mauro', subj: 'Tramitação do primeiro grande projeto de lei',
      body: 'Seu principal projeto entrou na CCJ da {assembleia}. O relator pede ajustes para dar parecer favorável sem engavetar.',
      opts: [
        { l: 'Articular acordo amplo e destinar emenda técnica', e: { caixa: -0.25, seg: 5, alerj: 5, chainFirst: 1 }, r: 'O projeto passa na CCJ por unanimidade e ganha tração.' },
        { l: 'Manter o texto duro original e pressionar nas ruas', e: { aprAll: 2, seg: 2, alerj: -2, chainFirst: 1 }, r: 'A pressão popular força a votação em comissão.' },
        { l: 'Deixar o texto parado esperando melhor momento', e: { seg: -4, alerj: -2 }, r: 'O projeto entra na fila de espera da comissão.' }
      ]
    },
    {
      t: 3, from: 'Chefia de Gabinete', who: 'otavio', subj: 'Prestação anual da cota parlamentar e emendas',
      body: 'O encerramento do ano exige balanço da cota do gabinete e dos repasses feitos em {estado}. Há pedidos extras de bases eleitorais.',
      opts: [
        { l: 'Publicar portal aberto de cada centavo e cortar sobras', e: { caixa: -0.15, esc: -4, aprAll: 2, seg: 3 }, r: 'A transparência vira referência na imprensa.' },
        { l: 'Reforçar emendas de fim de ano nos redutos', e: { caixa: -0.35, aprAll: 3, alerj: 3 }, r: 'Os prefeitos e lideranças locais agradecem o repasse.' },
        { l: 'Aceitar aditivo informal sugerido por fornecedor', e: { caixa: 0.35, esc: 12, risk: { escandalo: 8 } }, r: 'O recurso aparece rápido, mas deixa rastro na auditoria.' }
      ]
    },
    {
      t: 4, from: 'Comissão de Fiscalização', who: 'reis', subj: 'Requerimento de CPI em {estado}',
      body: 'Denúncias graves envolvendo contratos públicos atingiram o noticiário de {estado}. A imprensa cobra se você vai assinar e liderar a CPI.',
      opts: [
        { l: 'Assinar e assumir a relatoria da CPI', e: { caixa: -0.2, seg: 7, esc: -3, bras: -6, chainSecond: 1, aprAll: 3 }, r: 'A CPI é instalada e coloca seu gabinete no centro da cena.' },
        { l: 'Apoiar comissão externa sem choque com o Executivo', e: { bras: 3, alerj: 3, seg: 2, chainSecond: 1 }, r: 'A apuração avança de forma discreta.' },
        { l: 'Retirar assinatura a pedido do Palácio', e: { bras: 6, alerj: 4, aprAll: -4, esc: 6 }, r: 'O governo agradece; os eleitores cobram coerência.' }
      ]
    },
    {
      t: 5, from: 'Educação & Saúde', who: 'beatriz', subj: 'Emendas para saúde e escolas de {estado}',
      body: 'Hospitais e escolas estaduais/municipais em {estado} pedem socorro orçamentário. Você pode carimbar emendas agora.',
      opts: [
        { l: 'Carimbar emendas para fila da saúde e merenda', e: { caixa: -0.4, aprAll: 4, flags: { saude_ok: true, merenda_ok: true }, seg: 4 }, r: 'Hospitais e escolas recebem equipamentos e insumos.' },
        { l: 'Dividir emendas com foco em saneamento básico', e: { caixa: -0.3, aprAll: 3, flags: { saneamento: true }, risk: { saneamento: -5 } }, r: 'Redes de água e drenagem ganham fôlego nas periferias.' },
        { l: 'Segurar verba para o ano pré-eleitoral', e: { caixa: 0.2, aprAll: -3 }, r: 'A conta fica guardada, mas as filas crescem.' }
      ]
    },
    {
      t: 6, from: 'Transportes & Economia', who: 'mauro', subj: 'Tarifa de transporte e pequeno negócio em {estado}',
      body: 'Reajustes na passagem e juros altos sufocam trabalhadores e comerciantes em {capital}. Projetos de alívio aguardam voto.',
      opts: [
        { l: 'Votar subsídio à tarifa e crédito ao pequeno negócio', e: { caixa: -0.35, aprAll: 4, flags: { passagem_ok: true, credito_ok: true }, chainFourth: 1 }, r: 'Passagem segurada e linha de crédito aprovada.' },
        { l: 'Apoiar só o crédito produtivo sem subsídio', e: { caixa: -0.15, aprAll: 2, flags: { credito_ok: true }, bras: 2 }, r: 'O comércio agradece, mas o passageiro reclama.' },
        { l: 'Votar com as operadoras pelo reajuste pleno', e: { caixa: 0.25, aprAll: -4, alerj: 3 }, r: 'As empresas elogiam; as ruas protestam.' }
      ]
    },
    {
      t: 7, from: 'Articulação Política', who: 'henrique', subj: 'Balanço de meio de mandato na {assembleia}',
      body: 'Metade do mandato concluída. A imprensa faz o ranking de produtividade e assiduidade dos parlamentares de {estado}.',
      opts: [
        { l: 'Acelerar pauta de projetos estruturantes no plenário', e: { caixa: -0.25, seg: 6, chainFirst: 1, chainThird: 1, aprAll: 3 }, r: 'Seus projetos sobem à pauta prioritária e avançam.' },
        { l: 'Fazer caravana de prestação de contas nas regiões', e: { caixa: -0.2, aprAll: 4, seg: 3 }, r: 'O contato direto amplia sua base eleitoral.' },
        { l: 'Negociar cargos na Mesa Diretora em silêncio', e: { alerj: 6, bras: 4, esc: 4 }, r: 'Você ganha força nos bastidores sem aparecer no jornal.' }
      ]
    },
    {
      t: 8, from: 'Plenário da Casa', who: 'vilela', subj: 'Derrubada de veto do Executivo',
      body: 'O {palacio} vetou um artigo importante de um projeto aprovado por você alegando falta de verba. O veto volta ao plenário.',
      opts: [
        { l: 'Mobilizar maioria para derrubar o veto', e: { alerj: -3, bras: -6, seg: 7, aprAll: 4, chainThird: 1 }, r: 'Vitória histórica no painel: o veto cai e a lei entra em vigor.' },
        { l: 'Negociar novo texto em acordo com o Executivo', e: { bras: 5, alerj: 3, seg: 3, chainThird: 1 }, r: 'Um projeto substitutivo salva o essencial da proposta.' },
        { l: 'Aceitar o veto sem desgaste', e: { bras: 4, seg: -5, aprAll: -3 }, r: 'O Executivo elogia a lealdade; a base cobra firmeza.' }
      ]
    },
    {
      t: 9, from: 'Bancada Regional', who: 'nelson', subj: 'Grandes obras e emprego em {estado}',
      body: 'Entidades produtivas de {estado} pedem seu voto e emenda para destravar uma obra estruturante que promete milhares de vagas.',
      opts: [
        { l: 'Apoiar com exigências ambientais e emprego local', e: { caixa: -0.25, aprAll: 3, chainFourth: 1, flags: { encostas: true } }, r: 'A obra anda com salvaguardas e retorno regional.' },
        { l: 'Aprovar licença expressa sem condicionantes', e: { caixa: 0.25, alerj: 4, esc: 6, risk: { ambiente: 6 } }, r: 'O setor empresarial comemora; ambientalistas protestam.' }
      ]
    },
    {
      t: 10, from: 'Comissão de Ética', who: 'vidal', subj: 'Auditoria sobre emendas parlamentares',
      body: 'Órgãos de controle revisam a aplicação de emendas em municípios de {estado}. Um prefeito aliado pede ajuda para abafar falhas.',
      opts: [
        { l: 'Exigir devolução e transparência total', e: { esc: -6, seg: 5, bras: 2, alerj: -2 }, r: 'A auditoria encerra limpa e fortalece sua imagem.' },
        { l: 'Defender o prefeito nos bastidores', e: { esc: 11, alerj: 4, risk: { escandalo: 8 } }, r: 'O aliado fica grato, mas seu nome entra na nota técnica.' }
      ]
    },
    {
      t: 11, from: 'Coordenação Política', who: 'vania', subj: 'Preparação para o ciclo final do mandato',
      body: 'As pré-campanhas já começaram nos bastidores de {estado}. É hora de definir sua marca principal para a eleição.',
      opts: [
        { l: 'Consolidar entregas sociais e infraestrutura nas regiões', e: { caixa: -0.35, aprAll: 4, chainSecond: 1, chainThird: 1 }, r: 'Sua vitrine de resultados chega forte à reta final.' },
        { l: 'Articular aliança ampla de partido e bancada', e: { alerj: 6, bras: 4, caixa: 0.2 }, r: 'O tempo de TV e o fundo partidário crescem.' }
      ]
    },
    {
      t: 12, from: 'Plenário Principal', who: 'vilela', subj: 'Pauta-bomba na reta pré-eleitoral',
      body: 'A oposição colocou em votação um pacote popular sem previsão de fonte pagadora. Votar a favor rende aplauso rápido e atrito fiscal.',
      opts: [
        { l: 'Apresentar emenda responsável com fonte real', e: { caixa: -0.15, seg: 5, bras: 4, aprAll: 2, chainFirst: 1 }, r: 'Você aprova o benefício sem quebrar o orçamento.' },
        { l: 'Votar contra por responsabilidade fiscal', e: { bras: 5, alerj: -2, aprAll: -2 }, r: 'Economistas elogiam; adversários exploram o voto.' },
        { l: 'Votar a favor sem olhar a conta', e: { aprAll: 4, bras: -6, caixa: -0.4 }, r: 'Aplauso imediato no plenário e dor de cabeça depois.' }
      ]
    },
    {
      t: 13, from: 'Presidência da Casa', who: 'henrique', subj: 'Balanço final das CPIs e projetos de lei',
      body: 'Última janela antes da eleição para encerrar relatórios pendentes e garantir sanção de leis do seu gabinete.',
      opts: [
        { l: 'Força-tarefa para aprovar os últimos projetos', e: { caixa: -0.3, seg: 5, chainSecond: 1, chainFourth: 1, aprAll: 3 }, r: 'Sua produção legislativa fecha no topo do ranking.' },
        { l: 'Focar em emendas rápidas nas regiões mais fracas', e: { caixa: -0.35, aprAll: 4 }, r: 'O apoio nos redutos reage antes da campanha.' }
      ]
    },
    {
      t: 14, from: 'Mídia', who: 'vera', subj: 'Debate final na TV antes da eleição',
      body: 'As emissoras convidaram os principais nomes da disputa em {estado} para o confronto final ao vivo.',
      opts: [
        { l: 'Defender o legado de leis e emendas entregues', e: { aprAll: 3, flags: { debate: 'legado' } }, r: 'Você leva números concretos para o estúdio.', sp: 'debate' },
        { l: 'Apresentar plano para o próximo degrau político', e: { aprAll: 2, alerj: 2, flags: { debate: 'futuro' } }, r: 'O eleitor vê ambição e preparo.', sp: 'debate' }
      ]
    },
    {
      t: 15, from: 'Justiça Eleitoral', who: 'assessor', subj: 'HOJE — Apuração das urnas',
      body: 'As urnas fecharam às 17h em todo o território. O painel do TRE começa a totalizar votos nominais e de legenda.',
      opts: [
        { l: 'Acompanhar a apuração oficial', e: {}, r: 'O Assessor abre os boletins de urna.', sp: 'election' },
        { l: 'Desligar e renunciar...', e: {}, r: 'O sistema fecha o gabinete.', sp: 'resign' }
      ]
    }
  ],

  president: [
    {
      t: 0, from: 'Casa Civil', who: 'vania', subj: 'Posse no Planalto: medidas dos primeiros 100 dias',
      body: 'O país aguarda o pacote inicial do novo governo. O Congresso quer saber o tom da coalizão; o mercado quer sinal fiscal.',
      opts: [
        { l: 'Lançar arcabouço fiscal com proteção social', e: { caixa: 0.3, bras: 6, seg: 4, aprAll: 2 }, r: 'Câmbio estabiliza e programas sociais entram no orçamento.' },
        { l: 'Priorizar pacote imediato de renda e crédito', e: { caixa: -0.5, aprAll: 5, flags: { credito_ok: true }, bras: -4 }, r: 'A aprovação dispara nas capitais; o dólar oscila.' },
        { l: 'Entregar ministérios-chave ao Centrão logo na posse', e: { alerj: 28, esc: 4, aprAll: -2 }, r: 'A base no Congresso nasce larga e cara.' }
      ]
    },
    {
      t: 1, from: 'Fazenda', who: 'otavio', subj: 'Reforma Tributária: texto no Congresso',
      body: 'A regulamentação da Reforma Tributária chegou aos 513 deputados e 81 senadores. Setores pressionam por exceções de alíquota.',
      opts: [
        { l: 'Negociar alíquota enxuta e fechar acordo na Câmara', e: { caixa: -0.2, bras: 7, alerj: 15, chain: { reforma_trib: 1 } }, r: 'O texto avança com respaldo econômico e político.' },
        { l: 'Atender todas as bancadas setoriais para aprovar rápido', e: { alerj: 25, esc: 4, bras: -4, chain: { reforma_trib: 1 } }, r: 'A reforma anda cheia de exceções.' },
        { l: 'Adiar a votação por falta de consenso', e: { bras: -6, seg: -3 }, r: 'O mercado cobra previsibilidade.' }
      ]
    },
    {
      t: 2, from: 'Meio Ambiente', who: 'caio', subj: 'Amazônia e Fundo Clima: metas internacionais',
      body: 'Satélites registraram alta de queimadas na fronteira agrícola. Parceiros internacionais condicionam bilhões do Fundo Clima à resposta do Planalto.',
      opts: [
        { l: 'Mobilizar Ibama, PF e destravar Fundo Clima', e: { caixa: -0.3, bras: 8, apr: { norte: 4, se_metro: 2 }, chain: { amazonia_cop: 1 }, risk: { ambiente: -6 } }, r: 'O desmatamento recua e recursos externos entram.' },
        { l: 'Fazer pacto voluntário sem fiscalização pesada', e: { apr: { centro_oeste: 3 }, bras: -5, risk: { ambiente: 5 } }, r: 'Produtores elogiam, mas fundos congelam repasses.' }
      ]
    },
    {
      t: 3, from: 'Fazenda', who: 'otavio', subj: 'Fechamento fiscal anual e salário mínimo',
      body: 'O fechamento do primeiro ano exige equilibrar o reajuste real do mínimo, o 13º do funcionalismo federal e a meta primária.',
      opts: [
        { l: 'Reajuste moderado com revisão de subsídios', e: { caixa: -0.4, aprAll: 3, bras: 4, alerj: 10 }, r: 'As contas fecham sem sobressaltos.' },
        { l: 'Reajuste máximo e expansão de gastos', e: { caixa: -1.1, aprAll: 5, bras: -7, recurring: [{ id: 'pres_gasto_min', label: 'Expansão permanente de benefícios', monthly: -90, until: 15 }] }, r: 'Popularidade sobe, mas o déficit preocupa.' },
        { l: 'Congelar despesas discricionárias', e: { caixa: 0.6, bras: 6, aprAll: -4, alerj: -12 }, r: 'Mercado aplaude; governadores reclamam de cortes.' }
      ]
    },
    {
      t: 4, from: 'Justiça e Segurança', who: 'braga', subj: 'Sistema Único de Segurança e fronteiras',
      body: 'Governadores pedem integração nacional contra facções interestaduais e reforço nas fronteiras e portos.',
      opts: [
        { l: 'Criar força integrada de inteligência e fronteira', e: { caixa: -0.5, seg: 7, aprAll: 3, chain: { seguranca_br: 1 }, risk: { seguranca: -6 } }, r: 'Operações conjuntas reduzem rotas de armas.' },
        { l: 'Repassar verba direta aos estados sem coordenação', e: { caixa: -0.3, seg: 2, alerj: 8 }, r: 'Os estados gastam de forma desigual.' }
      ]
    },
    {
      t: 5, from: 'Saúde e Educação', who: 'beatriz', subj: 'Fila do SUS e programa nacional de ensino técnico',
      body: 'Os ministérios da Saúde e Educação pedem prioridade no PAC social para zerar filas de exames e segurar jovens no ensino médio.',
      opts: [
        { l: 'Lançar mutirão nacional do SUS e bolsas escolares', e: { caixa: -0.6, aprAll: 4, flags: { saude_ok: true, merenda_ok: true }, recurring: [{ id: 'pres_social_rec', label: 'Programa nacional de saúde e bolsas', monthly: -85, until: 15 }] }, r: 'Os programas viram marca popular do governo.' },
        { l: 'Focar apenas em repasses pontuais', e: { caixa: -0.2, aprAll: 1 }, r: 'Alivia a urgência sem mudar a estrutura.' }
      ]
    },
    {
      t: 6, from: 'Infraestrutura', who: 'mauro', subj: 'PAC & Ferrovias: concessões nacionais',
      body: 'Leilões de ferrovias, rodovias e portos aguardam sinal verde do Planalto e do TCU para destravar investimentos privados.',
      opts: [
        { l: 'Lançar pacote misto de concessões e obra pública', e: { caixa: -0.45, apr: { ne_litoral: 3, centro_oeste: 3, sul: 3, se_interior: 3 }, chain: { pac_ferrovias: 1 }, recurring: [{ id: 'pres_pac_rec', label: 'Receita de outorgas e concessões', monthly: 70, until: 15 }] }, r: 'Obras e outorgas dão fôlego ao país.' },
        { l: 'Estatizar todas as frentes sem leilão', e: { caixa: -1.0, bras: -6, aprAll: 2, chain: { pac_ferrovias: 1 } }, r: 'O Tesouro banca a conta inteira.' }
      ]
    },
    {
      t: 7, from: 'Relações Institucionais', who: 'henrique', subj: 'Eleição das Mesas da Câmara e do Senado',
      body: 'A renovação do comando do Congresso define os próximos dois anos. A base pede espaço ministerial e emendas.',
      opts: [
        { l: 'Construir chapa ampla preservando agenda reformista', e: { caixa: -0.4, alerj: 24, bras: 4 }, r: 'O Congresso mantém governabilidade.' },
        { l: 'Lançar candidatura própria isolada', e: { alerj: -22, aprCapital: 2 }, r: 'A derrota na Mesa trava pautas por meses.' }
      ]
    },
    {
      t: 8, from: 'Fazenda', who: 'otavio', subj: 'Revisão da Reforma Tributária e câmbio',
      body: 'A transição tributária entra na etapa decisiva e governadores cobram compensação pela perda de ICMS.',
      opts: [
        { l: 'Fechar fundo de compensação equilibrado', e: { caixa: -0.5, bras: 6, alerj: 16, chain: { reforma_trib: 1 } }, r: 'Estados assinam o pacto e a reforma consolida.' },
        { l: 'Manter posição rígida sem fundo extra', e: { bras: -5, alerj: -14 }, r: 'Governadores vão ao STF questionar a regra.' }
      ]
    },
    {
      t: 9, from: 'Saneamento & Cidades', who: 'caio', subj: 'Plano nacional de água, saneamento e moradia',
      body: 'Periferias metropolitanas e o semiárido cobram obras de saneamento básico e prevenção climática.',
      opts: [
        { l: 'Financiar saneamento, encostas e mobilidade urbana', e: { caixa: -0.55, aprAll: 4, flags: { saneamento: true, encostas: true, passagem_ok: true } }, r: 'Obras chegam a centenas de municípios.' },
        { l: 'Concentrar apenas nas capitais', e: { caixa: -0.25, apr: { se_metro: 3, ne_litoral: 2 } }, r: 'O interior reclama do esquecimento.' }
      ]
    },
    {
      t: 10, from: 'Polícia Federal / PGR', who: 'vidal', subj: 'Suspeita de desvios em contratos de ministério',
      body: 'Relatório da CGU encontrou sobrepreço em compras federais ligadas a um partido da base. A imprensa já tem o vazamento.',
      opts: [
        { l: 'Demitir envolvidos e abrir investigação completa', e: { esc: -10, alerj: -12, bras: 6, aprAll: 3 }, r: 'A base chia, mas a imagem institucional melhora.' },
        { l: 'Segurar o ministro e pedir revisão interna', e: { esc: 16, alerj: 10, bras: -6, aprAll: -4 }, r: 'O desgaste cresce semana após semana.' }
      ]
    },
    {
      t: 11, from: 'Economia & Trabalho', who: 'otavio', subj: 'Pacote de emprego e juros',
      body: 'Comércio e indústria pressionam por crédito mais barato às vésperas do ano eleitoral.',
      opts: [
        { l: 'Ampliar crédito popular e renegociação de dívidas', e: { caixa: -0.35, seg: 5, aprAll: 4, flags: { credito_ok: true } }, r: 'Consumo reage sem perder controle fiscal.' },
        { l: 'Forçar queda abrupta sem respaldo técnico', e: { bras: -8, seg: -4, aprAll: 1 }, r: 'O câmbio dispara e corrói a renda.' }
      ]
    },
    {
      t: 12, from: 'Amazônia & Clima', who: 'caio', subj: 'Cúpula Climática e balanço ambiental do Brasil',
      body: 'O Brasil recebe delegações internacionais para apresentar resultados de preservação e transição energética.',
      opts: [
        { l: 'Entregar metas e fechar acordos verdes', e: { caixa: 0.3, bras: 8, apr: { norte: 4, se_metro: 3 }, chain: { amazonia_cop: 1 } }, r: 'Imagem internacional e investimentos reagem bem.' },
        { l: 'Discurso defensivo sem novas metas', e: { bras: -5, apr: { centro_oeste: 2 } }, r: 'Acordos comerciais esfriam.' }
      ]
    },
    {
      t: 13, from: 'Infraestrutura', who: 'mauro', subj: 'Entrega final de ferrovias e segurança nacional',
      body: 'Última janela antes da eleição para concluir os grandes projetos do PAC e da segurança integrada.',
      opts: [
        { l: 'Priorizar conclusão dos trechos avançados', e: { caixa: -0.45, seg: 5, aprAll: 3, chain: { pac_ferrovias: 1, seguranca_br: 1 } }, r: 'As entregas entram na propaganda oficial.' },
        { l: 'Guardar reserva de caixa para a campanha', e: { caixa: 0.2, aprAll: -2 }, r: 'Obras ficam inconclusas para a oposição mostrar.' }
      ]
    },
    {
      t: 14, from: 'Mídia Nacional', who: 'vera', subj: 'Último debate presidencial na TV',
      body: 'Todos os canais transmitem o debate decisivo antes do primeiro turno nacional.',
      opts: [
        { l: 'Defender as entregas e estabilidade institucional', e: { aprAll: 3, flags: { debate: 'legado' } }, r: 'Você conduz o debate com números do mandato.', sp: 'debate' },
        { l: 'Propor agenda de futuro e crescimento', e: { aprAll: 2, alerj: 8, flags: { debate: 'futuro' } }, r: 'O público anota os compromissos.', sp: 'debate' }
      ]
    },
    {
      t: 15, from: 'Tribunal Superior Eleitoral', who: 'assessor', subj: 'HOJE — Eleição Presidencial',
      body: 'As urnas eletrônicas encerram a votação em todos os fusos do país. O Brasil aguarda o resultado oficial.',
      opts: [
        { l: 'Acompanhar a apuração do TSE', e: {}, r: 'O Assessor conecta no servidor do TSE.', sp: 'election' },
        { l: 'Desligar e renunciar...', e: {}, r: 'Fim voluntário do mandato.', sp: 'resign' }
      ]
    }
  ]
};

/* ---------- Obrigações específicas por cargo legislativo ---------- */

const ROLE_EMAIL_POOLS = {
  dep_federal: [
    {
      t: 0, from: 'Bancada de {uf} em Brasília', who: 'vilela', subj: 'Posse na Câmara dos Deputados e escolha de comissões',
      body: 'Você toma posse nos 513 assentos em Brasília representando {estado}. Sua primeira obrigação é definir onde atuar na Câmara dos Deputados.',
      opts: [
        { l: 'Disputar assento na Comissão Mista de Orçamento (CMO)', e: { caixa: 0.3, seg: 6, alerj: 16, bras: 4 }, r: 'A CMO coloca sua bancada no centro da destinação federal de verbas.' },
        { l: 'Assumir frente na Saúde e Educação nacional em defesa de {uf}', e: { aprAll: 3, seg: 4, flags: { saude_ok: true } }, r: 'Prefeituras de {estado} começam a contar com seu gabinete em Brasília.' },
        { l: 'Fazer oposição nacional dura no microfone da Câmara', e: { aprCapital: 4, alerj: -12, bras: -6, seg: 3 }, r: 'Seus discursos ganham projeção nacional, embora o Planalto feche portas.' }
      ]
    },
    {
      t: 1, from: 'Plenário da Câmara', who: 'vania', subj: 'Reforma Tributária e repasses do FPE/FPM para {estado}',
      body: 'A regulamentação da Reforma Tributária divide os 513 deputados. {estado} pode perder arrecadação se você não negociar trava de transição.',
      opts: [
        { l: 'Defender fundo de compensação e destravar emendas de {uf}', e: { caixa: 0.45, bras: 6, alerj: 20, aprAll: 3, chainFirst: 1 }, r: 'A bancada de {uf} garante alíquotas protegidas e repasses federais.' },
        { l: 'Votar texto enxuto sem exceções por convicção técnica', e: { caixa: -0.1, bras: 6, seg: 4, alerj: -8 }, r: 'Economistas elogiam; setores locais de {estado} cobram exceções.' },
        { l: 'Obstruir o plenário junto da oposição', e: { alerj: -16, bras: -7, aprCapital: 3 }, r: 'Você trava a pauta da semana e acirra o clima com o Planalto.' }
      ]
    },
    {
      t: 2, from: 'CCJ da Câmara', who: 'mauro', subj: 'Relatoria de Projeto de Lei Federal de Segurança e Fronteiras',
      body: 'A Câmara discute pacote nacional de integração policial e combate ao crime organizado, tema sensível em {estado}.',
      opts: [
        { l: 'Relatar texto com fundo de inteligência para os estados', e: { caixa: -0.25, seg: 6, alerj: 18, chainFirst: 1, risk: { seguranca: -6 } }, r: 'Seu parecer passa na CCJ e vira referência para governadores.' },
        { l: 'Endurecer penas sem prever recursos da União', e: { aprAll: 2, alerj: 8, seg: 2, chainFirst: 1 }, r: 'Tem apelo popular rápido, mas secretários cobram verba.' }
      ]
    },
    {
      t: 3, from: 'Tesouro & Transparência', who: 'otavio', subj: 'Rastreamento de Emendas PIX e orçamento federal',
      body: 'O STF e o TCU exigem rastreabilidade total nas emendas individuais e de bancada destinadas aos municípios de {estado}.',
      opts: [
        { l: 'Abrir plano de trabalho prévio e prestação online para cada emenda', e: { caixa: -0.15, esc: -5, seg: 4, aprAll: 2 }, r: 'Nenhum centavo fica bloqueado pelo TCU e sua imagem cresce.' },
        { l: 'Mandar emendas rápidas por indicação de prefeitos próximos', e: { caixa: -0.35, aprAll: 3, alerj: 15, esc: 6 }, r: 'Prefeitos comemoram, mas a imprensa pede auditoria.' }
      ]
    },
    {
      t: 4, from: 'Comissão de Fiscalização (CFFC)', who: 'reis', subj: 'Requerimento de CPMI sobre fraudes em ministérios',
      body: 'Desvios em contratos federais de insumos chegaram ao Congresso. A assinatura dos deputados define se a CPMI será aberta.',
      opts: [
        { l: 'Assinar a CPMI e buscar vaga de sub-relator', e: { caixa: -0.2, seg: 7, esc: -4, bras: -7, chainSecond: 1, aprAll: 3 }, r: 'Sua atuação em Brasília ganha destaque nacional na TV Câmara.' },
        { l: 'Cobrar ação da CGU e TCU mantendo diálogo com a base', e: { bras: 4, alerj: 12, seg: 2, chainSecond: 1 }, r: 'O ministério troca comandos sem crise institucional.' },
        { l: 'Retirar assinatura a pedido de líderes do Planalto', e: { bras: 6, alerj: 18, aprAll: -4, esc: 7 }, r: 'A articulação em Brasília agradece; eleitores em {uf} cobram firmeza.' }
      ]
    },
    {
      t: 5, from: 'Ministérios Sociais', who: 'beatriz', subj: 'Emendas de bancada para SUS, universidades e merenda',
      body: 'A bancada de {uf} decide onde aplicar a grande emenda coletiva federal no estado: saúde, universidades federais ou saneamento.',
      opts: [
        { l: 'Priorizar hospitais universitários, merenda PNAE e saneamento em {uf}', e: { caixa: -0.4, aprAll: 4, flags: { saude_ok: true, merenda_ok: true, saneamento: true }, seg: 4 }, r: 'Recursos federais destravam filas e obras sanitárias em {estado}.' },
        { l: 'Segurar parte da emenda esperando troca ministerial', e: { caixa: 0.2, aprAll: -3, alerj: 10 }, r: 'O atraso gera protesto de prefeitos e reitores de {uf}.' }
      ]
    },
    {
      t: 6, from: 'Infraestrutura Federal', who: 'mauro', subj: 'MP de portos, ferrovias e crédito produtivo para {estado}',
      body: 'Medida Provisória altera regras de concessões federais e linhas do BNDES para pequenas empresas regionais.',
      opts: [
        { l: 'Incluir trechos de {uf}, passe metropolitano e crédito ao microempresário', e: { caixa: -0.3, aprAll: 4, flags: { credito_ok: true, passagem_ok: true }, chainFourth: 1 }, r: 'Sua emenda na MP inclui corredores logísticos de {estado} no PAC.' },
        { l: 'Votar o texto do governo sem alterações regionais', e: { bras: 5, alerj: 12, aprAll: -2 }, r: 'Brasília aprova rápido, mas lideranças de {uf} reclamam.' }
      ]
    },
    {
      t: 7, from: 'Plenário da Câmara', who: 'henrique', subj: 'Eleição da Mesa Diretora da Câmara dos Deputados',
      body: 'Disputa acirrada pelo comando da Câmara em Brasília pelos próximos dois anos. Seu voto e articulação definem espaço em comissões para {uf}.',
      opts: [
        { l: 'Fechar bloco de centro com relatorias para {estado}', e: { caixa: -0.2, seg: 5, alerj: 22, chainThird: 1, aprAll: 3 }, r: 'Você conquista presidência de comissão importante em Brasília.' },
        { l: 'Negociar só cargos em estatais nos bastidores', e: { alerj: 18, bras: 4, esc: 5 }, r: 'Espaços garantidos, mas jornais apontam fisiologismo.' }
      ]
    },
    {
      t: 8, from: 'Congresso Nacional', who: 'vilela', subj: 'Sessão do Congresso para derrubar vetos presidenciais',
      body: 'Deputados e senadores votam vetos do Planalto a recursos de defesa civil e encostas para estados.',
      opts: [
        { l: 'Articular bancada para derrubar o veto e liberar verba', e: { alerj: -10, bras: -6, seg: 7, aprAll: 4, flags: { encostas: true }, chainThird: 1 }, r: 'O Congresso derruba o veto e garante recursos para áreas de risco.' },
        { l: 'Fechar acordo de suplementação parcelada com o Planalto', e: { bras: 5, alerj: 14, seg: 3, chainThird: 1 }, r: 'Verba liberada em etapas sem romper a base.' }
      ]
    },
    {
      t: 9, from: 'Frente Parlamentar Produtiva', who: 'nelson', subj: 'Marco ambiental e desburocratização industrial em Brasília',
      body: 'Projeto federal altera licenciamento de grandes obras rodoviárias, energéticas e agrícolas no país.',
      opts: [
        { l: 'Aprovar agilidade com salvaguardas ambientais e contrapartida regional', e: { caixa: -0.2, aprAll: 3, chainFourth: 1, risk: { ambiente: -4 } }, r: 'Obras estratégicas destravam com segurança jurídica.' },
        { l: 'Liberar autodeclaração sem vistoria técnica', e: { caixa: 0.25, alerj: 16, esc: 6, risk: { ambiente: 7 } }, r: 'Setores econômicos celebram; repercussão ambiental negativa.' }
      ]
    },
    {
      t: 10, from: 'Conselho de Ética / PGR', who: 'vidal', subj: 'Apuração de suspeita sobre uso de emendas parlamentares',
      body: 'Nota técnica da PGR questiona destinação de emenda ligada a um grupo político aliado em {estado}.',
      opts: [
        { l: 'Solicitar auditoria integral da CGU e cancelar repasse suspeito', e: { esc: -7, seg: 5, bras: 4, alerj: -8 }, r: 'Você mostra rigor institucional e fecha a crise antes do desgaste.' },
        { l: 'Articular arquivamento no Conselho de Ética', e: { esc: 13, alerj: 12, risk: { escandalo: 9 } }, r: 'Aliados escapam, mas a manchete nacional cola no seu gabinete.' }
      ]
    },
    {
      t: 11, from: 'Coordenação Estadual', who: 'vania', subj: 'Definição de bandeiras federais para o palanque de {estado}',
      body: 'As bases municipais cobram presença nos palanques e visibilidade das obras trazidas de Brasília.',
      opts: [
        { l: 'Entregar obras federais de infraestrutura e saúde nas cidades-polo', e: { caixa: -0.35, aprAll: 4, chainSecond: 1, chainThird: 1 }, r: 'Prefeitos inauguram obras com seu nome antes da campanha.' },
        { l: 'Concentrar esforços na divisão do fundo eleitoral em Brasília', e: { alerj: 20, bras: 4, caixa: 0.25 }, r: 'Estrutura financeira robusta para a legenda em {uf}.' }
      ]
    },
    {
      t: 12, from: 'Plenário da Câmara', who: 'vilela', subj: 'Pauta-bomba na Câmara antes das eleições',
      body: 'Projeto cria despesa federal bilionária permanente em véspera de eleição, tensionando câmbio e Fazenda.',
      opts: [
        { l: 'Apresentar compensação tributária sobre privilégios fiscais', e: { caixa: -0.1, seg: 5, bras: 6, aprAll: 2, chainFirst: 1 }, r: 'Proposta ganha respaldo de economistas e do eleitorado.' },
        { l: 'Votar a favor sem cobertura por cálculo eleitoral', e: { aprAll: 4, bras: -8, caixa: -0.45 }, r: 'Aprovação rápida sobe, mas o mercado penaliza o país.' }
      ]
    },
    {
      t: 13, from: 'Presidência da Câmara', who: 'henrique', subj: 'Esforço concentrado final antes do recesso eleitoral',
      body: 'Última semana deliberativa em Brasília antes da campanha em {estado}.',
      opts: [
        { l: 'Aprovar relatórios de sua autoria nas comissões e no plenário', e: { caixa: -0.3, seg: 5, chainSecond: 1, chainFourth: 1, aprAll: 3 }, r: 'Você fecha a legislatura entre os parlamentares mais influentes de {uf}.' },
        { l: 'Focar apenas em liberação de restos a pagar para suas bases', e: { caixa: -0.35, aprAll: 4 }, r: 'Redutos recebem recursos na reta final.' }
      ]
    },
    {
      t: 14, from: 'Mídia Nacional e Regional', who: 'vera', subj: 'Debate dos candidatos federais de {estado}',
      body: 'TVs e rádios reúnem os principais postulantes pela representação de {estado} no Congresso.',
      opts: [
        { l: 'Defender legado de verbas trazidas e leis aprovadas em Brasília', e: { aprAll: 3, flags: { debate: 'legado' } }, r: 'Você apresenta o mapa exato de entregas em {uf}.', sp: 'debate' },
        { l: 'Apresentar plano para ampliar voz do estado no próximo ciclo', e: { aprAll: 2, alerj: 10, flags: { debate: 'futuro' } }, r: 'Discurso firme agrada lideranças locais.', sp: 'debate' }
      ]
    },
    {
      t: 15, from: 'TRE-{uf}', who: 'assessor', subj: 'HOJE — Apuração para a Câmara dos Deputados',
      body: 'As urnas de {estado} fecharam. O painel totaliza votos para a Câmara Federal.',
      opts: [
        { l: 'Acompanhar a apuração oficial', e: {}, r: 'O Assessor abre os boletins federais de {uf}.', sp: 'election' },
        { l: 'Desligar e renunciar...', e: {}, r: 'Você encerra o mandato federal.', sp: 'resign' }
      ]
    }
  ],

  senador: [
    {
      t: 0, from: 'Presidência do Senado Federal', who: 'vilela', subj: 'Posse de 8 anos no Senado e escolha da CCJ / CAE',
      body: 'Seu mandato pelo {estado} no Senado Federal dura oito anos (2027–2034). Hoje você escolhe em qual comissão estratégica vai concentrar seu peso político em Brasília.',
      opts: [
        { l: 'Entrar na CCJ e CAE (sabatinas, pacto federativo e dívidas)', e: { caixa: 0.3, seg: 6, alerj: 6, bras: 5 }, r: 'Você entra no núcleo que sabatina ministros e autoriza empréstimos de estados.' },
        { l: 'Priorizar Comissão de Assuntos Sociais (CAS) e Saúde', e: { aprAll: 3, seg: 4, flags: { saude_ok: true } }, r: 'Prefeitos e entidades sociais de {estado} ganham canal direto no Senado.' },
        { l: 'Assumir oposição dura na tribuna do plenário azul', e: { aprCapital: 4, alerj: -4, bras: -6, seg: 3 }, r: 'Sua voz repercute nos jornais nacionais, mas o Planalto recua.' }
      ]
    },
    {
      t: 1, from: 'Comissão de Assuntos Econômicos (CAE)', who: 'otavio', subj: 'Pacto Federativo e empréstimos externos para {estado}',
      body: 'O governo de {estado} e capitais pedem aval do Senado Federal na CAE para contratar crédito internacional de infraestrutura e ajustar o Pacto Federativo.',
      opts: [
        { l: 'Aprovar aval da CAE com metas claras de entrega e transparência', e: { caixa: 0.4, bras: 6, alerj: 5, aprAll: 3, chainFirst: 1 }, r: 'O Senado autoriza o financiamento e garante recursos para obras estruturantes em {estado}.' },
        { l: 'Bloquear empréstimos enquanto não houver ajuste fiscal estadual', e: { bras: 4, seg: 4, alerj: -3, aprAll: -2 }, r: 'A imprensa econômica elogia, mas o governador de {estado} reclama.' }
      ]
    },
    {
      t: 2, from: 'Plenário do Senado Federal', who: 'mauro', subj: 'Revisão federativa de Segurança e Pacto de Repasses',
      body: 'Como Casa Revisora, o Senado Federal vota mudanças na distribuição do FPE e no financiamento da segurança pública nos estados.',
      opts: [
        { l: 'Costurar substitutivo que aumenta cota do {estado} na segurança', e: { caixa: -0.2, seg: 6, alerj: 5, risk: { seguranca: -6 }, chainFirst: 1 }, r: 'Seu parecer passa nos 81 senadores e fortalece a bancada estadual.' },
        { l: 'Aprovar texto original sem alteração regional', e: { bras: 4, alerj: 3, aprAll: -1, chainFirst: 1 }, r: 'Sessão tranquila, mas prefeitos esperavam defesa mais dura de {uf}.' }
      ]
    },
    {
      t: 3, from: 'Consultoria do Senado', who: 'otavio', subj: 'Prestação bianual do mandato e emendas de bancada',
      body: 'Fechamento do primeiro biênio (2027–2028) no Senado Federal. A imprensa cobra transparência nas emendas destinadas aos municípios de {estado}.',
      opts: [
        { l: 'Publicar mapa auditado de cada real enviado para {uf}', e: { caixa: -0.15, esc: -5, seg: 4, aprAll: 2 }, r: 'Transparência vira selo do seu gabinete em Brasília.' },
        { l: 'Priorizar grandes repasses às bases regionais estratégicas', e: { caixa: -0.35, aprAll: 3, alerj: 4 }, r: 'Lideranças locais agradecem o apoio financeiro.' }
      ]
    },
    {
      t: 4, from: 'CCJ do Senado Federal', who: 'vidal', subj: 'Sabatina decisiva: indicado ao STF e à PGR',
      body: 'Obrigação exclusiva do Senado Federal: o plenário e a CCJ sabatinam e votam em escrutínio secreto os indicados ao Supremo Tribunal Federal e à Procuradoria-Geral.',
      opts: [
        { l: 'Conduzir sabatina técnica exigindo compromisso constitucional e autonomia', e: { seg: 6, bras: 7, alerj: 4, aprAll: 3, chainSecond: 1 }, r: 'Sua arguição repercute em todo o país e eleva o respeito institucional do Senado.' },
        { l: 'Aprovar indicação rápido em troca de espaço ministerial para {uf}', e: { alerj: 6, bras: -3, esc: 5, chainSecond: 1 }, r: 'O Planalto comemora; juristas apontam submissão política.' },
        { l: 'Articular rejeição de nome polêmico em votação histórica', e: { bras: -8, alerj: -4, seg: 7, aprAll: 2, chainSecond: 1 }, r: 'A derrubada na CCJ mostra força rara do Senado Federal.' }
      ]
    },
    {
      t: 5, from: 'Assuntos Sociais no Senado', who: 'beatriz', subj: 'Piso nacional social, hospitais e saneamento em {estado}',
      body: 'Projetos da CAS no Senado Federal tratam de financiamento permanente para saúde regional, creches e saneamento básico.',
      opts: [
        { l: 'Viabilizar fontes federais para saúde, merenda e saneamento em {uf}', e: { caixa: -0.35, aprAll: 4, flags: { saude_ok: true, merenda_ok: true, saneamento: true }, seg: 4 }, r: 'Prefeituras de {estado} recebem alívio para manter serviços.' },
        { l: 'Travar impacto sem contrapartida da União', e: { bras: 4, aprAll: -2 }, r: 'Prefeitos entendem a cautela fiscal, mas a rua cobra resultado.' }
      ]
    },
    {
      t: 6, from: 'Infraestrutura & Integração', who: 'mauro', subj: 'Corredores federais, energia e crédito produtivo para {estado}',
      body: 'Senadores negociam com Planalto e BNDES financiamento para grandes corredores de carga, mobilidade e microcrédito em {estado}.',
      opts: [
        { l: 'Garantir crédito para pequenas empresas e subsídio metropolitano no plano', e: { caixa: -0.3, aprAll: 4, flags: { credito_ok: true, passagem_ok: true }, chainFourth: 1 }, r: 'Setores produtivos e passageiros de {estado} ganham fôlego.' },
        { l: 'Focar apenas em grandes concessionárias de rodovias', e: { caixa: 0.25, alerj: 4, aprAll: -2 }, r: 'Empresas de logística comemoram o acordo.' }
      ]
    },
    {
      t: 7, from: 'Tribunal Eleitoral — 2030', who: 'henrique', subj: 'Eleição Geral de Meio de Mandato (2030): seu palanque em {estado}',
      body: 'Metade dos 8 anos de senador! Mesmo sem disputar cadeira em 2030, seu grupo político encara eleições gerais para governador, Câmara e presidência.',
      opts: [
        { l: 'Liderar palanque amplo com entregas e manter base unida até 2034', e: { caixa: -0.25, seg: 6, alerj: 6, chainFirst: 1, chainThird: 1, aprAll: 4 }, r: 'Seu grupo sai forte das urnas de 2030 e garante palanque estadual sólido.' },
        { l: 'Ficar neutro para não se desgastar com futuros governadores', e: { bras: 4, alerj: -4, aprAll: -2 }, r: 'Você evita inimigos agora, mas perde protagonismo político em {uf}.' }
      ]
    },
    {
      t: 8, from: 'Plenário do Senado Federal', who: 'vilela', subj: 'Segundo ciclo (2031): quebra de veto e regimento federativo',
      body: 'No início do quinto ano de mandato, o Congresso aprecia vetos relevantes ao financiamento estadual e prevenção climática em {estado}.',
      opts: [
        { l: 'Liderar derrubada do veto pró-estados e defesa civil', e: { alerj: -2, bras: -5, seg: 7, aprAll: 4, flags: { encostas: true }, chainThird: 1 }, r: 'Sua articulação garante recursos contra enchentes e deslizamentos.' },
        { l: 'Fechar pacto de transição com o Ministério da Fazenda', e: { bras: 5, alerj: 4, seg: 3, chainThird: 1 }, r: 'A negociação garante fluxo gradual sem choque com o Executivo.' }
      ]
    },
    {
      t: 9, from: 'Comissão de Infraestrutura (CI)', who: 'nelson', subj: 'Marco energético e grandes projetos estruturantes (2031–2032)',
      body: 'A CI do Senado vota regras para hidrogênio, energia limpa, portos e logística que impactam diretamente a economia de {estado}.',
      opts: [
        { l: 'Aprovar marco com salvaguardas ambientais e conteúdo local em {uf}', e: { caixa: -0.2, aprAll: 3, chainFourth: 1, risk: { ambiente: -5 } }, r: 'O projeto atrai investimentos sustentáveis de longo prazo.' },
        { l: 'Aprovar liberação sem condicionantes ambientais', e: { caixa: 0.25, alerj: 5, esc: 5, risk: { ambiente: 6 } }, r: 'Investidores comemoram; críticas ambientais ganham espaço.' }
      ]
    },
    {
      t: 10, from: 'Corregedoria & Conselho de Ética do Senado', who: 'vidal', subj: 'CPI de fundos e controle de emendas no segundo quadriênio',
      body: 'Documentos do TCU atingem emendas coletivas e apontam falhas de execução em prefeituras ligadas ao seu grupo em {estado}.',
      opts: [
        { l: 'Abrir dados completos e exigir responsabilização técnica', e: { esc: -7, seg: 5, bras: 4, alerj: -2 }, r: 'Postura firme preserva sua autoridade para sabatinas e relatorias.' },
        { l: 'Arquivar pedido no Conselho de Ética por espírito de corpo', e: { esc: 13, alerj: 5, risk: { escandalo: 9 } }, r: 'Colegas agradecem nos corredores; desgaste forte nos jornais.' }
      ]
    },
    {
      t: 11, from: 'Coordenação Federativa', who: 'vania', subj: 'Preparação do legado dos 8 anos em {estado} (2032–2033)',
      body: 'Entrando na reta dos últimos anos como senador(a), os municípios de {estado} cobram balanço concreto do ciclo 2027–2034.',
      opts: [
        { l: 'Entregar pacote final de obras federais e convênios em {uf}', e: { caixa: -0.35, aprAll: 4, chainSecond: 1, chainThird: 1 }, r: 'Sua marca como senador realizador chega consolidada em todas as regiões.' },
        { l: 'Articular aliança partidária de reeleição no Senado', e: { alerj: 6, bras: 5, caixa: 0.2 }, r: 'Chapa majoritária ganha peso e apoio nacional.' }
      ]
    },
    {
      t: 12, from: 'CAE do Senado Federal', who: 'otavio', subj: 'Sabatina do Banco Central e juros para o ciclo 2033–2034',
      body: 'Outra atribuição exclusiva do Senado: sabatinar a diretoria do Banco Central e discutir o custo da dívida pública nacional e de {estado}.',
      opts: [
        { l: 'Cobrar compromisso técnico contra inflação e crédito acessível', e: { caixa: 0.1, seg: 5, bras: 7, aprAll: 2, chainFirst: 1 }, r: 'Mercado e eleitores veem equilíbrio raro no Senado.' },
        { l: 'Pressionar por pacote populista de gastos sem lastro fiscal', e: { aprAll: 3, bras: -7, caixa: -0.4 }, r: 'Discurso agrada alas políticas, mas dólar sobe após a sabatina.' }
      ]
    },
    {
      t: 13, from: 'Presidência do Senado Federal', who: 'henrique', subj: 'Revisão final da pauta federativa antes de 2034',
      body: 'Última janela legislativa antes da disputa de 2034 em {estado}. Hora de fechar projetos travados na Casa Revisora.',
      opts: [
        { l: 'Concluir relatorias prioritárias de infraestrutura e Pacto Federativo', e: { caixa: -0.3, seg: 5, chainSecond: 1, chainFourth: 1, aprAll: 3 }, r: 'O Senado aprova seu pacote final com ampla maioria.' },
        { l: 'Garantir emendas finais para os colégios eleitorais de {uf}', e: { caixa: -0.35, aprAll: 4 }, r: 'Regiões indecisas recebem obras às vésperas da campanha.' }
      ]
    },
    {
      t: 14, from: 'Emissoras de {estado}', who: 'vera', subj: 'Debate final para o Senado Federal (2034)',
      body: 'Após oito anos em Brasília, você enfrenta o principal adversário de {estado} no debate decisivo ao vivo.',
      opts: [
        { l: 'Defender o legado de 8 anos no Senado por {estado}', e: { aprAll: 3, flags: { debate: 'legado' } }, r: 'Você enumera sabatinas, recursos e pactos aprovados.', sp: 'debate' },
        { l: 'Apresentar novo projeto de 8 anos para liderar {uf}', e: { aprAll: 2, alerj: 3, flags: { debate: 'futuro' } }, r: 'Visão de estadista repercute bem no eleitorado.', sp: 'debate' }
      ]
    },
    {
      t: 15, from: 'TRE-{uf}', who: 'assessor', subj: 'HOJE — Eleição para o Senado Federal (2034)',
      body: 'Oito anos após a posse, as urnas de {estado} definem se você renova sua cadeira no Senado Federal por mais um ciclo.',
      opts: [
        { l: 'Acompanhar a apuração majoritária do Senado', e: {}, r: 'O Assessor abre o painel majoritário do TRE-{uf}.', sp: 'election' },
        { l: 'Encerrar a carreira e desligar o terminal...', e: {}, r: 'Fim voluntário do mandato no Senado.', sp: 'resign' }
      ]
    }
  ]
};
