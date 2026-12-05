import { CAMPAIGN_CASES } from '../data/cases';
import { getLocalizedPersonalChats, localizeCase } from '../i18n';
import type { ActiveInvestigationState } from '../store/useGameStore';
import type {
  CaseDefinition,
  CompletedCaseReport,
  GameLanguage,
  PersistedWorldState,
  PhonePersistedState,
  PhoneTaskItem,
  PlayerProfile,
} from '../types/game';
import { evaluateCaseNotebook } from './notebookEngine';

interface DerivePhoneTasksParams {
  lang: GameLanguage;
  reports: Record<string, CompletedCaseReport>;
  worldState: PersistedWorldState;
  phoneState: PhonePersistedState;
  playerProfile: PlayerProfile;
  activeInvestigation?: ActiveInvestigationState | null;
  caseDef?: CaseDefinition | null;
}

export function derivePhoneTasks({
  lang,
  reports,
  worldState,
  phoneState,
  playerProfile,
  activeInvestigation,
  caseDef,
}: DerivePhoneTasksParams): PhoneTaskItem[] {
  const isEn = lang === 'en';

  // Reusable Case Investigation Mode synchronized with the Investigation Notebook engine
  if (activeInvestigation && caseDef) {
    const snapshot = evaluateCaseNotebook(
      caseDef,
      activeInvestigation,
      worldState,
      reports,
      lang,
      playerProfile.displayName
    );

    return snapshot.objectives.map((obj) => ({
      id: obj.id,
      title: obj.title,
      description:
        obj.description ??
        (isEn
          ? 'Track and verify this lead directly inside the Investigation Notebook.'
          : 'Acompanhe e verifique este passo diretamente no Caderno de Investigação.'),
      status: obj.status === 'completed' ? 'completed' : 'active',
      category: obj.targetToolTab ? 'verification' : 'discovery',
      optional: obj.optional,
      progressLabel: obj.progressLabel,
      targetDesktopApp: obj.targetApp,
      targetDesktopWindow: obj.targetToolTab ? 'tools' : obj.targetApp ?? 'notebook',
      targetToolTab: obj.targetToolTab,
      targetPhoneApp: obj.targetPhoneApp,
      targetChatId: obj.targetChatId,
      targetSocialProfileId: obj.targetSocialProfileId,
    }));
  }

  // Free Roam Mode (derived live from persisted world, reports, and phone state)
  const localizedCases = CAMPAIGN_CASES.map((c) => localizeCase(c, lang, playerProfile.displayName));
  const pendingCase = localizedCases.find((c) => !reports[c.id]) ?? null;
  const solvedCount = localizedCases.filter((c) => Boolean(reports[c.id])).length;

  const chats = getLocalizedPersonalChats(lang, playerProfile.displayName, playerProfile.handle).filter(
    (th) =>
      !th.unlockConditionEventId ||
      worldState.triggeredEventIds.includes(th.unlockConditionEventId)
  );
  const readChatsCount = chats.filter((c) => phoneState.readChatIds.includes(c.id)).length;
  const allChatsRead = chats.length === 0 || readChatsCount >= chats.length;

  const hasVisitedNews =
    worldState.visitedUrls.includes('https://folhadarede.example') ||
    worldState.visitedUrls.includes('https://forumbancada.example');
  const watchedVideosCount = worldState.videoState.watchedIds.length;
  const hasReadChecklist = worldState.readFileIds.includes('file-guia-bancada');

  const tasks: PhoneTaskItem[] = [];

  if (pendingCase) {
    tasks.push({
      id: `fr-next-case-${pendingCase.id}`,
      title: isEn
        ? `Case ${String(pendingCase.number).padStart(2, '0')}: ${pendingCase.title}`
        : `Caso ${String(pendingCase.number).padStart(2, '0')}: ${pendingCase.title}`,
      description: isEn
        ? 'Pending request waiting in the Case Hub.'
        : 'Chamado pendente aguardando análise na Central de Casos.',
      status: 'active',
      category: 'case',
      progressLabel: `${solvedCount}/${localizedCases.length}`,
      targetCaseId: pendingCase.id,
    });
  } else {
    tasks.push({
      id: 'fr-campaign-complete',
      title: isEn ? 'Campaign dossier archive complete' : 'Arquivo de casos da campanha concluído',
      description: isEn
        ? 'All campaign requests have been verified and recorded.'
        : 'Todos os chamados da campanha foram verificados e arquivados.',
      status: 'completed',
      category: 'case',
      progressLabel: `${solvedCount}/${localizedCases.length}`,
    });
  }

  tasks.push({
    id: 'fr-check-messages',
    title: isEn ? 'Check personal messages' : 'Ler mensagens pessoais no ZapVer',
    description: isEn
      ? 'Catch up on conversations from Natan Rocha and your local group.'
      : 'Confira as mensagens de Natan Rocha e do grupo local.',
    status: allChatsRead ? 'completed' : 'active',
    category: 'free_roam',
    progressLabel: `${readChatsCount}/${chats.length}`,
    targetPhoneApp: 'messages',
    targetChatId: chats.find((c) => !phoneState.readChatIds.includes(c.id))?.id ?? chats[0]?.id,
  });

  tasks.push({
    id: 'fr-read-local-web',
    title: isEn ? 'Browse Folha da Rede or Hardware Forum' : 'Visitar Folha da Rede ou Fórum Bancada',
    description: isEn
      ? 'Read local tech & digital safety stories on the .example network.'
      : 'Leia as matérias de tecnologia e segurança na rede .example.',
    status: hasVisitedNews ? 'completed' : 'active',
    category: 'free_roam',
    targetPhoneApp: 'browser',
    targetUrl: 'https://folhadarede.example',
  });

  tasks.push({
    id: 'fr-watch-telafio',
    title: isEn ? 'Watch a video on TelaFio' : 'Assistir a um vídeo no TelaFio',
    description: isEn
      ? 'Open TelaFio on your desktop monitor and finish watching a channel upload.'
      : 'Abra o TelaFio no computador da bancada e assista a um vídeo.',
    status: watchedVideosCount > 0 ? 'completed' : 'active',
    category: 'free_roam',
    optional: true,
    progressLabel: watchedVideosCount > 0 ? `${watchedVideosCount}` : '0/1',
    targetDesktopApp: 'videos',
  });

  tasks.push({
    id: 'fr-review-checklist',
    title: isEn ? 'Review verification checklist file' : 'Consultar checklist rápido em Arquivos',
    description: isEn
      ? 'Open checklist_verificacao_rapida.md inside Local Files on desktop.'
      : 'Leia o arquivo checklist_verificacao_rapida.md na pasta Documentos.',
    status: hasReadChecklist ? 'completed' : 'active',
    category: 'free_roam',
    optional: true,
    targetDesktopApp: 'files',
  });

  if (solvedCount >= 1) {
    const eco = worldState.ecosystem;
    const publishedDraftsCount = Object.keys(eco?.publishedPulsoDrafts ?? {}).length;
    const publishedVideosCount = Object.keys(eco?.publishedVideos ?? {}).length;
    const readReactiveCount = (eco?.readReactiveArticleIds ?? []).length;

    tasks.push({
      id: 'fr-check-reactive-news',
      title: isEn ? 'Check case coverage on Folha da Rede' : 'Conferir repercussão na Folha da Rede',
      description: isEn
        ? 'See how digital outlets reacted to your closed investigations.'
        : 'Veja como o portal de notícias repercutiu após suas análises.',
      status: readReactiveCount >= 1 ? 'completed' : 'active',
      category: 'free_roam',
      optional: true,
      targetPhoneApp: 'browser',
      targetUrl: 'https://folhadarede.example',
    });

    tasks.push({
      id: 'fr-publish-pulso-briefing',
      title: isEn ? 'Publish a prepared Pulso briefing' : 'Publicar nota preparada no Pulso',
      description: isEn
        ? 'Open your Pulso profile tab to choose a tone and share a case-based takeaway.'
        : 'Abra seu perfil no Pulso, escolha o tom e publique uma síntese da bancada.',
      status: publishedDraftsCount >= 1 ? 'completed' : 'active',
      category: 'free_roam',
      optional: true,
      progressLabel: publishedDraftsCount >= 1 ? '1/1' : '0/1',
      targetDesktopApp: 'pulse',
      targetPhoneApp: 'pulse',
    });

    tasks.push({
      id: 'fr-setup-telafio-channel',
      title: isEn
        ? 'Create your TelaFio channel & publish an episode'
        : 'Criar canal no TelaFio e publicar episódio',
      description: isEn
        ? 'Set up your personal channel under My Channel on TelaFio and publish a case topic.'
        : 'Configure seu canal em Meu Canal no TelaFio e publique um vídeo desbloqueado.',
      status: Boolean(eco?.telafioChannel && publishedVideosCount >= 1) ? 'completed' : 'active',
      category: 'free_roam',
      optional: true,
      progressLabel: eco?.telafioChannel && publishedVideosCount >= 1 ? '1/1' : '0/1',
      targetDesktopApp: 'videos',
    });
  }

  return tasks;
}
