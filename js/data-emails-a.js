/* ============================================================
   POLITICS 27 — e-mails, parte A (T1 a T8 / 2027–2028)
   Formato compacto:
   { id, t, from, who, subj, body, opts:[{l, e, r}] }
   e = efeitos; r = resultado (string ou função do estado)
   ============================================================ */

const EMAILS_A = [
  {
    id: 'ti', t: 0, from: 'TI', who: 'Zé do Suporte', subj: 'Bem-vindo ao Politics 27',
    body: 'Excelência, seu login é gov97 e sua senha é 1234. Não anote.\n\nO servidor é um Pentium 166 e a licença do sistema expirou em 2003. Recomendamos não abrir anexos, especialmente os do próprio governo. Qualquer dúvida, ramal 1997 (não funciona).\n\nAtenciosamente,\nZé do Suporte\nCoordenação de Tecnologia',
    opts: [
      { l: 'Pedir um computador novo', e: { caixa: -0.1, alerj: -1 }, r: 'O pedido foi protocolado em três vias. A terceira via sumiu. A primeira também.' },
      { l: 'Agradecer e seguir', e: {}, r: 'Você agradece. O TI responde com um "de nada" automático. O sistema trava por três segundos, como se tivesse pensado.' }
    ]
  },
  {
    id: 'chuvas_2027', t: 0, from: 'Defesa Civil', who: 'Cel. Ricardo Braga', subj: 'Prevenção de encostas — decisão até sexta',
    att: ['chuvas_2027'],
    body: 'A previsão indica chuva acima da média na Serra. Temos um projeto de contenção pronto, parado desde 2019. Custa R$ 400 milhões.\n\nSe o verão vier forte e a obra não estiver feita, a conta será outra. E virá com juros.',
    opts: [
      { l: 'Liberar R$ 400 mi para contenção', e: { caixa: -0.4, apr: { serrana: 4 }, flags: { encostas: true }, trust: { braga: 6 } }, r: 'As obras começam. A Serra respira. O caixa, nem tanto.' },
      { l: 'Esperar o verão passar', e: { caixa: 0.1, apr: { serrana: -3 }, trust: { braga: -6 } }, r: 'O projeto volta para a gaveta. A gaveta já está cheia.' },
      { l: 'Buscar verba federal', e: { caixa: -0.1, bras: -2, apr: { serrana: 1 }, trust: { braga: -2 } }, r: 'Brasília promete analisar. A análise tem prazo: depois da chuva.' }
    ]
  },
  {
    id: 'carnaval_2027', t: 0, from: 'Turismo', who: 'Vera Lúcia', subj: 'Carnaval 2027 — patrocínio oficial',
    body: 'O Carnaval é a maior vitrine do estado, mas o patrocínio oficial custa R$ 300 milhões. A segurança precisa de reforço.\n\nOs empresários querem o governo na avenida. A Fazenda quer o governo em casa. O povo quer os dois.',
    opts: [
      { l: 'Patrocinar o Carnaval', e: { caixa: -0.3, apr: { capital: 4, lagos: 2 }, seg: -2 }, r: 'O governo aparece no desfile. A polícia aparece no posto.' },
      { l: 'Cortar o patrocínio', e: { caixa: 0.2, apr: { capital: -4, lagos: -2 } }, r: 'A Fazenda comemora. A cidade, não.' },
      { l: 'Aceitar patrocínio privado', e: { caixa: 0.1, apr: { capital: 2 }, alerj: 1, esc: 5 }, r: 'Um empresário cobre a conta. Em troca, pede um encontro. Você aceita o encontro.' }
    ]
  },

  {
    id: 'orcamento_2027', t: 1, from: 'ALERJ', who: 'Dep. Sérgio Vilela', subj: 'Orçamento 2027 — contagem de votos',
    body: 'O orçamento chega à ALERJ. Temos 39 votos, precisamos de 36. A base quer emendas; a oposição quer o seu pescoço.\n\nSe o orçamento não passar, o estado roda com duodécimos e o caixa aperta. A imprensa já está no corredor.',
    opts: [
      { l: 'Negociar com a base', e: { caixa: -0.2, alerj: 4, apr: { capital: -2 } }, r: 'As emendas passam. A base sorri. O contribuinte, nem.' },
      { l: 'Ir ao confronto', e: { caixa: 0.1, alerj: -4, apr: { capital: 3 } }, r: 'Você vence no discurso. Perde na contagem.' },
      { l: 'Aprovar com emendas', e: { caixa: -0.5, alerj: 6, apr: { baixada: 2 } }, r: 'O orçamento passa. A base cobra a conta em janeiro.' }
    ]
  },
  {
    id: 'propag_2027', t: 1, from: 'Brasília / Fazenda', who: 'Dr. Otávio Salles', subj: 'Propag — investimento em educação',
    body: 'As regras do Propag exigem investimento em educação. Cumprir custa R$ 600 milhões. Furar libera caixa agora e multa depois.\n\nBrasília está de olho. A multa também.',
    opts: [
      { l: 'Cumprir o Propag', e: { caixa: -0.6, bras: 8, apr: { leste: 3 }, chain: { propag: 1 }, flags: { educacao: true } }, r: 'Brasília anota. A educação agradece. O caixa chora.' },
      { l: 'Furar a regra', e: { caixa: 0.6, bras: -8, esc: 5 }, r: 'O caixa respira. A multa vem de bicicleta, mas vem.' },
      { l: 'Negociar prazo', e: { caixa: -0.2, bras: 3, alerj: 2, chain: { propag: 1 } }, r: 'Brasília aceita um prazo. O prazo é até a próxima revisão.' }
    ]
  },

  {
    id: 'greve_2027', t: 2, from: 'Sindicato dos Servidores', who: 'Marta Ribeiro', subj: 'Assembleia aprovou greve',
    body: 'Os servidores estão com salários congelados há seis anos. A assembleia aprovou greve. A categoria quer 15%; a Fazenda oferece 5%.\n\nO estado não pode ficar sem hospital, escola e trem. Mas o caixa também não pode ficar sem nada.',
    opts: [
      { l: 'Dar 15% de reajuste', e: { caixa: -0.45, apr: { capital: 2, baixada: 2, leste: 1 }, alerj: 4, trust: { marta: 7, otavio: -4 }, recurring: [{ id: 'folha_reajuste_2027', label: 'Reajuste dos servidores (2027)', monthly: -80, until: 15 }] }, r: 'A greve acaba. A folha cresce todo mês. A conta fica no orçamento.' },
      { l: 'Oferecer 5%', e: { caixa: -0.2, apr: { capital: -1, baixada: -1 }, alerj: 1, trust: { marta: -2 } }, r: 'A categoria aceita com ressalvas. As ressalvas viram nova assembleia.' },
      { l: 'Ignorar a assembleia', e: { apr: { capital: -3, baixada: -2 }, alerj: -4, trust: { marta: -8 } }, r: 'A greve cresce. O governo descobre que hospital sem servidor é só prédio.' }
    ]
  },
  {
    id: 'trens_2027', t: 2, from: 'Transportes', who: 'Eng. Mauro Tavares', subj: 'URGENTE — Ramal Saracuruna',
    att: ['trens_2027'],
    body: 'A concessionária alega prejuízo e ameaça cortar 40% das viagens do ramal Saracuruna em 30 dias.\n\nA Baixada perde o trem; o governo perde a Baixada. Temos três saídas. Nenhuma é barata.',
    opts: [
      { l: 'Socorrer a concessionária', e: { caixa: -0.4, apr: { baixada: 4, leste: 2, capital: -2 }, chain: { trens: 1 }, trust: { mauro: 4 }, recurring: [{ id: 'socorro_trens', label: 'Socorro à concessionária', monthly: -50, until: 9 }] }, r: 'O ramal continua com subsídio mensal até 2029. A concessionária agradece. A Fazenda, não.' },
      { l: 'Multar a concessionária', e: { caixa: 0.2, apr: { baixada: -3 }, alerj: 2, chain: { trens: 1 }, trust: { mauro: -3 } }, r: 'A multa sai. O trem também pode sair. A Justiça decide depois.' },
      { l: 'Estatizar o ramal', e: { caixa: -0.8, apr: { baixada: 6, leste: 4 }, bras: -4, chain: { trens: 2 }, trust: { mauro: 8, otavio: -3 }, recurring: [{ id: 'operacao_trens', label: 'Operação estadual dos trens', monthly: -120 }] }, r: 'O estado assume o ramal e o custeio mensal. Agora o prejuízo tem CPF.' }
    ]
  },

  {
    id: 'decimo_2027', t: 3, from: 'Fazenda', who: 'Dr. Otávio Salles', subj: '13º dos servidores — como pagar',
    body: 'O 13º dos servidores vence em dezembro. A conta é R$ 1,8 bilhão. O caixa tem R$ 4,8 bilhões, mas o ano fecha no vermelho.\n\nPagar em dia, parcelar ou pegar empréstimo? A imprensa já sabe da reunião.',
    opts: [
      { l: 'Pagar em dia', e: { caixa: -1.8, apr: { capital: 2, baixada: 2, leste: 1 }, alerj: 4 }, r: 'O funcionalismo recebe. O comércio agradece. O caixa fica de joelhos.' },
      { l: 'Parcelar o 13º', e: { caixa: -0.9, apr: { capital: -2, baixada: -1 }, alerj: -2, flags: { salarios_atrasados: true } }, r: 'Metade em dezembro, metade em janeiro. Janeiro vira março.' },
      { l: 'Pegar empréstimo', e: { caixa: 1.2, bras: -2, future: [{ t: 4, e: { caixa: -1.6 } }] }, r: 'O banco empresta. A dívida entra no próximo orçamento.' }
    ]
  },
  {
    id: 'reveillon_2027', t: 3, from: 'Turismo', who: 'Vera Lúcia', subj: 'Réveillon de Copacabana',
    body: 'O Réveillon de Copacabana é vitrine mundial. A festa oficial custa R$ 300 milhões. Os hotéis estão lotados; a segurança, no limite.\n\nA cidade quer fogos. A Fazenda quer silêncio.',
    opts: [
      { l: 'Fazer a festa oficial', e: { caixa: -0.3, apr: { capital: 3, lagos: 2 }, seg: -2 }, r: 'Fogos, palco e multidão. A polícia pede reforço.' },
      { l: 'Cancelar a festa', e: { caixa: 0.1, apr: { capital: -3, lagos: -2 } }, r: 'A cidade reclama. Os hotéis também.' },
      { l: 'Fechar parceria privada', e: { caixa: 0.1, apr: { capital: 2 }, alerj: 1, esc: 5 }, r: 'Um patrocinador cobre a festa. O contrato tem uma cláusula estranha.' }
    ]
  },

  {
    id: 'chuvas_2028', t: 4, from: 'Defesa Civil', who: 'Cel. Ricardo Braga', subj: 'ERRO: temporal na Serra',
    att: ['chuvas_2028'],
    body: 'O temporal chegou. Se as obras de contenção estiverem prontas, o estrago é menor. Se não, a Serra vai cobrar a conta.\n\nA Defesa Civil pede uma decisão em 15 minutos. O radar não espera.',
    opts: [
      { l: 'Mobilizar tudo', e: { caixa: -0.3, apr: { serrana: 3 }, seg: 2 }, r: 'A Defesa Civil trabalha dia e noite. O estrago é controlado.' },
      {
        l: 'Confiar nas obras', e: s => s.flags.encostas ? { apr: { serrana: 2 } } : { apr: { serrana: -6, baixada: -2 }, esc: 5 },
        r: s => s.flags.encostas ? 'As obras seguram. A Serra agradece. O prefeito manda flores.' : 'Não havia obras. O morro desceu sobre três ruas. A imagem corre o mundo.'
      },
      { l: 'Pedir ajuda federal', e: { caixa: -0.1, bras: -3, apr: { serrana: 1 } }, r: 'Brasília manda um ofício e uma equipe. A equipe chega depois da chuva.' }
    ]
  },
  {
    id: 'baixada_saneamento', t: 4, from: 'Ambiente', who: 'Dr. Caio Mendes', subj: 'Saneamento da Baixada — começar ou estudar',
    att: ['baixada_saneamento'],
    body: 'A Baixada tem 40% de esgoto a céu aberto. O plano de saneamento custa R$ 600 milhões e leva anos.\n\nA população cobra agora; a obra rende aprovação se você cumprir. O estudo rende foto. A foto não limpa esgoto.',
    opts: [
      { l: 'Iniciar a obra', e: { caixa: -0.4, apr: { baixada: 5, leste: 2 }, flags: { saneamento: true }, trust: { caio: 6 }, recurring: [{ id: 'obra_saneamento', label: 'Obras de saneamento na Baixada', monthly: -45, until: 13 }] }, r: 'As escavadeiras chegam. A Baixada acredita. A obra entra no orçamento mensal.' },
      { l: 'Encomendar mais um estudo', e: { caixa: -0.1, apr: { baixada: -2 }, trust: { caio: -5 } }, r: 'O estudo fica pronto. A obra, não.' },
      { l: 'Privatizar o serviço', e: { caixa: 0.4, alerj: 3, apr: { baixada: -4 }, esc: 5, trust: { caio: -4 } }, r: 'A concessão sai. A tarifa sobe. A população protesta.' }
    ]
  },

  {
    id: 'orcamento_2028', t: 5, from: 'ALERJ', who: 'Dep. Sérgio Vilela', subj: 'Orçamento 2028 — déficit na mesa',
    body: 'O orçamento de 2028 chega com déficit. A base quer mais emendas; a oposição quer seu cargo. O Propag aperta.\n\nA conta não fecha sozinha. E ninguém aqui é contador.',
    opts: [
      { l: 'Negociar com a base', e: { caixa: -0.3, alerj: 4, apr: { capital: -2 } }, r: 'A base aprova. O déficit fica para o próximo ano.' },
      { l: 'Cortar investimentos', e: { caixa: 0.4, apr: { capital: -2, baixada: -1, serrana: -1 }, alerj: 2 }, r: 'O caixa melhora. As obras param. A oposição sorri.' },
      { l: 'Distribuir emendas', e: { caixa: -0.6, alerj: 6, apr: { baixada: 2 } }, r: 'O orçamento passa. A base cobra caro.' }
    ]
  },
  {
    id: 'propag_2028', t: 5, from: 'Brasília / Fazenda', who: 'Dr. Otávio Salles', subj: 'Propag — primeira revisão',
    body: 'Primeira revisão do Propag. Brasília quer saber se a educação recebeu o dinheiro prometido. Se não, as regras endurecem.\n\nO prazo é sexta. O ofício tem 14 páginas e uma tabela que não abre.',
    opts: [
      { l: 'Cumprir o acordo', e: { caixa: -0.5, bras: 8, apr: { leste: 3 }, chain: { propag: 1 } }, r: 'Brasília aprova. O caixa sente.' },
      { l: 'Furar de novo', e: { caixa: 0.5, bras: -8, esc: 10, chain: { propag: 1 } }, r: 'O caixa respira. A multa vem.' },
      { l: 'Negociar um plano', e: { caixa: -0.2, bras: 3, chain: { propag: 1 } }, r: 'Brasília aceita um plano de recuperação. O plano é você quem paga.' }
    ]
  },

  {
    id: 'greve_2028', t: 6, from: 'Sindicato dos Servidores', who: 'Marta Ribeiro', subj: 'Nova assembleia — reajuste e carreira',
    body: 'A categoria voltou à assembleia. Desta vez, quer reajuste e plano de carreira. A Fazenda diz que não há espaço.\n\nO ano é eleitoral; a greve dói. A categoria sabe. A categoria sempre sabe.',
    opts: [
      { l: 'Conceder aumento', e: { caixa: -0.5, apr: { capital: 2, baixada: 2, leste: 1 }, alerj: 4, recurring: [{ id: 'folha_carreira_2028', label: 'Plano de carreira dos servidores', monthly: -70, until: 15 }] }, r: 'A greve acaba. A folha sobe mês a mês.' },
      { l: 'Negociar acordo parcial', e: { caixa: -0.3, alerj: 2, apr: { capital: -1 } }, r: 'Acordo parcial. A assembleia aprova com cara feia.' },
      { l: 'Ignorar', e: { apr: { capital: -3, baixada: -2 }, alerj: -4, flags: { greve: true } }, r: 'A greve se espalha. O governo fica isolado.' }
    ]
  },
  {
    id: 'acu_2028', t: 6, from: 'Porto do Açu', who: 'Nelson Peixoto', subj: 'Expansão do Açu — licenciamento',
    att: ['acu_2028'],
    body: 'O Porto do Açu quer expandir. O projeto gera 20 mil empregos e um terminal de minério. Ambientalistas alertam para o impacto na costa.\n\nO licenciamento está na sua mesa. O empresário já mandou um cafezinho.',
    opts: [
      { l: 'Apoiar a expansão', e: { caixa: -0.2, apr: { norte: 4 }, alerj: 3, chain: { acu: 1 }, flags: { acu_empregos: true }, trust: { nelson: 7, caio: -4 }, recurring: [{ id: 'acu_royalties', label: 'Royalties e taxas do Porto do Açu', monthly: 80, until: 14 }] }, r: 'O porto cresce. O emprego aparece e o porto começa a render receita mensal. A costa sente.' },
      { l: 'Condicionar o projeto', e: { caixa: -0.3, apr: { norte: 3, lagos: 2 }, chain: { acu: 1 }, trust: { nelson: -2, caio: 4 } }, r: 'O licenciamento sai com 47 condicionantes. O empresário reclama, mas assina.' },
      { l: 'Barrar o projeto', e: { apr: { norte: -4 }, alerj: -2, trust: { nelson: -8, caio: 3 } }, r: 'O projeto para. O emprego não vem. O empresário promete voltar.' }
    ]
  },

  {
    id: 'decimo_2028', t: 7, from: 'Fazenda', who: 'Dr. Otávio Salles', subj: '13º de 2028 — o caixa não fecha',
    body: 'O 13º de 2028 chega com o caixa mais apertado. A folha cresceu, a receita não.\n\nPagar, parcelar ou emprestar de novo? O banco já ligou duas vezes. A segunda foi para oferecer um café.',
    opts: [
      { l: 'Pagar em dia', e: { caixa: -1.8, apr: { capital: 2, baixada: 2, leste: 1 }, alerj: 4 }, r: 'O pagamento sai. O caixa fica no limite.' },
      { l: 'Parcelar', e: { caixa: -0.9, apr: { capital: -2, baixada: -1 }, alerj: -2, flags: { salarios_atrasados: true } }, r: 'O parcelamento vira rotina. A categoria promete greve.' },
      { l: 'Novo empréstimo', e: { caixa: 1.2, bras: -2, future: [{ t: 8, e: { caixa: -1.8 } }] }, r: 'O banco empresta. A dívida vira herança.' }
    ]
  },
  {
    id: 'cpi_milicia', t: 7, from: 'ALERJ', who: 'Dep. Sérgio Vilela', subj: 'CPI da milícia — como votar',
    body: 'A oposição quer uma CPI da milícia na Baixada. A base do governo tem gente envolvida.\n\nApoiar a CPI queima a base; abafar sobe o escândalo. O líder da oposição já está na TV. O seu líder está no banheiro.',
    opts: [
      { l: 'Apoiar a CPI', e: { caixa: -0.2, apr: { baixada: 5, capital: 2 }, alerj: -6 }, r: 'A CPI instala. A base racha. A Baixada aplaude.' },
      { l: 'Abafar a CPI', e: { apr: { baixada: -4 }, alerj: 6, esc: 15 }, r: 'A CPI morre no plenário. A milícia agradece. A PF anota.' },
      { l: 'Negociar uma comissão', e: { caixa: -0.3, alerj: 2, apr: { baixada: 2 }, esc: 5 }, r: 'A CPI vira comissão de estudos. Ninguém estuda nada.' }
    ]
  }
];
