import {
  FastForward,
  FolderOpen,
  HelpCircle,
  Home,
  Play,
  RotateCcw,
  Settings,
  X,
} from 'lucide-react';
import { soundEngine } from '../../audio/soundEngine';
import { TUTORIAL_CASE_ID } from '../../data/cases';
import { useTranslation } from '../../i18n';
import { useGameStore } from '../../store/useGameStore';
import type { CaseDefinition } from '../../types/game';

interface PauseModalProps {
  caseDef: CaseDefinition;
}

export function PauseModal({ caseDef }: PauseModalProps) {
  const isOpen = useGameStore((s) => s.isPauseModalOpen);
  const setPauseModalOpen = useGameStore((s) => s.setPauseModalOpen);
  const startCase = useGameStore((s) => s.startCase);
  const startTutorial = useGameStore((s) => s.startTutorial);
  const skipTutorial = useGameStore((s) => s.skipTutorial);
  const openHowToPlay = useGameStore((s) => s.openHowToPlay);
  const setSettingsModalOpen = useGameStore((s) => s.setSettingsModalOpen);
  const setScreen = useGameStore((s) => s.setScreen);
  const { t } = useTranslation();

  if (!isOpen) return null;

  const isTutorial = caseDef.id === TUTORIAL_CASE_ID;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111214]/82 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pause-modal-title"
      onClick={() => setPauseModalOpen(false)}
    >
      <div
        className="w-full max-w-md bg-[#191B1E] border border-[#383D42] rounded-lg shadow-2xl overflow-hidden text-[#F2F2F0]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#383D42] flex items-center justify-between gap-4 bg-[#222529]">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-wider text-[#B4B7BA]">
              {isTutorial
                ? t.tutorial.badgeLabel
                : caseDef.isBonus
                  ? t.hub.bonusBadge
                  : `${t.hub.caseNumberPrefix} ${String(caseDef.number).padStart(2, '0')}`}
              <span aria-hidden="true"> · </span>
              <span>{caseDef.title}</span>
            </p>
            <h2 id="pause-modal-title" className="font-display font-bold text-2xl text-[#F2F2F0] mt-0.5">
              {t.pause.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setPauseModalOpen(false);
            }}
            aria-label={t.pause.resumeBtn}
            className="p-2 rounded-sm text-[#B4B7BA] hover:text-[#F2F2F0] hover:bg-[#292D32] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="p-5 space-y-2" aria-label={t.pause.title}>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setPauseModalOpen(false);
            }}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-sm bg-[#E9EAEC] hover:bg-[#F2F2F0] text-[#17191C] text-xs font-semibold tracking-wide transition-colors cursor-pointer shadow-xs"
          >
            <Play className="w-4 h-4" aria-hidden="true" />
            <span>{t.pause.resumeBtn}</span>
          </button>

          <div className="divide-y divide-[#383D42] border-t border-[#383D42] pt-2">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setPauseModalOpen(false);
                if (isTutorial) {
                  startTutorial(true);
                } else {
                  startCase(caseDef.id, true);
                }
              }}
              className="w-full flex items-center gap-3 px-3 py-3 text-xs font-medium text-[#F2F2F0] hover:bg-[#292D32] transition-colors cursor-pointer text-left"
            >
              <RotateCcw className="w-4 h-4 text-[#B4B7BA]" aria-hidden="true" />
              <span>{isTutorial ? t.pause.restartTutorialBtn : t.pause.restartBtn}</span>
            </button>

            {isTutorial && (
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setPauseModalOpen(false);
                  skipTutorial();
                }}
                className="w-full flex items-center gap-3 px-3 py-3 text-xs font-medium text-[#E9EAEC] hover:bg-[#292D32] transition-colors cursor-pointer text-left"
              >
                <FastForward className="w-4 h-4 text-[#B4B7BA]" aria-hidden="true" />
                <span>{t.pause.skipTutorialBtn}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                openHowToPlay('WORKBENCH');
              }}
              className="w-full flex items-center gap-3 px-3 py-3 text-xs font-medium text-[#F2F2F0] hover:bg-[#292D32] transition-colors cursor-pointer text-left"
            >
              <HelpCircle className="w-4 h-4 text-[#B4B7BA]" aria-hidden="true" />
              <span>{t.pause.howToPlayBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setPauseModalOpen(false);
                setSettingsModalOpen(true);
              }}
              className="w-full flex items-center gap-3 px-3 py-3 text-xs font-medium text-[#F2F2F0] hover:bg-[#292D32] transition-colors cursor-pointer text-left"
            >
              <Settings className="w-4 h-4 text-[#B4B7BA]" aria-hidden="true" />
              <span>{t.pause.settingsBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setScreen('HUB');
              }}
              className="w-full flex items-center gap-3 px-3 py-3 text-xs font-medium text-[#F2F2F0] hover:bg-[#292D32] transition-colors cursor-pointer text-left"
            >
              <FolderOpen className="w-4 h-4 text-[#B4B7BA]" aria-hidden="true" />
              <span>{t.pause.hubBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setScreen('TITLE');
              }}
              className="w-full flex items-center gap-3 px-3 py-3 text-xs font-medium text-[#B4B7BA] hover:text-[#F2F2F0] hover:bg-[#292D32] transition-colors cursor-pointer text-left"
            >
              <Home className="w-4 h-4" aria-hidden="true" />
              <span>{t.pause.menuBtn}</span>
            </button>
          </div>
        </nav>
      </div>
    </div>
  );
}
