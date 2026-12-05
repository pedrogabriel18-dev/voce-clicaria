import {
  AlertTriangle,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  GitCompare,
  ShieldCheck,
  Wrench,
  X,
} from 'lucide-react';
import { useEffect } from 'react';
import { getCaseById } from '../../data/cases';
import { deriveEvidenceStatus } from '../../engine/caseEngine';
import { localizeCase, useTranslation } from '../../i18n';
import { useGameStore } from '../../store/useGameStore';

export function InspectorModal() {
  const activeInvestigation = useGameStore((s) => s.activeInvestigation);
  const closeInspectorModal = useGameStore((s) => s.closeInspectorModal);
  const toggleRegisterEvidence = useGameStore((s) => s.toggleRegisterEvidence);
  const sendToTool = useGameStore((s) => s.sendToTool);
  const { lang, t } = useTranslation();

  const evidenceId = activeInvestigation?.inspectedModalEvidenceId;
  const rawCase = activeInvestigation ? getCaseById(activeInvestigation.caseId) : undefined;
  const caseDef = rawCase ? localizeCase(rawCase, lang) : undefined;
  const evidence = caseDef?.evidences.find((e) => e.id === evidenceId);

  useEffect(() => {
    if (!evidence) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeInspectorModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [evidence, closeInspectorModal]);

  if (!evidence || !caseDef || !activeInvestigation) return null;

  const isRegistered = activeInvestigation.registeredEvidenceIds.includes(evidence.id);
  const categoryLabel = t.workbench.categoryLabels[evidence.category];

  const derived = deriveEvidenceStatus(caseDef, evidence, {
    discoveredEvidenceIds: activeInvestigation.discoveredEvidenceIds,
    domainLookups: activeInvestigation.domainLookups,
    identityLookups: activeInvestigation.identityLookups,
    discoveredCrossChecks: activeInvestigation.discoveredCrossChecks,
  });

  const localizedCrossChecks = derived.linkedCrossChecks.map(
    (rule) => caseDef.crossCheckRules.find((r) => r.id === rule.id) ?? rule
  );

  const statusTone =
    derived.status === 'contradicted' || derived.status === 'verified_risk'
      ? 'text-[#E05252]'
      : derived.status === 'corroborated' || derived.status === 'verified_consistent'
        ? 'text-[#4FA373]'
        : derived.status === 'needs_verification'
          ? 'text-[#D97B43]'
          : 'text-[#B4B7BA]';
  void statusTone;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0C0E]/82 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inspector-modal-title"
      onClick={closeInspectorModal}
    >
      <div
        className="w-full max-w-xl bg-[#191B1E] border border-[#383D42] rounded-lg shadow-2xl overflow-hidden text-[#F2F2F0] max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-6 py-4 border-b border-[#383D42] bg-[#222529] text-[#F2F2F0] shrink-0">
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-[10.5px] font-mono uppercase tracking-wider text-[#B4B7BA]">
              <span className="px-2 py-0.5 bg-[#E9EAEC] text-[#17191C] font-bold rounded-sm">
                {lang === 'en' ? 'EXHIBIT' : 'INDÍCIO'}
              </span>
              <span>{evidence.sourceLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-[#F2F2F0]">{categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span
                className={`font-semibold ${
                  derived.status === 'contradicted' || derived.status === 'verified_risk'
                    ? 'text-[#E05252]'
                    : derived.status === 'corroborated' || derived.status === 'verified_consistent'
                      ? 'text-[#4FA373]'
                      : derived.status === 'needs_verification'
                        ? 'text-[#D97B43]'
                        : 'text-[#B4B7BA]'
                }`}
              >
                {t.workbench.evidenceStatusLabels[derived.status]}
              </span>
            </div>
            <h2
              id="inspector-modal-title"
              className="text-lg font-display font-bold tracking-tight text-[#F2F2F0]"
            >
              {evidence.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={closeInspectorModal}
            aria-label={t.common.close}
            className="p-2 rounded-md text-[#B4B7BA] hover:text-[#F2F2F0] hover:bg-[#292D32] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5 overflow-y-auto">
          <div className="space-y-2">
            <p className="text-sm font-medium text-[#F2F2F0] leading-relaxed">
              {evidence.summary}
            </p>
            <p className="text-sm text-[#B4B7BA] leading-relaxed">
              {evidence.detailedObservation}
            </p>
          </div>

          {evidence.rawMetadata && evidence.rawMetadata.length > 0 && (
            <div className="bg-[#111214] border border-[#383D42] rounded-md divide-y divide-[#383D42]/60 overflow-hidden">
              {evidence.rawMetadata.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between gap-4 px-4 py-2.5 text-xs"
                >
                  <span className="font-mono text-[11px] text-[#858A90] shrink-0">{item.label}</span>
                  <span className="font-mono tabular-nums text-[#F2F2F0] text-right break-all">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Inline Verification Finding when already checked in tools */}
          {(derived.domainRecord || derived.identityRecord) && (
            <div className="border border-[#383D42] bg-[#111214] rounded-md divide-y divide-[#383D42]/60 overflow-hidden">
              <div className="px-4 py-2 bg-[#222529] flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#858A90]">
                  {t.workbench.verificationFindingLabel}
                </span>
                {derived.domainRecord ? (
                  <span
                    className={`inline-flex items-center gap-1 text-[11px] font-medium ${
                      derived.domainRecord.riskNotes.length > 0
                        ? 'text-[#E05252]'
                        : 'text-[#4FA373]'
                    }`}
                  >
                    {derived.domainRecord.riskNotes.length > 0 ? (
                      <>
                        <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t.workbench.statusAttention}</span>
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t.workbench.statusEstablished}</span>
                      </>
                    )}
                  </span>
                ) : derived.identityRecord ? (
                  <span
                    className={`inline-flex items-center gap-1 text-[11px] font-medium ${
                      derived.identityRecord.status === 'verified'
                        ? 'text-[#4FA373]'
                        : 'text-[#E05252]'
                    }`}
                  >
                    {derived.identityRecord.status === 'verified' ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t.workbench.statusVerified}</span>
                      </>
                    ) : (
                      <>
                        <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>
                          {derived.identityRecord.status === 'mismatch'
                            ? t.workbench.statusMismatch
                            : t.workbench.statusUnregistered}
                        </span>
                      </>
                    )}
                  </span>
                ) : null}
              </div>

              <div className="px-4 py-3">
                {derived.domainRecord && (
                  <div className="text-xs text-[#B4B7BA] space-y-1">
                    <p className="font-mono text-[#F2F2F0]">
                      {derived.domainRecord.domain} · {derived.domainRecord.createdAtLabel}
                    </p>
                    <p>
                      {derived.domainRecord.riskNotes[0] ??
                        derived.domainRecord.trustNotes[0] ??
                        derived.domainRecord.sslNote}
                    </p>
                  </div>
                )}

                {derived.identityRecord && (
                  <div className="text-xs text-[#B4B7BA] space-y-1">
                    <p className="font-mono text-[#F2F2F0]">{derived.identityRecord.entityName}</p>
                    <p>{derived.identityRecord.summary}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Connected Cross-Checks discovered */}
          {localizedCrossChecks.length > 0 && (
            <div className="border border-[#383D42] bg-[#111214] rounded-md divide-y divide-[#383D42]/60 overflow-hidden">
              <div className="px-4 py-2 bg-[#222529] flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#F2F2F0]">
                <GitCompare className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.workbench.linkedCrossChecksLabel}</span>
              </div>
              <div className="divide-y divide-[#383D42]/60">
                {localizedCrossChecks.map((rule) => (
                  <div key={rule.id} className="px-4 py-2.5 text-xs space-y-0.5">
                    <p
                      className={`font-semibold ${
                        rule.resultType === 'contradiction'
                          ? 'text-[#E05252]'
                          : rule.resultType === 'confirmation'
                            ? 'text-[#4FA373]'
                            : 'text-[#F2F2F0]'
                      }`}
                    >
                      {rule.title}
                    </p>
                    <p className="text-[#B4B7BA] leading-relaxed">{rule.explanation}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#383D42]">
            <div className="flex items-center gap-2">
              {evidence.inspectTarget && (
                <button
                  type="button"
                  data-tutorial-target="verify-tool"
                  onClick={() =>
                    sendToTool(
                      evidence.inspectTarget!.tool,
                      evidence.inspectTarget!.query
                    )
                  }
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs font-medium bg-[#222529] hover:bg-[#292D32] border border-[#383D42] text-[#F2F2F0] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Wrench className="w-3.5 h-3.5 text-[#E9EAEC]" aria-hidden="true" />
                  <span>
                    {evidence.inspectTarget.tool === 'domain'
                      ? t.workbench.sendToDomainTool
                      : t.workbench.sendToIdentityTool}
                  </span>
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => toggleRegisterEvidence(evidence.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                isRegistered
                  ? 'bg-[#222529] text-[#F2F2F0] border border-[#4A5058] hover:bg-[#292D32]'
                  : 'bg-[#E9EAEC] hover:bg-white text-[#17191C]'
              }`}
            >
              {isRegistered ? (
                <>
                  <BookmarkCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.workbench.unpinEvidence}</span>
                </>
              ) : (
                <>
                  <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.workbench.pinEvidence}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
