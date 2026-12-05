import { ArrowRight, FastForward, Monitor } from 'lucide-react';
import { motion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { soundEngine } from '../../audio/soundEngine';
import { useTranslation } from '../../i18n';
import { useGameStore } from '../../store/useGameStore';
import { OfficeScene25D, type OpeningSceneBeat } from '../scene/OfficeScene25D';

export function OpeningSequence() {
  const finishOpening = useGameStore((s) => s.finishOpening);
  const settings = useGameStore((s) => s.settings);
  const { lang } = useTranslation();

  const prefersSystemReduced =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const reducedMotion = settings.reducedMotion || prefersSystemReduced;

  const [beat, setBeat] = useState<OpeningSceneBeat>(reducedMotion ? 'ready' : 'dark');
  const completedRef = useRef(false);
  const timersRef = useRef<number[]>([]);

  const clearAllTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const finalize = useCallback(
    (playCue = true) => {
      if (completedRef.current) return;
      completedRef.current = true;
      clearAllTimers();
      soundEngine.stopOpeningAudio();
      if (playCue) {
        soundEngine.unlockAudioContext();
        soundEngine.playClick();
      }
      finishOpening();
    },
    [clearAllTimers, finishOpening]
  );

  useEffect(() => {
    completedRef.current = false;
    clearAllTimers();

    const handleUnlock = () => {
      soundEngine.unlockAudioContext();
    };
    window.addEventListener('pointerdown', handleUnlock, { once: true });
    window.addEventListener('keydown', handleUnlock, { once: true });

    if (reducedMotion) {
      setBeat('ready');
      soundEngine.playOpeningCue('ready');
      return () => {
        window.removeEventListener('pointerdown', handleUnlock);
        window.removeEventListener('keydown', handleUnlock);
        clearAllTimers();
        soundEngine.stopOpeningAudio();
      };
    }

    // 1. Dark screen -> 2. Room ambience (~0.6s)
    const tAmbience = window.setTimeout(() => {
      setBeat('ambience');
      soundEngine.playOpeningCue('workspace');
    }, 650);

    // 3. Reveal dim workspace (~1.7s)
    const tRoom = window.setTimeout(() => {
      setBeat('room');
    }, 1750);

    // 4. Focus inactive monitor (~3.2s)
    const tMonitorOff = window.setTimeout(() => {
      setBeat('monitor_off');
      soundEngine.playOpeningCue('pause');
    }, 3200);

    // 5 & 6. Activate monitor & start OS boot inside monitor (~4.6s)
    const tMonitorBoot = window.setTimeout(() => {
      setBeat('monitor_boot');
      soundEngine.playMonitorPowerOn();
      soundEngine.playOpeningCue('boot');
    }, 4600);

    // 7. Reveal Mesa OS desktop inside monitor (~6.3s)
    const tMonitorDesktop = window.setTimeout(() => {
      setBeat('monitor_desktop');
      soundEngine.playDiscovery();
    }, 6300);

    // 8 & 9. Introduce investigation environment & allow player to begin (~7.8s)
    const tReady = window.setTimeout(() => {
      setBeat('ready');
      soundEngine.playOpeningCue('ready');
    }, 7800);

    timersRef.current = [
      tAmbience,
      tRoom,
      tMonitorOff,
      tMonitorBoot,
      tMonitorDesktop,
      tReady,
    ];

    return () => {
      window.removeEventListener('pointerdown', handleUnlock);
      window.removeEventListener('keydown', handleUnlock);
      clearAllTimers();
      soundEngine.stopOpeningAudio();
    };
  }, [clearAllTimers, reducedMotion]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        finalize(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finalize]);

  const monitorLit =
    beat === 'monitor_boot' || beat === 'monitor_desktop' || beat === 'ready';
  const lampOn = beat === 'monitor_desktop' || beat === 'ready';
  const cameraZoom =
    beat === 'monitor_off'
      ? 1.12
      : beat === 'monitor_boot'
        ? 1.14
        : beat === 'monitor_desktop'
          ? 1.07
          : 1;

  const captionByBeat: Record<OpeningSceneBeat, string> =
    lang === 'en'
      ? {
          dark: '21:42 · Rain against the apartment window.',
          ambience: 'Another quiet night at the personal workstation.',
          room: 'Folders from previous checks still sit beside the lamp.',
          monitor_off: 'The screen rests in standby — until a new doubt arrives.',
          monitor_boot: 'Mesa OS initializes local verification tools and browser sandbox.',
          monitor_desktop: 'Every link, message, and tax ID leaves a trail you can inspect.',
          ready: 'Inspect the signs. Cross-check the sources. Decide before clicking.',
        }
      : {
          dark: '21:42 · Chuva leve contra o vidro do apartamento.',
          ambience: 'Mais uma noite tranquila na bancada pessoal de trabalho.',
          room: 'Pastas de checagens anteriores ainda aguardam ao lado da luminária.',
          monitor_off: 'O monitor descansa em espera — até surgir a próxima dúvida.',
          monitor_boot: 'O Mesa OS inicia as ferramentas locais e o navegador isolado.',
          monitor_desktop: 'Todo link, mensagem e cadastro deixa rastros que podem ser conferidos.',
          ready: 'Leia os sinais. Cruze as fontes. Decida antes de clicar.',
        };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#111214] text-[#F2F2F0] overflow-hidden select-none flex flex-col justify-between"
      role="region"
      aria-label={lang === 'en' ? 'Would You Click? Opening' : 'Abertura de Você Clicaria?'}
    >
      <OfficeScene25D
        mode="opening"
        openingBeat={beat}
        monitorLit={monitorLit}
        lampOn={lampOn}
        cameraZoom={reducedMotion ? 1 : cameraZoom}
        menuFocusSection="continue"
      />

      {/* Top Stage Header */}
      <header className="relative z-10 px-6 sm:px-10 lg:px-16 pt-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.18em] text-[#B4B7BA]">
          <Monitor className="w-3.5 h-3.5 text-[#E9EAEC]" aria-hidden="true" />
          <span>MESA OS · 21:42</span>
        </div>

        <button
          type="button"
          onClick={() => finalize(true)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-[#191B1E]/90 hover:bg-[#222529] border border-[#383D42] text-[11px] font-mono uppercase tracking-[0.14em] text-[#B4B7BA] hover:text-[#F2F2F0] transition-colors cursor-pointer whitespace-nowrap"
        >
          <FastForward className="w-3 h-3" aria-hidden="true" />
          <span>{lang === 'en' ? 'Skip · ESC' : 'Pular · ESC'}</span>
        </button>
      </header>

      {/* Center / Left Environment Introduction */}
      <main className="relative z-10 flex-1 flex items-center px-6 sm:px-10 lg:px-16 py-6">
        {beat === 'ready' && (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-lg bg-[#111214]/90 border border-[#383D42] rounded-sm p-6 sm:p-7 space-y-5 shadow-2xl"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#858A90]">
              {lang === 'en'
                ? 'Digital Investigation Environment'
                : 'Ambiente de Investigação Digital'}
            </p>

            <h1 className="font-display font-extrabold text-3xl sm:text-5xl tracking-[-0.03em] text-[#F2F2F0] leading-[1.02]">
              {lang === 'en' ? (
                <>
                  Would You Click<span className="text-[#B4B7BA]">?</span>
                </>
              ) : (
                <>
                  Você Clicaria<span className="text-[#B4B7BA]">?</span>
                </>
              )}
            </h1>

            <p className="font-editorial text-sm sm:text-base text-[#B4B7BA] leading-relaxed">
              {lang === 'en'
                ? 'Your workstation is online. Inspect everyday links, verify suspicious records, and issue grounded verdicts.'
                : 'Sua estação está pronta. Examine links do dia a dia, verifique registros suspeitos e tome decisões fundamentadas.'}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => finalize(true)}
                className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-sm bg-[#E9EAEC] hover:bg-[#F2F2F0] text-[#17191C] text-xs font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{lang === 'en' ? 'Begin Investigation' : 'Entrar na Estação'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <span className="font-mono text-[11px] text-[#858A90] uppercase tracking-wider">
                {lang === 'en' ? 'Press Enter' : 'Pressione Enter'}
              </span>
            </div>
          </motion.div>
        )}
      </main>

      {/* Bottom Subtitle Strip */}
      <footer className="relative z-10 px-6 sm:px-10 lg:px-16 pb-7 flex flex-col items-center gap-3 pointer-events-none">
        {settings.subtitlesEnabled && (
          <p className="subtitle-caption px-4 py-2 rounded-sm bg-[#111214]/92 border border-[#383D42] text-[#F2F2F0] text-center max-w-2xl shadow-lg">
            {captionByBeat[beat]}
          </p>
        )}
      </footer>
    </div>
  );
}
