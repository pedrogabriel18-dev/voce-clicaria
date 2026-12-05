import { beforeEach, describe, expect, it } from 'vitest';
import { evaluateUnlockedAchievements } from '../../data/achievements';
import { getCaseById } from '../../data/cases';
import { getEcosystemData } from '../../data/world/ecosystemData';
import {
  buildProtagonistVideoDefinition,
  getAvailablePulsoDrafts,
  getAvailableVideoTopics,
} from '../../data/world/protagonistContent';
import { evaluateDecision } from '../caseEngine';
import { derivePhoneTasks } from '../phoneTasks';
import {
  calculateProtagonistMetrics,
  recordCaseCompletionReactiveEvents,
  syncReactiveStateWithReports,
} from '../reactiveWorldEngine';
import {
  createInitialWorldState,
  DEFAULT_PHONE_STATE,
  DEFAULT_PLAYER_PROFILE,
  migrateSavePayload,
} from '../../persistence/saveMigration';
import { useGameStore } from '../../store/useGameStore';
import type { CompletedCaseReport } from '../../types/game';

function makeReport(caseId: string, correct: boolean): CompletedCaseReport {
  const c = getCaseById(caseId)!;
  const wrongVerdict = c.expectedVerdict === 'fraud' ? 'legitimate' : 'fraud';
  const reasoning = c.reasoningOptions.find((r) => (correct ? r.isBestSynthesis : !r.isBestSynthesis))!;
  const relevantIds = c.evidences
    .filter((e) => e.relevance === 'critical' || e.relevance === 'supporting')
    .map((e) => e.id);

  return evaluateDecision({
    caseDef: c,
    chosenVerdict: correct ? c.expectedVerdict : wrongVerdict,
    chosenReasoningId: reasoning.id,
    selectedEvidenceIds: correct ? relevantIds.slice(0, 3) : [],
    discoveredEvidenceIds: correct ? relevantIds : [],
    registeredEvidenceIds: correct ? relevantIds.slice(0, 3) : [],
    usedTools: correct ? ['domain', 'identity'] : [],
    discoveredCrossChecks: [],
    matchedDomainQueries: correct ? c.domainRecords.map((d) => d.domain) : [],
    matchedIdentityQueries: correct ? c.identityRecords.map((i) => i.normalizedKey) : [],
  });
}

describe('Phase 3C Reactive World, Protagonist Identity & Content Creation', () => {
  beforeEach(() => {
    useGameStore.setState((state) => ({
      ...state,
      screen: 'FREE_ROAM',
      reports: {},
      unlockedAchievements: [],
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

  it('keeps initial world free of case aftermath spoilers when no cases are solved', () => {
    for (const lang of ['pt-BR', 'en'] as const) {
      const bundle = getEcosystemData(lang, DEFAULT_PLAYER_PROFILE, [], {});
      expect(bundle.newsArticles.some((a) => a.id.startsWith('na-react-'))).toBe(false);
      expect(bundle.newsArticles.some((a) => a.id === 'na-aftermath-flash')).toBe(false);
      expect(bundle.forumThreads.some((t) => t.id.startsWith('ft-react-'))).toBe(false);
      expect(getAvailablePulsoDrafts(lang, {}, DEFAULT_PLAYER_PROFILE.displayName)).toHaveLength(0);
      expect(getAvailableVideoTopics(lang, {})).toHaveLength(0);
    }
  });

  it('records outcome-accurate reactive events without falsifying wrong rulings or duplicating notifications', () => {
    const baseWorld = createInitialWorldState();
    const case01Wrong = makeReport('case-01-oferta-imperdivel', false);
    const case01Def = getCaseById('case-01-oferta-imperdivel')!;

    const wrongRes = recordCaseCompletionReactiveEvents({
      worldState: baseWorld,
      caseId: case01Def.id,
      report: case01Wrong,
      expectedVerdict: case01Def.expectedVerdict,
      isEn: false,
    });

    expect(wrongRes.notificationToPush).not.toBeNull();
    expect(wrongRes.nextWorldState.triggeredEventIds).not.toContain('evt-news-liquidacao-alerta');
    expect(wrongRes.nextWorldState.triggeredEventIds).not.toContain('evt-social-dica-pix');
    expect(wrongRes.nextWorldState.ecosystem?.reactiveEvents?.length).toBe(1);
    expect(wrongRes.nextWorldState.ecosystem?.reactiveEvents?.[0]?.caseOutcome?.isCorrect).toBe(
      false
    );

    const wrongEcosystem = getEcosystemData(
      'pt-BR',
      DEFAULT_PLAYER_PROFILE,
      wrongRes.nextWorldState.triggeredEventIds,
      { [case01Def.id]: case01Wrong },
      wrongRes.nextWorldState.ecosystem
    );
    expect(wrongEcosystem.newsArticles.some((a) => a.id === 'na-aftermath-flash')).toBe(false);
    expect(wrongEcosystem.forumThreads.some((t) => t.id === 'ft-react-case01-wrong')).toBe(true);

    // Calling again with identical verdict does NOT duplicate event or notification history
    const dupRes = recordCaseCompletionReactiveEvents({
      worldState: wrongRes.nextWorldState,
      caseId: case01Def.id,
      report: case01Wrong,
      expectedVerdict: case01Def.expectedVerdict,
      isEn: false,
    });
    expect(dupRes.notificationToPush).toBeNull();
    expect(dupRes.nextWorldState.notificationHistory.length).toBe(1);
    expect(dupRes.nextWorldState.ecosystem?.reactiveEvents?.length).toBe(1);

    // Replaying Case 01 with accurate verdict replaces the stale case_completed event
    const case01Right = makeReport('case-01-oferta-imperdivel', true);
    const rightRes = recordCaseCompletionReactiveEvents({
      worldState: dupRes.nextWorldState,
      caseId: case01Def.id,
      report: case01Right,
      expectedVerdict: case01Def.expectedVerdict,
      isEn: true,
    });
    expect(rightRes.nextWorldState.triggeredEventIds).toContain('evt-news-liquidacao-alerta');
    const case01Events = (rightRes.nextWorldState.ecosystem?.reactiveEvents ?? []).filter(
      (e) => e.caseId === case01Def.id && e.triggerType === 'case_completed'
    );
    expect(case01Events).toHaveLength(1);
    expect(case01Events[0]?.caseOutcome?.isCorrect).toBe(true);

    const rightEcosystem = getEcosystemData(
      'en',
      DEFAULT_PLAYER_PROFILE,
      rightRes.nextWorldState.triggeredEventIds,
      { [case01Def.id]: case01Right },
      rightRes.nextWorldState.ecosystem
    );
    expect(rightEcosystem.newsArticles.some((a) => a.id === 'na-react-case01-correct')).toBe(true);
    expect(rightEcosystem.newsArticles.some((a) => a.id === 'na-aftermath-flash')).toBe(false);
    expect(rightEcosystem.forumThreads.some((t) => t.id === 'ft-react-case01-wrong')).toBe(false);
  });

  it('supports bilingual prepared Pulso drafts with tones, authored replies, forum ripple, and duplicate guard', () => {
    const r01 = makeReport('case-01-oferta-imperdivel', true);
    const r05 = makeReport('case-05-compra-confirmada', true);
    useGameStore.setState((s) => ({
      ...s,
      reports: {
        'case-01-oferta-imperdivel': r01,
        'case-05-compra-confirmada': r05,
      },
    }));

    const store = useGameStore.getState();
    const beforeMetrics = calculateProtagonistMetrics(
      store.reports,
      store.worldState.ecosystem!
    );

    const draftsPt = getAvailablePulsoDrafts('pt-BR', store.reports, DEFAULT_PLAYER_PROFILE.displayName);
    const draftsEn = getAvailablePulsoDrafts('en', store.reports, DEFAULT_PLAYER_PROFILE.displayName);
    expect(draftsPt.some((d) => d.id === 'draft-case01-flash')).toBe(true);
    expect(draftsEn.some((d) => d.id === 'draft-case05-honest-shop')).toBe(true);

    const published = store.publishPredefinedPulsoDraft('draft-case01-flash', 'informative');
    expect(published).not.toBeNull();
    expect(published?.replies.length).toBeGreaterThan(0);

    // Duplicate guard prevents re-publishing the same draft
    const duplicate = useGameStore.getState().publishPredefinedPulsoDraft('draft-case01-flash', 'cautious');
    expect(duplicate).toBeNull();

    const afterState = useGameStore.getState();
    const eco = afterState.worldState.ecosystem!;
    expect(eco.publishedPulsoDrafts?.['draft-case01-flash']?.tone).toBe('informative');
    expect(afterState.unlockedAchievements).toContain('public-voice');

    const afterMetrics = calculateProtagonistMetrics(afterState.reports, eco);
    expect(afterMetrics.followersCount).toBeGreaterThan(beforeMetrics.followersCount);

    // Informative Case 01 Pulso briefing creates a cross-referenced forum thread
    const bundle = getEcosystemData(
      'pt-BR',
      afterState.playerProfile,
      afterState.worldState.triggeredEventIds,
      afterState.reports,
      eco
    );
    expect(bundle.forumThreads.some((t) => t.id === 'ft-react-case01-pulso')).toBe(true);
  });

  it('supports optional TelaFio channel creation, editing, case-unlocked video publishing, and press reaction', () => {
    const r01 = makeReport('case-01-oferta-imperdivel', true);
    const r10 = makeReport('case-10-o-recorte-viral', true);
    useGameStore.setState((s) => ({
      ...s,
      reports: {
        'case-01-oferta-imperdivel': r01,
        'case-10-o-recorte-viral': r10,
      },
    }));

    const store = useGameStore.getState();
    const topics = getAvailableVideoTopics('pt-BR', store.reports);
    expect(topics.map((t) => t.id)).toContain('topic-case01-vitrines');
    expect(topics.map((t) => t.id)).toContain('topic-case10-recorte');
    expect(topics.map((t) => t.id)).not.toContain('topic-case08-garantia');

    // Publishing without a channel returns null safely
    expect(store.publishTelafioVideo('topic-case01-vitrines')).toBeNull();

    store.createTelafioChannel({
      channelName: 'Bancada do Alex',
      description: 'Análises práticas de segurança e verificação.',
      bannerId: 'phosphor_grid',
    });
    store.updateTelafioChannel({ bannerId: 'slate_signal' });

    const createdChannel = useGameStore.getState().worldState.ecosystem?.telafioChannel;
    expect(createdChannel?.channelName).toBe('Bancada do Alex');
    expect(createdChannel?.bannerId).toBe('slate_signal');

    const video = useGameStore.getState().publishTelafioVideo('topic-case01-vitrines');
    expect(video).not.toBeNull();
    expect(video?.scenes.length).toBe(3);
    expect(video?.comments.length).toBeGreaterThan(0);

    // Rebuilding VideoDefinition yields identical deterministic metadata & URL compliance
    const builtAgain = buildProtagonistVideoDefinition(
      topics.find((t) => t.id === 'topic-case01-vitrines')!,
      useGameStore.getState().worldState.ecosystem!.telafioChannel!,
      'pt-BR',
      DEFAULT_PLAYER_PROFILE
    );
    expect(builtAgain.title).toBe(video?.title);

    const stateAfterPublish = useGameStore.getState();
    expect(stateAfterPublish.unlockedAchievements).toContain('studio-on-air');

    // Publishing triggers reactive Folha da Rede coverage & Pulso cross-link
    const bundle = getEcosystemData(
      'en',
      stateAfterPublish.playerProfile,
      stateAfterPublish.worldState.triggeredEventIds,
      stateAfterPublish.reports,
      stateAfterPublish.worldState.ecosystem
    );
    expect(bundle.newsArticles.some((a) => a.id === 'na-react-video-channel')).toBe(true);
    for (const art of bundle.newsArticles) {
      for (const link of art.relatedLinks ?? []) {
        expect(link.url.startsWith('https://')).toBe(true);
        expect(new URL(link.url).hostname.endsWith('.example')).toBe(true);
      }
    }

    // Reading reactive article unlocks civic-ripple achievement
    stateAfterPublish.markNewsArticleRead('na-react-video-channel');
    expect(useGameStore.getState().unlockedAchievements).toContain('civic-ripple');
  });

  it('tracks optional Free Roam tasks and preserves legacy saves safely through migration and backfill', () => {
    const r02 = makeReport('case-02-entrega-pendente', true);
    const tasksBefore = derivePhoneTasks({
      lang: 'en',
      reports: {},
      worldState: createInitialWorldState(),
      phoneState: DEFAULT_PHONE_STATE,
      playerProfile: DEFAULT_PLAYER_PROFILE,
    });
    expect(tasksBefore.some((t) => t.id === 'fr-publish-pulso-briefing')).toBe(false);

    const synced = syncReactiveStateWithReports(createInitialWorldState(), {
      'case-02-entrega-pendente': r02,
    });
    expect(synced.ecosystem?.reactiveEvents?.some((e) => e.caseId === 'case-02-entrega-pendente')).toBe(
      true
    );
    expect(synced.triggeredEventIds).toContain('evt-chat-cleide-agradecimento');

    const tasksAfter = derivePhoneTasks({
      lang: 'en',
      reports: { 'case-02-entrega-pendente': r02 },
      worldState: synced,
      phoneState: DEFAULT_PHONE_STATE,
      playerProfile: DEFAULT_PLAYER_PROFILE,
    });
    expect(tasksAfter.some((t) => t.id === 'fr-publish-pulso-briefing' && t.optional)).toBe(true);
    expect(tasksAfter.some((t) => t.id === 'fr-setup-telafio-channel' && t.optional)).toBe(true);

    // Legacy v1 save migration initializes Phase 3C structures cleanly
    const migrated = migrateSavePayload(
      JSON.stringify({
        reports: { 'case-02-entrega-pendente': r02 },
        worldState: { activePlaytimeSec: 120 },
      })
    );
    expect(migrated.worldState.ecosystem?.publishedPulsoDrafts).toEqual({});
    expect(migrated.worldState.ecosystem?.telafioChannel).toBeNull();
    expect(migrated.worldState.ecosystem?.publishedVideos).toEqual({});

    // Evaluate achievements cleanly handles optional 3rd parameter omitted
    const achWithoutWorld = evaluateUnlockedAchievements({ 'case-02-entrega-pendente': r02 }, []);
    expect(achWithoutWorld).toContain('first-case');
    expect(achWithoutWorld).not.toContain('public-voice');
  });
});
