/* ============================================================
   POLITICS 27 — variantes extras de 2028 (T5 a T8)
   ============================================================ */

const EMAILS_EXTRA_2028 = [
  /* ---------- T4 · Chuva ---------- */
  { id: 't4_chuva_serra', t: 4, from: 'Defesa Civil', who: 'Cel. Ricardo Braga', subj: 'Serra: 300 famílias em risco de deslizamento',
    body: 'O laudo da Serra aponta 300 famílias em áreas de risco. A contenção custa R$ 200 milhões. A remoção custa votos.\n\nA chuva não espera a licitação.',
    opts: [
      { l: 'Conter as encostas', e: { caixa: -0.25, apr: { serrana: 3 }, flags: { encostas: true }, risk: { encostas: -8 }, trust: { braga: 4 } }, r: 'As máquinas chegam. A Serra segura. A obra vira foto.' },
      { l: 'Remover as famílias', e: { caixa: -0.1, apr: { serrana: -2 }, risk: { encostas: -3 } }, r: 'As famílias saem. O morro fica. A prefeitura promete casas.' },
      { l: 'Pedir laudo complementar', e: { caixa: -0.02, risk: { encostas: 5 } }, r: 'O laudo confirma o laudo. A chuva confirma a chuva.' }
    ] },
  { id: 't4_chuva_baixada', t: 4, from: 'Defesa Civil', who: 'Cel. Ricardo Braga', subj: 'Baixada: canais obstruídos e lixo acumulado',
    body: 'Os canais da Baixada estão obstruídos. A dragagem custa R$ 80 milhões. A inundação custa mais.\n\nA prefeitura diz que é do estado. O estado diz que é da prefeitura. A água diz que é de ninguém.',
    opts: [
      { l: 'Dragar os canais', e: { caixa: -0.15, apr: { baixada: 3 }, risk: { saneamento: -5 }, trust: { braga: 3 } }, r: 'Os canais desobstruem. A água baixa. A Baixada respira.' },
      { l: 'Forçar a prefeitura a agir', e: { alerj: -2, apr: { baixada: 1 } }, r: 'A prefeitura age. Devagar. A Baixada espera.' },
      { l: 'Esperar a seca', e: { apr: { baixada: -3 }, risk: { saneamento: 5 } }, r: 'A seca vem. A enchente também. O ciclo é conhecido.' }
    ] },
  { id: 't4_chuva_lagos', t: 4, from: 'Defesa Civil', who: 'Cel. Ricardo Braga', subj: 'Região dos Lagos: alagamentos e turismo',
    body: 'A Região dos Lagos alagou. O turismo sofre. A prefeitura pede ajuda. A Defesa Civil diz que a drenagem é municipal.\n\nO verão está chegando. A chuva também.',
    opts: [
      { l: 'Enviar equipe de apoio', e: { caixa: -0.08, apr: { lagos: 3 }, trust: { braga: 2 } }, r: 'A equipe chega. A água baixa. O turista volta.' },
      { l: 'Liberar verba emergencial', e: { caixa: -0.2, apr: { lagos: 4 }, risk: { saneamento: -3 } }, r: 'A verba chega. A drenagem também. O verão respira.' },
      { l: 'Avisar que é problema municipal', e: { apr: { lagos: -3 }, alerj: -1 }, r: 'A prefeitura age sozinha. O turista vai para outro lugar.' }
    ] },
  { id: 't4_chuva_sul', t: 4, from: 'Defesa Civil', who: 'Cel. Ricardo Braga', subj: 'Sul fluminense: ponte comprometida',
    body: 'A ponte sobre o Rio Paraíba do Sul está comprometida. O tráfego é desviado. A economia da região espera.\n\nA obra custa R$ 120 milhões. A não-obra custa mais.',
    opts: [
      { l: 'Reconstruir a ponte', e: { caixa: -0.25, apr: { sul: 4 }, risk: { mobilidade: -5 }, trust: { braga: 3 } }, r: 'A ponte volta. O tráfego também. A região agradece.' },
      { l: 'Reforçar a estrutura', e: { caixa: -0.1, apr: { sul: 2 }, risk: { mobilidade: -2 } }, r: 'O reforço sai. A ponte aguenta. Por enquanto.' },
      { l: 'Desviar o tráfego', e: { apr: { sul: -3 }, risk: { mobilidade: 4 } }, r: 'O desvio funciona. A economia não.' }
    ] },
  /* ---------- T4 · Saneamento ---------- */
  { id: 't4_saneamento_esgoto', t: 4, from: 'Ambiente', who: 'Dr. Caio Mendes', subj: 'Esgoto na Baía: 70% sem tratamento',
    body: 'Setenta por cento do esgoto do Rio vai para a Baía sem tratamento. A promessa de despoluição está atrasada. O prazo da Baía avança.\n\nA despoluição custa R$ 3 bilhões. A não-despoluição custa a Baía.',
    opts: [
      { l: 'Iniciar a estação de tratamento', e: { caixa: -0.4, apr: { capital: 2, baixada: 3 }, chain: { baia: 1 }, flags: { saneamento: true }, risk: { saneamento: -6, ambiente: -4 }, trust: { caio: 4 } }, r: 'A estação começa. A Baía respira. A cadeia avança.' },
      { l: 'Priorizar a Capital', e: { caixa: -0.2, apr: { capital: 2 }, risk: { saneamento: -3 } }, r: 'A Capital é atendida. A Baixada espera.' },
      { l: 'Adiar para o próximo governo', e: { apr: { baixada: -3, capital: -2 }, risk: { saneamento: 5, ambiente: 4 } }, r: 'A estação fica na promessa. A Baía fica na lama.' }
    ] },
  { id: 't4_saneamento_agua', t: 4, from: 'Ambiente', who: 'Dr. Caio Mendes', subj: 'Falta de água em 12 municípios',
    body: 'Doze municípios do estado estão com falta de água. A Cedae diz que é falta de chuva. A chuva diz que é falta de gestão.\n\nO reservatório está em 30%. O verão está em 100%.',
    opts: [
      { l: 'Racionar e rodízio', e: { apr: { baixada: -2, norte: -2, sul: -1 }, risk: { saneamento: 2 } }, r: 'O racionamento começa. A população reclama. A água não volta.' },
      { l: 'Buscar água de outros estados', e: { caixa: -0.15, bras: -2, apr: { norte: 1 } }, r: 'A água vem. A conta também. O verão agradece.' },
      { l: 'Incentivar poços artesianos', e: { caixa: -0.05, apr: { sul: 2 }, risk: { saneamento: 3 } }, r: 'Os poços saem. A água também. A fiscalização não.' }
    ] },
  { id: 't4_saneamento_lixo', t: 4, from: 'Ambiente', who: 'Dr. Caio Mendes', subj: 'Aterro sanitário de Gramacho: prazo vencido',
    body: 'O aterro de Gramacho está com a licença vencida. A prefeitura quer ampliar. O MP quer fechar. Os moradores querem sair.\n\nO lixo não tem opinião. Só tem cheiro.',
    opts: [
      { l: 'Fechar e buscar alternativa', e: { caixa: -0.2, apr: { capital: 2, baixada: 2 }, risk: { saneamento: -4 }, trust: { caio: 3 } }, r: 'O aterro fecha. A alternativa demora. O lixo espera.' },
      { l: 'Ampliar com licença', e: { caixa: -0.1, apr: { baixada: -2 }, esc: 3, risk: { saneamento: 2 } }, r: 'A licença sai. O MP processa. O lixo cresce.' },
      { l: 'Terceirizar a coleta', e: { caixa: 0.05, apr: { capital: 1 }, esc: 2 }, r: 'A terceirização sai. A empresa cobra por tonelada. O lixo não pesa.' }
    ] },
  { id: 't4_saneamento_concessao', t: 4, from: 'Ambiente', who: 'Dr. Caio Mendes', subj: 'Concessão da Cedae: vender ou manter?',
    body: 'A Cedae está na mesa. Vender traz caixa e perde controle da água. Manter preserva o serviço e o déficit.\n\nO governador anterior prometeu não vender. O próximo governador vai prometer o mesmo.',
    opts: [
      { l: 'Manter a Cedae', e: { caixa: -0.2, apr: { capital: 2 }, risk: { contas: 3 }, trust: { caio: 2 } }, r: 'A Cedae fica. O déficit também. A água continua.' },
      { l: 'Conceder a operação', e: { caixa: 0.4, apr: { capital: -2, baixada: -2 }, alerj: 2, risk: { saneamento: 3 } }, r: 'A concessão sai. O caixa respira. A conta de água sobe.' },
      { l: 'Criar PPP mista', e: { caixa: 0.1, apr: { capital: 1 }, alerj: 1, risk: { saneamento: 2 } }, r: 'A PPP é assinada. A Cedae fica com a água. A empresa fica com a conta.' }
    ] },
  /* ---------- T4 · Saúde ---------- */
  { id: 't4_saude_fila', t: 4, from: 'Saúde', who: 'Dra. Beatriz Nunes', subj: 'Fila de cirurgia: 4.200 pacientes',
    body: 'A fila de cirurgia tem 4.200 pacientes. A espera média é de 9 meses. A rede tem 12 salas ociosas por falta de insumo.\n\nO insumo custa R$ 6 milhões. A fila custa votos.',
    opts: [
      { l: 'Comprar insumos e abrir salas', e: { caixa: -0.15, apr: { capital: 3, baixada: 2 }, risk: { saneamento: -3 }, trust: { beatriz: 4 } }, r: 'As salas abrem. A fila diminui. A saúde respira.' },
      { l: 'Terceirizar as cirurgias', e: { caixa: -0.25, apr: { capital: 2 }, esc: 2 }, r: 'As cirurgias saem. A empresa cobra. A fila diminui.' },
      { l: 'Priorizar urgências', e: { apr: { capital: 1 }, risk: { saneamento: 2 } }, r: 'As urgências são atendidas. A fila continua.' }
    ] },
  { id: 't4_saude_hospital', t: 4, from: 'Saúde', who: 'Dra. Beatriz Nunes', subj: 'Hospital de campanha: montar ou não?',
    body: 'A Secretaria de Saúde pede um hospital de campanha para desafogar a rede. O custo é de R$ 40 milhões. A duração é de 6 meses.\n\nA fila não espera 6 meses. O hospital pode.',
    opts: [
      { l: 'Montar o hospital', e: { caixa: -0.2, apr: { capital: 3, baixada: 3 }, risk: { saneamento: -4 }, trust: { beatriz: 3 } }, r: 'O hospital abre. A fila diminui. A conta chega.' },
      { l: 'Reforçar a rede existente', e: { caixa: -0.1, apr: { capital: 2 }, risk: { saneamento: -2 } }, r: 'A rede reforça. A fila continua. A saúde respira.' },
      { l: 'Negar o pedido', e: { apr: { capital: -3, baixada: -2 }, risk: { saneamento: 4 } }, r: 'O pedido é negado. A fila cresce. A imprensa cobra.' }
    ] },
  { id: 't4_saude_vacina', t: 4, from: 'Saúde', who: 'Dra. Beatriz Nunes', subj: 'Campanha de vacinação atrasada',
    body: 'A campanha de vacinação está atrasada em 3 meses. As doses estão no estoque. A distribuição não. A população espera.\n\nO mosquito não espera. A gripe também não.',
    opts: [
      { l: 'Distribuir imediatamente', e: { caixa: -0.1, apr: { capital: 2, baixada: 2 }, risk: { saneamento: -3 }, trust: { beatriz: 3 } }, r: 'As doses saem. A população vacina. A fila diminui.' },
      { l: 'Criar mutirão de fim de semana', e: { caixa: -0.05, apr: { capital: 1, baixada: 1 } }, r: 'O mutirão sai. A população vacina. O fim de semana acaba.' },
      { l: 'Esperar o calendário', e: { apr: { capital: -2, baixada: -2 }, risk: { saneamento: 3 } }, r: 'O calendário passa. As doses vencem. A população reclama.' }
    ] },
  { id: 't4_saude_servidores', t: 4, from: 'Saúde', who: 'Dra. Beatriz Nunes', subj: 'Servidores da saúde pedem concurso',
    body: 'Os servidores da saúde pedem concurso público. A rede tem 2.300 vagas em aberto. A fila cresce com a falta de pessoal.\n\nO concurso custa R$ 15 milhões. A terceirização custa mais.',
    opts: [
      { l: 'Abrir concurso', e: { caixa: -0.15, apr: { capital: 2, baixada: 2 }, alerj: 1, risk: { contas: 2 } }, r: 'O concurso sai. A rede contrata. A fila diminui.' },
      { l: 'Contratar temporários', e: { caixa: -0.08, apr: { capital: 1 }, risk: { saneamento: 2 } }, r: 'Os temporários chegam. A fila diminui. O vínculo é precário.' },
      { l: 'Negar o concurso', e: { apr: { capital: -2, baixada: -2 }, risk: { saneamento: 4 }, trust: { beatriz: -4 } }, r: 'O concurso é negado. A fila cresce. A imprensa cobra.' }
    ] },
  { id: 't4_saude_ambulancia', t: 4, from: 'Saúde', who: 'Dra. Beatriz Nunes', subj: 'Ambulâncias: 40% da frota parada',
    body: 'Quarenta por cento da frota de ambulâncias está parada por falta de manutenção. O SAMU pede socorro. A população espera.\n\nO conserto custa R$ 8 milhões. A não-conserto custa vidas.',
    opts: [
      { l: 'Consertar a frota', e: { caixa: -0.15, apr: { capital: 2, baixada: 2 }, risk: { saneamento: -3 }, trust: { beatriz: 3 } }, r: 'A frota volta. O SAMU respira. A população agradece.' },
      { l: 'Alugar ambulâncias', e: { caixa: -0.2, apr: { capital: 1 }, esc: 2 }, r: 'As ambulâncias alugadas chegam. A empresa cobra. O SAMU respira.' },
      { l: 'Priorizar a Capital', e: { apr: { capital: 1, baixada: -2 }, risk: { saneamento: 2 } }, r: 'A Capital é atendida. A Baixada espera.' }
    ] },
  /* ---------- T5 · Orçamento ---------- */
  { id: 't5_orcamento_corte', t: 5, from: 'Fazenda', who: 'Dr. Otávio Salles', subj: 'Corte de R$ 500 milhões: onde cortar?',
    body: 'A Fazenda pede um corte de R$ 500 milhões. A base quer cortar a Saúde. A Saúde quer cortar a Educação. A Educação quer cortar a Segurança.\n\nO corte é uma faca. A mão que segura é sua.',
    opts: [
      { l: 'Cortar gastos correntes', e: { caixa: 0.3, apr: { capital: -1 }, alerj: -2, risk: { contas: -3 } }, r: 'O corte sai. A base reclama. O caixa respira.' },
      { l: 'Cortar investimentos', e: { caixa: 0.4, apr: { capital: -2, baixada: -2 }, risk: { contas: -2, ambiente: 3 } }, r: 'O corte sai. As obras param. O futuro reclama.' },
      { l: 'Recusar o corte', e: { caixa: -0.2, bras: -3, risk: { contas: 5 } }, r: 'O corte é recusado. Brasília cobra. O caixa sente.' }
    ] },
  { id: 't5_orcamento_emenda', t: 5, from: 'ALERJ', who: 'Dep. Sérgio Vilela', subj: 'Emendas parlamentares: R$ 400 milhões',
    body: 'A base quer R$ 400 milhões em emendas para votar o orçamento. Sem elas, faltam votos. Com elas, falta caixa.\n\nA emenda é uma moeda. A moeda tem dois lados.',
    opts: [
      { l: 'Aceitar todas as emendas', e: { caixa: -0.4, alerj: 4, apr: { capital: -2 } }, r: 'O orçamento passa. A base sorri. O contribuinte paga.' },
      { l: 'Cortar metade', e: { caixa: -0.2, alerj: 2 }, r: 'A base aceita metade. A outra metade vira discurso.' },
      { l: 'Recusar e brigar', e: { alerj: -3, apr: { capital: 2 } }, r: 'Você recusa. A base reage. O orçamento entra em coma.' }
    ] },
  { id: 't5_orcamento_previdencia', t: 5, from: 'Fazenda', who: 'Dr. Otávio Salles', subj: 'Previdência: déficit de R$ 600 milhões',
    body: 'A previdência do estado tem déficit de R$ 600 milhões. A Fazenda quer reformar. Os servidores querem não perder direitos.\n\nA reforma é impopular. A não-reforma é impossível.',
    opts: [
      { l: 'Reformar a previdência', e: { caixa: 0.5, apr: { capital: -3, baixada: -2 }, alerj: 2, risk: { contas: -5 }, trust: { marta: -5 } }, r: 'A reforma sai. A previdência respira. O servidor reclama.' },
      { l: 'Parcelar o déficit', e: { caixa: 0.2, risk: { contas: 2 } }, r: 'O déficit é parcelado. O futuro paga. O presente respira.' },
      { l: 'Ignorar o problema', e: { risk: { contas: 6 }, esc: 2 }, r: 'O déficit cresce. A previdência não.' }
    ] },
  { id: 't5_orcamento_receita', t: 5, from: 'Fazenda', who: 'Dr. Otávio Salles', subj: 'Arrecadação abaixo do previsto',
    body: 'A arrecadação está 15% abaixo do previsto. A Fazenda culpa a economia. A economia culpa a Fazenda.\n\nO caixa encolhe. O orçamento não.',
    opts: [
      { l: 'Cortar ICMS e abrir crédito ao pequeno negócio', e: { apr: { capital: 4, baixada: 3, norte: 2 }, alerj: 3, flags: { credito_ok: true }, trust: { otavio: -4 }, risk: { contas: 4 }, recurring: [{ id: 'corte_icms', label: 'Corte de ICMS e crédito popular', monthly: -500, until: 7 }] }, r: 'O corte de ICMS e o crédito animam o comércio (−R$ 500 mi/mês até T8). O eleitor aplaude; a Fazenda sua.' },
      { l: 'Criar novos tributos', e: { caixa: 0.3, apr: { capital: -2, baixada: -1 }, alerj: 1 }, r: 'Os novos tributos saem. A arrecadação sobe. A popularidade não.' },
      { l: 'Reduzir a meta', e: { caixa: -0.1, risk: { contas: 4 } }, r: 'A meta é reduzida. O caixa sente. A honestidade também.' }
    ] },
  /* ---------- T5 · Propag ---------- */
  { id: 't5_propag_revisao', t: 5, from: 'Brasília / Fazenda', who: 'Dr. Otávio Salles', subj: 'Propag: 2ª revisão — meta de educação',
    body: 'A segunda revisão do Propag exige mais investimento em educação. A meta subiu R$ 400 milhões. O caixa não.\n\nCumprir agora custa caro. Descumprir custa a multa e a manchete.',
    opts: [
      { l: 'Cumprir a meta', e: { caixa: -0.4, bras: 5, apr: { leste: 2 }, flags: { educacao: true }, chain: { propag: 1 }, risk: { contas: -3 } }, r: 'A meta é cumprida. A educação respira. O caixa faz conta.' },
      { l: 'Cumprir metade', e: { caixa: -0.2, bras: 2, flags: { educacao: true }, chain: { propag: 1 } }, r: 'Metade da meta é cumprida. Metade do juro também.' },
      { l: 'Descumprir', e: { caixa: 0.2, bras: -4, risk: { contas: 4 } }, r: 'A meta fica para depois. A multa não.' }
    ] },
  { id: 't5_propag_educacao', t: 5, from: 'Brasília / Fazenda', who: 'Dr. Otávio Salles', subj: 'Propag: investimento em educação — onde?',
    body: 'O investimento em educação do Propag pode ir para escolas ou para professores. A base quer escolas. Os professores querem salário.\n\nO dinheiro é o mesmo. A escolha não.',
    opts: [
      { l: 'Investir em escolas', e: { caixa: -0.3, apr: { capital: 2, baixada: 2 }, flags: { educacao: true }, chain: { propag: 1 }, risk: { contas: -2 } }, r: 'As escolas recebem. A educação respira. Os professores reclamam.' },
      { l: 'Investir em professores', e: { caixa: -0.2, apr: { capital: 1, leste: 2 }, trust: { lucia: 3 }, chain: { propag: 1 } }, r: 'Os professores recebem. A educação respira. As escolas reclamam.' },
      { l: 'Dividir igualmente', e: { caixa: -0.25, apr: { capital: 1, baixada: 1, leste: 1 }, chain: { propag: 1 } }, r: 'A divisão é justa. Ninguém fica satisfeito.' }
    ] },
  { id: 't5_propag_suspensao', t: 5, from: 'Brasília / Fazenda', who: 'Dr. Otávio Salles', subj: 'Propag: ameaça de suspensão',
    body: 'Brasília ameaça suspender o Propag por falta de cumprimento. A suspensão trava o caixa e o orçamento.\n\nO prazo é de 30 dias. O telefone de Brasília não para.',
    opts: [
      { l: 'Cumprir as pendências', e: { caixa: -0.3, bras: 4, chain: { propag: 1 }, risk: { contas: -3 }, trust: { otavio: 3 } }, r: 'As pendências são cumpridas. O Propag continua. Brasília anota.' },
      { l: 'Pedir prazo maior', e: { bras: -2, future: [{ t: 1, e: { caixa: -0.2 } }] }, r: 'Brasília dá mais prazo. O juro também.' },
      { l: 'Ignorar a ameaça', e: { bras: -5, risk: { contas: 5 } }, r: 'A ameaça é ignorada. A suspensão chega. O caixa para.' }
    ] },
  { id: 't5_propag_parcela', t: 5, from: 'Brasília / Fazenda', who: 'Dr. Otávio Salles', subj: 'Propag: parcela da dívida vence',
    body: 'A parcela da dívida do Propag vence na sexta. Pagar esvazia o caixa. Não pagar suspende o programa.\n\nO calendário não negocia. Brasília também não.',
    opts: [
      { l: 'Pagar em dia', e: { caixa: -0.4, bras: 4, chain: { propag: 1 }, risk: { contas: -5 }, trust: { otavio: 4 } }, r: 'A parcela é paga. Brasília anota. O caixa sente.' },
      { l: 'Renegociar a parcela', e: { caixa: -0.1, bras: -2, future: [{ t: 1, e: { caixa: -0.3 } }] }, r: 'A União aceita renegociar. O prazo estica. A dívida também.' },
      { l: 'Não pagar', e: { caixa: 0.3, bras: -5, esc: 4, risk: { contas: 7 } }, r: 'O caixa respira por uma semana. A cobrança chega por três.' }
    ] },
  /* ---------- T6 · Servidores ---------- */
  { id: 't6_servidores_professores', t: 6, from: 'Educação', who: 'Profa. Lúcia Andrade', subj: 'Professores: reajuste de 15%',
    body: 'Os professores pedem reajuste de 15%. A folha já está no limite. A categoria ameaça greve no início do ano letivo.\n\nO ano letivo não pode esperar. A folha também não.',
    opts: [
      { l: 'Conceder o reajuste', e: { caixa: -0.25, apr: { capital: 3, leste: 2 }, alerj: 2, risk: { contas: 4 }, trust: { lucia: 4 }, recurring: [{ id: 'reajuste_educacao', label: 'Reajuste dos professores', monthly: -65, until: 15 }] }, r: 'O reajuste sai na folha mensal. Os professores voltam. O caixa chora.' },
      { l: 'Parcelar o reajuste', e: { caixa: -0.2, apr: { capital: 1, leste: 1 }, risk: { contas: 2 } }, r: 'O reajuste é parcelado. Os professores aceitam. A folha respira.' },
      { l: 'Negar o reajuste', e: { apr: { capital: -3, leste: -3 }, alerj: -3, risk: { contas: 4, saneamento: 3 }, trust: { lucia: -5 } }, r: 'O reajuste é negado. A greve começa. O ano letivo para.' }
    ] },
  { id: 't6_servidores_saude', t: 6, from: 'Saúde', who: 'Dra. Beatriz Nunes', subj: 'Servidores da saúde: piso salarial',
    body: 'Os servidores da saúde pedem piso salarial. A rede tem 18 mil funcionários. O custo é de R$ 300 milhões.\n\nA saúde não pode parar. O caixa também não.',
    opts: [
      { l: 'Conceder o piso', e: { caixa: -0.3, apr: { capital: 2, baixada: 2 }, alerj: 2, risk: { contas: 4 }, trust: { beatriz: 4 } }, r: 'O piso sai. A saúde respira. A folha chora.' },
      { l: 'Conceder metade', e: { caixa: -0.15, apr: { capital: 1, baixada: 1 }, risk: { contas: 2 } }, r: 'Metade do piso sai. A categoria aceita. Por enquanto.' },
      { l: 'Negar o piso', e: { apr: { capital: -2, baixada: -2 }, alerj: -2, risk: { contas: 4, saneamento: 3 }, trust: { beatriz: -4 } }, r: 'O piso é negado. A greve começa. A saúde para.' }
    ] },
  { id: 't6_servidores_pm', t: 6, from: 'Segurança', who: 'Cel. Ricardo Braga', subj: 'PM: reajuste e equipamento',
    body: 'A PM pede reajuste de 12% e substituição dos coletes vencidos. O efetivo está com metade do equipamento de 2018.\n\nO colete vencido não protege. O salário vencido não motiva.',
    opts: [
      { l: 'Dar reajuste e equipamento', e: { caixa: -0.3, seg: 4, apr: { capital: 1 }, trust: { braga: 5 }, risk: { contas: 4, seguranca: -4 } }, r: 'A PM recebe os dois. A rua sente. O caixa também.' },
      { l: 'Comprar só os coletes', e: { caixa: -0.1, seg: 2, risk: { seguranca: -2 } }, r: 'Os coletes chegam. O salário não. A corporação agradece pela metade.' },
      { l: 'Prometer para depois', e: { seg: -3, trust: { braga: -4 }, risk: { seguranca: 4 } }, r: 'A promessa fica para depois. A insatisfação, para agora.' }
    ] },
  { id: 't6_servidores_administrativo', t: 6, from: 'Chefia de Gabinete', who: 'Dra. Vânia Porto', subj: 'Servidores administrativos: greve de advertência',
    body: 'Os servidores administrativos fizeram greve de advertência. A pauta é reajuste e condições de trabalho. O Palácio funcionou no improviso.\n\nO improviso tem prazo de validade. O reajuste também.',
    opts: [
      { l: 'Negociar com a categoria', e: { caixa: -0.15, apr: { capital: 2 }, alerj: 1, risk: { contas: 2 } }, r: 'O acordo sai. A categoria volta. A conta fica.' },
      { l: 'Terceirizar serviços', e: { caixa: -0.1, esc: 2, risk: { contas: 2 } }, r: 'A terceirização sai. A empresa cobra. O serviço piora.' },
      { l: 'Ignorar a greve', e: { apr: { capital: -2 }, alerj: -2, risk: { contas: 4 } }, r: 'A greve continua. O Palácio para. A população reclama.' }
    ] },
  /* ---------- T6 · Açu ---------- */
  { id: 't6_acu_licenca', t: 6, from: 'Ambiente', who: 'Dr. Caio Mendes', subj: 'Porto do Açu: licença ambiental',
    body: 'O Porto do Açu pede licença ambiental para expandir. O IBAMA quer estudo. O empresário quer celeridade. A costa quer proteção.\n\nA licença é um papel. A costa é um bioma.',
    opts: [
      { l: 'Aprovar com contrapartidas', e: { caixa: 0.1, apr: { norte: 3 }, alerj: 2, chain: { acu: 1 }, risk: { ambiente: -3 }, trust: { caio: 2 } }, r: 'A licença sai. O porto avança. A costa respira.' },
      { l: 'Exigir estudo completo', e: { caixa: -0.05, bras: -2, apr: { norte: 1 }, risk: { ambiente: -2 } }, r: 'O estudo é exigido. O porto espera. A costa também.' },
      { l: 'Negar a licença', e: { caixa: -0.1, apr: { norte: -3 }, alerj: -2, risk: { ambiente: -4 } }, r: 'A licença é negada. O empresário processa. O emprego não vem.' }
    ] },
  { id: 't6_acu_pescadores', t: 6, from: 'Ambiente', who: 'Dr. Caio Mendes', subj: 'Pescadores do Açu: compensação',
    body: 'Os pescadores do Açu pedem compensação pela expansão do porto. A pesca diminui. O porto cresce. A conta é do estado.\n\nA compensação custa R$ 50 milhões. A não-compensação custa votos.',
    opts: [
      { l: 'Pagar a compensação', e: { caixa: -0.15, apr: { norte: 3 }, chain: { acu: 1 }, risk: { ambiente: -4 }, trust: { caio: 3 } }, r: 'A compensação sai. Os pescadores aceitam. O porto avança.' },
      { l: 'Negociar com o empresário', e: { caixa: -0.05, apr: { norte: 2 }, alerj: 1 }, r: 'O empresário paga parte. Os pescadores aceitam. A conta fica.' },
      { l: 'Negar a compensação', e: { apr: { norte: -4 }, risk: { ambiente: 3 } }, r: 'A compensação é negada. Os pescadores protestam. O porto avança.' }
    ] },
  { id: 't6_acu_emprego', t: 6, from: 'Ambiente', who: 'Dr. Caio Mendes', subj: 'Empregos no Açu: 2.000 vagas',
    body: 'O Porto do Açu promete 2.000 empregos. A população quer saber quando. O empresário diz que depende da licença.\n\nO emprego é uma promessa. A licença é um papel. O tempo é o inimigo.',
    opts: [
      { l: 'Acelerar a licença', e: { caixa: 0.1, apr: { norte: 4 }, alerj: 2, chain: { acu: 1 }, flags: { acu_empregos: true }, risk: { ambiente: 2 } }, r: 'A licença acelera. O porto avança. O emprego vem.' },
      { l: 'Exigir contrapartida', e: { caixa: 0.05, apr: { norte: 2 }, alerj: 1, risk: { ambiente: -2 } }, r: 'A contrapartida é exigida. O empresário aceita. O emprego vem devagar.' },
      { l: 'Deixar o mercado resolver', e: { apr: { norte: -2 }, risk: { ambiente: 3 } }, r: 'O mercado resolve. Devagar. O emprego não vem.' }
    ] },
  { id: 't6_acu_royalty', t: 6, from: 'Ambiente', who: 'Dr. Caio Mendes', subj: 'Royalties do Açu: quem recebe?',
    body: 'Os royalties do Açu estão em disputa. O estado quer a maior parte. Os municípios querem a sua. O empresário quer pagar menos.\n\nO royalty é uma fatia. A fatia tem dono. O dono é quem mais grita.',
    opts: [
      { l: 'Ficar com a maior parte', e: { caixa: 0.3, apr: { norte: -3 }, alerj: -2 }, r: 'O estado fica com mais. Os municípios reclamam. O empresário sorri.' },
      { l: 'Dividir com os municípios', e: { caixa: 0.1, apr: { norte: 3 }, alerj: 2, chain: { acu: 1 } }, r: 'A divisão sai. Os municípios aceitam. O estado perde.' },
      { l: 'Criar fundo de desenvolvimento', e: { caixa: 0.05, apr: { norte: 2 }, risk: { ambiente: -2 } }, r: 'O fundo é criado. O dinheiro é investido. A costa agradece.' }
    ] },
  /* ---------- T7 · 13º ---------- */
  { id: 't7_decimo_parcela', t: 7, from: 'Fazenda', who: 'Dr. Otávio Salles', subj: '13º: parcelar em duas vezes',
    body: 'A Fazenda propõe parcelar o 13º em duas vezes. O caixa aguenta. Os servidores, não.\n\nO comércio já calculou o impacto. O sindicato já calculou a greve.',
    opts: [
      { l: 'Parcelar em duas vezes', e: { caixa: 0.3, apr: { capital: -2, baixada: -1 }, risk: { contas: 4 }, trust: { marta: -3 } }, r: 'O 13º é parcelado. O comércio reclama. O sindicato agenda assembleia.' },
      { l: 'Pagar integralmente', e: { caixa: -0.5, apr: { capital: 2, baixada: 1 }, risk: { contas: -4 }, trust: { marta: 4 } }, r: 'O 13º cai inteiro. O servidor comemora. O caixa faz regime.' },
      { l: 'Pagar metade agora', e: { caixa: -0.2, apr: { capital: -1 }, risk: { contas: 2 } }, r: 'Metade cai. A outra metade vira promessa de janeiro.' }
    ] },
  { id: 't7_decimo_banco', t: 7, from: 'Fazenda', who: 'Dr. Otávio Salles', subj: 'Empréstimo para o 13º',
    body: 'O banco oferece um empréstimo para pagar o 13º. O juro é alto, o prazo é curto e a garantia é a receita do próximo ano.\n\nO próximo ano ainda não votou. O banco já cobrou.',
    opts: [
      { l: 'Aceitar o empréstimo', e: { caixa: 0.6, bras: -2, future: [{ t: 2, e: { caixa: -0.8 } }], risk: { contas: 3 } }, r: 'O dinheiro entra. O 13º sai. A dívida fica.' },
      { l: 'Recusar e parcelar', e: { caixa: -0.3, apr: { capital: -2 }, risk: { contas: 4 } }, r: 'O empréstimo é recusado. O 13º é parcelado. O sindicato também.' },
      { l: 'Negociar taxa menor', e: { caixa: 0.3, future: [{ t: 2, e: { caixa: -0.4 } }], risk: { contas: 2 } }, r: 'O banco reduz a taxa. O juro continua. O gerente sorri.' }
    ] },
  { id: 't7_decimo_fornecedor', t: 7, from: 'Fazenda', who: 'Dr. Otávio Salles', subj: 'Fornecedores pararam de entregar',
    body: 'Três fornecedores pararam de entregar merenda, remédio e material de limpeza. A dívida é de R$ 280 milhões.\n\nSem merenda, a escola fecha. Sem remédio, o hospital fecha. Sem material, ninguém limpa o que fechou.',
    opts: [
      { l: 'Pagar os fornecedores e garantir merenda', e: { caixa: -0.3, apr: { capital: 1, baixada: 1 }, flags: { merenda_ok: true }, risk: { contas: -4, saneamento: -2 } }, r: 'A dívida é paga. A merenda volta às escolas. O caixa fica menor e mais limpo.' },
      { l: 'Priorizar merenda e remédio', e: { caixa: -0.15, apr: { capital: 2 }, flags: { merenda_ok: true }, risk: { contas: -2 } }, r: 'A merenda e o remédio chegam às escolas e hospitais. O material de limpeza fica na fila.' },
      { l: 'Rolar a dívida', e: { caixa: 0.1, risk: { contas: 4, saneamento: 3 }, esc: 2 }, r: 'A dívida rola. Os fornecedores também.' }
    ] },
  { id: 't7_decimo_greve', t: 7, from: 'Fazenda', who: 'Dr. Otávio Salles', subj: 'Greve dos servidores no 13º',
    body: 'Os servidores ameaçam greve se o 13º não for pago integralmente. A categoria está mobilizada. O comércio está apavorado.\n\nA greve é uma alavanca. O 13º é o fulcro.',
    opts: [
      { l: 'Pagar integralmente', e: { caixa: -0.5, apr: { capital: 2, baixada: 1 }, risk: { contas: -4 }, trust: { marta: 4 } }, r: 'O 13º cai inteiro. O servidor comemora. O caixa faz regime.' },
      { l: 'Negociar parcelamento', e: { caixa: -0.2, apr: { capital: -1 }, risk: { contas: 2 }, trust: { marta: -2 } }, r: 'O parcelamento sai. A categoria aceita. Por enquanto.' },
      { l: 'Não pagar', e: { apr: { capital: -4, baixada: -3 }, risk: { contas: 6 }, esc: 3 }, r: 'O 13º não sai. A greve começa. O caixa respira.' }
    ] },
  /* ---------- T7 · CPI ---------- */
  { id: 't7_cpi_transporte', t: 7, from: 'ALERJ', who: 'Dep. Sérgio Vilela', subj: 'CPI dos transportes: depoimentos',
    body: 'A CPI dos transportes começa a ouvir depoimentos. A concessionária é a primeira. O contrato tem 800 páginas. Ninguém leu.\n\nA CPI quer respostas. A concessionária quer tempo. O passageiro quer o trem.',
    opts: [
      { l: 'Cooperar com a CPI', e: { bras: 2, alerj: -1, trust: { mauro: 3 } }, r: 'A CPI avança. A concessionária é ouvida. O trem não.' },
      { l: 'Contestar a CPI', e: { alerj: -3, esc: 2 }, r: 'A contestação sai. A CPI vira notícia. A notícia vira capa.' },
      { l: 'Ignorar a CPI', e: { alerj: -4, esc: 3, risk: { contas: 3 } }, r: 'A CPI continua. O governo não. A imprensa cobra.' }
    ] },
  { id: 't7_cpi_saude', t: 7, from: 'ALERJ', who: 'Dep. Sérgio Vilela', subj: 'CPI da saúde: contratos suspeitos',
    body: 'A CPI da saúde investiga contratos de medicamentos. Três fornecedores são suspeitos. A Secretaria diz que é rotina.\n\nA rotina tem R$ 120 milhões. A CPI quer saber para onde foram.',
    opts: [
      { l: 'Abrir os contratos', e: { bras: 3, alerj: -1, esc: -2, trust: { beatriz: 3 } }, r: 'Os contratos são abertos. A CPI encontra pouco. O pouco é corrigido.' },
      { l: 'Contestar a CPI', e: { alerj: -3, esc: 3 }, r: 'A contestação sai. A CPI vira notícia. A notícia vira capa.' },
      { l: 'Ignorar a CPI', e: { alerj: -4, esc: 4, risk: { contas: 3 } }, r: 'A CPI continua. O governo não. A imprensa cobra.' }
    ] },
  { id: 't7_cpi_obra', t: 7, from: 'ALERJ', who: 'Dep. Sérgio Vilela', subj: 'CPI das obras: sobrepreço',
    body: 'A CPI das obras investiga sobrepreço em três obras. A Secretaria de Obras diz que é adequação. A CPI diz que é fraude.\n\nA adequação custa R$ 80 milhões. A fraude custa o mandato.',
    opts: [
      { l: 'Abrir os contratos', e: { bras: 3, alerj: -1, esc: -2, trust: { braga: 2 } }, r: 'Os contratos são abertos. A CPI encontra pouco. O pouco é corrigido.' },
      { l: 'Contestar a CPI', e: { alerj: -3, esc: 3 }, r: 'A contestação sai. A CPI vira notícia. A notícia vira capa.' },
      { l: 'Ignorar a CPI', e: { alerj: -4, esc: 4, risk: { contas: 3 } }, r: 'A CPI continua. O governo não. A imprensa cobra.' }
    ] },
  { id: 't7_cpi_depoimento', t: 7, from: 'ALERJ', who: 'Dep. Sérgio Vilela', subj: 'CPI: convocação do secretário',
    body: 'A CPI convocou o secretário de Fazenda para depor. O secretário diz que não tem agenda. A CPI diz que tem intimação.\n\nO depoimento é público. A agenda é privada. O conflito é certo.',
    opts: [
      { l: 'Liberar o secretário', e: { bras: 2, alerj: -1, trust: { otavio: 3 } }, r: 'O secretário depõe. A CPI ouve. A agenda espera.' },
      { l: 'Contestar a convocação', e: { alerj: -3, esc: 2 }, r: 'A contestação sai. A CPI vira notícia. A notícia vira capa.' },
      { l: 'Ignorar a convocação', e: { alerj: -4, esc: 3, risk: { contas: 3 } }, r: 'A CPI continua. O governo não. A imprensa cobra.' }
    ] }
];
