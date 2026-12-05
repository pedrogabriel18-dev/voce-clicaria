import { beforeEach, describe, expect, it } from 'vitest';
import { CAMPAIGN_CASES } from '../../data/cases';
import { localizeCase } from '../../i18n';
import {
  createInitialWorldState,
  DEFAULT_PLAYER_PROFILE,
  migrateSavePayload,
} from '../../persistence/saveMigration';
import { useGameStore } from '../../store/useGameStore';
import { evaluateCaseNotebook } from '../notebookEngine';
import { derivePhoneTasks } from '../phoneTasks';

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

describe('Investigation Notebook System', () => {
  beforeEach(() => {
    useGameStore.getState().resetAllProgress();
  });

  it('defines structuredBriefing and actionable objectives for all 12 cases in pt-BR and en without verdict spoilers', () => {
    expect(CAMPAIGN_CASES).toHaveLength(12);

    for (const rawCase of CAMPAIGN_CASES) {
      for (const lang of ['pt-BR', 'en'] as const) {
        const c = localizeCase(rawCase, lang, DEFAULT_PLAYER_PROFILE.displayName);
        expect(c.structuredBriefing).toBeDefined();
        expect(c.structuredBriefing?.situation.trim().length).toBeGreaterThan(20);
        expect(c.structuredBriefing?.context.trim().length).toBeGreaterThan(20);
        expect(c.structuredBriefing?.goal.trim().length).toBeGreaterThan(20);
        expect(c.structuredBriefing?.startingPoint.trim().length).toBeGreaterThan(15);

        expect(c.objectives).toBeDefined();
        expect((c.objectives ?? []).filter((o) => !o.optional).length).toBeGreaterThanOrEqual(3);

        const textCorpus = [
          c.structuredBriefing?.situation ?? '',
          c.structuredBriefing?.context ?? '',
          c.structuredBriefing?.goal ?? '',
          c.structuredBriefing?.startingPoint ?? '',
          ...(c.objectives ?? []).map((o) => `${o.title} ${o.description ?? ''}`),
        ]
          .join(' ')
          .toLowerCase();

        for (const word of SPOILER_WORDS) {
          expect(textCorpus).not.toMatch(new RegExp(`\\b${word}\\b`, 'i'));
        }
      }
    }
  });

  it('references only valid evidence, domains, identity queries, files, videos, and phone targets on every case', () => {
    for (const c of CAMPAIGN_CASES) {
      const evidenceIds = new Set(c.evidences.map((e) => e.id));
      const domainKeys = new Set(c.domainRecords.map((d) => d.domain.toLowerCase()));
      const identityKeys = new Set(
        c.identityRecords.map((r) => r.query.toLowerCase().replace(/[^a-z0-9@._-]/g, ''))
      );
      const fileIds = new Set((c.filesData ?? []).map((f) => f.id));
      const videoIds = new Set((c.videosData ?? []).map((v) => v.id));
      const phoneNotifIds = new Set((c.phoneNotificationsData ?? []).map((n) => n.id));
      const characterIds = new Set(c.characters.map((ch) => ch.id));
      const threadReplyMap = new Map(
        (c.messagesData ?? []).map((m) => [m.id, new Set((m.replyChoices ?? []).map((r) => r.id))])
      );

      for (const obj of c.objectives ?? []) {
        switch (obj.rule.type) {
          case 'evidence_inspected':
            expect(evidenceIds.has(obj.rule.evidenceId)).toBe(true);
            break;
          case 'domain_checked':
            expect(domainKeys.has(obj.rule.domain.toLowerCase())).toBe(true);
            break;
          case 'identity_checked': {
            const norm = obj.rule.query.toLowerCase().replace(/[^a-z0-9@._-]/g, '');
            expect(identityKeys.has(norm)).toBe(true);
            break;
          }
          case 'file_read':
            expect(fileIds.has(obj.rule.fileId)).toBe(true);
            break;
          case 'video_watched':
            expect(videoIds.has(obj.rule.videoId)).toBe(true);
            break;
          case 'phone_notification_inspected':
            expect(phoneNotifIds.has(obj.rule.notificationId)).toBe(true);
            break;
          case 'phone_contact_inspected':
            expect(characterIds.has(obj.rule.contactId)).toBe(true);
            break;
          case 'phone_reply_sent':
            if (obj.rule.optionId) {
              expect(threadReplyMap.get(obj.rule.threadId)?.has(obj.rule.optionId)).toBe(true);
            } else {
              expect(threadReplyMap.has(obj.rule.threadId)).toBe(true);
            }
            break;
          default:
            break;
        }
      }
    }
  });

  it('tracks real investigation progress even when the notebook window is closed and never counts merely opening an app', () => {
    const firstCase = CAMPAIGN_CASES[0];
    useGameStore.getState().startCase(firstCase.id, true);
    useGameStore.getState().closeWindow('notebook');
    useGameStore.getState().switchApp('browser');
    useGameStore.getState().switchApp('email');

    let state = useGameStore.getState();
    let snapshot = evaluateCaseNotebook(
      firstCase,
      state.activeInvestigation!,
      state.worldState,
      state.reports,
      'pt-BR',
      state.playerProfile.displayName
    );
    expect(snapshot.totalCompleted).toBe(0);

    // Real action 1: look up domain in Tools
    useGameStore.getState().runDomainLookup('aura-outlet-relampago.example');
    // Real action 2: inspect Pix evidence
    useGameStore.getState().inspectEvidence('c1-ev-pix-divergente');

    state = useGameStore.getState();
    snapshot = evaluateCaseNotebook(
      firstCase,
      state.activeInvestigation!,
      state.worldState,
      state.reports,
      'pt-BR',
      state.playerProfile.displayName
    );

    expect(snapshot.objectives.find((o) => o.id === 'c1-obj-url')?.status).toBe('completed');
    expect(snapshot.objectives.find((o) => o.id === 'c1-obj-pix')?.status).toBe('completed');
    expect(snapshot.primaryCompleted).toBe(2);

    // Notifications fire once per newly completed objective without duplicating on repeated inspection
    expect(state.activeInvestigation?.notifiedObjectiveIds).toContain('c1-obj-url');
    expect(state.activeInvestigation?.notifiedObjectiveIds).toContain('c1-obj-pix');
    const urlObjTitle = snapshot.objectives.find((o) => o.id === 'c1-obj-url')?.title;
    const objAlertsBefore = state.notifications.filter((n) => n.message === urlObjTitle);
    expect(objAlertsBefore).toHaveLength(1);

    useGameStore.getState().runDomainLookup('aura-outlet-relampago.example');
    const objAlertsAfter = useGameStore
      .getState()
      .notifications.filter((n) => n.message === urlObjTitle);
    expect(objAlertsAfter).toHaveLength(1);
  });

  it('tracks file_read (case 11) and video_watched (case 10) objectives dynamically', () => {
    useGameStore.getState().startCase('case-11-versoes-cruzadas', true);
    useGameStore.getState().markFileRead('c11-file-contrato');
    let state = useGameStore.getState();
    const c11 = CAMPAIGN_CASES.find((c) => c.id === 'case-11-versoes-cruzadas')!;
    let snap = evaluateCaseNotebook(c11, state.activeInvestigation!, state.worldState, state.reports, 'pt-BR');
    expect(snap.objectives.find((o) => o.id === 'c11-obj-contrato')?.status).toBe('completed');

    useGameStore.getState().startCase('case-10-o-recorte-viral', true);
    useGameStore.getState().markVideoWatched('vid-case10-audiencia-publica');
    state = useGameStore.getState();
    const c10 = CAMPAIGN_CASES.find((c) => c.id === 'case-10-o-recorte-viral')!;
    snap = evaluateCaseNotebook(c10, state.activeInvestigation!, state.worldState, state.reports, 'pt-BR');
    expect(snap.objectives.find((o) => o.id === 'c10-obj-video-integral')?.status).toBe('completed');
  });

  it('keeps personal notes separated per case and preserves them across save migration', () => {
    const store = useGameStore.getState();
    store.setCaseNotebookNote('case-01-oferta-imperdivel', 'Domínio novo de 2 dias');
    store.setCaseNotebookNote('case-05-compra-confirmada', 'SPF e DKIM PASS');

    expect(useGameStore.getState().caseNotebookNotes['case-01-oferta-imperdivel']).toBe(
      'Domínio novo de 2 dias'
    );
    expect(useGameStore.getState().caseNotebookNotes['case-05-compra-confirmada']).toBe(
      'SPF e DKIM PASS'
    );

    const migrated = migrateSavePayload(
      JSON.stringify({
        version: 2,
        reports: {},
        unlockedAchievements: [],
        caseNotebookNotes: {
          'case-01-oferta-imperdivel': 'Nota persistida',
        },
      })
    );
    expect(migrated.caseNotebookNotes).toEqual({
      'case-01-oferta-imperdivel': 'Nota persistida',
    });
  });

  it('maintains 1:1 synchronization between Notebook objectives and Phone TasksApp without blocking verdicts', () => {
    const firstCase = CAMPAIGN_CASES[0];
    useGameStore.getState().startCase(firstCase.id, true);
    const state = useGameStore.getState();

    const snap = evaluateCaseNotebook(
      firstCase,
      state.activeInvestigation!,
      state.worldState,
      state.reports,
      'en',
      state.playerProfile.displayName
    );
    const phoneTasks = derivePhoneTasks({
      lang: 'en',
      reports: state.reports,
      worldState: state.worldState,
      phoneState: state.phoneState,
      playerProfile: state.playerProfile,
      activeInvestigation: state.activeInvestigation,
      caseDef: firstCase,
    });

    expect(phoneTasks.map((t) => t.id)).toEqual(snap.objectives.map((o) => o.id));

    // Submitting verdict with 0 completed objectives must NOT be blocked
    useGameStore.getState().submitDecision({
      chosenVerdict: firstCase.verdictOptions[0].category,
      chosenReasoningId: firstCase.reasoningOptions[0].id,
      selectedEvidenceIds: [],
    });
    expect(useGameStore.getState().reports[firstCase.id]).toBeDefined();
    expect(useGameStore.getState().screen).toBe('REPORT');
  });
});
