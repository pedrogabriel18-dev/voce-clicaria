import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronRight,
  Circle,
  Gavel,
  Lightbulb,
  Smartphone,
  Wrench,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { getProgressiveCaseHint } from '../../engine/caseEngine';
import { useTranslation } from '../../i18n';
import { useGameStore } from '../../store/useGameStore';
import type {
  CaseDefinition,
  CaseNotebookSnapshot,
  EvaluatedCaseObjective,
} from '../../types/game';

interface NotebookObjectivesTabProps {
  caseDef: CaseDefinition;
  snapshot: CaseNotebookSnapshot;
}

export function NotebookObjectivesTab({ caseDef, snapshot }: NotebookObjectivesTabProps) {
  const { lang, t } = useTranslation();
  const activeInvestigation = useGameStore((s) => s.activeInvestigation);
  const advanceHintTier = useGameStore((s) => s.advanceHintTier);
  const openWindow = useGameStore((s) => s.openWindow);
  const switchApp = useGameStore((s) => s.switchApp);
  const setActiveToolTab = useGameStore((s) => s.setActiveToolTab);
  const setDecisionModalOpen = useGameStore((s) => s.setDecisionModalOpen);
  const setPhoneOpen = useGameStore((s) => s.setPhoneOpen);
  const openPhoneApp = useGameStore((s) => s.openPhoneApp);
  const openPhoneChat = useGameStore((s) => s.openPhoneChat);
  const openPhoneSocialProfile = useGameStore((s) => s.openPhoneSocialProfile);
  const reducedMotion = useGameStore((s) => s.settings.reducedMotion);
  const hintsEnabled = useGameStore((s) => s.settings.hintsEnabled ?? true);

  const hintTier = activeInvestigation?.hintTier ?? 0;
  const [hintsOpen, setHintsOpen] = useState(hintTier > 0);
  const prevHintTierRef = useRef(hintTier);

  useEffect(() => {
    if (hintTier > prevHintTierRef.current) {
      setHintsOpen(true);
    }
    prevHintTierRef.current = hintTier;
  }, [hintTier]);
  const unlockedHints =
    activeInvestigation && hintTier > 0
      ? ([1, 2, 3] as const)
          .filter((tier) => tier <= hintTier)
          .map((tier) =>
            getProgressiveCaseHint(
              caseDef,
              {
                visitedApps: activeInvestigation.visitedApps,
                discoveredEvidenceIds: activeInvestigation.discoveredEvidenceIds,
                domainLookups: activeInvestigation.domainLookups,
                identityLookups: activeInvestigation.identityLookups,
                discoveredCrossChecks: activeInvestigation.discoveredCrossChecks,
              },
              tier,
              lang
            )
          )
      : [];

  const primaryObjectives = snapshot.objectives.filter((o) => !o.optional);
  const optionalObjectives = snapshot.objectives.filter((o) => o.optional);

  const handleOpenTarget = (obj: EvaluatedCaseObjective) => {
    if (obj.targetToolTab) {
      setActiveToolTab(obj.targetToolTab);
      openWindow('tools');
      return;
    }

    if (obj.targetApp) {
      if (
        obj.targetApp === 'messages' ||
        obj.targetApp === 'email' ||
        obj.targetApp === 'browser' ||
        obj.targetApp === 'social' ||
        obj.targetApp === 'records' ||
        obj.targetApp === 'videos' ||
        obj.targetApp === 'files'
      ) {
        switchApp(obj.targetApp);
      }
      openWindow(obj.targetApp);
    }
  };

  const handleOpenPhoneTarget = (obj: EvaluatedCaseObjective) => {
    if (!obj.targetPhoneApp) return;
    setPhoneOpen(true);
    if (obj.targetPhoneApp === 'messages' && obj.targetChatId) {
      openPhoneChat(obj.targetChatId);
      return;
    }
    if (obj.targetPhoneApp === 'social') {
      openPhoneSocialProfile(obj.targetSocialProfileId ?? null);
      return;
    }
    openPhoneApp(obj.targetPhoneApp);
  };

  const renderObjectiveRow = (obj: EvaluatedCaseObjective, index: number) => {
    const isDone = obj.status === 'completed';
    const isInProgress = obj.status === 'in_progress';
    const hasAction = Boolean(obj.targetApp || obj.targetToolTab);
    const hasPhoneAction = Boolean(obj.targetPhoneApp);
    const isToolAction = Boolean(obj.targetToolTab);

    const statusText = isDone
      ? t.notebook.statusDone
      : isInProgress
        ? t.notebook.statusInProgress
        : t.notebook.statusPending;

    return (
      <motion.li
        key={obj.id}
        layout={!reducedMotion}
        initial={reducedMotion ? false : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reducedMotion ? 0 : 0.18, delay: reducedMotion ? 0 : index * 0.03 }}
        className={`p-3.5 transition-colors ${
          isDone
            ? 'bg-[#E6EFE9]'
            : 'bg-[#F4F5F7] hover:bg-[#ECEEF1]'
        }`}
      >
        <div className="flex items-start gap-3">
          <div className="pt-0.5 shrink-0" aria-hidden="true">
            {isDone ? (
              <motion.span
                initial={reducedMotion ? false : { scale: 0.7 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.2 }}
                className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#1F5E3B] text-[#F4F5F7]"
              >
                <Check className="w-3 h-3 stroke-[2.5]" />
              </motion.span>
            ) : (
              <Circle className="w-4 h-4 text-[#6E747C] stroke-[1.75]" />
            )}
          </div>

          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="flex items-start justify-between gap-2">
              <p
                className={`text-[13.5px] font-semibold leading-snug ${
                  isDone ? 'text-[#1B3A28] line-through decoration-[#4FA373]/70' : 'text-[#17191C]'
                }`}
              >
                {obj.title}
              </p>
              <span className="font-mono text-[11px] font-semibold tabular-nums text-[#4A5058] shrink-0">
                {obj.progressLabel ?? (isDone ? '1/1' : '0/1')}
              </span>
            </div>

            {obj.description && (
              <p className="text-xs leading-relaxed text-[#4A5058]">{obj.description}</p>
            )}

            <div className="flex items-center justify-between gap-3 pt-1">
              <span
                className={`font-mono text-[10.5px] uppercase tracking-wider font-medium ${
                  isDone
                    ? 'text-[#1F5E3B]'
                    : isInProgress
                      ? 'text-[#383D42]'
                      : 'text-[#6E747C]'
                }`}
              >
                {statusText}
                {obj.targetApp && t.appShortNames[obj.targetApp]
                  ? ` · ${t.appShortNames[obj.targetApp]}`
                  : ''}
              </span>

              <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                {hasPhoneAction && !isDone && (
                  <button
                    type="button"
                    onClick={() => handleOpenPhoneTarget(obj)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[#C6C9CE] bg-[#E2E5E9] hover:bg-[#D5D8DC] text-[11px] font-semibold text-[#17191C] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Smartphone className="w-3 h-3 text-[#4A5058]" aria-hidden="true" />
                    <span>{t.notebook.openPhoneBtn}</span>
                  </button>
                )}

                {hasAction && !isDone && (
                  <button
                    type="button"
                    onClick={() => handleOpenTarget(obj)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[#C6C9CE] bg-[#ECEEF1] hover:bg-[#DFE2E6] text-[11px] font-semibold text-[#17191C] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {isToolAction ? (
                      <Wrench className="w-3 h-3 text-[#4A5058]" aria-hidden="true" />
                    ) : (
                      <ArrowUpRight className="w-3 h-3 text-[#4A5058]" aria-hidden="true" />
                    )}
                    <span>{isToolAction ? t.notebook.openToolsBtn : t.notebook.openTargetBtn}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.li>
    );
  };

  return (
    <div className="space-y-5">
      {/* Ready Banner if primary objectives complete */}
      {snapshot.allPrimaryCompleted && (
        <div className="rounded-xl border border-[#9BBFA6] bg-[#E5EFE7] p-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <CheckCircle2 className="w-4 h-4 text-[#1F5E3B] shrink-0" aria-hidden="true" />
            <p className="text-xs font-medium text-[#18442B] leading-snug">
              {t.notebook.allPrimaryDoneHint}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setDecisionModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#1F5E3B] text-[#F4F5F7] hover:bg-[#194D30] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Gavel className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.notebook.openDecisionBtn}</span>
          </button>
        </div>
      )}

      {/* Primary Objectives Ledger */}
      <section className="space-y-2">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-mono text-[10.5px] uppercase tracking-[0.12em] font-semibold text-[#292D32]">
            {t.notebook.primarySectionTitle}
          </h3>
          <span className="font-mono text-[11px] tabular-nums text-[#6E747C]">
            {snapshot.primaryCompleted}/{snapshot.primaryTotal} {t.notebook.progressSummary}
          </span>
        </div>
        <ul className="border border-[#C6C9CE] rounded-xl divide-y divide-[#D5D8DC] overflow-hidden">
          {primaryObjectives.map(renderObjectiveRow)}
        </ul>
      </section>

      {/* Optional Leads Ledger */}
      {optionalObjectives.length > 0 && (
        <section className="space-y-2 pt-2 border-t border-[#D5D8DC]">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="font-mono text-[10.5px] uppercase tracking-[0.12em] font-semibold text-[#4A5058]">
              {t.notebook.optionalSectionTitle}
            </h3>
            <span className="font-mono text-[11px] tabular-nums text-[#6E747C]">
              {optionalObjectives.filter((o) => o.status === 'completed').length}/
              {optionalObjectives.length}
            </span>
          </div>
          <ul className="border border-[#C6C9CE] rounded-xl divide-y divide-[#D5D8DC] overflow-hidden">
            {optionalObjectives.map(renderObjectiveRow)}
          </ul>
        </section>
      )}

      {/* Progressive Gentle Hints (Zero Penalty) */}
      {activeInvestigation && (
        <section className="rounded-xl border border-[#C6C9CE] bg-[#F4F5F7] overflow-hidden">
          <button
            type="button"
            onClick={() => setHintsOpen((v) => !v)}
            className="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 text-left hover:bg-[#ECEEF1] transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-2 min-w-0">
              <Lightbulb className="w-3.5 h-3.5 text-[#4A5058] shrink-0" aria-hidden="true" />
              <span className="text-xs font-semibold text-[#17191C] truncate">
                {t.notebook.hintDrawerLabel}
              </span>
              <span className="hidden sm:inline font-mono text-[10px] text-[#6E747C]">
                · {t.notebook.hintZeroPenaltyNote}
              </span>
            </span>
            <ChevronRight
              className={`w-3.5 h-3.5 text-[#6E747C] shrink-0 transition-transform ${
                hintsOpen ? 'rotate-90' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          {hintsOpen && (
            <div className="border-t border-[#D5D8DC] divide-y divide-[#DFE2E6]">
              {unlockedHints.map((hint) => (
                <div key={hint.tier} className="px-3.5 py-2.5 space-y-1 bg-[#ECEEF1]">
                  <p className="font-mono text-[10.5px] font-semibold text-[#292D32]">
                    {hint.title}
                  </p>
                  <p className="text-xs leading-relaxed text-[#292D32]">{hint.body}</p>
                  {hint.targetApp && (
                    <button
                      type="button"
                      onClick={() => {
                        switchApp(hint.targetApp!);
                        openWindow(hint.targetApp!);
                      }}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#17191C] hover:underline cursor-pointer"
                    >
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                      <span>
                        {t.common.open}: {t.appShortNames[hint.targetApp]}
                      </span>
                    </button>
                  )}
                </div>
              ))}

              <div className="px-3.5 py-2.5 bg-[#F4F5F7]">
                {!hintsEnabled ? (
                  <p className="text-[11px] text-[#6E747C]">{t.workbench.hintsDisabledNote}</p>
                ) : hintTier < 3 ? (
                  <button
                    type="button"
                    onClick={advanceHintTier}
                    className="w-full py-1.5 px-3 rounded-lg border border-[#C6C9CE] bg-[#E2E5E9] hover:bg-[#D5D8DC] text-xs font-semibold text-[#17191C] transition-colors cursor-pointer"
                  >
                    {hintTier === 0
                      ? t.workbench.hintShowBtn
                      : `${t.workbench.hintNextBtn} (${hintTier + 1}/3)`}
                  </button>
                ) : (
                  <p className="text-[11px] text-[#6E747C]">{t.workbench.hintMaxReached}</p>
                )}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Non-blocking guidance + Verdict CTA */}
      <footer className="rounded-xl border border-[#C6C9CE] bg-[#E2E5E9] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <p className="text-[11.5px] leading-relaxed text-[#4A5058]">
          {t.notebook.nonBlockingNote}
        </p>
        <button
          type="button"
          onClick={() => setDecisionModalOpen(true)}
          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#17191C] hover:bg-[#292D32] text-xs font-semibold text-[#F2F2F0] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Gavel className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t.notebook.openDecisionBtn}</span>
        </button>
      </footer>
    </div>
  );
}
