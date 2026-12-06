export type GameScreen =
  | 'OPENING'
  | 'TITLE'
  | 'INTRO'
  | 'BOOT'
  | 'HUB'
  | 'WORKBENCH'
  | 'FREE_ROAM'
  | 'REPORT'
  | 'HOW_TO_PLAY'
  | 'CREDITS';

export type VerdictCategory = 'fraud' | 'legitimate' | 'inconclusive';

export type CaseAppId = 'messages' | 'email' | 'browser' | 'social' | 'records' | 'videos' | 'files';

export type ExtendedAppId = CaseAppId | 'notes' | 'creator' | 'pulse' | 'relance';

export type AppId = ExtendedAppId;

export type WindowId = ExtendedAppId | 'dossier' | 'tools' | 'evidence' | 'notebook' | 'settings';

export type EvidenceRelevance = 'critical' | 'supporting' | 'noise' | 'easter_egg';

export type GameLanguage = 'pt-BR' | 'en';

export type WallpaperFitMode = 'cover' | 'contain' | 'center';
export type DesktopIconSize = 'compact' | 'medium' | 'large';
export type DesktopDockStyle = 'bar' | 'floating';
export type DesktopThemeTone = 'dark' | 'soft';
export type OsAccentTheme = 'tungsten' | 'rain' | 'phosphor' | 'archival';

export interface DesktopCustomization {
  wallpaperId: string;
  wallpaperFit: WallpaperFitMode;
  iconSize: DesktopIconSize;
  dockStyle: DesktopDockStyle;
  osTheme: DesktopThemeTone;
  osAccentTheme?: OsAccentTheme;
  overlayDim: number; // 0..0.85 readability scrim
  customWallpaperMediaId: string | null;
  iconPositions?: Record<string, { col: number; row: number }>;
}

export interface PlayerProfile {
  displayName: string;
  handle: string;
  bio: string;
  avatarMediaId: string | null;
  hasCompletedOnboarding: boolean;
  isDefaultIdentity: boolean;
}

export type NotificationFrequency = 'minimal' | 'normal' | 'frequent';

export interface NotificationSettings {
  enabled: boolean;
  frequency: NotificationFrequency;
  quietMode: boolean;
  soundEnabled: boolean;
}

export interface WorldNote {
  id: string;
  title: string;
  body: string;
  updatedAt: string;
}

export interface WorldFileItem {
  id: string;
  filename: string;
  folder: 'Documentos' | 'Downloads' | 'Arquivos do Sistema' | 'Casos Salvos' | 'Imagens';
  extension: 'txt' | 'md' | 'log' | 'img';
  sizeLabel: string;
  modifiedLabel: string;
  preview: string;
  content: string;
  linkedUrl?: string;
  imageVisual?: string;
}

export interface CaseFileItem extends WorldFileItem {
  evidenceId?: string;
  inspectLabel?: string;
}

/* ---------------- Video Platform (TelaFio) ---------------- */

export type VideoSceneVisual =
  | 'terminal'
  | 'desk'
  | 'browser_demo'
  | 'workshop'
  | 'city'
  | 'waveform'
  | 'chart'
  | 'gaming_room'
  | 'city_vlog'
  | 'comedy_desk'
  | 'news_desk'
  | 'robotics_lab'
  | 'radio_tape';

export type DialogueMood = 'casual' | 'excited' | 'serious' | 'humor' | 'curious';

export interface VideoScene {
  id: string;
  durationRatio: number; // Relative portion of total video duration (sum ~ 1)
  visual: VideoSceneVisual;
  accentColor: string;
  headline: string;
  subline: string;
  caption: string; // Subtitle displayed during playback
  chatterMood?: DialogueMood;
}

export interface VideoComment {
  id: string;
  characterId?: string;
  author: string;
  handle: string;
  timestampLabel: string;
  text: string;
  likes: number;
  isPinned?: boolean;
}

export interface VideoDefinition {
  id: string;
  title: string;
  channelId: string;
  channelCharacterId?: string;
  channelName: string;
  channelHandle: string;
  channelBio: string;
  channelSubscribersBase: number;
  category: 'Tecnologia' | 'Segurança Digital' | 'Cotidiano' | 'Maker & Robótica' | 'Música & Foco' | 'Jogos & Humor';
  publishedLabel: string;
  viewsCount: number;
  durationSec: number;
  description: string;
  tags: string[];
  accentColor: string;
  audioMood: 'tech' | 'chill' | 'maker' | 'alert' | 'gaming' | 'comedy';
  scenes: VideoScene[];
  comments: VideoComment[];
  unlockConditionEventId?: string;
}

export interface CaseVideoItem extends VideoDefinition {
  evidenceId?: string;
  inspectLabel?: string;
}

export interface VideoPlatformState {
  watchedIds: string[];
  likedIds: string[];
  savedIds: string[];
  subscribedChannelIds: string[];
  historyIds: string[];
  userComments: Record<string, VideoComment[]>;
}

/* ---------------- Living World & Event Scheduler ---------------- */

export type WorldEventCategory =
  | 'message'
  | 'email'
  | 'video'
  | 'news'
  | 'social_post'
  | 'rare'
  | 'narrative_consequence';

export interface WorldEventCondition {
  minActiveSeconds?: number;
  requiredCompletedCases?: string[];
  minCompletedCases?: number;
  requiredVisitedUrls?: string[];
  requiredWatchedVideos?: string[];
}

export interface WorldEventDefinition {
  id: string;
  category: WorldEventCategory;
  priority: number; // Higher wins when multiple eligible
  minElapsedSec: number;
  cooldownSec: number;
  repeatable: boolean;
  rare?: boolean;
  targetApp: AppId;
  targetUrl?: string;
  targetVideoId?: string;
  notificationTitle: string;
  notificationSummary: string;
  conditions?: WorldEventCondition;
}

export interface NotificationHistoryItem {
  id: string;
  eventId?: string;
  title: string;
  message: string;
  tone: 'info' | 'discovery' | 'warning' | 'achievement' | 'world';
  targetApp?: AppId;
  targetUrl?: string;
  targetVideoId?: string;
  createdAt: string;
  read: boolean;
}

export interface PersistedEcosystemState {
  pulsoLikedIds: string[];
  pulsoRepostedIds: string[];
  pulsoBookmarkedIds: string[];
  pulsoFollowingHandles: string[];
  pulsoUserPosts: PulsoPost[];
  pulsoUserReplies: Record<string, PulsoReply[]>;
  relanceViewedStoryIds: string[];
  relanceOpenedSnapIds: string[];
  relanceExpiredSnapIds: string[];
  relanceRepliedSnaps: Record<string, string>;
  relanceSentSnaps: RelanceSentSnap[];
  forumVotes: Record<string, 'up' | 'down'>;
  forumUserComments: Record<string, ForumComment[]>;
  marketplaceSavedIds: string[];
  marketplaceOrders: MarketplaceOrder[];
  // Phase 3C Reactive World & Protagonist Content Creation
  reactiveEvents?: ReactiveWorldEvent[];
  publishedPulsoDrafts?: Record<string, PublishedPulsoDraftRecord>;
  telafioChannel?: ProtagonistChannelConfig | null;
  publishedVideos?: Record<string, PublishedVideoRecord>;
  readReactiveArticleIds?: string[];
  readReactiveThreadIds?: string[];
}

export interface PersistedWorldState {
  visitedUrls: string[];
  readFileIds: string[];
  notes: WorldNote[];
  videoState: VideoPlatformState;
  videoProgressSec?: Record<string, number>;
  ecosystem?: PersistedEcosystemState;
  activePlaytimeSec: number;
  lastGlobalEventAtSec: number;
  triggeredEventIds: string[];
  eventLastTriggeredAt: Record<string, number>;
  notificationHistory: NotificationHistoryItem[];
}

/* ---------------- Original Investigation Models ---------------- */

export interface CharacterProfile {
  id: string;
  name: string;
  role: string;
  personality: string;
  avatarInitials: string;
  avatarColor: string;
  avatarImage?: string;
  phoneNumber?: string;
  handle?: string;
  phoneVerificationNote?: string;
  phoneEvidenceId?: string;
  phoneInspectQuery?: {
    tool: 'domain' | 'identity';
    query: string;
  };
}

export interface EvidenceDefinition {
  id: string;
  title: string;
  summary: string;
  detailedObservation: string;
  sourceApp: CaseAppId;
  sourceLabel: string;
  category: 'domain' | 'identity' | 'financial' | 'context' | 'behavior' | 'metadata';
  relevance: EvidenceRelevance;
  isTrustSignal?: boolean;
  inspectTarget?: {
    tool: 'domain' | 'identity';
    query: string;
  };
  rawMetadata?: Array<{ label: string; value: string }>;
  reportExplanation: string;
}

export interface DomainAnalysisRecord {
  domain: string;
  registeredDaysAgo: number;
  createdAtLabel: string;
  registrar: string;
  registrantName: string;
  sslStatus: 'valid_basic' | 'valid_org' | 'mismatch';
  sslNote: string;
  typosquattingTarget?: string;
  riskNotes: string[];
  trustNotes: string[];
  linkedEvidenceId?: string;
}

export interface IdentityCheckRecord {
  query: string;
  normalizedKey: string;
  entityName: string;
  kind: 'cnpj' | 'email_header' | 'social_handle' | 'phone';
  status: 'verified' | 'mismatch' | 'unregistered';
  summary: string;
  details: Array<{ label: string; value: string }>;
  linkedEvidenceId?: string;
}

export interface CrossCheckRule {
  id: string;
  evidenceA: string;
  evidenceB: string;
  title: string;
  resultType: 'contradiction' | 'confirmation' | 'neutral';
  explanation: string;
  bonusPoints: number;
}

/* ---------------- Simulated App Data Models ---------------- */

export interface SimulatedMessageItem {
  id: string;
  sender: string;
  senderCharacterId?: string;
  isPlayer?: boolean;
  timestamp: string;
  text: string;
  forwarded?: boolean;
  linkText?: string;
  linkUrl?: string;
  attachmentLabel?: string;
  voiceDurationSec?: number;
  voiceTranscript?: string;
  imageVisual?: string;
  imageCaption?: string;
  replyToSender?: string;
  replyToText?: string;
  evidenceId?: string;
}

export interface SimulatedChatReplyOption {
  id: string;
  label: string;
  playerMessage?: string;
  responseSender?: string;
  responseText: string;
  responseTimestamp?: string;
  deliveryStatus?: 'delivered' | 'offline_pending';
  evidenceId?: string;
}

export interface SimulatedChatThread {
  id: string;
  characterId?: string;
  contactName: string;
  contactSubtitle: string;
  contactHandle?: string;
  isGroup?: boolean;
  avatarInitials: string;
  avatarColor: string;
  avatarImage?: string;
  unread?: boolean;
  headerEvidenceId?: string;
  unlockConditionEventId?: string;
  messages: SimulatedMessageItem[];
  replyChoices?: SimulatedChatReplyOption[];
}

export interface SimulatedEmailItem {
  id: string;
  characterId?: string;
  fromName: string;
  fromAddress: string;
  toAddress: string;
  replyTo?: string;
  returnPath?: string;
  spfStatus: 'PASS' | 'FAIL' | 'SOFTFAIL';
  dkimStatus: 'PASS' | 'NONE' | 'FAIL';
  subject: string;
  timestamp: string;
  preview: string;
  paragraphs: string[];
  ctaButton?: {
    label: string;
    targetUrl: string;
    evidenceId?: string;
  };
  attachments?: Array<{
    filename: string;
    size: string;
    evidenceId?: string;
  }>;
  headerEvidenceId?: string;
  bodyEvidenceIds?: Array<{ matchText: string; evidenceId: string }>;
  unlockConditionEventId?: string;
}

export type SimulatedPageKind = 'ecommerce' | 'courier' | 'careers' | 'article' | 'portal';

export interface SimulatedSearchEntry {
  id: string;
  title: string;
  url: string;
  displayUrl: string;
  snippet: string;
  keywords: string[];
  isSponsored?: boolean;
  isWarning?: boolean;
}

export interface SimulatedWebPage {
  url: string;
  title: string;
  siteName: string;
  kind: SimulatedPageKind;
  layoutVariant?: 'flashy_scam' | 'corporate_clean' | 'bureaucratic' | 'indie_modest';
  isSecureBadge: boolean;
  themeAccent: string;
  navLinks?: string[];
  bannerText?: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage?: string;
  heroEvidenceId?: string;
  priceInfo?: {
    originalPrice: string;
    offerPrice: string;
    discountLabel: string;
    evidenceId?: string;
  };
  urgencyNotice?: {
    text: string;
    evidenceId?: string;
  };
  paymentMethods?: {
    methods: string[];
    beneficiaryName: string;
    beneficiaryDoc: string;
    note: string;
    evidenceId?: string;
  };
  reviews?: Array<{
    id: string;
    author: string;
    date: string;
    rating: number;
    comment: string;
    evidenceId?: string;
  }>;
  sections: Array<{
    id: string;
    heading: string;
    body: string;
    evidenceId?: string;
    ctaUrl?: string;
    ctaLabel?: string;
    unlockConditionEventId?: string;
  }>;
  footerLegal: {
    companyName: string;
    cnpj: string;
    address: string;
    evidenceId?: string;
  };
}

export interface SimulatedSocialPost {
  id: string;
  timestamp: string;
  caption: string;
  image?: string;
  likes: number;
  commentsCount: number;
  evidenceId?: string;
  unlockConditionEventId?: string;
  comments: Array<{
    id: string;
    characterId?: string;
    author: string;
    handle: string;
    text: string;
    evidenceId?: string;
  }>;
}

export interface SimulatedSocialProfile {
  id: string;
  characterId?: string;
  displayName: string;
  handle: string;
  verifiedBadge: boolean;
  bio: string;
  accountCreated: string;
  followers: string;
  following: string;
  location: string;
  websiteUrl: string;
  avatarImage?: string;
  avatarInitials: string;
  headerEvidenceId?: string;
  bioEvidenceId?: string;
  posts: SimulatedSocialPost[];
}

export interface SimulatedRecordEntry {
  id: string;
  category: 'pedido' | 'extrato' | 'politica_oficial';
  title: string;
  subtitle: string;
  date: string;
  amount?: string;
  referenceCode?: string;
  statusLabel: string;
  details: string;
  evidenceId?: string;
}

export interface VerdictOption {
  id: string;
  category: VerdictCategory;
  label: string;
  description: string;
}

export interface ReasoningOption {
  id: string;
  label: string;
  isBestSynthesis: boolean;
}

export interface CaseBriefingStructured {
  situation: string;
  context: string;
  goal: string;
  startingPoint: string;
}

export interface CasePhoneNotificationItem {
  id: string;
  appLabel: string;
  title: string;
  message?: string;
  body?: string;
  timestamp: string;
  tone: 'sms' | 'bank' | 'delivery' | 'security' | 'social' | 'alert' | 'message';
  senderMeta?: string;
  evidenceId?: string;
  targetUrl?: string;
  targetChatId?: string;
  targetSocialProfileId?: string;
  inspectTool?: {
    tool: 'domain' | 'identity';
    query: string;
  };
}

export type CaseObjectiveRule =
  | { type: 'evidence_inspected'; evidenceId: string }
  | { type: 'domain_checked'; domain: string }
  | { type: 'identity_checked'; query: string }
  | { type: 'any_identity_checked' }
  | { type: 'any_tool_matched' }
  | { type: 'crosscheck_count'; count: number }
  | { type: 'url_visited'; url: string }
  | { type: 'file_read'; fileId: string }
  | { type: 'video_watched'; videoId: string }
  | { type: 'email_headers_viewed'; emailId: string }
  | { type: 'evidence_pinned_min'; count: number }
  | { type: 'phone_notification_inspected'; notificationId: string }
  | { type: 'phone_contact_inspected'; contactId: string }
  | { type: 'phone_reply_sent'; threadId: string; optionId?: string };

export interface CaseObjectiveDefinition {
  id: string;
  title: string;
  description?: string;
  optional?: boolean;
  targetApp?: AppId;
  targetToolTab?: 'domain' | 'identity' | 'crosscheck';
  targetPhoneApp?: Exclude<PhoneAppId, 'home'>;
  targetChatId?: string;
  targetSocialProfileId?: string;
  rule: CaseObjectiveRule;
}

export type NotebookTabId = 'briefing' | 'objectives' | 'notes';

export type CaseObjectiveStatus = 'not_started' | 'in_progress' | 'completed';

export interface EvaluatedCaseObjective {
  id: string;
  title: string;
  description?: string;
  optional: boolean;
  status: CaseObjectiveStatus;
  progressLabel?: string;
  targetApp?: AppId;
  targetToolTab?: 'domain' | 'identity' | 'crosscheck';
  targetPhoneApp?: Exclude<PhoneAppId, 'home'>;
  targetChatId?: string;
  targetSocialProfileId?: string;
}

export interface CaseNotebookSnapshot {
  caseId: string;
  briefing: CaseBriefingStructured;
  objectives: EvaluatedCaseObjective[];
  primaryCompleted: number;
  primaryTotal: number;
  optionalCompleted: number;
  optionalTotal: number;
  totalCompleted: number;
  totalObjectives: number;
  progressPct: number;
  allPrimaryCompleted: boolean;
}

export interface CaseDefinition {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  categoryLabel: string;
  difficulty: 'Iniciante' | 'Intermediário' | 'Avançado';
  isBonus?: boolean;
  briefing: string;
  structuredBriefing?: CaseBriefingStructured;
  protagonistNote: string;
  callerQuote: string;
  callerCharacterId: string;
  apps: CaseAppId[];
  defaultApp: CaseAppId;
  characters: CharacterProfile[];
  evidences: EvidenceDefinition[];
  domainRecords: DomainAnalysisRecord[];
  identityRecords: IdentityCheckRecord[];
  crossCheckRules: CrossCheckRule[];
  objectives?: CaseObjectiveDefinition[];
  messagesData?: SimulatedChatThread[];
  emailData?: SimulatedEmailItem[];
  phoneNotificationsData?: CasePhoneNotificationItem[];
  browserData?: {
    bookmarks: Array<{ label: string; url: string }>;
    pages: SimulatedWebPage[];
    searchIndex?: SimulatedSearchEntry[];
    initialUrl: string;
  };
  socialData?: SimulatedSocialProfile[];
  recordsData?: SimulatedRecordEntry[];
  filesData?: CaseFileItem[];
  videosData?: CaseVideoItem[];
  verdictOptions: VerdictOption[];
  expectedVerdict: VerdictCategory;
  reasoningOptions: ReasoningOption[];
  progressiveHints?: {
    level1?: string;
    level2?: string;
    level3?: string;
    targetApp?: CaseAppId;
  };
  aftermath: {
    correctTitle: string;
    correctNarrative: string;
    incorrectTitle: string;
    incorrectNarrative: string;
    inconclusiveNarrative?: string;
    keyTakeaways: string[];
  };
}

export type WorkingHypothesis = 'fraud' | 'legitimate' | 'misunderstanding' | 'insufficient';

export type EvidenceInvestigationStatus =
  | 'unexamined'
  | 'inspected'
  | 'needs_verification'
  | 'verified_consistent'
  | 'verified_risk'
  | 'corroborated'
  | 'contradicted';

export type InvestigationQualityTier =
  | 'rigorous'
  | 'solid'
  | 'partial'
  | 'lucky_guess'
  | 'premature';

export interface InvestigationProcessAudit {
  quality: InvestigationQualityTier;
  relevantDiscoveredCount: number;
  relevantTotalCount: number;
  noiseAttachedCount: number;
  domainLookupsMatchedCount: number;
  domainRecordsTotalCount: number;
  identityLookupsMatchedCount: number;
  identityRecordsTotalCount: number;
  crossChecksFoundCount: number;
  crossChecksTotalCount: number;
  workingHypothesis?: WorkingHypothesis | null;
  hintTierUsed?: number;
}

export interface ScoreBreakdown {
  verdictPoints: number;
  discoveryPoints: number;
  registrationPoints: number;
  toolsPoints: number;
  synthesisPoints: number;
  bonusPoints: number;
  total: number;
  maxPossible: number;
  grade: 'S' | 'A' | 'B' | 'C';
}

export interface CompletedCaseReport {
  caseId: string;
  completedAt: string;
  chosenVerdict: VerdictCategory;
  chosenReasoningId: string;
  selectedEvidenceIds: string[];
  discoveredEvidenceIds: string[];
  registeredEvidenceIds: string[];
  usedTools: Array<'domain' | 'identity' | 'crosscheck'>;
  discoveredCrossChecks: string[];
  isCorrect: boolean;
  score: ScoreBreakdown;
  processAudit?: InvestigationProcessAudit;
}

export interface AchievementDefinition {
  id: string;
  title: string;
  description: string;
  hint: string;
}

export type SubtitleSize = 'small' | 'medium' | 'large';

export interface GameSettings {
  audioEnabled: boolean;
  masterVolume?: number; // Global output multiplier 0..1
  volume: number; // SFX volume 0..1
  ambienceEnabled: boolean;
  ambienceVolume: number; // 0..1
  videoAudioEnabled: boolean;
  dialogueAudioEnabled: boolean;
  musicAudioEnabled: boolean;
  musicVolume?: number; // 0..1
  uiScale?: number; // 0.9 .. 1.15
  brightness?: number; // 0.8 .. 1.2
  reducedMotion: boolean;
  highContrast: boolean;
  textScale?: number; // 0.95 .. 1.25
  readabilityMode?: boolean;
  highlightClues?: boolean;
  subtitlesEnabled?: boolean;
  subtitleSize?: SubtitleSize;
  subtitleHighContrast?: boolean;
  hintsEnabled?: boolean;
  confirmDecisions?: boolean;
  coachMarksEnabled?: boolean;
  freeMode: boolean;
  language: GameLanguage;
  desktop: DesktopCustomization;
}

export interface GameNotification {
  id: string;
  title: string;
  message: string;
  tone: 'info' | 'discovery' | 'warning' | 'achievement' | 'world';
  targetApp?: AppId;
  targetUrl?: string;
  targetVideoId?: string;
}

/* ---------------- Persistent Smartphone Subsystem ---------------- */

export type PhoneAppId =
  | 'home'
  | 'messages'
  | 'calls'
  | 'gallery'
  | 'email'
  | 'social'
  | 'pulse'
  | 'relance'
  | 'contacts'
  | 'notifications'
  | 'tasks'
  | 'browser'
  | 'settings';

export type PhoneWallpaperStyle = 'graphite' | 'midnight' | 'amber' | 'slate';

export type PhoneTaskStatus = 'active' | 'completed';

export type PhoneTaskCategory = 'free_roam' | 'case' | 'discovery' | 'verification';

export interface PhoneTaskItem {
  id: string;
  title: string;
  description: string;
  status: PhoneTaskStatus;
  category: PhoneTaskCategory;
  optional?: boolean;
  progressLabel?: string;
  targetDesktopApp?: AppId;
  targetDesktopWindow?: WindowId;
  targetToolTab?: 'domain' | 'identity' | 'crosscheck';
  targetPhoneApp?: PhoneAppId;
  targetUrl?: string;
  targetChatId?: string;
  targetSocialProfileId?: string;
  targetCaseId?: string;
}

export interface PhoneContactItem {
  id: string;
  name: string;
  subtitle: string;
  handle?: string;
  phoneNumber?: string;
  verificationNote?: string;
  characterId?: string;
  avatarImage?: string;
  chatId?: string;
  socialProfileId?: string;
  evidenceId?: string;
  inspectTarget?: {
    tool: 'domain' | 'identity';
    query: string;
  };
  location?: string;
  bio?: string;
  source: 'chat' | 'social' | 'case';
}

export interface PhonePersistedState {
  activeApp: PhoneAppId;
  activeChatId: string | null;
  readChatIds: string[];
  dismissedNotificationIds: string[];
  lastBrowserUrl: string;
  wallpaperStyle: PhoneWallpaperStyle;
  silentMode: boolean;
}

export interface PhoneRuntimeState extends PhonePersistedState {
  isOpen: boolean;
  selectedContactId: string | null;
  activeSocialProfileId: string | null;
}

/* ---------------- Interactive Pre-Campaign Tutorial ---------------- */

export type TutorialStageId =
  | 'objective'
  | 'interact'
  | 'message'
  | 'inspect'
  | 'verify'
  | 'notebook'
  | 'decision'
  | 'feedback'
  | 'complete';

export interface TutorialPracticeAttempt {
  selectedVerdict: VerdictCategory | null;
  selectedReasoningId: string;
  status: 'idle' | 'retry' | 'passed';
  feedbackMessage: string | null;
}

/* ---------------- Phase 3B Ecosystem Models ---------------- */

export interface PulsoAccount {
  id: string;
  characterId?: string;
  displayName: string;
  handle: string;
  verified?: boolean;
  roleTag: string;
  bio: string;
  followersCount: string;
}

export interface PulsoReply {
  id: string;
  authorName: string;
  authorHandle: string;
  characterId?: string;
  verified?: boolean;
  timestampLabel: string;
  text: string;
}

export interface PulsoPost {
  id: string;
  authorName: string;
  authorHandle: string;
  characterId?: string;
  verified?: boolean;
  timestampLabel: string;
  topicTag: string;
  text: string;
  quotedPost?: {
    authorName: string;
    authorHandle: string;
    text: string;
  };
  linkCard?: {
    title: string;
    domainLabel: string;
    url: string;
  };
  mediaVisual?: string;
  likesBase: number;
  repostsBase: number;
  replies: PulsoReply[];
  unlockConditionEventId?: string;
}

export interface PulsoTrendItem {
  id: string;
  category: string;
  topic: string;
  postsLabel: string;
  summary: string;
}

export interface RelanceStoryFrame {
  id: string;
  visual: string;
  overlayCaption: string;
  locationLabel?: string;
  timestampLabel: string;
  accentHex: string;
}

export interface RelanceStory {
  id: string;
  senderName: string;
  senderHandle: string;
  characterId?: string;
  frames: RelanceStoryFrame[];
  expiresInLabel: string;
}

export interface RelanceSnapItem {
  id: string;
  senderName: string;
  senderHandle: string;
  characterId?: string;
  previewLabel: string;
  sentAgoLabel: string;
  durationSec: number;
  visual: string;
  caption: string;
  quickReplies: string[];
  linkedUrl?: string;
  unlockConditionEventId?: string;
}

export interface RelanceSentSnap {
  id: string;
  recipientName: string;
  recipientHandle: string;
  caption: string;
  visual: string;
  sentAtLabel: string;
}

export interface MarketplaceReview {
  id: string;
  author: string;
  rating: number;
  dateLabel: string;
  comment: string;
  verifiedPurchase: boolean;
}

export interface MarketplaceProduct {
  id: string;
  title: string;
  category: 'Eletrônicos' | 'Periféricos' | 'Papelaria & Artesanato' | 'Casa & Bancada';
  priceCents: number;
  originalPriceCents: number;
  pixPriceCents: number;
  rating: number;
  soldCountLabel: string;
  sellerName: string;
  sellerHandle: string;
  sellerCity: string;
  sellerVerified: boolean;
  sellerJoinedLabel: string;
  shippingLabel: string;
  visual: string;
  description: string;
  specs: Array<{ label: string; value: string }>;
  safetyNotice?: string;
  isSuspiciousSignal?: boolean;
  reviews: MarketplaceReview[];
  externalShopUrl?: string;
}

export interface MarketplaceOrder {
  id: string;
  productId: string;
  productTitle: string;
  sellerName: string;
  paymentMethod: 'Pix' | 'Cartão 3x';
  totalCents: number;
  orderedAtLabel: string;
  statusLabel: string;
}

export interface ForumComment {
  id: string;
  author: string;
  handle: string;
  characterId?: string;
  badge?: string;
  timestampLabel: string;
  score: number;
  text: string;
  replies?: ForumComment[];
}

export interface ForumCommunity {
  id: string;
  slug: string;
  name: string;
  description: string;
  membersLabel: string;
  rules: string[];
}

export interface ForumThread {
  id: string;
  communitySlug: string;
  title: string;
  author: string;
  authorHandle: string;
  characterId?: string;
  authorBadge?: string;
  timestampLabel: string;
  flair: string;
  scoreBase: number;
  body: string;
  linkedUrl?: string;
  linkedLabel?: string;
  comments: ForumComment[];
}

export interface NewsArticle {
  id: string;
  category: 'Brasil' | 'Tecnologia' | 'Segurança Digital' | 'Economia' | 'Guia Prático';
  kicker: string;
  headline: string;
  deck: string;
  author: string;
  authorRole: string;
  publishedLabel: string;
  readTimeLabel: string;
  visual: string;
  isFeatured?: boolean;
  unlockConditionEventId?: string;
  paragraphs: string[];
  relatedLinks?: Array<{ label: string; url: string }>;
}

/* ---------------- Phase 3C Reactive World & Protagonist Identity Models ---------------- */

export type PublicationTone = 'informative' | 'cautious' | 'personal';

export type ReactiveWorldTriggerType =
  | 'case_completed'
  | 'pulso_published'
  | 'telafio_channel_created'
  | 'telafio_video_published';

export interface ReactiveWorldEvent {
  id: string;
  triggerType: ReactiveWorldTriggerType;
  caseId?: string;
  caseOutcome?: {
    isCorrect: boolean;
    chosenVerdict: VerdictCategory;
    expectedVerdict: VerdictCategory;
  };
  draftId?: string;
  tone?: PublicationTone;
  videoTopicId?: string;
  occurredAtPlaytimeSec: number;
}

export type ProtagonistChannelBannerId =
  | 'workbench_dark'
  | 'slate_signal'
  | 'phosphor_grid'
  | 'archival_paper';

export interface ProtagonistChannelConfig {
  channelId: string;
  channelName: string;
  handle: string;
  description: string;
  bannerId: ProtagonistChannelBannerId;
  createdAtLabel: string;
  createdAtPlaytimeSec: number;
}

export interface PublishedPulsoDraftRecord {
  draftId: string;
  caseId: string;
  tone: PublicationTone;
  postId: string;
  publishedAtLabel: string;
}

export interface PublishedVideoRecord {
  topicId: string;
  caseId: string;
  videoId: string;
  publishedAtLabel: string;
  publishedAtPlaytimeSec: number;
}

export interface PulsoDraftToneVariant {
  tone: PublicationTone;
  label: string;
  topicTag: string;
  text: string;
  replies: PulsoReply[];
  forumThreadUpdate?: {
    threadId: string;
    communitySlug: string;
    title: string;
    body: string;
    flair: string;
  };
}

export interface PulsoDraftDefinition {
  id: string;
  caseId: string;
  title: string;
  summary: string;
  unlockedByCorrectOnly?: boolean;
  variants: Record<PublicationTone, PulsoDraftToneVariant>;
}

export interface ProtagonistVideoTopic {
  id: string;
  caseId: string;
  title: string;
  description: string;
  category: VideoDefinition['category'];
  durationSec: number;
  accentColor: string;
  audioMood: VideoDefinition['audioMood'];
  tags: string[];
  viewsCount: number;
  likesBase: number;
  scenes: VideoScene[];
  comments: VideoComment[];
}export type SettingsTabId =
  | 'audio'
  | 'display'
  | 'accessibility'
  | 'subtitlesAndLanguage'
  | 'gameplay'
  | 'controls'
  | 'legal';


