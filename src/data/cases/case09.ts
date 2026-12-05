import type { CaseDefinition } from '../../types/game';

export const case09: CaseDefinition = {
  id: 'case-09-alerta-da-madrugada',
  number: 9,
  title: 'Alerta da Madrugada',
  subtitle: 'Aviso de bloqueio às 02h14 e cobrança de R$ 1,00 geram suspeita, mas têm lastro real',
  categoryLabel: 'Segurança Bancária',
  difficulty: 'Intermediário',
  briefing:
    'Seu Eduardo acordou assustado ao ver um e-mail do "Banco Horizonte" enviado às 02h14 da madrugada avisando sobre um bloqueio preventivo após tentativa de cobrança de R$ 1,00. O horário ingrato e o texto sobre cartão bloqueado parecem receita clássica de phishing — verifique com rigor antes de rotular como fraude.',
  protagonistNote:
    'Cuidado com o viés do alarme falso. Mensagem de banco de madrugada dá arrepio em qualquer um, mas às vezes o antifraude do próprio banco realmente dispara de madrugada. Antes de bloquear tudo, precisamos checar cabeçalho, domínio oficial, pedido de dados e extrato real.',
  callerQuote:
    '{player}, recebi um e-mail às duas da manhã dizendo que meu cartão teve cobrança de R$ 1,00 e foi bloqueado preventivamente! Devo ignorar que é golpe de banco ou preciso mesmo confirmar alguma coisa?',
  callerCharacterId: 'seu-eduardo',
  apps: ['email', 'messages', 'browser', 'records'],
  defaultApp: 'email',
  structuredBriefing: {
    situation:
      'Seu Eduardo recebeu às 02h14 um e-mail do Banco Horizonte informando bloqueio preventivo do cartão final 4821 após pré-autorização de R$ 1,00.',
    context:
      'O horário de madrugada e o aviso de bloqueio assustaram Eduardo, que quer saber se deve ignorar a mensagem ou tomar alguma providência.',
    goal:
      'Conferir cabeçalhos do e-mail, presença ou ausência de links de dados, histórico do banco e extrato real do cartão.',
    startingPoint:
      'Comece na CaixaPostal examinando a assinatura técnica do e-mail e as orientações dadas no texto.',
  },
  objectives: [
    {
      id: 'c9-obj-auth',
      title: 'Verificar cabeçalho e autenticação do remetente bancário',
      description: 'Confira SPF, DKIM e Return-Path de seguranca@bancohorizonte.example na CaixaPostal ou Identidade.',
      targetApp: 'email',
      rule: { type: 'evidence_inspected', evidenceId: 'c9-ev-auth-banco-pass' },
    },
    {
      id: 'c9-obj-extrato',
      title: 'Checar o extrato do cartão 4821 no ConsultaLocal ou celular',
      description: 'Veja se há registro correspondente à cobrança de R$ 1,00 às 02h13 no extrato ou alerta do aplicativo bancário.',
      targetApp: 'records',
      targetPhoneApp: 'notifications',
      rule: { type: 'evidence_inspected', evidenceId: 'c9-ev-lancamento-nuvem' },
    },
    {
      id: 'c9-obj-dominio',
      title: 'Confirmar o domínio oficial e o padrão de alertas do banco',
      description: 'Consulte bancohorizonte.example nas Ferramentas ou visite a central de segurança no NavegaBR.',
      targetToolTab: 'domain',
      targetPhoneApp: 'browser',
      rule: { type: 'domain_checked', domain: 'bancohorizonte.example' },
    },
    {
      id: 'c9-obj-opt-familia',
      title: 'Conferir as conversas familiares no ZapVer',
      description: 'Veja se existe algum aviso prévio de renovação compartilhada ou pergunte à Marina pelo celular.',
      optional: true,
      targetApp: 'messages',
      targetPhoneApp: 'messages',
      targetChatId: 'chat-marina-c9',
      rule: { type: 'evidence_inspected', evidenceId: 'c9-ev-msg-filha' },
    },
    {
      id: 'c9-obj-opt-cc',
      title: 'Executar um Cruzamento entre extrato e autenticação',
      description: 'Valide se os registros bancários e técnicos são consistentes.',
      optional: true,
      targetToolTab: 'crosscheck',
      rule: { type: 'crosscheck_count', count: 1 },
    },
  ],
  characters: [
    {
      id: 'seu-eduardo',
      name: 'Seu Eduardo',
      role: 'Solicitante · Contador Aposentado',
      personality: 'Prudente desde que ouviu falar de golpes bancários; prefere checar duas vezes.',
      avatarInitials: 'SE',
      avatarColor: '#1E3A8A',
      phoneNumber: '+55 11 97400-8812',
      phoneVerificationNote: 'Titular do cartão final 4821 · Notificações push do Banco Horizonte ativadas no aparelho.',
    },
    {
      id: 'rafael-costa',
      name: 'Investigador Local',
      role: 'Investigador Digital',
      personality: 'Equilibra ceticismo técnico com leitura fria dos fatos.',
      avatarInitials: 'IN',
      avatarColor: '#2E3440',
    },
  ],
  evidences: [
    {
      id: 'c9-ev-horario-estranho',
      title: 'Envio às 02h14 da madrugada com assunto sobre bloqueio',
      summary: 'Horário incomum e menção a bloqueio preventivo causam susto imediato no titular.',
      detailedObservation:
        'Sistemas automatizados de cartão processam renovações noturnas e bloqueios em tempo real, inclusive de madrugada. O horário sozinho não prova falsidade.',
      sourceApp: 'email',
      sourceLabel: 'CaixaPostal · Assunto e Horário',
      category: 'context',
      relevance: 'noise',
      reportExplanation:
        'Horário de madrugada gera desconforto legítimo, mas sistemas automáticos antifraude operam 24 horas.',
    },
    {
      id: 'c9-ev-auth-banco-pass',
      title: 'Cabeçalho autêntico: SPF PASS, DKIM PASS e domínio oficial',
      summary: 'Remetente seguranca@bancohorizonte.example passou integralmente em todas as verificações técnicas.',
      detailedObservation:
        'Return-Path, remetente e assinatura criptográfica DKIM pertencem exatamente ao domínio principal `bancohorizonte.example`, sem divergência de Reply-To.',
      sourceApp: 'email',
      sourceLabel: 'CaixaPostal · Banco Horizonte',
      category: 'metadata',
      relevance: 'critical',
      isTrustSignal: true,
      inspectTarget: {
        tool: 'identity',
        query: 'seguranca@bancohorizonte.example',
      },
      rawMetadata: [
        { label: 'From', value: 'seguranca@bancohorizonte.example' },
        { label: 'SPF', value: 'PASS' },
        { label: 'DKIM', value: 'PASS' },
      ],
      reportExplanation:
        'Autenticação criptográfica válida e consistente confirma que o e-mail partiu de fato dos servidores do banco.',
    },
    {
      id: 'c9-ev-sem-pedido-dados',
      title: 'Zero links de login, senha ou cobrança por Pix',
      summary: 'Mensagem orienta apenas a abrir o aplicativo oficial por conta própria ou ligar para o verso do cartão.',
      detailedObservation:
        'Diferente de ataques de phishing, o alerta não traz nenhum botão de "desbloqueie aqui", não pede senha nem código SMS, e instrui verificação em canal independente.',
      sourceApp: 'email',
      sourceLabel: 'CaixaPostal · Corpo da Mensagem',
      category: 'behavior',
      relevance: 'critical',
      isTrustSignal: true,
      rawMetadata: [
        { label: 'Botões / Links Externos', value: 'Nenhum link de autenticação' },
        { label: 'Orientação', value: 'Usar app oficial ou 0800 do cartão' },
      ],
      reportExplanation:
        'Avisos autênticos de antifraude recomendam acessar o app diretamente, sem empurrar formulários por link.',
    },
    {
      id: 'c9-ev-dominio-ev-antigo',
      title: 'Domínio bancohorizonte.example consolidado há ~8 anos com SSL EV',
      summary: 'Certificado organizacional emitido para Banco Horizonte S.A. em domínio com 2.940 dias.',
      detailedObservation:
        'A consulta ao portal oficial do Banco Horizonte mostra registro antigo, CNPJ bancário real e política explícita de alertas preventivos sem links clicáveis.',
      sourceApp: 'browser',
      sourceLabel: 'NavegaBR · Banco Horizonte Oficial',
      category: 'domain',
      relevance: 'supporting',
      isTrustSignal: true,
      inspectTarget: {
        tool: 'domain',
        query: 'bancohorizonte.example',
      },
      rawMetadata: [
        { label: 'Domínio', value: 'bancohorizonte.example' },
        { label: 'Idade', value: '2.940 dias (~8 anos)' },
        { label: 'Certificado', value: 'Organizacional (valid_org)' },
      ],
      reportExplanation:
        'O portal consultado é o domínio histórico oficial da instituição financeira.',
    },
    {
      id: 'c9-ev-lancamento-nuvem',
      title: 'Micro-verificação real de R$ 1,00 registrada no extrato local',
      summary: 'ConsultaLocal mostra tentativa de cobrança "NuvemSegura Anual" às 02h13 seguida de retenção automática.',
      detailedObservation:
        'O extrato do cartão final 4821 no ConsultaLocal registra exatamente a pré-autorização de R$ 1,00 da assinatura "NuvemSegura Anual" às 02h13 e o bloqueio preventivo imediato às 02h14.',
      sourceApp: 'records',
      sourceLabel: 'ConsultaLocal · Extrato Cartão 4821',
      category: 'financial',
      relevance: 'critical',
      isTrustSignal: true,
      rawMetadata: [
        { label: 'Estabelecimento', value: 'NuvemSegura Anual (Verificação)' },
        { label: 'Horário', value: 'Hoje, 02:13 (R$ 1,00)' },
        { label: 'Status', value: 'Retido preventivamente' },
      ],
      reportExplanation:
        'O lançamento consta no extrato oficial do próprio cartão, confirmando a causa real do alerta.',
    },
    {
      id: 'c9-ev-msg-filha',
      title: 'Conversa anterior confirma renovação programada da nuvem familiar',
      summary: 'A filha de Seu Eduardo avisou nesta semana que a assinatura de backup venceria hoje.',
      detailedObservation:
        'No ZapVer, Marina lembrou que o armazenamento de fotos da família ("NuvemSegura") estava cadastrado no cartão do pai e renovaria automaticamente nesta madrugada.',
      sourceApp: 'messages',
      sourceLabel: 'ZapVer · Marina (Filha)',
      category: 'context',
      relevance: 'supporting',
      isTrustSignal: true,
      rawMetadata: [
        { label: 'Serviço Citado', value: 'NuvemSegura Backup Familiar' },
        { label: 'Data Prevista', value: 'Renovação hoje' },
      ],
      reportExplanation:
        'O contexto familiar fecha a explicação de ponta a ponta sem deixar pontas soltas.',
    },
  ],
  domainRecords: [
    {
      domain: 'bancohorizonte.example',
      registeredDaysAgo: 2940,
      createdAtLabel: 'Registrado há 8 anos',
      registrar: 'Registro.br Simulado',
      registrantName: 'Banco Horizonte S.A.',
      sslStatus: 'valid_org',
      sslNote: 'Certificado EV organizacional válido emitido para Banco Horizonte S.A.',
      riskNotes: [],
      trustNotes: [
        'Domínio bancário consolidado há quase uma década.',
        'Política pública declara envio de alertas sem links clicáveis de senha.',
      ],
      linkedEvidenceId: 'c9-ev-dominio-ev-antigo',
    },
  ],
  identityRecords: [
    {
      query: 'seguranca@bancohorizonte.example',
      normalizedKey: 'seguranca@bancohorizonte.example',
      entityName: 'Central Antifraude · Banco Horizonte S.A.',
      kind: 'email_header',
      status: 'verified',
      summary: 'SPF e DKIM válidos, assinados diretamente pelo domínio oficial do banco.',
      details: [
        { label: 'SPF', value: 'PASS' },
        { label: 'DKIM', value: 'PASS' },
        { label: 'Return-Path', value: 'noreply-sec@bancohorizonte.example' },
      ],
      linkedEvidenceId: 'c9-ev-auth-banco-pass',
    },
  ],
  crossCheckRules: [
    {
      id: 'c9-cc-auth-vs-dominio',
      evidenceA: 'c9-ev-auth-banco-pass',
      evidenceB: 'c9-ev-dominio-ev-antigo',
      title: 'Autenticação Bancária Confirmada em Domínio Oficial',
      resultType: 'confirmation',
      explanation:
        'O e-mail tem SPF/DKIM válidos exatamente para o domínio histórico de 8 anos do Banco Horizonte S.A.',
      bonusPoints: 25,
    },
    {
      id: 'c9-cc-extrato-vs-orientacao',
      evidenceA: 'c9-ev-lancamento-nuvem',
      evidenceB: 'c9-ev-sem-pedido-dados',
      title: 'Alerta Coincide com Lançamento Real Sem Pedir Senha',
      resultType: 'confirmation',
      explanation:
        'A cobrança de R$ 1,00 aparece no extrato real do ConsultaLocal e o alerta orienta o cliente a conferir diretamente pelo aplicativo oficial, sem armadilhas.',
      bonusPoints: 30,
    },
  ],
  emailData: [
    {
      id: 'c9-em1',
      characterId: 'seu-eduardo',
      fromName: 'Segurança Banco Horizonte',
      fromAddress: 'seguranca@bancohorizonte.example',
      toAddress: 'eduardo.contabilidade@caixa.example',
      replyTo: 'seguranca@bancohorizonte.example',
      returnPath: 'noreply-sec@bancohorizonte.example',
      spfStatus: 'PASS',
      dkimStatus: 'PASS',
      subject: 'Aviso: Bloqueio preventivo no cartão final 4821 (02h14)',
      timestamp: 'Hoje, 02:14',
      preview: 'Identificamos tentativa de R$ 1,00 fora do seu horário habitual.',
      paragraphs: [
        'Olá, Eduardo. Às 02h13 de hoje identificamos uma tentativa de pré-autorização de R$ 1,00 ("NuvemSegura Anual") no cartão final 4821.',
        'Por segurança, o cartão permanece temporariamente protegido. NUNCA solicitamos senha, token ou transferência por e-mail.',
        'Para confirmar se reconhece a cobrança, abra por conta própria o aplicativo Banco Horizonte no seu celular ou ligue para o número impresso no verso do cartão.',
      ],
      headerEvidenceId: 'c9-ev-auth-banco-pass',
      bodyEvidenceIds: [
        { matchText: 'abra por conta própria o aplicativo', evidenceId: 'c9-ev-sem-pedido-dados' },
        { matchText: '02h13 de hoje', evidenceId: 'c9-ev-horario-estranho' },
      ],
    },
  ],
  messagesData: [
    {
      id: 'chat-eduardo-c9',
      characterId: 'seu-eduardo',
      contactName: 'Seu Eduardo',
      contactSubtitle: 'Online · Vizinho',
      avatarInitials: 'SE',
      avatarColor: '#1E3A8A',
      unread: true,
      messages: [
        {
          id: 'c9-m1',
          sender: 'Seu Eduardo',
          timestamp: '07:45',
          text: 'Bom dia, {player}! Olha só o susto: acordei com esse e-mail do banco às 02h14 falando de R$ 1,00 e bloqueio no cartão. Já ia apagar achando que é golpe, mas queria ter certeza.',
        },
      ],
    },
    {
      id: 'chat-marina-c9',
      characterId: 'clara-mendes',
      contactName: 'Marina (Filha)',
      contactSubtitle: 'Família',
      avatarInitials: 'MF',
      avatarColor: '#312E81',
      messages: [
        {
          id: 'c9-mm1',
          sender: 'Marina (Filha)',
          timestamp: 'Segunda-feira',
          text: 'Pai, só lembrando que a renovação anual da NuvemSegura das fotos da família vence esta semana no seu cartão final 4821, tá? Qualquer aviso no extrato é dela.',
          evidenceId: 'c9-ev-msg-filha',
        },
      ],
      replyChoices: [
        {
          id: 'c9-reply-confirmar-nuvem',
          label: 'Marina, a cobrança da NuvemSegura caiu hoje às 02h13 no cartão 4821?',
          responseSender: 'Marina (Filha)',
          responseText: 'Isso mesmo, pai! Acabou de aparecer aqui no recibo anual da conta da família no cartão final 4821. Pode confirmar no aplicativo oficial do Banco Horizonte tranquilo!',
          evidenceId: 'c9-ev-msg-filha',
        },
      ],
    },
  ],
  phoneNotificationsData: [
    {
      id: 'c9-notif-banco-app',
      appLabel: 'Banco Horizonte App · Cartão 4821',
      tone: 'bank',
      title: 'Pré-autorização retida: R$ 1,00 em NuvemSegura Anual',
      body: 'Protocolo AUTH-NS-4821 às 02h13. Confirme diretamente aqui no aplicativo sem clicar em links externos.',
      timestamp: 'Hoje, 02:14',
      senderMeta: 'Aplicativo Oficial Banco Horizonte S.A.',
      evidenceId: 'c9-ev-lancamento-nuvem',
      targetUrl: 'https://bancohorizonte.example/seguranca',
    },
  ],
  browserData: {
    initialUrl: 'https://bancohorizonte.example/seguranca',
    bookmarks: [
      { label: 'Segurança Banco Horizonte', url: 'https://bancohorizonte.example/seguranca' },
      { label: 'AchaTudo', url: 'https://achatudo.example' },
    ],
    searchIndex: [
      {
        id: 'c9-s1',
        title: 'Banco Horizonte S.A. — Central Oficial de Alertas Preventivos',
        url: 'https://bancohorizonte.example/seguranca',
        displayUrl: 'bancohorizonte.example',
        snippet: 'Como reconhecer comunicados preventivos legítimos enviados 24h pelo antifraude.',
        keywords: ['banco horizonte', 'bloqueio', 'alerta', 'cartao', 'seguranca'],
      },
    ],
    pages: [
      {
        url: 'https://bancohorizonte.example/seguranca',
        title: 'Central de Segurança — Banco Horizonte S.A.',
        siteName: 'Banco Horizonte',
        kind: 'portal',
        layoutVariant: 'corporate_clean',
        isSecureBadge: true,
        themeAccent: '#1E3A8A',
        navLinks: ['Para Você', 'Segurança', 'Canais Oficiais'],
        heroTitle: 'Como funcionam os alertas preventivos do Banco Horizonte',
        heroSubtitle: 'Monitoramento contínuo 24h sem envio de links de autenticação.',
        heroEvidenceId: 'c9-ev-dominio-ev-antigo',
        sections: [
          {
            id: 'c9-p1-s1',
            heading: 'Nosso padrão de aviso por e-mail',
            body: 'Quando uma cobrança ocorre de madrugada ou em valor de pré-autorização (como R$ 1,00), nossos sistemas enviam alerta imediato por seguranca@bancohorizonte.example pedindo que você abra o app manualmente — sem botões de login no e-mail.',
          },
        ],
        footerLegal: {
          companyName: 'Banco Horizonte S.A.',
          cnpj: 'CNPJ 04.812.509/0001-10',
          address: 'Av. Brigadeiro Faria Lima, 3400 — Veridia, Cascadia',
        },
      },
    ],
  },
  recordsData: [
    {
      id: 'c9-rec1',
      category: 'extrato',
      title: 'Pré-autorização Cartão Final 4821 — NuvemSegura Anual',
      subtitle: 'Movimentação em Tempo Real',
      date: 'Hoje, 02:13',
      amount: 'R$ 1,00',
      referenceCode: 'AUTH-NS-4821',
      statusLabel: 'Bloqueio Preventivo',
      details:
        'Tentativa de validação de assinatura recorrente às 02h13. Sistema antifraude aplicou bloqueio preventivo às 02h14 aguardando confirmação manual do titular diretamente no aplicativo.',
      evidenceId: 'c9-ev-lancamento-nuvem',
    },
  ],
  verdictOptions: [
    {
      id: 'c9-v-fraud',
      category: 'fraud',
      label: 'Tentativa de Phishing Bancário',
      description: 'Horário de madrugada e assunto sobre bloqueio provam que se trata de e-mail falso.',
    },
    {
      id: 'c9-v-legit',
      category: 'legitimate',
      label: 'Alerta Legítimo do Banco',
      description: 'Cabeçalhos SPF/DKIM válidos, ausência de links maliciosos e lançamento real no extrato confirmam a autenticidade.',
    },
    {
      id: 'c9-v-inc',
      category: 'inconclusive',
      label: 'Inconclusivo',
      description: 'Não é possível confirmar nem pelo extrato nem pelos cabeçalhos se o alerta é real.',
    },
  ],
  expectedVerdict: 'legitimate',
  reasoningOptions: [
    {
      id: 'c9-r-1',
      label: 'Todo e-mail de banco recebido depois da meia-noite falando de bloqueio deve ser tratado como fraude automática.',
      isBestSynthesis: false,
    },
    {
      id: 'c9-r-2',
      label: 'O aviso é legítimo: SPF/DKIM passam no domínio oficial de 8 anos, não há links pedindo dados e a pré-autorização de R$ 1,00 bate com a renovação da nuvem no extrato.',
      isBestSynthesis: true,
    },
    {
      id: 'c9-r-3',
      label: 'Basta clicar no aplicativo sem verificar extrato ou cabeçalhos porque R$ 1,00 é um valor baixo.',
      isBestSynthesis: false,
    },
  ],
  progressiveHints: {
    targetApp: 'email',
    level1:
      'Não deixe o susto das 02h14 decidir por você: abra o cabeçalho do e-mail na CaixaPostal e veja se existe algum link pedindo senha, CPF ou Pix no corpo do aviso.',
    level2:
      'Verifique bancohorizonte.example na aba Domínio, confira o extrato real do cartão 4821 no ConsultaLocal e dê uma olhada no ZapVer da família.',
    level3:
      'Se SPF/DKIM passam 100%, o e-mail manda abrir o app direto sem links de dados e o R$ 1,00 aparece no extrato junto à renovação citada pela filha, o alerta é armadilha ou prevenção real?',
  },
  aftermath: {
    correctTitle: 'Renovação validada com segurança pelo aplicativo oficial',
    correctNarrative:
      'Seu Eduardo abriu o aplicativo oficial do Banco Horizonte diretamente pelo celular (sem depender de nenhum link), confirmou que reconhecia a renovação da NuvemSegura e evitou perder o backup das fotos da família.',
    incorrectTitle: 'Backup bloqueado por alarme falso desnecessário',
    incorrectNarrative:
      'Ao classificar um alerta legítimo como phishing sem checar cabeçalho e extrato, Seu Eduardo cancelou o cartão inteiro sem necessidade e atrasou a renovação da nuvem familiar.',
    keyTakeaways: [
      'Ceticismo saudável exige verificar evidências concretas, não reagir apenas ao susto de um horário incomum.',
      'Avisos bancários verdadeiros não trazem botões pedindo senha, token ou Pix — orientam o acesso direto ao app.',
      'Cruzar cabeçalho técnico (SPF/DKIM) com seu extrato real distingue alertas autênticos de phishing.',
    ],
  },
};
