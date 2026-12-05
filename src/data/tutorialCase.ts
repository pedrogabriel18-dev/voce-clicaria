import type { CaseEnglishOverlay } from '../i18n/casesEn';
import type { CaseDefinition } from '../types/game';

export const TUTORIAL_CASE_ID = 'tutorial-practice-case';

export const TUTORIAL_CASE: CaseDefinition = {
  id: TUTORIAL_CASE_ID,
  number: 0,
  title: 'Treino Prático · Cupom da Padaria',
  subtitle: 'Aqueça na bancada analisando uma corrente de café grátis antes dos chamados reais',
  categoryLabel: 'Treinamento Guiado',
  difficulty: 'Iniciante',
  briefing:
    'Sua vizinha Tia Lúcia encaminhou uma mensagem empolgada prometendo 1 ano de café grátis na Padaria do Sol. Este é um cenário seguro de treino para você aprender a observar detalhes, inspecionar pistas e conferir fontes externas.',
  structuredBriefing: {
    situation:
      'Tia Lúcia recebeu uma corrente no ZapVer oferecendo um cartão de 1 ano de café grátis na Padaria do Sol mediante resgate rápido por link.',
    context:
      'Antes que ela preencha dados ou pague qualquer taxa de envio, você vai usar este caso de prática para testar os comandos da Mesa Digital.',
    goal:
      'Observar a mensagem recebida, inspecionar o indício clicável, verificar o endereço em Ferramentas ou no site oficial da padaria e decidir com base nos fatos.',
    startingPoint:
      'Leia a conversa de Tia Lúcia no ZapVer e clique na mensagem destacada para examiná-la de perto.',
  },
  protagonistNote:
    'Cenário de treino livre de risco: aqui você pode testar as ferramentas com calma. Lembre-se: nem tudo que parece estranho é golpe, e nem tudo que tem visual bonito é confiável.',
  callerQuote:
    '{player}! Recebi isso aqui no grupo da rua: 1 ano de café grátis na Padaria do Sol da esquina! Será que é promoção de aniversário deles mesmo?',
  callerCharacterId: 'lucia',
  apps: ['messages', 'browser'],
  defaultApp: 'messages',
  objectives: [
    {
      id: 't0-obj-inspect',
      title: 'Inspecionar a mensagem com o link de cupom no ZapVer',
      description: 'Clique no balão destacável da mensagem para abrir o Inspetor de Evidências.',
      targetApp: 'messages',
      targetChatId: 'chat-lucia-tutorial',
      rule: { type: 'evidence_inspected', evidenceId: 't0-ev-voucher-link' },
    },
    {
      id: 't0-obj-verify',
      title: 'Conferir o domínio cafe-premio-relampago.example',
      description: 'Use "Analisar domínio na ferramenta" no Inspetor ou consulte o endereço na aba Domínio.',
      targetToolTab: 'domain',
      rule: { type: 'domain_checked', domain: 'cafe-premio-relampago.example' },
    },
    {
      id: 't0-obj-bakery',
      title: 'Conferir o aviso oficial da Padaria do Sol no NavegaBR',
      description: 'Abra padariadosol.example/oficial para confirmar se a padaria participa dessa ação.',
      optional: true,
      targetApp: 'browser',
      rule: { type: 'evidence_inspected', evidenceId: 't0-ev-bakery-notice' },
    },
  ],
  characters: [
    {
      id: 'lucia',
      name: 'Tia Lúcia',
      role: 'Vizinha · Prática Guiada',
      personality: 'Gentil, adora café fresco e sempre pede sua opinião antes de clicar.',
      avatarInitials: 'TL',
      avatarColor: '#B45309',
      phoneNumber: '+55 11 98112-4090',
      phoneVerificationNote: 'Vizinha conhecida da rua · Contato de treino da Mesa Digital.',
    },
  ],
  evidences: [
    {
      id: 't0-ev-voucher-link',
      title: 'Corrente com link de cupom e urgência',
      summary:
        'A mensagem promete 1 ano de café grátis com "últimos 12 cupons hoje" e leva ao domínio cafe-premio-relampago.example.',
      detailedObservation:
        'Promoções encaminhadas frequentemente misturam nomes de comércios conhecidos do bairro com endereços externos cheios de palavras de urgência como "premio-relampago".',
      sourceApp: 'messages',
      sourceLabel: 'ZapVer · Tia Lúcia',
      category: 'domain',
      relevance: 'critical',
      inspectTarget: {
        tool: 'domain',
        query: 'cafe-premio-relampago.example',
      },
      rawMetadata: [
        { label: 'Endereço citado', value: 'cafe-premio-relampago.example/resgate' },
        { label: 'Sinal observado', value: 'Contagem regressiva ("só mais 12 cupons hoje")' },
      ],
      reportExplanation:
        'O link usa um domínio separado criado para a campanha, diferente do endereço oficial do comércio citado.',
    },
    {
      id: 't0-ev-promo-page',
      title: 'Taxa de envio cobrada por empresa terceirizada',
      summary:
        'A página de resgate pede R$ 19,90 de frete via Pix para "Promo Brindes Express ME", sem relação com a padaria.',
      detailedObservation:
        'Mesmo prometendo um brinde "grátis", o formulário exige uma taxa imediata destinada a outro CNPJ e não aceita retirada gratuita no balcão do bairro.',
      sourceApp: 'browser',
      sourceLabel: 'NavegaBR · Página do Cupom',
      category: 'financial',
      relevance: 'critical',
      inspectTarget: {
        tool: 'identity',
        query: '99.111.222/0001-00',
      },
      rawMetadata: [
        { label: 'Recebedor exibido', value: 'Promo Brindes Express ME' },
        { label: 'CNPJ listado', value: '99.111.222/0001-00' },
      ],
      reportExplanation:
        'Brinde "gratuito" que exige taxa prévia para um terceiro desconhecido é um contraste clássico com o comércio original.',
    },
    {
      id: 't0-ev-bakery-notice',
      title: 'Comunicado no site oficial da Padaria do Sol',
      summary:
        'Em padariadosol.example/oficial, a padaria informa que não realiza campanhas nem envia cupons por links no ZapVer.',
      detailedObservation:
        'O site institucional consolidado explica que a única fidelidade da casa é o cartão carimbado diretamente no caixa presencial.',
      sourceApp: 'browser',
      sourceLabel: 'NavegaBR · Padaria do Sol Oficial',
      category: 'context',
      relevance: 'critical',
      inspectTarget: {
        tool: 'domain',
        query: 'padariadosol.example',
      },
      rawMetadata: [
        { label: 'Domínio oficial', value: 'padariadosol.example' },
        { label: 'Política local', value: 'Cartão carimbado somente no balcão' },
      ],
      reportExplanation:
        'Consultar o canal oficial do estabelecimento confirma diretamente se uma oferta encaminhada existe de verdade.',
    },
  ],
  domainRecords: [
    {
      domain: 'cafe-premio-relampago.example',
      registeredDaysAgo: 2,
      createdAtLabel: 'Criado há apenas 2 dias',
      registrar: 'FastDomain Registry',
      registrantName: 'Privacidade Ativada (Titular oculto)',
      sslStatus: 'valid_basic',
      sslNote: 'Certificado básico automático (cadeado não comprova idoneidade).',
      riskNotes: [
        'Domínio criado há 2 dias sem vínculo registrado com a Padaria do Sol.',
        'Combina termos chamativos ("premio-relampago") com titular oculto.',
      ],
      trustNotes: [],
      linkedEvidenceId: 't0-ev-voucher-link',
    },
    {
      domain: 'padariadosol.example',
      registeredDaysAgo: 1520,
      createdAtLabel: '14/03/2022 (há ~4 anos)',
      registrar: 'Registro Nacional BR',
      registrantName: 'Padaria e Cafeteria do Sol Ltda',
      sslStatus: 'valid_org',
      sslNote: 'Certificado validado em nome de Padaria e Cafeteria do Sol Ltda.',
      riskNotes: [],
      trustNotes: [
        'Site consolidado há mais de 4 anos.',
        'Titularidade pública compatível com a padaria do bairro.',
      ],
      linkedEvidenceId: 't0-ev-bakery-notice',
    },
  ],
  identityRecords: [
    {
      query: '99.111.222/0001-00',
      normalizedKey: '99111222000100',
      entityName: 'Promo Brindes Express ME',
      kind: 'cnpj',
      status: 'mismatch',
      summary: 'Cadastro sem vínculo com a Padaria e Cafeteria do Sol Ltda.',
      details: [
        { label: 'Razão Social', value: 'Promo Brindes Express ME' },
        { label: 'Vínculo com a padaria', value: 'Nenhum registro encontrado' },
      ],
      linkedEvidenceId: 't0-ev-promo-page',
    },
  ],
  crossCheckRules: [
    {
      id: 't0-cc-voucher-vs-bakery',
      evidenceA: 't0-ev-voucher-link',
      evidenceB: 't0-ev-bakery-notice',
      title: 'Contradição entre Corrente e Aviso Oficial da Padaria',
      resultType: 'contradiction',
      explanation:
        'A corrente encaminha para um domínio recém-criado de 2 dias, enquanto o site oficial da Padaria do Sol nega qualquer campanha por link.',
      bonusPoints: 15,
    },
  ],
  messagesData: [
    {
      id: 'chat-lucia-tutorial',
      contactName: 'Tia Lúcia',
      contactSubtitle: 'Online · Vizinha (Treino)',
      avatarInitials: 'TL',
      avatarColor: '#B45309',
      unread: true,
      messages: [
        {
          id: 'tm1',
          sender: 'Tia Lúcia',
          timestamp: '09:14',
          text: 'Oi {player}! Vi que você está organizando sua mesa nova de verificação.',
        },
        {
          id: 'tm2',
          sender: 'Tia Lúcia',
          timestamp: '09:15',
          forwarded: true,
          text: 'PROMOÇÃO DE ANIVERSÁRIO! Ganhe 1 ANO DE CAFÉ GRÁTIS na Padaria do Sol! Últimos 12 cupons disponíveis somente hoje no link:',
          linkText: 'cafe-premio-relampago.example/resgate',
          linkUrl: 'https://cafe-premio-relampago.example/resgate',
          evidenceId: 't0-ev-voucher-link',
        },
        {
          id: 'tm3',
          sender: 'Tia Lúcia',
          timestamp: '09:15',
          text: 'Mandaram no grupo do quarteirão. Vale conferir antes que eu coloque meu endereço lá, né?',
        },
      ],
    },
  ],
  browserData: {
    initialUrl: 'https://cafe-premio-relampago.example/resgate',
    bookmarks: [
      { label: 'Página do Cupom (Link)', url: 'https://cafe-premio-relampago.example/resgate' },
      { label: 'Padaria do Sol (Oficial)', url: 'https://padariadosol.example/oficial' },
    ],
    searchIndex: [
      {
        id: 'ts-bakery',
        title: 'Padaria e Cafeteria do Sol — Site Oficial',
        url: 'https://padariadosol.example/oficial',
        displayUrl: 'padariadosol.example/oficial',
        snippet: 'Cardápio do dia, horários e aviso oficial sobre promoções e fidelidade no balcão.',
        keywords: ['padaria', 'sol', 'cafe', 'oficial', 'cupom'],
      },
      {
        id: 'ts-promo',
        title: 'Festival Café Grátis · Resgate Cupom Relâmpago',
        url: 'https://cafe-premio-relampago.example/resgate',
        displayUrl: 'cafe-premio-relampago.example/resgate',
        snippet: 'Garanta 1 ano de café em 2 minutos pagando apenas taxa simbólica de entrega.',
        keywords: ['cafe', 'cupom', 'gratis', 'premio'],
      },
    ],
    pages: [
      {
        url: 'https://cafe-premio-relampago.example/resgate',
        title: 'Festival Café Grátis · Resgate Rápido',
        siteName: 'Clube Café Premiado',
        kind: 'ecommerce',
        layoutVariant: 'flashy_scam',
        navLinks: ['Resgatar Agora', 'Regulamento'],
        isSecureBadge: true,
        themeAccent: '#B45309',
        bannerText: 'SÓ MAIS 12 CUPONS HOJE · OFERTA POR TEMPO LIMITADO',
        heroTitle: 'Cartão 1 Ano de Café Grátis',
        heroSubtitle: 'Válido em todas as manhãs da Padaria do Sol mediante taxa única de envio.',
        heroImage: '#illo:smartphone_offer',
        priceInfo: {
          originalPrice: 'R$ 1.200,00',
          offerPrice: 'Grátis (+ R$ 19,90 envio)',
          discountLabel: 'Cupom comemorativo',
        },
        urgencyNotice: {
          text: 'Restam 04:19 para confirmar seu cartão antes de passar para o próximo da fila.',
        },
        paymentMethods: {
          methods: ['Pix Imediato (Taxa de entrega do cartão)'],
          beneficiaryName: 'Promo Brindes Express ME',
          beneficiaryDoc: 'CNPJ 99.111.222/0001-00',
          note: 'Liberação imediata após o pagamento da taxa simbólica.',
          evidenceId: 't0-ev-promo-page',
        },
        sections: [
          {
            id: 't-sec-promo',
            heading: 'Como funciona',
            body: 'Basta pagar a emissão do cartão via Pix para receber o benefício sem custo anual.',
          },
        ],
        footerLegal: {
          companyName: 'Clube Café Premiado Digital',
          cnpj: 'CNPJ não confirmado',
          address: 'Atendimento somente online',
        },
      },
      {
        url: 'https://padariadosol.example/oficial',
        title: 'Padaria e Cafeteria do Sol — Página Oficial',
        siteName: 'Padaria do Sol',
        kind: 'ecommerce',
        layoutVariant: 'corporate_clean',
        navLinks: ['Pães & Cafés', 'Fidelidade no Balcão', 'Contato'],
        isSecureBadge: true,
        themeAccent: '#18181B',
        heroTitle: 'Padaria e Cafeteria do Sol · Desde 2016',
        heroSubtitle: 'Café coado na hora, fornadas das 6h às 20h na Rua das Acácias, 145.',
        sections: [
          {
            id: 't-sec-aviso',
            heading: 'Aviso Importante aos Clientes do Bairro',
            body: 'Não realizamos sorteios nem enviamos links de "1 ano de café grátis" pelo ZapVer. Nosso único programa de fidelidade é o cartão de papel carimbado presencialmente no balcão, sem nenhuma taxa online.',
            evidenceId: 't0-ev-bakery-notice',
          },
        ],
        footerLegal: {
          companyName: 'Padaria e Cafeteria do Sol Ltda',
          cnpj: 'CNPJ 22.444.666/0001-80',
          address: 'Rua das Acácias, 145 · Bairro Centro',
        },
      },
    ],
  },
  verdictOptions: [
    {
      id: 'v-fraud',
      category: 'fraud',
      label: 'Campanha Falsa / Não Oficial',
      description: 'Avisar Tia Lúcia para não enviar dados nem pagar a taxa do cupom.',
    },
    {
      id: 'v-legit',
      category: 'legitimate',
      label: 'Promoção Legítima da Padaria',
      description: 'Liberar o resgate confirmando que a padaria realmente criou a ação.',
    },
    {
      id: 'v-inconclusive',
      category: 'inconclusive',
      label: 'Inconclusivo',
      description: 'Não foi possível verificar nenhuma informação sobre o endereço ou a padaria.',
    },
  ],
  expectedVerdict: 'fraud',
  reasoningOptions: [
    {
      id: 'r-verified',
      label: 'Domínio criado há apenas 2 dias, pedido de taxa para empresa sem vínculo e desmentido direto no site oficial da padaria.',
      isBestSynthesis: true,
    },
    {
      id: 'r-freebie',
      label: 'Promoções com layout colorido e cadeado HTTPS sempre são confiáveis.',
      isBestSynthesis: false,
    },
    {
      id: 'r-guess',
      label: 'Toda mensagem encaminhada no ZapVer deve ser bloqueada sem precisar checar nada.',
      isBestSynthesis: false,
    },
  ],
  progressiveHints: {
    targetApp: 'messages',
    level1: 'Clique no balão destacado da mensagem de Tia Lúcia para ver os metadados do link.',
    level2: 'Use "Analisar domínio na ferramenta" ou digite cafe-premio-relampago.example na aba Domínio.',
    level3: 'Abra também padariadosol.example/oficial no NavegaBR para ler o aviso da própria padaria.',
  },
  aftermath: {
    correctTitle: 'Ótimo treino na bancada!',
    correctNarrative:
      'Tia Lúcia agradeceu na hora e ainda salvou o site verdadeiro da padaria nos favoritos. Você já pegou o ritmo: observar o detalhe, checar por fora e só então decidir!',
    incorrectTitle: 'Vale revisar as pistas com calma',
    incorrectNarrative:
      'No cenário real, um domínio de 2 dias desmentido pelo site oficial indicaria que o cupom não vem da padaria.',
    keyTakeaways: [
      'Nunca julgue apenas pelo visual colorido ou pelo cadeado HTTPS.',
      'Clique em indícios destacados e confira sempre em uma segunda fonte (Domínio ou site oficial).',
      'O fluxo funciona em 5 passos simples: Observar → Investigar → Inspecionar → Verificar → Decidir.',
    ],
  },
};

export const TUTORIAL_CASE_EN: CaseEnglishOverlay = {
  title: 'Guided Practice · Bakery Coupon',
  subtitle: 'Warm up on the desk by checking a free-coffee chain before real cases begin',
  categoryLabel: 'Guided Practice',
  difficulty: 'Beginner',
  briefing:
    'Your neighbor Aunt Lúcia forwarded an excited message promising 1 full year of free coffee at Sun Bakery. This is a safe practice scenario to learn how to spot clues, inspect details, and check outside sources.',
  protagonistNote:
    'Risk-free warm-up: take your time exploring the tools here. Remember — not everything unusual is a trap, and not everything polished is genuine.',
  callerQuote:
    '{player}! Someone dropped this in the block chat: 1 year of free coffee at Sun Bakery on the corner! Is that really their anniversary promo?',
  structuredBriefing: {
    situation:
      'Aunt Lúcia received a forwarded ZapVer message offering a 1-year free coffee card at Sun Bakery via an instant claim link.',
    context:
      'Before she types personal info or pays any card shipping fee, use this practice check to try out the Mesa Digital tools.',
    goal:
      'Read the forwarded message, inspect the highlighted clue, check the address in Tools or on the bakery’s official site, and make a reasoned decision.',
    startingPoint:
      'Read Aunt Lúcia’s chat in ZapVer and click the highlighted message bubble to inspect it up close.',
  },
  objectives: {
    't0-obj-inspect': {
      title: 'Inspect the coupon link message in ZapVer',
      description: 'Click the highlighted message bubble to open the Evidence Inspector.',
    },
    't0-obj-verify': {
      title: 'Check the cafe-premio-relampago.example domain',
      description: 'Use "Analyze domain in tool" in the Inspector or run the address in the Domain tab.',
    },
    't0-obj-bakery': {
      title: 'Read Sun Bakery’s official notice in NavegaBR',
      description: 'Open padariadosol.example/oficial to confirm whether the bakery is running this offer.',
    },
  },
  characters: {
    lucia: {
      name: 'Aunt Lúcia',
      role: 'Neighbor · Guided Practice',
      personality: 'Warm, loves fresh coffee, and always checks with you before clicking links.',
      phoneVerificationNote: 'Trusted neighbor · Guided practice contact on Mesa Digital.',
    },
  },
  evidences: {
    't0-ev-voucher-link': {
      title: 'Forwarded coupon chain with urgent limit',
      summary:
        'Claims "only 12 vouchers left today" for 1 year of free coffee, linking to cafe-premio-relampago.example.',
      detailedObservation:
        'Forwarded offers often borrow trusted local shop names while pointing to external domains stacked with urgency keywords.',
      sourceLabel: 'ZapVer · Aunt Lúcia',
      rawMetadata: [
        { label: 'Quoted address', value: 'cafe-premio-relampago.example/resgate' },
        { label: 'Observed cue', value: 'Urgent scarcity ("only 12 coupons left today")' },
      ],
      reportExplanation:
        'The link routes to a separate promo domain unrelated to the bakery’s own website.',
    },
    't0-ev-promo-page': {
      title: 'Shipping fee routed to unrelated third party',
      summary:
        'The claim page asks for a R$ 19.90 Pix fee paid to "Promo Brindes Express ME", unrelated to the bakery.',
      detailedObservation:
        'Even while promising a "free" gift card, checkout demands an upfront fee to a third-party entity and offers no in-store pickup.',
      sourceLabel: 'NavegaBR · Coupon Page',
      rawMetadata: [
        { label: 'Listed payee', value: 'Promo Brindes Express ME' },
        { label: 'Listed CNPJ', value: '99.111.222/0001-00' },
      ],
      reportExplanation:
        '"Free" giveaways that ask for upfront Pix fees to an unrelated payee conflict with local business operations.',
    },
    't0-ev-bakery-notice': {
      title: 'Official notice on Sun Bakery’s website',
      summary:
        'On padariadosol.example/oficial, the bakery states it never sends coupon chains or links on ZapVer.',
      detailedObservation:
        'The long-standing neighborhood bakery portal confirms their only loyalty reward is a paper punch card stamped in person.',
      sourceLabel: 'NavegaBR · Sun Bakery Official',
      rawMetadata: [
        { label: 'Official domain', value: 'padariadosol.example' },
        { label: 'Shop policy', value: 'In-person stamped paper card only' },
      ],
      reportExplanation:
        'Checking the business’s official website settles doubts about forwarded offers right away.',
    },
  },
  domainRecords: {
    'cafe-premio-relampago.example': {
      createdAtLabel: 'Created just 2 days ago',
      registrantName: 'Privacy Shielded (Hidden owner)',
      sslNote: 'Automated basic DV certificate (padlock does not verify business honesty).',
      riskNotes: [
        'Domain created 2 days ago with zero affiliation to Sun Bakery.',
        'Combines flash-prize keywords with a hidden owner.',
      ],
      trustNotes: [],
    },
    'padariadosol.example': {
      createdAtLabel: 'Mar 14, 2022 (~4 years ago)',
      registrantName: 'Padaria e Cafeteria do Sol Ltda',
      sslNote: 'Organization-validated certificate for Padaria e Cafeteria do Sol Ltda.',
      riskNotes: [],
      trustNotes: [
        'Established domain active for over 4 years.',
        'Public owner record matches the neighborhood bakery.',
      ],
    },
  },
  identityRecords: {
    '99111222000100': {
      entityName: 'Promo Brindes Express ME',
      summary: 'No matching affiliation with Padaria e Cafeteria do Sol Ltda.',
      details: [
        { label: 'Legal Name', value: 'Promo Brindes Express ME' },
        { label: 'Link to Sun Bakery', value: 'No matching record found' },
      ],
    },
  },
  crossCheckRules: {
    't0-cc-voucher-vs-bakery': {
      title: 'Contradiction: Forwarded Chain vs Official Bakery Notice',
      explanation:
        'The chain links to a 2-day-old promo domain, whereas Sun Bakery’s official site explicitly denies running ZapVer coupon links.',
    },
  },
  messages: {
    'chat-lucia-tutorial': {
      contactName: 'Aunt Lúcia',
      contactSubtitle: 'Online · Neighbor (Practice)',
      items: {
        tm1: {
          sender: 'Aunt Lúcia',
          text: 'Hey {player}! Saw you setting up your new verification desk.',
        },
        tm2: {
          sender: 'Aunt Lúcia',
          text: 'ANNIVERSARY GIVEAWAY! Claim 1 YEAR OF FREE COFFEE at Sun Bakery! Only 12 coupons left today at:',
        },
        tm3: {
          sender: 'Aunt Lúcia',
          text: 'Someone shared it in the street group. Worth checking before I enter my address there, right?',
        },
      },
    },
  },
  browser: {
    bookmarks: [
      { url: 'https://cafe-premio-relampago.example/resgate', label: 'Coupon Page (Link)' },
      { url: 'https://padariadosol.example/oficial', label: 'Sun Bakery (Official)' },
    ],
    searchIndex: {
      'ts-bakery': {
        title: 'Sun Bakery & Café — Official Website',
        snippet: 'Daily bake schedule, hours, and official notice on our in-store loyalty card.',
      },
      'ts-promo': {
        title: 'Free Coffee Festival · Instant Coupon Claim',
        snippet: 'Lock in 1 year of coffee in 2 minutes by covering a small card shipping fee.',
      },
    },
    pages: {
      'https://cafe-premio-relampago.example/resgate': {
        title: 'Free Coffee Festival · Fast Claim',
        siteName: 'Prize Coffee Club',
        navLinks: ['Claim Now', 'Rules'],
        bannerText: 'ONLY 12 VOUCHERS LEFT TODAY · LIMITED TIME',
        heroTitle: '1-Year Free Coffee Card',
        heroSubtitle: 'Valid every morning at Sun Bakery with a one-time card delivery fee.',
        priceInfo: { discountLabel: 'Anniversary voucher' },
        urgencyNotice: { text: '04:19 remaining before your slot passes to the next neighbor.' },
        paymentMethods: {
          methods: ['Instant Pix (Card delivery fee)'],
          beneficiaryName: 'Promo Brindes Express ME',
          beneficiaryDoc: 'CNPJ 99.111.222/0001-00',
          note: 'Instant card activation once the small fee clears.',
        },
        sections: {
          't-sec-promo': {
            heading: 'How it works',
            body: 'Pay the card issuance fee via Pix to unlock free coffee for an entire year.',
          },
        },
        footerLegal: {
          companyName: 'Clube Café Premiado Digital',
          cnpj: 'Unconfirmed tax ID',
          address: 'Online form only',
        },
      },
      'https://padariadosol.example/oficial': {
        title: 'Sun Bakery & Café — Official Page',
        siteName: 'Sun Bakery',
        navLinks: ['Menu', 'In-Store Loyalty', 'Contact'],
        heroTitle: 'Sun Bakery & Café · Since 2016',
        heroSubtitle: 'Fresh pour-over coffee and warm loaves daily from 6 AM to 8 PM at Rua das Acácias, 145.',
        sections: {
          't-sec-aviso': {
            heading: 'Important Notice to Neighborhood Customers',
            body: 'We do not run giveaways or send "1 year of free coffee" links via ZapVer. Our sole loyalty program is a paper card stamped at the counter with zero online fees.',
          },
        },
        footerLegal: {
          companyName: 'Padaria e Cafeteria do Sol Ltda',
          cnpj: 'CNPJ 22.444.666/0001-80',
          address: 'Rua das Acácias, 145 · Downtown',
        },
      },
    },
  },
  verdictOptions: {
    'v-fraud': {
      label: 'Fake / Unofficial Campaign',
      description: 'Tell Aunt Lúcia not to enter personal details or pay the coupon fee.',
    },
    'v-legit': {
      label: 'Legitimate Bakery Offer',
      description: 'Approve the claim confirming the bakery truly launched this giveaway.',
    },
    'v-inconclusive': {
      label: 'Inconclusive',
      description: 'Could not find any clues about the link or the bakery.',
    },
  },
  reasoningOptions: {
    'r-verified':
      'Domain registered just 2 days ago, shipping fee routed to an unrelated entity, and denied on Sun Bakery’s official site.',
    'r-freebie': 'Any colorful promo page with an HTTPS padlock is automatically safe.',
    'r-guess': 'Every forwarded message in ZapVer should be blocked without checking anything.',
  },
  progressiveHints: {
    targetApp: 'messages',
    level1: 'Click the highlighted message bubble from Aunt Lúcia to inspect the link details.',
    level2: 'Use "Analyze domain in tool" or check cafe-premio-relampago.example in the Domain tab.',
    level3: 'Open padariadosol.example/oficial in NavegaBR to read the bakery’s official statement.',
  },
  aftermath: {
    correctTitle: 'Great warm-up on the desk!',
    correctNarrative:
      'Aunt Lúcia thanked you right away and bookmarked the real bakery page. You’ve got the core loop down: observe the detail, verify externally, then decide!',
    incorrectTitle: 'Worth double-checking the clues',
    incorrectNarrative:
      'In a real situation, a 2-day-old domain contradicted by the shop’s official site shows the offer is not genuine.',
    keyTakeaways: [
      'Never judge solely by flashy design or an HTTPS padlock.',
      'Click highlighted clues and confirm against a second source (Domain tool or official site).',
      'The core loop works in 5 clear steps: Observe → Investigate → Inspect → Verify → Decide.',
    ],
  },
};
