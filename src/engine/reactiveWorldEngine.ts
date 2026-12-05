import { CAMPAIGN_CASES } from '../data/cases';
import { createInitialEcosystemState } from '../persistence/saveMigration';
import type {
  CompletedCaseReport,
  GameLanguage,
  PersistedEcosystemState,
  PersistedWorldState,
  PlayerProfile,
  ProtagonistChannelConfig,
  PublicationTone,
  ReactiveWorldEvent,
  VerdictCategory,
} from '../types/game';

export function getSafeEcosystem(worldState: PersistedWorldState): PersistedEcosystemState {
  const base = createInitialEcosystemState();
  const eco = worldState.ecosystem;
  if (!eco) return base;
  return {
    ...base,
    ...eco,
    reactiveEvents: eco.reactiveEvents ?? [],
    publishedPulsoDrafts: eco.publishedPulsoDrafts ?? {},
    telafioChannel: eco.telafioChannel ?? null,
    publishedVideos: eco.publishedVideos ?? {},
    readReactiveArticleIds: eco.readReactiveArticleIds ?? [],
    readReactiveThreadIds: eco.readReactiveThreadIds ?? [],
  };
}

export function deriveCaseCompletionEventId(
  caseId: string,
  isCorrect: boolean,
  chosenVerdict: VerdictCategory
): string {
  return `react:${caseId}:${isCorrect ? 'accurate' : `misruled_${chosenVerdict}`}`;
}

export function appendReactiveEventUnique(
  eco: PersistedEcosystemState,
  event: ReactiveWorldEvent
): { nextEco: PersistedEcosystemState; added: boolean } {
  const current = eco.reactiveEvents ?? [];
  if (current.some((e) => e.id === event.id)) {
    return { nextEco: eco, added: false };
  }
  // If replaying a case with a new verdict, replace stale outcome event for that same caseId
  const filtered =
    event.triggerType === 'case_completed' && event.caseId
      ? current.filter((e) => !(e.triggerType === 'case_completed' && e.caseId === event.caseId))
      : current;

  return {
    nextEco: {
      ...eco,
      reactiveEvents: [event, ...filtered].slice(0, 80),
    },
    added: true,
  };
}

function getLegacyWorldTriggerForCase(
  caseId: string,
  isCorrect: boolean
): string[] {
  if (!isCorrect) return [];
  switch (caseId) {
    case 'case-01-oferta-imperdivel':
      return ['evt-news-liquidacao-alerta', 'evt-social-dica-pix'];
    case 'case-02-entrega-pendente':
      return ['evt-chat-cleide-agradecimento'];
    case 'case-05-compra-confirmada':
      return ['evt-news-comercio-honesto'];
    default:
      return [];
  }
}

export interface ReactiveCaseNotificationSpec {
  eventId: string;
  titlePt: string;
  titleEn: string;
  summaryPt: string;
  summaryEn: string;
  targetApp: 'browser' | 'pulse' | 'videos';
  targetUrl?: string;
}

export function getReactiveNotificationForCaseOutcome(
  caseId: string,
  report: CompletedCaseReport
): ReactiveCaseNotificationSpec | null {
  const eventId = deriveCaseCompletionEventId(caseId, report.isCorrect, report.chosenVerdict);
  if (caseId === 'case-01-oferta-imperdivel') {
    return report.isCorrect
      ? {
          eventId,
          titlePt: 'Repercussão na Folha da Rede e Pulso',
          titleEn: 'Coverage live on Folha da Rede & Pulso',
          summaryPt:
            'Consumidores comentam o alerta de vitrine clonada; um rascunho e episódio no TelaFio foram liberados.',
          summaryEn:
            'Readers react to your flash-shop flag; a new Pulso briefing draft and TelaFio topic are ready.',
          targetApp: 'browser',
          targetUrl: 'https://folhadarede.example',
        }
      : {
          eventId,
          titlePt: 'Debate aberto no Fórum e Pulso',
          titleEn: 'New debate on Open Forum & Pulso',
          summaryPt:
            'Usuários discutem riscos de ofertas urgentes sem checagem completa do recebedor Pix.',
          summaryEn:
            'Members debate how easy it is to miss mismatched Pix payees on flash storefronts.',
          targetApp: 'browser',
          targetUrl: 'https://forumbancada.example',
        };
  }
  if (caseId === 'case-02-entrega-pendente') {
    return report.isCorrect
      ? {
          eventId,
          titlePt: 'Folha da Rede atualizada',
          titleEn: 'Folha da Rede updated',
          summaryPt:
            'Nota sobre falsa taxa de retenção em 2 horas publicada após sua análise.',
          summaryEn:
            'New consumer note on fake 2-hour customs fee texts published after your review.',
          targetApp: 'browser',
          targetUrl: 'https://folhadarede.example',
        }
      : {
          eventId,
          titlePt: 'Discussão no Fórum Hardware Livre',
          titleEn: 'Open Hardware Forum discussion',
          summaryPt:
            'Tópico sobre sinais de SMS de entrega aguarda conferência com o pedido real.',
          summaryEn:
            'New forum note highlights checking order codes inside real store apps after mixed advice.',
          targetApp: 'browser',
          targetUrl: 'https://forumbancada.example',
        };
  }
  if (caseId === 'case-05-compra-confirmada') {
    return report.isCorrect
      ? {
          eventId,
          titlePt: 'Reação no Pulso e Folha da Rede',
          titleEn: 'Reactions on Pulso & Folha da Rede',
          summaryPt:
            'Coluna destaca como lojas pequenas honestas se diferenciam por CNPJ e prazos reais.',
          summaryEn:
            'Column highlights how honest neighborhood shops stand apart through real tax IDs and lead times.',
          targetApp: 'pulse',
        }
      : {
          eventId,
          titlePt: 'Fórum discute falsos alarmes em lojas pequenas',
          titleEn: 'Forum discusses false alarms on small shops',
          summaryPt:
            'Comunidade debate como não confundir layout modesto com página fraudulenta.',
          summaryEn:
            'Members discuss separating plain indie layouts from actual fraud indicators.',
          targetApp: 'browser',
          targetUrl: 'https://forumbancada.example',
        };
  }
  if (caseId === 'case-10-o-recorte-viral') {
    return report.isCorrect
      ? {
          eventId,
          titlePt: 'Checagem repercutida na rede',
          titleEn: 'Fact-check ripples across the network',
          summaryPt:
            'Folha da Rede e Pulso destacam a importância do vídeo integral contra recortes virais.',
          summaryEn:
            'Folha da Rede & Pulso highlight full uncut video verification after your ruling.',
          targetApp: 'browser',
          targetUrl: 'https://folhadarede.example',
        }
      : {
          eventId,
          titlePt: 'Boato do recorte ainda divide opiniões',
          titleEn: 'Clipped rumor continues sparking debate',
          summaryPt:
            'Usuários no fórum ainda buscam a gravação completa para esclarecer o vídeo.',
          summaryEn:
            'Forum members still seek the unedited source video to settle ongoing confusion.',
          targetApp: 'browser',
          targetUrl: 'https://forumbancada.example',
        };
  }
  return {
    eventId,
    titlePt: 'Mundo digital atualizado',
    titleEn: 'Digital world updated',
    summaryPt: report.isCorrect
      ? 'Seu parecer gerou repercussão e novos tópicos nas plataformas locais.'
      : 'Seu parecer abriu novos comentários e alertas de verificação na rede.',
    summaryEn: report.isCorrect
      ? 'Your verdict unlocked fresh discussions and topics across local platforms.'
      : 'Your ruling sparked fresh community discussion and review notes across platforms.',
    targetApp: 'pulse',
  };
}

export function recordCaseCompletionReactiveEvents(params: {
  worldState: PersistedWorldState;
  caseId: string;
  report: CompletedCaseReport;
  expectedVerdict: VerdictCategory;
  isEn: boolean;
  nowIso?: string;
}): {
  nextWorldState: PersistedWorldState;
  notificationToPush: {
    title: string;
    message: string;
    targetApp: 'browser' | 'pulse' | 'videos';
    targetUrl?: string;
  } | null;
} {
  const { worldState, caseId, report, expectedVerdict, isEn, nowIso = new Date().toISOString() } = params;
  const eco = getSafeEcosystem(worldState);
  const eventId = deriveCaseCompletionEventId(caseId, report.isCorrect, report.chosenVerdict);

  const eventRecord: ReactiveWorldEvent = {
    id: eventId,
    triggerType: 'case_completed',
    caseId,
    caseOutcome: {
      isCorrect: report.isCorrect,
      chosenVerdict: report.chosenVerdict,
      expectedVerdict,
    },
    occurredAtPlaytimeSec: Math.round(worldState.activePlaytimeSec),
  };

  const { nextEco, added } = appendReactiveEventUnique(eco, eventRecord);

  // Add linked legacy event IDs cleanly ONLY if accurate verdict and not already recorded
  const legacyIdsToAdd = getLegacyWorldTriggerForCase(caseId, report.isCorrect).filter(
    (id) => !worldState.triggeredEventIds.includes(id)
  );
  // If replayed with wrong verdict, ensure misleading legacy triggers aren't added
  const nextTriggeredEventIds = Array.from(
    new Set([...worldState.triggeredEventIds, eventId, ...legacyIdsToAdd])
  );

  const notifSpec = getReactiveNotificationForCaseOutcome(caseId, report);
  const alreadyHasHistoryForEvent = worldState.notificationHistory.some(
    (item) => item.eventId === eventId
  );

  let nextHistory = worldState.notificationHistory;
  let notificationToPush: {
    title: string;
    message: string;
    targetApp: 'browser' | 'pulse' | 'videos';
    targetUrl?: string;
  } | null = null;

  if (notifSpec && added && !alreadyHasHistoryForEvent) {
    const title = isEn ? notifSpec.titleEn : notifSpec.titlePt;
    const message = isEn ? notifSpec.summaryEn : notifSpec.summaryPt;
    nextHistory = [
      {
        id: `nh-${eventId}`,
        eventId,
        title,
        message,
        tone: 'world' as const,
        targetApp: notifSpec.targetApp,
        targetUrl: notifSpec.targetUrl,
        createdAt: nowIso,
        read: false,
      },
      ...worldState.notificationHistory,
    ].slice(0, 40);

    notificationToPush = {
      title,
      message,
      targetApp: notifSpec.targetApp,
      targetUrl: notifSpec.targetUrl,
    };
  }

  return {
    nextWorldState: {
      ...worldState,
      ecosystem: nextEco,
      triggeredEventIds: nextTriggeredEventIds,
      eventLastTriggeredAt: {
        ...worldState.eventLastTriggeredAt,
        [eventId]: worldState.activePlaytimeSec,
      },
      notificationHistory: nextHistory,
    },
    notificationToPush,
  };
}

/**
 * Deterministically backfills case_completed reactive events if loading an older save
 * that had completed cases before Phase 3C existed. Does not create duplicate notifications.
 */
export function syncReactiveStateWithReports(
  worldState: PersistedWorldState,
  reports: Record<string, CompletedCaseReport>
): PersistedWorldState {
  let eco = getSafeEcosystem(worldState);
  let nextTriggered = [...worldState.triggeredEventIds];
  let mutated = false;

  for (const [caseId, report] of Object.entries(reports)) {
    const caseDef = CAMPAIGN_CASES.find((c) => c.id === caseId);
    if (!caseDef) continue;
    const eventId = deriveCaseCompletionEventId(caseId, report.isCorrect, report.chosenVerdict);
    const hasEvent = (eco.reactiveEvents ?? []).some((e) => e.id === eventId);
    if (!hasEvent) {
      const res = appendReactiveEventUnique(eco, {
        id: eventId,
        triggerType: 'case_completed',
        caseId,
        caseOutcome: {
          isCorrect: report.isCorrect,
          chosenVerdict: report.chosenVerdict,
          expectedVerdict: caseDef.expectedVerdict,
        },
        occurredAtPlaytimeSec: 0,
      });
      eco = res.nextEco;
      mutated = true;
    }
    if (!nextTriggered.includes(eventId)) {
      nextTriggered.push(eventId);
      mutated = true;
    }
    for (const legacyId of getLegacyWorldTriggerForCase(caseId, report.isCorrect)) {
      if (!nextTriggered.includes(legacyId)) {
        nextTriggered.push(legacyId);
        mutated = true;
      }
    }
  }

  if (!mutated) return worldState;
  return {
    ...worldState,
    ecosystem: eco,
    triggeredEventIds: nextTriggered,
  };
}

export function calculateProtagonistMetrics(
  reports: Record<string, CompletedCaseReport>,
  eco: PersistedEcosystemState
): {
  followersCount: number;
  followingCount: number;
  pulsesCount: number;
  publishedBriefingsCount: number;
  telafioSubscribersCount: number;
  telafioVideosCount: number;
  telafioTotalViews: number;
} {
  const solvedCount = Object.keys(reports).length;
  const correctCount = Object.values(reports).filter((r) => r.isCorrect).length;
  const publishedBriefingsCount = Object.keys(eco.publishedPulsoDrafts ?? {}).length;
  const pulsesCount = eco.pulsoUserPosts.length;
  const hasChannel = Boolean(eco.telafioChannel);
  const publishedVideosList = Object.values(eco.publishedVideos ?? {});
  const telafioVideosCount = publishedVideosList.length;

  const followersCount =
    128 +
    solvedCount * 12 +
    correctCount * 18 +
    pulsesCount * 9 +
    publishedBriefingsCount * 34 +
    (hasChannel ? 25 : 0) +
    telafioVideosCount * 75;

  const followingCount = 82 + eco.pulsoFollowingHandles.length * 4;
  const telafioSubscribersCount = hasChannel
    ? 140 + correctCount * 22 + telafioVideosCount * 85
    : 0;
  const telafioTotalViews = publishedVideosList.length > 0
    ? publishedVideosList.reduce((acc, _v, idx) => acc + 940 + idx * 280 + correctCount * 65, 0)
    : 0;

  return {
    followersCount,
    followingCount,
    pulsesCount,
    publishedBriefingsCount,
    telafioSubscribersCount,
    telafioVideosCount,
    telafioTotalViews,
  };
}

export function buildReactivePulsoReactionEventId(draftId: string, tone: PublicationTone): string {
  return `react:pulso:${draftId}:${tone}`;
}

export function buildReactiveVideoEventId(topicId: string): string {
  return `react:video:${topicId}`;
}

export function buildDefaultChannelConfig(
  playerProfile: PlayerProfile,
  lang: GameLanguage
): ProtagonistChannelConfig {
  const isEn = lang === 'en';
  return {
    channelId: 'ch-player-studio',
    channelName: `${playerProfile.displayName} · ${isEn ? 'Desk' : 'Bancada'}`,
    handle: playerProfile.handle,
    description:
      playerProfile.bio ||
      (isEn
        ? 'Clear breakdowns on everyday online traps, domain checks, and honest digital commerce.'
        : 'Explicações diretas sobre armadilhas digitais, checagem de domínios e compras seguras.'),
    bannerId: 'workbench_dark',
    createdAtLabel: isEn ? 'Active channel' : 'Canal ativo',
    createdAtPlaytimeSec: 0,
  };
}
