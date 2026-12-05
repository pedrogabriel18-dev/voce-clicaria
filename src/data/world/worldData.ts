import type {
  SimulatedChatThread,
  SimulatedEmailItem,
  SimulatedRecordEntry,
  SimulatedSearchEntry,
  SimulatedSocialProfile,
  SimulatedWebPage,
  WorldFileItem,
} from '../../types/game';

export const WORLD_BROWSER_BOOKMARKS: Array<{ label: string; url: string }> = [
  { label: 'AchaTudo', url: 'https://achatudo.example' },
  { label: 'Folha da Rede', url: 'https://folhadarede.example' },
  { label: 'Pulso', url: 'https://pulso.example' },
  { label: 'FeiraJá', url: 'https://feiraja.example' },
  { label: 'Fórum Hardware Livre', url: 'https://forumbancada.example' },
  { label: 'Pedro Gabriel', url: 'https://pedrogabriel.example' },
  { label: 'Ateliê Veridia', url: 'https://veridiacrafts.example' },
];

export const WORLD_SEARCH_INDEX: SimulatedSearchEntry[] = [
  {
    id: 'ws-folha',
    title: 'Folha da Rede — Cotidiano, Tecnologia e Segurança Digital',
    url: 'https://folhadarede.example',
    displayUrl: 'folhadarede.example',
    snippet: 'Reportagens locais sobre golpes virtuais, manutenção de hardware, economia popular e rotina urbana.',
    keywords: ['noticias', 'jornal', 'folha', 'seguranca', 'tecnologia'],
  },
  {
    id: 'ws-pulso',
    title: 'Pulso — Rede de Postagens Rápidas e Assuntos em Alta',
    url: 'https://pulso.example',
    displayUrl: 'pulso.example',
    snippet: 'Linha do tempo ao vivo com tópicos do momento, jornalistas, criadores e discussões técnicas.',
    keywords: ['pulso', 'microblog', 'twitter', 'x', 'trending', 'assuntos', 'social'],
  },
  {
    id: 'ws-feiraja',
    title: 'FeiraJá — Marketplace Local de Eletrônicos, Papelaria e Bancada',
    url: 'https://feiraja.example',
    displayUrl: 'feiraja.example',
    snippet: 'Catálogo com vendedores verificados, pagamento protegido, avaliações e ofertas para comparar.',
    keywords: ['feiraja', 'marketplace', 'loja', 'shopee', 'compras', 'hardware', 'caderno'],
  },
  {
    id: 'ws-forum',
    title: 'Fórum Hardware Livre & Bancada Aberta',
    url: 'https://forumbancada.example',
    displayUrl: 'forumbancada.example',
    snippet: 'Discussões técnicas de bancada, dúvidas sobre compras on-line, relatos de frete e recomendações.',
    keywords: ['forum', 'hardware', 'bancada', 'tecnico', 'suporte'],
  },
  {
    id: 'ws-pedro',
    title: 'Pedro Gabriel — Sobre o Criador & Apoio Independente',
    url: 'https://pedrogabriel.example',
    displayUrl: 'pedrogabriel.example',
    snippet: 'Estudante de TI em Veridia (EETIJA), projetos em código aberto, Maratona Tech 2026 e contato oficial.',
    keywords: ['pedro gabriel', 'criador', 'desenvolvedor', 'caico', 'pix', 'github'],
  },
  {
    id: 'ws-atelie',
    title: 'Veridia Artisanal Crafts & Papelaria Artesanal — Loja Verificada',
    url: 'https://veridiacrafts.example',
    displayUrl: 'veridiacrafts.example',
    snippet: 'Cadernos costurados à mão, blocos de notas pautados e encomendas honestas com prazo realista.',
    keywords: ['atelie', 'papelaria', 'caderno', 'caico', 'loja'],
  },
];

export const WORLD_WEB_PAGES: SimulatedWebPage[] = [
  {
    url: 'https://folhadarede.example',
    title: 'Folha da Rede — Edição Digital',
    siteName: 'Folha da Rede',
    kind: 'article',
    layoutVariant: 'corporate_clean',
    isSecureBadge: true,
    themeAccent: '#0F172A',
    navLinks: ['Brasil', 'Tecnologia', 'Economia', 'Guia Prático'],
    heroTitle: 'Edição de Hoje: Atenção aos atalhos digitais no dia a dia',
    heroSubtitle:
      'Cobertura independente sobre hábitos de verificação, infraestrutura urbana, cultura técnica e consumo seguro.',
    sections: [
      {
        id: 'fr-sec-1',
        heading: 'Golpes por urgência apostam na pressa de quem acabou de comprar',
        body: 'Especialistas em atendimento apontam que mensagens pedindo pagamento imediato de taxa alfandegária ou bloqueio em duas horas cresceram nos últimos meses. A recomendação segue direta: consultar o rastreio exclusivamente dentro do app ou site original da compra.',
      },
      {
        id: 'fr-sec-2',
        heading: 'Escolas técnicas ampliam oficinas de robótica e manutenção no interior',
        body: 'Projetos de extensão com baixo custo vêm aproximando estudantes do ensino médio técnico de problemas concretos de hardware, software web acessível e prototipagem maker.',
      },
      {
        id: 'fr-sec-case1',
        heading: 'Atualização · Falsa liquidação de fones volta a usar anúncios patrocinados',
        body: 'Leitores relataram que lojas recém-criadas com descontos de 75% desapareceram após receber pagamentos via Pix de terceiros. Confira sempre o beneficiário antes de concluir.',
        unlockConditionEventId: 'evt-news-liquidacao-alerta',
      },
      {
        id: 'fr-sec-case5',
        heading: 'Nota do Consumidor · Como distinguir lojas pequenas legítimas de fraudes',
        body: 'Pequenos negócios costumam ter comunicação simples e transparente, mas prazos realistas e dados consistentes com o CNPJ ou perfil histórico do comerciante.',
        unlockConditionEventId: 'evt-news-comercio-honesto',
      },
    ],
    footerLegal: {
      companyName: 'Folha da Rede Jornalismo Digital Ltda. (Fictício)',
      cnpj: 'CNPJ 19.442.810/0001-08',
      address: '740 Grand Avenue — Veridia, Cascadia',
    },
  },
  {
    url: 'https://forumbancada.example',
    title: 'Fórum Hardware Livre — Comunidade Técnica',
    siteName: 'Fórum Hardware Livre',
    kind: 'portal',
    layoutVariant: 'bureaucratic',
    isSecureBadge: true,
    themeAccent: '#334155',
    navLinks: ['Bancada', 'Redes', 'Alertas', 'Regras'],
    heroTitle: 'Fórum Hardware Livre · Troca técnica e relatos do dia',
    heroSubtitle:
      'Espaço mantido por técnicos, estudantes e curiosos para tirar dúvidas sem alarmismo.',
    sections: [
      {
        id: 'fi-sec-1',
        heading: '[Fixado] Checklist rápido antes de condenar qualquer e-mail ou loja',
        body: '1) Olhe o domínio real depois do @ ou antes da primeira barra. 2) Cheque se SPF/DKIM bateram quando houver dúvida. 3) Nem todo erro de layout é fraude, e nem todo site bonito é seguro.',
      },
      {
        id: 'fi-sec-2',
        heading: '[Discussão] Vale a pena trocar SSD SATA antigo em máquina de 2016?',
        body: 'Resposta média da galera: se a pessoa usa navegador, editor de texto e aulas on-line, um SSD confiável com limpeza térmica dobra a vida útil sem precisar gastar com computador novo.',
      },
      {
        id: 'fi-sec-3',
        heading: '[Tópico aberto por @natan.suporte] Documentando casos reais em simulador',
        body: 'Estamos reunindo padrões de mensagens do cotidiano que chegam toda semana. Se alguém tiver sugestão de situação real para treinar o olhar, manda aqui no tópico.',
        ctaUrl: 'https://pedrogabriel.example',
        ctaLabel: 'Ver projeto de Pedro Gabriel',
      },
    ],
    footerLegal: {
      companyName: 'Comunidade Técnica Hardware Livre (Ambiente Simulado)',
      cnpj: 'Projeto Comunitário sem fins lucrativos',
      address: 'Rede Comunitária Local — Brasil',
    },
  },
  {
    url: 'https://pedrogabriel.example',
    title: 'Pedro Gabriel — Desenvolvedor de Você Clicaria?',
    siteName: 'pedrogabriel.example',
    kind: 'portal',
    layoutVariant: 'indie_modest',
    isSecureBadge: true,
    themeAccent: '#18181B',
    navLinks: ['Sobre', 'Formação', 'Projetos', 'Apoio'],
    heroTitle: 'Pedro Gabriel · Criador de "Você Clicaria?"',
    heroSubtitle:
      'Estudante concluinte de Manutenção e Suporte em Informática na EETIJA (Veridia, Cascadia). Desenvolvendo ferramentas claras, acessíveis e educativas.',
    sections: [
      {
        id: 'pg-sec-1',
        heading: 'Sobre o projeto e percurso',
        body: 'Finalista com menção honrosa na Maratona Tech 2026 e participante de projetos de robótica educacional e cultura maker no IFRN Veridia. "Believe in yourself."',
      },
      {
        id: 'pg-sec-2',
        heading: 'Repositórios públicos verificados no GitHub',
        body: 'library-hub (TypeScript) · gerador-de-nome-militar (JavaScript) · ecoserido (HTML) · kairon-technology (HTML). Você pode acessar o perfil completo e a chave Pix oficial no aplicativo "Sobre o Criador" na área de trabalho.',
      },
    ],
    footerLegal: {
      companyName: 'Pedro Gabriel — Veridia, Rio Grande do Norte',
      cnpj: 'contato.pedrogabriel18@gmail.com',
      address: 'github.com/pedrogabriel18-dev · @pedrogabriel_dev',
    },
  },
  {
    url: 'https://veridiacrafts.example',
    title: 'Veridia Artisanal Crafts & Studio',
    siteName: 'Veridia Crafts',
    kind: 'ecommerce',
    layoutVariant: 'indie_modest',
    isSecureBadge: true,
    themeAccent: '#92400E',
    navLinks: ['Notebooks', 'Orders', 'Shipping', 'Contact'],
    heroTitle: 'Hand-stitched notebooks for study and workbench notes',
    heroSubtitle:
      'Small batch weekly production. Tracked shipping with tracking codes provided directly with your order.',
    priceInfo: {
      originalPrice: '$54.00',
      offerPrice: '$46.00',
      discountLabel: 'Weekly batch with 240g kraft cover',
    },
    sections: [
      {
        id: 'at-sec-1',
        heading: 'Honest crafting lead times',
        body: 'Each notebook takes up to 3 business days for stitching and binding prior to dispatch. We do not promise same-day delivery outside the metropolitan region.',
      },
    ],
    footerLegal: {
      companyName: 'Veridia Artisanal Crafts ME (Fictional)',
      cnpj: 'Registry ID 54.118.920/0001-45',
      address: 'Downtown — Veridia, Cascadia',
    },
  },
  {
    url: 'https://pulso.example',
    title: 'Pulso — Rede de Postagens em Tempo Real',
    siteName: 'Pulso',
    kind: 'portal',
    layoutVariant: 'corporate_clean',
    isSecureBadge: true,
    themeAccent: '#0EA5E9',
    navLinks: ['Para Você', 'Seguindo', 'Em Alta', 'Salvos'],
    heroTitle: 'Pulso · Conversas rápidas da rede local',
    heroSubtitle: 'Acompanhe jornalistas, técnicos, lojas e criadores em tempo real.',
    sections: [],
    footerLegal: {
      companyName: 'Pulso Rede Social S.A. (Fictício)',
      cnpj: 'CNPJ 41.908.312/0001-72',
      address: '890 Grand Avenue — Veridia, Cascadia',
    },
  },
  {
    url: 'https://feiraja.example',
    title: 'FeiraJá — Marketplace Oficial Local',
    siteName: 'FeiraJá',
    kind: 'ecommerce',
    layoutVariant: 'corporate_clean',
    isSecureBadge: true,
    themeAccent: '#EE4D2D',
    navLinks: ['Destaques', 'Eletrônicos', 'Papelaria', 'Meus Pedidos'],
    heroTitle: 'FeiraJá · Catálogo protegido e vendedores locais',
    heroSubtitle: 'Compare avaliações reais, histórico de loja e proteção de pagamento.',
    sections: [],
    footerLegal: {
      companyName: 'FeiraJá Comércio Digital Ltda. (Fictício)',
      cnpj: 'CNPJ 28.610.445/0001-31',
      address: 'Central Business Plaza — Veridia, Cascadia',
    },
  },
];

export const BASE_WORLD_FILES: WorldFileItem[] = [
  {
    id: 'file-guia-bancada',
    filename: 'checklist_verificacao_rapida.md',
    folder: 'Documentos',
    extension: 'md',
    sizeLabel: '2.4 KB',
    modifiedLabel: 'Ontem, 21:40',
    preview: 'Resumo prático de checagens antes de clicar em links recebidos.',
    content: `# Checklist Rápido de Verificação Digital

1. **Quem enviou?**
   Confirme se o número, arroba ou domínio do e-mail realmente pertence à instituição citada.

2. **Qual é a pressa?**
   Contagens regressivas e ameaças de bloqueio em poucas horas quase sempre tentam impedir você de checar a fonte oficial.

3. **Para onde vai o pagamento?**
   Antes de confirmar qualquer Pix, leia com calma o nome completo do recebedor e o documento exibido pelo banco.

4. **Nem tudo é armadilha**
   Observe o conjunto dos fatos antes de julgar legítimo, fraude ou inconclusivo.`,
  },
  {
    id: 'file-notas-rafael',
    filename: 'notas_da_bancada.txt',
    folder: 'Documentos',
    extension: 'txt',
    sizeLabel: '1.8 KB',
    modifiedLabel: 'Hoje, 09:15',
    preview: 'Guia rápido de organização dos aplicativos e arquivos da mesa.',
    content: `Mural da Mesa Digital — Guia Rápido

No modo livre, você pode abrir o navegador AchaTudo, assistir aos canais no TelaFio ou acompanhar as notícias da Folha da Rede.

Quando quiser assumir um novo chamado de verificação, abra a Central de Casos pelo menu principal ou pelo atalho superior.`,
  },
  {
    id: 'file-sobre-projeto',
    filename: 'leia_me_criador.txt',
    folder: 'Arquivos do Sistema',
    extension: 'txt',
    sizeLabel: '1.2 KB',
    modifiedLabel: 'Versão local',
    preview: 'Informações sobre Pedro Gabriel, autor de Você Clicaria?.',
    content: `VOCÊ CLICARIA? — EXPANSÃO DE MUNDO VIVO

Autoria e desenvolvimento: Pedro Gabriel (Veridia, Cascadia)
Formação: Concluinte do curso técnico em Manutenção e Suporte em Informática — EETIJA, Veridia (2024–2026)

Para ver o perfil completo, formação, projetos no GitHub e opção de apoio voluntário via Pix offline, abra o aplicativo "Sobre o Criador" na área de trabalho ou visite https://pedrogabriel.example no navegador.`,
    linkedUrl: 'https://pedrogabriel.example',
  },
  {
    id: 'file-telafio-log',
    filename: 'historico_rede_local.log',
    folder: 'Downloads',
    extension: 'log',
    sizeLabel: '0.9 KB',
    modifiedLabel: 'Sessão atual',
    preview: 'Registro técnico do ambiente isolado de simulação.',
    content: `[INFO] Sandbox offline inicializado com sucesso
[INFO] Domínios externos reais isolados; apenas índice .example ativo
[INFO] Plataforma de vídeo TelaFio operacional em modo local
[INFO] Motor de eventos do mundo aguardando tempo ativo de sessão`,
  },
  {
    id: 'file-img-estacao',
    filename: 'bancada_noturna_setup.img',
    folder: 'Imagens',
    extension: 'img',
    sizeLabel: '420 KB',
    modifiedLabel: 'Ontem, 23:05',
    preview: 'Registro visual da estação noturna de verificação com monitor e caderno.',
    imageVisual: 'office_workspace',
    content: `Arquivo de imagem local — Mesa Digital
Resolução: 1280x720 · Captura interna do ambiente de bancada
Observação: Referência visual preservada para comparação de iluminação e layout.`,
  },
  {
    id: 'file-img-robotica',
    filename: 'oficina_serido_prototipo.img',
    folder: 'Imagens',
    extension: 'img',
    sizeLabel: '385 KB',
    modifiedLabel: 'Há 3 dias',
    preview: 'Cartaz técnico da oficina comunitária de eletrônica e manutenção em Veridia.',
    imageVisual: 'robotics_flyer',
    content: `Arquivo de imagem local — Veridia Lab
Resolução: 1280x720 · Cartaz de oficina aberta e testes de hardware
Fonte: Comunidade Fórum Hardware Livre`,
    linkedUrl: 'https://forumbancada.example',
  },
];

export function buildPersonalChats(playerName: string, playerHandle: string): SimulatedChatThread[] {
  return [
    {
      id: 'chat-rafael-free',
      characterId: 'natan-rocha',
      contactName: 'Natan Rocha',
      contactSubtitle: 'Comunidade · Suporte Técnico',
      contactHandle: '@natan.suporte',
      avatarInitials: 'NR',
      avatarColor: '#1F2937',
      messages: [
        {
          id: 'm-raf-1',
          sender: 'Natan Rocha',
          senderCharacterId: 'natan-rocha',
          timestamp: '19:42',
          text: `E aí, ${playerName}! Os aplicativos da mesa estão livres caso queira explorar as notícias, o Pulso, a FeiraJá ou assistir algo no TelaFio.`,
        },
        {
          id: 'm-raf-voice',
          sender: 'Natan Rocha',
          senderCharacterId: 'natan-rocha',
          timestamp: '19:43',
          text: 'Mandei um áudio rápido sobre aquele anúncio estranho na FeiraJá.',
          voiceDurationSec: 18,
          voiceTranscript: `Fala ${playerName}, dá uma olhada naquele anúncio do teclado mecânico que postei no Relance — compara a nota fiscal dele com o anúncio suspeito de celular com 84% de desconto.`,
        },
        {
          id: 'm-raf-2',
          sender: playerName,
          isPlayer: true,
          timestamp: '19:45',
          replyToSender: 'Natan Rocha',
          replyToText: 'Mandei um áudio rápido sobre aquele anúncio estranho na FeiraJá.',
          text: `Valeu, Natan! Já estou configurando tudo por aqui (${playerHandle}). Vou conferir agora!`,
        },
        {
          id: 'm-raf-3',
          sender: 'Natan Rocha',
          senderCharacterId: 'natan-rocha',
          timestamp: '19:47',
          text: 'Se quiser acompanhar o fórum onde o pessoal troca ideia de hardware e dicas de verificação, deixei salvo nos favoritos do navegador.',
          linkText: 'forumbancada.example',
          linkUrl: 'https://forumbancada.example',
        },
      ],
    },
    {
      id: 'chat-amigos-free',
      characterId: 'ch-lucia-explica',
      contactName: 'Grupo Café & Código',
      contactSubtitle: '4 participantes · Lúcia, Davi, Natan, Você',
      isGroup: true,
      avatarInitials: 'CC',
      avatarColor: '#0F766E',
      messages: [
        {
          id: 'm-grp-1',
          sender: 'Lúcia Explica',
          senderCharacterId: 'ch-lucia-explica',
          timestamp: '18:10',
          text: 'Acabei de subir um vídeo novo lá no TelaFio sobre Wi-Fi aberto em cafeteria. Quem puder conferir depois dá um toque!',
        },
        {
          id: 'm-grp-img',
          sender: 'Veridia Lab',
          senderCharacterId: 'ch-oficina-caico',
          timestamp: '18:15',
          text: 'Foto da bancada pronta pros testes de SSD hoje à noite.',
          imageVisual: 'office_workspace',
          imageCaption: 'Bancada organizada em Veridia antes da manutenção térmica',
        },
        {
          id: 'm-grp-2',
          sender: 'Davi Martins',
          timestamp: '18:19',
          replyToSender: 'Lúcia Explica',
          replyToText: 'Acabei de subir um vídeo novo lá no TelaFio sobre Wi-Fi aberto em cafeteria.',
          text: `Anotado! E ${playerName}, viu a discussão nova lá no Pulso sobre conferir o recebedor do Pix?`,
          linkText: 'pulso.example',
          linkUrl: 'https://pulso.example',
        },
      ],
    },
    {
      id: 'chat-atelie-free',
      characterId: 'ch-sertao-maker',
      contactName: 'Veridia Artisanal Crafts',
      contactSubtitle: 'Conta Comercial Verificada',
      contactHandle: '@veridiacrafts',
      avatarInitials: 'VC',
      avatarColor: '#92400E',
      messages: [
        {
          id: 'm-at-1',
          sender: 'Veridia Crafts',
          senderCharacterId: 'ch-sertao-maker',
          timestamp: 'Ontem',
          text: 'Olá! Seu caderno kraft da remessa semanal já foi postado com código VR-4410-CS. Qualquer dúvida estamos por aqui ou na FeiraJá.',
          linkText: 'veridiacrafts.example',
          linkUrl: 'https://veridiacrafts.example',
        },
      ],
    },
    {
      id: 'chat-cleide-followup',
      characterId: 'tia-cleide',
      contactName: 'Tia Cleide',
      contactSubtitle: 'Família',
      avatarInitials: 'TC',
      avatarColor: '#9A3412',
      unlockConditionEventId: 'evt-chat-cleide-agradecimento',
      messages: [
        {
          id: 'm-cl-1',
          sender: 'Tia Cleide',
          senderCharacterId: 'tia-cleide',
          timestamp: 'Agora',
          text: `Oi! Passando só pra agradecer pela ajuda com aquela mensagem esquisita de entrega. Mostrei até para a vizinha como olhar o aplicativo oficial antes de clicar em qualquer coisa!`,
        },
      ],
    },
  ];
}

export function buildPersonalEmails(playerName: string, playerHandle: string): SimulatedEmailItem[] {
  return [
    {
      id: 'em-boas-vindas',
      fromName: 'Central da Mesa Digital',
      fromAddress: 'sistema@mesadigital.example',
      toAddress: `${playerHandle.replace('@', '')}@caixa.example`,
      spfStatus: 'PASS',
      dkimStatus: 'PASS',
      subject: `Sessão pessoal configurada para ${playerName}`,
      timestamp: 'Hoje, 14:00',
      preview: 'Bem-vindo ao ambiente livre do seu computador local.',
      paragraphs: [
        `Olá, ${playerName}. Sua conta local (${playerHandle}) está pronta para navegar pelo índice offline AchaTudo, acompanhar os vídeos da plataforma TelaFio, anotar lembretes e explorar documentos locais.`,
        'Sempre que desejar investigar um caso oficial da campanha, utilize o botão "Central de Casos" na barra superior ou acesse o menu principal.',
      ],
      ctaButton: {
        label: 'Abrir Folha da Rede',
        targetUrl: 'https://folhadarede.example',
      },
    },
    {
      id: 'em-digest-telafio',
      fromName: 'Resumo TelaFio',
      fromAddress: 'resumo@telafio.example',
      toAddress: `${playerHandle.replace('@', '')}@caixa.example`,
      spfStatus: 'PASS',
      dkimStatus: 'PASS',
      subject: 'Destaques da semana em Tecnologia e Maker',
      timestamp: 'Ontem, 20:15',
      preview: 'Novos vídeos de Veridia Hardware Lab e Sertão Maker na grade.',
      paragraphs: [
        'Selecionamos conteúdos recentes de manutenção de hardware, robótica educacional com peças reutilizadas e trilhas sonoras calmas para trabalho noturno.',
      ],
    },
    {
      id: 'em-newsletter-alerta',
      fromName: 'Boletim Folha da Rede',
      fromAddress: 'edicao@folhadarede.example',
      toAddress: `${playerHandle.replace('@', '')}@caixa.example`,
      spfStatus: 'PASS',
      dkimStatus: 'PASS',
      subject: 'Edição Extra: Onda de links falsos de encomenda retida',
      timestamp: 'Agora',
      preview: 'Confira o guia rápido e o vídeo recém-publicado no TelaFio.',
      unlockConditionEventId: 'evt-email-boletim-extra',
      paragraphs: [
        `Olá, ${playerName}. Publicamos um boletim atualizado sobre mensagens urgentes que simulam retenção de pacotes na alfândega.`,
        'Lembre-se de conferir sempre o número do pedido no ambiente oficial da loja antes de tomar qualquer atitude.',
      ],
      ctaButton: {
        label: 'Ler reportagem na Folha da Rede',
        targetUrl: 'https://folhadarede.example',
      },
    },
  ];
}

export function buildPersonalSocialProfiles(
  playerName: string,
  playerHandle: string,
  playerBio: string,
  playerAvatar?: string | null
): SimulatedSocialProfile[] {
  const initials = playerName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0]?.toUpperCase() ?? '')
    .join('') || 'AL';

  return [
    {
      id: 'social-player-self',
      displayName: playerName,
      handle: playerHandle,
      verifiedBadge: false,
      bio: playerBio || 'Explorando notícias, tecnologia e verificação digital.',
      accountCreated: 'Conta local ativa',
      followers: '128',
      following: '94',
      location: 'Brasil',
      websiteUrl: 'https://pedrogabriel.example',
      avatarImage: playerAvatar ?? undefined,
      avatarInitials: initials,
      posts: [
        {
          id: 'sp-self-1',
          timestamp: 'Hoje',
          caption:
            'Organizando os favoritos do navegador e separando canais úteis de tecnologia e música para trabalhar à noite.',
          likes: 14,
          commentsCount: 2,
          comments: [
            {
              id: 'c-s1',
              author: 'Natan Rocha',
              handle: '@natan.suporte',
              text: 'Boa! Se precisar de tópico bom sobre hardware e checagem, tá lá no Fórum Hardware Livre.',
            },
          ],
        },
        {
          id: 'sp-serido-maker',
          timestamp: 'Há 2 horas',
          caption:
            'Finalizamos os testes do carrinho seguidor de linha com sensores infravermelhos na oficina. Documentação completa já está no TelaFio!',
          likes: 86,
          commentsCount: 1,
          comments: [
            {
              id: 'c-s2',
              author: 'Sertão Maker',
              handle: '@sertaomaker',
              text: 'Obrigado a todo mundo que compartilhou as dicas de calibração!',
            },
          ],
        },
        {
          id: 'sp-case-consequence',
          timestamp: 'Agora há pouco',
          caption:
            'Dica que aprendi essa semana: nunca confirmar um Pix antes de ler com calma o nome completo que aparece na tela do banco.',
          likes: 43,
          commentsCount: 1,
          unlockConditionEventId: 'evt-social-dica-pix',
          comments: [
            {
              id: 'c-s3',
              author: 'Lúcia Explica',
              handle: '@luciaexplica',
              text: 'Essa regra simples resolve mais da metade das dúvidas que chegam aqui no canal.',
            },
          ],
        },
      ],
    },
  ];
}

export const WORLD_PERSONAL_RECORDS: SimulatedRecordEntry[] = [
  {
    id: 'rec-world-01',
    category: 'politica_oficial',
    title: 'Guia de Uso Seguro da Mesa Digital',
    subtitle: 'Ambiente Local Offline',
    date: 'Atualizado',
    statusLabel: 'Ativo',
    referenceCode: 'LOCAL-SANDBOX-V2',
    details:
      'Todos os links .example e contas simuladas operam localmente no navegador. Links externos reais para o perfil do criador Pedro Gabriel são sinalizados explicitamente antes de abrir fora do jogo.',
  },
  {
    id: 'rec-world-02',
    category: 'pedido',
    title: 'Caderno Costurado Kraft — Lote Semanal',
    subtitle: 'Veridia Artisanal Crafts ME',
    date: 'Há 4 dias',
    amount: 'R$ 46,00',
    referenceCode: 'AT-4410-RN',
    statusLabel: 'Postado',
    details:
      'Exemplo de registro pessoal legítimo: pedido real com código consistente e loja verificada.',
  },
];
