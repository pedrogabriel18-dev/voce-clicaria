import type { CaseDefinition } from '../../types/game';

export const case07: CaseDefinition = {
  id: 'case-07-o-favor-do-administrador',
  number: 7,
  title: 'O Favor do Administrador',
  subtitle: 'Voluntário atencioso ganha confiança por dias antes de pedir CPFs e controle do grupo',
  categoryLabel: 'Engenharia Social',
  difficulty: 'Iniciante',
  briefing:
    'Há duas semanas, um novo morador chamado Henrique entrou no grupo do Bazar Comunitário da Vila Nova. Sempre prestativo, organizou planilhas e ajudou todos. Hoje à noite, alegando um imprevisto grave na estrada, pediu acesso de administrador do grupo, a lista de CPFs dos feirantes e um Pix rápido de R$ 190 para um guincho.',
  protagonistNote:
    'Nem toda armadilha chega com desconhecido gritando promoção. Às vezes o contato conversa por dias, faz pequenos favores e só então aciona uma emergência. Antes de mandar qualquer dado ou Pix, vale cruzar a história dele com os demais canais.',
  callerQuote:
    '{player}, o Henrique foi tão educado essas duas semanas ajudando no bazar! Agora ele está preso na rodovia e disse que o seu Sérgio está em cirurgia. Devo passar logo os CPFs dos expositores e fazer o Pix do guincho?',
  callerCharacterId: 'tia-cleide',
  apps: ['messages', 'email', 'records', 'social'],
  defaultApp: 'messages',
  structuredBriefing: {
    situation:
      'Henrique, voluntário há duas semanas no grupo do Bazar Comunitário da Vila Nova, pediu acesso de administrador, a planilha de CPFs dos feirantes e um Pix de R$ 190 para um guincho.',
    context:
      'Ele alega um imprevisto na rodovia e afirma que o presidente do conselho, seu Sérgio, está em cirurgia e não pode responder.',
    goal:
      'Cruzar o histórico do número, a versão sobre seu Sérgio, os registros na ConectaBR e as regras do bazar antes de repassar dados ou valores.',
    startingPoint:
      'Comece no ZapVer lendo o histórico completo da conversa e cheque os demais aplicativos para confrontar a história.',
  },
  objectives: [
    {
      id: 'c7-obj-msg',
      title: 'Analisar a sequência de pedidos e a justificativa de emergência',
      description: 'Inspecione no ZapVer a mudança de assunto entre favores prévios e o pedido de CPFs e Pix.',
      targetApp: 'messages',
      targetPhoneApp: 'messages',
      targetChatId: 'chat-henrique-c7',
      rule: { type: 'evidence_inspected', evidenceId: 'c7-ev-urgencia-cirurgia' },
    },
    {
      id: 'c7-obj-email-sergio',
      title: 'Conferir a CaixaPostal para checar comunicações do seu Sérgio',
      description: 'Verifique mensagens recentes de presidencia@bazarvilanova.example sobre a agenda e regras do grupo.',
      targetApp: 'email',
      rule: { type: 'evidence_inspected', evidenceId: 'c7-ev-email-sergio' },
    },
    {
      id: 'c7-obj-numero',
      title: 'Consultar a linha telefônica ou perfil social nas Ferramentas',
      description: 'Pesquise +55 11 98412-0039 na aba Identidade ou confira o contato na agenda do celular.',
      targetToolTab: 'identity',
      targetPhoneApp: 'contacts',
      rule: { type: 'identity_checked', query: '+55 11 98412-0039' },
    },
    {
      id: 'c7-obj-opt-regras',
      title: 'Checar as regras de governança e dados no ConsultaLocal',
      description: 'Confirme as normas oficiais sobre compartilhamento de CPFs e administração do bazar.',
      optional: true,
      targetApp: 'records',
      rule: { type: 'evidence_inspected', evidenceId: 'c7-ev-regra-conselho' },
    },
    {
      id: 'c7-obj-opt-social',
      title: 'Verificar o perfil de Henrique na ConectaBR pelo celular',
      description: 'Abra o ConectaBR para avaliar data de criação e vínculos reais no bairro.',
      optional: true,
      targetApp: 'social',
      targetPhoneApp: 'social',
      targetSocialProfileId: 'social-henrique-c7',
      rule: { type: 'evidence_inspected', evidenceId: 'c7-ev-perfil-social-vazio' },
    },
    {
      id: 'c7-obj-opt-cc',
      title: 'Cruzar o relato do ZapVer com os registros de e-mail',
      description: 'Execute um Cruzamento nas Ferramentas para validar inconsistências.',
      optional: true,
      targetToolTab: 'crosscheck',
      rule: { type: 'crosscheck_count', count: 1 },
    },
  ],
  characters: [
    {
      id: 'tia-cleide',
      name: 'Tia Cleide',
      role: 'Solicitante · Coordenadora do Bazar',
      personality: 'Acolhedora, valoriza quem ajuda na comunidade e evita desconfiar sem provas.',
      avatarInitials: 'TC',
      avatarColor: '#9A3412',
      phoneNumber: '+55 11 98840-1922',
    },
    {
      id: 'henrique-bastos',
      name: 'Henrique Bastos',
      role: 'Suposto Voluntário Recém-Chegado',
      personality: 'Muito educado nos primeiros dias, mas muda para urgência emocional na hora do pedido.',
      avatarInitials: 'HB',
      avatarColor: '#0F766E',
      phoneNumber: '+55 11 98412-0039',
      handle: '@henrique.bastos.vilanova',
      phoneVerificationNote: 'Chip pré-pago ativado há 19 dias; não consta em nenhuma ficha assinada do Bazar Vila Nova.',
      phoneEvidenceId: 'c7-ev-numero-sem-historico',
      phoneInspectQuery: { tool: 'identity', query: '+55 11 98412-0039' },
    },
    {
      id: 'sergio-antunes',
      name: 'Sérgio Antunes',
      role: 'Presidente do Conselho Comunitário',
      personality: 'Metódico, registra decisões por e-mail e prefere comunicação formal.',
      avatarInitials: 'SA',
      avatarColor: '#334155',
      phoneNumber: '+55 11 97110-4401',
      phoneVerificationNote: 'Presidente oficial do conselho · Número cadastrado na ata da diretoria.',
    },
  ],
  evidences: [
    {
      id: 'c7-ev-escalada-confianca',
      title: 'Escalada gradual: 12 dias de favores antes de pedir dados sensíveis',
      summary: 'Henrique começou elogiando e organizando escalas leves até pedir a lista completa de CPFs e cargo de admin.',
      detailedObservation:
        'A linha do tempo do ZapVer mostra uma construção deliberada de intimidade: durante 12 dias ele não pediu nada financeiro; hoje, às 20h18, passou a exigir acesso administrativo e dados pessoais dos feirantes.',
      sourceApp: 'messages',
      sourceLabel: 'ZapVer · Henrique Bastos',
      category: 'behavior',
      relevance: 'critical',
      rawMetadata: [
        { label: 'Duração do Contato', value: '12 dias de conversa cordial' },
        { label: 'Dados Solicitados Hoje', value: 'Lista de CPFs + Admin do Grupo' },
      ],
      reportExplanation:
        'A técnica de construir confiança antes do pedido crítico reduz a guarda da vítima — padrão clássico de engenharia social.',
    },
    {
      id: 'c7-ev-urgencia-cirurgia',
      title: 'Alegação de cirurgia do presidente + Pix para terceiro',
      summary: 'Afirma que Sérgio Antunes está incomunicável no hospital e pede R$ 190 para chave Pix em nome desconhecido.',
      detailedObservation:
        'Henrique usa dupla pressão emocional (acidente na estrada + cirurgia do presidente) para justificar o pagamento imediato de R$ 190,00 para a chave Pix de "Jhonatan S. Pires".',
      sourceApp: 'messages',
      sourceLabel: 'ZapVer · Henrique Bastos',
      category: 'financial',
      relevance: 'critical',
      rawMetadata: [
        { label: 'Valor Pedido', value: 'R$ 190,00 via Pix' },
        { label: 'Favorecido Informado', value: 'Jhonatan S. Pires (terceiro)' },
      ],
      reportExplanation:
        'O pedido urgente envolvendo terceiro e suposta emergência médica impede a confirmação calma com as partes citadas.',
    },
    {
      id: 'c7-ev-email-sergio',
      title: 'E-mail recente de Sérgio Antunes desmente história da cirurgia',
      summary: 'Presidente do conselho enviou circular às 18h10 de hoje confirmando agenda tranquila em casa.',
      detailedObservation:
        'Mensagem autenticada (SPF: PASS, DKIM: PASS) vinda de presidencia@bazarvilanova.example mostra Sérgio ativo, organizando as barracas do sábado e sem qualquer internação.',
      sourceApp: 'email',
      sourceLabel: 'CaixaPostal · Sérgio Antunes',
      category: 'context',
      relevance: 'critical',
      inspectTarget: {
        tool: 'identity',
        query: 'presidencia@bazarvilanova.example',
      },
      rawMetadata: [
        { label: 'Remetente', value: 'presidencia@bazarvilanova.example' },
        { label: 'SPF / DKIM', value: 'PASS / PASS' },
        { label: 'Horário', value: 'Hoje, 18:10' },
      ],
      reportExplanation:
        'O e-mail legítimo de Sérgio comprova que ele não está em cirurgia, desmontando o pretexto central do pedido urgente.',
    },
    {
      id: 'c7-ev-numero-sem-historico',
      title: 'Linha móvel recente sem cadastro de voluntário',
      summary: 'Telefone +55 11 98412-0039 foi ativado há 19 dias e não consta na lista oficial do bazar.',
      detailedObservation:
        'ConsultaLocal aponta linha pré-paga recém-ativada sem vínculo com moradores nem ficha de voluntariado assinada na associação.',
      sourceApp: 'records',
      sourceLabel: 'ConsultaLocal · Cadastro de Voluntários',
      category: 'identity',
      relevance: 'supporting',
      inspectTarget: {
        tool: 'identity',
        query: '+55 11 98412-0039',
      },
      rawMetadata: [
        { label: 'Telefone', value: '+55 11 98412-0039' },
        { label: 'Tempo de Ativação', value: '19 dias' },
        { label: 'Ficha no Bazar', value: 'Não encontrado' },
      ],
      reportExplanation:
        'O número é novo demais e jamais passou pelo cadastro formal da associação de moradores.',
    },
    {
      id: 'c7-ev-perfil-social-vazio',
      title: 'Perfil social recém-criado sem vínculos no bairro',
      summary: 'Conta @henrique.bastos.vilanova tem 3 semanas, 14 seguidores e zero conexões reais da comunidade.',
      detailedObservation:
        'Apesar de dizer que mora há anos na rua de trás, a conta no ConectaBR foi criada há 21 dias e publica apenas fotos genéricas sem comentários de vizinhos.',
      sourceApp: 'social',
      sourceLabel: 'ConectaBR · @henrique.bastos.vilanova',
      category: 'identity',
      relevance: 'supporting',
      inspectTarget: {
        tool: 'identity',
        query: '@henrique.bastos.vilanova',
      },
      rawMetadata: [
        { label: 'Conta', value: '@henrique.bastos.vilanova' },
        { label: 'Criação', value: 'Há 21 dias' },
      ],
      reportExplanation:
        'A ausência de histórico comunitário no perfil contradiz a apresentação amigável feita no grupo.',
    },
    {
      id: 'c7-ev-regra-conselho',
      title: 'Regra interna proíbe envio de CPFs ou admin sem ata',
      summary: 'Estatuto registrado no ConsultaLocal veda compartilhamento de documentos por chat e Pix a terceiros.',
      detailedObservation:
        'Norma oficial do Bazar Vila Nova determina que dados de feirantes só ficam com a tesouraria e qualquer reembolso exige dupla conferência presencial ou chamada de voz.',
      sourceApp: 'records',
      sourceLabel: 'ConsultaLocal · Estatuto do Bazar',
      category: 'context',
      relevance: 'supporting',
      rawMetadata: [
        { label: 'Norma Interna', value: 'Resolução BVN-04/2025' },
        { label: 'Transferência de Admin', value: 'Exige aprovação dupla' },
      ],
      reportExplanation:
        'O pedido viola diretamente os protocolos de segurança já estabelecidos pela associação.',
    },
    {
      id: 'c7-ev-tom-educado',
      title: 'Escrita cordial e ausência de erros graves de digitação',
      summary: 'Henrique responde com calma e educação impecável durante quase duas semanas.',
      detailedObservation:
        'Diferente de mensagens automáticas apressadas, o remetente escreve de forma afetuosa. Porém, boa ortografia não prova identidade real.',
      sourceApp: 'messages',
      sourceLabel: 'ZapVer · Estilo de Escrita',
      category: 'behavior',
      relevance: 'noise',
      reportExplanation:
        'Golpes de engenharia social frequentemente usam linguagem polida e paciente para conquistar confiança.',
    },
  ],
  domainRecords: [],
  identityRecords: [
    {
      query: 'presidencia@bazarvilanova.example',
      normalizedKey: 'presidencia@bazarvilanova.example',
      entityName: 'Sérgio Antunes · Conselho Bazar Vila Nova',
      kind: 'email_header',
      status: 'verified',
      summary: 'Remetente autêntico com SPF e DKIM aprovados para o domínio oficial do bazar.',
      details: [
        { label: 'SPF', value: 'PASS (autorizado)' },
        { label: 'DKIM', value: 'PASS (assinatura íntegra)' },
        { label: 'Titular', value: 'Sérgio Antunes (Presidente)' },
      ],
      linkedEvidenceId: 'c7-ev-email-sergio',
    },
    {
      query: '+55 11 98412-0039',
      normalizedKey: '5511984120039',
      entityName: 'Linha Pré-Paga Sem Vínculo Comunitário',
      kind: 'phone',
      status: 'unregistered',
      summary: 'Chip ativado há 19 dias, sem histórico na associação de moradores.',
      details: [
        { label: 'Telefone', value: '+55 11 98412-0039' },
        { label: 'Cadastro Oficial', value: 'Ausente na lista de voluntários' },
        { label: 'Idade da Linha', value: '19 dias' },
      ],
      linkedEvidenceId: 'c7-ev-numero-sem-historico',
    },
    {
      query: '@henrique.bastos.vilanova',
      normalizedKey: 'henriquebastosvilanova',
      entityName: 'Perfil Social Recém-Criado',
      kind: 'social_handle',
      status: 'mismatch',
      summary: 'Conta criada há 21 dias sem amizades ou histórico real no bairro.',
      details: [
        { label: 'Handle', value: '@henrique.bastos.vilanova' },
        { label: 'Seguidores', value: '14 contas genéricas' },
        { label: 'Vínculo Vila Nova', value: 'Não confirmado' },
      ],
      linkedEvidenceId: 'c7-ev-perfil-social-vazio',
    },
  ],
  crossCheckRules: [
    {
      id: 'c7-cc-cirurgia-vs-email',
      evidenceA: 'c7-ev-urgencia-cirurgia',
      evidenceB: 'c7-ev-email-sergio',
      title: 'História da Cirurgia Desmentida por E-mail Autenticado',
      resultType: 'contradiction',
      explanation:
        'Henrique afirma que Sérgio está em cirurgia incomunicável, mas o próprio Sérgio enviou circular autenticada às 18h10 em plena atividade normal.',
      bonusPoints: 30,
    },
    {
      id: 'c7-cc-escalada-vs-cadastro',
      evidenceA: 'c7-ev-escalada-confianca',
      evidenceB: 'c7-ev-numero-sem-historico',
      title: 'Confiança Construída Sem Lastro Documental',
      resultType: 'contradiction',
      explanation:
        'Apesar dos 12 dias de gentileza no chat, o telefone é um chip recente sem nenhum registro no estatuto de voluntários.',
      bonusPoints: 25,
    },
  ],
  messagesData: [
    {
      id: 'chat-henrique-c7',
      characterId: 'henrique-bastos',
      contactName: 'Henrique Bastos',
      contactSubtitle: 'Voluntário · Grupo Bazar Vila Nova',
      contactHandle: '+55 11 98412-0039',
      avatarInitials: 'HB',
      avatarColor: '#0F766E',
      unread: true,
      messages: [
        {
          id: 'c7-m1',
          sender: 'Henrique Bastos',
          timestamp: 'Há 12 dias',
          text: 'Oi Cleide! Acabei de chegar no grupo, conte comigo para ajudar a organizar o café da manhã do bazar. Sou muito fã do trabalho de vocês!',
        },
        {
          id: 'c7-m2',
          sender: 'Tia Cleide',
          isPlayer: true,
          timestamp: 'Há 6 dias',
          text: 'Que alegria, Henrique! Obrigada mesmo pela planilha com os horários das barracas, ficou um capricho.',
        },
        {
          id: 'c7-m3',
          sender: 'Henrique Bastos',
          timestamp: 'Hoje, 20:14',
          text: 'Sempre às ordens, dona Cleide! Tudo na maior paz por aí? Olha só, precisei sair na van para buscar umas lonas para o sábado.',
          evidenceId: 'c7-ev-tom-educado',
        },
        {
          id: 'c7-m4',
          sender: 'Henrique Bastos',
          timestamp: 'Hoje, 20:18',
          text: 'Cleide, socorro! A van parou no acostamento e meu aplicativo travou. Preciso que me coloque como administrador do grupo agora para avisar os feirantes e me passe a planilha com o CPF de todo mundo para o seguro da carga!',
          evidenceId: 'c7-ev-escalada-confianca',
        },
        {
          id: 'c7-m5',
          sender: 'Henrique Bastos',
          timestamp: 'Hoje, 20:20',
          text: 'Ah, o seu Sérgio entrou em cirurgia de emergência hoje cedo e não pode atender! Consegue adiantar R$ 190 no Pix do rapaz do guincho (Jhonatan S. Pires)? Amanhã devolvo em dobro!',
          evidenceId: 'c7-ev-urgencia-cirurgia',
        },
      ],
      replyChoices: [
        {
          id: 'c7-reply-ligar-sergio',
          label: 'Em qual hospital o seu Sérgio está? Vou ligar para ele antes de enviar qualquer CPF.',
          responseSender: 'Henrique Bastos',
          responseText: 'Não dá para ligar agora, Cleide! O celular dele fica desligado e o guincho vai cancelar se o Pix para Jhonatan S. Pires não cair em 10 minutos!',
          evidenceId: 'c7-ev-urgencia-cirurgia',
        },
      ],
    },
    {
      id: 'chat-cleide-c7',
      characterId: 'tia-cleide',
      contactName: 'Tia Cleide',
      contactSubtitle: 'Online · Família',
      avatarInitials: 'TC',
      avatarColor: '#9A3412',
      messages: [
        {
          id: 'c7-mc1',
          sender: 'Tia Cleide',
          timestamp: '20:25',
          text: '{player}, olha essas mensagens do Henrique! Ele foi tão prestativo duas semanas inteiras que fico até sem jeito de recusar... Mas essa pressa e o Pix para outro nome me deram um frio na barriga.',
        },
      ],
    },
  ],
  phoneNotificationsData: [
    {
      id: 'c7-notif-bazar',
      appLabel: 'ZapVer · Grupo Bazar',
      tone: 'alert',
      title: 'Henrique Bastos pediu Admin + planilha de CPFs + Pix R$ 190',
      body: 'Alega que Sérgio Antunes entrou em cirurgia hoje cedo e pede envio imediato.',
      timestamp: '20:20',
      senderMeta: '+55 11 98412-0039 · Chip pré-pago há 19 dias',
      evidenceId: 'c7-ev-escalada-confianca',
      targetChatId: 'chat-henrique-c7',
      inspectTool: { tool: 'identity', query: '+55 11 98412-0039' },
    },
  ],
  emailData: [
    {
      id: 'c7-em1',
      characterId: 'sergio-antunes',
      fromName: 'Sérgio Antunes · Bazar Vila Nova',
      fromAddress: 'presidencia@bazarvilanova.example',
      toAddress: 'cleide.coordenacao@caixa.example',
      replyTo: 'presidencia@bazarvilanova.example',
      returnPath: 'presidencia@bazarvilanova.example',
      spfStatus: 'PASS',
      dkimStatus: 'PASS',
      subject: 'Escala final de barracas — Sábado 09h',
      timestamp: 'Hoje, 18:10',
      preview: 'Boa noite, Cleide! Segue o mapa das barracas revisado aqui de casa.',
      paragraphs: [
        'Boa noite, Cleide e diretoria!',
        'Revisei agora pouco aqui de casa o mapa das 18 barracas para este sábado. Vou passar amanhã às 10h na sede com minha esposa para tomar um café e conferir as caixas de som.',
        'Lembrando que nenhuma alteração de acesso ao grupo ou contratação de frete deve ser feita sem passarmos juntos por telefone.',
      ],
      headerEvidenceId: 'c7-ev-email-sergio',
    },
  ],
  socialData: [
    {
      id: 'social-henrique-c7',
      characterId: 'henrique-bastos',
      displayName: 'Henrique Bastos',
      handle: '@henrique.bastos.vilanova',
      verifiedBadge: false,
      bio: 'Morador da Vila Nova · Eventos comunitários e apoio logístico.',
      accountCreated: 'Criada há 21 dias',
      followers: '14',
      following: '82',
      location: 'Veridia, Cascadia',
      websiteUrl: '',
      avatarInitials: 'HB',
      headerEvidenceId: 'c7-ev-perfil-social-vazio',
      posts: [
        {
          id: 'c7-sp1',
          timestamp: 'Ontem',
          caption: 'Pronto para mais uma semana produtiva ajudando a vizinhança!',
          image: '#illo:office_workspace',
          likes: 2,
          commentsCount: 0,
          comments: [],
        },
      ],
    },
  ],
  recordsData: [
    {
      id: 'c7-rec1',
      category: 'politica_oficial',
      title: 'Estatuto de Segurança — Bazar Vila Nova (Res. BVN-04/2025)',
      subtitle: 'Diretoria e Tesouraria Comunitária',
      date: 'Vigente desde Jan/2025',
      referenceCode: 'BVN-04-2025',
      statusLabel: 'Regra Oficial',
      details:
        'Proibido compartilhar planilhas com CPF/RG de feirantes via aplicativos de mensagem. Promoção a administrador de grupo e reembolsos exigem dupla verificação por ligação direta com o presidente Sérgio Antunes.',
      evidenceId: 'c7-ev-regra-conselho',
    },
    {
      id: 'c7-rec2',
      category: 'pedido',
      title: 'Consulta de Voluntário — +55 11 98412-0039',
      subtitle: 'Registro Local de Membros',
      date: 'Hoje, 20:26',
      referenceCode: 'LINE-AGE-19D',
      statusLabel: 'Sem Cadastro',
      details:
        'Telefone pré-pago ativado há 19 dias. Nome "Henrique Bastos" não aparece em nenhuma ficha presencial assinada nem no cadastro de moradores da associação.',
      evidenceId: 'c7-ev-numero-sem-historico',
    },
  ],
  verdictOptions: [
    {
      id: 'c7-v-fraud',
      category: 'fraud',
      label: 'Golpe de Engenharia Social',
      description: 'O contato usou gentileza gradual para ganhar confiança e agora inventa emergência para roubar dados e dinheiro.',
    },
    {
      id: 'c7-v-legit',
      category: 'legitimate',
      label: 'Pedido Real de Voluntário',
      description: 'É apenas um colaborador esforçado passando por um apuro real na estrada.',
    },
    {
      id: 'c7-v-inc',
      category: 'inconclusive',
      label: 'Inconclusivo Sem Ligação',
      description: 'Não há elementos suficientes para dizer se a história é falsa ou verdadeira.',
    },
  ],
  expectedVerdict: 'fraud',
  reasoningOptions: [
    {
      id: 'c7-r-1',
      label: 'A educação ao longo de 12 dias prova que o voluntário é confiável e só esqueceu de se cadastrar.',
      isBestSynthesis: false,
    },
    {
      id: 'c7-r-2',
      label: 'A gentileza inicial foi usada como aquecimento: o e-mail autêntico de Sérgio desmente a cirurgia, o chip é recente e a regra interna veta CPFs e Pix a terceiros.',
      isBestSynthesis: true,
    },
    {
      id: 'c7-r-3',
      label: 'O valor de R$ 190 é baixo demais para configurar tentativa séria de fraude comunitária.',
      isBestSynthesis: false,
    },
  ],
  progressiveHints: {
    targetApp: 'messages',
    level1:
      'Compare a simpatia dos últimos dias no ZapVer com a virada súbita de emergência: o pedido envolve cargo de admin, planilha de CPFs e desculpa de que seu Sérgio está em cirurgia.',
    level2:
      'Abra a CaixaPostal para checar se há recado recente do seu Sérgio hoje, verifique o número +55 11 98412-0039 na aba Identidade e confira as normas do bazar no ConsultaLocal.',
    level3:
      'Se o e-mail autenticado do presidente mostra outra agenda, o chip pré-pago tem 19 dias e o estatuto proíbe repassar CPFs pelo chat, para que serviram os 12 dias de gentileza?',
  },
  aftermath: {
    correctTitle: 'Dados dos feirantes protegidos a tempo',
    correctNarrative:
      'Tia Cleide recusou enviar a planilha, não cedeu a administração do grupo e ligou diretamente para Sérgio Antunes — que atendeu de casa tranquilamente. O chip recém-criado foi removido antes de aplicar o golpe nos demais vizinhos.',
    incorrectTitle: 'Grupo sequestrado e dados expostos',
    incorrectNarrative:
      'Ao confiar apenas no tom educado das últimas semanas, o grupo acabou entregue a um perfil recém-criado. Horas depois, o invasor usou a lista de CPFs e a conta de administrador para disparar falsas taxas aos expositores.',
    keyTakeaways: [
      'Engenheiros sociais frequentemente cultivam simpatia por dias ou semanas antes da abordagem financeira.',
      'Emergências médicas ou de transporte envolvendo terceiros exigem checagem fora do chat citado.',
      'Nunca compartilhe listas de documentos ou cargos de administração sob pressão de relógio.',
    ],
  },
};
