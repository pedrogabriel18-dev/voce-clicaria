import { BookOpen, CheckSquare, NotebookPen } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { soundEngine } from '../../audio/soundEngine';
import { evaluateCaseNotebook } from '../../engine/notebookEngine';
import { useTranslation } from '../../i18n';
import { useGameStore } from '../../store/useGameStore';
import type { CaseDefinition, NotebookTabId } from '../../types/game';
import { NotebookBriefingTab } from './NotebookBriefingTab';
import { NotebookNotesTab } from './NotebookNotesTab';
import { NotebookObjectivesTab } from './NotebookObjectivesTab';

interface InvestigationNotebookProps {
  caseDef: CaseDefinition;
}

export function InvestigationNotebook({ caseDef }: InvestigationNotebookProps) {
  const { lang, t } = useTranslation();
  const activeInvestigation = useGameStore((s) => s.activeInvestigation);
  const worldState = useGameStore((s) => s.worldState);
  const reports = useGameStore((s) => s.reports);
  const playerProfile = useGameStore((s) => s.playerProfile);
  const activeNotebookTab = useGameStore((s) => s.activeNotebookTab);
  const setNotebookTab = useGameStore((s) => s.setNotebookTab);
  const reducedMotion = useGameStore((s) => s.settings.reducedMotion);

  if (!activeInvestigation) return null;

  const snapshot = evaluateCaseNotebook(
    caseDef,
    activeInvestigation,
    worldState,
    reports,
    lang,
    playerProfile.displayName
  );

  const progressPct =
    snapshot.totalObjectives > 0
      ? Math.round((snapshot.totalCompleted / snapshot.totalObjectives) * 100)
      : 0;

  const handleSelectTab = (tab: NotebookTabId) => {
    if (tab === activeNotebookTab) return;
    soundEngine.playNotebookPage();
    setNotebookTab(tab);
  };

  const tabs: Array<{
    id: NotebookTabId;
    label: string;
    icon: typeof BookOpen;
    meta?: string;
  }> = [
    { id: 'briefing', label: t.notebook.tabBriefing, icon: BookOpen },
    {
      id: 'objectives',
      label: t.notebook.tabObjectives,
      icon: CheckSquare,
      meta: `${snapshot.totalCompleted}/${snapshot.totalObjectives}`,
    },
    { id: 'notes', label: t.notebook.tabNotes, icon: NotebookPen },
  ];

  return (
    <div className="flex-1 min-h-0 flex flex-col bg-[#ECEEF1] text-[#17191C] select-text">
      {/* Dark Graphite Field Book Header */}
      <header className="shrink-0 bg-[#191B1E] text-[#F2F2F0] border-b border-[#383D42] px-4 pt-3.5 pb-0 space-y-2.5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 space-y-0.5">
            <div className="flex items-center gap-1.5 text-[10.5px] font-mono uppercase tracking-[0.12em] text-[#B4B7BA]">
              <span className="text-[#E9EAEC]">
                {caseDef.isBonus
                  ? t.hub.bonusBadge
                  : `${t.hub.caseNumberPrefix} ${String(caseDef.number).padStart(2, '0')}`}
              </span>
              <span aria-hidden="true">/</span>
              <span className="truncate">{caseDef.categoryLabel}</span>
            </div>
            <h2 className="font-display text-base font-bold tracking-tight text-[#F2F2F0] truncate">
              {caseDef.title}
            </h2>
          </div>

          <div className="text-right shrink-0">
            <p className="font-mono text-xs font-semibold tabular-nums text-[#F2F2F0]">
              {snapshot.totalCompleted}/{snapshot.totalObjectives}
            </p>
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#858A90]">
              {t.notebook.progressSummary}
            </p>
          </div>
        </div>

        {/* Hairline Progress Bar */}
        <div
          className="h-1 w-full rounded-full bg-white/10 overflow-hidden"
          role="progressbar"
          aria-valuenow={progressPct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={t.notebook.tabObjectives}
        >
          <motion.div
            className="h-full rounded-full bg-[#E9EAEC]"
            initial={false}
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: reducedMotion ? 0 : 0.25, ease: 'easeOut' }}
          />
        </div>

        {/* Physical Binder Tabs */}
        <div
          role="tablist"
          aria-label={t.notebook.windowTitle}
          className="grid grid-cols-3 gap-1 pt-0.5"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeNotebookTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => handleSelectTab(tab.id)}
                className={`inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-t-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 border-t border-x ${
                  active
                    ? 'bg-[#ECEEF1] text-[#17191C] border-[#C6C9CE] font-semibold -mb-px'
                    : 'bg-[#111214] text-[#858A90] border-[#383D42] hover:text-[#F2F2F0] hover:bg-[#222529]'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{tab.label}</span>
                {tab.meta && (
                  <span
                    className={`font-mono text-[10.5px] tabular-nums ${
                      active ? 'text-[#4A5058]' : 'text-[#858A90]'
                    }`}
                  >
                    {tab.meta}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </header>

      {/* Neutral Paper Content Body */}
      <div className="flex-1 min-h-0 overflow-y-auto p-4">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeNotebookTab}
            initial={reducedMotion ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: reducedMotion ? 0 : 0.14 }}
            className="h-full"
          >
            {activeNotebookTab === 'briefing' && (
              <NotebookBriefingTab
                caseDef={caseDef}
                briefing={snapshot.briefing}
                onJumpToObjectives={() => handleSelectTab('objectives')}
              />
            )}
            {activeNotebookTab === 'objectives' && (
              <NotebookObjectivesTab caseDef={caseDef} snapshot={snapshot} />
            )}
            {activeNotebookTab === 'notes' && <NotebookNotesTab caseDef={caseDef} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
