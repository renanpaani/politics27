/* ============================================================
   POLITICS 27 — variantes extras de 2027 (T1 a T4)
   Cada vaga tem 5 e-mails; a seed escolhe 1 por vaga.
   ============================================================ */

const EMAILS_EXTRA_2027 = [
  /* ---------- T0 · TI ---------- */
  {
    id: 't0_ti_impressora', t: 0, from: 'TI', who: 'Zé do Suporte', subj: 'A impressora do gabinete desapareceu',
    body: 'A impressora sumiu do terceiro andar. O estagiário diz que ela foi "realocada". O patrimônio diz que ela nunca existiu.\n\nSem impressora, os decretos saem em três vias manuscritas. A caneta é sua.',
    opts: [
      { l: 'Comprar outra impressora', e: { caixa: -0.05, trust: { ze: 3 } }, r: 'A impressora chega. O cartucho não. A TI comemora metade.' },
      { l: 'Mandarem consertar a antiga', e: { caixa: -0.02, trust: { ze: 4 } }, r: 'A antiga volta. Imprime torto, mas imprime. O estagiário foi promovido a técnico.' },
      { l: 'Pegar emprestada da ALERJ', e: { caixa: 0.03, alerj: -1, esc: 2 }, r: 'A impressora da ALERJ muda de endereço. O presidente da Casa percebe em 48 horas.' }
    ]
  },
  {
    id: 't0_ti_senha', t: 0, from: 'TI', who: 'Zé do Suporte', subj: 'Sua senha apareceu num post-it',
    body: 'A senha "1234" foi encontrada num post-it colado no monitor. O post-it tem o brasão do estado e a frase "não esquecer".\n\nO prédio inteiro sabe. Inclusive o estagiário que não deveria saber.',
    opts: [
      { l: 'Trocar todas as senhas', e: { caixa: -0.03, trust: { ze: 4 } }, r: 'As senhas mudam. O post-it é arquivado. O estagiário decora a nova em dois minutos.' },
      { l: 'Manter e culpar o estagiário', e: { apr: { capital: -1 }, trust: { ze: -2 } }, r: 'O estagiário é advertido. Ele já sabia da senha. Agora sabe que você culpa.' },
      { l: 'Ignorar', e: { risk: { escandalo: 5 } }, r: 'A senha continua. O acesso também. A PF adora um login fácil.' }
    ]
  },
  {
    id: 't0_ti_backup', t: 0, from: 'TI', who: 'Zé do Suporte', subj: 'Backup nunca foi testado',
    body: 'O backup do governo roda desde 1997. Ninguém nunca tentou restaurar. O Zé diz que "teoricamente" funciona.\n\nTeoricamente, o estado também funciona.',
    opts: [
      { l: 'Testar a restauração', e: { caixa: -0.02, trust: { ze: 4 } }, r: 'O teste funciona. Os arquivos voltam. O Zé chora um pouco e culpa o ar-condicionado.' },
      { l: 'Comprar backup na nuvem', e: { caixa: -0.08, trust: { ze: 2 } }, r: 'A nuvem aceita os dados. A licença do sistema continua expirada. A nuvem também.' },
      { l: 'Deixar como está', e: { risk: { escandalo: 4 } }, r: 'O backup continua teórico. O risco, prático.' }
    ]
  },
  {
    id: 't0_ti_servidor', t: 0, from: 'TI', who: 'Zé do Suporte', subj: 'O servidor está derretendo',
    body: 'A sala do servidor chegou a 41 graus. O ventilador foi comprado em 1998 e gira para o lado errado.\n\nCada grau a mais é uma pasta que não abre. Cada pasta que não abre é um decreto que não sai.',
    opts: [
      { l: 'Instalar ar-condicionado', e: { caixa: -0.06, trust: { ze: 3 } }, r: 'A sala esfria. O servidor respira. A conta de luz chega junto com o verão.' },
      { l: 'Abrir as janelas', e: { trust: { ze: -2 }, risk: { escandalo: 3 } }, r: 'As janelas abrem. Entra vento, mosquito e um processo por falta de segurança.' },
      { l: 'Mudar o servidor para o subsolo', e: { caixa: -0.03, risk: { escandalo: 2 } }, r: 'O servidor desce. A umidade sobe. O Zé desce junto e não volta.' }
    ]
  },

  /* ---------- T0 · chuva ---------- */
  {
    id: 't0_chuva_radar', t: 0, from: 'Defesa Civil', who: 'Cel. Ricardo Braga', subj: 'O radar da Serra parou em 2019',
    body: 'O radar que monitora a Serra está quebrado desde 2019. A Defesa Civil trabalha com previsão de rádio e boa vontade.\n\nA boa vontade não mede milímetros. O rádio, mal.',
    opts: [
      { l: 'Comprar um radar novo', e: { caixa: -0.12, risk: { encostas: -6 }, trust: { braga: 4 } }, r: 'O radar liga. A chuva aparece na tela. A Serra aparece no mapa de risco.' },
      { l: 'Pedir radar emprestado a Brasília', e: { bras: -1, risk: { encostas: -2 } }, r: 'Brasília empresta um radar e dois técnicos. Os técnicos pedem diária.' },
      { l: 'Seguir com o rádio', e: { risk: { encostas: 6 } }, r: 'O rádio continua. A chuva também. A diferença é que agora você sabe que não sabe.' }
    ]
  },
  {
    id: 't0_chuva_encosta', t: 0, from: 'Defesa Civil', who: 'Cel. Ricardo Braga', subj: 'Encosta na Teresópolis — 214 famílias',
    body: 'Uma encosta em Teresópolis tem 214 famílias embaixo e uma rachadura de 40 metros em cima. O laudo recomenda intervenção imediata.\n\nO laudo tem 12 anos. A rachadura não.',
    opts: [
      { l: 'Conter a encosta agora', e: { caixa: -0.18, apr: { serrana: 3 }, flags: { encostas: true }, risk: { encostas: -9 }, trust: { braga: 5 } }, r: 'As máquinas chegam. A encosta segura. A obra vira promessa cumprida antes de ser prometida.' },
      { l: 'Remover as famílias', e: { caixa: -0.06, apr: { serrana: -2 }, risk: { encostas: -4 } }, r: 'As famílias saem. O morro fica. A prefeitura promete casas e entrega endereços.' },
      { l: 'Pedir um laudo novo', e: { caixa: -0.02, risk: { encostas: 4 } }, r: 'O laudo novo confirma o antigo. A rachadura cresce enquanto o papel circula.' }
    ]
  },
  {
    id: 't0_chuva_verba', t: 0, from: 'Defesa Civil', who: 'Cel. Ricardo Braga', subj: 'Verba federal para drenagem — com condições',
    body: 'Brasília libera R$ 200 milhões para drenagem, mas exige contrapartida e auditoria. O dinheiro resolve a Baixada e amarra o orçamento.\n\nA alternativa é recusar e continuar com o plano de sempre: esperar a água baixar.',
    opts: [
      { l: 'Aceitar a verba e as condições', e: { caixa: 0.2, bras: 3, alerj: -2, risk: { saneamento: -6 } }, r: 'O dinheiro entra. A auditoria também. A Baixada vê a primeira escavadeira em anos.' },
      { l: 'Recusar as condições', e: { apr: { baixada: -2 }, risk: { saneamento: 5 } }, r: 'Você recusa. Brasília anota. A chuva não.' },
      { l: 'Aceitar e usar em outra obra', e: { caixa: 0.2, esc: 3, risk: { saneamento: 4 } }, r: 'A verba entra e sai por outro cano. A auditoria pergunta. Você responde com um decreto.' }
    ]
  },
  {
    id: 't0_chuva_abrigo', t: 0, from: 'Defesa Civil', who: 'Cel. Ricardo Braga', subj: 'Abrigos sem colchão e sem comida',
    body: 'Os abrigos da Serra estão abertos e vazios de suprimentos. A previsão é de mais chuva. A população chega antes da comida.\n\nO governo tem 48 horas para decidir se abrigo é prioridade ou foto.',
    opts: [
      { l: 'Abastecer os abrigos', e: { caixa: -0.08, apr: { serrana: 2 }, risk: { encostas: -3 } }, r: 'A comida chega. Os colchões também. A foto sai sem ninguém posando.' },
      { l: 'Pedir doações', e: { caixa: -0.02, apr: { serrana: 1 } }, r: 'As doações chegam. Metade é roupa de inverno em janeiro. A outra metade é boa vontade.' },
      { l: 'Esperar a chuva passar', e: { risk: { encostas: 4 } }, r: 'A chuva passa. Os abrigos ficam. A população lembra de quem não estava lá.' }
    ]
  },

  /* ---------- T0 · Carnaval ---------- */
  {
    id: 't0_carnaval_bloco', t: 0, from: 'Turismo', who: 'Vera Lúcia', subj: 'Blocos de rua pedem apoio — e banheiros',
    body: 'Os blocos de rua pedem apoio logístico, banheiros e segurança. O retorno é aprovação instantânea e lixo no chão.\n\nO secretário de Cultura diz que é "a alma da cidade". O de Fazenda diz que a alma custa caro.',
    opts: [
      { l: 'Apoiar os blocos', e: { caixa: -0.05, apr: { capital: 2 }, risk: { seguranca: 2 } }, r: 'Os blocos saem. A cidade canta. A limpeza chega depois do último acorde.' },
      { l: 'Cobrar taxa dos blocos', e: { caixa: 0.03, apr: { capital: -2 }, alerj: 1 }, r: 'A taxa sai. Os blocos menores cancelam. A cidade reclama no grupo da família.' },
      { l: 'Proibir os blocos', e: { apr: { capital: -3 }, alerj: 1 }, r: 'A proibição dura até a primeira aglomeração espontânea. Depois vira meme.' }
    ]
  },
  {
    id: 't0_carnaval_seguranca', t: 0, from: 'Segurança', who: 'Cel. Ricardo Braga', subj: 'Hora extra da PM no Carnaval',
    body: 'A PM pede hora extra para cobrir o Carnaval. Sem reforço, a folia acontece e a segurança também — cada uma no seu ritmo.\n\nO sindicato dos policiais já avisou: sem pagamento, o bloco da corporação desfila de costas.',
    opts: [
      { l: 'Pagar a hora extra', e: { caixa: -0.15, seg: 3, apr: { capital: 2 }, risk: { seguranca: -4 } }, r: 'A PM sai às ruas. O Carnaval acontece. A conta chega em março.' },
      { l: 'Usar a guarda municipal', e: { caixa: -0.05, seg: 1, apr: { capital: 1 } }, r: 'A guarda cobre o centro. A PM cobre o resto. O resto reclama.' },
      { l: 'Reduzir o efetivo', e: { seg: -3, apr: { capital: -2 }, risk: { seguranca: 5 } }, r: 'O efetivo reduz. O arrastão não.' }
    ]
  },
  {
    id: 't0_carnaval_verba', t: 0, from: 'Turismo', who: 'Vera Lúcia', subj: 'Patrocínio do Carnaval — quem pagou?',
    body: 'A planilha do patrocínio tem um fornecedor sem CNPJ, um valor redondo e uma assinatura ilegível. A imprensa pediu os documentos.\n\nPublicar agora é dor de cabeça. Publicar depois é escândalo.',
    opts: [
      { l: 'Publicar tudo', e: { apr: { capital: 1 }, esc: -3, trust: { vera: 3 } }, r: 'A planilha vai ao ar. O fornecedor desaparece. A imprensa elogia a transparência e promete voltar.' },
      { l: 'Esconder a planilha', e: { esc: 4, trust: { vera: -3 } }, r: 'A planilha some. O pedido de acesso à informação não.' },
      { l: 'Leiloar o patrocínio', e: { caixa: 0.08, esc: 2 }, r: 'O patrocínio é leiloado. O vencedor tem CNPJ e um advogado. O Carnaval tem os dois.' }
    ]
  },
  {
    id: 't0_carnaval_imprensa', t: 0, from: 'Turismo', who: 'Vera Lúcia', subj: 'Imprensa estrangeira quer exclusiva',
    body: 'Uma TV estrangeira quer exclusividade nos bastidores do Carnaval. Em troca, promete mostrar o Rio para 80 países.\n\nO secretário de Comunicação quer. A assessoria quer cobrar. O povo quer saber quanto custa.',
    opts: [
      { l: 'Dar a exclusiva', e: { apr: { capital: 2, lagos: 1 }, trust: { vera: 2 } }, r: 'A reportagem vai ao ar. O Rio aparece bonito. O cinegrafista aparece no samba.' },
      { l: 'Cobrar pela exclusiva', e: { caixa: 0.04, apr: { capital: -1 } }, r: 'A TV paga. A reportagem fica menor. O Rio aparece menos.' },
      { l: 'Negar e priorizar a imprensa local', e: { apr: { capital: 1 }, trust: { vera: 3 } }, r: 'A imprensa local agradece. A estrangeira publica uma matéria sobre burocracia.' }
    ]
  },

  /* ---------- T1 · Orçamento ---------- */
  {
    id: 't1_orcamento_emendas', t: 1, from: 'ALERJ', who: 'Dep. Sérgio Vilela', subj: 'Emendas da base: R$ 300 milhões',
    body: 'A base quer R$ 300 milhões em emendas para votar o orçamento. Metade vai para redutos eleitorais; a outra metade também.\n\nSem as emendas, faltam votos. Com elas, falta caixa.',
    opts: [
      { l: 'Aceitar todas as emendas', e: { caixa: -0.3, alerj: 4, apr: { capital: -2 } }, r: 'O orçamento passa. A base sorri. O contribuinte paga a conta sem saber o nome da emenda.' },
      { l: 'Cortar metade', e: { caixa: -0.15, alerj: 2 }, r: 'A base aceita metade. A outra metade vira discurso na tribuna.' },
      { l: 'Recusar e brigar', e: { alerj: -3, apr: { capital: 2 } }, r: 'Você recusa. A base reage. O orçamento entra em coma.' }
    ]
  },
  {
    id: 't1_orcamento_servidores', t: 1, from: 'Fazenda', who: 'Dr. Otávio Salles', subj: 'A folha passou do limite legal',
    body: 'A folha de pagamento estourou o limite da Lei de Responsabilidade Fiscal. O Tesouro avisa: ou corta, ou o estado perde certidão.\n\nA certidão é o que permite receber convênio. O convênio é o que permite pagar a folha. O ciclo é bonito.',
    opts: [
      { l: 'Congelar contratações e horas extras', e: { caixa: 0.2, alerj: -2, risk: { contas: -4 }, trust: { otavio: 3 } }, r: 'A folha desacelera. O serviço também. A certidão volta.' },
      { l: 'Negociar com os servidores', e: { caixa: -0.1, alerj: 2, trust: { marta: 3 }, risk: { contas: 2 } }, r: 'O acordo sai. A folha continua alta, mas o clima melhora.' },
      { l: 'Pegar empréstimo para fechar a conta', e: { caixa: 0.4, bras: -2, future: [{ t: 2, e: { caixa: -0.6 } }], risk: { contas: 3 } }, r: 'O banco empresta. A conta do próximo ano já tem dono.' }
    ]
  },
  {
    id: 't1_orcamento_divida', t: 1, from: 'Fazenda', who: 'Dr. Otávio Salles', subj: 'Parcela da dívida vence na sexta',
    body: 'A parcela com a União vence na sexta. Pagar esvazia o caixa. Não pagar suspende o Propag e chama a imprensa.\n\nO calendário não negocia. O Tesouro também não.',
    opts: [
      { l: 'Pagar em dia', e: { caixa: -0.4, bras: 4, risk: { contas: -5 }, trust: { otavio: 4 } }, r: 'A parcela é paga. Brasília anota. O caixa sente.' },
      { l: 'Renegociar a parcela', e: { caixa: -0.1, bras: -2, future: [{ t: 1, e: { caixa: -0.3 } }] }, r: 'A União aceita renegociar. O prazo estica. A dívida também.' },
      { l: 'Não pagar', e: { caixa: 0.3, bras: -5, esc: 4, risk: { contas: 7 } }, r: 'O caixa respira por uma semana. A cobrança chega por três.' }
    ]
  },
  {
    id: 't1_orcamento_royalties', t: 1, from: 'Fazenda', who: 'Dr. Otávio Salles', subj: 'Royalties acima do previsto — usar ou guardar?',
    body: 'Os royalties vieram R$ 200 milhões acima do previsto. A base quer gastar. A Fazenda quer guardar. O Norte quer investir.\n\nDinheiro inesperado tem uma regra: sempre aparece alguém com um projeto.',
    opts: [
      { l: 'Fechar acordo de royalties extras', e: { risk: { contas: -5 }, trust: { otavio: 4 }, recurring: [{ id: 'acordo_royalties', label: 'Acordo de royalties do petróleo', monthly: 200, until: 5 }] }, r: 'O acordo garante +R$ 200 mi/mês até meados de 2028. O 13º agradece. A base reclama.' },
      { l: 'Investir no Norte', e: { caixa: -0.1, apr: { norte: 3 }, risk: { contas: 2 } }, r: 'O investimento sai. O Norte aplaude. A planilha do 13º fica mais apertada.' },
      { l: 'Usar para gastos correntes', e: { caixa: 0.2, risk: { contas: 4 } }, r: 'O dinheiro entra no fluxo. O fluxo agradece. O futuro, nem.' }
    ]
  },

  /* ---------- T1 · Propag ---------- */
  {
    id: 't1_propag_educacao', t: 1, from: 'Brasília / Fazenda', who: 'Dr. Otávio Salles', subj: 'Propag: a meta de educação subiu',
    body: 'Brasília elevou a meta de investimento em educação para manter o Propag. A diferença é de R$ 300 milhões.\n\nCumprir agora custa caro. Descumprir custa a multa, o juro e a manchete.',
    opts: [
      { l: 'Cumprir a meta com merenda e livro', e: { caixa: -0.3, bras: 5, apr: { leste: 2 }, chain: { propag: 1 }, flags: { educacao: true, merenda_ok: true }, risk: { contas: -3 }, recurring: [{ id: 'educacao_propag', label: 'Reforço de merenda e ensino', monthly: -40, until: 9 }] }, r: 'A meta é cumprida com merenda e material escolar. A educação respira. O caixa faz conta.' },
      { l: 'Cumprir metade', e: { caixa: -0.15, bras: 2, flags: { educacao: true } }, r: 'Metade da meta é cumprida. Metade do juro também.' },
      { l: 'Descumprir', e: { caixa: 0.2, bras: -4, risk: { contas: 4 } }, r: 'A meta fica para depois. A multa não.' }
    ]
  },
  {
    id: 't1_propag_meta', t: 1, from: 'Brasília / Fazenda', who: 'Dr. Otávio Salles', subj: 'Os números do Propag não fecham',
    body: 'O relatório do Propag tem uma linha que soma diferente. O técnico que montou a planilha pediu demissão na semana passada.\n\nCorrigir agora é admitir erro. Não corrigir é apostar que ninguém vai conferir. Alguém sempre confere.',
    opts: [
      { l: 'Corrigir e avisar Brasília', e: { bras: 3, alerj: -1, chain: { propag: 1 }, trust: { otavio: -2 }, esc: -2 }, r: 'A correção sai. Brasília agradece. A oposição pede a planilha original.' },
      { l: 'Manter a versão', e: { caixa: 0.1, esc: 4, bras: -3 }, r: 'A versão fica. A diferença também.' },
      { l: 'Demitir o responsável', e: { trust: { otavio: -3 }, alerj: -1 }, r: 'O responsável sai. A linha continua lá, órfã.' }
    ]
  },
  {
    id: 't1_propag_auditoria', t: 1, from: 'Brasília / Fazenda', who: 'Dr. Otávio Salles', subj: 'Auditoria do Tesouro na semana que vem',
    body: 'O Tesouro Nacional marcou auditoria no Propag. A equipe quer contratos, notas e a lista de fornecedores.\n\nA lista tem 300 nomes. Trinta explicam o resto.',
    opts: [
      { l: 'Cooperar integralmente', e: { caixa: -0.05, bras: 4, chain: { propag: 1 }, esc: -3, trust: { otavio: 3 } }, r: 'A auditoria encontra pouco. O pouco é corrigido. Brasília elogia com um ofício.' },
      { l: 'Atrasar a entrega', e: { bras: -3, esc: 2 }, r: 'A entrega atrasa. A auditoria volta com prazo maior e paciência menor.' },
      { l: 'Contestar a auditoria', e: { bras: -4, esc: 4, alerj: -1 }, r: 'A contestação sai. A auditoria vira notícia. A notícia vira capa.' }
    ]
  },
  {
    id: 't1_propag_prazo', t: 1, from: 'Brasília / Fazenda', who: 'Dr. Otávio Salles', subj: 'Pedido de prorrogação do Propag',
    body: 'A Fazenda quer pedir mais prazo para cumprir a revisão do Propag. Brasília aceita, mas cobra juros e uma nova meta.\n\nO prazo é curto. A nova meta é menor. O juro é certo.',
    opts: [
      { l: 'Pedir a prorrogação', e: { caixa: -0.1, bras: 2, chain: { propag: 1 }, future: [{ t: 2, e: { caixa: -0.2 } }] }, r: 'Brasília aceita. O prazo estica. A conta também.' },
      { l: 'Recusar e cumprir o prazo', e: { bras: 3, alerj: -1 }, r: 'Você cumpre o prazo. A base reclama. Brasília anota.' },
      { l: 'Ignorar o prazo', e: { bras: -3, risk: { contas: 5 } }, r: 'O prazo passa. A cobrança chega. O telefone também.' }
    ]
  },

  /* ---------- T2 · Trens ---------- */
  {
    id: 't2_trens_japeri', t: 2, from: 'Transportes', who: 'Eng. Mauro Tavares', subj: 'Ramal de Japeri — trilho comprometido',
    body: 'O ramal de Japeri tem 12 km de trilho comprometido. A concessionária quer reduzir a velocidade; os passageiros já reduziram a paciência.\n\nSem obra, o trem vira loteria. Sem passageiro, a concessionária vira ré.',
    opts: [
      { l: 'Investir na via permanente', e: { caixa: -0.35, apr: { baixada: 4 }, chain: { trens: 1 }, risk: { mobilidade: -6 }, trust: { mauro: 4 } }, r: 'A obra começa. O trem anda. A Baixada acredita por 15 minutos.' },
      { l: 'Aceitar a redução de velocidade', e: { caixa: -0.05, apr: { baixada: -2 }, risk: { mobilidade: 4 } }, r: 'O trem anda devagar. A vida também.' },
      { l: 'Multar a concessionária e exigir obra', e: { caixa: 0.1, alerj: 2, apr: { baixada: -1 }, chain: { trens: 1 }, risk: { mobilidade: 2 } }, r: 'A multa sai. A obra promete sair. A promessa embarca no próximo trem.' }
    ]
  },
  {
    id: 't2_trens_belford', t: 2, from: 'Transportes', who: 'Eng. Mauro Tavares', subj: 'Belford Roxo — estação sem cobertura',
    body: 'A estação de Belford Roxo perdeu a cobertura numa ventania. Os passageiros esperam o trem debaixo de chuva e de reclamação.\n\nA concessionária diz que a cobertura não estava no contrato. O contrato tem 800 páginas. Ninguém leu.',
    opts: [
      { l: 'Reconstruir a cobertura', e: { caixa: -0.2, apr: { baixada: 3 }, chain: { trens: 1 }, risk: { mobilidade: -4 } }, r: 'A cobertura volta. A chuva também. Dessa vez, tem onde esperar.' },
      { l: 'Responsabilizar a concessionária', e: { caixa: 0.05, alerj: 1, apr: { baixada: 1 }, risk: { mobilidade: 2 } }, r: 'A concessionária paga devagar. Os passageiros esperam rápido.' },
      { l: 'Fechar a estação', e: { apr: { baixada: -4 }, risk: { mobilidade: 5 } }, r: 'A estação fecha. O problema sai da vista. Os passageiros, não.' }
    ]
  },
  {
    id: 't2_trens_metro', t: 2, from: 'Transportes', who: 'Eng. Mauro Tavares', subj: 'Metrô até a Baixada — projeto ou promessa?',
    body: 'O projeto de extensão do metrô até a Baixada está pronto desde 2014. Custa R$ 2 bilhões e atravessa três municípios.\n\nO governador que começar ganha a obra. O que terminar ganha a foto. O que prometer ganha o palanque.',
    opts: [
      { l: 'Iniciar a extensão', e: { caixa: -0.5, apr: { baixada: 5, capital: 2 }, chain: { trens: 1 }, risk: { mobilidade: -7 } }, r: 'As sondagens começam. A obra é real. O metrô, ainda não.' },
      { l: 'Fazer PPP com a iniciativa privada', e: { caixa: -0.1, alerj: 2, chain: { trens: 1 }, risk: { mobilidade: 2 } }, r: 'A PPP é assinada. O projeto avança. O contrato tem 400 páginas e uma cláusula de reajuste.' },
      { l: 'Adiar para o próximo governo', e: { apr: { baixada: -2 }, risk: { mobilidade: 5 } }, r: 'O projeto volta para a gaveta. A gaveta já tem metrô, trem e barca.' }
    ]
  },
  {
    id: 't2_trens_barca', t: 2, from: 'Transportes', who: 'Eng. Mauro Tavares', subj: 'Barcas de Niterói — tarifa e frota',
    body: 'A concessionária das barcas quer reajustar a tarifa em 18% e reduzir duas viagens. Niterói reclama antes do anúncio.\n\nO contrato permite. A paciência não.',
    opts: [
      { l: 'Subsidiar a tarifa', e: { caixa: -0.2, apr: { leste: 3 }, chain: { trens: 1 }, flags: { passagem_ok: true }, risk: { mobilidade: -4 }, recurring: [{ id: 'subsidio_tarifa', label: 'Subsídio da passagem', monthly: -55, until: 11 }] }, r: 'A tarifa congela com subsídio mensal. A barca lota. A conta fica com o estado.' },
      { l: 'Autorizar o reajuste', e: { caixa: 0.04, apr: { leste: -2 }, risk: { mobilidade: 3 } }, r: 'O reajuste passa. A barca continua. O passageiro paga a diferença.' },
      { l: 'Licitar a operação', e: { caixa: 0.1, alerj: 2, chain: { trens: 1 }, risk: { mobilidade: 2 } }, r: 'A licitação sai. A nova empresa promete frota nova. A antiga promete processo.' }
    ]
  },

  /* ---------- T2 · Servidores ---------- */
  {
    id: 't2_servidores_saude', t: 2, from: 'Saúde', who: 'Dra. Beatriz Nunes', subj: 'Enfermeiros pedem equiparação salarial',
    body: 'Os enfermeiros da rede estadual pedem equiparação com os médicos. A diferença é de 40%. A rede tem 18 mil enfermeiros.\n\nSem acordo, a categoria promete "estado de greve permanente". O hospital não promete nada.',
    opts: [
      { l: 'Conceder a equiparação', e: { caixa: -0.2, apr: { capital: 2, baixada: 1 }, alerj: 2, trust: { beatriz: 4 }, risk: { contas: 4 }, recurring: [{ id: 'equiparacao_saude', label: 'Equiparação da enfermagem', monthly: -50, until: 15 }] }, r: 'A equiparação sai com impacto mensal. A enfermagem comemora. A folha chora.' },
      { l: 'Contratar temporários', e: { caixa: -0.15, apr: { capital: 1 }, risk: { saneamento: 3 } }, r: 'Os temporários chegam. O vínculo é precário. O atendimento também.' },
      { l: 'Congelar o pedido', e: { alerj: -2, risk: { contas: 4, saneamento: 4 }, trust: { beatriz: -5 } }, r: 'O pedido fica na gaveta. A greve não.' }
    ]
  },
  {
    id: 't2_servidores_pm', t: 2, from: 'Segurança', who: 'Cel. Ricardo Braga', subj: 'PM pede reajuste e colete novo',
    body: 'A PM pede reajuste de 12% e substituição dos coletes vencidos. O efetivo está com metade do equipamento de 2018.\n\nO colete vencido não protege. O salário vencido não motiva. A combinação é conhecida.',
    opts: [
      { l: 'Dar reajuste e equipamento', e: { caixa: -0.3, seg: 4, apr: { capital: 1 }, trust: { braga: 5 }, risk: { contas: 4, seguranca: -4 } }, r: 'A PM recebe os dois. A rua sente. O caixa também.' },
      { l: 'Comprar só os coletes', e: { caixa: -0.1, seg: 2, risk: { seguranca: -2 } }, r: 'Os coletes chegam. O salário não. A corporação agradece pela metade.' },
      { l: 'Prometer para depois', e: { seg: -3, trust: { braga: -4 }, risk: { seguranca: 4 } }, r: 'A promessa fica para depois. A insatisfação, para agora.' }
    ]
  },
  {
    id: 't2_servidores_lixo', t: 2, from: 'Chefia de Gabinete', who: 'Dra. Vânia Porto', subj: 'Garis ameaçam parar na véspera do verão',
    body: 'Os garis ameaçam parar. O contrato com a empresa de limpeza vence em 30 dias e o pagamento está atrasado em duas parcelas.\n\nO lixo não faz greve. Ele só se acumula.',
    opts: [
      { l: 'Pagar o atraso e renovar', e: { caixa: -0.15, apr: { capital: 2 }, risk: { saneamento: -4 } }, r: 'O pagamento sai. Os garis voltam. A cidade respira antes do cheiro.' },
      { l: 'Trocar a empresa', e: { caixa: 0.05, esc: 3, risk: { saneamento: 3 } }, r: 'A empresa nova assume. A antiga leva os caminhões. Os primeiros dias são de lixo e discurso.' },
      { l: 'Deixar para depois do verão', e: { apr: { capital: -3 }, risk: { saneamento: 6 } }, r: 'O lixo espera. O verão não.' }
    ]
  },
  {
    id: 't2_servidores_fazenda', t: 2, from: 'Fazenda', who: 'Dr. Otávio Salles', subj: 'Auditores fiscais querem produtividade',
    body: 'Os auditores fiscais pedem um bônus por produtividade. Cada real de bônus, dizem, vira três de arrecadação.\n\nA conta é boa. A confiança é pouca. O caixa é curto.',
    opts: [
      { l: 'Pagar o bônus', e: { caixa: -0.1, trust: { otavio: 4 }, risk: { contas: -5 } }, r: 'O bônus sai. A arrecadação sobe. A conta fecha no azul por pouco.' },
      { l: 'Prometer bônus por meta', e: { caixa: -0.03, risk: { contas: -2 } }, r: 'A meta é assinada. O bônus vem depois. A arrecadação vem antes.' },
      { l: 'Negar o bônus', e: { risk: { contas: 5 }, trust: { otavio: -3 } }, r: 'O bônus é negado. A produtividade também.' }
    ]
  },

  /* ---------- T3 · 13º ---------- */
  {
    id: 't3_decimo_parcelado', t: 3, from: 'Fazenda', who: 'Dr. Otávio Salles', subj: '13º parcelado em três vezes',
    body: 'A Fazenda propõe parcelar o 13º em três vezes. O caixa aguenta. Os servidores, não.\n\nO comércio já calculou o impacto. O sindicato já calculou a greve.',
    opts: [
      { l: 'Parcelar em três vezes', e: { caixa: 0.4, apr: { capital: -3, baixada: -2 }, risk: { contas: 5 }, trust: { marta: -5 } }, r: 'O 13º é parcelado. O comércio reclama. O sindicato agenda assembleia.' },
      { l: 'Pagar integralmente', e: { caixa: -0.5, apr: { capital: 2, baixada: 1 }, risk: { contas: -4 }, trust: { marta: 4 } }, r: 'O 13º cai inteiro. O servidor comemora. O caixa faz regime.' },
      { l: 'Pagar metade agora', e: { caixa: -0.2, apr: { capital: -1 }, risk: { contas: 2 } }, r: 'Metade cai. A outra metade vira promessa de janeiro.' }
    ]
  },
  {
    id: 't3_decimo_emprestimo', t: 3, from: 'Fazenda', who: 'Dr. Otávio Salles', subj: 'Empréstimo para pagar o 13º',
    body: 'O banco oferece um empréstimo para pagar o 13º. O juro é alto, o prazo é curto e a garantia é a receita do próximo ano.\n\nO próximo ano ainda não votou. O banco já cobrou.',
    opts: [
      { l: 'Aceitar o empréstimo', e: { caixa: 0.6, bras: -2, future: [{ t: 2, e: { caixa: -0.8 } }], risk: { contas: 3 } }, r: 'O dinheiro entra. O 13º sai. A dívida fica.' },
      { l: 'Recusar e parcelar', e: { caixa: -0.3, apr: { capital: -2 }, risk: { contas: 4 } }, r: 'O empréstimo é recusado. O 13º é parcelado. O sindicato também.' },
      { l: 'Negociar taxa menor', e: { caixa: 0.3, future: [{ t: 2, e: { caixa: -0.4 } }], risk: { contas: 2 } }, r: 'O banco reduz a taxa. O juro continua. O gerente sorri.' }
    ]
  },
  {
    id: 't3_decimo_fornecedor', t: 3, from: 'Fazenda', who: 'Dr. Otávio Salles', subj: 'Fornecedores pararam de entregar',
    body: 'Três fornecedores pararam de entregar merenda, remédio e material de limpeza. A dívida é de R$ 280 milhões.\n\nSem merenda, a escola fecha. Sem remédio, o hospital fecha. Sem material, ninguém limpa o que fechou.',
    opts: [
      { l: 'Pagar os fornecedores', e: { caixa: -0.3, apr: { capital: 1, baixada: 1 }, risk: { contas: -4, saneamento: -2 } }, r: 'A dívida é paga. A merenda volta. O caixa fica menor e mais limpo.' },
      { l: 'Priorizar merenda e remédio', e: { caixa: -0.15, apr: { capital: 2 }, risk: { contas: -2 } }, r: 'A merenda e o remédio chegam. O material de limpeza fica na fila.' },
      { l: 'Rolar a dívida', e: { caixa: 0.1, risk: { contas: 4, saneamento: 3 }, esc: 2 }, r: 'A dívida rola. Os fornecedores também.' }
    ]
  },
  {
    id: 't3_decimo_folha', t: 3, from: 'Fazenda', who: 'Dr. Otávio Salles', subj: 'Erro na folha pagou R$ 120 milhões a mais',
    body: 'Um erro no sistema pagou R$ 120 milhões a mais para 8 mil servidores. O dinheiro já foi gasto em parte.\n\nCobrar de volta é impopular. Não cobrar é escândalo. O sistema culpa a atualização.',
    opts: [
      { l: 'Cobrar o valor pago a mais', e: { caixa: 0.15, apr: { capital: -2 }, risk: { contas: -3 }, trust: { marta: -3 } }, r: 'A cobrança sai em 24 parcelas. O servidor reclama. O caixa recupera metade.' },
      { l: 'Absorver o prejuízo', e: { caixa: -0.1, apr: { capital: 1 }, risk: { contas: 2 }, trust: { marta: 3 } }, r: 'O prejuízo é absorvido. O servidor agradece. A imprensa pergunta.' },
      { l: 'Esconder o erro', e: { esc: 4, risk: { contas: 2 } }, r: 'O erro é escondido. A folha continua errada. O próximo pagamento também.' }
    ]
  },

  /* ---------- T3 · Réveillon ---------- */
  {
    id: 't3_reveillon_seguranca', t: 3, from: 'Segurança', who: 'Cel. Ricardo Braga', subj: 'Réveillon de Copacabana — efetivo dobrado',
    body: 'O Réveillon de Copacabana espera 2 milhões de pessoas. A PM pede efetivo dobrado, horas extras e um plano que ninguém leu.\n\nO plano tem 80 páginas. A praia tem 4 km. A conta tem dois zeros.',
    opts: [
      { l: 'Reforçar a segurança', e: { caixa: -0.2, seg: 3, apr: { capital: 3 }, risk: { seguranca: -5 } }, r: 'O efetivo dobra. A festa acontece. A conta chega em janeiro.' },
      { l: 'Contratar segurança privada', e: { caixa: -0.1, apr: { capital: 1 }, esc: 2 }, r: 'A segurança privada cobre a orla. O contrato cobre outra coisa.' },
      { l: 'Reduzir o efetivo', e: { seg: -3, apr: { capital: -2 }, risk: { seguranca: 5 } }, r: 'O efetivo reduz. A multidão não.' }
    ]
  },
  {
    id: 't3_reveillon_palco', t: 3, from: 'Turismo', who: 'Vera Lúcia', subj: 'Show gratuito na praia — R$ 8 milhões',
    body: 'Um artista nacional oferece um show gratuito na praia por R$ 8 milhões. O cachê é alto, o retorno é incerto e a multidão é certa.\n\nA produtora diz que é "presente para a cidade". A Fazenda diz que o presente tem nota fiscal.',
    opts: [
      { l: 'Contratar o show', e: { caixa: -0.25, apr: { capital: 3, lagos: 1 }, risk: { seguranca: 2 } }, r: 'O show acontece. A praia lota. O cachê vira manchete e meme.' },
      { l: 'Buscar patrocínio privado', e: { caixa: 0.02, apr: { capital: 2 }, esc: 3 }, r: 'Um patrocinador cobre o cachê. Em troca, quer o palco com o nome dele.' },
      { l: 'Cancelar o show', e: { caixa: 0.05, apr: { capital: -3 }, trust: { vera: -2 } }, r: 'O show é cancelado. A cidade reclama. A produtora processa.' }
    ]
  },
  {
    id: 't3_reveillon_bares', t: 3, from: 'Turismo', who: 'Vera Lúcia', subj: 'Bares da orla querem funcionar até 6h',
    body: 'Os bares da orla pedem licença para funcionar até as 6h no Réveillon. A proposta divide a vizinhança e o secretário de Segurança.\n\nO comércio quer faturar. Os moradores querem dormir. A polícia quer menos briga.',
    opts: [
      { l: 'Autorizar até 6h', e: { caixa: 0.05, apr: { capital: 2 }, risk: { seguranca: 3 } }, r: 'Os bares abrem até o sol nascer. A cidade fatura. A vizinhança reclama no grupo.' },
      { l: 'Autorizar até 2h', e: { caixa: 0.02, apr: { capital: 1 } }, r: 'O meio-termo é assinado. Todos reclamam um pouco. É o melhor que se consegue.' },
      { l: 'Manter o horário normal', e: { apr: { capital: -1 }, alerj: 1 }, r: 'O horário é mantido. Os bares reclamam. Os moradores dormem.' }
    ]
  },
  {
    id: 't3_reveillon_imprensa', t: 3, from: 'Turismo', who: 'Vera Lúcia', subj: 'Transmissão ao vivo do Réveillon — quem paga?',
    body: 'Uma emissora quer transmitir o Réveillon ao vivo e cobra R$ 5 milhões pela produção. Em troca, o Rio aparece para o Brasil inteiro.\n\nO secretário de Comunicação diz que é barato. A Fazenda diz que é caro. O povo diz que já pagou.',
    opts: [
      { l: 'Pagar a transmissão', e: { caixa: -0.1, apr: { capital: 2 }, trust: { vera: 2 } }, r: 'A transmissão vai ao ar. O Rio aparece bonito. A conta aparece em janeiro.' },
      { l: 'Liberar sem pagar', e: { apr: { capital: 1 } }, r: 'A emissora transmite de graça. O enquadramento é outro. O prefeito aparece mais.' },
      { l: 'Recusar a transmissão', e: { apr: { capital: -1 }, trust: { vera: -2 } }, r: 'A transmissão não acontece. O Réveillon acontece. Ninguém vê.' }
    ]
  }
];
