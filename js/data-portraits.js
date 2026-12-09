/* ============================================================
   POLITICS 27 — retratos 3x4, fichas funcionais e anexos
   Estilo: pixel art VGA, ficha de servidor público de 1997.
   Tudo fictício. Os problemas, não.
   ============================================================ */

const PORTRAITS = {
  vania: {
    id: 'vania', name: 'Dra. Vânia Porto', role: 'Chefe de Gabinete', org: 'Chefia de Gabinete',
    quote: '"Conforme conversado."',
    bio: 'Sobreviveu a seis governos e a três reformas administrativas. Sabe onde ficam os arquivos que ninguém deveria abrir.',
    file: '001', skin: '#e0b088', hair: 'bun', hairColor: '#3a2a1e', eyes: 'sharp', brows: 'normal',
    mouth: 'neutral', facial: 'none', glasses: 'thin', headwear: 'none', outfit: 'blazer',
    outfitColor: '#2a3a5a', blouse: '#e8e8e8', accessory: 'pin', accessoryColor: '#c8a830', bg: '#2f5566'
  },
  otavio: {
    id: 'otavio', name: 'Dr. Otávio Salles', role: 'Secretário de Fazenda', org: 'Fazenda',
    quote: '"A conta não fecha. Ela nunca fecha."',
    bio: 'Ortodoxo, metódico e convencido de que todo problema se resolve com um corte de 12%. A calculadora dele tem fita.',
    file: '002', skin: '#d8a878', hair: 'bald', hairColor: '#8a8a8a', eyes: 'tired', brows: 'normal',
    mouth: 'frown', facial: 'none', glasses: 'round', headwear: 'none', outfit: 'suit',
    outfitColor: '#3a3a42', tie: '#8a2020', accessory: 'pin', accessoryColor: '#c8a830', bg: '#3a4a5a'
  },
  braga: {
    id: 'braga', name: 'Cel. Ricardo Braga', role: 'Secretário de Segurança', org: 'Defesa Civil · Segurança',
    quote: '"Chama toda operação de cirúrgica."',
    bio: 'Comandou a Defesa Civil em quatro verões e enterrou menos gente do que os relatórios previam. Considera isso uma vitória.',
    file: '003', skin: '#b07850', hair: 'military', hairColor: '#2a2a2a', eyes: 'sharp', brows: 'thick',
    mouth: 'neutral', facial: 'mustache', glasses: 'none', headwear: 'cap', hatColor: '#2a3a2a',
    outfit: 'uniform', outfitColor: '#3a4a32', accessory: 'badge', accessoryColor: '#c8a830', bg: '#3a5a3a'
  },
  lucia: {
    id: 'lucia', name: 'Profa. Lúcia Andrade', role: 'Secretária de Educação', org: 'Educação',
    quote: '"A categoria está mobilizada."',
    bio: 'Professora de história antes de virar secretária. Ainda dá uma aula por mês para não esquecer por que aceitou o cargo.',
    file: '004', skin: '#c88a5a', hair: 'curly', hairColor: '#2a1a12', eyes: 'kind', brows: 'normal',
    mouth: 'smile', facial: 'none', glasses: 'none', headwear: 'none', outfit: 'blazer',
    outfitColor: '#3a5a3a', blouse: '#f0e8d8', accessory: 'pin', accessoryColor: '#b04a2a', bg: '#4a5a3a'
  },
  beatriz: {
    id: 'beatriz', name: 'Dra. Beatriz Nunes', role: 'Secretária de Saúde', org: 'Saúde',
    quote: '"A fila é um paciente. Está sempre esperando."',
    bio: 'Infectologista. Entrou no governo para resolver a fila e descobriu que a fila tem CNPJ, orçamento e advogado.',
    file: '005', skin: '#d8a878', hair: 'bob', hairColor: '#3a2418', eyes: 'tired', brows: 'worried',
    mouth: 'neutral', facial: 'none', glasses: 'none', headwear: 'none', outfit: 'labcoat',
    outfitColor: '#e8e8e8', blouse: '#d8e8e8', accessory: 'badge', accessoryColor: '#2a6fb0', bg: '#4a6a7a'
  },
  mauro: {
    id: 'mauro', name: 'Eng. Mauro Tavares', role: 'Secretário de Transportes', org: 'Transportes',
    quote: '"O trem não espera. A concessionária, sim."',
    bio: 'Engenheiro ferroviário. Tem uma maquete de trem na sala e um dossiê contra a concessionária na gaveta. A maquete funciona.',
    file: '006', skin: '#c89060', hair: 'short', hairColor: '#4a3a2a', eyes: 'normal', brows: 'thick',
    mouth: 'neutral', facial: 'beard', glasses: 'none', headwear: 'hardhat', hatColor: '#e8c020',
    outfit: 'field', outfitColor: '#5a6a3a', accessory: 'badge', accessoryColor: '#e8c020', bg: '#5a5a3a'
  },
  caio: {
    id: 'caio', name: 'Dr. Caio Mendes', role: 'Secretário de Ambiente', org: 'Ambiente',
    quote: '"A Baía é paciente terminal. Eu sou o plantonista."',
    bio: 'Biólogo marinho. Passou a vida estudando a Baía e agora tem o cargo que permite afundar dinheiro nela. Literalmente.',
    file: '007', skin: '#c08858', hair: 'long', hairColor: '#5a4a3a', eyes: 'kind', brows: 'normal',
    mouth: 'neutral', facial: 'beard', glasses: 'none', headwear: 'none', outfit: 'field',
    outfitColor: '#4a5a3a', accessory: 'badge', accessoryColor: '#2a8a5a', bg: '#2f5a4a'
  },
  vilela: {
    id: 'vilela', name: 'Dep. Sérgio Vilela', role: 'Líder do Governo', org: 'ALERJ',
    quote: '"Temos 36... mais ou menos."',
    bio: 'Conta votos desde 1998. Nunca acertou uma contagem, mas sempre soube para que lado o plenário estava respirando.',
    file: '008', skin: '#e0b088', hair: 'slick', hairColor: '#1e1a16', eyes: 'sharp', brows: 'normal',
    mouth: 'smirk', facial: 'none', glasses: 'square', headwear: 'none', outfit: 'suit',
    outfitColor: '#6a6a5a', tie: '#2a5a8a', accessory: 'pin', accessoryColor: '#b04a2a', bg: '#4a4a5a'
  },
  bruno: {
    id: 'bruno', name: 'Bruno Machado', role: 'Liderança da oposição', org: 'Oposição · MNR',
    quote: '"O Rio precisa de um novo tempo. De preferência, o meu."',
    bio: 'Liderança da oposição, 38 anos, camisa aberta e pesquisa própria. Já anunciou que disputa o governo antes de aprender o nome dos secretários.',
    file: '009', skin: '#c88a5a', hair: 'short', hairColor: '#1a1410', eyes: 'sharp', brows: 'normal',
    mouth: 'smirk', facial: 'none', glasses: 'none', headwear: 'none', outfit: 'tee',
    outfitColor: '#e8e8e8', accessory: 'none', bg: '#5a3a3a'
  },
  nelson: {
    id: 'nelson', name: 'Nelson Peixoto', role: 'Empresário', org: 'Porto do Açu',
    quote: '"Geração de emprego. Sempre geração de emprego."',
    bio: 'Dono do porto, de três empresas de logística e de uma paciência seletiva. O helicóptero tem o nome dele na porta.',
    file: '010', skin: '#b07850', hair: 'short', hairColor: '#d8d8d8', eyes: 'normal', brows: 'normal',
    mouth: 'smirk', facial: 'mustache', glasses: 'none', headwear: 'panama', hatColor: '#d8c8a0',
    outfit: 'suit', outfitColor: '#c8b890', tie: '#4a6a8a', accessory: 'pin', accessoryColor: '#c8a830', bg: '#5a5a4a'
  },
  marta: {
    id: 'marta', name: 'Marta Ribeiro', role: 'Sindicalista', org: 'Sindicato dos Servidores',
    quote: '"A categoria está mobilizada. A paciência, não."',
    bio: 'Professora licenciada e presidenta do sindicato. Conhece o estatuto melhor que o governo conhece o próprio orçamento.',
    file: '011', skin: '#8a5a3a', hair: 'curly', hairColor: '#1a1210', eyes: 'sharp', brows: 'thick',
    mouth: 'neutral', facial: 'none', glasses: 'none', headwear: 'none', outfit: 'tee',
    outfitColor: '#b04a2a', accessory: 'badge', accessoryColor: '#e8e8e8', bg: '#6a3a2a'
  },
  vera: {
    id: 'vera', name: 'Vera Lúcia', role: 'Jornalista', org: 'Imprensa',
    quote: '"A população quer saber. Eu também."',
    bio: 'Cobre o Palácio há 15 anos. Tem fontes em todos os andares, inclusive no que não existe oficialmente.',
    file: '012', skin: '#d8a878', hair: 'bob', hairColor: '#2a1a12', eyes: 'sharp', brows: 'normal',
    mouth: 'neutral', facial: 'none', glasses: 'none', headwear: 'none', outfit: 'blazer',
    outfitColor: '#3a3a4a', blouse: '#e8e8e8', accessory: 'headset', accessoryColor: '#222222', bg: '#3a3a5a'
  },
  ze: {
    id: 'ze', name: 'Zé do Suporte', role: 'Coordenação de TI', org: 'Tecnologia',
    quote: '"Já tentou desligar e ligar de novo?"',
    bio: 'O único que entende o Politics 27. Também o único que sabe que ninguém entende o Politics 27.',
    file: '013', skin: '#c89060', hair: 'short', hairColor: '#2a1a10', eyes: 'tired', brows: 'normal',
    mouth: 'neutral', facial: 'none', glasses: 'square', headwear: 'beanie', hatColor: '#2a4a6a',
    outfit: 'flannel', outfitColor: '#8a3a3a', accessory: 'headset', accessoryColor: '#222222', bg: '#2a3a4a'
  },
  assessor: {
    id: 'assessor', name: 'Assessor', role: 'Assistente vitalício', org: 'Sistema · 1997',
    quote: '"Eu sou só um disquete. Mas eu anoto tudo."',
    bio: 'Instalado em 1997. Ninguém conseguiu desinstalar. Tem opinião sobre tudo e um contrato que o RH não encontra desde 1998.',
    file: '097', kind: 'floppy', bg: '#14141e'
  },
  fazenda: {
    id: 'fazenda', name: 'Ministério da Fazenda', role: 'Governo Federal', org: 'Brasília',
    quote: '"O repasse está em análise."',
    bio: 'Um burocrata genérico com um pin da República e uma planilha que nunca abre. Fala em nome de Brasília; Brasília não confirma.',
    file: '014', skin: '#d8b090', hair: 'bald', hairColor: '#9a9a9a', eyes: 'tired', brows: 'normal',
    mouth: 'neutral', facial: 'none', glasses: 'square', headwear: 'none', outfit: 'suit',
    outfitColor: '#4a4a52', tie: '#2a3a6a', accessory: 'pin', accessoryColor: '#2a6fb0', bg: '#3a4a6a'
  },
  empresario: {
    id: 'empresario', name: 'Empresário (nome na nota)', role: 'Confidencial', org: 'Arquivo 97',
    quote: '"É só um investimento. Ninguém precisa saber."',
    bio: 'A ficha foi enviada sem foto. O arquivo diz que a foto existe, mas está "em revisão". A tarja preta é do sistema.',
    file: '???', kind: 'silhouette', bg: '#1a1a22'
  },
  henrique: {
    id: 'henrique', name: 'Dr. Henrique Sales', role: 'Liderança partidária', org: 'Diretório estadual',
    quote: '"Governar é conversar. Preferencialmente, com quem vota."',
    bio: 'Liderança partidária com longa experiência política. Nunca disputou uma eleição sozinho, mas nunca perdeu uma articulação.',
    file: '015', skin: '#e0b088', hair: 'slick', hairColor: '#9a9a9a', eyes: 'kind', brows: 'normal',
    mouth: 'smile', facial: 'none', glasses: 'round', headwear: 'none', outfit: 'suit',
    outfitColor: '#3a4a6a', tie: '#8a6a2a', accessory: 'pin', accessoryColor: '#c8a830', bg: '#3a5a6a'
  },
  vidal: {
    id: 'vidal', name: 'Delegado Marcos Vidal', role: 'Polícia Federal', org: 'PF · Superintendência',
    quote: '"É só uma conversa. Pode trazer o advogado."',
    bio: 'Delegado da PF, especializado em desvio de recursos públicos. Não sorri em fotos. Não sorri fora delas também.',
    file: '016', skin: '#c89060', hair: 'military', hairColor: '#1a1a1a', eyes: 'sharp', brows: 'thick',
    mouth: 'frown', facial: 'none', glasses: 'none', headwear: 'none', outfit: 'suit',
    outfitColor: '#2a2a32', tie: '#3a3a4a', accessory: 'badge', accessoryColor: '#c8a830', bg: '#2a2a3a'
  },
  reis: {
    id: 'reis', name: 'Promotor Augusto Reis', role: 'Ministério Público', org: 'MP · Patrimônio Público',
    quote: '"O prazo é meu. A pressa é sua."',
    bio: 'Promotor do patrimônio público. Tem 4 mil processos e uma pasta só com o seu nome. Diz que é coincidência.',
    file: '017', skin: '#d8a878', hair: 'short', hairColor: '#4a3a2a', eyes: 'sharp', brows: 'worried',
    mouth: 'neutral', facial: 'goatee', glasses: 'square', headwear: 'none', outfit: 'suit',
    outfitColor: '#4a3a2a', tie: '#6a2a2a', accessory: 'pin', accessoryColor: '#c8a830', bg: '#4a3a3a'
  },
  gov1: {
    id: 'gov1', name: 'Perfil A', role: 'Liderança política', org: 'Vida pública', gender: 'm',
    quote: '"Prometi. Agora é cumprir."', bio: 'Perfil de campanha. O marketing escolheu o terno; o eleitor escolheu o nome.',
    file: 'G1', skin: '#d8a878', hair: 'short', hairColor: '#2a1a12', eyes: 'sharp', brows: 'normal',
    mouth: 'neutral', facial: 'none', glasses: 'none', headwear: 'none', outfit: 'suit',
    outfitColor: '#2a3a5a', tie: '#8a2020', accessory: 'pin', accessoryColor: '#c8a830', bg: '#2a4a6a'
  },
  gov2: {
    id: 'gov2', name: 'Perfil B', role: 'Liderança política', org: 'Vida pública', gender: 'f',
    quote: '"Governar é escolher quem vai ficar irritado."', bio: 'Perfil de campanha. A foto foi tirada às 6h, antes da primeira crise.',
    file: 'G2', skin: '#c88a5a', hair: 'bob', hairColor: '#1a1210', eyes: 'sharp', brows: 'normal',
    mouth: 'smirk', facial: 'none', glasses: 'thin', headwear: 'none', outfit: 'blazer',
    outfitColor: '#3a3a4a', blouse: '#c8e0e0', accessory: 'pin', accessoryColor: '#c8a830', bg: '#2f5566'
  },
  gov3: {
    id: 'gov3', name: 'Perfil C', role: 'Liderança política', org: 'Vida pública', gender: 'm',
    quote: '"A conta fecha. Só não hoje."', bio: 'Perfil de campanha. Prometeu choque de gestão e recebeu um choque de realidade.',
    file: 'G3', skin: '#b07850', hair: 'bald', hairColor: '#8a8a8a', eyes: 'tired', brows: 'normal',
    mouth: 'neutral', facial: 'beard', glasses: 'round', headwear: 'none', outfit: 'suit',
    outfitColor: '#4a3a2a', tie: '#2a5a3a', accessory: 'pin', accessoryColor: '#c8a830', bg: '#4a4a3a'
  },
  gov4: {
    id: 'gov4', name: 'Perfil D', role: 'Liderança política', org: 'Vida pública', gender: 'f',
    quote: '"O povo não quer discurso. Quer ônibus."', bio: 'Perfil de campanha. Entrou na política pelo movimento de bairro e nunca saiu do mapa.',
    file: 'G4', skin: '#8a5a3a', hair: 'curly', hairColor: '#1a1210', eyes: 'kind', brows: 'normal',
    mouth: 'smile', facial: 'none', glasses: 'none', headwear: 'none', outfit: 'blazer',
    outfitColor: '#2a5a3a', blouse: '#f0e8d8', accessory: 'pin', accessoryColor: '#b04a2a', bg: '#4a5a3a'
  },
  gov5: {
    id: 'gov5', name: 'Perfil E', role: 'Liderança política', org: 'Vida pública', gender: 'm',
    quote: '"Experiência não se compra. Se aluga."', bio: 'Perfil de campanha. Já passou por várias áreas da gestão e promete ter um plano para cada problema.',
    file: 'G5', skin: '#e0b088', hair: 'slick', hairColor: '#c8c8c8', eyes: 'sharp', brows: 'normal',
    mouth: 'neutral', facial: 'none', glasses: 'square', headwear: 'none', outfit: 'suit',
    outfitColor: '#3a3a42', tie: '#6a2a2a', accessory: 'pin', accessoryColor: '#c8a830', bg: '#3a4a5a'
  },
  gov6: {
    id: 'gov6', name: 'Perfil F', role: 'Liderança política', org: 'Vida pública', gender: 'f',
    quote: '"Não vim para ser simpática. Vim para ser útil."', bio: 'Perfil de campanha. A única da chapa que leu o plano de governo inteiro.',
    file: 'G6', skin: '#d8a878', hair: 'long', hairColor: '#3a2418', eyes: 'sharp', brows: 'normal',
    mouth: 'neutral', facial: 'none', glasses: 'none', headwear: 'none', outfit: 'blazer',
    outfitColor: '#4a3a5a', blouse: '#e8e8e8', accessory: 'pin', accessoryColor: '#c8a830', bg: '#4a3a5a'
  },
  gov7: {
    id: 'gov7', name: 'Perfil G', role: 'Liderança política', org: 'Vida pública', gender: 'f',
    quote: '"O orçamento também é uma peça jurídica."', bio: 'Advogada de direitos humanos e ex-defensora pública. Entrou na disputa depois de ver três liminares virarem arquivo morto.',
    file: 'G7', skin: '#6e432a', hair: 'bun', hairColor: '#1a1210', eyes: 'sharp', brows: 'normal',
    mouth: 'neutral', facial: 'none', glasses: 'round', headwear: 'none', outfit: 'blazer',
    outfitColor: '#5a2a3a', blouse: '#f4efe6', accessory: 'pin', accessoryColor: '#c8a830', bg: '#4a2f3d'
  },
  gov8: {
    id: 'gov8', name: 'Perfil H', role: 'Liderança política', org: 'Vida pública', gender: 'f',
    quote: '"Quem conhece a escola do bairro conhece o estado."', bio: 'Professora comunitária na Baixada por vinte anos. Conhece cada linha de trem pelo barulho do freio.',
    file: 'G8', skin: '#c99368', hair: 'curly', hairColor: '#3a2214', eyes: 'kind', brows: 'normal',
    mouth: 'smile', facial: 'none', glasses: 'none', headwear: 'none', outfit: 'blazer',
    outfitColor: '#2a5a6a', blouse: '#ffe8b8', accessory: 'badge', accessoryColor: '#d8a830', bg: '#2c4f5a'
  },
  gov9: {
    id: 'gov9', name: 'Perfil I', role: 'Liderança política', org: 'Vida pública', gender: 'f',
    quote: '"Não prometa o que não cabe no anexo fiscal."', bio: 'Gestora pública de carreira. Já fechou folha, auditou contrato e sobreviveu a quatro secretários da Fazenda.',
    file: 'G9', skin: '#e8be98', hair: 'bob', hairColor: '#7a7a7a', eyes: 'sharp', brows: 'normal',
    mouth: 'neutral', facial: 'none', glasses: 'square', headwear: 'none', outfit: 'blazer',
    outfitColor: '#2a3a4a', blouse: '#e4ecf4', accessory: 'pin', accessoryColor: '#c8a830', bg: '#374858'
  }
};

const SENDER_PORTRAITS = {
  'Zé do Suporte': 'ze',
  'Cel. Ricardo Braga': 'braga',
  'Vera Lúcia': 'vera',
  'Dep. Sérgio Vilela': 'vilela',
  'Dr. Otávio Salles': 'otavio',
  'Marta Ribeiro': 'marta',
  'Eng. Mauro Tavares': 'mauro',
  'Dr. Caio Mendes': 'caio',
  'Dra. Vânia Porto': 'vania',
  'Nelson Peixoto': 'nelson',
  'Dra. Beatriz Nunes': 'beatriz',
  'Profa. Lúcia Andrade': 'lucia',
  'Ministério da Fazenda': 'fazenda',
  'Empresário (nome na nota)': 'empresario',
  'Assessor': 'assessor',
  'Dr. Henrique Sales': 'henrique',
  'Delegado Marcos Vidal': 'vidal',
  'Promotor Augusto Reis': 'reis',
  'Bruno Machado': 'bruno',
  'TI': 'ze',
  'Defesa Civil': 'braga',
  'Turismo': 'vera',
  'ALERJ': 'vilela',
  'Fazenda': 'otavio',
  'Brasília / Fazenda': 'otavio',
  'Brasília': 'fazenda',
  'Ambiente': 'caio',
  'Saúde': 'beatriz',
  'Transportes': 'mauro',
  'Sindicato dos Servidores': 'marta',
  'Porto do Açu': 'nelson',
  'Chefia de Gabinete': 'vania',
  'Gabinete': 'empresario',
  'Segurança': 'braga',
  'Mídia': 'vera',
  'Justiça Eleitoral': 'assessor',
  'Assessor': 'assessor',
  'Diretório estadual': 'henrique',
  'Polícia Federal': 'vidal',
  'Ministério Público': 'reis'
};

const AVATAR_OPTIONS = [
  { id: 'gov1', label: 'Terno e gravata' },
  { id: 'gov2', label: 'Blazer e óculos' },
  { id: 'gov3', label: 'Barba e experiência' },
  { id: 'gov4', label: 'Base comunitária' },
  { id: 'gov5', label: 'Cabelo grisalho' },
  { id: 'gov6', label: 'Cabelo longo' },
  { id: 'gov7', label: 'Advogada de direitos' },
  { id: 'gov8', label: 'Professora comunitária' },
  { id: 'gov9', label: 'Gestora pública' }
];

const PARTIES = {
  player: { name: 'Partido Fluminense Democrático', short: 'PFD', color: '#2a6fb0', number: '97' },
  bruno: { name: 'Movimento Novo Rio', short: 'MNR', color: '#b04a2a', number: '30' }
};

const CAST_ORDER = [
  'vania', 'otavio', 'braga', 'lucia', 'beatriz', 'mauro', 'caio',
  'vilela', 'henrique', 'marta', 'vera', 'nelson', 'bruno',
  'vidal', 'reis', 'ze', 'fazenda', 'empresario', 'assessor'
];

/* Anexos em pixel art. type: doc | photo | chart | map | contract | spreadsheet */
const ATTACHMENTS = {
  chuvas_2027: [{
    id: 'laudo_encosta', title: 'Laudo geotécnico — Encosta da Serra', type: 'doc', stamp: 'URGENTE',
    lines: [
      'LAUDO TÉCNICO Nº 097/2027 — DEFESA CIVIL',
      '',
      'Ponto de risco: Estrada da Serra, km 12',
      'Classificação: R4 (risco alto)',
      'Famílias na área: 214',
      '',
      'Conclusão: intervenção urgente antes do',
      'período de chuvas. Obra orçada em',
      'R$ 400 milhões. Sem intervenção, o',
      'risco de deslizamento é "significativo".',
      '',
      'Responsável: Eng.ª Helena Duarte',
      'CREA-RJ 97.441'
    ],
    sign: 'Defesa Civil do Estado do Rio de Janeiro'
  }],
  chuvas_2028: [{
    id: 'foto_serra', title: 'Registro aéreo — Serra', type: 'photo', scene: 'hill',
    caption: 'Voo de reconhecimento, 06h40. A encosta ainda está de pé. O relatório diz que é sorte.'
  }],
  trens_2027: [{
    id: 'foto_ramal', title: 'Foto de campo — Ramal Saracuruna', type: 'photo', scene: 'train',
    caption: 'Composição parada há 40 minutos entre Saracuruna e Gramacho. O passageiro da janela já sabe o discurso.'
  }],
  baixada_saneamento: [{
    id: 'mapa_esgoto', title: 'Cobertura de esgoto — Baixada', type: 'map', region: 'baixada',
    caption: 'Áreas em vermelho: esgoto a céu aberto. Áreas em azul: obra concluída. O azul cabe numa legenda.'
  }],
  acu_2028: [{
    id: 'licenca_acu', title: 'Licença ambiental prévia — Açu', type: 'doc', stamp: 'CONDICIONADA',
    lines: [
      'LICENÇA PRÉVIA Nº 097/2028 — INEA',
      '',
      'Empreendimento: Terminal de minério',
      'Local: Porto do Açu — São João da Barra',
      '',
      'Condicionantes: 47',
      'Prazo de instalação: 36 meses',
      'Compensação ambiental: a definir',
      '',
      'Observação: a "definição" depende de',
      'uma reunião que ainda não foi marcada.',
      '',
      'Assinado: Diretoria de Licenciamento'
    ],
    sign: 'Instituto Estadual do Ambiente'
  }],
  saude_2029: [{
    id: 'planilha_fila', title: 'Fila de cirurgias por regional', type: 'spreadsheet',
    headers: ['Regional', 'Na fila', 'Espera média', 'Meta'],
    rows: [
      ['Capital', '71.240', '14 meses', '6 meses'],
      ['Baixada', '58.900', '19 meses', '6 meses'],
      ['Leste', '31.500', '12 meses', '6 meses'],
      ['Serrana', '9.800', '8 meses', '6 meses'],
      ['Norte', '6.200', '7 meses', '6 meses'],
      ['Sul', '4.100', '6 meses', '6 meses'],
      ['Lagos', '2.900', '5 meses', '6 meses']
    ],
    caption: 'Planilha atualizada às 04h12. A coluna "meta" não é atualizada desde 2019.'
  }],
  baia_2029: [{
    id: 'analise_agua', title: 'Análise da água — 12 pontos', type: 'chart',
    bars: [
      { label: 'I. Governador', value: 18 },
      { label: 'Ilha Paquetá', value: 32 },
      { label: 'Niterói', value: 44 },
      { label: 'São Gonçalo', value: 12 },
      { label: 'Duque de Caxias', value: 9 },
      { label: 'Rio — Centro', value: 38 }
    ],
    max: 100,
    caption: 'Índice de qualidade da água (0–100). Quanto menor, mais esgoto. A Baía não melhorou com o ofício.'
  }],
  escandalo_2029: [{
    id: 'contrato_097', title: 'Contrato 097/2029 — confidencial', type: 'contract',
    lines: [
      'CONTRATO DE PRESTAÇÃO DE SERVIÇOS Nº 097/2029',
      '',
      'Contratante: Governo do Estado do Rio de Janeiro',
      'Contratada: [REDIGIDO]',
      'Objeto: serviços de [REDIGIDO]',
      'Valor: R$ [REDIGIDO] milhões',
      '',
      'Cláusula 7ª — A contratada se compromete a',
      'não divulgar [REDIGIDO] nem mencionar',
      'o nome do [REDIGIDO] em qualquer veículo.',
      '',
      'Cláusula 8ª — O foro de eleição é [REDIGIDO].',
      '',
      'Assinaturas: [REDIGIDO] e [REDIGIDO]'
    ],
    sign: 'Gabinete Civil — via confidencial'
  }],
  milicia_2029: [{
    id: 'relatorio_milicia', title: 'Relatório de inteligência — Baixada', type: 'doc', stamp: 'CONFIDENCIAL',
    lines: [
      'RELATÓRIO DE INTELIGÊNCIA Nº 441/2029',
      '',
      'Área monitorada: 3 bairros da Baixada',
      'Grupo: milícia com ramificação em',
      'transporte, gás e construção civil.',
      '',
      'Envolvimento de agentes públicos:',
      '— 2 lideranças locais (confirmado)',
      '— 1 assessor parlamentar (provável)',
      '— [REDIGIDO] (em apuração)',
      '',
      'Recomendação: operação conjunta com a PF.',
      'Risco de vazamento: alto.',
      '',
      'Responsável: Cel. Ricardo Braga'
    ],
    sign: 'Subsecretaria de Inteligência'
  }],
  vice_2029: [{
    id: 'pacto_vice', title: 'Minuta de pacto de governabilidade', type: 'doc', stamp: 'RESERVADO',
    lines: [
      'MINUTA — PACTO DE GOVERNABILIDADE',
      '',
      'Partes: Governo do Estado e base aliada',
      '',
      '1. A base vota o orçamento até 15/12.',
      '2. O governo libera 3 secretarias para',
      '   indicação dos partidos aliados.',
      '3. Nenhuma CPI será instalada antes',
      '   da eleição de 2030.',
      '4. O vice articula. O governador assina.',
      '',
      'Observação: o item 3 é o mais caro.',
      '',
      'Minuta elaborada por: Dr. Henrique Sales'
    ],
    sign: 'Diretório estadual'
  }]
};
