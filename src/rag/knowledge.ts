/**
 * Base de conhecimento do assistente do portfólio.
 *
 * Cada documento é um "chunk" pequeno e focado num assunto, o que deixa a busca
 * mais precisa. Para ensinar algo novo ao assistente, basta adicionar um item aqui.
 */
export interface KnowledgeDoc {
  id: string;
  title: string;
  tags: string[];
  content: string;
}

export const BIRTH_DATE = '1998-01-04';

export const knowledge: KnowledgeDoc[] = [
  {
    id: 'perfil',
    title: 'Perfil',
    tags: [
      'quem é',
      'resumo',
      'sobre',
      'apresentação',
      'idade',
      'nascimento',
      'biografia',
    ],
    content:
      'Paulo Roberto Lopes é desenvolvedor de software focado em mobile, nascido em 04 de janeiro de 1998, no Ceará (Brasil). ' +
      'Bacharel em Ciência da Computação pela Universidade Estadual Vale do Acaraú (UVA). ' +
      'Trabalha com aplicações web e móveis, APIs, integração de sistemas, bancos relacionais e não relacionais e serviços em nuvem, usando React.js, React Native, TypeScript, .NET, .NET Framework, NestJS, SQL Server, PostgreSQL, MongoDB e Firebase. ' +
      'Desenvolve, publica e mantém apps para Android e iOS. ' +
      'Já foi Tech Lead de Soluções na Grendene. ' +
      'Programa desde a iniciação científica em 2018 e atua no mercado desde 2020. ' +
      'Interesses: engenharia de software, desenvolvimento de sistemas, computação aplicada, inteligência artificial e informática na educação.',
  },
  {
    id: 'contato',
    title: 'Contato e disponibilidade',
    tags: [
      'email',
      'linkedin',
      'github',
      'contratar',
      'vaga',
      'clt',
      'pj',
      'remoto',
      'home office',
      'salário',
      'pretensão',
    ],
    content:
      'Contato: e-mail prlopes_@hotmail.com, LinkedIn https://br.linkedin.com/in/paulo-roberto-lopes-402b181a2 e GitHub https://github.com/PauloCazuza. ' +
      'Portfólio: https://pauloroberto.cloud. ' +
      'Aberto a conversar sobre novos projetos e oportunidades, nos modelos CLT ou PJ, com preferência por trabalho remoto (home office). ' +
      'Pretensão salarial a combinar diretamente com ele.',
  },
  {
    id: 'formacao',
    title: 'Formação acadêmica',
    tags: [
      'faculdade',
      'graduação',
      'universidade',
      'ciência da computação',
      'uva',
      'estudos',
      'estudou',
      'formado',
      'escola',
      'inglês',
      'curso',
      'ifrs',
      'ira',
    ],
    content:
      'Paulo cursou Bacharelado em Ciência da Computação na Universidade Estadual Vale do Acaraú (UVA), em Sobral-CE, de 2016 a 2022. ' +
      'Recebeu o Certificado de Mérito Acadêmico pelo maior Índice de Rendimento Acadêmico (IRA) do curso no período 2022.2. ' +
      'Em 2026 fez os cursos de Inglês 1, 2 e 3 (30h cada) no Instituto Federal do Rio Grande do Sul (IFRS). ' +
      'Ensino médio na EEM Raimundo da Cunha Brito (2013-2015).',
  },
  {
    id: 'iniciacao-cientifica',
    title: 'Iniciação científica e o app HelpTeen (2018-2020)',
    tags: [
      'bolsista',
      'pesquisa',
      'funcap',
      'helpteen',
      'primeiro app',
      'chatbot',
      'fórum',
      'firebase',
      'react native',
      'adolescentes',
      'saúde',
      'prêmio',
    ],
    content:
      'De 2018 a 2020 Paulo foi bolsista de iniciação científica da FUNCAP (Fundação Cearense de Apoio ao Desenvolvimento Científico e Tecnológico) no projeto de pesquisa "Aplicativo Multimídia", coordenado pela Profa. ' +
      'Maristela Inês Osawa Vasconcelos. ' +
      'O projeto construiu e validou o HelpTeen, um aplicativo educativo para prevenção da violência contra adolescentes, feito em React Native com Firebase, com chatbot e fórum online em tempo real e publicado no Google Play. ' +
      'O trabalho "Construção de um aplicativo móvel de saúde educativa HelpTeen para a prevenção da violência contra adolescentes" ganhou o 1º lugar em Ciências Exatas e da Terra no XXI Encontro de Iniciação Científica da UVA, em 2019.',
  },
  {
    id: 'grendene',
    title: 'Grendene S/A (08/2020 a 06/2024)',
    tags: [
      'empresa',
      'emprego',
      'carreira',
      'tech lead',
      'liderança',
      'analista',
      'programador',
      'frontend',
      'indústria',
      'calçados',
      'clt',
    ],
    content:
      'Paulo trabalhou na Grendene S/A (uma das maiores fabricantes de calçados do Brasil), como CLT, de 20/08/2020 a 05/06/2024. ' +
      'Cargos: ' +
      'Programador de Sistemas (08/2020 a 07/2021), Analista de Sistemas (07/2021 a 10/2021), Analista de Desenvolvimento de Sistemas I (11/2021 a 07/2022), Analista de Desenvolvimento de Sistemas II (07/2022 a 03/2023), Tech Lead de Soluções (03/2023 a 09/2023) e Analista de Desenvolvimento Frontend (09/2023 a 06/2024). ' +
      'Lá trabalhou com .NET, ReactJS, React Native, Firebase, SQL e Progress 4GL em sistemas internos, que são protegidos e por isso não aparecem no portfólio.',
  },
  {
    id: 'certsys',
    title: 'Certsys Tecnologia da Informação (06/2024 a 03/2025)',
    tags: [
      'empresa',
      'emprego',
      'carreira',
      'certsys',
      'desenvolvedor pleno',
      'consultoria',
      'clt',
    ],
    content:
      'De 10/06/2024 a 14/03/2025 Paulo foi Desenvolvedor Pleno (CLT) na Certsys Tecnologia da Informação. ' +
      'Os projetos dessa fase são de clientes e confidenciais, por isso não aparecem no portfólio.',
  },
  {
    id: 'carreira-resumo',
    title: 'Linha do tempo da carreira',
    tags: [
      'carreira',
      'trajetória',
      'experiência',
      'empregos',
      'linha do tempo',
      'anos de experiência',
      'atual',
      'hoje',
    ],
    content:
      'Resumo da carreira do Paulo: ' +
      '2017-2019 monitor acadêmico na UVA; ' +
      '2018-2020 bolsista de iniciação científica (FUNCAP) criando o app HelpTeen; ' +
      '08/2020-06/2024 Grendene S/A, de Programador de Sistemas a Tech Lead de Soluções e Analista de Desenvolvimento Frontend; ' +
      '06/2024-03/2025 Desenvolvedor Pleno na Certsys; depois disso, desenvolvimento dos apps oficiais da Prefeitura de Sobral publicados na App Store e no Google Play (MobSol, Adopet, CIP-TEA, CIP-FIBRO e IPTU Sobral) e dos apps da Vexis Tecnologia e Saúde (Vexis, Vexis Profissional, NrNow e NrNow Profissional).',
  },
  {
    id: 'monitoria',
    title: 'Monitoria acadêmica (2017-2019)',
    tags: [
      'monitor',
      'monitoria',
      'algoritmos',
      'estrutura de dados',
      'lógica de programação',
      'ensino',
      'didática',
    ],
    content:
      'Na UVA Paulo foi monitor de Lógica de Programação (2017.1), Estrutura de Dados (2018.1) e Construção e Análise de Algoritmos (2018.2), com 192 horas certificadas em cada, e monitor voluntário de Construção e Análise de Algoritmos em 2019.1.',
  },
  {
    id: 'publicacoes',
    title: 'Publicações e prêmios',
    tags: [
      'artigo',
      'publicação',
      'paper',
      'congresso',
      'sbie',
      'pensamento computacional',
      'enfermagem em foco',
      'prêmio',
      'premiação',
      'lattes',
      'orcid',
    ],
    content:
      'Publicações do Paulo (LOPES, P. ' +
      'R.): ' +
      '"Validação do aplicativo HelpTeen para prevenção da violência contra adolescentes" (Enfermagem em Foco, 2020); ' +
      '"Violência contra adolescentes e as estratégias de enfrentamento" (Enfermagem em Foco, 2020); e "Análise da Adoção de Pensamento Computacional no Contexto Escolar Brasileiro: ' +
      'Um Mapeamento Sistemático da Literatura" (SBIE 2023, Sociedade Brasileira de Computação). ' +
      'Prêmios: ' +
      '1º lugar em Ciências Exatas e da Terra no XXI Encontro de Iniciação Científica da UVA (2019) e Certificado de Mérito Acadêmico pelo maior IRA do curso (2022.2). ' +
      'Currículo Lattes: https://busca-cv-lattes.cnpq.br/curriculo/8901576587433440 · ORCID: https://orcid.org/0000-0003-0890-0612',
  },
  {
    id: 'prefeitura-sobral',
    title: 'Apps da Prefeitura de Sobral',
    tags: [
      'prefeitura',
      'sobral',
      'governo',
      'setor público',
      'apps publicados',
      'app store',
      'google play',
      'cotec',
      'ios',
      'android',
    ],
    content:
      'Paulo desenvolveu todos os apps oficiais publicados pela Prefeitura Municipal de Sobral (Ceará) na App Store e no Google Play: ' +
      'MobSol Sobral (mobilidade urbana), Adopet Sobral (adoção de pets), CIP-TEA Digital (carteirinha para pessoas com TEA), CIP-FIBRO Digital (carteirinha para pessoas com fibromialgia) e IPTU Sobral (consulta e pagamento do IPTU). ' +
      'São 5 apps em produção, para iOS e Android, usados pelos cidadãos de Sobral.',
  },
  {
    id: 'app-mobsol',
    title: 'MobSol Sobral',
    tags: [
      'mobilidade',
      'ônibus',
      'transporte público',
      'mapa',
      'rotas',
      'tempo real',
      'gps',
      'horários',
    ],
    content:
      'MobSol Sobral é o app de mobilidade urbana de Sobral-CE. ' +
      'Recursos: mapa interativo com paradas próximas e rotas destacadas, visualização dos ônibus em tempo quase real, planejamento de viagem com busca de destino, filtros de embarque e desembarque, horários das linhas, pontos de venda e notificações sobre o serviço. ' +
      'App Store: https://apps.apple.com/br/app/mobsol-sobral/id6758208453 · Google Play: https://play.google.com/store/apps/details?id=com.cotec.MobSol',
  },
  {
    id: 'app-adopet',
    title: 'Adopet Sobral',
    tags: [
      'pets',
      'adoção',
      'animais',
      'abrigo',
      'cachorro',
      'gato',
      'fila de espera',
      'castração',
      'vacinação',
    ],
    content:
      'Adopet Sobral é o app oficial da Prefeitura de Sobral para adoção de pets do abrigo municipal. ' +
      'Permite ver os pets disponíveis com fotos, porte, idade e temperamento, favoritar, manifestar interesse e acompanhar a solicitação, entrar na fila de espera e ver a posição em tempo real, receber avisos de feiras de adoção, vacinação e mutirões de castração e agendar a retirada do pet. ' +
      'App Store: https://apps.apple.com/br/app/adopet-sobral/id6807987180 · Google Play: https://play.google.com/store/apps/details?id=com.cotec.sobralpet',
  },
  {
    id: 'app-ciptea',
    title: 'CIP-TEA Digital Sobral',
    tags: [
      'tea',
      'autismo',
      'carteirinha',
      'gov.br',
      'login',
      'pdf',
      'cras',
      'benefícios',
      'acessibilidade',
    ],
    content:
      'CIP-TEA Digital facilita o acesso às carteirinhas de pessoas com Transtorno do Espectro Autista emitidas pela Prefeitura de Sobral: login com gov.br, dependentes, notificações e FAQ, exportação dos cartões em PDF, sincronização e contatos dos CRAS. ' +
      'App Store: https://apps.apple.com/br/app/cip-tea-digital-sobral/id6758206278 · Google Play: https://play.google.com/store/apps/details?id=com.cotec.ciptea',
  },
  {
    id: 'app-cipfibro',
    title: 'CIP-FIBRO Digital Sobral',
    tags: [
      'fibromialgia',
      'carteirinha',
      'gov.br',
      'offline',
      'pdf',
      'cras',
      'benefícios',
      'dependentes',
    ],
    content:
      'CIP-FIBRO Digital é a versão digital da carteirinha CIP-FIBRO (pessoas com fibromialgia) de Sobral: acesso rápido via gov.br, carteirinha, dependentes, notificações e FAQ/contatos dos CRAS, exportação em PDF e uso offline com sincronização. ' +
      'App Store: https://apps.apple.com/br/app/cip-fibro-digital-sobral/id6780520242 · Google Play: https://play.google.com/store/apps/details?id=com.cotec.cipfibro',
  },
  {
    id: 'app-iptu',
    title: 'IPTU Sobral',
    tags: [
      'iptu',
      'imposto',
      'dam',
      'pagamento',
      'imóveis',
      'finanças',
      'tributos',
    ],
    content:
      'IPTU Sobral permite consultar imóveis, emitir DAMs e acompanhar pagamentos do IPTU de Sobral pelo celular, de forma simples e segura. ' +
      'App Store: https://apps.apple.com/br/app/iptu-sobral/id6761263497 · Google Play: https://play.google.com/store/apps/details?id=com.cotec.IPTUSobral',
  },
  {
    id: 'vexis',
    title: 'Apps da Vexis Tecnologia e Saúde',
    tags: [
      'vexis',
      'vexis tecnologia e saúde',
      'saúde',
      'healthtech',
      'telemedicina',
      'nrnow',
      'nr-1',
      'apps publicados',
      'atual',
    ],
    content:
      'Paulo também desenvolveu e publicou os apps da Vexis Tecnologia e Saúde, empresa de tecnologia em saúde, na App Store e no Google Play. ' +
      'São quatro apps em duas frentes: telemedicina (Vexis, para pacientes, e Vexis Profissional, para profissionais de saúde) ' +
      'e saúde ocupacional (NrNow e NrNow Profissional, para gestão de riscos psicossociais em conformidade com a NR-1). ' +
      'Com os 5 apps da Prefeitura de Sobral, são 9 apps publicados nas lojas.',
  },
  {
    id: 'app-vexis',
    title: 'Vexis (telemedicina para pacientes)',
    tags: [
      'vexis',
      'telemedicina',
      'consulta',
      'médico',
      'videochamada',
      'vídeo',
      'pix',
      'receita',
      'atestado',
      'saúde',
      'paciente',
    ],
    content:
      'Vexis é um app de telemedicina para pacientes: consultas por videochamada agendadas ou imediatas (conectando a um clínico disponível em tempo real), ' +
      'chat de triagem antes do atendimento, busca de profissionais por nome e especialidade, receitas, atestados, pedidos de exame e planos de tratamento em PDF, ' +
      'pagamento por cartão de crédito (com cartões salvos) ou PIX, modo picture-in-picture e histórico de atendimentos. Publicado pela Vexis Tecnologia e Saúde. ' +
      'App Store: https://apps.apple.com/br/app/vexis/id6756923378 · Google Play: https://play.google.com/store/apps/details?id=com.vexis.patient',
  },
  {
    id: 'app-vexis-profissional',
    title: 'Vexis Profissional (telemedicina para profissionais de saúde)',
    tags: [
      'vexis profissional',
      'médico',
      'profissional de saúde',
      'agenda',
      'videochamada',
      'receita',
      'atestado',
      'recebimentos',
      'telemedicina',
      'saúde',
    ],
    content:
      'Vexis Profissional é o app para médicos e profissionais de saúde atenderem pacientes por vídeo: agenda de horários, disponibilidade para consultas imediatas em tempo real, ' +
      'chat de triagem, perfil com especialidades, emissão de receitas, atestados, solicitações de exame e planos de tratamento, mensagens em tempo real, histórico e acompanhamento de recebimentos. ' +
      'App Store: https://apps.apple.com/br/app/vexis-profissional/id6756923357 · Google Play: https://play.google.com/store/apps/details?id=com.vexis.professional',
  },
  {
    id: 'app-nrnow',
    title: 'NrNow e NrNow Profissional (riscos psicossociais / NR-1)',
    tags: [
      'nrnow',
      'nr-1',
      'nr1',
      'riscos psicossociais',
      'saúde ocupacional',
      'saúde mental',
      'empresas',
      'compliance',
      'saúde',
    ],
    content:
      'NrNow é o app mobile complementar de uma plataforma de diagnóstico, análise e gestão de riscos psicossociais nas empresas, em conformidade com a NR-1. ' +
      'NrNow Profissional é o app exclusivo para os profissionais que atuam na plataforma. Ambos publicados pela Vexis Tecnologia e Saúde. ' +
      'NrNow — App Store: https://apps.apple.com/br/app/nrnow/id6786725364 · Google Play: https://play.google.com/store/apps/details?id=com.guardachuva.NrNow. ' +
      'NrNow Profissional — App Store: https://apps.apple.com/br/app/nrnow-profissional/id6786732938 · Google Play: https://play.google.com/store/apps/details?id=com.guardachuva.NrNowProfessional',
  },
  {
    id: 'projetos-privados',
    title: 'Projetos privados',
    tags: [
      'privado',
      'confidencial',
      'nda',
      'sigilo',
      'clientes',
      'empresas',
      'não pode mostrar',
      'portfólio',
    ],
    content:
      'Grande parte do trabalho do Paulo está em projetos privados de empresas e clientes, protegidos por contrato de confidencialidade (NDA). ' +
      'Por isso código, telas e nomes de clientes não podem ser mostrados. ' +
      'Nesses projetos ele trabalhou com Node.js, .NET, ASP.NET, SQL Server, PostgreSQL, MongoDB e Firebase, em arquiteturas de microsserviços e monolíticas: sistemas corporativos de grande porte, integrações com ERP, APIs de alto volume e apps com dados em tempo real. ' +
      'Ele pode explicar decisões técnicas e desafios desses projetos em uma conversa, sem expor informações sigilosas.',
  },
  {
    id: 'stack-mobile',
    title: 'Mobile',
    tags: [
      'react native',
      'expo',
      'ios',
      'android',
      'app',
      'lojas',
      'publicação',
      'push',
      'offline',
      'swift',
    ],
    content:
      'Mobile é o foco principal do Paulo. ' +
      'Ele desenvolve com React Native e Expo para iOS e Android, cuidando de todo o ciclo: arquitetura do app, navegação, estado, integração com APIs, autenticação (incluindo gov.br), notificações push, mapas e geolocalização, suporte offline e sincronização, geração de PDF, builds, assinatura e publicação na App Store e no Google Play. ' +
      'Tem também um template próprio para iniciar projetos Expo.',
  },
  {
    id: 'stack-node',
    title: 'Node.js',
    tags: [
      'node',
      'nodejs',
      'nestjs',
      'express',
      'typescript',
      'javascript',
      'api',
      'backend',
    ],
    content:
      'Paulo desenvolve back-ends em Node.js com TypeScript, usando NestJS e Express para APIs REST, integrações e serviços. ' +
      'O próprio backend deste portfólio é feito em NestJS, com este assistente usando RAG sobre a base de conhecimento dele.',
  },
  {
    id: 'stack-dotnet',
    title: '.NET e ASP.NET',
    tags: [
      'dotnet',
      '.net',
      'asp.net',
      'c#',
      'csharp',
      'web api',
      'entity framework',
      'backend',
    ],
    content:
      'Paulo tem experiência com .NET (incluindo .NET Core) e ASP.NET / ASP.NET Core em C#, construindo Web APIs, sistemas corporativos e integrações. ' +
      'Usou .NET por anos no ambiente industrial da Grendene e em projetos privados.',
  },
  {
    id: 'stack-dados',
    title: 'Bancos de dados',
    tags: [
      'sql server',
      'postgresql',
      'postgres',
      'mongodb',
      'mongo',
      'firebase',
      'firestore',
      'sql',
      'nosql',
      'banco de dados',
      'modelagem',
    ],
    content:
      'Bancos de dados que o Paulo usa: ' +
      'SQL Server e PostgreSQL (relacionais, modelagem, consultas e performance), MongoDB (documentos, NoSQL) e Firebase (Firestore, Realtime Database, Authentication e notificações) para apps em tempo real. ' +
      'Escolhe o banco conforme o contexto de cada serviço.',
  },
  {
    id: 'arquitetura-microsservicos',
    title: 'Arquitetura de microsserviços',
    tags: [
      'microsserviços',
      'microservices',
      'distribuído',
      'mensageria',
      'filas',
      'docker',
      'escalabilidade',
      'gateway',
    ],
    content:
      'Paulo tem experiência com arquitetura de microsserviços: serviços independentes com deploy isolado, banco de dados por contexto, comunicação via APIs e mensageria, API gateway, containers Docker e cuidados com observabilidade e consistência entre serviços. ' +
      'Aplicou isso em projetos privados com Node.js e .NET.',
  },
  {
    id: 'arquitetura-monolito',
    title: 'Arquitetura monolítica',
    tags: [
      'monolito',
      'monolítico',
      'modular',
      'clean architecture',
      'design patterns',
      'arquitetura',
    ],
    content:
      'Paulo também trabalha com arquitetura monolítica, de preferência como monolito modular: um único deploy, módulos bem separados e regras de negócio organizadas (Clean Architecture e Design Patterns). ' +
      'Ele defende escolher entre monolito e microsserviços pelo tamanho do time e do problema, não por moda.',
  },
  {
    id: 'lideranca',
    title: 'Liderança técnica',
    tags: [
      'tech lead',
      'liderança',
      'equipe',
      'time',
      'mentoria',
      'code review',
      'gestão',
    ],
    content:
      'Como Tech Lead de Soluções na Grendene (2023), Paulo liderou equipe de desenvolvimento: definia arquitetura e padrões, fazia code review, mentorava devs mais novos, traduzia necessidades do negócio em soluções técnicas e acompanhava as entregas do time.',
  },
  {
    id: 'frontend',
    title: 'Front-end web',
    tags: [
      'react',
      'reactjs',
      'next.js',
      'nextjs',
      'web',
      'frontend',
      'typescript',
    ],
    content:
      'Na web, Paulo trabalha com React, Next.js e TypeScript. ' +
      'Este portfólio (pauloroberto.cloud) foi feito em Next.js, com um carrossel 3D em cilindro feito em CSS.',
  },
  {
    id: 'ovotech',
    title: 'OvoTech (IA para avicultura)',
    tags: [
      'ovotech',
      'ia',
      'inteligência artificial',
      'llm',
      'avicultura',
      'ovos',
      'galinhas',
      'agro',
    ],
    content:
      'OvoTech é um projeto do Paulo que usa IA (LLM) para analisar lotes de aves das linhagens Embrapa 051 e Nova Gen: compara a taxa de postura e o peso reais com as curvas esperadas, aponta desvios e sugere ações corretivas. ' +
      'O endpoint de IA roda no mesmo backend NestJS deste portfólio.',
  },
  {
    id: 'projetos-github',
    title: 'Projetos públicos no GitHub',
    tags: [
      'github',
      'open source',
      'estudos',
      'repositórios',
      'skeepbook',
      'bookstore',
      'puppeteer',
    ],
    content:
      'No GitHub (PauloCazuza) há projetos públicos de estudo: skeepbook (app para pesagem de ovelhas), bookstore (livraria em React Native), igniteteams (app React Native do Ignite), template-initial-expo (template base para projetos Expo), automatic-result-futebol (automação com Puppeteer), APIs Node de geração de PDF e trabalhos da faculdade.',
  },
  {
    id: 'ia-rag',
    title: 'IA e este assistente',
    tags: [
      'rag',
      'ia',
      'chatbot',
      'llm',
      'deepseek',
      'assistente',
      'como funciona',
    ],
    content:
      'Este assistente usa RAG (Retrieval-Augmented Generation): cada pergunta é comparada com a base de conhecimento do Paulo com busca BM25, os trechos mais relevantes são enviados ao modelo de linguagem e a resposta é gerada só com base neles, citando as fontes. ' +
      'Foi construído pelo Paulo em NestJS.',
  },
];
