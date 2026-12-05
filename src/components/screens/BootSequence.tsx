import { CheckCircle2, FastForward, Monitor } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { soundEngine } from '../../audio/soundEngine';
import { getCaseById, TUTORIAL_CASE_ID } from '../../data/cases';
import { localizeCase, useTranslation } from '../../i18n';
import { useGameStore } from '../../store/useGameStore';
import { OfficeScene25D } from '../scene/OfficeScene25D';
import { BrandMark } from '../ui/BrandMark';

export function BootSequence() {
  const pendingBootTarget = useGameStore((s) => s.pendingBootTarget);
  const pendingBootCaseId = useGameStore((s) => s.pendingBootCaseId);
  const playerProfile = useGameStore((s) => s.playerProfile);
  const completeBootToWorkbench = useGameStore((s) => s.completeBootToWorkbench);
  const reducedMotion = useGameStore((s) => s.settings.reducedMotion);
  const { lang, t } = useTranslation();

  const [step, setStep] = useState(0);
  const isFreeRoamBoot = pendingBootTarget === 'freeroam';
  const rawCase = !isFreeRoamBoot && pendingBootCaseId ? getCaseById(pendingBootCaseId) : undefined;
  const caseDef = rawCase ? localizeCase(rawCase, lang, playerProfile.displayName) : undefined;

  const lines = isFreeRoamBoot
    ? [
        t.boot.loadingSystem,
        `${t.boot.checkingProfile} ${playerProfile.displayName} (${playerProfile.handle})`,
        t.boot.mountingDesktop,
        t.boot.connectingLocalNet,
        t.boot.readyLabel,
      ]
    : [
        t.boot.loadingSystem,
        `${t.boot.checkingProfile} ${playerProfile.displayName} · ${playerProfile.handle}`,
        t.boot.connectingLocalNet,
        caseDef
          ? caseDef.id === TUTORIAL_CASE_ID
            ? `${t.boot.tutorialHeaderTag} — ${caseDef.title}`
            : `${t.hub.caseNumberPrefix} ${String(caseDef.number).padStart(2, '0')} — ${caseDef.title}`
          : t.boot.mountingDesktop,
        t.boot.readyLabel,
      ];

  useEffect(() => {
    soundEngine.playPowerOn();

    if (reducedMotion) {
      setStep(lines.length - 1);
      const timer = window.setTimeout(() => completeBootToWorkbench(), 420);
      return () => window.clearTimeout(timer);
    }

    const timers = [
      window.setTimeout(() => {
        soundEngine.playKeystroke();
        setStep(1);
      }, 260),
      window.setTimeout(() => {
        soundEngine.playKeystroke();
        setStep(2);
      }, 680),
      window.setTimeout(() => {
        soundEngine.playKeystroke();
        setStep(3);
      }, 1120),
      window.setTimeout(() => {
        soundEngine.playDiscovery();
        setStep(4);
      }, 1580),
      window.setTimeout(() => {
        completeBootToWorkbench();
      }, 2050),
    ];

    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [reducedMotion]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        soundEngine.playClick();
        completeBootToWorkbench();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [completeBootToWorkbench]);

  const progress = Math.min(100, Math.round((step / (lines.length - 1)) * 100));

  return (
    <div className="relative min-h-screen w-full bg-[#111214] text-[#F2F2F0] flex items-center justify-center overflow-hidden p-4 sm:p-8">
      <OfficeScene25D mode="boot" monitorLit={step >= 1} cameraZoom={1.12} />

      <motion.div
        initial={reducedMotion ? false : { opacity: 0, scale: 0.985, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-2xl bg-[#191B1E] p-2.5 sm:p-3 rounded-sm border border-[#383D42] shadow-[0_32px_90px_rgba(0,0,0,0.88)]"
      >
        <div className="relative bg-[#111214] border border-[#383D42] rounded-sm overflow-hidden">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse at 50% 24%, rgba(233, 234, 236, 0.06) 0%, transparent 65%)',
            }}
          />

          <div className="relative z-10 px-5 sm:px-6 py-3.5 border-b border-[#383D42] flex items-center justify-between gap-4 text-[11px] text-[#B4B7BA] bg-[#191B1E]">
            <div className="flex items-center gap-2.5 min-w-0">
              <Monitor className="w-3.5 h-3.5 text-[#E9EAEC] shrink-0" aria-hidden="true" />
              <span className="text-[#F2F2F0] font-display font-semibold tracking-tight truncate">
                Mesa OS
              </span>
              <span className="text-[#383D42] hidden sm:inline" aria-hidden="true">
                ·
              </span>
              <span className="hidden sm:inline truncate font-mono text-[10px] uppercase tracking-wider text-[#B4B7BA]">
                {isFreeRoamBoot ? t.desktop.personalDesktopBadge : t.desktop.campaignWorkstation}
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                completeBootToWorkbench();
              }}
              className="inline-flex items-center gap-1.5 text-[#B4B7BA] hover:text-[#F2F2F0] cursor-pointer whitespace-nowrap shrink-0 transition-colors"
            >
              <FastForward className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.intro.skipBtn} · ESC</span>
            </button>
          </div>

          <div className="relative z-10 p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#383D42]">
              <BrandMark size="sm" />
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#B4B7BA]">
                {lang === 'en' ? 'Session Boot' : 'Inicialização'} · {step >= 2 ? 'ONLINE' : 'SYNC'}
              </span>
            </div>

            <div className="space-y-3 font-sans text-xs sm:text-[13px] min-h-[146px]">
              {lines.slice(0, step + 1).map((line, idx) => {
                const isDone = idx < step;
                const isCurrent = idx === step;
                return (
                  <div
                    key={idx}
                    className={`flex items-center gap-3 transition-opacity ${
                      isCurrent ? 'text-[#F2F2F0] font-medium' : 'text-[#B4B7BA]'
                    }`}
                  >
                    {isDone ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-[#4FA373]" aria-hidden="true" />
                    ) : (
                      <span
                        className="w-4 h-4 shrink-0 flex items-center justify-center"
                        aria-hidden="true"
                      >
                        <span className="w-2 h-2 rounded-[1px] bg-[#E9EAEC]" />
                      </span>
                    )}
                    <span className="leading-snug">{line}</span>
                  </div>
                );
              })}
            </div>

            <div className="pt-4 border-t border-[#383D42] space-y-2.5">
              <div className="flex items-center justify-between text-[11px] text-[#B4B7BA]">
                <span className="truncate pr-4 font-medium text-[#F2F2F0]">
                  {isFreeRoamBoot
                    ? t.desktop.personalDesktopBadge
                    : caseDef
                      ? caseDef.title
                      : 'Mesa OS'}
                </span>
                <span className="font-mono tabular-nums shrink-0 text-[#F2F2F0]">{progress}%</span>
              </div>
              <div className="h-1.5 w-full rounded-[1px] bg-[#222529] overflow-hidden">
                <div
                  className="h-full bg-[#E9EAEC] transition-all duration-300 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-2 px-2 flex items-center justify-between text-[10px] font-mono text-[#858A90]">
          <span className="tracking-[0.18em] uppercase">Mesa Display · Studio 27&quot;</span>
          <div className="flex items-center gap-2">
            <span>{step >= 1 ? 'ACTIVE' : 'WAKE'}</span>
            <span
              className="w-1.5 h-1.5 rounded-[1px] transition-colors duration-300"
              style={{
                backgroundColor: step >= 1 ? '#4FA373' : '#E9EAEC',
              }}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
