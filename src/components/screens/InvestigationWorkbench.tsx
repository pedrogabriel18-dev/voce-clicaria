import { BookOpen, Gavel, Globe, Lightbulb, Pause, Wrench } from 'lucide-react';
import { useEffect, useState } from 'react';
import { getCaseById, TUTORIAL_CASE_ID } from '../../data/cases';
import { evaluateCaseNotebook } from '../../engine/notebookEngine';
import { localizeCase, useTranslation } from '../../i18n';
import { useGameStore } from '../../store/useGameStore';
import type { CaseAppId, WindowId } from '../../types/game';
import { BrowserApp } from '../apps/BrowserApp';
import { CreatorApp } from '../apps/CreatorApp';
import { EmailApp } from '../apps/EmailApp';
import { FilesApp } from '../apps/FilesApp';
import { MessagesApp } from '../apps/MessagesApp';
import { NotesApp } from '../apps/NotesApp';
import { PulsoApp } from '../apps/PulsoApp';
import { RecordsApp } from '../apps/RecordsApp';
import { RelanceApp } from '../apps/RelanceApp';
import { SocialApp } from '../apps/SocialApp';
import { SystemSettingsApp } from '../apps/SystemSettingsApp';
import { VideoPlatformApp } from '../apps/VideoPlatformApp';
import { WorkstationShell } from '../desktop/WorkstationShell';
import { InvestigationNotebook } from '../notebook/InvestigationNotebook';
import { usePhoneBadgeCounts } from '../phone/PhoneDevice';
import { HandsetTrayIcon } from '../phone/PhoneIcons';
import { DossierPanel } from '../tools/DossierPanel';
import { EvidencePanel } from '../tools/EvidencePanel';
import { ToolsPanel } from '../tools/ToolsPanel';
import { AppIcon } from '../ui/AppIcon';
import { InspectorModal } from '../ui/InspectorModal';
import { OnboardingCoachBar } from '../ui/OnboardingCoachBar';
import { TutorialCoachPanel } from '../ui/TutorialCoachPanel';
import { DecisionModal } from './DecisionModal';
import { PauseModal } from './PauseModal';

export function InvestigationWorkbench() {
  const activeInvestigation = useGameStore((s) => s.activeInvestigation);
  const playerProfile = useGameStore((s) => s.playerProfile);
  const rightPanelTab = useGameStore((s) => s.rightPanelTab);
  const setRightPanelTab = useGameStore((s) => s.setRightPanelTab);
  const switchApp = useGameStore((s) => s.switchApp);
  const openWindow = useGameStore((s) => s.openWindow);
  const minimizeWindow = useGameStore((s) => s.minimizeWindow);
  const setDecisionModalOpen = useGameStore((s) => s.setDecisionModalOpen);
  const setPauseModalOpen = useGameStore((s) => s.setPauseModalOpen);
  const setNotificationDrawerOpen = useGameStore((s) => s.setNotificationDrawerOpen);
  const settings = useGameStore((s) => s.settings);
  const setLanguage = useGameStore((s) => s.setLanguage);
  const isDecisionModalOpen = useGameStore((s) => s.isDecisionModalOpen);
  const isSettingsModalOpen = useGameStore((s) => s.isSettingsModalOpen);
  const isPersonalizeModalOpen = useGameStore((s) => s.isPersonalizeModalOpen);
  const isProfileModalOpen = useGameStore((s) => s.isProfileModalOpen);
  const isPauseModalOpen = useGameStore((s) => s.isPauseModalOpen);
  const worldState = useGameStore((s) => s.worldState);
  const reports = useGameStore((s) => s.reports);
  const openNotebook = useGameStore((s) => s.openNotebook);
  const advanceHintTier = useGameStore((s) => s.advanceHintTier);
  const phoneState = useGameStore((s) => s.phoneState);
  const togglePhone = useGameStore((s) => s.togglePhone);
  const setPhoneOpen = useGameStore((s) => s.setPhoneOpen);
  const goPhoneHome = useGameStore((s) => s.goPhoneHome);
  const { lang, t } = useTranslation();

  const [mobileView, setMobileView] = useState<'app' | 'notebook' | 'panel'>('app');

  const rawCase = activeInvestigation ? getCaseById(activeInvestigation.caseId) : undefined;
  const caseDef = rawCase ? localizeCase(rawCase, lang, playerProfile.displayName) : undefined;
  const { totalAlertBadge } = usePhoneBadgeCounts(caseDef);
  const notebookSnapshot =
    caseDef && activeInvestigation
      ? evaluateCaseNotebook(
          caseDef,
          activeInvestigation,
          worldState,
          reports,
          lang,
          playerProfile.displayName
        )
      : null;

  useEffect(() => {
    if (!caseDef || !activeInvestigation) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if (e.key === 'Escape') {
        if (
          isDecisionModalOpen ||
          isSettingsModalOpen ||
          isPersonalizeModalOpen ||
          isProfileModalOpen ||
          activeInvestigation.inspectedModalEvidenceId
        ) {
          return;
        }
        e.preventDefault();
        if (phoneState.isOpen) {
          if (
            phoneState.selectedContactId ||
            (phoneState.activeApp === 'messages' && phoneState.activeChatId) ||
            phoneState.activeApp !== 'home'
          ) {
            goPhoneHome();
          } else {
            setPhoneOpen(false);
          }
          return;
        }
        setNotificationDrawerOpen(false);
        setPauseModalOpen(!isPauseModalOpen);
        return;
      }

      if (
        isInput ||
        isDecisionModalOpen ||
        isSettingsModalOpen ||
        isPersonalizeModalOpen ||
        isProfileModalOpen ||
        isPauseModalOpen ||
        activeInvestigation.inspectedModalEvidenceId
      ) {
        return;
      }

      const num = Number(e.key);
      if (num >= 1 && num <= caseDef.apps.length) {
        switchApp(caseDef.apps[num - 1]);
        return;
      }

      const lower = e.key.toLowerCase();
      if (lower === 'd') setRightPanelTab('dossier');
      if (lower === 'f') setRightPanelTab('tools');
      if (lower === 'e') setRightPanelTab('evidence');
      if (lower === 'p') {
        e.preventDefault();
        togglePhone();
      }
      if (lower === 'n') {
        e.preventDefault();
        const isNotebookOpen = activeInvestigation.openWindows.includes('notebook');
        const isNotebookMin = activeInvestigation.minimizedWindows.includes('notebook');
        const isNotebookTop =
          activeInvestigation.windowOrder[activeInvestigation.windowOrder.length - 1] ===
          'notebook';
        if (isNotebookOpen && !isNotebookMin && isNotebookTop) {
          minimizeWindow('notebook');
        } else {
          openNotebook();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    caseDef,
    activeInvestigation,
    isDecisionModalOpen,
    isSettingsModalOpen,
    isPersonalizeModalOpen,
    isProfileModalOpen,
    isPauseModalOpen,
    phoneState.isOpen,
    phoneState.activeApp,
    phoneState.activeChatId,
    phoneState.selectedContactId,
    switchApp,
    setRightPanelTab,
    setPauseModalOpen,
    setNotificationDrawerOpen,
    minimizeWindow,
    openNotebook,
    togglePhone,
    goPhoneHome,
    setPhoneOpen,
  ]);

  if (!caseDef || !activeInvestigation) {
    return null;
  }

  const desktopIcons: WindowId[] = [...caseDef.apps, 'notebook', 'dossier', 'tools', 'evidence'];
  const launcherExtraApps: WindowId[] = [
    ...(['notes', 'videos', 'pulse', 'relance', 'files', 'creator'] as WindowId[]).filter(
      (id) => !caseDef.apps.includes(id as CaseAppId)
    ),
    'settings',
  ];
  const topWindowId =
    activeInvestigation.windowOrder[activeInvestigation.windowOrder.length - 1];
  const isNotebookVisible =
    activeInvestigation.openWindows.includes('notebook') &&
    !activeInvestigation.minimizedWindows.includes('notebook');

  const renderWindowContent = (winId: WindowId) => {
    switch (winId) {
      case 'messages':
        return <MessagesApp caseDef={caseDef} />;
      case 'email':
        return <EmailApp caseDef={caseDef} />;
      case 'browser':
        return <BrowserApp caseDef={caseDef} />;
      case 'social':
        return <SocialApp caseDef={caseDef} />;
      case 'pulse':
        return <PulsoApp />;
      case 'relance':
        return <RelanceApp />;
      case 'records':
        return <RecordsApp caseDef={caseDef} />;
      case 'videos':
        return <VideoPlatformApp caseDef={caseDef} />;
      case 'files':
        return <FilesApp caseDef={caseDef} />;
      case 'notes':
        return <NotesApp />;
      case 'creator':
        return <CreatorApp />;
      case 'notebook':
        return <InvestigationNotebook caseDef={caseDef} />;
      case 'dossier':
        return (
          <div className="flex-1 overflow-y-auto p-5 bg-[#191B1E]">
            <DossierPanel caseDef={caseDef} />
          </div>
        );
      case 'tools':
        return (
          <div className="flex-1 overflow-y-auto p-5 bg-[#191B1E]">
            <ToolsPanel caseDef={caseDef} />
          </div>
        );
      case 'evidence':
        return (
          <div className="flex-1 overflow-y-auto p-5 bg-[#191B1E]">
            <EvidencePanel caseDef={caseDef} />
          </div>
        );
      case 'settings':
        return <SystemSettingsApp />;
    }
  };

  return (
    <WorkstationShell
      mode="investigation"
      caseDef={caseDef}
      desktopState={activeInvestigation}
      desktopIcons={desktopIcons}
      launcherExtraApps={launcherExtraApps}
      launcherSectionLabel={t.desktop.openCaseApps}
      launcherSecondaryLabel={t.desktop.launcherTitle}
      getIconBadge={(winId) =>
        winId === 'evidence' ? activeInvestigation.registeredEvidenceIds.length : 0
      }
      headerLeft={
        <>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] font-semibold shrink-0 text-[#B4B7BA]">
            {caseDef.id === TUTORIAL_CASE_ID
              ? t.tutorial.badgeLabel
              : caseDef.isBonus
                ? t.hub.bonusBadge
                : `${t.hub.caseNumberPrefix} ${String(caseDef.number).padStart(2, '0')}`}
          </span>
          <span className="hidden sm:inline text-[#4A5058] shrink-0" aria-hidden="true">
            /
          </span>
          <h1 className="hidden sm:block font-display font-semibold text-sm sm:text-base text-[#F2F2F0] truncate">
            {caseDef.title}
          </h1>
          <span className="hidden lg:inline text-xs text-[#858A90] truncate">
            · {caseDef.categoryLabel}
          </span>
        </>
      }
      headerRight={
        <>
          <span className="hidden md:inline-flex items-center gap-1.5 text-[11px] text-[#858A90] pr-2 mr-1 border-r border-[#383D42] tabular-nums">
            <span className="font-mono text-[#F2F2F0]">
              {activeInvestigation.discoveredEvidenceIds.length}
            </span>
            <span>{t.workbench.evidencesFound}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-[#E9EAEC]">
              {activeInvestigation.registeredEvidenceIds.length}
            </span>
            <span>{t.workbench.evidencesPinned}</span>
          </span>

          <button
            type="button"
            onClick={() => {
              if (isNotebookVisible && topWindowId === 'notebook') {
                minimizeWindow('notebook');
              } else {
                openNotebook();
              }
            }}
            title={`${t.notebook.windowTitle} (${t.notebook.shortcutHint})`}
            className={`hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
              isNotebookVisible
                ? 'bg-[#E9EAEC] text-[#17191C] border-[#E9EAEC] font-semibold'
                : 'bg-[#222529] hover:bg-[#292D32] border-[#383D42] text-[#F2F2F0]'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{t.notebook.hudButton}</span>
            {notebookSnapshot && (
              <span
                className={`font-mono text-[11px] tabular-nums ${
                  isNotebookVisible ? 'text-[#4A5058]' : 'text-[#858A90]'
                }`}
              >
                {notebookSnapshot.totalCompleted}/{notebookSnapshot.totalObjectives}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              if ((settings.hintsEnabled ?? true) && activeInvestigation.hintTier === 0) {
                advanceHintTier();
              }
              openNotebook('objectives');
              setMobileView('notebook');
            }}
            title={
              (settings.hintsEnabled ?? true)
                ? `${t.notebook.hintDrawerLabel} · ${t.notebook.hintZeroPenaltyNote}`
                : t.workbench.hintsDisabledNote
            }
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#222529] hover:bg-[#292D32] border border-[#383D42] text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
              (settings.hintsEnabled ?? true) ? 'text-[#F2F2F0]' : 'text-[#858A90]'
            }`}
          >
            <Lightbulb className="w-3.5 h-3.5 text-[#E9EAEC] shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">{t.notebook.hudHintBtn}</span>
          </button>

          <button
            type="button"
            onClick={() => setLanguage(lang === 'pt-BR' ? 'en' : 'pt-BR')}
            title={t.menu.languageHint}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#222529] hover:bg-[#292D32] border border-[#383D42] text-xs font-mono text-[#F2F2F0] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Globe className="w-3.5 h-3.5 text-[#858A90]" aria-hidden="true" />
            <span>{lang === 'pt-BR' ? 'PT' : 'EN'}</span>
          </button>

          <button
            type="button"
            onClick={() => setDecisionModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-md text-xs font-semibold bg-[#E9EAEC] hover:bg-white text-[#17191C] transition-colors cursor-pointer whitespace-nowrap shadow-xs"
          >
            <Gavel className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.desktop.submitVerdictBtn}</span>
          </button>

          <button
            type="button"
            onClick={() => setPauseModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#222529] hover:bg-[#292D32] border border-[#383D42] text-xs font-mono text-[#F2F2F0] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Pause className="w-3 h-3 text-[#858A90]" aria-hidden="true" />
            <span>ESC</span>
          </button>
        </>
      }
      extraTrayActions={
        <button
          type="button"
          onClick={() => openWindow('tools')}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#222529] hover:bg-[#292D32] border border-[#383D42] text-[11px] font-medium text-[#F2F2F0] cursor-pointer whitespace-nowrap"
        >
          <Wrench className="w-3 h-3 text-[#E9EAEC]" aria-hidden="true" />
          <span>{t.workbench.toolsTitle}</span>
        </button>
      }
      renderWindowContent={renderWindowContent}
      renderFloatingCoach={() =>
        caseDef.id === TUTORIAL_CASE_ID ? (
          <TutorialCoachPanel caseDef={caseDef} onMobileSwitchView={setMobileView} />
        ) : (
          <OnboardingCoachBar caseDef={caseDef} />
        )
      }
      renderMobileView={() => (
        <div className="flex-1 min-h-0 flex flex-col">
          <div className="shrink-0 flex border-b border-[#383D42] bg-[#191B1E]">
            <button
              type="button"
              onClick={() => setMobileView('app')}
              className={`flex-1 py-2.5 text-xs font-medium border-b-2 whitespace-nowrap ${
                mobileView === 'app' ? 'text-[#F2F2F0] border-[#E9EAEC]' : 'border-transparent text-[#858A90]'
              }`}
            >
              {t.desktop.openCaseApps}
            </button>
            <button
              type="button"
              onClick={() => setMobileView('notebook')}
              className={`flex-1 py-2.5 text-xs font-medium border-b-2 whitespace-nowrap ${
                mobileView === 'notebook' ? 'text-[#F2F2F0] border-[#E9EAEC]' : 'border-transparent text-[#858A90]'
              }`}
            >
              {t.notebook.hudButton}
              {notebookSnapshot
                ? ` (${notebookSnapshot.totalCompleted}/${notebookSnapshot.totalObjectives})`
                : ''}
            </button>
            <button
              type="button"
              onClick={() => setMobileView('panel')}
              className={`flex-1 py-2.5 text-xs font-medium border-b-2 whitespace-nowrap ${
                mobileView === 'panel' ? 'text-[#F2F2F0] border-[#E9EAEC]' : 'border-transparent text-[#858A90]'
              }`}
            >
              {t.workbench.toolsTitle} ({activeInvestigation.registeredEvidenceIds.length})
            </button>
            <button
              type="button"
              onClick={togglePhone}
              aria-label={t.phone.openPhoneBtn}
              className={`relative px-3 py-2.5 text-xs font-medium border-b-2 inline-flex items-center gap-1 whitespace-nowrap shrink-0 ${
                phoneState.isOpen ? 'text-[#F2F2F0] border-[#E9EAEC]' : 'border-transparent text-[#B4B7BA]'
              }`}
            >
              <HandsetTrayIcon active={phoneState.isOpen} />
              {totalAlertBadge > 0 && (
                <span className="min-w-[16px] h-4 px-1 rounded-full bg-[#E05252] text-white font-mono tabular-nums text-[10px] font-bold flex items-center justify-center">
                  {totalAlertBadge > 99 ? '99+' : totalAlertBadge}
                </span>
              )}
            </button>
          </div>

          {caseDef.id === TUTORIAL_CASE_ID && (
            <div className="shrink-0 px-2.5 pt-2 pb-1 bg-[#111214] border-b border-[#383D42]">
              <TutorialCoachPanel caseDef={caseDef} onMobileSwitchView={setMobileView} />
            </div>
          )}

          {mobileView === 'app' ? (
            <div className="flex-1 min-h-0 flex flex-col">
              {(settings.coachMarksEnabled ?? true) &&
                caseDef.id === 'case-01-oferta-imperdivel' && (
                  <div className="shrink-0 px-2.5 pt-2 bg-[#111214]">
                    <OnboardingCoachBar caseDef={caseDef} />
                  </div>
                )}
              <div className="shrink-0 flex gap-1.5 p-2 bg-[#111214] border-b border-[#383D42] overflow-x-auto">
                {caseDef.apps.map((appId: CaseAppId) => {
                  const active = activeInvestigation.activeApp === appId;
                  return (
                    <button
                      key={appId}
                      type="button"
                      onClick={() => switchApp(appId)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs shrink-0 ${
                        active
                          ? 'font-semibold bg-[#E9EAEC] text-[#17191C]'
                          : 'bg-[#222529] text-[#B4B7BA]'
                      }`}
                    >
                      <AppIcon id={appId} size="xs" />
                      <span>{t.appShortNames[appId]}</span>
                    </button>
                  );
                })}
              </div>
              <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
                {renderWindowContent(activeInvestigation.activeApp)}
              </div>
            </div>
          ) : mobileView === 'notebook' ? (
            <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
              <InvestigationNotebook caseDef={caseDef} />
            </div>
          ) : (
            <div className="flex-1 min-h-0 flex flex-col bg-[#191B1E]">
              <div className="shrink-0 grid grid-cols-3 border-b border-[#383D42]">
                {(['dossier', 'tools', 'evidence'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setRightPanelTab(tab)}
                    className={`py-2.5 text-xs font-medium border-b-2 ${
                      rightPanelTab === tab
                        ? 'text-[#F2F2F0] border-[#E9EAEC]'
                        : 'border-transparent text-[#858A90]'
                    }`}
                  >
                    {t.windowNames[tab]}
                  </button>
                ))}
              </div>
              <div className="flex-1 overflow-y-auto p-4">
                {rightPanelTab === 'dossier' && <DossierPanel caseDef={caseDef} />}
                {rightPanelTab === 'tools' && <ToolsPanel caseDef={caseDef} />}
                {rightPanelTab === 'evidence' && <EvidencePanel caseDef={caseDef} />}
              </div>
            </div>
          )}
        </div>
      )}
      overlays={
        <>
          <InspectorModal />
          <DecisionModal caseDef={caseDef} />
          <PauseModal caseDef={caseDef} />
        </>
      }
    />
  );
}
