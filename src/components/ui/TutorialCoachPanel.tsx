import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  FastForward,
  Gavel,
  MessageSquare,
  Search,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { useEffect } from 'react';
import { TUTORIAL_CASE_ID } from '../../data/cases';
import { useTranslation } from '../../i18n';
import { useGameStore } from '../../store/useGameStore';
import type { CaseDefinition, TutorialStageId } from '../../types/game';

interface TutorialCoachPanelProps {
  caseDef: CaseDefinition;
  onMobileSwitchView?: (view: 'app' | 'notebook' | 'panel') => void;
}

const STAGE_INDEX: Record<TutorialStageId, number> = {
  objective: 1,
  interact: 2,
  message: 3,
  inspect: 4,
  verify: 5,
  notebook: 6,
  decision: 7,
  feedback: 8,
  complete: 9,
};

export function TutorialCoachPanel({
  caseDef,
  onMobileSwitchView,
}: TutorialCoachPanelProps) {
  const tutorialStage = useGameStore((s) => s.tutorialStage);
  const tutorialPracticeAttempt = useGameStore((s) => s.tutorialPracticeAttempt);
  const activeInvestigation = useGameStore((s) => s.activeInvestigation);
  const setTutorialStage = useGameStore((s) => s.setTutorialStage);
  const prevTutorialStage = useGameStore((s) => s.prevTutorialStage);
  const skipTutorial = useGameStore((s) => s.skipTutorial);
  const completeTutorialAndStartCase01 = useGameStore(
    (s) => s.completeTutorialAndStartCase01
  );
  const openWindow = useGameStore((s) => s.openWindow);
  const openNotebook = useGameStore((s) => s.openNotebook);
  const setActiveChat = useGameStore((s) => s.setActiveChat);
  const setRightPanelTab = useGameStore((s) => s.setRightPanelTab);
  const setActiveToolTab = useGameStore((s) => s.setActiveToolTab);
  const setDecisionModalOpen = useGameStore((s) => s.setDecisionModalOpen);
  const { t } = useTranslation();

  const isTutorial = caseDef.id === TUTORIAL_CASE_ID;

  // Apply gentle progressive spotlight cue that naturally fades out after stage 6
  useEffect(() => {
    if (typeof document === 'undefined' || !isTutorial) return;
    if (
      tutorialStage === 'interact' ||
      tutorialStage === 'message' ||
      tutorialStage === 'inspect' ||
      tutorialStage === 'verify' ||
      tutorialStage === 'notebook'
    ) {
      document.body.dataset.tutorialStage = tutorialStage;
    } else {
      delete document.body.dataset.tutorialStage;
    }
    return () => {
      delete document.body.dataset.tutorialStage;
    };
  }, [isTutorial, tutorialStage]);

  if (!isTutorial || !activeInvestigation) return null;

  const stepNumber = STAGE_INDEX[tutorialStage] ?? 1;
  const stageCopy = t.tutorial.stages[tutorialStage];

  const StageIcon = (() => {
    switch (tutorialStage) {
      case 'objective':
        return Compass;
      case 'interact':
      case 'message':
        return MessageSquare;
      case 'inspect':
        return Search;
      case 'verify':
        return Wrench;
      case 'notebook':
        return BookOpen;
      case 'decision':
        return Gavel;
      case 'feedback':
        return ShieldCheck;
      case 'complete':
        return Sparkles;
    }
  })();

  const handlePrimaryCta = () => {
    switch (tutorialStage) {
      case 'objective':
        openWindow('messages');
        onMobileSwitchView?.('app');
        setTutorialStage('interact');
        break;
      case 'interact':
        openWindow('messages');
        onMobileSwitchView?.('app');
        setTutorialStage('message');
        break;
      case 'message':
        openWindow('messages');
        onMobileSwitchView?.('app');
        setTutorialStage('inspect');
        break;
      case 'inspect':
        openWindow('messages');
        setActiveChat('chat-lucia-tutorial');
        onMobileSwitchView?.('app');
        break;
      case 'verify':
        setRightPanelTab('tools');
        setActiveToolTab('domain');
        openWindow('tools');
        onMobileSwitchView?.('panel');
        break;
      case 'notebook':
        openNotebook('objectives');
        onMobileSwitchView?.('notebook');
        setTutorialStage('decision');
        setDecisionModalOpen(true);
        break;
      case 'decision':
        setDecisionModalOpen(true);
        break;
      case 'feedback':
        setTutorialStage('complete');
        break;
      case 'complete':
        completeTutorialAndStartCase01();
        break;
    }
  };

  return (
    <aside
      aria-label={t.tutorial.badgeLabel}
      className={`pointer-events-auto rounded-lg overflow-hidden border border-[#383D42] bg-[#191B1E]/97 backdrop-blur-md shadow-[0_20px_50px_rgba(0,0,0,0.72)] text-xs text-[#F2F2F0] ${
        tutorialStage === 'complete' ? 'max-w-lg w-full' : 'max-w-md w-full'
      }`}
    >
      <div className="px-3.5 py-2 border-b border-[#383D42] bg-[#222529] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-5 h-5 rounded-md flex items-center justify-center shrink-0 bg-[#E9EAEC] text-[#17191C]">
            <StageIcon className="w-3 h-3" aria-hidden="true" />
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] font-semibold text-[#F2F2F0] truncate">
            {t.tutorial.badgeLabel}
          </span>
          <span className="font-mono text-[10px] text-[#858A90] tabular-nums shrink-0">
            · {t.tutorial.stepCounterPrefix} {stepNumber}/9
          </span>
        </div>

        <button
          type="button"
          onClick={skipTutorial}
          className="inline-flex items-center gap-1 text-[11px] text-[#858A90] hover:text-[#F2F2F0] transition-colors cursor-pointer shrink-0 whitespace-nowrap"
        >
          <span>{t.tutorial.skipBtn}</span>
          <FastForward className="w-3 h-3" aria-hidden="true" />
        </button>
      </div>

      <div className="p-3.5 space-y-2.5">
        <div className="space-y-1">
          <h2 className="text-[13px] font-display font-bold text-[#F2F2F0] leading-snug">
            {stageCopy.title}
          </h2>
          <p className="text-[12px] text-[#B4B7BA] leading-relaxed">{stageCopy.body}</p>
        </div>

        {tutorialStage === 'feedback' && (
          <div className="rounded-md border border-[#4FA373]/35 bg-[#4FA373]/10 px-3 py-2 space-y-1">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold text-[#4FA373]">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{caseDef.aftermath.correctTitle}</span>
            </p>
            <p className="text-[11px] text-[#B4B7BA] leading-snug">
              {caseDef.aftermath.correctNarrative}
            </p>
            {tutorialPracticeAttempt.feedbackMessage && (
              <p className="text-[11px] text-[#D97B43] pt-1">
                {tutorialPracticeAttempt.feedbackMessage}
              </p>
            )}
          </div>
        )}

        {tutorialStage === 'complete' && (
          <div className="rounded-md border border-[#383D42] bg-[#111214] p-2.5 space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#B4B7BA]">
              {t.tutorial.loopTitle}
            </p>
            <ol className="grid grid-cols-1 sm:grid-cols-5 gap-1.5">
              {t.tutorial.loopSteps.map((step) => (
                <li
                  key={step.number}
                  className="rounded-md border border-[#383D42] bg-[#191B1E] px-2 py-1.5 space-y-0.5"
                >
                  <div className="flex items-center gap-1 font-mono text-[10px] text-[#E9EAEC] font-bold">
                    <span>{step.number}.</span>
                    <span className="font-sans text-[#F2F2F0]">{step.verb}</span>
                  </div>
                  <p className="text-[10px] leading-snug text-[#858A90]">{step.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        )}

        <div className="pt-1 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1" aria-hidden="true">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((idx) => (
              <span
                key={idx}
                className="h-1 rounded-full transition-all"
                style={{
                  width: idx === stepNumber ? 16 : 6,
                  backgroundColor:
                    idx < stepNumber
                      ? '#4FA373'
                      : idx === stepNumber
                        ? '#E9EAEC'
                        : 'rgba(255,255,255,0.16)',
                }}
              />
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            {stepNumber > 1 && tutorialStage !== 'feedback' && tutorialStage !== 'complete' && (
              <button
                type="button"
                onClick={prevTutorialStage}
                title={t.tutorial.backBtn}
                aria-label={t.tutorial.backBtn}
                className="inline-flex items-center gap-1 px-2 py-1.5 rounded-md border border-[#383D42] bg-[#222529] hover:bg-[#292D32] text-[11px] text-[#B4B7BA] cursor-pointer whitespace-nowrap"
              >
                <ArrowLeft className="w-3 h-3" aria-hidden="true" />
              </button>
            )}

            <button
              type="button"
              onClick={handlePrimaryCta}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[11.5px] font-semibold bg-[#E9EAEC] hover:bg-white text-[#17191C] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{stageCopy.cta}</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
