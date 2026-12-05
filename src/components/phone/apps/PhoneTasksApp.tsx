import { ArrowUpRight, CheckCircle2, Circle } from 'lucide-react';
import { useState } from 'react';
import { derivePhoneTasks } from '../../../engine/phoneTasks';
import { useTranslation } from '../../../i18n';
import { useGameStore } from '../../../store/useGameStore';
import type { CaseDefinition } from '../../../types/game';

interface PhoneTasksAppProps {
  caseDef?: CaseDefinition | null;
}

export function PhoneTasksApp({ caseDef }: PhoneTasksAppProps) {
  const { lang, t } = useTranslation();
  const reports = useGameStore((s) => s.reports);
  const worldState = useGameStore((s) => s.worldState);
  const phoneState = useGameStore((s) => s.phoneState);
  const playerProfile = useGameStore((s) => s.playerProfile);
  const activeInvestigation = useGameStore((s) => s.activeInvestigation);
  const openPhoneApp = useGameStore((s) => s.openPhoneApp);
  const openPhoneChat = useGameStore((s) => s.openPhoneChat);
  const openPhoneSocialProfile = useGameStore((s) => s.openPhoneSocialProfile);
  const navigatePhoneBrowser = useGameStore((s) => s.navigatePhoneBrowser);
  const openWindow = useGameStore((s) => s.openWindow);
  const setActiveToolTab = useGameStore((s) => s.setActiveToolTab);
  const setScreen = useGameStore((s) => s.setScreen);
  const setPhoneOpen = useGameStore((s) => s.setPhoneOpen);

  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

  const tasks = derivePhoneTasks({
    lang,
    reports,
    worldState,
    phoneState,
    playerProfile,
    activeInvestigation,
    caseDef,
  });

  const doneCount = tasks.filter((task) => task.status === 'completed').length;
  const filtered =
    filter === 'all' ? tasks : tasks.filter((task) => task.status === filter);

  const handleTaskAction = (task: (typeof tasks)[number]) => {
    if (task.targetCaseId) {
      setPhoneOpen(false);
      setScreen('HUB');
      return;
    }
    if (task.targetPhoneApp === 'messages' && task.targetChatId) {
      openPhoneChat(task.targetChatId);
      return;
    }
    if (task.targetPhoneApp === 'social') {
      openPhoneSocialProfile(task.targetSocialProfileId ?? null);
      return;
    }
    if (task.targetPhoneApp === 'browser' && task.targetUrl) {
      navigatePhoneBrowser(task.targetUrl);
      return;
    }
    if (task.targetPhoneApp) {
      openPhoneApp(task.targetPhoneApp);
      return;
    }
    if (task.targetDesktopWindow) {
      if (task.targetToolTab) {
        setActiveToolTab(task.targetToolTab);
      }
      openWindow(task.targetDesktopWindow);
      setPhoneOpen(false);
      return;
    }
    if (task.targetDesktopApp) {
      openWindow(task.targetDesktopApp);
      setPhoneOpen(false);
    }
  };

  return (
    <div className="h-full flex flex-col bg-[#111214]">
      <div className="shrink-0 px-3 border-b border-[#383D42] bg-[#191B1E] flex items-center justify-between gap-2">
        <span className="text-[10px] font-mono uppercase tracking-[0.12em] text-[#858A90] py-2 tabular-nums">
          {activeInvestigation && caseDef
            ? t.phone.tasks.caseLabel
            : t.phone.tasks.freeRoamLabel}{' '}
          · {doneCount}/{tasks.length}
        </span>

        <div className="flex items-center gap-1">
          {(['all', 'active', 'completed'] as const).map((tab) => {
            const label =
              tab === 'all'
                ? t.phone.tasks.filterAll
                : tab === 'active'
                  ? t.phone.tasks.filterActive
                  : t.phone.tasks.filterDone;
            const active = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`px-2 py-2 text-[10px] font-medium border-b-2 cursor-pointer transition-colors whitespace-nowrap ${
                  active
                    ? 'border-[#E9EAEC] text-[#F2F2F0] font-semibold'
                    : 'border-transparent text-[#858A90] hover:text-[#F2F2F0]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {tasks.length > 0 && (
        <div className="h-[2px] w-full bg-[#222529] shrink-0">
          <div
            className="h-full bg-[#4FA373] transition-all duration-200"
            style={{ width: `${Math.round((doneCount / tasks.length) * 100)}%` }}
          />
        </div>
      )}

      <div className="flex-1 overflow-y-auto p-2.5">
        {filtered.length === 0 ? (
          <p className="p-6 text-center text-xs text-[#858A90]">
            {filter === 'completed'
              ? t.phone.tasks.emptyDone
              : t.phone.tasks.emptyActive}
          </p>
        ) : (
          <div className="bg-[#191B1E] border border-[#383D42] rounded-xl divide-y divide-[#383D42]/60 overflow-hidden">
            {filtered.map((task) => {
              const done = task.status === 'completed';
              const hasAction = Boolean(
                task.targetCaseId ||
                  task.targetPhoneApp ||
                  task.targetDesktopWindow ||
                  task.targetDesktopApp
              );
              return (
                <div
                  key={task.id}
                  className={`p-3 transition-colors ${
                    done ? 'bg-[#161B19]' : ''
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {done ? (
                      <CheckCircle2
                        className="w-4 h-4 text-[#4FA373] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    ) : (
                      <Circle
                        className="w-4 h-4 text-[#858A90] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p
                          className={`text-xs font-semibold leading-snug ${
                            done ? 'text-[#4FA373] line-through decoration-[#4FA373]/50' : 'text-[#F2F2F0]'
                          }`}
                        >
                          {task.title}
                        </p>
                        {task.progressLabel && (
                          <span className="text-[10px] font-mono tabular-nums text-[#858A90] shrink-0">
                            {task.progressLabel}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-[#B4B7BA] leading-snug mt-1">
                        {task.description}
                      </p>
                      <div className="mt-2 flex items-center justify-between gap-2">
                        {task.optional ? (
                          <span className="text-[10px] font-mono text-[#858A90]">
                            ({t.common.optional})
                          </span>
                        ) : (
                          <span />
                        )}
                        {hasAction && !done && (
                          <button
                            type="button"
                            onClick={() => handleTaskAction(task)}
                            className="inline-flex items-center gap-1 text-[11px] font-medium text-[#E9EAEC] hover:underline cursor-pointer"
                          >
                            <span>
                              {task.targetCaseId
                                ? t.phone.tasks.openHubCase
                                : t.phone.tasks.openTarget}
                            </span>
                            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
