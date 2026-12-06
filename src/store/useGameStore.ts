import { create } from 'zustand';
import { soundEngine } from '../audio/soundEngine';
import { evaluateUnlockedAchievements } from '../data/achievements';
import { CAMPAIGN_CASES, getCaseById, TUTORIAL_CASE_ID } from '../data/cases';
import { WORLD_EVENTS } from '../data/world/events';
import { WORLD_VIDEOS } from '../data/world/videos';
import {
  buildProtagonistVideoDefinition,
  getAllPulsoDraftDefinitions,
  getAllVideoTopics,
} from '../data/world/protagonistContent';
import {
  evaluateCrossCheck,
  evaluateDecision,
  lookupDomainRecord,
  lookupIdentityRecord,
} from '../engine/caseEngine';
import { applyEventToWorldState, selectNextWorldEvent } from '../engine/eventScheduler';
import {
  evaluateCaseNotebook,
  findNewlyCompletedObjectives,
} from '../engine/notebookEngine';
import {
  appendReactiveEventUnique,
  buildReactivePulsoReactionEventId,
  buildReactiveVideoEventId,
  getSafeEcosystem,
  recordCaseCompletionReactiveEvents,
  syncReactiveStateWithReports,
} from '../engine/reactiveWorldEngine';
import {
  computeSnappedGeometry,
  type WindowSnapTarget,
} from '../engine/windowManager';
import {
  getUIText,
  localizeCase,
  localizeWorldEvent,
} from '../i18n';
import {
  loadCustomWallpaperDataUrl,
  loadPlayerAvatarDataUrl,
  removeCustomWallpaperDataUrl,
  removePlayerAvatarDataUrl,
  saveCustomWallpaperDataUrl,
  savePlayerAvatarDataUrl,
} from '../persistence/mediaDb';
import {
  createInitialEcosystemState,
  createInitialWorldState,
  DEFAULT_PHONE_STATE,
  DEFAULT_PLAYER_PROFILE,
  loadPersistedSave,
  migrateSavePayload,
  persistSave,
  sanitizeDisplayName,
  sanitizePlayerHandle,
  type PersistedActiveInvestigationState,
} from '../persistence/saveMigration';
import type {
  AppId,
  CaseAppId,
  CompletedCaseReport,
  CrossCheckRule,
  DesktopCustomization,
  DomainAnalysisRecord,
  ForumComment,
  GameLanguage,
  GameNotification,
  GameScreen,
  GameSettings,
  IdentityCheckRecord,
  MarketplaceOrder,
  NotebookTabId,
  SettingsTabId,
  NotificationHistoryItem,
  NotificationSettings,
  PersistedEcosystemState,
  PersistedWorldState,
  PhoneAppId,
  PhonePersistedState,
  PhoneRuntimeState,
  PlayerProfile,
  ProtagonistChannelBannerId,
  ProtagonistChannelConfig,
  PublicationTone,
  PulsoPost,
  PulsoReply,
  RelanceSentSnap,
  TutorialPracticeAttempt,
  TutorialStageId,
  VerdictCategory,
  VideoComment,
  VideoDefinition,
  WindowId,
  WorkingHypothesis,
  WorldEventDefinition,
  WorldNote,
} from '../types/game';

const TUTORIAL_STAGE_ORDER: TutorialStageId[] = [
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

function isStageBeforeOrEqual(a: TutorialStageId, b: TutorialStageId): boolean {
  return TUTORIAL_STAGE_ORDER.indexOf(a) <= TUTORIAL_STAGE_ORDER.indexOf(b);
}

export interface BrowserTabState {
  id: string;
  url: string;
  history: string[];
  historyIndex: number;
}

export interface WindowGeometry {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface ActiveInvestigationState {
  caseId: string;
  activeApp: AppId;
  visitedApps: CaseAppId[];
  activeChatId: string | null;
  activeEmailId: string | null;
  activeBrowserUrl: string | null;
  browserHistory: string[];
  browserTabs: BrowserTabState[];
  activeBrowserTabId: string;
  discoveredEvidenceIds: string[];
  registeredEvidenceIds: string[];
  usedTools: Array<'domain' | 'identity' | 'crosscheck'>;
  domainLookups: DomainAnalysisRecord[];
  identityLookups: IdentityCheckRecord[];
  discoveredCrossChecks: CrossCheckRule[];
  inspectedModalEvidenceId: string | null;
  prefilledToolQuery: { tool: 'domain' | 'identity'; query: string } | null;
  workingHypothesis: WorkingHypothesis | null;
  hypothesisNote: string;
  hintTier: 0 | 1 | 2 | 3;
  draftVerdict: VerdictCategory | null;
  draftReasoningId: string;
  draftSelectedEvidenceIds: string[] | null;
  // OS Desktop Window Manager
  openWindows: WindowId[];
  minimizedWindows: WindowId[];
  maximizedWindows: WindowId[];
  windowOrder: WindowId[];
  windowGeometries: Partial<Record<WindowId, WindowGeometry>>;
  // Investigation Notebook live tracking
  notifiedObjectiveIds?: string[];
  visitedUrls?: string[];
  viewedEmailHeaderIds?: string[];
  // Phone-based investigation state
  inspectedPhoneNotificationIds?: string[];
  inspectedPhoneContactIds?: string[];
  phoneReplyHistory?: Record<string, string[]>;
}

export interface FreeRoamDesktopState {
  activeApp: AppId;
  activeChatId: string;
  activeEmailId: string;
  activeBrowserUrl: string;
  browserTabs: BrowserTabState[];
  activeBrowserTabId: string;
  activeVideoId: string;
  openWindows: WindowId[];
  minimizedWindows: WindowId[];
  maximizedWindows: WindowId[];
  windowOrder: WindowId[];
  windowGeometries: Partial<Record<WindowId, WindowGeometry>>;
}

function getDefaultWindowGeometry(winId: WindowId): WindowGeometry {
  const vw = (typeof window !== 'undefined' && window.innerWidth > 0) ? window.innerWidth : 1440;
  const vh = (typeof window !== 'undefined' && window.innerHeight > 0) ? window.innerHeight : 900;
  const canvasH = Math.max(460, vh - 92);
  const usableW = Math.max(900, vw - 132);
  const usableH = Math.max(440, canvasH - 20);

  if (winId === 'settings') {
    const w = Math.min(820, usableW);
    const h = Math.min(580, usableH - 16);
    return {
      x: Math.max(120, Math.round((vw - w) / 2)),
      y: Math.max(16, Math.round((canvasH - h) / 2)),
      w,
      h,
    };
  }

  if (winId === 'dossier' || winId === 'tools' || winId === 'evidence' || winId === 'notebook') {
    const w =
      winId === 'notebook'
        ? Math.min(460, Math.round(usableW * 0.37))
        : Math.min(430, Math.round(usableW * 0.35));
    const h = Math.min(620, usableH - 16);
    const offset =
      winId === 'notebook'
        ? 0
        : winId === 'dossier'
          ? 16
          : winId === 'tools'
            ? 28
            : 44;
    return {
      x: Math.max(120, vw - w - 24 - offset),
      y: 14 + Math.round(offset * 0.55),
      w,
      h,
    };
  }

  const appW = Math.min(880, Math.round(usableW * 0.66));
  const appH = Math.min(630, usableH - 16);
  const offsets: Record<AppId, number> = {
    messages: 0,
    browser: 26,
    email: 44,
    social: 60,
    pulse: 52,
    relance: 68,
    records: 74,
    videos: 22,
    files: 48,
    notes: 64,
    creator: 36,
  };
  const offset = offsets[winId as AppId] ?? 20;
  return {
    x: 118 + offset,
    y: 14 + Math.round(offset * 0.5),
    w: appW,
    h: appH,
  };
}

function createInitialFreeRoamDesktop(): FreeRoamDesktopState {
  const initialUrl = 'https://folhadarede.example';
  return {
    activeApp: 'videos',
    activeChatId: 'chat-rafael-free',
    activeEmailId: 'em-boas-vindas',
    activeBrowserUrl: initialUrl,
    browserTabs: [
      {
        id: 'fr-tab-1',
        url: initialUrl,
        history: [initialUrl],
        historyIndex: 0,
      },
    ],
    activeBrowserTabId: 'fr-tab-1',
    activeVideoId: WORLD_VIDEOS[0].id,
    openWindows: ['videos'],
    minimizedWindows: [],
    maximizedWindows: [],
    windowOrder: ['videos'],
    windowGeometries: {
      videos: getDefaultWindowGeometry('videos'),
    },
  };
}

function createInitialInvestigation(caseId: string): ActiveInvestigationState | null {
  const caseDef = getCaseById(caseId);
  if (!caseDef) return null;

  const initialUrl = caseDef.browserData?.initialUrl ?? 'https://achatudo.example';
  const initialTabId = 'tab-1';
  const defaultWindows: WindowId[] = [caseDef.defaultApp, 'notebook'];

  return {
    caseId: caseDef.id,
    activeApp: caseDef.defaultApp,
    visitedApps: [caseDef.defaultApp],
    activeChatId: caseDef.messagesData?.[0]?.id ?? null,
    activeEmailId: caseDef.emailData?.[0]?.id ?? null,
    activeBrowserUrl: initialUrl,
    browserHistory: [initialUrl],
    browserTabs: [
      {
        id: initialTabId,
        url: initialUrl,
        history: [initialUrl],
        historyIndex: 0,
      },
    ],
    activeBrowserTabId: initialTabId,
    discoveredEvidenceIds: [],
    registeredEvidenceIds: [],
    usedTools: [],
    domainLookups: [],
    identityLookups: [],
    discoveredCrossChecks: [],
    inspectedModalEvidenceId: null,
    prefilledToolQuery: null,
    workingHypothesis: null,
    hypothesisNote: '',
    hintTier: 0,
    draftVerdict: null,
    draftReasoningId: '',
    draftSelectedEvidenceIds: null,
    openWindows: defaultWindows,
    minimizedWindows: [],
    maximizedWindows: [],
    windowOrder: [caseDef.defaultApp, 'notebook'],
    windowGeometries: {
      [caseDef.defaultApp]: getDefaultWindowGeometry(caseDef.defaultApp),
      notebook: getDefaultWindowGeometry('notebook'),
    },
    notifiedObjectiveIds: [],
    visitedUrls: [initialUrl],
    viewedEmailHeaderIds: [],
    inspectedPhoneNotificationIds: [],
    inspectedPhoneContactIds: [],
    phoneReplyHistory: {},
  };
}

function recordVisitedCaseApp(visited: CaseAppId[], appId: string): CaseAppId[] {
  const caseApps: readonly string[] = [
    'messages',
    'email',
    'browser',
    'social',
    'records',
    'videos',
    'files',
  ];
  if (!caseApps.includes(appId)) return visited;
  const typed = appId as CaseAppId;
  return visited.includes(typed) ? visited : [...visited, typed];
}

function bringWindowToFront(order: WindowId[], winId: WindowId): WindowId[] {
  return [...order.filter((id) => id !== winId), winId];
}

export type ProfileModalIntent = 'edit' | 'onboarding_campaign' | 'onboarding_freeroam';

interface GameStoreState {
  screen: GameScreen;
  hasSeenOpening: boolean;
  hasCompletedTutorial: boolean;
  tutorialSkipped: boolean;
  tutorialStage: TutorialStageId;
  tutorialPracticeAttempt: TutorialPracticeAttempt;
  completedCoachMarks: string[];
  lastCaseId: string | null;
  lastSessionMode: 'campaign' | 'freeroam' | null;
  returnScreenAfterGuide: GameScreen;
  pendingBootTarget: 'campaign' | 'freeroam' | null;
  pendingBootCaseId: string | null;
  reports: Record<string, CompletedCaseReport>;
  unlockedAchievements: string[];
  settings: GameSettings;
  playerProfile: PlayerProfile;
  playerAvatarDataUrl: string | null;
  customWallpaperDataUrl: string | null;
  notificationSettings: NotificationSettings;
  worldState: PersistedWorldState;
  activeInvestigation: ActiveInvestigationState | null;
  freeRoamDesktop: FreeRoamDesktopState;
  phoneState: PhoneRuntimeState;
  caseNotebookNotes: Record<string, string>;
  activeNotebookTab: NotebookTabId;
  activeReportCaseId: string | null;
  rightPanelTab: 'dossier' | 'tools' | 'evidence';
  activeToolTab: 'domain' | 'identity' | 'crosscheck';
  isDecisionModalOpen: boolean;
  isSettingsModalOpen: boolean;
  settingsInitialTab?: SettingsTabId;
  isPersonalizeModalOpen: boolean;
  isPauseModalOpen: boolean;
  isProfileModalOpen: boolean;
  profileModalIntent: ProfileModalIntent;
  isNotificationDrawerOpen: boolean;
  notifications: GameNotification[];

  // Navigation & shell actions
  setScreen: (screen: GameScreen) => void;
  openHowToPlay: (fromScreen?: GameScreen) => void;
  setRightPanelTab: (tab: 'dossier' | 'tools' | 'evidence') => void;
  setActiveToolTab: (tab: 'domain' | 'identity' | 'crosscheck') => void;
  openNotebook: (tab?: NotebookTabId) => void;
  setNotebookTab: (tab: NotebookTabId) => void;
  setCaseNotebookNote: (caseId: string, note: string) => void;
  markEmailHeadersViewed: (emailId: string) => void;
  setDecisionModalOpen: (open: boolean) => void;
  setSettingsModalOpen: (open: boolean, tab?: SettingsTabId) => void;
  setPersonalizeModalOpen: (open: boolean) => void;
  setPauseModalOpen: (open: boolean) => void;
  openProfileModal: (intent?: ProfileModalIntent) => void;
  closeProfileModal: () => void;
  setNotificationDrawerOpen: (open: boolean) => void;
  pushNotification: (note: Omit<GameNotification, 'id'>) => void;
  dismissNotification: (id: string) => void;

  // Player Identity & Wallpaper Media actions
  hydratePlayerAvatar: () => Promise<void>;
  hydrateCustomWallpaper: () => Promise<void>;
  saveCustomWallpaper: (dataUrl: string) => Promise<void>;
  removeCustomWallpaper: () => Promise<void>;
  updateDesktopSettings: (partial: Partial<DesktopCustomization>) => void;
  setDesktopIconPosition: (winId: WindowId, col: number, row: number) => void;
  resetDesktopIconPositions: () => void;
  setLanguage: (lang: GameLanguage) => void;
  savePlayerProfile: (params: {
    displayName: string;
    handle: string;
    bio: string;
    avatarDataUrl?: string | null;
    removeAvatar?: boolean;
    useDefault?: boolean;
  }) => Promise<void>;

  // Campaign / Free-Roam / Opening / Tutorial / Coach-Mark flow
  finishOpening: () => void;
  replayOpening: () => void;
  completeCoachMark: (markId: string) => void;
  resetCoachMarks: () => void;
  startTutorial: (skipBoot?: boolean) => void;
  setTutorialStage: (stage: TutorialStageId) => void;
  advanceTutorialStage: () => void;
  prevTutorialStage: () => void;
  skipTutorial: () => void;
  completeTutorialAndStartCase01: () => void;
  resetTutorialPracticeAttempt: () => void;
  submitTutorialPracticeDecision: (params: {
    chosenVerdict: VerdictCategory;
    chosenReasoningId: string;
    selectedEvidenceIds: string[];
  }) => boolean;
  startNewCampaign: (clearSave?: boolean) => void;
  continueCampaign: (caseId: string) => void;
  resumeSavedSession: () => void;
  enterFreeRoam: (skipBoot?: boolean) => void;
  finishIntroToBoot: () => void;
  completeBootToWorkbench: () => void;

  // Case lifecycle
  startCase: (caseId: string, skipBoot?: boolean) => void;
  viewReport: (caseId: string) => void;
  switchApp: (appId: AppId) => void;
  setActiveChat: (chatId: string) => void;
  setActiveEmail: (emailId: string) => void;

  // Browser multi-tab & navigation (supports both Case & Free-Roam)
  navigateBrowser: (url: string) => void;
  browserBack: () => void;
  browserForward: () => void;
  openBrowserTab: (url?: string) => void;
  closeBrowserTab: (tabId: string) => void;
  switchBrowserTab: (tabId: string) => void;

  // OS Window Management (supports both Case & Free-Roam)
  openWindow: (winId: WindowId) => void;
  closeWindow: (winId: WindowId) => void;
  minimizeWindow: (winId: WindowId) => void;
  toggleMaximizeWindow: (winId: WindowId) => void;
  focusWindow: (winId: WindowId) => void;
  moveWindow: (winId: WindowId, x: number, y: number) => void;
  resizeWindow: (winId: WindowId, geometry: WindowGeometry) => void;
  snapWindow: (winId: WindowId, side: WindowSnapTarget) => void;
  resetWindowLayout: () => void;

  // Evidence & inspection
  inspectEvidence: (evidenceId: string, openModal?: boolean) => void;
  closeInspectorModal: () => void;
  toggleRegisterEvidence: (evidenceId: string) => void;
  sendToTool: (tool: 'domain' | 'identity', query: string) => void;
  clearPrefilledToolQuery: () => void;

  // Hypothesis, notes & progressive non-spoiler hints
  setWorkingHypothesis: (hypothesis: WorkingHypothesis | null) => void;
  setHypothesisNote: (note: string) => void;
  advanceHintTier: () => void;
  setDecisionDraft: (draft: {
    verdict?: VerdictCategory | null;
    reasoningId?: string;
    selectedEvidenceIds?: string[] | null;
  }) => void;

  // Investigation tools
  runDomainLookup: (query: string) => DomainAnalysisRecord | null;
  runIdentityLookup: (query: string) => IdentityCheckRecord | null;
  runCrossCheck: (evidenceA: string, evidenceB: string) => {
    matched: CrossCheckRule | null;
    alreadyFound: boolean;
  };

  // Verdict
  submitDecision: (params: {
    chosenVerdict: VerdictCategory;
    chosenReasoningId: string;
    selectedEvidenceIds: string[];
  }) => void;

  // Free-Roam / World apps (Video, Notes, Files, Events, Notifications)
  selectVideo: (videoId: string) => void;
  markVideoWatched: (videoId: string) => void;
  saveVideoProgress: (videoId: string, elapsedSec: number) => void;
  clearVideoHistory: () => void;
  toggleLikeVideo: (videoId: string) => void;
  toggleSaveVideo: (videoId: string) => void;
  toggleSubscribeChannel: (channelId: string) => void;
  addVideoComment: (videoId: string, text: string) => void;
  saveWorldNote: (note: Pick<WorldNote, 'id' | 'title' | 'body'>) => void;
  createWorldNote: () => string;
  deleteWorldNote: (noteId: string) => void;
  markFileRead: (fileId: string) => void;
  tickActivePlaytime: (deltaSec: number) => void;
  triggerNextEligibleEvent: (forcePreview?: boolean) => WorldEventDefinition | null;
  markAllNotificationsRead: () => void;
  markNotificationRead: (id: string) => void;
  openNotificationTarget: (
    item: Pick<NotificationHistoryItem, 'targetApp' | 'targetUrl' | 'targetVideoId'> & {
      id?: string;
    }
  ) => void;

  // Phase 3B Ecosystem Actions (Pulso, Relance, Forum, FeiraJá Marketplace)
  togglePulsoLike: (postId: string) => void;
  togglePulsoRepost: (postId: string) => void;
  togglePulsoBookmark: (postId: string) => void;
  togglePulsoFollow: (handle: string) => void;
  createPulsoPost: (text: string, topicTag?: string) => void;
  addPulsoReply: (postId: string, text: string) => void;
  markRelanceStoryViewed: (storyId: string) => void;
  openRelanceSnap: (snapId: string) => void;
  expireRelanceSnap: (snapId: string) => void;
  replyRelanceSnap: (snapId: string, replyText: string) => void;
  sendRelanceSnap: (params: {
    recipientName: string;
    recipientHandle: string;
    caption: string;
    visual: string;
  }) => void;
  voteForumItem: (itemId: string, dir: 'up' | 'down') => void;
  addForumComment: (threadId: string, text: string) => void;
  toggleMarketplaceSaved: (productId: string) => void;
  placeMarketplaceOrder: (params: {
    productId: string;
    productTitle: string;
    sellerName: string;
    paymentMethod: 'Pix' | 'Cartão 3x';
    totalCents: number;
  }) => void;

  // Phase 3C Reactive World & Protagonist Content Creation
  publishPredefinedPulsoDraft: (draftId: string, tone: PublicationTone) => PulsoPost | null;
  createTelafioChannel: (params: {
    channelName: string;
    description: string;
    bannerId: ProtagonistChannelBannerId;
  }) => void;
  updateTelafioChannel: (
    partial: Partial<Pick<ProtagonistChannelConfig, 'channelName' | 'description' | 'bannerId'>>
  ) => void;
  publishTelafioVideo: (topicId: string) => VideoDefinition | null;
  markNewsArticleRead: (articleId: string) => void;
  markForumThreadRead: (threadId: string) => void;

  // Persistent Smartphone actions (reusable across Free Roam & campaign cases)
  togglePhone: () => void;
  setPhoneOpen: (open: boolean) => void;
  openPhoneApp: (app: PhoneAppId) => void;
  goPhoneHome: () => void;
  openPhoneChat: (chatId: string | null) => void;
  markPhoneChatRead: (chatId: string) => void;
  openPhoneSocialProfile: (profileId?: string | null) => void;
  selectPhoneContact: (contactId: string | null) => void;
  navigatePhoneBrowser: (url: string) => void;
  dismissPhoneNotification: (id: string) => void;
  inspectPhoneNotification: (notificationId: string) => void;
  inspectPhoneContact: (contactId: string, evidenceId?: string) => void;
  sendPhoneChatReply: (threadId: string, optionId: string) => void;
  updatePhoneSettings: (
    partial: Partial<Pick<PhonePersistedState, 'silentMode' | 'wallpaperStyle'>>
  ) => void;

  // Settings & reset
  updateSettings: (partial: Partial<GameSettings>) => void;
  updateNotificationSettings: (partial: Partial<NotificationSettings>) => void;
  resetAllProgress: () => void;
  exportSaveFile: () => void;
  importSaveFile: (jsonString: string) => boolean;
}

const initialPersisted = loadPersistedSave();
soundEngine.configure({
  audioEnabled: initialPersisted.settings.audioEnabled,
  masterVolume: initialPersisted.settings.masterVolume,
  volume: initialPersisted.settings.volume,
  ambienceEnabled: initialPersisted.settings.ambienceEnabled,
  ambienceVolume: initialPersisted.settings.ambienceVolume,
  videoAudioEnabled: initialPersisted.settings.videoAudioEnabled,
  dialogueAudioEnabled: initialPersisted.settings.dialogueAudioEnabled,
  musicAudioEnabled: initialPersisted.settings.musicAudioEnabled,
  musicVolume: initialPersisted.settings.musicVolume,
});

function serializeActiveInvestigation(
  inv: ActiveInvestigationState | null
): PersistedActiveInvestigationState | null {
  if (!inv) return null;
  const {
    inspectedModalEvidenceId: _modalId,
    prefilledToolQuery: _prefilled,
    ...rest
  } = inv;
  void _modalId;
  void _prefilled;
  return rest;
}

function hydrateActiveInvestigation(
  persisted: PersistedActiveInvestigationState | null | undefined,
  hasCompletedTutorial: boolean,
  tutorialSkipped: boolean
): ActiveInvestigationState | null {
  if (!persisted) return null;
  if (persisted.caseId === TUTORIAL_CASE_ID && (hasCompletedTutorial || tutorialSkipped)) {
    return null;
  }
  return {
    ...persisted,
    inspectedModalEvidenceId: null,
    prefilledToolQuery: null,
  };
}

function syncSaveFromState(state: GameStoreState) {
  const {
    isOpen: _isOpen,
    selectedContactId: _selectedContactId,
    activeSocialProfileId: _activeSocialProfileId,
    ...persistedPhone
  } = state.phoneState;
  persistSave({
    version: 2,
    hasSeenOpening: state.hasSeenOpening,
    hasCompletedTutorial: state.hasCompletedTutorial,
    tutorialSkipped: state.tutorialSkipped,
    tutorialStage: state.tutorialStage,
    completedCoachMarks: state.completedCoachMarks,
    lastCaseId: state.lastCaseId,
    lastSessionMode: state.lastSessionMode,
    activeInvestigation: serializeActiveInvestigation(state.activeInvestigation),
    reports: state.reports,
    unlockedAchievements: state.unlockedAchievements,
    settings: state.settings,
    playerProfile: state.playerProfile,
    notificationSettings: state.notificationSettings,
    worldState: state.worldState,
    phoneState: persistedPhone,
    caseNotebookNotes: state.caseNotebookNotes,
  });
}

function recordVisitedUrl(worldState: PersistedWorldState, url: string): PersistedWorldState {
  if (!url || worldState.visitedUrls.includes(url)) return worldState;
  return {
    ...worldState,
    visitedUrls: [...worldState.visitedUrls, url],
  };
}

function checkAndNotifyCompletedObjectives(
  getState: () => GameStoreState,
  setState: (partial: Partial<GameStoreState>) => void
) {
  const state = getState();
  const inv = state.activeInvestigation;
  if (!inv) return;
  const rawCase = getCaseById(inv.caseId);
  if (!rawCase) return;

  const snapshot = evaluateCaseNotebook(
    rawCase,
    inv,
    state.worldState,
    state.reports,
    state.settings.language,
    state.playerProfile.displayName
  );
  const notified = inv.notifiedObjectiveIds ?? [];
  const newlyCompleted = findNewlyCompletedObjectives(snapshot.objectives, notified);
  if (newlyCompleted.length === 0) return;

  const ui = getUIText(state.settings.language);
  setState({
    activeInvestigation: {
      ...inv,
      notifiedObjectiveIds: [...notified, ...newlyCompleted.map((o) => o.id)],
    },
  });

  if (!state.notificationSettings.quietMode) {
    soundEngine.playObjectiveComplete();
    const first = newlyCompleted[0];
    getState().pushNotification({
      title: ui.notebook.objectiveCompletedToast,
      message: first.title,
      tone: 'discovery',
    });
  }
}

const restoredInitialInvestigation = hydrateActiveInvestigation(
  initialPersisted.activeInvestigation,
  Boolean(initialPersisted.hasCompletedTutorial),
  Boolean(initialPersisted.tutorialSkipped)
);

export const useGameStore = create<GameStoreState>((set, get) => ({
  screen: initialPersisted.hasSeenOpening ? 'TITLE' : 'OPENING',
  hasSeenOpening: Boolean(initialPersisted.hasSeenOpening),
  hasCompletedTutorial: Boolean(initialPersisted.hasCompletedTutorial),
  tutorialSkipped: Boolean(initialPersisted.tutorialSkipped),
  tutorialStage: initialPersisted.tutorialStage ?? 'objective',
  tutorialPracticeAttempt: {
    selectedVerdict: null,
    selectedReasoningId: '',
    status: 'idle',
    feedbackMessage: null,
  },
  completedCoachMarks: initialPersisted.completedCoachMarks ?? [],
  lastCaseId: initialPersisted.lastCaseId ?? restoredInitialInvestigation?.caseId ?? null,
  lastSessionMode:
    initialPersisted.lastSessionMode ?? (restoredInitialInvestigation ? 'campaign' : null),
  returnScreenAfterGuide: 'TITLE',
  pendingBootTarget: null,
  pendingBootCaseId: null,
  reports: initialPersisted.reports,
  unlockedAchievements: initialPersisted.unlockedAchievements,
  settings: initialPersisted.settings,
  playerProfile: initialPersisted.playerProfile,
  playerAvatarDataUrl: null,
  customWallpaperDataUrl: null,
  notificationSettings: initialPersisted.notificationSettings,
  worldState: syncReactiveStateWithReports(initialPersisted.worldState, initialPersisted.reports),
  activeInvestigation: restoredInitialInvestigation,
  freeRoamDesktop: createInitialFreeRoamDesktop(),
  phoneState: {
    ...(initialPersisted.phoneState ?? DEFAULT_PHONE_STATE),
    isOpen: false,
    selectedContactId: null,
    activeSocialProfileId: null,
  },
  caseNotebookNotes: initialPersisted.caseNotebookNotes ?? {},
  activeNotebookTab: 'briefing',
  activeReportCaseId: null,
  rightPanelTab: 'dossier',
  activeToolTab: 'domain',
  isDecisionModalOpen: false,
  isSettingsModalOpen: false,
  isPersonalizeModalOpen: false,
  isPauseModalOpen: false,
  isProfileModalOpen: false,
  profileModalIntent: 'edit',
  isNotificationDrawerOpen: false,
  notifications: [],

  setScreen: (screen) => {
    soundEngine.playClick();
    set((state) => ({
      screen,
      isPauseModalOpen: false,
      isNotificationDrawerOpen: false,
      phoneState:
        screen === 'FREE_ROAM' || screen === 'WORKBENCH'
          ? state.phoneState
          : { ...state.phoneState, isOpen: false },
    }));
  },

  openHowToPlay: (fromScreen) => {
    soundEngine.playClick();
    set((state) => ({
      returnScreenAfterGuide: fromScreen ?? state.screen,
      isPauseModalOpen: false,
      screen: 'HOW_TO_PLAY',
    }));
  },

  setRightPanelTab: (tab) => {
    soundEngine.playClick();
    const inv = get().activeInvestigation;
    if (!inv) {
      set({ rightPanelTab: tab });
      return;
    }
    const winId: WindowId = tab;
    set({
      rightPanelTab: tab,
      activeInvestigation: {
        ...inv,
        openWindows: inv.openWindows.includes(winId) ? inv.openWindows : [...inv.openWindows, winId],
        minimizedWindows: inv.minimizedWindows.filter((w) => w !== winId),
        windowOrder: bringWindowToFront(inv.windowOrder, winId),
        windowGeometries: inv.windowGeometries[winId]
          ? inv.windowGeometries
          : { ...inv.windowGeometries, [winId]: getDefaultWindowGeometry(winId) },
      },
    });
    syncSaveFromState(get());
  },

  setActiveToolTab: (tab) => {
    soundEngine.playClick();
    set({ activeToolTab: tab });
  },

  openNotebook: (tab) => {
    const state = get();
    const inv = state.activeInvestigation;
    if (!inv) return;
    soundEngine.playNotebookOpen();
    set({
      activeNotebookTab: tab ?? state.activeNotebookTab,
      activeInvestigation: {
        ...inv,
        openWindows: inv.openWindows.includes('notebook')
          ? inv.openWindows
          : [...inv.openWindows, 'notebook'],
        minimizedWindows: inv.minimizedWindows.filter((w) => w !== 'notebook'),
        windowOrder: bringWindowToFront(inv.windowOrder, 'notebook'),
        windowGeometries: inv.windowGeometries.notebook
          ? inv.windowGeometries
          : { ...inv.windowGeometries, notebook: getDefaultWindowGeometry('notebook') },
      },
    });
    syncSaveFromState(get());
  },

  setNotebookTab: (tab) => {
    if (get().activeNotebookTab !== tab) {
      soundEngine.playNotebookPage();
    }
    set({ activeNotebookTab: tab });
  },

  setCaseNotebookNote: (caseId, note) => {
    set((state) => ({
      caseNotebookNotes: {
        ...state.caseNotebookNotes,
        [caseId]: note.slice(0, 6000),
      },
    }));
    syncSaveFromState(get());
  },

  markEmailHeadersViewed: (emailId) => {
    const inv = get().activeInvestigation;
    if (!inv || !emailId) return;
    const prev = inv.viewedEmailHeaderIds ?? [];
    if (prev.includes(emailId)) return;
    set({
      activeInvestigation: {
        ...inv,
        viewedEmailHeaderIds: [...prev, emailId],
      },
    });
    checkAndNotifyCompletedObjectives(get, set);
    syncSaveFromState(get());
  },

  setDecisionModalOpen: (open) => {
    soundEngine.playClick();
    const inv = get().activeInvestigation;
    if (open && inv?.caseId === TUTORIAL_CASE_ID && isStageBeforeOrEqual(get().tutorialStage, 'decision')) {
      set({
        isDecisionModalOpen: true,
        tutorialStage: 'decision',
      });
      syncSaveFromState(get());
      return;
    }
    set({ isDecisionModalOpen: open });
  },

  setSettingsModalOpen: (open, tab) => {
    soundEngine.playClick();
    set({ isSettingsModalOpen: open, settingsInitialTab: tab });
  },

  setPersonalizeModalOpen: (open) => {
    soundEngine.playClick();
    set({ isPersonalizeModalOpen: open });
  },

  setPauseModalOpen: (open) => {
    soundEngine.playClick();
    set({ isPauseModalOpen: open });
  },

  openProfileModal: (intent = 'edit') => {
    soundEngine.playClick();
    set({ isProfileModalOpen: true, profileModalIntent: intent });
  },

  closeProfileModal: () => {
    soundEngine.playClick();
    set({ isProfileModalOpen: false });
  },

  setNotificationDrawerOpen: (open) => {
    soundEngine.playClick();
    set({ isNotificationDrawerOpen: open });
    if (open) {
      get().markAllNotificationsRead();
    }
  },

  pushNotification: (note) => {
    const id = `note-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    set((state) => ({
      notifications: [...state.notifications.slice(-3), { ...note, id }],
    }));
    setTimeout(() => {
      get().dismissNotification(id);
    }, 5000);
  },

  dismissNotification: (id) => {
    set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id),
    }));
  },

  hydratePlayerAvatar: async () => {
    const mediaId = get().playerProfile.avatarMediaId;
    if (!mediaId) {
      set({ playerAvatarDataUrl: null });
      return;
    }
    const dataUrl = await loadPlayerAvatarDataUrl(mediaId);
    set({ playerAvatarDataUrl: dataUrl });
  },

  hydrateCustomWallpaper: async () => {
    const mediaId = get().settings.desktop.customWallpaperMediaId;
    if (!mediaId) {
      set({ customWallpaperDataUrl: null });
      return;
    }
    const dataUrl = await loadCustomWallpaperDataUrl(mediaId);
    set({ customWallpaperDataUrl: dataUrl });
  },

  saveCustomWallpaper: async (dataUrl) => {
    const mediaId = await saveCustomWallpaperDataUrl(dataUrl);
    const currentSettings = get().settings;
    const nextSettings: GameSettings = {
      ...currentSettings,
      desktop: {
        ...currentSettings.desktop,
        wallpaperId: 'custom',
        customWallpaperMediaId: mediaId,
      },
    };
    soundEngine.playDiscovery();
    set({
      customWallpaperDataUrl: dataUrl,
      settings: nextSettings,
    });
    syncSaveFromState(get());
  },

  removeCustomWallpaper: async () => {
    const currentSettings = get().settings;
    await removeCustomWallpaperDataUrl(currentSettings.desktop.customWallpaperMediaId);
    const nextSettings: GameSettings = {
      ...currentSettings,
      desktop: {
        ...currentSettings.desktop,
        wallpaperId:
          currentSettings.desktop.wallpaperId === 'custom'
            ? 'nocturnal-desk'
            : currentSettings.desktop.wallpaperId,
        customWallpaperMediaId: null,
      },
    };
    soundEngine.playClick();
    set({
      customWallpaperDataUrl: null,
      settings: nextSettings,
    });
    syncSaveFromState(get());
  },

  updateDesktopSettings: (partial) => {
    const currentSettings = get().settings;
    const nextSettings: GameSettings = {
      ...currentSettings,
      desktop: {
        ...currentSettings.desktop,
        ...partial,
      },
    };
    set({ settings: nextSettings });
    syncSaveFromState(get());
  },

  setDesktopIconPosition: (winId, col, row) => {
    const currentSettings = get().settings;
    const prevPositions = currentSettings.desktop.iconPositions ?? {};
    const nextSettings: GameSettings = {
      ...currentSettings,
      desktop: {
        ...currentSettings.desktop,
        iconPositions: {
          ...prevPositions,
          [winId]: {
            col: Math.max(0, Math.min(12, Math.round(col))),
            row: Math.max(0, Math.min(8, Math.round(row))),
          },
        },
      },
    };
    set({ settings: nextSettings });
    syncSaveFromState(get());
  },

  resetDesktopIconPositions: () => {
    const currentSettings = get().settings;
    const { iconPositions: _removed, ...restDesktop } = currentSettings.desktop;
    void _removed;
    set({
      settings: {
        ...currentSettings,
        desktop: restDesktop,
      },
    });
    syncSaveFromState(get());
  },

  setLanguage: (lang) => {
    soundEngine.playClick();
    const currentSettings = get().settings;
    const nextSettings: GameSettings = {
      ...currentSettings,
      language: lang,
    };
    set({ settings: nextSettings });
    syncSaveFromState(get());
  },

  savePlayerProfile: async ({
    displayName,
    handle,
    bio,
    avatarDataUrl,
    removeAvatar,
    useDefault,
  }) => {
    let nextAvatarMediaId = get().playerProfile.avatarMediaId;
    let nextAvatarUrl = get().playerAvatarDataUrl;

    if (useDefault || removeAvatar) {
      await removePlayerAvatarDataUrl(nextAvatarMediaId);
      nextAvatarMediaId = null;
      nextAvatarUrl = null;
    } else if (avatarDataUrl) {
      nextAvatarMediaId = await savePlayerAvatarDataUrl(avatarDataUrl);
      nextAvatarUrl = avatarDataUrl;
    }

    const nextProfile: PlayerProfile = useDefault
      ? {
          ...DEFAULT_PLAYER_PROFILE,
          hasCompletedOnboarding: true,
          isDefaultIdentity: true,
        }
      : {
          displayName: sanitizeDisplayName(displayName),
          handle: sanitizePlayerHandle(handle),
          bio: bio.trim().slice(0, 180) || DEFAULT_PLAYER_PROFILE.bio,
          avatarMediaId: nextAvatarMediaId,
          hasCompletedOnboarding: true,
          isDefaultIdentity: false,
        };

    const intent = get().profileModalIntent;
    set({
      playerProfile: nextProfile,
      playerAvatarDataUrl: nextAvatarUrl,
      isProfileModalOpen: false,
    });
    syncSaveFromState(get());
    soundEngine.playDiscovery();

    if (intent === 'onboarding_campaign') {
      const state = get();
      const needsTutorial =
        !state.hasCompletedTutorial &&
        !state.tutorialSkipped &&
        Object.keys(state.reports).length === 0;
      set({
        pendingBootTarget: 'campaign',
        pendingBootCaseId: needsTutorial ? TUTORIAL_CASE_ID : CAMPAIGN_CASES[0].id,
        screen: 'INTRO',
      });
    } else if (intent === 'onboarding_freeroam') {
      set({
        pendingBootTarget: 'freeroam',
        pendingBootCaseId: null,
        screen: 'BOOT',
      });
    }
  },

  finishOpening: () => {
    set({
      hasSeenOpening: true,
      screen: 'TITLE',
    });
    syncSaveFromState(get());
  },

  replayOpening: () => {
    soundEngine.playClick();
    set({
      isSettingsModalOpen: false,
      isPauseModalOpen: false,
      isPersonalizeModalOpen: false,
      isProfileModalOpen: false,
      isNotificationDrawerOpen: false,
      screen: 'OPENING',
    });
  },

  completeCoachMark: (markId) => {
    const prev = get().completedCoachMarks;
    if (prev.includes(markId)) return;
    set({
      completedCoachMarks: [...prev, markId],
    });
    syncSaveFromState(get());
  },

  resetCoachMarks: () => {
    soundEngine.playClick();
    set((state) => ({
      completedCoachMarks: [],
      settings: {
        ...state.settings,
        coachMarksEnabled: true,
      },
    }));
    syncSaveFromState(get());
  },

  startTutorial: (skipBoot = false) => {
    set({
      tutorialStage: 'objective',
      tutorialPracticeAttempt: {
        selectedVerdict: null,
        selectedReasoningId: '',
        status: 'idle',
        feedbackMessage: null,
      },
      isSettingsModalOpen: false,
      isPauseModalOpen: false,
      isDecisionModalOpen: false,
    });
    get().startCase(TUTORIAL_CASE_ID, skipBoot);
  },

  setTutorialStage: (stage) => {
    soundEngine.playClick();
    set({ tutorialStage: stage });
    syncSaveFromState(get());
  },

  advanceTutorialStage: () => {
    const current = get().tutorialStage;
    const idx = TUTORIAL_STAGE_ORDER.indexOf(current);
    if (idx < 0 || idx >= TUTORIAL_STAGE_ORDER.length - 1) return;
    soundEngine.playClick();
    const nextStage = TUTORIAL_STAGE_ORDER[idx + 1];
    set({ tutorialStage: nextStage });
    if (nextStage === 'notebook') {
      get().openNotebook('objectives');
    } else if (nextStage === 'verify') {
      get().setRightPanelTab('tools');
      get().setActiveToolTab('domain');
    } else if (nextStage === 'interact' || nextStage === 'message' || nextStage === 'inspect') {
      get().openWindow('messages');
    }
    syncSaveFromState(get());
  },

  prevTutorialStage: () => {
    const current = get().tutorialStage;
    const idx = TUTORIAL_STAGE_ORDER.indexOf(current);
    if (idx <= 0) return;
    soundEngine.playClick();
    set({ tutorialStage: TUTORIAL_STAGE_ORDER[idx - 1] });
    syncSaveFromState(get());
  },

  skipTutorial: () => {
    soundEngine.playClick();
    set({
      hasCompletedTutorial: true,
      tutorialSkipped: true,
      isPauseModalOpen: false,
      isDecisionModalOpen: false,
    });
    syncSaveFromState(get());
    get().startCase(CAMPAIGN_CASES[0].id, true);
  },

  completeTutorialAndStartCase01: () => {
    soundEngine.playObjectiveComplete();
    set({
      hasCompletedTutorial: true,
      tutorialSkipped: false,
      isPauseModalOpen: false,
      isDecisionModalOpen: false,
    });
    syncSaveFromState(get());
    get().startCase(CAMPAIGN_CASES[0].id, true);
  },

  resetTutorialPracticeAttempt: () => {
    set({
      tutorialPracticeAttempt: {
        selectedVerdict: null,
        selectedReasoningId: '',
        status: 'idle',
        feedbackMessage: null,
      },
    });
  },

  submitTutorialPracticeDecision: ({ chosenVerdict, chosenReasoningId, selectedEvidenceIds }) => {
    const lang = get().settings.language;
    const ui = getUIText(lang);

    if (chosenVerdict !== 'fraud') {
      soundEngine.playNotification();
      set({
        tutorialPracticeAttempt: {
          selectedVerdict: chosenVerdict,
          selectedReasoningId: chosenReasoningId,
          status: 'retry',
          feedbackMessage: ui.tutorial.practiceFeedbackWrongVerdict,
        },
      });
      return false;
    }

    if (chosenReasoningId !== 'r-verified') {
      soundEngine.playNotification();
      set({
        tutorialPracticeAttempt: {
          selectedVerdict: chosenVerdict,
          selectedReasoningId: chosenReasoningId,
          status: 'retry',
          feedbackMessage: ui.tutorial.practiceFeedbackWeakReason,
        },
      });
      return false;
    }

    soundEngine.playVerdict(true);
    set({
      isDecisionModalOpen: false,
      isPauseModalOpen: false,
      tutorialStage: 'feedback',
      tutorialPracticeAttempt: {
        selectedVerdict: chosenVerdict,
        selectedReasoningId: chosenReasoningId,
        status: 'passed',
        feedbackMessage:
          selectedEvidenceIds.length === 0 ? ui.tutorial.practiceFeedbackNeedVerify : null,
      },
    });
    syncSaveFromState(get());
    return true;
  },

  startNewCampaign: (clearSave = false) => {
    soundEngine.playClick();
    const currentProfile = get().playerProfile;
    if (clearSave) {
      set({
        reports: {},
        unlockedAchievements: [],
        caseNotebookNotes: {},
        activeInvestigation: null,
        activeReportCaseId: null,
        pendingBootCaseId: null,
        pendingBootTarget: null,
        completedCoachMarks: [],
        hasCompletedTutorial: false,
        tutorialSkipped: false,
        tutorialStage: 'objective',
        tutorialPracticeAttempt: {
          selectedVerdict: null,
          selectedReasoningId: '',
          status: 'idle',
          feedbackMessage: null,
        },
        lastCaseId: null,
        lastSessionMode: null,
        activeNotebookTab: 'briefing',
        rightPanelTab: 'dossier',
        activeToolTab: 'domain',
        worldState: createInitialWorldState(),
        freeRoamDesktop: createInitialFreeRoamDesktop(),
        phoneState: {
          ...DEFAULT_PHONE_STATE,
          isOpen: false,
          selectedContactId: null,
          activeSocialProfileId: null,
        },
      });
    }
    if (!currentProfile.hasCompletedOnboarding) {
      set({
        playerProfile: {
          ...currentProfile,
          hasCompletedOnboarding: true,
        },
      });
    }
    syncSaveFromState(get());
    const state = get();
    const needsTutorial =
      !state.hasCompletedTutorial &&
      !state.tutorialSkipped &&
      Object.keys(state.reports).length === 0;
    if (needsTutorial) {
      get().startTutorial(true);
    } else {
      get().startCase(CAMPAIGN_CASES[0].id, true);
    }
  },

  continueCampaign: (caseId) => {
    soundEngine.playClick();
    get().startCase(caseId, true);
  },

  resumeSavedSession: () => {
    const state = get();
    soundEngine.playClick();
    if (state.activeInvestigation) {
      soundEngine.playWindowOpen();
      set({
        isPauseModalOpen: false,
        screen: 'WORKBENCH',
      });
      return;
    }
    if (state.lastSessionMode === 'freeroam') {
      get().enterFreeRoam();
      return;
    }
    const candidateId =
      state.lastCaseId && getCaseById(state.lastCaseId) && !state.reports[state.lastCaseId]
        ? state.lastCaseId
        : getNextPlayableCaseId(state.reports);
    get().startCase(candidateId, false);
  },

  enterFreeRoam: (skipBoot = false) => {
    const currentProfile = get().playerProfile;
    if (!currentProfile.hasCompletedOnboarding) {
      set({
        playerProfile: {
          ...currentProfile,
          hasCompletedOnboarding: true,
        },
      });
    }
    if (!skipBoot) {
      soundEngine.playClick();
      set({
        pendingBootTarget: 'freeroam',
        pendingBootCaseId: null,
        isPauseModalOpen: false,
        screen: 'BOOT',
      });
      return;
    }
    soundEngine.playWindowOpen();
    set({
      pendingBootTarget: null,
      pendingBootCaseId: null,
      isPauseModalOpen: false,
      lastSessionMode: 'freeroam',
      screen: 'FREE_ROAM',
    });
    syncSaveFromState(get());
  },

  finishIntroToBoot: () => {
    set((state) => {
      const needsTutorial =
        !state.hasCompletedTutorial &&
        !state.tutorialSkipped &&
        Object.keys(state.reports).length === 0;
      return {
        pendingBootTarget: 'campaign',
        pendingBootCaseId:
          state.pendingBootCaseId ?? (needsTutorial ? TUTORIAL_CASE_ID : CAMPAIGN_CASES[0].id),
        screen: 'BOOT',
      };
    });
  },

  completeBootToWorkbench: () => {
    const bootTarget = get().pendingBootTarget;
    if (bootTarget === 'freeroam') {
      soundEngine.playWindowOpen();
      set({
        pendingBootTarget: null,
        pendingBootCaseId: null,
        isPauseModalOpen: false,
        lastSessionMode: 'freeroam',
        screen: 'FREE_ROAM',
      });
      syncSaveFromState(get());
      return;
    }

    const targetCaseId = get().pendingBootCaseId ?? CAMPAIGN_CASES[0].id;
    const inv = createInitialInvestigation(targetCaseId);
    if (!inv) {
      set({ screen: 'HUB', pendingBootCaseId: null, pendingBootTarget: null });
      return;
    }
    const caseDef = getCaseById(targetCaseId);
    const caseChatIds = new Set((caseDef?.messagesData ?? []).map((m) => m.id));
    const caseNotifIds = new Set((caseDef?.phoneNotificationsData ?? []).map((n) => n.id));
    const prevPhone = get().phoneState;

    soundEngine.playWindowOpen();
    set({
      activeInvestigation: inv,
      pendingBootTarget: null,
      pendingBootCaseId: null,
      activeReportCaseId: null,
      activeNotebookTab: 'briefing',
      rightPanelTab: 'dossier',
      activeToolTab: 'domain',
      isDecisionModalOpen: false,
      isPauseModalOpen: false,
      lastCaseId: targetCaseId,
      lastSessionMode: 'campaign',
      ...(targetCaseId === TUTORIAL_CASE_ID
        ? {
            tutorialStage: 'objective' as TutorialStageId,
            tutorialPracticeAttempt: {
              selectedVerdict: null,
              selectedReasoningId: '',
              status: 'idle' as const,
              feedbackMessage: null,
            },
          }
        : {}),
      phoneState: {
        ...prevPhone,
        selectedContactId: null,
        activeChatId: caseDef?.messagesData?.[0]?.id ?? null,
        activeSocialProfileId: caseDef?.socialData?.[0]?.id ?? null,
        lastBrowserUrl: caseDef?.browserData?.initialUrl ?? prevPhone.lastBrowserUrl,
        readChatIds: prevPhone.readChatIds.filter((id) => !caseChatIds.has(id)),
        dismissedNotificationIds: prevPhone.dismissedNotificationIds.filter(
          (id) => !caseNotifIds.has(id)
        ),
      },
      screen: 'WORKBENCH',
    });
    syncSaveFromState(get());
  },

  startCase: (caseId, skipBoot = false) => {
    if (!skipBoot) {
      soundEngine.playClick();
      set({
        pendingBootTarget: 'campaign',
        pendingBootCaseId: caseId,
        isPauseModalOpen: false,
        isDecisionModalOpen: false,
        screen: 'BOOT',
      });
      return;
    }

    const inv = createInitialInvestigation(caseId);
    if (!inv) return;
    const caseDef = getCaseById(caseId);
    const caseChatIds = new Set((caseDef?.messagesData ?? []).map((m) => m.id));
    const caseNotifIds = new Set((caseDef?.phoneNotificationsData ?? []).map((n) => n.id));
    const prevPhone = get().phoneState;

    soundEngine.playWindowOpen();
    set({
      activeInvestigation: inv,
      pendingBootTarget: null,
      pendingBootCaseId: null,
      activeReportCaseId: null,
      activeNotebookTab: 'briefing',
      rightPanelTab: 'dossier',
      activeToolTab: 'domain',
      isDecisionModalOpen: false,
      isPauseModalOpen: false,
      lastCaseId: caseId,
      lastSessionMode: 'campaign',
      phoneState: {
        ...prevPhone,
        selectedContactId: null,
        activeChatId: caseDef?.messagesData?.[0]?.id ?? null,
        activeSocialProfileId: caseDef?.socialData?.[0]?.id ?? null,
        lastBrowserUrl: caseDef?.browserData?.initialUrl ?? prevPhone.lastBrowserUrl,
        readChatIds: prevPhone.readChatIds.filter((id) => !caseChatIds.has(id)),
        dismissedNotificationIds: prevPhone.dismissedNotificationIds.filter(
          (id) => !caseNotifIds.has(id)
        ),
      },
      screen: 'WORKBENCH',
    });
    syncSaveFromState(get());
  },

  viewReport: (caseId) => {
    soundEngine.playWindowOpen();
    set({
      activeReportCaseId: caseId,
      isPauseModalOpen: false,
      screen: 'REPORT',
    });
  },

  switchApp: (appId) => {
    const state = get();
    soundEngine.playWindowOpen();
    if (state.screen === 'FREE_ROAM') {
      const fr = state.freeRoamDesktop;
      const isAlreadyOpen = fr.openWindows.includes(appId);
      set({
        freeRoamDesktop: {
          ...fr,
          activeApp: appId,
          openWindows: isAlreadyOpen ? fr.openWindows : [...fr.openWindows, appId],
          minimizedWindows: fr.minimizedWindows.filter((w) => w !== appId),
          windowOrder: bringWindowToFront(fr.windowOrder, appId),
          windowGeometries: fr.windowGeometries[appId]
            ? fr.windowGeometries
            : { ...fr.windowGeometries, [appId]: getDefaultWindowGeometry(appId) },
        },
      });
      return;
    }

    const inv = state.activeInvestigation;
    if (!inv) return;
    const isAlreadyOpen = inv.openWindows.includes(appId);
    set({
      activeInvestigation: {
        ...inv,
        activeApp: appId,
        visitedApps: recordVisitedCaseApp(inv.visitedApps, appId),
        openWindows: isAlreadyOpen ? inv.openWindows : [...inv.openWindows, appId],
        minimizedWindows: inv.minimizedWindows.filter((w) => w !== appId),
        windowOrder: bringWindowToFront(inv.windowOrder, appId),
        windowGeometries: inv.windowGeometries[appId]
          ? inv.windowGeometries
          : { ...inv.windowGeometries, [appId]: getDefaultWindowGeometry(appId) },
      },
    });
  },

  setActiveChat: (chatId) => {
    const state = get();
    soundEngine.playClick();
    if (state.screen === 'FREE_ROAM') {
      const nextRead = state.phoneState.readChatIds.includes(chatId)
        ? state.phoneState.readChatIds
        : [...state.phoneState.readChatIds, chatId];
      set({
        freeRoamDesktop: { ...state.freeRoamDesktop, activeChatId: chatId },
        phoneState: {
          ...state.phoneState,
          activeChatId: chatId,
          readChatIds: nextRead,
        },
      });
      syncSaveFromState(get());
      return;
    }
    const inv = state.activeInvestigation;
    if (!inv) return;
    set({
      activeInvestigation: {
        ...inv,
        activeChatId: chatId,
      },
    });
    syncSaveFromState(get());
  },

  setActiveEmail: (emailId) => {
    const state = get();
    soundEngine.playClick();
    if (state.screen === 'FREE_ROAM') {
      set({ freeRoamDesktop: { ...state.freeRoamDesktop, activeEmailId: emailId } });
      return;
    }
    const inv = state.activeInvestigation;
    if (!inv) return;
    set({
      activeInvestigation: {
        ...inv,
        activeEmailId: emailId,
      },
    });
    syncSaveFromState(get());
  },

  navigateBrowser: (url) => {
    const state = get();
    soundEngine.playClick();
    const nextWorld = recordVisitedUrl(state.worldState, url);

    if (state.screen === 'FREE_ROAM') {
      const fr = state.freeRoamDesktop;
      const activeTab =
        fr.browserTabs.find((t) => t.id === fr.activeBrowserTabId) ?? fr.browserTabs[0];
      let nextTabs = fr.browserTabs;
      if (activeTab) {
        const currentTabUrl = activeTab.history[activeTab.historyIndex];
        const updatedTab: BrowserTabState =
          currentTabUrl === url
            ? activeTab
            : {
                ...activeTab,
                url,
                history: [...activeTab.history.slice(0, activeTab.historyIndex + 1), url],
                historyIndex: activeTab.historyIndex + 1,
              };
        nextTabs = fr.browserTabs.map((t) => (t.id === activeTab.id ? updatedTab : t));
      }
      set({
        worldState: nextWorld,
        freeRoamDesktop: {
          ...fr,
          activeApp: 'browser',
          activeBrowserUrl: url,
          browserTabs: nextTabs,
          openWindows: fr.openWindows.includes('browser')
            ? fr.openWindows
            : [...fr.openWindows, 'browser'],
          minimizedWindows: fr.minimizedWindows.filter((w) => w !== 'browser'),
          windowOrder: bringWindowToFront(fr.windowOrder, 'browser'),
          windowGeometries: fr.windowGeometries.browser
            ? fr.windowGeometries
            : { ...fr.windowGeometries, browser: getDefaultWindowGeometry('browser') },
        },
      });
      syncSaveFromState(get());
      return;
    }

    const inv = state.activeInvestigation;
    if (!inv) return;

    const activeTab =
      inv.browserTabs.find((t) => t.id === inv.activeBrowserTabId) ?? inv.browserTabs[0];

    let nextTabs = inv.browserTabs;
    let nextHistory = inv.browserHistory;

    if (activeTab) {
      const currentTabUrl = activeTab.history[activeTab.historyIndex];
      const updatedTab: BrowserTabState =
        currentTabUrl === url
          ? activeTab
          : {
              ...activeTab,
              url,
              history: [...activeTab.history.slice(0, activeTab.historyIndex + 1), url],
              historyIndex: activeTab.historyIndex + 1,
            };
      nextTabs = inv.browserTabs.map((t) => (t.id === activeTab.id ? updatedTab : t));
      nextHistory = updatedTab.history;
    }

    const nextInvUrls = inv.visitedUrls ?? [];
    const updatedInvUrls = nextInvUrls.includes(url) ? nextInvUrls : [...nextInvUrls, url];

    set({
      worldState: nextWorld,
      activeInvestigation: {
        ...inv,
        activeApp: 'browser',
        visitedApps: recordVisitedCaseApp(inv.visitedApps, 'browser'),
        activeBrowserUrl: url,
        visitedUrls: updatedInvUrls,
        browserHistory: nextHistory,
        browserTabs: nextTabs,
        openWindows: inv.openWindows.includes('browser')
          ? inv.openWindows
          : [...inv.openWindows, 'browser'],
        minimizedWindows: inv.minimizedWindows.filter((w) => w !== 'browser'),
        windowOrder: bringWindowToFront(inv.windowOrder, 'browser'),
        windowGeometries: inv.windowGeometries.browser
          ? inv.windowGeometries
          : { ...inv.windowGeometries, browser: getDefaultWindowGeometry('browser') },
      },
    });
    if (
      inv.caseId === TUTORIAL_CASE_ID &&
      url.includes('padariadosol.example') &&
      isStageBeforeOrEqual(get().tutorialStage, 'verify')
    ) {
      set({ tutorialStage: 'notebook' });
      get().openNotebook('objectives');
    }
    checkAndNotifyCompletedObjectives(get, set);
    syncSaveFromState(get());
  },

  browserBack: () => {
    const state = get();
    if (state.screen === 'FREE_ROAM') {
      const fr = state.freeRoamDesktop;
      const activeTab = fr.browserTabs.find((t) => t.id === fr.activeBrowserTabId);
      if (!activeTab || activeTab.historyIndex <= 0) return;
      soundEngine.playClick();
      const nextIdx = activeTab.historyIndex - 1;
      const nextUrl = activeTab.history[nextIdx];
      set({
        freeRoamDesktop: {
          ...fr,
          activeBrowserUrl: nextUrl,
          browserTabs: fr.browserTabs.map((t) =>
            t.id === activeTab.id ? { ...t, url: nextUrl, historyIndex: nextIdx } : t
          ),
        },
      });
      return;
    }

    const inv = state.activeInvestigation;
    if (!inv) return;
    const activeTab = inv.browserTabs.find((t) => t.id === inv.activeBrowserTabId);
    if (!activeTab || activeTab.historyIndex <= 0) return;

    soundEngine.playClick();
    const nextIdx = activeTab.historyIndex - 1;
    const nextUrl = activeTab.history[nextIdx];
    const nextTabs = inv.browserTabs.map((t) =>
      t.id === activeTab.id ? { ...t, url: nextUrl, historyIndex: nextIdx } : t
    );

    set({
      activeInvestigation: {
        ...inv,
        activeBrowserUrl: nextUrl,
        browserHistory: activeTab.history.slice(0, nextIdx + 1),
        browserTabs: nextTabs,
      },
    });
    syncSaveFromState(get());
  },

  browserForward: () => {
    const state = get();
    if (state.screen === 'FREE_ROAM') {
      const fr = state.freeRoamDesktop;
      const activeTab = fr.browserTabs.find((t) => t.id === fr.activeBrowserTabId);
      if (!activeTab || activeTab.historyIndex >= activeTab.history.length - 1) return;
      soundEngine.playClick();
      const nextIdx = activeTab.historyIndex + 1;
      const nextUrl = activeTab.history[nextIdx];
      set({
        freeRoamDesktop: {
          ...fr,
          activeBrowserUrl: nextUrl,
          browserTabs: fr.browserTabs.map((t) =>
            t.id === activeTab.id ? { ...t, url: nextUrl, historyIndex: nextIdx } : t
          ),
        },
      });
      return;
    }

    const inv = state.activeInvestigation;
    if (!inv) return;
    const activeTab = inv.browserTabs.find((t) => t.id === inv.activeBrowserTabId);
    if (!activeTab || activeTab.historyIndex >= activeTab.history.length - 1) return;

    soundEngine.playClick();
    const nextIdx = activeTab.historyIndex + 1;
    const nextUrl = activeTab.history[nextIdx];
    const nextTabs = inv.browserTabs.map((t) =>
      t.id === activeTab.id ? { ...t, url: nextUrl, historyIndex: nextIdx } : t
    );

    set({
      activeInvestigation: {
        ...inv,
        activeBrowserUrl: nextUrl,
        browserHistory: activeTab.history.slice(0, nextIdx + 1),
        browserTabs: nextTabs,
      },
    });
    syncSaveFromState(get());
  },

  openBrowserTab: (url = 'https://achatudo.example') => {
    const state = get();
    soundEngine.playWindowOpen();
    if (state.screen === 'FREE_ROAM') {
      const fr = state.freeRoamDesktop;
      const newId = `fr-tab-${Date.now().toString(36).slice(-4)}-${fr.browserTabs.length + 1}`;
      const newTab: BrowserTabState = { id: newId, url, history: [url], historyIndex: 0 };
      set({
        freeRoamDesktop: {
          ...fr,
          activeApp: 'browser',
          activeBrowserTabId: newId,
          activeBrowserUrl: url,
          browserTabs: [...fr.browserTabs, newTab],
        },
      });
      return;
    }

    const inv = state.activeInvestigation;
    if (!inv) return;
    const newId = `tab-${Date.now().toString(36).slice(-4)}-${inv.browserTabs.length + 1}`;
    const newTab: BrowserTabState = {
      id: newId,
      url,
      history: [url],
      historyIndex: 0,
    };

    set({
      activeInvestigation: {
        ...inv,
        activeApp: 'browser',
        activeBrowserTabId: newId,
        activeBrowserUrl: url,
        browserHistory: [url],
        browserTabs: [...inv.browserTabs, newTab],
      },
    });
    syncSaveFromState(get());
  },

  closeBrowserTab: (tabId) => {
    const state = get();
    if (state.screen === 'FREE_ROAM') {
      const fr = state.freeRoamDesktop;
      if (fr.browserTabs.length <= 1) return;
      soundEngine.playWindowClose();
      const idx = fr.browserTabs.findIndex((t) => t.id === tabId);
      const nextTabs = fr.browserTabs.filter((t) => t.id !== tabId);
      const nextActive =
        fr.activeBrowserTabId === tabId
          ? nextTabs[Math.max(0, idx - 1)]
          : nextTabs.find((t) => t.id === fr.activeBrowserTabId) ?? nextTabs[0];
      set({
        freeRoamDesktop: {
          ...fr,
          browserTabs: nextTabs,
          activeBrowserTabId: nextActive.id,
          activeBrowserUrl: nextActive.url,
        },
      });
      return;
    }

    const inv = state.activeInvestigation;
    if (!inv || inv.browserTabs.length <= 1) return;
    soundEngine.playWindowClose();

    const idx = inv.browserTabs.findIndex((t) => t.id === tabId);
    const nextTabs = inv.browserTabs.filter((t) => t.id !== tabId);
    const nextActive =
      inv.activeBrowserTabId === tabId
        ? nextTabs[Math.max(0, idx - 1)]
        : nextTabs.find((t) => t.id === inv.activeBrowserTabId) ?? nextTabs[0];

    set({
      activeInvestigation: {
        ...inv,
        browserTabs: nextTabs,
        activeBrowserTabId: nextActive.id,
        activeBrowserUrl: nextActive.url,
        browserHistory: nextActive.history.slice(0, nextActive.historyIndex + 1),
      },
    });
    syncSaveFromState(get());
  },

  switchBrowserTab: (tabId) => {
    const state = get();
    if (state.screen === 'FREE_ROAM') {
      const fr = state.freeRoamDesktop;
      const target = fr.browserTabs.find((t) => t.id === tabId);
      if (!target) return;
      soundEngine.playClick();
      set({
        freeRoamDesktop: {
          ...fr,
          activeBrowserTabId: target.id,
          activeBrowserUrl: target.url,
        },
      });
      return;
    }

    const inv = state.activeInvestigation;
    if (!inv) return;
    const target = inv.browserTabs.find((t) => t.id === tabId);
    if (!target) return;
    soundEngine.playClick();
    set({
      activeInvestigation: {
        ...inv,
        activeBrowserTabId: target.id,
        activeBrowserUrl: target.url,
        browserHistory: target.history.slice(0, target.historyIndex + 1),
      },
    });
    syncSaveFromState(get());
  },

  openWindow: (winId) => {
    const state = get();
    if (winId === 'notebook') {
      soundEngine.playNotebookOpen();
    } else {
      soundEngine.playWindowOpen();
    }
    const isApp = !(['dossier', 'tools', 'evidence', 'notebook', 'settings'] as string[]).includes(
      winId
    );

    if (state.screen === 'FREE_ROAM') {
      const fr = state.freeRoamDesktop;
      set({
        freeRoamDesktop: {
          ...fr,
          activeApp: isApp ? (winId as AppId) : fr.activeApp,
          openWindows: fr.openWindows.includes(winId) ? fr.openWindows : [...fr.openWindows, winId],
          minimizedWindows: fr.minimizedWindows.filter((w) => w !== winId),
          windowOrder: bringWindowToFront(fr.windowOrder, winId),
          windowGeometries: fr.windowGeometries[winId]
            ? fr.windowGeometries
            : { ...fr.windowGeometries, [winId]: getDefaultWindowGeometry(winId) },
        },
      });
      return;
    }

    const inv = state.activeInvestigation;
    if (!inv) return;
    const nextRightTab =
      winId === 'dossier' || winId === 'tools' || winId === 'evidence'
        ? winId
        : state.rightPanelTab;

    set({
      rightPanelTab: nextRightTab,
      activeInvestigation: {
        ...inv,
        activeApp: isApp ? (winId as AppId) : inv.activeApp,
        visitedApps: isApp ? recordVisitedCaseApp(inv.visitedApps, winId) : inv.visitedApps,
        openWindows: inv.openWindows.includes(winId) ? inv.openWindows : [...inv.openWindows, winId],
        minimizedWindows: inv.minimizedWindows.filter((w) => w !== winId),
        windowOrder: bringWindowToFront(inv.windowOrder, winId),
        windowGeometries: inv.windowGeometries[winId]
          ? inv.windowGeometries
          : { ...inv.windowGeometries, [winId]: getDefaultWindowGeometry(winId) },
      },
    });
    syncSaveFromState(get());
  },

  closeWindow: (winId) => {
    const state = get();
    if (winId === 'notebook') {
      soundEngine.playNotebookClose();
    } else {
      soundEngine.playWindowClose();
    }
    if (state.screen === 'FREE_ROAM') {
      const fr = state.freeRoamDesktop;
      set({
        freeRoamDesktop: {
          ...fr,
          openWindows: fr.openWindows.filter((w) => w !== winId),
          minimizedWindows: fr.minimizedWindows.filter((w) => w !== winId),
          maximizedWindows: fr.maximizedWindows.filter((w) => w !== winId),
          windowOrder: fr.windowOrder.filter((w) => w !== winId),
        },
      });
      return;
    }

    const inv = state.activeInvestigation;
    if (!inv) return;
    set({
      activeInvestigation: {
        ...inv,
        openWindows: inv.openWindows.filter((w) => w !== winId),
        minimizedWindows: inv.minimizedWindows.filter((w) => w !== winId),
        maximizedWindows: inv.maximizedWindows.filter((w) => w !== winId),
        windowOrder: inv.windowOrder.filter((w) => w !== winId),
      },
    });
    syncSaveFromState(get());
  },

  minimizeWindow: (winId) => {
    const state = get();
    soundEngine.playClick();
    if (state.screen === 'FREE_ROAM') {
      const fr = state.freeRoamDesktop;
      set({
        freeRoamDesktop: {
          ...fr,
          minimizedWindows: fr.minimizedWindows.includes(winId)
            ? fr.minimizedWindows
            : [...fr.minimizedWindows, winId],
        },
      });
      return;
    }

    const inv = state.activeInvestigation;
    if (!inv) return;
    set({
      activeInvestigation: {
        ...inv,
        minimizedWindows: inv.minimizedWindows.includes(winId)
          ? inv.minimizedWindows
          : [...inv.minimizedWindows, winId],
      },
    });
    syncSaveFromState(get());
  },

  toggleMaximizeWindow: (winId) => {
    const state = get();
    soundEngine.playClick();
    if (state.screen === 'FREE_ROAM') {
      const fr = state.freeRoamDesktop;
      const isMax = fr.maximizedWindows.includes(winId);
      set({
        freeRoamDesktop: {
          ...fr,
          maximizedWindows: isMax
            ? fr.maximizedWindows.filter((w) => w !== winId)
            : [...fr.maximizedWindows, winId],
          windowOrder: bringWindowToFront(fr.windowOrder, winId),
        },
      });
      return;
    }

    const inv = state.activeInvestigation;
    if (!inv) return;
    const isMax = inv.maximizedWindows.includes(winId);
    set({
      activeInvestigation: {
        ...inv,
        maximizedWindows: isMax
          ? inv.maximizedWindows.filter((w) => w !== winId)
          : [...inv.maximizedWindows, winId],
        windowOrder: bringWindowToFront(inv.windowOrder, winId),
      },
    });
    syncSaveFromState(get());
  },

  focusWindow: (winId) => {
    const state = get();
    const isApp = !(['dossier', 'tools', 'evidence', 'notebook', 'settings'] as string[]).includes(
      winId
    );

    if (state.screen === 'FREE_ROAM') {
      const fr = state.freeRoamDesktop;
      const isTop = fr.windowOrder[fr.windowOrder.length - 1] === winId;
      const isMin = fr.minimizedWindows.includes(winId);
      if (isTop && !isMin) return;
      set({
        freeRoamDesktop: {
          ...fr,
          activeApp: isApp ? (winId as AppId) : fr.activeApp,
          minimizedWindows: fr.minimizedWindows.filter((w) => w !== winId),
          windowOrder: bringWindowToFront(fr.windowOrder, winId),
        },
      });
      return;
    }

    const inv = state.activeInvestigation;
    if (!inv) return;
    const isTop = inv.windowOrder[inv.windowOrder.length - 1] === winId;
    const isMin = inv.minimizedWindows.includes(winId);
    if (isTop && !isMin) return;

    set({
      activeInvestigation: {
        ...inv,
        activeApp: isApp ? (winId as AppId) : inv.activeApp,
        minimizedWindows: inv.minimizedWindows.filter((w) => w !== winId),
        windowOrder: bringWindowToFront(inv.windowOrder, winId),
      },
    });
  },

  moveWindow: (winId, x, y) => {
    const state = get();
    if (state.screen === 'FREE_ROAM') {
      const fr = state.freeRoamDesktop;
      const currentGeo = fr.windowGeometries[winId] ?? getDefaultWindowGeometry(winId);
      set({
        freeRoamDesktop: {
          ...fr,
          windowGeometries: {
            ...fr.windowGeometries,
            [winId]: { ...currentGeo, x, y },
          },
        },
      });
      return;
    }

    const inv = state.activeInvestigation;
    if (!inv) return;
    const currentGeo = inv.windowGeometries[winId] ?? getDefaultWindowGeometry(winId);
    set({
      activeInvestigation: {
        ...inv,
        windowGeometries: {
          ...inv.windowGeometries,
          [winId]: { ...currentGeo, x, y },
        },
      },
    });
    syncSaveFromState(get());
  },

  resizeWindow: (winId, geometry) => {
    const state = get();
    const clamped: WindowGeometry = {
      x: Math.max(0, geometry.x),
      y: Math.max(0, geometry.y),
      w: Math.max(320, geometry.w),
      h: Math.max(260, geometry.h),
    };
    if (state.screen === 'FREE_ROAM') {
      const fr = state.freeRoamDesktop;
      set({
        freeRoamDesktop: {
          ...fr,
          maximizedWindows: fr.maximizedWindows.filter((w) => w !== winId),
          windowGeometries: {
            ...fr.windowGeometries,
            [winId]: clamped,
          },
        },
      });
      return;
    }

    const inv = state.activeInvestigation;
    if (!inv) return;
    set({
      activeInvestigation: {
        ...inv,
        maximizedWindows: inv.maximizedWindows.filter((w) => w !== winId),
        windowGeometries: {
          ...inv.windowGeometries,
          [winId]: clamped,
        },
      },
    });
    syncSaveFromState(get());
  },

  snapWindow: (winId, side) => {
    const state = get();
    soundEngine.playWindowSnap();
    const vw = typeof window !== 'undefined' ? window.innerWidth : 1440;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 900;
    const canvasH = Math.max(460, vh - 92);
    const defaultGeo = getDefaultWindowGeometry(winId);
    const nextGeo = computeSnappedGeometry(
      side,
      {
        width: vw,
        height: canvasH,
        dockHeight: 8,
        topPadding: 8,
        sidePadding: 12,
        desktopLeft: 108,
      },
      { w: defaultGeo.w, h: defaultGeo.h }
    );

    if (state.screen === 'FREE_ROAM') {
      const fr = state.freeRoamDesktop;
      set({
        freeRoamDesktop: {
          ...fr,
          maximizedWindows: fr.maximizedWindows.filter((w) => w !== winId),
          windowOrder: bringWindowToFront(fr.windowOrder, winId),
          windowGeometries: {
            ...fr.windowGeometries,
            [winId]: nextGeo,
          },
        },
      });
      return;
    }

    const inv = state.activeInvestigation;
    if (!inv) return;
    set({
      activeInvestigation: {
        ...inv,
        maximizedWindows: inv.maximizedWindows.filter((w) => w !== winId),
        windowOrder: bringWindowToFront(inv.windowOrder, winId),
        windowGeometries: {
          ...inv.windowGeometries,
          [winId]: nextGeo,
        },
      },
    });
    syncSaveFromState(get());
  },

  resetWindowLayout: () => {
    const state = get();
    soundEngine.playClick();
    if (state.screen === 'FREE_ROAM') {
      const fr = state.freeRoamDesktop;
      const resetGeos: Partial<Record<WindowId, WindowGeometry>> = {};
      fr.openWindows.forEach((w, idx) => {
        const base = getDefaultWindowGeometry(w);
        resetGeos[w] = { ...base, x: base.x + idx * 14, y: base.y + idx * 12 };
      });
      set({
        freeRoamDesktop: {
          ...fr,
          minimizedWindows: [],
          maximizedWindows: [],
          windowGeometries: resetGeos,
        },
      });
      return;
    }

    const inv = state.activeInvestigation;
    if (!inv) return;
    const resetGeos: Partial<Record<WindowId, WindowGeometry>> = {};
    inv.openWindows.forEach((w, idx) => {
      const base = getDefaultWindowGeometry(w);
      resetGeos[w] = { ...base, x: base.x + idx * 10, y: base.y + idx * 8 };
    });
    set({
      activeInvestigation: {
        ...inv,
        minimizedWindows: [],
        maximizedWindows: [],
        windowGeometries: resetGeos,
      },
    });
    syncSaveFromState(get());
  },

  inspectEvidence: (evidenceId, openModal = true) => {
    const inv = get().activeInvestigation;
    if (!inv) return;
    const lang = get().settings.language;
    const rawCase = getCaseById(inv.caseId);
    if (!rawCase) return;
    const caseDef = localizeCase(rawCase, lang);
    const evDef = caseDef.evidences.find((e) => e.id === evidenceId);
    if (!evDef) return;
    const ui = getUIText(lang);

    const isNew = !inv.discoveredEvidenceIds.includes(evidenceId);
    const nextDiscovered = isNew
      ? [...inv.discoveredEvidenceIds, evidenceId]
      : inv.discoveredEvidenceIds;

    if (isNew) {
      soundEngine.playDiscovery();
      get().pushNotification({
        title:
          evDef.relevance === 'easter_egg'
            ? ui.notifications.curiousDiscoveryTitle
            : ui.notifications.newEvidenceTitle,
        message: evDef.title,
        tone: 'discovery',
      });
    } else {
      soundEngine.playClick();
    }

    set({
      activeInvestigation: {
        ...inv,
        discoveredEvidenceIds: nextDiscovered,
        inspectedModalEvidenceId: openModal ? evidenceId : inv.inspectedModalEvidenceId,
      },
    });
    if (inv.caseId === TUTORIAL_CASE_ID) {
      const stage = get().tutorialStage;
      if (evidenceId === 't0-ev-voucher-link' && isStageBeforeOrEqual(stage, 'inspect')) {
        set({ tutorialStage: 'verify' });
      } else if (evidenceId === 't0-ev-bakery-notice' && isStageBeforeOrEqual(stage, 'verify')) {
        set({ tutorialStage: 'notebook' });
      }
    }
    checkAndNotifyCompletedObjectives(get, set);
    syncSaveFromState(get());
  },

  closeInspectorModal: () => {
    const inv = get().activeInvestigation;
    if (!inv) return;
    set({
      activeInvestigation: {
        ...inv,
        inspectedModalEvidenceId: null,
      },
    });
  },

  toggleRegisterEvidence: (evidenceId) => {
    const inv = get().activeInvestigation;
    if (!inv) return;
    const exists = inv.registeredEvidenceIds.includes(evidenceId);
    const nextRegistered = exists
      ? inv.registeredEvidenceIds.filter((id) => id !== evidenceId)
      : [...inv.registeredEvidenceIds, evidenceId];

    const nextDiscovered = inv.discoveredEvidenceIds.includes(evidenceId)
      ? inv.discoveredEvidenceIds
      : [...inv.discoveredEvidenceIds, evidenceId];

    soundEngine.playPin();
    set({
      activeInvestigation: {
        ...inv,
        discoveredEvidenceIds: nextDiscovered,
        registeredEvidenceIds: nextRegistered,
      },
    });
    checkAndNotifyCompletedObjectives(get, set);
    syncSaveFromState(get());
  },

  sendToTool: (tool, query) => {
    const inv = get().activeInvestigation;
    if (!inv) return;
    soundEngine.playWindowOpen();
    set({
      rightPanelTab: 'tools',
      activeToolTab: tool,
      activeInvestigation: {
        ...inv,
        inspectedModalEvidenceId: null,
        prefilledToolQuery: { tool, query },
        openWindows: inv.openWindows.includes('tools') ? inv.openWindows : [...inv.openWindows, 'tools'],
        minimizedWindows: inv.minimizedWindows.filter((w) => w !== 'tools'),
        windowOrder: bringWindowToFront(inv.windowOrder, 'tools'),
        windowGeometries: inv.windowGeometries.tools
          ? inv.windowGeometries
          : { ...inv.windowGeometries, tools: getDefaultWindowGeometry('tools') },
      },
    });
  },

  clearPrefilledToolQuery: () => {
    const inv = get().activeInvestigation;
    if (!inv || !inv.prefilledToolQuery) return;
    set({
      activeInvestigation: {
        ...inv,
        prefilledToolQuery: null,
      },
    });
  },

  setWorkingHypothesis: (hypothesis) => {
    const inv = get().activeInvestigation;
    if (!inv) return;
    soundEngine.playClick();
    set({
      activeInvestigation: {
        ...inv,
        workingHypothesis: hypothesis,
      },
    });
    syncSaveFromState(get());
  },

  setHypothesisNote: (note) => {
    const inv = get().activeInvestigation;
    if (!inv) return;
    set({
      activeInvestigation: {
        ...inv,
        hypothesisNote: note.slice(0, 260),
      },
    });
    syncSaveFromState(get());
  },

  advanceHintTier: () => {
    const inv = get().activeInvestigation;
    if (!inv || inv.hintTier >= 3) return;
    soundEngine.playClick();
    const nextTier = (inv.hintTier + 1) as 1 | 2 | 3;
    set({
      activeInvestigation: {
        ...inv,
        hintTier: nextTier,
      },
    });
    syncSaveFromState(get());
  },

  setDecisionDraft: (draft) => {
    const inv = get().activeInvestigation;
    if (!inv) return;
    set({
      activeInvestigation: {
        ...inv,
        draftVerdict: draft.verdict !== undefined ? draft.verdict : inv.draftVerdict,
        draftReasoningId:
          draft.reasoningId !== undefined ? draft.reasoningId : inv.draftReasoningId,
        draftSelectedEvidenceIds:
          draft.selectedEvidenceIds !== undefined
            ? draft.selectedEvidenceIds
            : inv.draftSelectedEvidenceIds,
      },
    });
    syncSaveFromState(get());
  },

  runDomainLookup: (query) => {
    const inv = get().activeInvestigation;
    if (!inv) return null;
    const caseDef = getCaseById(inv.caseId);
    if (!caseDef) return null;

    const result = lookupDomainRecord(caseDef, query);
    soundEngine.playScan();

    // Only grant tool verification credit when an actual case domain record matched
    const nextUsedTools =
      result && !inv.usedTools.includes('domain')
        ? [...inv.usedTools, 'domain' as const]
        : inv.usedTools;

    const nextLookups =
      result && !inv.domainLookups.some((r) => r.domain === result.domain)
        ? [result, ...inv.domainLookups]
        : inv.domainLookups;

    const nextDiscovered =
      result?.linkedEvidenceId && !inv.discoveredEvidenceIds.includes(result.linkedEvidenceId)
        ? [...inv.discoveredEvidenceIds, result.linkedEvidenceId]
        : inv.discoveredEvidenceIds;

    set({
      activeInvestigation: {
        ...inv,
        usedTools: nextUsedTools,
        domainLookups: nextLookups,
        discoveredEvidenceIds: nextDiscovered,
        prefilledToolQuery: null,
      },
    });
    if (
      inv.caseId === TUTORIAL_CASE_ID &&
      result &&
      isStageBeforeOrEqual(get().tutorialStage, 'verify')
    ) {
      set({ tutorialStage: 'notebook' });
      get().openNotebook('objectives');
    }
    checkAndNotifyCompletedObjectives(get, set);
    syncSaveFromState(get());

    return result;
  },

  runIdentityLookup: (query) => {
    const inv = get().activeInvestigation;
    if (!inv) return null;
    const caseDef = getCaseById(inv.caseId);
    if (!caseDef) return null;

    const result = lookupIdentityRecord(caseDef, query);
    soundEngine.playScan();

    // Only grant tool verification credit when an actual case identity record matched
    const nextUsedTools =
      result && !inv.usedTools.includes('identity')
        ? [...inv.usedTools, 'identity' as const]
        : inv.usedTools;

    const nextLookups =
      result && !inv.identityLookups.some((r) => r.normalizedKey === result.normalizedKey)
        ? [result, ...inv.identityLookups]
        : inv.identityLookups;

    const nextDiscovered =
      result?.linkedEvidenceId && !inv.discoveredEvidenceIds.includes(result.linkedEvidenceId)
        ? [...inv.discoveredEvidenceIds, result.linkedEvidenceId]
        : inv.discoveredEvidenceIds;

    set({
      activeInvestigation: {
        ...inv,
        usedTools: nextUsedTools,
        identityLookups: nextLookups,
        discoveredEvidenceIds: nextDiscovered,
        prefilledToolQuery: null,
      },
    });
    checkAndNotifyCompletedObjectives(get, set);
    syncSaveFromState(get());

    return result;
  },

  runCrossCheck: (evidenceA, evidenceB) => {
    const inv = get().activeInvestigation;
    if (!inv) return { matched: null, alreadyFound: false };
    const caseDef = getCaseById(inv.caseId);
    if (!caseDef) return { matched: null, alreadyFound: false };

    const matchedRaw = evaluateCrossCheck(caseDef, evidenceA, evidenceB);
    const nextUsedTools = inv.usedTools.includes('crosscheck')
      ? inv.usedTools
      : [...inv.usedTools, 'crosscheck' as const];

    if (!matchedRaw) {
      soundEngine.playClick();
      set({
        activeInvestigation: {
          ...inv,
          usedTools: nextUsedTools,
        },
      });
      syncSaveFromState(get());
      return { matched: null, alreadyFound: false };
    }

    const lang = get().settings.language;
    const locCase = localizeCase(caseDef, lang);
    const matched = locCase.crossCheckRules.find((r) => r.id === matchedRaw.id) ?? matchedRaw;
    const ui = getUIText(lang);

    const alreadyFound = inv.discoveredCrossChecks.some((r) => r.id === matched.id);
    if (!alreadyFound) {
      soundEngine.playContradiction();
      get().pushNotification({
        title:
          matched.resultType === 'contradiction'
            ? ui.notifications.contradictionTitle
            : matched.resultType === 'confirmation'
              ? ui.notifications.confirmationTitle
              : ui.notifications.crossCheckNeutralTitle,
        message: matched.title,
        tone: matched.resultType === 'contradiction' ? 'warning' : 'discovery',
      });
    } else {
      soundEngine.playClick();
    }

    set({
      activeInvestigation: {
        ...inv,
        usedTools: nextUsedTools,
        discoveredCrossChecks: alreadyFound
          ? inv.discoveredCrossChecks
          : [...inv.discoveredCrossChecks, matchedRaw],
      },
    });
    checkAndNotifyCompletedObjectives(get, set);
    syncSaveFromState(get());

    return { matched, alreadyFound };
  },

  submitDecision: ({ chosenVerdict, chosenReasoningId, selectedEvidenceIds }) => {
    const inv = get().activeInvestigation;
    if (!inv) return;
    if (inv.caseId === TUTORIAL_CASE_ID) {
      get().submitTutorialPracticeDecision({
        chosenVerdict,
        chosenReasoningId,
        selectedEvidenceIds,
      });
      return;
    }
    const caseDef = getCaseById(inv.caseId);
    if (!caseDef) return;

    const report = evaluateDecision({
      caseDef,
      chosenVerdict,
      chosenReasoningId,
      selectedEvidenceIds,
      discoveredEvidenceIds: inv.discoveredEvidenceIds,
      registeredEvidenceIds: inv.registeredEvidenceIds,
      usedTools: inv.usedTools,
      discoveredCrossChecks: inv.discoveredCrossChecks.map((r) => r.id),
      matchedDomainQueries: inv.domainLookups.map((d) => d.domain),
      matchedIdentityQueries: inv.identityLookups.map((i) => i.normalizedKey),
      workingHypothesis: inv.workingHypothesis,
      hintTierUsed: inv.hintTier,
    });

    soundEngine.playVerdict(report.isCorrect);

    const nextReports = {
      ...get().reports,
      [caseDef.id]: report,
    };

    const lang = get().settings.language;
    const isEn = lang === 'en';
    const { nextWorldState, notificationToPush } = recordCaseCompletionReactiveEvents({
      worldState: get().worldState,
      caseId: caseDef.id,
      report,
      expectedVerdict: caseDef.expectedVerdict,
      isEn,
    });

    const prevAchievements = get().unlockedAchievements;
    const nextAchievements = evaluateUnlockedAchievements(
      nextReports,
      prevAchievements,
      nextWorldState
    );
    const newlyUnlocked = nextAchievements.filter((id) => !prevAchievements.includes(id));

    if (newlyUnlocked.length > 0) {
      const ui = getUIText(lang);
      setTimeout(() => {
        soundEngine.playAchievement();
        get().pushNotification({
          title: ui.notifications.achievementUnlockedTitle,
          message: isEn
            ? `${newlyUnlocked.length} new achievement(s) added to your profile.`
            : `${newlyUnlocked.length} nova(s) conquista(s) registrada(s) no seu perfil.`,
          tone: 'achievement',
        });
      }, 350);
    }

    if (notificationToPush && !get().notificationSettings.quietMode) {
      setTimeout(
        () => {
          get().pushNotification({
            title: notificationToPush.title,
            message: notificationToPush.message,
            tone: 'world',
            targetApp: notificationToPush.targetApp,
            targetUrl: notificationToPush.targetUrl,
          });
        },
        newlyUnlocked.length > 0 ? 1100 : 450
      );
    }

    set({
      reports: nextReports,
      unlockedAchievements: nextAchievements,
      worldState: nextWorldState,
      hasCompletedTutorial: true,
      activeInvestigation: null,
      activeReportCaseId: caseDef.id,
      lastCaseId: getNextPlayableCaseId(nextReports),
      lastSessionMode: 'campaign',
      isDecisionModalOpen: false,
      isPauseModalOpen: false,
      screen: 'REPORT',
    });
    syncSaveFromState(get());
  },

  /* ---------------- Living World / Free-Roam Actions ---------------- */

  selectVideo: (videoId) => {
    soundEngine.playClick();
    const state = get();
    const prevHistory = state.worldState.videoState.historyIds;
    const nextHistory = [videoId, ...prevHistory.filter((id) => id !== videoId)].slice(0, 20);

    set({
      freeRoamDesktop: {
        ...state.freeRoamDesktop,
        activeVideoId: videoId,
      },
      worldState: {
        ...state.worldState,
        videoState: {
          ...state.worldState.videoState,
          historyIds: nextHistory,
        },
      },
    });
    syncSaveFromState(get());
  },

  markVideoWatched: (videoId) => {
    const state = get();
    if (!state.worldState.videoState.watchedIds.includes(videoId)) {
      set({
        worldState: {
          ...state.worldState,
          videoState: {
            ...state.worldState.videoState,
            watchedIds: [...state.worldState.videoState.watchedIds, videoId],
          },
        },
      });
      syncSaveFromState(get());
    }
    checkAndNotifyCompletedObjectives(get, set);
  },

  toggleLikeVideo: (videoId) => {
    soundEngine.playPin();
    const state = get();
    const liked = state.worldState.videoState.likedIds;
    const nextLiked = liked.includes(videoId)
      ? liked.filter((id) => id !== videoId)
      : [...liked, videoId];
    set({
      worldState: {
        ...state.worldState,
        videoState: { ...state.worldState.videoState, likedIds: nextLiked },
      },
    });
    syncSaveFromState(get());
  },

  toggleSaveVideo: (videoId) => {
    soundEngine.playPin();
    const state = get();
    const saved = state.worldState.videoState.savedIds;
    const nextSaved = saved.includes(videoId)
      ? saved.filter((id) => id !== videoId)
      : [...saved, videoId];
    set({
      worldState: {
        ...state.worldState,
        videoState: { ...state.worldState.videoState, savedIds: nextSaved },
      },
    });
    syncSaveFromState(get());
  },

  toggleSubscribeChannel: (channelId) => {
    soundEngine.playClick();
    const state = get();
    const subs = state.worldState.videoState.subscribedChannelIds;
    const nextSubs = subs.includes(channelId)
      ? subs.filter((id) => id !== channelId)
      : [...subs, channelId];
    set({
      worldState: {
        ...state.worldState,
        videoState: { ...state.worldState.videoState, subscribedChannelIds: nextSubs },
      },
    });
    syncSaveFromState(get());
  },

  addVideoComment: (videoId, text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    soundEngine.playClick();
    const state = get();
    const profile = state.playerProfile;
    const existing = state.worldState.videoState.userComments[videoId] ?? [];
    const newComment: VideoComment = {
      id: `ucm-${Date.now()}`,
      author: profile.displayName,
      handle: profile.handle,
      timestampLabel: 'agora mesmo',
      text: trimmed.slice(0, 280),
      likes: 1,
    };
    set({
      worldState: {
        ...state.worldState,
        videoState: {
          ...state.worldState.videoState,
          userComments: {
            ...state.worldState.videoState.userComments,
            [videoId]: [newComment, ...existing],
          },
        },
      },
    });
    syncSaveFromState(get());
  },

  saveVideoProgress: (videoId, elapsedSec) => {
    const state = get();
    const safeSec = Math.max(0, Math.round(elapsedSec));
    set({
      worldState: {
        ...state.worldState,
        videoProgressSec: {
          ...(state.worldState.videoProgressSec ?? {}),
          [videoId]: safeSec,
        },
      },
    });
    syncSaveFromState(get());
  },

  clearVideoHistory: () => {
    soundEngine.playClick();
    const state = get();
    set({
      worldState: {
        ...state.worldState,
        videoState: {
          ...state.worldState.videoState,
          historyIds: [],
        },
        videoProgressSec: {},
      },
    });
    syncSaveFromState(get());
  },

  /* ---------------- Phase 3B Ecosystem Actions ---------------- */

  togglePulsoLike: (postId) => {
    soundEngine.playPin();
    const state = get();
    const eco: PersistedEcosystemState = state.worldState.ecosystem ?? createInitialEcosystemState();
    const exists = eco.pulsoLikedIds.includes(postId);
    const pulsoLikedIds = exists
      ? eco.pulsoLikedIds.filter((id) => id !== postId)
      : [...eco.pulsoLikedIds, postId];
    set({ worldState: { ...state.worldState, ecosystem: { ...eco, pulsoLikedIds } } });
    syncSaveFromState(get());
  },

  togglePulsoRepost: (postId) => {
    soundEngine.playClick();
    const state = get();
    const eco: PersistedEcosystemState = state.worldState.ecosystem ?? createInitialEcosystemState();
    const exists = eco.pulsoRepostedIds.includes(postId);
    const pulsoRepostedIds = exists
      ? eco.pulsoRepostedIds.filter((id) => id !== postId)
      : [...eco.pulsoRepostedIds, postId];
    set({ worldState: { ...state.worldState, ecosystem: { ...eco, pulsoRepostedIds } } });
    syncSaveFromState(get());
  },

  togglePulsoBookmark: (postId) => {
    soundEngine.playPin();
    const state = get();
    const eco: PersistedEcosystemState = state.worldState.ecosystem ?? createInitialEcosystemState();
    const exists = eco.pulsoBookmarkedIds.includes(postId);
    const pulsoBookmarkedIds = exists
      ? eco.pulsoBookmarkedIds.filter((id) => id !== postId)
      : [...eco.pulsoBookmarkedIds, postId];
    set({ worldState: { ...state.worldState, ecosystem: { ...eco, pulsoBookmarkedIds } } });
    syncSaveFromState(get());
  },

  togglePulsoFollow: (handle) => {
    soundEngine.playClick();
    const state = get();
    const eco: PersistedEcosystemState = state.worldState.ecosystem ?? createInitialEcosystemState();
    const exists = eco.pulsoFollowingHandles.includes(handle);
    const pulsoFollowingHandles = exists
      ? eco.pulsoFollowingHandles.filter((h) => h !== handle)
      : [...eco.pulsoFollowingHandles, handle];
    set({ worldState: { ...state.worldState, ecosystem: { ...eco, pulsoFollowingHandles } } });
    syncSaveFromState(get());
  },

  createPulsoPost: (text, topicTag) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    soundEngine.playPostChirp();
    const state = get();
    const eco: PersistedEcosystemState = state.worldState.ecosystem ?? createInitialEcosystemState();
    const isEn = state.settings.language === 'en';
    const newPost: PulsoPost = {
      id: `upulso-${Date.now().toString(36)}`,
      authorName: state.playerProfile.displayName,
      authorHandle: state.playerProfile.handle,
      verified: false,
      timestampLabel: isEn ? 'Just now' : 'Agora',
      topicTag: topicTag?.trim() || (isEn ? 'Desk Note' : 'Na Rede'),
      text: trimmed.slice(0, 280),
      likesBase: 1,
      repostsBase: 0,
      replies: [],
    };
    set({
      worldState: {
        ...state.worldState,
        ecosystem: {
          ...eco,
          pulsoUserPosts: [newPost, ...eco.pulsoUserPosts].slice(0, 40),
        },
      },
    });
    syncSaveFromState(get());
  },

  addPulsoReply: (postId, text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    soundEngine.playPostChirp();
    const state = get();
    const eco: PersistedEcosystemState = state.worldState.ecosystem ?? createInitialEcosystemState();
    const isEn = state.settings.language === 'en';
    const reply: PulsoReply = {
      id: `urep-${Date.now().toString(36)}`,
      authorName: state.playerProfile.displayName,
      authorHandle: state.playerProfile.handle,
      timestampLabel: isEn ? 'Just now' : 'Agora',
      text: trimmed.slice(0, 240),
    };
    const prev = eco.pulsoUserReplies[postId] ?? [];
    set({
      worldState: {
        ...state.worldState,
        ecosystem: {
          ...eco,
          pulsoUserReplies: {
            ...eco.pulsoUserReplies,
            [postId]: [...prev, reply],
          },
        },
      },
    });
    syncSaveFromState(get());
  },

  markRelanceStoryViewed: (storyId) => {
    const state = get();
    const eco: PersistedEcosystemState = state.worldState.ecosystem ?? createInitialEcosystemState();
    if (eco.relanceViewedStoryIds.includes(storyId)) return;
    set({
      worldState: {
        ...state.worldState,
        ecosystem: {
          ...eco,
          relanceViewedStoryIds: [...eco.relanceViewedStoryIds, storyId],
        },
      },
    });
    syncSaveFromState(get());
  },

  openRelanceSnap: (snapId) => {
    soundEngine.playSnapShutter();
    const state = get();
    const eco: PersistedEcosystemState = state.worldState.ecosystem ?? createInitialEcosystemState();
    const relanceOpenedSnapIds = eco.relanceOpenedSnapIds.includes(snapId)
      ? eco.relanceOpenedSnapIds
      : [...eco.relanceOpenedSnapIds, snapId];
    set({
      worldState: {
        ...state.worldState,
        ecosystem: { ...eco, relanceOpenedSnapIds },
      },
    });
    syncSaveFromState(get());
  },

  expireRelanceSnap: (snapId) => {
    soundEngine.playSnapExpire();
    const state = get();
    const eco: PersistedEcosystemState = state.worldState.ecosystem ?? createInitialEcosystemState();
    const relanceExpiredSnapIds = eco.relanceExpiredSnapIds.includes(snapId)
      ? eco.relanceExpiredSnapIds
      : [...eco.relanceExpiredSnapIds, snapId];
    set({
      worldState: {
        ...state.worldState,
        ecosystem: { ...eco, relanceExpiredSnapIds },
      },
    });
    syncSaveFromState(get());
  },

  replyRelanceSnap: (snapId, replyText) => {
    const trimmed = replyText.trim();
    if (!trimmed) return;
    soundEngine.playClick();
    const state = get();
    const eco: PersistedEcosystemState = state.worldState.ecosystem ?? createInitialEcosystemState();
    set({
      worldState: {
        ...state.worldState,
        ecosystem: {
          ...eco,
          relanceRepliedSnaps: {
            ...eco.relanceRepliedSnaps,
            [snapId]: trimmed.slice(0, 140),
          },
        },
      },
    });
    syncSaveFromState(get());
  },

  sendRelanceSnap: ({ recipientName, recipientHandle, caption, visual }) => {
    const trimmed = caption.trim();
    if (!trimmed) return;
    soundEngine.playSnapShutter();
    const state = get();
    const eco: PersistedEcosystemState = state.worldState.ecosystem ?? createInitialEcosystemState();
    const isEn = state.settings.language === 'en';
    const snap: RelanceSentSnap = {
      id: `rsent-${Date.now().toString(36)}`,
      recipientName,
      recipientHandle,
      caption: trimmed.slice(0, 140),
      visual,
      sentAtLabel: isEn ? 'Just now · Delivered' : 'Agora · Entregue',
    };
    set({
      worldState: {
        ...state.worldState,
        ecosystem: {
          ...eco,
          relanceSentSnaps: [snap, ...eco.relanceSentSnaps].slice(0, 30),
        },
      },
    });
    syncSaveFromState(get());
  },

  voteForumItem: (itemId, dir) => {
    soundEngine.playClick();
    const state = get();
    const eco: PersistedEcosystemState = state.worldState.ecosystem ?? createInitialEcosystemState();
    const nextVotes = { ...eco.forumVotes };
    if (nextVotes[itemId] === dir) {
      delete nextVotes[itemId];
    } else {
      nextVotes[itemId] = dir;
    }
    set({
      worldState: {
        ...state.worldState,
        ecosystem: { ...eco, forumVotes: nextVotes },
      },
    });
    syncSaveFromState(get());
  },

  addForumComment: (threadId, text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    soundEngine.playClick();
    const state = get();
    const eco: PersistedEcosystemState = state.worldState.ecosystem ?? createInitialEcosystemState();
    const isEn = state.settings.language === 'en';
    const newComment: ForumComment = {
      id: `ufc-${Date.now().toString(36)}`,
      author: state.playerProfile.displayName,
      handle: state.playerProfile.handle,
      timestampLabel: isEn ? 'Just now' : 'Agora mesmo',
      score: 1,
      text: trimmed.slice(0, 360),
    };
    const prev = eco.forumUserComments[threadId] ?? [];
    set({
      worldState: {
        ...state.worldState,
        ecosystem: {
          ...eco,
          forumUserComments: {
            ...eco.forumUserComments,
            [threadId]: [newComment, ...prev],
          },
        },
      },
    });
    syncSaveFromState(get());
  },

  toggleMarketplaceSaved: (productId) => {
    soundEngine.playPin();
    const state = get();
    const eco: PersistedEcosystemState = state.worldState.ecosystem ?? createInitialEcosystemState();
    const exists = eco.marketplaceSavedIds.includes(productId);
    const marketplaceSavedIds = exists
      ? eco.marketplaceSavedIds.filter((id) => id !== productId)
      : [...eco.marketplaceSavedIds, productId];
    set({
      worldState: {
        ...state.worldState,
        ecosystem: { ...eco, marketplaceSavedIds },
      },
    });
    syncSaveFromState(get());
  },

  placeMarketplaceOrder: ({ productId, productTitle, sellerName, paymentMethod, totalCents }) => {
    soundEngine.playDiscovery();
    const state = get();
    const eco: PersistedEcosystemState = state.worldState.ecosystem ?? createInitialEcosystemState();
    const isEn = state.settings.language === 'en';
    const newOrder: MarketplaceOrder = {
      id: `FJ-${Math.floor(10000 + Math.random() * 89999)}`,
      productId,
      productTitle,
      sellerName,
      paymentMethod,
      totalCents,
      orderedAtLabel: isEn ? 'Today · Simulated checkout' : 'Hoje · Compra simulada',
      statusLabel: isEn ? 'Escrow protected · Preparing' : 'Pagamento protegido · Preparando',
    };
    set({
      worldState: {
        ...state.worldState,
        ecosystem: {
          ...eco,
          marketplaceOrders: [newOrder, ...eco.marketplaceOrders].slice(0, 30),
        },
      },
    });
    syncSaveFromState(get());
  },

  /* ---------------- Phase 3C Reactive World & Protagonist Content ---------------- */

  publishPredefinedPulsoDraft: (draftId, tone) => {
    const state = get();
    const eco = getSafeEcosystem(state.worldState);
    if (eco.publishedPulsoDrafts?.[draftId]) return null;

    const lang = state.settings.language;
    const isEn = lang === 'en';
    const defs = getAllPulsoDraftDefinitions(lang, state.reports, state.playerProfile.displayName);
    const draft = defs.find((d) => d.id === draftId && Boolean(state.reports[d.caseId]));
    if (!draft) return null;

    const variant = draft.variants[tone];
    if (!variant) return null;

    soundEngine.playPostChirp();
    const postId = `upulso-draft-${draftId}`;
    const newPost: PulsoPost = {
      id: postId,
      authorName: state.playerProfile.displayName,
      authorHandle: state.playerProfile.handle,
      verified: false,
      timestampLabel: isEn ? 'Just now' : 'Agora',
      topicTag: variant.topicTag,
      text: variant.text,
      likesBase: 14,
      repostsBase: 3,
      replies: variant.replies,
    };

    const reactEventId = buildReactivePulsoReactionEventId(draftId, tone);
    const { nextEco: withEvent } = appendReactiveEventUnique(eco, {
      id: reactEventId,
      triggerType: 'pulso_published',
      caseId: draft.caseId,
      draftId,
      tone,
      occurredAtPlaytimeSec: Math.round(state.worldState.activePlaytimeSec),
    });

    const updatedEco: PersistedEcosystemState = {
      ...withEvent,
      pulsoUserPosts: [newPost, ...withEvent.pulsoUserPosts.filter((p) => p.id !== postId)].slice(0, 40),
      publishedPulsoDrafts: {
        ...(withEvent.publishedPulsoDrafts ?? {}),
        [draftId]: {
          draftId,
          caseId: draft.caseId,
          tone,
          postId,
          publishedAtLabel: isEn ? 'Just now' : 'Agora',
        },
      },
    };

    const nextWorldState: PersistedWorldState = {
      ...state.worldState,
      ecosystem: updatedEco,
      triggeredEventIds: state.worldState.triggeredEventIds.includes(reactEventId)
        ? state.worldState.triggeredEventIds
        : [...state.worldState.triggeredEventIds, reactEventId],
    };

    const prevAch = state.unlockedAchievements;
    const nextAch = evaluateUnlockedAchievements(state.reports, prevAch, nextWorldState);
    const newlyUnlocked = nextAch.filter((id) => !prevAch.includes(id));

    set({
      worldState: nextWorldState,
      unlockedAchievements: nextAch,
    });
    syncSaveFromState(get());

    if (newlyUnlocked.length > 0 && !state.notificationSettings.quietMode) {
      soundEngine.playAchievement();
      const ui = getUIText(lang);
      get().pushNotification({
        title: ui.notifications.achievementUnlockedTitle,
        message: isEn
          ? `${newlyUnlocked.length} new achievement(s) added to your profile.`
          : `${newlyUnlocked.length} nova(s) conquista(s) registrada(s) no seu perfil.`,
        tone: 'achievement',
      });
    }

    return newPost;
  },

  createTelafioChannel: ({ channelName, description, bannerId }) => {
    const state = get();
    const eco = getSafeEcosystem(state.worldState);
    const isEn = state.settings.language === 'en';
    const cleanName =
      channelName.trim().slice(0, 40) ||
      `${state.playerProfile.displayName} · ${isEn ? 'Desk' : 'Bancada'}`;
    const cleanDesc =
      description.trim().slice(0, 180) ||
      state.playerProfile.bio ||
      (isEn
        ? 'Clear breakdowns on everyday online traps, domain checks, and honest digital commerce.'
        : 'Explicações diretas sobre armadilhas digitais, checagem de domínios e compras seguras.');

    const channelConfig: ProtagonistChannelConfig = {
      channelId: 'ch-player-studio',
      channelName: cleanName,
      handle: state.playerProfile.handle,
      description: cleanDesc,
      bannerId,
      createdAtLabel: isEn ? 'Active channel' : 'Canal ativo',
      createdAtPlaytimeSec: Math.round(state.worldState.activePlaytimeSec),
    };

    const { nextEco } = appendReactiveEventUnique(eco, {
      id: 'react:telafio:channel_created',
      triggerType: 'telafio_channel_created',
      occurredAtPlaytimeSec: Math.round(state.worldState.activePlaytimeSec),
    });

    const nextWorldState: PersistedWorldState = {
      ...state.worldState,
      ecosystem: {
        ...nextEco,
        telafioChannel: channelConfig,
      },
      triggeredEventIds: state.worldState.triggeredEventIds.includes('react:telafio:channel_created')
        ? state.worldState.triggeredEventIds
        : [...state.worldState.triggeredEventIds, 'react:telafio:channel_created'],
    };

    const nextAch = evaluateUnlockedAchievements(
      state.reports,
      state.unlockedAchievements,
      nextWorldState
    );

    soundEngine.playDiscovery();
    set({
      worldState: nextWorldState,
      unlockedAchievements: nextAch,
    });
    syncSaveFromState(get());
  },

  updateTelafioChannel: (partial) => {
    const state = get();
    const eco = getSafeEcosystem(state.worldState);
    if (!eco.telafioChannel) return;

    const updatedChannel: ProtagonistChannelConfig = {
      ...eco.telafioChannel,
      ...(typeof partial.channelName === 'string' && partial.channelName.trim()
        ? { channelName: partial.channelName.trim().slice(0, 40) }
        : {}),
      ...(typeof partial.description === 'string'
        ? { description: partial.description.trim().slice(0, 180) }
        : {}),
      ...(partial.bannerId ? { bannerId: partial.bannerId } : {}),
    };

    soundEngine.playClick();
    set({
      worldState: {
        ...state.worldState,
        ecosystem: {
          ...eco,
          telafioChannel: updatedChannel,
        },
      },
    });
    syncSaveFromState(get());
  },

  publishTelafioVideo: (topicId) => {
    const state = get();
    const eco = getSafeEcosystem(state.worldState);
    if (!eco.telafioChannel) return null;
    if (eco.publishedVideos?.[topicId]) return null;

    const lang = state.settings.language;
    const isEn = lang === 'en';
    const topics = getAllVideoTopics(lang);
    const topic = topics.find((t) => t.id === topicId && Boolean(state.reports[t.caseId]));
    if (!topic) return null;

    const publishedAtLabel = isEn ? 'Published today' : 'Publicado hoje';
    const videoDef = buildProtagonistVideoDefinition(
      topic,
      eco.telafioChannel,
      lang,
      state.playerProfile,
      publishedAtLabel
    );

    const reactEventId = buildReactiveVideoEventId(topicId);
    const { nextEco, added } = appendReactiveEventUnique(eco, {
      id: reactEventId,
      triggerType: 'telafio_video_published',
      caseId: topic.caseId,
      videoTopicId: topicId,
      occurredAtPlaytimeSec: Math.round(state.worldState.activePlaytimeSec),
    });

    const updatedEco: PersistedEcosystemState = {
      ...nextEco,
      publishedVideos: {
        ...(nextEco.publishedVideos ?? {}),
        [topicId]: {
          topicId,
          caseId: topic.caseId,
          videoId: videoDef.id,
          publishedAtLabel,
          publishedAtPlaytimeSec: Math.round(state.worldState.activePlaytimeSec),
        },
      },
    };

    const alreadyInHistory = state.worldState.notificationHistory.some(
      (n) => n.eventId === reactEventId
    );
    const notifTitle = isEn ? 'Episode live on TelaFio' : 'Episódio publicado no TelaFio';
    const notifMsg = isEn
      ? `"${videoDef.title}" is now public on ${eco.telafioChannel.channelName}.`
      : `"${videoDef.title}" já está no ar em ${eco.telafioChannel.channelName}.`;

    const nextHistory =
      added && !alreadyInHistory
        ? [
            {
              id: `nh-${reactEventId}`,
              eventId: reactEventId,
              title: notifTitle,
              message: notifMsg,
              tone: 'world' as const,
              targetApp: 'videos' as const,
              targetVideoId: videoDef.id,
              createdAt: new Date().toISOString(),
              read: false,
            },
            ...state.worldState.notificationHistory,
          ].slice(0, 40)
        : state.worldState.notificationHistory;

    const nextWorldState: PersistedWorldState = {
      ...state.worldState,
      ecosystem: updatedEco,
      triggeredEventIds: state.worldState.triggeredEventIds.includes(reactEventId)
        ? state.worldState.triggeredEventIds
        : [...state.worldState.triggeredEventIds, reactEventId],
      notificationHistory: nextHistory,
    };

    const prevAch = state.unlockedAchievements;
    const nextAch = evaluateUnlockedAchievements(state.reports, prevAch, nextWorldState);
    const newlyUnlocked = nextAch.filter((id) => !prevAch.includes(id));

    soundEngine.playDiscovery();
    set({
      worldState: nextWorldState,
      unlockedAchievements: nextAch,
      freeRoamDesktop: {
        ...state.freeRoamDesktop,
        activeVideoId: videoDef.id,
      },
    });
    syncSaveFromState(get());

    if (!state.notificationSettings.quietMode) {
      get().pushNotification({
        title: notifTitle,
        message: notifMsg,
        tone: 'world',
        targetApp: 'videos',
        targetVideoId: videoDef.id,
      });
      if (newlyUnlocked.length > 0) {
        setTimeout(() => {
          soundEngine.playAchievement();
          const ui = getUIText(lang);
          get().pushNotification({
            title: ui.notifications.achievementUnlockedTitle,
            message: isEn
              ? `${newlyUnlocked.length} new achievement(s) added to your profile.`
              : `${newlyUnlocked.length} nova(s) conquista(s) registrada(s) no seu perfil.`,
            tone: 'achievement',
          });
        }, 700);
      }
    }

    return videoDef;
  },

  markNewsArticleRead: (articleId) => {
    if (!articleId) return;
    const state = get();
    const eco = getSafeEcosystem(state.worldState);
    const current = eco.readReactiveArticleIds ?? [];
    if (current.includes(articleId)) return;

    const nextWorldState: PersistedWorldState = {
      ...state.worldState,
      ecosystem: {
        ...eco,
        readReactiveArticleIds: [...current, articleId],
      },
    };
    const prevAch = state.unlockedAchievements;
    const nextAch = evaluateUnlockedAchievements(state.reports, prevAch, nextWorldState);
    const newlyUnlocked = nextAch.filter((id) => !prevAch.includes(id));

    set({
      worldState: nextWorldState,
      unlockedAchievements: nextAch,
    });
    syncSaveFromState(get());

    if (newlyUnlocked.length > 0 && !state.notificationSettings.quietMode) {
      soundEngine.playAchievement();
      const lang = state.settings.language;
      const ui = getUIText(lang);
      get().pushNotification({
        title: ui.notifications.achievementUnlockedTitle,
        message:
          lang === 'en'
            ? `${newlyUnlocked.length} new achievement(s) added to your profile.`
            : `${newlyUnlocked.length} nova(s) conquista(s) registrada(s) no seu perfil.`,
        tone: 'achievement',
      });
    }
  },

  markForumThreadRead: (threadId) => {
    if (!threadId) return;
    const state = get();
    const eco = getSafeEcosystem(state.worldState);
    const current = eco.readReactiveThreadIds ?? [];
    if (current.includes(threadId)) return;

    set({
      worldState: {
        ...state.worldState,
        ecosystem: {
          ...eco,
          readReactiveThreadIds: [...current, threadId],
        },
      },
    });
    syncSaveFromState(get());
  },

  saveWorldNote: ({ id, title, body }) => {
    const state = get();
    const nowLabel = new Date().toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
    });
    const nextNotes = state.worldState.notes.map((n) =>
      n.id === id ? { ...n, title: title.slice(0, 80), body, updatedAt: `Salvo às ${nowLabel}` } : n
    );
    set({
      worldState: { ...state.worldState, notes: nextNotes },
    });
    syncSaveFromState(get());
  },

  createWorldNote: () => {
    soundEngine.playClick();
    const state = get();
    const id = `note-${Date.now().toString(36)}`;
    const nowLabel = new Date().toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
    });
    const newNote: WorldNote = {
      id,
      title: 'Nova anotação',
      body: '',
      updatedAt: `Criada às ${nowLabel}`,
    };
    set({
      worldState: { ...state.worldState, notes: [newNote, ...state.worldState.notes] },
    });
    syncSaveFromState(get());
    return id;
  },

  deleteWorldNote: (noteId) => {
    soundEngine.playClick();
    const state = get();
    const remaining = state.worldState.notes.filter((n) => n.id !== noteId);
    set({
      worldState: { ...state.worldState, notes: remaining },
    });
    syncSaveFromState(get());
  },

  markFileRead: (fileId) => {
    const state = get();
    if (!state.worldState.readFileIds.includes(fileId)) {
      set({
        worldState: {
          ...state.worldState,
          readFileIds: [...state.worldState.readFileIds, fileId],
        },
      });
      syncSaveFromState(get());
    }
    checkAndNotifyCompletedObjectives(get, set);
  },

  tickActivePlaytime: (deltaSec) => {
    if (deltaSec <= 0) return;
    const state = get();
    const isActiveDesktop = state.screen === 'WORKBENCH' || state.screen === 'FREE_ROAM';
    const isBlocked =
      state.isDecisionModalOpen ||
      state.isPauseModalOpen ||
      state.isSettingsModalOpen ||
      state.isProfileModalOpen;
    if (!isActiveDesktop || isBlocked) return;

    const nextTime = state.worldState.activePlaytimeSec + deltaSec;
    const nextWorldState = { ...state.worldState, activePlaytimeSec: nextTime };
    set({ worldState: nextWorldState });

    // Check scheduler cadence every tick
    const matchedEvent = selectNextWorldEvent(WORLD_EVENTS, {
      activePlaytimeSec: nextTime,
      lastGlobalEventAtSec: nextWorldState.lastGlobalEventAtSec,
      completedCaseIds: Object.keys(state.reports),
      visitedUrls: nextWorldState.visitedUrls,
      watchedVideoIds: nextWorldState.videoState.watchedIds,
      triggeredEventIds: nextWorldState.triggeredEventIds,
      eventLastTriggeredAt: nextWorldState.eventLastTriggeredAt,
      notificationSettings: state.notificationSettings,
      isBlockingOverlayOpen: false,
    });

    if (matchedEvent) {
      const localizedEvt = localizeWorldEvent(matchedEvent, state.settings.language);
      const updatedWorld = applyEventToWorldState(nextWorldState, localizedEvt);
      set({ worldState: updatedWorld });
      syncSaveFromState(get());

      if (!state.notificationSettings.quietMode) {
        if (state.settings.audioEnabled && state.notificationSettings.soundEnabled) {
          if (state.phoneState.isOpen && !state.phoneState.silentMode) {
            soundEngine.playPhoneAlert();
          } else {
            soundEngine.playNotification();
          }
        }
        get().pushNotification({
          title: localizedEvt.notificationTitle,
          message: localizedEvt.notificationSummary,
          tone: 'world',
          targetApp: localizedEvt.targetApp,
          targetUrl: localizedEvt.targetUrl,
          targetVideoId: localizedEvt.targetVideoId,
        });
      }
    }
  },

  triggerNextEligibleEvent: (forcePreview = false) => {
    const state = get();
    const ws = state.worldState;
    const completedIds = Object.keys(state.reports);
    const candidate =
      selectNextWorldEvent(WORLD_EVENTS, {
        activePlaytimeSec: forcePreview ? Math.max(ws.activePlaytimeSec, 200) : ws.activePlaytimeSec,
        lastGlobalEventAtSec: forcePreview ? 0 : ws.lastGlobalEventAtSec,
        completedCaseIds: completedIds,
        visitedUrls: ws.visitedUrls,
        watchedVideoIds: ws.videoState.watchedIds,
        triggeredEventIds: ws.triggeredEventIds,
        eventLastTriggeredAt: ws.eventLastTriggeredAt,
        notificationSettings: { ...state.notificationSettings, enabled: true },
        isBlockingOverlayOpen: false,
        rareRoll: forcePreview ? 0.1 : undefined,
      }) ??
      WORLD_EVENTS.find((e) => !ws.triggeredEventIds.includes(e.id)) ??
      null;

    if (!candidate) return null;

    const localizedCandidate = localizeWorldEvent(candidate, state.settings.language);
    const updatedWorld = applyEventToWorldState(ws, localizedCandidate);
    set({ worldState: updatedWorld });
    syncSaveFromState(get());

    if (!state.notificationSettings.quietMode) {
      if (state.settings.audioEnabled && state.notificationSettings.soundEnabled) {
        if (state.phoneState.isOpen && !state.phoneState.silentMode) {
          soundEngine.playPhoneAlert();
        } else {
          soundEngine.playNotification();
        }
      }
      get().pushNotification({
        title: localizedCandidate.notificationTitle,
        message: localizedCandidate.notificationSummary,
        tone: 'world',
        targetApp: localizedCandidate.targetApp,
        targetUrl: localizedCandidate.targetUrl,
        targetVideoId: localizedCandidate.targetVideoId,
      });
    }
    return localizedCandidate;
  },

  markAllNotificationsRead: () => {
    const state = get();
    if (!state.worldState.notificationHistory.some((n) => !n.read)) return;
    set({
      worldState: {
        ...state.worldState,
        notificationHistory: state.worldState.notificationHistory.map((n) => ({
          ...n,
          read: true,
        })),
      },
    });
    syncSaveFromState(get());
  },

  markNotificationRead: (id) => {
    const state = get();
    const target = state.worldState.notificationHistory.find((n) => n.id === id);
    if (!target || target.read) return;
    set({
      worldState: {
        ...state.worldState,
        notificationHistory: state.worldState.notificationHistory.map((n) =>
          n.id === id ? { ...n, read: true } : n
        ),
      },
    });
    syncSaveFromState(get());
  },

  openNotificationTarget: (item) => {
    const state = get();
    if (item.id) {
      state.markNotificationRead(item.id);
    }
    set({ isNotificationDrawerOpen: false });
    if (item.targetVideoId) {
      state.selectVideo(item.targetVideoId);
      state.openWindow('videos');
      return;
    }
    if (item.targetUrl) {
      state.openWindow('browser');
      state.navigateBrowser(item.targetUrl);
      return;
    }
    if (item.targetApp) {
      state.openWindow(item.targetApp);
    }
  },

  /* ---------------- Persistent Smartphone Subsystem Actions ---------------- */

  togglePhone: () => {
    const nextOpen = !get().phoneState.isOpen;
    if (nextOpen) {
      soundEngine.playPhoneOpen();
    } else {
      soundEngine.playPhoneClose();
    }
    set((state) => ({
      isNotificationDrawerOpen: false,
      phoneState: {
        ...state.phoneState,
        isOpen: nextOpen,
      },
    }));
  },

  setPhoneOpen: (open) => {
    const currentlyOpen = get().phoneState.isOpen;
    if (currentlyOpen === open) return;
    if (open) {
      soundEngine.playPhoneOpen();
    } else {
      soundEngine.playPhoneClose();
    }
    set((state) => ({
      isNotificationDrawerOpen: open ? false : state.isNotificationDrawerOpen,
      phoneState: {
        ...state.phoneState,
        isOpen: open,
      },
    }));
  },

  openPhoneApp: (app) => {
    soundEngine.playPhoneTap();
    set((state) => ({
      phoneState: {
        ...state.phoneState,
        activeApp: app,
        selectedContactId: app === 'contacts' ? state.phoneState.selectedContactId : null,
      },
    }));
    syncSaveFromState(get());
  },

  goPhoneHome: () => {
    const ps = get().phoneState;
    if (ps.selectedContactId) {
      soundEngine.playPhoneTap();
      set((state) => ({
        phoneState: { ...state.phoneState, selectedContactId: null },
      }));
      return;
    }
    if (ps.activeApp === 'messages' && ps.activeChatId) {
      soundEngine.playPhoneTap();
      set((state) => ({
        phoneState: { ...state.phoneState, activeChatId: null },
      }));
      syncSaveFromState(get());
      return;
    }
    if (ps.activeApp !== 'home') {
      soundEngine.playPhoneTap();
      set((state) => ({
        phoneState: { ...state.phoneState, activeApp: 'home', selectedContactId: null },
      }));
      syncSaveFromState(get());
    }
  },

  openPhoneChat: (chatId) => {
    soundEngine.playPhoneTap();
    const state = get();
    const nextRead =
      chatId && !state.phoneState.readChatIds.includes(chatId)
        ? [...state.phoneState.readChatIds, chatId]
        : state.phoneState.readChatIds;

    set({
      freeRoamDesktop:
        state.screen === 'FREE_ROAM' && chatId
          ? { ...state.freeRoamDesktop, activeChatId: chatId }
          : state.freeRoamDesktop,
      phoneState: {
        ...state.phoneState,
        activeApp: 'messages',
        activeChatId: chatId,
        selectedContactId: null,
        readChatIds: nextRead,
      },
    });
    syncSaveFromState(get());
  },

  markPhoneChatRead: (chatId) => {
    const state = get();
    if (!chatId || state.phoneState.readChatIds.includes(chatId)) return;
    set({
      phoneState: {
        ...state.phoneState,
        readChatIds: [...state.phoneState.readChatIds, chatId],
      },
    });
    syncSaveFromState(get());
  },

  openPhoneSocialProfile: (profileId = null) => {
    soundEngine.playPhoneTap();
    set((state) => ({
      phoneState: {
        ...state.phoneState,
        activeApp: 'social',
        selectedContactId: null,
        activeSocialProfileId: profileId ?? state.phoneState.activeSocialProfileId,
      },
    }));
    syncSaveFromState(get());
  },

  selectPhoneContact: (contactId) => {
    soundEngine.playPhoneTap();
    set((state) => ({
      phoneState: {
        ...state.phoneState,
        selectedContactId: contactId,
      },
    }));
  },

  navigatePhoneBrowser: (url) => {
    soundEngine.playPhoneTap();
    const state = get();
    const nextWorld = recordVisitedUrl(state.worldState, url);
    const inv = state.activeInvestigation;
    const nextInvUrls = inv
      ? (inv.visitedUrls ?? []).includes(url)
        ? inv.visitedUrls ?? [url]
        : [...(inv.visitedUrls ?? []), url]
      : undefined;

    set({
      worldState: nextWorld,
      activeInvestigation: inv
        ? {
            ...inv,
            visitedUrls: nextInvUrls,
          }
        : inv,
      phoneState: {
        ...state.phoneState,
        activeApp: 'browser',
        lastBrowserUrl: url,
      },
    });
    if (inv) {
      checkAndNotifyCompletedObjectives(get, set);
    }
    syncSaveFromState(get());
  },

  dismissPhoneNotification: (id) => {
    soundEngine.playPhoneTap();
    const state = get();
    const nextDismissed = state.phoneState.dismissedNotificationIds.includes(id)
      ? state.phoneState.dismissedNotificationIds
      : [...state.phoneState.dismissedNotificationIds, id];
    const nextHistory = state.worldState.notificationHistory.map((n) =>
      n.id === id ? { ...n, read: true } : n
    );
    set({
      worldState: {
        ...state.worldState,
        notificationHistory: nextHistory,
      },
      phoneState: {
        ...state.phoneState,
        dismissedNotificationIds: nextDismissed,
      },
    });
    syncSaveFromState(get());
  },

  inspectPhoneNotification: (notificationId) => {
    const state = get();
    const inv = state.activeInvestigation;
    if (!inv) return;
    const rawCase = getCaseById(inv.caseId);
    const notif = rawCase?.phoneNotificationsData?.find((n) => n.id === notificationId);
    const currentInspected = inv.inspectedPhoneNotificationIds ?? [];
    const nextInspected = currentInspected.includes(notificationId)
      ? currentInspected
      : [...currentInspected, notificationId];
    const nextDismissed = state.phoneState.dismissedNotificationIds.includes(notificationId)
      ? state.phoneState.dismissedNotificationIds
      : [...state.phoneState.dismissedNotificationIds, notificationId];

    set({
      activeInvestigation: {
        ...inv,
        inspectedPhoneNotificationIds: nextInspected,
      },
      phoneState: {
        ...state.phoneState,
        dismissedNotificationIds: nextDismissed,
      },
    });

    if (notif?.evidenceId) {
      get().inspectEvidence(notif.evidenceId, true);
    } else {
      soundEngine.playPhoneTap();
      checkAndNotifyCompletedObjectives(get, set);
    }
    syncSaveFromState(get());
  },

  inspectPhoneContact: (contactId, evidenceId) => {
    const state = get();
    const inv = state.activeInvestigation;
    if (!inv) return;
    const currentInspected = inv.inspectedPhoneContactIds ?? [];
    const nextInspected = currentInspected.includes(contactId)
      ? currentInspected
      : [...currentInspected, contactId];

    set({
      activeInvestigation: {
        ...inv,
        inspectedPhoneContactIds: nextInspected,
      },
    });

    if (evidenceId) {
      get().inspectEvidence(evidenceId, true);
    } else {
      soundEngine.playPhoneTap();
      checkAndNotifyCompletedObjectives(get, set);
      syncSaveFromState(get());
    }
  },

  sendPhoneChatReply: (threadId, optionId) => {
    const state = get();
    const inv = state.activeInvestigation;
    if (!inv) return;
    const rawCase = getCaseById(inv.caseId);
    const thread = rawCase?.messagesData?.find((m) => m.id === threadId);
    const option = thread?.replyChoices?.find((r) => r.id === optionId);
    if (!option) return;

    const prevMap = inv.phoneReplyHistory ?? {};
    const prevList = prevMap[threadId] ?? [];
    if (prevList.includes(optionId)) {
      if (option.evidenceId) {
        get().inspectEvidence(option.evidenceId, true);
      }
      return;
    }

    const nextRead = state.phoneState.readChatIds.includes(threadId)
      ? state.phoneState.readChatIds
      : [...state.phoneState.readChatIds, threadId];

    soundEngine.playPhoneTap();
    set({
      activeInvestigation: {
        ...inv,
        phoneReplyHistory: {
          ...prevMap,
          [threadId]: [...prevList, optionId],
        },
      },
      phoneState: {
        ...state.phoneState,
        readChatIds: nextRead,
      },
    });

    if (option.evidenceId) {
      get().inspectEvidence(option.evidenceId, true);
    } else {
      checkAndNotifyCompletedObjectives(get, set);
    }
    syncSaveFromState(get());
  },

  updatePhoneSettings: (partial) => {
    soundEngine.playPhoneTap();
    set((state) => ({
      phoneState: {
        ...state.phoneState,
        ...partial,
      },
    }));
    syncSaveFromState(get());
  },

  updateSettings: (partial) => {
    const nextSettings = { ...get().settings, ...partial };
    soundEngine.configure({
      audioEnabled: nextSettings.audioEnabled,
      masterVolume: nextSettings.masterVolume,
      volume: nextSettings.volume,
      ambienceEnabled: nextSettings.ambienceEnabled,
      ambienceVolume: nextSettings.ambienceVolume,
      videoAudioEnabled: nextSettings.videoAudioEnabled,
      dialogueAudioEnabled: nextSettings.dialogueAudioEnabled,
      musicAudioEnabled: nextSettings.musicAudioEnabled,
      musicVolume: nextSettings.musicVolume,
    });
    if (nextSettings.audioEnabled && nextSettings.ambienceEnabled) {
      soundEngine.startAmbience();
    } else if (!nextSettings.audioEnabled || !nextSettings.ambienceEnabled) {
      soundEngine.stopAmbience();
    }
    set({ settings: nextSettings });
    syncSaveFromState(get());
  },

  updateNotificationSettings: (partial) => {
    const next = { ...get().notificationSettings, ...partial };
    set({ notificationSettings: next });
    syncSaveFromState(get());
  },

  resetAllProgress: () => {
    soundEngine.playClick();
    const state = get();
    void removePlayerAvatarDataUrl(state.playerProfile.avatarMediaId);
    set({
      reports: {},
      unlockedAchievements: [],
      caseNotebookNotes: {},
      completedCoachMarks: [],
      hasCompletedTutorial: false,
      tutorialSkipped: false,
      tutorialStage: 'objective',
      tutorialPracticeAttempt: {
        selectedVerdict: null,
        selectedReasoningId: '',
        status: 'idle',
        feedbackMessage: null,
      },
      lastCaseId: null,
      lastSessionMode: null,
      activeInvestigation: null,
      activeReportCaseId: null,
      pendingBootCaseId: null,
      pendingBootTarget: null,
      activeNotebookTab: 'briefing',
      rightPanelTab: 'dossier',
      activeToolTab: 'domain',
      isDecisionModalOpen: false,
      isPauseModalOpen: false,
      isProfileModalOpen: false,
      isPersonalizeModalOpen: false,
      isNotificationDrawerOpen: false,
      notifications: [],
      playerProfile: { ...DEFAULT_PLAYER_PROFILE },
      playerAvatarDataUrl: null,
      screen: 'HUB',
      worldState: createInitialWorldState(),
      freeRoamDesktop: createInitialFreeRoamDesktop(),
      phoneState: {
        ...DEFAULT_PHONE_STATE,
        isOpen: false,
        selectedContactId: null,
        activeSocialProfileId: null,
      },
    });
    syncSaveFromState(get());
  },

  exportSaveFile: () => {
    soundEngine.playClick();
    const data = loadPersistedSave();
    const jsonStr = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const dateStr = new Date().toISOString().slice(0, 10);
    const a = document.createElement('a');
    a.href = url;
    a.download = `voce-clicaria-save-${dateStr}.json`;
    a.click();
    URL.revokeObjectURL(url);
  },

  importSaveFile: (jsonString: string): boolean => {
    try {
      const parsed = JSON.parse(jsonString);
      const migrated = migrateSavePayload(JSON.stringify(parsed));
      persistSave(migrated);
      const reloaded = loadPersistedSave();
      soundEngine.playClick();
      set({
        hasSeenOpening: reloaded.hasSeenOpening,
        hasCompletedTutorial: reloaded.hasCompletedTutorial,
        tutorialSkipped: reloaded.tutorialSkipped,
        tutorialStage: reloaded.tutorialStage,
        completedCoachMarks: reloaded.completedCoachMarks,
        lastCaseId: reloaded.lastCaseId,
        lastSessionMode: reloaded.lastSessionMode,
        activeInvestigation: hydrateActiveInvestigation(
          reloaded.activeInvestigation,
          Boolean(reloaded.hasCompletedTutorial),
          Boolean(reloaded.tutorialSkipped)
        ),
        reports: reloaded.reports,
        unlockedAchievements: reloaded.unlockedAchievements,
        settings: reloaded.settings,
        playerProfile: reloaded.playerProfile,
        notificationSettings: reloaded.notificationSettings,
        worldState: reloaded.worldState,
        phoneState: {
          ...DEFAULT_PHONE_STATE,
          isOpen: false,
          selectedContactId: null,
          activeSocialProfileId: null,
          ...reloaded.phoneState,
        },
        caseNotebookNotes: reloaded.caseNotebookNotes,
      });
      return true;
    } catch {
      return false;
    }
  },
}));

export function getNextPlayableCaseId(reports: Record<string, CompletedCaseReport>): string {
  const firstPending = CAMPAIGN_CASES.find((c) => !reports[c.id]);
  return firstPending ? firstPending.id : CAMPAIGN_CASES[0].id;
}
