import { ArrowRight, FastForward } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { soundEngine } from '../../audio/soundEngine';
import { useTranslation } from '../../i18n';
import { useGameStore } from '../../store/useGameStore';
import { OfficeScene25D } from '../scene/OfficeScene25D';

export function IntroSequence() {
  const [beatIndex, setBeatIndex] = useState(0);
  const finishIntroToBoot = useGameStore((s) => s.finishIntroToBoot);
  const reducedMotion = useGameStore((s) => s.settings.reducedMotion);
  const hasCompletedTutorial = useGameStore((s) => s.hasCompletedTutorial);
  const tutorialSkipped = useGameStore((s) => s.tutorialSkipped);
  const reports = useGameStore((s) => s.reports);
  const { lang, t } = useTranslation();

  const willLaunchTutorial =
    !hasCompletedTutorial && !tutorialSkipped && Object.keys(reports).length === 0;

  const beats = [
    {
      chapter: lang === 'en' ? 'ACT I · THE DESK' : 'ATO I · A BANCADA',
      kicker: lang === 'en' ? 'Digital Investigation Desk' : 'Mesa de Investigação Digital',
      title: t.intro.step1Title,
      body: t.intro.step1Body,
      zoom: 1.0,
      lit: false,
    },
    {
      chapter: lang === 'en' ? 'ACT II · METHOD' : 'ATO II · MÉTODO',
      kicker: lang === 'en' ? 'The method' : 'O método',
      title: t.intro.step2Title,
      body: t.intro.step2Body,
      zoom: 1.07,
      lit: false,
    },
    {
      chapter: lang === 'en' ? 'ACT III · WORKSTATION' : 'ATO III · ESTAÇÃO',
      kicker: 'Mesa OS',
      title: willLaunchTutorial ? t.intro.tutorialStep3Title : t.intro.step3Title,
      body: willLaunchTutorial ? t.intro.tutorialStep3Body : t.intro.step3Body,
      zoom: 1.14,
      lit: true,
    },
  ];

  const currentBeat = beats[beatIndex];
  const isLast = beatIndex === beats.length - 1;

  const advance = () => {
    soundEngine.playClick();
    if (!isLast) {
      setBeatIndex((i) => i + 1);
    } else {
      finishIntroToBoot();
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowRight') {
        e.preventDefault();
        advance();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        finishIntroToBoot();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [beatIndex]);

  return (
    <div className="relative min-h-screen w-full bg-[#111214] text-[#F2F2F0] flex flex-col justify-between overflow-hidden">
      <OfficeScene25D
        mode="intro"
        monitorLit={currentBeat.lit}
        cameraZoom={reducedMotion ? 1 : currentBeat.zoom}
      />

      <header className="relative z-10 px-6 sm:px-10 lg:px-16 pt-7 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="text-[11px] font-mono tabular-nums tracking-[0.2em] text-[#E9EAEC]">
            {String(beatIndex + 1).padStart(2, '0')} / {String(beats.length).padStart(2, '0')}
          </span>
          <span className="text-[#383D42]" aria-hidden="true">
            ·
          </span>
          <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#B4B7BA]">
            {currentBeat.chapter}
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            finishIntroToBoot();
          }}
          className="inline-flex items-center gap-2 py-1 text-xs font-medium tracking-wide text-[#B4B7BA] hover:text-[#F2F2F0] border-b border-transparent hover:border-[#383D42] cursor-pointer transition-colors whitespace-nowrap"
        >
          <FastForward className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t.intro.skipBtn} · ESC</span>
        </button>
      </header>

      <main className="relative z-10 flex-1 flex items-end px-6 sm:px-10 lg:px-16 pb-10 lg:pb-14">
        <div className="absolute inset-x-0 bottom-0 h-80 bg-gradient-to-t from-[#111214] via-[#111214]/84 to-transparent pointer-events-none" />

        <motion.div
          key={beatIndex}
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="relative max-w-xl space-y-4"
        >
          <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#858A90]">
            {currentBeat.kicker}
          </p>
          <h1 className="font-display font-bold text-3xl sm:text-[42px] text-[#F2F2F0] leading-[1.06] tracking-[-0.025em] text-balance">
            {currentBeat.title}
          </h1>
          <p className="font-editorial text-base sm:text-lg text-[#B4B7BA] leading-relaxed max-w-lg">
            {currentBeat.body}
          </p>

          <div className="pt-5 border-t border-[#383D42] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                {beats.map((_, idx) => (
                  <span
                    key={idx}
                    className="h-[3px] transition-all duration-200"
                    style={{
                      width: idx === beatIndex ? 32 : 12,
                      backgroundColor:
                        idx === beatIndex ? '#E9EAEC' : 'rgba(242, 242, 240, 0.22)',
                    }}
                  />
                ))}
              </div>
              <span className="hidden sm:inline text-[10px] font-mono text-[#858A90] uppercase tracking-wider">
                SPACE / ENTER
              </span>
            </div>

            <button
              type="button"
              onClick={advance}
              className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-sm bg-[#E9EAEC] hover:bg-[#F2F2F0] text-[#17191C] text-xs font-semibold tracking-wide cursor-pointer transition-colors whitespace-nowrap shadow-lg"
            >
              <span>{t.intro.continueBtn}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
