import {
  CheckCircle2,
  ChevronRight,
  Compass,
  Lightbulb,
  MessageCircleQuestion,
  NotebookPen,
  RotateCcw,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import { deriveCharacterMood } from '../../art/pixelPortraits';
import { getProgressiveCaseHint } from '../../engine/caseEngine';
import { useTranslation } from '../../i18n';
import { useGameStore } from '../../store/useGameStore';
import type { CaseDefinition, WorkingHypothesis } from '../../types/game';
import { PixelPortrait } from '../ui/PixelPortrait';

interface DossierPanelProps {
  caseDef: CaseDefinition;
}

const HYPOTHESIS_ORDER: WorkingHypothesis[] = [
  'fraud',
  'legitimate',
  'misunderstanding',
  'insufficient',
];

export function DossierPanel({ caseDef }: DossierPanelProps) {
  const startCase = useGameStore((s) => s.startCase);
  const openWindow = useGameStore((s) => s.openWindow);
  const activeInvestigation = useGameStore((s) => s.activeInvestigation);
  const setWorkingHypothesis = useGameStore((s) => s.setWorkingHypothesis);
  const setHypothesisNote = useGameStore((s) => s.setHypothesisNote);
  const advanceHintTier = useGameStore((s) => s.advanceHintTier);
  const [confirmRestart, setConfirmRestart] = useState(false);
  const [hintsExpanded, setHintsExpanded] = useState(false);
  const { lang, t } = useTranslation();

  const caller = caseDef.characters.find((c) => c.id === caseDef.callerCharacterId);
  const discoveredCount = activeInvestigation?.discoveredEvidenceIds.length ?? 0;
  const registeredCount = activeInvestigation?.registeredEvidenceIds.length ?? 0;
  const visitedApps = activeInvestigation?.visitedApps ?? [caseDef.defaultApp];
  const hintTier = activeInvestigation?.hintTier ?? 0;

  const unlockedHints =
    activeInvestigation && hintTier > 0
      ? ([1, 2, 3] as const)
          .filter((tier) => tier <= hintTier)
          .map((tier) =>
            getProgressiveCaseHint(
              caseDef,
              {
                visitedApps,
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

  return (
    <div className="space-y-5 text-sm text-[#F2F2F0]">
      <section className="space-y-2 pb-4 border-b border-[#383D42]">
        <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#858A90]">
          <span>{caseDef.categoryLabel}</span>
          <span>{caseDef.difficulty}</span>
        </div>
        <h2 className="text-base font-display font-bold tracking-tight text-[#F2F2F0]">
          {t.workbench.dossierContextTitle}
        </h2>
        <p className="text-xs text-[#B4B7BA] leading-relaxed">{caseDef.briefing}</p>
      </section>

      {caseDef.protagonistNote && (
        <section className="bg-[#ECEEF1] border border-[#C6C9CE] rounded-md p-4 space-y-1.5 shadow-sm">
          <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider font-semibold text-[#4A5058]">
            <span className="inline-flex items-center gap-1.5">
              <NotebookPen className="w-3.5 h-3.5 shrink-0 text-[#4A5058]" aria-hidden="true" />
              <span>{t.workbench.protagonistNoteLabel}</span>
            </span>
            <span className="w-6 h-1.5 bg-[#858A90]/60 rounded-full" aria-hidden="true" />
          </div>
          <p className="text-xs text-[#17191C] leading-relaxed">{caseDef.protagonistNote}</p>
        </section>
      )}

      {caller && (
        <section className="bg-[#222529] border border-[#383D42] rounded-lg p-4 space-y-2.5">
          <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#F2F2F0]">
            <div className="flex items-center gap-2.5 min-w-0">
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
                size={34}
                rounded="full"
              />
              <div className="min-w-0">
                <p className="truncate font-semibold text-[#F2F2F0]">{caller.name}</p>
                <p className="text-[10px] font-mono uppercase tracking-wider text-[#B4B7BA] truncate">
                  {t.workbench.callerRequestPrefix}
                </p>
              </div>
            </div>
            <MessageCircleQuestion
              className="w-4 h-4 shrink-0 text-[#E9EAEC]"
              aria-hidden="true"
            />
          </div>
          <blockquote className="font-editorial text-xs text-[#B4B7BA] leading-relaxed italic bg-[#111214] border border-[#383D42] rounded-md px-3 py-2.5">
            &ldquo;{caseDef.callerQuote}&rdquo;
          </blockquote>
        </section>
      )}

      {/* Case Channels / Source Coverage */}
      <section className="space-y-2">
        <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.12em] font-semibold text-[#B4B7BA]">
          <Compass className="w-3.5 h-3.5 text-[#E9EAEC]" aria-hidden="true" />
          <span>{t.workbench.sourceCoverageTitle}</span>
        </div>
        <div className="grid grid-cols-2 border border-[#383D42] rounded-lg divide-x divide-y divide-[#383D42]/60 overflow-hidden bg-[#111214]">
          {caseDef.apps.map((appId) => {
            const isVisited = visitedApps.includes(appId);
            return (
              <button
                key={appId}
                type="button"
                onClick={() => openWindow(appId)}
                className="flex items-center justify-between gap-2 px-3 py-2 hover:bg-white/[0.06] text-left transition-colors cursor-pointer"
              >
                <span className="text-[11px] font-medium text-[#F2F2F0] truncate">
                  {t.appShortNames[appId]}
                </span>
                <span
                  className={`inline-flex items-center gap-1 font-mono text-[10px] shrink-0 ${
                    isVisited ? 'text-[#4FA373]' : 'text-[#858A90]'
                  }`}
                >
                  {isVisited && <CheckCircle2 className="w-3 h-3" aria-hidden="true" />}
                  <span>
                    {isVisited ? t.workbench.sourceVisited : t.workbench.sourceUnopened}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Working Hypothesis & Scratchpad */}
      {activeInvestigation && (
        <section className="border border-[#383D42] rounded-lg p-4 space-y-2.5 bg-[#111214]">
          <div>
            <h3 className="font-mono text-[10.5px] uppercase tracking-[0.12em] font-semibold text-[#F2F2F0]">
              {t.workbench.hypothesisTitle}
            </h3>
            <p className="text-[11px] text-[#858A90] mt-0.5 leading-snug">
              {t.workbench.hypothesisSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            {HYPOTHESIS_ORDER.map((hyp) => {
              const active = activeInvestigation.workingHypothesis === hyp;
              return (
                <button
                  key={hyp}
                  type="button"
                  onClick={() => setWorkingHypothesis(active ? null : hyp)}
                  className={`px-2.5 py-1.5 rounded-md border text-[11px] font-medium text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#E9EAEC] border-[#E9EAEC] text-[#17191C] font-semibold'
                      : 'bg-[#222529] border-[#383D42] text-[#B4B7BA] hover:text-[#F2F2F0]'
                  }`}
                >
                  {t.workbench.hypothesisOptions[hyp]}
                </button>
              );
            })}
          </div>

          <textarea
            rows={2}
            value={activeInvestigation.hypothesisNote}
            onChange={(e) => setHypothesisNote(e.target.value)}
            placeholder={t.workbench.hypothesisNotePlaceholder}
            aria-label={t.workbench.hypothesisTitle}
            className="w-full bg-[#191B1E] border border-[#383D42] rounded-md px-3 py-2 text-xs text-[#F2F2F0] placeholder:text-[#858A90] focus:border-[#E9EAEC] focus:outline-none resize-none"
          />
        </section>
      )}

      {/* Progressive Non-Spoiler Field Guidance */}
      {activeInvestigation && (
        <section className="border border-[#383D42] rounded-lg bg-[#111214] overflow-hidden">
          <button
            type="button"
            onClick={() => setHintsExpanded((v) => !v)}
            className="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 text-xs font-semibold text-[#F2F2F0] hover:bg-white/[0.04] cursor-pointer"
          >
            <span className="inline-flex items-center gap-1.5">
              <Lightbulb className="w-3.5 h-3.5 text-[#E9EAEC]" aria-hidden="true" />
              <span>{t.workbench.hintTitle}</span>
            </span>
            <ChevronRight
              className={`w-3.5 h-3.5 text-[#858A90] transition-transform ${
                hintsExpanded ? 'rotate-90' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          {hintsExpanded && (
            <div className="border-t border-[#383D42] divide-y divide-[#383D42]/60">
              {unlockedHints.map((hint) => (
                <div key={hint.tier} className="px-3.5 py-3 space-y-1">
                  <p className="font-mono text-[11px] font-semibold text-[#E9EAEC]">
                    {hint.title}
                  </p>
                  <p className="text-xs text-[#B4B7BA] leading-relaxed">{hint.body}</p>
                  {hint.targetApp && (
                    <button
                      type="button"
                      onClick={() => openWindow(hint.targetApp!)}
                      className="text-[11px] font-medium text-[#E9EAEC] hover:underline cursor-pointer"
                    >
                      {t.common.open}: {t.appShortNames[hint.targetApp]}
                    </button>
                  )}
                </div>
              ))}

              <div className="px-3.5 py-2.5">
                {hintTier < 3 ? (
                  <button
                    type="button"
                    onClick={advanceHintTier}
                    className="w-full py-2 px-3 rounded-md bg-[#222529] hover:bg-[#292D32] border border-[#383D42] text-xs font-medium text-[#F2F2F0] transition-colors cursor-pointer"
                  >
                    {hintTier === 0
                      ? t.workbench.hintShowBtn
                      : `${t.workbench.hintNextBtn} (${hintTier + 1}/3)`}
                  </button>
                ) : (
                  <p className="text-[11px] text-[#858A90]">{t.workbench.hintMaxReached}</p>
                )}
              </div>
            </div>
          )}
        </section>
      )}

      <section className="space-y-2">
        <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.12em] font-semibold text-[#B4B7BA]">
          <Users className="w-3.5 h-3.5 text-[#858A90]" aria-hidden="true" />
          <span>{t.workbench.involvedPeopleTitle}</span>
        </div>
        <div className="border border-[#383D42] rounded-lg divide-y divide-[#383D42]/60 bg-[#111214] overflow-hidden">
          {caseDef.characters.map((char) => (
            <div key={char.id} className="flex items-start gap-3 p-3.5">
              <PixelPortrait
                characterId={char.id}
                name={char.name}
                imageUrl={char.avatarImage}
                expression={deriveCharacterMood({
                  characterId: char.id,
                  contactName: char.name,
                  caseDef,
                  investigation: activeInvestigation,
                })}
                size={36}
                rounded="full"
              />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#F2F2F0]">{char.name}</p>
                <p className="text-[11px] text-[#B4B7BA]">{char.role}</p>
                <p className="text-[11px] text-[#858A90] mt-1 leading-snug">
                  {char.personality}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="border border-[#383D42] rounded-lg bg-[#111214] overflow-hidden">
        <div className="px-3.5 py-2 border-b border-[#383D42] bg-[#222529]">
          <h3 className="font-mono text-[10.5px] uppercase tracking-[0.12em] font-semibold text-[#B4B7BA]">
            {t.workbench.progressLabel}
          </h3>
        </div>
        <div className="grid grid-cols-2 divide-x divide-[#383D42] font-mono tabular-nums">
          <div className="p-3">
            <p className="text-lg font-bold text-[#F2F2F0]">{discoveredCount}</p>
            <p className="text-[11px] text-[#858A90] font-sans">{t.workbench.evidencesFound}</p>
          </div>
          <div className="p-3">
            <p className="text-lg font-bold text-[#E9EAEC]">{registeredCount}</p>
            <p className="text-[11px] text-[#858A90] font-sans">{t.workbench.evidencesPinned}</p>
          </div>
        </div>
      </section>

      <div className="pt-2 border-t border-[#383D42] flex items-center justify-between gap-2">
        {!confirmRestart ? (
          <button
            type="button"
            onClick={() => setConfirmRestart(true)}
            className="inline-flex items-center gap-1.5 text-xs text-[#858A90] hover:text-[#F2F2F0] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.workbench.restartCaseBtn}</span>
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                startCase(caseDef.id, true);
                setConfirmRestart(false);
              }}
              className="px-3 py-1.5 rounded-md bg-[#E9EAEC] hover:bg-white text-[#17191C] text-xs font-semibold transition-colors cursor-pointer"
            >
              {t.workbench.confirmRestartBtn}
            </button>
            <button
              type="button"
              onClick={() => setConfirmRestart(false)}
              className="px-3 py-1.5 rounded-md bg-[#222529] border border-[#383D42] text-[#B4B7BA] hover:text-[#F2F2F0] text-xs transition-colors cursor-pointer"
            >
              {t.common.cancel}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
