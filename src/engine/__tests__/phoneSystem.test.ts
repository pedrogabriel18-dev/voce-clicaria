import { beforeEach, describe, expect, it } from 'vitest';
import { CAMPAIGN_CASES } from '../../data/cases';
import {
  createInitialWorldState,
  DEFAULT_PHONE_STATE,
  DEFAULT_PLAYER_PROFILE,
  migrateSavePayload,
} from '../../persistence/saveMigration';
import { useGameStore } from '../../store/useGameStore';
import { derivePhoneContacts } from '../phoneContacts';
import { derivePhoneTasks } from '../phoneTasks';

describe('Free Roam Phone System', () => {
  beforeEach(() => {
    useGameStore.setState((state) => ({
      ...state,
      screen: 'FREE_ROAM',
      reports: {},
      playerProfile: { ...DEFAULT_PLAYER_PROFILE },
      worldState: createInitialWorldState(),
      phoneState: {
        ...DEFAULT_PHONE_STATE,
        isOpen: false,
        selectedContactId: null,
        activeSocialProfileId: null,
      },
      activeInvestigation: null,
    }));
  });

  it('migrates v1 and v2 saves cleanly while preserving playerProfile, reports, and phoneState', () => {
    const v1Payload = JSON.stringify({
      version: 1,
      reports: {
        'case-01': {
          caseId: 'case-01',
          completedAt: '2026-01-01T00:00:00Z',
          chosenVerdict: 'fraud',
          chosenReasoningId: 'r1',
          selectedEvidenceIds: [],
          discoveredEvidenceIds: [],
          registeredEvidenceIds: [],
          usedTools: [],
          discoveredCrossChecks: [],
          isCorrect: true,
          score: {
            verdictPoints: 40,
            discoveryPoints: 20,
            registrationPoints: 10,
            toolsPoints: 15,
            synthesisPoints: 15,
            bonusPoints: 0,
            total: 100,
            maxPossible: 100,
            grade: 'S',
          },
        },
      },
      unlockedAchievements: ['first-case'],
      settings: { language: 'en' },
    });

    const migratedV1 = migrateSavePayload(v1Payload);
    expect(migratedV1.version).toBe(2);
    expect(migratedV1.reports['case-01']?.isCorrect).toBe(true);
    expect(migratedV1.unlockedAchievements).toEqual(['first-case']);
    expect(migratedV1.phoneState).toEqual(DEFAULT_PHONE_STATE);

    const v2Payload = JSON.stringify({
      version: 2,
      reports: {},
      unlockedAchievements: [],
      playerProfile: { ...DEFAULT_PLAYER_PROFILE, displayName: 'Marina Silva', handle: '@marina.s' },
      phoneState: {
        activeApp: 'tasks',
        activeChatId: 'chat-amigos-free',
        readChatIds: ['chat-rafael-free'],
        dismissedNotificationIds: ['nh-1'],
        lastBrowserUrl: 'https://forumbancada.example',
        wallpaperStyle: 'amber',
        silentMode: true,
      },
    });

    const migratedV2 = migrateSavePayload(v2Payload);
    expect(migratedV2.playerProfile.displayName).toBe('Marina Silva');
    expect(migratedV2.phoneState).toEqual({
      activeApp: 'tasks',
      activeChatId: 'chat-amigos-free',
      readChatIds: ['chat-rafael-free'],
      dismissedNotificationIds: ['nh-1'],
      lastBrowserUrl: 'https://forumbancada.example',
      wallpaperStyle: 'amber',
      silentMode: true,
    });
  });

  it('derives Free Roam tasks dynamically from real world, phone, and report state', () => {
    const world = createInitialWorldState();
    const initialTasks = derivePhoneTasks({
      lang: 'pt-BR',
      reports: {},
      worldState: world,
      phoneState: { ...DEFAULT_PHONE_STATE },
      playerProfile: DEFAULT_PLAYER_PROFILE,
    });

    expect(initialTasks.length).toBeGreaterThanOrEqual(4);
    expect(initialTasks.every((t) => t.status === 'active')).toBe(true);

    // Completing world/phone milestones updates task status to completed
    const progressedWorld = {
      ...world,
      visitedUrls: ['https://folhadarede.example'],
      readFileIds: ['file-guia-bancada'],
      videoState: {
        ...world.videoState,
        watchedIds: [world.videoState.historyIds[0] ?? 'vid-01'],
      },
    };
    const progressedPhone = {
      ...DEFAULT_PHONE_STATE,
      readChatIds: ['chat-rafael-free', 'chat-amigos-free', 'chat-atelie-free'],
    };

    const updatedTasks = derivePhoneTasks({
      lang: 'en',
      reports: {},
      worldState: progressedWorld,
      phoneState: progressedPhone,
      playerProfile: DEFAULT_PLAYER_PROFILE,
    });

    expect(updatedTasks.find((t) => t.id === 'fr-read-local-web')?.status).toBe('completed');
    expect(updatedTasks.find((t) => t.id === 'fr-check-messages')?.status).toBe('completed');
    expect(updatedTasks.find((t) => t.id === 'fr-watch-telafio')?.status).toBe('completed');
    expect(updatedTasks.find((t) => t.id === 'fr-review-checklist')?.status).toBe('completed');
    expect(updatedTasks.find((t) => t.id === 'fr-review-checklist')?.optional).toBe(true);
  });

  it('derives Case Mode tasks cleanly from unified Investigation Notebook objectives', () => {
    const firstCase = CAMPAIGN_CASES[0];
    const tasks = derivePhoneTasks({
      lang: 'en',
      reports: {},
      worldState: createInitialWorldState(),
      phoneState: { ...DEFAULT_PHONE_STATE },
      playerProfile: DEFAULT_PLAYER_PROFILE,
      activeInvestigation: {
        caseId: firstCase.id,
        activeApp: firstCase.defaultApp,
        visitedApps: [firstCase.defaultApp],
        activeChatId: null,
        activeEmailId: null,
        activeBrowserUrl: null,
        browserHistory: [],
        browserTabs: [],
        activeBrowserTabId: 'tab-1',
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
        openWindows: [firstCase.defaultApp],
        minimizedWindows: [],
        maximizedWindows: [],
        windowOrder: [firstCase.defaultApp],
        windowGeometries: {},
      },
      caseDef: firstCase,
    });

    const expectedIds = (firstCase.objectives ?? []).map((o) => o.id);
    expect(expectedIds.length).toBeGreaterThanOrEqual(3);
    expect(tasks.map((t) => t.id)).toEqual(expectedIds);
    expect(tasks.every((t) => t.status === 'active')).toBe(true);
  });

  it('derives grounded contacts without duplicates and supports solved/case contacts', () => {
    const baseContacts = derivePhoneContacts({
      lang: 'pt-BR',
      playerProfile: DEFAULT_PLAYER_PROFILE,
      triggeredEventIds: [],
      reports: {},
    });
    expect(baseContacts.some((c) => c.name === 'Natan Rocha')).toBe(true);
    expect(baseContacts.some((c) => c.chatId === 'chat-rafael-free')).toBe(true);
    expect(baseContacts.some((c) => c.name === 'Tia Cleide')).toBe(false);

    const unlockedContacts = derivePhoneContacts({
      lang: 'en',
      playerProfile: DEFAULT_PLAYER_PROFILE,
      triggeredEventIds: ['evt-chat-cleide-agradecimento'],
      reports: {},
    });
    expect(unlockedContacts.some((c) => c.chatId === 'chat-cleide-followup')).toBe(true);

    const caseContacts = derivePhoneContacts({
      lang: 'pt-BR',
      playerProfile: DEFAULT_PLAYER_PROFILE,
      triggeredEventIds: [],
      reports: {},
      caseDef: CAMPAIGN_CASES[0],
    });
    expect(caseContacts.length).toBeGreaterThan(0);
    expect(caseContacts.every((c) => c.source === 'case')).toBe(true);
  });

  it('runs store phone actions cohesively without duplicating notification or chat state', () => {
    const store = useGameStore.getState();
    expect(store.phoneState.isOpen).toBe(false);

    store.togglePhone();
    expect(useGameStore.getState().phoneState.isOpen).toBe(true);

    store.openPhoneApp('notifications');
    expect(useGameStore.getState().phoneState.activeApp).toBe('notifications');

    store.openPhoneChat('chat-rafael-free');
    expect(useGameStore.getState().phoneState.activeApp).toBe('messages');
    expect(useGameStore.getState().phoneState.activeChatId).toBe('chat-rafael-free');
    expect(useGameStore.getState().phoneState.readChatIds).toContain('chat-rafael-free');

    // Back from chat returns to thread list, second back returns to home
    useGameStore.getState().goPhoneHome();
    expect(useGameStore.getState().phoneState.activeChatId).toBeNull();
    useGameStore.getState().goPhoneHome();
    expect(useGameStore.getState().phoneState.activeApp).toBe('home');

    // Browser navigation records into worldState.visitedUrls
    useGameStore.getState().navigatePhoneBrowser('https://pedrogabriel.example');
    expect(useGameStore.getState().phoneState.lastBrowserUrl).toBe('https://pedrogabriel.example');
    expect(useGameStore.getState().worldState.visitedUrls).toContain('https://pedrogabriel.example');

    // World event + dismiss preserves history while hiding dismissed alert cleanly
    const evt = useGameStore.getState().triggerNextEligibleEvent(true);
    expect(evt).not.toBeNull();
    const history = useGameStore.getState().worldState.notificationHistory;
    expect(history.length).toBe(1);

    useGameStore.getState().dismissPhoneNotification(history[0].id);
    expect(useGameStore.getState().phoneState.dismissedNotificationIds).toContain(history[0].id);
    expect(useGameStore.getState().worldState.notificationHistory[0].read).toBe(true);

    // Silent mode, wallpaper updates, and new phone apps persist cleanly
    useGameStore.getState().updatePhoneSettings({ silentMode: true, wallpaperStyle: 'midnight' });
    expect(useGameStore.getState().phoneState.silentMode).toBe(true);
    expect(useGameStore.getState().phoneState.wallpaperStyle).toBe('midnight');

    useGameStore.getState().openPhoneApp('calls');
    expect(useGameStore.getState().phoneState.activeApp).toBe('calls');
    useGameStore.getState().openPhoneApp('gallery');
    expect(useGameStore.getState().phoneState.activeApp).toBe('gallery');
    useGameStore.getState().openPhoneApp('email');
    expect(useGameStore.getState().phoneState.activeApp).toBe('email');

    const migratedGallery = migrateSavePayload(
      JSON.stringify({
        version: 2,
        phoneState: { ...DEFAULT_PHONE_STATE, activeApp: 'gallery' },
      })
    );
    expect(migratedGallery.phoneState?.activeApp).toBe('gallery');
  });
});
