import { AlertTriangle, BookmarkCheck, CheckCircle2, Gavel, ShieldCheck, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { TUTORIAL_CASE_ID } from '../../data/cases';
import { deriveEvidenceStatus } from '../../engine/caseEngine';
import { useTranslation } from '../../i18n';
import { useGameStore } from '../../store/useGameStore';
import type { CaseDefinition, VerdictCategory } from '../../types/game';

interface DecisionModalProps {
  caseDef: CaseDefinition;
}

export function DecisionModal({ caseDef }: DecisionModalProps) {
  const isOpen = useGameStore((s) => s.isDecisionModalOpen);
  const setOpen = useGameStore((s) => s.setDecisionModalOpen);
  const activeInvestigation = useGameStore((s) => s.activeInvestigation);
  const tutorialPracticeAttempt = useGameStore((s) => s.tutorialPracticeAttempt);
  const confirmDecisions = useGameStore((s) => s.settings.confirmDecisions ?? true);
  const setDecisionDraft = useGameStore((s) => s.setDecisionDraft);
  const submitDecision = useGameStore((s) => s.submitDecision);
  const { t } = useTranslation();

  const [awaitingConfirm, setAwaitingConfirm] = useState(false);
  const isTutorial = caseDef.id === TUTORIAL_CASE_ID;

  useEffect(() => {
    if (!isOpen) {
      setAwaitingConfirm(false);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (awaitingConfirm) {
          setAwaitingConfirm(false);
        } else {
          setOpen(false);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, setOpen, awaitingConfirm]);

  if (!isOpen || !activeInvestigation) return null;

  const selectedVerdict = activeInvestigation.draftVerdict;
  const selectedReasoningId = activeInvestigation.draftReasoningId;
  const selectedEvidenceIds =
    activeInvestigation.draftSelectedEvidenceIds ??
    activeInvestigation.registeredEvidenceIds.slice(0, 3);

  const discoveredEvidences = caseDef.evidences.filter((e) =>
    activeInvestigation.discoveredEvidenceIds.includes(e.id)
  );

  const evidenceStatusMap = new Map(
    discoveredEvidences.map((ev) => [
      ev.id,
      deriveEvidenceStatus(caseDef, ev, {
        discoveredEvidenceIds: activeInvestigation.discoveredEvidenceIds,
        domainLookups: activeInvestigation.domainLookups,
        identityLookups: activeInvestigation.identityLookups,
        discoveredCrossChecks: activeInvestigation.discoveredCrossChecks,
      }),
    ])
  );

  const hasUnverifiedAttached = selectedEvidenceIds.some(
    (id) => evidenceStatusMap.get(id)?.status === 'needs_verification'
  );

  const toggleEvidence = (id: string) => {
    const next = selectedEvidenceIds.includes(id)
      ? selectedEvidenceIds.filter((item) => item !== id)
      : selectedEvidenceIds.length >= 3
        ? selectedEvidenceIds
        : [...selectedEvidenceIds, id];
    setDecisionDraft({ selectedEvidenceIds: next });
  };

  const canSubmit = Boolean(selectedVerdict && selectedReasoningId);
  const verifiedChecksCount =
    activeInvestigation.domainLookups.length + activeInvestigation.identityLookups.length;
  const crossChecksCount = activeInvestigation.discoveredCrossChecks.length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedVerdict || !selectedReasoningId) return;
    if (confirmDecisions && !isTutorial && !awaitingConfirm) {
      setAwaitingConfirm(true);
      return;
    }
    setAwaitingConfirm(false);
    submitDecision({
      chosenVerdict: selectedVerdict,
      chosenReasoningId: selectedReasoningId,
      selectedEvidenceIds,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111214]/82 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="decision-modal-title"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-2xl bg-[#191B1E] border border-[#383D42] rounded-lg shadow-2xl overflow-hidden max-h-[92vh] flex flex-col text-[#F2F2F0]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#222529] px-6 py-4 border-b border-[#383D42] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <Gavel className="w-4 h-4 text-[#E9EAEC] shrink-0" aria-hidden="true" />
            <h2
              id="decision-modal-title"
              className="text-lg sm:text-xl font-display font-bold text-[#F2F2F0] truncate"
            >
              {(isTutorial ? t.tutorial.practiceSubmitTitle : t.decision.title)} · {caseDef.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={t.decision.continueBtn}
            className="p-2 rounded-sm text-[#B4B7BA] hover:text-[#F2F2F0] hover:bg-[#292D32] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-6">
          <div className="space-y-3 border-b border-[#383D42] pb-4">
            <p className="text-xs text-[#B4B7BA]">
              {isTutorial ? t.tutorial.practiceSubmitSubtitle : t.decision.subtitle}
            </p>

            {isTutorial &&
              tutorialPracticeAttempt.status === 'retry' &&
              tutorialPracticeAttempt.feedbackMessage && (
                <div
                  role="alert"
                  className="rounded-sm border border-[#D97B43]/45 bg-[#D97B43]/10 px-3.5 py-2.5 text-xs text-[#F2F2F0] space-y-1"
                >
                  <p className="font-semibold text-[#D97B43] flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{t.tutorial.retryHintLabel}</span>
                  </p>
                  <p className="leading-relaxed text-[#B4B7BA]">{tutorialPracticeAttempt.feedbackMessage}</p>
                </div>
              )}

            {/* Investigation Readiness Summary (Inline Telemetry Line) */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5 text-[11px] font-mono tabular-nums text-[#B4B7BA]">
              <span>
                {t.decision.verifiedChecksLabel}:{' '}
                <strong className="text-[#F2F2F0]">{verifiedChecksCount}</strong>
              </span>
              <span>
                {t.decision.crossChecksFoundLabel}:{' '}
                <strong className="text-[#F2F2F0]">{crossChecksCount}</strong>
              </span>
              {activeInvestigation.workingHypothesis && (
                <span>
                  {t.decision.hypothesisReminder}{' '}
                  <strong className="text-[#E9EAEC] font-sans">
                    {t.workbench.hypothesisOptions[activeInvestigation.workingHypothesis]}
                  </strong>
                </span>
              )}
            </div>
            {activeInvestigation.hypothesisNote.trim() && (
              <p className="text-[11px] text-[#858A90] font-editorial italic leading-snug">
                &ldquo;{activeInvestigation.hypothesisNote.trim()}&rdquo;
              </p>
            )}
          </div>

          {/* Step 1: Verdict */}
          <fieldset className="space-y-2.5">
            <legend className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#F2F2F0] font-semibold">
              <span className="px-2 py-0.5 rounded-sm text-[10px] font-bold bg-[#E9EAEC] text-[#17191C]">
                01
              </span>
              <span>{t.decision.stepVerdict}</span>
            </legend>
            <div className="divide-y divide-[#383D42] border border-[#383D42] rounded-md overflow-hidden">
              {caseDef.verdictOptions.map((opt) => {
                const isSelected = selectedVerdict === opt.category;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setDecisionDraft({ verdict: opt.category as VerdictCategory })}
                    className={`w-full text-left px-4 py-3.5 transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#292D32] text-[#F2F2F0]'
                        : 'bg-[#111214] text-[#B4B7BA] hover:bg-[#222529]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm font-semibold">{opt.label}</span>
                      {isSelected && (
                        <CheckCircle2
                          className="w-4 h-4 shrink-0 text-[#E9EAEC]"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <p className="text-xs text-[#858A90] mt-1">{opt.description}</p>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Step 2: Supporting Evidence */}
          <fieldset className="space-y-2.5">
            <legend className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#F2F2F0] font-semibold tabular-nums">
              <span className="px-2 py-0.5 rounded-sm text-[10px] font-bold bg-[#E9EAEC] text-[#17191C]">
                02
              </span>
              <span>
                {t.decision.stepEvidence} ({selectedEvidenceIds.length}/3)
              </span>
            </legend>
            <p className="text-[11px] text-[#858A90]">{t.decision.pinnedHint}</p>
            {discoveredEvidences.length === 0 ? (
              <p className="text-xs text-[#B4B7BA] border border-[#383D42] bg-[#111214] rounded-md p-4">
                {t.decision.noEvidenceWarning}
              </p>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  {discoveredEvidences.map((ev) => {
                    const checked = selectedEvidenceIds.includes(ev.id);
                    const isPinned = activeInvestigation.registeredEvidenceIds.includes(ev.id);
                    const derived = evidenceStatusMap.get(ev.id);
                    const statusLabel = derived
                      ? t.workbench.evidenceStatusLabels[derived.status]
                      : t.workbench.examinedTag;

                    return (
                      <button
                        key={ev.id}
                        type="button"
                        onClick={() => toggleEvidence(ev.id)}
                        className={`text-left border rounded-md p-3 transition-colors cursor-pointer ${
                          checked
                            ? 'bg-[#292D32] border-[#E9EAEC] text-[#F2F2F0]'
                            : 'bg-[#111214] border-[#383D42] text-[#B4B7BA] hover:border-[#858A90]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-xs font-semibold leading-snug">{ev.title}</span>
                          {isPinned && (
                            <BookmarkCheck
                              className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#E9EAEC]"
                              aria-hidden="true"
                            />
                          )}
                        </div>
                        <p className="text-[11px] text-[#858A90] mt-1">
                          {ev.sourceLabel} · {statusLabel}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {selectedEvidenceIds.length === 0 && (
                  <p className="flex items-start gap-2 text-xs text-[#F2F2F0] bg-[#D97B43]/10 border border-[#D97B43]/40 rounded-md p-3">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-[#D97B43]" aria-hidden="true" />
                    <span>{t.decision.zeroSelectedWarning}</span>
                  </p>
                )}

                {hasUnverifiedAttached && (
                  <p className="flex items-start gap-2 text-xs text-[#F2F2F0] bg-[#D97B43]/10 border border-[#D97B43]/40 rounded-md p-3">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-[#D97B43]" aria-hidden="true" />
                    <span>{t.decision.unverifiedAttachedWarning}</span>
                  </p>
                )}
              </>
            )}
          </fieldset>

          {/* Step 3: Synthesis */}
          <fieldset className="space-y-2.5">
            <legend className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#F2F2F0] font-semibold">
              <span className="px-2 py-0.5 rounded-sm text-[10px] font-bold bg-[#E9EAEC] text-[#17191C]">
                03
              </span>
              <span>{t.decision.stepReasoning}</span>
            </legend>
            <div className="divide-y divide-[#383D42] border border-[#383D42] rounded-md overflow-hidden">
              {caseDef.reasoningOptions.map((reason) => {
                const isSelected = selectedReasoningId === reason.id;
                return (
                  <button
                    key={reason.id}
                    type="button"
                    onClick={() => setDecisionDraft({ reasoningId: reason.id })}
                    className={`w-full text-left px-4 py-3 text-xs leading-relaxed transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#292D32] text-[#F2F2F0] font-medium'
                        : 'bg-[#111214] text-[#B4B7BA] hover:bg-[#222529]'
                    }`}
                  >
                    {reason.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {!canSubmit && (
            <p className="text-[11px] text-[#858A90]">{t.decision.needSelection}</p>
          )}

          {awaitingConfirm && (
            <div className="rounded-sm border border-[#E9EAEC]/45 bg-[#222529] p-4 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#F2F2F0]">
                <ShieldCheck className="w-4 h-4 text-[#E9EAEC] shrink-0" aria-hidden="true" />
                <span>{t.decision.confirmSubmitTitle}</span>
              </div>
              <p className="text-xs text-[#B4B7BA] leading-relaxed">{t.decision.confirmSubmitBody}</p>
            </div>
          )}

          <div className="pt-4 border-t border-[#383D42] flex items-center justify-end gap-3">
            {awaitingConfirm ? (
              <>
                <button
                  type="button"
                  onClick={() => setAwaitingConfirm(false)}
                  className="px-4 py-2 rounded-sm border border-[#383D42] bg-[#222529] hover:bg-[#292D32] text-xs font-medium text-[#F2F2F0] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {t.common.back}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-sm bg-[#E9EAEC] hover:bg-[#F2F2F0] text-[#17191C] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shadow-xs"
                >
                  {t.decision.confirmSubmitAction}
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="px-4 py-2 rounded-sm border border-[#383D42] bg-[#222529] hover:bg-[#292D32] text-xs font-medium text-[#F2F2F0] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {t.decision.continueBtn}
                </button>
                <button
                  type="submit"
                  disabled={!canSubmit}
                  className="px-5 py-2 rounded-sm bg-[#E9EAEC] hover:bg-[#F2F2F0] text-[#17191C] disabled:opacity-35 disabled:cursor-not-allowed text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shadow-xs"
                >
                  {t.decision.submitBtn}
                </button>
              </>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
