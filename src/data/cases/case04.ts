import type { CaseDefinition } from '../../types/game';

export const case04: CaseDefinition = {
  id: 'case-04-vaga-dos-sonhos',
  number: 4,
  title: 'Vaga dos Sonhos',
  subtitle: 'Aprovação imediata sem entrevista, salário acima da média e taxa de crachá',
  categoryLabel: 'Falsa Oportunidade Profissional',
  difficulty: 'Intermediário',
  briefing:
    'Lucas Prado recebeu uma carta de "pré-aprovação direta" para Analista de QA Júnior na Nexus Labs Global: 4 horas por dia, home office, salário de R$ 8.500 e envio imediato de notebook. Para liberar o contrato, pediram foto do RG, CPF e uma taxa de R$ 149 pelo kit inicial.',
  protagonistNote:
    'Falsa vaga é um dos golpes mais cruéis: mexe com quem precisa trabalhar e ainda rouba documentos para abrir contas falsas. O domínio parece registrado na mesma empresa do Caso 01 — FastDomain. Vamos confirmar.',
  callerQuote:
    '{player}! Acho que minha sorte virou!! Fui aprovado direto pela Nexus Labs pra ganhar R$ 8.500 trabalhando meio período! Só preciso mandar meus documentos e pagar R$ 149 do crachá até as 17h (eles dizem que reembolsam no primeiro salário).',
  callerCharacterId: 'lucas',
  apps: ['email', 'messages', 'browser'],
  defaultApp: 'email',
  structuredBriefing: {
    situation:
      'Lucas Prado recebeu uma carta de pré-aprovação para vaga remota na Nexus Labs com salário de R$ 8.500 e pedido de documentos mais R$ 149 por kit inicial.',
    context:
      'O contato estabeleceu prazo até as 17h e pediu envio imediato de RG, CPF e comprovante após o pagamento da taxa de crachá.',
    goal:
      'Checar se a proposta e o domínio de seleção pertencem à Nexus Labs oficial antes de enviar documentos ou valores.',
    startingPoint:
      'Comece na CaixaPostal analisando o remetente e as exigências descritas na carta de contratação.',
  },
  objectives: [
    {
      id: 'c4-obj-dominio',
      title: 'Consultar o domínio de recrutamento enviado por e-mail',
      description: 'Verifique nexuslabs-carreiras.example nas Ferramentas de Domínio.',
      targetToolTab: 'domain',
      rule: { type: 'domain_checked', domain: 'nexuslabs-carreiras.example' },
    },
    {
      id: 'c4-obj-taxa',
      title: 'Examinar a cobrança de kit e solicitação de documentos',
      description: 'Inspecione a cláusula da taxa de R$ 149 e os documentos exigidos na CaixaPostal.',
      targetApp: 'email',
      rule: { type: 'evidence_inspected', evidenceId: 'c4-ev-taxa-kit' },
    },
    {
      id: 'c4-obj-portal-real',
      title: 'Conferir a página oficial de carreiras da Nexus Labs',
      description: 'Visite nexuslabs.example/carreiras no NavegaBR para ver as regras oficiais de seleção.',
      targetApp: 'browser',
      targetPhoneApp: 'browser',
      rule: { type: 'evidence_inspected', evidenceId: 'c4-ev-portal-nexus-real' },
    },
    {
      id: 'c4-obj-opt-chat',
      title: 'Testar o recrutador pedindo chamada de vídeo no ZapVer',
      description: 'Responda a Marcos V. no celular solicitando entrevista por vídeo ou contato @nexuslabs.example.',
      optional: true,
      targetApp: 'messages',
      targetPhoneApp: 'messages',
      targetChatId: 'chat-recruiter-c4',
      rule: { type: 'phone_reply_sent', threadId: 'chat-recruiter-c4', optionId: 'c4-reply-videocall' },
    },
    {
      id: 'c4-obj-opt-cc',
      title: 'Cruzar a política oficial com a proposta recebida',
      description: 'Execute um Cruzamento nas Ferramentas de Verificação.',
      optional: true,
      targetToolTab: 'crosscheck',
      rule: { type: 'crosscheck_count', count: 1 },
    },
  ],
  characters: [
    {
      id: 'lucas',
      name: 'Lucas Prado',
      role: 'Solicitante · Candidato em busca de vaga',
      personality: 'Ansioso pelo primeiro grande contrato remoto; quer acreditar na proposta.',
      avatarInitials: 'LP',
      avatarColor: '#3F3F46',
      phoneNumber: '+55 11 96610-2204',
    },
    {
      id: 'recruiter',
      name: 'Marcos V. (Suposto RH)',
      role: 'Contato de recrutamento no ZapVer',
      personality: 'Apressado, evita chamadas de vídeo e insiste no prazo das 17h.',
      avatarInitials: 'MV',
      avatarColor: '#52525B',
      phoneNumber: '+55 11 94102-8811',
      phoneVerificationNote: 'Linha VoIP habilitada recentemente, sem vínculo com o PABX corporativo da Nexus Labs em Florianópolis/SC.',
      phoneEvidenceId: 'c4-ev-sem-entrevista',
    },
  ],
  evidences: [
    {
      id: 'c4-ev-remetente-carreiras',
      title: 'Domínio paralelo rh-selecao@nexuslabs-carreiras.example',
      summary: 'E-mail não vem do domínio oficial da Nexus Labs (nexuslabs.example) e possui SPF SOFTFAIL.',
      detailedObservation:
        'Empresas de tecnologia consolidam seus processos seletivos no domínio institucional principal — não em domínios separados registrados às pressas na FastDomain Registry.',
      sourceApp: 'email',
      sourceLabel: 'CaixaPostal · Proposta RH',
      category: 'domain',
      relevance: 'critical',
      inspectTarget: {
        tool: 'domain',
        query: 'nexuslabs-carreiras.example',
      },
      rawMetadata: [
        { label: 'Remetente', value: 'rh-selecao@nexuslabs-carreiras.example' },
        { label: 'SPF / DKIM', value: 'SOFTFAIL / NONE' },
      ],
      reportExplanation:
        'O domínio usado para enviar a proposta tem apenas 6 dias e imita o nome da empresa oficial.',
    },
    {
      id: 'c4-ev-taxa-kit',
      title: 'Cobrança prévia de R$ 149 e coleta de documentos',
      summary: 'Exigem pagamento antecipado de "taxa de crachá/kit" e foto frente/verso de RG e CPF antes de contrato.',
      detailedObservation:
        'Nenhum processo seletivo sério exige pagamento do candidato para liberar vaga, crachá ou equipamento. Além do prejuízo financeiro, enviar documentos pessoais alimenta abertura de contas laranja.',
      sourceApp: 'email',
      sourceLabel: 'CaixaPostal · Cláusula de Admissão',
      category: 'financial',
      relevance: 'critical',
      rawMetadata: [
        { label: 'Taxa Exigida', value: 'R$ 149,00 (Promessa de reembolso)' },
        { label: 'Dados Pedidos', value: 'RG, CPF e comprovante residencial' },
      ],
      reportExplanation:
        'A combinação de cobrança antecipada ("reembolsável") com captura imediata de documentos é marca clássica de golpe trabalhista.',
    },
    {
      id: 'c4-ev-sem-entrevista',
      title: 'Aprovação sem entrevista e salário fora de padrão',
      summary: 'Salário de R$ 8.500 para 4h/dia em nível júnior, sem entrevista técnica ou reunião.',
      detailedObservation:
        'No chat, quando Lucas pergunta se haverá entrevista por vídeo, o suposto recrutador desconversa e reforça que "a vaga fecha às 17h".',
      sourceApp: 'messages',
      sourceLabel: 'ZapVer · Marcos V.',
      category: 'behavior',
      relevance: 'supporting',
      rawMetadata: [
        { label: 'Carga Horária', value: '4h/dia · R$ 8.500/mês' },
        { label: 'Etapas Realizadas', value: 'Nenhuma entrevista' },
      ],
      reportExplanation:
        'Propostas desproporcionais sem etapa real de seleção exploram a pressa e a necessidade de quem procura emprego.',
    },
    {
      id: 'c4-ev-portal-nexus-real',
      title: 'Página oficial da Nexus Labs desmente taxa e processo',
      summary: 'No site oficial nexuslabs.example, a empresa informa que jamais cobra taxas e exige entrevista técnica.',
      detailedObservation:
        'Ao consultar o domínio institucional nexuslabs.example no navegador, há um comunicado claro na aba de Carreiras detalhando como funcionam as seleções reais.',
      sourceApp: 'browser',
      sourceLabel: 'Navegador · Nexus Labs Oficial',
      category: 'identity',
      relevance: 'critical',
      inspectTarget: {
        tool: 'domain',
        query: 'nexuslabs.example',
      },
      rawMetadata: [
        { label: 'Site Oficial', value: 'nexuslabs.example/carreiras' },
        { label: 'Política', value: 'Zero cobranças; e-mails sempre @nexuslabs.example' },
      ],
      reportExplanation:
        'Consultar o portal de carreiras da empresa real confirma imediatamente que o processo seletivo é forjado.',
    },
    {
      id: 'c4-ev-foto-escritorio',
      title: 'Portal falso usa foto genérica de escritório',
      summary: 'A página vagas-nexus.example exibe imagem elegante de coworking para transmitir credibilidade.',
      detailedObservation:
        'Fotos bonitas de ambiente corporativo são fáceis de inserir em qualquer página de recrutamento falsa.',
      sourceApp: 'browser',
      sourceLabel: 'Navegador · Vagas Nexus',
      category: 'metadata',
      relevance: 'noise',
      reportExplanation:
        'Imagens de escritórios modernos não comprovam vínculo com a empresa anunciada.',
    },
  ],
  domainRecords: [
    {
      domain: 'nexuslabs-carreiras.example',
      registeredDaysAgo: 6,
      createdAtLabel: '20/11/2026 (há 6 dias)',
      registrar: 'FastDomain Registry',
      registrantName: 'Privacidade Ativada',
      sslStatus: 'valid_basic',
      sslNote: 'Certificado básico DV.',
      typosquattingTarget: 'nexuslabs.example',
      riskNotes: [
        'Domínio paralelo criado há 6 dias imitando a Nexus Labs.',
        'Mesmo registrador (FastDomain Registry) visto em fraudes anteriores.',
      ],
      trustNotes: [],
      linkedEvidenceId: 'c4-ev-remetente-carreiras',
    },
    {
      domain: 'nexuslabs.example',
      registeredDaysAgo: 1890,
      createdAtLabel: '22/09/2021 (há 5 anos)',
      registrar: 'Registro Nacional BR',
      registrantName: 'Nexus Labs Tecnologia do Brasil Ltda',
      sslStatus: 'valid_org',
      sslNote: 'Certificado organizacional validado.',
      riskNotes: [],
      trustNotes: [
        'Domínio oficial estabelecido há 5 anos.',
        'Política transparente de recrutamento publicada.',
      ],
      linkedEvidenceId: 'c4-ev-portal-nexus-real',
    },
  ],
  identityRecords: [
    {
      query: 'rh-selecao@nexuslabs-carreiras.example',
      normalizedKey: 'rh-selecao@nexuslabs-carreiras.example',
      entityName: 'Remetente Não Verificado',
      kind: 'email_header',
      status: 'mismatch',
      summary: 'Domínio não autorizado pela Nexus Labs; SPF SOFTFAIL e ausência de assinatura DKIM.',
      details: [
        { label: 'Domínio', value: 'nexuslabs-carreiras.example' },
        { label: 'SPF', value: 'SOFTFAIL' },
        { label: 'DKIM', value: 'NONE' },
      ],
      linkedEvidenceId: 'c4-ev-remetente-carreiras',
    },
  ],
  crossCheckRules: [
    {
      id: 'c4-cc-taxa-oficial',
      evidenceA: 'c4-ev-taxa-kit',
      evidenceB: 'c4-ev-portal-nexus-real',
      title: 'Taxa de Admissão Contradiz Política Oficial',
      resultType: 'contradiction',
      explanation:
        'A proposta cobra R$ 149 por "crachá e kit", mas o site oficial nexuslabs.example afirma expressamente que a empresa nunca cobra nenhum valor de candidatos.',
      bonusPoints: 20,
    },
    {
      id: 'c4-cc-dominio-paralelo',
      evidenceA: 'c4-ev-remetente-carreiras',
      evidenceB: 'c4-ev-portal-nexus-real',
      title: 'Domínio Paralelo de 6 Dias vs Portal Oficial',
      resultType: 'contradiction',
      explanation:
        'Todos os comunicados reais de recrutamento partem de @nexuslabs.example, jamais de nexuslabs-carreiras.example.',
      bonusPoints: 15,
    },
  ],
  emailData: [
    {
      id: 'email-vaga-nexus',
      fromName: 'Recrutamento Nexus Labs',
      fromAddress: 'rh-selecao@nexuslabs-carreiras.example',
      toAddress: 'lucas.prado@mesadigital.example',
      replyTo: 'admissao-rapida@nexuslabs-carreiras.example',
      returnPath: 'mailer@nexuslabs-carreiras.example',
      spfStatus: 'SOFTFAIL',
      dkimStatus: 'NONE',
      subject: 'Parabéns, Lucas! Pré-aprovação imediata — Analista QA Júnior Remoto',
      timestamp: 'Hoje · 13:12',
      preview: 'Seu perfil foi selecionado diretamente sem necessidade de entrevista inicial...',
      paragraphs: [
        'Olá Lucas,',
        'Temos o prazer de informar sua pré-aprovação direta para a vaga de Analista QA Júnior (100% remoto, jornada flexível de 4h/dia, remuneração de R$ 8.500,00 + benefícios).',
        'Para concluir sua admissão na turma desta semana, envie foto nítida de RG e CPF e realize o recolhimento da taxa de emissão de crachá e logística do notebook (R$ 149,00 — reembolsada integralmente no primeiro salário).',
      ],
      headerEvidenceId: 'c4-ev-remetente-carreiras',
      bodyEvidenceIds: [
        { matchText: 'R$ 149,00', evidenceId: 'c4-ev-taxa-kit' },
      ],
      ctaButton: {
        label: 'Concluir Admissão até 17h',
        targetUrl: 'https://nexuslabs-carreiras.example/admissao',
      },
    },
  ],
  messagesData: [
    {
      id: 'chat-recruiter-c4',
      contactName: 'Marcos V. (RH)',
      contactSubtitle: 'Contato externo',
      avatarInitials: 'MV',
      avatarColor: '#52525B',
      unread: true,
      messages: [
        {
          id: 'c4-m1',
          sender: 'Marcos V. (RH)',
          timestamp: '13:30',
          text: 'Oi Lucas, recebi a sinalização do sistema. A diretoria já aprovou seu currículo sem precisar de entrevista técnica!',
          evidenceId: 'c4-ev-sem-entrevista',
        },
        {
          id: 'c4-m2',
          sender: 'Lucas Prado',
          isPlayer: false,
          timestamp: '13:34',
          text: 'Sério?? Mas a gente não faz nenhuma call antes? E essa taxa de R$ 149, não dá pra descontar direto da folha?',
        },
        {
          id: 'c4-m3',
          sender: 'Marcos V. (RH)',
          timestamp: '13:35',
          text: 'Infelizmente a transportadora do notebook exige o protocolo pago até as 17h de hoje senão a vaga passa pro próximo da fila. Só mandar os docs e o comprovante aqui!',
          evidenceId: 'c4-ev-taxa-kit',
        },
      ],
      replyChoices: [
        {
          id: 'c4-reply-videocall',
          label: 'Podemos fazer uma chamada rápida de vídeo ou confirmar por @nexuslabs.example?',
          responseSender: 'Marcos V. (RH)',
          responseText: 'Sem chance de call hoje, minha agenda fechou! Nosso sistema usa nexuslabs-carreiras.example mesmo. Se não pagar a taxa até 17h, vou chamar outro candidato.',
          evidenceId: 'c4-ev-sem-entrevista',
        },
      ],
    },
  ],
  phoneNotificationsData: [
    {
      id: 'c4-notif-rh',
      appLabel: 'SMS · Recrutamento',
      tone: 'alert',
      title: 'Admissão QA encerra às 17h · Envie RG/CPF + taxa R$ 149',
      body: 'Conclua em nexuslabs-carreiras.example/admissao para não perder a vaga.',
      timestamp: '13:36',
      senderMeta: '+55 11 94102-8811 · Linha VoIP',
      evidenceId: 'c4-ev-taxa-kit',
      targetUrl: 'https://nexuslabs-carreiras.example/admissao',
      inspectTool: { tool: 'domain', query: 'nexuslabs-carreiras.example' },
    },
  ],
  browserData: {
    initialUrl: 'https://nexuslabs-carreiras.example/admissao',
    bookmarks: [
      { label: 'AchaTudo Busca', url: 'https://achatudo.example' },
      { label: 'Portal Admissão (E-mail)', url: 'https://nexuslabs-carreiras.example/admissao' },
      { label: 'Nexus Labs Oficial', url: 'https://nexuslabs.example/carreiras' },
    ],
    searchIndex: [
      {
        id: 's4-real',
        title: 'Nexus Labs Oficial · Carreiras e Processos Seletivos',
        url: 'https://nexuslabs.example/carreiras',
        displayUrl: 'nexuslabs.example/carreiras',
        snippet:
          'Todas as vagas exigem entrevista técnica. Alerta: não cobramos taxas de crachá ou equipamentos.',
        keywords: ['nexus', 'labs', 'vaga', 'carreiras', 'emprego', 'oficial'],
      },
      {
        id: 's4-fake',
        title: 'Nexus Labs Carreiras · Admissão Expressa',
        url: 'https://nexuslabs-carreiras.example/admissao',
        displayUrl: 'nexuslabs-carreiras.example/admissao',
        snippet: 'Programa Remoto 2026 sem entrevista · Salário R$ 8.500.',
        keywords: ['nexus', 'carreiras', 'admissao', 'vaga', 'qa'],
      },
    ],
    pages: [
      {
        url: 'https://nexuslabs-carreiras.example/admissao',
        title: 'Nexus Labs Carreiras · Painel de Admissão Rápida',
        siteName: 'Nexus Labs Carreiras',
        kind: 'careers',
        layoutVariant: 'flashy_scam',
        navLinks: ['Admissão', 'Benefícios'],
        isSecureBadge: true,
        themeAccent: '#2563EB',
        heroTitle: 'Programa Remoto 2026 · Admissão Expressa',
        heroSubtitle: 'Salário R$ 8.500,00 · 4 horas/dia · Início imediato sem entrevista.',
        heroImage: '#illo:office_workspace',
        heroEvidenceId: 'c4-ev-foto-escritorio',
        paymentMethods: {
          methods: ['Pix (Taxa Kit Home-Office)'],
          beneficiaryName: 'Soluções RH Terceirizadas ME (Veloce Pay)',
          beneficiaryDoc: 'Chave #4419-rh',
          note: 'Envie RG/CPF após o pagamento para despacho do crachá.',
          evidenceId: 'c4-ev-taxa-kit',
        },
        sections: [
          {
            id: 'c4-s1',
            heading: 'Benefícios Inclusos',
            body: 'Notebook corporativo, auxílio internet e reembolso da taxa de cadastro na primeira folha.',
          },
        ],
        footerLegal: {
          companyName: 'Nexus Labs Carreiras Brasil',
          cnpj: 'CNPJ 00.111.222/0001-99',
          address: 'Escritório Virtual · Veridia, Cascadia',
        },
      },
      {
        url: 'https://nexuslabs.example/carreiras',
        title: 'Nexus Labs Oficial · Carreiras e Processos Seletivos',
        siteName: 'Nexus Labs',
        kind: 'careers',
        layoutVariant: 'corporate_clean',
        navLinks: ['Sobre', 'Vagas Abertas', 'Segurança'],
        isSecureBadge: true,
        themeAccent: '#18181B',
        heroTitle: 'Trabalhe na Nexus Labs',
        heroSubtitle: 'Processos seletivos transparentes conduzidos exclusivamente pelo domínio @nexuslabs.example.',
        heroImage: '#illo:office_workspace',
        sections: [
          {
            id: 'c4-real-sec',
            heading: 'Aviso Contra Falsas Vagas de Emprego',
            body: 'Todas as nossas vagas passam por entrevista técnica e cultural. A Nexus Labs NUNCA solicita pagamento de taxas para emissão de crachá, exames, cursos ou envio de equipamentos. Caso receba contatos de domínios como "nexuslabs-carreiras", trate como fraude.',
            evidenceId: 'c4-ev-portal-nexus-real',
          },
        ],
        footerLegal: {
          companyName: 'Nexus Labs Tecnologia do Brasil Ltda',
          cnpj: 'CNPJ 19.440.550/0001-08',
          address: 'Rua das Engenharias, 850 · Florianópolis/SC',
        },
      },
    ],
  },
  verdictOptions: [
    {
      id: 'v-fraud',
      category: 'fraud',
      label: 'Fraude (Falsa Vaga de Emprego)',
      description: 'Impedir o envio de documentos e o pagamento da taxa.',
    },
    {
      id: 'v-legit',
      category: 'legitimate',
      label: 'Vaga Legítima',
      description: 'Confirmar que a aprovação expressa é real e liberar o envio.',
    },
    {
      id: 'v-inconclusive',
      category: 'inconclusive',
      label: 'Inconclusivo',
      description: 'Não há evidências suficientes para avaliar a vaga.',
    },
  ],
  expectedVerdict: 'fraud',
  reasoningOptions: [
    {
      id: 'r-job-scam',
      label: 'Cobrança antecipada + coleta de RG/CPF + aprovação sem entrevista + domínio paralelo desmentido pela empresa real.',
      isBestSynthesis: true,
    },
    {
      id: 'r-salary',
      label: 'Salário remoto bom é sempre golpe na internet.',
      isBestSynthesis: false,
    },
    {
      id: 'r-refund',
      label: 'Como prometeram reembolsar no salário, o risco financeiro seria pequeno.',
      isBestSynthesis: false,
    },
  ],
  progressiveHints: {
    targetApp: 'email',
    level1:
      'Na CaixaPostal e no ZapVer, observe duas coisas de perto: o domínio do remetente (@nexuslabs-carreiras.example) e a exigência de pagar R$ 149 + mandar RG/CPF até as 17h.',
    level2:
      'Consulte nexuslabs-carreiras.example na aba Domínio e abra a página oficial de carreiras da Nexus Labs (nexuslabs.example/carreiras) no NavegaBR.',
    level3:
      'Quando a empresa real afirma que todo processo tem entrevista técnica e proíbe qualquer taxa de crachá ou equipamento, o que sobra da "aprovação expressa"?',
  },
  aftermath: {
    correctTitle: 'Documentos protegidos, golpe evitado!',
    correctNarrative:
      'Lucas bloqueou o suposto recrutador antes de mandar foto do RG ou fazer o Pix. Você marcou mais um registro ligado à intermediadora Veloce Pay — já são três casos conectados pelo mesmo rastro financeiro.',
    incorrectTitle: 'Prejuízo financeiro e exposição de documentos',
    incorrectNarrative:
      'Lucas pagou R$ 149 e enviou foto do RG e CPF. Além de perder o dinheiro, precisou registrar boletim de ocorrência preventivo pelo vazamento dos documentos.',
    keyTakeaways: [
      'Nenhuma empresa idônea cobra taxa para contratar, emitir crachá ou enviar notebook — mesmo com promessa de reembolso.',
      'O roubo de documentos pessoais (RG/CPF) costuma ser tão valioso para golpistas quanto a taxa em dinheiro.',
      'Sempre confira a página oficial de carreiras da empresa antes de enviar dados sensíveis.',
    ],
  },
};
