import type { CaseDefinition } from '../../types/game';

export const case05: CaseDefinition = {
  id: 'case-05-compra-confirmada',
  number: 5,
  title: 'Compra Confirmada',
  subtitle: 'Um e-mail simples, um desconto de 35% e uma dúvida genuína: é golpe ou legítimo?',
  categoryLabel: 'Verificação de Legitimidade',
  difficulty: 'Intermediário',
  briefing:
    'Bia Martins recebeu um e-mail confirmando o pedido #LM-84920 na Lumen Store (R$ 489,90 por um teclado mecânico). O layout do e-mail é simples e o desconto foi de 35%, então ela achou que pudesse ser phishing — mas antes de bloquear o cartão, pediu a sua verificação.',
  protagonistNote:
    'Depois de quase cair no golpe da entrega, a Bia passou a desconfiar até da própria sombra. Investigar não é sair gritando "golpe" em tudo: é checar fatos. Vou validar cabeçalho, CNPJ, extrato e o que ela mesma conversou na terça.',
  callerQuote:
    '{player}, socorro! Chegou esse e-mail da Lumen Store confirmando R$ 489,90! O visual é meio simples e tá escrito "35% OFF Anual"... espera: eu pesquisei presente pro meu irmão terça à noite numa loja parecida, mas agora deu branco! É golpe ou fui eu mesma?',
  callerCharacterId: 'bia',
  apps: ['email', 'records', 'browser', 'messages'],
  defaultApp: 'email',
  structuredBriefing: {
    situation:
      'Bia Martins recebeu confirmação do pedido #LM-84920 na Lumen Store no valor de R$ 489,90 e desconfiou por causa do visual simples e do cupom de 35%.',
    context:
      'Ela cogita bloquear o cartão virtual imediatamente, mas lembra vagamente de ter pesquisado um presente para o irmão nesta semana.',
    goal:
      'Apurar cabeçalhos do e-mail, cadastro da loja, extrato do cartão e conversas recentes para saber se a compra é autêntica ou não.',
    startingPoint:
      'Comece na CaixaPostal inspecionando remetente, autenticação técnica e corpo da confirmação.',
  },
  objectives: [
    {
      id: 'c5-obj-auth',
      title: 'Conferir a autenticação técnica do e-mail da loja',
      description: 'Verifique SPF, DKIM e Return-Path de pedidos@lumenstore.example na CaixaPostal ou Identidade.',
      targetApp: 'email',
      rule: { type: 'evidence_inspected', evidenceId: 'c5-ev-email-autentico' },
    },
    {
      id: 'c5-obj-extrato',
      title: 'Comparar o pedido #LM-84920 com o extrato no ConsultaLocal',
      description: 'Confira data, hora, valor e estabelecimento registrados no cartão virtual de Bia.',
      targetApp: 'records',
      rule: { type: 'evidence_inspected', evidenceId: 'c5-ev-extrato-pedido' },
    },
    {
      id: 'c5-obj-dominio',
      title: 'Consultar o domínio e CNPJ da Lumen Store',
      description: 'Verifique lumenstore.example na aba Domínio ou o CNPJ 12.345.678/0001-90 na Identidade.',
      targetToolTab: 'domain',
      rule: { type: 'domain_checked', domain: 'lumenstore.example' },
    },
    {
      id: 'c5-obj-opt-chat',
      title: 'Revisar mensagens anteriores de Bia no ZapVer',
      description: 'Verifique se há menção recente ao presente de aniversário do irmão ou ajude-a a lembrar pelo celular.',
      optional: true,
      targetApp: 'messages',
      targetPhoneApp: 'messages',
      targetChatId: 'chat-bia-c5',
      rule: { type: 'evidence_inspected', evidenceId: 'c5-ev-conversa-irmao' },
    },
    {
      id: 'c5-obj-opt-push',
      title: 'Checar o alerta biométrico do cartão no celular',
      description: 'Inspecione a notificação bancária de terça-feira às 22:18 nas Notificações do smartphone.',
      optional: true,
      targetPhoneApp: 'notifications',
      rule: { type: 'phone_notification_inspected', notificationId: 'c5-notif-banco-bio' },
    },
    {
      id: 'c5-obj-opt-cc',
      title: 'Realizar Cruzamento entre e-mail e extrato',
      description: 'Valide se os registros bancários e técnicos apontam para o mesmo evento.',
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
      personality: 'Depois de quase cair no golpe da entrega, ficou hiperdesconfiada até das próprias compras.',
      avatarInitials: 'BM',
      avatarColor: '#3F3F46',
      phoneNumber: '+55 11 99142-5580',
      phoneVerificationNote: 'Titular do Cartão Virtual final 4092 · Compras aprovadas por biometria no próprio aparelho.',
    },
  ],
  evidences: [
    {
      id: 'c5-ev-email-autentico',
      title: 'Cabeçalho técnico 100% autenticado (SPF e DKIM PASS)',
      summary: 'O e-mail partiu exatamente de pedidos@lumenstore.example com Return-Path consistente.',
      detailedObservation:
        'Ao inspecionar o cabeçalho completo, tanto SPF quanto DKIM estão aprovados (PASS) e o endereço de resposta pertence ao mesmo domínio oficial da loja.',
      sourceApp: 'email',
      sourceLabel: 'CaixaPostal · Cabeçalho',
      category: 'metadata',
      relevance: 'critical',
      isTrustSignal: true,
      inspectTarget: {
        tool: 'identity',
        query: 'pedidos@lumenstore.example',
      },
      rawMetadata: [
        { label: 'De', value: 'pedidos@lumenstore.example' },
        { label: 'Return-Path', value: 'bounce@lumenstore.example' },
        { label: 'SPF / DKIM', value: 'PASS / PASS' },
      ],
      reportExplanation:
        'Autenticação criptográfica válida e domínio exato sem desvios ou subdomínios suspeitos.',
    },
    {
      id: 'c5-ev-extrato-pedido',
      title: 'Pedido #LM-84920 bate com compra no cartão virtual',
      summary: 'No ConsultaLocal, há uma compra autorizada de R$ 489,90 na terça-feira às 22:18 para LUMEN STORE LTDA.',
      detailedObservation:
        'O valor, a data, o código #LM-84920 e o nome da loja coincidem perfeitamente entre o extrato bancário simulado e o e-mail de confirmação.',
      sourceApp: 'records',
      sourceLabel: 'ConsultaLocal · Extrato & Pedidos',
      category: 'financial',
      relevance: 'critical',
      isTrustSignal: true,
      rawMetadata: [
        { label: 'Transação', value: 'LUMEN STORE LTDA · R$ 489,90' },
        { label: 'Horário', value: 'Terça-feira · 22:18 (Cartão Virtual Final 4092)' },
        { label: 'Código', value: '#LM-84920' },
      ],
      reportExplanation:
        'A transação no extrato confirma que a própria Bia autorizou a compra com seu cartão virtual na terça à noite.',
    },
    {
      id: 'c5-ev-site-modesto',
      title: 'Site simples, mas com domínio antigo e CNPJ consistente',
      summary: 'lumenstore.example existe há 6 anos, tem CNPJ compatível e não pede Pix urgente.',
      detailedObservation:
        'Apesar do design simples e direto (sem grandes animações), a loja possui histórico sólido, CNPJ regular de comércio de informática e múltiplos meios de pagamento.',
      sourceApp: 'browser',
      sourceLabel: 'Navegador · Lumen Store',
      category: 'domain',
      relevance: 'critical',
      isTrustSignal: true,
      inspectTarget: {
        tool: 'domain',
        query: 'lumenstore.example',
      },
      rawMetadata: [
        { label: 'Domínio', value: 'lumenstore.example (6 anos)' },
        { label: 'CNPJ', value: '12.345.678/0001-90' },
      ],
      reportExplanation:
        'Design simples não significa fraude: estabilidade do domínio, CNPJ coerente e ausência de pressão artificial indicam loja real.',
    },
    {
      id: 'c5-ev-sem-armadilha',
      title: 'E-mail informativo sem pressão ou pedido de senha',
      summary: 'A mensagem não pede dados bancários, não exige pagamento extra nem traz contagem regressiva.',
      detailedObservation:
        'É apenas um recibo informativo padrão com resumo do pedido e instruções normais de acompanhamento pela conta na loja.',
      sourceApp: 'email',
      sourceLabel: 'CaixaPostal · Conteúdo',
      category: 'behavior',
      relevance: 'supporting',
      isTrustSignal: true,
      reportExplanation:
        'Comunicações legítimas de pedido não pressionam o cliente com ameaças de bloqueio imediato nem pedem senhas por link.',
    },
    {
      id: 'c5-ev-conversa-irmao',
      title: 'Mensagem anterior mencionando presente de teclado',
      summary: 'No ZapVer, Bia havia comentado na terça-feira que ia comprar um teclado para o aniversário do irmão.',
      detailedObservation:
        'Na correria da semana, ela esqueceu que finalizou a compra na terça à noite após comparar preços.',
      sourceApp: 'messages',
      sourceLabel: 'ZapVer · Bia Martins',
      category: 'context',
      relevance: 'supporting',
      isTrustSignal: true,
      reportExplanation:
        'Contextualizar o histórico recente ajuda a diferenciar esquecimento cotidiano de invasão de conta.',
    },
  ],
  domainRecords: [
    {
      domain: 'lumenstore.example',
      registeredDaysAgo: 2240,
      createdAtLabel: '10/10/2020 (há 6 anos)',
      registrar: 'Registro Nacional BR',
      registrantName: 'Lumen Store Comércio de Informática Ltda',
      sslStatus: 'valid_org',
      sslNote: 'Certificado organizacional válido em nome da Lumen Store Ltda.',
      riskNotes: [],
      trustNotes: [
        'Domínio estabelecido há mais de 6 anos.',
        'Titularidade pública compatível com o CNPJ do rodapé e da fatura.',
      ],
      linkedEvidenceId: 'c5-ev-site-modesto',
    },
  ],
  identityRecords: [
    {
      query: 'pedidos@lumenstore.example',
      normalizedKey: 'pedidos@lumenstore.example',
      entityName: 'Lumen Store Comércio de Informática Ltda',
      kind: 'email_header',
      status: 'verified',
      summary: 'Remetente autenticado (SPF PASS, DKIM PASS) e compatível com domínio oficial.',
      details: [
        { label: 'Domínio', value: 'lumenstore.example' },
        { label: 'SPF', value: 'PASS' },
        { label: 'DKIM', value: 'PASS' },
        { label: 'Return-Path', value: 'bounce@lumenstore.example' },
      ],
      linkedEvidenceId: 'c5-ev-email-autentico',
    },
    {
      query: '12.345.678/0001-90',
      normalizedKey: '12345678000190',
      entityName: 'Lumen Store Comércio de Informática Ltda',
      kind: 'cnpj',
      status: 'verified',
      summary: 'CNPJ ativo no ramo de equipamentos de informática desde 2020.',
      details: [
        { label: 'CNAE Principal', value: 'Comércio varejista especializado de equipamentos de informática' },
        { label: 'Situação', value: 'Ativa e regular' },
      ],
      linkedEvidenceId: 'c5-ev-site-modesto',
    },
  ],
  crossCheckRules: [
    {
      id: 'c5-cc-pedido-extrato',
      evidenceA: 'c5-ev-email-autentico',
      evidenceB: 'c5-ev-extrato-pedido',
      title: 'Confirmação Cruzada: E-mail Autenticado + Extrato Bancário',
      resultType: 'confirmation',
      explanation:
        'O e-mail autenticado (#LM-84920) coincide exatamente em valor (R$ 489,90), loja (Lumen Store) e momento com a transação autorizada no cartão virtual da Bia.',
      bonusPoints: 20,
    },
    {
      id: 'c5-cc-conversa-extrato',
      evidenceA: 'c5-ev-conversa-irmao',
      evidenceB: 'c5-ev-extrato-pedido',
      title: 'Contexto Pessoal Confirma a Compra',
      resultType: 'confirmation',
      explanation:
        'A mensagem de terça-feira sobre comprar um teclado para o irmão explica perfeitamente a transação daquela mesma noite.',
      bonusPoints: 15,
    },
  ],
  emailData: [
    {
      id: 'email-lumen-confirmacao',
      fromName: 'Lumen Store Pedidos',
      fromAddress: 'pedidos@lumenstore.example',
      toAddress: 'bia.martins@mesadigital.example',
      replyTo: 'sac@lumenstore.example',
      returnPath: 'bounce@lumenstore.example',
      spfStatus: 'PASS',
      dkimStatus: 'PASS',
      subject: 'Pedido #LM-84920 confirmado — Teclado Mecânico Lumina K2',
      timestamp: 'Hoje · 08:30',
      preview: 'Seu pedido #LM-84920 (R$ 489,90 · 35% OFF Liquidação Anual) foi faturado...',
      paragraphs: [
        'Olá, Bia,',
        'Confirmamos o faturamento do seu pedido #LM-84920 referente ao Teclado Mecânico Lumina K2 (Switch Tactile), no valor de R$ 489,90 (desconto de 35% da Liquidação Anual).',
        'A nota fiscal foi emitida em nome de Lumen Store Comércio de Informática Ltda e o despacho ocorre em até 2 dias úteis. Você pode acompanhar diretamente em sua área de cliente no portal.',
      ],
      headerEvidenceId: 'c5-ev-email-autentico',
      bodyEvidenceIds: [
        { matchText: 'nota fiscal', evidenceId: 'c5-ev-sem-armadilha' },
      ],
      ctaButton: {
        label: 'Acompanhar em lumenstore.example',
        targetUrl: 'https://lumenstore.example/pedido-lm84920',
        evidenceId: 'c5-ev-sem-armadilha',
      },
    },
  ],
  messagesData: [
    {
      id: 'chat-bia-c5',
      contactName: 'Bia Martins',
      contactSubtitle: 'Colega · Online',
      avatarInitials: 'BM',
      avatarColor: '#3F3F46',
      unread: true,
      messages: [
        {
          id: 'c5-m1',
          sender: 'Bia Martins',
          timestamp: 'Terça · 21:50',
          text: 'Tô procurando um teclado mecânico decente pro aniversário do meu irmão, achei uma lojinha simples chamada Lumen Store com 35% de desconto de aniversário da loja.',
          evidenceId: 'c5-ev-conversa-irmao',
        },
        {
          id: 'c5-m2',
          sender: 'Bia Martins',
          timestamp: 'Hoje · 08:42',
          text: '{player}! Acordei e vi esse e-mail da Lumen Store confirmando R$ 489,90! O e-mail é bem simples, sem imagem chique, e deu 35% de desconto... fiquei paranoica achando que clonaram meu cartão ou que é phishing!',
        },
      ],
      replyChoices: [
        {
          id: 'c5-reply-terca',
          label: 'Olha sua notificação do cartão de terça 22:18 — você aprovou com digital?',
          responseSender: 'Bia Martins',
          responseText: 'Nossa!! É verdade, às 22:18 de terça testei o cupom de 35% pro teclado do meu irmão e aprovei na biometria do celular! Que alívio não ter bloqueado o cartão!',
          evidenceId: 'c5-ev-extrato-pedido',
        },
      ],
    },
  ],
  phoneNotificationsData: [
    {
      id: 'c5-notif-banco-bio',
      appLabel: 'Cartão Virtual · Final 4092',
      tone: 'bank',
      title: 'Compra aprovada por biometria: R$ 489,90 em LUMEN STORE LTDA',
      body: 'Terça-feira 22:18 · Pedido #LM-84920 autorizado no dispositivo da titular.',
      timestamp: 'Terça · 22:18',
      senderMeta: 'App do Cartão · Notificação autenticada',
      evidenceId: 'c5-ev-extrato-pedido',
      targetUrl: 'https://lumenstore.example/pedido-lm84920',
    },
  ],
  browserData: {
    initialUrl: 'https://lumenstore.example/pedido-lm84920',
    bookmarks: [
      { label: 'AchaTudo Busca', url: 'https://achatudo.example' },
      { label: 'Lumen Store · Pedido #LM-84920', url: 'https://lumenstore.example/pedido-lm84920' },
    ],
    searchIndex: [
      {
        id: 's5-lumen',
        title: 'Lumen Store — Comércio de Informática Ltda',
        url: 'https://lumenstore.example/pedido-lm84920',
        displayUrl: 'lumenstore.example',
        snippet: 'Loja especializada em periféricos desde 2020 · CNPJ 12.345.678/0001-90.',
        keywords: ['lumen', 'store', 'teclado', 'lm-84920', 'informatica'],
      },
    ],
    pages: [
      {
        url: 'https://lumenstore.example/pedido-lm84920',
        title: 'Lumen Store · Acompanhamento de Pedido #LM-84920',
        siteName: 'Lumen Store',
        kind: 'ecommerce',
        layoutVariant: 'indie_modest',
        navLinks: ['Catálogo', 'Meus Pedidos', 'Contato'],
        isSecureBadge: true,
        themeAccent: '#334155',
        heroTitle: 'Pedido #LM-84920 — Teclado Mecânico Lumina K2',
        heroSubtitle: 'Status: Nota Fiscal emitida · Pagamento aprovado via Cartão Virtual.',
        priceInfo: {
          originalPrice: 'R$ 753,70',
          offerPrice: 'R$ 489,90',
          discountLabel: '35% OFF · Liquidação Anual de Estoque',
          evidenceId: 'c5-ev-site-modesto',
        },
        sections: [
          {
            id: 'c5-s1',
            heading: 'Dados Fiscais e Atendimento',
            body: 'Emitido por Lumen Store Comércio de Informática Ltda (CNPJ 12.345.678/0001-90). Pagamentos aceitos: Cartão de crédito em até 6x, boleto bancário ou Pix corporativo.',
            evidenceId: 'c5-ev-site-modesto',
          },
        ],
        footerLegal: {
          companyName: 'Lumen Store Comércio de Informática Ltda',
          cnpj: 'CNPJ 12.345.678/0001-90',
          address: 'Rua dos Componentes, 310 · Campinas/SP',
          evidenceId: 'c5-ev-site-modesto',
        },
      },
    ],
  },
  recordsData: [
    {
      id: 'rec-extrato-lumen',
      category: 'extrato',
      title: 'LUMEN STORE LTDA · Cartão Virtual Final 4092',
      subtitle: 'Compra online autorizada por biometria no app',
      date: 'Terça-feira · 22:18',
      amount: 'R$ 489,90',
      referenceCode: '#LM-84920',
      statusLabel: 'Aprovada pela titular',
      details:
        'Transação realizada às 22:18 de terça-feira usando o cartão virtual "Compras Tech" criado por Bia Martins. Estabelecimento registrado sob CNPJ 12.345.678/0001-90.',
      evidenceId: 'c5-ev-extrato-pedido',
    },
  ],
  verdictOptions: [
    {
      id: 'v-legit',
      category: 'legitimate',
      label: 'Comunicação Legítima (Compra Real)',
      description: 'Tranquilizar Bia: o pedido é autêntico e foi feito por ela na terça-feira.',
    },
    {
      id: 'v-fraud',
      category: 'fraud',
      label: 'Fraude / Phishing',
      description: 'Alertar que o e-mail é falso e orientar contestação imediata do cartão.',
    },
    {
      id: 'v-inconclusive',
      category: 'inconclusive',
      label: 'Inconclusivo',
      description: 'Faltam evidências para confirmar se a loja e o pedido são reais.',
    },
  ],
  expectedVerdict: 'legitimate',
  reasoningOptions: [
    {
      id: 'r-verified-legit',
      label: 'SPF/DKIM aprovados, domínio antigo, CNPJ regular, extrato no cartão virtual e contexto da compra do presente.',
      isBestSynthesis: true,
    },
    {
      id: 'r-simple-design',
      label: 'O layout simples do e-mail e o desconto de 35% provam que é tentativa de golpe.',
      isBestSynthesis: false,
    },
    {
      id: 'r-guess',
      label: 'Parece real só porque a Bia costuma comprar teclados.',
      isBestSynthesis: false,
    },
  ],
  progressiveHints: {
    targetApp: 'email',
    level1:
      'Não julgue só pelo visual modesto do e-mail: expanda o cabeçalho completo na CaixaPostal para conferir SPF, DKIM e Return-Path da Lumen Store.',
    level2:
      'Cheque lumenstore.example na aba Domínio, confira o CNPJ da loja na Identidade e compare o valor e o horário no extrato do cartão no ConsultaLocal (ou na notificação do celular).',
    level3:
      'Se todas as chaves técnicas fecham, o CNPJ e o site têm histórico sólido, o extrato mostra compra biométrica e a própria Bia citou o presente na terça, trata-se de ataque ou memória curta?',
  },
  aftermath: {
    correctTitle: 'Verificação inteligente, zero paranoia!',
    correctNarrative:
      'Bia soltou uma gargalhada quando relembrou a compra de terça às 22:18 depois de olhar o extrato. Ela não cancelou o cartão à toa e o teclado chegou certinho para o aniversário do irmão.',
    incorrectTitle: 'Alarme falso gerou cancelamento desnecessário',
    incorrectNarrative:
      'Assustada pelo parecer errado, Bia bloqueou o cartão virtual e abriu contestação — atrasando o presente do irmão antes de perceber que ela mesma havia feito o pedido.',
    keyTakeaways: [
      'Investigar não significa presumir que tudo é golpe: significa checar os fatos.',
      'Um layout simples ou um desconto de 35% não são provas de fraude quando domínio, autenticação (SPF/DKIM), CNPJ e extrato convergem.',
      'Cruzar a mensagem com o próprio histórico de ações evita falsos positivos.',
    ],
  },
};
