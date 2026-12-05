import { beforeEach, describe, expect, it } from 'vitest';
import { CAMPAIGN_CASES } from '../../data/cases';
import { localizeCase } from '../../i18n';
import { DEFAULT_PLAYER_PROFILE } from '../../persistence/saveMigration';
import { useGameStore } from '../../store/useGameStore';
import { evaluateCaseNotebook } from '../notebookEngine';
import { derivePhoneContacts } from '../phoneContacts';
import { derivePhoneTasks } from '../phoneTasks';

describe('Phone-Based Investigation Integration', () => {
  beforeEach(() => {
    useGameStore.getState().resetAllProgress();
  });

  it('provides localized phoneNotificationsData, character verification notes, and non-spoiler objectives across all 12 cases in pt-BR and en', () => {
    expect(CAMPAIGN_CASES).toHaveLength(12);

    for (const rawCase of CAMPAIGN_CASES) {
      expect((rawCase.phoneNotificationsData ?? []).length).toBeGreaterThanOrEqual(1);

      const ptCase = localizeCase(rawCase, 'pt-BR', DEFAULT_PLAYER_PROFILE.displayName);
      const enCase = localizeCase(rawCase, 'en', DEFAULT_PLAYER_PROFILE.displayName);

      // Every objective in pt-BR has a corresponding localized title in en
      expect(enCase.objectives?.length).toBe(ptCase.objectives?.length);
      for (const obj of enCase.objectives ?? []) {
        expect(obj.title.trim().length).toBeGreaterThan(5);
      }

      // Every phone notification in en is translated when present
      for (let i = 0; i < (rawCase.phoneNotificationsData ?? []).length; i++) {
        const ptNotif = ptCase.phoneNotificationsData?.[i];
        const enNotif = enCase.phoneNotificationsData?.[i];
        expect(ptNotif?.title.trim().length).toBeGreaterThan(5);
        expect(enNotif?.title.trim().length).toBeGreaterThan(5);
        expect(enNotif?.title).not.toBe(ptNotif?.title);
      }

      // Every reply choice in en is translated when present
      for (const thread of rawCase.messagesData ?? []) {
        const enThread = enCase.messagesData?.find((m) => m.id === thread.id);
        for (const rc of thread.replyChoices ?? []) {
          const enRc = enThread?.replyChoices?.find((r) => r.id === rc.id);
          expect(enRc?.label.trim().length).toBeGreaterThan(5);
          expect(enRc?.responseText.trim().length).toBeGreaterThan(5);
          expect(enRc?.label).not.toBe(rc.label);
        }
      }

      // Phone contacts derive cleanly for every case
      const contacts = derivePhoneContacts({
        lang: 'en',
        playerProfile: DEFAULT_PLAYER_PROFILE,
        triggeredEventIds: [],
        reports: {},
        caseDef: enCase,
      });
      expect(contacts.length).toBeGreaterThan(0);
      expect(contacts.some((c) => Boolean(c.verificationNote))).toBe(true);
    }
  });

  it('never completes objectives simply by opening the smartphone or switching phone apps', () => {
    useGameStore.getState().startCase('case-02-entrega-pendente', true);
    useGameStore.getState().togglePhone();
    useGameStore.getState().openPhoneApp('notifications');
    useGameStore.getState().openPhoneApp('messages');
    useGameStore.getState().openPhoneApp('contacts');
    useGameStore.getState().openPhoneApp('browser');
    useGameStore.getState().openPhoneApp('social');

    const state = useGameStore.getState();
    const caseDef = CAMPAIGN_CASES.find((c) => c.id === 'case-02-entrega-pendente')!;
    const snap = evaluateCaseNotebook(
      caseDef,
      state.activeInvestigation!,
      state.worldState,
      state.reports,
      'pt-BR'
    );
    expect(snap.totalCompleted).toBe(0);
  });

  it('records evidence and completes objectives across phone notifications, contacts, browser, and replies in 1:1 sync with Notebook and TasksApp', () => {
    // Case 02: inspect front-desk phone notification completes c2-obj-opt-portaria + c2-obj-historico
    useGameStore.getState().startCase('case-02-entrega-pendente', true);
    useGameStore.getState().inspectPhoneNotification('c2-notif-portaria');
    let state = useGameStore.getState();
    const c2 = CAMPAIGN_CASES.find((c) => c.id === 'case-02-entrega-pendente')!;
    let snap = evaluateCaseNotebook(c2, state.activeInvestigation!, state.worldState, state.reports, 'pt-BR');
    expect(state.activeInvestigation?.inspectedPhoneNotificationIds).toContain('c2-notif-portaria');
    expect(state.activeInvestigation?.discoveredEvidenceIds).toContain('c2-ev-historico-real');
    expect(snap.objectives.find((o) => o.id === 'c2-obj-opt-portaria')?.status).toBe('completed');
    expect(snap.objectives.find((o) => o.id === 'c2-obj-historico')?.status).toBe('completed');

    // Verify TasksApp phone sync matches Notebook 1:1
    const c2PhoneTasks = derivePhoneTasks({
      lang: 'en',
      reports: state.reports,
      worldState: state.worldState,
      phoneState: state.phoneState,
      playerProfile: state.playerProfile,
      activeInvestigation: state.activeInvestigation,
      caseDef: c2,
    });
    expect(c2PhoneTasks.find((t) => t.id === 'c2-obj-opt-portaria')?.status).toBe('completed');

    // Case 06: inspect unknown contact in Contacts completes c6-obj-opt-contato
    useGameStore.getState().startCase('case-06-arquivo-inconclusivo', true);
    useGameStore.getState().inspectPhoneContact('numero_novo', 'c6-ev-numero-nao-registrado');
    state = useGameStore.getState();
    const c6 = CAMPAIGN_CASES.find((c) => c.id === 'case-06-arquivo-inconclusivo')!;
    snap = evaluateCaseNotebook(c6, state.activeInvestigation!, state.worldState, state.reports, 'pt-BR');
    expect(state.activeInvestigation?.inspectedPhoneContactIds).toContain('numero_novo');
    expect(snap.objectives.find((o) => o.id === 'c6-obj-opt-contato')?.status).toBe('completed');

    // Case 04: send video call reply on phone completes c4-obj-opt-chat & discovers c4-ev-sem-entrevista
    useGameStore.getState().startCase('case-04-vaga-dos-sonhos', true);
    useGameStore.getState().sendPhoneChatReply('chat-recruiter-c4', 'c4-reply-videocall');
    state = useGameStore.getState();
    const c4 = CAMPAIGN_CASES.find((c) => c.id === 'case-04-vaga-dos-sonhos')!;
    snap = evaluateCaseNotebook(c4, state.activeInvestigation!, state.worldState, state.reports, 'pt-BR');
    expect(state.activeInvestigation?.phoneReplyHistory?.['chat-recruiter-c4']).toContain('c4-reply-videocall');
    expect(state.activeInvestigation?.discoveredEvidenceIds).toContain('c4-ev-sem-entrevista');
    expect(snap.objectives.find((o) => o.id === 'c4-obj-opt-chat')?.status).toBe('completed');

    // Mobile browser navigation updates both phoneState and investigation visitedUrls
    useGameStore.getState().navigatePhoneBrowser('https://nexuslabs.example/carreiras');
    state = useGameStore.getState();
    expect(state.phoneState.lastBrowserUrl).toBe('https://nexuslabs.example/carreiras');
    expect(state.activeInvestigation?.visitedUrls).toContain('https://nexuslabs.example/carreiras');
  });

  it('handles Case 12 offline coordinator reply (offline_pending) and discovers uncertainty evidence cleanly', () => {
    const c12 = CAMPAIGN_CASES.find((c) => c.id === 'case-12-sinal-cruzado')!;
    const pingChoice = c12.messagesData
      ?.find((m) => m.id === 'chat-renata-c12')
      ?.replyChoices?.find((r) => r.id === 'c12-reply-ping-renata');
    expect(pingChoice?.deliveryStatus).toBe('offline_pending');

    useGameStore.getState().startCase('case-12-sinal-cruzado', true);
    useGameStore.getState().sendPhoneChatReply('chat-renata-c12', 'c12-reply-ping-renata');

    const state = useGameStore.getState();
    const snap = evaluateCaseNotebook(c12, state.activeInvestigation!, state.worldState, state.reports, 'en');
    expect(state.activeInvestigation?.phoneReplyHistory?.['chat-renata-c12']).toContain('c12-reply-ping-renata');
    expect(state.activeInvestigation?.discoveredEvidenceIds).toContain('c12-ev-renata-incomunicavel');
    expect(snap.objectives.find((o) => o.id === 'c12-obj-canais')?.status).toBe('completed');
  });

  it('resets Case Mode phone cursors between cases while preserving Free Roam read/dismissed history', () => {
    // Set Free Roam read chat and dismissed alert
    useGameStore.getState().openPhoneChat('chat-rafael-free');
    useGameStore.getState().dismissPhoneNotification('nh-free-1');
    expect(useGameStore.getState().phoneState.readChatIds).toContain('chat-rafael-free');

    // Start Case 03 — loads Case 03 activeChatId & socialProfileId without wiping Free Roam history
    useGameStore.getState().startCase('case-03-perfil-perfeito', true);
    let ps = useGameStore.getState().phoneState;
    expect(ps.activeChatId).toBe('chat-lucas-c3');
    expect(ps.activeSocialProfileId).toBe('perfil-clara-clone');
    expect(ps.readChatIds).toContain('chat-rafael-free');
    expect(ps.dismissedNotificationIds).toContain('nh-free-1');

    // Case 07 — switches cleanly to Case 07 cursors without carrying Case 03 cursors over
    useGameStore.getState().startCase('case-07-o-favor-do-administrador', true);
    ps = useGameStore.getState().phoneState;
    expect(ps.activeChatId).toBe('chat-henrique-c7');
    expect(ps.activeSocialProfileId).toBe('social-henrique-c7');
  });
});
