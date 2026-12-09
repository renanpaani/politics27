/* ============================================================
   POLITICS 27 — territórios (RJ, SP, BA, MT, RS, CE, MG e Brasil)
   Cada território define regiões, palácio, assembleia, jornal,
   adversário, 4 cadeias exclusivas, 10 promessas, 12 leitores,
   e-mails regionais, crises locais e eventos urgentes regionais.
   ============================================================ */

function makePromiseReviewsFromList(promises, whoMap = {}) {
  const out = {};
  promises.forEach(p => {
    const flagKey = p.flagKey;
    const chainKey = p.chainKey;
    const isSeg = p.id === 'seguranca' || p.id === 'economia';
    const priorEff = { caixa: -0.4, aprAll: 2, trust: { [whoMap[p.id] || 'vania']: 5 } };
    if (flagKey) priorEff.flags = { [flagKey]: true };
    if (chainKey) priorEff.chain = { [chainKey]: 1 };
    if (isSeg) priorEff.seg = 8;
    priorEff.recurring = [{ id: `rev_${p.id}`, label: `Prioridade: ${p.title}`, monthly: -45, until: 14 }];

    out[p.id] = {
      who: whoMap[p.id] || 'vania',
      pendingPrompt: `A cobrança popular sobre "${p.title}" subiu nas últimas semanas. Lideranças locais pedem entrega concreta antes do fim do mandato.`,
      donePrompt: `A meta "${p.title}" já entrou em execução. O secretariado pergunta como consolidar a entrega até a eleição.`,
      pendingOpts: [
        { l: 'Priorizar agora com verba mensal', e: priorEff, r: `Você destrava "${p.title}" com reforço mensal no orçamento.` },
        { l: 'Manter o cronograma combinado', e: { caixa: -0.15, aprAll: 1 }, r: 'O projeto segue em ritmo moderado, sem pressionar demais o caixa.' },
        { l: 'Adiar repasses para poupar caixa', e: { caixa: 0.2, aprAll: -2, risk: { contas: 2 } }, r: 'O Tesouro respira, mas a oposição explora o atraso na promessa.' }
      ],
      doneOpts: [
        { l: 'Ampliar o alcance regional', e: { caixa: -0.25, aprAll: 2 }, r: 'A entrega chega a mais municípios e reforça a vitrine do governo.' },
        { l: 'Manter a operação estável', e: { aprAll: 1 }, r: 'O programa segue operando dentro do orçamento.' },
        { l: 'Capitalizar a entrega na imprensa', e: { aprAll: 2, alerj: 2 }, r: 'O resultado ganha destaque nos jornais e fortalece a base.' }
      ]
    };
  });
  return out;
}

function buildTerritoryData({
  id, uf, name, capital, mainRegionKey, palace, assemblyName, assemblySeats,
  cityCouncilName, cityCouncilSeats, paperName, opponent, regions, chains,
  promises, readers, regionalEmails, regionalCrises, regionalEvents
}) {
  return {
    id, uf, name, capital, mainRegionKey, palace, assemblyName, assemblySeats,
    cityCouncilName, cityCouncilSeats, paperName, opponent, regions, chains,
    promises,
    promiseReviews: makePromiseReviewsFromList(promises),
    readers,
    regionalEmails,
    regionalCrises,
    regionalEvents
  };
}

const TERRITORIES = {
  rj: {
    id: 'rj',
    uf: 'RJ',
    name: 'Rio de Janeiro',
    capital: 'Rio de Janeiro',
    mainRegionKey: 'capital',
    palace: 'Palácio Guanabara',
    assemblyName: 'ALERJ',
    assemblySeats: 70,
    cityCouncilName: 'Câmara do Rio',
    cityCouncilSeats: 51,
    paperName: 'O GLOBO DO RIO',
    opponent: { name: 'Bruno Machado', role: 'Liderança da oposição no estado' },
    regions: REGIONS,
    chains: CHAINS,
    promises: PROMISES,
    promiseReviews: PROMISE_REVIEWS,
    readers: typeof READERS !== 'undefined' ? READERS : [],
    regionalEmails: typeof EMAILS !== 'undefined' ? EMAILS : [],
    regionalCrises: CRISES,
    regionalEvents: typeof URGENT_EVENTS !== 'undefined' ? URGENT_EVENTS : []
  },

  sp: buildTerritoryData({
    id: 'sp', uf: 'SP', name: 'São Paulo', capital: 'São Paulo', mainRegionKey: 'capital',
    palace: 'Palácio dos Bandeirantes', assemblyName: 'ALESP', assemblySeats: 94,
    cityCouncilName: 'Câmara de São Paulo', cityCouncilSeats: 55,
    paperName: 'FOLHA BANDEIRANTE',
    opponent: { name: 'Bruno Machado', role: 'Liderança da oposição no estado' },
    regions: {
      capital: { name: 'Grande São Paulo', short: 'Grande SP', weight: 46, pop: '21,6 mi', good: 'Serviços, finanças, metrô e indústria', bad: 'Trens lotados, segurança no Centro e enchentes', startApr: 41 },
      campinas: { name: 'Campinas / Macro', short: 'Campinas', weight: 18, pop: '8,2 mi', good: 'Tecnologia, universidades, agroindústria', bad: 'Pedágios caros e falta de água no verão', startApr: 46 },
      vale: { name: 'Vale do Paraíba', short: 'Vale', weight: 6, pop: '2,6 mi', good: 'Indústria aeroespacial e turismo', bad: 'Gargalos na Dutra e Tamoios', startApr: 45 },
      ribeirao: { name: 'Ribeirão / Rio Preto', short: 'Ribeirão', weight: 11, pop: '4,2 mi', good: 'Agronegócio, cana, tecnologia rural', bad: 'Seca, queimadas e rodovias regionais', startApr: 47 },
      oeste: { name: 'Oeste Paulista', short: 'Oeste', weight: 8, pop: '3,5 mi', good: 'Pecuária, ferrovias e energia', bad: 'Esvaziamento econômico e saúde regional', startApr: 45 },
      interior_sul: { name: 'Sorocaba / Itapetininga', short: 'Sorocaba', weight: 7, pop: '3,4 mi', good: 'Indústria automotiva e logística', bad: 'Crescimento sem transporte metropolitano', startApr: 44 },
      santos: { name: 'Litoral Sul / Santos', short: 'Santos', weight: 4, pop: '1,9 mi', good: 'Porto de Santos e turismo', bad: 'Acesso na serra, morros e segurança portuária', startApr: 43 }
    },
    chains: {
      metro_sp: { name: 'Expansão do Metrô', icon: 'train', stages: ['Projeto', 'Tuneladora', 'Estações', 'Entrega'], deadlines: [2, 6, 10, 14], desc: 'Novas linhas do Metrô e Trem Intercidades ligando Capital, ABC e Campinas.' },
      tiete: { name: 'Despoluição do Tietê', icon: 'water', stages: ['Coleta', 'Estações', 'Piscinões', 'Resultado'], deadlines: [4, 8, 12, 15], desc: 'Conter enchentes na Marginal e ampliar o saneamento da Bacia do Alto Tietê.' },
      centro_sp: { name: 'Centro e Segurança', icon: 'shield', stages: ['Diagnóstico', 'Cinturão', 'Moradia', 'Balanço'], deadlines: [3, 7, 11, 14], desc: 'Recuperar o Centro da Capital com policiamento, saúde e habitação.' },
      santos_porto: { name: 'Porto de Santos & Serra', icon: 'anchor', stages: ['Licença', 'Túnel', 'Expansão', 'Resultado'], deadlines: [5, 9, 13, 15], desc: 'Ligação seca Santos–Guarujá e ampliação logística sem paralisar a serra.' }
    },
    promises: [
      { id: 'metro', icon: 'train', title: 'Expandir Metrô e Trens', desc: 'Tirar do papel as linhas de metrô e o Trem Intercidades.', target: 'Cadeia do Metrô concluída', chainKey: 'metro_sp', check: s => (s.chains.metro_sp || 0) >= 2 },
      { id: 'tiete', icon: 'water', title: 'Combater Enchentes e Limpar o Tietê', desc: 'Entregar piscinões e coletores na Bacia do Alto Tietê.', target: 'Cadeia do Tietê concluída', chainKey: 'tiete', check: s => (s.chains.tiete || 0) >= 2 },
      { id: 'seguranca', icon: 'shield', title: 'Reduzir Crimes e Recuperar o Centro', desc: 'Baixar roubos na Capital e Grande SP sem perder a mão.', target: 'Segurança >= 60', check: s => s.seg >= 60 },
      { id: 'saude', icon: 'health', title: 'Zerar Fila da Saúde Regional', desc: 'Ampliar AMEs e cirurgias em todo o estado.', target: 'Programa de saúde ativo', flagKey: 'saude_ok', check: s => !!s.flags.saude_ok },
      { id: 'santos', icon: 'anchor', title: 'Destravar Túnel e Porto de Santos', desc: 'Expandir acessos portuários e geração de empregos no litoral.', target: 'Cadeia de Santos concluída', chainKey: 'santos_porto', check: s => (s.chains.santos_porto || 0) >= 2 },
      { id: 'merenda', icon: 'book', title: 'Escola Integral e Merenda', desc: 'Garantir ensino integral, material e merenda em dia na rede estadual.', target: 'Merenda e ensino garantidos', flagKey: 'merenda_ok', check: s => !!s.flags.merenda_ok },
      { id: 'passagem', icon: 'ticket', title: 'Congelar Tarifa de Metrô e CPTM', desc: 'Segurar a tarifa do transporte sobre trilhos com subsídio estadual.', target: 'Tarifa congelada', flagKey: 'passagem_ok', check: s => !!s.flags.passagem_ok },
      { id: 'pedagio', icon: 'pipe', title: 'Aliviar Pedágios e Vicinais', desc: 'Rever contratos de pedágio e recuperar estradas do interior.', target: 'Programa viário ativo', flagKey: 'encostas', check: s => !!s.flags.encostas },
      { id: 'saneamento', icon: 'water', title: 'Água Garantida no Interior', desc: 'Obras de reservação para evitar crise hídrica em Campinas e Ribeirão.', target: 'Plano hídrico iniciado', flagKey: 'saneamento', check: s => !!s.flags.saneamento },
      { id: 'credito', icon: 'coin', title: 'Crédito ao Pequeno Negócio', desc: 'Fundo estadual de giro e redução de ICMS para pequenas empresas.', target: 'Linha de crédito ativa', flagKey: 'credito_ok', check: s => !!s.flags.credito_ok }
    ],
    readers: [
      { id: 'sp01', name: 'Seu Osvaldo', neighborhood: 'Itaquera · Capital' },
      { id: 'sp02', name: 'Sandra Regina', neighborhood: 'Santo André · Grande SP' },
      { id: 'sp03', name: 'Marcelo Tadeu', neighborhood: 'Barão Geraldo · Campinas' },
      { id: 'sp04', name: 'Dona Aparecida', neighborhood: 'São José dos Campos · Vale' },
      { id: 'sp05', name: 'Renato Silveira', neighborhood: 'Ribeirão Preto · Norte' },
      { id: 'sp06', name: 'Patrícia Lopes', neighborhood: 'Presidente Prudente · Oeste' },
      { id: 'sp07', name: 'Edson Pereira', neighborhood: 'Sorocaba · Interior Sul' },
      { id: 'sp08', name: 'Camila Freitas', neighborhood: 'Gonzaga · Santos' },
      { id: 'sp09', name: 'Fábio Henrique', neighborhood: 'Capão Redondo · Capital' },
      { id: 'sp10', name: 'Luciana Prado', neighborhood: 'Osasco · Grande SP' },
      { id: 'sp11', name: 'Jorge Alvarenga', neighborhood: 'Pinheiros · Capital' },
      { id: 'sp12', name: 'Beatriz Monteiro', neighborhood: 'Guarujá · Baixada Santista' }
    ],
    regionalEmails: [
      {
        id: 'sp_metro_t2', t: 2, from: 'Transportes', who: 'Eng. Mauro Tavares', subj: 'Licitação do Metrô e Trem Intercidades',
        body: 'As propostas para o Trem Intercidades até Campinas e a expansão do Metrô chegaram à sua mesa. A obra custa R$ 1,1 bilhão em aportes iniciais e alivia os trilhos da Grande SP.',
        opts: [
          { l: 'Assinar pacote completo de trilhos', e: { caixa: -0.7, apr: { capital: 5, campinas: 4 }, chain: { metro_sp: 1 }, risk: { mobilidade: -6 }, recurring: [{ id: 'sp_metro_rec', label: 'Aporte estadual nos trilhos', monthly: -75, until: 14 }] }, r: 'Os canteiros abrem na Capital e em Campinas.' },
          { l: 'Priorizar só os gargalos da Grande SP', e: { caixa: -0.3, apr: { capital: 4 }, chain: { metro_sp: 1 }, risk: { mobilidade: -3 } }, r: 'O foco fica na região metropolitana.' },
          { l: 'Adiar por falta de espaço fiscal', e: { apr: { capital: -4, campinas: -2 }, risk: { mobilidade: 6 } }, r: 'O projeto volta para a gaveta.' }
        ]
      },
      {
        id: 'sp_tiete_t4', t: 4, from: 'Ambiente', who: 'Dr. Caio Mendes', subj: 'Enchentes na Marginal Tietê e ABC',
        body: 'As chuvas de verão voltaram a alagar a Marginal e cidades do ABC. Os piscinões e coletores da Bacia do Tietê exigem decisão imediata.',
        opts: [
          { l: 'Iniciar grandes piscinões e coletores', e: { caixa: -0.5, apr: { capital: 5 }, chain: { tiete: 1 }, flags: { saneamento: true }, risk: { saneamento: -6 } }, r: 'As obras de macrodrenagem arrancam.' },
          { l: 'Limpeza emergencial dos córregos', e: { caixa: -0.2, apr: { capital: 2 }, risk: { saneamento: -2 } }, r: 'A água escoa melhor, mas o problema volta no próximo verão.' },
          { l: 'Dividir a conta com prefeituras', e: { alerj: -2, apr: { capital: -3 }, risk: { saneamento: 5 } }, r: 'Os prefeitos reclamam em cadeia estadual.' }
        ]
      },
      {
        id: 'sp_santos_t6', t: 6, from: 'Logística', who: 'Nelson Peixoto', subj: 'Porto de Santos: túnel submerso e acessos',
        body: 'A fila de caminhões na chegada a Santos voltou a bater 18 km. O projeto do túnel Santos–Guarujá e a ampliação portuária aguardam assinatura estadual.',
        opts: [
          { l: 'Destravar túnel e expansão logística', e: { caixa: -0.4, apr: { santos: 5, capital: 2 }, alerj: 3, chain: { santos_porto: 1 }, recurring: [{ id: 'sp_porto_rec', label: 'Royalties e taxas portuárias', monthly: 60, until: 15 }] }, r: 'A obra começa com retorno mensal em arrecadação.' },
          { l: 'Exigir compensação ambiental reforçada', e: { caixa: -0.2, apr: { santos: 3 }, chain: { santos_porto: 1 }, risk: { ambiente: -3 } }, r: 'O projeto anda com salvaguardas na serra e no mangue.' },
          { l: 'Segurar o projeto por cautela fiscal', e: { apr: { santos: -4, campinas: -1 }, risk: { mobilidade: 4 } }, r: 'O setor exportador critica a demora.' }
        ]
      }
    ],
    regionalCrises: [
      { id: 'sp_crise_tiete', title: 'ERRO FATAL: ALAGAMENTO NA MARGINAL TIETÊ', season: [0, 3], riskArea: 'saneamento', minRisk: 24, who: 'braga', body: 'Temporal histórico transbordou o Tietê e paralisou a Capital e o ABC por 14 horas.', opts: [{ l: 'Força-tarefa de bombas e abrigos', e: { caixa: -0.35, apr: { capital: 3 }, risk: { saneamento: -6 } }, r: 'Equipes liberam as pistas antes da madrugada.' }, { l: 'Culpar prefeituras pela drenagem', e: { apr: { capital: -5 }, risk: { saneamento: 6 } }, r: 'O desgaste cai inteiro no Palácio.' }] },
      { id: 'sp_crise_seca', title: 'ERRO FATAL: RESERVATÓRIOS EM NÍVEL CRÍTICO', season: [1, 2], riskArea: 'ambiente', minRisk: 24, who: 'caio', body: 'Cantareira e reservatórios de Campinas caíram abaixo de 22%.', opts: [{ l: 'Obras de interligação e bônus de economia', e: { caixa: -0.3, apr: { capital: 2, campinas: 2 }, flags: { saneamento: true }, risk: { ambiente: -6 } }, r: 'O rodízio pesado é evitado.' }, { l: 'Decretar rodízio sem aviso', e: { apr: { capital: -4, campinas: -4 }, risk: { saneamento: 5 } }, r: 'Bairros ficam sem água e protestam.' }] }
    ],
    regionalEvents: [
      { id: 'sp_ev_icms_tech', kind: 'good', title: 'EVENTO URGENTE: POLO DE DATA CENTERS EM CAMPINAS', who: 'otavio', body: 'Grandes empresas de tecnologia anunciaram R$ 8 bilhões em investimentos entre Campinas e Vale do Paraíba.', opts: [{ l: 'Firmar protocolo de arrecadação e vagas', e: { caixa: 0.25, apr: { campinas: 4, vale: 3 }, flags: { credito_ok: true }, recurring: [{ id: 'sp_tech_rec', label: 'ICMS de tecnologia e serviços', monthly: 55, until: 15 }] }, r: 'A receita estadual ganha fluxo contínuo.' }, { l: 'Cobrar contrapartida em escolas técnicas', e: { caixa: 0.1, apr: { campinas: 3, capital: 2 }, flags: { merenda_ok: true } }, r: 'O investimento inclui formação de jovens.' }] },
      { id: 'sp_ev_greve_metro', kind: 'bad', title: 'EVENTO URGENTE: PARALISAÇÃO NAS LINHAS DO METRÔ', who: 'mauro', body: 'Metroviários paralisaram quatro linhas no pico da manhã cobrando reajuste e contratação.', opts: [{ l: 'Negociar acordo e liberar plano de ônibus', e: { caixa: -0.25, apr: { capital: 2 }, risk: { mobilidade: -3 } }, r: 'Os trens voltam a rodar antes do meio-dia.' }, { l: 'Acionar multa sindical e manter catracas', e: { apr: { capital: -4 }, risk: { mobilidade: 5 } }, r: 'O caos dura o dia inteiro.' }] }
    ]
  }),

  ba: buildTerritoryData({
    id: 'ba', uf: 'BA', name: 'Bahia', capital: 'Salvador', mainRegionKey: 'salvador',
    palace: 'Palácio de Ondina', assemblyName: 'ALBA', assemblySeats: 63,
    cityCouncilName: 'Câmara de Salvador', cityCouncilSeats: 43,
    paperName: 'CORREIO DA BAHIA 97',
    opponent: { name: 'Bruno Machado', role: 'Liderança da oposição na Bahia' },
    regions: {
      salvador: { name: 'Salvador e RMS', short: 'Salvador/RMS', weight: 34, pop: '4,0 mi', good: 'Turismo, serviços, polo de Camaçari', bad: 'Violência urbana, mobilidade e saneamento', startApr: 42 },
      sertao: { name: 'Nordeste Baiano / Feira', short: 'Nordeste/Feira', weight: 19, pop: '2,8 mi', good: 'Comércio forte, energia eólica e solar', bad: 'Seca cíclica e estradas', startApr: 44 },
      sul: { name: 'Sul e Extremo Sul', short: 'Sul Baiano', weight: 16, pop: '2,1 mi', good: 'Turismo litorâneo, cacau e celulose', bad: 'Rodovias e segurança no litoral', startApr: 45 },
      chapada: { name: 'Centro Baiano / Chapada', short: 'Centro/Chapada', weight: 15, pop: '2,4 mi', good: 'Vitória da Conquista, café e ecoturismo', bad: 'Abastecimento de água e saúde regional', startApr: 46 },
      oeste: { name: 'Oeste Baiano', short: 'Oeste', weight: 8, pop: '1,1 mi', good: 'Agronegócio forte em Barreiras e LEM', bad: 'Conflito hídrico e logística de escoamento', startApr: 46 },
      norte: { name: 'Vale do São Francisco', short: 'S. Francisco', weight: 8, pop: '1,3 mi', good: 'Fruticultura irrigada em Juazeiro', bad: 'Infraestrutura escolar e segurança', startApr: 45 }
    },
    chains: {
      ponte_itaparica: { name: 'Ponte Salvador–Itaparica', icon: 'anchor', stages: ['Estudo', 'Fundações', 'Vão Central', 'Entrega'], deadlines: [2, 6, 10, 14], desc: 'Atravessar a Baía de Todos os Santos ligando Salvador ao Recôncavo e Sul.' },
      seguranca_ba: { name: 'Pacto pela Segurança', icon: 'shield', stages: ['Inteligência', 'Base RMS', 'Interior', 'Resultado'], deadlines: [3, 7, 11, 14], desc: 'Conter avanço de facções na Capital, RMS e litoral sul.' },
      adutoras_sertao: { name: 'Adutoras do Sertão', icon: 'water', stages: ['Projeto', 'Captação', 'Rede', 'Água'], deadlines: [4, 8, 12, 15], desc: 'Levar água permanente a municípios do semiárido baiano.' },
      fiol_polo: { name: 'FIOL e Polo Industrial', icon: 'train', stages: ['Licença', 'Trilhos', 'Porto Sul', 'Operação'], deadlines: [5, 9, 13, 15], desc: 'Integrar o Oeste produtor ao litoral sul e reindustrializar Camaçari.' }
    },
    promises: [
      { id: 'ponte', icon: 'anchor', title: 'Tirar a Ponte Salvador–Itaparica do Papel', desc: 'Iniciar as obras da ponte sobre a Baía de Todos os Santos.', target: 'Cadeia da Ponte concluída', chainKey: 'ponte_itaparica', check: s => (s.chains.ponte_itaparica || 0) >= 2 },
      { id: 'seguranca', icon: 'shield', title: 'Reduzir a Violência na RMS e Interior', desc: 'Integrar inteligência policial e prevenção social.', target: 'Segurança >= 60', check: s => s.seg >= 60 },
      { id: 'adutoras', icon: 'water', title: 'Água no Sertão Sem Caminhão-Pipa', desc: 'Concluir adutoras e sistemas integrados no semiárido.', target: 'Cadeia das Adutoras concluída', chainKey: 'adutoras_sertao', check: s => (s.chains.adutoras_sertao || 0) >= 2 },
      { id: 'fiol', icon: 'train', title: 'Concluir FIOL e Reindustrializar Camaçari', desc: 'Gerar empregos industriais e logísticos no estado.', target: 'Cadeia FIOL concluída', chainKey: 'fiol_polo', check: s => (s.chains.fiol_polo || 0) >= 2 },
      { id: 'saude', icon: 'health', title: 'Policlínicas Regionais em Dia', desc: 'Desafogar hospitais de Salvador e do interior.', target: 'Programa de saúde ativo', flagKey: 'saude_ok', check: s => !!s.flags.saude_ok },
      { id: 'merenda', icon: 'book', title: 'Escolas em Tempo Integral e Merenda', desc: 'Fortalecer ensino médio e merenda da agricultura familiar.', target: 'Merenda garantida', flagKey: 'merenda_ok', check: s => !!s.flags.merenda_ok },
      { id: 'saneamento', icon: 'pipe', title: 'Sanear o Recôncavo e Periferias', desc: 'Expandir rede de esgoto na RMS e cidades médias.', target: 'Obras de saneamento ativas', flagKey: 'saneamento', check: s => !!s.flags.saneamento },
      { id: 'passagem', icon: 'ticket', title: 'Integrar Metrô, VLT e Ferry', desc: 'Subsidiar bilhete único metropolitano.', target: 'Tarifa integrada', flagKey: 'passagem_ok', check: s => !!s.flags.passagem_ok },
      { id: 'serra', icon: 'mountain', title: 'Conter Encostas de Salvador', desc: 'Obras de geomanta e contenção nas baixadas da Capital.', target: 'Encostas protegidas', flagKey: 'encostas', check: s => !!s.flags.encostas },
      { id: 'credito', icon: 'coin', title: 'Crédito para Agricultura e Pequenos Negócios', desc: 'Microcrédito produtivo em todos os territórios de identidade.', target: 'Crédito implementado', flagKey: 'credito_ok', check: s => !!s.flags.credito_ok }
    ],
    readers: [
      { id: 'ba01', name: 'Dona Edilene', neighborhood: 'Subúrbio Ferroviário · Salvador' },
      { id: 'ba02', name: 'Jailson Santos', neighborhood: 'Camaçari · Recôncavo' },
      { id: 'ba03', name: 'Cláudio Santana', neighborhood: 'Feira de Santana · Sertão' },
      { id: 'ba04', name: 'Marta Conceição', neighborhood: 'Ilhéus · Sul Baiano' },
      { id: 'ba05', name: 'Professor Evaldo', neighborhood: 'Vitória da Conquista · Chapada' },
      { id: 'ba06', name: 'Sérgio Teixeira', neighborhood: 'Barreiras · Oeste Baiano' },
      { id: 'ba07', name: 'Cícera Almeida', neighborhood: 'Juazeiro · Norte' },
      { id: 'ba08', name: 'Rodrigo Bastos', neighborhood: 'Brotas · Salvador' },
      { id: 'ba09', name: 'Valéria Nascimento', neighborhood: 'Cachoeira · Recôncavo' },
      { id: 'ba10', name: 'Tiago Marques', neighborhood: 'Porto Seguro · Sul Baiano' },
      { id: 'ba11', name: 'Lúcia Helena', neighborhood: 'Jacobina · Chapada' },
      { id: 'ba12', name: 'Raimundo Nonato', neighborhood: 'Senhor do Bonfim · Norte' }
    ],
    regionalEmails: [
      { id: 'ba_ponte_t2', t: 2, from: 'Infraestrutura', who: 'Eng. Mauro Tavares', subj: 'Ponte Salvador–Itaparica: aporte inicial', body: 'O consórcio pede definição do aporte estadual para iniciar as estacas na Baía de Todos os Santos.', opts: [{ l: 'Liberar aporte e iniciar canteiro', e: { caixa: -0.5, apr: { salvador: 5, sul: 2 }, chain: { ponte_itaparica: 1 }, recurring: [{ id: 'ba_ponte_rec', label: 'Aporte da Ponte Salvador–Itaparica', monthly: -55, until: 14 }] }, r: 'As balsas de sondagem entram na baía.' }, { l: 'Renegociar cronograma com o consórcio', e: { caixa: -0.15, apr: { salvador: 1 }, chain: { ponte_itaparica: 1 } }, r: 'O projeto avança em ritmo mais lento.' }, { l: 'Suspender a obra', e: { apr: { salvador: -4 } }, r: 'A oposição chama de promessa eterna.' }] },
      { id: 'ba_adutoras_t4', t: 4, from: 'Ambiente', who: 'Dr. Caio Mendes', subj: 'Estiagem aperta municípios do Sertão', body: 'Quarenta municípios decretaram emergência por falta de chuva. A rede de adutoras precisa de liberação.', opts: [{ l: 'Construir adutoras integradas', e: { caixa: -0.45, apr: { sertao: 5, norte: 3, chapada: 3 }, chain: { adutoras_sertao: 1 }, risk: { saneamento: -5 } }, r: 'As tubulações chegam ao semiárido.' }, { l: 'Ampliar operação carro-pipa', e: { caixa: -0.2, apr: { sertao: 2 } }, r: 'Alivia a sede hoje, mas o custo volta todo verão.' }, { l: 'Pedir socorro só a Brasília', e: { bras: -2, apr: { sertao: -3 } }, r: 'A seca não espera ofício.' }] }
    ],
    regionalCrises: [
      { id: 'ba_crise_seca', title: 'ERRO FATAL: SECA PROLONGADA NO SEMIÁRIDO', season: [2, 3], riskArea: 'saneamento', minRisk: 22, who: 'caio', body: 'Reservatórios do Sertão e Chapada secaram e ameaçam abastecimento urbano.', opts: [{ l: 'Pacote emergencial de poços e adutoras', e: { caixa: -0.35, apr: { sertao: 3, chapada: 2 }, risk: { saneamento: -5 } }, r: 'As comunidades recebem água.' }, { l: 'Racionar fornecimento regional', e: { apr: { sertao: -4, norte: -3 }, risk: { saneamento: 5 } }, r: 'Protestos fecham rodovias.' }] },
      { id: 'ba_crise_faccoes', title: 'ERRO FATAL: CONFRONTO DE FACÇÕES NA RMS', season: 'any', riskArea: 'seguranca', minRisk: 24, who: 'braga', body: 'Disputa territorial paralisou ônibus em bairros de Salvador e Camaçari.', opts: [{ l: 'Operação de inteligência e policiamento integrado', e: { caixa: -0.25, seg: 6, apr: { salvador: 3 }, risk: { seguranca: -6 } }, r: 'O transporte volta a circular com segurança.' }, { l: 'Minimizar o episódio na imprensa', e: { seg: -5, apr: { salvador: -5 }, risk: { seguranca: 6 } }, r: 'O comércio fecha mais cedo.' }] }
    ],
    regionalEvents: [
      { id: 'ba_ev_eolica', kind: 'good', title: 'EVENTO URGENTE: RECORDE DE ENERGIA EÓLICA E SOLAR', who: 'nelson', body: 'Novos parques no Sertão e Norte bateram recorde de geração e geraram receita de implantação.', opts: [{ l: 'Criar polo de fornecedores locais', e: { caixa: 0.2, apr: { sertao: 4, norte: 3 }, flags: { credito_ok: true }, recurring: [{ id: 'ba_energia_rec', label: 'Receita do polo renovável', monthly: 45, until: 15 }] }, r: 'O interior ganha emprego e arrecadação.' }, { l: 'Direcionar tributos ao caixa estadual', e: { caixa: 0.35, apr: { sertao: 2 } }, r: 'O Tesouro ganha fôlego imediato.' }] },
      { id: 'ba_ev_ferry', kind: 'bad', title: 'EVENTO URGENTE: PANE NA TRAVESSIA DO FERRY-BOAT', who: 'mauro', body: 'Duas embarcações quebraram no feriado e deixaram filas de cinco horas entre Salvador e Itaparica.', opts: [{ l: 'Intervir na operação e fretar lanchas', e: { caixa: -0.2, apr: { salvador: 2 }, risk: { mobilidade: -3 } }, r: 'A fila anda ainda na mesma noite.' }, { l: 'Aplicar multa contratual e aguardar reparo', e: { apr: { salvador: -3, sul: -2 }, risk: { mobilidade: 5 } }, r: 'Turistas reclamam nas redes.' }] }
    ]
  }),

  mt: buildTerritoryData({
    id: 'mt', uf: 'MT', name: 'Mato Grosso', capital: 'Cuiabá', mainRegionKey: 'cuiabana',
    palace: 'Palácio Paiaguás', assemblyName: 'ALMT', assemblySeats: 24,
    cityCouncilName: 'Câmara de Cuiabá', cityCouncilSeats: 27,
    paperName: 'GAZETA DO CERRADO',
    opponent: { name: 'Bruno Machado', role: 'Liderança da oposição no estado' },
    regions: {
      cuiabana: { name: 'Centro-Sul / Cuiabá', short: 'Cuiabá', weight: 34, pop: '1,3 mi', good: 'Serviços, administração, comércio e Pantanal', bad: 'Calor extremo, transporte, cheias e saúde pública', startApr: 41 },
      medio_norte: { name: 'Norte / Médio-Norte', short: 'Norte MT', weight: 26, pop: '1,1 mi', good: 'Maior produtor de soja, milho e algodão', bad: 'Escoamento na BR-163 e pressão ambiental', startApr: 47 },
      sul_mt: { name: 'Sudeste / Rondonópolis', short: 'Sudeste MT', weight: 19, pop: '0,7 mi', good: 'Terminal ferroviário e agroindústria', bad: 'Rodovias estaduais e segurança rural', startApr: 46 },
      oeste_mt: { name: 'Sudoeste / Tangará', short: 'Sudoeste', weight: 11, pop: '0,4 mi', good: 'Agropecuária diversificada e fronteira', bad: 'Estradas vicinais na chuva', startApr: 45 },
      araguaia: { name: 'Nordeste / Araguaia', short: 'Araguaia', weight: 10, pop: '0,35 mi', good: 'Nova fronteira agrícola e pecuária', bad: 'Falta de asfalto e energia rural', startApr: 43 }
    },
    chains: {
      ferrovia_mt: { name: 'Ferrovia Estadual', icon: 'train', stages: ['Traçado', 'Terraplenagem', 'Trilhos', 'Terminal'], deadlines: [2, 6, 10, 14], desc: 'Levar os trilhos de Rondonópolis até Cuiabá e Lucas do Rio Verde.' },
      logistica_163: { name: 'Asfalto & BR-163', icon: 'pipe', stages: ['Concessão', 'Duplicação', 'Ponte/Asfalto', 'Fluxo'], deadlines: [4, 8, 12, 15], desc: 'Duplicar corredores de escoamento e pavimentar o Araguaia.' },
      pantanal_fogo: { name: 'Pantanal & Queimadas', icon: 'water', stages: ['Monitoramento', 'Brigadas', 'Manejo', 'Preservação'], deadlines: [3, 7, 11, 14], desc: 'Combater incêndios na seca e evitar embargos comerciais.' },
      industrializa_mt: { name: 'Agroindústria & Crédito', icon: 'coin', stages: ['Incentivos', 'Plantas', 'Exportação', 'Resultado'], deadlines: [5, 9, 13, 15], desc: 'Processar grãos dentro do estado para gerar empregos urbanos.' }
    },
    promises: [
      { id: 'ferrovia', icon: 'train', title: 'Levar a Ferrovia ao Médio-Norte', desc: 'Expandir os trilhos estaduais ligando Sul, Cuiabá e Norte.', target: 'Cadeia da Ferrovia concluída', chainKey: 'ferrovia_mt', check: s => (s.chains.ferrovia_mt || 0) >= 2 },
      { id: 'asfalto', icon: 'pipe', title: 'Duplicar Corredores e Asfaltar o Araguaia', desc: 'Tirar a safra da lama e destravar a BR-163.', target: 'Cadeia Logística concluída', chainKey: 'logistica_163', check: s => (s.chains.logistica_163 || 0) >= 2 },
      { id: 'pantanal', icon: 'water', title: 'Proteger o Pantanal e Evitar Embargos', desc: 'Estruturar brigadas e monitoramento contra queimadas.', target: 'Cadeia do Pantanal concluída', chainKey: 'pantanal_fogo', check: s => (s.chains.pantanal_fogo || 0) >= 2 },
      { id: 'agroindustria', icon: 'coin', title: 'Industrializar o Agro em MT', desc: 'Atrair esmagadoras, etanol de milho e crédito local.', target: 'Cadeia Industrial concluída', chainKey: 'industrializa_mt', check: s => (s.chains.industrializa_mt || 0) >= 2 },
      { id: 'seguranca', icon: 'shield', title: 'Segurança nas Cidades e Fronteira', desc: 'Combater o tráfico na faixa de fronteira e roubos urbanos.', target: 'Segurança >= 60', check: s => s.seg >= 60 },
      { id: 'saude', icon: 'health', title: 'Hospitais Regionais no Interior', desc: 'Reduzir transferências para Cuiabá com hospitais regionais.', target: 'Saúde regional ativa', flagKey: 'saude_ok', check: s => !!s.flags.saude_ok },
      { id: 'merenda', icon: 'book', title: 'Escolas Climatizadas e Merenda', desc: 'Climatizar salas e manter merenda regular na rede estadual.', target: 'Programa escolar ativo', flagKey: 'merenda_ok', check: s => !!s.flags.merenda_ok },
      { id: 'saneamento', icon: 'pipe', title: 'Sanear a Baixada Cuiabana', desc: 'Resolver abastecimento de água e esgoto em Cuiabá e Várzea Grande.', target: 'Saneamento iniciado', flagKey: 'saneamento', check: s => !!s.flags.saneamento },
      { id: 'passagem', icon: 'ticket', title: 'Destravar o Transporte Metropolitano', desc: 'Subsidiar e concluir o corredor metropolitano da Capital.', target: 'Transporte subsidiado', flagKey: 'passagem_ok', check: s => !!s.flags.passagem_ok },
      { id: 'credito', icon: 'coin', title: 'Crédito ao Pequeno Produtor e Comércio', desc: 'Linha de crédito estadual para agricultura familiar e comércio.', target: 'Crédito ativo', flagKey: 'credito_ok', check: s => !!s.flags.credito_ok }
    ],
    readers: [
      { id: 'mt01', name: 'Seu Valmir', neighborhood: 'CPA · Cuiabá' },
      { id: 'mt02', name: 'Juliana Pivetta', neighborhood: 'Sinop · Médio-Norte' },
      { id: 'mt03', name: 'Marcos Antônio', neighborhood: 'Rondonópolis · Sul' },
      { id: 'mt04', name: 'Eliane Moraes', neighborhood: 'Tangará da Serra · Oeste' },
      { id: 'mt05', name: 'Dorival Rezende', neighborhood: 'Barra do Garças · Araguaia' },
      { id: 'mt06', name: 'Dona Benedita', neighborhood: 'Poconé · Pantanal' },
      { id: 'mt07', name: 'Gilberto Nunes', neighborhood: 'Juína · Noroeste' },
      { id: 'mt08', name: 'Carla Campos', neighborhood: 'Várzea Grande · Cuiabá' },
      { id: 'mt09', name: 'Henrique Bortoli', neighborhood: 'Sorriso · Médio-Norte' },
      { id: 'mt10', name: 'Roseli Ferreira', neighborhood: 'Cáceres · Pantanal' },
      { id: 'mt11', name: 'Paulo César', neighborhood: 'Lucas do Rio Verde · Médio-Norte' },
      { id: 'mt12', name: 'Tatiane Souza', neighborhood: 'Primavera do Leste · Sul' }
    ],
    regionalEmails: [
      { id: 'mt_ferrovia_t2', t: 2, from: 'Infraestrutura', who: 'Eng. Mauro Tavares', subj: 'Expansão da Ferrovia Estadual até Cuiabá e Norte', body: 'O projeto executivo dos trilhos precisa de contrapartida estadual em acessos e desapropriações.', opts: [{ l: 'Aprovar contrapartida completa', e: { caixa: -0.45, apr: { cuiabana: 3, medio_norte: 4, sul_mt: 3 }, chain: { ferrovia_mt: 1 }, risk: { mobilidade: -5 } }, r: 'As frentes de obra avançam pelo cerrado.' }, { l: 'Negociar etapa só até Cuiabá', e: { caixa: -0.2, apr: { cuiabana: 3 }, chain: { ferrovia_mt: 1 } }, r: 'O Médio-Norte cobra a extensão.' }, { l: 'Adiar investimento', e: { apr: { medio_norte: -3, sul_mt: -2 } }, r: 'A safra continua dependente só de caminhão.' }] },
      { id: 'mt_pantanal_t6', t: 6, from: 'Ambiente', who: 'Dr. Caio Mendes', subj: 'Seca severa acende alerta no Pantanal e Amazônia', body: 'Os focos de calor dobraram no Pantanal. Compradores europeus ameaçam embargar cargas se não houver ação rápida.', opts: [{ l: 'Mobilizar brigadas aéreas e rastreio', e: { caixa: -0.35, apr: { cuiabana: 3, medio_norte: 3 }, bras: 3, chain: { pantanal_fogo: 1 }, risk: { ambiente: -6 } }, r: 'Os focos recuam e o embargo é evitado.' }, { l: 'Apostar só em orientação rural', e: { apr: { cuiabana: -3, medio_norte: 1 }, bras: -3, risk: { ambiente: 5 } }, r: 'A fumaça chega a Cuiabá.' }] }
    ],
    regionalCrises: [
      { id: 'mt_crise_fogo', title: 'ERRO FATAL: FUMAÇA COBRE CUIABÁ E O PANTANAL', season: [2], riskArea: 'ambiente', minRisk: 22, who: 'caio', body: 'Incêndios fora de controle no Pantanal fecharam a Transpantaneira e pioraram a qualidade do ar na Capital.', opts: [{ l: 'Força-tarefa aérea e brigadistas', e: { caixa: -0.35, apr: { cuiabana: 3 }, risk: { ambiente: -6 } }, r: 'O fogo é contido antes de atingir áreas urbanas.' }, { l: 'Minimizar a crise climática', e: { apr: { cuiabana: -5 }, bras: -4, risk: { ambiente: 6 } }, r: 'Imagens internacionais geram pressão imediata.' }] },
      { id: 'mt_crise_atoleiro', title: 'ERRO FATAL: CARRETAS ATOLADAS NA SAFRA', season: [0], riskArea: 'mobilidade', minRisk: 22, who: 'mauro', body: 'Chuvas fortes abriram crateras em rodovias estaduais e travaram o escoamento de grãos.', opts: [{ l: 'Mutirão de recuperação emergencial', e: { caixa: -0.3, apr: { medio_norte: 3, araguaia: 3 }, risk: { mobilidade: -5 } }, r: 'Os caminhões voltam a rodar.' }, { l: 'Aguardar fim do período chuvoso', e: { apr: { medio_norte: -4, oeste_mt: -3 }, risk: { mobilidade: 5 } }, r: 'O prejuízo vira manchete nacional.' }] }
    ],
    regionalEvents: [
      { id: 'mt_ev_safra', kind: 'good', title: 'EVENTO URGENTE: SAFRA RECORDE PUXA EXPORTAÇÕES', who: 'otavio', body: 'A colheita superou todas as projeções e elevou o movimento dos terminais e a arrecadação estadual.', opts: [{ l: 'Criar fundo de infraestrutura viária', e: { caixa: 0.25, apr: { medio_norte: 3, sul_mt: 3, araguaia: 2 }, chain: { logistica_163: 1 }, recurring: [{ id: 'mt_agro_rec', label: 'Fundo de escoamento da safra', monthly: 50, until: 15 }] }, r: 'Parte da receita vira asfalto contínuo.' }, { l: 'Guardar no caixa estadual', e: { caixa: 0.4, risk: { contas: -4 } }, r: 'O caixa ganha reserva folgada.' }] },
      { id: 'mt_ev_embargo', kind: 'bad', title: 'EVENTO URGENTE: ALERTA DE EMBARGO A PRODUTOS DO NOROESTE', who: 'caio', body: 'Importadores suspenderam lotes por suspeita de desmatamento ilegal em área não regularizada.', opts: [{ l: 'Implantar selo ambiental de rastreabilidade', e: { caixa: -0.2, apr: { medio_norte: 2, oeste_mt: 1 }, risk: { ambiente: -4 } }, r: 'O rastreio destrava os contratos.' }, { l: 'Contestar politicamente sem fiscalizar', e: { bras: -3, apr: { medio_norte: -2, cuiabana: -2 }, risk: { ambiente: 5 } }, r: 'Os contratos continuam suspensos.' }] }
    ]
  }),

  rs: buildTerritoryData({
    id: 'rs', uf: 'RS', name: 'Rio Grande do Sul', capital: 'Porto Alegre', mainRegionKey: 'porto_alegre',
    palace: 'Palácio Piratini', assemblyName: 'ALRS', assemblySeats: 55,
    cityCouncilName: 'Câmara de Porto Alegre', cityCouncilSeats: 36,
    paperName: 'DIÁRIO DO PAMPA',
    opponent: { name: 'Bruno Machado', role: 'Liderança da oposição no estado' },
    regions: {
      porto_alegre: { name: 'Porto Alegre e Metro', short: 'Porto Alegre', weight: 42, pop: '4,3 mi', good: 'Serviços, indústria do Sinos e Litoral', bad: 'Diques, drenagem, cheias e trânsito', startApr: 40 },
      serra: { name: 'Nordeste / Serra Gaúcha', short: 'Serra', weight: 16, pop: '1,4 mi', good: 'Indústria, turismo, vinícolas', bad: 'Deslizamentos e rodovias na serra', startApr: 47 },
      planalto: { name: 'Noroeste / Planalto', short: 'Noroeste RS', weight: 17, pop: '1,8 mi', good: 'Grãos, cooperativas e Passo Fundo', bad: 'Estiagens no verão e pedágios', startApr: 46 },
      centro: { name: 'Centro Gaúcho', short: 'Centro', weight: 10, pop: '1,2 mi', good: 'UFSM, serviços, tabaco e arroz', bad: 'Pontes e rodovias regionais', startApr: 45 },
      fronteira: { name: 'Sudoeste / Fronteira', short: 'Fronteira', weight: 7, pop: '0,8 mi', good: 'Pecuária, arroz e fronteira', bad: 'Logística distante da Capital', startApr: 44 },
      sul_rs: { name: 'Sudeste / Rio Grande', short: 'Sul/Rio Grande', weight: 8, pop: '1,0 mi', good: 'Porto de Rio Grande e pecuária', bad: 'Estagnação econômica e diques', startApr: 43 }
    },
    chains: {
      diques_rs: { name: 'Diques e Resiliência', icon: 'water', stages: ['Projeto', 'Comportas', 'Elevação', 'Proteção'], deadlines: [2, 6, 10, 14], desc: 'Reconstruir diques, casas de bombas e barreiras contra cheias no Guaíba e Sinos.' },
      divida_rs: { name: 'Dívida com a União (RRF)', icon: 'doc', stages: ['Adesão', 'Revisão', 'Educação', 'Equilíbrio'], deadlines: [3, 7, 11, 14], desc: 'Negociar o teto da dívida estadual com Brasília sem travar investimentos.' },
      rodovias_rs: { name: 'Rodovias e Pontes', icon: 'mountain', stages: ['Emergência', 'Pontes', 'Concessão', 'Malha'], deadlines: [4, 8, 12, 15], desc: 'Recuperar pontes caídas e ligar a Serra e o Interior sem pedágio abusivo.' },
      porto_rg: { name: 'Porto de Rio Grande', icon: 'anchor', stages: ['Dragagem', 'Terminal', 'Ferrovia', 'Resultado'], deadlines: [5, 9, 13, 15], desc: 'Ampliar o calado do Porto de Rio Grande e reativar a indústria naval.' }
    },
    promises: [
      { id: 'diques', icon: 'water', title: 'Blindar Cidades com Novos Diques', desc: 'Entregar sistemas de proteção contra cheias no Guaíba e Sinos.', target: 'Cadeia dos Diques concluída', chainKey: 'diques_rs', check: s => (s.chains.diques_rs || 0) >= 2 },
      { id: 'divida', icon: 'doc', title: 'Equilibrar a Dívida com Brasília', desc: 'Renegociar a dívida estadual garantindo margem para investir.', target: 'Cadeia da Dívida concluída', chainKey: 'divida_rs', check: s => (s.chains.divida_rs || 0) >= 2 },
      { id: 'rodovias', icon: 'mountain', title: 'Reconstruir Pontes e Rodovias', desc: 'Entregar acessos seguros na Serra, Centro e Planalto.', target: 'Cadeia de Rodovias concluída', chainKey: 'rodovias_rs', check: s => (s.chains.rodovias_rs || 0) >= 2 },
      { id: 'porto', icon: 'anchor', title: 'Impulsionar o Porto de Rio Grande', desc: 'Gerar empregos e exportação pelo porto do Sul.', target: 'Cadeia do Porto concluída', chainKey: 'porto_rg', check: s => (s.chains.porto_rg || 0) >= 2 },
      { id: 'seguranca', icon: 'shield', title: 'Manter a Queda na Criminalidade', desc: 'Integrar Brigada Militar, Polícia Civil e cercamento eletrônico.', target: 'Segurança >= 60', check: s => s.seg >= 60 },
      { id: 'saude', icon: 'health', title: 'Reduzir Filas Hospitalares no Estado', desc: 'Reforçar hospitais filantrópicos e regionais.', target: 'Programa de saúde ativo', flagKey: 'saude_ok', check: s => !!s.flags.saude_ok },
      { id: 'merenda', icon: 'book', title: 'Recuperar Escolas e Piso do Magistério', desc: 'Reconstruir escolas atingidas e manter merenda e ensino.', target: 'Programa escolar ativo', flagKey: 'merenda_ok', check: s => !!s.flags.merenda_ok },
      { id: 'saneamento', icon: 'pipe', title: 'Drenagem Urbana e Saneamento', desc: 'Ampliar redes de esgoto e drenagem na Região Metropolitana.', target: 'Saneamento iniciado', flagKey: 'saneamento', check: s => !!s.flags.saneamento },
      { id: 'passagem', icon: 'ticket', title: 'Subsidiar Trensurb e Ônibus Metro', desc: 'Evitar tarifaço no transporte entre Capital e Sinos.', target: 'Tarifa segurada', flagKey: 'passagem_ok', check: s => !!s.flags.passagem_ok },
      { id: 'credito', icon: 'coin', title: 'Crédito para Microempresas e Agro Familiar', desc: 'Fundo de reconstrução e capital de giro com juro baixo.', target: 'Crédito implementado', flagKey: 'credito_ok', check: s => !!s.flags.credito_ok }
    ],
    readers: [
      { id: 'rs01', name: 'Seu Alcides', neighborhood: 'Sarandi · Porto Alegre' },
      { id: 'rs02', name: 'Marilene Becker', neighborhood: 'São Leopoldo · Vale dos Sinos' },
      { id: 'rs03', name: 'Giovani Rossato', neighborhood: 'Caxias do Sul · Serra' },
      { id: 'rs04', name: 'Lurdes Zanella', neighborhood: 'Passo Fundo · Planalto' },
      { id: 'rs05', name: 'Pedro Ivo', neighborhood: 'Santa Maria · Centro' },
      { id: 'rs06', name: 'Gislaine Dornelles', neighborhood: 'Uruguaiana · Fronteira' },
      { id: 'rs07', name: 'Clóvis Acosta', neighborhood: 'Pelotas · Sul' },
      { id: 'rs08', name: 'Renata Silveira', neighborhood: 'Tramandaí · Litoral' },
      { id: 'rs09', name: 'Henrique Hoffmann', neighborhood: 'Novo Hamburgo · Metro/Sinos' },
      { id: 'rs10', name: 'Vera Lemos', neighborhood: 'Menino Deus · Porto Alegre' },
      { id: 'rs11', name: 'Mateus Fagundes', neighborhood: 'Bagé · Campanha' },
      { id: 'rs12', name: 'Ana Paula Weber', neighborhood: 'Bento Gonçalves · Serra' }
    ],
    regionalEmails: [
      { id: 'rs_diques_t2', t: 2, from: 'Defesa Civil', who: 'Eng. Mauro Tavares', subj: 'Sistema de diques e casas de bombas', body: 'O laudo hidráulico pede elevação dos diques do Guaíba e do Vale dos Sinos antes do próximo ciclo de chuvas intensas.', opts: [{ l: 'Financiar pacote completo de diques', e: { caixa: -0.5, apr: { porto_alegre: 5 }, chain: { diques_rs: 1 }, flags: { encostas: true, saneamento: true }, risk: { saneamento: -6, encostas: -4 }, recurring: [{ id: 'rs_diques_rec', label: 'Manutenção de diques e bombas', monthly: -45, until: 14 }] }, r: 'Comportas e bombas entram em obra.' }, { l: 'Fazer apenas reparos de emergência', e: { caixa: -0.2, apr: { porto_alegre: 2 }, chain: { diques_rs: 1 } }, r: 'Segura a chuva leve, não a histórica.' }, { l: 'Esperar verba federal integral', e: { bras: -2, apr: { porto_alegre: -4 }, risk: { saneamento: 6 } }, r: 'A população cobra resposta local.' }] },
      { id: 'rs_divida_t5', t: 5, from: 'Fazenda', who: 'Dr. Otávio Salles', subj: 'Negociação da dívida com Brasília', body: 'O Tesouro Nacional abriu mesa para rever os juros da dívida gaúcha em troca de contrapartidas em educação e prevenção.', opts: [{ l: 'Fechar acordo com alívio de parcelas', e: { bras: 6, chain: { divida_rs: 1 }, risk: { contas: -5 }, recurring: [{ id: 'rs_divida_rec', label: 'Alívio da dívida com a União', monthly: 80, until: 15 }] }, r: 'O caixa ganha respiro mensal real.' }, { l: 'Exigir suspensão sem contrapartida', e: { bras: -5, apr: { porto_alegre: 2 }, alerj: 2 }, r: 'Discurso firme, mas a parcela continua vencendo.' }] }
    ],
    regionalCrises: [
      { id: 'rs_crise_cheia', title: 'ERRO FATAL: COTA DE INUNDAÇÃO NO GUAÍBA E SINOS', season: [1, 2], riskArea: 'saneamento', minRisk: 22, who: 'braga', body: 'Chuvas concentradas nas cabeceiras elevaram rios e pressionaram casas de bombas.', opts: [{ l: 'Acionar plano de contingência e comportas', e: { caixa: -0.3, apr: { porto_alegre: 4 }, risk: { saneamento: -6 } }, r: 'Os bairros ribeirinhos são protegidos a tempo.' }, { l: 'Aguardar recuo natural', e: { apr: { porto_alegre: -6 }, risk: { saneamento: 7 } }, r: 'A água invade regiões inteiras.' }] },
      { id: 'rs_crise_estiagem', title: 'ERRO FATAL: ESTIAGEM ATINGE SAFRA DE VERÃO', season: [0, 3], riskArea: 'ambiente', minRisk: 22, who: 'caio', body: 'Falta de chuva castigou soja e milho no Planalto e Fronteira Oeste.', opts: [{ l: 'Liberar crédito emergencial e reservação', e: { caixa: -0.25, apr: { planalto: 3, fronteira: 3 }, flags: { credito_ok: true }, risk: { ambiente: -4 } }, r: 'Os produtores seguram o prejuízo.' }, { l: 'Declarar apenas situação de alerta', e: { apr: { planalto: -4, fronteira: -3 }, risk: { contas: 4 } }, r: 'Cooperativas cobram apoio estadual.' }] }
    ],
    regionalEvents: [
      { id: 'rs_ev_vinho', kind: 'good', title: 'EVENTO URGENTE: RECORDE DE TURISMO E EXPORTAÇÃO NA SERRA E SUL', who: 'vera', body: 'Enoturismo na Serra e embarques em Rio Grande superaram a marca histórica da década.', opts: [{ l: 'Reinvestir parte em infraestrutura regional', e: { caixa: 0.25, apr: { serra: 4, sul_rs: 3 }, recurring: [{ id: 'rs_tur_rec', label: 'Receita turística e portuária', monthly: 45, until: 15 }] }, r: 'Economia gaúcha embala.' }, { l: 'Reforçar o caixa para o 13º', e: { caixa: 0.4, risk: { contas: -4 } }, r: 'Folha fica mais tranquila.' }] },
      { id: 'rs_ev_pedagio', kind: 'bad', title: 'EVENTO URGENTE: PROTESTO CONTRA PEDÁGIO NA SERRA E PLANALTO', who: 'mauro', body: 'Caminhoneiros e moradores fecharam praças de pedágio contra reajuste tarifário.', opts: [{ l: 'Negociar desconto e congelamento temporário', e: { caixa: -0.2, apr: { serra: 2, planalto: 2 }, alerj: 2 }, r: 'As cancelas abrem sem confronto.' }, { l: 'Manter o reajuste contratual', e: { apr: { serra: -4, planalto: -3 }, risk: { mobilidade: 5 } }, r: 'A revolta domina as rádios do interior.' }] }
    ]
  }),

  ce: buildTerritoryData({
    id: 'ce', uf: 'CE', name: 'Ceará', capital: 'Fortaleza', mainRegionKey: 'fortaleza',
    palace: 'Palácio da Abolição', assemblyName: 'ALECE', assemblySeats: 46,
    cityCouncilName: 'Câmara de Fortaleza', cityCouncilSeats: 43,
    paperName: 'DIÁRIO DO SOL',
    opponent: { name: 'Bruno Machado', role: 'Liderança da oposição no Ceará' },
    regions: {
      fortaleza: { name: 'Fortaleza e RMF', short: 'Fortaleza', weight: 42, pop: '4,1 mi', good: 'Turismo, Pecém, tecnologia e serviços', bad: 'Segurança nas periferias e transporte', startApr: 42 },
      cariri: { name: 'Cariri / Sul', short: 'Cariri', weight: 15, pop: '1,4 mi', good: 'Polo universitário, comércio e turismo religioso', bad: 'Seca e distância da Capital', startApr: 46 },
      sobral: { name: 'Noroeste / Sobral', short: 'Sobral', weight: 15, pop: '1,3 mi', good: 'Referência em educação pública e indústria', bad: 'Segurança regional e estradas', startApr: 48 },
      sertao_ce: { name: 'Sertões e Centro-Sul', short: 'Sertões', weight: 14, pop: '1,3 mi', good: 'Agropecuária resistente e energia solar', bad: 'Reservas hídricas e saúde especializada', startApr: 44 },
      litoral_leste: { name: 'Jaguaribe / Lit. Leste', short: 'Jaguaribe', weight: 7, pop: '0,6 mi', good: 'Turismo de praia e fruticultura irrigada', bad: 'Saneamento e erosão costeira', startApr: 45 },
      litoral_oeste: { name: 'Norte Cearense', short: 'Norte CE', weight: 7, pop: '0,7 mi', good: 'Eólicas e praias turísticas', bad: 'Acesso viário e segurança', startApr: 45 }
    },
    chains: {
      pecem_h2v: { name: 'Hub de Hidrogênio Verde (Pecém)', icon: 'anchor', stages: ['Memorando', 'Licença', 'Infraestrutura', 'Exportação'], deadlines: [2, 6, 10, 14], desc: 'Consolidar o Complexo do Pecém como polo mundial de energia limpa.' },
      cinturao_aguas: { name: 'Cinturão das Águas', icon: 'water', stages: ['Trecho 1', 'Reservatórios', 'Adutoras', 'Segurança Hídrica'], deadlines: [4, 8, 12, 15], desc: 'Integrar o São Francisco aos açudes cearenses contra a seca.' },
      seguranca_ce: { name: 'Cinturão de Segurança RMF', icon: 'shield', stages: ['Inteligência', 'Raio/Bases', 'Prevenção', 'Resultado'], deadlines: [3, 7, 11, 14], desc: 'Reduzir homicídios e disputas territoriais em Fortaleza e RMF.' },
      educacao_ce: { name: 'Educação 100% Integral', icon: 'book', stages: ['Escolas', 'Bolsas', 'Tecnologia', 'Resultado'], deadlines: [5, 9, 13, 15], desc: 'Expandir o modelo educacional de Sobral para todo o ensino médio.' }
    },
    promises: [
      { id: 'pecem', icon: 'anchor', title: 'Consolidar o Hub do Pecém', desc: 'Atrair plantas de energia limpa e empregos industriais.', target: 'Cadeia do Pecém concluída', chainKey: 'pecem_h2v', check: s => (s.chains.pecem_h2v || 0) >= 2 },
      { id: 'aguas', icon: 'water', title: 'Concluir o Cinturão das Águas', desc: 'Garantir água nos açudes e adutoras do Sertão e Cariri.', target: 'Cadeia das Águas concluída', chainKey: 'cinturao_aguas', check: s => (s.chains.cinturao_aguas || 0) >= 2 },
      { id: 'seguranca', icon: 'shield', title: 'Conter Facções em Fortaleza e RMF', desc: 'Integrar policiamento ostensivo, inteligência e juventude.', target: 'Segurança >= 60', check: s => s.seg >= 60 },
      { id: 'educacao', icon: 'book', title: 'Universalizar Tempo Integral e Merenda', desc: 'Levar o padrão de qualidade escolar para todo o Ceará.', target: 'Cadeia da Educação concluída', chainKey: 'educacao_ce', check: s => (s.chains.educacao_ce || 0) >= 2 },
      { id: 'saude', icon: 'health', title: 'Hospitais Regionais e Policlínicas', desc: 'Reduzir filas no Cariri, Sertão e Fortaleza.', target: 'Saúde estadual ativa', flagKey: 'saude_ok', check: s => !!s.flags.saude_ok },
      { id: 'saneamento', icon: 'pipe', title: 'Universalizar Esgoto no Litoral e RMF', desc: 'Proteger praias turísticas e periferias urbanas.', target: 'Saneamento iniciado', flagKey: 'saneamento', check: s => !!s.flags.saneamento },
      { id: 'passagem', icon: 'ticket', title: 'Metrô de Fortaleza e VLT do Cariri', desc: 'Avançar na Linha Leste e manter tarifa acessível.', target: 'Tarifa integrada', flagKey: 'passagem_ok', check: s => !!s.flags.passagem_ok },
      { id: 'merenda', icon: 'book', title: 'Merenda da Agricultura Familiar', desc: 'Compra direta do pequeno agricultor para a rede estadual.', target: 'Merenda garantida', flagKey: 'merenda_ok', check: s => !!s.flags.merenda_ok },
      { id: 'serra', icon: 'mountain', title: 'Drenagem nas Serras e Litoral', desc: 'Prevenir alagamentos e erosão costeira na quadra chuvosa.', target: 'Prevenção ativa', flagKey: 'encostas', check: s => !!s.flags.encostas },
      { id: 'credito', icon: 'coin', title: 'Microcrédito Ceará Credi', desc: 'Financiamento sem burocracia para autônomos e pequenos negócios.', target: 'Crédito ativo', flagKey: 'credito_ok', check: s => !!s.flags.credito_ok }
    ],
    readers: [
      { id: 'ce01', name: 'Dona Socorro', neighborhood: 'Messejana · Fortaleza' },
      { id: 'ce02', name: 'Antônio José', neighborhood: 'Caucaia · RMF/Pecém' },
      { id: 'ce03', name: 'Cícero Romão', neighborhood: 'Juazeiro do Norte · Cariri' },
      { id: 'ce04', name: 'Profa. Helena', neighborhood: 'Sobral · Norte' },
      { id: 'ce05', name: 'Chico Bento', neighborhood: 'Quixadá · Sertão Central' },
      { id: 'ce06', name: 'Mariana Costa', neighborhood: 'Aracati · Litoral Leste' },
      { id: 'ce07', name: 'Lucas Moreira', neighborhood: 'Jericoacoara · Litoral Oeste' },
      { id: 'ce08', name: 'Sílvia Régia', neighborhood: 'Aldeota · Fortaleza' },
      { id: 'ce09', name: 'Vagner Araújo', neighborhood: 'Maracanaú · RMF' },
      { id: 'ce10', name: 'Raimunda Nonata', neighborhood: 'Crato · Cariri' },
      { id: 'ce11', name: 'Tiago Bastos', neighborhood: 'Crateús · Sertão' },
      { id: 'ce12', name: 'Fernanda Dias', neighborhood: 'Itapipoca · Litoral Oeste' }
    ],
    regionalEmails: [
      { id: 'ce_pecem_t2', t: 2, from: 'Desenvolvimento', who: 'Nelson Peixoto', subj: 'Hub de Hidrogênio Verde no Pecém', body: 'Investidores internacionais pedem contrapartida estadual em transmissão elétrica e porto para assinar as primeiras plantas.', opts: [{ l: 'Assinar pacote de infraestrutura no Pecém', e: { caixa: -0.4, apr: { fortaleza: 4 }, chain: { pecem_h2v: 1 }, recurring: [{ id: 'ce_pecem_rec', label: 'Receita industrial do Pecém', monthly: 55, until: 15 }] }, r: 'O Pecém sai na frente da corrida energética.' }, { l: 'Exigir cota de empregos e cursos locais', e: { caixa: -0.2, apr: { fortaleza: 3, sobral: 2 }, chain: { pecem_h2v: 1 }, flags: { credito_ok: true } }, r: 'O acordo inclui formação técnica no estado.' }, { l: 'Adiar a decisão', e: { apr: { fortaleza: -3 } }, r: 'Concorrentes de outros estados comemoram.' }] },
      { id: 'ce_aguas_t4', t: 4, from: 'Recursos Hídricos', who: 'Dr. Caio Mendes', subj: 'Cinturão das Águas e nível do Castanhão', body: 'A quadra chuvosa ficou irregular no Sertão Central. As obras de ramais do Cinturão das Águas definem a segurança hídrica.', opts: [{ l: 'Acelerar ramais do Cinturão', e: { caixa: -0.4, apr: { sertao_ce: 4, cariri: 4, fortaleza: 2 }, chain: { cinturao_aguas: 1 }, flags: { saneamento: true }, risk: { saneamento: -5 } }, r: 'A água ganha caminho até o Castanhão.' }, { l: 'Fazer apenas manutenção dos açudes', e: { caixa: -0.15, apr: { sertao_ce: 1 } }, r: 'Alivia a curto prazo, mas não garante o próximo ciclo.' }] }
    ],
    regionalCrises: [
      { id: 'ce_crise_faccao', title: 'ERRO FATAL: ONDA DE ATAQUES NA RMF E CAPITAL', season: 'any', riskArea: 'seguranca', minRisk: 23, who: 'braga', body: 'Grupos criminosos tentaram intimidar o transporte e o comércio na Grande Fortaleza.', opts: [{ l: 'Reforço integrado com forças especiais', e: { caixa: -0.25, seg: 6, apr: { fortaleza: 4 }, risk: { seguranca: -6 } }, r: 'Os corredores de ônibus voltam ao normal.' }, { l: 'Reduzir patrulhamento ostensivo', e: { seg: -6, apr: { fortaleza: -5 }, risk: { seguranca: 7 } }, r: 'A sensação de insegurança dispara.' }] },
      { id: 'ce_crise_seca', title: 'ERRO FATAL: CASTANHÃO ABAIXO DA COTA DE SEGURANÇA', season: [2, 3], riskArea: 'saneamento', minRisk: 22, who: 'caio', body: 'O principal reservatório do estado recuou na estação seca e ameaça o abastecimento.', opts: [{ l: 'Ativar transposição e poços no Sertão', e: { caixa: -0.3, apr: { sertao_ce: 3, cariri: 2 }, risk: { saneamento: -5 } }, r: 'O bombeamento garante as torneiras.' }, { l: 'Decretar tarifa de contingência', e: { apr: { fortaleza: -3, sertao_ce: -3 }, risk: { saneamento: 5 } }, r: 'A conta sobe e a oposição critica.' }] }
    ],
    regionalEvents: [
      { id: 'ce_ev_ideb', kind: 'good', title: 'EVENTO URGENTE: CEARÁ LIDERA RANKING DE ALFABETIZAÇÃO', who: 'lucia', body: 'Novo levantamento nacional colocou municípios cearenses novamente no topo do país.', opts: [{ l: 'Ampliar bolsas e ensino integral', e: { caixa: -0.1, apr: { sobral: 4, fortaleza: 3, cariri: 3 }, flags: { merenda_ok: true }, chain: { educacao_ce: 1 } }, r: 'A marca educacional ganha novo impulso.' }, { l: 'Receber repasse de bônus federal', e: { caixa: 0.3, bras: 3, apr: { sobral: 3 } }, r: 'O bom desempenho traz recurso novo.' }] },
      { id: 'ce_ev_erosao', kind: 'bad', title: 'EVENTO URGENTE: RESSACA E EROSÃO NO LITORAL', who: 'caio', body: 'Marés altas atingiram barracas e estradas costeiras no Litoral Leste e Oeste.', opts: [{ l: 'Obra emergencial de contenção costeira', e: { caixa: -0.25, apr: { litoral_leste: 2, litoral_oeste: 2 }, risk: { ambiente: -3 } }, r: 'O turismo retoma o movimento antes do feriado.' }, { l: 'Aguardar estudo federal da costa', e: { apr: { litoral_leste: -4, litoral_oeste: -3 }, risk: { ambiente: 4 } }, r: 'Pousadas perdem reservas.' }] }
    ]
  }),

  mg: buildTerritoryData({
    id: 'mg', uf: 'MG', name: 'Minas Gerais', capital: 'Belo Horizonte', mainRegionKey: 'bh',
    palace: 'Palácio da Liberdade', assemblyName: 'ALMG', assemblySeats: 77,
    cityCouncilName: 'Câmara de BH', cityCouncilSeats: 41,
    paperName: 'ESTADO DE MINAS 97',
    opponent: { name: 'Bruno Machado', role: 'Liderança da oposição em Minas Gerais' },
    regions: {
      bh: { name: 'BH e RMBH', short: 'BH/RMBH', weight: 27, pop: '5,2 mi', good: 'Serviços, tecnologia e cultura', bad: 'Trânsito no Anel, metrô curto e chuvas', startApr: 41 },
      triangulo: { name: 'Triângulo Mineiro', short: 'Triângulo', weight: 14, pop: '2,5 mi', good: 'Agroindústria, logística e Uberlândia', bad: 'Rodovias saturadas e cobrança por autonomia', startApr: 46 },
      sul_mg: { name: 'Sul de Minas', short: 'Sul MG', weight: 16, pop: '2,9 mi', good: 'Café, laticínios e polo industrial', bad: 'Estradas estaduais e saúde regional', startApr: 46 },
      zona_mata: { name: 'Zona da Mata', short: 'Zona da Mata', weight: 12, pop: '2,3 mi', good: 'Juiz de Fora, universidades e comércio', bad: 'Encostas, chuvas e ferrovias paradas', startApr: 44 },
      vale_aco: { name: 'Vale do Aço / Rio Doce', short: 'Vale do Aço', weight: 12, pop: '2,1 mi', good: 'Siderurgia, celulose e mineração', bad: 'Passivo de barragens e BR-381', startApr: 42 },
      norte_mg: { name: 'Norte de Minas', short: 'Norte MG', weight: 11, pop: '1,7 mi', good: 'Energia solar e fruticultura', bad: 'Seca, saúde e renda baixa', startApr: 43 },
      jequitinhonha: { name: 'Jequitinhonha e Mucuri', short: 'Jequitinhonha', weight: 8, pop: '1,3 mi', good: 'Lítio, cultura e energia limpa', bad: 'Saneamento, estradas de terra e desigualdade', startApr: 42 }
    },
    chains: {
      propag_mg: { name: 'Dívida & Propag Minas', icon: 'doc', stages: ['Adesão', 'Ativos', '1ª Revisão', 'Equilíbrio'], deadlines: [2, 6, 10, 14], desc: 'Equilibrar a dívida bilionária com a União preservando estatais e folha.' },
      barragens_mg: { name: 'Barragens e Mineração', icon: 'mountain', stages: ['Fiscalização', 'Descomissionamento', 'Compensação', 'Segurança'], deadlines: [3, 7, 11, 14], desc: 'Zerar barragens de alto risco e usar compensação mineral no interior.' },
      rodovias_mg: { name: 'BR-381 e Anel Viário', icon: 'train', stages: ['Projeto', 'Lotes', 'Duplicação', 'Entrega'], deadlines: [4, 8, 12, 15], desc: 'Desafogar o Anel Rodoviário de BH e os corredores da Zona da Mata e Vale do Aço.' },
      norte_agua_mg: { name: 'Vale do Lítio & Norte', icon: 'coin', stages: ['Licença', 'Indústria', 'Água', 'Empregos'], deadlines: [5, 9, 13, 15], desc: 'Transformar investimentos no Norte e Jequitinhonha em água, escola e emprego.' }
    },
    promises: [
      { id: 'propag', icon: 'doc', title: 'Equacionar a Dívida no Propag', desc: 'Fechar acordo sustentável com Brasília sem asfixiar o estado.', target: 'Cadeia do Propag concluída', chainKey: 'propag_mg', check: s => (s.chains.propag_mg || 0) >= 2 },
      { id: 'barragens', icon: 'mountain', title: 'Descomissionar Barragens de Risco', desc: 'Garantir segurança ambiental e fiscalização mineral em MG.', target: 'Cadeia das Barragens concluída', chainKey: 'barragens_mg', check: s => (s.chains.barragens_mg || 0) >= 2 },
      { id: 'rodovias', icon: 'train', title: 'Destravar BR-381, Anel e Estradas', desc: 'Reduzir acidentes e ligar as regiões produtoras.', target: 'Cadeia Viária concluída', chainKey: 'rodovias_mg', check: s => (s.chains.rodovias_mg || 0) >= 2 },
      { id: 'litio', icon: 'coin', title: 'Gerar Empregos no Norte e Jequitinhonha', desc: 'Industrializar o Vale do Lítio com contrapartida social.', target: 'Cadeia do Norte/Lítio concluída', chainKey: 'norte_agua_mg', check: s => (s.chains.norte_agua_mg || 0) >= 2 },
      { id: 'seguranca', icon: 'shield', title: 'Segurança Integrada nas Divisas e RMBH', desc: 'Combater roubo de cargas e criminalidade urbana.', target: 'Segurança >= 60', check: s => s.seg >= 60 },
      { id: 'saude', icon: 'health', title: 'Concluir Hospitais Regionais Parados', desc: 'Colocar os hospitais do interior em funcionamento.', target: 'Programa de saúde ativo', flagKey: 'saude_ok', check: s => !!s.flags.saude_ok },
      { id: 'merenda', icon: 'book', title: 'Merenda e Escolas Estaduais em Dia', desc: 'Reestruturar escolas e pagar o piso do magistério.', target: 'Programa escolar ativo', flagKey: 'merenda_ok', check: s => !!s.flags.merenda_ok },
      { id: 'saneamento', icon: 'pipe', title: 'Água e Saneamento no Norte e Mucuri', desc: 'Reduzir o déficit de esgoto e água tratada.', target: 'Saneamento iniciado', flagKey: 'saneamento', check: s => !!s.flags.saneamento },
      { id: 'passagem', icon: 'ticket', title: 'Expandir Metrô de BH e Tarifa Justa', desc: 'Tirar a Linha 2 do papel e segurar tarifa metropolitana.', target: 'Mobilidade subsidiada', flagKey: 'passagem_ok', check: s => !!s.flags.passagem_ok },
      { id: 'credito', icon: 'coin', title: 'Crédito ao Café, Leite e Pequenas Empresas', desc: 'Linha de apoio ao produtor rural e comércio mineiro.', target: 'Crédito ativo', flagKey: 'credito_ok', check: s => !!s.flags.credito_ok }
    ],
    readers: [
      { id: 'mg01', name: 'Dona Conceição', neighborhood: 'Barreiro · Belo Horizonte' },
      { id: 'mg02', name: 'Gustavo Naves', neighborhood: 'Uberlândia · Triângulo' },
      { id: 'mg03', name: 'Sebastião Rezende', neighborhood: 'Varginha · Sul de Minas' },
      { id: 'mg04', name: 'Marina Dutra', neighborhood: 'Juiz de Fora · Zona da Mata' },
      { id: 'mg05', name: 'Geraldo Magela', neighborhood: 'Ipatinga · Vale do Aço' },
      { id: 'mg06', name: 'Valdete Cardoso', neighborhood: 'Montes Claros · Norte MG' },
      { id: 'mg07', name: 'João Batista', neighborhood: 'Teófilo Otoni · Jequitinhonha' },
      { id: 'mg08', name: 'Márcia Helena', neighborhood: 'Contagem · RMBH' },
      { id: 'mg09', name: 'Rafael Borges', neighborhood: 'Uberaba · Triângulo' },
      { id: 'mg10', name: 'Terezinha Alves', neighborhood: 'Ouro Preto · Central' },
      { id: 'mg11', name: 'Eduardo Paixão', neighborhood: 'Governador Valadares · Rio Doce' },
      { id: 'mg12', name: 'Lívia Mendes', neighborhood: 'Pouso Alegre · Sul de Minas' }
    ],
    regionalEmails: [
      { id: 'mg_propag_t2', t: 2, from: 'Fazenda', who: 'Dr. Otávio Salles', subj: 'Adesão de Minas ao Propag com Brasília', body: 'Brasília aceita reduzir os juros da dívida mineira se o estado investir parte em ensino técnico e saneamento.', opts: [{ l: 'Assinar adesão com meta de ensino e água', e: { caixa: -0.35, bras: 7, chain: { propag_mg: 1 }, flags: { merenda_ok: true }, risk: { contas: -5 }, recurring: [{ id: 'mg_propag_rec', label: 'Alívio de juros do Propag MG', monthly: 75, until: 15 }] }, r: 'O acordo alivia o caixa mensal e agrada Brasília.' }, { l: 'Negociar sem comprometer estatais', e: { bras: 2, alerj: 3, chain: { propag_mg: 1 } }, r: 'A ALMG aplaude a preservação das estatais.' }, { l: 'Adiar decisão fiscal', e: { bras: -4, risk: { contas: 5 } }, r: 'Os juros seguem correndo.' }] },
      { id: 'mg_barragens_t4', t: 4, from: 'Ambiente', who: 'Dr. Caio Mendes', subj: 'Alerta em três barragens de rejeitos', body: 'Relatórios apontam três estruturas em nível de atenção após chuvas fortes na região central e Vale do Aço.', opts: [{ l: 'Determinar descomissionamento e multa pesada', e: { caixa: -0.25, apr: { bh: 3, vale_aco: 4 }, chain: { barragens_mg: 1 }, flags: { encostas: true }, risk: { ambiente: -6 } }, r: 'Obras de segurança começam sob vigilância estadual.' }, { l: 'Aceitar prazo estendido das mineradoras', e: { caixa: 0.2, apr: { vale_aco: -4, bh: -2 }, esc: 5, risk: { ambiente: 6 } }, r: 'A imprensa reage duramente.' }] }
    ],
    regionalCrises: [
      { id: 'mg_crise_chuva', title: 'ERRO FATAL: TEMPORAL BLOQUEIA ANEL E ZONA DA MATA', season: [0], riskArea: 'encostas', minRisk: 22, who: 'braga', body: 'Chuvas de verão causaram deslizamentos em Juiz de Fora e alagaram acessos da RMBH.', opts: [{ l: 'Mobilizar Defesa Civil e liberar estradas', e: { caixa: -0.3, apr: { zona_mata: 3, bh: 2 }, risk: { encostas: -5 } }, r: 'As equipes abrem as pistas e atendem os bairros.' }, { l: 'Aguardar recursos federais', e: { apr: { zona_mata: -4, bh: -3 }, risk: { encostas: 6 } }, r: 'A demora gera cobrança forte.' }] },
      { id: 'mg_crise_barragem', title: 'ERRO FATAL: SIRENE DE BARRAGEM DISPARA NO VALE', season: 'any', riskArea: 'ambiente', minRisk: 24, who: 'caio', body: 'Sensor registrou movimentação anômala e famílias foram retiradas às pressas.', opts: [{ l: 'Interditar área e abrir auditoria independente', e: { caixa: -0.25, apr: { vale_aco: 3, bh: 2 }, risk: { ambiente: -6 } }, r: 'A prevenção evita tragédia e reforça controle.' }, { l: 'Divulgar nota tranquilizadora sem vistoria', e: { apr: { vale_aco: -5, bh: -3 }, esc: 6, risk: { ambiente: 7 } }, r: 'O MP estadual abre investigação imediata.' }] }
    ],
    regionalEvents: [
      { id: 'mg_ev_litio', kind: 'good', title: 'EVENTO URGENTE: INVESTIMENTO NO VALE DO LÍTIO', who: 'nelson', body: 'Consórcio industrial confirmou unidade de beneficiamento no Jequitinhonha com foco em exportação.', opts: [{ l: 'Exigir contrapartida em água e empregos locais', e: { caixa: 0.2, apr: { jequitinhonha: 5, norte_mg: 3 }, chain: { norte_agua_mg: 1 }, flags: { saneamento: true, credito_ok: true }, recurring: [{ id: 'mg_litio_rec', label: 'Royalties minerais do Vale do Lítio', monthly: 50, until: 15 }] }, r: 'O projeto gera receita e saneamento regional.' }, { l: 'Acelerar licença simplificada', e: { caixa: 0.35, apr: { jequitinhonha: 2 }, risk: { ambiente: 3 } }, r: 'O dinheiro entra rápido, mas ambientalistas cobram.' }] },
      { id: 'mg_ev_381', kind: 'bad', title: 'EVENTO URGENTE: ACIDENTE GRAVE FECHA A BR-381', who: 'mauro', body: 'Colisão na "rodovia da morte" paralisou o corredor entre BH e o Vale do Aço por 12 horas.', opts: [{ l: 'Assumir obra emergencial nos trechos críticos', e: { caixa: -0.3, apr: { vale_aco: 2, bh: 1 }, chain: { rodovias_mg: 1 }, risk: { mobilidade: -4 } }, r: 'O estado assume a dianteira na duplicação.' }, { l: 'Cobrar apenas o governo federal', e: { bras: -2, apr: { vale_aco: -3, bh: -2 }, risk: { mobilidade: 5 } }, r: 'Motoristas seguem cobrando solução.' }] }
    ]
  }),

  br: buildTerritoryData({
    id: 'br', uf: 'BR', name: 'Brasil', capital: 'Brasília', mainRegionKey: 'se_metro',
    palace: 'Palácio do Planalto', assemblyName: 'Congresso Nacional', assemblySeats: 513,
    cityCouncilName: 'Câmara Federal', cityCouncilSeats: 513,
    paperName: 'GAZETA DA REPÚBLICA',
    opponent: { name: 'Bruno Machado', role: 'Líder da Oposição Nacional' },
    regions: {
      se_metro: { name: 'Sudeste Metropolitano', short: 'SE Metro', weight: 24, pop: '45 mi', good: 'Serviços, finanças e grande eleitorado', bad: 'Violência urbana, transporte e custo de vida', startApr: 41 },
      se_interior: { name: 'Sudeste Interior', short: 'SE Interior', weight: 19, pop: '40 mi', good: 'Indústria, mineração e agronegócio', bad: 'Pedágios, chuvas e dívidas estaduais', startApr: 45 },
      ne_litoral: { name: 'Nordeste Litoral', short: 'NE Litoral', weight: 16, pop: '33 mi', good: 'Turismo, energia limpa e portos', bad: 'Segurança pública e emprego jovem', startApr: 46 },
      ne_interior: { name: 'Nordeste Interior', short: 'NE Sertão', weight: 11, pop: '22 mi', good: 'Agricultura irrigada e programas sociais', bad: 'Estiagens e saúde especializada', startApr: 47 },
      sul: { name: 'Região Sul', short: 'Sul', weight: 15, pop: '30 mi', good: 'Indústria, agro e cooperativas', bad: 'Eventos climáticos extremos e logística', startApr: 43 },
      centro_oeste: { name: 'Centro-Oeste', short: 'Centro-Oeste', weight: 7, pop: '16 mi', good: 'Agroexportação e Brasília', bad: 'Queimadas e corredores de carga', startApr: 44 },
      norte: { name: 'Norte / Amazônia', short: 'Amazônia', weight: 8, pop: '18 mi', good: 'Biodiversidade, Zona Franca e COP', bad: 'Fronteiras, desmatamento e infraestrutura', startApr: 43 }
    },
    chains: {
      reforma_trib: { name: 'Reforma Tributária e Fiscal', icon: 'doc', stages: ['Regulamentação', 'Alíquota', 'Transição', 'Estabilidade'], deadlines: [2, 6, 10, 14], desc: 'Unificar impostos sem provocar choque fiscal nem perder o Congresso.' },
      amazonia_cop: { name: 'Amazônia & Política Climática', icon: 'water', stages: ['Desmatamento Zero', 'Fundo Clima', 'Bioeconomia', 'Legado'], deadlines: [3, 7, 11, 14], desc: 'Frear o desmatamento ilegal e captar bilhões externos para transição verde.' },
      seguranca_br: { name: 'Sistema Único de Segurança', icon: 'shield', stages: ['Integração', 'Fronteiras', 'Inteligência', 'Resultado'], deadlines: [4, 8, 12, 15], desc: 'Combater facções interestaduais e lavagem de dinheiro nas fronteiras e portos.' },
      pac_ferrovias: { name: 'PAC & Ferrovias Nacionais', icon: 'train', stages: ['Concessões', 'Eixos', 'Integração', 'Entrega'], deadlines: [5, 9, 13, 15], desc: 'Integrar portos, ferrovias Norte–Sul/FIOL e energia pelo país.' }
    },
    promises: [
      { id: 'tributaria', icon: 'doc', title: 'Entregar a Reforma Tributária', desc: 'Simplificar impostos e estabilizar as contas públicas.', target: 'Reforma concluída', chainKey: 'reforma_trib', check: s => (s.chains.reforma_trib || 0) >= 2 },
      { id: 'amazonia', icon: 'water', title: 'Reduzir Desmatamento e Liderar Clima', desc: 'Proteger a Amazônia e destravar o Fundo Clima.', target: 'Cadeia Amazônica concluída', chainKey: 'amazonia_cop', check: s => (s.chains.amazonia_cop || 0) >= 2 },
      { id: 'seguranca', icon: 'shield', title: 'Integrar Segurança e Fronteiras', desc: 'Enfrentar o crime organizado em escala nacional.', target: 'Economia/Segurança >= 60', check: s => s.seg >= 60 },
      { id: 'pac', icon: 'train', title: 'Concluir Ferrovias e Obras do PAC', desc: 'Tirar corredores logísticos e rodovias do papel.', target: 'Cadeia do PAC concluída', chainKey: 'pac_ferrovias', check: s => (s.chains.pac_ferrovias || 0) >= 2 },
      { id: 'saude', icon: 'health', title: 'Mais Médicos e Fila Zero no SUS', desc: 'Reduzir espera por exames e especialistas em todo o país.', target: 'SUS fortalecido', flagKey: 'saude_ok', check: s => !!s.flags.saude_ok },
      { id: 'merenda', icon: 'book', title: 'Pé-de-Meia e Ensino Técnico Nacional', desc: 'Frear evasão no ensino médio com bolsas e merenda.', target: 'Programa educacional ativo', flagKey: 'merenda_ok', check: s => !!s.flags.merenda_ok },
      { id: 'saneamento', icon: 'pipe', title: 'Universalizar Água e Saneamento', desc: 'Obras de saneamento nas periferias e semiárido.', target: 'Saneamento nacional ativo', flagKey: 'saneamento', check: s => !!s.flags.saneamento },
      { id: 'passagem', icon: 'ticket', title: 'Passe Livre e Mobilidade Urbana', desc: 'Financiar corredores de transporte nas metrópoles.', target: 'Fundo de mobilidade ativo', flagKey: 'passagem_ok', check: s => !!s.flags.passagem_ok },
      { id: 'credito', icon: 'coin', title: 'Renegociar Dívidas e Crédito Popular', desc: 'Juros menores para microempresas e famílias.', target: 'Crédito nacional ativo', flagKey: 'credito_ok', check: s => !!s.flags.credito_ok },
      { id: 'moradia', icon: 'mountain', title: 'Habitação e Defesa Civil Climática', desc: 'Obras de prevenção a enchentes e moradia popular.', target: 'Plano habitacional ativo', flagKey: 'encostas', check: s => !!s.flags.encostas }
    ],
    readers: [
      { id: 'br01', name: 'Sandra Helena', neighborhood: 'Mooca · São Paulo/SE' },
      { id: 'br02', name: 'Seu Raimundo', neighborhood: 'Tijuca · Rio de Janeiro/SE' },
      { id: 'br03', name: 'Valdir Machado', neighborhood: 'Porto Alegre · Sul' },
      { id: 'br04', name: 'Cláudia Regina', neighborhood: 'Salvador · Nordeste Litoral' },
      { id: 'br05', name: 'Chico Severino', neighborhood: 'Petrolina · Nordeste Interior' },
      { id: 'br06', name: 'Guilherme Naves', neighborhood: 'Goiânia · Centro-Oeste' },
      { id: 'br07', name: 'Nazareth Silva', neighborhood: 'Belém · Amazônia' },
      { id: 'br08', name: 'Roberto Alves', neighborhood: 'Belo Horizonte · SE Interior' },
      { id: 'br09', name: 'Tatiana Gomes', neighborhood: 'Recife · Nordeste Litoral' },
      { id: 'br10', name: 'Marcos Bittencourt', neighborhood: 'Curitiba · Sul' },
      { id: 'br11', name: 'Aline Ferreira', neighborhood: 'Manaus · Amazônia' },
      { id: 'br12', name: 'Pedro Henrique', neighborhood: 'Brasília · Centro-Oeste' }
    ],
    regionalEmails: [],
    regionalCrises: [],
    regionalEvents: []
  })
};
