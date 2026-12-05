import { Bookmark, BookmarkCheck, Eye, GitCompare, ShieldAlert, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { deriveEvidenceStatus } from '../../engine/caseEngine';
import { useTranslation } from '../../i18n';
import { useGameStore } from '../../store/useGameStore';
import type { CaseDefinition } from '../../types/game';

interface EvidencePanelProps {
  caseDef: CaseDefinition;
}

type EvidenceFilter = 'all' | 'pinned' | 'checked';

export function EvidencePanel({ caseDef }: EvidencePanelProps) {
  const activeInvestigation = useGameStore((s) => s.activeInvestigation);
  const inspectEvidence = useGameStore((s) => s.inspectEvidence);
  const toggleRegisterEvidence = useGameStore((s) => s.toggleRegisterEvidence);
  const { t } = useTranslation();
  const [filter, setFilter] = useState<EvidenceFilter>('all');

  if (!activeInvestigation) return null;

  const discovered = caseDef.evidences.filter((e) =>
    activeInvestigation.discoveredEvidenceIds.includes(e.id)
  );

  if (discovered.length === 0) {
    return (
      <div className="bg-[#111214] border border-[#383D42] rounded-lg p-5 text-center space-y-2">
        <p className="text-sm font-medium text-[#F2F2F0]">{t.workbench.evidenceEmptyTitle}</p>
        <p className="text-xs text-[#858A90] leading-relaxed">
          {t.workbench.evidenceEmptyBody}
        </p>
      </div>
    );
  }

  const enriched = discovered.map((ev) => ({
    ev,
    isRegistered: activeInvestigation.registeredEvidenceIds.includes(ev.id),
    derived: deriveEvidenceStatus(caseDef, ev, {
      discoveredEvidenceIds: activeInvestigation.discoveredEvidenceIds,
      domainLookups: activeInvestigation.domainLookups,
      identityLookups: activeInvestigation.identityLookups,
      discoveredCrossChecks: activeInvestigation.discoveredCrossChecks,
    }),
  }));

  const filtered = enriched.filter(({ isRegistered, derived }) => {
    if (filter === 'pinned') return isRegistered;
    if (filter === 'checked') {
      return (
        derived.status === 'needs_verification' ||
        derived.status === 'verified_risk' ||
        derived.status === 'verified_consistent' ||
        derived.status === 'corroborated' ||
        derived.status === 'contradicted'
      );
    }
    return true;
  });

  return (
    <div className="space-y-3 text-[#F2F2F0]">
      <div className="flex items-center justify-between text-xs font-mono tabular-nums text-[#858A90]">
        <span>
          {discovered.length} {t.workbench.evidencesFound}
        </span>
        <span className="text-[#E9EAEC] font-semibold">
          {activeInvestigation.registeredEvidenceIds.length} {t.workbench.evidencesPinned}
        </span>
      </div>

      {discovered.length >= 3 && (
        <div className="grid grid-cols-3 border-b border-[#383D42]">
          {(
            [
              { id: 'all', label: t.workbench.filterAll },
              { id: 'pinned', label: t.workbench.filterPinned },
              { id: 'checked', label: t.workbench.filterNeedsCheck },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={`py-2 px-2 text-[11px] font-medium border-b-2 transition-colors cursor-pointer truncate ${
                filter === item.id
                  ? 'border-[#E9EAEC] text-[#F2F2F0] font-semibold'
                  : 'border-transparent text-[#858A90] hover:text-[#F2F2F0]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

      <div className="border border-[#383D42] rounded-lg divide-y divide-[#383D42]/60 bg-[#111214] overflow-hidden">
        {filtered.map(({ ev, isRegistered, derived }) => {
          const categoryLabel = t.workbench.categoryLabels[ev.category];
          const statusLabel = t.workbench.evidenceStatusLabels[derived.status];
          const statusColor =
            derived.status === 'contradicted' || derived.status === 'verified_risk'
              ? 'text-[#E05252]'
              : derived.status === 'corroborated' || derived.status === 'verified_consistent'
                ? 'text-[#4FA373]'
                : derived.status === 'needs_verification'
                  ? 'text-[#D97B43]'
                  : 'text-[#858A90]';

          return (
            <div
              key={ev.id}
              className={`p-3.5 space-y-2 transition-colors ${
                isRegistered ? 'bg-[#E9EAEC]/[0.07]' : 'hover:bg-white/[0.02]'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[10.5px] font-mono uppercase tracking-wider text-[#858A90] truncate">
                    <span>{ev.sourceLabel}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{categoryLabel}</span>
                  </p>
                  <h4 className="text-xs font-semibold text-[#F2F2F0] mt-0.5">{ev.title}</h4>
                </div>
                <button
                  type="button"
                  onClick={() => toggleRegisterEvidence(ev.id)}
                  aria-label={isRegistered ? t.workbench.unpinEvidence : t.workbench.pinEvidence}
                  title={isRegistered ? t.workbench.unpinEvidence : t.workbench.pinEvidence}
                  className={`p-1.5 rounded-md transition-colors cursor-pointer shrink-0 ${
                    isRegistered
                      ? 'bg-[#E9EAEC] text-[#17191C]'
                      : 'bg-[#222529] text-[#858A90] hover:text-[#F2F2F0]'
                  }`}
                >
                  {isRegistered ? (
                    <BookmarkCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>

              <p className="text-xs text-[#B4B7BA] leading-relaxed">{ev.summary}</p>

              <div className="flex items-center justify-between gap-2 pt-1">
                <span className={`inline-flex items-center gap-1 text-[11px] font-medium ${statusColor}`}>
                  {derived.status === 'contradicted' || derived.status === 'corroborated' ? (
                    <GitCompare className="w-3 h-3 shrink-0" aria-hidden="true" />
                  ) : derived.status === 'verified_risk' || derived.status === 'needs_verification' ? (
                    <ShieldAlert className="w-3 h-3 shrink-0" aria-hidden="true" />
                  ) : derived.status === 'verified_consistent' ? (
                    <ShieldCheck className="w-3 h-3 shrink-0" aria-hidden="true" />
                  ) : null}
                  <span>{statusLabel}</span>
                </span>
                <button
                  type="button"
                  onClick={() => inspectEvidence(ev.id, true)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#E9EAEC] hover:text-white transition-colors cursor-pointer shrink-0"
                >
                  <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.workbench.openDetailsBtn}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
