import type {
  NotificationFrequency,
  NotificationSettings,
  PersistedWorldState,
  WorldEventDefinition,
} from '../types/game';

const GLOBAL_COOLDOWN_BY_FREQUENCY: Record<NotificationFrequency, number> = {
  minimal: 120,
  normal: 55,
  frequent: 28,
};

export interface SchedulerContext {
  activePlaytimeSec: number;
  lastGlobalEventAtSec: number;
  completedCaseIds: string[];
  visitedUrls: string[];
  watchedVideoIds: string[];
  triggeredEventIds: string[];
  eventLastTriggeredAt: Record<string, number>;
  notificationSettings: NotificationSettings;
  isBlockingOverlayOpen: boolean;
  /** Optional deterministic RNG roll (0..1) for rare events in tests */
  rareRoll?: number;
}

export function getGlobalCooldownSeconds(frequency: NotificationFrequency): number {
  return GLOBAL_COOLDOWN_BY_FREQUENCY[frequency] ?? 55;
}

export function isEventEligible(
  event: WorldEventDefinition,
  ctx: SchedulerContext
): boolean {
  if (ctx.activePlaytimeSec < event.minElapsedSec) {
    return false;
  }

  const alreadyTriggered = ctx.triggeredEventIds.includes(event.id);
  if (!event.repeatable && alreadyTriggered) {
    return false;
  }

  if (event.repeatable && alreadyTriggered) {
    const lastAt = ctx.eventLastTriggeredAt[event.id] ?? 0;
    if (ctx.activePlaytimeSec - lastAt < event.cooldownSec) {
      return false;
    }
  }

  const cond = event.conditions;
  if (cond) {
    if (
      typeof cond.minActiveSeconds === 'number' &&
      ctx.activePlaytimeSec < cond.minActiveSeconds
    ) {
      return false;
    }

    if (
      typeof cond.minCompletedCases === 'number' &&
      ctx.completedCaseIds.length < cond.minCompletedCases
    ) {
      return false;
    }

    if (
      cond.requiredCompletedCases &&
      !cond.requiredCompletedCases.every((id) => ctx.completedCaseIds.includes(id))
    ) {
      return false;
    }

    if (
      cond.requiredVisitedUrls &&
      !cond.requiredVisitedUrls.every((url) => ctx.visitedUrls.includes(url))
    ) {
      return false;
    }

    if (
      cond.requiredWatchedVideos &&
      !cond.requiredWatchedVideos.every((vid) => ctx.watchedVideoIds.includes(vid))
    ) {
      return false;
    }
  }

  if (event.rare) {
    const roll = ctx.rareRoll ?? Math.random();
    if (roll > 0.35) {
      return false;
    }
  }

  return true;
}

export function selectNextWorldEvent(
  events: WorldEventDefinition[],
  ctx: SchedulerContext
): WorldEventDefinition | null {
  if (!ctx.notificationSettings.enabled) {
    return null;
  }

  if (ctx.isBlockingOverlayOpen) {
    return null;
  }

  const globalCooldown = getGlobalCooldownSeconds(ctx.notificationSettings.frequency);
  if (
    ctx.lastGlobalEventAtSec > 0 &&
    ctx.activePlaytimeSec - ctx.lastGlobalEventAtSec < globalCooldown
  ) {
    return null;
  }

  const eligible = events
    .filter((evt) => isEventEligible(evt, ctx))
    .sort((a, b) => b.priority - a.priority);

  return eligible[0] ?? null;
}

export function applyEventToWorldState(
  worldState: PersistedWorldState,
  event: WorldEventDefinition,
  nowIso: string = new Date().toISOString()
): PersistedWorldState {
  const triggeredEventIds = worldState.triggeredEventIds.includes(event.id)
    ? worldState.triggeredEventIds
    : [...worldState.triggeredEventIds, event.id];

  const historyItem = {
    id: `nh-${event.id}-${Math.round(worldState.activePlaytimeSec)}`,
    eventId: event.id,
    title: event.notificationTitle,
    message: event.notificationSummary,
    tone: 'world' as const,
    targetApp: event.targetApp,
    targetUrl: event.targetUrl,
    targetVideoId: event.targetVideoId,
    createdAt: nowIso,
    read: false,
  };

  return {
    ...worldState,
    lastGlobalEventAtSec: worldState.activePlaytimeSec,
    triggeredEventIds,
    eventLastTriggeredAt: {
      ...worldState.eventLastTriggeredAt,
      [event.id]: worldState.activePlaytimeSec,
    },
    notificationHistory: [historyItem, ...worldState.notificationHistory].slice(0, 40),
  };
}
