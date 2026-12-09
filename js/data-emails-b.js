/* ============================================================
   POLITICS 27 — e-mails, parte B (T9 a T16 / 2029–2030)
   ============================================================ */

const EMAILS_B = [
  {
    id: 'chuvas_2029', t: 8, from: 'Defesa Civil', who: 'Cel. Ricardo Braga', subj: 'ERRO: temporal de 2029',
    att: ['chuvas_2028'],
    body: 'O temporal de 2029 chegou mais forte. A Serra e a Baixada estão em alerta.\n\nO que você fez em 2027 e 2028 vai aparecer agora. A chuva não lê relatório.',
    opts: [
      { l: 'Mobilizar tudo', e: { caixa: -0.4, apr: { serrana: 3, baixada: 1 }, seg: 2 }, r: 'A Defesa Civil trabalha. O estrago é menor. A população reza.' },
      {
        l: 'Confiar nas obras', e: s => (s.flags.encostas && s.flags.saneamento) ? { apr: { serrana: 3, baixada: 2 } } : { apr: { serrana: -5, baixada: -4 }, esc: 5 },
        r: s => (s.flags.encostas && s.flags.saneamento) ? 'As obras seguram. A Serra e a Baixada respiram. O investimento valeu.' : 'As obras não cobriram tudo. A água levou casas e a paciência.'
      },
      { l: 'Pedir ajuda federal', e: { caixa: -0.1, bras: -3, apr: { serrana: 1, baixada: 1 } }, r: 'Brasília manda equipe. A equipe pede mais verba.' }
    ]
  },
  {
    id: 'baia_2029', t: 8, from: 'Ambiente', who: 'Dr. Caio Mendes', subj: 'Baía de Guanabara — a promessa cobra',
    att: ['baia_2029'],
    body: 'A Baía de Guanabara recebe 90% do esgoto da região metropolitana. O projeto de despoluição está pronto. Custa R$ 1 bilhão e leva dois anos.\n\nA promessa é antiga; a cobrança é agora. A Baía não tem assessoria de imprensa.',
    opts: [
      { l: 'Obra completa', e: { caixa: -0.7, apr: { baixada: 6, leste: 5, capital: 3 }, chain: { baia: 1 }, flags: { baia_obra: true }, trust: { caio: 7 }, recurring: [{ id: 'despoluicao_baia', label: 'Despoluição da Baía', monthly: -65, until: 14 }] }, r: 'As obras começam com desembolso mensal. A Baía ainda é marrom, mas o projeto é real.' },
      { l: 'Fiscalizar e multar', e: { caixa: -0.3, apr: { baixada: 3, leste: 2 }, chain: { baia: 1 }, trust: { caio: 2 } }, r: 'A fiscalização multa quem polui. A Baía melhora devagar.' },
      { l: 'Abandonar o projeto', e: { apr: { baixada: -5, leste: -3 }, trust: { caio: -9 } }, r: 'O projeto volta para a gaveta. A Baía continua sendo o maior esgoto a céu aberto do estado.' }
    ]
  },
  {
    id: 'saude_2029', t: 8, from: 'Saúde', who: 'Dra. Beatriz Nunes', subj: 'Fila da saúde — programa ou mutirão',
    att: ['saude_2029'],
    body: 'A fila da saúde bateu recorde. São 180 mil pessoas esperando cirurgia, exame ou consulta. O programa permanente custa R$ 600 milhões; o mutirão custa a metade e dura um mês.\n\nA fila não tem assessoria de imprensa. Ela só aparece no jornal quando alguém morre esperando.',
    opts: [
      { l: 'Lançar o programa permanente', e: { caixa: -0.4, apr: { capital: 3, baixada: 3, leste: 2 }, flags: { saude_ok: true }, trust: { beatriz: 7 }, recurring: [{ id: 'programa_saude', label: 'Programa permanente de saúde', monthly: -60 }] }, r: 'O programa começa com custeio mensal. A fila anda. A conta aparece no fechamento.' },
      { l: 'Fazer um mutirão emergencial', e: { caixa: -0.3, apr: { capital: 2, baixada: 1 }, trust: { beatriz: -1 } }, r: 'O mutirão atende milhares. A fila volta em 30 dias.' },
      { l: 'Deixar a fila para depois', e: { apr: { capital: -3, baixada: -3 }, esc: 3, trust: { beatriz: -7 } }, r: 'A fila cresce. A oposição encontra o tema.' }
    ]
  },

  {
    id: 'vice_2029', t: 9, from: 'Vice-governadoria', who: 'Dr. Henrique Sales', subj: 'Pacto de governabilidade — o preço da base',
    att: ['vice_2029'],
    body: 'Henrique passou a manhã com os líderes da base. O acordo é simples: três secretarias para os aliados, orçamento aprovado até dezembro e nenhuma CPI antes da eleição.\n\nEle diz que é o preço da governabilidade. O preço tem nome, cargo e sigla. O Assessor já abriu uma planilha nova.',
    opts: [
      { l: 'Assinar o pacto', e: { alerj: 8, apr: { capital: -3, baixada: -1 }, esc: 5, trust: { henrique: 8, vilela: 6, assessor: -4 } }, r: 'A base assina. O governo fica mais largo e mais caro. Henrique sorri pela primeira vez em três meses.' },
      { l: 'Recusar e governar com a base atual', e: { alerj: -5, apr: { capital: 2 }, trust: { henrique: -9, vilela: -4 } }, r: 'Você recusa. A base promete lealdade. A base promete muita coisa.' },
      { l: 'Negociar apenas o orçamento', e: { caixa: -0.2, alerj: 4, trust: { henrique: 3, vilela: 2 } }, r: 'Henrique consegue metade. A outra metade fica para depois da eleição — ou para o próximo governo.' },
      { l: 'Entregar a articulação a Henrique', show: s => (s.trust.henrique || 0) >= 60, e: { alerj: 6, apr: { capital: -1 }, trust: { henrique: 10, vilela: 4 } }, r: 'Henrique assume a articulação. O Palácio ganha um vice que trabalha e um governador que dorme.' }
    ]
  },

  {
    id: 'orcamento_2029', t: 9, from: 'ALERJ', who: 'Dep. Sérgio Vilela', subj: 'Orçamento 2029 — royalties em queda',
    body: 'O orçamento de 2029 chega com o caixa pressionado pelos royalties e pelo 13º. A base quer emendas; a oposição quer seu cargo.\n\nO Propag cobra educação. A conta não fecha. A base diz que fecha. A base mente.',
    opts: [
      { l: 'Negociar com a base', e: { caixa: -0.3, alerj: 4, apr: { capital: -2 } }, r: 'A base aprova. O déficit fica para o próximo ano.' },
      { l: 'Cortar investimentos', e: { caixa: 0.4, apr: { capital: -2, baixada: -1, serrana: -1 }, alerj: 2 }, r: 'O caixa melhora. As obras param. A oposição sorri.' },
      { l: 'Distribuir emendas', e: { caixa: -0.6, alerj: 6, apr: { baixada: 2 } }, r: 'O orçamento passa. A base cobra caro.' }
    ]
  },
  {
    id: 'royalties_2029', t: 9, from: 'Fazenda', who: 'Dr. Otávio Salles', subj: 'Barril despencou — royalties em queda',
    body: 'O barril despencou. Os royalties do Norte caem R$ 600 milhões no próximo trimestre.\n\nO preço do petróleo não pergunta se você tem plano. O Norte pergunta. A imprensa também.',
    opts: [
      { l: 'Cortar gastos', e: { caixa: 0.6, apr: { norte: -3, capital: -1 }, alerj: -3 }, r: 'O caixa respira. As obras param. O Norte reclama.' },
      { l: 'Pegar empréstimo', e: { caixa: 1.0, bras: -3, future: [{ t: 10, e: { caixa: -1.4 } }] }, r: 'O banco empresta. A dívida cresce.' },
      { l: 'Atrasar salários', e: { caixa: 1.0, apr: { capital: -3, baixada: -3 }, alerj: -4, flags: { salarios_atrasados: true } }, r: 'Os servidores recebem depois. A greve vem antes.' }
    ]
  },
  {
    id: 'brasilia_2029', t: 9, from: 'Brasília', who: 'Ministério da Fazenda', subj: 'Pacote fiscal — apoio do estado',
    body: 'Brasília quer apoio para um pacote fiscal. Em troca, libera repasses. A base do governo federal está frágil; o seu apoio tem preço.\n\nO ministro ligou. O ministro não costuma ligar. Isso é bom ou muito ruim.',
    opts: [
      { l: 'Apoiar Brasília', e: { caixa: 0.5, bras: 6, apr: { capital: -3 }, alerj: -2 }, r: 'O repasse sai. O apoio sai. A oposição chama você de submisso.' },
      { l: 'Negociar apoio', e: { caixa: 0.2, bras: 3, alerj: 1 }, r: 'Você apoia com condições. Brasília aceita metade.' },
      { l: 'Romper com Brasília', e: { bras: -6, apr: { capital: 4, baixada: 2 } }, r: 'O discurso é soberano. O repasse, não.' }
    ]
  },

  {
    id: 'greve_2029', t: 10, from: 'Sindicato dos Servidores', who: 'Marta Ribeiro', subj: 'Assembleia permanente — o reajuste não veio',
    body: 'A categoria está em assembleia permanente. O reajuste prometido em 2028 não veio. A paciência acabou.\n\nO ano que vem é eleitoral. A categoria sabe. A categoria sempre sabe.',
    opts: [
      { l: 'Conceder reajuste', e: { caixa: -0.5, apr: { capital: 2, baixada: 2, leste: 1 }, alerj: 4, recurring: [{ id: 'folha_reajuste_2029', label: 'Reajuste dos servidores (2029)', monthly: -60 }] }, r: 'A greve acaba. A folha pesa todo mês.' },
      { l: 'Negociar', e: { caixa: -0.3, alerj: 2, apr: { capital: -1 } }, r: 'Acordo parcial. A assembleia aprova com cara feia.' },
      { l: 'Ignorar', e: { apr: { capital: -3, baixada: -2 }, alerj: -4, flags: { greve: true } }, r: 'A greve se espalha. O governo fica isolado.' }
    ]
  },
  {
    id: 'trens_2029', t: 10, from: 'Transportes', who: 'Eng. Mauro Tavares', subj: 'URGENTE — acidente no ramal',
    body: 'Um acidente no ramal deixa 40 feridos. A concessionária culpa a falta de investimento. A população culpa o governo.\n\nEstatizar, fazer PPP ou multar? O sindicato dos ferroviários já está na porta.',
    opts: [
      { l: 'Estatizar', e: { caixa: -0.8, apr: { baixada: 6, leste: 4 }, bras: -4, chain: { trens: 2 }, recurring: [{ id: 'operacao_trens', label: 'Operação estadual dos trens', monthly: -120 }] }, r: 'O estado assume a operação e o custo mensal. O ramal melhora. A conta também.' },
      { l: 'Fazer PPP', e: { caixa: -0.4, apr: { baixada: 4 }, alerj: 2, chain: { trens: 1 }, recurring: [{ id: 'ppp_trens', label: 'Contraprestação da PPP dos trens', monthly: -70 }] }, r: 'A PPP sai com contraprestação mensal. O contrato tem 300 páginas e uma cláusula de reajuste.' },
      { l: 'Multar', e: { caixa: 0.2, apr: { baixada: -4 }, alerj: 2 }, r: 'A multa sai. O trem continua ruim.' }
    ]
  },
  {
    id: 'escandalo_2029', t: 10, from: 'Gabinete', who: 'Empresário (nome na nota)', subj: 'Proposta de investimento — confidencial',
    att: ['escandalo_2029'],
    body: 'Um empresário oferece R$ 1 bilhão para "investir" em obras superfaturadas. O contrato tem uma cláusula de confidencialidade e outra de silêncio.\n\nO Assessor está olhando. Ele não pisca. Disquetes não piscam, mas ele está tentando.',
    opts: [
      { l: 'Aceitar o acordo', e: { caixa: 1.0, apr: { capital: 2, baixada: 2 }, esc: 20, trust: { assessor: -12, empresario: 15 } }, r: 'O dinheiro entra. O contrato some. O Assessor anota.' },
      { l: 'Recusar', e: { alerj: 2, bras: 2, trust: { assessor: 3, empresario: -6 } }, r: 'Você recusa. O empresário sorri e diz que vai voltar. Ele sempre volta.' },
      { l: 'Delatar o esquema', e: { bras: 5, esc: -10, alerj: -2, trust: { assessor: 10, empresario: -15, vidal: 5 } }, r: 'Você entrega o esquema. Brasília agradece. A base treme.' }
    ]
  },

  {
    id: 'pf_aviso', t: 10, cond: s => s.esc >= 35, from: 'Polícia Federal', who: 'Delegado Marcos Vidal', subj: 'Notificação — comparecimento à PF',
    body: 'A Superintendência da Polícia Federal solicita o comparecimento do governador para prestar esclarecimentos sobre contratos firmados em 2028 e 2029.\n\nO delegado Marcos Vidal assina a notificação. Ele não escreveu "comparecimento facultativo". Ele escreveu "notificação". A diferença cabe num advogado.',
    opts: [
      { l: 'Colaborar e entregar os documentos', e: { esc: -12, bras: 4, alerj: -3, trust: { vidal: 8, reis: 4 } }, r: 'Você entrega tudo. A PF anota. A base treme. O delegado, pela primeira vez, quase agradece.' },
      { l: 'Negar tudo e culpar os secretários', e: { esc: 8, apr: { capital: -2 }, trust: { vidal: -7, assessor: -5 } }, r: 'Você nega. A PF tem cópia. Os secretários têm advogado. O governo tem um problema novo.' },
      { l: 'Pedir sigilo e prazo', e: { caixa: -0.1, esc: 3, bras: -2, trust: { vidal: -3, reis: -2 } }, r: 'O pedido é protocolado. O sigilo dura até a primeira reportagem. A reportagem dura mais.' }
    ]
  },
  {
    id: 'decimo_2029', t: 11, from: 'Fazenda', who: 'Dr. Otávio Salles', subj: '13º de 2029 — o caixa no limite',
    body: 'O 13º de 2029 chega com o caixa no limite. A folha cresceu, a receita não.\n\nPagar, parcelar ou emprestar? O banco já ofereceu um café. O café veio com uma proposta de empréstimo.',
    opts: [
      { l: 'Pagar em dia', e: { caixa: -1.8, apr: { capital: 2, baixada: 2, leste: 1 }, alerj: 4 }, r: 'O pagamento sai. O caixa fica no limite.' },
      { l: 'Parcelar', e: { caixa: -0.9, apr: { capital: -2, baixada: -1 }, alerj: -2, flags: { salarios_atrasados: true } }, r: 'O parcelamento vira rotina. A categoria promete greve.' },
      { l: 'Empréstimo', e: { caixa: 1.2, bras: -2, future: [{ t: 12, e: { caixa: -1.8 } }] }, r: 'O banco empresta. A dívida vira herança.' }
    ]
  },
  {
    id: 'milicia_2029', t: 11, from: 'Segurança', who: 'Cel. Ricardo Braga', subj: 'Operação na Baixada — decisão de risco',
    att: ['milicia_2029'],
    body: 'A milícia controla três bairros da Baixada. A operação policial é a maior dos últimos anos. Pode haver mortes.\n\nA alternativa é inteligência, mais lenta e mais cara. A imprensa quer imagens. A Baixada quer paz.',
    opts: [
      { l: 'Operação policial', e: { caixa: -0.5, seg: 10, apr: { capital: -4, baixada: -2 }, esc: 5, trust: { braga: 5 } }, r: 'A operação vai ao ar. A polícia prende. A cidade assiste. A Justiça investiga.' },
      { l: 'Inteligência', e: { caixa: -0.7, seg: 4, apr: { baixada: 2, capital: 2 }, flags: { inteligencia: true }, trust: { braga: 3 } }, r: 'A investigação avança. Ninguém vê. O resultado vem depois.' },
      { l: 'Ignorar', e: { seg: -6, apr: { baixada: -4, capital: -2 }, trust: { braga: -8 } }, r: 'A milícia agradece. A segurança piora.' }
    ]
  },
  {
    id: 'campanha_2029', t: 11, from: 'Chefia de Gabinete', who: 'Dra. Vânia Porto', subj: 'Ano eleitoral — alianças',
    body: 'O ano eleitoral começa. A base quer cargos; a oposição quer seu cargo. O prefeito da Capital já lançou o nome dele. O seu também.\n\nAliança com o centro, base ideológica ou sozinho? O marketing quer as três.',
    opts: [
      { l: 'Aliança com o centro', e: { caixa: -0.2, alerj: 4, apr: { capital: 2 } }, r: 'O centro apoia. A base ideológica reclama.' },
      { l: 'Base ideológica', e: { alerj: 2, apr: { capital: -2, baixada: 1 } }, r: 'A militância aplaude. O centro se afasta.' },
      { l: 'Sozinho', e: { alerj: -3, apr: { capital: 3, baixada: 1 } }, r: 'Você aposta no próprio nome. A base aposta contra.' }
    ]
  },

  {
    id: 'chuvas_2030', t: 12, from: 'Defesa Civil', who: 'Cel. Ricardo Braga', subj: 'ERRO: último verão do mandato',
    body: 'O último verão do mandato. A chuva veio. A Serra e a Baixada estão em alerta.\n\nO que você fez em quatro anos vai aparecer agora. A chuva não lê relatório. A população lê.',
    opts: [
      { l: 'Mobilizar tudo', e: { caixa: -0.4, apr: { serrana: 3, baixada: 2 }, seg: 2 }, r: 'A Defesa Civil trabalha. O estrago é menor. A população reza.' },
      {
        l: 'Confiar nas obras', e: s => (s.flags.encostas && s.flags.saneamento) ? { apr: { serrana: 3, baixada: 3 } } : { apr: { serrana: -5, baixada: -5 }, esc: 5 },
        r: s => (s.flags.encostas && s.flags.saneamento) ? 'As obras seguram. A Serra e a Baixada respiram. O investimento valeu.' : 'As obras não cobriram tudo. A água levou casas e a paciência.'
      },
      { l: 'Pedir ajuda federal', e: { caixa: -0.1, bras: -3, apr: { serrana: 1, baixada: 1 } }, r: 'Brasília manda equipe. A equipe pede mais verba.' }
    ]
  },
  {
    id: 'aliancas_2030', t: 12, from: 'ALERJ', who: 'Dep. Sérgio Vilela', subj: 'Base aliada — ano eleitoral',
    body: 'A ALERJ está em ano eleitoral. A base quer cargos; a oposição quer seu cargo.\n\nDistribuir cargos, apresentar um programa ou ir ao confronto? O líder da base já reservou o restaurante.',
    opts: [
      { l: 'Distribuir cargos', e: { caixa: -0.3, alerj: 6, apr: { capital: -2 } }, r: 'A base se acomoda. O governo fica mais largo.' },
      { l: 'Apresentar programa', e: { alerj: 2, apr: { capital: 2, baixada: 1 } }, r: 'O programa é aplaudido. A base boceja.' },
      { l: 'Ir ao confronto', e: { alerj: -4, apr: { capital: 4, baixada: 2 } }, r: 'O discurso é forte. A base se retira.' }
    ]
  },
  {
    id: 'baia_2030', t: 12, from: 'Ambiente', who: 'Dr. Caio Mendes', subj: 'Baía — o prazo é este ano',
    body: 'O projeto da Baía está no prazo? Se sim, a obra pode virar o símbolo do mandato. Se não, a promessa vira piada.\n\nO prazo é este ano. A Baía não tem assessoria de imprensa, mas tem memória.',
    opts: [
      {
        l: 'Concluir a obra', e: s => s.chains.baia >= 1 ? { caixa: -0.6, apr: { baixada: 5, leste: 4, capital: 3 }, chain: { baia: 1 } } : { caixa: -1.0, apr: { baixada: 3, leste: 2 }, chain: { baia: 1 } },
        r: s => s.chains.baia >= 1 ? 'A obra avança. A Baía começa a dar sinais de vida.' : 'Você começa do zero. A Baía não perdoa atraso.'
      },
      { l: 'Fiscalizar', e: { caixa: -0.3, apr: { baixada: 2, leste: 1 }, chain: { baia: 1 } }, r: 'A fiscalização multa quem polui. A Baía melhora devagar.' },
      { l: 'Desistir', e: { apr: { baixada: -5, leste: -3 }, esc: 3 }, r: 'A promessa morre. A Baía continua.' }
    ]
  },

  {
    id: 'orcamento_2030', t: 13, from: 'ALERJ', who: 'Dep. Sérgio Vilela', subj: 'Orçamento 2030 — o último do mandato',
    body: 'O último orçamento do mandato. A base quer emendas; a oposição quer seu cargo. O ano é eleitoral. A conta é sua.\n\nO líder da base promete aprovar. O líder da base promete muita coisa.',
    opts: [
      { l: 'Negociar', e: { caixa: -0.3, alerj: 4, apr: { capital: -2 } }, r: 'A base aprova. O déficit fica para o próximo governo.' },
      { l: 'Cortar investimentos', e: { caixa: 0.4, apr: { capital: -2, baixada: -1, serrana: -1 }, alerj: 2 }, r: 'O caixa melhora. As obras param. A oposição sorri.' },
      { l: 'Emendas', e: { caixa: -0.6, alerj: 6, apr: { baixada: 2 } }, r: 'O orçamento passa. A base cobra caro.' }
    ]
  },
  {
    id: 'acu_2030', t: 13, from: 'Porto do Açu', who: 'Nelson Peixoto', subj: 'Terminal de minério — última chance',
    body: 'O Açu quer o terminal de minério. O projeto promete 20 mil empregos e um passivo ambiental de 30 anos.\n\nA decisão é sua. O empresário já reservou o helicóptero. O helicóptero tem o seu nome na porta.',
    opts: [
      { l: 'Expandir', e: { caixa: -0.5, apr: { norte: 5 }, alerj: 3, chain: { acu: 2 }, flags: { acu_empregos: true } }, r: 'O terminal sai. O emprego vem. O passivo também.' },
      { l: 'Condicionar', e: { caixa: -0.2, apr: { norte: 3, lagos: 2 }, chain: { acu: 1 } }, r: 'O projeto sai com compensações. O empresário reclama, mas assina.' },
      { l: 'Barrar', e: { apr: { norte: -4 }, alerj: -2 }, r: 'O projeto para. O emprego não vem.' }
    ]
  },
  {
    id: 'promotor_2030', t: 13, cond: s => s.esc >= 50, from: 'Ministério Público', who: 'Promotor Augusto Reis', subj: 'Procedimento investigatório — contrato 097',
    body: 'O Ministério Público abriu procedimento para apurar o contrato 097/2029. O promotor Augusto Reis pede a documentação completa e explicações por escrito.\n\nA pasta tem o seu nome. Ele diz que é coincidência. A coincidência tem 4 mil processos.',
    opts: [
      { l: 'Assinar acordo de leniência', e: { esc: -15, alerj: -4, bras: 3, trust: { reis: 7, vidal: 3 } }, r: 'O acordo sai. O MP reduz a multa. A base reduz o apoio. A conta reduz o caixa.' },
      { l: 'Contestar judicialmente', e: { caixa: -0.3, esc: 5, trust: { reis: -8 } }, r: 'O recurso é protocolado. O processo continua. O promotor manda um "boa sorte" por escrito.' },
      { l: 'Encerrar o contrato e devolver a verba', e: { caixa: -0.6, esc: -8, apr: { capital: 2 }, trust: { reis: 4, assessor: 4 } }, r: 'O contrato é encerrado. A verba volta. A imprensa chama de "gesto tardio". O MP chama de "prova de boa-fé".' }
    ]
  },
  {
    id: 'promessas_2030', t: 13, from: 'Chefia de Gabinete', who: 'Dra. Vânia Porto', subj: 'Campanha — a lista do que não foi feito',
    body: 'A campanha começa. O eleitor quer saber o que você cumpriu. A oposição já fez a lista do que você prometeu e não fez.\n\nA lista é maior. A oposição mandou imprimir em três cores.',
    opts: [
      { l: 'Investir na promessa principal', e: { caixa: -0.5, apr: { capital: 3, baixada: 2 }, flags: { campanha: true } }, r: 'Você coloca dinheiro na promessa. A propaganda agradece.' },
      { l: 'Fazer campanha', e: { caixa: -0.3, apr: { capital: 2, leste: 1 }, alerj: 1 }, r: 'Você faz campanha. O governo fica em segundo plano.' },
      { l: 'Não fazer nada', e: { apr: { capital: -3, baixada: -2 } }, r: 'O eleitor cobra. A oposição sorri.' }
    ]
  },

  {
    id: 'debate_2030', t: 14, from: 'Mídia', who: 'Vera Lúcia', subj: 'Debate final — amanhã, ao vivo',
    body: 'O debate final é amanhã. Você pode defender o legado, prometer o futuro ou atacar o adversário.\n\nCada escolha mexe com regiões diferentes. O adversário já decorou o seu nome. O seu plano, não.',
    opts: [
      { l: 'Defender o legado', e: { apr: { capital: 3, serrana: 2, norte: 1 }, alerj: -2, flags: { debate: 'legado' } }, r: 'Você fala em obras. O adversário fala em contas.', sp: 'debate' },
      { l: 'Prometer o futuro', e: { apr: { capital: 2, baixada: 2, leste: 1 }, alerj: 2, flags: { debate: 'futuro' } }, r: 'Você promete. O público anota.', sp: 'debate' },
      { l: 'Atacar o adversário', e: { apr: { capital: 1, baixada: 1 }, alerj: -3, esc: 2, flags: { debate: 'ataque' } }, r: 'O ataque rende meme. O eleitor cansado não gosta.', sp: 'debate' }
    ]
  },
  {
    id: 'greve_2030', t: 14, from: 'Sindicato dos Servidores', who: 'Marta Ribeiro', subj: 'Última greve do mandato',
    body: 'Última greve do mandato. A categoria quer reajuste antes da eleição. A Fazenda diz que não há dinheiro.\n\nO eleitor está de olho. A categoria também. A Fazenda, de férias.',
    opts: [
      { l: 'Acordo', e: { caixa: -0.6, apr: { capital: 2, baixada: 2, leste: 1 }, alerj: 3 }, r: 'O acordo sai. A categoria vota.' },
      { l: 'Ignorar', e: { apr: { capital: -4, baixada: -2 }, alerj: -3 }, r: 'A greve vai até a eleição.' }
    ]
  },

  {
    id: 'eleicao_2030', t: 15, from: 'Justiça Eleitoral', who: 'Assessor', subj: 'HOJE — eleição estadual',
    body: 'É hoje. As urnas abrem às 8h. O estado inteiro vota.\n\nVocê pode acompanhar a apuração ou desligar o computador. O Assessor já abriu o mapa. Ele está nervoso. Disquetes não suam, mas ele está tentando.',
    opts: [
      { l: 'Acompanhar a apuração', e: {}, r: 'Você respira fundo. O Assessor abre o mapa.', sp: 'election' },
      { l: 'Desligar...', e: {}, r: 'O Politics 27 pergunta se você quer salvar. Não há como.', sp: 'resign' }
    ]
  },
  {
    id: 'assessor_final', t: 15, from: 'Assessor', who: 'Assessor', subj: 'Chefe, chegamos até aqui',
    body: 'Chefe, chegamos até aqui. Não sei como. O servidor tá fritando, o ar-condicionado quebrou e o estagiário pediu demissão duas vezes.\n\nIndependente do resultado, foi um mandato. O Rio continua aí. E o próximo governo vai herdar a mesma planilha.',
    opts: [
      { l: 'Obrigado, Assessor', e: { apr: { capital: 1 } }, r: 'Ele pisca. É o mais perto de um abraço que um disquete consegue.' },
      { l: 'Você está demitido', e: { alerj: -1 }, r: 'Ele responde: "Não dá. Meu contrato é vitalício e o RH não existe desde 1998."' }
    ]
  }
];
