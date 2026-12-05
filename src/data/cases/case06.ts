import type { CaseDefinition } from '../../types/game';

export const case06: CaseDefinition = {
  id: 'case-06-arquivo-inconclusivo',
  number: 6,
  title: 'Chamado Silencioso',
  subtitle: 'Caso Bônus · Uma troca de administradora sem link malicioso, mas sem confirmação oficial',
  categoryLabel: 'Evidências Insuficientes',
  difficulty: 'Avançado',
  isBonus: true,
  briefing:
    'Tio Nelson recebeu uma mensagem de um número novo dizendo ser da administradora do condomínio pedindo para conferir o boleto impresso no escaninho ou ligar na portaria. Não há link fraudulento nem Pix imediato — mas também não há registro no portal oficial. Avalie com rigor até onde as evidências permitem concluir.',
  protagonistNote:
    'Esse caso me testa de outro jeito. Não há link malicioso, não há Pix, mas também não há prova de que esse número é do condomínio. Às vezes a resposta mais honesta — e segura — é admitir que falta confirmação.',
  callerQuote:
    '{player}, dessa vez não tem link nenhum nem Pix! Esse número novo mandou só um texto dizendo que mudaram o sistema do condomínio e que o boleto vai pro escaninho. Isso é golpe ou é verdade?',
  callerCharacterId: 'nelson',
  apps: ['messages', 'records', 'email'],
  defaultApp: 'messages',
  structuredBriefing: {
    situation:
      'Tio Nelson recebeu um SMS/mensagem de um número desconhecido comunicando troca no sistema do condomínio e orientando conferir o boleto físico no escaninho.',
    context:
      'A mensagem não traz links nem pedidos de Pix, mas também não veio acompanhada de comunicado prévio nos canais habituais do prédio.',
    goal:
      'Cruzar o número de telefone com a lista oficial do condomínio e atas recentes para avaliar o limite exato do que é possível confirmar.',
    startingPoint:
      'Comece no ZapVer examinando o teor exato da mensagem e anote o número remetente.',
  },
  objectives: [
    {
      id: 'c6-obj-msg',
      title: 'Examinar o conteúdo e a ausência de pedidos na mensagem',
      description: 'Inspecione o texto enviado pelo número +55 11 90000-4120 no ZapVer.',
      targetApp: 'messages',
      targetPhoneApp: 'messages',
      targetChatId: 'chat-nelson-c6',
      rule: { type: 'evidence_inspected', evidenceId: 'c6-ev-sem-link-cobranca' },
    },
    {
      id: 'c6-obj-agenda',
      title: 'Conferir a lista oficial de contatos no ConsultaLocal',
      description: 'Veja se +55 11 90000-4120 consta nos registros cadastrados do Edifício Araucária.',
      targetApp: 'records',
      rule: { type: 'evidence_inspected', evidenceId: 'c6-ev-numero-nao-registrado' },
    },
    {
      id: 'c6-obj-ata',
      title: 'Verificar atas e circulares recentes na CaixaPostal',
      description: 'Cheque se existe algum comunicado oficial confirmando a troca de sistema ou número.',
      targetApp: 'email',
      rule: { type: 'evidence_inspected', evidenceId: 'c6-ev-sem-ata-email' },
    },
    {
      id: 'c6-obj-opt-id',
      title: 'Consultar o número na aba Identidade',
      description: 'Pesquise +55 11 90000-4120 para checar se há registros prévios vinculados à linha.',
      optional: true,
      targetToolTab: 'identity',
      rule: { type: 'identity_checked', query: '+55 11 90000-4120' },
    },
    {
      id: 'c6-obj-opt-contato',
      title: 'Inspecionar o contato desconhecido na agenda do celular',
      description: 'Abra Contatos no smartphone para conferir o registro de +55 11 90000-4120.',
      optional: true,
      targetPhoneApp: 'contacts',
      rule: { type: 'phone_contact_inspected', contactId: 'numero_novo' },
    },
    {
      id: 'c6-obj-opt-cc',
      title: 'Cruzar a ata antiga com o contato não cadastrado',
      description: 'Use a aba Cruzamento para sintetizar o alcance das evidências disponíveis.',
      optional: true,
      targetToolTab: 'crosscheck',
      rule: { type: 'crosscheck_count', count: 1 },
    },
  ],
  characters: [
    {
      id: 'nelson',
      name: 'Tio Nelson',
      role: 'Solicitante · Morador',
      personality: 'Agora aprendeu a desconfiar, mas quer resposta definitiva mesmo sem dados suficientes.',
      avatarInitials: 'TN',
      avatarColor: '#52525B',
      phoneNumber: '+55 11 98204-1120',
    },
    {
      id: 'numero_novo',
      name: 'Número Desconhecido (+55 11 90000-4120)',
      role: 'Suposta Administradora Horizonte',
      personality: 'Mensagem curta, sem link, sem cobrança direta, mas sem comprovação.',
      avatarInitials: 'AD',
      avatarColor: '#3F3F46',
      phoneNumber: '+55 11 90000-4120',
      phoneVerificationNote: 'Número ausente na agenda oficial do Edifício Araucária (+55 11 3000-1122). Sem queixas prévias, mas sem confirmação do síndico.',
      phoneEvidenceId: 'c6-ev-numero-nao-registrado',
      phoneInspectQuery: { tool: 'identity', query: '+55 11 90000-4120' },
    },
  ],
  evidences: [
    {
      id: 'c6-ev-sem-link-cobranca',
      title: 'Mensagem não contém link, boleto ou pedido de Pix',
      summary: 'O contato apenas informa suposta troca de sistema e orienta checar o escaninho físico ou a portaria.',
      detailedObservation:
        'Não há URL maliciosa, pedido de código SMS, anexo executável nem chave Pix. Porém, pode ser tanto um aviso real mal redigido quanto uma etapa inicial ("aquecimento") antes de um golpe futuro.',
      sourceApp: 'messages',
      sourceLabel: 'ZapVer · Número Desconhecido',
      category: 'behavior',
      relevance: 'critical',
      rawMetadata: [
        { label: 'Links / Anexos', value: 'Nenhum' },
        { label: 'Solicitação Financeira', value: 'Nenhuma nesta mensagem' },
      ],
      reportExplanation:
        'A ausência de link ou cobrança impede classificar automaticamente como golpe ativo, mas não comprova autenticidade.',
    },
    {
      id: 'c6-ev-numero-nao-registrado',
      title: 'Número não consta na agenda nem no cadastro oficial',
      summary: 'No ConsultaLocal, o telefone +55 11 90000-4120 não está vinculado à administradora atual.',
      detailedObservation:
        'A verificação local mostra o telefone fixo antigo da Administradora Atual, sem registro recente de troca ou novo celular corporativo.',
      sourceApp: 'records',
      sourceLabel: 'ConsultaLocal · Contatos do Condomínio',
      category: 'identity',
      relevance: 'critical',
      inspectTarget: {
        tool: 'identity',
        query: '+55 11 90000-4120',
      },
      rawMetadata: [
        { label: 'Telefone Analisado', value: '+55 11 90000-4120' },
        { label: 'Cadastro Oficial', value: 'Não encontrado na lista de prestadores' },
      ],
      reportExplanation:
        'Sem vínculo prévio registrado, não é possível validar que o número realmente representa o condomínio.',
    },
    {
      id: 'c6-ev-sem-ata-email',
      title: 'Nenhum comunicado oficial por e-mail até o momento',
      summary: 'A caixa de entrada não possui circular recente sobre mudança de administradora.',
      detailedObservation:
        'A última ata registrada foi há dois meses e mencionava apenas "estudo de orçamento para novo sistema", sem confirmar data nem novo número.',
      sourceApp: 'email',
      sourceLabel: 'CaixaPostal · Ata Condomínio',
      category: 'context',
      relevance: 'critical',
      rawMetadata: [
        { label: 'Última Circular', value: 'Há 62 dias ("em estudo")' },
        { label: 'Confirmação Atual', value: 'Ausente' },
      ],
      reportExplanation:
        'Existe contexto que torna a mudança plausível, mas falta confirmação formal — tornando qualquer certeza precipitada.',
    },
  ],
  domainRecords: [],
  identityRecords: [
    {
      query: '+55 11 90000-4120',
      normalizedKey: '5511900004120',
      entityName: 'Linha Móvel Sem Vínculo Confirmado',
      kind: 'phone',
      status: 'unregistered',
      summary: 'Número não consta nos registros oficiais do condomínio nem em listas de fraude conhecidas.',
      details: [
        { label: 'Número', value: '+55 11 90000-4120' },
        { label: 'Ocorrências Anteriores', value: 'Nenhuma registrada' },
        { label: 'Vínculo Condomínio', value: 'Não confirmado' },
      ],
      linkedEvidenceId: 'c6-ev-numero-nao-registrado',
    },
  ],
  crossCheckRules: [
    {
      id: 'c6-cc-ata-numero',
      evidenceA: 'c6-ev-sem-ata-email',
      evidenceB: 'c6-ev-numero-nao-registrado',
      title: 'Possibilidade Plausível, Mas Sem Confirmação',
      resultType: 'neutral',
      explanation:
        'A ata antiga cita que havia estudo de troca de sistema, mas o novo número não foi oficializado em nenhum canal — cenário clássico que exige confirmação fora da banda (síndico/portaria).',
      bonusPoints: 25,
    },
  ],
  messagesData: [
    {
      id: 'chat-nelson-c6',
      contactName: 'Tio Nelson',
      contactSubtitle: 'Online · Família',
      avatarInitials: 'TN',
      avatarColor: '#52525B',
      unread: true,
      messages: [
        {
          id: 'c6-m1',
          sender: 'Tio Nelson',
          timestamp: '17:05',
          text: '{player}, dessa vez não tem nenhum link nem Pix! Recebi só isso de um número desconhecido. Me diz logo: é golpe ou é legítimo?',
        },
        {
          id: 'c6-m2',
          sender: 'Tio Nelson',
          timestamp: '17:05',
          forwarded: true,
          text: '[+55 11 90000-4120]: "Boa tarde, Sr. Nelson. Informamos que o condomínio está migrando o sistema de cobrança. Não clique em links externos; confira seu boleto impresso no escaninho amanhã ou confirme diretamente com a portaria."',
          evidenceId: 'c6-ev-sem-link-cobranca',
        },
      ],
      replyChoices: [
        {
          id: 'c6-reply-portaria',
          label: 'Não pague nem responda ainda — pergunte amanhã direto ao síndico ou portaria.',
          responseSender: 'Tio Nelson',
          responseText: 'Faz sentido: não tem link malicioso, mas o número também não está salvo em lugar nenhum. Vou ligar para a portaria (+55 11 3000-1122) antes de concluir qualquer coisa.',
          evidenceId: 'c6-ev-sem-link-cobranca',
        },
      ],
    },
  ],
  phoneNotificationsData: [
    {
      id: 'c6-notif-sms',
      appLabel: 'SMS · +55 11 90000-4120',
      tone: 'sms',
      title: 'Aviso de migração administrativa — Edifício Araucária',
      body: 'Sem links ou cobrança direta; orienta conferir boleto impresso no escaninho ou portaria.',
      timestamp: '17:04',
      senderMeta: '+55 11 90000-4120 · Número não cadastrado na agenda',
      evidenceId: 'c6-ev-sem-link-cobranca',
      inspectTool: { tool: 'identity', query: '+55 11 90000-4120' },
    },
  ],
  emailData: [
    {
      id: 'email-ata-condominio',
      fromName: 'Síndico · Edifício Araucária',
      fromAddress: 'sindico@edificioaraucaria.example',
      toAddress: 'nelson@mesadigital.example',
      replyTo: 'sindico@edificioaraucaria.example',
      returnPath: 'sindico@edificioaraucaria.example',
      spfStatus: 'PASS',
      dkimStatus: 'PASS',
      subject: 'Resumo da Assembleia — Pautas administrativas (2 meses atrás)',
      timestamp: 'Há 62 dias',
      preview: 'Item 4: Comissão autorizada a avaliar eventual troca do sistema de boletos...',
      paragraphs: [
        'Prezados moradores,',
        'Segue o resumo da assembleia ordinária. No item 4, ficou aprovada a avaliação de um novo sistema administrativo para os próximos meses, cuja data e canal oficial seriam divulgados posteriormente.',
      ],
      headerEvidenceId: 'c6-ev-sem-ata-email',
    },
  ],
  recordsData: [
    {
      id: 'rec-condominio-c6',
      category: 'politica_oficial',
      title: 'Cadastro de Prestadores · Edifício Araucária',
      subtitle: 'Registro salvo pelo Tio Nelson',
      date: 'Atualizado há 6 meses',
      referenceCode: '+55 11 3000-1122',
      statusLabel: 'Telefone oficial antigo',
      details:
        'Telefone fixo cadastrado da administração atual: +55 11 3000-1122. O número +55 11 90000-4120 não aparece em nenhum registro salvo.',
      evidenceId: 'c6-ev-numero-nao-registrado',
    },
  ],
  verdictOptions: [
    {
      id: 'v-inconclusive',
      category: 'inconclusive',
      label: 'Inconclusivo (Confirmar em Canal Oficial)',
      description: 'Não há prova de fraude nem confirmação de autenticidade; orientar validação presencial ou com o síndico.',
    },
    {
      id: 'v-fraud',
      category: 'fraud',
      label: 'Fraude Confirmada',
      description: 'Declarar com certeza que o número é criminoso.',
    },
    {
      id: 'v-legit',
      category: 'legitimate',
      label: 'Totalmente Confiável',
      description: 'Confirmar que a administradora mudou sem verificar com o síndico.',
    },
  ],
  expectedVerdict: 'inconclusive',
  reasoningOptions: [
    {
      id: 'r-honest-unknown',
      label: 'Sem link/cobrança maliciosa, mas também sem registro do número ou circular confirmando a troca: exige confirmação direta.',
      isBestSynthesis: true,
    },
    {
      id: 'r-assume-scam',
      label: 'Número desconhecido é sempre golpe confirmado, mesmo sem pedir nada.',
      isBestSynthesis: false,
    },
    {
      id: 'r-assume-ok',
      label: 'Se falou para olhar o escaninho físico e não mandou link, então é 100% seguro sem checar.',
      isBestSynthesis: false,
    },
  ],
  progressiveHints: {
    targetApp: 'messages',
    level1:
      'Leia a mensagem completa no ZapVer com calma: o número pede algum clique, Pix ou dado sensível? Depois compare com o que consta no ConsultaLocal e na CaixaPostal.',
    level2:
      'Consulte +55 11 90000-4120 na aba Identidade (ou nos Contatos do celular) e veja se a assembleia antiga da CaixaPostal confirma esse novo contato.',
    level3:
      'Sem link malicioso nem cobrança, mas também sem registro oficial do telefone no prédio: você tem prova concreta para cravar golpe ou para jurar que é seguro?',
  },
  aftermath: {
    correctTitle: 'Rigor investigativo exemplar!',
    correctNarrative:
      'Em vez de chutar, você orientou Tio Nelson a perguntar diretamente ao síndico e à portaria. Descobriram que o síndico realmente testou um número temporário — e agradeceram o alerta, passando a usar só o e-mail oficial.',
    incorrectTitle: 'Conclusão precipitada sem base suficiente',
    incorrectNarrative:
      'Você deu certeza absoluta onde os dados não permitiam. Na investigação digital real, saber dizer "ainda não há dados suficientes, valide por outro canal" evita tanto prejuízos quanto alarmes falsos.',
    inconclusiveNarrative:
      'Reconhecer os limites da evidência disponível é uma das decisões mais importantes de um investigador.',
    keyTakeaways: [
      'Nem toda situação digital cabe em "golpe confirmado" ou "confiável" no primeiro contato.',
      'Quando faltam sinais técnicos maliciosos, mas também falta confirmação oficial da origem, o veredito correto é Inconclusivo + validação por canal independente.',
      'Confirmar diretamente com o síndico, banco ou loja por canal conhecido resolve ambiguidades com segurança.',
    ],
  },
};
