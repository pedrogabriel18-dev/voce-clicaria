import { ArrowRight, BookOpen, Check, Compass, Gavel, Search, Wrench, X } from 'lucide-react';
import { useEffect, useMemo } from 'react';
import { soundEngine } from '../../audio/soundEngine';
import { useTranslation } from '../../i18n';
import { useGameStore } from '../../store/useGameStore';
import type { CaseDefinition } from '../../types/game';

interface OnboardingCoachBarProps {
  caseDef: CaseDefinition;
}

export function OnboardingCoachBar({ caseDef }: OnboardingCoachBarProps) {
  const activeInvestigation = useGameStore((s) => s.activeInvestigation);
  const completedCoachMarks = useGameStore((s) => s.completedCoachMarks);
  const hasCompletedTutorial = useGameStore((s) => s.hasCompletedTutorial);
  const tutorialSkipped = useGameStore((s) => s.tutorialSkipped);
  const completeCoachMark = useGameStore((s) => s.completeCoachMark);
  const coachMarksEnabled = useGameStore((s) => s.settings.coachMarksEnabled ?? true);
  const updateSettings = useGameStore((s) => s.updateSettings);
  const openWindow = useGameStore((s) => s.openWindow);
  const openNotebook = useGameStore((s) => s.openNotebook);
  const setActiveToolTab = useGameStore((s) => s.setActiveToolTab);
  const setDecisionModalOpen = useGameStore((s) => s.setDecisionModalOpen);
  const { lang } = useTranslation();

  // Keep Case 01 clean if player already graduated from the interactive tutorial;
  // show Case 01 coaching for players who skipped tutorial directly into Case 01.
  const isStarterCase =
    caseDef.id === 'case-01-oferta-imperdivel' && (!hasCompletedTutorial || tutorialSkipped);

  const discoveredCount = activeInvestigation?.discoveredEvidenceIds.length ?? 0;
  const toolChecksCount =
    (activeInvestigation?.domainLookups.length ?? 0) +
    (activeInvestigation?.identityLookups.length ?? 0);
  const crossCheckCount = activeInvestigation?.discoveredCrossChecks.length ?? 0;
  const hasOpenedNotebook =
    activeInvestigation?.openWindows.includes('notebook') ||
    completedCoachMarks.includes('coach-notebook');

  // Auto-mark completed milestones transparently
  useEffect(() => {
    if (!isStarterCase || !activeInvestigation) return;
    if (discoveredCount >= 1 && !completedCoachMarks.includes('coach-inspect')) {
      completeCoachMark('coach-inspect');
    }
    if (toolChecksCount >= 1 && !completedCoachMarks.includes('coach-tools')) {
      completeCoachMark('coach-tools');
    }
    if (
      (crossCheckCount >= 1 || activeInvestigation.visitedApps.includes('browser')) &&
      !completedCoachMarks.includes('coach-crosscheck')
    ) {
      completeCoachMark('coach-crosscheck');
    }
    if (
      discoveredCount >= 2 &&
      toolChecksCount >= 1 &&
      !completedCoachMarks.includes('coach-ready')
    ) {
      completeCoachMark('coach-ready');
    }
  }, [
    isStarterCase,
    activeInvestigation,
    discoveredCount,
    toolChecksCount,
    crossCheckCount,
    completedCoachMarks,
    completeCoachMark,
  ]);

  const currentStep = useMemo(() => {
    if (!isStarterCase || !activeInvestigation) return null;

    if (discoveredCount === 0) {
      return {
        id: 'coach-inspect',
        step: 1,
        total: 4,
        icon: Search,
        title:
          lang === 'en'
            ? 'Step 1/4 · Click a highlighted clue'
            : 'Passo 1/4 · Clique em um detalhe suspeito',
        body:
          lang === 'en'
            ? 'Inside Messages or Browser, click any underlined link or warning block to inspect your first clue.'
            : 'Dentro de Mensagens ou NavegaBR, clique em um link, preço ou aviso destacado para abrir seu primeiro indício.',
        ctaLabel: lang === 'en' ? 'Show Messages' : 'Ver Mensagens',
        onCta: () => openWindow(caseDef.defaultApp),
      };
    }

    if (toolChecksCount === 0) {
      return {
        id: 'coach-tools',
        step: 2,
        total: 4,
        icon: Wrench,
        title:
          lang === 'en'
            ? 'Step 2/4 · Check who owns the link or tax ID'
            : 'Passo 2/4 · Cheque o domínio ou CNPJ',
        body:
          lang === 'en'
            ? 'Nice! Now open Verification Tools (or click “Analyze domain” in the clue modal) to see when this site was created.'
            : 'Boa! Agora abra Ferramentas Técnicas (ou clique em “Analisar domínio” na pista) para ver há quantos dias o site existe.',
        ctaLabel: lang === 'en' ? 'Open Tools (F)' : 'Abrir Ferramentas (F)',
        onCta: () => {
          setActiveToolTab('domain');
          openWindow('tools');
        },
      };
    }

    if (crossCheckCount === 0 && !hasOpenedNotebook) {
      return {
        id: 'coach-crosscheck',
        step: 3,
        total: 4,
        icon: BookOpen,
        title:
          lang === 'en'
            ? 'Step 3/4 · Compare clues & track your Notebook'
            : 'Passo 3/4 · Compare pistas & use o Caderno',
        body:
          lang === 'en'
            ? 'Use the Notebook (N) to follow case goals, or pair two clues from different apps in Compare.'
            : 'Abra o Caderno (N) para ver seus objetivos ou junte duas pistas de canais diferentes na aba Comparar.',
        ctaLabel: lang === 'en' ? 'Open Notebook (N)' : 'Abrir Caderno (N)',
        onCta: () => openNotebook('objectives'),
      };
    }

    if (!completedCoachMarks.includes('coach-dismissed-ready')) {
      return {
        id: 'coach-ready',
        step: 4,
        total: 4,
        icon: Gavel,
        title:
          lang === 'en'
            ? 'Step 4/4 · Ready whenever you are'
            : 'Passo 4/4 · Pronto quando você estiver',
        body:
          lang === 'en'
            ? 'Pin the clues that mattered most, then click Submit Verdict at the top when you’ve made up your mind.'
            : 'Fixe os indícios principais se quiser e clique em “Emitir Parecer” lá no topo quando decidir sua resposta.',
        ctaLabel: lang === 'en' ? 'Submit Verdict' : 'Emitir Parecer',
        onCta: () => setDecisionModalOpen(true),
      };
    }

    return null;
  }, [
    isStarterCase,
    activeInvestigation,
    discoveredCount,
    toolChecksCount,
    crossCheckCount,
    hasOpenedNotebook,
    completedCoachMarks,
    lang,
    caseDef.defaultApp,
    openWindow,
    setActiveToolTab,
    openNotebook,
    setDecisionModalOpen,
  ]);

  if (!coachMarksEnabled || !isStarterCase || !currentStep) return null;

  const Icon = currentStep.icon;

  return (
    <aside
      aria-label={lang === 'en' ? 'Guided tip' : 'Dica guiada'}
      className="pointer-events-auto max-w-md w-full rounded-lg border border-[#383D42] bg-[#191B1E]/96 backdrop-blur-md shadow-[0_18px_45px_rgba(0,0,0,0.65)] px-4 py-3 text-xs text-[#F2F2F0]"
    >
      <div className="flex items-start gap-2.5">
        <span className="mt-0.5 w-6 h-6 rounded-md flex items-center justify-center shrink-0 bg-[#222529] border border-[#383D42] text-[#E9EAEC]">
          <Icon className="w-3.5 h-3.5" aria-hidden="true" />
        </span>

        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex items-center justify-between gap-2">
            <p className="font-semibold text-[#F2F2F0] text-xs flex items-center gap-1.5">
              <Compass className="w-3 h-3 text-[#B4B7BA] hidden sm:inline" aria-hidden="true" />
              <span>{currentStep.title}</span>
            </p>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                if (currentStep.step === 4) {
                  completeCoachMark('coach-dismissed-ready');
                } else {
                  updateSettings({ coachMarksEnabled: false });
                }
              }}
                aria-label={lang === 'en' ? 'Hide guided tips' : 'Dispensar dicas guiadas'}
                title={lang === 'en' ? 'Hide tips' : 'Dispensar dicas'}
                className="p-0.5 rounded-md text-[#858A90] hover:text-[#F2F2F0] hover:bg-[#292D32] cursor-pointer shrink-0"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <p className="text-[11.5px] leading-snug text-[#B4B7BA]">{currentStep.body}</p>

            <div className="pt-1 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1" aria-hidden="true">
                {[1, 2, 3, 4].map((num) => (
                  <span
                    key={num}
                    className="h-1 rounded-full transition-all"
                    style={{
                      width: num === currentStep.step ? 18 : 7,
                      backgroundColor:
                        num < currentStep.step
                          ? '#4FA373'
                          : num === currentStep.step
                            ? '#E9EAEC'
                            : 'rgba(255,255,255,0.16)',
                    }}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                {currentStep.step === 4 && (
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      completeCoachMark('coach-dismissed-ready');
                    }}
                    className="inline-flex items-center gap-1 text-[11px] text-[#858A90] hover:text-[#F2F2F0] cursor-pointer"
                  >
                    <Check className="w-3 h-3" aria-hidden="true" />
                    <span>{lang === 'en' ? 'Got it' : 'Entendi'}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    currentStep.onCta();
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-md text-[11px] font-semibold bg-[#E9EAEC] hover:bg-white text-[#17191C] transition-colors cursor-pointer whitespace-nowrap"
                >
                <span>{currentStep.ctaLabel}</span>
                <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
