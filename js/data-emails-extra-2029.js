/* ============================================================
   POLITICS 27 — variantes extras de 2029 (T9 a T12)
   ============================================================ */

const EMAILS_EXTRA_2029 = [
  /* ---------- T8 · Chuva ---------- */
  { id: 't8_chuva_serra', t: 8, from: 'Defesa Civil', who: 'Cel. Ricardo Braga', subj: 'Serra: nova frente fria e 400 famílias',
    body: 'Uma frente fria deve atingir a Serra nas próximas 72 horas. A Defesa Civil mapeou 400 famílias em área de risco.\n\nO abrigo tem 120 vagas. A chuva tem 400.',
    opts: [
      { l: 'Abrir abrigos e remover famílias', e: { caixa: -0.12, apr: { serrana: 3 }, risk: { encostas: -5 }, trust: { braga: 4 } }, r: 'As famílias saem. A chuva vem. A Serra agradece.' },
      { l: 'Reforçar a contenção', e: { caixa: -0.2, apr: { serrana: 2 }, flags: { encostas: true }, risk: { encostas: -7 } }, r: 'A contenção chega. A chuva vem. A encosta segura.' },
      { l: 'Pedir calma à população', e: { apr: { serrana: -3 }, risk: { encostas: 6 } }, r: 'A população fica. A chuva vem. O morro desce.' }
    ] },
  { id: 't8_chuva_baixada', t: 8, from: 'Defesa Civil', who: 'Cel. Ricardo Braga', subj: 'Baixada: rio transbordou em três cidades',
    body: 'O Rio Iguaçu transbordou em três cidades da Baixada. A água já chegou às casas. A Defesa Civil pede barcos.\n\nA prefeitura pede ajuda. O estado pede paciência. A água não pede nada.',
    opts: [
      { l: 'Mobilizar barcos e abrigos', e: { caixa: -0.2, apr: { baixada: 4 }, risk: { saneamento: -5 }, trust: { braga: 3 } }, r: 'Os barcos chegam. As famílias saem. A água baixa.' },
      { l: 'Pedir ajuda federal', e: { caixa: -0.05, bras: -1, apr: { baixada: 2 } }, r: 'Brasília manda equipe. A equipe chega depois da água.' },
      { l: 'Aguardar a água baixar', e: { apr: { baixada: -4 }, risk: { saneamento: 5 } }, r: 'A água baixa. A revolta não.' }
    ] },
  { id: 't8_chuva_niteroi', t: 8, from: 'Defesa Civil', who: 'Cel. Ricardo Braga', subj: 'Niterói: deslizamento em Charitas',
    body: 'Um deslizamento atingiu seis casas em Charitas. Há feridos e desaparecidos. O prefeito pede máquinas.\n\nA cidade está em choque. A imprensa está no local. A Defesa Civil está no limite.',
    opts: [
      { l: 'Operação de resgate', e: { caixa: -0.25, apr: { leste: 4 }, seg: 1, trust: { braga: 4 } }, r: 'Os bombeiros trabalham. A cidade reconhece. A dor fica.' },
      { l: 'Obras emergenciais', e: { caixa: -0.4, apr: { leste: 4 }, flags: { encostas: true }, risk: { encostas: -6 } }, r: 'As obras começam. A cidade respira. O morro espera.' },
      { l: 'Aguardar o relatório', e: { apr: { leste: -5 }, esc: 4, risk: { encostas: 4 } }, r: 'O relatório chega. A cidade já enterrou os mortos.' }
    ] },
  { id: 't8_chuva_sul', t: 8, from: 'Defesa Civil', who: 'Cel. Ricardo Braga', subj: 'Sul: enchente e isolamento de distritos',
    body: 'A enchente isolou três distritos no Sul fluminense. A água levou pontes e estradas. O abastecimento está comprometido.\n\nO helicóptero é a única ligação. O combustível é limitado.',
    opts: [
      { l: 'Enviar helicópteros e suprimentos', e: { caixa: -0.2, apr: { sul: 4 }, trust: { braga: 3 } }, r: 'Os helicópteros chegam. Os suprimentos também. Os distritos respiram.' },
      { l: 'Reconstruir as pontes', e: { caixa: -0.3, apr: { sul: 3 }, risk: { mobilidade: -4 } }, r: 'As pontes são reconstruídas. A água baixa. A ligação volta.' },
      { l: 'Esperar a água baixar', e: { apr: { sul: -4 }, risk: { mobilidade: 4 } }, r: 'A água baixa. Os distritos continuam isolados.' }
    ] },
  /* ---------- T8 · Baía ---------- */
  { id: 't8_baia_esgoto', t: 8, from: 'Ambiente', who: 'Dr. Caio Mendes', subj: 'Baía: mancha de esgoto em Niterói',
    body: 'Uma mancha de esgoto apareceu na praia de Icaraí. Os banhistas saíram. Os comerciantes protestaram. A Cedae diz que é chuva.\n\nA Baía está no seu programa de governo. A promessa está no seu gabinete.',
    opts: [
      { l: 'Iniciar obra de tratamento', e: { caixa: -0.4, apr: { leste: 3, baixada: 2 }, chain: { baia: 1 }, risk: { saneamento: -5, ambiente: -4 }, trust: { caio: 4 } }, r: 'A obra começa. A mancha diminui. A Baía respira.' },
      { l: 'Multar a Cedae', e: { caixa: 0.1, apr: { leste: 1 }, alerj: 1, risk: { ambiente: 2 } }, r: 'A multa sai. A mancha fica. A Cedae recorre.' },
      { l: 'Culpar a chuva', e: { apr: { leste: -3 }, risk: { ambiente: 4 } }, r: 'A chuva é culpada. A mancha continua. A Baía não perdoa.' }
    ] },
  { id: 't8_baia_pescador', t: 8, from: 'Ambiente', who: 'Dr. Caio Mendes', subj: 'Pescadores da Baía: peixe contaminado',
    body: 'Os pescadores da Baía estão com o peixe contaminado. A venda caiu. A renda também. O MP quer interditara pesca.\n\nA interdição protege a saúde. A não-interdição protege o emprego. O peixe não opina.',
    opts: [
      { l: 'Interditar a pesca e indenizar', e: { caixa: -0.2, apr: { baixada: 2, leste: 2 }, chain: { baia: 1 }, risk: { ambiente: -3 }, trust: { caio: 3 } }, r: 'A pesca é interditada. Os pescadores recebem. A saúde agradece.' },
      { l: 'Criar programa de renda', e: { caixa: -0.15, apr: { baixada: 3 }, risk: { ambiente: -2 } }, r: 'O programa sai. Os pescadores recebem. A pesca continua.' },
      { l: 'Ignorar a contaminação', e: { apr: { baixada: -3 }, esc: 3, risk: { ambiente: 4 } }, r: 'A contaminação continua. A população adoece. A imprensa cobra.' }
    ] },
  { id: 't8_baia_empresa', t: 8, from: 'Ambiente', who: 'Dr. Caio Mendes', subj: 'Empresa quer operar na Baía sem licença',
    body: 'Uma empresa quer operar um terminal na Baía sem licença ambiental. O investimento é de R$ 1 bilhão. O passivo é incalculável.\n\nO emprego é real. A licença é papel. A Baía é paciente terminal.',
    opts: [
      { l: 'Exigir licença completa', e: { caixa: -0.05, apr: { leste: 2 }, chain: { baia: 1 }, risk: { ambiente: -4 }, trust: { caio: 4 } }, r: 'A licença é exigida. A empresa espera. A Baía respira.' },
      { l: 'Autorizar com contrapartidas', e: { caixa: 0.2, apr: { leste: 3, baixada: 1 }, alerj: 2, risk: { ambiente: 2 } }, r: 'A autorização sai. A empresa investe. A Baía espera.' },
      { l: 'Negar a operação', e: { caixa: -0.1, apr: { leste: -2 }, alerj: -2, risk: { ambiente: -5 } }, r: 'A operação é negada. A empresa processa. A Baía respira.' }
    ] },
  { id: 't8_baia_fiscal', t: 8, from: 'Ambiente', who: 'Dr. Caio Mendes', subj: 'Fiscalização da Baía: 12 empresas irregulares',
    body: 'A fiscalização encontrou 12 empresas despejando esgoto na Baía. A multa é de R$ 200 milhões. As empresas querem negociar.\n\nA negociação pode salvar empregos. A multa pode salvar a Baía. O tempo pode salvar as duas.',
    opts: [
      { l: 'Multar e exigir tratamento', e: { caixa: 0.2, apr: { baixada: 2, leste: 2 }, alerj: 2, chain: { baia: 1 }, risk: { ambiente: -5 }, trust: { caio: 4 } }, r: 'As multas saem. As empresas tratam. A Baía respira.' },
      { l: 'Negociar prazo', e: { caixa: 0.1, apr: { baixada: 1 }, risk: { ambiente: -2 } }, r: 'O prazo é negociado. As empresas tratam. Devagar.' },
      { l: 'Suspender a fiscalização', e: { caixa: -0.1, esc: 4, risk: { ambiente: 6 } }, r: 'A fiscalização para. O esgoto continua. A Baía não.' }
    ] },
  /* ---------- T8 · Saúde ---------- */
  { id: 't8_saude_fila', t: 8, from: 'Saúde', who: 'Dra. Beatriz Nunes', subj: 'Fila da saúde: 12 mil pacientes',
    body: 'A fila da saúde chegou a 12 mil pacientes. A espera média é de 8 meses. A rede está no limite.\n\nO programa de saúde prometido em campanha ainda não saiu do papel. A fila não espera.',
    opts: [
      { l: 'Lançar o programa de saúde', e: { caixa: -0.4, apr: { capital: 3, baixada: 3 }, flags: { saude_ok: true }, risk: { saneamento: -5 }, trust: { beatriz: 5 } }, r: 'O programa sai. A fila diminui. A promessa é cumprida.' },
      { l: 'Contratar mais médicos', e: { caixa: -0.25, apr: { capital: 2, baixada: 2 }, risk: { contas: 2 } }, r: 'Os médicos chegam. A fila diminui. A folha cresce.' },
      { l: 'Criar mutirão', e: { caixa: -0.1, apr: { capital: 1, baixada: 1 } }, r: 'O mutirão sai. A fila diminui. Por enquanto.' }
    ] },
  { id: 't8_saude_dengue', t: 8, from: 'Saúde', who: 'Dra. Beatriz Nunes', subj: 'Dengue: 8 mil casos em três semanas',
    body: 'O estado registrou 8 mil casos de dengue em três semanas. Os hospitais estão lotados. A vacina está em falta.\n\nO mosquito não espera a licitação. A população também não.',
    opts: [
      { l: 'Campanha de vacinação emergencial', e: { caixa: -0.3, apr: { capital: 3, baixada: 3 }, risk: { saneamento: -5 }, trust: { beatriz: 4 } }, r: 'A campanha começa. A fila diminui. O mosquito resiste.' },
      { l: 'Hospitais de campanha', e: { caixa: -0.5, apr: { capital: 3, baixada: 4 }, risk: { saneamento: -4 } }, r: 'Os hospitais abrem. A população respira. A conta chega.' },
      { l: 'Negar a gravidade', e: { apr: { capital: -4, baixada: -4 }, esc: 4, risk: { saneamento: 5 } }, r: 'O surto cresce. A população cobra. A oposição também.' }
    ] },
  { id: 't8_saude_hospital', t: 8, from: 'Saúde', who: 'Dra. Beatriz Nunes', subj: 'Hospital Getúlio Vargas: falta de insumos',
    body: 'O Hospital Getúlio Vargas está sem insumos básicos. As cirurgias foram suspensas. Os pacientes estão no corredor.\n\nO fornecedor cobra R$ 40 milhões. O hospital cobra urgência. A fila cobra vida.',
    opts: [
      { l: 'Pagar o fornecedor', e: { caixa: -0.25, apr: { capital: 3 }, risk: { saneamento: -4 }, trust: { beatriz: 4 } }, r: 'Os insumos chegam. As cirurgias voltam. A fila diminui.' },
      { l: 'Fazer compra emergencial', e: { caixa: -0.35, apr: { capital: 2 }, esc: 2 }, r: 'A compra sai. Os insumos chegam. O contrato é suspeito.' },
      { l: 'Transferir pacientes', e: { caixa: -0.1, apr: { capital: -2 }, risk: { saneamento: 3 } }, r: 'Os pacientes são transferidos. A fila aumenta. O hospital continua vazio.' }
    ] },
  { id: 't8_saude_vacina', t: 8, from: 'Saúde', who: 'Dra. Beatriz Nunes', subj: 'Vacina da gripe: 60% da meta',
    body: 'A campanha de vacinação da gripe atingiu 60% da meta. A cobertura é insuficiente. O inverno está chegando.\n\nA população idosa é a mais vulnerável. A fila é a mais visível.',
    opts: [
      { l: 'Intensificar a campanha', e: { caixa: -0.15, apr: { capital: 2, baixada: 2 }, risk: { saneamento: -3 }, trust: { beatriz: 3 } }, r: 'A campanha intensifica. A cobertura sobe. A gripe recua.' },
      { l: 'Levar vacina às escolas', e: { caixa: -0.1, apr: { capital: 1, leste: 2 } }, r: 'As escolas recebem. As crianças vacinam. A cobertura sobe.' },
      { l: 'Aceitar a cobertura', e: { apr: { capital: -1 }, risk: { saneamento: 3 } }, r: 'A cobertura é aceita. A gripe chega. A fila cresce.' }
    ] },
  /* ---------- T9 · Base ---------- */
  { id: 't9_base_emendas', t: 9, from: 'ALERJ', who: 'Dep. Sérgio Vilela', subj: 'Base aliada: R$ 500 milhões em emendas',
    body: 'A base aliada quer R$ 500 milhões em emendas para garantir a governabilidade no último ano. Sem elas, o governo trava.\n\nA conta é alta. A alternativa é a paralisia.',
    opts: [
      { l: 'Aceitar as emendas', e: { caixa: -0.5, alerj: 4, apr: { capital: -2 } }, r: 'A base recebe. O governo anda. O caixa sente.' },
      { l: 'Negociar metade', e: { caixa: -0.25, alerj: 2 }, r: 'A base aceita metade. A outra metade vira discurso.' },
      { l: 'Recusar e governar por decreto', e: { alerj: -3, apr: { capital: 1 } }, r: 'Você recusa. A base reage. O governo trava.' }
    ] },
  { id: 't9_base_cargos', t: 9, from: 'Chefia de Gabinete', who: 'Dra. Vânia Porto', subj: 'Cargos comissionados: a base quer mais',
    body: 'A base quer 200 cargos comissionados para apoiar o governo no último ano. O Palácio tem 150 vagas.\n\nOs cargos são a moeda da política. A moeda está escassa.',
    opts: [
      { l: 'Entregar os cargos', e: { caixa: -0.1, alerj: 3, apr: { capital: -1 }, esc: 2 }, r: 'Os cargos saem. A base apoia. A imprensa cobra.' },
      { l: 'Entregar metade', e: { caixa: -0.05, alerj: 1 }, r: 'Metade dos cargos sai. A base aceita. Por enquanto.' },
      { l: 'Recusar', e: { alerj: -2, apr: { capital: 1 } }, r: 'Os cargos são negados. A base reclama. O governo anda.' }
    ] },
  { id: 't9_base_senado', t: 9, from: 'Brasília / Fazenda', who: 'Dr. Otávio Salles', subj: 'Senado: apoio para a reeleição',
    body: 'O Senado quer apoio do governo em troca de emendas para o estado. A negociação é pública. O apoio é privado.\n\nO senador quer a foto. O governador quer o dinheiro. O eleitor quer saber.',
    opts: [
      { l: 'Apoiar o senador', e: { caixa: 0.1, bras: 3, alerj: 1, esc: 2 }, r: 'O apoio é dado. O senador agradece. A imprensa pergunta.' },
      { l: 'Negociar emendas', e: { caixa: 0.2, bras: 2, alerj: 1 }, r: 'As emendas saem. O apoio é discreto. O senador sorri.' },
      { l: 'Recusar o apoio', e: { bras: -2, alerj: -1 }, r: 'O apoio é negado. O senador reclama. Brasília anota.' }
    ] },
  /* ---------- T9 · Orçamento ---------- */
  { id: 't9_orcamento_royalties', t: 9, from: 'Fazenda', who: 'Dr. Otávio Salles', subj: 'Royalties acima do previsto: R$ 300 milhões',
    body: 'Os royalties vieram R$ 300 milhões acima do previsto. A base quer gastar. A Fazenda quer guardar. O Norte quer investir.\n\nDinheiro inesperado sempre tem dono. O dono sempre tem pressa.',
    opts: [
      { l: 'Guardar para o 13º', e: { risk: { contas: -5 }, trust: { otavio: 4 } }, r: 'O dinheiro fica parado. O 13º agradece. A base reclama.' },
      { l: 'Investir no Norte', e: { caixa: -0.1, apr: { norte: 3 }, risk: { contas: 2 } }, r: 'O investimento sai. O Norte aplaude. A planilha aperta.' },
      { l: 'Usar para gastos correntes', e: { caixa: 0.2, risk: { contas: 4 } }, r: 'O dinheiro entra no fluxo. O fluxo agradece. O futuro, nem.' }
    ] },
  { id: 't9_orcamento_corte', t: 9, from: 'Fazenda', who: 'Dr. Otávio Salles', subj: 'Corte de R$ 700 milhões no último ano',
    body: 'A Fazenda pede um corte de R$ 700 milhões para fechar o último ano. A base quer cortar a Saúde. A Saúde quer cortar a Educação.\n\nO corte é uma faca. A mão que segura é sua.',
    opts: [
      { l: 'Cortar gastos correntes', e: { caixa: 0.4, apr: { capital: -1 }, alerj: -2, risk: { contas: -4 } }, r: 'O corte sai. A base reclama. O caixa respira.' },
      { l: 'Cortar investimentos', e: { caixa: 0.5, apr: { capital: -2, baixada: -2 }, risk: { contas: -3, ambiente: 3 } }, r: 'O corte sai. As obras param. O futuro reclama.' },
      { l: 'Recusar o corte', e: { caixa: -0.2, bras: -3, risk: { contas: 6 } }, r: 'O corte é recusado. Brasília cobra. O caixa sente.' }
    ] },
  { id: 't9_orcamento_servidor', t: 9, from: 'Fazenda', who: 'Dr. Otávio Salles', subj: 'Folha de pagamento: novo limite',
    body: 'A folha de pagamento estourou o limite legal de novo. O Tesouro avisa: ou corta, ou o estado perde certidão.\n\nA certidão é o que permite receber convênio. O convênio é o que permite pagar a folha.',
    opts: [
      { l: 'Congelar contratações', e: { caixa: 0.2, alerj: -2, risk: { contas: -4 }, trust: { otavio: 3 } }, r: 'A folha desacelera. O serviço também. A certidão volta.' },
      { l: 'Negociar com os servidores', e: { caixa: -0.1, alerj: 2, trust: { marta: 3 }, risk: { contas: 2 } }, r: 'O acordo sai. A folha continua alta. O clima melhora.' },
      { l: 'Pegar empréstimo', e: { caixa: 0.4, bras: -2, future: [{ t: 2, e: { caixa: -0.6 } }], risk: { contas: 3 } }, r: 'O banco empresta. A conta do próximo ano já tem dono.' }
    ] },
  { id: 't9_orcamento_investimento', t: 9, from: 'Fazenda', who: 'Dr. Otávio Salles', subj: 'Investimento privado: PPP para escolas',
    body: 'Uma empresa quer construir 50 escolas em PPP. O investimento é de R$ 1 bilhão. O contrato é de 20 anos.\n\nA escola é nova. A dívida é longa. O futuro é incerto.',
    opts: [
      { l: 'Assinar a PPP com linha de crédito local', e: { caixa: 0.1, apr: { capital: 2, baixada: 2, leste: 2 }, alerj: 2, flags: { credito_ok: true }, risk: { contas: 3 } }, r: 'As escolas são prometidas com contrapartida de crédito para fornecedores locais. A dívida fica.' },
      { l: 'Negociar contrapartidas', e: { caixa: 0.05, apr: { capital: 1, baixada: 1 }, risk: { contas: 1 } }, r: 'As contrapartidas saem. A PPP é assinada. A escola vem.' },
      { l: 'Recusar a PPP', e: { apr: { capital: -2, baixada: -2 }, risk: { contas: 2 } }, r: 'A PPP é recusada. As escolas não vêm. O caixa respira.' }
    ] },
  /* ---------- T9 · Royalties ---------- */
  { id: 't9_royalties_barril', t: 9, from: 'Fazenda', who: 'Dr. Otávio Salles', subj: 'Barril em queda: royalties menores',
    body: 'O preço do barril caiu 20%. Os royalties do Norte vão cair. O orçamento já estava apertado.\n\nA queda é global. A conta é local.',
    opts: [
      { l: 'Cortar gastos', e: { caixa: 0.4, apr: { norte: -3 }, alerj: -2 }, r: 'O caixa respira. O Norte reclama.' },
      { l: 'Criar fundo de reserva', e: { caixa: 0.1, risk: { contas: -3 }, trust: { otavio: 3 } }, r: 'O fundo é criado. O caixa respira. O Norte espera.' },
      { l: 'Empréstimo emergencial', e: { caixa: 0.6, bras: -2, future: [{ t: 1, e: { caixa: -1.0 } }] }, r: 'O banco empresta. A dívida cresce.' }
    ] },
  { id: 't9_royalties_fundo', t: 9, from: 'Fazenda', who: 'Dr. Otávio Salles', subj: 'Fundo de royalties: investir ou poupar?',
    body: 'O fundo de royalties tem R$ 500 milhões. A base quer investir em obras. A Fazenda quer poupar para o 13º.\n\nO fundo é uma poupança. A poupança tem prazo. O prazo é político.',
    opts: [
      { l: 'Investir em infraestrutura', e: { caixa: -0.2, apr: { norte: 3, baixada: 2 }, risk: { mobilidade: -3 } }, r: 'O investimento sai. A infraestrutura melhora. O caixa sente.' },
      { l: 'Poupar para o 13º', e: { risk: { contas: -5 }, trust: { otavio: 4 } }, r: 'O dinheiro fica. O 13º agradece. A base reclama.' },
      { l: 'Dividir com municípios', e: { caixa: -0.1, apr: { norte: 2, baixada: 2 }, alerj: 2 }, r: 'A divisão sai. Os municípios agradecem. O estado divide.' }
    ] },
  { id: 't9_royalties_municipios', t: 9, from: 'Fazenda', who: 'Dr. Otávio Salles', subj: 'Municípios cobram royalties na Justiça',
    body: 'Doze municípios cobram na Justiça a partilha dos royalties. A ação pode bloquear R$ 300 milhões do estado.\n\nO bloqueio é imediato. A defesa é demorada. O caixa é curto.',
    opts: [
      { l: 'Negociar acordo', e: { caixa: -0.2, apr: { norte: 2, baixada: 2 }, alerj: 2, risk: { contas: -2 } }, r: 'O acordo sai. Os municípios recebem. O caixa respira.' },
      { l: 'Brigar na Justiça', e: { caixa: -0.1, apr: { norte: -2 }, risk: { contas: 3 } }, r: 'A briga continua. O bloqueio também.' },
      { l: 'Pagar os municípios', e: { caixa: -0.3, apr: { norte: 3 }, alerj: 2 }, r: 'Os municípios recebem. O caixa sente. A paz volta.' }
    ] },
  { id: 't9_royalties_petroleo', t: 9, from: 'Fazenda', who: 'Dr. Otávio Salles', subj: 'Novo campo de petróleo: royalties no futuro',
    body: 'Um novo campo de petróleo foi anunciado na Bacia de Campos. Os royalties só chegam em 2032. O investimento é agora.\n\nO futuro promete. O presente cobra. O governador decide.',
    opts: [
      { l: 'Investir na cadeia produtiva', e: { caixa: -0.3, apr: { norte: 3, leste: 2 }, risk: { ambiente: 2 } }, r: 'O investimento sai. A cadeia cresce. O royalties vem depois.' },
      { l: 'Criar fundo soberano', e: { caixa: -0.1, risk: { contas: -3 }, trust: { otavio: 4 } }, r: 'O fundo é criado. O futuro agradece. O presente espera.' },
      { l: 'Ignorar o anúncio', e: { apr: { norte: -2 }, risk: { ambiente: 3 } }, r: 'O anúncio é ignorado. O futuro também.' }
    ] },
  /* ---------- T10 · Trens ---------- */
  { id: 't10_trens_acidente', t: 10, from: 'Transportes', who: 'Eng. Mauro Tavares', subj: 'Acidente no ramal de Saracuruna',
    body: 'Um trem descarrilou no ramal de Saracuruna. Há feridos. A concessionária culpa a via. A via culpa a concessionária.\n\nA população quer respostas. O trem quer manutenção. O estado quer sair da foto.',
    opts: [
      { l: 'Assumir a operação emergencial', e: { caixa: -0.4, apr: { baixada: 4 }, chain: { trens: 1 }, risk: { mobilidade: -5 }, trust: { mauro: 4 } }, r: 'O estado assume. Os trens voltam. A conta fica.' },
      { l: 'Multar a concessionária', e: { caixa: 0.1, apr: { baixada: 1 }, alerj: 1, risk: { mobilidade: 3 } }, r: 'A multa sai. A concessionária recorre. O trem não volta.' },
      { l: 'Aguardar a investigação', e: { apr: { baixada: -4 }, risk: { mobilidade: 5 } }, r: 'A investigação demora. A população cobra. O trem não volta.' }
    ] },
  { id: 't10_trens_estacao', t: 10, from: 'Transportes', who: 'Eng. Mauro Tavares', subj: 'Estação de Nova Iguaçu: obra parada',
    body: 'A obra da estação de Nova Iguaçu está parada há seis meses. A empreiteira abandonou o canteiro. O contrato está sob suspeita.\n\nA população espera. A obra não. O contrato também não.',
    opts: [
      { l: 'Retomar a obra', e: { caixa: -0.3, apr: { baixada: 3 }, chain: { trens: 1 }, risk: { mobilidade: -4 }, trust: { mauro: 3 } }, r: 'A obra recomeça. A estação avança. A população respira.' },
      { l: 'Licitar nova empreiteira', e: { caixa: -0.1, alerj: 1, risk: { mobilidade: 2 } }, r: 'A licitação sai. A nova empreiteira promete. A obra espera.' },
      { l: 'Cancelar a obra', e: { apr: { baixada: -3 }, risk: { mobilidade: 4 } }, r: 'A obra é cancelada. O canteiro fica. A população reclama.' }
    ] },
  { id: 't10_trens_metro', t: 10, from: 'Transportes', who: 'Eng. Mauro Tavares', subj: 'Metrô: linha 3 até a Baixada',
    body: 'O projeto da linha 3 do metrô até a Baixada está pronto. O custo é de R$ 3 bilhões. O prazo é de 10 anos.\n\nO projeto é antigo. A promessa é nova. O eleitor é o mesmo.',
    opts: [
      { l: 'Iniciar a linha 3', e: { caixa: -0.5, apr: { baixada: 5, capital: 2 }, chain: { trens: 1 }, risk: { mobilidade: -6 } }, r: 'As obras começam. A linha 3 avança. O metrô ainda não.' },
      { l: 'Fazer PPP', e: { caixa: -0.1, alerj: 2, chain: { trens: 1 }, risk: { mobilidade: 2 } }, r: 'A PPP é assinada. O projeto avança. O contrato tem 400 páginas.' },
      { l: 'Adiar', e: { apr: { baixada: -2 }, risk: { mobilidade: 5 } }, r: 'O projeto volta para a gaveta. A gaveta já tem metrô.' }
    ] },
  { id: 't10_trens_barca', t: 10, from: 'Transportes', who: 'Eng. Mauro Tavares', subj: 'Barcas: nova tarifa e frota velha',
    body: 'A concessionária das barcas quer reajustar a tarifa em 20%. A frota tem 30 anos. Niterói reclama.\n\nO contrato permite. A paciência não.',
    opts: [
      { l: 'Subsidiar e congelar a tarifa', e: { caixa: -0.2, apr: { leste: 3, baixada: 2 }, chain: { trens: 1 }, flags: { passagem_ok: true }, risk: { mobilidade: -3 }, recurring: [{ id: 'congelamento_tarifa', label: 'Congelamento da tarifa de transporte', monthly: -55, until: 14 }] }, r: 'A tarifa congela com subsídio mensal. A barca lota. A conta fica.' },
      { l: 'Autorizar o reajuste', e: { caixa: 0.05, apr: { leste: -2 }, risk: { mobilidade: 3 } }, r: 'O reajuste passa. O passageiro paga. A barca continua.' },
      { l: 'Licitar a operação', e: { caixa: 0.1, alerj: 2, chain: { trens: 1 }, risk: { mobilidade: 2 } }, r: 'A licitação sai. A nova empresa promete. A antiga processa.' }
    ] },
  /* ---------- T10 · Trabalho ---------- */
  { id: 't10_trabalho_professores', t: 10, from: 'Educação', who: 'Profa. Lúcia Andrade', subj: 'Professores: greve às vésperas da eleição',
    body: 'Os professores ameaçam greve às vésperas da eleição. A pauta é reajuste. O governo não quer greve na foto.\n\nA greve é política. A educação também.',
    opts: [
      { l: 'Conceder o reajuste', e: { caixa: -0.35, apr: { capital: 3, leste: 2 }, alerj: 2, risk: { contas: 4 }, trust: { lucia: 4 } }, r: 'O reajuste sai. A greve não vem. A folha chora.' },
      { l: 'Negociar acordo parcial', e: { caixa: -0.15, apr: { capital: 1, leste: 1 }, risk: { contas: 2 } }, r: 'O acordo sai. A greve espera. Por enquanto.' },
      { l: 'Ignorar a ameaça', e: { apr: { capital: -3, leste: -3 }, alerj: -3, risk: { contas: 4 }, trust: { lucia: -5 } }, r: 'A greve começa. A eleição se aproxima. A foto é ruim.' }
    ] },
  { id: 't10_trabalho_saude', t: 10, from: 'Saúde', who: 'Dra. Beatriz Nunes', subj: 'Saúde: greve de enfermeiros',
    body: 'Os enfermeiros entraram em greve. A pauta é piso salarial e condições de trabalho. Os hospitais funcionam no mínimo.\n\nA saúde não pode parar. A greve já parou.',
    opts: [
      { l: 'Conceder o piso', e: { caixa: -0.3, apr: { capital: 2, baixada: 2 }, alerj: 2, risk: { contas: 4 }, trust: { beatriz: 4 } }, r: 'O piso sai. A greve acaba. A folha chora.' },
      { l: 'Negociar acordo parcial', e: { caixa: -0.15, apr: { capital: 1, baixada: 1 }, risk: { contas: 2 } }, r: 'O acordo sai. A greve esfria. Por enquanto.' },
      { l: 'Ignorar a greve', e: { apr: { capital: -3, baixada: -3 }, alerj: -3, risk: { contas: 4, saneamento: 3 }, trust: { beatriz: -4 } }, r: 'A greve continua. A saúde para. A população cobra.' }
    ] },
  { id: 't10_trabalho_pm', t: 10, from: 'Segurança', who: 'Cel. Ricardo Braga', subj: 'PM: operação padrão',
    body: 'A PM entrou em operação padrão. Os policiais cumprem o horário e nada além. A criminalidade aproveita.\n\nO salário está atrasado. A operação é o protesto. A cidade é o refém.',
    opts: [
      { l: 'Negociar com a PM', e: { caixa: -0.3, seg: 3, alerj: 2, risk: { seguranca: -4 }, trust: { braga: 4 } }, r: 'O acordo sai. A PM volta. A conta fica.' },
      { l: 'Pagar horas extras', e: { caixa: -0.2, seg: 2, risk: { seguranca: -2 } }, r: 'As horas extras saem. A PM volta. O caixa sente.' },
      { l: 'Ignorar a operação', e: { seg: -6, apr: { capital: -3 }, risk: { seguranca: 6 } }, r: 'A operação continua. A segurança cai. A população cobra.' }
    ] },
  { id: 't10_trabalho_lixo', t: 10, from: 'Chefia de Gabinete', who: 'Dra. Vânia Porto', subj: 'Garis: greve na véspera do verão',
    body: 'Os garis entraram em greve na véspera do verão. O lixo se acumula. O calor aumenta. O cheiro também.\n\nA empresa de limpeza está com pagamento atrasado. O contrato vence em 30 dias.',
    opts: [
      { l: 'Pagar o atraso', e: { caixa: -0.15, apr: { capital: 2 }, risk: { saneamento: -4 } }, r: 'O pagamento sai. Os garis voltam. A cidade respira.' },
      { l: 'Trocar a empresa', e: { caixa: 0.05, esc: 2, risk: { saneamento: 3 } }, r: 'A empresa nova assume. A antiga leva os caminhões. O lixo fica.' },
      { l: 'Deixar para depois', e: { apr: { capital: -3 }, risk: { saneamento: 6 } }, r: 'O lixo espera. O verão não.' }
    ] },
  /* ---------- T10 · Integridade ---------- */
  { id: 't10_integridade_delacao', t: 10, from: 'Polícia Federal', who: 'Delegado Marcos Vidal', subj: 'Delação premiada cita o Palácio',
    body: 'Uma delação premiada citou o Palácio. O delator é um ex-fornecedor. Ele tem notas, áudios e um advogado.\n\nA PF quer conversar. O MP quer ouvir. A imprensa já sabe.',
    opts: [
      { l: 'Cooperar com a PF', e: { bras: 2, alerj: -1, esc: -4, trust: { vidal: 3 } }, r: 'A cooperação sai. A PF investiga. O escândalo diminui.' },
      { l: 'Negar tudo', e: { esc: 3, trust: { vidal: -3 } }, r: 'A negação sai. A PF não acredita. A imprensa também não.' },
      { l: 'Atacar o delator', e: { esc: 5, alerj: -2, trust: { vidal: -5 } }, r: 'O ataque sai. O delator processa. O escândalo cresce.' }
    ] },
  { id: 't10_integridade_auditoria', t: 10, from: 'Polícia Federal', who: 'Delegado Marcos Vidal', subj: 'Auditoria da CGU: contratos de merenda',
    body: 'A CGU encontrou irregularidades em contratos de merenda. O sobrepreço é de R$ 40 milhões. A Secretaria de Educação diz que é erro.\n\nO erro tem nome. O nome tem padrinho. O padrinho tem cargo.',
    opts: [
      { l: 'Abrir os contratos', e: { bras: 3, alerj: -1, esc: -4, trust: { vidal: 3 } }, r: 'Os contratos são abertos. A CGU investiga. O escândalo diminui.' },
      { l: 'Demitir o responsável', e: { alerj: -1, esc: -2, trust: { lucia: -2 } }, r: 'O responsável sai. A CGU continua. O escândalo respira.' },
      { l: 'Contestar a auditoria', e: { bras: -3, esc: 4, trust: { vidal: -4 } }, r: 'A contestação sai. A CGU vira notícia. A notícia vira capa.' }
    ] },
  { id: 't10_integridade_contrato', t: 10, from: 'Polícia Federal', who: 'Delegado Marcos Vidal', subj: 'Contrato suspeito: R$ 200 milhões',
    body: 'Um contrato de R$ 200 milhões foi assinado sem licitação. O fornecedor é novo. O sócio é antigo. O sócio é seu conhecido.\n\nA PF quer os documentos. O MP quer os áudios. A imprensa quer a foto.',
    opts: [
      { l: 'Cancelar o contrato', e: { caixa: -0.2, esc: -4, alerj: 1, trust: { vidal: 3 } }, r: 'O contrato é cancelado. A PF investiga. O escândalo diminui.' },
      { l: 'Defender o contrato', e: { esc: 5, alerj: -2, trust: { vidal: -4 } }, r: 'O contrato é defendido. A PF não acredita. A imprensa também não.' },
      { l: 'Culpar o antecessor', e: { esc: 2, alerj: -1 }, r: 'A culpa é do antecessor. O contrato continua. A PF anota.' }
    ] },
  /* ---------- T11 · 13º ---------- */
  { id: 't11_decimo_parcelado', t: 11, from: 'Fazenda', who: 'Dr. Otávio Salles', subj: '13º: parcelar em três vezes',
    body: 'A Fazenda propõe parcelar o 13º em três vezes. O caixa aguenta. Os servidores, não.\n\nO comércio já calculou o impacto. O sindicato já calculou a greve.',
    opts: [
      { l: 'Parcelar em três vezes', e: { caixa: 0.4, apr: { capital: -3, baixada: -2 }, risk: { contas: 5 }, trust: { marta: -5 } }, r: 'O 13º é parcelado. O comércio reclama. O sindicato agenda assembleia.' },
      { l: 'Pagar integralmente', e: { caixa: -0.5, apr: { capital: 2, baixada: 1 }, risk: { contas: -4 }, trust: { marta: 4 } }, r: 'O 13º cai inteiro. O servidor comemora. O caixa faz regime.' },
      { l: 'Pagar metade agora', e: { caixa: -0.2, apr: { capital: -1 }, risk: { contas: 2 } }, r: 'Metade cai. A outra metade vira promessa de janeiro.' }
    ] },
  { id: 't11_decimo_banco', t: 11, from: 'Fazenda', who: 'Dr. Otávio Salles', subj: 'Empréstimo para o 13º',
    body: 'O banco oferece um empréstimo para pagar o 13º. O juro é alto, o prazo é curto e a garantia é a receita do próximo ano.\n\nO próximo ano é eleitoral. O banco já cobrou.',
    opts: [
      { l: 'Aceitar o empréstimo', e: { caixa: 0.6, bras: -2, future: [{ t: 2, e: { caixa: -0.8 } }], risk: { contas: 3 } }, r: 'O dinheiro entra. O 13º sai. A dívida fica.' },
      { l: 'Recusar e parcelar', e: { caixa: -0.3, apr: { capital: -2 }, risk: { contas: 4 } }, r: 'O empréstimo é recusado. O 13º é parcelado. O sindicato também.' },
      { l: 'Negociar taxa menor', e: { caixa: 0.3, future: [{ t: 2, e: { caixa: -0.4 } }], risk: { contas: 2 } }, r: 'O banco reduz a taxa. O juro continua. O gerente sorri.' }
    ] },
  { id: 't11_decimo_fornecedor', t: 11, from: 'Fazenda', who: 'Dr. Otávio Salles', subj: 'Fornecedores pararam de entregar',
    body: 'Três fornecedores pararam de entregar merenda, remédio e material de limpeza. A dívida é de R$ 280 milhões.\n\nSem merenda, a escola fecha. Sem remédio, o hospital fecha. Sem material, ninguém limpa o que fechou.',
    opts: [
      { l: 'Pagar os fornecedores', e: { caixa: -0.3, apr: { capital: 1, baixada: 1 }, risk: { contas: -4, saneamento: -2 } }, r: 'A dívida é paga. A merenda volta. O caixa fica menor e mais limpo.' },
      { l: 'Priorizar merenda e remédio', e: { caixa: -0.15, apr: { capital: 2 }, risk: { contas: -2 } }, r: 'A merenda e o remédio chegam. O material de limpeza fica na fila.' },
      { l: 'Rolar a dívida', e: { caixa: 0.1, risk: { contas: 4, saneamento: 3 }, esc: 2 }, r: 'A dívida rola. Os fornecedores também.' }
    ] },
  { id: 't11_decimo_folha', t: 11, from: 'Fazenda', who: 'Dr. Otávio Salles', subj: 'Erro na folha pagou R$ 100 milhões a mais',
    body: 'Um erro no sistema pagou R$ 100 milhões a mais para 6 mil servidores. O dinheiro já foi gasto em parte.\n\nCobrar de volta é impopular. Não cobrar é escândalo. O sistema culpa a atualização.',
    opts: [
      { l: 'Cobrar o valor a mais', e: { caixa: 0.12, apr: { capital: -2 }, risk: { contas: -3 }, trust: { marta: -3 } }, r: 'A cobrança sai em 24 parcelas. O servidor reclama. O caixa recupera metade.' },
      { l: 'Absorver o prejuízo', e: { caixa: -0.1, apr: { capital: 1 }, risk: { contas: 2 }, trust: { marta: 3 } }, r: 'O prejuízo é absorvido. O servidor agradece. A imprensa pergunta.' },
      { l: 'Esconder o erro', e: { esc: 4, risk: { contas: 2 } }, r: 'O erro é escondido. A folha continua errada. O próximo pagamento também.' }
    ] },
  /* ---------- T11 · Milícia ---------- */
  { id: 't11_milicia_operacao', t: 11, from: 'Segurança', who: 'Cel. Ricardo Braga', subj: 'Operação contra milícia na Zona Oeste',
    body: 'A inteligência mapeou uma milícia que controla 12 bairros na Zona Oeste. A operação precisa de 800 homens e 30 dias.\n\nA milícia cobra taxa de proteção. O estado cobra impostos. A população paga os dois.',
    opts: [
      { l: 'Autorizar a operação', e: { caixa: -0.3, seg: 4, apr: { capital: 3, baixada: 2 }, risk: { seguranca: -5 }, trust: { braga: 4 } }, r: 'A operação sai. A milícia recua. A população respira.' },
      { l: 'Fazer operação pontual', e: { caixa: -0.1, seg: 2, apr: { capital: 1 }, risk: { seguranca: -2 } }, r: 'A operação pontual sai. A milícia recua. Por enquanto.' },
      { l: 'Adiar a operação', e: { seg: -3, apr: { capital: -2 }, risk: { seguranca: 5 } }, r: 'A operação é adiada. A milícia cresce. A população cobra.' }
    ] },
  { id: 't11_milicia_inteligencia', t: 11, from: 'Segurança', who: 'Cel. Ricardo Braga', subj: 'Inteligência: milícia infiltrada na PM',
    body: 'A inteligência descobriu policiais infiltrados na milícia. A corporação quer investigar em sigilo. A imprensa quer os nomes.\n\nO sigilo protege a operação. A transparência protege a instituição. O tempo protege a milícia.',
    opts: [
      { l: 'Investigar em sigilo', e: { caixa: -0.1, seg: 3, alerj: -1, risk: { seguranca: -4 }, trust: { braga: 4 } }, r: 'A investigação sai. Os infiltrados são afastados. A milícia recua.' },
      { l: 'Afastar os suspeitos', e: { caixa: -0.05, seg: 2, esc: 2 }, r: 'Os suspeitos são afastados. A milícia recua. A imprensa cobra.' },
      { l: 'Ignorar o relatório', e: { seg: -4, esc: 3, risk: { seguranca: 5 } }, r: 'O relatório é ignorado. A milícia cresce. A PM perde autoridade.' }
    ] },
  { id: 't11_milicia_bairro', t: 11, from: 'Segurança', who: 'Cel. Ricardo Braga', subj: 'Milícia cobra taxa de proteção em 12 bairros',
    body: 'Moradores de 12 bairros denunciam cobrança de taxa de proteção pela milícia. Quem não paga perde a casa. Quem paga perde a liberdade.\n\nA denúncia é anônima. O medo é público.',
    opts: [
      { l: 'Criar programa de proteção', e: { caixa: -0.2, seg: 3, apr: { capital: 2, baixada: 2 }, risk: { seguranca: -4 }, trust: { braga: 3 } }, r: 'O programa sai. Os moradores denunciam. A milícia recua.' },
      { l: 'Fazer operação de choque', e: { caixa: -0.15, seg: 2, apr: { capital: 1 }, risk: { seguranca: -2 } }, r: 'A operação sai. A milícia recua. O medo fica.' },
      { l: 'Não se envolver', e: { seg: -3, apr: { capital: -2 }, risk: { seguranca: 5 } }, r: 'O estado não se envolve. A milícia cresce. A população cobra.' }
    ] },
  { id: 't11_milicia_verba', t: 11, from: 'Segurança', who: 'Cel. Ricardo Braga', subj: 'Verba para segurança: R$ 200 milhões',
    body: 'O governo federal liberou R$ 200 milhões para segurança. A verba exige contrapartida e plano. O plano não existe.\n\nO dinheiro está disponível. O tempo não.',
    opts: [
      { l: 'Aceitar a verba e montar plano', e: { caixa: 0.2, seg: 3, bras: 3, risk: { seguranca: -4 } }, r: 'A verba entra. O plano sai. A segurança melhora.' },
      { l: 'Aceitar a verba e usar em custeio', e: { caixa: 0.2, esc: 2, risk: { seguranca: 2 } }, r: 'A verba entra. O custeio agradece. O plano não existe.' },
      { l: 'Recusar a verba', e: { bras: -2, risk: { seguranca: 3 } }, r: 'A verba é recusada. Brasília anota. A segurança sente.' }
    ] },
  /* ---------- T11 · Campanha ---------- */
  { id: 't11_campanha_alianca', t: 11, from: 'Chefia de Gabinete', who: 'Dra. Vânia Porto', subj: 'Aliança com o prefeito Bruno Machado',
    body: 'Bruno Machado quer apoiar sua reeleição em troca de espaço no governo. O adversário de ontem vira aliado de hoje.\n\nA aliança pode garantir a vitória. A aliança pode custar a alma.',
    opts: [
      { l: 'Aceitar a aliança', e: { apr: { capital: 3 }, alerj: 2, esc: 2, trust: { bruno: 5 } }, r: 'A aliança sai. Bruno apoia. O eleitor desconfia.' },
      { l: 'Negociar apoio discreto', e: { apr: { capital: 1 }, alerj: 1 }, r: 'O apoio é discreto. Bruno aceita. O eleitor não vê.' },
      { l: 'Recusar a aliança', e: { apr: { capital: -2 }, alerj: -1, trust: { bruno: -4 } }, r: 'A aliança é recusada. Bruno ataca. O eleitor assiste.' }
    ] },
  { id: 't11_campanha_pesquisa', t: 11, from: 'Chefia de Gabinete', who: 'Dra. Vânia Porto', subj: 'Pesquisa eleitoral: 38% x 42%',
    body: 'A pesquisa mostra 38% para o governo e 42% para a oposição. A diferença está dentro da margem. O tempo está fora.\n\nA campanha precisa de um rumo. O rumo precisa de uma decisão.',
    opts: [
      { l: 'Intensificar a campanha', e: { caixa: -0.2, apr: { capital: 2, baixada: 1 }, alerj: -1 }, r: 'A campanha intensifica. A pesquisa melhora. O caixa sente.' },
      { l: 'Focar na Baixada', e: { caixa: -0.15, apr: { baixada: 3 } }, r: 'A campanha foca na Baixada. A pesquisa melhora. A Capital reclama.' },
      { l: 'Ignorar a pesquisa', e: { apr: { capital: -1 } }, r: 'A pesquisa é ignorada. A diferença cresce. A campanha não.' }
    ] },
  { id: 't11_campanha_evento', t: 11, from: 'Chefia de Gabinete', who: 'Dra. Vânia Porto', subj: 'Comício na Central do Brasil',
    body: 'A campanha quer um comício na Central do Brasil. O público esperado é de 50 mil. O custo é de R$ 2 milhões.\n\nO comício é uma foto. A foto é um voto. O voto é uma promessa.',
    opts: [
      { l: 'Fazer o comício', e: { caixa: -0.1, apr: { capital: 3, baixada: 1 } }, r: 'O comício acontece. A foto sai. O público comparece.' },
      { l: 'Fazer evento menor', e: { caixa: -0.03, apr: { capital: 1 } }, r: 'O evento menor acontece. A foto sai menor. O público também.' },
      { l: 'Cancelar o comício', e: { apr: { capital: -1 } }, r: 'O comício é cancelado. A foto não sai. A campanha sente.' }
    ] },
  { id: 't11_campanha_verba', t: 11, from: 'Chefia de Gabinete', who: 'Dra. Vânia Porto', subj: 'Verba de campanha: origem suspeita',
    body: 'A campanha recebeu R$ 5 milhões de um fornecedor do governo. A origem é legal. A coincidência é suspeita.\n\nA verba pode garantir a vitória. A verba pode garantir a cassação.',
    opts: [
      { l: 'Devolver a verba', e: { caixa: -0.1, esc: -3, apr: { capital: -1 }, trust: { vidal: 2 } }, r: 'A verba é devolvida. A campanha sente. O escândalo não vem.' },
      { l: 'Aceitar e declarar', e: { caixa: 0.2, esc: 3, apr: { capital: 1 } }, r: 'A verba é aceita e declarada. A campanha respira. O MP anota.' },
      { l: 'Aceitar sem declarar', e: { caixa: 0.3, esc: 6 }, r: 'A verba é aceita sem declarar. A campanha respira. A PF investiga.' }
    ] }
];
