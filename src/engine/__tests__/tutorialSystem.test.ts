import { beforeEach, describe, expect, it } from 'vitest';
import {
  CAMPAIGN_CASES,
  getCaseById,
  TUTORIAL_CASE,
  TUTORIAL_CASE_ID,
} from '../../data/cases';
import { getUIText, localizeCase } from '../../i18n';
import { DEFAULT_PLAYER_PROFILE, migrateSavePayload } from '../../persistence/saveMigration';
import { useGameStore } from '../../store/useGameStore';
import { evaluateCaseNotebook } from '../notebookEngine';

const SPOILER_WORDS = [
  'golpe',
  'fraude',
  'fraudulento',
  'fraudulenta',
  'falso',
  'falsa',
  'legítimo',
  'legítima',
  'verdadeiro',
  'inconclusivo',
  'extorsão',
  'scam',
  'fraud',
  'fraudulent',
  'fake',
  'legitimate',
  'inconclusive',
  'extortion',
  'hoax',
];

describe('Interactive Tutorial System', () => {
  beforeEach(() => {
    useGameStore.getState().resetAllProgress();
  });

  it('keeps CAMPAIGN_CASES strictly at 12 while resolving TUTORIAL_CASE_ID via getCaseById', () => {
    expect(CAMPAIGN_CASES).toHaveLength(12);
    expect(CAMPAIGN_CASES.some((c) => c.id === TUTORIAL_CASE_ID)).toBe(false);
    const resolved = getCaseById(TUTORIAL_CASE_ID);
    expect(resolved?.id).toBe(TUTORIAL_CASE_ID);
    expect(resolved?.number).toBe(0);
  });

  it('validates TUTORIAL_CASE structure, safe .example domains, spoiler-free guidance, and pt-BR / en parity', () => {
    const evidenceIds = new Set(TUTORIAL_CASE.evidences.map((e) => e.id));
    const domainKeys = new Set(TUTORIAL_CASE.domainRecords.map((d) => d.domain.toLowerCase()));

    for (const domainRec of TUTORIAL_CASE.domainRecords) {
      expect(domainRec.domain.endsWith('.example')).toBe(true);
    }

    for (const obj of TUTORIAL_CASE.objectives ?? []) {
      if (obj.rule.type === 'evidence_inspected') {
        expect(evidenceIds.has(obj.rule.evidenceId)).toBe(true);
      }
      if (obj.rule.type === 'domain_checked') {
        expect(domainKeys.has(obj.rule.domain.toLowerCase())).toBe(true);
      }
    }

    for (const lang of ['pt-BR', 'en'] as const) {
      const localized = localizeCase(TUTORIAL_CASE, lang, DEFAULT_PLAYER_PROFILE.displayName);
      expect(localized.structuredBriefing?.situation.length).toBeGreaterThan(20);
      expect(localized.structuredBriefing?.goal.length).toBeGreaterThan(20);
      expect(localized.objectives?.length).toBeGreaterThanOrEqual(3);

      const textCorpus = [
        localized.structuredBriefing?.situation ?? '',
        localized.structuredBriefing?.context ?? '',
        localized.structuredBriefing?.goal ?? '',
        localized.structuredBriefing?.startingPoint ?? '',
        ...(localized.objectives ?? []).map((o) => `${o.title} ${o.description ?? ''}`),
      ]
        .join(' ')
        .toLowerCase();

      for (const word of SPOILER_WORDS) {
        expect(textCorpus).not.toMatch(new RegExp(`\\b${word}\\b`, 'i'));
      }

      const ui = getUIText(lang);
      expect(ui.tutorial.loopSteps).toHaveLength(5);
      expect(Object.keys(ui.tutorial.stages)).toEqual([
        'objective',
        'interact',
        'message',
        'inspect',
        'verify',
        'notebook',
        'decision',
        'feedback',
        'complete',
      ]);
    }
  });

  it('handles save migration cleanly for brand-new saves vs returning players with existing reports', () => {
    const fresh = migrateSavePayload(null);
    expect(fresh.hasCompletedTutorial).toBe(false);
    expect(fresh.tutorialSkipped).toBe(false);

    const legacyReturning = migrateSavePayload(
      JSON.stringify({
        version: 2,
        reports: {
          'case-01-oferta-imperdivel': {
            caseId: 'case-01-oferta-imperdivel',
            chosenVerdict: 'fraud',
            isCorrect: true,
            score: { total: 100, grade: 'S', verdictPoints: 50, reasoningPoints: 25, evidencePoints: 25, crossCheckBonus: 0, noisePenalty: 0 },
            completedAt: Date.now(),
          },
        },
        unlockedAchievements: [],
      })
    );
    expect(legacyReturning.hasCompletedTutorial).toBe(true);
    expect(legacyReturning.tutorialSkipped).toBe(false);

    const explicitPersisted = migrateSavePayload(
      JSON.stringify({
        version: 2,
        reports: {},
        unlockedAchievements: [],
        hasCompletedTutorial: true,
        tutorialSkipped: true,
      })
    );
    expect(explicitPersisted.hasCompletedTutorial).toBe(true);
    expect(explicitPersisted.tutorialSkipped).toBe(true);
  });

  it('auto-routes first-time campaign start to interactive tutorial and progresses cleanly through all interactive stages', () => {
    useGameStore.getState().startNewCampaign();
    let state = useGameStore.getState();

    expect(state.screen).toBe('WORKBENCH');
    expect(state.activeInvestigation?.caseId).toBe(TUTORIAL_CASE_ID);
    expect(state.tutorialStage).toBe('objective');

    // Inspecting the practice message advances to verification stage
    state.setTutorialStage('inspect');
    state.inspectEvidence('t0-ev-voucher-link', true);
    state = useGameStore.getState();
    expect(state.activeInvestigation?.discoveredEvidenceIds).toContain('t0-ev-voucher-link');
    expect(state.tutorialStage).toBe('verify');

    // Looking up the practice domain advances to notebook stage and completes objective
    state.runDomainLookup('cafe-premio-relampago.example');
    state = useGameStore.getState();
    expect(state.tutorialStage).toBe('notebook');
    const snap = evaluateCaseNotebook(
      TUTORIAL_CASE,
      state.activeInvestigation!,
      state.worldState,
      state.reports,
      'pt-BR'
    );
    expect(snap.primaryCompleted).toBe(2);

    // Opening decision modal advances stage to decision
    state.setDecisionModalOpen(true);
    state = useGameStore.getState();
    expect(state.tutorialStage).toBe('decision');

    // Wrong verdict gives non-punishing retry without storing campaign report
    const wrongResult = state.submitTutorialPracticeDecision({
      chosenVerdict: 'legitimate',
      chosenReasoningId: 'r-freebie',
      selectedEvidenceIds: ['t0-ev-voucher-link'],
    });
    expect(wrongResult).toBe(false);
    state = useGameStore.getState();
    expect(state.tutorialPracticeAttempt.status).toBe('retry');
    expect(state.tutorialPracticeAttempt.feedbackMessage).toBeTruthy();
    expect(Object.keys(state.reports)).toHaveLength(0);
    expect(state.tutorialStage).toBe('decision');

    // Weak synthesis also asks gently to retry
    const weakReasonResult = state.submitTutorialPracticeDecision({
      chosenVerdict: 'fraud',
      chosenReasoningId: 'r-guess',
      selectedEvidenceIds: ['t0-ev-voucher-link'],
    });
    expect(weakReasonResult).toBe(false);
    expect(useGameStore.getState().tutorialPracticeAttempt.status).toBe('retry');

    // Correct verdict + solid reasoning advances to feedback without writing into reports
    const passResult = state.submitTutorialPracticeDecision({
      chosenVerdict: 'fraud',
      chosenReasoningId: 'r-verified',
      selectedEvidenceIds: ['t0-ev-voucher-link'],
    });
    expect(passResult).toBe(true);
    state = useGameStore.getState();
    expect(state.tutorialPracticeAttempt.status).toBe('passed');
    expect(state.tutorialStage).toBe('feedback');
    expect(state.reports[TUTORIAL_CASE_ID]).toBeUndefined();

    // Completing tutorial transitions directly to Case 01
    state.completeTutorialAndStartCase01();
    state = useGameStore.getState();
    expect(state.hasCompletedTutorial).toBe(true);
    expect(state.tutorialSkipped).toBe(false);
    expect(state.activeInvestigation?.caseId).toBe(CAMPAIGN_CASES[0].id);
    expect(state.screen).toBe('WORKBENCH');
  });

  it('supports skipTutorial and replaying tutorial without wiping existing campaign reports', () => {
    // Returning player finishes Case 01 directly
    useGameStore.getState().startCase(CAMPAIGN_CASES[0].id, true);
    useGameStore.getState().submitDecision({
      chosenVerdict: CAMPAIGN_CASES[0].verdictOptions[0].category,
      chosenReasoningId: CAMPAIGN_CASES[0].reasoningOptions[0].id,
      selectedEvidenceIds: ['c1-ev-url-outlet'],
    });
    expect(useGameStore.getState().reports[CAMPAIGN_CASES[0].id]).toBeDefined();
    expect(useGameStore.getState().hasCompletedTutorial).toBe(true);

    // Replay tutorial from menu/hub/settings preserves completed case reports
    useGameStore.getState().startTutorial(true);
    let state = useGameStore.getState();
    expect(state.activeInvestigation?.caseId).toBe(TUTORIAL_CASE_ID);
    expect(state.reports[CAMPAIGN_CASES[0].id]).toBeDefined();

    // Fresh player using skipTutorial marks flags and enters Case 01 cleanly
    useGameStore.getState().resetAllProgress();
    useGameStore.getState().startTutorial(true);
    useGameStore.getState().skipTutorial();
    state = useGameStore.getState();
    expect(state.hasCompletedTutorial).toBe(true);
    expect(state.tutorialSkipped).toBe(true);
    expect(state.activeInvestigation?.caseId).toBe(CAMPAIGN_CASES[0].id);
  });
});
