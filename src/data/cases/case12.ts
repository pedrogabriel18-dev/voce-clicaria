import type { CaseDefinition } from '../../types/game';

export const case12: CaseDefinition = {
  id: 'case-12-sinal-cruzado',
  number: 12,
  title: 'Sinal Cruzado',
  subtitle: 'Mudança de sala e pedido de lista de RGs para torneio escolar com pistas mistas e contraditórias',
  categoryLabel: 'Sinais Contraditórios',
  difficulty: 'Avançado',
  briefing:
    'O professor Caio Linhares organiza a viagem de 14 alunos para a Etapa Regional de Robótica neste sábado. Hoje recebeu um e-mail do "Instituto Evento Técnico" avisando troca de local e pedindo upload de uma planilha com nome completo e RG de cada estudante até amanhã. Há detalhes internos que batem com o edital, mas também alertas sérios — e a coordenadora geral está sem sinal até amanhã.',
  protagonistNote:
    'Cuidado dobrado aqui. Diferente de um golpe óbvio, há elementos legítimos reais que batem com o edital guardado no computador do professor. Mas mandar RG de adolescentes num domínio de 18 dias sem a coordenadora confirmar seria irresponsável — e cancelar o ônibus sem checar também prejudicaria a turma.',
  callerQuote:
    '{player}, metade das pistas diz que esse aviso é legítimo — até o nome da nossa viação de ônibus bate! Mas a outra metade assusta: domínio de 18 dias, nada na página oficial da feira e a coordenadora Renata está viajando sem sinal. Eu cravo golpe, mando os RGs ou seguro tudo?',
  callerCharacterId: 'prof-caio',
  apps: ['email', 'messages', 'social', 'browser', 'files'],
  defaultApp: 'email',
  structuredBriefing: {
    situation:
      'O professor Caio Linhares recebeu um e-mail anunciando mudança de local no torneio regional de robótica e pedindo planilha com nome completo e RG de 14 alunos até amanhã.',
    context:
      'O texto acerta detalhes internos do edital salvo pela escola, mas traz sinais técnicos ambíguos e a coordenadora geral está sem sinal até amanhã.',
    goal:
      'Comparar o edital local com os cabeçalhos do e-mail, a idade do domínio, o feed oficial do torneio e a disponibilidade da coordenação.',
    startingPoint:
      'Comece na CaixaPostal analisando o pedido de RGs e os detalhes internos citados no e-mail.',
  },
  objectives: [
    {
      id: 'c12-obj-edital',
      title: 'Conferir o edital oficial salvo nos Arquivos Locais',
      description: 'Compare os detalhes internos do torneio e da logística de ônibus com o e-mail recebido.',
      targetApp: 'files',
      rule: { type: 'file_read', fileId: 'c12-file-edital' },
    },
    {
      id: 'c12-obj-dominio',
      title: 'Verificar o domínio e a autenticação do remetente',
      description: 'Consulte institutoevento-tecnico.example nas Ferramentas de Domínio e cheque SPF/DKIM.',
      targetToolTab: 'domain',
      targetPhoneApp: 'browser',
      rule: { type: 'domain_checked', domain: 'institutoevento-tecnico.example' },
    },
    {
      id: 'c12-obj-canais',
      title: 'Checar avisos na ConectaBR e disponibilidade no ZapVer',
      description: 'Verifique se há comunicado público na página do evento e tente contato com a coordenadora Renata pelo celular.',
      targetApp: 'messages',
      targetPhoneApp: 'messages',
      targetChatId: 'chat-renata-c12',
      rule: { type: 'evidence_inspected', evidenceId: 'c12-ev-renata-incomunicavel' },
    },
    {
      id: 'c12-obj-opt-social',
      title: 'Confirmar se o canal social oficial divulgou troca de local',
      description: 'Inspecione as postagens recentes da página oficial na ConectaBR.',
      optional: true,
      targetApp: 'social',
      targetPhoneApp: 'social',
      targetSocialProfileId: 'social-feira-c12',
      rule: { type: 'evidence_inspected', evidenceId: 'c12-ev-social-sem-aviso' },
    },
    {
      id: 'c12-obj-opt-cc',
      title: 'Executar um Cruzamento entre pistas favoráveis e alertas',
      description: 'Avalie o equilíbrio das evidências contraditórias no Painel de Cruzamento.',
      optional: true,
      targetToolTab: 'crosscheck',
      rule: { type: 'crosscheck_count', count: 1 },
    },
  ],
  characters: [
    {
      id: 'prof-caio',
      name: 'Prof. Caio Linhares',
      role: 'Solicitante · Orientador de Robótica Escolar',
      personality: 'Cuidadoso com os alunos; prefere parar para confirmar do que arriscar dados pessoais ou perder o torneio.',
      avatarInitials: 'CL',
      avatarColor: '#312E81',
      phoneNumber: '+55 11 97320-1180',
    },
    {
      id: 'mateus-r',
      name: 'Mateus Ribeiro',
      role: 'Aluno Monitor da Equipe',
      personality: 'Empolgado com o torneio, mas ansioso com os boatos nos grupos de estudantes.',
      avatarInitials: 'MR',
      avatarColor: '#0284C7',
      phoneNumber: '+55 11 96811-4405',
      handle: '@mateus.robo',
    },
    {
      id: 'renata-lima',
      name: 'Renata Lima',
      role: 'Coordenadora Geral da Feira Estadual',
      personality: 'Organizadora oficial, atualmente em deslocamento rural sem sinal de celular.',
      avatarInitials: 'RL',
      avatarColor: '#4338CA',
      phoneNumber: '+55 11 98109-4402',
      phoneVerificationNote: 'Último sinal de rede registrado ontem às 21h00 durante deslocamento para escolas rurais. Retorno previsto às 08h.',
      phoneEvidenceId: 'c12-ev-renata-incomunicavel',
    },
  ],
  evidences: [
    {
      id: 'c12-ev-email-formulario',
      title: 'E-mail pede envio de RGs dos alunos sem cobrança financeira',
      summary: 'Mensagem solicita planilha com nome e RG até amanhã para portaria do novo bloco, sem pedir Pix.',
      detailedObservation:
        'Não há cobrança de taxa nem pedido de senha bancária, mas o formulário pede documentos pessoais (RG e data de nascimento) de menores de idade — dados sensíveis que exigem cautela máxima.',
      sourceApp: 'email',
      sourceLabel: 'CaixaPostal · Credenciamento Evento',
      category: 'behavior',
      relevance: 'critical',
      rawMetadata: [
        { label: 'Dados Solicitados', value: 'Nome completo + RG dos 14 alunos' },
        { label: 'Cobrança Financeira', value: 'Nenhuma' },
      ],
      reportExplanation:
        'Mesmo sem envolver dinheiro, enviar documentos de alunos por link externo não confirmado oferece risco de vazamento.',
    },
    {
      id: 'c12-ev-spf-pass-dkim-none',
      title: 'Autenticação mista no e-mail (SPF PASS / DKIM NONE)',
      summary: 'Servidor autorizado pelo domínio recém-criado, porém sem assinatura DKIM configurada.',
      detailedObservation:
        'Eventos regionais montados às pressas às vezes esquecem de configurar DKIM, mas golpistas também sobem servidores novos com SPF próprio em minutos.',
      sourceApp: 'email',
      sourceLabel: 'CaixaPostal · Cabeçalho Técnico',
      category: 'metadata',
      relevance: 'supporting',
      inspectTarget: {
        tool: 'identity',
        query: 'credenciamento@institutoevento-tecnico.example',
      },
      rawMetadata: [
        { label: 'SPF', value: 'PASS' },
        { label: 'DKIM', value: 'NONE' },
      ],
      reportExplanation:
        'O cabeçalho técnico fica exatamente no meio-termo — não prova legitimidade nem comprova falsificação isoladamente.',
    },
    {
      id: 'c12-ev-dominio-18-dias',
      title: 'Domínio institutoevento-tecnico.example registrado há apenas 18 dias',
      summary: 'Site simples com SSL básico e sem menção em anos anteriores do torneio.',
      detailedObservation:
        'Diferente do portal principal da secretaria estadual, `institutoevento-tecnico.example` nasceu há 18 dias com layout enxuto apenas exibindo um formulário de credenciamento.',
      sourceApp: 'browser',
      sourceLabel: 'NavegaBR · Portal do Evento',
      category: 'domain',
      relevance: 'critical',
      inspectTarget: {
        tool: 'domain',
        query: 'institutoevento-tecnico.example',
      },
      rawMetadata: [
        { label: 'Domínio', value: 'institutoevento-tecnico.example' },
        { label: 'Idade', value: '18 dias (SSL básico)' },
      ],
      reportExplanation:
        'Um domínio de 18 dias é sinal de alerta importante, embora organizações temporárias de feira às vezes registrem hotsites novos.',
    },
    {
      id: 'c12-ev-edital-local',
      title: 'Edital salvo mês passado confirma nome do instituto e empresa de ônibus',
      summary: 'Arquivo edital_torneio_robotica.md salvo da secretaria cita "Instituto Evento Técnico" e "Viação Serra Verde".',
      detailedObservation:
        'No arquivo local salvo há 32 dias, o instituto realmente figura como parceiro logístico local e a "Viação Serra Verde" é a transportadora oficial contratada — detalhes reais difíceis de adivinhar por um spam aleatório.',
      sourceApp: 'files',
      sourceLabel: 'Arquivos Locais · Edital Anterior',
      category: 'context',
      relevance: 'critical',
      rawMetadata: [
        { label: 'Arquivo Local', value: 'edital_torneio_robotica.md' },
        { label: 'Parceiro Citado', value: 'Instituto Evento Técnico' },
        { label: 'Transportadora', value: 'Viação Serra Verde' },
      ],
      reportExplanation:
        'Há informações internas consistentes com o edital real, impedindo descartar o aviso sumariamente como golpe genérico.',
    },
    {
      id: 'c12-ev-social-sem-aviso',
      title: 'Página oficial da Feira no ConectaBR não publicou troca de sala',
      summary: 'Última postagem oficial mantém o ginásio antigo, gerando dúvida entre outros participantes.',
      detailedObservation:
        'Comentários de professores e alunos no perfil oficial da Feira perguntam sobre o boato de mudança de bloco, mas não há nenhuma resposta oficial publicada.',
      sourceApp: 'social',
      sourceLabel: 'ConectaBR · Feira Estadual',
      category: 'context',
      relevance: 'supporting',
      rawMetadata: [
        { label: 'Último Post Oficial', value: 'Ginásio B (inalterado)' },
      ],
      reportExplanation:
        'A falta de comunicado no canal público principal mantém a mudança sem confirmação oficial.',
    },
    {
      id: 'c12-ev-renata-incomunicavel',
      title: 'Coordenadora geral em trânsito rural sem sinal até amanhã',
      summary: 'Renata Lima avisou ontem no ZapVer que estaria incomunicável até sexta às 08h.',
      detailedObservation:
        'Como a coordenadora está na estrada sem rede e a escola ainda não obteve retorno da secretaria estadual, falta a única fonte capaz de confirmar ou negar o novo hotsite.',
      sourceApp: 'messages',
      sourceLabel: 'ZapVer · Renata e Mateus',
      category: 'context',
      relevance: 'critical',
      rawMetadata: [
        { label: 'Status da Coordenadora', value: 'Sem sinal até amanhã 08h' },
      ],
      reportExplanation:
        'Sem resposta do contato humano oficial, qualquer decisão definitiva agora seria chute precipitado.',
    },
  ],
  domainRecords: [
    {
      domain: 'institutoevento-tecnico.example',
      registeredDaysAgo: 18,
      createdAtLabel: 'Registrado há 18 dias',
      registrar: 'Registro.br Simulado',
      registrantName: 'Comissão Organizadora Regional (PF)',
      sslStatus: 'valid_basic',
      sslNote: 'Certificado DV básico emitido há 18 dias em nome de pessoa física da comissão.',
      riskNotes: [
        'Domínio recente (18 dias), sem validação jurídica institucional.',
        'Hospeda formulário externo solicitando número de RG de estudantes.',
      ],
      trustNotes: [
        'Nome e cidade coincidem exatamente com o parceiro citado no edital salvo há 32 dias.',
      ],
      linkedEvidenceId: 'c12-ev-dominio-18-dias',
    },
  ],
  identityRecords: [
    {
      query: 'credenciamento@institutoevento-tecnico.example',
      normalizedKey: 'credenciamento@institutoevento-tecnico.example',
      entityName: 'Credenciamento Instituto Evento Técnico',
      kind: 'email_header',
      status: 'unregistered',
      summary: 'SPF aprovado para o domínio novo, porém sem DKIM e fora do domínio governamental principal.',
      details: [
        { label: 'SPF', value: 'PASS' },
        { label: 'DKIM', value: 'NONE' },
        { label: 'Domínio Principal Oficial', value: 'feiraestadual.edu.example (ausente)' },
      ],
      linkedEvidenceId: 'c12-ev-spf-pass-dkim-none',
    },
  ],
  crossCheckRules: [
    {
      id: 'c12-cc-edital-vs-dominio',
      evidenceA: 'c12-ev-edital-local',
      evidenceB: 'c12-ev-dominio-18-dias',
      title: 'Detalhes Internos Reais vs Domínio Recém-Criado',
      resultType: 'neutral',
      explanation:
        'O e-mail acerta o nome do parceiro e da viação presentes no edital antigo, mas usa um domínio de 18 dias pedindo RGs — cenário clássico que exige confirmação telefônica.',
      bonusPoints: 30,
    },
    {
      id: 'c12-cc-social-vs-renata',
      evidenceA: 'c12-ev-social-sem-aviso',
      evidenceB: 'c12-ev-renata-incomunicavel',
      title: 'Ausência de Canal Oficial Disponível Agora',
      resultType: 'neutral',
      explanation:
        'Nem o ConectaBR oficial confirmou a mudança nem Renata está acessível ainda — portanto é imprudente cravar certeza para qualquer um dos lados.',
      bonusPoints: 25,
    },
  ],
  filesData: [
    {
      id: 'c12-file-edital',
      filename: 'edital_torneio_robotica.md',
      folder: 'Documentos',
      extension: 'md',
      sizeLabel: '3.1 KB',
      modifiedLabel: 'Há 32 dias',
      preview: 'Edital oficial salvo da Secretaria de Educação sobre a Etapa Regional.',
      evidenceId: 'c12-ev-edital-local',
      inspectLabel: 'Examinar parceiros e transporte listados no edital salvo',
      content: `# ETAPA REGIONAL DE ROBÓTICA ESCOLAR — EDITAL OFICIAL

**Realização:** Secretaria Estadual · Feira de Robótica
**Apoio Logístico Local:** Instituto Evento Técnico (recepção das equipes)
**Local Previsto:** Ginásio Poliesportivo B (sujeito a realocação por manutenção)
**Transporte Credenciado:** Viação Serra Verde (Fretamento Escolar)

Obs.: Listagens de alunos devem ser enviadas somente após confirmação da coordenação.`,
    },
  ],
  emailData: [
    {
      id: 'c12-em1',
      characterId: 'renata-lima',
      fromName: 'Credenciamento · Instituto Evento Técnico',
      fromAddress: 'credenciamento@institutoevento-tecnico.example',
      toAddress: 'caio.robotica@caixa.example',
      replyTo: 'credenciamento@institutoevento-tecnico.example',
      returnPath: 'credenciamento@institutoevento-tecnico.example',
      spfStatus: 'PASS',
      dkimStatus: 'NONE',
      subject: 'Realocação de sala no sábado + lista de RGs (Viação Serra Verde)',
      timestamp: 'Hoje, 16:40',
      preview: 'Equipes da Viação Serra Verde serão recebidas no Bloco C.',
      paragraphs: [
        'Prezado Prof. Caio, devido a reparo elétrico no Ginásio B, as equipes que chegam pela Viação Serra Verde entrarão pelo Bloco C neste sábado.',
        'Para agilizar a catraca da portaria, suba a lista com nome completo e número do RG dos 14 estudantes no link abaixo até amanhã às 10h.',
      ],
      ctaButton: {
        label: 'Enviar Lista de RGs — Bloco C',
        targetUrl: 'https://institutoevento-tecnico.example/credenciamento',
      },
      headerEvidenceId: 'c12-ev-spf-pass-dkim-none',
      bodyEvidenceIds: [
        { matchText: 'número do RG dos 14 estudantes', evidenceId: 'c12-ev-email-formulario' },
      ],
    },
  ],
  browserData: {
    initialUrl: 'https://institutoevento-tecnico.example/credenciamento',
    bookmarks: [
      { label: 'Portal do Formulário', url: 'https://institutoevento-tecnico.example/credenciamento' },
      { label: 'AchaTudo', url: 'https://achatudo.example' },
    ],
    searchIndex: [
      {
        id: 'c12-s1',
        title: 'Instituto Evento Técnico · Credenciamento Regional',
        url: 'https://institutoevento-tecnico.example/credenciamento',
        displayUrl: 'institutoevento-tecnico.example',
        snippet: 'Formulário auxiliar de acesso para equipes de robótica escolar.',
        keywords: ['instituto', 'evento tecnico', 'robotica', 'credenciamento', 'bloco c'],
      },
    ],
    pages: [
      {
        url: 'https://institutoevento-tecnico.example/credenciamento',
        title: 'Credenciamento Auxiliar · Bloco C — Instituto Evento Técnico',
        siteName: 'Instituto Evento Técnico',
        kind: 'portal',
        layoutVariant: 'indie_modest',
        isSecureBadge: true,
        themeAccent: '#0284C7',
        navLinks: ['Credenciamento', 'Local'],
        heroTitle: 'Credenciamento Rápido · Entrada Bloco C',
        heroSubtitle: 'Recepção de ônibus da Viação Serra Verde e listagem de portaria.',
        heroImage: '#illo:robotics_flyer',
        heroEvidenceId: 'c12-ev-dominio-18-dias',
        sections: [
          {
            id: 'c12-p1-s1',
            heading: 'Formulário solicitado',
            body: 'Informe nome da escola, responsável técnico e planilha com nome completo e número de RG de cada estudante participante.',
          },
        ],
        footerLegal: {
          companyName: 'Comissão Auxiliar · Instituto Evento Técnico',
          cnpj: 'Organização Temporária de Evento',
          address: 'Campus Tecnológico — Bloco C',
        },
      },
    ],
  },
  socialData: [
    {
      id: 'social-feira-c12',
      characterId: 'ch-sertao-maker',
      displayName: 'Feira Estadual de Robótica',
      handle: '@feira_robotica_oficial',
      verifiedBadge: true,
      bio: 'Perfil oficial da Etapa Regional e Estadual de Robótica Escolar.',
      accountCreated: 'Criada em Ago/2020',
      followers: '14,8 mil',
      following: '42',
      location: 'Capital & Interior',
      websiteUrl: '',
      avatarInitials: 'FR',
      posts: [
        {
          id: 'c12-sp1',
          timestamp: 'Há 4 dias',
          caption:
            'Tudo pronto para receber nossas equipes neste sábado no Ginásio Poliesportivo B! Bom preparo final a todos os professores!',
          image: '#illo:robotics_flyer',
          likes: 312,
          commentsCount: 2,
          evidenceId: 'c12-ev-social-sem-aviso',
          comments: [
            {
              id: 'c12-cm1',
              characterId: 'mateus-r',
              author: 'Mateus Ribeiro',
              handle: '@mateus.robo',
              text: 'Oi pessoal! Recebemos e-mail falando que mudou para o Bloco C... procede ou é boato?',
            },
            {
              id: 'c12-cm2',
              characterId: 'prof-caio',
              author: 'Escola Parque Sul',
              handle: '@parquesul.lab',
              text: 'Também estamos aguardando confirmação oficial por aqui antes de mandar documentos.',
            },
          ],
        },
      ],
    },
  ],
  messagesData: [
    {
      id: 'chat-mateus-c12',
      characterId: 'mateus-r',
      contactName: 'Mateus Ribeiro (Aluno Monitor)',
      contactSubtitle: 'Equipe Robótica',
      avatarInitials: 'MR',
      avatarColor: '#0284C7',
      unread: true,
      messages: [
        {
          id: 'c12-m1',
          sender: 'Mateus Ribeiro',
          timestamp: '17:10',
          text: 'Prof. Caio! A turma está perguntando se a gente manda logo os RGs nesse link novo para não perder a vaga no sábado ou se é golpe e temos que cancelar tudo!',
        },
      ],
    },
    {
      id: 'chat-renata-c12',
      characterId: 'renata-lima',
      contactName: 'Renata Lima (Coordenadora Geral)',
      contactSubtitle: 'Visto por último ontem',
      avatarInitials: 'RL',
      avatarColor: '#4338CA',
      messages: [
        {
          id: 'c12-mr1',
          sender: 'Renata Lima',
          timestamp: 'Ontem, 21:00',
          text: 'Caio, amanhã cedo pego estrada para visitar duas escolas rurais e fico sem sinal de celular o dia inteiro. Só volto a responder sexta às 08h!',
          evidenceId: 'c12-ev-renata-incomunicavel',
        },
      ],
      replyChoices: [
        {
          id: 'c12-reply-ping-renata',
          label: 'Tentar confirmar por mensagem se o Bloco C procede antes de mandar RGs',
          responseSender: 'Operadora · Aviso de Rede',
          responseText: 'Mensagem retida sem entrega imediata: aparelho de Renata Lima fora da área de cobertura desde ontem (21h00). Retorno previsto sexta às 08h.',
          deliveryStatus: 'offline_pending',
          evidenceId: 'c12-ev-renata-incomunicavel',
        },
      ],
    },
  ],
  phoneNotificationsData: [
    {
      id: 'c12-notif-mateus',
      appLabel: 'ZapVer · Equipe Robótica',
      tone: 'message',
      title: 'Mateus Ribeiro pergunta se envia a planilha de RGs hoje',
      body: 'Estudantes cobram posição sobre o formulário em institutoevento-tecnico.example.',
      timestamp: '17:10',
      targetChatId: 'chat-mateus-c12',
    },
    {
      id: 'c12-notif-social',
      appLabel: 'ConectaBR · @feira_robotica_oficial',
      tone: 'social',
      title: 'Última publicação oficial mantém Ginásio Poliesportivo B',
      body: 'Sem atualização publicada sobre Bloco C; outros professores aguardam confirmação.',
      timestamp: '17:02',
      evidenceId: 'c12-ev-social-sem-aviso',
      targetSocialProfileId: 'social-feira-c12',
    },
  ],
  verdictOptions: [
    {
      id: 'c12-v-fraud',
      category: 'fraud',
      label: 'Golpe Confirmado — Cancelar Envio e Viagem',
      description: 'O domínio de 18 dias prova definitivamente que o evento mudou para uma armadilha.',
    },
    {
      id: 'c12-v-legit',
      category: 'legitimate',
      label: 'Aviso Confirmado — Subir RGs Agora',
      description: 'Como o nome do instituto e do ônibus batem com o edital, é seguro enviar os RGs já.',
    },
    {
      id: 'c12-v-inc',
      category: 'inconclusive',
      label: 'Inconclusivo — Reter RGs e Confirmar Amanhã',
      description: 'Há sinais reais que batem com o edital, mas o domínio novo sem confirmação oficial impede enviar documentos sensíveis hoje.',
    },
  ],
  expectedVerdict: 'inconclusive',
  reasoningOptions: [
    {
      id: 'c12-r-1',
      label: 'Como não pedem Pix e citam a Viação Serra Verde, devemos subir os RGs dos alunos imediatamente.',
      isBestSynthesis: false,
    },
    {
      id: 'c12-r-2',
      label: 'Os sinais estão divididos: o edital local cita o mesmo instituto e viação, mas o domínio de 18 dias sem DKIM nem aviso oficial exige reter os RGs até Renata confirmar pessoalmente às 08h.',
      isBestSynthesis: true,
    },
    {
      id: 'c12-r-3',
      label: 'Qualquer domínio com menos de 30 dias prova fraude absoluta, então devemos desistir do torneio.',
      isBestSynthesis: false,
    },
  ],
  progressiveHints: {
    targetApp: 'files',
    level1:
      'Leia o edital salvo nos Arquivos Locais e compare com o e-mail: repare que alguns detalhes internos batem de verdade — mas o remetente pede RGs de 14 alunos até amanhã.',
    level2:
      'Verifique institutoevento-tecnico.example na aba Domínio, veja se a ConectaBR oficial anunciou mudança de bloco e confira no ZapVer se a coordenadora Renata responde hoje.',
    level3:
      'Quando pistas legítimas e sinais técnicos arriscados se cruzam sem que a única coordenadora possa confirmar até 08h, é seguro enviar RGs ou cravar fraude sem checar por voz?',
  },
  aftermath: {
    correctTitle: 'Prudência preservou os dados e manteve a viagem de pé',
    correctNarrative:
      'Prof. Caio respondeu com transparência à equipe: não enviou nenhum RG naquele momento e aguardou a ligação de Renata às 08h da manhã seguinte. Com a confirmação direta por voz, os documentos foram entregues presencialmente na portaria segura.',
    incorrectTitle: 'Decisão precipitada sem confirmação oficial',
    incorrectNarrative:
      'Sem aguardar a checagem fora da banda, o professor agiu no escuro — arriscando expor os documentos de 14 estudantes em um portal de 18 dias ou cancelando a participação da equipe sem necessidade.',
    keyTakeaways: [
      'Quando evidências concretas apontam para os dois lados, a conduta técnica correta é reconhecer a insuficiência e não arriscar dados sensíveis.',
      'Detalhes internos corretos reduzem a chance de spam aleatório, mas ainda podem resultar de vazamento ou desorganização temporária.',
      'Reter documentos pessoais até confirmação direta com o responsável protege os envolvidos sem precipitar alarme falso.',
    ],
  },
};
