import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { resolveCharacterSpec } from '../../art/pixelPortraits';
import { soundEngine } from '../../audio/soundEngine';
import { CAMPAIGN_CASES, TUTORIAL_CASE, TUTORIAL_CASE_ID } from '../../data/cases';
import { localizeCase } from '../../i18n';
import {
  DEFAULT_PHONE_STATE,
  DEFAULT_PLAYER_PROFILE,
  SAVE_STORAGE_KEY,
  loadPersistedSave,
  migrateSavePayload,
  sanitizeActiveInvestigation,
} from '../../persistence/saveMigration';
import { useGameStore } from '../../store/useGameStore';

describe('Phase 3D Integration & Regression Suite', () => {
  const storageMap = new Map<string, string>();
  let installedFakeWindow = false;

  beforeAll(() => {
    if (typeof (globalThis as { window?: unknown }).window === 'undefined') {
      installedFakeWindow = true;
      (globalThis as unknown as { window: Record<string, unknown> }).window = {
        localStorage: {
          getItem: (k: string) => storageMap.get(k) ?? null,
          setItem: (k: string, v: string) => {
            storageMap.set(k, String(v));
          },
          removeItem: (k: string) => {
            storageMap.delete(k);
          },
          clear: () => {
            storageMap.clear();
          },
        },
        addEventListener: () => {},
        removeEventListener: () => {},
      };
    }
  });

  afterAll(() => {
    if (installedFakeWindow) {
      delete (globalThis as unknown as { window?: unknown }).window;
    }
  });

  beforeEach(() => {
    storageMap.clear();
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.clear();
    }
    useGameStore.getState().resetAllProgress();
  });

  it('maintains referential integrity and PT-BR/EN localization across all 12 cases + tutorial', () => {
    expect(CAMPAIGN_CASES).toHaveLength(12);
    const allCases = [TUTORIAL_CASE, ...CAMPAIGN_CASES];

    for (const rawCase of allCases) {
      const evidenceIds = new Set(rawCase.evidences.map((e) => e.id));
      expect(rawCase.evidences.length).toBeGreaterThanOrEqual(3);
      expect(rawCase.verdictOptions.length).toBe(3);
      expect(rawCase.reasoningOptions.length).toBeGreaterThanOrEqual(2);

      const callerSpec = resolveCharacterSpec(rawCase.callerCharacterId);
      expect(callerSpec.id.startsWith('gen-')).toBe(false);

      for (const rule of rawCase.crossCheckRules) {
        expect(evidenceIds.has(rule.evidenceA)).toBe(true);
        expect(evidenceIds.has(rule.evidenceB)).toBe(true);
      }

      for (const dom of rawCase.domainRecords) {
        if (dom.linkedEvidenceId) {
          expect(evidenceIds.has(dom.linkedEvidenceId)).toBe(true);
        }
      }

      for (const idRec of rawCase.identityRecords) {
        if (idRec.linkedEvidenceId) {
          expect(evidenceIds.has(idRec.linkedEvidenceId)).toBe(true);
        }
      }

      for (const obj of rawCase.objectives ?? []) {
        if (obj.rule.type === 'evidence_inspected') {
          expect(evidenceIds.has(obj.rule.evidenceId)).toBe(true);
        }
      }

      for (const lang of ['pt-BR', 'en'] as const) {
        const loc = localizeCase(rawCase, lang, DEFAULT_PLAYER_PROFILE.displayName);
        expect(loc.title.trim().length).toBeGreaterThan(3);
        expect(loc.briefing.trim().length).toBeGreaterThan(15);
        expect(loc.evidences.length).toBe(rawCase.evidences.length);
        expect(loc.verdictOptions.length).toBe(3);
        expect(loc.reasoningOptions.length).toBe(rawCase.reasoningOptions.length);
      }
    }
  });

  it('resolves character portraits consistently across PT-BR, EN, and canonical short IDs', () => {
    expect(resolveCharacterSpec('lucia').id).toBe('tia-lucia');
    expect(resolveCharacterSpec(undefined, 'Tia Lúcia').id).toBe('tia-lucia');
    expect(resolveCharacterSpec(undefined, 'Aunt Lúcia').id).toBe('tia-lucia');
    expect(resolveCharacterSpec('nelson').id).toBe('tio-nelson');
    expect(resolveCharacterSpec(undefined, 'Uncle Nelson').id).toBe('tio-nelson');
    expect(resolveCharacterSpec(undefined, 'Aunt Cleide').id).toBe('tia-cleide');
    expect(resolveCharacterSpec(undefined, 'Mr. Eduardo').id).toBe('seu-eduardo');
    expect(resolveCharacterSpec('clara_clone').id).toBe('clara-mendes');
    expect(resolveCharacterSpec('recruiter').id).toBe('marcos-viana');
    expect(resolveCharacterSpec(undefined, 'Marcos V. (Supposed HR)').id).toBe('marcos-viana');
  });

  it('persists active investigation progress and tutorial stage through save migration and clears on submit', () => {
    const store = useGameStore.getState();
    store.startTutorial(true);
    store.setTutorialStage('verify');
    store.inspectEvidence('t0-ev-voucher-link', true);
    store.toggleRegisterEvidence('t0-ev-voucher-link');

    const persistedTut = loadPersistedSave();
    expect(persistedTut.tutorialStage).toBe('verify');
    expect(persistedTut.activeInvestigation?.caseId).toBe(TUTORIAL_CASE_ID);
    expect(persistedTut.activeInvestigation?.discoveredEvidenceIds).toContain('t0-ev-voucher-link');
    expect(persistedTut.activeInvestigation?.registeredEvidenceIds).toContain('t0-ev-voucher-link');

    const case01 = CAMPAIGN_CASES[0];
    const firstEvId = case01.evidences[0].id;
    const firstDomain = case01.domainRecords[0].domain;
    const firstReasonId = case01.reasoningOptions[0].id;

    store.startCase(case01.id, true);
    store.inspectEvidence(firstEvId, true);
    store.toggleRegisterEvidence(firstEvId);
    store.runDomainLookup(firstDomain);
    store.setWorkingHypothesis('fraud');
    store.setHypothesisNote('Domínio suspeito verificado nas ferramentas.');
    store.setDecisionDraft({ verdict: 'fraud', reasoningId: firstReasonId });
    store.openBrowserTab('https://folhadarede.example');
    store.openWindow('notebook');
    store.moveWindow('notebook', 240, 48);

    const rawSave = window.localStorage.getItem(SAVE_STORAGE_KEY);
    expect(rawSave).toBeTruthy();

    const migrated = migrateSavePayload(rawSave);
    expect(migrated.activeInvestigation).toBeTruthy();
    expect(migrated.activeInvestigation?.caseId).toBe(case01.id);
    expect(migrated.activeInvestigation?.discoveredEvidenceIds).toContain(firstEvId);
    expect(migrated.activeInvestigation?.registeredEvidenceIds).toContain(firstEvId);
    expect(migrated.activeInvestigation?.domainLookups.length).toBe(1);
    expect(migrated.activeInvestigation?.workingHypothesis).toBe('fraud');
    expect(migrated.activeInvestigation?.draftVerdict).toBe('fraud');
    expect(migrated.activeInvestigation?.draftReasoningId).toBe(firstReasonId);
    expect(migrated.activeInvestigation?.browserTabs.length).toBeGreaterThanOrEqual(2);
    expect(migrated.activeInvestigation?.windowGeometries.notebook?.x).toBe(240);

    // Invalid active investigation payloads are cleanly rejected
    expect(sanitizeActiveInvestigation({ caseId: 'non-existent-case' })).toBeNull();
    expect(sanitizeActiveInvestigation('broken')).toBeNull();

    // Completing the case clears activeInvestigation so Continue does not reload a finished case
    store.submitDecision({
      chosenVerdict: case01.expectedVerdict,
      chosenReasoningId: firstReasonId,
      selectedEvidenceIds: [firstEvId],
    });
    expect(useGameStore.getState().activeInvestigation).toBeNull();
    expect(useGameStore.getState().reports[case01.id]).toBeDefined();
    expect(loadPersistedSave().activeInvestigation).toBeNull();
  });

  it('wipes campaign, tutorial, profile, phone, world, and ecosystem state completely on resetAllProgress and startNewCampaign(true)', async () => {
    const store = useGameStore.getState();

    store.startTutorial(true);
    store.setTutorialStage('verify');
    await store.savePlayerProfile({
      displayName: 'Investigadora Teste',
      handle: '@teste.inv',
      bio: 'Bio customizada',
    });
    store.createPulsoPost('Post de teste na rede');
    store.createTelafioChannel({
      channelName: 'Canal Teste',
      description: 'Descrição teste',
      bannerId: 'slate_signal',
    });
    store.updatePhoneSettings({ silentMode: true, wallpaperStyle: 'midnight' });
    store.createWorldNote();
    store.setCaseNotebookNote(CAMPAIGN_CASES[0].id, 'Anotação caso 1');

    useGameStore.getState().resetAllProgress();
    const afterReset = useGameStore.getState();
    expect(afterReset.reports).toEqual({});
    expect(afterReset.unlockedAchievements).toEqual([]);
    expect(afterReset.caseNotebookNotes).toEqual({});
    expect(afterReset.hasCompletedTutorial).toBe(false);
    expect(afterReset.tutorialSkipped).toBe(false);
    expect(afterReset.tutorialStage).toBe('objective');
    expect(afterReset.activeInvestigation).toBeNull();
    expect(afterReset.playerProfile).toEqual(DEFAULT_PLAYER_PROFILE);
    expect(afterReset.phoneState.silentMode).toBe(DEFAULT_PHONE_STATE.silentMode);
    expect(afterReset.phoneState.wallpaperStyle).toBe(DEFAULT_PHONE_STATE.wallpaperStyle);
    expect(afterReset.worldState.ecosystem?.pulsoUserPosts).toEqual([]);
    expect(afterReset.worldState.ecosystem?.telafioChannel).toBeNull();
    expect(afterReset.worldState.notes).toHaveLength(1);

    useGameStore.getState().createPulsoPost('Outro post');
    useGameStore.getState().setCaseNotebookNote(CAMPAIGN_CASES[1].id, 'Nota antiga');
    useGameStore.getState().startNewCampaign(true);

    const afterNewCampaign = useGameStore.getState();
    expect(afterNewCampaign.reports).toEqual({});
    expect(afterNewCampaign.caseNotebookNotes).toEqual({});
    expect(afterNewCampaign.worldState.ecosystem?.pulsoUserPosts).toEqual([]);
    expect(afterNewCampaign.activeInvestigation?.caseId).toBe(TUTORIAL_CASE_ID);
    expect(afterNewCampaign.tutorialStage).toBe('objective');
  });

  it('safely skips pre-gesture audio calls and unlocks cleanly on gesture', () => {
    expect(() => {
      soundEngine.playOpeningCue('workspace');
      soundEngine.playMonitorPowerOn();
      soundEngine.playClick();
      soundEngine.startAmbience();
    }).not.toThrow();

    soundEngine.unlockAudioContext();
    expect(soundEngine.isAudioUnlocked()).toBe(true);
    soundEngine.stopAmbience();
    soundEngine.stopOpeningAudio();
  });

  it('supports exporting and importing save payloads successfully', () => {
    useGameStore.getState().resetAllProgress();
    useGameStore.getState().updateSettings({ masterVolume: 0.75 });
    const raw = window.localStorage.getItem(SAVE_STORAGE_KEY);
    expect(raw).toBeTruthy();

    const success = useGameStore.getState().importSaveFile(raw!);
    expect(success).toBe(true);
    expect(useGameStore.getState().settings.masterVolume).toBe(0.75);

    const badSuccess = useGameStore.getState().importSaveFile('not-json');
    expect(badSuccess).toBe(false);
  });
});
