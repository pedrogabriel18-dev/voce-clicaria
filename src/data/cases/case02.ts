import type { CaseDefinition } from '../../types/game';

export const case02: CaseDefinition = {
  id: 'case-02-entrega-pendente',
  number: 2,
  title: 'Entrega Pendente',
  subtitle: 'Taxa urgente de liberação para uma encomenda que talvez já tenha chegado',
  categoryLabel: 'Falsa Cobrança Logística',
  difficulty: 'Iniciante',
  briefing:
    'Bia Martins recebeu um e-mail urgente informando que sua encomenda código BR-9041-XP está retida na triagem e será devolvida se ela não pagar R$ 34,90 em duas horas. Cruze os dados do e-mail com o histórico real dela.',
  protagonistNote:
    'Bia me procurou porque realmente comprou livros semana passada. Golpe de entrega funciona assim: dispara para milhares de pessoas até acertar quem está esperando uma caixa. Hora de cruzar código e cabeçalho.',
  callerQuote:
    '{player}, chegou esse aviso dizendo que meu pacote foi retido na triagem e precisa de R$ 34,90 pra liberar. Eu realmente comprei uns livros semana passada, será que é daí?',
  callerCharacterId: 'bia',
  apps: ['email', 'messages', 'browser', 'records'],
  defaultApp: 'email',
  structuredBriefing: {
    situation:
      'Bia Martins recebeu um e-mail cobrando R$ 34,90 em até duas horas para liberar uma encomenda identificada pelo código BR-9041-XP.',
    context:
      'Como ela comprou livros online na semana passada, ficou em dúvida se a cobrança corresponde a esse pedido.',
    goal:
      'Conferir os cabeçalhos do e-mail, o código citado e o histórico real de pedidos de Bia para determinar a origem da cobrança.',
    startingPoint:
      'Comece na CaixaPostal examinando o remetente e os detalhes técnicos do aviso de entrega.',
  },
  objectives: [
    {
      id: 'c2-obj-header',
      title: 'Inspecionar os cabeçalhos técnicos do e-mail recebido',
      description: 'Abra o cabeçalho completo na CaixaPostal ou consulte suporte@logistica-expressa-aviso.example na Identidade.',
      targetApp: 'email',
      rule: { type: 'evidence_inspected', evidenceId: 'c2-ev-header-email' },
    },
    {
      id: 'c2-obj-historico',
      title: 'Consultar o histórico real de pedidos no ConsultaLocal',
      description: 'Compare o código BR-9041-XP com os registros de compras e entregas da Bia.',
      targetApp: 'records',
      rule: { type: 'evidence_inspected', evidenceId: 'c2-ev-historico-real' },
    },
    {
      id: 'c2-obj-dominio',
      title: 'Verificar o domínio do portal de rastreamento',
      description: 'Consulte rastreio-logistica-br.example nas Ferramentas de Verificação.',
      targetApp: 'browser',
      targetToolTab: 'domain',
      targetPhoneApp: 'browser',
      rule: { type: 'domain_checked', domain: 'rastreio-logistica-br.example' },
    },
    {
      id: 'c2-obj-opt-politica',
      title: 'Conferir as regras oficiais de entrega nacional',
      description: 'Leia a referência postal no ConsultaLocal sobre cobranças em envios nacionais.',
      optional: true,
      targetApp: 'records',
      rule: { type: 'evidence_inspected', evidenceId: 'c2-ev-politica-oficial' },
    },
    {
      id: 'c2-obj-opt-portaria',
      title: 'Conferir o alerta da portaria e responder à Bia no celular',
      description: 'Compare o SMS da taxa com o aviso da portaria nas Notificações ou pergunte no ZapVer sobre a caixa recebida ontem.',
      optional: true,
      targetApp: 'messages',
      targetPhoneApp: 'notifications',
      rule: { type: 'phone_notification_inspected', notificationId: 'c2-notif-portaria' },
    },
    {
      id: 'c2-obj-opt-cc',
      title: 'Executar um Cruzamento de evidências',
      description: 'Combine o código cobrado com os dados do pedido ou cabeçalho na aba Cruzamento.',
      optional: true,
      targetToolTab: 'crosscheck',
      rule: { type: 'crosscheck_count', count: 1 },
    },
  ],
  characters: [
    {
      id: 'bia',
      name: 'Bia Martins',
      role: 'Solicitante · Analista de Conteúdo',
      personality: 'Organizada, guarda recibos, mas ficou em dúvida pela coincidência de ter comprado algo.',
      avatarInitials: 'BM',
      avatarColor: '#3F3F46',
      phoneNumber: '+55 11 99142-5580',
      handle: '@bia.martins',
      phoneVerificationNote: 'Contato verificado · Última encomenda real entregue ontem via Transportadora Sul (TS-77412-BR).',
    },
  ],
  evidences: [
    {
      id: 'c2-ev-header-email',
      title: 'Remetente falso e Return-Path divergente',
      summary: 'E-mail se diz da "Logística Expressa", mas tem Return-Path promo-cloud99.example e SPF FAIL.',
      detailedObservation:
        'Ao expandir os cabeçalhos técnicos, vê-se que o domínio do remetente é logistica-expressa-aviso.example e o servidor de retorno pertence à mesma infraestrutura de disparos promo-cloud99.example.',
      sourceApp: 'email',
      sourceLabel: 'CaixaPostal · Cabeçalho',
      category: 'metadata',
      relevance: 'critical',
      inspectTarget: {
        tool: 'identity',
        query: 'suporte@logistica-expressa-aviso.example',
      },
      rawMetadata: [
        { label: 'De', value: 'suporte@logistica-expressa-aviso.example' },
        { label: 'Return-Path', value: 'bounce@promo-cloud99.example' },
        { label: 'SPF / DKIM', value: 'FAIL / NONE' },
      ],
      reportExplanation:
        'Falha na autenticação SPF/DKIM e domínio não oficial com palavra-isca ("-aviso") indicam disparo fraudulento.',
    },
    {
      id: 'c2-ev-codigo-retido',
      title: 'Código de rastreio BR-9041-XP sem vínculo',
      summary: 'A cobrança cita o código BR-9041-XP e taxa de R$ 34,90 via Pix.',
      detailedObservation:
        'O e-mail não menciona qual loja enviou o pacote, qual o conteúdo ou o endereço completo da destinatária, usando apenas um código genérico.',
      sourceApp: 'email',
      sourceLabel: 'CaixaPostal · Corpo da Mensagem',
      category: 'context',
      relevance: 'supporting',
      rawMetadata: [
        { label: 'Código Citado', value: 'BR-9041-XP' },
        { label: 'Taxa Solicitada', value: 'R$ 34,90 (Prazo 2h)' },
      ],
      reportExplanation:
        'Mensagens genéricas de cobrança evitam citar loja ou produto porque são enviadas em massa apostando que a vítima esteja esperando alguma compra.',
    },
    {
      id: 'c2-ev-historico-real',
      title: 'Pedido real #LIV-330 já entregue ontem',
      summary: 'No registro de pedidos de Bia, a única compra recente veio pela Transportadora Sul (TS-77412-BR).',
      detailedObservation:
        'O registro local mostra que a compra da Livraria Horizonte foi entregue ontem às 16:40 com código TS-77412-BR — e não há nenhum pedido pendente.',
      sourceApp: 'records',
      sourceLabel: 'ConsultaLocal · Meus Pedidos',
      category: 'context',
      relevance: 'critical',
      rawMetadata: [
        { label: 'Pedido Real', value: '#LIV-330 · Livraria Horizonte' },
        { label: 'Rastreio Real', value: 'TS-77412-BR (Transportadora Sul)' },
        { label: 'Status', value: 'Entregue ontem às 16:40' },
      ],
      reportExplanation:
        'Conferir o histórico real de compras elimina a dúvida imediatamente: código, transportadora e status contradizem o e-mail.',
    },
    {
      id: 'c2-ev-portal-falso',
      title: 'Portal de rastreio falso aceita qualquer código',
      summary: 'Site rastreio-logistica-br.example exibe "retido" e pede Pix sem validação real.',
      detailedObservation:
        'O site foi criado há 2 dias via CloudAlias e redireciona diretamente para um QR Code Pix da intermediadora Veloce/Sul.',
      sourceApp: 'browser',
      sourceLabel: 'Navegador · Portal de Rastreio',
      category: 'domain',
      relevance: 'critical',
      inspectTarget: {
        tool: 'domain',
        query: 'rastreio-logistica-br.example',
      },
      rawMetadata: [
        { label: 'Domínio', value: 'rastreio-logistica-br.example' },
        { label: 'Pagamento', value: 'Taxa administrativa Pix R$ 34,90' },
      ],
      reportExplanation:
        'Portais falsos simulam status de retenção para qualquer código inserido e cobram taxas inexistentes em entregas nacionais.',
    },
    {
      id: 'c2-ev-politica-oficial',
      title: 'Política oficial sobre taxas nacionais',
      summary: 'Encomendas nacionais entre estados não sofrem taxa alfandegária de liberação.',
      detailedObservation:
        'Segundo as regras da Transportadora Sul e diretrizes postais locais, entregas nacionais não exigem taxa de desembaraço via link de e-mail.',
      sourceApp: 'records',
      sourceLabel: 'ConsultaLocal · Normas Postais',
      category: 'context',
      relevance: 'supporting',
      isTrustSignal: true,
      reportExplanation:
        'Conhecer o funcionamento básico das entregas ajuda a identificar cobranças absurdas de "desembaraço" em compras nacionais.',
    },
  ],
  domainRecords: [
    {
      domain: 'rastreio-logistica-br.example',
      registeredDaysAgo: 2,
      createdAtLabel: '24/11/2026 (há 2 dias)',
      registrar: 'CloudAlias Domains',
      registrantName: 'Privacidade Ativada',
      sslStatus: 'valid_basic',
      sslNote: 'Certificado básico recém-emitido.',
      typosquattingTarget: 'transportadorasul.example',
      riskNotes: [
        'Domínio registrado há apenas 48 horas.',
        'Sem vínculo com transportadoras regulares.',
      ],
      trustNotes: [],
      linkedEvidenceId: 'c2-ev-portal-falso',
    },
  ],
  identityRecords: [
    {
      query: 'suporte@logistica-expressa-aviso.example',
      normalizedKey: 'suporte@logistica-expressa-aviso.example',
      entityName: 'Remetente Não Autenticado (promo-cloud99.example)',
      kind: 'email_header',
      status: 'mismatch',
      summary: 'SPF reprovado (FAIL) e servidor de envio incompatível com empresa de logística.',
      details: [
        { label: 'Domínio do Remetente', value: 'logistica-expressa-aviso.example' },
        { label: 'Return-Path', value: 'bounce@promo-cloud99.example' },
        { label: 'Autenticação SPF', value: 'FAIL (IP não autorizado)' },
        { label: 'DKIM', value: 'NONE (Sem assinatura digital)' },
      ],
      linkedEvidenceId: 'c2-ev-header-email',
    },
  ],
  crossCheckRules: [
    {
      id: 'c2-cc-codigo-historico',
      evidenceA: 'c2-ev-codigo-retido',
      evidenceB: 'c2-ev-historico-real',
      title: 'Contradição entre Código da Cobrança e Histórico Real',
      resultType: 'contradiction',
      explanation:
        'O e-mail cobra taxa sobre o código BR-9041-XP, mas a única compra recente de Bia (#LIV-330) tinha o código TS-77412-BR e já consta como entregue.',
      bonusPoints: 20,
    },
    {
      id: 'c2-cc-header-portal',
      evidenceA: 'c2-ev-header-email',
      evidenceB: 'c2-ev-portal-falso',
      title: 'Infraestrutura de Disparo em Massa + Domínio Novo',
      resultType: 'contradiction',
      explanation:
        'Um e-mail com SPF FAIL enviado por servidor genérico direciona para um domínio de rastreio criado há apenas 2 dias.',
      bonusPoints: 10,
    },
  ],
  messagesData: [
    {
      id: 'chat-bia-c2',
      contactName: 'Bia Martins',
      contactSubtitle: 'Colega · Online',
      avatarInitials: 'BM',
      avatarColor: '#3F3F46',
      unread: true,
      messages: [
        {
          id: 'c2-m1',
          sender: 'Bia Martins',
          timestamp: '10:14',
          text: '{player}, te encaminhei um e-mail que acabei de receber sobre entrega retida. Como comprei uns livros semana passada, fiquei na dúvida se não travou alguma coisa.',
        },
        {
          id: 'c2-m2',
          sender: 'Bia Martins',
          timestamp: '10:15',
          text: 'Deixei meu painel de pedidos aberto no ConsultaLocal também pra você comparar se precisar. Na correria nem abri a caixa que chegou na portaria ontem à noite!',
        },
      ],
      replyChoices: [
        {
          id: 'c2-reply-portaria',
          label: 'Confere a etiqueta da caixa da portaria — bate com TS-77412-BR?',
          responseSender: 'Bia Martins',
          responseText: 'Olhei a notificação da portaria e a etiqueta da caixa agora: Livraria Horizonte, código TS-77412-BR entregue ontem às 16:40! Não tem nenhum outro pacote pendente!',
          evidenceId: 'c2-ev-historico-real',
        },
      ],
    },
  ],
  phoneNotificationsData: [
    {
      id: 'c2-notif-sms-taxa',
      appLabel: 'SMS · +30120',
      tone: 'sms',
      title: 'Encomenda BR-9041-XP retida — regularize em 2h',
      body: 'Taxa de R$ 34,90 pendente para evitar devolução: rastreio-logistica-br.example/br-9041-xp',
      timestamp: '10:09',
      senderMeta: '+30120 · Envio automático sem identificação de loja',
      evidenceId: 'c2-ev-codigo-retido',
      targetUrl: 'https://rastreio-logistica-br.example/br-9041-xp',
      inspectTool: { tool: 'domain', query: 'rastreio-logistica-br.example' },
    },
    {
      id: 'c2-notif-portaria',
      appLabel: 'Portaria Digital · Bloco B',
      tone: 'delivery',
      title: 'Encomenda recebida para Bia Martins (Ontem 16:40)',
      body: 'Volume Livraria Horizonte · Rastreio TS-77412-BR (Transportadora Sul) retirado na portaria.',
      timestamp: 'Ontem · 16:40',
      senderMeta: 'Sistema interno da portaria · Registro físico',
      evidenceId: 'c2-ev-historico-real',
    },
  ],
  emailData: [
    {
      id: 'email-retencao',
      fromName: 'Central Logística Expressa',
      fromAddress: 'suporte@logistica-expressa-aviso.example',
      toAddress: 'bia.martins@mesadigital.example',
      replyTo: 'atendimento-taxa@promo-cloud99.example',
      returnPath: 'bounce@promo-cloud99.example',
      spfStatus: 'FAIL',
      dkimStatus: 'NONE',
      subject: 'URGENTE: Encomenda BR-9041-XP retida — regularize em até 2 horas',
      timestamp: 'Hoje · 10:08',
      preview: 'Sua encomenda encontra-se retida no Centro de Triagem Nacional por pendência de taxa...',
      paragraphs: [
        'Prezado(a) destinatário(a),',
        'Informamos que o objeto de rastreio BR-9041-XP foi retido na triagem por divergência cadastral e taxa operacional pendente no valor de R$ 34,90.',
        'Caso a regularização não seja efetuada nas próximas 2 horas, o pacote será devolvido ao remetente com multa administrativa.',
      ],
      headerEvidenceId: 'c2-ev-header-email',
      bodyEvidenceIds: [
        { matchText: 'BR-9041-XP', evidenceId: 'c2-ev-codigo-retido' },
      ],
      ctaButton: {
        label: 'Regularizar Entrega (R$ 34,90)',
        targetUrl: 'https://rastreio-logistica-br.example/br-9041-xp',
        evidenceId: 'c2-ev-portal-falso',
      },
    },
  ],
  browserData: {
    initialUrl: 'https://rastreio-logistica-br.example/br-9041-xp',
    bookmarks: [
      { label: 'AchaTudo Busca', url: 'https://achatudo.example' },
      { label: 'Portal Rastreio (E-mail)', url: 'https://rastreio-logistica-br.example/br-9041-xp' },
    ],
    searchIndex: [
      {
        id: 's2-portal',
        title: 'Rastreamento Nacional · Objeto BR-9041-XP',
        url: 'https://rastreio-logistica-br.example/br-9041-xp',
        displayUrl: 'rastreio-logistica-br.example/br-9041-xp',
        snippet: 'Acompanhamento de despacho e liberação de taxa operacional via Pix.',
        keywords: ['rastreio', 'entrega', 'taxa', 'logistica', 'br-9041-xp'],
      },
      {
        id: 's2-ad',
        title: 'PATROCINADO · Despachante Relâmpago "Liberamos Até Carta do Serasa"',
        url: 'https://achatudo.example',
        displayUrl: 'despachante-ninja.example',
        snippet: 'Não pague taxas sem falar antes com nossos consultores imaginários. (Anúncio satírico bloqueado)',
        keywords: ['rastreio', 'entrega', 'taxa', 'encomenda'],
        isSponsored: true,
      },
    ],
    pages: [
      {
        url: 'https://rastreio-logistica-br.example/br-9041-xp',
        title: 'Rastreamento Nacional · Objeto BR-9041-XP',
        siteName: 'Logística Expressa Portal',
        kind: 'courier',
        layoutVariant: 'bureaucratic',
        navLinks: ['Consultar Objeto', 'Taxas', 'Fale Conosco'],
        isSecureBadge: true,
        themeAccent: '#B91C1C',
        bannerText: 'AVISO AUTOMÁTICO · PRAZO RESTANTE: 01:48:12',
        heroTitle: 'Objeto BR-9041-XP: Aguardando Liberação',
        heroSubtitle: 'Etapa atual: Retido no Centro de Distribuição Nacional · Pendência: R$ 34,90.',
        heroEvidenceId: 'c2-ev-portal-falso',
        paymentMethods: {
          methods: ['Pix Copie e Cole (Liberação imediata)'],
          beneficiaryName: 'Intermediações Digitais Sul LTDA (Veloce Pay)',
          beneficiaryDoc: 'Chave Aleatória Fictícia #9921-AA',
          note: 'Após o pagamento, a entrega será reagendada em até 24h úteis.',
          evidenceId: 'c2-ev-portal-falso',
        },
        sections: [
          {
            id: 'c2-sec-1',
            heading: 'Histórico de Movimentação',
            body: '24/11 08:10 Objeto postado · 25/11 19:22 Em trânsito · 26/11 09:50 Retido aguardando taxa operacional.',
          },
        ],
        footerLegal: {
          companyName: 'Central Logística Expressa',
          cnpj: 'CNPJ não informado',
          address: 'Atendimento exclusivo via formulário online',
        },
      },
    ],
  },
  recordsData: [
    {
      id: 'rec-pedido-livros',
      category: 'pedido',
      title: 'Pedido #LIV-330 — Livraria Horizonte',
      subtitle: '2 livros técnicos · Pago em 19/11/2026 via Cartão Virtual',
      date: 'Entregue em 25/11/2026 às 16:40',
      amount: 'R$ 138,50',
      referenceCode: 'TS-77412-BR',
      statusLabel: 'Entregue na portaria',
      details:
        'Transportadora: Transportadora Sul (TS-77412-BR). Origem: Curitiba/PR → Destino: Veridia, Cascadia. Nenhuma outra compra em andamento nos últimos 30 dias.',
      evidenceId: 'c2-ev-historico-real',
    },
    {
      id: 'rec-politica-postal',
      category: 'politica_oficial',
      title: 'Guia de Encomendas Nacionais',
      subtitle: 'Diretrizes de transporte doméstico entre estados brasileiros',
      date: 'Referência vigente',
      statusLabel: 'Norma oficial',
      details:
        'Compras nacionais enviadas dentro do país não passam por desembaraço aduaneiro e não cobram taxas extras por e-mail ou Pix para "liberação em triagem".',
      evidenceId: 'c2-ev-politica-oficial',
    },
  ],
  verdictOptions: [
    {
      id: 'v-fraud',
      category: 'fraud',
      label: 'Fraude (Falsa Cobrança de Entrega)',
      description: 'Confirmar que o e-mail e o portal de taxa são golpe e orientar Bia a ignorar.',
    },
    {
      id: 'v-legit',
      category: 'legitimate',
      label: 'Cobrança Legítima',
      description: 'Confirmar que a taxa é real e necessária para liberar os livros.',
    },
    {
      id: 'v-inconclusive',
      category: 'inconclusive',
      label: 'Inconclusivo',
      description: 'Evidências insuficientes para confirmar a origem da cobrança.',
    },
  ],
  expectedVerdict: 'fraud',
  reasoningOptions: [
    {
      id: 'r-contradiction',
      label: 'O histórico real mostra outro código já entregue, o e-mail falhou no SPF e o portal de taxa tem 2 dias.',
      isBestSynthesis: true,
    },
    {
      id: 'r-urgency',
      label: 'Qualquer e-mail com prazo de 2 horas é automaticamente impossível.',
      isBestSynthesis: false,
    },
    {
      id: 'r-coincidence',
      label: 'Como ela realmente comprou livros, pode ser um segundo pacote separado.',
      isBestSynthesis: false,
    },
  ],
  progressiveHints: {
    targetApp: 'email',
    level1:
      'Abra os cabeçalhos completos do e-mail na CaixaPostal e anote o código citado (BR-9041-XP). Depois dê um pulo no ConsultaLocal ou nas notificações do celular da Bia.',
    level2:
      'Compare o código cobrado no e-mail com o pedido real da livraria no ConsultaLocal e confira o domínio do portal de taxa na aba Domínio.',
    level3:
      'Quando uma cobrança de "encomenda retida" erra o código do pacote real, falha no SPF e cobra Pix de envio doméstico em site recém-criado, o que ela está tentando pescar?',
  },
  aftermath: {
    correctTitle: 'Mais um pacote fantasma desmascarado!',
    correctNarrative:
      'Bia desceu até a portaria e encontrou a caixa da Livraria Horizonte com a etiqueta TS-77412-BR. Você destacou nos arquivos o nome "Intermediações Digitais Sul / promo-cloud99" — a infraestrutura dos golpes começa a se repetir.',
    incorrectTitle: 'Taxa paga para uma caixa que já estava na portaria',
    incorrectNarrative:
      'Bia pagou os R$ 34,90 com medo de perder os livros — e minutos depois o porteiro avisou que a encomenda real tinha chegado no dia anterior.',
    keyTakeaways: [
      'Golpes de entrega apostam na coincidência estatística de muitas pessoas estarem esperando algum pacote.',
      'Conferir o número real do pedido e o código de rastreio na loja original desfaz a dúvida na hora.',
      'Cabeçalhos técnicos (SPF FAIL e Return-Path diferente) expõem remetentes mascarados.',
    ],
  },
};
