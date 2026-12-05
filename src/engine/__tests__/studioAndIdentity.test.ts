import { describe, expect, it } from 'vitest';
import { CAMPAIGN_CASES } from '../../data/cases';
import {
  getLocalizedPersonalChats,
  getLocalizedPersonalEmails,
  getLocalizedPersonalSocial,
  getLocalizedVideos,
  getLocalizedWorldBookmarks,
  getLocalizedWorldEvents,
  getLocalizedWorldFiles,
  getLocalizedWorldRecords,
  getLocalizedWorldSearch,
  getLocalizedWorldWebPages,
  localizeCase,
} from '../../i18n';
import { migrateSavePayload } from '../../persistence/saveMigration';
import { useGameStore } from '../../store/useGameStore';

describe('Abertura Original (OPENING), Coach Marks e Migração', () => {
  it('define hasSeenOpening como false e coachMarksEnabled como true por padrão e preserva estado salvo', () => {
    const fresh = migrateSavePayload(null);
    expect(fresh.hasSeenOpening).toBe(false);
    expect(fresh.settings.coachMarksEnabled).toBe(true);
    expect(fresh.completedCoachMarks).toEqual([]);
    expect(fresh.playerProfile.displayName).toBe('Alex Menezes');
    expect(fresh.playerProfile.handle).toBe('@alex.m');

    const seenPayload = JSON.stringify({
      version: 2,
      hasSeenOpening: true,
      completedCoachMarks: ['c1-step-message'],
      reports: {
        'case-01-oferta-imperdivel': {
          caseId: 'case-01-oferta-imperdivel',
          chosenVerdict: 'scam',
          chosenReasoningId: 'r1',
          selectedEvidenceIds: ['ev1'],
          usedTools: ['domain'],
          discoveredCrossChecks: [],
          isCorrect: true,
          score: {
            verdictAccuracy: 50,
            evidenceQuality: 30,
            verificationDiscipline: 10,
            synthesisQuality: 10,
            total: 100,
            grade: 'S',
          },
          completedAt: '2026-11-27T10:00:00.000Z',
        },
      },
      unlockedAchievements: ['first-case'],
      settings: {
        language: 'en',
        reducedMotion: true,
        coachMarksEnabled: false,
      },
      playerProfile: {
        displayName: 'Marina Silva',
        handle: '@marinasilva',
        bio: 'Investigadora independente',
        hasCompletedOnboarding: true,
        isDefaultIdentity: false,
      },
    });

    const restored = migrateSavePayload(seenPayload);
    expect(restored.hasSeenOpening).toBe(true);
    expect(restored.completedCoachMarks).toEqual(['c1-step-message']);
    expect(restored.settings.coachMarksEnabled).toBe(false);
    expect(Object.keys(restored.reports)).toEqual(['case-01-oferta-imperdivel']);
    expect(restored.unlockedAchievements).toEqual(['first-case']);
    expect(restored.settings.language).toBe('en');
    expect(restored.settings.reducedMotion).toBe(true);
    expect(restored.playerProfile.displayName).toBe('Marina Silva');
    expect(restored.playerProfile.handle).toBe('@marinasilva');
  });

  it('inicia em OPENING, transiciona para TITLE e permite replay ou reset de dicas sem apagar perfil', () => {
    const initial = useGameStore.getState();
    expect(initial.screen).toBe('OPENING');

    useGameStore.setState({
      playerProfile: {
        ...initial.playerProfile,
        displayName: 'Marina Silva',
        handle: '@marinasilva',
        hasCompletedOnboarding: true,
        isDefaultIdentity: false,
      },
    });

    useGameStore.getState().finishOpening();
    const afterOpening = useGameStore.getState();
    expect(afterOpening.screen).toBe('TITLE');
    expect(afterOpening.hasSeenOpening).toBe(true);
    expect(afterOpening.playerProfile.displayName).toBe('Marina Silva');

    useGameStore.getState().completeCoachMark('c1-step-message');
    expect(useGameStore.getState().completedCoachMarks).toContain('c1-step-message');
    useGameStore.getState().resetCoachMarks();
    expect(useGameStore.getState().completedCoachMarks).toEqual([]);

    useGameStore.getState().replayOpening();
    const onReplay = useGameStore.getState();
    expect(onReplay.screen).toBe('OPENING');
    expect(onReplay.playerProfile.handle).toBe('@marinasilva');
  });

  it('sanitiza e limita configurações de áudio, vídeo, acessibilidade, legendas e jogabilidade e retoma sessão salva', () => {
    const fresh = migrateSavePayload(null);
    expect(fresh.settings.masterVolume).toBe(0.85);
    expect(fresh.settings.musicVolume).toBe(0.55);
    expect(fresh.settings.uiScale).toBe(1);
    expect(fresh.settings.brightness).toBe(1);
    expect(fresh.settings.textScale).toBe(1);
    expect(fresh.settings.readabilityMode).toBe(false);
    expect(fresh.settings.subtitlesEnabled).toBe(true);
    expect(fresh.settings.subtitleSize).toBe('medium');
    expect(fresh.settings.subtitleHighContrast).toBe(false);
    expect(fresh.settings.hintsEnabled).toBe(true);
    expect(fresh.settings.confirmDecisions).toBe(true);
    expect(fresh.lastCaseId).toBeNull();
    expect(fresh.lastSessionMode).toBeNull();

    const clamped = migrateSavePayload(
      JSON.stringify({
        version: 2,
        lastCaseId: 'case-02-boleto-falso',
        lastSessionMode: 'campaign',
        settings: {
          masterVolume: 5,
          musicVolume: -1,
          uiScale: 2.5,
          brightness: 0.2,
          textScale: 0.5,
          readabilityMode: true,
          subtitlesEnabled: false,
          subtitleSize: 'large',
          subtitleHighContrast: true,
          hintsEnabled: false,
          confirmDecisions: false,
        },
      })
    );

    expect(clamped.settings.masterVolume).toBe(1);
    expect(clamped.settings.musicVolume).toBe(0);
    expect(clamped.settings.uiScale).toBe(1.15);
    expect(clamped.settings.brightness).toBe(0.8);
    expect(clamped.settings.textScale).toBe(0.95);
    expect(clamped.settings.readabilityMode).toBe(true);
    expect(clamped.settings.subtitlesEnabled).toBe(false);
    expect(clamped.settings.subtitleSize).toBe('large');
    expect(clamped.settings.subtitleHighContrast).toBe(true);
    expect(clamped.settings.hintsEnabled).toBe(false);
    expect(clamped.settings.confirmDecisions).toBe(false);
    expect(clamped.lastCaseId).toBe('case-02-boleto-falso');
    expect(clamped.lastSessionMode).toBe('campaign');

    // Resume saved free-roam session
    useGameStore.setState({
      screen: 'TITLE',
      lastSessionMode: 'freeroam',
      lastCaseId: null,
      activeInvestigation: null,
    });
    useGameStore.getState().resumeSavedSession();
    expect(useGameStore.getState().screen).toBe('BOOT');
    expect(useGameStore.getState().pendingBootTarget).toBe('freeroam');

    // Resume saved campaign session
    useGameStore.setState({
      screen: 'TITLE',
      lastSessionMode: 'campaign',
      lastCaseId: 'case-01-oferta-imperdivel',
      activeInvestigation: null,
    });
    useGameStore.getState().resumeSavedSession();
    expect(useGameStore.getState().screen).toBe('BOOT');
    expect(useGameStore.getState().pendingBootTarget).toBe('campaign');
    expect(useGameStore.getState().pendingBootCaseId).toBe('case-01-oferta-imperdivel');
  });
});

describe('Identidade Única do Protagonista em Casos e Mundo Simulado', () => {
  const customName = 'Marina Silva';
  const customHandle = '@marinasilva';
  const customBio = 'Investigadora digital independente.';
  const legacyRegex = /\bRafael(?:\s+Costa)?\b|Santa\s+Ifig[êe]nia/i;

  it('remove referências legadas e aplica o nome do jogador em todos os 12 casos (pt-BR e en)', () => {
    expect(CAMPAIGN_CASES).toHaveLength(12);

    for (const baseCase of CAMPAIGN_CASES) {
      for (const lang of ['pt-BR', 'en'] as const) {
        const localized = localizeCase(baseCase, lang, customName);

        const narrativeStrings: string[] = [
          localized.title,
          localized.subtitle,
          localized.briefing,
          localized.protagonistNote,
          localized.callerQuote,
          localized.aftermath.correctNarrative,
          localized.aftermath.incorrectNarrative,
          ...localized.characters.map((c) => `${c.name} ${c.role} ${c.personality}`),
          ...(localized.messagesData?.flatMap((t) => [
            t.contactName,
            t.contactSubtitle,
            ...t.messages.map((m) => `${m.sender} ${m.text}`),
          ]) ?? []),
          ...(localized.emailData?.flatMap((e) => [
            e.fromName,
            e.subject,
            e.preview,
            ...e.paragraphs,
          ]) ?? []),
        ];

        for (const text of narrativeStrings) {
          expect(text).not.toContain('{player}');
          expect(legacyRegex.test(text)).toBe(false);
        }

        if (baseCase.id === 'case-09-perfil-clonado') {
          const protagonistChar = localized.characters.find((c) => c.id === 'rafael-costa');
          expect(protagonistChar?.name).toBe(customName);
        }
      }
    }
  });

  it('mantém mundo livre, chats pessoais, e-mails e perfis sociais livres de identidade legada', () => {
    for (const lang of ['pt-BR', 'en'] as const) {
      const chats = getLocalizedPersonalChats(lang, customName, customHandle);
      const emails = getLocalizedPersonalEmails(lang, customName, customHandle);
      const socials = getLocalizedPersonalSocial(lang, customName, customHandle, customBio);
      const pages = getLocalizedWorldWebPages(lang);
      const files = getLocalizedWorldFiles(lang);
      const records = getLocalizedWorldRecords(lang);
      const search = getLocalizedWorldSearch(lang);
      const bookmarks = getLocalizedWorldBookmarks(lang);
      const videos = getLocalizedVideos(lang);
      const events = getLocalizedWorldEvents(lang);

      const allText = [
        ...chats.flatMap((c) => [c.contactName, c.contactSubtitle, ...c.messages.map((m) => m.text)]),
        ...emails.flatMap((e) => [e.fromName, e.subject, e.preview, ...e.paragraphs]),
        ...socials.flatMap((s) => [s.displayName, s.handle, s.bio, ...s.posts.map((p) => p.caption)]),
        ...pages.flatMap((p) => [p.title, p.siteName, p.heroTitle, p.heroSubtitle]),
        ...files.flatMap((f) => [f.filename, f.preview, f.content]),
        ...records.flatMap((r) => [r.title, r.subtitle, r.statusLabel, ...r.details]),
        ...search.flatMap((s) => [s.title, s.snippet]),
        ...bookmarks.map((b) => b.label),
        ...videos.flatMap((v) => [v.title, v.channelName, v.description]),
        ...events.flatMap((e) => [e.notificationTitle, e.notificationSummary]),
      ].join('\n');

      expect(allText).not.toContain('{player}');
      expect(legacyRegex.test(allText)).toBe(false);
      expect(socials.some((s) => s.displayName === customName && s.handle === customHandle)).toBe(
        true
      );
    }
  });
});
