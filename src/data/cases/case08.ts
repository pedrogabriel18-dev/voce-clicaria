import type { CaseDefinition } from '../../types/game';

export const case08: CaseDefinition = {
  id: 'case-08-garantia-de-calcada',
  number: 8,
  title: 'Garantia de Calçada',
  subtitle: 'Monitor usado a preço realista, mas vendedor força pagamento por fora do marketplace',
  categoryLabel: 'Intermediação Fraudulenta',
  difficulty: 'Intermediário',
  briefing:
    'Danilo Rocha está comprando um monitor ultrawide 29" usado pelo FeiraLocal. O preço de R$ 1.450 é perfeitamente realista para o modelo usado — nada de milagre. Porém, na hora de pagar, o vendedor alega taxas altas do app e envia um link externo de "Garantia FeiraLocal".',
  protagonistNote:
    'Preços absurdos denunciam golpes fáceis. Mas esse caso é mais ardiloso: o valor faz todo sentido. O perigo aqui mora na mudança de rota — tirar a negociação do sistema oficial para uma página clone de custódia.',
  callerQuote:
    '{player}, o valor desse monitor está normal (R$ 1.450), o cara até mandou nota fiscal por e-mail! Só achei estranho ele pedir para eu pagar num link separado da "Garantia FeiraLocal" porque o app retém o dinheiro dele por 14 dias.',
  callerCharacterId: 'danilo-rocha',
  apps: ['messages', 'browser', 'email', 'records'],
  defaultApp: 'messages',
  structuredBriefing: {
    situation:
      'Danilo Rocha negocia um monitor usado de R$ 1.450 no FeiraLocal, mas o vendedor pediu para finalizar o pagamento por um link externo de "Garantia FeiraLocal".',
    context:
      'O valor está compatível com o mercado e o vendedor enviou resumo de nota fiscal por e-mail para reforçar confiança.',
    goal:
      'Verificar se o link externo, o e-mail de reserva, a nota citada e o recebedor do Pix seguem as regras oficiais do FeiraLocal.',
    startingPoint:
      'Comece no ZapVer lendo os argumentos do vendedor e compare o anúncio oficial com o link externo no NavegaBR.',
  },
  objectives: [
    {
      id: 'c8-obj-dominio',
      title: 'Consultar o domínio do link de garantia externa',
      description: 'Verifique garantia-feiralocal.example nas Ferramentas de Domínio e compare com feiralocal.example.',
      targetToolTab: 'domain',
      targetPhoneApp: 'browser',
      rule: { type: 'domain_checked', domain: 'garantia-feiralocal.example' },
    },
    {
      id: 'c8-obj-email',
      title: 'Examinar o e-mail de protocolo e o resumo da nota fiscal',
      description: 'Verifique autenticação técnica (SPF/DKIM) e os dados do monitor citado na CaixaPostal.',
      targetApp: 'email',
      rule: { type: 'evidence_inspected', evidenceId: 'c8-ev-nota-divergente' },
    },
    {
      id: 'c8-obj-politica',
      title: 'Consultar a política oficial do FeiraLocal no ConsultaLocal',
      description: 'Confira as normas de pagamento seguro da plataforma antes de prosseguir.',
      targetApp: 'records',
      rule: { type: 'evidence_inspected', evidenceId: 'c8-ev-politica-feiralocal' },
    },
    {
      id: 'c8-obj-opt-recebedor',
      title: 'Identificar o CNPJ recebedor informado no checkout',
      description: 'Pesquise 39.104.822/0001-77 na aba Identidade para conferir o titular da conta.',
      optional: true,
      targetToolTab: 'identity',
      rule: { type: 'identity_checked', query: '39.104.822/0001-77' },
    },
    {
      id: 'c8-obj-opt-chat',
      title: 'Insistir no checkout oficial do aplicativo pelo ZapVer',
      description: 'Responda ao vendedor no celular exigindo pagamento interno no FeiraLocal para observar a reação.',
      optional: true,
      targetApp: 'messages',
      targetPhoneApp: 'messages',
      targetChatId: 'chat-rogerio-c8',
      rule: { type: 'phone_reply_sent', threadId: 'chat-rogerio-c8', optionId: 'c8-reply-app-oficial' },
    },
    {
      id: 'c8-obj-opt-cc',
      title: 'Cruzar o link enviado com a política oficial da plataforma',
      description: 'Execute um Cruzamento nas Ferramentas de Verificação.',
      optional: true,
      targetToolTab: 'crosscheck',
      rule: { type: 'crosscheck_count', count: 1 },
    },
  ],
  characters: [
    {
      id: 'danilo-rocha',
      name: 'Danilo Rocha',
      role: 'Solicitante · Editor de Vídeo Freelancer',
      personality: 'Pragmático, pesquisa preços de mercado, mas quer fechar negócio ainda hoje.',
      avatarInitials: 'DR',
      avatarColor: '#1D4ED8',
      phoneNumber: '+55 19 98120-3305',
    },
    {
      id: 'rogerio-peixoto',
      name: 'Rogério Peixoto',
      role: 'Suposto Vendedor no FeiraLocal',
      personality: 'Simula pressa comercial e usa jargão convincente sobre taxas da plataforma.',
      avatarInitials: 'RP',
      avatarColor: '#475569',
      phoneNumber: '+55 19 99311-4088',
      phoneVerificationNote: 'Perfil de vendedor criado há 5 dias em Campinas, sem histórico anterior de vendas concluídas na plataforma.',
      phoneEvidenceId: 'c8-ev-desvio-link-escrow',
      phoneInspectQuery: { tool: 'domain', query: 'garantia-feiralocal.example' },
    },
  ],
  evidences: [
    {
      id: 'c8-ev-preco-justo',
      title: 'Preço de mercado realista (R$ 1.450,00)',
      summary: 'Anúncio em Campinas lista monitor 29" usado por valor compatível com classificados reais.',
      detailedObservation:
        'Não há desconto milagroso nem contagem regressiva exagerada. Justamente por parecer uma oferta pé-no-chão, muitos compradores baixam a guarda na etapa seguinte.',
      sourceApp: 'browser',
      sourceLabel: 'NavegaBR · FeiraLocal Classificados',
      category: 'financial',
      relevance: 'noise',
      reportExplanation:
        'Valor justo de mercado não garante segurança quando o vendedor empurra o pagamento para fora da plataforma.',
    },
    {
      id: 'c8-ev-desvio-link-escrow',
      title: 'Tentativa de tirar o pagamento do aplicativo oficial',
      summary: 'Vendedor recusa checkout interno e envia link externo para suposta custódia garantida.',
      detailedObservation:
        'No ZapVer, Rogério pressiona Danilo a sair do pagamento nativo do FeiraLocal e usar o link `https://garantia-feiralocal.example/pagar/9921`, prometendo entrega via motoboy ainda hoje.',
      sourceApp: 'messages',
      sourceLabel: 'ZapVer · Rogério Peixoto',
      category: 'behavior',
      relevance: 'critical',
      rawMetadata: [
        { label: 'Canal Original', value: 'FeiraLocal (feiralocal.example)' },
        { label: 'Link Enviado', value: 'garantia-feiralocal.example/pagar/9921' },
      ],
      reportExplanation:
        'Desviar o comprador para um link externo é o mecanismo clássico do golpe da falsa intermediação/custódia.',
    },
    {
      id: 'c8-ev-dominio-escrow-novo',
      title: 'Domínio garantia-feiralocal.example registrado há apenas 3 dias',
      summary: 'Site de pagamento imita o FeiraLocal, mas é domínio separado e recém-criado.',
      detailedObservation:
        'Enquanto a plataforma real `feiralocal.example` tem 1.420 dias de registro e certificado organizacional, `garantia-feiralocal.example` nasceu há 72 horas com SSL básico.',
      sourceApp: 'browser',
      sourceLabel: 'NavegaBR · Página de Garantia',
      category: 'domain',
      relevance: 'critical',
      inspectTarget: {
        tool: 'domain',
        query: 'garantia-feiralocal.example',
      },
      rawMetadata: [
        { label: 'Domínio Clone', value: 'garantia-feiralocal.example' },
        { label: 'Idade', value: '3 dias (SSL básico)' },
        { label: 'Domínio Oficial', value: 'feiralocal.example (1.420 dias)' },
      ],
      reportExplanation:
        'Nenhum marketplace sério hospeda sua custódia em um subdomínio hifenizado criado três dias atrás.',
    },
    {
      id: 'c8-ev-email-spf-fail',
      title: 'E-mail de confirmação com falha de SPF/DKIM',
      summary: 'Mensagem simulando "Custódia FeiraLocal" reprovou na autenticação e usa Reply-To pessoal.',
      detailedObservation:
        'O falso recibo enviado para pressionar Danilo traz `SPF: FAIL`, `DKIM: FAIL` e direciona respostas para `rogerio.p.entregas@correio.example`.',
      sourceApp: 'email',
      sourceLabel: 'CaixaPostal · Confirmação de Reserva',
      category: 'metadata',
      relevance: 'critical',
      inspectTarget: {
        tool: 'identity',
        query: 'confirmacao@garantia-feiralocal.example',
      },
      rawMetadata: [
        { label: 'From', value: 'confirmacao@garantia-feiralocal.example' },
        { label: 'SPF / DKIM', value: 'FAIL / FAIL' },
        { label: 'Reply-To', value: 'rogerio.p.entregas@correio.example' },
      ],
      reportExplanation:
        'A falha de autenticação de e-mail confirma que a notificação foi forjada fora dos servidores da plataforma.',
    },
    {
      id: 'c8-ev-nota-divergente',
      title: 'Nota fiscal citada diverge em tamanho e cidade do anúncio',
      summary: 'Comprovante anexado menciona modelo de 24" em Curitiba, diferente do monitor 29" anunciado em Campinas.',
      detailedObservation:
        'Lendo o texto e a chave da nota no e-mail do vendedor, o aparelho faturado é um modelo de 24 polegadas emitido no Paraná — sinal de comprovante reaproveitado de outro produto.',
      sourceApp: 'email',
      sourceLabel: 'CaixaPostal · Anexo da Nota',
      category: 'context',
      relevance: 'supporting',
      rawMetadata: [
        { label: 'Produto Anunciado', value: 'Monitor 29" Ultrawide · Campinas/SP' },
        { label: 'Produto na Nota', value: 'Monitor 24" Office · Curitiba/PR' },
      ],
      reportExplanation:
        'Inconsistências entre documento fiscal e descrição do item indicam documento reutilizado para passar confiança superficial.',
    },
    {
      id: 'c8-ev-politica-feiralocal',
      title: 'Política do FeiraLocal proíbe links externos de garantia',
      summary: 'Registro oficial no ConsultaLocal esclarece que pagamentos só existem dentro do domínio feiralocal.example.',
      detailedObservation:
        'O regulamento do marketplace reforça que vendedores nunca têm acesso a páginas avulsas de custódia por link e qualquer envio desse tipo cancela a proteção ao comprador.',
      sourceApp: 'records',
      sourceLabel: 'ConsultaLocal · Política FeiraLocal',
      category: 'context',
      relevance: 'supporting',
      rawMetadata: [
        { label: 'Regra Oficial', value: 'Checkout 100% interno' },
        { label: 'Domínios Externos', value: 'Não autorizados' },
      ],
      reportExplanation:
        'A norma da própria plataforma invalida imediatamente a desculpa usada pelo vendedor.',
    },
    {
      id: 'c8-ev-recebedor-terceiro',
      title: 'Favorecido do Pix com CNAE incompatível na página clone',
      summary: 'CNPJ 39.104.822/0001-77 pertence a MEI recente de entregas, sem vínculo com intermediação financeira.',
      detailedObservation:
        'Na caixa de pagamento do falso portal de garantia, o beneficiário listado é "R. Peixoto Logística Express ME" em vez de uma instituição de pagamento do marketplace.',
      sourceApp: 'browser',
      sourceLabel: 'NavegaBR · Checkout Externo',
      category: 'financial',
      relevance: 'supporting',
      inspectTarget: {
        tool: 'identity',
        query: '39.104.822/0001-77',
      },
      rawMetadata: [
        { label: 'CNPJ Exibido', value: '39.104.822/0001-77' },
        { label: 'Razão Social', value: 'R. Peixoto Logística Express ME' },
      ],
      reportExplanation:
        'O dinheiro cairia direto na conta controlada pelo próprio golpista, sem retenção real de garantia.',
    },
  ],
  domainRecords: [
    {
      domain: 'garantia-feiralocal.example',
      registeredDaysAgo: 3,
      createdAtLabel: 'Registrado há 3 dias',
      registrar: 'FastDomain Registry',
      registrantName: 'Privado / Oculto',
      sslStatus: 'valid_basic',
      sslNote: 'Certificado DV básico; não comprova vínculo com o FeiraLocal.',
      typosquattingTarget: 'feiralocal.example',
      riskNotes: [
        'Imita o nome comercial da plataforma oficial usando prefixo "garantia-".',
        'Domínio recém-criado há 72 horas.',
      ],
      trustNotes: [],
      linkedEvidenceId: 'c8-ev-dominio-escrow-novo',
    },
    {
      domain: 'feiralocal.example',
      registeredDaysAgo: 1420,
      createdAtLabel: 'Registrado há ~3 anos e 10 meses',
      registrar: 'Registro.br Simulado',
      registrantName: 'FeiraLocal Tecnologia e Classificados S.A.',
      sslStatus: 'valid_org',
      sslNote: 'Certificado corporativo validado para a empresa oficial.',
      riskNotes: [],
      trustNotes: [
        'Plataforma consolidada com histórico estável.',
        'Todos os pagamentos protegidos ocorrem exclusivamente dentro deste domínio.',
      ],
    },
  ],
  identityRecords: [
    {
      query: 'confirmacao@garantia-feiralocal.example',
      normalizedKey: 'confirmacao@garantia-feiralocal.example',
      entityName: 'Remetente Não Autorizado (Garantia Fake)',
      kind: 'email_header',
      status: 'mismatch',
      summary: 'Falha total de SPF/DKIM; Reply-To aponta para caixa pessoal de terceiro.',
      details: [
        { label: 'SPF', value: 'FAIL' },
        { label: 'DKIM', value: 'FAIL' },
        { label: 'Reply-To Real', value: 'rogerio.p.entregas@correio.example' },
      ],
      linkedEvidenceId: 'c8-ev-email-spf-fail',
    },
    {
      query: '39.104.822/0001-77',
      normalizedKey: '39104822000177',
      entityName: 'R. Peixoto Logística Express ME',
      kind: 'cnpj',
      status: 'mismatch',
      summary: 'MEI aberto há 28 dias com atividade de pequenas entregas — não é instituição de custódia.',
      details: [
        { label: 'CNPJ', value: '39.104.822/0001-77' },
        { label: 'CNAE Principal', value: 'Serviços de entrega rápida' },
        { label: 'Vínculo FeiraLocal', value: 'Nenhum' },
      ],
      linkedEvidenceId: 'c8-ev-recebedor-terceiro',
    },
  ],
  crossCheckRules: [
    {
      id: 'c8-cc-link-vs-politica',
      evidenceA: 'c8-ev-desvio-link-escrow',
      evidenceB: 'c8-ev-politica-feiralocal',
      title: 'Checkout Externo Viola Regra Oficial da Plataforma',
      resultType: 'contradiction',
      explanation:
        'Rogério garante que a página externa é oficial do FeiraLocal, mas o regulamento oficial proíbe links externos de custódia.',
      bonusPoints: 30,
    },
    {
      id: 'c8-cc-dominio-vs-email',
      evidenceA: 'c8-ev-dominio-escrow-novo',
      evidenceB: 'c8-ev-email-spf-fail',
      title: 'Infraestrutura Clone Recém-Montada',
      resultType: 'contradiction',
      explanation:
        'Um domínio com 3 dias de vida somado a e-mails com SPF/DKIM reprovados confirma fraude premeditada de falsa intermediação.',
      bonusPoints: 25,
    },
  ],
  messagesData: [
    {
      id: 'chat-rogerio-c8',
      characterId: 'rogerio-peixoto',
      contactName: 'Rogério Peixoto',
      contactSubtitle: 'Anunciante · FeiraLocal',
      avatarInitials: 'RP',
      avatarColor: '#475569',
      unread: true,
      messages: [
        {
          id: 'c8-m1',
          sender: 'Danilo Rocha',
          isPlayer: true,
          timestamp: '14:12',
          text: 'Boa tarde, Rogério! Ainda está com o monitor 29" de R$ 1.450? Podemos fechar direto pelo pagamento seguro do FeiraLocal?',
        },
        {
          id: 'c8-m2',
          sender: 'Rogério Peixoto',
          timestamp: '14:15',
          text: 'Está disponível sim, irmão! Só que pelo botão normal do app eles seguram meu dinheiro por 14 dias. Vou gerar o link da Garantia FeiraLocal que libera na hora que o motoboy te entregar!',
          linkText: 'garantia-feiralocal.example/pagar/9921',
          linkUrl: 'https://garantia-feiralocal.example/pagar/9921',
          evidenceId: 'c8-ev-desvio-link-escrow',
        },
        {
          id: 'c8-m3',
          sender: 'Rogério Peixoto',
          timestamp: '14:17',
          text: 'Já pedi até para a central te mandar o protocolo por e-mail junto da nota fiscal para você ver que está tudo certinho.',
        },
      ],
      replyChoices: [
        {
          id: 'c8-reply-app-oficial',
          label: 'Prefiro fechar exclusivamente pelo botão oficial dentro de feiralocal.example.',
          responseSender: 'Rogério Peixoto',
          responseText: 'Não vou liberar pelo aplicativo comum hoje porque já gerei o protocolo #9921. Se não pagar no link garantia-feiralocal.example em 20 min, vou passar para outro interessado.',
          evidenceId: 'c8-ev-desvio-link-escrow',
        },
      ],
    },
  ],
  phoneNotificationsData: [
    {
      id: 'c8-notif-feiralocal',
      appLabel: 'FeiraLocal App · Segurança',
      tone: 'security',
      title: 'Aviso ao comprador: mantenha o pagamento em feiralocal.example',
      body: 'Links externos de custódia ou garantia não fazem parte da plataforma e cancelam a proteção.',
      timestamp: '14:16',
      senderMeta: 'Notificação oficial do aplicativo FeiraLocal',
      evidenceId: 'c8-ev-politica-feiralocal',
      targetUrl: 'https://feiralocal.example/anuncio/monitor-29',
    },
    {
      id: 'c8-notif-vendedor',
      appLabel: 'ZapVer · Rogério Peixoto',
      tone: 'message',
      title: 'Link externo enviado: garantia-feiralocal.example/pagar/9921',
      body: 'Anunciante pressiona pagamento fora do marketplace sob argumento de retenção de 14 dias.',
      timestamp: '14:17',
      targetChatId: 'chat-rogerio-c8',
      inspectTool: { tool: 'domain', query: 'garantia-feiralocal.example' },
    },
  ],
  emailData: [
    {
      id: 'c8-em1',
      characterId: 'rogerio-peixoto',
      fromName: 'Custódia Garantia FeiraLocal',
      fromAddress: 'confirmacao@garantia-feiralocal.example',
      toAddress: 'danilo.rocha@caixa.example',
      replyTo: 'rogerio.p.entregas@correio.example',
      returnPath: 'bounce@servidor-externo.example',
      spfStatus: 'FAIL',
      dkimStatus: 'FAIL',
      subject: '[Protocolo #9921] Reserva do Monitor 29" aguardando Pix de garantia',
      timestamp: 'Hoje, 14:18',
      preview: 'Seu pagamento ficará retido em custódia até o recebimento.',
      paragraphs: [
        'Prezado comprador Danilo Rocha, o vendedor Rogério Peixoto reservou o anúncio #9921 na modalidade Entrega Garantida Externa.',
        'Resumo do comprovante fiscal anexado pelo vendedor: NF-e série 004 · Monitor Corporativo 24" LCD · Emissão Curitiba/PR.',
        'Efetue o Pix no link abaixo em até 40 minutos para liberar a saída do entregador.',
      ],
      ctaButton: {
        label: 'Concluir Garantia #9921',
        targetUrl: 'https://garantia-feiralocal.example/pagar/9921',
      },
      attachments: [
        {
          filename: 'resumo-nfe-monitor-24pol.txt',
          size: '48 KB',
          evidenceId: 'c8-ev-nota-divergente',
        },
      ],
      headerEvidenceId: 'c8-ev-email-spf-fail',
    },
  ],
  browserData: {
    initialUrl: 'https://feiralocal.example/anuncio/monitor-29',
    bookmarks: [
      { label: 'Anúncio Oficial', url: 'https://feiralocal.example/anuncio/monitor-29' },
      { label: 'Link de Garantia', url: 'https://garantia-feiralocal.example/pagar/9921' },
      { label: 'AchaTudo', url: 'https://achatudo.example' },
    ],
    searchIndex: [
      {
        id: 'c8-s1',
        title: 'FeiraLocal — Política Oficial de Compra Segura',
        url: 'https://feiralocal.example/anuncio/monitor-29',
        displayUrl: 'feiralocal.example',
        snippet: 'Classificados locais com pagamento interno protegido e entrega combinada.',
        keywords: ['feiralocal', 'monitor', 'garantia', 'anuncio', 'campinas'],
      },
      {
        id: 'c8-s2',
        title: 'Garantia FeiraLocal · Checkout Protegido #9921',
        url: 'https://garantia-feiralocal.example/pagar/9921',
        displayUrl: 'garantia-feiralocal.example',
        snippet: 'Portal externo de retenção imediata via Pix.',
        keywords: ['garantia', 'pix', 'escrow', 'pagar'],
        isWarning: true,
      },
    ],
    pages: [
      {
        url: 'https://feiralocal.example/anuncio/monitor-29',
        title: 'Monitor 29" Ultrawide Seminovo · Campinas/SP — FeiraLocal',
        siteName: 'FeiraLocal',
        kind: 'ecommerce',
        layoutVariant: 'corporate_clean',
        isSecureBadge: true,
        themeAccent: '#1D4ED8',
        navLinks: ['Categorias', 'Compra Segura', 'Meus Pedidos'],
        bannerText: 'Atenção: Nunca pague por links enviados fora do chat oficial do FeiraLocal.',
        heroTitle: 'Monitor 29" Ultrawide IPS Full HD (Caixa + Cabo HDMI)',
        heroSubtitle: 'Anunciado por Rogério P. · Retirada ou entrega em Campinas, SP · 1 ano de uso.',
        heroImage: '#illo:monitor_listing',
        priceInfo: {
          originalPrice: 'R$ 1.550,00',
          offerPrice: 'R$ 1.450,00',
          discountLabel: 'Preço médio de seminovos na região',
          evidenceId: 'c8-ev-preco-justo',
        },
        sections: [
          {
            id: 'c8-p1-s1',
            heading: 'Descrição do Anúncio',
            body: 'Tela sem riscos ou dead pixels. Acompanha fonte original. Disponível para entrega em mãos ou via Compra Segura dentro desta página.',
          },
        ],
        footerLegal: {
          companyName: 'FeiraLocal Tecnologia e Classificados S.A.',
          cnpj: 'CNPJ 22.840.119/0001-02',
          address: 'Av. Faria Lima, 2100 — Veridia, Cascadia',
        },
      },
      {
        url: 'https://garantia-feiralocal.example/pagar/9921',
        title: 'Garantia FeiraLocal · Custódia Externa #9921',
        siteName: 'Garantia FeiraLocal',
        kind: 'portal',
        layoutVariant: 'flashy_scam',
        isSecureBadge: true,
        themeAccent: '#0F766E',
        navLinks: ['Resumo', 'Pix Seguro', 'Ajuda'],
        bannerText: 'Reserva Externa Ativa · Liberação imediata para o entregador',
        heroTitle: 'Pagamento em Custódia — Monitor 29" Ultrawide',
        heroSubtitle: 'Protocolo #9921 · Valor protegido até a conferência na portaria.',
        heroEvidenceId: 'c8-ev-dominio-escrow-novo',
        paymentMethods: {
          methods: ['Pix Copie e Cole Externa'],
          beneficiaryName: 'R. Peixoto Logística Express ME',
          beneficiaryDoc: 'CNPJ 39.104.822/0001-77',
          note: 'O valor fica guardado no sistema até a confirmação de entrega.',
          evidenceId: 'c8-ev-recebedor-terceiro',
        },
        sections: [
          {
            id: 'c8-p2-s1',
            heading: 'Regras da Custódia Externa',
            body: 'Após compensação do Pix, o motorista inicia a rota imediatamente.',
          },
        ],
        footerLegal: {
          companyName: 'Central de Garantias FeiraLocal Parceira',
          cnpj: 'CNPJ 39.104.822/0001-77',
          address: 'Atendimento Digital 24h',
        },
      },
    ],
  },
  recordsData: [
    {
      id: 'c8-rec1',
      category: 'politica_oficial',
      title: 'Regras de Compra Segura — FeiraLocal',
      subtitle: 'Central de Segurança de Marketplace',
      date: 'Atualizado este mês',
      referenceCode: 'FL-ESCROW-POLICY',
      statusLabel: 'Oficial',
      details:
        'O FeiraLocal NÃO possui sites paralelos como "garantia-feiralocal", "pix-feiralocal" ou similares. Todo pagamento protegido acontece exclusivamente após o botão "Comprar" dentro de feiralocal.example. Nunca pague via link enviado em WhatsApp/ZapVer.',
      evidenceId: 'c8-ev-politica-feiralocal',
    },
  ],
  verdictOptions: [
    {
      id: 'c8-v-fraud',
      category: 'fraud',
      label: 'Golpe da Falsa Intermediação',
      description: 'O preço realista serve de isca; o link externo, o domínio novo e o e-mail falso desviam o Pix direto para o fraudador.',
    },
    {
      id: 'c8-v-legit',
      category: 'legitimate',
      label: 'Venda Comum com Custódia',
      description: 'Preço justo e nota fiscal indicam vendedor honesto evitando taxas do aplicativo.',
    },
    {
      id: 'c8-v-inc',
      category: 'inconclusive',
      label: 'Inconclusivo',
      description: 'Faltam evidências para julgar se o link pertence ou não ao FeiraLocal.',
    },
  ],
  expectedVerdict: 'fraud',
  reasoningOptions: [
    {
      id: 'c8-r-1',
      label: 'O preço de R$ 1.450 está dentro da média de usados, então a transação provavelmente é segura.',
      isBestSynthesis: false,
    },
    {
      id: 'c8-r-2',
      label: 'Apesar do preço realista, o link externo tem 3 dias, o e-mail reprova no SPF/DKIM, a nota diverge (24" PR vs 29" SP) e a regra oficial proíbe pagamento fora da plataforma.',
      isBestSynthesis: true,
    },
    {
      id: 'c8-r-3',
      label: 'Como existe cadeado HTTPS na página de garantia, o pagamento fica protegido automaticamente.',
      isBestSynthesis: false,
    },
  ],
  progressiveHints: {
    targetApp: 'browser',
    level1:
      'O preço de R$ 1.450 não entrega nada sozinho — preste atenção na mudança de rota: o vendedor quer sair do app oficial para uma página externa de "Garantia FeiraLocal".',
    level2:
      'Teste garantia-feiralocal.example na aba Domínio, abra a política do FeiraLocal no ConsultaLocal e compare os detalhes do monitor na CaixaPostal.',
    level3:
      'Quando o domínio paralelo nasceu há 3 dias, o e-mail falha no SPF/DKIM e até o modelo da nota fiscal diverge, o preço realista muda o risco de pagar fora da plataforma?',
  },
  aftermath: {
    correctTitle: 'Danilo cancelou a rota externa e denunciou o anúncio',
    correctNarrative:
      'Seguindo sua análise, Danilo recusou o link externo e sugeriu fechar somente pelo checkout oficial de feiralocal.example. O vendedor bloqueou o contato na mesma hora, confirmando a tentativa de golpe.',
    incorrectTitle: 'R$ 1.450 transferidos sem proteção da plataforma',
    incorrectNarrative:
      'Convencido pelo preço realista e pelo e-mail formatado, Danilo pagou o Pix na página clone. Como saiu do ambiente do marketplace, não houve cobertura de estorno e o vendedor desapareceu.',
    keyTakeaways: [
      'Um preço realista NÃO garante honestidade — golpistas modernos usam valores normais para parecerem vendedores comuns.',
      'Desconfie sempre de quem tenta tirar o pagamento de dentro do aplicativo oficial sob desculpa de taxa ou prazo.',
      'Cadeado HTTPS apenas criptografa a conexão; não prova que um domínio de 3 dias pertence à marca citada.',
    ],
  },
};
