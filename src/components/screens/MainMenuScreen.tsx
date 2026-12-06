import { HelpCircle, Lock, ShieldAlert, ShieldCheck, Volume2, VolumeX } from 'lucide-react';
import { useEffect, useState } from 'react';
import { soundEngine } from '../../audio/soundEngine';
import { CAMPAIGN_CASES } from '../../data/cases';
import { getInvestigatorRank } from '../../engine/caseEngine';
import { useTranslation } from '../../i18n';
import { useGameStore } from '../../store/useGameStore';
import { OfficeScene25D } from '../scene/OfficeScene25D';
import { BrandMark } from '../ui/BrandMark';
import { PixelPortrait } from '../ui/PixelPortrait';

interface MenuEntry {
  id:
    | 'continue'
    | 'start-investigation'
    | 'free-roam'
    | 'case-archive'
    | 'settings'
    | 'credits'
    | 'exit';
  label: string;
  contextLine: string;
  disabled?: boolean;
  action: () => void;
}

const RANK_TITLES_EN: Record<number, string> = {
  1: 'Triage Recruit',
  2: 'Junior Verifier',
  3: 'Evidence Analyst',
  4: 'Specialist Investigator',
  5: 'Senior Digital Analyst',
  6: 'Lead Digital Auditor',
};

export function MainMenuScreen() {
  const reports = useGameStore((s) => s.reports);
  const lastCaseId = useGameStore((s) => s.lastCaseId);
  const lastSessionMode = useGameStore((s) => s.lastSessionMode);
  const activeInvestigation = useGameStore((s) => s.activeInvestigation);
  const hasCompletedTutorial = useGameStore((s) => s.hasCompletedTutorial);
  const tutorialSkipped = useGameStore((s) => s.tutorialSkipped);
  const playerProfile = useGameStore((s) => s.playerProfile);
  const playerAvatarDataUrl = useGameStore((s) => s.playerAvatarDataUrl);
  const settings = useGameStore((s) => s.settings);
  const updateSettings = useGameStore((s) => s.updateSettings);
  const setScreen = useGameStore((s) => s.setScreen);
  const openHowToPlay = useGameStore((s) => s.openHowToPlay);
  const setLanguage = useGameStore((s) => s.setLanguage);
  const startNewCampaign = useGameStore((s) => s.startNewCampaign);
  const resumeSavedSession = useGameStore((s) => s.resumeSavedSession);
  const enterFreeRoam = useGameStore((s) => s.enterFreeRoam);
  const setSettingsModalOpen = useGameStore((s) => s.setSettingsModalOpen);
  const openProfileModal = useGameStore((s) => s.openProfileModal);
  const isSettingsModalOpen = useGameStore((s) => s.isSettingsModalOpen);
  const isProfileModalOpen = useGameStore((s) => s.isProfileModalOpen);
  const isPersonalizeModalOpen = useGameStore((s) => s.isPersonalizeModalOpen);
  const { lang, t } = useTranslation();

  const completedCount = Object.keys(reports).length;
  const hasSavedSession =
    completedCount > 0 ||
    Boolean(lastCaseId) ||
    lastSessionMode !== null ||
    activeInvestigation !== null;

  const [focusedIndex, setFocusedIndex] = useState(() => (hasSavedSession ? 0 : 1));
  const [confirmNewGame, setConfirmNewGame] = useState(false);
  const [exitMessageOpen, setExitMessageOpen] = useState(false);
  const [closeBlockedByHost, setCloseBlockedByHost] = useState(false);

  const rank = getInvestigatorRank(reports);
  const rankTitle = lang === 'en' ? (RANK_TITLES_EN[rank.level] ?? rank.title) : rank.title;
  const playerPortraitId = playerProfile.isDefaultIdentity
    ? 'alex-menezes'
    : playerProfile.handle;

  const menuEntries: MenuEntry[] = [
    {
      id: 'continue',
      label: t.menu.continueAction,
      disabled: !hasSavedSession,
      contextLine: hasSavedSession
        ? `${rankTitle} · ${completedCount}/${CAMPAIGN_CASES.length} ${t.menu.statsCasesSolved}`
        : t.menu.noSavedSessionHint,
      action: () => {
        if (!hasSavedSession) return;
        soundEngine.startAmbience();
        soundEngine.playClick();
        resumeSavedSession();
      },
    },
    {
      id: 'start-investigation',
      label: t.menu.startInvestigationAction,
      contextLine:
        completedCount > 0
          ? lang === 'en'
            ? 'Begin a fresh investigation campaign from Case 01'
            : 'Iniciar nova campanha investigativa do primeiro caso'
          : !hasCompletedTutorial && !tutorialSkipped
            ? lang === 'en'
              ? 'Includes guided interactive practice before Case 01'
              : 'Inclui treino prático guiado antes do Caso 01'
            : `${CAMPAIGN_CASES.length} ${
                lang === 'en' ? 'investigative cases' : 'casos investigativos'
              }`,
      action: () => {
        soundEngine.startAmbience();
        if (completedCount > 0) {
          soundEngine.playClick();
          setConfirmNewGame(true);
        } else {
          startNewCampaign();
        }
      },
    },
    {
      id: 'free-roam',
      label: t.menu.freeRoamAction,
      contextLine:
        lang === 'en'
          ? 'Open Mesa OS freely: TelaFio, simulated web & workbench notes'
          : 'Explorar o Mesa OS livremente: TelaFio, rede local e notas',
      action: () => {
        soundEngine.startAmbience();
        enterFreeRoam();
      },
    },
    {
      id: 'case-archive',
      label: t.menu.caseArchiveAction,
      contextLine: `${completedCount}/${CAMPAIGN_CASES.length} ${
        lang === 'en' ? 'archived case files & commendations' : 'dossiês arquivados e conquistas'
      }`,
      action: () => {
        soundEngine.startAmbience();
        soundEngine.playClick();
        setScreen('HUB');
      },
    },
    {
      id: 'settings',
      label: t.menu.settingsAction,
      contextLine:
        lang === 'en'
          ? 'Audio, display, accessibility, subtitles & controls'
          : 'Áudio, vídeo, acessibilidade, legendas e controles',
      action: () => {
        soundEngine.startAmbience();
        soundEngine.playClick();
        setSettingsModalOpen(true);
      },
    },
    {
      id: 'credits',
      label: t.menu.creditsAction,
      contextLine: 'Pedro Gabriel · Você Clicaria?',
      action: () => {
        soundEngine.startAmbience();
        soundEngine.playClick();
        setScreen('CREDITS');
      },
    },
    {
      id: 'exit',
      label: t.menu.exitAction,
      contextLine:
        lang === 'en'
          ? 'Save local progress and enter session standby'
          : 'Salvar estado local e colocar sessão em espera',
      action: () => {
        soundEngine.playClick();
        soundEngine.stopAmbience();
        const canAttemptClose =
          typeof window !== 'undefined' &&
          (Boolean(window.opener) ||
            window.matchMedia?.('(display-mode: standalone)').matches);
        let closed = false;
        if (canAttemptClose) {
          try {
            window.close();
            closed = window.closed;
          } catch {
            closed = false;
          }
        }
        setCloseBlockedByHost(!closed);
        setExitMessageOpen(true);
      },
    },
  ];

  // Keep focus on an enabled item if save availability changes
  useEffect(() => {
    if (!hasSavedSession && focusedIndex === 0) {
      setFocusedIndex(1);
    }
  }, [hasSavedSession, focusedIndex]);

  const activeEntry = menuEntries[focusedIndex] ?? menuEntries[hasSavedSession ? 0 : 1];

  useEffect(() => {
    const moveFocus = (dir: 1 | -1) => {
      setFocusedIndex((prev) => {
        for (let step = 1; step <= menuEntries.length; step++) {
          const candidate =
            (prev + dir * step + menuEntries.length) % menuEntries.length;
          if (!menuEntries[candidate]?.disabled) {
            return candidate;
          }
        }
        return prev;
      });
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (isSettingsModalOpen || isProfileModalOpen || isPersonalizeModalOpen) {
        return;
      }
      if (confirmNewGame || exitMessageOpen) {
        if (e.key === 'Escape') {
          setConfirmNewGame(false);
          setExitMessageOpen(false);
        }
        return;
      }

      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        soundEngine.playMenuHover();
        moveFocus(1);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        soundEngine.playMenuHover();
        moveFocus(-1);
      } else if (e.key === 'Enter') {
        const target = e.target as HTMLElement | null;
        const isInsideRail = Boolean(target?.closest('nav[data-menu-rail="true"]'));
        const isOutsideInteractive =
          Boolean(target?.closest('button, a, input, select, textarea, [role="button"]')) &&
          !isInsideRail;
        if (isOutsideInteractive) {
          return;
        }
        const entry = menuEntries[focusedIndex];
        if (entry && !entry.disabled) {
          e.preventDefault();
          entry.action();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    focusedIndex,
    menuEntries.length,
    hasSavedSession,
    confirmNewGame,
    exitMessageOpen,
    isSettingsModalOpen,
    isProfileModalOpen,
    isPersonalizeModalOpen,
  ]);

  return (
    <div className="relative min-h-screen w-full bg-[#111214] text-[#F2F2F0] flex flex-col justify-between overflow-hidden">
      <OfficeScene25D
        mode="menu"
        monitorLit
        interactiveProps
        solvedCount={completedCount}
        menuFocusSection={activeEntry?.id ?? 'start-investigation'}
      />

      {/* Minimal Top Utility Bar */}
      <header className="relative z-10 px-6 sm:px-10 lg:px-16 pt-6 flex items-center justify-between gap-6 pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-3">
          <BrandMark size="sm" showWordmark={false} />
          <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.16em] text-[#B4B7BA]">
            {rankTitle}
          </span>
        </div>

        <div className="flex items-center gap-4 sm:gap-5 pointer-events-auto">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              openHowToPlay('TITLE');
            }}
            aria-label={t.menu.howToPlayBtn}
            title={t.menu.howToPlayBtn}
            className="inline-flex items-center gap-1.5 py-1 text-xs text-[#B4B7BA] hover:text-[#F2F2F0] transition-colors cursor-pointer whitespace-nowrap"
          >
            <HelpCircle className="w-4 h-4" aria-hidden="true" />
            <span className="hidden md:inline">{t.menu.howToPlayBtn}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              updateSettings({ audioEnabled: !settings.audioEnabled });
            }}
            aria-label={settings.audioEnabled ? t.settings.masterAudio : t.common.off}
            className="p-1.5 text-[#B4B7BA] hover:text-[#F2F2F0] transition-colors cursor-pointer"
          >
            {settings.audioEnabled ? (
              <Volume2 className="w-4 h-4" aria-hidden="true" />
            ) : (
              <VolumeX className="w-4 h-4 text-[#858A90]" aria-hidden="true" />
            )}
          </button>

          <div
            role="group"
            aria-label={t.common.languageLabel}
            className="inline-flex items-center gap-2 text-xs tracking-wide"
          >
            <button
              type="button"
              onClick={() => setLanguage('pt-BR')}
              className={`py-1 cursor-pointer transition-colors border-b ${
                lang === 'pt-BR'
                  ? 'text-[#F2F2F0] font-semibold border-[#E9EAEC]'
                  : 'border-transparent text-[#858A90] hover:text-[#F2F2F0]'
              }`}
            >
              PT-BR
            </button>
            <span className="text-[#383D42]" aria-hidden="true">
              /
            </span>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`py-1 cursor-pointer transition-colors border-b ${
                lang === 'en'
                  ? 'text-[#F2F2F0] font-semibold border-[#E9EAEC]'
                  : 'border-transparent text-[#858A90] hover:text-[#F2F2F0]'
              }`}
            >
              EN
            </button>
          </div>

          <span className="h-4 w-px bg-[#383D42]" aria-hidden="true" />

          <button
            type="button"
            onClick={() => openProfileModal('edit')}
            className="group inline-flex items-center gap-2.5 py-1 text-left cursor-pointer"
          >
            <PixelPortrait
              characterId={playerPortraitId}
              name={playerProfile.displayName}
              imageUrl={playerAvatarDataUrl}
              size={28}
              rounded="sm"
              animateBlink
            />
            <span>
              <span className="block text-xs font-medium text-[#F2F2F0] group-hover:underline underline-offset-4 leading-none">
                {playerProfile.displayName}
              </span>
              <span className="block text-[11px] font-mono text-[#B4B7BA] mt-0.5 leading-none">
                {playerProfile.handle}
              </span>
            </span>
          </button>
        </div>
      </header>

      {/* Main Title Stage */}
      <main className="relative z-10 flex-1 flex items-center px-6 sm:px-10 lg:px-16 py-6 pointer-events-none">
        <div className="w-full max-w-lg pointer-events-auto">
          {lang === 'en' && (
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#858A90] mb-2">
              VOCÊ CLICARIA?
            </p>
          )}

          {/* Dominant Display Title */}
          <h1
            className="select-none"
            aria-label={lang === 'en' ? 'Would You Click?' : 'Você Clicaria?'}
          >
            <span className="block font-display font-medium uppercase text-xs sm:text-sm tracking-[0.34em] text-[#B4B7BA] mb-1.5">
              {lang === 'en' ? 'WOULD YOU' : 'VOCÊ'}
            </span>
            <span className="block font-display font-extrabold text-[54px] sm:text-[68px] lg:text-[84px] leading-[0.88] tracking-[-0.04em] text-[#F2F2F0]">
              {lang === 'en' ? 'CLICK' : 'CLICARIA'}
              <span className="relative inline-block text-[#E9EAEC]">
                ?
                <span aria-hidden="true" className="block h-[3px] w-full mt-2 bg-[#E9EAEC]" />
              </span>
            </span>
          </h1>

          {/* 7-Item Vertical Navigation Rail */}
          <nav
            aria-label={t.desktop.menuBtn}
            data-menu-rail="true"
            className="mt-8 flex flex-col items-start gap-1"
          >
            {menuEntries.map((item, idx) => {
              const isActive = idx === focusedIndex && !item.disabled;
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={item.disabled}
                  onMouseEnter={() => {
                    if (!item.disabled && focusedIndex !== idx) {
                      soundEngine.playMenuHover();
                      setFocusedIndex(idx);
                    }
                  }}
                  onFocus={() => {
                    if (!item.disabled) setFocusedIndex(idx);
                  }}
                  onClick={item.action}
                  className={`group flex items-center gap-3 py-1.5 text-left transition-all duration-150 whitespace-nowrap ${
                    item.disabled
                      ? 'text-[#5A6066] cursor-not-allowed opacity-60'
                      : isActive
                        ? 'text-[#F2F2F0] translate-x-2 cursor-pointer'
                        : 'text-[#B4B7BA] hover:text-[#F2F2F0] cursor-pointer'
                  }`}
                >
                  <span
                    className={`font-mono text-[11px] tabular-nums w-5 transition-colors ${
                      item.disabled
                        ? 'text-[#50555B]'
                        : isActive
                          ? 'text-[#E9EAEC] font-semibold'
                          : 'text-[#858A90]'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-[2px] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] shrink-0 bg-[#E9EAEC]"
                    style={{
                      width: isActive ? 18 : 0,
                      opacity: isActive ? 1 : 0,
                    }}
                  />
                  <span className="font-display font-semibold text-lg sm:text-[21px] tracking-[-0.015em] uppercase">
                    {item.label}
                  </span>
                  {item.disabled && (
                    <Lock className="w-3.5 h-3.5 text-[#5A6066]" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Compact Contextual Dispatch Line */}
          {activeEntry && (
            <div className="mt-6 pt-3.5 border-t border-[#383D42] max-w-sm">
              <p className="text-xs text-[#B4B7BA] tracking-normal">{activeEntry.contextLine}</p>
            </div>
          )}
        </div>
      </main>

      {/* Quiet Attribution & Keyboard Hint */}
      <footer className="relative z-10 px-6 sm:px-10 lg:px-16 pb-6 flex flex-wrap items-center justify-between gap-4 text-[11px] text-[#858A90] pointer-events-none">
        <div className="flex flex-wrap items-center gap-3 pointer-events-auto">
          <BrandMark size="sm" />
          <span className="text-[#383D42]" aria-hidden="true">
            ·
          </span>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setScreen('CREDITS');
            }}
            className="hover:text-[#F2F2F0] hover:underline underline-offset-4 cursor-pointer transition-colors"
          >
            {t.menu.creatorBadge}
          </button>
          <span className="text-[#383D42]" aria-hidden="true">
            ·
          </span>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setSettingsModalOpen(true, 'legal');
            }}
            className="inline-flex items-center gap-1.5 hover:text-[#F2F2F0] hover:underline underline-offset-4 cursor-pointer transition-colors"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-[#B4B7BA]" aria-hidden="true" />
            <span>{t.menu.legalBtn}</span>
          </button>
          <span className="text-[#383D42]" aria-hidden="true">
            ·
          </span>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setSettingsModalOpen(true, 'legal');
            }}
            title={t.menu.classIndTooltip}
            className="inline-flex items-center gap-1.5 px-1.5 py-0.5 rounded-[2px] bg-[#222529] border border-[#383D42] text-[10px] font-mono text-[#F2F2F0] hover:border-[#B4B7BA] cursor-pointer transition-colors"
          >
            <span className="font-bold text-[#E9EAEC]">10</span>
            <span className="hidden lg:inline text-[#B4B7BA]">
              {lang === 'en' ? 'Age 10 · Self-Rating' : '10 Anos · Autoatribuição'}
            </span>
          </button>
        </div>

        <div className="flex items-center gap-4 pointer-events-auto">
          <span className="font-mono text-[#858A90]">↑↓ · Enter</span>
        </div>
      </footer>

      {/* Safe New Game Confirmation Modal */}
      {confirmNewGame && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111214]/86 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="new-game-title"
        >
          <div className="w-full max-w-md bg-[#191B1E] border border-[#383D42] rounded-sm p-6 space-y-5 shadow-2xl">
            <div className="flex items-start gap-3">
              <ShieldAlert
                className="w-5 h-5 shrink-0 mt-0.5 text-[#D97B43]"
                aria-hidden="true"
              />
              <div className="space-y-1.5">
                <h2 id="new-game-title" className="font-display text-xl font-semibold text-[#F2F2F0]">
                  {lang === 'en' ? 'Start a Fresh Investigation?' : 'Iniciar Nova Investigação?'}
                </h2>
                <p className="text-xs text-[#B4B7BA] leading-relaxed">
                  {lang === 'en'
                    ? `You already have ${completedCount} case(s) saved in this browser. Starting fresh will reset campaign progress — or you can continue where you left off.`
                    : `Você já possui ${completedCount} caso(s) registrado(s) neste navegador. Iniciar do zero apagará seu histórico da campanha — ou você pode continuar de onde parou.`}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2 pt-3 border-t border-[#383D42]">
              <button
                type="button"
                onClick={() => setConfirmNewGame(false)}
                className="px-4 py-2 rounded-sm text-xs font-medium text-[#B4B7BA] hover:text-[#F2F2F0] border border-[#383D42] hover:bg-[#222529] cursor-pointer whitespace-nowrap"
              >
                {t.common.back}
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmNewGame(false);
                  resumeSavedSession();
                }}
                className="px-4 py-2 rounded-sm text-xs font-semibold cursor-pointer whitespace-nowrap bg-[#E9EAEC] text-[#17191C] hover:bg-[#F2F2F0]"
              >
                {t.menu.continueAction}
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmNewGame(false);
                  startNewCampaign(true);
                }}
                className="px-4 py-2 rounded-sm text-xs font-semibold text-[#F2F2F0] bg-[#E05252] hover:opacity-90 cursor-pointer whitespace-nowrap"
              >
                {t.settings.resetConfirmBtn}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Contextual Exit / Session Standby Modal */}
      {exitMessageOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111214]/88 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="exit-session-title"
        >
          <div className="w-full max-w-md bg-[#191B1E] border border-[#383D42] rounded-sm p-6 space-y-4 shadow-2xl">
            <h2 id="exit-session-title" className="font-display text-xl font-semibold text-[#F2F2F0]">
              {t.menu.standbyTitle}
            </h2>
            <p className="text-xs text-[#B4B7BA] leading-relaxed">{t.menu.standbyBody}</p>
            {closeBlockedByHost && (
              <p className="text-[11px] font-mono text-[#B4B7BA] bg-[#222529] border border-[#383D42] rounded-sm px-3 py-2">
                {t.menu.standbyCloseBlockedNote}
              </p>
            )}
            <div className="flex justify-end pt-3 border-t border-[#383D42]">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setExitMessageOpen(false);
                }}
                className="px-5 py-2 rounded-sm text-xs font-semibold cursor-pointer whitespace-nowrap bg-[#E9EAEC] text-[#17191C] hover:bg-[#F2F2F0]"
              >
                {t.menu.standbyResumeBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
