import type {
  AchievementDefinition,
  CompletedCaseReport,
  PersistedWorldState,
} from '../types/game';
import { CAMPAIGN_CASES } from './cases';

export const ACHIEVEMENTS: AchievementDefinition[] = [
  {
    id: 'first-case',
    title: 'Primeiro Parecer',
    description: 'Conclua sua primeira investigação digital na mesa de trabalho.',
    hint: 'Complete qualquer caso da campanha.',
  },
  {
    id: 'sharp-eye',
    title: 'Olho nos Detalhes',
    description: 'Descubra todas as evidências críticas e de apoio de um caso.',
    hint: 'Explore mensagens, cabeçalhos e sites até encontrar todas as pistas relevantes de um caso.',
  },
  {
    id: 'evidence-curator',
    title: 'Dossiê Impecável',
    description: 'Conclua um caso acertando o veredito com nota S.',
    hint: 'Alcance pontuação máxima ou quase máxima com uso das ferramentas e síntese correta.',
  },
  {
    id: 'cross-examiner',
    title: 'Prova Cruzada',
    description: 'Encontre uma contradição ou confirmação usando o Comparador Cruzado.',
    hint: 'Compare duas evidências relacionadas na aba Ferramentas.',
  },
  {
    id: 'verified-not-paranoid',
    title: 'Cético, Não Paranoico',
    description: 'Acerte um caso legítimo sem cair em alarme falso.',
    hint: 'Investigue o Caso 05 (Compra Confirmada) e valide sua autenticidade.',
  },
  {
    id: 'easter-egg-hunter',
    title: 'Sonho de Entrega',
    description: 'Encontre a avaliação absurda escondida na loja falsa do Caso 01.',
    hint: 'Leia todas as avaliações de clientes na loja do Caso 01.',
  },
  {
    id: 'honest-doubt',
    title: 'Rigor Investigativo',
    description: 'Reconheça corretamente quando as evidências são insuficientes.',
    hint: 'Conclua o caso bônus "Chamado Silencioso" com o veredito apropriado.',
  },
  {
    id: 'campaign-master',
    title: 'Arquivo Encerrado',
    description: 'Conclua corretamente os 5 casos principais da campanha inicial.',
    hint: 'Resolva os Casos 01 a 05 com veredito correto.',
  },
  {
    id: 'source-verifier',
    title: 'Checagem na Íntegra',
    description: 'Desmonte um boato viral localizando o vídeo original completo.',
    hint: 'Resolva o Caso 10 (O Recorte Viral) verificando o contexto no TelaFio.',
  },
  {
    id: 'archive-detective',
    title: 'Linha do Tempo',
    description: 'Reconstrua datas e contratos locais para refutar uma cobrança abusiva.',
    hint: 'Conclua corretamente o Caso 11 (Versões Cruzadas).',
  },
  {
    id: 'full-season',
    title: 'Coleção Completa',
    description: 'Resolva todos os 12 casos da bancada com o veredito correto.',
    hint: 'Acerte a classificação final de todos os 12 casos disponíveis.',
  },
  {
    id: 'public-voice',
    title: 'Voz na Rede',
    description: 'Publique uma nota ou checagem preparada no Pulso após concluir um caso.',
    hint: 'Abra o perfil do Pulso e publique uma das publicações preparadas.',
  },
  {
    id: 'studio-on-air',
    title: 'Canal no Ar',
    description: 'Configure seu canal pessoal no TelaFio e publique seu primeiro vídeo de análise.',
    hint: 'Acesse Meu Canal no TelaFio, crie o canal e publique um episódio desbloqueado.',
  },
  {
    id: 'civic-ripple',
    title: 'Repercussão Cívica',
    description: 'Acompanhe reportagens reativas e compartilhe conteúdo próprio na rede.',
    hint: 'Leia uma matéria reativa na Folha da Rede e publique no Pulso ou no TelaFio.',
  },
];

export function evaluateUnlockedAchievements(
  reports: Record<string, CompletedCaseReport>,
  alreadyUnlocked: string[],
  worldState?: PersistedWorldState
): string[] {
  const unlocked = new Set(alreadyUnlocked);
  const reportList = Object.values(reports);

  if (reportList.length >= 1) {
    unlocked.add('first-case');
  }

  for (const report of reportList) {
    const caseDef = CAMPAIGN_CASES.find((c) => c.id === report.caseId);
    if (!caseDef) continue;

    const relevantEvidences = caseDef.evidences.filter(
      (e) => e.relevance === 'critical' || e.relevance === 'supporting'
    );
    const foundAllRelevant = relevantEvidences.every((e) =>
      report.discoveredEvidenceIds.includes(e.id)
    );
    if (foundAllRelevant) {
      unlocked.add('sharp-eye');
    }

    if (report.isCorrect && report.score.grade === 'S') {
      unlocked.add('evidence-curator');
    }

    if (report.discoveredCrossChecks.length > 0) {
      unlocked.add('cross-examiner');
    }

    if (report.isCorrect && caseDef.expectedVerdict === 'legitimate') {
      unlocked.add('verified-not-paranoid');
    }

    if (report.discoveredEvidenceIds.includes('c1-ev-reviews-fabricados')) {
      unlocked.add('easter-egg-hunter');
    }

    if (report.isCorrect && caseDef.expectedVerdict === 'inconclusive') {
      unlocked.add('honest-doubt');
    }

    if (report.isCorrect && report.caseId === 'case-10-o-recorte-viral') {
      unlocked.add('source-verifier');
    }

    if (report.isCorrect && report.caseId === 'case-11-versoes-cruzadas') {
      unlocked.add('archive-detective');
    }
  }

  const initialCoreIds = CAMPAIGN_CASES.filter((c) => !c.isBonus && c.number <= 5).map((c) => c.id);
  const solvedInitialCore = initialCoreIds.every((id) => reports[id]?.isCorrect);
  if (solvedInitialCore) {
    unlocked.add('campaign-master');
  }

  const solvedAllCases =
    CAMPAIGN_CASES.length > 0 && CAMPAIGN_CASES.every((c) => reports[c.id]?.isCorrect);
  if (solvedAllCases) {
    unlocked.add('full-season');
  }

  if (worldState?.ecosystem) {
    const eco = worldState.ecosystem;
    const publishedDraftsCount = Object.keys(eco.publishedPulsoDrafts ?? {}).length;
    const publishedVideosCount = Object.keys(eco.publishedVideos ?? {}).length;
    const readReactiveCount = (eco.readReactiveArticleIds ?? []).length;

    if (publishedDraftsCount >= 1) {
      unlocked.add('public-voice');
    }
    if (eco.telafioChannel && publishedVideosCount >= 1) {
      unlocked.add('studio-on-air');
    }
    if (readReactiveCount >= 1 && (publishedDraftsCount >= 1 || publishedVideosCount >= 1)) {
      unlocked.add('civic-ripple');
    }
  }

  return Array.from(unlocked);
}
