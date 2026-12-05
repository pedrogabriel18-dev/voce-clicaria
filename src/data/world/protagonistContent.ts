import type {
  CompletedCaseReport,
  GameLanguage,
  PlayerProfile,
  ProtagonistChannelBannerId,
  ProtagonistChannelConfig,
  ProtagonistVideoTopic,
  PublicationTone,
  PulsoDraftDefinition,
  VideoDefinition,
} from '../../types/game';

export interface BannerPresetDefinition {
  id: ProtagonistChannelBannerId;
  label: string;
  gradientClass: string;
  accentHex: string;
}

export function getTelafioBannerPresets(lang: GameLanguage): BannerPresetDefinition[] {
  const isEn = lang === 'en';
  return [
    {
      id: 'workbench_dark',
      label: isEn ? 'Night Workbench' : 'Bancada Noturna',
      gradientClass: 'bg-gradient-to-r from-[#111214] via-[#222529] to-[#191B1E]',
      accentHex: '#E9EAEC',
    },
    {
      id: 'slate_signal',
      label: isEn ? 'Slate Broadcast' : 'Sinal Ardósia',
      gradientClass: 'bg-gradient-to-r from-[#131820] via-[#1F2937] to-[#161D26]',
      accentHex: '#93C5FD',
    },
    {
      id: 'phosphor_grid',
      label: isEn ? 'Green Terminal' : 'Grade Fósforo',
      gradientClass: 'bg-gradient-to-r from-[#0F1714] via-[#182620] to-[#111916]',
      accentHex: '#4FA373',
    },
    {
      id: 'archival_paper',
      label: isEn ? 'Warm Dossier' : 'Dossiê Quente',
      gradientClass: 'bg-gradient-to-r from-[#1F1D1A] via-[#2F2B25] to-[#1B1916]',
      accentHex: '#D97B43',
    },
  ];
}

export function getAllPulsoDraftDefinitions(
  lang: GameLanguage,
  reports: Record<string, CompletedCaseReport>,
  playerName: string
): PulsoDraftDefinition[] {
  const isEn = lang === 'en';
  const firstName = playerName.trim().split(/\s+/)[0] || playerName;

  const case01Report = reports['case-01-oferta-imperdivel'];
  const case02Report = reports['case-02-entrega-pendente'];
  const case05Report = reports['case-05-compra-confirmada'];
  const case08Report = reports['case-08-garantia-de-calcada'];
  const case10Report = reports['case-10-o-recorte-viral'];
  const case11Report = reports['case-11-versoes-cruzadas'];

  const defs: PulsoDraftDefinition[] = [];

  if (case01Report) {
    if (case01Report.isCorrect) {
      defs.push({
        id: 'draft-case01-flash',
        caseId: 'case-01-oferta-imperdivel',
        title: isEn
          ? 'Flash-sale Pix mismatch warning'
          : 'Alerta sobre liquidação falsa e Pix de terceiro',
        summary: isEn
          ? 'Based on your investigation of Case 01 (Unmissable Deal).'
          : 'Baseado na sua investigação do Caso 01 (Oferta Imperdível).',
        variants: {
          informative: {
            tone: 'informative',
            label: isEn ? 'Informative' : 'Informativo',
            topicTag: isEn ? '#CheckThePixName' : '#ConfereORecebedor',
            text: isEn
              ? 'Checked an "80% off" audio store today: domain registered 6 days ago, copied CNPJ in footer, and Pix routed to an unrelated person. Always read the bank confirmation screen before typing your PIN.'
              : 'Analisei hoje uma loja com "80% de desconto": domínio criado há 6 dias, CNPJ copiado no rodapé e Pix indo para CPF/terceiro estranho. Leia a tela do recebedor no banco antes de confirmar.',
            replies: isEn
              ? [
                  {
                    id: 'rep-c01-i1',
                    authorName: 'Lúcia Explica',
                    authorHandle: '@luciaexplica',
                    characterId: 'ch-lucia-explica',
                    verified: true,
                    timestampLabel: '4m',
                    text: 'Cleanest three-step summary possible. Domain age + recipient mismatch never fail as early flags.',
                  },
                  {
                    id: 'rep-c01-i2',
                    authorName: 'Renato Moraes',
                    authorHandle: '@renatom',
                    characterId: 'renato-moraes',
                    timestampLabel: '2m',
                    text: 'Wait—some legitimate tiny neighborhood shops also use the owner’s personal Pix though, right? Context still matters.',
                  },
                ]
              : [
                  {
                    id: 'rep-c01-i1',
                    authorName: 'Lúcia Explica',
                    authorHandle: '@luciaexplica',
                    characterId: 'ch-lucia-explica',
                    verified: true,
                    timestampLabel: 'há 4 min',
                    text: 'Resumo direto ao ponto. Idade do domínio + recebedor divergente seguem sendo os sinais mais rápidos.',
                  },
                  {
                    id: 'rep-c01-i2',
                    authorName: 'Renato Moraes',
                    authorHandle: '@renatom',
                    characterId: 'renato-moraes',
                    timestampLabel: 'há 2 min',
                    text: 'Mas loja bem pequena de bairro às vezes usa o Pix do próprio dono, né? Vale sempre cruzar com o resto antes de cravar.',
                  },
                ],
            forumThreadUpdate: {
              threadId: 'ft-react-case01-pulso',
              communitySlug: 'ComprasOnline',
              flair: isEn ? 'Community Note' : 'Nota da Comunidade',
              title: isEn
                ? `Pulso checklist by ${firstName} sparks debate on cloned storefront footers`
                : `Checklist de ${firstName} no Pulso abre debate sobre rodapés clonados em lojas`,
              body: isEn
                ? `Readers on Pulso highlighted ${firstName}'s breakdown of domain age vs copied CNPJ footers. Members added reminders to compare legitimate solo entrepreneurs' Pix keys vs completely fabricated outlet domains.`
                : `Leitores comentaram a síntese de ${firstName} comparando idade do domínio com CNPJ copiado no rodapé. Pessoal reforçou também a diferença entre MEI de bairro e vitrine relâmpago recém-registrada.`,
            },
          },
          cautious: {
            tone: 'cautious',
            label: isEn ? 'Cautious' : 'Cauteloso',
            topicTag: isEn ? 'Digital Safety' : 'Segurança Digital',
            text: isEn
              ? 'If an ad gives you 12 minutes to pay by Pix at 75% below retail, pause for 30 seconds: inspect the URL after https:// and look up the tax ID before trusting the countdown.'
              : 'Se um anúncio te dá 12 minutos para pagar no Pix com 75% de desconto, pare por 30 segundos: confira o domínio depois do https:// e consulte o CNPJ antes de obedecer ao cronômetro.',
            replies: isEn
              ? [
                  {
                    id: 'rep-c01-c1',
                    authorName: 'Natan Rocha',
                    authorHandle: '@natan.suporte',
                    characterId: 'natan-rocha',
                    verified: true,
                    timestampLabel: '5m',
                    text: 'Artificial countdowns are almost always engineered so you skip comparing prices elsewhere.',
                  },
                ]
              : [
                  {
                    id: 'rep-c01-c1',
                    authorName: 'Natan Rocha',
                    authorHandle: '@natan.suporte',
                    characterId: 'natan-rocha',
                    verified: true,
                    timestampLabel: 'há 5 min',
                    text: 'Cronômetro falso na vitrine serve justamente para você não ter calma de pesquisar a loja fora dali.',
                  },
                ],
          },
          personal: {
            tone: 'personal',
            label: isEn ? 'Personal' : 'Pessoal',
            topicTag: isEn ? 'Daily Check' : 'Na Rede',
            text: isEn
              ? 'Helped a family friend avoid sending R$ 390 to an overnight cloned shop today. Funny how simply reading the actual bank payee screen saves people from week-long headaches.'
              : 'Ajudei um conhecido hoje a não mandar R$ 390 para uma loja clonada criada ontem. Impressionante como ler com calma a tela final do banco evita dor de cabeça.',
            replies: isEn
              ? [
                  {
                    id: 'rep-c01-p1',
                    authorName: 'Camila S.',
                    authorHandle: '@camilasouza',
                    characterId: 'camila-souza',
                    timestampLabel: '3m',
                    text: 'That calm pause saved my cousin last month too. Screenshots in family groups really spread those deals fast.',
                  },
                ]
              : [
                  {
                    id: 'rep-c01-p1',
                    authorName: 'Camila S.',
                    authorHandle: '@camilasouza',
                    characterId: 'camila-souza',
                    timestampLabel: 'há 3 min',
                    text: 'Esses anúncios correm rápido em grupo de família mesmo. Boa orientação sem assustar ninguém.',
                  },
                ],
          },
        },
      });
    } else {
      defs.push({
        id: 'draft-case01-lesson',
        caseId: 'case-01-oferta-imperdivel',
        title: isEn
          ? 'Reflections on verifying flash storefronts'
          : 'Reflexão sobre checagem de lojas relâmpago',
        summary: isEn
          ? 'Follow-up reflection after reviewing Case 01 details.'
          : 'Reflexão após revisar os sinais do Caso 01.',
        variants: {
          informative: {
            tone: 'informative',
            label: isEn ? 'Informative' : 'Informativo',
            topicTag: isEn ? 'Digital Safety' : 'Segurança Digital',
            text: isEn
              ? 'Lesson from reviewing flash-sale links today: never take a sleek page or valid-looking footer CNPJ at face value without checking domain age and the Pix beneficiary name.'
              : 'Lição ao revisar anúncios relâmpago hoje: visual caprichado e CNPJ no rodapé não bastam sem checar idade do domínio e titularidade do recebedor no Pix.',
            replies: isEn
              ? [
                  {
                    id: 'rep-c01w-i1',
                    authorName: 'Natan Rocha',
                    authorHandle: '@natan.suporte',
                    characterId: 'natan-rocha',
                    verified: true,
                    timestampLabel: '4m',
                    text: 'Cross-checking tool records against the checkout screen is what closes the loop. Always worth a second look.',
                  },
                ]
              : [
                  {
                    id: 'rep-c01w-i1',
                    authorName: 'Natan Rocha',
                    authorHandle: '@natan.suporte',
                    characterId: 'natan-rocha',
                    verified: true,
                    timestampLabel: 'há 4 min',
                    text: 'Cruzar o domínio com os dados do recebedor antes de fechar o parecer evita deixar pista passar batido.',
                  },
                ],
          },
          cautious: {
            tone: 'cautious',
            label: isEn ? 'Cautious' : 'Cauteloso',
            topicTag: isEn ? 'Daily Check' : 'Na Rede',
            text: isEn
              ? 'Reminder to myself and friends: when a storefront feels rushed or confusing, treat every unverified link as a reason to pause before ruling one way or the other.'
              : 'Lembrete para mim e para o pessoal daqui: quando uma oferta parece apressada ou confusa, vale conferir duas vezes cada registro antes de bater o martelo.',
            replies: [],
          },
          personal: {
            tone: 'personal',
            label: isEn ? 'Personal' : 'Pessoal',
            topicTag: isEn ? 'Desk Note' : 'Bancada',
            text: isEn
              ? 'Re-reading how small clues hide inside payment footers and customer reviews. Taking notes so I don’t overlook mismatched receipts next time.'
              : 'Revisando como detalhes pequenos ficam escondidos no rodapé de pagamento e nas avaliações. Anotando aqui na bancada para não deixar passar.',
            replies: [],
          },
        },
      });
    }
  }

  if (case02Report) {
    defs.push({
      id: 'draft-case02-parcel',
      caseId: 'case-02-entrega-pendente',
      title: isEn
        ? 'Fake customs & held-parcel fee alerts'
        : 'Avisos urgentes de taxa em encomenda retida',
      summary: isEn
        ? 'Practical guidance unlocked from Case 02 (Pending Delivery).'
        : 'Orientação prática desbloqueada após o Caso 02.',
      variants: {
        informative: {
          tone: 'informative',
          label: isEn ? 'Informative' : 'Informativo',
          topicTag: isEn ? 'Consumer Watch' : 'Consumo Online',
          text: isEn
            ? 'Received an SMS claiming your package is held and needs a fee within 2 hours? Don’t tap the link in the text. Open the actual store or carrier app where you bought it and compare the tracking code.'
            : 'Chegou SMS dizendo que sua compra ficou retida e vence taxa em 2 horas? Não clique no link da mensagem. Abra o aplicativo real da loja onde comprou e confira o código de rastreio por lá.',
          replies: isEn
            ? [
                {
                  id: 'rep-c02-i1',
                  authorName: 'Lúcia Explica',
                  authorHandle: '@luciaexplica',
                  characterId: 'ch-lucia-explica',
                  verified: true,
                  timestampLabel: '6m',
                  text: 'Timing those texts right after busy shopping weeks makes them catch tired shoppers off guard.',
                },
              ]
            : [
                {
                  id: 'rep-c02-i1',
                  authorName: 'Lúcia Explica',
                  authorHandle: '@luciaexplica',
                  characterId: 'ch-lucia-explica',
                  verified: true,
                  timestampLabel: 'há 6 min',
                  text: 'Mandar isso justamente na semana em que todo mundo espera caixa faz muita gente abrir sem desconfiar.',
                },
              ],
        },
        cautious: {
          tone: 'cautious',
          label: isEn ? 'Cautious' : 'Cauteloso',
          topicTag: isEn ? 'Digital Safety' : 'Segurança Digital',
          text: isEn
            ? 'Watch out for short domains mimicking postal services and emails failing SPF/DKIM checks. When unsure about a delivery fee, check directly in your order history.'
            : 'Olho vivo com links encurtados imitando transportadora e e-mails falhando autenticação. Na dúvida sobre taxa de frete, consulte apenas o histórico oficial do pedido.',
          replies: [],
        },
        personal: {
          tone: 'personal',
          label: isEn ? 'Personal' : 'Pessoal',
          topicTag: isEn ? 'Daily Check' : 'Cotidiano',
          text: isEn
            ? 'Cleared up Aunt Cleide’s "held package" worry in two minutes by comparing her real receipt against the weird SMS link. Family chats need more calm checks like that.'
            : 'Resolvi a preocupação de encomenda retida em dois minutos só comparando o recibo original da compra com o link estranho do SMS. Faz diferença explicar com calma em casa.',
          replies: [],
        },
      },
    });
  }

  if (case05Report) {
    if (case05Report.isCorrect) {
      defs.push({
        id: 'draft-case05-honest-shop',
        caseId: 'case-05-compra-confirmada',
        title: isEn
          ? 'Plain design is not proof of fraud'
          : 'Site modesto não é prova automática de golpe',
        summary: isEn
          ? 'Unlocked after verifying Case 05 (Confirmed Purchase).'
          : 'Desbloqueado após validar o Caso 05 (Compra Confirmada).',
        variants: {
          informative: {
            tone: 'informative',
            label: isEn ? 'Informative' : 'Informativo',
            topicTag: isEn ? 'Small Business' : 'Comércio Local',
            text: isEn
              ? 'Not every simple site is a trap: checked a modest neighborhood shop today with consistent CNPJ records, honest dispatch lead times, and a valid receipt. Verify facts before flagging legitimate businesses.'
              : 'Nem todo site simples é fraude: conferi hoje uma loja pequena modesta com CNPJ consistente, prazo realista de envio e comprovante batendo certo. Vale checar os dados antes de acusar comércio honesto.',
            replies: isEn
              ? [
                  {
                    id: 'rep-c05-i1',
                    authorName: 'Veridia Artisanal Crafts',
                    authorHandle: '@atelieserido',
                    characterId: 'ch-sertao-maker',
                    verified: true,
                    timestampLabel: '7m',
                    text: 'Thank you for saying that out loud! Small workshops rely on fair verification instead of snap judgment.',
                  },
                  {
                    id: 'rep-c05-i2',
                    authorName: 'Natan Rocha',
                    authorHandle: '@natan.suporte',
                    characterId: 'natan-rocha',
                    verified: true,
                    timestampLabel: '3m',
                    text: 'Visual polish is cheap to fake; transparent tax IDs and realistic timelines are much harder to forge.',
                  },
                ]
              : [
                  {
                    id: 'rep-c05-i1',
                    authorName: 'Veridia Artisanal Crafts',
                    authorHandle: '@atelieserido',
                    characterId: 'ch-sertao-maker',
                    verified: true,
                    timestampLabel: 'há 7 min',
                    text: 'Obrigado por falar isso! Pequenos ateliês dependem de conferência justa para não sofrerem alarme falso.',
                  },
                  {
                    id: 'rep-c05-i2',
                    authorName: 'Natan Rocha',
                    authorHandle: '@natan.suporte',
                    characterId: 'natan-rocha',
                    verified: true,
                    timestampLabel: 'há 3 min',
                    text: 'Visual bonito qualquer golpista copia; CNPJ consistente e prazo realista falam muito mais alto.',
                  },
                ],
          },
          cautious: {
            tone: 'cautious',
            label: isEn ? 'Cautious' : 'Cauteloso',
            topicTag: isEn ? 'Digital Safety' : 'Segurança Digital',
            text: isEn
              ? 'Skepticism works best with balance: distrust miracles and rushed countdowns, yes—but check registration history and headers before ruling out modest small shops.'
              : 'Ceticismo bom tem equilíbrio: desconfie de milagre e contagem regressiva, mas confira registro e comprovante antes de condenar loja pequena simples.',
            replies: [],
          },
          personal: {
            tone: 'personal',
            label: isEn ? 'Personal' : 'Pessoal',
            topicTag: isEn ? 'Desk Note' : 'Na Rede',
            text: isEn
              ? 'Honestly felt relieved verifying a real purchase today after seeing so many clone scams. Turns out calm verification confirms honest work too.'
              : 'Deu até alívio confirmar hoje uma compra legítima no meio de tanto clone suspeito. Conferir com calma também serve para reconhecer quem trabalha sério.',
            replies: [],
          },
        },
      });
    } else {
      defs.push({
        id: 'draft-case05-caution',
        caseId: 'case-05-compra-confirmada',
        title: isEn
          ? 'Avoiding false alarms on small shops'
          : 'Evitando alarme falso contra lojas modestas',
        summary: isEn
          ? 'Notes on separating plain templates from genuine fraud signals.'
          : 'Anotação sobre diferenciar site simples de fraude real.',
        variants: {
          informative: {
            tone: 'informative',
            label: isEn ? 'Informative' : 'Informativo',
            topicTag: isEn ? 'Small Business' : 'Comércio Local',
            text: isEn
              ? 'Reminder from today: modest website layouts can still belong to real registered businesses. Always verify CNPJ consistency and email authentication before judging.'
              : 'Aprendizado de hoje: visual simples não prova má-fé sozinho. Conferir CNPJ ativo e autenticação do remetente evita condenar comércio pequeno legítimo.',
            replies: [],
          },
          cautious: {
            tone: 'cautious',
            label: isEn ? 'Cautious' : 'Cauteloso',
            topicTag: isEn ? 'Digital Safety' : 'Segurança Digital',
            text: isEn
              ? 'When doubts come up about a small storefront, cross-check domain history and official order codes instead of guessing based on aesthetics.'
              : 'Quando bater dúvida numa loja menor, cruze idade do domínio e registro oficial antes de rotular pelo layout.',
            replies: [],
          },
          personal: {
            tone: 'personal',
            label: isEn ? 'Personal' : 'Pessoal',
            topicTag: isEn ? 'Desk Note' : 'Bancada',
            text: isEn
              ? 'Note on my desk today: skepticism shouldn’t turn into paranoia. Slowing down helps spot honest sellers too.'
              : 'Anotado aqui na bancada: ceticismo não pode virar paranoia. Olhar com calma ajuda a reconhecer lojas honestas também.',
            replies: [],
          },
        },
      });
    }
  }

  if (case08Report) {
    defs.push({
      id: 'draft-case08-repair',
      caseId: 'case-08-garantia-de-calcada',
      title: isEn
        ? 'Checking repair quotes and service warranty'
        : 'Conferindo orçamento técnico e garantia real',
      summary: isEn
        ? 'Field advice unlocked from Case 08 (Sidewalk Warranty).'
        : 'Dica prática desbloqueada após o Caso 08 (Garantia de Calçada).',
      variants: {
        informative: {
          tone: 'informative',
          label: isEn ? 'Informative' : 'Informativo',
          topicTag: isEn ? 'Hardware' : 'Hardware & Bancada',
          text: isEn
            ? 'Before paying extra fees to a roadside repair shop: demand itemized diagnostics, official receipt matching the service tax ID, and written warranty terms.'
            : 'Antes de pagar taxa extra apressada em assistência: peça diagnóstico detalhado, nota compatível com o CNPJ da loja e termo claro de garantia.',
          replies: isEn
            ? [
                {
                  id: 'rep-c08-i1',
                  authorName: 'Veridia Hardware Lab',
                  authorHandle: '@oficinaserido',
                  characterId: 'ch-oficina-caico',
                  timestampLabel: '8m',
                  text: 'Amen to that. Honest benches explain parts upfront and put warranty terms in writing.',
                },
              ]
            : [
                {
                  id: 'rep-c08-i1',
                  authorName: 'Veridia Hardware Lab',
                  authorHandle: '@oficinaserido',
                  characterId: 'ch-oficina-caico',
                  timestampLabel: 'há 8 min',
                  text: 'Bancada séria explica peça antes de trocar e entrega garantia escrita junto com o recibo.',
                },
              ],
        },
        cautious: {
          tone: 'cautious',
          label: isEn ? 'Cautious' : 'Cauteloso',
          topicTag: isEn ? 'Consumer Watch' : 'Consumo Online',
          text: isEn
            ? 'Vague "board oxidation" charges with no written quote or matched invoice should always pause before payment.'
            : 'Cobrança vaga sem ordem de serviço assinada nem nota fiscal correspondente merece pausa imediata antes do pagamento.',
          replies: [],
        },
        personal: {
          tone: 'personal',
          label: isEn ? 'Personal' : 'Pessoal',
          topicTag: isEn ? 'Bench Log' : 'Bancada',
          text: isEn
            ? 'Good reminder why transparent local benches like Veridia Lab post their diagnostics openly. Makes crooked middlemen stick out immediately.'
            : 'Bom lembrete de por que oficinas transparentes postam seus passos na bancada. Fica fácil notar quem inventa desculpa na hora.',
          replies: [],
        },
      },
    });
  }

  if (case10Report) {
    defs.push({
      id: 'draft-case10-clip',
      caseId: 'case-10-o-recorte-viral',
      title: isEn
        ? 'How 12-second cropped clips distort context'
        : 'Como recortes de 12 segundos distorcem o contexto',
      summary: isEn
        ? 'Media literacy note unlocked from Case 10 (The Viral Clip).'
        : 'Nota de checagem desbloqueada após o Caso 10 (O Recorte Viral).',
      variants: {
        informative: {
          tone: 'informative',
          label: isEn ? 'Informative' : 'Informativo',
          topicTag: isEn ? 'Field Report' : 'Checagem',
          text: isEn
            ? 'Looked up the full broadcast behind a dramatic 12-second clip circulating this week. Cropped out the date and full sentence—watching the uncut original settled the rumor fast.'
            : 'Busquei hoje a gravação inteira por trás de um recorte dramático de 12 segundos que circulava nos grupos. Cortaram a data e a frase seguinte — o original completo encerra o boato.',
          replies: isEn
            ? [
                {
                  id: 'rep-c10-i1',
                  authorName: 'Folha da Rede',
                  authorHandle: '@folhadarede',
                  characterId: 'ch-ponto-digital',
                  verified: true,
                  timestampLabel: '5m',
                  text: 'Checking timestamps and uncut broadcasts remains the fastest antidote to out-of-context clips.',
                },
              ]
            : [
                {
                  id: 'rep-c10-i1',
                  authorName: 'Folha da Rede',
                  authorHandle: '@folhadarede',
                  characterId: 'ch-ponto-digital',
                  verified: true,
                  timestampLabel: 'há 5 min',
                  text: 'Conferir a data da transmissão e ouvir os segundos antes e depois desmonta quase todo boato viral.',
                },
              ],
          forumThreadUpdate: {
            threadId: 'ft-react-case10-pulso',
            communitySlug: 'SegurancaDigital',
            flair: isEn ? 'Source Check' : 'Checagem de Fonte',
            title: isEn
              ? `${firstName} traced viral 12s utility clip back to uncut broadcast archive`
              : `${firstName} compara recorte viral de 12s com transmissão completa no arquivo`,
            body: isEn
              ? `Following a brief thread by ${firstName} (${playerName}) on Pulso, users shared quick tips for checking audio cuts, timestamps, and original channel uploads before reposting breaking clips.`
              : `A partir de uma postagem de ${firstName} no Pulso, leitores trocaram dicas simples para detectar cortes bruscos de áudio e localizar o vídeo original completo antes de encaminhar clipes curtos.`,
          },
        },
        cautious: {
          tone: 'cautious',
          label: isEn ? 'Cautious' : 'Cauteloso',
          topicTag: isEn ? 'Digital Safety' : 'Segurança Digital',
          text: isEn
            ? 'No date, no full channel header, and urgent music under a cropped screen? Pause before forwarding until you locate the unedited source.'
            : 'Vídeo sem data visível, sem crédito do canal e com frase cortada no meio? Segure o encaminhamento até achar a fonte original.',
          replies: [],
        },
        personal: {
          tone: 'personal',
          label: isEn ? 'Personal' : 'Pessoal',
          topicTag: isEn ? 'Daily Check' : 'Na Rede',
          text: isEn
            ? 'Ten minutes searching the full video saved an entire neighborhood thread from panicking over old schedule news.'
            : 'Dez minutos procurando o vídeo completo evitaram alarde atoa no grupo por causa de comunicado antigo cortado.',
          replies: [],
        },
      },
    });
  }

  if (case11Report) {
    defs.push({
      id: 'draft-case11-timeline',
      caseId: 'case-11-versoes-cruzadas',
      title: isEn
        ? 'Keeping contract timestamps to refute false bills'
        : 'Linha do tempo e contratos contra cobrança abusiva',
      summary: isEn
        ? 'Practical record-keeping note unlocked from Case 11.'
        : 'Nota prática desbloqueada após o Caso 11 (Versões Cruzadas).',
      variants: {
        informative: {
          tone: 'informative',
          label: isEn ? 'Informative' : 'Informativo',
          topicTag: isEn ? 'Records' : 'Registros',
          text: isEn
            ? 'When two parties give conflicting stories over a charge, saved cancellation timestamps and signed logs settle facts cleanly.'
            : 'Quando aparecem versões conflitantes sobre uma cobrança, protocolos de cancelamento datados e contratos salvos resolvem a dúvida sem gritaria.',
          replies: [],
        },
        cautious: {
          tone: 'cautious',
          label: isEn ? 'Cautious' : 'Cauteloso',
          topicTag: isEn ? 'Digital Safety' : 'Segurança Digital',
          text: isEn
            ? 'Never accept intimidation threats over "breach fees" without laying original signed terms side by side with payment dates.'
            : 'Nunca aceite ameaça imediata de multa sem colocar lado a lado o contrato original e as datas registradas.',
          replies: [],
        },
        personal: {
          tone: 'personal',
          label: isEn ? 'Personal' : 'Pessoal',
          topicTag: isEn ? 'Desk Note' : 'Bancada',
          text: isEn
            ? 'Organizing local PDFs and dated receipts feels tedious until a timeline dispute shows up. Glad I keep files tidy on this desk.'
            : 'Guardar comprovante e protocolo com data parece exagero até surgir uma cobrança torta. Vale muito manter a pasta organizada.',
          replies: [],
        },
      },
    });
  }

  return defs;
}

export function getAllVideoTopics(lang: GameLanguage): ProtagonistVideoTopic[] {
  const isEn = lang === 'en';
  return [
    {
      id: 'topic-case01-vitrines',
      caseId: 'case-01-oferta-imperdivel',
      title: isEn
        ? 'Anatomy of a Fake Flash Storefront: Domain Age & Third-Party Pix'
        : 'Anatomia de uma vitrine falsa: domínio recente e Pix de terceiro',
      description: isEn
        ? 'Compact breakdown of how cloned deal pages pair copied CNPJ footers with countdown timers—and three fast checks on your desk.'
        : 'Análise direta de como vitrines falsas misturam CNPJ copiado no rodapé com cronômetro de urgência — e três checagens rápidas antes de pagar.',
      category: 'Segurança Digital',
      durationSec: 44,
      accentColor: '#E11D48',
      audioMood: 'tech',
      tags: isEn ? ['flash-deal', 'pix', 'whois', 'guide'] : ['oferta', 'pix', 'whois', 'guia'],
      viewsCount: 1420,
      likesBase: 164,
      scenes: [
        {
          id: 'p1-s1',
          durationRatio: 0.34,
          visual: 'browser_demo',
          accentColor: '#E11D48',
          headline: isEn ? '80% off + ticking 10-minute clock' : '80% de desconto + relógio de 10 minutos',
          subline: isEn
            ? 'Why urgency banners try to stop you from inspecting the URL.'
            : 'Por que banners urgentes tentam impedir você de ler o endereço.',
          caption: isEn
            ? 'Whenever a storefront tries to rush checkout in minutes, pause and inspect the domain name first.'
            : 'Sempre que uma vitrine tenta acelerar seu pagamento em minutos, pare primeiro para olhar o domínio.',
          chatterMood: 'serious',
        },
        {
          id: 'p1-s2',
          durationRatio: 0.33,
          visual: 'terminal',
          accentColor: '#F59E0B',
          headline: isEn ? 'WHOIS age & copied footer tax ID' : 'Idade do domínio e CNPJ copiado',
          subline: isEn
            ? 'Domain created days ago vs claims of years in retail.'
            : 'Site registrado há dias dizendo existir há anos.',
          caption: isEn
            ? 'A real shop CNPJ in the footer can still be stolen. Check whether domain age and payee name match.'
            : 'Um CNPJ válido no rodapé ainda pode ser copiado de outra empresa. Veja se domínio e recebedor batem.',
          chatterMood: 'curious',
        },
        {
          id: 'p1-s3',
          durationRatio: 0.33,
          visual: 'desk',
          accentColor: '#10B981',
          headline: isEn ? 'Read the Pix payee screen calmly' : 'Leia a tela do recebedor no Pix',
          subline: isEn
            ? 'If the recipient belongs to an unrelated person, cancel immediately.'
            : 'Se o recebedor for pessoa aleatória sem relação com a loja, cancele na hora.',
          caption: isEn
            ? 'Thirty seconds checking domain and beneficiary blocks almost every flash-sale trap.'
            : 'Trinta segundos conferindo endereço e recebedor barram quase toda armadilha de oferta.',
          chatterMood: 'casual',
        },
      ],
      comments: [
        {
          id: 'pcm-01a',
          characterId: 'ch-lucia-explica',
          author: 'Lúcia Explica',
          handle: '@luciaexplica',
          timestampLabel: isEn ? '14 min ago' : 'há 14 min',
          text: isEn
            ? 'Super crisp breakdown! Loving seeing your workbench perspective here on TelaFio.'
            : 'Explicação muito limpa e direta! Ótimo ver seus registros aqui no TelaFio.',
          likes: 42,
          isPinned: true,
        },
        {
          id: 'pcm-01b',
          characterId: 'renato-moraes',
          author: 'Renato Moraes',
          handle: '@renatom',
          timestampLabel: isEn ? '8 min ago' : 'há 8 min',
          text: isEn
            ? 'Bookmarking this clip for my parents before weekend flash ads start popping up again.'
            : 'Salvando esse vídeo pra mandar pros meus pais antes que apareçam anúncios de fim de semana.',
          likes: 18,
        },
      ],
    },
    {
      id: 'topic-case02-taxas',
      caseId: 'case-02-entrega-pendente',
      title: isEn
        ? 'Why "Held Parcel Fee" Texts Depend on Panic & Short Links'
        : 'Por que cobranças falsas de "encomenda retida" apostam no susto',
      description: isEn
        ? 'Comparing spoofed delivery SMS notices against your actual merchant order receipt.'
        : 'Comparando mensagens falsas de taxa de entrega com o recibo verdadeiro dentro do aplicativo da loja.',
      category: 'Segurança Digital',
      durationSec: 42,
      accentColor: '#0EA5E9',
      audioMood: 'alert',
      tags: isEn ? ['parcel', 'sms', 'headers'] : ['encomenda', 'sms', 'rastreio'],
      viewsCount: 980,
      likesBase: 118,
      scenes: [
        {
          id: 'p2-s1',
          durationRatio: 0.35,
          visual: 'news_desk',
          accentColor: '#0EA5E9',
          headline: isEn ? 'The unexpected SMS arrival' : 'O SMS inesperado no meio do dia',
          subline: isEn
            ? 'Counting down 2 hours before "returning your package".'
            : 'Ameaçando devolver o pacote se não pagar em 2 horas.',
          caption: isEn
            ? 'Scammers bank on catching people who actually ordered something online recently.'
            : 'Quem acabou de fazer uma compra cai fácil no susto quando lê um código parecido.',
          chatterMood: 'serious',
        },
        {
          id: 'p2-s2',
          durationRatio: 0.35,
          visual: 'browser_demo',
          accentColor: '#10B981',
          headline: isEn ? 'Check inside the real merchant app' : 'Consulte dentro do app oficial',
          subline: isEn
            ? 'Official fees show inside your verified order tracking panel.'
            : 'Taxas reais aparecem no painel de pedidos da própria loja.',
          caption: isEn
            ? 'Never tap payment buttons inside SMS or random chats—open the original purchase record.'
            : 'Nunca pague direto pelo link do texto — abra sempre a compra original na loja.',
          chatterMood: 'curious',
        },
        {
          id: 'p2-s3',
          durationRatio: 0.3,
          visual: 'desk',
          accentColor: '#0EA5E9',
          headline: isEn ? 'Warn family calmly' : 'Avise familiares com clareza',
          subline: isEn
            ? 'One quick comparison saves peace of mind.'
            : 'Uma comparação rápida evita prejuízo em casa.',
          caption: isEn
            ? 'Once you check the official tracking code, the doubt disappears right away.'
            : 'Depois que se confere o rastreio verdadeiro, a dúvida acaba na hora.',
          chatterMood: 'casual',
        },
      ],
      comments: [
        {
          id: 'pcm-02a',
          characterId: 'natan-rocha',
          author: 'Natan Rocha',
          handle: '@natan.suporte',
          timestampLabel: isEn ? '21 min ago' : 'há 21 min',
          text: isEn
            ? 'Highlighting SMS shorteners next to verified order receipts is super clear.'
            : 'Comparar o link curto do SMS com o pedido real na loja deixa tudo óbvio.',
          likes: 27,
          isPinned: true,
        },
      ],
    },
    {
      id: 'topic-case05-comercio',
      caseId: 'case-05-compra-confirmada',
      title: isEn
        ? 'Plain Websites Aren’t Always Traps: Verifying Honest Small Shops'
        : 'Site simples não é fraude: como validar pequenas lojas honestas',
      description: isEn
        ? 'Learning to balance skepticism with fair evidence by checking tax ID consistency, realistic shipping timelines, and order receipts.'
        : 'Como equilibrar ceticismo e justiça ao conferir CNPJ consistente, prazos realistas e comprovantes de comércios pequenos.',
      category: 'Cotidiano',
      durationSec: 46,
      accentColor: '#D97706',
      audioMood: 'chill',
      tags: isEn ? ['small-shop', 'cnpj', 'fair-check'] : ['comercio', 'cnpj', 'checagem'],
      viewsCount: 1140,
      likesBase: 149,
      scenes: [
        {
          id: 'p5-s1',
          durationRatio: 0.34,
          visual: 'workshop',
          accentColor: '#D97706',
          headline: isEn ? 'Modest templates vs flashy clones' : 'Site simples vs vitrine exagerada',
          subline: isEn
            ? 'Not every neighborhood shop can afford an enterprise storefront.'
            : 'Nem toda papelaria ou oficina tem verba para site luxuoso.',
          caption: isEn
            ? 'Judging solely by layout creates false alarms against honest small businesses.'
            : 'Julgar só pela aparência simples gera falso alarme contra negócios pequenos sérios.',
          chatterMood: 'casual',
        },
        {
          id: 'p5-s2',
          durationRatio: 0.33,
          visual: 'terminal',
          accentColor: '#10B981',
          headline: isEn ? 'Signals that actually matter' : 'Os sinais que realmente importam',
          subline: isEn
            ? 'Matched tax ID, realistic crafting lead times, and passing email headers.'
            : 'CNPJ coerente, prazo realista de produção e cabeçalho SPF/DKIM válido.',
          caption: isEn
            ? 'Look at documentation and realistic delivery promises—not superficial CSS polish.'
            : 'Olhe para a consistência dos documentos e prazos, não apenas para o visual.',
          chatterMood: 'curious',
        },
        {
          id: 'p5-s3',
          durationRatio: 0.33,
          visual: 'desk',
          accentColor: '#D97706',
          headline: isEn ? 'Skepticism without paranoia' : 'Ceticismo sem paranoia',
          subline: isEn
            ? 'Evidence works both to warn against traps and to clear honest shops.'
            : 'Evidência serve tanto para barrar golpe quanto para confirmar trabalho honesto.',
          caption: isEn
            ? 'Good verification protects both consumers and small creators.'
            : 'Boa checagem protege quem compra e quem vende direito.',
          chatterMood: 'casual',
        },
      ],
      comments: [
        {
          id: 'pcm-05a',
          characterId: 'ch-sertao-maker',
          author: 'Veridia Artisanal Crafts',
          handle: '@atelieserido',
          timestampLabel: isEn ? '11 min ago' : 'há 11 min',
          text: isEn
            ? 'So good seeing creators talk about verifying small businesses fairly.'
            : 'Muito bom ver alguém explicando como validar loja pequena sem injustiça!',
          likes: 53,
          isPinned: true,
        },
        {
          id: 'pcm-05b',
          characterId: 'bruno-teixeira',
          author: 'Bruno Teixeira',
          handle: '@brunotx',
          timestampLabel: isEn ? '4 min ago' : 'há 4 min',
          text: isEn
            ? 'That distinction between realistic 3-day prep and impossible "1-hour delivery" clicked for me.'
            : 'Essa diferença entre prazo realista e promessa impossível explica tudo.',
          likes: 16,
        },
      ],
    },
    {
      id: 'topic-case08-garantia',
      caseId: 'case-08-garantia-de-calcada',
      title: isEn
        ? 'Repair Bench Checklist: Invoices, Parts & Real Warranty'
        : 'Assistência técnica na ponta do lápis: nota fiscal e garantia real',
      description: isEn
        ? 'What to request before authorizing repairs or warranty add-ons so vague diagnoses don’t cost extra.'
        : 'O que pedir por escrito antes de aprovar reparo ou taxa surpresa em assistência técnica.',
      category: 'Tecnologia',
      durationSec: 44,
      accentColor: '#3B82F6',
      audioMood: 'maker',
      tags: isEn ? ['hardware', 'warranty', 'repair'] : ['hardware', 'garantia', 'assistencia'],
      viewsCount: 830,
      likesBase: 92,
      scenes: [
        {
          id: 'p8-s1',
          durationRatio: 0.34,
          visual: 'workshop',
          accentColor: '#3B82F6',
          headline: isEn ? 'When a quote sounds deliberately vague' : 'Quando o orçamento vem vago demais',
          subline: isEn
            ? 'Sudden "mandatory extra fee" outside original order.'
            : 'Taxa surpresa sem diagnóstico claro nem documento.',
          caption: isEn
            ? 'Legitimate shops record serials, exact parts replaced, and warranty coverage upfront.'
            : 'Oficinas corretas registram série, peças trocadas e cobertura antes de cobrar.',
          chatterMood: 'serious',
        },
        {
          id: 'p8-s2',
          durationRatio: 0.33,
          visual: 'desk',
          accentColor: '#10B981',
          headline: isEn ? 'Demand itemized receipt & matching tax ID' : 'Exija nota detalhada e CNPJ batendo',
          subline: isEn
            ? 'Compare paper invoice against the store on your bank receipt.'
            : 'Compare a ordem impressa com o recebedor financeiro.',
          caption: isEn
            ? 'Written service logs leave zero room for sudden "hallway warranty" excuses.'
            : 'Registro escrito fecha a brecha de garantia informal sem respaldo.',
          chatterMood: 'curious',
        },
        {
          id: 'p8-s3',
          durationRatio: 0.33,
          visual: 'terminal',
          accentColor: '#3B82F6',
          headline: isEn ? 'Keep photos before handoff' : 'Guarde fotos antes de entregar',
          subline: isEn
            ? 'Simple routine on any device repair.'
            : 'Hábito rápido antes de qualquer bancada.',
          caption: isEn
            ? 'One quick photo and clear terms save hours of back-and-forth later.'
            : 'Uma foto simples e orçamento assinado poupam dor de cabeça depois.',
          chatterMood: 'casual',
        },
      ],
      comments: [
        {
          id: 'pcm-08a',
          characterId: 'ch-oficina-caico',
          author: 'Veridia Hardware Lab',
          handle: '@oficinaserido',
          timestampLabel: isEn ? '17 min ago' : 'há 17 min',
          text: isEn
            ? 'Every technician who cares about their craft recommends exact written itemized tickets.'
            : 'Todo técnico sério apoia ordem de serviço detalhada desde o primeiro minuto.',
          likes: 31,
          isPinned: true,
        },
      ],
    },
    {
      id: 'topic-case10-recorte',
      caseId: 'case-10-o-recorte-viral',
      title: isEn
        ? 'Checking Full Broadcast Context Before Sharing 12-Second Viral Clips'
        : 'Antes de compartilhar: rastreando um recorte viral até o vídeo original',
      description: isEn
        ? 'Why missing timestamps and hard audio edits turn routine announcements into viral rumors.'
        : 'Por que cortes sem data e áudio editado transformam comunicado comum em boato viral.',
      category: 'Segurança Digital',
      durationSec: 48,
      accentColor: '#8B5CF6',
      audioMood: 'tech',
      tags: isEn ? ['media-literacy', 'clips', 'sources'] : ['checagem', 'recorte', 'fontes'],
      viewsCount: 1590,
      likesBase: 204,
      scenes: [
        {
          id: 'p10-s1',
          durationRatio: 0.33,
          visual: 'waveform',
          accentColor: '#8B5CF6',
          headline: isEn ? '12 seconds stripped of before & after' : '12 segundos sem antes nem depois',
          subline: isEn
            ? 'Abrupt audio cuts change who the speaker was even addressing.'
            : 'Cortes bruscos mudam completamente o sentido da frase.',
          caption: isEn
            ? 'Short clips thrive on shock value precisely because viewers never hear the next sentence.'
            : 'Clipes curtos viralizam pelo choque justamente porque escondem a frase seguinte.',
          chatterMood: 'serious',
        },
        {
          id: 'p10-s2',
          durationRatio: 0.34,
          visual: 'browser_demo',
          accentColor: '#10B981',
          headline: isEn ? 'Locate original channel & upload date' : 'Localize o canal original e a data',
          subline: isEn
            ? 'Watch 30 seconds before and after the clipped timestamp.'
            : 'Assista 30 segundos antes e depois do trecho destacado.',
          caption: isEn
            ? 'Comparing the viral cut with the full unedited broadcast reveals the full story.'
            : 'Cruzar o trecho viral com a gravação integral mostra na hora o que foi omitido.',
          chatterMood: 'curious',
        },
        {
          id: 'p10-s3',
          durationRatio: 0.33,
          visual: 'news_desk',
          accentColor: '#8B5CF6',
          headline: isEn ? 'Share the original link, not panic' : 'Compartilhe o original, não o boato',
          subline: isEn
            ? 'Quiet source verification breaks rumor chains cleanly.'
            : 'Checagem direta desmonta correntes sem briga.',
          caption: isEn
            ? 'Posting the full context helps everyone check for themselves.'
            : 'Mandar a fonte completa deixa todo mundo conferir por conta própria.',
          chatterMood: 'casual',
        },
      ],
      comments: [
        {
          id: 'pcm-10a',
          characterId: 'ch-ponto-digital',
          author: 'Folha da Rede',
          handle: '@folhadarede',
          timestampLabel: isEn ? '10 min ago' : 'há 10 min',
          text: isEn
            ? 'Exact same workflow we teach new desk reporters for verifying clipped broadcasts.'
            : 'Exatamente o protocolo que usamos na redação para verificar vídeos recortados.',
          likes: 49,
          isPinned: true,
        },
      ],
    },
  ];
}

export function getAvailablePulsoDrafts(
  lang: GameLanguage,
  reports: Record<string, CompletedCaseReport>,
  playerName: string
): PulsoDraftDefinition[] {
  return getAllPulsoDraftDefinitions(lang, reports, playerName).filter((d) =>
    Boolean(reports[d.caseId])
  );
}

export function getAvailableVideoTopics(
  lang: GameLanguage,
  reports: Record<string, CompletedCaseReport>
): ProtagonistVideoTopic[] {
  return getAllVideoTopics(lang).filter((t) => Boolean(reports[t.caseId]));
}

export function buildProtagonistVideoDefinition(
  topic: ProtagonistVideoTopic,
  channel: ProtagonistChannelConfig,
  lang: GameLanguage,
  playerProfile: PlayerProfile,
  publishedAtLabel?: string
): VideoDefinition {
  const isEn = lang === 'en';
  const charId = playerProfile.isDefaultIdentity ? 'alex-menezes' : playerProfile.handle;
  return {
    id: `vid-player-${topic.id}`,
    title: topic.title,
    channelId: channel.channelId,
    channelCharacterId: charId,
    channelName: channel.channelName,
    channelHandle: channel.handle,
    channelBio:
      channel.description ||
      (isEn
        ? 'Independent digital verification & desk logs.'
        : 'Análises independentes e registros da bancada.'),
    channelSubscribersBase: 140,
    category: topic.category,
    publishedLabel: publishedAtLabel ?? (isEn ? 'Published today' : 'Publicado hoje'),
    viewsCount: topic.viewsCount,
    durationSec: topic.durationSec,
    description: topic.description,
    tags: topic.tags,
    accentColor: topic.accentColor,
    audioMood: topic.audioMood,
    scenes: topic.scenes,
    comments: topic.comments,
  };
}
