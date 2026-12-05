import { BookmarkCheck, Check, Search } from 'lucide-react';
import type { ReactNode } from 'react';
import { useTranslation } from '../../i18n';
import { useGameStore } from '../../store/useGameStore';

interface InspectableTriggerProps {
  evidenceId?: string;
  children: ReactNode;
  label?: string;
  variant?: 'light' | 'dark';
  className?: string;
}

export function InspectableTrigger({
  evidenceId,
  children,
  label,
  variant = 'light',
  className = '',
}: InspectableTriggerProps) {
  const activeInvestigation = useGameStore((s) => s.activeInvestigation);
  const inspectEvidence = useGameStore((s) => s.inspectEvidence);
  const { lang } = useTranslation();

  if (!evidenceId) {
    return <div className={className}>{children}</div>;
  }

  const effectiveLabel = label ?? (lang === 'en' ? 'Inspect detail' : 'Examinar detalhe');
  const isDiscovered = activeInvestigation?.discoveredEvidenceIds.includes(evidenceId) ?? false;
  const isRegistered = activeInvestigation?.registeredEvidenceIds.includes(evidenceId) ?? false;

  const baseAffordance =
    variant === 'light'
      ? isRegistered
        ? 'ring-1 ring-[#17191C]/70 bg-[#E9EAEC]/85'
        : isDiscovered
          ? 'ring-1 ring-[#4FA373]/45 bg-[#E8F3EC]/55'
          : 'ring-1 ring-dashed ring-[#383D42]/45 hover:ring-solid hover:ring-[#17191C]/65 hover:bg-[#17191C]/[0.05]'
      : isRegistered
        ? 'ring-1 ring-[#E9EAEC]/70 bg-[#E9EAEC]/12'
        : isDiscovered
          ? 'ring-1 ring-[#4FA373]/45 bg-[#4FA373]/10'
          : 'ring-1 ring-[#383D42] hover:ring-[#858A90] hover:bg-white/[0.04]';

  const statusText = isRegistered
    ? lang === 'en'
      ? 'Pinned'
      : 'Fixada'
    : isDiscovered
      ? lang === 'en'
        ? 'Inspected'
        : 'Examinada'
      : effectiveLabel;

  return (
    <button
      type="button"
      data-inspectable="true"
      title={statusText}
      onClick={() => inspectEvidence(evidenceId, true)}
      aria-label={`${effectiveLabel}${
        isRegistered
          ? lang === 'en'
            ? ' (Pinned)'
            : ' (Fixada)'
          : isDiscovered
            ? lang === 'en'
              ? ' (Inspected)'
              : ' (Examinada)'
            : ''
      }`}
      className={`group relative w-full text-left rounded-sm transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9EAEC] ${baseAffordance} ${className}`}
    >
      {children}

      {/* Compact corner indicator: subtle on idle, crisp pill on hover/focus or once pinned/inspected */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-1.5 right-1.5 inline-flex items-center gap-1 px-1.5 py-0.5 rounded-sm text-[10px] font-medium transition-opacity duration-150 ${
          isRegistered
            ? variant === 'light'
              ? 'opacity-100 bg-[#17191C] text-[#F2F2F0] shadow-xs'
              : 'opacity-100 bg-[#E9EAEC] text-[#17191C] shadow-xs'
            : isDiscovered
              ? variant === 'light'
                ? 'opacity-85 group-hover:opacity-100 bg-[#E8F3EC] text-[#1C4D32] border border-[#4FA373]/45'
                : 'opacity-85 group-hover:opacity-100 bg-[#191B1E]/95 text-[#4FA373] border border-[#4FA373]/40'
              : variant === 'light'
                ? 'opacity-55 group-hover:opacity-100 group-focus-visible:opacity-100 bg-[#17191C]/90 text-[#F2F2F0] shadow-xs'
                : 'opacity-55 group-hover:opacity-100 group-focus-visible:opacity-100 bg-[#222529]/95 text-[#E9EAEC] border border-[#383D42] shadow-xs'
        }`}
      >
        {isRegistered ? (
          <>
            <BookmarkCheck className="w-2.5 h-2.5 shrink-0" />
            <span>{lang === 'en' ? 'Pinned' : 'Fixada'}</span>
          </>
        ) : isDiscovered ? (
          <>
            <Check className="w-2.5 h-2.5 shrink-0" />
            <span>{lang === 'en' ? 'Inspected' : 'Lida'}</span>
          </>
        ) : (
          <Search className="w-2.5 h-2.5 shrink-0" />
        )}
      </span>
    </button>
  );
}
