import { getCaseById } from '../data/cases';
import type {
  AppId,
  CaseAppId,
  CompletedCaseReport,
  CrossCheckRule,
  DesktopCustomization,
  DomainAnalysisRecord,
  GameLanguage,
  GameSettings,
  IdentityCheckRecord,
  NotificationSettings,
  PersistedEcosystemState,
  PersistedWorldState,
  PhoneAppId,
  PhonePersistedState,
  PhoneWallpaperStyle,
  PlayerProfile,
  ProtagonistChannelBannerId,
  ProtagonistChannelConfig,
  PublishedPulsoDraftRecord,
  PublishedVideoRecord,
  ReactiveWorldEvent,
  SubtitleSize,
  TutorialStageId,
  VerdictCategory,
  WindowId,
  WorkingHypothesis,
} from '../types/game';

export const SAVE_STORAGE_KEY = 'voce-clicaria-save-v1';

export const DEFAULT_DESKTOP_CUSTOMIZATION: DesktopCustomization = {
  wallpaperId: 'nocturnal-desk',
  wallpaperFit: 'cover',
  iconSize: 'medium',
  dockStyle: 'bar',
  osTheme: 'dark',
  osAccentTheme: 'tungsten',
  overlayDim: 0.28,
  customWallpaperMediaId: null,
};

export const DEFAULT_SETTINGS: GameSettings = {
  audioEnabled: true,
  masterVolume: 0.85,
  volume: 0.45,
  ambienceEnabled: true,
  ambienceVolume: 0.3,
  videoAudioEnabled: true,
  dialogueAudioEnabled: true,
  musicAudioEnabled: true,
  musicVolume: 0.55,
  uiScale: 1,
  brightness: 1,
  reducedMotion: false,
  highContrast: false,
  textScale: 1,
  readabilityMode: false,
  highlightClues: false,
  subtitlesEnabled: true,
  subtitleSize: 'medium',
  subtitleHighContrast: false,
  hintsEnabled: true,
  confirmDecisions: true,
  coachMarksEnabled: true,
  freeMode: false,
  language: 'pt-BR',
  desktop: { ...DEFAULT_DESKTOP_CUSTOMIZATION },
};

export const DEFAULT_PLAYER_PROFILE: PlayerProfile = {
  displayName: 'Alex Menezes',
  handle: '@alex.m',
  bio: 'Analista independente curioso, explorando redes locais e notícias no computador.',
  avatarMediaId: null,
  hasCompletedOnboarding: false,
  isDefaultIdentity: true,
};

export const DEFAULT_NOTIFICATION_SETTINGS: NotificationSettings = {
  enabled: true,
  frequency: 'normal',
  quietMode: false,
  soundEnabled: true,
};

export const DEFAULT_PHONE_STATE: PhonePersistedState = {
  activeApp: 'home',
  activeChatId: 'chat-rafael-free',
  readChatIds: [],
  dismissedNotificationIds: [],
  lastBrowserUrl: 'https://folhadarede.example',
  wallpaperStyle: 'graphite',
  silentMode: false,
};

export function createInitialEcosystemState(): PersistedEcosystemState {
  return {
    pulsoLikedIds: [],
    pulsoRepostedIds: [],
    pulsoBookmarkedIds: [],
    pulsoFollowingHandles: ['@natan.suporte', '@luciaexplica', '@folhadarede'],
    pulsoUserPosts: [],
    pulsoUserReplies: {},
    relanceViewedStoryIds: [],
    relanceOpenedSnapIds: [],
    relanceExpiredSnapIds: ['snap-expired-01'],
    relanceRepliedSnaps: {},
    relanceSentSnaps: [],
    forumVotes: {},
    forumUserComments: {},
    marketplaceSavedIds: [],
    marketplaceOrders: [],
    reactiveEvents: [],
    publishedPulsoDrafts: {},
    telafioChannel: null,
    publishedVideos: {},
    readReactiveArticleIds: [],
    readReactiveThreadIds: [],
  };
}

export function createInitialWorldState(): PersistedWorldState {
  return {
    visitedUrls: [],
    readFileIds: [],
    notes: [
      {
        id: 'note-welcome',
        title: 'Lembretes da bancada',
        body: 'Conferir sempre remetente, idade do domínio e quem recebe o pagamento antes de confiar em links urgentes.\n\nSites úteis locais: achatudo.example, folhadarede.example, pulso.example, feiraja.example e pedrogabriel.example.',
        updatedAt: 'Início da sessão',
      },
    ],
    videoState: {
      watchedIds: [],
      likedIds: [],
      savedIds: [],
      subscribedChannelIds: ['ch-oficina-caico'],
      historyIds: [],
      userComments: {},
    },
    videoProgressSec: {},
    ecosystem: createInitialEcosystemState(),
    activePlaytimeSec: 0,
    lastGlobalEventAtSec: 0,
    triggeredEventIds: [],
    eventLastTriggeredAt: {},
    notificationHistory: [],
  };
}

export interface PersistedBrowserTab {
  id: string;
  url: string;
  history: string[];
  historyIndex: number;
}

export interface PersistedWindowGeometry {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface PersistedActiveInvestigationState {
  caseId: string;
  activeApp: AppId;
  visitedApps: CaseAppId[];
  activeChatId: string | null;
  activeEmailId: string | null;
  activeBrowserUrl: string | null;
  browserHistory: string[];
  browserTabs: PersistedBrowserTab[];
  activeBrowserTabId: string;
  discoveredEvidenceIds: string[];
  registeredEvidenceIds: string[];
  usedTools: Array<'domain' | 'identity' | 'crosscheck'>;
  domainLookups: DomainAnalysisRecord[];
  identityLookups: IdentityCheckRecord[];
  discoveredCrossChecks: CrossCheckRule[];
  workingHypothesis: WorkingHypothesis | null;
  hypothesisNote: string;
  hintTier: 0 | 1 | 2 | 3;
  draftVerdict: VerdictCategory | null;
  draftReasoningId: string;
  draftSelectedEvidenceIds: string[] | null;
  openWindows: WindowId[];
  minimizedWindows: WindowId[];
  maximizedWindows: WindowId[];
  windowOrder: WindowId[];
  windowGeometries: Partial<Record<WindowId, PersistedWindowGeometry>>;
  notifiedObjectiveIds?: string[];
  visitedUrls?: string[];
  viewedEmailHeaderIds?: string[];
  inspectedPhoneNotificationIds?: string[];
  inspectedPhoneContactIds?: string[];
  phoneReplyHistory?: Record<string, string[]>;
}

export interface PersistedSaveData {
  version: 2;
  hasSeenOpening?: boolean;
  hasCompletedTutorial?: boolean;
  tutorialSkipped?: boolean;
  tutorialStage?: TutorialStageId;
  completedCoachMarks?: string[];
  lastCaseId?: string | null;
  lastSessionMode?: 'campaign' | 'freeroam' | null;
  activeInvestigation?: PersistedActiveInvestigationState | null;
  reports: Record<string, CompletedCaseReport>;
  unlockedAchievements: string[];
  settings: GameSettings;
  playerProfile: PlayerProfile;
  notificationSettings: NotificationSettings;
  worldState: PersistedWorldState;
  phoneState?: PhonePersistedState;
  caseNotebookNotes?: Record<string, string>;
}

export function sanitizePlayerHandle(raw: string): string {
  const cleaned = raw
    .trim()
    .toLowerCase()
    .replace(/^@+/, '')
    .replace(/[^a-z0-9._-]/g, '');
  if (!cleaned) return '@alex.m';
  return `@${cleaned.slice(0, 24)}`;
}

export function sanitizeDisplayName(raw: string): string {
  const trimmed = raw.trim().replace(/\s+/g, ' ');
  if (!trimmed) return DEFAULT_PLAYER_PROFILE.displayName;
  return trimmed.slice(0, 36);
}

function sanitizeDesktopCustomization(
  raw?: Partial<DesktopCustomization>
): DesktopCustomization {
  const validFit =
    raw?.wallpaperFit === 'cover' || raw?.wallpaperFit === 'contain' || raw?.wallpaperFit === 'center'
      ? raw.wallpaperFit
      : DEFAULT_DESKTOP_CUSTOMIZATION.wallpaperFit;
  const validIconSize =
    raw?.iconSize === 'compact' || raw?.iconSize === 'medium' || raw?.iconSize === 'large'
      ? raw.iconSize
      : DEFAULT_DESKTOP_CUSTOMIZATION.iconSize;
  const validDock =
    raw?.dockStyle === 'bar' || raw?.dockStyle === 'floating'
      ? raw.dockStyle
      : DEFAULT_DESKTOP_CUSTOMIZATION.dockStyle;
  const validTheme =
    raw?.osTheme === 'dark' || raw?.osTheme === 'soft'
      ? raw.osTheme
      : DEFAULT_DESKTOP_CUSTOMIZATION.osTheme;
  const validAccent =
    raw?.osAccentTheme === 'tungsten' ||
    raw?.osAccentTheme === 'rain' ||
    raw?.osAccentTheme === 'phosphor' ||
    raw?.osAccentTheme === 'archival'
      ? raw.osAccentTheme
      : DEFAULT_DESKTOP_CUSTOMIZATION.osAccentTheme;
  let iconPositions: Record<string, { col: number; row: number }> | undefined;
  if (raw?.iconPositions && typeof raw.iconPositions === 'object' && !Array.isArray(raw.iconPositions)) {
    const cleaned: Record<string, { col: number; row: number }> = {};
    for (const [k, pos] of Object.entries(raw.iconPositions)) {
      if (
        typeof k === 'string' &&
        pos &&
        typeof pos.col === 'number' &&
        typeof pos.row === 'number' &&
        Number.isFinite(pos.col) &&
        Number.isFinite(pos.row)
      ) {
        cleaned[k] = {
          col: Math.max(0, Math.min(12, Math.round(pos.col))),
          row: Math.max(0, Math.min(8, Math.round(pos.row))),
        };
      }
    }
    if (Object.keys(cleaned).length > 0) {
      iconPositions = cleaned;
    }
  }
  return {
    wallpaperId:
      typeof raw?.wallpaperId === 'string' && raw.wallpaperId.trim()
        ? raw.wallpaperId
        : DEFAULT_DESKTOP_CUSTOMIZATION.wallpaperId,
    wallpaperFit: validFit,
    iconSize: validIconSize,
    dockStyle: validDock,
    osTheme: validTheme,
    osAccentTheme: validAccent,
    overlayDim:
      typeof raw?.overlayDim === 'number' && raw.overlayDim >= 0 && raw.overlayDim <= 0.85
        ? raw.overlayDim
        : DEFAULT_DESKTOP_CUSTOMIZATION.overlayDim,
    customWallpaperMediaId:
      typeof raw?.customWallpaperMediaId === 'string' && raw.customWallpaperMediaId.trim()
        ? raw.customWallpaperMediaId
        : null,
    ...(iconPositions ? { iconPositions } : {}),
  };
}

function clampRange(value: unknown, min: number, max: number, fallback: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return fallback;
  }
  return Math.min(max, Math.max(min, value));
}

function sanitizeSettings(raw?: Partial<GameSettings>): GameSettings {
  const lang: GameLanguage = raw?.language === 'en' ? 'en' : 'pt-BR';
  const validSubSize: SubtitleSize =
    raw?.subtitleSize === 'small' || raw?.subtitleSize === 'medium' || raw?.subtitleSize === 'large'
      ? raw.subtitleSize
      : 'medium';

  return {
    audioEnabled:
      typeof raw?.audioEnabled === 'boolean' ? raw.audioEnabled : DEFAULT_SETTINGS.audioEnabled,
    masterVolume: clampRange(raw?.masterVolume, 0, 1, DEFAULT_SETTINGS.masterVolume ?? 0.85),
    volume: clampRange(raw?.volume, 0, 1, DEFAULT_SETTINGS.volume),
    ambienceEnabled:
      typeof raw?.ambienceEnabled === 'boolean'
        ? raw.ambienceEnabled
        : DEFAULT_SETTINGS.ambienceEnabled,
    ambienceVolume: clampRange(raw?.ambienceVolume, 0, 1, DEFAULT_SETTINGS.ambienceVolume),
    videoAudioEnabled:
      typeof raw?.videoAudioEnabled === 'boolean'
        ? raw.videoAudioEnabled
        : DEFAULT_SETTINGS.videoAudioEnabled,
    dialogueAudioEnabled:
      typeof raw?.dialogueAudioEnabled === 'boolean'
        ? raw.dialogueAudioEnabled
        : DEFAULT_SETTINGS.dialogueAudioEnabled,
    musicAudioEnabled:
      typeof raw?.musicAudioEnabled === 'boolean'
        ? raw.musicAudioEnabled
        : DEFAULT_SETTINGS.musicAudioEnabled,
    musicVolume: clampRange(raw?.musicVolume, 0, 1, DEFAULT_SETTINGS.musicVolume ?? 0.55),
    uiScale: clampRange(raw?.uiScale, 0.9, 1.15, DEFAULT_SETTINGS.uiScale ?? 1),
    brightness: clampRange(raw?.brightness, 0.8, 1.2, DEFAULT_SETTINGS.brightness ?? 1),
    reducedMotion:
      typeof raw?.reducedMotion === 'boolean' ? raw.reducedMotion : DEFAULT_SETTINGS.reducedMotion,
    highContrast:
      typeof raw?.highContrast === 'boolean' ? raw.highContrast : DEFAULT_SETTINGS.highContrast,
    textScale: clampRange(raw?.textScale, 0.95, 1.25, DEFAULT_SETTINGS.textScale ?? 1),
    readabilityMode:
      typeof raw?.readabilityMode === 'boolean'
        ? raw.readabilityMode
        : DEFAULT_SETTINGS.readabilityMode,
    highlightClues:
      typeof raw?.highlightClues === 'boolean'
        ? raw.highlightClues
        : DEFAULT_SETTINGS.highlightClues,
    subtitlesEnabled:
      typeof raw?.subtitlesEnabled === 'boolean'
        ? raw.subtitlesEnabled
        : DEFAULT_SETTINGS.subtitlesEnabled,
    subtitleSize: validSubSize,
    subtitleHighContrast:
      typeof raw?.subtitleHighContrast === 'boolean'
        ? raw.subtitleHighContrast
        : DEFAULT_SETTINGS.subtitleHighContrast,
    hintsEnabled:
      typeof raw?.hintsEnabled === 'boolean' ? raw.hintsEnabled : DEFAULT_SETTINGS.hintsEnabled,
    confirmDecisions:
      typeof raw?.confirmDecisions === 'boolean'
        ? raw.confirmDecisions
        : DEFAULT_SETTINGS.confirmDecisions,
    coachMarksEnabled:
      typeof raw?.coachMarksEnabled === 'boolean'
        ? raw.coachMarksEnabled
        : DEFAULT_SETTINGS.coachMarksEnabled,
    freeMode: typeof raw?.freeMode === 'boolean' ? raw.freeMode : DEFAULT_SETTINGS.freeMode,
    language: lang,
    desktop: sanitizeDesktopCustomization(raw?.desktop),
  };
}

function sanitizePlayerProfile(raw?: Partial<PlayerProfile>): PlayerProfile {
  if (!raw || typeof raw !== 'object') {
    return { ...DEFAULT_PLAYER_PROFILE };
  }
  return {
    displayName:
      typeof raw.displayName === 'string' && raw.displayName.trim()
        ? sanitizeDisplayName(raw.displayName)
        : DEFAULT_PLAYER_PROFILE.displayName,
    handle:
      typeof raw.handle === 'string' && raw.handle.trim()
        ? sanitizePlayerHandle(raw.handle)
        : DEFAULT_PLAYER_PROFILE.handle,
    bio:
      typeof raw.bio === 'string'
        ? raw.bio.slice(0, 180)
        : DEFAULT_PLAYER_PROFILE.bio,
    avatarMediaId:
      typeof raw.avatarMediaId === 'string' && raw.avatarMediaId.trim()
        ? raw.avatarMediaId
        : null,
    hasCompletedOnboarding:
      typeof raw.hasCompletedOnboarding === 'boolean'
        ? raw.hasCompletedOnboarding
        : false,
    isDefaultIdentity:
      typeof raw.isDefaultIdentity === 'boolean' ? raw.isDefaultIdentity : true,
  };
}

function sanitizeNotificationSettings(
  raw?: Partial<NotificationSettings>
): NotificationSettings {
  const validFreq =
    raw?.frequency === 'minimal' || raw?.frequency === 'normal' || raw?.frequency === 'frequent'
      ? raw.frequency
      : DEFAULT_NOTIFICATION_SETTINGS.frequency;
  return {
    enabled:
      typeof raw?.enabled === 'boolean' ? raw.enabled : DEFAULT_NOTIFICATION_SETTINGS.enabled,
    frequency: validFreq,
    quietMode:
      typeof raw?.quietMode === 'boolean'
        ? raw.quietMode
        : DEFAULT_NOTIFICATION_SETTINGS.quietMode,
    soundEnabled:
      typeof raw?.soundEnabled === 'boolean'
        ? raw.soundEnabled
        : DEFAULT_NOTIFICATION_SETTINGS.soundEnabled,
  };
}

function sanitizeEcosystemState(raw?: Partial<PersistedEcosystemState>): PersistedEcosystemState {
  const base = createInitialEcosystemState();
  if (!raw || typeof raw !== 'object') return base;
  return {
    pulsoLikedIds: Array.isArray(raw.pulsoLikedIds)
      ? raw.pulsoLikedIds.filter((x): x is string => typeof x === 'string')
      : base.pulsoLikedIds,
    pulsoRepostedIds: Array.isArray(raw.pulsoRepostedIds)
      ? raw.pulsoRepostedIds.filter((x): x is string => typeof x === 'string')
      : base.pulsoRepostedIds,
    pulsoBookmarkedIds: Array.isArray(raw.pulsoBookmarkedIds)
      ? raw.pulsoBookmarkedIds.filter((x): x is string => typeof x === 'string')
      : base.pulsoBookmarkedIds,
    pulsoFollowingHandles: Array.isArray(raw.pulsoFollowingHandles)
      ? raw.pulsoFollowingHandles.filter((x): x is string => typeof x === 'string')
      : base.pulsoFollowingHandles,
    pulsoUserPosts: Array.isArray(raw.pulsoUserPosts) ? raw.pulsoUserPosts.slice(0, 40) : base.pulsoUserPosts,
    pulsoUserReplies:
      raw.pulsoUserReplies && typeof raw.pulsoUserReplies === 'object'
        ? raw.pulsoUserReplies
        : base.pulsoUserReplies,
    relanceViewedStoryIds: Array.isArray(raw.relanceViewedStoryIds)
      ? raw.relanceViewedStoryIds.filter((x): x is string => typeof x === 'string')
      : base.relanceViewedStoryIds,
    relanceOpenedSnapIds: Array.isArray(raw.relanceOpenedSnapIds)
      ? raw.relanceOpenedSnapIds.filter((x): x is string => typeof x === 'string')
      : base.relanceOpenedSnapIds,
    relanceExpiredSnapIds: Array.isArray(raw.relanceExpiredSnapIds)
      ? raw.relanceExpiredSnapIds.filter((x): x is string => typeof x === 'string')
      : base.relanceExpiredSnapIds,
    relanceRepliedSnaps:
      raw.relanceRepliedSnaps && typeof raw.relanceRepliedSnaps === 'object'
        ? raw.relanceRepliedSnaps
        : base.relanceRepliedSnaps,
    relanceSentSnaps: Array.isArray(raw.relanceSentSnaps)
      ? raw.relanceSentSnaps.slice(0, 30)
      : base.relanceSentSnaps,
    forumVotes:
      raw.forumVotes && typeof raw.forumVotes === 'object' ? raw.forumVotes : base.forumVotes,
    forumUserComments:
      raw.forumUserComments && typeof raw.forumUserComments === 'object'
        ? raw.forumUserComments
        : base.forumUserComments,
    marketplaceSavedIds: Array.isArray(raw.marketplaceSavedIds)
      ? raw.marketplaceSavedIds.filter((x): x is string => typeof x === 'string')
      : base.marketplaceSavedIds,
    marketplaceOrders: Array.isArray(raw.marketplaceOrders)
      ? raw.marketplaceOrders.slice(0, 30)
      : base.marketplaceOrders,
    reactiveEvents: Array.isArray(raw.reactiveEvents)
      ? raw.reactiveEvents
          .filter(
            (ev): ev is ReactiveWorldEvent =>
              Boolean(ev) && typeof ev.id === 'string' && typeof ev.triggerType === 'string'
          )
          .slice(0, 80)
      : base.reactiveEvents,
    publishedPulsoDrafts: sanitizePublishedPulsoDrafts(raw.publishedPulsoDrafts),
    telafioChannel: sanitizeTelafioChannel(raw.telafioChannel),
    publishedVideos: sanitizePublishedVideos(raw.publishedVideos),
    readReactiveArticleIds: Array.isArray(raw.readReactiveArticleIds)
      ? raw.readReactiveArticleIds.filter((x): x is string => typeof x === 'string')
      : base.readReactiveArticleIds,
    readReactiveThreadIds: Array.isArray(raw.readReactiveThreadIds)
      ? raw.readReactiveThreadIds.filter((x): x is string => typeof x === 'string')
      : base.readReactiveThreadIds,
  };
}

function sanitizePublishedPulsoDrafts(
  raw: unknown
): Record<string, PublishedPulsoDraftRecord> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const result: Record<string, PublishedPulsoDraftRecord> = {};
  for (const [k, val] of Object.entries(raw)) {
    const rec = val as Partial<PublishedPulsoDraftRecord> | null;
    if (
      typeof k === 'string' &&
      rec &&
      typeof rec.draftId === 'string' &&
      typeof rec.caseId === 'string' &&
      (rec.tone === 'informative' || rec.tone === 'cautious' || rec.tone === 'personal') &&
      typeof rec.postId === 'string'
    ) {
      result[k] = {
        draftId: rec.draftId,
        caseId: rec.caseId,
        tone: rec.tone,
        postId: rec.postId,
        publishedAtLabel:
          typeof rec.publishedAtLabel === 'string' ? rec.publishedAtLabel : 'Agora',
      };
    }
  }
  return result;
}

function sanitizeTelafioChannel(raw: unknown): ProtagonistChannelConfig | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const ch = raw as Partial<ProtagonistChannelConfig>;
  if (typeof ch.channelName !== 'string' || !ch.channelName.trim()) return null;
  const validBanners: readonly ProtagonistChannelBannerId[] = [
    'workbench_dark',
    'slate_signal',
    'phosphor_grid',
    'archival_paper',
  ];
  const bannerId: ProtagonistChannelBannerId =
    typeof ch.bannerId === 'string' &&
    (validBanners as readonly string[]).includes(ch.bannerId)
      ? (ch.bannerId as ProtagonistChannelBannerId)
      : 'workbench_dark';
  return {
    channelId: typeof ch.channelId === 'string' && ch.channelId ? ch.channelId : 'ch-player-studio',
    channelName: ch.channelName.trim().slice(0, 42),
    handle: typeof ch.handle === 'string' && ch.handle ? sanitizePlayerHandle(ch.handle) : '@alex.m',
    description: typeof ch.description === 'string' ? ch.description.slice(0, 220) : '',
    bannerId,
    createdAtLabel: typeof ch.createdAtLabel === 'string' ? ch.createdAtLabel : 'Ativo',
    createdAtPlaytimeSec:
      typeof ch.createdAtPlaytimeSec === 'number' && Number.isFinite(ch.createdAtPlaytimeSec)
        ? ch.createdAtPlaytimeSec
        : 0,
  };
}

function sanitizePublishedVideos(raw: unknown): Record<string, PublishedVideoRecord> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const result: Record<string, PublishedVideoRecord> = {};
  for (const [k, val] of Object.entries(raw)) {
    const rec = val as Partial<PublishedVideoRecord> | null;
    if (
      typeof k === 'string' &&
      rec &&
      typeof rec.topicId === 'string' &&
      typeof rec.caseId === 'string' &&
      typeof rec.videoId === 'string'
    ) {
      result[k] = {
        topicId: rec.topicId,
        caseId: rec.caseId,
        videoId: rec.videoId,
        publishedAtLabel:
          typeof rec.publishedAtLabel === 'string' ? rec.publishedAtLabel : 'Publicado',
        publishedAtPlaytimeSec:
          typeof rec.publishedAtPlaytimeSec === 'number' && Number.isFinite(rec.publishedAtPlaytimeSec)
            ? rec.publishedAtPlaytimeSec
            : 0,
      };
    }
  }
  return result;
}

function sanitizeWorldState(raw?: Partial<PersistedWorldState>): PersistedWorldState {
  const base = createInitialWorldState();
  if (!raw || typeof raw !== 'object') return base;

  const cleanProgress: Record<string, number> = {};
  if (raw.videoProgressSec && typeof raw.videoProgressSec === 'object') {
    for (const [k, v] of Object.entries(raw.videoProgressSec)) {
      if (typeof k === 'string' && typeof v === 'number' && Number.isFinite(v) && v >= 0) {
        cleanProgress[k] = v;
      }
    }
  }

  return {
    visitedUrls: Array.isArray(raw.visitedUrls)
      ? raw.visitedUrls.filter((x): x is string => typeof x === 'string')
      : base.visitedUrls,
    readFileIds: Array.isArray(raw.readFileIds)
      ? raw.readFileIds.filter((x): x is string => typeof x === 'string')
      : base.readFileIds,
    notes:
      Array.isArray(raw.notes) && raw.notes.length > 0
        ? raw.notes.filter(
            (n) => n && typeof n.id === 'string' && typeof n.title === 'string' && typeof n.body === 'string'
          )
        : base.notes,
    videoState: {
      watchedIds: Array.isArray(raw.videoState?.watchedIds)
        ? raw.videoState.watchedIds
        : base.videoState.watchedIds,
      likedIds: Array.isArray(raw.videoState?.likedIds)
        ? raw.videoState.likedIds
        : base.videoState.likedIds,
      savedIds: Array.isArray(raw.videoState?.savedIds)
        ? raw.videoState.savedIds
        : base.videoState.savedIds,
      subscribedChannelIds: Array.isArray(raw.videoState?.subscribedChannelIds)
        ? raw.videoState.subscribedChannelIds
        : base.videoState.subscribedChannelIds,
      historyIds: Array.isArray(raw.videoState?.historyIds)
        ? raw.videoState.historyIds
        : base.videoState.historyIds,
      userComments:
        raw.videoState?.userComments && typeof raw.videoState.userComments === 'object'
          ? raw.videoState.userComments
          : base.videoState.userComments,
    },
    videoProgressSec: cleanProgress,
    ecosystem: sanitizeEcosystemState(raw.ecosystem),
    activePlaytimeSec:
      typeof raw.activePlaytimeSec === 'number' && raw.activePlaytimeSec >= 0
        ? raw.activePlaytimeSec
        : 0,
    lastGlobalEventAtSec:
      typeof raw.lastGlobalEventAtSec === 'number' && raw.lastGlobalEventAtSec >= 0
        ? raw.lastGlobalEventAtSec
        : 0,
    triggeredEventIds: Array.isArray(raw.triggeredEventIds)
      ? raw.triggeredEventIds.filter((x): x is string => typeof x === 'string')
      : [],
    eventLastTriggeredAt:
      raw.eventLastTriggeredAt && typeof raw.eventLastTriggeredAt === 'object'
        ? raw.eventLastTriggeredAt
        : {},
    notificationHistory: Array.isArray(raw.notificationHistory)
      ? raw.notificationHistory.slice(0, 40)
      : [],
  };
}

function sanitizePhoneState(raw?: Partial<PhonePersistedState>): PhonePersistedState {
  if (!raw || typeof raw !== 'object') {
    return { ...DEFAULT_PHONE_STATE };
  }
  const validApps: readonly PhoneAppId[] = [
    'home',
    'messages',
    'calls',
    'gallery',
    'email',
    'social',
    'pulse',
    'relance',
    'contacts',
    'notifications',
    'tasks',
    'browser',
    'settings',
  ];
  const validWallpapers: readonly PhoneWallpaperStyle[] = [
    'graphite',
    'midnight',
    'amber',
    'slate',
  ];

  const activeApp: PhoneAppId =
    typeof raw.activeApp === 'string' && (validApps as readonly string[]).includes(raw.activeApp)
      ? (raw.activeApp as PhoneAppId)
      : DEFAULT_PHONE_STATE.activeApp;

  const wallpaperStyle: PhoneWallpaperStyle =
    typeof raw.wallpaperStyle === 'string' &&
    (validWallpapers as readonly string[]).includes(raw.wallpaperStyle)
      ? (raw.wallpaperStyle as PhoneWallpaperStyle)
      : DEFAULT_PHONE_STATE.wallpaperStyle;

  return {
    activeApp,
    activeChatId:
      typeof raw.activeChatId === 'string' || raw.activeChatId === null
        ? raw.activeChatId
        : DEFAULT_PHONE_STATE.activeChatId,
    readChatIds: Array.isArray(raw.readChatIds)
      ? raw.readChatIds.filter((x): x is string => typeof x === 'string')
      : [],
    dismissedNotificationIds: Array.isArray(raw.dismissedNotificationIds)
      ? raw.dismissedNotificationIds.filter((x): x is string => typeof x === 'string')
      : [],
    lastBrowserUrl:
      typeof raw.lastBrowserUrl === 'string' && raw.lastBrowserUrl.trim()
        ? raw.lastBrowserUrl
        : DEFAULT_PHONE_STATE.lastBrowserUrl,
    wallpaperStyle,
    silentMode:
      typeof raw.silentMode === 'boolean' ? raw.silentMode : DEFAULT_PHONE_STATE.silentMode,
  };
}

function sanitizeNotebookNotes(raw?: unknown): Record<string, string> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const result: Record<string, string> = {};
  for (const [k, v] of Object.entries(raw)) {
    if (typeof k === 'string' && typeof v === 'string') {
      result[k] = v.slice(0, 6000);
    }
  }
  return result;
}

function sanitizeTutorialStage(raw: unknown): TutorialStageId {
  const validStages: readonly TutorialStageId[] = [
    'objective',
    'interact',
    'message',
    'inspect',
    'verify',
    'notebook',
    'decision',
    'feedback',
    'complete',
  ];
  return typeof raw === 'string' && (validStages as readonly string[]).includes(raw)
    ? (raw as TutorialStageId)
    : 'objective';
}

const VALID_CASE_APPS: readonly CaseAppId[] = [
  'messages',
  'email',
  'browser',
  'social',
  'records',
  'videos',
  'files',
];

const VALID_APP_IDS: readonly AppId[] = [
  ...VALID_CASE_APPS,
  'notes',
  'creator',
  'pulse',
  'relance',
];

const VALID_WINDOW_IDS: readonly WindowId[] = [
  ...VALID_APP_IDS,
  'dossier',
  'tools',
  'evidence',
  'notebook',
  'settings',
];

function sanitizeStringArray(raw: unknown, maxLen = 120): string[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter((item): item is string => typeof item === 'string' && item.length > 0).slice(0, maxLen);
}

function sanitizeWindowIds(raw: unknown, fallback: WindowId[] = []): WindowId[] {
  if (!Array.isArray(raw)) return fallback;
  const filtered = raw.filter(
    (id): id is WindowId =>
      typeof id === 'string' && (VALID_WINDOW_IDS as readonly string[]).includes(id)
  );
  return filtered;
}

export function sanitizeActiveInvestigation(
  raw: unknown
): PersistedActiveInvestigationState | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const obj = raw as Record<string, unknown>;
  if (typeof obj.caseId !== 'string') return null;
  const caseDef = getCaseById(obj.caseId);
  if (!caseDef) return null;

  const defaultUrl = caseDef.browserData?.initialUrl ?? 'https://achatudo.example';
  const validApp: AppId =
    typeof obj.activeApp === 'string' && (VALID_APP_IDS as readonly string[]).includes(obj.activeApp)
      ? (obj.activeApp as AppId)
      : caseDef.defaultApp;

  const visitedApps = Array.isArray(obj.visitedApps)
    ? obj.visitedApps.filter(
        (id): id is CaseAppId =>
          typeof id === 'string' && (VALID_CASE_APPS as readonly string[]).includes(id)
      )
    : [caseDef.defaultApp];

  const validEvidenceIds = new Set(caseDef.evidences.map((e) => e.id));
  const discoveredEvidenceIds = sanitizeStringArray(obj.discoveredEvidenceIds).filter((id) =>
    validEvidenceIds.has(id)
  );
  const registeredEvidenceIds = sanitizeStringArray(obj.registeredEvidenceIds).filter((id) =>
    validEvidenceIds.has(id)
  );

  const validTools = ['domain', 'identity', 'crosscheck'] as const;
  const usedTools = Array.isArray(obj.usedTools)
    ? obj.usedTools.filter(
        (t): t is 'domain' | 'identity' | 'crosscheck' =>
          typeof t === 'string' && (validTools as readonly string[]).includes(t)
      )
    : [];

  const domainMap = new Map(caseDef.domainRecords.map((r) => [r.domain, r]));
  const domainLookups: DomainAnalysisRecord[] = [];
  if (Array.isArray(obj.domainLookups)) {
    for (const item of obj.domainLookups) {
      if (item && typeof item === 'object' && typeof (item as DomainAnalysisRecord).domain === 'string') {
        const canonical = domainMap.get((item as DomainAnalysisRecord).domain);
        if (canonical && !domainLookups.some((d) => d.domain === canonical.domain)) {
          domainLookups.push(canonical);
        }
      }
    }
  }

  const identityMap = new Map(caseDef.identityRecords.map((r) => [r.normalizedKey, r]));
  const identityLookups: IdentityCheckRecord[] = [];
  if (Array.isArray(obj.identityLookups)) {
    for (const item of obj.identityLookups) {
      if (
        item &&
        typeof item === 'object' &&
        typeof (item as IdentityCheckRecord).normalizedKey === 'string'
      ) {
        const canonical = identityMap.get((item as IdentityCheckRecord).normalizedKey);
        if (canonical && !identityLookups.some((i) => i.normalizedKey === canonical.normalizedKey)) {
          identityLookups.push(canonical);
        }
      }
    }
  }

  const crossCheckMap = new Map(caseDef.crossCheckRules.map((r) => [r.id, r]));
  const discoveredCrossChecks: CrossCheckRule[] = [];
  if (Array.isArray(obj.discoveredCrossChecks)) {
    for (const item of obj.discoveredCrossChecks) {
      if (item && typeof item === 'object' && typeof (item as CrossCheckRule).id === 'string') {
        const canonical = crossCheckMap.get((item as CrossCheckRule).id);
        if (canonical && !discoveredCrossChecks.some((c) => c.id === canonical.id)) {
          discoveredCrossChecks.push(canonical);
        }
      }
    }
  }

  const rawTabs = Array.isArray(obj.browserTabs) ? obj.browserTabs : [];
  const browserTabs: PersistedBrowserTab[] = [];
  for (const t of rawTabs) {
    if (!t || typeof t !== 'object') continue;
    const tab = t as Partial<PersistedBrowserTab>;
    if (typeof tab.id !== 'string' || !tab.id.trim()) continue;
    const history = sanitizeStringArray(tab.history, 30);
    const safeHistory = history.length > 0 ? history : [typeof tab.url === 'string' && tab.url ? tab.url : defaultUrl];
    const idx =
      typeof tab.historyIndex === 'number' && Number.isFinite(tab.historyIndex)
        ? Math.max(0, Math.min(safeHistory.length - 1, Math.round(tab.historyIndex)))
        : safeHistory.length - 1;
    browserTabs.push({
      id: tab.id,
      url: safeHistory[idx] ?? defaultUrl,
      history: safeHistory,
      historyIndex: idx,
    });
  }
  if (browserTabs.length === 0) {
    browserTabs.push({
      id: 'tab-1',
      url: defaultUrl,
      history: [defaultUrl],
      historyIndex: 0,
    });
  }

  const activeBrowserTabId =
    typeof obj.activeBrowserTabId === 'string' &&
    browserTabs.some((t) => t.id === obj.activeBrowserTabId)
      ? obj.activeBrowserTabId
      : browserTabs[0].id;
  const activeTabObj = browserTabs.find((t) => t.id === activeBrowserTabId) ?? browserTabs[0];

  const defaultWindows: WindowId[] = [caseDef.defaultApp, 'notebook'];
  const openWindows = sanitizeWindowIds(obj.openWindows, defaultWindows);
  const safeOpenWindows = openWindows.length > 0 ? openWindows : defaultWindows;
  const minimizedWindows = sanitizeWindowIds(obj.minimizedWindows, []);
  const maximizedWindows = sanitizeWindowIds(obj.maximizedWindows, []);
  const windowOrder = sanitizeWindowIds(obj.windowOrder, safeOpenWindows);

  const windowGeometries: Partial<Record<WindowId, PersistedWindowGeometry>> = {};
  if (obj.windowGeometries && typeof obj.windowGeometries === 'object' && !Array.isArray(obj.windowGeometries)) {
    for (const [winKey, geoVal] of Object.entries(obj.windowGeometries)) {
      if (!(VALID_WINDOW_IDS as readonly string[]).includes(winKey)) continue;
      const g = geoVal as Partial<PersistedWindowGeometry> | null;
      if (
        g &&
        typeof g.x === 'number' &&
        typeof g.y === 'number' &&
        Number.isFinite(g.x) &&
        Number.isFinite(g.y)
      ) {
        windowGeometries[winKey as WindowId] = {
          x: Math.max(0, Math.round(g.x)),
          y: Math.max(0, Math.round(g.y)),
          w: Math.max(320, typeof g.w === 'number' && Number.isFinite(g.w) ? Math.round(g.w) : 640),
          h: Math.max(260, typeof g.h === 'number' && Number.isFinite(g.h) ? Math.round(g.h) : 480),
        };
      }
    }
  }

  const validHypotheses: readonly WorkingHypothesis[] = [
    'fraud',
    'legitimate',
    'misunderstanding',
    'insufficient',
  ];
  const workingHypothesis: WorkingHypothesis | null =
    typeof obj.workingHypothesis === 'string' &&
    (validHypotheses as readonly string[]).includes(obj.workingHypothesis)
      ? (obj.workingHypothesis as WorkingHypothesis)
      : null;

  const validVerdicts: readonly VerdictCategory[] = ['fraud', 'legitimate', 'inconclusive'];
  const draftVerdict: VerdictCategory | null =
    typeof obj.draftVerdict === 'string' &&
    (validVerdicts as readonly string[]).includes(obj.draftVerdict)
      ? (obj.draftVerdict as VerdictCategory)
      : null;

  const hintTierRaw = obj.hintTier;
  const hintTier: 0 | 1 | 2 | 3 =
    hintTierRaw === 1 || hintTierRaw === 2 || hintTierRaw === 3 ? hintTierRaw : 0;

  const phoneReplyHistory: Record<string, string[]> = {};
  if (obj.phoneReplyHistory && typeof obj.phoneReplyHistory === 'object' && !Array.isArray(obj.phoneReplyHistory)) {
    for (const [threadId, list] of Object.entries(obj.phoneReplyHistory)) {
      if (typeof threadId === 'string') {
        const cleanList = sanitizeStringArray(list, 20);
        if (cleanList.length > 0) {
          phoneReplyHistory[threadId] = cleanList;
        }
      }
    }
  }

  const draftSelectedEvidenceIds = Array.isArray(obj.draftSelectedEvidenceIds)
    ? sanitizeStringArray(obj.draftSelectedEvidenceIds, 10).filter((id) => validEvidenceIds.has(id))
    : null;

  return {
    caseId: caseDef.id,
    activeApp: validApp,
    visitedApps: visitedApps.length > 0 ? visitedApps : [caseDef.defaultApp],
    activeChatId:
      typeof obj.activeChatId === 'string' || obj.activeChatId === null
        ? obj.activeChatId
        : caseDef.messagesData?.[0]?.id ?? null,
    activeEmailId:
      typeof obj.activeEmailId === 'string' || obj.activeEmailId === null
        ? obj.activeEmailId
        : caseDef.emailData?.[0]?.id ?? null,
    activeBrowserUrl:
      typeof obj.activeBrowserUrl === 'string' && obj.activeBrowserUrl.trim()
        ? obj.activeBrowserUrl
        : activeTabObj.url,
    browserHistory:
      sanitizeStringArray(obj.browserHistory, 30).length > 0
        ? sanitizeStringArray(obj.browserHistory, 30)
        : activeTabObj.history,
    browserTabs,
    activeBrowserTabId,
    discoveredEvidenceIds,
    registeredEvidenceIds,
    usedTools,
    domainLookups,
    identityLookups,
    discoveredCrossChecks,
    workingHypothesis,
    hypothesisNote: typeof obj.hypothesisNote === 'string' ? obj.hypothesisNote.slice(0, 260) : '',
    hintTier,
    draftVerdict,
    draftReasoningId: typeof obj.draftReasoningId === 'string' ? obj.draftReasoningId : '',
    draftSelectedEvidenceIds,
    openWindows: safeOpenWindows,
    minimizedWindows,
    maximizedWindows,
    windowOrder: windowOrder.length > 0 ? windowOrder : safeOpenWindows,
    windowGeometries,
    notifiedObjectiveIds: sanitizeStringArray(obj.notifiedObjectiveIds, 40),
    visitedUrls: sanitizeStringArray(obj.visitedUrls, 60),
    viewedEmailHeaderIds: sanitizeStringArray(obj.viewedEmailHeaderIds, 40),
    inspectedPhoneNotificationIds: sanitizeStringArray(obj.inspectedPhoneNotificationIds, 40),
    inspectedPhoneContactIds: sanitizeStringArray(obj.inspectedPhoneContactIds, 40),
    phoneReplyHistory,
  };
}

/**
 * Backward-compatible migration from legacy v1 save data to v2 schema.
 * Preserves reports, achievements, and settings seamlessly.
 */
export function migrateSavePayload(rawJson: string | null): PersistedSaveData {
  const fallback: PersistedSaveData = {
    version: 2,
    hasSeenOpening: false,
    hasCompletedTutorial: false,
    tutorialSkipped: false,
    tutorialStage: 'objective',
    completedCoachMarks: [],
    lastCaseId: null,
    lastSessionMode: null,
    activeInvestigation: null,
    reports: {},
    unlockedAchievements: [],
    settings: { ...DEFAULT_SETTINGS },
    playerProfile: { ...DEFAULT_PLAYER_PROFILE },
    notificationSettings: { ...DEFAULT_NOTIFICATION_SETTINGS },
    worldState: createInitialWorldState(),
    phoneState: { ...DEFAULT_PHONE_STATE },
    caseNotebookNotes: {},
  };

  if (!rawJson) return fallback;

  try {
    const parsed = JSON.parse(rawJson) as Record<string, unknown>;
    if (!parsed || typeof parsed !== 'object') return fallback;

    const version = parsed.version;
    if (version !== 1 && version !== 2) return fallback;

    const reports =
      parsed.reports && typeof parsed.reports === 'object'
        ? (parsed.reports as Record<string, CompletedCaseReport>)
        : {};
    const unlockedAchievements = Array.isArray(parsed.unlockedAchievements)
      ? (parsed.unlockedAchievements.filter((id): id is string => typeof id === 'string'))
      : [];

    const settings = sanitizeSettings(parsed.settings as Partial<GameSettings> | undefined);

    if (version === 1) {
      const legacyExperienced = Object.keys(reports).length > 0;
      return {
        version: 2,
        hasSeenOpening: false,
        hasCompletedTutorial: legacyExperienced,
        tutorialSkipped: false,
        tutorialStage: 'objective',
        completedCoachMarks: [],
        lastCaseId: null,
        lastSessionMode: legacyExperienced ? 'campaign' : null,
        activeInvestigation: null,
        reports,
        unlockedAchievements,
        settings,
        playerProfile: {
          ...DEFAULT_PLAYER_PROFILE,
          // Existing players returning from v1 already know the game; let them customize anytime without jarring block
          hasCompletedOnboarding: legacyExperienced,
        },
        notificationSettings: { ...DEFAULT_NOTIFICATION_SETTINGS },
        worldState: createInitialWorldState(),
        phoneState: { ...DEFAULT_PHONE_STATE },
        caseNotebookNotes: {},
      };
    }

    const existingCompleted = Object.keys(reports).length > 0;
    const hasCompletedTutorial =
      typeof parsed.hasCompletedTutorial === 'boolean'
        ? parsed.hasCompletedTutorial
        : existingCompleted;
    const tutorialSkipped =
      typeof parsed.tutorialSkipped === 'boolean' ? parsed.tutorialSkipped : false;

    const activeInvestigation = sanitizeActiveInvestigation(parsed.activeInvestigation);

    const lastCaseId =
      typeof parsed.lastCaseId === 'string' && parsed.lastCaseId.trim()
        ? parsed.lastCaseId
        : activeInvestigation?.caseId ?? null;
    const lastSessionMode =
      parsed.lastSessionMode === 'campaign' || parsed.lastSessionMode === 'freeroam'
        ? parsed.lastSessionMode
        : existingCompleted || activeInvestigation
          ? 'campaign'
          : null;

    return {
      version: 2,
      hasSeenOpening: typeof parsed.hasSeenOpening === 'boolean' ? parsed.hasSeenOpening : false,
      hasCompletedTutorial,
      tutorialSkipped,
      tutorialStage: sanitizeTutorialStage(parsed.tutorialStage),
      completedCoachMarks: Array.isArray(parsed.completedCoachMarks)
        ? parsed.completedCoachMarks.filter((id): id is string => typeof id === 'string')
        : [],
      lastCaseId,
      lastSessionMode,
      activeInvestigation,
      reports,
      unlockedAchievements,
      settings,
      playerProfile: sanitizePlayerProfile(
        parsed.playerProfile as Partial<PlayerProfile> | undefined
      ),
      notificationSettings: sanitizeNotificationSettings(
        parsed.notificationSettings as Partial<NotificationSettings> | undefined
      ),
      worldState: sanitizeWorldState(parsed.worldState as Partial<PersistedWorldState> | undefined),
      phoneState: sanitizePhoneState(parsed.phoneState as Partial<PhonePersistedState> | undefined),
      caseNotebookNotes: sanitizeNotebookNotes(parsed.caseNotebookNotes),
    };
  } catch {
    return fallback;
  }
}

export function loadPersistedSave(): PersistedSaveData {
  if (typeof window === 'undefined') {
    return migrateSavePayload(null);
  }
  try {
    const raw = window.localStorage.getItem(SAVE_STORAGE_KEY);
    return migrateSavePayload(raw);
  } catch {
    return migrateSavePayload(null);
  }
}

export function persistSave(data: PersistedSaveData): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota issues gracefully
  }
}
