import type { CaseDefinition } from '../../types/game';

export const case11: CaseDefinition = {
  id: 'case-11-versoes-cruzadas',
  number: 11,
  title: 'Versões Cruzadas',
  subtitle: 'Freelancer recebe cobrança jurídica de R$ 1.200 por fonte tipográfica que diz ter licença livre',
  categoryLabel: 'Extorsão de Direitos Autorais',
  difficulty: 'Avançado',
  briefing:
    'A designer Gabi Nogueira recebeu uma notificação extrajudicial por e-mail exigindo R$ 1.200 de acordo em 48 horas por suposto uso comercial não autorizado da fonte "Cascadia Sans" em um projeto de fevereiro. Ela tem quase certeza de que só usou fontes gratuitas em março — reconstrua a linha do tempo entre Arquivos Locais, CaixaPostal, NavegaBR e ConsultaLocal.',
  protagonistNote:
    'Esse caso não se resolve olhando um único print. A acusação mistura uma data errada com jargão jurídico assustador. Vamos abrir a pasta do projeto da Gabi, checar a licença baixada, o repositório original da fonte e os registros fiscais.',
  callerQuote:
    '{player}, olha esse e-mail da "Editora Vértice" cobrando R$ 1.200 em 48 horas porque eu teria publicado um cardápio em 02 de fevereiro com fonte paga! Mas eu tenho certeza de que baixei uma fonte livre... dá para provar tudo cruzando meus arquivos?',
  callerCharacterId: 'gabi-nogueira',
  apps: ['files', 'email', 'browser', 'records'],
  defaultApp: 'files',
  structuredBriefing: {
    situation:
      'Gabi Nogueira recebeu notificação extrajudicial exigindo R$ 1.200 em 48 horas por suposto uso comercial não autorizado da fonte "Cascadia Sans" em 02 de fevereiro.',
    context:
      'Ela lembra de ter trabalhado no cardápio da Padaria Aurora apenas em março com fonte gratuita, mas a cobrança cita artigos da Lei de Direitos Autorais.',
    goal:
      'Reconstruir a linha do tempo entre contratos e licenças locais, nota fiscal, repositório original da fonte e infraestrutura de quem assina a cobrança.',
    startingPoint:
      'Comece nos Arquivos Locais conferindo a data assinada no contrato da Padaria Aurora e o arquivo de licença salvo.',
  },
  objectives: [
    {
      id: 'c11-obj-contrato',
      title: 'Ler o contrato local para verificar as datas do projeto',
      description: 'Abra contrato_padaria_aurora.md nos Arquivos Locais e compare com a data citada no e-mail.',
      targetApp: 'files',
      rule: { type: 'file_read', fileId: 'c11-file-contrato' },
    },
    {
      id: 'c11-obj-licenca',
      title: 'Conferir a licença arquivada e a página original da fonte',
      description: 'Leia SERIDO_SANS_OFL_LICENSE.txt nos Arquivos Locais ou visite tipografialivre.example no NavegaBR.',
      targetApp: 'files',
      rule: { type: 'file_read', fileId: 'c11-file-licenca' },
    },
    {
      id: 'c11-obj-dominio-cobranca',
      title: 'Verificar o domínio e o remetente da notificação',
      description: 'Consulte editoravertice-juridico.example na aba Domínio das Ferramentas.',
      targetToolTab: 'domain',
      targetPhoneApp: 'browser',
      rule: { type: 'domain_checked', domain: 'editoravertice-juridico.example' },
    },
    {
      id: 'c11-obj-opt-nfe',
      title: 'Confirmar a data de emissão da NF-e no ConsultaLocal',
      description: 'Veja os registros fiscais vinculados à Padaria Aurora (CNPJ 41.209.514/0001-88).',
      optional: true,
      targetApp: 'records',
      rule: { type: 'evidence_inspected', evidenceId: 'c11-ev-consulta-padaria' },
    },
    {
      id: 'c11-obj-opt-sms',
      title: 'Examinar o SMS de cobrança e o contato do cliente no celular',
      description: 'Abra as Notificações ou Contatos no smartphone para checar a ameaça de 48h e o cadastro da Padaria Aurora.',
      optional: true,
      targetPhoneApp: 'notifications',
      rule: { type: 'phone_notification_inspected', notificationId: 'c11-notif-sms-cobranca' },
    },
    {
      id: 'c11-obj-opt-cc',
      title: 'Cruzar contrato local, licença e domínio cobrador',
      description: 'Confronte a cronologia real com a notificação na aba Cruzamento.',
      optional: true,
      targetToolTab: 'crosscheck',
      rule: { type: 'crosscheck_count', count: 1 },
    },
  ],
  characters: [
    {
      id: 'gabi-nogueira',
      name: 'Gabi Nogueira',
      role: 'Solicitante · Designer Gráfica Freelancer',
      personality: 'Organizada com arquivos e contratos locais, mas assustada com ameaça judicial.',
      avatarInitials: 'GN',
      avatarColor: '#047857',
      phoneNumber: '+55 11 95400-2218',
      handle: '@gabi.design',
    },
    {
      id: 'padaria-aurora',
      name: 'Padaria Aurora (Sr. Antônio)',
      role: 'Cliente Real · Padaria Aurora Artesanal ME',
      personality: 'Cliente de março de 2026 cuja nota fiscal ajuda a comprovar a linha do tempo.',
      avatarInitials: 'PA',
      avatarColor: '#92400E',
      phoneNumber: '+55 11 3309-4410',
      phoneVerificationNote: 'CNPJ 41.209.514/0001-88 · Projeto do cardápio contratado apenas em 14/03/2026 e faturado na NF-e #118 em 19/03/2026.',
      phoneEvidenceId: 'c11-ev-consulta-padaria',
      phoneInspectQuery: { tool: 'identity', query: '41.209.514/0001-88' },
    },
  ],
  phoneNotificationsData: [
    {
      id: 'c11-notif-sms-cobranca',
      appLabel: 'SMS · +55 11 91104-8820',
      tone: 'alert',
      title: 'EDITORA VÉRTICE: Acordo #4490 (R$ 1.200) vence em 48h',
      body: 'Cite Lei 9.610/98 e pede quitação imediata em editoravertice-juridico.example/acordo-4490.',
      timestamp: '09:07',
      senderMeta: '+55 11 91104-8820 · Cobrança paralela sem registro de OAB',
      evidenceId: 'c11-ev-jargao-juridico',
      targetUrl: 'https://editoravertice-juridico.example/acordo-4490',
      inspectTool: { tool: 'domain', query: 'editoravertice-juridico.example' },
    },
  ],
  evidences: [
    {
      id: 'c11-ev-cronologia-contrato',
      title: 'Contrato local prova que projeto começou em 14/03/2026',
      summary: 'Arquivo contrato_padaria_aurora.md registra início do serviço mais de um mês após a data citada na multa.',
      detailedObservation:
        'O documento salvo na pasta Documentos de Gabi comprova que o contrato com a Padaria Aurora foi assinado em 14/03/2026 e entregue em 19/03/2026 — tornando impossível qualquer publicação em 02/02/2026.',
      sourceApp: 'files',
      sourceLabel: 'Arquivos Locais · Contrato do Projeto',
      category: 'context',
      relevance: 'critical',
      rawMetadata: [
        { label: 'Arquivo', value: 'contrato_padaria_aurora.md' },
        { label: 'Início / Entrega Reais', value: '14/03/2026 a 19/03/2026' },
        { label: 'Data Acusada no E-mail', value: '02/02/2026' },
      ],
      reportExplanation:
        'A linha do tempo documental contradiz diretamente a data fabricada na notificação.',
    },
    {
      id: 'c11-ev-licenca-ofl',
      title: 'Licença SIL OFL 1.1 arquivada permite uso comercial gratuito',
      summary: 'Arquivo SERIDO_SANS_OFL_LICENSE.txt baixado junto do pacote garante uso comercial livre sem royalty.',
      detailedObservation:
        'O arquivo de licença preservado na pasta Downloads mostra origem em `tipografialivre.example` sob a licença aberta SIL Open Font License 1.1 — que autoriza uso comercial gratuito.',
      sourceApp: 'files',
      sourceLabel: 'Arquivos Locais · Licença SIL OFL 1.1',
      category: 'metadata',
      relevance: 'critical',
      rawMetadata: [
        { label: 'Fonte', value: 'Cascadia Sans v1.4' },
        { label: 'Licença Oficial', value: 'SIL Open Font License 1.1' },
      ],
      reportExplanation:
        'A licença livre original desqualifica integralmente qualquer cobrança privada de uso comercial.',
    },
    {
      id: 'c11-ev-email-troll',
      title: 'Notificação extrajudicial com SPF SOFTFAIL, DKIM NONE e Reply-To externo',
      summary: 'E-mail de notificacoes@editoravertice-juridico.example falha na autenticação e redireciona respostas para caixa genérica.',
      detailedObservation:
        'Além da pressão de 48 horas para pagar R$ 1.200 via boleto/Pix, o cabeçalho traz `SPF: SOFTFAIL`, `DKIM: NONE` e `Reply-To` para `acordos.rapidos.sp@correio.example`.',
      sourceApp: 'email',
      sourceLabel: 'CaixaPostal · Editora Vértice',
      category: 'metadata',
      relevance: 'critical',
      inspectTarget: {
        tool: 'identity',
        query: 'notificacoes@editoravertice-juridico.example',
      },
      rawMetadata: [
        { label: 'SPF / DKIM', value: 'SOFTFAIL / NONE' },
        { label: 'Reply-To', value: 'acordos.rapidos.sp@correio.example' },
      ],
      reportExplanation:
        'Autenticação fraca e redirecionamento para conta genérica são marcas clássicas de extorsão por copyright trolling.',
    },
    {
      id: 'c11-ev-dominio-vertice',
      title: 'Domínio editoravertice-juridico.example registrado há apenas 9 dias',
      summary: 'Site do suposto escritório não possui OAB nem CNPJ válido, apenas página estática de pagamento.',
      detailedObservation:
        'Inspecionando `editoravertice-juridico.example`, o site existe há apenas 9 dias com registrante oculto e rodapé sem registro de sociedade de advogados.',
      sourceApp: 'browser',
      sourceLabel: 'NavegaBR · Editora Vértice Jurídico',
      category: 'domain',
      relevance: 'supporting',
      inspectTarget: {
        tool: 'domain',
        query: 'editoravertice-juridico.example',
      },
      rawMetadata: [
        { label: 'Domínio', value: 'editoravertice-juridico.example' },
        { label: 'Idade', value: '9 dias' },
      ],
      reportExplanation:
        'Um domínio jurídico com 9 dias de criação sem registro profissional revela fachada descartável.',
    },
    {
      id: 'c11-ev-repositorio-fonte',
      title: 'Autor oficial no TipografiaLivre confirma gratuidade e alerta sobre extorsão',
      summary: 'Página original da fonte (5 anos no ar) publica aviso expresso contra falsas cobranças de terceiros.',
      detailedObservation:
        'Em `tipografialivre.example/fontes/cascadia-sans`, a fundição independente confirma que nunca vendeu direitos exclusivos à "Editora Vértice" e orienta designers a ignorar boletos falsos.',
      sourceApp: 'browser',
      sourceLabel: 'NavegaBR · TipografiaLivre Oficial',
      category: 'domain',
      relevance: 'supporting',
      inspectTarget: {
        tool: 'domain',
        query: 'tipografialivre.example',
      },
      rawMetadata: [
        { label: 'Repositório Original', value: 'tipografialivre.example (1.850 dias)' },
        { label: 'Aviso do Autor', value: 'Uso comercial 100% gratuito' },
      ],
      reportExplanation:
        'O próprio criador da tipografia desmente publicamente a legitimidade da cobrança.',
    },
    {
      id: 'c11-ev-consulta-padaria',
      title: 'Nota fiscal emitida em 19/03/2026 confirma cronologia real',
      summary: 'ConsultaLocal valida CNPJ da Padaria Aurora e data real de faturamento em março.',
      detailedObservation:
        'O registro contábil de Gabi no ConsultaLocal exibe a NF-e de serviço nº 118 para Padaria Aurora Artesanal ME (CNPJ 41.209.514/0001-88) emitida em 19/03/2026.',
      sourceApp: 'records',
      sourceLabel: 'ConsultaLocal · Notas e Contratos',
      category: 'financial',
      relevance: 'supporting',
      inspectTarget: {
        tool: 'identity',
        query: '41.209.514/0001-88',
      },
      rawMetadata: [
        { label: 'CNPJ Cliente', value: '41.209.514/0001-88' },
        { label: 'Emissão NF-e', value: '19/03/2026' },
      ],
      reportExplanation:
        'O registro fiscal corrobora o contrato local, fechando a linha do tempo real de ponta a ponta.',
    },
    {
      id: 'c11-ev-jargao-juridico',
      title: 'Citações formais da Lei de Direitos Autorais (Lei 9.610/98)',
      summary: 'Texto usa vocabulário técnico ("notificação extrajudicial", "perdas e danos") para intimidar.',
      detailedObservation:
        'Citar artigos reais de lei não transforma uma cobrança inventada em processo válido — é apenas artifício psicológico de pressão.',
      sourceApp: 'email',
      sourceLabel: 'CaixaPostal · Linguagem Jurídica',
      category: 'behavior',
      relevance: 'noise',
      reportExplanation:
        'Golpes de extorsão usam termos jurídicos formais justamente para impedir a verificação calma das datas e licenças.',
    },
  ],
  domainRecords: [
    {
      domain: 'editoravertice-juridico.example',
      registeredDaysAgo: 9,
      createdAtLabel: 'Registrado há 9 dias',
      registrar: 'FastDomain Registry',
      registrantName: 'Privado / Oculto',
      sslStatus: 'valid_basic',
      sslNote: 'Certificado básico recém-emitido sem validação empresarial.',
      riskNotes: [
        'Domínio jurídico criado há apenas 9 dias.',
        'Não informa número de OAB nem CNPJ de escritório advocatício.',
      ],
      trustNotes: [],
      linkedEvidenceId: 'c11-ev-dominio-vertice',
    },
    {
      domain: 'tipografialivre.example',
      registeredDaysAgo: 1850,
      createdAtLabel: 'Registrado há ~5 anos',
      registrar: 'Registro.br Simulado',
      registrantName: 'Coletivo Tipografia Livre BR',
      sslStatus: 'valid_org',
      sslNote: 'Certificado válido pertencente ao acervo aberto brasileiro.',
      riskNotes: [],
      trustNotes: [
        'Acervo oficial de fontes livres criado há 5 anos.',
        'Mantém registro público dos termos SIL OFL 1.1.',
      ],
      linkedEvidenceId: 'c11-ev-repositorio-fonte',
    },
  ],
  identityRecords: [
    {
      query: 'notificacoes@editoravertice-juridico.example',
      normalizedKey: 'notificacoes@editoravertice-juridico.example',
      entityName: 'Remetente Não Autenticado · Acordo Expresso',
      kind: 'email_header',
      status: 'mismatch',
      summary: 'SPF SOFTFAIL, DKIM ausente e Reply-To redirecionado para conta gratuita.',
      details: [
        { label: 'SPF', value: 'SOFTFAIL' },
        { label: 'DKIM', value: 'NONE' },
        { label: 'Reply-To', value: 'acordos.rapidos.sp@correio.example' },
      ],
      linkedEvidenceId: 'c11-ev-email-troll',
    },
    {
      query: '41.209.514/0001-88',
      normalizedKey: '41209514000188',
      entityName: 'Padaria Aurora Artesanal ME',
      kind: 'cnpj',
      status: 'verified',
      summary: 'Cliente real de Gabi Nogueira com nota de design faturada em 19/03/2026.',
      details: [
        { label: 'CNPJ', value: '41.209.514/0001-88' },
        { label: 'NF-e Serviço', value: '#118 · Emitida em 19/03/2026' },
      ],
      linkedEvidenceId: 'c11-ev-consulta-padaria',
    },
  ],
  crossCheckRules: [
    {
      id: 'c11-cc-data-contrato',
      evidenceA: 'c11-ev-cronologia-contrato',
      evidenceB: 'c11-ev-consulta-padaria',
      title: 'Linha do Tempo Real Comprovada (14/03 a 19/03)',
      resultType: 'confirmation',
      explanation:
        'O contrato local e a nota fiscal oficial provam que o projeto da padaria nasceu em março de 2026 — a acusação de fevereiro é fisicamente impossível.',
      bonusPoints: 25,
    },
    {
      id: 'c11-cc-licenca-vs-repositorio',
      evidenceA: 'c11-ev-licenca-ofl',
      evidenceB: 'c11-ev-repositorio-fonte',
      title: 'Licença Livre SIL OFL Confirmada na Fonte',
      resultType: 'confirmation',
      explanation:
        'A licença salva nos downloads de Gabi coincide com o repositório original da fonte e desmente qualquer cobrança comercial.',
      bonusPoints: 25,
    },
    {
      id: 'c11-cc-cobranca-vs-dominio',
      evidenceA: 'c11-ev-email-troll',
      evidenceB: 'c11-ev-dominio-vertice',
      title: 'Estrutura Descartável de Extorsão',
      resultType: 'contradiction',
      explanation:
        'Um e-mail com SPF SOFTFAIL ligado a um portal jurídico criado há 9 dias sem OAB configura fraude típica de falsa cobrança autoral.',
      bonusPoints: 30,
    },
  ],
  filesData: [
    {
      id: 'c11-file-contrato',
      filename: 'contrato_padaria_aurora.md',
      folder: 'Documentos',
      extension: 'md',
      sizeLabel: '1.9 KB',
      modifiedLabel: '14/03/2026, 11:20',
      preview: 'Contrato de prestação de serviço visual · Padaria Aurora.',
      evidenceId: 'c11-ev-cronologia-contrato',
      inspectLabel: 'Examinar datas e cláusulas do contrato local',
      content: `# CONTRATO DE DESIGN GRÁFICO — IDENTIDADE E CARDÁPIO

**Contratante:** Padaria Aurora Artesanal ME (CNPJ 41.209.514/0001-88)
**Contratada:** Gabi Nogueira Design MEI
**Data de assinatura:** 14 de março de 2026
**Prazo de entrega final:** 19 de março de 2026

## Escopo
Criação de cardápio impresso e peças digitais utilizando exclusivamente tipografias de licença aberta (SIL OFL 1.1).`,
    },
    {
      id: 'c11-file-licenca',
      filename: 'SERIDO_SANS_OFL_LICENSE.txt',
      folder: 'Downloads',
      extension: 'txt',
      sizeLabel: '4.1 KB',
      modifiedLabel: '15/03/2026, 16:45',
      preview: 'Texto da licença SIL Open Font License 1.1 — Cascadia Sans.',
      evidenceId: 'c11-ev-licenca-ofl',
      inspectLabel: 'Examinar termos da licença da fonte baixada',
      linkedUrl: 'https://tipografialivre.example/fontes/cascadia-sans',
      content: `SIL OPEN FONT LICENSE Version 1.1
Pacote: Cascadia Sans v1.4 (cascadia-sans-1.4.zip)
Origem oficial: https://tipografialivre.example/fontes/cascadia-sans
Data do download local: 15/03/2026

PERMISSÃO:
Fica concedida permissão gratuita, mundial e perpétua para uso pessoal e COMERCIAL em materiais impressos, logotipos e peças digitais, sem pagamento de royalties.`,
    },
    {
      id: 'c11-file-log',
      filename: 'checklist_entrega_aurora.log',
      folder: 'Arquivos do Sistema',
      extension: 'log',
      sizeLabel: '0.8 KB',
      modifiedLabel: '19/03/2026, 17:10',
      preview: 'Registro de exportação dos arquivos finais para a gráfica.',
      content: `[2026-03-14 11:20] Projeto criado: aurora-cardapio-v1
[2026-03-15 16:45] Fonte importada: SeridoSans-Regular.ttf (SIL OFL 1.1)
[2026-03-19 17:08] PDF final exportado e aprovado pelo cliente
[2026-03-19 17:12] NF-e de serviço #118 emitida`,
    },
  ],
  emailData: [
    {
      id: 'c11-em1',
      characterId: 'marcos-viana',
      fromName: 'Depto. Jurídico · Editora Vértice',
      fromAddress: 'notificacoes@editoravertice-juridico.example',
      toAddress: 'gabi.design@caixa.example',
      replyTo: 'acordos.rapidos.sp@correio.example',
      returnPath: 'mailer@host-barato.example',
      spfStatus: 'SOFTFAIL',
      dkimStatus: 'NONE',
      subject: 'NOTIFICAÇÃO EXTRAJUDICIAL Nº 4490 — Uso indevido de tipografia (Prazo 48h)',
      timestamp: 'Hoje, 09:05',
      preview: 'Constamos uso sem licença da família Cascadia Sans em 02/02/2026.',
      paragraphs: [
        'À Sra. Gabriela Nogueira. Conforme auditoria de imagem, identificamos em 02 de fevereiro de 2026 a publicação do cardápio da Padaria Aurora utilizando a fonte registrada "Cascadia Sans", violando a Lei nº 9.610/98.',
        'Para evitar ajuizamento imediato por perdas e danos no valor de R$ 9.500,00, oferecemos acordo amigável de R$ 1.200,00 para quitação em até 48 horas no portal abaixo.',
      ],
      ctaButton: {
        label: 'Emitir Guia de Acordo — R$ 1.200',
        targetUrl: 'https://editoravertice-juridico.example/acordo-4490',
      },
      headerEvidenceId: 'c11-ev-email-troll',
      bodyEvidenceIds: [
        { matchText: 'violando a Lei nº 9.610/98', evidenceId: 'c11-ev-jargao-juridico' },
      ],
    },
  ],
  browserData: {
    initialUrl: 'https://editoravertice-juridico.example/acordo-4490',
    bookmarks: [
      { label: 'Portal da Cobrança', url: 'https://editoravertice-juridico.example/acordo-4490' },
      { label: 'TipografiaLivre Oficial', url: 'https://tipografialivre.example/fontes/cascadia-sans' },
      { label: 'AchaTudo', url: 'https://achatudo.example' },
    ],
    searchIndex: [
      {
        id: 'c11-s1',
        title: 'TipografiaLivre BR — Cascadia Sans (SIL Open Font License 1.1)',
        url: 'https://tipografialivre.example/fontes/cascadia-sans',
        displayUrl: 'tipografialivre.example',
        snippet: 'Download oficial gratuito para uso pessoal e comercial + aviso sobre cobranças falsas.',
        keywords: ['serido sans', 'tipografia', 'licenca', 'ofl', 'fonte'],
      },
      {
        id: 'c11-s2',
        title: 'Editora Vértice · Portal de Acordos Extrajudiciais',
        url: 'https://editoravertice-juridico.example/acordo-4490',
        displayUrl: 'editoravertice-juridico.example',
        snippet: 'Quitação expressa de notificações autorais via Pix.',
        keywords: ['editora vertice', 'acordo', '4490', 'juridico'],
        isWarning: true,
      },
    ],
    pages: [
      {
        url: 'https://editoravertice-juridico.example/acordo-4490',
        title: 'Acordo Extrajudicial #4490 — Editora Vértice Jurídico',
        siteName: 'Editora Vértice',
        kind: 'portal',
        layoutVariant: 'flashy_scam',
        isSecureBadge: true,
        themeAccent: '#991B1B',
        navLinks: ['Protocolo', 'Pagamento'],
        bannerText: 'Prazo Final: 48 horas para quitação com desconto extrajudicial',
        heroTitle: 'Protocolo #4490 — Regularização de Direitos Autorais',
        heroSubtitle: 'Valor promocional de acordo: R$ 1.200,00 via Pix ou boleto expresso.',
        heroEvidenceId: 'c11-ev-dominio-vertice',
        sections: [
          {
            id: 'c11-p1-s1',
            heading: 'Atenção ao prazo',
            body: 'Após 48h o sistema encaminha automaticamente para cobrança judicial integral.',
          },
        ],
        footerLegal: {
          companyName: 'Vértice Representações Digitais',
          cnpj: 'Registro Jurídico em trâmite',
          address: 'Atendimento Exclusivo On-line',
        },
      },
      {
        url: 'https://tipografialivre.example/fontes/cascadia-sans',
        title: 'Cascadia Sans · Família Tipográfica Livre — TipografiaLivre BR',
        siteName: 'TipografiaLivre BR',
        kind: 'portal',
        layoutVariant: 'indie_modest',
        isSecureBadge: true,
        themeAccent: '#047857',
        navLinks: ['Catálogo', 'Licença OFL', 'Avisos'],
        heroTitle: 'Cascadia Sans (v1.4) — Fonte Brasileira Aberta (SIL OFL 1.1)',
        heroSubtitle: 'Uso livre em impressos, cardápios, identidade visual e web sem custos.',
        heroImage: '#illo:typeface_specimen',
        heroEvidenceId: 'c11-ev-repositorio-fonte',
        sections: [
          {
            id: 'c11-p2-s1',
            heading: 'Alerta importante dos autores contra falsas cobranças',
            body: 'Nenhuma empresa ou "editora jurídica" está autorizada a cobrar royalties pela Cascadia Sans. Caso receba e-mails ameaçando multa por uso comercial, trata-se de tentativa de extorsão (copyright trolling).',
          },
        ],
        footerLegal: {
          companyName: 'Coletivo Tipografia Livre BR',
          cnpj: 'Acervo Aberto Comunitário',
          address: 'Veridia, RN & Veridia, Cascadia',
        },
      },
    ],
  },
  recordsData: [
    {
      id: 'c11-rec1',
      category: 'pedido',
      title: 'NF-e de Serviço #118 — Padaria Aurora Artesanal ME',
      subtitle: 'Registro Fiscal de Gabi Nogueira',
      date: '19/03/2026',
      amount: 'R$ 1.850,00',
      referenceCode: 'NFE-118-2026',
      statusLabel: 'Emitida',
      details:
        'CNPJ 41.209.514/0001-88 · Desenvolvimento de identidade visual e cardápio. Contrato assinado em 14/03/2026 e entregue em 19/03/2026.',
      evidenceId: 'c11-ev-consulta-padaria',
    },
  ],
  verdictOptions: [
    {
      id: 'c11-v-fraud',
      category: 'fraud',
      label: 'Extorsão / Falsa Cobrança Autoral',
      description: 'Cronologia local, licença livre SIL OFL e domínio falso provam tentativa de extorsão.',
    },
    {
      id: 'c11-v-legit',
      category: 'legitimate',
      label: 'Cobrança Judicial Devida',
      description: 'Os artigos da lei citados indicam dívida real que deve ser paga em 48h.',
    },
    {
      id: 'c11-v-inc',
      category: 'inconclusive',
      label: 'Inconclusivo',
      description: 'Não há documentos nem datas suficientes para saber quem tem razão.',
    },
  ],
  expectedVerdict: 'fraud',
  reasoningOptions: [
    {
      id: 'c11-r-1',
      label: 'É melhor pagar R$ 1.200 logo para evitar uma ação de R$ 9.500.',
      isBestSynthesis: false,
    },
    {
      id: 'c11-r-2',
      label: 'Contrato e NF-e provam início só em março (desmentindo 02/02), a licença OFL e o autor confirmam gratuidade comercial, e o e-mail softfail vem de domínio de 9 dias.',
      isBestSynthesis: true,
    },
    {
      id: 'c11-r-3',
      label: 'Fontes gratuitas não servem para uso comercial em padarias.',
      isBestSynthesis: false,
    },
  ],
  progressiveHints: {
    targetApp: 'files',
    level1:
      'Comece pelos Arquivos Locais da Gabi: anote a data exata do contrato da Padaria Aurora e leia os termos da licença salva junto da fonte "Cascadia Sans".',
    level2:
      'Confira a nota fiscal no ConsultaLocal, visite o repositório original em tipografialivre.example e teste editoravertice-juridico.example na aba Domínio.',
    level3:
      'Se contrato e NF-e provam março (derrubando a acusação de fevereiro), a licença SIL OFL permite uso comercial gratuito e o cobrador nasceu há 9 dias, há base jurídica ou pressão oportunista?',
  },
  aftermath: {
    correctTitle: 'Extorsão neutralizada com dossiê cronológico',
    correctNarrative:
      'Gabi guardou os cabeçalhos originais do e-mail, anexou a licença SIL OFL e não pagou um centavo. Também encaminhou o relato ao coletivo TipografiaLivre para ajudar outros freelancers.',
    incorrectTitle: 'R$ 1.200 pagos por uma licença que já era gratuita',
    incorrectNarrative:
      'Intimidada pelo prazo de 48 horas e pelas citações legais, Gabi pagou o suposto acordo para um domínio descartável sem notar que contrato, nota fiscal e licença a protegiam completamente.',
    keyTakeaways: [
      'Preservar contratos, notas fiscais e arquivos de licença de projetos protege profissionais contra cobranças oportunistas.',
      'Licenças SIL OFL 1.1 permitem uso comercial legítimo sem pagamento de royalties.',
      'Reconstruir a linha do tempo entre arquivos locais e registros externos desmascara acusações com datas inventadas.',
    ],
  },
};
