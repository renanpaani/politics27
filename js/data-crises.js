/* ============================================================
   POLITICS 27 — erros fatais (40 crises)
   season: 'any' ou lista de trimestres (0=Q1, 1=Q2, 2=Q3, 3=Q4)
   riskArea/minRisk: a crise só entra se o risco acumulado passar do limite
   ============================================================ */

const CRISES = [
  /* ================= ENCOSTAS ================= */
  {
    id: 'temporal_serra', title: 'ERRO FATAL: TEMPORAL NA SERRA', season: [0], riskArea: 'encostas', minRisk: 28, who: 'braga',
    body: 'Três rios transbordaram em 40 minutos. A Defesa Civil pede uma decisão antes que o morro desça.\n\nO radar mostra mais chuva. O prefeito mostra mais culpa.',
    opts: [
      { l: 'Mobilizar a Defesa Civil', e: { caixa: -0.3, apr: { serrana: 3 }, seg: 2, risk: { encostas: -6 } }, r: 'As equipes chegam a tempo. O estrago é menor. A Serra respira.' },
      { l: 'Abrir abrigos e pedir calma', e: { caixa: -0.2, apr: { serrana: 2, baixada: 1 }, risk: { encostas: -3 } }, r: 'Os abrigos abrem. A população chega. A chuva também.' },
      { l: 'Confiar nas obras', e: s => s.flags.encostas ? { apr: { serrana: 2 }, risk: { encostas: -4 } } : { apr: { serrana: -6 }, esc: 5, risk: { encostas: 8 } }, r: s => s.flags.encostas ? 'As obras seguram. A Serra agradece.' : 'Não havia obras. O morro desceu. A imagem corre o mundo.' }
    ]
  },
  {
    id: 'deslizamento_niteroi', title: 'ERRO FATAL: DESLIZAMENTO EM NITERÓI', season: [0, 1], riskArea: 'encostas', minRisk: 30, who: 'braga',
    body: 'Um morro desceu sobre seis casas em Niterói. Há feridos e desaparecidos. A cidade está em choque.\n\nO prefeito pede ajuda. A oposição pede sua cabeça. A Defesa Civil pede máquinas.',
    opts: [
      { l: 'Operação de resgate', e: { caixa: -0.3, apr: { leste: 3 }, seg: 2, risk: { encostas: -4 } }, r: 'Os bombeiros trabalham. A cidade reconhece. A dor fica.' },
      { l: 'Obras emergenciais', e: { caixa: -0.5, apr: { leste: 4 }, flags: { encostas: true }, risk: { encostas: -8 } }, r: 'As obras começam. A cidade respira. O morro espera a próxima chuva.' },
      { l: 'Aguardar o relatório', e: { apr: { leste: -5 }, esc: 5, risk: { encostas: 6 } }, r: 'O relatório chega. A cidade já enterrou os mortos.' }
    ]
  },
  {
    id: 'encosta_teresopolis', title: 'ERRO FATAL: ENCOSTA CEDE EM TERESÓPOLIS', season: 'any', riskArea: 'encostas', minRisk: 32, who: 'braga',
    body: 'Uma encosta cedeu em Teresópolis e atingiu 14 casas. A Defesa Civil já tinha alertado. O alerta estava na gaveta.\n\nA gaveta tem dono. O dono tem cargo.',
    opts: [
      { l: 'Resgate e abrigo imediato', e: { caixa: -0.3, apr: { serrana: 3 }, risk: { encostas: -5 } }, r: 'O resgate chega. As famílias saem. A cidade reconhece.' },
      { l: 'Obras de contenção', e: { caixa: -0.45, apr: { serrana: 4 }, flags: { encostas: true }, risk: { encostas: -8 } }, r: 'As obras começam. A encosta segura. A promessa avança.' },
      { l: 'Culpar a chuva', e: { apr: { serrana: -5 }, esc: 4, risk: { encostas: 6 } }, r: 'A chuva é culpada. As famílias não perdoam.' }
    ]
  },
  {
    id: 'encosta_nova_friburgo', title: 'ERRO FATAL: DESLIZAMENTO EM NOVA FRIBURGO', season: [0, 3], riskArea: 'encostas', minRisk: 26, who: 'braga',
    body: 'Um deslizamento atingiu o bairro Conselheiro Paulino, em Nova Friburgo. A estrada está bloqueada. Há famílias ilhadas.\n\nA cidade já viveu isso antes. A cidade lembra.',
    opts: [
      { l: 'Enviar máquinas e equipe', e: { caixa: -0.25, apr: { serrana: 3 }, risk: { encostas: -4 } }, r: 'As máquinas chegam. A estrada abre. As famílias saem.' },
      { l: 'Decretar emergência e pedir ajuda', e: { caixa: -0.1, bras: -1, apr: { serrana: 2 } }, r: 'O decreto sai. A ajuda chega. Devagar.' },
      { l: 'Minimizar o ocorrido', e: { apr: { serrana: -4 }, esc: 3, risk: { encostas: 5 } }, r: 'O ocorrido é minimizado. A cidade não minimiza.' }
    ]
  },
  {
    id: 'encosta_angra', title: 'ERRO FATAL: ENCOSTA AMEAÇA ANGRA', season: 'any', riskArea: 'encostas', minRisk: 25, who: 'caio',
    body: 'Uma encosta em Angra dos Reis ameaça 80 famílias. O laudo é antigo. A chuva é nova.\n\nA cidade vive do turismo. O morro vive do risco.',
    opts: [
      { l: 'Remover as famílias', e: { caixa: -0.2, apr: { sul: 3 }, risk: { encostas: -5 } }, r: 'As famílias saem. O morro fica. A cidade respira.' },
      { l: 'Conter a encosta', e: { caixa: -0.35, apr: { sul: 3 }, flags: { encostas: true }, risk: { encostas: -7 } }, r: 'A contenção sai. A encosta segura. O turismo agradece.' },
      { l: 'Esperar o laudo novo', e: { caixa: -0.02, risk: { encostas: 5 } }, r: 'O laudo novo confirma o antigo. A chuva não espera.' }
    ]
  },
  {
    id: 'encosta_petropolis', title: 'ERRO FATAL: MORRO DESCE EM PETRÓPOLIS', season: [0, 3], riskArea: 'encostas', minRisk: 30, who: 'braga',
    body: 'Um morro desceu na região de Petrópolis. A água invadiu o centro histórico. Os turistas foram retirados.\n\nA cidade imperial virou cidade de emergência.',
    opts: [
      { l: 'Operação de resgate', e: { caixa: -0.3, apr: { serrana: 4 }, seg: 1, risk: { encostas: -5 } }, r: 'O resgate chega. A cidade reconhece. A dor fica.' },
      { l: 'Reconstruir com contenção', e: { caixa: -0.5, apr: { serrana: 4 }, flags: { encostas: true }, risk: { encostas: -9 } }, r: 'A reconstrução começa. A contenção vem junto. A cidade respira.' },
      { l: 'Aguardar o relatório', e: { apr: { serrana: -5 }, esc: 4, risk: { encostas: 6 } }, r: 'O relatório chega. A cidade já enterrou os mortos.' }
    ]
  },

  /* ================= SANEAMENTO ================= */
  {
    id: 'enchente_baixada', title: 'ERRO FATAL: ENCHENTE NA BAIXADA', season: [0], riskArea: 'saneamento', minRisk: 28, who: 'braga',
    body: 'A água subiu na Baixada e levou o que estava na frente. A população está nos telhados. A imprensa está nos helicópteros.\n\nO esgoto se misturou com a chuva. A crise sanitária vem depois.',
    opts: [
      { l: 'Drenagem de emergência', e: { caixa: -0.4, apr: { baixada: 3 }, seg: 1, risk: { saneamento: -6 } }, r: 'As bombas chegam. A água baixa. A lama fica.' },
      { l: 'Pedir ajuda federal', e: { caixa: -0.1, bras: -2, apr: { baixada: 1 } }, r: 'Brasília manda equipe e um ofício. A equipe chega depois da água.' },
      { l: 'Não fazer nada', e: { apr: { baixada: -4 }, esc: 5, risk: { saneamento: 7 } }, r: 'A água baixa sozinha. A revolta não.' }
    ]
  },
  {
    id: 'dengue', title: 'ERRO FATAL: SURTO DE DENGUE', season: [0, 1], riskArea: 'saneamento', minRisk: 26, who: 'beatriz',
    body: 'O mosquito voltou. Os hospitais estão lotados. A fila dá a volta no quarteirão. A Secretaria de Saúde pede reforço.\n\nA população quer vacina. A vacina está em falta. O mosquito não está.',
    opts: [
      { l: 'Campanha de vacinação', e: { caixa: -0.4, apr: { capital: 3, baixada: 3 }, risk: { saneamento: -6 } }, r: 'A campanha começa. A fila diminui. O mosquito resiste.' },
      { l: 'Hospitais de campanha', e: { caixa: -0.7, apr: { capital: 4, baixada: 4 }, risk: { saneamento: -5 } }, r: 'Os hospitais abrem. A população respira. A conta chega.' },
      { l: 'Negar a gravidade', e: { apr: { capital: -4, baixada: -4 }, esc: 5, risk: { saneamento: 7 } }, r: 'O surto cresce. A população cobra. A oposição também.' }
    ]
  },
  {
    id: 'agua_contaminada', title: 'ERRO FATAL: ÁGUA CONTAMINADA', season: [1, 2], riskArea: 'saneamento', minRisk: 30, who: 'caio',
    body: 'A água de três municípios foi contaminada. A Cedae nega. Os exames confirmam. A população já comprou água mineral.\n\nA água é um direito. A conta é um problema. O filtro é uma promessa.',
    opts: [
      { l: 'Distribuir água potável', e: { caixa: -0.3, apr: { baixada: 3, norte: 2 }, risk: { saneamento: -5 } }, r: 'A água chega. A população respira. A conta fica.' },
      { l: 'Investigar e punir', e: { caixa: -0.1, apr: { baixada: 2 }, alerj: 1, risk: { saneamento: -2 } }, r: 'A investigação sai. A Cedae é punida. A água volta.' },
      { l: 'Minimizar o problema', e: { apr: { baixada: -4 }, esc: 4, risk: { saneamento: 7 } }, r: 'O problema é minimizado. A população adoece. A imprensa cobra.' }
    ]
  },
  {
    id: 'esgoto_capital', title: 'ERRO FATAL: ESGOTO NA PRAIA', season: [0, 3], riskArea: 'saneamento', minRisk: 25, who: 'caio',
    body: 'O esgoto vazou na praia de Copacabana. A mancha é visível. Os banhistas saíram. A imprensa internacional chegou.\n\nO Rio é uma marca. A mancha é uma foto.',
    opts: [
      { l: 'Interditar a praia e limpar', e: { caixa: -0.2, apr: { capital: 2 }, risk: { saneamento: -4 } }, r: 'A praia é interditada. A limpeza começa. A mancha diminui.' },
      { l: 'Investir na rede', e: { caixa: -0.35, apr: { capital: 3 }, risk: { saneamento: -7 }, trust: { caio: 3 } }, r: 'A rede é ampliada. O esgoto diminui. A praia respira.' },
      { l: 'Culpar a concessionária', e: { apr: { capital: 1 }, alerj: -1, risk: { saneamento: 4 } }, r: 'A concessionária é culpada. A mancha continua.' }
    ]
  },
  {
    id: 'lixo_capital', title: 'ERRO FATAL: GREVE DO LIXO', season: [0, 3], riskArea: 'saneamento', minRisk: 24, who: 'vania',
    body: 'A coleta de lixo parou. As ruas estão cheias. O calor acelera o cheiro. A população reclama.\n\nA empresa de limpeza está com pagamento atrasado. O contrato está vencido. O lixo não.',
    opts: [
      { l: 'Pagar a empresa', e: { caixa: -0.2, apr: { capital: 2 }, risk: { saneamento: -4 } }, r: 'O pagamento sai. A coleta volta. A cidade respira.' },
      { l: 'Contratar emergencial', e: { caixa: -0.3, apr: { capital: 1 }, esc: 2 }, r: 'A coleta emergencial chega. O contrato é suspeito. A cidade respira.' },
      { l: 'Esperar a negociação', e: { apr: { capital: -3 }, risk: { saneamento: 6 } }, r: 'A negociação demora. O lixo cresce. A cidade cobra.' }
    ]
  },
  {
    id: 'cemiterio_irregular', title: 'ERRO FATAL: CEMITÉRIO IRREGULAR', season: 'any', riskArea: 'saneamento', minRisk: 22, who: 'caio',
    body: 'Um cemitério irregular foi encontrado na Baixada. O lençol freático está contaminado. O MP quer interdição.\n\nOs mortos não votam. Os vivos cobram.',
    opts: [
      { l: 'Interditar e remover', e: { caixa: -0.2, apr: { baixada: 2 }, risk: { saneamento: -4 } }, r: 'O cemitério é interditado. A água é tratada. A população respira.' },
      { l: 'Fiscalizar e multar', e: { caixa: 0.05, apr: { baixada: 1 }, risk: { saneamento: -2 } }, r: 'A multa sai. O cemitério continua. A água também.' },
      { l: 'Ignorar a denúncia', e: { apr: { baixada: -3 }, esc: 3, risk: { saneamento: 5 } }, r: 'A denúncia é ignorada. A água contamina. A imprensa cobra.' }
    ]
  },

  /* ================= MOBILIDADE ================= */
  {
    id: 'greve_onibus', title: 'ERRO FATAL: GREVE DE ÔNIBUS', season: 'any', riskArea: 'mobilidade', minRisk: 26, who: 'vania',
    body: 'Os rodoviários cruzaram os braços. A cidade parou. O BRT virou estacionamento. O aplicativo de transporte triplicou o preço.\n\nA população quer uma solução. A empresa quer subsídio. O sindicato quer reajuste.',
    opts: [
      { l: 'Negociar com o sindicato', e: { caixa: -0.2, apr: { capital: 2, baixada: 2 }, alerj: 1, risk: { mobilidade: -4 } }, r: 'O acordo sai. Os ônibus voltam. A conta fica.' },
      { l: 'Requisitar a frota', e: { caixa: -0.3, seg: 2, alerj: -2, apr: { capital: 1 }, risk: { mobilidade: -2 } }, r: 'A frota sai. A cidade anda. A empresa processa.' },
      { l: 'Ignorar', e: { apr: { capital: -3, baixada: -3 }, risk: { mobilidade: 6 } }, r: 'A greve dura três dias. A cidade não perdoa.' }
    ]
  },
  {
    id: 'apagao', title: 'ERRO FATAL: APAGÃO NA CAPITAL', season: [2], riskArea: 'mobilidade', minRisk: 24, who: 'vania',
    body: 'Um apagão deixou 12 bairros sem luz. O metrô parou. O hospital funcionou no gerador, até o gerador parar.\n\nA concessionária culpa a chuva. A chuva culpa a concessionária. A população culpa você.',
    opts: [
      { l: 'Acionar a concessionária', e: { caixa: -0.2, apr: { capital: 2 }, risk: { mobilidade: -3 } }, r: 'A luz volta em 6 horas. A concessionária promete investir. Ninguém acredita.' },
      { l: 'Geradores de emergência', e: { caixa: -0.4, apr: { capital: 3, leste: 2 }, risk: { mobilidade: -4 } }, r: 'Os geradores salvam o hospital. A cidade vê. A conta chega.' },
      { l: 'Culpar Brasília', e: { bras: -3, apr: { capital: 2 }, alerj: -2, risk: { mobilidade: 4 } }, r: 'O discurso funciona. A luz não volta.' }
    ]
  },
  {
    id: 'trem_parado', title: 'ERRO FATAL: TREM PARA NA CENTRAL', season: 'any', riskArea: 'mobilidade', minRisk: 28, who: 'mauro',
    body: 'Um trem parou na Central do Brasil e bloqueou toda a malha. Cinco ramais estão parados. A estação virou caos.\n\nA concessionária culpa a via. A via culpa a concessionária. O passageiro culpa você.',
    opts: [
      { l: 'Assumir a operação', e: { caixa: -0.35, apr: { baixada: 3, capital: 2 }, chain: { trens: 1 }, risk: { mobilidade: -5 } }, r: 'O estado assume. Os trens voltam. A conta fica.' },
      { l: 'Multar a concessionária', e: { caixa: 0.05, apr: { baixada: 1 }, alerj: 1, risk: { mobilidade: 2 } }, r: 'A multa sai. A concessionária recorre. O trem volta devagar.' },
      { l: 'Aguardar o reparo', e: { apr: { baixada: -3 }, risk: { mobilidade: 5 } }, r: 'O reparo demora. A população cobra. A malha para.' }
    ]
  },
  {
    id: 'brt_quebrado', title: 'ERRO FATAL: BRT FORA DE OPERAÇÃO', season: 'any', riskArea: 'mobilidade', minRisk: 24, who: 'mauro',
    body: 'Vinte articulados do BRT quebraram no mesmo dia. A frota está sucateada. A população está sem transporte.\n\nO consórcio culpa a prefeitura. A prefeitura culpa o consórcio. O passageiro paga.',
    opts: [
      { l: 'Contratar frota emergencial', e: { caixa: -0.25, apr: { capital: 2, baixada: 2 }, risk: { mobilidade: -4 } }, r: 'A frota chega. O BRT volta. A conta fica.' },
      { l: 'Intervir no consórcio', e: { caixa: -0.1, alerj: 1, risk: { mobilidade: -2 } }, r: 'A intervenção sai. O consórcio reclama. O BRT volta.' },
      { l: 'Aguardar a manutenção', e: { apr: { capital: -2, baixada: -2 }, risk: { mobilidade: 5 } }, r: 'A manutenção demora. A população cobra. O BRT não volta.' }
    ]
  },
  {
    id: 'acidente_metro', title: 'ERRO FATAL: ACIDENTE NO METRÔ', season: 'any', riskArea: 'mobilidade', minRisk: 30, who: 'mauro',
    body: 'Um acidente no metrô deixou 30 feridos. A linha está parada. A concessionária culpa a manutenção. A manutenção culpa o contrato.\n\nO contrato é antigo. O metrô é antigo. O problema é novo.',
    opts: [
      { l: 'Operação de resgate', e: { caixa: -0.2, apr: { capital: 3 }, seg: 1, risk: { mobilidade: -3 } }, r: 'O resgate chega. Os feridos são atendidos. A linha volta.' },
      { l: 'Investigar e punir', e: { caixa: -0.1, apr: { capital: 1 }, alerj: 2, risk: { mobilidade: -2 } }, r: 'A investigação sai. A concessionária é punida. A linha volta.' },
      { l: 'Minimizar o acidente', e: { apr: { capital: -4 }, esc: 4, risk: { mobilidade: 5 } }, r: 'O acidente é minimizado. A população cobra. A linha para.' }
    ]
  },
  {
    id: 'barca_afunda', title: 'ERRO FATAL: BARCA PARA NO MEIO DA BAÍA', season: [0, 1], riskArea: 'mobilidade', minRisk: 26, who: 'mauro',
    body: 'Uma barca parou no meio da Baía com 400 passageiros. O resgate demorou. A concessionária culpa a frota velha.\n\nA frota tem 30 anos. O contrato tem 20. A paciência tem 2 horas.',
    opts: [
      { l: 'Resgate imediato', e: { caixa: -0.2, apr: { leste: 3 }, risk: { mobilidade: -4 } }, r: 'O resgate chega. Os passageiros saem. A cidade respira.' },
      { l: 'Multar a concessionária', e: { caixa: 0.05, apr: { leste: 1 }, alerj: 1, risk: { mobilidade: 2 } }, r: 'A multa sai. A concessionária recorre. A frota continua velha.' },
      { l: 'Esperar o reparo', e: { apr: { leste: -3 }, risk: { mobilidade: 5 } }, r: 'O reparo demora. Os passageiros reclamam. A barca continua.' }
    ]
  },

  /* ================= SEGURANÇA ================= */
  {
    id: 'motim_policial', title: 'ERRO FATAL: MOTIM NA PM', season: 'any', riskArea: 'seguranca', minRisk: 26, cond: s => s.seg < 48, who: 'braga',
    body: 'Policiais militares se recusam a sair às ruas. O salário está atrasado, o equipamento é velho e o comando perdeu a autoridade.\n\nA criminalidade aproveita. A imprensa também.',
    opts: [
      { l: 'Negociar com os policiais', e: { caixa: -0.3, seg: 4, alerj: 2, risk: { seguranca: -6 } }, r: 'O motim acaba. A corporação volta. A conta fica.' },
      { l: 'Punir os líderes', e: { caixa: -0.1, seg: 2, alerj: -3, risk: { seguranca: -2 } }, r: 'Os líderes são punidos. A corporação não esquece.' },
      { l: 'Ignorar', e: { seg: -8, esc: 5, risk: { seguranca: 8 } }, r: 'O motim cresce. A segurança desaba.' }
    ]
  },
  {
    id: 'onda_assaltos', title: 'ERRO FATAL: ONDA DE ASSALTOS', season: 'any', riskArea: 'seguranca', minRisk: 28, who: 'braga',
    body: 'Uma onda de assaltos tomou a orla e o centro. Os vídeos circulam. Os turistas cancelaram. A Polícia Civil pede reforço.\n\nA cidade é uma marca. A violência é uma notícia.',
    opts: [
      { l: 'Operação policial', e: { caixa: -0.25, seg: 4, apr: { capital: 3 }, risk: { seguranca: -6 } }, r: 'A operação sai. Os assaltos diminuem. A cidade respira.' },
      { l: 'Reforçar o policiamento', e: { caixa: -0.35, seg: 3, risk: { seguranca: -4 } }, r: 'O policiamento reforça. Os assaltos diminuem. A conta fica.' },
      { l: 'Minimizar a violência', e: { apr: { capital: -4 }, esc: 4, risk: { seguranca: 7 } }, r: 'A violência é minimizada. Os assaltos continuam. A imprensa cobra.' }
    ]
  },
  {
    id: 'milicia_avanca', title: 'ERRO FATAL: MILÍCIA TOMA NOVO BAIRRO', season: 'any', riskArea: 'seguranca', minRisk: 30, who: 'braga',
    body: 'A milícia tomou um novo bairro na Zona Oeste. Os moradores pagam taxa de proteção. A polícia não entra.\n\nA milícia cobra. O estado cobra. A população paga os dois.',
    opts: [
      { l: 'Operação de retomada', e: { caixa: -0.4, seg: 4, apr: { capital: 3 }, risk: { seguranca: -7 } }, r: 'A operação sai. A milícia recua. A população respira.' },
      { l: 'Inteligência e investigação', e: { caixa: -0.15, seg: 2, risk: { seguranca: -3 } }, r: 'A investigação sai. A milícia recua. Devagar.' },
      { l: 'Não intervir', e: { seg: -5, apr: { capital: -3 }, risk: { seguranca: 7 } }, r: 'O estado não intervém. A milícia cresce. A população cobra.' }
    ]
  },
  {
    id: 'chacina_baixada', title: 'ERRO FATAL: CHACINA NA BAIXADA', season: 'any', riskArea: 'seguranca', minRisk: 32, who: 'braga',
    body: 'Uma chacina deixou 12 mortos na Baixada. A polícia é acusada de envolvimento. A comunidade está em revolta.\n\nA verdade demora. A revolta não.',
    opts: [
      { l: 'Investigar com transparência', e: { caixa: -0.1, apr: { baixada: 2 }, alerj: 1, risk: { seguranca: -4 }, trust: { vidal: 2 } }, r: 'A investigação sai. A comunidade acompanha. A verdade aparece.' },
      { l: 'Afastar os policiais', e: { caixa: -0.05, seg: -1, apr: { baixada: 1 }, risk: { seguranca: -2 } }, r: 'Os policiais são afastados. A comunidade aceita. A corporação reclama.' },
      { l: 'Defender a operação', e: { apr: { baixada: -5 }, esc: 5, risk: { seguranca: 8 } }, r: 'A operação é defendida. A comunidade não perdoa. A imprensa cobra.' }
    ]
  },
  {
    id: 'fuga_presidio', title: 'ERRO FATAL: FUGA EM MASSA', season: 'any', riskArea: 'seguranca', minRisk: 25, who: 'braga',
    body: 'Cinquenta presos fugiram de um presídio na Baixada. A Polícia Militar está em alerta. A população está com medo.\n\nA fuga é um fato. A busca é uma corrida. O medo é coletivo.',
    opts: [
      { l: 'Operação de recaptura', e: { caixa: -0.25, seg: 4, apr: { baixada: 2 }, risk: { seguranca: -5 } }, r: 'A operação sai. Os presos são recapturados. A população respira.' },
      { l: 'Reforçar a segurança', e: { caixa: -0.15, seg: 2, risk: { seguranca: -3 } }, r: 'A segurança reforça. A busca continua. O medo diminui.' },
      { l: 'Minimizar a fuga', e: { apr: { baixada: -3 }, esc: 3, risk: { seguranca: 6 } }, r: 'A fuga é minimizada. Os presos continuam soltos. A imprensa cobra.' }
    ]
  },
  {
    id: 'policia_morta', title: 'ERRO FATAL: POLICIAL ASSASSINADO', season: 'any', riskArea: 'seguranca', minRisk: 27, who: 'braga',
    body: 'Um policial foi assassinado em serviço. A corporação está em luto e em revolta. O comando pede resposta.\n\nA resposta pode ser operação. Pode ser discurso. Pode ser as duas.',
    opts: [
      { l: 'Operação contra os responsáveis', e: { caixa: -0.3, seg: 4, apr: { capital: 2 }, risk: { seguranca: -6 } }, r: 'A operação sai. Os responsáveis são presos. A corporação respira.' },
      { l: 'Homenagem e investigação', e: { caixa: -0.05, seg: 1, apr: { capital: 1 }, risk: { seguranca: -2 } }, r: 'A homenagem sai. A investigação continua. A corporação espera.' },
      { l: 'Ignorar a pressão', e: { seg: -4, apr: { capital: -2 }, risk: { seguranca: 6 } }, r: 'A pressão é ignorada. A corporação reage. A segurança cai.' }
    ]
  },

  /* ================= CONTAS ================= */
  {
    id: 'greve_professores', title: 'ERRO FATAL: GREVE DE PROFESSORES', season: [2], riskArea: 'contas', minRisk: 26, who: 'lucia',
    body: 'Os professores da rede estadual entraram em greve. A pauta é salário, carreira e ar-condicionado. O ar-condicionado é a pauta mais popular.\n\nOs alunos estão sem aula. Os pais estão sem paciência.',
    opts: [
      { l: 'Acordo com a categoria', e: { caixa: -0.4, apr: { capital: 3, leste: 2 }, alerj: 2, risk: { contas: -4 } }, r: 'A greve acaba. A categoria volta. A conta fica.' },
      { l: 'Aula online', e: { caixa: -0.1, apr: { capital: -2, leste: -2 }, risk: { contas: 2 } }, r: 'A aula online não funciona. A internet do estado também não.' },
      { l: 'Ignorar', e: { apr: { capital: -4, leste: -3 }, alerj: -3, risk: { contas: 6 } }, r: 'A greve dura um mês. O ano letivo, dois.' }
    ]
  },
  {
    id: 'barril', title: 'ERRO FATAL: BARRIL DESPENCA', season: 'any', riskArea: 'contas', minRisk: 28, who: 'otavio',
    body: 'O preço do barril caiu 30% em uma semana. Os royalties do Norte vão despencar. O orçamento já estava apertado.\n\nA bolsa caiu. O dólar subiu. O seu telefone não para.',
    opts: [
      { l: 'Cortar gastos', e: { caixa: 0.5, apr: { norte: -3 }, alerj: -2, risk: { contas: -5 } }, r: 'O caixa respira. O Norte reclama.' },
      { l: 'Empréstimo emergencial', e: { caixa: 0.8, bras: -2, future: [{ t: 1, e: { caixa: -1.2 } }], risk: { contas: 3 } }, r: 'O banco empresta. A dívida cresce.' },
      { l: 'Atrasar salários', e: { caixa: 0.8, apr: { capital: -4, baixada: -3 }, flags: { salarios_atrasados: true }, risk: { contas: 8 } }, r: 'Os servidores recebem depois. A greve vem antes.' }
    ]
  },
  {
    id: 'calote_fornecedor', title: 'ERRO FATAL: CALOTE NOS FORNECEDORES', season: 'any', riskArea: 'contas', minRisk: 30, who: 'otavio',
    body: 'O governo atrasou o pagamento de 300 fornecedores. A merenda parou. O remédio parou. A limpeza parou.\n\nA dívida é de R$ 500 milhões. A paciência é de zero.',
    opts: [
      { l: 'Pagar os fornecedores', e: { caixa: -0.4, apr: { capital: 2, baixada: 2 }, risk: { contas: -6, saneamento: -3 } }, r: 'A dívida é paga. Os serviços voltam. O caixa sente.' },
      { l: 'Priorizar serviços essenciais', e: { caixa: -0.2, apr: { capital: 1 }, risk: { contas: -3 } }, r: 'Os essenciais voltam. O resto espera.' },
      { l: 'Rolar a dívida', e: { caixa: 0.1, esc: 3, risk: { contas: 6 } }, r: 'A dívida rola. Os fornecedores também.' }
    ]
  },
  {
    id: 'previdencia_rompe', title: 'ERRO FATAL: PREVIDÊNCIA SEM CAIXA', season: 'any', riskArea: 'contas', minRisk: 32, who: 'otavio',
    body: 'A previdência do estado não tem caixa para pagar os aposentados deste mês. O déficit é de R$ 800 milhões.\n\nOs aposentados estão na porta. A imprensa está na calçada. A Fazenda está no telefone.',
    opts: [
      { l: 'Cobrir com o Tesouro', e: { caixa: -0.5, apr: { capital: 2, baixada: 1 }, risk: { contas: -4 } }, r: 'O Tesouro cobre. Os aposentados recebem. O caixa sente.' },
      { l: 'Parcelar os pagamentos', e: { caixa: -0.2, apr: { capital: -2 }, risk: { contas: 3 } }, r: 'Os pagamentos são parcelados. Os aposentados reclamam.' },
      { l: 'Não pagar', e: { apr: { capital: -4 }, esc: 5, risk: { contas: 8 } }, r: 'Os aposentados não recebem. A revolta cresce.' }
    ]
  },
  {
    id: 'teto_gasto', title: 'ERRO FATAL: TETO DE GASTOS ESTOURADO', season: 'any', riskArea: 'contas', minRisk: 30, who: 'otavio',
    body: 'O estado estourou o teto de gastos. O Tesouro bloqueou novos empenhos. As secretarias pararam de comprar.\n\nO bloqueio é técnico. O efeito é político. A conta é sua.',
    opts: [
      { l: 'Cortar gastos', e: { caixa: 0.3, apr: { capital: -2 }, alerj: -2, risk: { contas: -6 } }, r: 'O corte sai. O caixa respira. A base reclama.' },
      { l: 'Pedir exceção ao Tesouro', e: { caixa: 0.1, bras: -2, risk: { contas: 2 } }, r: 'A exceção sai. O caixa respira. Brasília anota.' },
      { l: 'Ignorar o bloqueio', e: { caixa: -0.2, esc: 3, risk: { contas: 7 } }, r: 'O bloqueio continua. As secretarias param. A população cobra.' }
    ]
  },
  {
    id: 'royalties_queda', title: 'ERRO FATAL: ROYALTIES DESPENCAM', season: 'any', riskArea: 'contas', minRisk: 26, who: 'otavio',
    body: 'Os royalties caíram 40% em um trimestre. O orçamento contava com o dinheiro. O dinheiro não veio.\n\nO Norte sente. O caixa sente. A eleição sente.',
    opts: [
      { l: 'Cortar investimentos', e: { caixa: 0.4, apr: { norte: -3 }, risk: { contas: -4 } }, r: 'O corte sai. O caixa respira. O Norte reclama.' },
      { l: 'Usar o fundo de reserva', e: { caixa: 0.3, risk: { contas: -2 }, trust: { otavio: 2 } }, r: 'O fundo é usado. O caixa respira. A reserva acaba.' },
      { l: 'Empréstimo', e: { caixa: 0.5, bras: -2, future: [{ t: 1, e: { caixa: -0.8 } }], risk: { contas: 4 } }, r: 'O banco empresta. A dívida cresce.' }
    ]
  },

  /* ================= ESCÂNDALO ================= */
  {
    id: 'pf_busca', title: 'ERRO FATAL: PF CUMPRE BUSCA NO PALÁCIO', season: 'any', riskArea: 'escandalo', minRisk: 30, cond: s => s.esc >= 40, who: 'vidal',
    body: 'A Polícia Federal cumpriu mandados de busca no Palácio. Os computadores foram levados. O Assessor foi junto.\n\nA PF não sorri. O MP não espera. A imprensa não dorme.',
    opts: [
      { l: 'Cooperar integralmente', e: { bras: 2, esc: -6, trust: { vidal: 3 } }, r: 'A cooperação sai. A PF investiga. O escândalo diminui.' },
      { l: 'Contestar a operação', e: { alerj: -2, esc: 4, trust: { vidal: -4 } }, r: 'A contestação sai. A PF não acredita. A imprensa também não.' },
      { l: 'Esconder documentos', e: { esc: 8, trust: { vidal: -6 } }, r: 'Os documentos somem. A PF percebe. O escândalo cresce.' }
    ]
  },
  {
    id: 'delacao_bomba', title: 'ERRO FATAL: DELAÇÃO CITA O GOVERNADOR', season: 'any', riskArea: 'escandalo', minRisk: 35, cond: s => s.esc >= 50, who: 'vidal',
    body: 'Uma delação premiada citou o governador diretamente. O delator tem áudios. Os áudios têm data. A data é do mandato.\n\nO Palácio nega. O MP ouve. A imprensa já está na porta.',
    opts: [
      { l: 'Cooperar e se defender', e: { bras: 2, esc: -5, trust: { vidal: 2 } }, r: 'A cooperação sai. A defesa é técnica. O escândalo diminui.' },
      { l: 'Atacar o delator', e: { alerj: -2, esc: 5, trust: { vidal: -5 } }, r: 'O ataque sai. O delator processa. O escândalo cresce.' },
      { l: 'Pedir sigilo', e: { esc: 2, alerj: -1 }, r: 'O sigilo é pedido. O vazamento vem. O escândalo cresce.' }
    ]
  },
  {
    id: 'contrato_obra', title: 'ERRO FATAL: CONTRATO DE OBRA VAZA', season: 'any', riskArea: 'escandalo', minRisk: 28, cond: s => s.esc >= 35, who: 'reis',
    body: 'Um contrato de obra vazou. O sobrepreço é de R$ 100 milhões. O fornecedor é ligado a um deputado da base.\n\nO deputado nega. O contrato não. O MP quer os documentos.',
    opts: [
      { l: 'Cancelar o contrato', e: { caixa: -0.2, alerj: -1, esc: -5, trust: { reis: 3 } }, r: 'O contrato é cancelado. O MP investiga. O escândalo diminui.' },
      { l: 'Defender o contrato', e: { esc: 5, alerj: -2, trust: { reis: -4 } }, r: 'O contrato é defendido. O MP não acredita. A imprensa também não.' },
      { l: 'Culpar o deputado', e: { alerj: -2, esc: 2 }, r: 'A culpa é do deputado. O contrato continua. O MP anota.' }
    ]
  },
  {
    id: 'merenda_superfaturada', title: 'ERRO FATAL: MERENDA SUPERFATURADA', season: 'any', riskArea: 'escandalo', minRisk: 26, cond: s => s.esc >= 30, who: 'reis',
    body: 'A merenda escolar foi superfaturada em 80%. O fornecedor é de um amigo do secretário. As crianças comem o prejuízo.\n\nO MP quer os contratos. A imprensa quer as fotos. A criança quer o almoço.',
    opts: [
      { l: 'Abrir os contratos e punir', e: { bras: 2, alerj: -1, esc: -5, trust: { reis: 3 } }, r: 'Os contratos são abertos. O secretário cai. O escândalo diminui.' },
      { l: 'Trocar o fornecedor', e: { caixa: -0.1, esc: -2 }, r: 'O fornecedor é trocado. A merenda volta. O escândalo respira.' },
      { l: 'Negar o superfaturamento', e: { esc: 5, alerj: -1, trust: { reis: -4 } }, r: 'O superfaturamento é negado. O MP não acredita. A imprensa também não.' }
    ]
  },
  {
    id: 'caixa_dois', title: 'ERRO FATAL: CAIXA DOIS NA CAMPANHA', season: [2, 3], riskArea: 'escandalo', minRisk: 30, cond: s => s.esc >= 35, who: 'vidal',
    body: 'A PF encontrou um caixa dois na campanha. O valor é de R$ 5 milhões. O dinheiro veio de um fornecedor do governo.\n\nA campanha nega. O extrato não. O MP quer ouvir.',
    opts: [
      { l: 'Devolver o dinheiro', e: { caixa: -0.2, esc: -6, trust: { vidal: 3 } }, r: 'O dinheiro é devolvido. A PF investiga. O escândalo diminui.' },
      { l: 'Dizer que é doação legal', e: { esc: 4, alerj: -1 }, r: 'A doação é defendida. O MP desconfia. A imprensa também.' },
      { l: 'Destruir os recibos', e: { esc: 8, trust: { vidal: -6 } }, r: 'Os recibos somem. A PF percebe. O escândalo cresce.' }
    ]
  },

  /* ================= AMBIENTE ================= */
  {
    id: 'oleo_baia', title: 'ERRO FATAL: VAZAMENTO NA BAÍA', season: 'any', riskArea: 'ambiente', minRisk: 28, who: 'caio',
    body: 'Um navio vazou óleo na Baía de Guanabara. A mancha avança. As praias estão fechadas. Os pescadores estão sem trabalho.\n\nA empresa nega. O vídeo mostra o contrário. A Baía não tem tempo.',
    opts: [
      { l: 'Contenção imediata', e: { caixa: -0.4, apr: { baixada: 2, leste: 2 }, risk: { ambiente: -7 } }, r: 'As barreiras chegam. A mancha diminui. A Baía respira.' },
      { l: 'Multar a empresa', e: { caixa: 0.2, apr: { baixada: -2, leste: -1 }, esc: 2, risk: { ambiente: 3 } }, r: 'A multa sai. A mancha fica. A empresa recorre.' },
      { l: 'Terceirizar a limpeza', e: { caixa: -0.2, apr: { baixada: -1 }, esc: 3, risk: { ambiente: 4 } }, r: 'A limpeza é terceirizada. O contrato é suspeito. A mancha volta.' }
    ]
  },
  {
    id: 'desmatamento', title: 'ERRO FATAL: DESMATAMENTO NA SERRA', season: 'any', riskArea: 'ambiente', minRisk: 26, who: 'caio',
    body: 'Um desmatamento ilegal foi flagrado na Serra. A área é de 200 hectares. O responsável é um empresário conhecido.\n\nA floresta demora décadas. A multa demora anos. A imprensa demora minutos.',
    opts: [
      { l: 'Embargar a área', e: { caixa: -0.1, apr: { serrana: 2 }, risk: { ambiente: -5 }, trust: { caio: 3 } }, r: 'A área é embargada. O desmatamento para. A floresta respira.' },
      { l: 'Multar o responsável', e: { caixa: 0.1, apr: { serrana: 1 }, risk: { ambiente: -3 } }, r: 'A multa sai. O responsável recorre. O desmatamento para.' },
      { l: 'Ignorar a denúncia', e: { esc: 3, risk: { ambiente: 6 } }, r: 'A denúncia é ignorada. O desmatamento cresce. A imprensa cobra.' }
    ]
  },
  {
    id: 'poluicao_ar', title: 'ERRO FATAL: AR IRRESPIRÁVEL', season: [1, 2], riskArea: 'ambiente', minRisk: 28, who: 'caio',
    body: 'A qualidade do ar na Baixada atingiu nível crítico. As escolas suspenderam aulas. Os hospitais lotaram.\n\nA indústria nega. O ar não. A população tosse.',
    opts: [
      { l: 'Fiscalizar as indústrias', e: { caixa: -0.15, apr: { baixada: 3 }, risk: { ambiente: -5 }, trust: { caio: 3 } }, r: 'A fiscalização sai. As indústrias reduzem. O ar melhora.' },
      { l: 'Decretar emergência', e: { caixa: -0.1, apr: { baixada: 2 }, risk: { ambiente: -2 } }, r: 'A emergência é decretada. A população é avisada. O ar continua.' },
      { l: 'Minimizar a poluição', e: { apr: { baixada: -3 }, esc: 3, risk: { ambiente: 6 } }, r: 'A poluição é minimizada. O ar piora. A população cobra.' }
    ]
  },
  {
    id: 'barragem', title: 'ERRO FATAL: BARRAGEM EM RISCO', season: [0, 3], riskArea: 'ambiente', minRisk: 30, who: 'caio',
    body: 'Uma barragem de rejeitos no Sul fluminense está em risco. A população a jusante está em alerta. A empresa nega.\n\nA barragem é um risco. A empresa é um problema. A população é a vítima.',
    opts: [
      { l: 'Evacuar a área', e: { caixa: -0.2, apr: { sul: 3 }, risk: { ambiente: -5 } }, r: 'A área é evacuada. A barragem resiste. A população respira.' },
      { l: 'Exigir laudo independente', e: { caixa: -0.1, apr: { sul: 1 }, risk: { ambiente: -3 } }, r: 'O laudo sai. A empresa é cobrada. A barragem espera.' },
      { l: 'Confiar na empresa', e: { apr: { sul: -4 }, esc: 4, risk: { ambiente: 7 } }, r: 'A empresa é confiada. A barragem cede. A tragédia acontece.' }
    ]
  },
  {
    id: 'queimada', title: 'ERRO FATAL: QUEIMADA NA MATA ATLÂNTICA', season: [2, 3], riskArea: 'ambiente', minRisk: 24, who: 'caio',
    body: 'Uma queimada atingiu 500 hectares de Mata Atlântica. O fogo avança. As chuvas não vêm.\n\nA floresta é um patrimônio. O fogo é uma notícia. O ar é um problema.',
    opts: [
      { l: 'Mobilizar bombeiros', e: { caixa: -0.2, apr: { serrana: 2, sul: 2 }, risk: { ambiente: -5 } }, r: 'Os bombeiros chegam. O fogo diminui. A floresta respira.' },
      { l: 'Pedir ajuda federal', e: { caixa: -0.1, bras: -1, apr: { sul: 1 }, risk: { ambiente: -3 } }, r: 'Brasília manda equipe. O fogo diminui. A floresta espera.' },
      { l: 'Aguardar a chuva', e: { apr: { sul: -3 }, risk: { ambiente: 6 } }, r: 'A chuva não vem. O fogo cresce. A floresta queima.' }
    ]
  }
];
