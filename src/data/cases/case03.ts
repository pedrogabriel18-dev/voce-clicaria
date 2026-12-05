import type { CaseDefinition } from '../../types/game';

export const case03: CaseDefinition = {
  id: 'case-03-perfil-perfeito',
  number: 3,
  title: 'O Perfil Perfeito',
  subtitle: 'Mentoria exclusiva e networking impecável em uma conta suspeitamente jovem',
  categoryLabel: 'Impersonação & Engenharia Social',
  difficulty: 'Intermediário',
  briefing:
    'Uma executiva influente chamada Clara Mendes iniciou conversa com Lucas Prado na rede ConectaBR, elogiando o portfólio dele e oferecendo acesso a um grupo privado de investidores — mediante uma "contribuição simbólica" de credenciamento. Investigue o perfil e a identidade real.',
  protagonistNote:
    'Aqui não tem português quebrado nem link feio. Engenharia social de verdade usa gentileza e ego. Lucas já está quase pagando pela "credencial VIP". Preciso checar o histórico dessa conta e a fonte oficial da Clara.',
  callerQuote:
    '{player}! A Clara Mendes da Mendes Ventures me mandou DM elogiando meus projetos! Sem nenhum erro de português e com 18 mil seguidores. Só pediu R$ 280 pra emitir a credencial do encontro privado. Parece legítimo, né?',
  callerCharacterId: 'lucas',
  apps: ['social', 'messages', 'browser'],
  defaultApp: 'social',
  structuredBriefing: {
    situation:
      'Um perfil chamado Clara Mendes enviou mensagem direta a Lucas Prado na ConectaBR elogiando seu portfólio e convidando-o para um encontro mediante taxa de R$ 280.',
    context:
      'A conta tem texto bem escrito e mais de 18 mil seguidores, o que deixou Lucas inclinado a pagar pela credencial antes do prazo noturno.',
    goal:
      'Verificar se o perfil pertence mesmo à executiva da Mendes Ventures cruzando idade da conta, engajamento e canais oficiais.',
    startingPoint:
      'Comece na ConectaBR analisando a data de criação e as postagens do perfil @clara.mendes.vc.',
  },
  objectives: [
    {
      id: 'c3-obj-conta',
      title: 'Examinar histórico de criação e seguidores do perfil',
      description: 'Observe quando a conta @clara.mendes.vc foi criada na ConectaBR e compare com o número de seguidores.',
      targetApp: 'social',
      targetPhoneApp: 'social',
      targetSocialProfileId: 'perfil-clara-clone',
      rule: { type: 'evidence_inspected', evidenceId: 'c3-ev-conta-recente' },
    },
    {
      id: 'c3-obj-site-oficial',
      title: 'Conferir o portal oficial da Mendes Ventures',
      description: 'Verifique mendesventures.example no NavegaBR ou nas Ferramentas para confirmar o arroba oficial.',
      targetApp: 'browser',
      targetPhoneApp: 'browser',
      rule: { type: 'evidence_inspected', evidenceId: 'c3-ev-site-clara-real' },
    },
    {
      id: 'c3-obj-identidade',
      title: 'Consultar os arrobas nas Ferramentas de Identidade',
      description: 'Pesquise @clara.mendes.vc ou @claramendes.oficial na aba Identidade.',
      targetToolTab: 'identity',
      rule: { type: 'any_identity_checked' },
    },
    {
      id: 'c3-obj-opt-dm',
      title: 'Revisar os detalhes da conversa no ZapVer',
      description: 'Verifique o link enviado na conversa com Lucas ou oriente o bloqueio preventivo pelo celular.',
      optional: true,
      targetApp: 'messages',
      targetPhoneApp: 'messages',
      targetChatId: 'chat-lucas-c3',
      rule: { type: 'evidence_inspected', evidenceId: 'c3-ev-engenharia-dm' },
    },
    {
      id: 'c3-obj-opt-cc',
      title: 'Executar um Cruzamento entre perfil e site oficial',
      description: 'Use o Painel de Cruzamento para confrontar as evidências coletadas.',
      optional: true,
      targetToolTab: 'crosscheck',
      rule: { type: 'crosscheck_count', count: 1 },
    },
  ],
  characters: [
    {
      id: 'lucas',
      name: 'Lucas Prado',
      role: 'Solicitante · Designer Júnior',
      personality: 'Talentoso, empolgado com reconhecimento profissional e vulnerável a elogios de autoridade.',
      avatarInitials: 'LP',
      avatarColor: '#3F3F46',
      phoneNumber: '+55 11 96610-2204',
      phoneVerificationNote: 'Contato verificado · Amigo da Bia Martins em busca de freela e mentoria.',
    },
    {
      id: 'clara_clone',
      name: 'Clara Mendes (Perfil @clara.mendes.vc)',
      role: 'Suposta Investidora & Mentora',
      personality: 'Educada, articulada, cria intimidade rápida e usa escassez elegante.',
      avatarInitials: 'CM',
      avatarColor: '#27272A',
      handle: '@clara.mendes.vc',
      phoneVerificationNote: 'Perfil criado há 19 dias sem telefone corporativo nem vínculo com o endereço oficial mendesventures.example.',
      phoneEvidenceId: 'c3-ev-conta-recente',
      phoneInspectQuery: { tool: 'identity', query: '@clara.mendes.vc' },
    },
  ],
  evidences: [
    {
      id: 'c3-ev-conta-recente',
      title: 'Conta com 18,4 mil seguidores criada há 19 dias',
      summary: 'Apesar de aparentar trajetória consolidada, a conta @clara.mendes.vc nasceu neste mês.',
      detailedObservation:
        'Perfis clonados costumam comprar seguidores em massa para parecerem influentes rapidamente, mas a data de criação entrega a farsa.',
      sourceApp: 'social',
      sourceLabel: 'ConectaBR · Cabeçalho do Perfil',
      category: 'identity',
      relevance: 'critical',
      inspectTarget: {
        tool: 'identity',
        query: '@clara.mendes.vc',
      },
      rawMetadata: [
        { label: 'Handle', value: '@clara.mendes.vc' },
        { label: 'Criação da Conta', value: '07/11/2026 (há 19 dias)' },
        { label: 'Seguidores', value: '18.420 (pico anômalo)' },
      ],
      reportExplanation:
        'Uma investidora com anos de atuação não teria um perfil criado há menos de três semanas com quase 20 mil seguidores.',
    },
    {
      id: 'c3-ev-comentarios-bot',
      title: 'Engajamento desproporcional e comentários genéricos',
      summary: '18 mil seguidores, mas apenas 4 comentários idênticos de contas recém-abertas.',
      detailedObservation:
        'As fotos do escritório têm curtidas infladas artificialmente, e os poucos comentários vêm de perfis sem foto repetindo frases como "Inspiradora!! Sucesso sempre".',
      sourceApp: 'social',
      sourceLabel: 'ConectaBR · Publicações',
      category: 'behavior',
      relevance: 'supporting',
      rawMetadata: [
        { label: 'Comentários Reais', value: 'Quase nulos / genéricos' },
        { label: 'Padrão', value: 'Baixa interação orgânica' },
      ],
      reportExplanation:
        'Assimetria entre número de seguidores e qualidade das interações é sinal clássico de audiência comprada.',
    },
    {
      id: 'c3-ev-site-clara-real',
      title: 'Site oficial da Mendes Ventures aponta outro @',
      summary: 'No portal mendesventures.example, a verdadeira Clara usa @claramendes.oficial e alerta contra clones.',
      detailedObservation:
        'A página institucional da verdadeira Clara Mendes lista seu único perfil oficial (@claramendes.oficial) e traz uma nota pública avisando sobre golpistas usando suas fotos de palestras.',
      sourceApp: 'browser',
      sourceLabel: 'Navegador · Mendes Ventures',
      category: 'identity',
      relevance: 'critical',
      inspectTarget: {
        tool: 'domain',
        query: 'mendesventures.example',
      },
      rawMetadata: [
        { label: 'Handle Oficial', value: '@claramendes.oficial' },
        { label: 'Aviso Público', value: 'Não cobramos taxa via DM para mentorias' },
      ],
      reportExplanation:
        'Verificar a fonte oficial da pessoa impersonada revela imediatamente o handle verdadeiro e o alerta de clonagem.',
    },
    {
      id: 'c3-ev-engenharia-dm',
      title: 'Elogio direcionado seguido de cobrança rápida',
      summary: 'Na DM, o perfil cria rapport rápido e pede R$ 280 via link externo antes da meia-noite.',
      detailedObservation:
        'O texto é perfeitamente escrito, sem erros de português, mostrando que engenharia social moderna investe em tom executivo educado e validação emocional ("vi seu talento raro").',
      sourceApp: 'messages',
      sourceLabel: 'ZapVer · DM Lucas & Clara',
      category: 'behavior',
      relevance: 'critical',
      inspectTarget: {
        tool: 'domain',
        query: 'clara-mendes-club.example',
      },
      rawMetadata: [
        { label: 'Link Enviado', value: 'https://clara-mendes-club.example/vip' },
        { label: 'Valor Pedido', value: 'R$ 280,00 (Vaga última hora)' },
      ],
      reportExplanation:
        'Português impecável e educação não garantem autenticidade: golpistas usam lisonja e urgência sutil para baixar a guarda.',
    },
    {
      id: 'c3-ev-foto-real',
      title: 'Fotografia realista e coerente no perfil',
      summary: 'A imagem de perfil é de fato uma foto real da Clara Mendes — copiada de sua palestra.',
      detailedObservation:
        'Usar fotos autênticas roubadas de entrevistas e eventos faz parte da impersonação. Foto real no avatar não prova que quem opera a conta é a dona da imagem.',
      sourceApp: 'social',
      sourceLabel: 'ConectaBR · Avatar',
      category: 'metadata',
      relevance: 'noise',
      reportExplanation:
        'Fotos reais são facilmente copiadas de redes públicas; identidade precisa ser confirmada pelo domínio e handle oficiais.',
    },
  ],
  domainRecords: [
    {
      domain: 'clara-mendes-club.example',
      registeredDaysAgo: 11,
      createdAtLabel: '15/11/2026 (há 11 dias)',
      registrar: 'QuickName Global',
      registrantName: 'Oculto por privacidade',
      sslStatus: 'valid_basic',
      sslNote: 'Certificado básico sem validação organizacional.',
      riskNotes: [
        'Site criado há 11 dias especificamente para capturar taxas de suposto clube privado.',
        'Não consta nos links oficiais da Mendes Ventures.',
      ],
      trustNotes: [],
      linkedEvidenceId: 'c3-ev-engenharia-dm',
    },
    {
      domain: 'mendesventures.example',
      registeredDaysAgo: 1480,
      createdAtLabel: '08/11/2022 (há 4 anos)',
      registrar: 'Registro Nacional BR',
      registrantName: 'Mendes Ventures Participações S.A.',
      sslStatus: 'valid_org',
      sslNote: 'Certificado organizacional validado.',
      riskNotes: [],
      trustNotes: [
        'Domínio corporativo estabelecido há 4 anos.',
        'Publica canais oficiais verificáveis.',
      ],
      linkedEvidenceId: 'c3-ev-site-clara-real',
    },
  ],
  identityRecords: [
    {
      query: '@clara.mendes.vc',
      normalizedKey: '@clara.mendes.vc',
      entityName: 'Perfil @clara.mendes.vc (ConectaBR)',
      kind: 'social_handle',
      status: 'mismatch',
      summary: 'Conta recente (19 dias) sem selo de autenticidade e divergente do registro oficial.',
      details: [
        { label: 'Handle Analisado', value: '@clara.mendes.vc' },
        { label: 'Handle Oficial Conhecido', value: '@claramendes.oficial' },
        { label: 'Idade da Conta', value: '19 dias' },
        { label: 'Padrão de Seguidores', value: 'Crescimento artificial concentrado em 48h' },
      ],
      linkedEvidenceId: 'c3-ev-conta-recente',
    },
    {
      query: '@claramendes.oficial',
      normalizedKey: '@claramendes.oficial',
      entityName: 'Clara Mendes — Mendes Ventures',
      kind: 'social_handle',
      status: 'verified',
      summary: 'Conta oficial vinculada ao domínio corporativo mendesventures.example.',
      details: [
        { label: 'Criação', value: 'Março de 2021' },
        { label: 'Domínio Vinculado', value: 'mendesventures.example' },
      ],
      linkedEvidenceId: 'c3-ev-site-clara-real',
    },
  ],
  crossCheckRules: [
    {
      id: 'c3-cc-handle-oficial',
      evidenceA: 'c3-ev-conta-recente',
      evidenceB: 'c3-ev-site-clara-real',
      title: 'Conflito Direto de Identidade Oficial',
      resultType: 'contradiction',
      explanation:
        'O portal oficial mendesventures.example confirma que Clara usa apenas @claramendes.oficial e denuncia clones recém-criados como @clara.mendes.vc.',
      bonusPoints: 20,
    },
    {
      id: 'c3-cc-dm-club',
      evidenceA: 'c3-ev-engenharia-dm',
      evidenceB: 'c3-ev-site-clara-real',
      title: 'Cobrança Privada Contradiz Política Pública',
      resultType: 'contradiction',
      explanation:
        'Enquanto a DM pede R$ 280 via clara-mendes-club.example, o site oficial afirma expressamente que a mentora nunca cobra taxas de credenciamento por mensagem.',
      bonusPoints: 15,
    },
  ],
  socialData: [
    {
      id: 'perfil-clara-clone',
      displayName: 'Clara Mendes · Investidora',
      handle: '@clara.mendes.vc',
      verifiedBadge: false,
      bio: 'Partner na Mendes Ventures | Mentoria de Produtos Digitais e Seed Funding | Grupo fechado 👇',
      accountCreated: 'Conta criada em 07/11/2026 (há 19 dias)',
      followers: '18,4 mil',
      following: '412',
      location: 'Veridia, BR',
      websiteUrl: 'https://clara-mendes-club.example/vip',
      avatarInitials: 'CM',
      headerEvidenceId: 'c3-ev-conta-recente',
      bioEvidenceId: 'c3-ev-engenharia-dm',
      posts: [
        {
          id: 'post-1',
          timestamp: 'Há 3 dias',
          caption:
            'Café da manhã no estúdio revisando os novos talentos de design do Brasil. Abrindo 5 vagas finais para nossa mesa fechada de dezembro!',
          image: '#illo:office_workspace',
          likes: 940,
          commentsCount: 3,
          evidenceId: 'c3-ev-comentarios-bot',
          comments: [
            {
              id: 'cm-1',
              author: 'Invest_Alpha99',
              handle: '@alpha99_bot',
              text: 'Inspiradora!! Sucesso sempre 👏👏',
              evidenceId: 'c3-ev-comentarios-bot',
            },
            {
              id: 'cm-2',
              author: 'RiquezaDiaria26',
              handle: '@riqueza26',
              text: 'Excelente trabalho, parabéns!! 🚀',
              evidenceId: 'c3-ev-comentarios-bot',
            },
          ],
        },
        {
          id: 'post-2',
          timestamp: 'Há 16 dias',
          caption: 'Novo ciclo começando por aqui. Conectem-se comigo neste perfil focado em mentorias!',
          likes: 612,
          commentsCount: 1,
          evidenceId: 'c3-ev-foto-real',
          comments: [
            {
              id: 'cm-3',
              author: 'User_44019',
              handle: '@user44019',
              text: 'Muito bom!',
            },
          ],
        },
      ],
    },
  ],
  messagesData: [
    {
      id: 'chat-lucas-c3',
      contactName: 'Lucas Prado',
      contactSubtitle: 'Designer · Online',
      avatarInitials: 'LP',
      avatarColor: '#3F3F46',
      unread: true,
      messages: [
        {
          id: 'c3-m1',
          sender: 'Lucas Prado',
          timestamp: '16:20',
          text: '{player}, a Bia me passou seu contato! Olha o print da conversa que a Clara Mendes iniciou comigo na rede. Tô achando bom demais pra ser verdade, mas vai que é minha chance?',
        },
        {
          id: 'c3-m2',
          sender: 'Lucas Prado',
          timestamp: '16:21',
          forwarded: true,
          text: '[Clara Mendes @clara.mendes.vc]: "Lucas, acompanho designers novos e achei seu traço muito maduro. Nosso encontro privado em SP fecha lista hoje às 20h — basta confirmar a credencial simbólica de R$ 280 no link abaixo que já te coloco na mesa."',
          linkText: 'clara-mendes-club.example/vip',
          linkUrl: 'https://clara-mendes-club.example/vip',
          evidenceId: 'c3-ev-engenharia-dm',
        },
      ],
      replyChoices: [
        {
          id: 'c3-reply-hold',
          label: 'Não transfira R$ 280 ainda — vamos conferir o @ oficial dela no site.',
          responseSender: 'Lucas Prado',
          responseText: 'Fechado! Segurei o aplicativo do banco aqui. Vou checar no mendesventures.example enquanto você olha o perfil dela.',
          evidenceId: 'c3-ev-engenharia-dm',
        },
      ],
    },
  ],
  phoneNotificationsData: [
    {
      id: 'c3-notif-conecta',
      appLabel: 'ConectaBR · DM recebida',
      tone: 'social',
      title: '@clara.mendes.vc · "Convite mesa privada (fecha às 20h)"',
      body: 'Perfil com 18,4 mil seguidores enviou link clara-mendes-club.example/vip para Lucas Prado.',
      timestamp: '16:18',
      senderMeta: 'ConectaBR Mobile · Conta criada há 19 dias',
      evidenceId: 'c3-ev-conta-recente',
      targetSocialProfileId: 'perfil-clara-clone',
      inspectTool: { tool: 'identity', query: '@clara.mendes.vc' },
    },
    {
      id: 'c3-notif-lucas',
      appLabel: 'ZapVer · Lucas Prado',
      tone: 'message',
      title: 'Lucas está prestes a pagar R$ 280 pela credencial',
      body: 'Converse com Lucas no ZapVer ou confira o site oficial mendesventures.example.',
      timestamp: '16:21',
      targetChatId: 'chat-lucas-c3',
    },
  ],
  browserData: {
    initialUrl: 'https://clara-mendes-club.example/vip',
    bookmarks: [
      { label: 'AchaTudo Busca', url: 'https://achatudo.example' },
      { label: 'Clube Privado (Link DM)', url: 'https://clara-mendes-club.example/vip' },
      { label: 'Mendes Ventures Oficial', url: 'https://mendesventures.example' },
    ],
    searchIndex: [
      {
        id: 's3-mendes',
        title: 'Mendes Ventures — Página Institucional & Nota de Segurança',
        url: 'https://mendesventures.example',
        displayUrl: 'mendesventures.example',
        snippet:
          'Portal oficial de Clara Mendes. Perfil oficial: @claramendes.oficial. Alerta contra perfis falsos cobrando taxas.',
        keywords: ['clara', 'mendes', 'ventures', 'mentoria', 'oficial'],
      },
      {
        id: 's3-club',
        title: 'Mesa Privada Clara Mendes · Credenciamento VIP',
        url: 'https://clara-mendes-club.example/vip',
        displayUrl: 'clara-mendes-club.example/vip',
        snippet: 'Taxa simbólica de R$ 280 para acesso exclusivo a convidados.',
        keywords: ['clara', 'club', 'vip', 'credencial', 'mentoria'],
      },
    ],
    pages: [
      {
        url: 'https://clara-mendes-club.example/vip',
        title: 'Mesa Privada Clara Mendes · Credenciamento',
        siteName: 'Clara Mendes Club',
        kind: 'portal',
        layoutVariant: 'flashy_scam',
        navLinks: ['Acesso VIP', 'Convidados'],
        isSecureBadge: true,
        themeAccent: '#334155',
        heroTitle: 'Credencial Exclusiva · Mesa de Inverno',
        heroSubtitle: 'Acesso restrito a convidados selecionados diretamente pela curadoria.',
        priceInfo: {
          originalPrice: 'R$ 1.200,00',
          offerPrice: 'R$ 280,00',
          discountLabel: 'Taxa simbólica de credencial',
          evidenceId: 'c3-ev-engenharia-dm',
        },
        paymentMethods: {
          methods: ['Pix Instantâneo'],
          beneficiaryName: 'CM Eventos Digitais Intermediação',
          beneficiaryDoc: 'Chave #88410-club',
          note: 'Vaga garantida mediante envio do comprovante.',
        },
        sections: [
          {
            id: 'c3-s1',
            heading: 'Seleção por Convite',
            body: 'Este portal atende apenas profissionais contatados via mensagem direta.',
          },
        ],
        footerLegal: {
          companyName: 'Clara Mendes Club',
          cnpj: 'CNPJ em processamento',
          address: 'Veridia, Cascadia',
        },
      },
      {
        url: 'https://mendesventures.example',
        title: 'Mendes Ventures — Página Institucional',
        siteName: 'Mendes Ventures',
        kind: 'portal',
        layoutVariant: 'corporate_clean',
        navLinks: ['Tese', 'Portfólio', 'Comunicados'],
        isSecureBadge: true,
        themeAccent: '#18181B',
        heroTitle: 'Mendes Ventures · Investimentos & Produto',
        heroSubtitle: 'Apoiamos fundadores e times de tecnologia em estágio inicial.',
        sections: [
          {
            id: 'c3-real-aviso',
            heading: 'Nota sobre Perfis Falsos',
            body: 'O único perfil oficial de Clara Mendes na ConectaBR é @claramendes.oficial. Jamais solicitamos taxas de credenciamento, depósitos ou valores por mensagem direta.',
            evidenceId: 'c3-ev-site-clara-real',
          },
        ],
        footerLegal: {
          companyName: 'Mendes Ventures Participações S.A.',
          cnpj: 'CNPJ 24.510.900/0001-12',
          address: 'Av. Faria Lima Fictícia, 2100 · Veridia, Cascadia',
        },
      },
    ],
  },
  verdictOptions: [
    {
      id: 'v-fraud',
      category: 'fraud',
      label: 'Fraude (Perfil Clonado / Impersonação)',
      description: 'Alertar Lucas de que o perfil é falso e orientar a denunciar a conta.',
    },
    {
      id: 'v-legit',
      category: 'legitimate',
      label: 'Convite Legítimo',
      description: 'Confirmar que é a verdadeira Clara Mendes e aprovar o pagamento.',
    },
    {
      id: 'v-inconclusive',
      category: 'inconclusive',
      label: 'Inconclusivo',
      description: 'Faltam dados para determinar se o perfil pertence à executiva.',
    },
  ],
  expectedVerdict: 'fraud',
  reasoningOptions: [
    {
      id: 'r-impersonation',
      label: 'Perfil criado há 19 dias com seguidores artificiais, handle diferente do oficial e cobrança vedada pela empresa real.',
      isBestSynthesis: true,
    },
    {
      id: 'r-no-typos',
      label: 'Como não havia erros de português, parecia legítimo, exceto pelo preço.',
      isBestSynthesis: false,
    },
    {
      id: 'r-followers',
      label: 'Ter 18 mil seguidores normalmente garante que a conta é verdadeira.',
      isBestSynthesis: false,
    },
  ],
  progressiveHints: {
    targetApp: 'social',
    level1:
      'Texto impecável engana fácil: olhe a data em que a conta @clara.mendes.vc nasceu lá no cabeçalho da ConectaBR e leia os comentários das postagens.',
    level2:
      'Visite o site institucional da Mendes Ventures no NavegaBR para conferir qual é o arroba verdadeiro da mentora — e teste os dois perfis na aba Identidade.',
    level3:
      'Se a própria firma oficial publica qual é o único @ válido e diz que jamais cobra taxa de ingresso por DM, o elogio ao portfólio do Lucas continua confiável?',
  },
  aftermath: {
    correctTitle: 'Ego protegido e bolso intacto!',
    correctNarrative:
      'Lucas ficou um pouco frustrado por o elogio não ser real, mas mandou o portfólio direto no canal oficial da Mendes Ventures — sem pagar nada. De bônus, denunciou o clone @clara.mendes.vc.',
    incorrectTitle: 'Elogio caro demais',
    incorrectNarrative:
      'Lucas pagou R$ 280 pela suposta credencial. Na hora seguinte, o perfil o bloqueou e apagou o link do clube privado.',
    keyTakeaways: [
      'Engenharia social eficaz não depende de português quebrado: usa cordialidade, autoridade e validação pessoal.',
      'Número de seguidores pode ser comprado; idade da conta, qualidade dos comentários e verificação na fonte oficial são muito mais confiáveis.',
      'Fotos autênticas podem ser reutilizadas sem autorização por perfis falsos.',
    ],
  },
};
