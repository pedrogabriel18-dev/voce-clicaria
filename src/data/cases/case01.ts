import type { CaseDefinition } from '../../types/game';

export const case01: CaseDefinition = {
  id: 'case-01-oferta-imperdivel',
  number: 1,
  title: 'Oferta Imperdível',
  subtitle: 'Smartphone topo de linha com 81% de desconto relâmpago',
  categoryLabel: 'E-commerce Fraudulento',
  difficulty: 'Iniciante',
  briefing:
    'Tio Nelson recebeu um link encaminhado no grupo do condomínio prometendo um smartphone Aura X15 Pro por uma fração do preço de mercado. A loja parece caprichada — cabe a você examinar os detalhes antes que ele transfira pelo Pix.',
  protagonistNote:
    'Todo mês alguém da família aparece com um link "imperdível" do grupo do prédio. Hoje foi o Nelson. O layout parece legítimo à primeira vista — vou checar domínio, CNPJ e quem realmente recebe esse Pix.',
  callerQuote:
    '{player}! Olha esse achado que mandaram no grupo do condomínio: Aura X15 Pro de R$ 6.499 por R$ 1.199 no Pix! O relógio lá tá dizendo que só faltam 9 minutos. Clico logo antes que acabe?',
  callerCharacterId: 'nelson',
  apps: ['messages', 'browser', 'email'],
  defaultApp: 'messages',
  structuredBriefing: {
    situation:
      'Tio Nelson recebeu no grupo do condomínio um link promocional oferecendo o smartphone Aura X15 Pro com 81% de desconto e contador regressivo de 9 minutos.',
    context:
      'A página tem layout bem acabado e pagamento via Pix, e Nelson quer saber antes que o cronômetro zere se pode prosseguir com a compra.',
    goal:
      'Conferir a autenticidade da loja comparando domínio, CNPJ e recebedor do pagamento com o canal oficial da fabricante.',
    startingPoint:
      'Comece no ZapVer lendo o pedido de Nelson e siga o link no NavegaBR para inspecionar a página da oferta.',
  },
  objectives: [
    {
      id: 'c1-obj-url',
      title: 'Verificar o link e o endereço da loja anunciada',
      description: 'Abra o link recebido no ZapVer, no celular ou consulte aura-outlet-relampago.example nas Ferramentas.',
      targetApp: 'browser',
      targetToolTab: 'domain',
      targetPhoneApp: 'browser',
      rule: { type: 'domain_checked', domain: 'aura-outlet-relampago.example' },
    },
    {
      id: 'c1-obj-pix',
      title: 'Conferir recebedor do Pix e CNPJ da página',
      description: 'Examine as formas de pagamento no site da oferta ou consulte o CNPJ informado no rodapé.',
      targetApp: 'browser',
      targetPhoneApp: 'browser',
      rule: { type: 'evidence_inspected', evidenceId: 'c1-ev-pix-divergente' },
    },
    {
      id: 'c1-obj-cruzamento',
      title: 'Cruzar pistas ou consultar o portal oficial da Aura Mobile',
      description: 'Compare a oferta com o site oficial (auramobile.example) ou execute um Cruzamento nas Ferramentas.',
      targetToolTab: 'crosscheck',
      rule: { type: 'crosscheck_count', count: 1 },
    },
    {
      id: 'c1-obj-opt-reviews',
      title: 'Analisar os comentários de compradores na loja',
      description: 'Verifique datas e padrões das avaliações listadas abaixo do produto.',
      optional: true,
      targetApp: 'browser',
      targetPhoneApp: 'browser',
      rule: { type: 'evidence_inspected', evidenceId: 'c1-ev-reviews-fabricados' },
    },
    {
      id: 'c1-obj-opt-newsletter',
      title: 'Checar comunicados recentes na CaixaPostal',
      description: 'Consulte se há algum aviso oficial da Aura Mobile na caixa de e-mail.',
      optional: true,
      targetApp: 'email',
      rule: { type: 'evidence_inspected', evidenceId: 'c1-ev-newsletter-oficial' },
    },
    {
      id: 'c1-obj-opt-phone',
      title: 'Orientar Tio Nelson no celular sobre quem testou a loja',
      description: 'Use uma resposta rápida no ZapVer do celular para perguntar se alguém do grupo realmente recebeu o aparelho.',
      optional: true,
      targetApp: 'messages',
      targetPhoneApp: 'messages',
      targetChatId: 'chat-nelson-c1',
      rule: { type: 'phone_reply_sent', threadId: 'chat-nelson-c1', optionId: 'c1-reply-hold-pix' },
    },
  ],
  characters: [
    {
      id: 'nelson',
      name: 'Tio Nelson',
      role: 'Solicitante · Aposentado entusiasta de promoções',
      personality: 'Bem-intencionado, impaciente com cronômetros e fácil de empolgar.',
      avatarInitials: 'TN',
      avatarColor: '#52525B',
      phoneNumber: '+55 11 98204-1120',
      phoneVerificationNote: 'Contato familiar verificado na agenda pessoal.',
    },
    {
      id: 'fabricio',
      name: 'Fabrício (Grupo Condomínio)',
      role: 'Encaminhou o link original',
      personality: 'Sempre repassa mensagens sem verificar a fonte.',
      avatarInitials: 'FB',
      avatarColor: '#3F3F46',
      phoneNumber: '+55 11 97701-3402',
      phoneVerificationNote: 'Vizinho do grupo do prédio que costuma encaminhar correntes promocionais sem testar a loja antes.',
      phoneEvidenceId: 'c1-ev-url-outlet',
      phoneInspectQuery: { tool: 'domain', query: 'aura-outlet-relampago.example' },
    },
  ],
  evidences: [
    {
      id: 'c1-ev-url-outlet',
      title: 'Domínio promocional recém-criado',
      summary: 'Link aponta para aura-outlet-relampago.example, distinto do site oficial da fabricante.',
      detailedObservation:
        'A mensagem usa urgência ("ÚLTIMAS 4 UNIDADES") e redireciona para um domínio separado registrado via FastDomain Registry há apenas 4 dias.',
      sourceApp: 'messages',
      sourceLabel: 'ZapVer · Tio Nelson',
      category: 'domain',
      relevance: 'critical',
      inspectTarget: {
        tool: 'domain',
        query: 'aura-outlet-relampago.example',
      },
      rawMetadata: [
        { label: 'URL Exibida', value: 'https://aura-outlet-relampago.example/x15-pro' },
        { label: 'Registrador', value: 'FastDomain Registry (Nota interna #FD-01)' },
        { label: 'Origem', value: 'Mensagem encaminhada com frequência' },
      ],
      reportExplanation:
        'O domínio imitava a marca usando hífen e palavras de urgência ("outlet-relampago"), tendo sido registrado há apenas 4 dias.',
    },
    {
      id: 'c1-ev-preco-desconto',
      title: 'Desconto extremo de 81% apenas via Pix',
      summary: 'Aparelho anunciado por R$ 1.199,00 contra preço médio de R$ 5.899,00.',
      detailedObservation:
        'Um desconto de 81% em lançamento recente de hardware é economicamente inviável mesmo em queima de estoque. Além disso, o site bloqueia cartão de crédito e exige pagamento imediato.',
      sourceApp: 'browser',
      sourceLabel: 'Navegador · Loja Aura Outlet',
      category: 'financial',
      relevance: 'critical',
      rawMetadata: [
        { label: 'Preço Anunciado', value: 'R$ 1.199,00 (Pix)' },
        { label: 'Preço Sugerido', value: 'R$ 6.499,00' },
      ],
      reportExplanation:
        'Preço muito abaixo do custo de mercado combinado com restrição exclusiva ao pagamento instantâneo reduz a chance de estorno.',
    },
    {
      id: 'c1-ev-pix-divergente',
      title: 'Beneficiário Pix incompatível com a loja',
      summary: 'Checkout pede Pix para "J. Kleber Comércio de Bebidas ME" em vez da loja de eletrônicos.',
      detailedObservation:
        'Enquanto a loja se apresenta como "Aura Outlet Brasil Ltda", o recebedor do pagamento no checkout pertence a uma empresa de bebidas aberta há poucas semanas.',
      sourceApp: 'browser',
      sourceLabel: 'Navegador · Checkout Pix',
      category: 'financial',
      relevance: 'critical',
      inspectTarget: {
        tool: 'identity',
        query: '48.291.004/0001-19',
      },
      rawMetadata: [
        { label: 'Beneficiário', value: 'J. Kleber Comércio de Bebidas ME' },
        { label: 'CNPJ Checkout', value: '48.291.004/0001-19' },
        { label: 'CNPJ Rodapé', value: '31.884.210/0001-55' },
      ],
      reportExplanation:
        'Divergência direta entre o nome fantasia da loja, o CNPJ do rodapé e o recebedor real da transferência Pix.',
    },
    {
      id: 'c1-ev-newsletter-oficial',
      title: 'Comunicado oficial da Aura Mobile',
      summary: 'E-mail legítimo da fabricante informa preço real de R$ 5.899 e alerta sobre outlets falsos.',
      detailedObservation:
        'Na caixa de entrada existe uma newsletter anterior da fabricante oficial (auramobile.example) confirmando que a linha X15 Pro só é vendida no portal oficial e varejistas autorizados.',
      sourceApp: 'email',
      sourceLabel: 'CaixaPostal · Aura Mobile Oficial',
      category: 'context',
      relevance: 'supporting',
      isTrustSignal: true,
      inspectTarget: {
        tool: 'domain',
        query: 'auramobile.example',
      },
      rawMetadata: [
        { label: 'Remetente Oficial', value: 'novidades@auramobile.example' },
        { label: 'SPF / DKIM', value: 'PASS / PASS' },
      ],
      reportExplanation:
        'Comparar a oferta suspeita com a comunicação oficial da própria marca revela a diferença de domínio e preço real.',
    },
    {
      id: 'c1-ev-reviews-fabricados',
      title: 'Avaliações repetitivas na mesma data',
      summary: 'Todos os comentários 5 estrelas foram postados hoje em intervalos de 2 minutos.',
      detailedObservation:
        'Os depoimentos usam linguagem genérica e um deles até escapou com texto absurdo de teste: "Comprei ontem e já chegou no meu sonho, nota 10".',
      sourceApp: 'browser',
      sourceLabel: 'Navegador · Avaliações',
      category: 'behavior',
      relevance: 'easter_egg',
      rawMetadata: [
        { label: 'Padrão Temporal', value: '5 avaliações em 10 minutos' },
        { label: 'Comentário #4', value: '"Chegou no meu sonho, nota 10"' },
      ],
      reportExplanation:
        'Avaliações fabricadas em lote costumam repetir datas idênticas e frases artificiais para fabricar prova social.',
    },
    {
      id: 'c1-ev-design-limpo',
      title: 'Visual profissional e cadeado HTTPS',
      summary: 'O site possui layout moderno, fotos de estúdio e certificado TLS válido.',
      detailedObservation:
        'Muitos usuários confundem "site bonito com cadeado" com site confiável. O cadeado apenas criptografa a conexão até o servidor — golpistas também emitem certificados gratuitos.',
      sourceApp: 'browser',
      sourceLabel: 'Navegador · Barra de Endereço',
      category: 'metadata',
      relevance: 'noise',
      rawMetadata: [
        { label: 'Conexão', value: 'HTTPS (Certificado básico)' },
        { label: 'Layout', value: 'Template comercial moderno' },
      ],
      reportExplanation:
        'Aparência moderna e cadeado HTTPS não comprovam idoneidade comercial; indicam apenas conexão cifrada.',
    },
  ],
  domainRecords: [
    {
      domain: 'aura-outlet-relampago.example',
      registeredDaysAgo: 4,
      createdAtLabel: '22/11/2026 (há 4 dias)',
      registrar: 'FastDomain Registry',
      registrantName: 'Protegido por Privacidade (Titular oculto)',
      sslStatus: 'valid_basic',
      sslNote: 'Certificado DV automático válido por 90 dias (não verifica identidade empresarial).',
      typosquattingTarget: 'auramobile.example',
      riskNotes: [
        'Domínio recém-criado (4 dias de existência) incompatível com loja "tradicional desde 2019".',
        'Usa nome da marca combinado com termos promocionais ("outlet-relampago").',
        'Registrado via FastDomain Registry com titular oculto.',
      ],
      trustNotes: [],
      linkedEvidenceId: 'c1-ev-url-outlet',
    },
    {
      domain: 'auramobile.example',
      registeredDaysAgo: 2140,
      createdAtLabel: '18/01/2021 (há ~5 anos)',
      registrar: 'Registro Nacional BR',
      registrantName: 'Aura Mobile Tecnologia S.A.',
      sslStatus: 'valid_org',
      sslNote: 'Certificado organizacional validado para Aura Mobile Tecnologia S.A.',
      riskNotes: [],
      trustNotes: [
        'Domínio consolidado há mais de 5 anos.',
        'Titularidade pública compatível com a fabricante.',
      ],
      linkedEvidenceId: 'c1-ev-newsletter-oficial',
    },
  ],
  identityRecords: [
    {
      query: '48.291.004/0001-19',
      normalizedKey: '48291004000119',
      entityName: 'J. Kleber Comércio de Bebidas ME',
      kind: 'cnpj',
      status: 'mismatch',
      summary: 'CNPJ ativo, porém cadastrado no setor de bebidas e sem vínculo com eletrônicos.',
      details: [
        { label: 'Razão Social', value: 'J. Kleber Comércio de Bebidas ME' },
        { label: 'CNAE Principal', value: 'Comércio varejista de bebidas' },
        { label: 'Abertura', value: '14/09/2026' },
      ],
      linkedEvidenceId: 'c1-ev-pix-divergente',
    },
    {
      query: '31.884.210/0001-55',
      normalizedKey: '31884210000155',
      entityName: 'Aura Outlet Brasil Ltda (Rodapé)',
      kind: 'cnpj',
      status: 'unregistered',
      summary: 'CNPJ exibido no rodapé não possui registro ativo compatível com a operação informada.',
      details: [
        { label: 'Situação Simulada', value: 'Divergente / Número de fachada no rodapé' },
        { label: 'Observação', value: 'Não corresponde ao beneficiário da cobrança Pix.' },
      ],
      linkedEvidenceId: 'c1-ev-pix-divergente',
    },
  ],
  crossCheckRules: [
    {
      id: 'c1-cc-pix-cnpj',
      evidenceA: 'c1-ev-pix-divergente',
      evidenceB: 'c1-ev-url-outlet',
      title: 'Contradição entre Marca, Domínio e Recebedor',
      resultType: 'contradiction',
      explanation:
        'A loja tenta se passar por um outlet da Aura Mobile em um domínio de 4 dias, mas o Pix cai na conta de uma empresa de bebidas aberta recentemente.',
      bonusPoints: 15,
    },
    {
      id: 'c1-cc-preco-oficial',
      evidenceA: 'c1-ev-preco-desconto',
      evidenceB: 'c1-ev-newsletter-oficial',
      title: 'Contraste com Preço Oficial da Fabricante',
      resultType: 'contradiction',
      explanation:
        'O e-mail oficial da Aura Mobile confirma o preço de R$ 5.899 e alerta que promoções em domínios "outlet" não são autorizadas.',
      bonusPoints: 15,
    },
  ],
  messagesData: [
    {
      id: 'chat-nelson-c1',
      contactName: 'Tio Nelson',
      contactSubtitle: 'Online · Família',
      avatarInitials: 'TN',
      avatarColor: '#52525B',
      unread: true,
      messages: [
        {
          id: 'm1',
          sender: 'Tio Nelson',
          timestamp: '14:02',
          text: '{player}, você que trabalha verificando essas coisas, dá uma olhada nisso aqui rápido!',
        },
        {
          id: 'm2',
          sender: 'Tio Nelson',
          timestamp: '14:02',
          forwarded: true,
          text: 'QUEIMA DE ESTOQUE AURA MOBILE! Aura X15 Pro 256GB de R$ 6.499 por apenas R$ 1.199 no Pix! Últimas 4 unidades com frete grátis hoje:',
          linkText: 'aura-outlet-relampago.example/x15-pro',
          linkUrl: 'https://aura-outlet-relampago.example/x15-pro',
          evidenceId: 'c1-ev-url-outlet',
        },
        {
          id: 'm3',
          sender: 'Tio Nelson',
          timestamp: '14:03',
          text: 'O Fabrício mandou no grupo do prédio dizendo que o primo do cunhado dele quase comprou. O site é bem caprichado, tô quase abrindo o app do banco!',
        },
      ],
      replyChoices: [
        {
          id: 'c1-reply-hold-pix',
          label: 'Segura o Pix! Alguém do grupo recebeu o aparelho mesmo?',
          responseSender: 'Tio Nelson',
          responseText: 'Perguntei no grupo agora e o Fabrício admitiu que só repassou a corrente — ninguém comprou nem conferiu o endereço da loja!',
          evidenceId: 'c1-ev-url-outlet',
        },
      ],
    },
    {
      id: 'chat-bia-c1',
      contactName: 'Bia Martins',
      contactSubtitle: 'Colega · Segurança & Consumo',
      avatarInitials: 'BM',
      avatarColor: '#3F3F46',
      messages: [
        {
          id: 'm4',
          sender: 'Bia Martins',
          timestamp: '11:40',
          text: '{player}, se alguém aparecer com promoção maluca da Aura Mobile hoje, recebi a newsletter oficial deles no e-mail mais cedo. Vale conferir lá antes.',
        },
      ],
    },
  ],
  phoneNotificationsData: [
    {
      id: 'c1-notif-promo',
      appLabel: 'SMS · +30118',
      tone: 'sms',
      title: 'ÚLTIMOS MINUTOS: Aura X15 Pro por R$ 1.199 no Pix',
      body: 'Queima relâmpago encerra em 9 min no link aura-outlet-relampago.example/x15-pro. Garanta já!',
      timestamp: '14:01',
      senderMeta: '+30118 · Disparador promocional',
      evidenceId: 'c1-ev-url-outlet',
      targetUrl: 'https://aura-outlet-relampago.example/x15-pro',
      inspectTool: { tool: 'domain', query: 'aura-outlet-relampago.example' },
    },
    {
      id: 'c1-notif-grupo',
      appLabel: 'ZapVer · Tio Nelson',
      tone: 'message',
      title: 'Link encaminhado do grupo do condomínio',
      body: 'Tio Nelson perguntou se pode confirmar o Pix na oferta antes que o relógio zere.',
      timestamp: '14:03',
      targetChatId: 'chat-nelson-c1',
    },
  ],
  emailData: [
    {
      id: 'email-aura-oficial',
      fromName: 'Aura Mobile Brasil',
      fromAddress: 'novidades@auramobile.example',
      toAddress: 'bancada@mesadigital.example',
      replyTo: 'atendimento@auramobile.example',
      returnPath: 'bounce@auramobile.example',
      spfStatus: 'PASS',
      dkimStatus: 'PASS',
      subject: 'Comunicado aos clientes: preços oficiais da linha X15 e canais autorizados',
      timestamp: 'Hoje · 09:15',
      preview: 'Informamos que o Aura X15 Pro (256GB) possui preço sugerido de R$ 5.899,00...',
      paragraphs: [
        'Olá,',
        'Com o aumento de buscas pela linha Aura X15 Pro, reforçamos que nosso único endereço oficial é auramobile.example, além de grandes varejistas listadas em nossa página de parceiros.',
        'O valor oficial à vista do modelo de 256GB é R$ 5.899,00. Não mantemos páginas "outlet-relampago" nem realizamos vendas por chaves Pix de terceiros.',
      ],
      headerEvidenceId: 'c1-ev-newsletter-oficial',
      ctaButton: {
        label: 'Acessar Portal Oficial',
        targetUrl: 'https://auramobile.example/oficial',
      },
    },
  ],
  browserData: {
    initialUrl: 'https://aura-outlet-relampago.example/x15-pro',
    bookmarks: [
      { label: 'AchaTudo Busca', url: 'https://achatudo.example' },
      { label: 'Aura Outlet (Link)', url: 'https://aura-outlet-relampago.example/x15-pro' },
      { label: 'Aura Mobile Oficial', url: 'https://auramobile.example/oficial' },
    ],
    searchIndex: [
      {
        id: 's1-oficial',
        title: 'Aura Mobile Brasil — Canal Oficial & Loja',
        url: 'https://auramobile.example/oficial',
        displayUrl: 'auramobile.example/oficial',
        snippet:
          'Distribuição oficial da linha Aura X15 Pro por R$ 5.899,00 à vista. Alerta contra domínios falsos de "outlet".',
        keywords: ['aura', 'x15', 'celular', 'smartphone', 'oficial', 'auramobile'],
      },
      {
        id: 's1-outlet',
        title: 'Aura X15 Pro · Liquidação Relâmpago 81% OFF',
        url: 'https://aura-outlet-relampago.example/x15-pro',
        displayUrl: 'aura-outlet-relampago.example/x15-pro',
        snippet:
          'Queima de estoque exclusiva hoje por R$ 1.199 no Pix! Últimas unidades no carrinho.',
        keywords: ['aura', 'outlet', 'desconto', 'pix', 'x15', 'barato'],
        isSponsored: true,
      },
      {
        id: 's1-ad-gta',
        title: 'PATROCINADO · Curso "Fique Rico Antes do Almoço" (Método 100% Garantido)',
        url: 'https://achatudo.example',
        displayUrl: 'riqueza-instantanea-ad.example',
        snippet:
          'Transforme R$ 50 em R$ 50.000 apenas clicando em links aleatórios da internet. (Anúncio satírico bloqueado pelo filtro local)',
        keywords: ['aura', 'pix', 'desconto', 'curso', 'dinheiro', 'outlet'],
        isSponsored: true,
      },
    ],
    pages: [
      {
        url: 'https://aura-outlet-relampago.example/x15-pro',
        title: 'Aura X15 Pro · Liquidação Relâmpago 81% OFF',
        siteName: 'Aura Outlet Brasil',
        kind: 'ecommerce',
        layoutVariant: 'flashy_scam',
        navLinks: ['Ofertas Hoje', 'Últimas Peças', 'Rastreio Express'],
        isSecureBadge: true,
        themeAccent: '#EA580C',
        bannerText: 'FRETE GRÁTIS PARA TODO O BRASIL · ESTOQUE LIMITADO · SOMENTE HOJE',
        heroTitle: 'Aura X15 Pro 256GB Titânio',
        heroSubtitle: 'Câmera tripla 108MP, tela 120Hz e garantia nacional direta de fábrica.',
        heroImage: '#illo:smartphone_offer',
        heroEvidenceId: 'c1-ev-design-limpo',
        priceInfo: {
          originalPrice: 'R$ 6.499,00',
          offerPrice: 'R$ 1.199,00',
          discountLabel: '81% OFF exclusivo no Pix',
          evidenceId: 'c1-ev-preco-desconto',
        },
        urgencyNotice: {
          text: 'Oferta encerra em 08:47 · 31 pessoas vendo este produto agora.',
        },
        paymentMethods: {
          methods: ['Pix Imediato (Única opção disponível hoje)'],
          beneficiaryName: 'J. Kleber Comércio de Bebidas ME',
          beneficiaryDoc: 'CNPJ 48.291.004/0001-19',
          note: 'Cartão de crédito temporariamente em manutenção. Confirme o Pix para reservar.',
          evidenceId: 'c1-ev-pix-divergente',
        },
        reviews: [
          {
            id: 'rev-1',
            author: 'Carlos E.',
            date: 'Hoje · 13:10',
            rating: 5,
            comment: 'Excelente aparelho, chegou super rápido recomendo demais!!',
            evidenceId: 'c1-ev-reviews-fabricados',
          },
          {
            id: 'rev-2',
            author: 'Mariana S.',
            date: 'Hoje · 13:12',
            rating: 5,
            comment: 'Muito bom preço justo entrega garantida nota 10.',
            evidenceId: 'c1-ev-reviews-fabricados',
          },
          {
            id: 'rev-3',
            author: 'Usuário #8812',
            date: 'Hoje · 13:14',
            rating: 5,
            comment: 'Comprei ontem e já chegou no meu sonho, nota 10.',
            evidenceId: 'c1-ev-reviews-fabricados',
          },
        ],
        sections: [
          {
            id: 'sec-garantia',
            heading: 'Sobre a Loja',
            body: 'Tradição desde 2019 entregando tecnologia com o menor preço da internet brasileira.',
          },
        ],
        footerLegal: {
          companyName: 'Aura Outlet Brasil Ltda',
          cnpj: 'CNPJ 31.884.210/0001-55',
          address: 'Av. Central Fictícia, 400 · Veridia, Cascadia',
          evidenceId: 'c1-ev-pix-divergente',
        },
      },
      {
        url: 'https://auramobile.example/oficial',
        title: 'Aura Mobile Brasil — Canal Oficial',
        siteName: 'Aura Mobile',
        kind: 'ecommerce',
        layoutVariant: 'corporate_clean',
        navLinks: ['Smartphones', 'Lojas Autorizadas', 'Suporte'],
        isSecureBadge: true,
        themeAccent: '#18181B',
        heroTitle: 'Aura X15 Pro 256GB — Loja Oficial',
        heroSubtitle: 'Distribuição oficial com nota fiscal e parcelamento em até 12x sem juros.',
        heroImage: '#illo:smartphone_offer',
        priceInfo: {
          originalPrice: 'R$ 6.499,00',
          offerPrice: 'R$ 5.899,00',
          discountLabel: '9% à vista ou 12x de R$ 491,58',
        },
        sections: [
          {
            id: 'sec-alerta',
            heading: 'Aviso de Segurança ao Consumidor',
            body: 'Desconfie de promoções acima de 50% em domínios fora de auramobile.example. Nunca solicitamos Pix em nome de terceiros ou empresas de outros ramos.',
            evidenceId: 'c1-ev-newsletter-oficial',
          },
        ],
        footerLegal: {
          companyName: 'Aura Mobile Tecnologia S.A.',
          cnpj: 'CNPJ 10.222.333/0001-44',
          address: 'Alameda das Inovações, 1200 · Campinas/SP',
        },
      },
    ],
  },
  verdictOptions: [
    {
      id: 'v-fraud',
      category: 'fraud',
      label: 'Fraude Confirmada (Loja Falsa)',
      description: 'Recomendar ao Tio Nelson que não pague o Pix e bloqueie o link.',
    },
    {
      id: 'v-legit',
      category: 'legitimate',
      label: 'Oferta Confiável',
      description: 'Confirmar que a promoção é legítima e liberar a compra.',
    },
    {
      id: 'v-inconclusive',
      category: 'inconclusive',
      label: 'Inconclusivo',
      description: 'Não há dados suficientes para aprovar ou reprovar a loja.',
    },
  ],
  expectedVerdict: 'fraud',
  reasoningOptions: [
    {
      id: 'r-combo',
      label: 'Combinação de domínio recente, preço irreal, Pix para empresa de bebidas e divergência com a marca oficial.',
      isBestSynthesis: true,
    },
    {
      id: 'r-discount-only',
      label: 'Qualquer produto com desconto alto na internet é automaticamente golpe.',
      isBestSynthesis: false,
    },
    {
      id: 'r-https',
      label: 'O site tinha cadeado HTTPS, então não dava para ter certeza.',
      isBestSynthesis: false,
    },
  ],
  progressiveHints: {
    targetApp: 'browser',
    level1:
      'Antes que o relógio do Tio Nelson chegue a zero, abra a loja pelo ZapVer ou NavegaBR e dê uma espiada no endereço lá em cima e em quem realmente recebe o Pix no rodapé.',
    level2:
      'Rode o domínio da oferta na aba Domínio e teste o CNPJ do recebedor na aba Identidade. Aproveite para abrir a CaixaPostal e comparar o preço sugerido com o comunicado oficial da marca.',
    level3:
      'Se uma suposta filial oficial da fabricante nasceu esta semana e manda o Pix para uma distribuidora de bebidas, a história inteira para de pé ou desmorona?',
  },
  aftermath: {
    correctTitle: 'Pix cancelado a tempo!',
    correctNarrative:
      'Tio Nelson fechou a aba antes de confirmar a transferência e ainda avisou o grupo do condomínio. Você anotou o registrador FastDomain Registry no caderno — pressentindo que não seria a última vez que veria esse padrão.',
    incorrectTitle: 'R$ 1.199 perdidos no Pix...',
    incorrectNarrative:
      'Confiando no visual bonito do site e no cronômetro, Tio Nelson fez o Pix para "J. Kleber Comércio de Bebidas". Dois dias depois, o domínio saiu do ar e nenhum celular chegou.',
    keyTakeaways: [
      'Visual caprichado e cadeado HTTPS não provam legitimidade — apenas criptografam a conexão.',
      'A soma de inconsistências (idade do domínio + recebedor Pix de outro ramo + preço fora da realidade) sustenta a conclusão muito melhor do que um sinal isolado.',
      'Conferir o canal oficial da fabricante resolve rapidamente dúvidas sobre promoções "imperdíveis".',
    ],
  },
};
