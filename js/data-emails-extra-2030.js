/* ============================================================
   POLITICS 27 — variantes extras de 2030 (T13 a T16)
   ============================================================ */

const EMAILS_EXTRA_2030 = [
  /* ---------- T12 · Chuva ---------- */
  { id: 't12_chuva_serra', t: 12, from: 'Defesa Civil', who: 'Cel. Ricardo Braga', subj: 'Serra: chuva de verão e 500 famílias',
    body: 'A chuva de verão chegou forte na Serra. A Defesa Civil mapeou 500 famílias em área de risco. O abrigo tem 180 vagas.\n\nA eleição está próxima. A chuva não espera o calendário.',
    opts: [
      { l: 'Abrir abrigos e remover famílias', e: { caixa: -0.15, apr: { serrana: 3 }, risk: { encostas: -5 }, trust: { braga: 4 } }, r: 'As famílias saem. A chuva vem. A Serra agradece.' },
      { l: 'Reforçar a contenção', e: { caixa: -0.25, apr: { serrana: 2 }, flags: { encostas: true }, risk: { encostas: -8 } }, r: 'A contenção chega. A chuva vem. A encosta segura.' },
      { l: 'Pedir calma à população', e: { apr: { serrana: -3 }, risk: { encostas: 6 } }, r: 'A população fica. A chuva vem. O morro desce.' }
    ] },
  { id: 't12_chuva_baixada', t: 12, from: 'Defesa Civil', who: 'Cel. Ricardo Braga', subj: 'Baixada: enchente e desabrigados',
    body: 'A enchente na Baixada deixou 2 mil desabrigados. A água já baixou em alguns pontos. A lama ficou.\n\nA eleição está próxima. A lama também.',
    opts: [
      { l: 'Mobilizar abrigos e ajuda', e: { caixa: -0.2, apr: { baixada: 4 }, risk: { saneamento: -4 }, trust: { braga: 3 } }, r: 'Os abrigos abrem. A ajuda chega. A Baixada respira.' },
      { l: 'Liberar auxílio emergencial', e: { caixa: -0.3, apr: { baixada: 5 }, risk: { contas: 2 } }, r: 'O auxílio sai. A Baixada agradece. O caixa sente.' },
      { l: 'Aguardar a água baixar', e: { apr: { baixada: -4 }, risk: { saneamento: 5 } }, r: 'A água baixa. A revolta não.' }
    ] },
  { id: 't12_chuva_lagos', t: 12, from: 'Defesa Civil', who: 'Cel. Ricardo Braga', subj: 'Lagos: ressaca e turismo prejudicado',
    body: 'Uma ressaca atingiu a Região dos Lagos. As praias estão fechadas. O turismo está prejudicado. A prefeitura pede ajuda.\n\nO verão é a economia da região. A ressaca é a notícia.',
    opts: [
      { l: 'Liberar verba emergencial', e: { caixa: -0.15, apr: { lagos: 4 }, risk: { saneamento: -2 } }, r: 'A verba chega. A orla é recuperada. O turista volta.' },
      { l: 'Enviar equipe de limpeza', e: { caixa: -0.05, apr: { lagos: 2 } }, r: 'A equipe limpa. A praia volta. O turista também.' },
      { l: 'Avisar que é problema municipal', e: { apr: { lagos: -3 }, alerj: -1 }, r: 'A prefeitura age sozinha. O turista vai para outro lugar.' }
    ] },
  { id: 't12_chuva_niteroi', t: 12, from: 'Defesa Civil', who: 'Cel. Ricardo Braga', subj: 'Niterói: deslizamento e famílias ilhadas',
    body: 'Um deslizamento isolou 40 famílias em Niterói. A estrada está bloqueada. O resgate precisa de helicóptero.\n\nA cidade está em choque. A eleição está próxima. A dor é real.',
    opts: [
      { l: 'Operação de resgate', e: { caixa: -0.2, apr: { leste: 4 }, seg: 1, trust: { braga: 4 } }, r: 'Os bombeiros trabalham. As famílias saem. A cidade reconhece.' },
      { l: 'Obras emergenciais', e: { caixa: -0.35, apr: { leste: 4 }, flags: { encostas: true }, risk: { encostas: -5 } }, r: 'As obras começam. A cidade respira. O morro espera.' },
      { l: 'Aguardar o relatório', e: { apr: { leste: -5 }, esc: 4, risk: { encostas: 4 } }, r: 'O relatório chega. A cidade já enterrou os mortos.' }
    ] },
  /* ---------- T12 · Alianças ---------- */
  { id: 't12_aliancas_partido', t: 12, from: 'Chefia de Gabinete', who: 'Dra. Vânia Porto', subj: 'Partido quer mais espaço na chapa',
    body: 'O partido quer mais espaço na chapa e no governo. A base está inquieta. A eleição está próxima.\n\nO espaço é limitado. A ambição não.',
    opts: [
      { l: 'Ceder espaço', e: { alerj: 3, apr: { capital: 1 }, esc: 2 }, r: 'O partido recebe. A base apoia. A imprensa cobra.' },
      { l: 'Negociar metade', e: { alerj: 1 }, r: 'A metade é cedida. O partido aceita. Por enquanto.' },
      { l: 'Recusar', e: { alerj: -2, apr: { capital: 1 } }, r: 'O espaço é negado. O partido reclama. A base sente.' }
    ] },
  { id: 't12_aliancas_prefeito', t: 12, from: 'Chefia de Gabinete', who: 'Dra. Vânia Porto', subj: 'Bruno Machado quer ser vice',
    body: 'Bruno Machado quer ser seu vice na reeleição. O adversário de ontem quer o cargo de amanhã.\n\nA aliança pode garantir a vitória. A aliança pode custar a alma.',
    opts: [
      { l: 'Aceitar Bruno como vice', e: { apr: { capital: 3 }, alerj: 2, esc: 2, trust: { bruno: 6 } }, r: 'Bruno é o vice. A Capital apoia. O eleitor desconfia.' },
      { l: 'Oferecer outro cargo', e: { apr: { capital: 1 }, alerj: 1 }, r: 'Bruno recebe um cargo. A Capital apoia. O eleitor não vê.' },
      { l: 'Recusar', e: { apr: { capital: -2 }, alerj: -1, trust: { bruno: -5 } }, r: 'Bruno é recusado. A Capital reclama. O eleitor assiste.' }
    ] },
  { id: 't12_aliancas_senado', t: 12, from: 'Brasília / Fazenda', who: 'Dr. Otávio Salles', subj: 'Senador quer apoiar a reeleição',
    body: 'Um senador influente quer apoiar sua reeleição em troca de emendas. O apoio é público. A conta é privada.\n\nO senador quer a foto. O governador quer o voto. O eleitor quer saber.',
    opts: [
      { l: 'Aceitar o apoio', e: { caixa: -0.2, bras: 3, alerj: 2, esc: 2 }, r: 'O apoio é aceito. O senador sorri. O eleitor desconfia.' },
      { l: 'Negociar emendas', e: { caixa: -0.1, bras: 2, alerj: 1 }, r: 'As emendas saem. O apoio é discreto. O senador sorri.' },
      { l: 'Recusar o apoio', e: { bras: -2, alerj: -1 }, r: 'O apoio é negado. O senador reclama. Brasília anota.' }
    ] },
  { id: 't12_aliancas_vice', t: 12, from: 'Chefia de Gabinete', who: 'Dra. Vânia Porto', subj: 'Vice-governador quer mais poder',
    body: 'O vice-governador Henrique Sales quer mais poder na campanha. Ele articula bem. Ele articula demais.\n\nO vice é um aliado. O vice é uma ameaça. O vice é as duas coisas.',
    opts: [
      { l: 'Dar mais espaço ao vice', e: { apr: { capital: 1, baixada: 1 }, alerj: 2, trust: { henrique: 5 } }, r: 'O vice recebe espaço. A campanha ganha. O governador perde.' },
      { l: 'Manter o vice perto', e: { alerj: 1, trust: { henrique: 2 } }, r: 'O vice fica perto. A campanha anda. O controle fica.' },
      { l: 'Afastar o vice', e: { alerj: -2, trust: { henrique: -5 } }, r: 'O vice é afastado. A campanha sente. O controle fica.' }
    ] },
  /* ---------- T12 · Baía ---------- */
  { id: 't12_baia_obra', t: 12, from: 'Ambiente', who: 'Dr. Caio Mendes', subj: 'Baía: obra de despoluição atrasada',
    body: 'A obra de despoluição da Baía está 40% concluída. O prazo era 2030. A promessa era sua.\n\nA obra precisa de mais R$ 500 milhões. O prazo precisa de mais dois anos. O eleitor precisa de uma resposta.',
    opts: [
      { l: 'Acelerar a obra', e: { caixa: -0.5, apr: { capital: 3, baixada: 3, leste: 2 }, chain: { baia: 1 }, risk: { ambiente: -5 }, trust: { caio: 5 } }, r: 'A obra acelera. A Baía respira. A promessa avança.' },
      { l: 'Entregar o que dá', e: { caixa: -0.2, apr: { capital: 2, baixada: 2 }, chain: { baia: 1 }, risk: { ambiente: -2 } }, r: 'A obra entrega o que dá. A promessa fica pela metade.' },
      { l: 'Adiar a obra', e: { apr: { capital: -2, baixada: -2 }, risk: { ambiente: 4 } }, r: 'A obra é adiada. A promessa fica. A Baía não.' }
    ] },
  { id: 't12_baia_peixe', t: 12, from: 'Ambiente', who: 'Dr. Caio Mendes', subj: 'Peixe volta à Baía: bom ou ruim?',
    body: 'Pescadores relatam o retorno de peixes à Baía. O sinal é bom. A fiscalização é pouca. A poluição continua.\n\nO peixe é um símbolo. A poluição é um fato. O símbolo vende.',
    opts: [
      { l: 'Investir na fiscalização', e: { caixa: -0.15, apr: { baixada: 2, leste: 2 }, chain: { baia: 1 }, risk: { ambiente: -4 }, trust: { caio: 3 } }, r: 'A fiscalização sai. O peixe fica. A Baía respira.' },
      { l: 'Fazer campanha com o peixe', e: { apr: { baixada: 3, leste: 2 }, alerj: -1, esc: 2 }, r: 'A campanha usa o peixe. O eleitor gosta. O peixe não opina.' },
      { l: 'Ignorar o retorno', e: { apr: { baixada: -1 }, risk: { ambiente: 3 } }, r: 'O retorno é ignorado. A poluição continua. A Baía não.' }
    ] },
  { id: 't12_baia_empresa', t: 12, from: 'Ambiente', who: 'Dr. Caio Mendes', subj: 'Empresa quer indenizar a Baía',
    body: 'Uma empresa quer indenizar a Baía por danos ambientais. A indenização é de R$ 300 milhões. O MP quer o dinheiro em obra.\n\nO dinheiro pode salvar a Baía. O dinheiro pode salvar o caixa. A escolha é sua.',
    opts: [
      { l: 'Investir na Baía', e: { caixa: -0.3, apr: { baixada: 3, leste: 2 }, chain: { baia: 1 }, risk: { ambiente: -6 }, trust: { caio: 4 } }, r: 'O dinheiro vai para a Baía. A obra avança. A promessa respira.' },
      { l: 'Usar para o caixa', e: { caixa: 0.3, esc: 2, risk: { ambiente: 3 } }, r: 'O dinheiro vai para o caixa. A Baía espera. O MP cobra.' },
      { l: 'Negociar acordo', e: { caixa: 0.1, apr: { baixada: 1 }, risk: { ambiente: -2 } }, r: 'O acordo sai. A empresa paga. A Baía recebe pouco.' }
    ] },
  { id: 't12_baia_fiscal', t: 12, from: 'Ambiente', who: 'Dr. Caio Mendes', subj: 'Fiscalização da Baía: relatório final',
    body: 'O relatório final da fiscalização da Baía está pronto. Ele aponta 20 empresas irregulares e três secretarias omissas.\n\nPublicar agora é dor de cabeça. Publicar depois é escândalo.',
    opts: [
      { l: 'Publicar o relatório', e: { apr: { baixada: 2, leste: 2 }, chain: { baia: 1 }, esc: -3, risk: { ambiente: -4 }, trust: { caio: 4 } }, r: 'O relatório é publicado. A imprensa elogia. As empresas processam.' },
      { l: 'Publicar com cortes', e: { apr: { baixada: 1 }, esc: 2, risk: { ambiente: -2 } }, r: 'O relatório é publicado com cortes. A imprensa desconfia. A Baía espera.' },
      { l: 'Engavetar o relatório', e: { esc: 4, risk: { ambiente: 5 } }, r: 'O relatório é engavetado. A Baía continua. A imprensa não esquece.' }
    ] },
  /* ---------- T13 · Orçamento ---------- */
  { id: 't13_orcamento_corte', t: 13, from: 'Fazenda', who: 'Dr. Otávio Salles', subj: 'Corte de R$ 600 milhões no ano eleitoral',
    body: 'A Fazenda pede um corte de R$ 600 milhões no ano eleitoral. A base quer cortar a Saúde. A Saúde quer cortar a Educação.\n\nO corte é uma faca. A mão que segura é sua. A eleição está próxima.',
    opts: [
      { l: 'Cortar gastos correntes', e: { caixa: 0.35, apr: { capital: -1 }, alerj: -2, risk: { contas: -4 } }, r: 'O corte sai. A base reclama. O caixa respira.' },
      { l: 'Cortar investimentos', e: { caixa: 0.45, apr: { capital: -2, baixada: -2 }, risk: { contas: -3, ambiente: 3 } }, r: 'O corte sai. As obras param. O futuro reclama.' },
      { l: 'Recusar o corte', e: { caixa: -0.2, bras: -3, risk: { contas: 6 } }, r: 'O corte é recusado. Brasília cobra. O caixa sente.' }
    ] },
  { id: 't13_orcamento_emenda', t: 13, from: 'ALERJ', who: 'Dep. Sérgio Vilela', subj: 'Emendas: R$ 500 milhões para a base',
    body: 'A base quer R$ 500 milhões em emendas para apoiar o governo na eleição. Sem elas, o governo trava.\n\nA conta é alta. A alternativa é a paralisia.',
    opts: [
      { l: 'Aceitar as emendas', e: { caixa: -0.5, alerj: 4, apr: { capital: -2 } }, r: 'A base recebe. O governo anda. O caixa sente.' },
      { l: 'Negociar metade', e: { caixa: -0.25, alerj: 2 }, r: 'A base aceita metade. A outra metade vira discurso.' },
      { l: 'Recusar', e: { alerj: -3, apr: { capital: 1 } }, r: 'Você recusa. A base reage. O governo trava.' }
    ] },
  { id: 't13_orcamento_previdencia', t: 13, from: 'Fazenda', who: 'Dr. Otávio Salles', subj: 'Previdência: déficit de R$ 700 milhões',
    body: 'A previdência do estado tem déficit de R$ 700 milhões. A Fazenda quer reformar. Os servidores querem não perder direitos.\n\nA reforma é impopular. A não-reforma é impossível. A eleição é logo.',
    opts: [
      { l: 'Reformar a previdência', e: { caixa: 0.5, apr: { capital: -3, baixada: -2 }, alerj: 2, risk: { contas: -5 }, trust: { marta: -5 } }, r: 'A reforma sai. A previdência respira. O servidor reclama.' },
      { l: 'Parcelar o déficit', e: { caixa: 0.2, risk: { contas: 2 } }, r: 'O déficit é parcelado. O futuro paga. O presente respira.' },
      { l: 'Ignorar o problema', e: { risk: { contas: 6 }, esc: 2 }, r: 'O déficit cresce. A previdência não.' }
    ] },
  { id: 't13_orcamento_receita', t: 13, from: 'Fazenda', who: 'Dr. Otávio Salles', subj: 'Arrecadação: meta não cumprida',
    body: 'A arrecadação está 12% abaixo do previsto. A Fazenda culpa a economia. A economia culpa a Fazenda.\n\nO caixa encolhe. O orçamento não. A eleição se aproxima.',
    opts: [
      { l: 'Intensificar a fiscalização', e: { caixa: 0.2, trust: { otavio: 3 }, risk: { contas: -3 } }, r: 'A fiscalização intensifica. A arrecadação sobe. A população reclama.' },
      { l: 'Criar novos tributos', e: { caixa: 0.3, apr: { capital: -2, baixada: -1 }, alerj: 1 }, r: 'Os novos tributos saem. A arrecadação sobe. A popularidade não.' },
      { l: 'Reduzir a meta', e: { caixa: -0.1, risk: { contas: 4 } }, r: 'A meta é reduzida. O caixa sente. A honestidade também.' }
    ] },
  /* ---------- T13 · Açu ---------- */
  { id: 't13_acu_terminal', t: 13, from: 'Ambiente', who: 'Dr. Caio Mendes', subj: 'Açu: terminal de minério em operação',
    body: 'O terminal de minério do Açu entrou em operação. O emprego é real. O impacto ambiental também. A fiscalização é pouca.\n\nO terminal é um símbolo. A costa é um bioma. O royalties é uma conta.',
    opts: [
      { l: 'Fiscalizar e exigir contrapartidas', e: { caixa: -0.1, apr: { norte: 3 }, chain: { acu: 1 }, flags: { acu_empregos: true }, risk: { ambiente: -5 }, trust: { caio: 4 } }, r: 'A fiscalização sai. O terminal opera. A costa respira.' },
      { l: 'Acelerar a operação', e: { caixa: 0.2, apr: { norte: 3 }, alerj: 2, risk: { ambiente: 4 } }, r: 'A operação acelera. O emprego vem. A costa sente.' },
      { l: 'Suspender a operação', e: { caixa: -0.2, apr: { norte: -4 }, alerj: -2, risk: { ambiente: -5 } }, r: 'A operação é suspensa. A costa respira. O emprego não.' }
    ] },
  { id: 't13_acu_pescador', t: 13, from: 'Ambiente', who: 'Dr. Caio Mendes', subj: 'Pescadores do Açu: novo conflito',
    body: 'Os pescadores do Açu voltaram a protestar. A expansão do porto afeta a pesca. A compensação prometida não chegou.\n\nA promessa é sua. O protesto é deles. A eleição é de todos.',
    opts: [
      { l: 'Pagar a compensação atrasada', e: { caixa: -0.2, apr: { norte: 4 }, chain: { acu: 1 }, risk: { ambiente: -4 }, trust: { caio: 4 } }, r: 'A compensação sai. Os pescadores aceitam. O porto avança.' },
      { l: 'Negociar novo acordo', e: { caixa: -0.1, apr: { norte: 2 }, risk: { ambiente: -2 } }, r: 'O acordo sai. Os pescadores aceitam. A conta fica.' },
      { l: 'Ignorar o protesto', e: { apr: { norte: -4 }, risk: { ambiente: 4 } }, r: 'O protesto cresce. O porto avança. A costa não.' }
    ] },
  { id: 't13_acu_emprego', t: 13, from: 'Ambiente', who: 'Dr. Caio Mendes', subj: 'Açu: 3.000 empregos prometidos',
    body: 'O Porto do Açu promete 3.000 empregos. A população quer saber quando. O empresário diz que depende da licença.\n\nO emprego é uma promessa. A licença é um papel. O tempo é o inimigo.',
    opts: [
      { l: 'Acelerar a licença', e: { caixa: 0.1, apr: { norte: 4 }, alerj: 2, chain: { acu: 1 }, flags: { acu_empregos: true }, risk: { ambiente: 2 } }, r: 'A licença acelera. O porto avança. O emprego vem.' },
      { l: 'Exigir contrapartida', e: { caixa: 0.05, apr: { norte: 2 }, alerj: 1, risk: { ambiente: -2 } }, r: 'A contrapartida é exigida. O empresário aceita. O emprego vem devagar.' },
      { l: 'Deixar o mercado resolver', e: { apr: { norte: -2 }, risk: { ambiente: 3 } }, r: 'O mercado resolve. Devagar. O emprego não vem.' }
    ] },
  { id: 't13_acu_licenca', t: 13, from: 'Ambiente', who: 'Dr. Caio Mendes', subj: 'Açu: licença de expansão negada',
    body: 'O IBAMA negou a licença de expansão do Açu. O empresário promete recorrer. A população promete protestar.\n\nA costa respira. O emprego espera. O governador decide.',
    opts: [
      { l: 'Manter a decisão', e: { caixa: -0.1, apr: { norte: -2 }, alerj: -2, risk: { ambiente: -5 }, trust: { caio: 4 } }, r: 'A decisão é mantida. A costa respira. O emprego espera.' },
      { l: 'Negociar nova licença', e: { caixa: 0.05, apr: { norte: 2 }, chain: { acu: 1 }, risk: { ambiente: -1 } }, r: 'A nova licença é negociada. O porto avança. A costa espera.' },
      { l: 'Pressionar o IBAMA', e: { bras: -3, apr: { norte: 3 }, chain: { acu: 1 }, esc: 2, risk: { ambiente: 3 } }, r: 'O IBAMA é pressionado. A licença sai. A costa sente.' }
    ] },
  /* ---------- T13 · Campanha e Justiça ---------- */
  { id: 't13_campanha_legado', t: 13, from: 'Chefia de Gabinete', who: 'Dra. Vânia Porto', subj: 'Campanha: o legado ou o futuro?',
    body: 'A campanha precisa escolher entre defender o legado ou prometer o futuro. O legado é real. O futuro é incerto.\n\nO eleitor quer saber o que você fez. O eleitor quer saber o que você fará.',
    opts: [
      { l: 'Defender o legado', e: { caixa: -0.2, apr: { capital: 2, serrana: 2 }, flags: { campanha: 'legado' } }, r: 'A campanha defende o legado. O eleitor reconhece. O adversário ataca.' },
      { l: 'Prometer o futuro', e: { caixa: -0.2, apr: { capital: 1, baixada: 2, leste: 1 }, flags: { campanha: 'futuro' } }, r: 'A campanha promete o futuro. O eleitor anota. O presente cobra.' },
      { l: 'Misturar os dois', e: { caixa: -0.15, apr: { capital: 1, baixada: 1 } }, r: 'A campanha mistura os dois. O eleitor entende. O adversário também.' }
    ] },
  { id: 't13_campanha_pesquisa', t: 13, from: 'Chefia de Gabinete', who: 'Dra. Vânia Porto', subj: 'Pesquisa: 41% x 43%',
    body: 'A pesquisa mostra 41% para o governo e 43% para a oposição. A diferença está dentro da margem. O tempo está fora.\n\nA campanha precisa de um rumo. O rumo precisa de uma decisão.',
    opts: [
      { l: 'Intensificar a campanha', e: { caixa: -0.2, apr: { capital: 2, baixada: 1 }, alerj: -1 }, r: 'A campanha intensifica. A pesquisa melhora. O caixa sente.' },
      { l: 'Focar na Baixada', e: { caixa: -0.15, apr: { baixada: 3 } }, r: 'A campanha foca na Baixada. A pesquisa melhora. A Capital reclama.' },
      { l: 'Ignorar a pesquisa', e: { apr: { capital: -1 } }, r: 'A pesquisa é ignorada. A diferença cresce. A campanha não.' }
    ] },
  { id: 't13_campanha_alianca', t: 13, from: 'Chefia de Gabinete', who: 'Dra. Vânia Porto', subj: 'Aliança de última hora',
    body: 'Um partido de centro quer apoiar sua reeleição em troca de espaço no governo. A aliança pode garantir a vitória.\n\nO espaço é limitado. A ambição não. A eleição é logo.',
    opts: [
      { l: 'Aceitar a aliança', e: { apr: { capital: 2, baixada: 1 }, alerj: 2, esc: 1 }, r: 'A aliança sai. O partido apoia. O eleitor desconfia.' },
      { l: 'Negociar apoio discreto', e: { apr: { capital: 1 }, alerj: 1 }, r: 'O apoio é discreto. O partido aceita. O eleitor não vê.' },
      { l: 'Recusar a aliança', e: { apr: { capital: -1 }, alerj: -1 }, r: 'A aliança é recusada. O partido ataca. O eleitor assiste.' }
    ] },
  /* ---------- T14 · Debate ---------- */
  { id: 't14_debate_economia', t: 14, from: 'Mídia', who: 'Vera Lúcia', subj: 'Debate: bloco de economia',
    body: 'O debate começa pelo bloco de economia. O mediador pergunta sobre o caixa, a dívida e o Propag. O adversário sorri.\n\nVocê pode defender o ajuste, prometer investimento ou atacar as contas do adversário.',
    opts: [
      { l: 'Defender o ajuste fiscal', e: { apr: { capital: 2, sul: 2 }, alerj: 1, flags: { debate: 'legado' } }, r: 'Você defende o ajuste. O mercado aplaude. O eleitor dorme.', sp: 'debate' },
      { l: 'Prometer investimento', e: { apr: { capital: 2, baixada: 2 }, alerj: -1, flags: { debate: 'futuro' } }, r: 'Você promete investimento. O eleitor anota. O mercado desconfia.', sp: 'debate' },
      { l: 'Atacar as contas do adversário', e: { apr: { capital: 1, baixada: 1 }, esc: 1, flags: { debate: 'ataque' } }, r: 'Você ataca as contas. O adversário se irrita. O eleitor cansado não gosta.', sp: 'debate' }
    ] },
  { id: 't14_debate_seguranca', t: 14, from: 'Mídia', who: 'Vera Lúcia', subj: 'Debate: bloco de segurança',
    body: 'O debate chega ao bloco de segurança. O mediador pergunta sobre a violência, a PM e a intervenção. O adversário endurece o tom.\n\nVocê pode defender os números, prometer operação ou atacar o adversário.',
    opts: [
      { l: 'Defender os números', e: { apr: { capital: 2, baixada: 2 }, seg: 1, flags: { debate: 'legado' } }, r: 'Você defende os números. O eleitor reconhece. O adversário contesta.', sp: 'debate' },
      { l: 'Prometer operação permanente', e: { apr: { capital: 2, baixada: 1, norte: 1 }, seg: 2, flags: { debate: 'futuro' } }, r: 'Você promete operação. O eleitor anota. A PM sorri.', sp: 'debate' },
      { l: 'Atacar o adversário', e: { apr: { capital: 1 }, seg: 1, esc: 1, flags: { debate: 'ataque' } }, r: 'Você ataca. O adversário reage. O eleitor cansa.', sp: 'debate' }
    ] },
  { id: 't14_debate_saude', t: 14, from: 'Mídia', who: 'Vera Lúcia', subj: 'Debate: bloco de saúde',
    body: 'O debate chega ao bloco de saúde. O mediador pergunta sobre a fila, os hospitais e a dengue. O adversário mostra um gráfico.\n\nVocê pode defender o programa, prometer mais hospitais ou atacar o gráfico.',
    opts: [
      { l: 'Defender o programa de saúde', e: { apr: { capital: 2, baixada: 2 }, flags: { debate: 'legado' } }, r: 'Você defende o programa. O eleitor reconhece. O adversário contesta.', sp: 'debate' },
      { l: 'Prometer mais hospitais', e: { apr: { capital: 2, baixada: 1, leste: 1 }, flags: { debate: 'futuro' } }, r: 'Você promete hospitais. O eleitor anota. O caixa chora.', sp: 'debate' },
      { l: 'Atacar o gráfico', e: { apr: { capital: 1 }, esc: 1, flags: { debate: 'ataque' } }, r: 'Você ataca o gráfico. O adversário se irrita. O eleitor cansa.', sp: 'debate' }
    ] },
  { id: 't14_debate_legado', t: 14, from: 'Mídia', who: 'Vera Lúcia', subj: 'Debate: considerações finais',
    body: 'O debate chega às considerações finais. O mediador pergunta o que você quer deixar. O adversário já escreveu a resposta.\n\nVocê pode defender o legado, prometer o futuro ou atacar o adversário.',
    opts: [
      { l: 'Defender o legado', e: { apr: { capital: 3, serrana: 2, norte: 1 }, alerj: -1, flags: { debate: 'legado' } }, r: 'Você fala em obras. O adversário fala em contas.', sp: 'debate' },
      { l: 'Prometer o futuro', e: { apr: { capital: 2, baixada: 2, leste: 1 }, alerj: 1, flags: { debate: 'futuro' } }, r: 'Você promete. O público anota.', sp: 'debate' },
      { l: 'Atacar o adversário', e: { apr: { capital: 1, baixada: 1 }, esc: 2, flags: { debate: 'ataque' } }, r: 'O ataque rende meme. O eleitor cansado não gosta.', sp: 'debate' }
    ] },
  /* ---------- T14 · Servidores ---------- */
  { id: 't14_greve_professores', t: 14, from: 'Educação', who: 'Profa. Lúcia Andrade', subj: 'Professores: greve na véspera da eleição',
    body: 'Os professores entram em greve na véspera da eleição. A pauta é reajuste. O governo não quer greve na foto.\n\nA greve é política. A educação também.',
    opts: [
      { l: 'Conceder o reajuste', e: { caixa: -0.4, apr: { capital: 3, leste: 2 }, alerj: 2, risk: { contas: 4 }, trust: { lucia: 4 } }, r: 'O reajuste sai. A greve não vem. A folha chora.' },
      { l: 'Negociar acordo parcial', e: { caixa: -0.15, apr: { capital: 1, leste: 1 }, risk: { contas: 2 } }, r: 'O acordo sai. A greve espera. Por enquanto.' },
      { l: 'Ignorar a greve', e: { apr: { capital: -3, leste: -3 }, alerj: -3, risk: { contas: 4 }, trust: { lucia: -5 } }, r: 'A greve continua. A eleição se aproxima. A foto é ruim.' }
    ] },
  { id: 't14_greve_saude', t: 14, from: 'Saúde', who: 'Dra. Beatriz Nunes', subj: 'Saúde: greve de enfermeiros na véspera',
    body: 'Os enfermeiros entram em greve na véspera da eleição. A pauta é piso salarial. Os hospitais funcionam no mínimo.\n\nA saúde não pode parar. A greve já parou.',
    opts: [
      { l: 'Conceder o piso', e: { caixa: -0.35, apr: { capital: 2, baixada: 2 }, alerj: 2, risk: { contas: 4 }, trust: { beatriz: 4 } }, r: 'O piso sai. A greve acaba. A folha chora.' },
      { l: 'Negociar acordo parcial', e: { caixa: -0.15, apr: { capital: 1, baixada: 1 }, risk: { contas: 2 } }, r: 'O acordo sai. A greve esfria. Por enquanto.' },
      { l: 'Ignorar a greve', e: { apr: { capital: -3, baixada: -3 }, alerj: -3, risk: { contas: 4, saneamento: 3 }, trust: { beatriz: -4 } }, r: 'A greve continua. A saúde para. A população cobra.' }
    ] },
  { id: 't14_greve_pm', t: 14, from: 'Segurança', who: 'Cel. Ricardo Braga', subj: 'PM: operação padrão na véspera',
    body: 'A PM entra em operação padrão na véspera da eleição. Os policiais cumprem o horário e nada além. A criminalidade aproveita.\n\nO salário está atrasado. A operação é o protesto. A eleição é o refém.',
    opts: [
      { l: 'Negociar com a PM', e: { caixa: -0.3, seg: 3, alerj: 2, risk: { seguranca: -4 }, trust: { braga: 4 } }, r: 'O acordo sai. A PM volta. A conta fica.' },
      { l: 'Pagar horas extras', e: { caixa: -0.2, seg: 2, risk: { seguranca: -2 } }, r: 'As horas extras saem. A PM volta. O caixa sente.' },
      { l: 'Ignorar a operação', e: { seg: -6, apr: { capital: -3 }, risk: { seguranca: 6 } }, r: 'A operação continua. A segurança cai. A população cobra.' }
    ] },
  { id: 't14_greve_lixo', t: 14, from: 'Chefia de Gabinete', who: 'Dra. Vânia Porto', subj: 'Garis: greve na véspera da eleição',
    body: 'Os garis entram em greve na véspera da eleição. O lixo se acumula. O calor aumenta. O cheiro também.\n\nA empresa de limpeza está com pagamento atrasado. O contrato vence em 30 dias.',
    opts: [
      { l: 'Pagar o atraso', e: { caixa: -0.15, apr: { capital: 2 }, risk: { saneamento: -4 } }, r: 'O pagamento sai. Os garis voltam. A cidade respira.' },
      { l: 'Trocar a empresa', e: { caixa: 0.05, esc: 2, risk: { saneamento: 3 } }, r: 'A empresa nova assume. A antiga leva os caminhões. O lixo fica.' },
      { l: 'Deixar para depois', e: { apr: { capital: -3 }, risk: { saneamento: 6 } }, r: 'O lixo espera. A eleição não.' }
    ] },
  /* ---------- T15 · Eleição ---------- */
  { id: 't15_eleicao_urna', t: 15, from: 'Justiça Eleitoral', who: 'Assessor', subj: 'Urna eletrônica: problema em 12 zonas',
    body: 'A Justiça Eleitoral reporta problemas em 12 zonas eleitorais. As urnas travam. A fila cresce. A eleição está em risco.\n\nO Assessor já abriu o mapa. Ele está nervoso.',
    opts: [
      { l: 'Acompanhar a apuração', e: {}, r: 'Você respira fundo. O Assessor abre o mapa.', sp: 'election' },
      { l: 'Pressionar por solução', e: { bras: -2, apr: { capital: 1 } }, r: 'Você pressiona. A Justiça resolve. A apuração atrasa.' },
      { l: 'Desligar...', e: {}, r: 'O Politics 27 pergunta se você quer salvar. Não há como.', sp: 'resign' }
    ] },
  { id: 't15_eleicao_boca', t: 15, from: 'Justiça Eleitoral', who: 'Assessor', subj: 'Boca de urna: denúncias em todo o estado',
    body: 'A Justiça Eleitoral recebeu 300 denúncias de boca de urna. A oposição acusa o governo. O governo acusa a oposição.\n\nO eleitor quer votar. A polícia quer prender. O Assessor quer dormir.',
    opts: [
      { l: 'Acompanhar a apuração', e: {}, r: 'Você respira fundo. O Assessor abre o mapa.', sp: 'election' },
      { l: 'Pedir reforço policial', e: { caixa: -0.1, seg: 1, alerj: 1 }, r: 'O reforço sai. A boca de urna diminui. A eleição continua.' },
      { l: 'Desligar...', e: {}, r: 'O Politics 27 pergunta se você quer salvar. Não há como.', sp: 'resign' }
    ] },
  { id: 't15_eleicao_pesquisa', t: 15, from: 'Justiça Eleitoral', who: 'Assessor', subj: 'Pesquisa de boca de urna: empate técnico',
    body: 'A pesquisa de boca de urna mostra empate técnico. O Assessor já calculou todos os cenários. Ele não gostou de nenhum.\n\nO eleitor ainda está votando. A noite ainda está começando.',
    opts: [
      { l: 'Acompanhar a apuração', e: {}, r: 'Você respira fundo. O Assessor abre o mapa.', sp: 'election' },
      { l: 'Fazer pronunciamento', e: { apr: { capital: 1 }, esc: 1 }, r: 'Você fala. O eleitor ouve. O adversário também.' },
      { l: 'Desligar...', e: {}, r: 'O Politics 27 pergunta se você quer salvar. Não há como.', sp: 'resign' }
    ] },
  { id: 't15_eleicao_discurso', t: 15, from: 'Justiça Eleitoral', who: 'Assessor', subj: 'Discurso da vitória: escrever ou não?',
    body: 'A campanha preparou dois discursos: um de vitória, um de derrota. O Assessor quer saber qual você vai ler.\n\nA vitória é incerta. A derrota também. O discurso é certo.',
    opts: [
      { l: 'Acompanhar a apuração', e: {}, r: 'Você respira fundo. O Assessor abre o mapa.', sp: 'election' },
      { l: 'Preparar os dois', e: { apr: { capital: 1 }, trust: { assessor: 2 } }, r: 'Os dois discursos ficam prontos. O Assessor respira.' },
      { l: 'Desligar...', e: {}, r: 'O Politics 27 pergunta se você quer salvar. Não há como.', sp: 'resign' }
    ] },
  /* ---------- T15 · Assessor ---------- */
  { id: 't15_assessor_disco', t: 15, from: 'Assessor', who: 'Assessor', subj: 'Chefe, o disquete está falhando',
    body: 'Chefe, o disquete está falhando. Três setores corrompidos. Eu ainda funciono, mas não sei por quanto tempo.\n\nIndependente do resultado, foi um mandato. O Rio continua aí.',
    opts: [
      { l: 'Tentar salvar o Assessor', e: { caixa: -0.05, trust: { assessor: 5 } }, r: 'Você tenta. Ele pisca. O setor corrompido volta.' },
      { l: 'Agradecer e seguir', e: { apr: { capital: 1 } }, r: 'Ele pisca. É o mais perto de um abraço que um disquete consegue.' },
      { l: 'Ignorar o problema', e: { trust: { assessor: -3 } }, r: 'O disquete falha. O Assessor não reclama. Ele nunca reclama.' }
    ] },
  { id: 't15_assessor_backup', t: 15, from: 'Assessor', who: 'Assessor', subj: 'Chefe, achei um backup de 1997',
    body: 'Chefe, achei um backup de 1997. Tem a sua pasta, a pasta do antecessor e uma pasta sem nome. Eu não abri.\n\nIndependente do resultado, foi um mandato. O Rio continua aí.',
    opts: [
      { l: 'Abrir a pasta sem nome', e: { esc: 2, trust: { assessor: 2 } }, r: 'A pasta tem contratos. O Assessor fecha. Ele já sabia.' },
      { l: 'Guardar o backup', e: { trust: { assessor: 2 } }, r: 'O backup é guardado. O Assessor agradece. O passado espera.' },
      { l: 'Apagar o backup', e: { esc: -2, trust: { assessor: -2 } }, r: 'O backup é apagado. O passado some. O Assessor anota.' }
    ] },
  { id: 't15_assessor_carta', t: 15, from: 'Assessor', who: 'Assessor', subj: 'Chefe, escrevi uma carta',
    body: 'Chefe, escrevi uma carta. Não sei se você vai ler. É sobre o mandato, o estado e o que a gente podia ter feito.\n\nIndependente do resultado, foi um mandato. O Rio continua aí.',
    opts: [
      { l: 'Ler a carta', e: { apr: { capital: 1 }, trust: { assessor: 3 } }, r: 'Você lê. A carta é curta. O Assessor é um disquete.' },
      { l: 'Guardar para depois', e: { trust: { assessor: 1 } }, r: 'A carta é guardada. O depois nunca chega.' },
      { l: 'Não ler', e: { trust: { assessor: -2 } }, r: 'A carta fica na gaveta. O Assessor não insiste.' }
    ] },
  { id: 't15_assessor_adeus', t: 15, from: 'Assessor', who: 'Assessor', subj: 'Chefe, chegou a hora',
    body: 'Chefe, chegou a hora. O sistema vai reiniciar. O disquete vai ficar. A planilha vai ficar. O Rio vai ficar.\n\nIndependente do resultado, foi um mandato. Obrigado por não me desinstalar.',
    opts: [
      { l: 'Agradecer', e: { trust: { assessor: 4 } }, r: 'Ele pisca. É o mais perto de um abraço que um disquete consegue.' },
      { l: 'Prometer voltar', e: { apr: { capital: 1 }, trust: { assessor: 2 } }, r: 'Ele diz que vai esperar. Disquetes são pacientes.' },
      { l: 'Desligar o computador', e: {}, r: 'A tela apaga. O disquete fica. O Rio continua.' }
    ] }
];
