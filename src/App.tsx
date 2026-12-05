import { useEffect } from 'react';
import { MotionConfig } from 'motion/react';
import { soundEngine } from './audio/soundEngine';
import { BootSequence } from './components/screens/BootSequence';
import { CaseHubScreen } from './components/screens/CaseHubScreen';
import { CaseReportScreen } from './components/screens/CaseReportScreen';
import { CreditsScreen } from './components/screens/CreditsScreen';
import { HowToPlayScreen } from './components/screens/HowToPlayScreen';
import { IntroSequence } from './components/screens/IntroSequence';
import { InvestigationWorkbench } from './components/screens/InvestigationWorkbench';
import { MainMenuScreen } from './components/screens/MainMenuScreen';
import { PersonalDesktopScreen } from './components/screens/PersonalDesktopScreen';
import { PersonalizeDesktopModal } from './components/screens/PersonalizeDesktopModal';
import { ProfileSetupModal } from './components/screens/ProfileSetupModal';
import { OpeningSequence } from './components/screens/OpeningSequence';
import { SettingsModal } from './components/ui/SettingsModal';
import { ToastStack } from './components/ui/ToastStack';
import { getUIText } from './i18n';
import { useGameStore } from './store/useGameStore';

export default function App() {
  const screen = useGameStore((s) => s.screen);
  const settings = useGameStore((s) => s.settings);
  const hydratePlayerAvatar = useGameStore((s) => s.hydratePlayerAvatar);
  const hydrateCustomWallpaper = useGameStore((s) => s.hydrateCustomWallpaper);
  const tickActivePlaytime = useGameStore((s) => s.tickActivePlaytime);

  // Hydrate player avatar and custom wallpaper from IndexedDB once on startup
  useEffect(() => {
    void hydratePlayerAvatar();
    void hydrateCustomWallpaper();
  }, [hydratePlayerAvatar, hydrateCustomWallpaper]);

  // Sync HTML lang, document title, meta description, display calibration, and subtitle attrs
  useEffect(() => {
    const ui = getUIText(settings.language);
    const root = document.documentElement;
    root.lang = settings.language === 'en' ? 'en' : 'pt-BR';
    root.dataset.accent = settings.desktop.osAccentTheme ?? 'tungsten';
    root.dataset.subtitleSize = settings.subtitleSize ?? 'medium';
    root.dataset.subtitleContrast = settings.subtitleHighContrast ? 'high' : 'standard';

    const uiScale = settings.uiScale ?? 1;
    root.style.fontSize = `${Math.round(uiScale * 1600) / 100}px`;
    root.style.setProperty('--text-scale', String(settings.textScale ?? 1));

    const brightness = settings.brightness ?? 1;
    root.style.filter =
      Math.abs(brightness - 1) > 0.005 ? `brightness(${brightness})` : '';

    document.title = ui.meta.pageTitle;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) {
      descMeta.setAttribute('content', ui.meta.pageDescription);
    }
  }, [
    settings.language,
    settings.desktop.osAccentTheme,
    settings.uiScale,
    settings.textScale,
    settings.brightness,
    settings.subtitleSize,
    settings.subtitleHighContrast,
  ]);

  // Active-gameplay living world clock (ticks 1s only while actively on Desktop/Workbench)
  useEffect(() => {
    const id = window.setInterval(() => {
      tickActivePlaytime(1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [tickActivePlaytime]);

  // Unlock subtle procedural ambience on first pointer/key interaction if enabled
  useEffect(() => {
    const unlockAmbience = () => {
      if (settings.audioEnabled && settings.ambienceEnabled) {
        soundEngine.startAmbience();
      }
    };
    window.addEventListener('pointerdown', unlockAmbience, { once: true });
    window.addEventListener('keydown', unlockAmbience, { once: true });
    return () => {
      window.removeEventListener('pointerdown', unlockAmbience);
      window.removeEventListener('keydown', unlockAmbience);
    };
  }, [settings.audioEnabled, settings.ambienceEnabled]);

  const textScaleActive = (settings.textScale ?? 1) > 1.01;
  const rootClasses = [
    settings.reducedMotion ? 'reduce-motion' : '',
    settings.highContrast ? 'high-contrast' : '',
    settings.highlightClues ? 'highlight-clues' : '',
    settings.readabilityMode ? 'enhanced-readability' : '',
    textScaleActive ? 'text-scale-active' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <MotionConfig reducedMotion={settings.reducedMotion ? 'always' : 'user'}>
      <div
        className={rootClasses}
        data-accent={settings.desktop.osAccentTheme ?? 'tungsten'}
        data-os-theme={settings.desktop.osTheme}
        data-subtitle-size={settings.subtitleSize ?? 'medium'}
        data-subtitle-contrast={settings.subtitleHighContrast ? 'high' : 'standard'}
      >
        {screen === 'OPENING' && <OpeningSequence />}
        {screen === 'TITLE' && <MainMenuScreen />}
        {screen === 'INTRO' && <IntroSequence />}
        {screen === 'BOOT' && <BootSequence />}
        {screen === 'HUB' && <CaseHubScreen />}
        {screen === 'HOW_TO_PLAY' && <HowToPlayScreen />}
        {screen === 'CREDITS' && <CreditsScreen />}
        {screen === 'WORKBENCH' && <InvestigationWorkbench />}
        {screen === 'FREE_ROAM' && <PersonalDesktopScreen />}
        {screen === 'REPORT' && <CaseReportScreen />}

        <ProfileSetupModal />
        <PersonalizeDesktopModal />
        <SettingsModal />
        <ToastStack />
      </div>
    </MotionConfig>
  );
}
