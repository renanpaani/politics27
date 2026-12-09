/* ============================================================
   POLITICS 27 — eventos urgentes (24 eventos: 12 bons e 12 ruins)
   Sorteados por seed, sem repetição, máximo 4 por partida.
   Nunca aparecem no mesmo trimestre de uma crise.
   ============================================================ */

const URGENT_EVENTS = [
  /* ==================== 12 EVENTOS BONS ==================== */
  {
    id: 'ev_royalties_extra',
    kind: 'good',
    title: 'EVENTO URGENTE: ROYALTIES ACIMA DO PREVISTO',
    who: 'otavio',
    body: 'O fechamento da ANP trouxe um repasse extra de R$ 400 milhões em royalties do petróleo para o caixa estadual.\n\nA Fazenda quer amortizar dívidas; a base quer obras no interior; os servidores lembram dos atrasados.',
    opts: [
      { l: 'Guardar metade no caixa e pagar dívida', e: { caixa: 0.4, bras: 3, risk: { contas: -5 }, trust: { otavio: 6 } }, r: 'A reserva entra no Tesouro e alivia os próximos vencimentos.' },
      { l: 'Aplicar em obras no Norte e na Baixada', e: { caixa: 0.15, apr: { norte: 4, baixada: 2 }, risk: { mobilidade: -3 } }, r: 'O dinheiro vira asfalto e drenagem. As prefeituras aplaudem.' },
      { l: 'Reforçar o caixa para o próximo 13º', e: { caixa: 0.45, risk: { contas: -4 } }, r: 'O saldo fica protegido antes do fim do ano.' }
    ]
  },
  {
    id: 'ev_emenda_federal',
    kind: 'good',
    title: 'EVENTO URGENTE: EMENDA FEDERAL LIBERADA',
    who: 'henrique',
    body: 'A bancada fluminense em Brasília destravou R$ 350 milhões em emendas para infraestrutura e saúde estadual.\n\nÉ preciso indicar rapidamente a prioridade de aplicação antes do corte orçamentário.',
    opts: [
      { l: 'Destinar à fila de cirurgias e hospitais', e: { caixa: 0.25, apr: { capital: 3, baixada: 2, leste: 2 }, bras: 2, risk: { saneamento: -3 }, trust: { beatriz: 5 } }, r: 'Os recursos entram direto nos hospitais regionais.' },
      { l: 'Aplicar em drenagem e encostas', e: { caixa: 0.25, apr: { serrana: 4, baixada: 2 }, risk: { encostas: -5 }, trust: { braga: 4 } }, r: 'Mais obras preventivas saem do papel sem pesar no caixa local.' }
    ]
  },
  {
    id: 'ev_leilao_imoveis',
    kind: 'good',
    title: 'EVENTO URGENTE: LEILÃO DE IMÓVEIS OCIOSOS',
    who: 'vania',
    body: 'O leilão de prédios estaduais abandonados no Centro e em Niterói superou o lance mínimo e garantiu R$ 300 milhões livres.\n\nO setor imobiliário ainda acena com um fundo de aluguel de áreas públicas.',
    opts: [
      { l: 'Incorporar ao caixa e reduzir déficit', e: { caixa: 0.35, risk: { contas: -4 }, trust: { otavio: 4 } }, r: 'A venda encerra gastos de vigilância e engorda o saldo.' },
      { l: 'Converter parte em aluguel social e moradia', e: { caixa: 0.15, apr: { capital: 3, leste: 2 }, trust: { vania: 3 } }, r: 'O leilão rende menos dinheiro vivo, mas ganha apoio nas ruas.' },
      { l: 'Conceder imóveis ociosos com receita mensal', e: { caixa: 0.15, recurring: [{ id: 'ev_concessao_imoveis', label: 'Aluguel de imóveis estaduais', monthly: 35, until: 14 }] }, r: 'O estado garante receita mensal fixa até o fim do mandato.' }
    ]
  },
  {
    id: 'ev_doacao_baia',
    kind: 'good',
    title: 'EVENTO URGENTE: FUNDO INTERNACIONAL PARA A BAÍA',
    who: 'caio',
    body: 'Um consórcio ambiental internacional aprovou aporte não reembolsável de R$ 300 milhões para recuperação de manguezais e saneamento na Baía de Guanabara.',
    opts: [
      { l: 'Aplicar na rede coletora e avançar a Baía', e: { caixa: 0.15, apr: { leste: 3, baixada: 3, capital: 2 }, chain: { baia: 1 }, risk: { ambiente: -6, saneamento: -4 }, trust: { caio: 6 } }, r: 'O aporte destrava frentes paradas e impulsiona o projeto da Baía.' },
      { l: 'Criar programa contínuo de monitoramento', e: { caixa: 0.2, apr: { leste: 2, capital: 2 }, risk: { ambiente: -5 }, recurring: [{ id: 'ev_monit_baia', label: 'Cooperação internacional da Baía', monthly: 25, until: 15 }] }, r: 'O laboratório ambiental recebe custeio externo mensal.' }
    ]
  },
  {
    id: 'ev_vacinacao_recorde',
    kind: 'good',
    title: 'EVENTO URGENTE: META DE VACINAÇÃO BATIDA',
    who: 'beatriz',
    body: 'Os postos do estado bateram 94% de cobertura na campanha de vacinação com três semanas de antecedência, reduzindo internações evitáveis.',
    opts: [
      { l: 'Divulgar o resultado e premiar equipes', e: { caixa: -0.05, apr: { capital: 3, baixada: 3, leste: 2, sul: 2 }, risk: { saneamento: -4 }, trust: { beatriz: 6 } }, r: 'As equipes da ponta são reconhecidas e a Saúde ganha fôlego na opinião pública.' },
      { l: 'Economizar a verba sobressalente da campanha', e: { caixa: 0.15, apr: { capital: 2, baixada: 1 }, risk: { saneamento: -3 } }, r: 'As sobras voltam ao fundo de Saúde sem ruído.' }
    ]
  },
  {
    id: 'ev_prisao_miliciano',
    kind: 'good',
    title: 'EVENTO URGENTE: PRISÃO DE CHEFE DA MILÍCIA',
    who: 'braga',
    body: 'Uma ação integrada de inteligência da Polícia Civil e da PF capturou o principal chefe de milícia da Zona Oeste e da Baixada sem disparos em área escolar.',
    opts: [
      { l: 'Ocupar a região com serviços e delegacia móvel', e: { caixa: -0.1, seg: 7, apr: { baixada: 4, capital: 3 }, risk: { seguranca: -6 }, trust: { braga: 6, vidal: 4 } }, r: 'A prisão é acompanhada de presença do estado nos bairros.' },
      { l: 'Capitalizar a operação na imprensa', e: { seg: 5, apr: { capital: 3, baixada: 2 }, risk: { seguranca: -4 }, trust: { braga: 4 } }, r: 'A operação domina os telejornais e melhora os indicadores de segurança.' }
    ]
  },
  {
    id: 'ev_turismo_recorde',
    kind: 'good',
    title: 'EVENTO URGENTE: RECORDE DE TURISTAS NO ESTADO',
    who: 'vera',
    body: 'A rede hoteleira da Capital, Região dos Lagos e Serra atingiu 96% de ocupação na temporada, puxando a arrecadação de ICMS de serviços.',
    opts: [
      { l: 'Reforçar a arrecadação no caixa do estado', e: { caixa: 0.35, apr: { capital: 2, lagos: 4, serrana: 3 } }, r: 'O movimento de turistas vira receita extra no trimestre.' },
      { l: 'Reinvestir em segurança turística e eventos', e: { caixa: 0.15, seg: 2, apr: { capital: 3, lagos: 4, serrana: 3 }, recurring: [{ id: 'ev_turismo_fluxo', label: 'Receita turística sazonal', monthly: 40, until: 12 }] }, r: 'O calendário de eventos garante fluxo contínuo nos próximos meses.' }
    ]
  },
  {
    id: 'ev_acordo_divida_uniao',
    kind: 'good',
    title: 'EVENTO URGENTE: REVISÃO DE JUROS DA DÍVIDA',
    who: 'otavio',
    body: 'O Tesouro Nacional reconheceu um erro de indexação de 2021 e abriu janela para reduzir as parcelas mensais do estado com Brasília.',
    opts: [
      { l: 'Assinar o aditivo de alívio mensal', e: { bras: 4, risk: { contas: -6 }, trust: { otavio: 6 }, recurring: [{ id: 'ev_alivio_divida', label: 'Alívio na parcela da dívida', monthly: 90, until: 15 }] }, r: 'A parcela mensal cai em R$ 90 mi/mês até o fim do mandato.' },
      { l: 'Receber compensação à vista', e: { caixa: 0.45, bras: 3, risk: { contas: -4 } }, r: 'O Tesouro deposita o ajuste em parcela única no caixa.' }
    ]
  },
  {
    id: 'ev_fabrica_sul',
    kind: 'good',
    title: 'EVENTO URGENTE: NOVA PLANTA INDUSTRIAL NO SUL',
    who: 'nelson',
    body: 'Uma montadora de veículos elétricos escolheu o Sul Fluminense para instalar sua nova linha, prevendo 3.500 empregos diretos.',
    opts: [
      { l: 'Dar incentivo fiscal moderado em troca de vagas locais', e: { apr: { sul: 6, baixada: 2 }, alerj: 2, flags: { credito_ok: true }, recurring: [{ id: 'ev_icms_fabrica', label: 'Arrecadação da nova planta industrial', monthly: 45, until: 15 }] }, r: 'A fábrica confirma a instalação com meta de fornecedores locais.' },
      { l: 'Aprovar infraestrutura viária de acesso', e: { caixa: -0.15, apr: { sul: 6, capital: 1 }, risk: { mobilidade: -3 } }, r: 'O acesso rodoviário sai rápido e a região celebra.' }
    ]
  },
  {
    id: 'ev_nota_enem',
    kind: 'good',
    title: 'EVENTO URGENTE: SALTO NO IDEB DA REDE ESTADUAL',
    who: 'lucia',
    body: 'O levantamento nacional mostrou o Rio subindo seis posições no ensino médio estadual, impulsionado pelas escolas de tempo integral.',
    opts: [
      { l: 'Expandir bolsas de monitoria e merenda', e: { caixa: -0.1, apr: { capital: 3, baixada: 3, leste: 2 }, flags: { merenda_ok: true, educacao: true }, trust: { lucia: 6 } }, r: 'A rede comemora e a secretária Lúcia ganha fôlego na ALERJ.' },
      { l: 'Apresentar os dados sem ampliar despesas', e: { apr: { capital: 2, baixada: 2, serrana: 2 }, alerj: 2, trust: { lucia: 4 } }, r: 'Os números rendem boa repercussão sem custo ao caixa.' }
    ]
  },
  {
    id: 'ev_recuperacao_trens',
    kind: 'good',
    title: 'EVENTO URGENTE: NOVOS TRENS ENTREGUES ANTES DO PRAZO',
    who: 'mauro',
    body: 'A oficina de Deodoro concluiu a reforma de oito composições com dois meses de antecedência, reduzindo os intervalos nos ramais da Baixada.',
    opts: [
      { l: 'Colocar todas no horário de pico da Baixada', e: { apr: { baixada: 5, capital: 2 }, chain: { trens: 1 }, risk: { mobilidade: -5 }, trust: { mauro: 5 } }, r: 'As plataformas desafogam na hora do rush.' },
      { l: 'Segurar a tarifa nas linhas atendidas', e: { caixa: -0.08, apr: { baixada: 4, leste: 2 }, flags: { passagem_ok: true }, risk: { mobilidade: -4 } }, r: 'Mais trens e passagem mantida animam os passageiros.' }
    ]
  },
  {
    id: 'ev_superavit_primario',
    kind: 'good',
    title: 'EVENTO URGENTE: ARRECADAÇÃO DE SERVIÇOS DISPARA',
    who: 'otavio',
    body: 'A digitalização de guias fiscais fechou brechas de sonegação e trouxe R$ 320 milhões extras no trimestre sem aumento de alíquota.',
    opts: [
      { l: 'Manter a cobrança digital permanente', e: { caixa: 0.25, risk: { contas: -5 }, trust: { otavio: 5 }, recurring: [{ id: 'ev_fisco_digital', label: 'Receita de fiscalização digital', monthly: 50, until: 15 }] }, r: 'A Fazenda consolida o ganho recorrente na arrecadação.' },
      { l: 'Usar o extra para quitar fornecedores atrasados', e: { caixa: 0.15, apr: { capital: 2, baixada: 2 }, alerj: 2, risk: { contas: -4 } }, r: 'Fornecedores de hospitais e escolas voltam a entregar em dia.' }
    ]
  },

  /* ==================== 12 EVENTOS RUINS ==================== */
  {
    id: 'ev_apagao_metro',
    kind: 'bad',
    title: 'EVENTO URGENTE: APAGÃO NA LINHA DO METRÔ',
    who: 'mauro',
    body: 'Uma subestação elétrica falhou no pico da manhã e paralisou o metrô por cinco horas. Milhares de passageiros caminharam pelos túneis.',
    opts: [
      { l: 'Decretar transporte gratuito emergencial em ônibus', e: { caixa: -0.25, apr: { capital: -1, baixada: 1 }, risk: { mobilidade: 3 }, trust: { mauro: 2 } }, r: 'Os ônibus extras reduzem o caos, mas o caixa paga a conta do dia.' },
      { l: 'Multar a concessionária e abrir sindicância', e: { caixa: 0.05, apr: { capital: -4, leste: -2 }, risk: { mobilidade: 5 } }, r: 'A multa rende manchete, mas não tira o passageiro do engarrafamento.' },
      { l: 'Financiar reforma elétrica da subestação', e: { caixa: -0.15, apr: { capital: -2 }, risk: { mobilidade: -3 }, recurring: [{ id: 'ev_reforma_metro', label: 'Reforço elétrico do metrô', monthly: -35, until: 11 }] }, r: 'O reparo definitivo entra em curso com desembolso mensal.' }
    ]
  },
  {
    id: 'ev_surto_dengue_urgente',
    kind: 'bad',
    title: 'EVENTO URGENTE: EXPLOSÃO DE CASOS DE DENGUE',
    who: 'beatriz',
    body: 'As UPAs da Baixada e do Leste registraram alta de 190% nos atendimentos por dengue em duas semanas. Faltam leitos de hidratação.',
    opts: [
      { l: 'Abrir tendas de hidratação e fumacê estadual', e: { caixa: -0.3, apr: { baixada: 1, leste: 1 }, risk: { saneamento: -3 }, trust: { beatriz: 4 } }, r: 'As tendas desafogam as UPAs em 48 horas.' },
      { l: 'Contratar brigadas temporárias de combate ao foco', e: { caixa: -0.15, apr: { capital: -1, baixada: -1 }, recurring: [{ id: 'ev_dengue_brigada', label: 'Brigada sanitária contra dengue', monthly: -30, until: 10 }] }, r: 'Os agentes vão às ruas, com custo mensal temporário.' },
      { l: 'Repassar a responsabilidade às prefeituras', e: { apr: { baixada: -5, leste: -4, capital: -2 }, risk: { saneamento: 6 }, trust: { beatriz: -6 } }, r: 'Os prefeitos vão à TV acusar o estado de omissão.' }
    ]
  },
  {
    id: 'ev_oleo_costa',
    kind: 'bad',
    title: 'EVENTO URGENTE: MANCHA DE ÓLEO NA COSTA',
    who: 'caio',
    body: 'Pequenas placas de óleo atingiram praias da Região dos Lagos e da entrada da Baía de Guanabara. Pescadores e pousadas perderam a semana.',
    opts: [
      { l: 'Mobilizar limpeza imediata e auxílio aos pescadores', e: { caixa: -0.3, apr: { lagos: 1, leste: 1 }, risk: { ambiente: -4 }, trust: { caio: 4 } }, r: 'As equipes recolhem o óleo antes do fim de semana.' },
      { l: 'Acionar a Marinha e aguardar perícia da origem', e: { caixa: -0.05, apr: { lagos: -4, norte: -2 }, risk: { ambiente: 5 } }, r: 'A perícia demora; as fotos das praias fechadas rodam o país.' }
    ]
  },
  {
    id: 'ev_incendio_escola',
    kind: 'bad',
    title: 'EVENTO URGENTE: INCÊNDIO EM ESCOLA ESTADUAL',
    who: 'lucia',
    body: 'Um curto-circuito no quadro antigo incendiou parte de um colégio estadual tradicional na Capital. Não houve feridos, mas 900 alunos ficaram sem aula.',
    opts: [
      { l: 'Reforma emergencial e revisão elétrica da rede', e: { caixa: -0.35, apr: { capital: 1, baixada: 1 }, risk: { contas: 2 }, trust: { lucia: 5 } }, r: 'A escola entra em reforma rápida e os alunos são realocados.' },
      { l: 'Alugar prédio provisório para não perder o ano', e: { caixa: -0.1, apr: { capital: -1 }, recurring: [{ id: 'ev_aluguel_escola', label: 'Aluguel de prédio escolar provisório', monthly: -25, until: 12 }] }, r: 'As aulas voltam na semana seguinte em imóvel alugado.' },
      { l: 'Aguardar licitação ordinária de obras', e: { apr: { capital: -4, leste: -2 }, esc: 4, trust: { lucia: -5 } }, r: 'Pais e estudantes fecham a avenida em protesto.' }
    ]
  },
  {
    id: 'ev_vazamento_dados',
    kind: 'bad',
    title: 'EVENTO URGENTE: VAZAMENTO DE DADOS NO SERVIDOR 97',
    who: 'ze',
    body: 'Um ataque invadiu o servidor legado e expôs cadastros de fornecedores e servidores ativos. O Zé do Suporte desligou o cabo da parede.',
    opts: [
      { l: 'Contratar auditoria e modernizar o firewall', e: { caixa: -0.25, esc: -2, risk: { escandalo: -3 }, trust: { ze: 5 } }, r: 'A brecha é fechada e os órgãos de controle elogiam a transparência.' },
      { l: 'Abafar o incidente e restaurar backup antigo', e: { esc: 9, risk: { escandalo: 6 }, trust: { ze: -4, assessor: -5 } }, r: 'Os dados continuam circulando em fóruns e o MP abre ofício.' }
    ]
  },
  {
    id: 'ev_queda_barreira',
    kind: 'bad',
    title: 'EVENTO URGENTE: QUEDA DE BARREIRA NA SERRA',
    who: 'braga',
    body: 'Uma rocha cedeu e interditou a principal rodovia de ligação com a Região Serrana. O escoamento agrícola e o turismo estão parados.',
    opts: [
      { l: 'Desobstruir com detonação controlada e contenção', e: { caixa: -0.3, apr: { serrana: 2, baixada: 1 }, risk: { encostas: -4, mobilidade: -2 }, trust: { braga: 4 } }, r: 'A pista reabre em 36 horas com tela de proteção.' },
      { l: 'Manter desvio por estrada vicinal', e: { apr: { serrana: -4, sul: -2 }, risk: { mobilidade: 5, encostas: 4 } }, r: 'O desvio dobra o tempo de viagem e encarece os fretes.' }
    ]
  },
  {
    id: 'ev_greve_caminhoneiros',
    kind: 'bad',
    title: 'EVENTO URGENTE: GREVE DE CAMINHONEIROS NA DUTRA',
    who: 'mauro',
    body: 'Caminhoneiros bloquearam acessos da Via Dutra e do Arco Metropolitano contra pedágios e diesel. Postos e mercados já sentem falta de entrega.',
    opts: [
      { l: 'Negociar corredor de abastecimento com a PRF', e: { caixa: -0.1, seg: -2, apr: { baixada: -1, sul: -1 }, bras: 2 }, r: 'Carga hospitalar e alimentos passam pelo corredor escoltado.' },
      { l: 'Reduzir temporariamente imposto de frete estadual', e: { apr: { sul: 2, norte: 2, baixada: 1 }, risk: { contas: 4 }, recurring: [{ id: 'ev_alivio_frete', label: 'Desoneração emergencial do frete', monthly: -45, until: 9 }] }, r: 'A via desbloqueia na mesma noite, com perda mensal de arrecadação.' },
      { l: 'Forçar desbloqueio policial imediato', e: { seg: -4, apr: { sul: -3, baixada: -3 }, risk: { seguranca: 4 } }, r: 'Houve confronto na rodovia e o bloqueio mudou para outro trevo.' }
    ]
  },
  {
    id: 'ev_pane_sirenes',
    kind: 'bad',
    title: 'EVENTO URGENTE: PANE NAS SIRENES DE ALERTA',
    who: 'braga',
    body: 'Metade das sirenes de risco geológico da Região Serrana e da Capital falhou no teste mensal por falta de bateria e manutenção.',
    opts: [
      { l: 'Substituir todas as baterias e ampliar manutenção', e: { caixa: -0.2, apr: { serrana: 1, capital: 1 }, risk: { encostas: -5 }, trust: { braga: 4 } }, r: 'O sistema volta a 100% antes da próxima frente fria.' },
      { l: 'Trocar só os pontos críticos', e: { caixa: -0.08, risk: { encostas: 2 } }, r: 'As áreas centrais ficam cobertas; as periferias seguem vulneráveis.' }
    ]
  },
  {
    id: 'ev_bloqueio_judicial',
    kind: 'bad',
    title: 'EVENTO URGENTE: BLOQUEIO JUDICIAL DE PRECATÓRIOS',
    who: 'otavio',
    body: 'O tribunal determinou arresto imediato de R$ 350 milhões das contas do estado para quitar precatórios vencidos.',
    opts: [
      { l: 'Cumprir o bloqueio e ajustar o fluxo do trimestre', e: { caixa: -0.35, risk: { contas: -2 }, trust: { otavio: 2 } }, r: 'O arresto seca o caixa, mas encerra a execução judicial.' },
      { l: 'Parcelar judicialmente em acordo com o tribunal', e: { caixa: -0.1, bras: -1, recurring: [{ id: 'ev_precatorios', label: 'Acordo de precatórios judiciais', monthly: -40, until: 13 }] }, r: 'O caixa imediato respira, com parcela mensal até o penúltimo ano.' }
    ]
  },
  {
    id: 'ev_falta_insumos_upa',
    kind: 'bad',
    title: 'EVENTO URGENTE: FALTA DE SORO E ANTIBIÓTICO NAS UPAS',
    who: 'beatriz',
    body: 'Um atraso logístico deixou 11 UPAs sem antibiótico injetável e reagentes básicos. Médicos divulgaram carta aberta.',
    opts: [
      { l: 'Compra emergencial com entrega em 24h', e: { caixa: -0.25, apr: { capital: 1, baixada: 1 }, esc: 2, trust: { beatriz: 4 } }, r: 'Os estoques normalizam, embora o tribunal de contas peça explicações pela compra direta.' },
      { l: 'Remanejar estoques entre hospitais maiores', e: { caixa: -0.05, apr: { capital: -3, baixada: -3 }, risk: { saneamento: 4 }, trust: { beatriz: -3 } }, r: 'O remanejamento alivia por dois dias, mas a fila volta a reclamar.' }
    ]
  },
  {
    id: 'ev_superlotacao_presidios',
    kind: 'bad',
    title: 'EVENTO URGENTE: REBELIÃO EM COMPLEXO PENITENCIÁRIO',
    who: 'braga',
    body: 'Presos se amotinaram em dois pavilhões após corte de visitas e superlotação. Há negociação tensa no pátio.',
    opts: [
      { l: 'Negociar rendição com presença do MP e defensoria', e: { caixa: -0.15, seg: 1, apr: { capital: -1 }, trust: { reis: 3, braga: 1 } }, r: 'O motim termina sem vítimas após oito horas de tensão.' },
      { l: 'Entrada tática imediata para retomar o controle', e: { caixa: -0.1, seg: -3, apr: { capital: -3, baixada: -2 }, esc: 4, risk: { seguranca: 5 } }, r: 'O pavilhão é retomado com feridos e desgaste internacional.' }
    ]
  },
  {
    id: 'ev_desabastecimento_agua',
    kind: 'bad',
    title: 'EVENTO URGENTE: ROMPIMENTO DE ADUTORA DO GUANDU',
    who: 'caio',
    body: 'Uma adutora principal rompeu na madrugada e deixou bairros da Capital e da Baixada sem água nas torneiras por três dias.',
    opts: [
      { l: 'Mobilizar caminhões-pipa e obra 24 horas', e: { caixa: -0.3, apr: { baixada: 1, capital: 1 }, risk: { saneamento: -3 }, trust: { caio: 3 } }, r: 'Os carros-pipa seguram hospitais e escolas até o reparo.' },
      { l: 'Cobrar a operadora e decretar ponto facultativo', e: { apr: { baixada: -4, capital: -3 }, alerj: -2, risk: { saneamento: 5 } }, r: 'A culpa cai na operadora, mas a torneira seca cai na sua conta.' }
    ]
  }
];
