import { FolderOpen, Globe, Home, Palette, Sparkles, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { soundEngine } from '../../audio/soundEngine';
import { useTranslation } from '../../i18n';
import { useGameStore } from '../../store/useGameStore';
import type { AppId, WindowId } from '../../types/game';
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
import { usePhoneBadgeCounts } from '../phone/PhoneDevice';
import { HandsetTrayIcon } from '../phone/PhoneIcons';
import { AppIcon } from '../ui/AppIcon';

const DESKTOP_APPS: AppId[] = [
  'videos',
  'browser',
  'messages',
  'email',
  'social',
  'pulse',
  'relance',
  'notes',
  'files',
  'records',
  'creator',
];

const FREE_ROAM_ICONS: WindowId[] = [...DESKTOP_APPS, 'settings'];

export function PersonalDesktopScreen() {
  const desktop = useGameStore((s) => s.freeRoamDesktop);
  const playerProfile = useGameStore((s) => s.playerProfile);
  const settings = useGameStore((s) => s.settings);
  const reports = useGameStore((s) => s.reports);
  const switchApp = useGameStore((s) => s.switchApp);
  const setLanguage = useGameStore((s) => s.setLanguage);
  const setPersonalizeModalOpen = useGameStore((s) => s.setPersonalizeModalOpen);
  const setScreen = useGameStore((s) => s.setScreen);
  const phoneState = useGameStore((s) => s.phoneState);
  const togglePhone = useGameStore((s) => s.togglePhone);
  const setPhoneOpen = useGameStore((s) => s.setPhoneOpen);
  const goPhoneHome = useGameStore((s) => s.goPhoneHome);
  const isSettingsModalOpen = useGameStore((s) => s.isSettingsModalOpen);
  const isPersonalizeModalOpen = useGameStore((s) => s.isPersonalizeModalOpen);
  const isProfileModalOpen = useGameStore((s) => s.isProfileModalOpen);
  const isPauseModalOpen = useGameStore((s) => s.isPauseModalOpen);
  const completedCoachMarks = useGameStore((s) => s.completedCoachMarks);
  const completeCoachMark = useGameStore((s) => s.completeCoachMark);
  const { lang, t } = useTranslation();
  const { totalAlertBadge } = usePhoneBadgeCounts();

  const [deskPeekOpen, setDeskPeekOpen] = useState(false);

  const showFreeRoamTip =
    settings.coachMarksEnabled !== false && !completedCoachMarks.includes('freeroam-tip');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (
        isSettingsModalOpen ||
        isPersonalizeModalOpen ||
        isProfileModalOpen ||
        isPauseModalOpen
      ) {
        return;
      }
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        target?.isContentEditable
      ) {
        return;
      }

      if (e.key === 'p' || e.key === 'P') {
        e.preventDefault();
        togglePhone();
      } else if (e.key === 'Escape') {
        if (phoneState.isOpen) {
          e.preventDefault();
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
        if (deskPeekOpen) {
          e.preventDefault();
          setDeskPeekOpen(false);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    isSettingsModalOpen,
    isPersonalizeModalOpen,
    isProfileModalOpen,
    isPauseModalOpen,
    phoneState.isOpen,
    phoneState.activeApp,
    phoneState.activeChatId,
    phoneState.selectedContactId,
    deskPeekOpen,
    togglePhone,
    goPhoneHome,
    setPhoneOpen,
  ]);

  const renderAppContent = (winId: WindowId) => {
    switch (winId) {
      case 'videos':
        return <VideoPlatformApp />;
      case 'browser':
        return <BrowserApp />;
      case 'messages':
        return <MessagesApp />;
      case 'email':
        return <EmailApp />;
      case 'social':
        return <SocialApp />;
      case 'pulse':
        return <PulsoApp />;
      case 'relance':
        return <RelanceApp />;
      case 'notes':
        return <NotesApp />;
      case 'files':
        return <FilesApp />;
      case 'records':
        return <RecordsApp />;
      case 'creator':
        return <CreatorApp />;
      case 'settings':
        return <SystemSettingsApp />;
      default:
        return null;
    }
  };

  return (
    <WorkstationShell
      mode="free-roam"
      desktopState={desktop}
      desktopIcons={FREE_ROAM_ICONS}
      launcherSectionLabel={t.desktop.launcherTitle}
      getWindowTitle={(winId) => t.appShortNames[winId as AppId] ?? t.windowNames[winId]}
      deskPeekOpen={deskPeekOpen}
      onToggleDeskPeek={setDeskPeekOpen}
      solvedCount={Object.keys(reports).length}
      headerLeft={
        <>
          <span
            className="font-mono text-[10px] uppercase tracking-[0.14em] font-semibold shrink-0 text-[#B4B7BA]"
          >
            {t.desktop.personalDesktopBadge}
          </span>
          <span className="text-[#4A5058] shrink-0" aria-hidden="true">
            /
          </span>
          <span className="text-xs font-medium text-[#F2F2F0] truncate">
            {playerProfile.displayName}{' '}
            <span className="font-mono text-[#858A90]">({playerProfile.handle})</span>
          </span>
          <span className="hidden lg:inline text-[11px] text-[#858A90] truncate">
            · {t.desktop.freeDesktopStatus}
          </span>
        </>
      }
      headerRight={
        <>
          <button
            type="button"
            onClick={() => setPersonalizeModalOpen(true)}
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#222529] hover:bg-[#292D32] border border-[#383D42] text-xs text-[#F2F2F0] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Palette className="w-3.5 h-3.5 text-[#858A90]" aria-hidden="true" />
            <span>{t.desktop.personalizeBtn}</span>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              togglePhone();
            }}
            aria-label={t.phone.openPhoneBtn}
            aria-expanded={phoneState.isOpen}
            title={`${t.phone.openPhoneBtn} (${t.phone.shortcutHint})`}
            className={`md:hidden relative inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
              phoneState.isOpen
                ? 'bg-[#E9EAEC] text-[#17191C] border-[#E9EAEC] font-semibold'
                : 'bg-[#222529] hover:bg-[#292D32] border-[#383D42] text-[#F2F2F0]'
            }`}
          >
            <HandsetTrayIcon active={phoneState.isOpen} />
            <span>{t.phone.openPhoneBtn}</span>
            {totalAlertBadge > 0 && (
              <span className="min-w-[16px] h-4 px-1 rounded-full bg-[#E05252] text-white font-mono tabular-nums text-[10px] font-bold flex items-center justify-center">
                {totalAlertBadge > 99 ? '99+' : totalAlertBadge}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setLanguage(lang === 'pt-BR' ? 'en' : 'pt-BR')}
            title={t.menu.languageHint}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#222529] hover:bg-[#292D32] border border-[#383D42] text-xs font-mono text-[#F2F2F0] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Globe className="w-3.5 h-3.5 text-[#858A90]" aria-hidden="true" />
            <span>{lang === 'pt-BR' ? 'PT' : 'EN'}</span>
          </button>

          <button
            type="button"
            onClick={() => setScreen('HUB')}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold bg-[#E9EAEC] hover:bg-white text-[#17191C] transition-colors cursor-pointer whitespace-nowrap"
          >
            <FolderOpen className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.desktop.caseHubBtn}</span>
          </button>

          <button
            type="button"
            onClick={() => setScreen('TITLE')}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#222529] hover:bg-[#292D32] border border-[#383D42] text-xs font-medium text-[#F2F2F0] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Home className="w-3 h-3 text-[#858A90]" aria-hidden="true" />
            <span>{t.desktop.menuBtn}</span>
          </button>
        </>
      }
      renderWindowContent={renderAppContent}
      renderFloatingCoach={() =>
        showFreeRoamTip ? (
          <aside className="pointer-events-auto w-80 bg-[#191B1E]/96 border border-[#383D42] rounded-lg shadow-2xl p-4 space-y-2 backdrop-blur-md">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#F2F2F0]">
                <Sparkles
                  className="w-3.5 h-3.5 shrink-0 text-[#E9EAEC]"
                  aria-hidden="true"
                />
                <span>{t.desktop.freeRoamWelcomeTitle}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  completeCoachMark('freeroam-tip');
                }}
                aria-label={t.common.close}
                className="p-0.5 rounded-md text-[#858A90] hover:text-[#F2F2F0] hover:bg-[#292D32] cursor-pointer shrink-0"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
            <p className="text-xs text-[#B4B7BA] leading-relaxed">{t.desktop.freeRoamWelcomeBody}</p>
          </aside>
        ) : null
      }
      renderMobileView={() => (
        <div className="flex-1 min-h-0 flex flex-col">
          <div className="shrink-0 flex gap-1 p-1.5 bg-[#191B1E] border-b border-[#383D42] overflow-x-auto">
            {DESKTOP_APPS.map((appId) => {
              const active = desktop.activeApp === appId;
              return (
                <button
                  key={appId}
                  type="button"
                  onClick={() => switchApp(appId)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs shrink-0 whitespace-nowrap ${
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
            {renderAppContent(desktop.activeApp)}
          </div>
        </div>
      )}
    />
  );
}
