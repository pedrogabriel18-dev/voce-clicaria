import { ArrowUpRight, Compass, Flag, Layers, MessageSquareQuote } from 'lucide-react';
import { deriveCharacterMood } from '../../art/pixelPortraits';
import { useTranslation } from '../../i18n';
import { useGameStore } from '../../store/useGameStore';
import type { CaseBriefingStructured, CaseDefinition } from '../../types/game';
import { PixelPortrait } from '../ui/PixelPortrait';

interface NotebookBriefingTabProps {
  caseDef: CaseDefinition;
  briefing: CaseBriefingStructured;
  onJumpToObjectives: () => void;
}

export function NotebookBriefingTab({
  caseDef,
  briefing,
  onJumpToObjectives,
}: NotebookBriefingTabProps) {
  const { t } = useTranslation();
  const activeInvestigation = useGameStore((s) => s.activeInvestigation);
  const openWindow = useGameStore((s) => s.openWindow);
  const switchApp = useGameStore((s) => s.switchApp);

  const caller =
    caseDef.characters.find((c) => c.id === caseDef.callerCharacterId) ?? caseDef.characters[0];

  const handleOpenStartingChannel = () => {
    switchApp(caseDef.defaultApp);
    openWindow(caseDef.defaultApp);
  };

  return (
    <div className="space-y-4">
      {/* Caller Note */}
      {caller && (
        <section
          aria-label={t.notebook.callerLabel}
          className="rounded-md border border-[#C6C9CE] bg-[#E2E5E9] p-4 space-y-2.5 shadow-xs"
        >
          <div className="flex items-center gap-3">
            <PixelPortrait
              characterId={caller.id}
              name={caller.name}
              imageUrl={caller.avatarImage}
              expression={deriveCharacterMood({
                characterId: caller.id,
                contactName: caller.name,
                caseDef,
                investigation: activeInvestigation,
              })}
              size={36}
              rounded="full"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-wider text-[#4A5058]">
                <MessageSquareQuote className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>{t.notebook.callerLabel}</span>
                {(() => {
                  const cleanedRole = caller.role.replace(
                    new RegExp(`^${t.notebook.callerLabel}\\s*[·/\\-]\\s*`, 'i'),
                    ''
                  );
                  return cleanedRole ? (
                    <>
                      <span aria-hidden="true">/</span>
                      <span className="truncate">{cleanedRole}</span>
                    </>
                  ) : null;
                })()}
              </div>
              <p className="text-sm font-semibold text-[#17191C] truncate">{caller.name}</p>
            </div>
          </div>
          <blockquote className="font-editorial text-[13.5px] leading-relaxed text-[#2B2F36] italic border-t border-[#C6C9CE] pt-2.5">
            &ldquo;{caseDef.callerQuote}&rdquo;
          </blockquote>
        </section>
      )}

      {/* Structured 3-Part Editorial Briefing */}
      <div className="divide-y divide-[#C6C9CE] border-y border-[#C6C9CE]">
        <section className="py-3.5 space-y-1.5">
          <h3 className="flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.12em] font-semibold text-[#4A5058]">
            <Layers className="w-3.5 h-3.5 text-[#17191C] shrink-0" aria-hidden="true" />
            <span>{t.notebook.situationLabel}</span>
          </h3>
          <p className="text-[13.5px] leading-relaxed text-[#17191C]">{briefing.situation}</p>
        </section>

        <section className="py-3.5 space-y-1.5">
          <h3 className="font-mono text-[10.5px] uppercase tracking-[0.12em] font-semibold text-[#4A5058]">
            {t.notebook.contextLabel}
          </h3>
          <p className="text-[13.5px] leading-relaxed text-[#2B2F36]">{briefing.context}</p>
        </section>

        <section className="py-3.5 space-y-1.5">
          <h3 className="flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.12em] font-semibold text-[#4A5058]">
            <Flag className="w-3.5 h-3.5 text-[#17191C] shrink-0" aria-hidden="true" />
            <span>{t.notebook.goalLabel}</span>
          </h3>
          <p className="text-[13.5px] leading-relaxed text-[#17191C] font-medium">
            {briefing.goal}
          </p>
        </section>
      </div>

      {/* Starting Point & Direct Action */}
      <section className="rounded-md border border-[#C6C9CE] bg-[#E2E5E9] p-4 space-y-3 shadow-xs">
        <div className="space-y-1">
          <h3 className="flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.12em] font-semibold text-[#17191C]">
            <Compass className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{t.notebook.startingPointLabel}</span>
          </h3>
          <p className="text-[13px] leading-relaxed text-[#2B2F36]">{briefing.startingPoint}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleOpenStartingChannel}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-semibold bg-[#17191C] text-[#F2F2F0] hover:bg-[#292D32] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>
              {t.notebook.openStartingApp} ({t.appShortNames[caseDef.defaultApp]})
            </span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onJumpToObjectives}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-medium border border-[#858A90] bg-[#F7F8F9] text-[#17191C] hover:bg-[#DFE2E6] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>{t.notebook.tabObjectives}</span>
          </button>
        </div>
      </section>
    </div>
  );
}
