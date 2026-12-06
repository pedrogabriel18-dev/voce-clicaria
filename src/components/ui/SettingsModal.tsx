import {
  Accessibility,
  AlertCircle,
  AudioLines,
  Bell,
  Captions,
  CheckCircle2,
  CloudRain,
  Compass,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Gamepad2,
  Globe,
  Highlighter,
  Keyboard,
  Lightbulb,
  Maximize2,
  Monitor,
  Music,
  Play,
  RotateCcw,
  Scale,
  Shield,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  SunMedium,
  Tv,
  Type,
  Unlock,
  Upload,
  UserCog,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useTranslation } from '../../i18n';
import { useGameStore } from '../../store/useGameStore';
import type { GameLanguage, NotificationFrequency, SettingsTabId, SubtitleSize } from '../../types/game';
import { PixelPortrait } from './PixelPortrait';

function SwitchControl({
  checked,
  disabled,
  onClick,
  onLabel,
  offLabel,
}: {
  checked: boolean;
  disabled?: boolean;
  onClick: () => void;
  onLabel: string;
  offLabel: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={checked ? onLabel : offLabel}
      disabled={disabled}
      onClick={onClick}
      className="inline-flex items-center gap-2.5 cursor-pointer whitespace-nowrap disabled:opacity-35 shrink-0"
    >
      <span className="text-[11px] font-mono text-[#B4B7BA] tabular-nums">
        {checked ? onLabel : offLabel}
      </span>
      <span
        aria-hidden="true"
        className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-sm border transition-colors ${
          checked
            ? 'bg-[#E9EAEC] border-[#E9EAEC]'
            : 'bg-[#222529] border-[#383D42]'
        }`}
      >
        <span
          className={`inline-block h-3.5 w-3.5 rounded-[1px] transition-transform ${
            checked ? 'translate-x-[18px] bg-[#17191C]' : 'translate-x-[3px] bg-[#F2F2F0]'
          }`}
        />
      </span>
    </button>
  );
}

export function SettingsModal() {
  const isOpen = useGameStore((s) => s.isSettingsModalOpen);
  const setOpen = useGameStore((s) => s.setSettingsModalOpen);
  const setPersonalizeOpen = useGameStore((s) => s.setPersonalizeModalOpen);
  const settings = useGameStore((s) => s.settings);
  const updateSettings = useGameStore((s) => s.updateSettings);
  const setLanguage = useGameStore((s) => s.setLanguage);
  const notificationSettings = useGameStore((s) => s.notificationSettings);
  const updateNotificationSettings = useGameStore((s) => s.updateNotificationSettings);
  const playerProfile = useGameStore((s) => s.playerProfile);
  const playerAvatarDataUrl = useGameStore((s) => s.playerAvatarDataUrl);
  const openProfileModal = useGameStore((s) => s.openProfileModal);
  const replayOpening = useGameStore((s) => s.replayOpening);
  const startTutorial = useGameStore((s) => s.startTutorial);
  const resetCoachMarks = useGameStore((s) => s.resetCoachMarks);
  const resetAllProgress = useGameStore((s) => s.resetAllProgress);
  const exportSaveFile = useGameStore((s) => s.exportSaveFile);
  const importSaveFile = useGameStore((s) => s.importSaveFile);
  const settingsInitialTab = useGameStore((s) => s.settingsInitialTab);
  const { lang, t } = useTranslation();

  const [activeTab, setActiveTab] = useState<SettingsTabId>('audio');
  const [confirmReset, setConfirmReset] = useState(false);
  const [saveMessage, setSaveMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [activeDocPreview, setActiveDocPreview] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(
    typeof document !== 'undefined' ? Boolean(document.fullscreenElement) : false
  );
  const [fullscreenError, setFullscreenError] = useState(false);

  useEffect(() => {
    if (isOpen && settingsInitialTab) {
      setActiveTab(settingsInitialTab);
    }
  }, [isOpen, settingsInitialTab]);

  useEffect(() => {
    const syncFullscreen = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', syncFullscreen);
    return () => document.removeEventListener('fullscreenchange', syncFullscreen);
  }, []);

  useEffect(() => {
    if (!isOpen) {
      setConfirmReset(false);
      setFullscreenError(false);
      setSaveMessage(null);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, setOpen]);

  if (!isOpen) return null;

  const portraitCharId = playerProfile.isDefaultIdentity
    ? 'alex-menezes'
    : playerProfile.handle;
  const highlightCluesEnabled = Boolean(settings.highlightClues);
  const fullscreenSupported =
    typeof document !== 'undefined' && Boolean(document.fullscreenEnabled);

  const toggleFullscreen = async () => {
    setFullscreenError(false);
    if (!fullscreenSupported) {
      setFullscreenError(true);
      return;
    }
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      setFullscreenError(true);
    }
  };

  const categories: Array<{ id: SettingsTabId; label: string; icon: typeof Volume2 }> = [
    { id: 'audio', label: t.settings.categories.audio, icon: Volume2 },
    { id: 'display', label: t.settings.categories.display, icon: Monitor },
    { id: 'accessibility', label: t.settings.categories.accessibility, icon: Accessibility },
    { id: 'subtitlesAndLanguage', label: t.settings.categories.subtitlesAndLanguage, icon: Captions },
    { id: 'gameplay', label: t.settings.categories.gameplay, icon: Gamepad2 },
    { id: 'controls', label: t.settings.categories.controls, icon: Keyboard },
    { id: 'legal', label: t.settings.categories.legal, icon: ShieldCheck },
  ];

  const globalControls =
    lang === 'en'
      ? [
          { key: '↑ / ↓', label: 'Navigate main menu items' },
          { key: 'Enter / Space', label: 'Confirm menu action or advance opening' },
          { key: 'ESC', label: 'Pause investigation, close modal, or return' },
        ]
      : [
          { key: '↑ / ↓', label: 'Navegar pelos itens do menu principal' },
          { key: 'Enter / Espaço', label: 'Confirmar opção do menu ou avançar abertura' },
          { key: 'ESC', label: 'Pausar investigação, fechar janela ou voltar' },
        ];

  const workbenchControls =
    lang === 'en'
      ? [
          { key: '1–5', label: 'Switch between open investigation apps' },
          { key: 'N', label: 'Open / minimize Investigation Notebook' },
          { key: 'P', label: 'Pick up / stow simulated smartphone' },
          { key: 'D / F / E', label: 'Switch Dossier, Verification Tools, or Clues' },
        ]
      : [
          { key: '1–5', label: 'Alternar entre os aplicativos do caso' },
          { key: 'N', label: 'Abrir / minimizar Caderno de Investigação' },
          { key: 'P', label: 'Pegar / guardar celular simulado' },
          { key: 'D / F / E', label: 'Alternar Dossiê, Ferramentas ou Pistas' },
        ];

  const navigationControls =
    lang === 'en'
      ? [
          { key: 'Desk Lamp', label: 'Click lamp head to switch warm tungsten light' },
          { key: 'Coffee Mug', label: 'Click ceramic mug on desk coaster' },
          { key: 'Sticky Note', label: 'Click curled memo beside monitor for tip' },
          { key: 'Double-Click / Drag', label: 'Open desktop shortcuts & position windows' },
        ]
      : [
          { key: 'Luminária', label: 'Clique para alternar a luz quente da bancada' },
          { key: 'Caneca', label: 'Clique na caneca de cerâmica sobre a mesa' },
          { key: 'Recado', label: 'Clique no bilhete ao lado do monitor para ler' },
          { key: 'Duplo Clique / Arrastar', label: 'Abrir atalhos e organizar janelas' },
        ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111214]/86 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-modal-title"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-4xl bg-[#191B1E] border border-[#383D42] rounded-sm shadow-2xl overflow-hidden max-h-[90vh] flex flex-col text-[#F2F2F0]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#383D42] shrink-0 bg-[#222529]">
          <div>
            <h2
              id="settings-modal-title"
              className="text-xl font-display font-bold text-[#F2F2F0]"
            >
              {t.settings.title}
            </h2>
            <p className="text-xs text-[#B4B7BA]">{t.settings.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={t.common.close}
            className="p-2 rounded-sm text-[#B4B7BA] hover:text-[#F2F2F0] hover:bg-[#191B1E] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body: Left Category Sidebar + Right Active Panel */}
        <div className="flex-1 min-h-0 flex flex-col md:flex-row overflow-hidden">
          <nav
            aria-label={t.settings.title}
            className="shrink-0 md:w-60 border-b md:border-b-0 md:border-r border-[#383D42] bg-[#111214] p-2.5 flex md:flex-col gap-1 overflow-x-auto"
          >
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveTab(cat.id)}
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded-sm text-xs text-left transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#222529] text-[#F2F2F0] font-semibold border border-[#383D42]'
                      : 'text-[#B4B7BA] hover:text-[#F2F2F0] hover:bg-[#191B1E] border border-transparent'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#E9EAEC]' : ''}`}
                    aria-hidden="true"
                  />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {/* 1. AUDIO */}
            {activeTab === 'audio' && (
              <div className="space-y-5">
                <div className="border border-[#383D42] bg-[#111214] rounded-sm divide-y divide-[#383D42]">
                  <div className="p-4 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      {settings.audioEnabled ? (
                        <Volume2 className="w-4 h-4 text-[#F2F2F0]" aria-hidden="true" />
                      ) : (
                        <VolumeX className="w-4 h-4 text-[#858A90]" aria-hidden="true" />
                      )}
                      <div>
                        <p className="text-sm font-medium text-[#F2F2F0]">{t.settings.masterAudio}</p>
                        <p className="text-xs text-[#B4B7BA]">{t.settings.masterAudioDesc}</p>
                      </div>
                    </div>
                    <SwitchControl
                      checked={settings.audioEnabled}
                      onClick={() => updateSettings({ audioEnabled: !settings.audioEnabled })}
                      onLabel={t.common.on}
                      offLabel={t.common.off}
                    />
                  </div>

                  <div className="p-4 flex items-center justify-between gap-4">
                    <label htmlFor="volume-master-range" className="text-xs text-[#F2F2F0] tabular-nums">
                      {t.settings.masterVolumeLabel} ({Math.round((settings.masterVolume ?? 0.85) * 100)}%)
                    </label>
                    <input
                      id="volume-master-range"
                      type="range"
                      min={0}
                      max={100}
                      value={Math.round((settings.masterVolume ?? 0.85) * 100)}
                      disabled={!settings.audioEnabled}
                      onChange={(e) => updateSettings({ masterVolume: Number(e.target.value) / 100 })}
                      className="w-48 cursor-pointer disabled:opacity-35 accent-[#E9EAEC]"
                    />
                  </div>

                  <div className="p-4 flex items-center justify-between gap-4">
                    <label htmlFor="volume-sfx-range" className="text-xs text-[#B4B7BA] tabular-nums">
                      {t.settings.sfxVolume} ({Math.round(settings.volume * 100)}%)
                    </label>
                    <input
                      id="volume-sfx-range"
                      type="range"
                      min={0}
                      max={100}
                      value={Math.round(settings.volume * 100)}
                      disabled={!settings.audioEnabled}
                      onChange={(e) => updateSettings({ volume: Number(e.target.value) / 100 })}
                      className="w-48 cursor-pointer disabled:opacity-35 accent-[#E9EAEC]"
                    />
                  </div>

                  <div className="p-4 space-y-3">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <CloudRain className="w-4 h-4 text-[#B4B7BA]" aria-hidden="true" />
                        <p className="text-sm font-medium text-[#F2F2F0]">{t.settings.ambienceToggle}</p>
                      </div>
                      <SwitchControl
                        checked={settings.ambienceEnabled}
                        disabled={!settings.audioEnabled}
                        onClick={() => updateSettings({ ambienceEnabled: !settings.ambienceEnabled })}
                        onLabel={t.common.on}
                        offLabel={t.common.off}
                      />
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <label htmlFor="volume-ambience-range" className="text-xs text-[#B4B7BA] tabular-nums">
                        {t.settings.ambienceVolume} ({Math.round(settings.ambienceVolume * 100)}%)
                      </label>
                      <input
                        id="volume-ambience-range"
                        type="range"
                        min={0}
                        max={100}
                        value={Math.round(settings.ambienceVolume * 100)}
                        disabled={!settings.audioEnabled || !settings.ambienceEnabled}
                        onChange={(e) => updateSettings({ ambienceVolume: Number(e.target.value) / 100 })}
                        className="w-48 cursor-pointer disabled:opacity-35 accent-[#E9EAEC]"
                      />
                    </div>
                  </div>

                  <div className="p-4 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <Tv className="w-4 h-4 text-[#B4B7BA]" aria-hidden="true" />
                      <p className="text-sm font-medium text-[#F2F2F0]">{t.settings.videoAudioToggle}</p>
                    </div>
                    <SwitchControl
                      checked={settings.videoAudioEnabled}
                      disabled={!settings.audioEnabled}
                      onClick={() => updateSettings({ videoAudioEnabled: !settings.videoAudioEnabled })}
                      onLabel={t.common.on}
                      offLabel={t.common.off}
                    />
                  </div>

                  <div className="p-4 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <AudioLines className="w-4 h-4 text-[#B4B7BA]" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-medium text-[#F2F2F0]">{t.settings.dialogueAudioToggle}</p>
                        <p className="text-xs text-[#B4B7BA]">{t.settings.dialogueAudioDesc}</p>
                      </div>
                    </div>
                    <SwitchControl
                      checked={settings.dialogueAudioEnabled}
                      disabled={!settings.audioEnabled || !settings.videoAudioEnabled}
                      onClick={() =>
                        updateSettings({ dialogueAudioEnabled: !settings.dialogueAudioEnabled })
                      }
                      onLabel={t.common.on}
                      offLabel={t.common.off}
                    />
                  </div>

                  <div className="p-4 space-y-3">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <Music className="w-4 h-4 text-[#B4B7BA]" aria-hidden="true" />
                        <p className="text-sm font-medium text-[#F2F2F0]">{t.settings.musicAudioToggle}</p>
                      </div>
                      <SwitchControl
                        checked={settings.musicAudioEnabled}
                        disabled={!settings.audioEnabled}
                        onClick={() => updateSettings({ musicAudioEnabled: !settings.musicAudioEnabled })}
                        onLabel={t.common.on}
                        offLabel={t.common.off}
                      />
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <label htmlFor="volume-music-range" className="text-xs text-[#B4B7BA] tabular-nums">
                        {t.settings.musicVolumeLabel} ({Math.round((settings.musicVolume ?? 0.55) * 100)}%)
                      </label>
                      <input
                        id="volume-music-range"
                        type="range"
                        min={0}
                        max={100}
                        value={Math.round((settings.musicVolume ?? 0.55) * 100)}
                        disabled={!settings.audioEnabled || !settings.musicAudioEnabled}
                        onChange={(e) => updateSettings({ musicVolume: Number(e.target.value) / 100 })}
                        className="w-48 cursor-pointer disabled:opacity-35 accent-[#E9EAEC]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 2. DISPLAY */}
            {activeTab === 'display' && (
              <div className="space-y-5">
                <div className="border border-[#383D42] bg-[#111214] rounded-sm divide-y divide-[#383D42]">
                  <div className="p-4 space-y-2">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <Maximize2 className="w-4 h-4 text-[#B4B7BA]" aria-hidden="true" />
                        <div>
                          <p className="text-sm font-medium text-[#F2F2F0]">{t.settings.fullscreenToggle}</p>
                          <p className="text-xs text-[#B4B7BA]">{t.settings.fullscreenDesc}</p>
                        </div>
                      </div>
                      <SwitchControl
                        checked={isFullscreen}
                        disabled={!fullscreenSupported}
                        onClick={() => void toggleFullscreen()}
                        onLabel={t.common.on}
                        offLabel={t.common.off}
                      />
                    </div>
                    {(!fullscreenSupported || fullscreenError) && (
                      <p className="text-[11px] font-mono text-[#858A90]">
                        {t.settings.fullscreenUnsupported}
                      </p>
                    )}
                  </div>

                  <div className="p-4 space-y-2">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <SlidersHorizontal className="w-4 h-4 text-[#B4B7BA]" aria-hidden="true" />
                        <div>
                          <label htmlFor="display-ui-scale" className="text-sm font-medium text-[#F2F2F0]">
                            {t.settings.uiScaleLabel} ({Math.round((settings.uiScale ?? 1) * 100)}%)
                          </label>
                          <p className="text-xs text-[#B4B7BA]">{t.settings.uiScaleDesc}</p>
                        </div>
                      </div>
                      <input
                        id="display-ui-scale"
                        type="range"
                        min={90}
                        max={115}
                        step={5}
                        value={Math.round((settings.uiScale ?? 1) * 100)}
                        onChange={(e) => updateSettings({ uiScale: Number(e.target.value) / 100 })}
                        className="w-44 cursor-pointer accent-[#E9EAEC]"
                      />
                    </div>
                  </div>

                  <div className="p-4 space-y-2">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <SunMedium className="w-4 h-4 text-[#B4B7BA]" aria-hidden="true" />
                        <div>
                          <label htmlFor="display-brightness" className="text-sm font-medium text-[#F2F2F0]">
                            {t.settings.brightnessLabel} ({Math.round((settings.brightness ?? 1) * 100)}%)
                          </label>
                          <p className="text-xs text-[#B4B7BA]">{t.settings.brightnessDesc}</p>
                        </div>
                      </div>
                      <input
                        id="display-brightness"
                        type="range"
                        min={80}
                        max={120}
                        step={5}
                        value={Math.round((settings.brightness ?? 1) * 100)}
                        onChange={(e) => updateSettings({ brightness: Number(e.target.value) / 100 })}
                        className="w-44 cursor-pointer accent-[#E9EAEC]"
                      />
                    </div>
                  </div>
                </div>

                {/* Identity & Mesa OS Personalization */}
                <div className="border border-[#383D42] bg-[#111214] rounded-sm divide-y divide-[#383D42]">
                  <div className="p-4 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <PixelPortrait
                        characterId={portraitCharId}
                        name={playerProfile.displayName}
                        imageUrl={playerAvatarDataUrl}
                        size={40}
                        rounded="sm"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-[#F2F2F0] truncate">
                          {playerProfile.displayName}
                        </p>
                        <p className="text-xs font-mono text-[#858A90] truncate">
                          {playerProfile.handle}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setOpen(false);
                        openProfileModal('edit');
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm text-xs font-semibold cursor-pointer shrink-0 whitespace-nowrap bg-[#E9EAEC] text-[#17191C] hover:bg-[#F2F2F0] transition-colors"
                    >
                      <UserCog className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.menu.profileBtn}</span>
                    </button>
                  </div>

                  <div className="p-4 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <Monitor className="w-4 h-4 text-[#B4B7BA]" aria-hidden="true" />
                      <p className="text-sm font-medium text-[#F2F2F0]">{t.personalize.title}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setOpen(false);
                        setPersonalizeOpen(true);
                      }}
                      className="px-3.5 py-2 rounded-sm border border-[#383D42] bg-[#222529] hover:bg-[#292D32] text-xs font-medium text-[#F2F2F0] cursor-pointer whitespace-nowrap transition-colors"
                    >
                      {t.settings.openPersonalizeBtn}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* 3. ACCESSIBILITY */}
            {activeTab === 'accessibility' && (
              <div className="border border-[#383D42] bg-[#111214] rounded-sm divide-y divide-[#383D42]">
                <div className="p-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Eye className="w-4 h-4 text-[#B4B7BA]" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-medium text-[#F2F2F0]">{t.settings.reducedMotion}</p>
                      <p className="text-xs text-[#B4B7BA]">{t.settings.reducedMotionDesc}</p>
                    </div>
                  </div>
                  <SwitchControl
                    checked={settings.reducedMotion}
                    onClick={() => updateSettings({ reducedMotion: !settings.reducedMotion })}
                    onLabel={t.common.on}
                    offLabel={t.common.off}
                  />
                </div>

                <div className="p-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Eye className="w-4 h-4 text-[#B4B7BA]" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-medium text-[#F2F2F0]">{t.settings.highContrast}</p>
                      <p className="text-xs text-[#B4B7BA]">{t.settings.highContrastDesc}</p>
                    </div>
                  </div>
                  <SwitchControl
                    checked={settings.highContrast}
                    onClick={() => updateSettings({ highContrast: !settings.highContrast })}
                    onLabel={t.common.on}
                    offLabel={t.common.off}
                  />
                </div>

                <div className="p-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Type className="w-4 h-4 text-[#B4B7BA]" aria-hidden="true" />
                    <div>
                      <label htmlFor="acc-text-scale" className="text-sm font-medium text-[#F2F2F0]">
                        {t.settings.textScaleLabel} ({Math.round((settings.textScale ?? 1) * 100)}%)
                      </label>
                      <p className="text-xs text-[#B4B7BA]">{t.settings.textScaleDesc}</p>
                    </div>
                  </div>
                  <input
                    id="acc-text-scale"
                    type="range"
                    min={95}
                    max={125}
                    step={5}
                    value={Math.round((settings.textScale ?? 1) * 100)}
                    onChange={(e) => updateSettings({ textScale: Number(e.target.value) / 100 })}
                    className="w-44 cursor-pointer accent-[#E9EAEC]"
                  />
                </div>

                <div className="p-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Type className="w-4 h-4 text-[#B4B7BA]" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-medium text-[#F2F2F0]">{t.settings.readabilityModeLabel}</p>
                      <p className="text-xs text-[#B4B7BA]">{t.settings.readabilityModeDesc}</p>
                    </div>
                  </div>
                  <SwitchControl
                    checked={Boolean(settings.readabilityMode)}
                    onClick={() => updateSettings({ readabilityMode: !settings.readabilityMode })}
                    onLabel={t.common.on}
                    offLabel={t.common.off}
                  />
                </div>

                <div className="p-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Highlighter className="w-4 h-4 text-[#B4B7BA]" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-medium text-[#F2F2F0]">{t.settings.highlightClues}</p>
                      <p className="text-xs text-[#B4B7BA]">{t.settings.highlightCluesDesc}</p>
                    </div>
                  </div>
                  <SwitchControl
                    checked={highlightCluesEnabled}
                    onClick={() => updateSettings({ highlightClues: !highlightCluesEnabled })}
                    onLabel={t.common.on}
                    offLabel={t.common.off}
                  />
                </div>
              </div>
            )}

            {/* 4. SUBTITLES & LANGUAGE */}
            {activeTab === 'subtitlesAndLanguage' && (
              <div className="border border-[#383D42] bg-[#111214] rounded-sm divide-y divide-[#383D42]">
                <div className="p-4 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <Globe className="w-4 h-4 text-[#B4B7BA] shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-medium text-[#F2F2F0]">{t.common.languageLabel}</p>
                      <p className="text-xs text-[#B4B7BA]">{t.settings.languageDesc}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 bg-[#191B1E] p-1 rounded-sm border border-[#383D42]">
                    {(
                      [
                        { id: 'pt-BR', label: t.common.portugueseLabel },
                        { id: 'en', label: t.common.englishLabel },
                      ] as Array<{ id: GameLanguage; label: string }>
                    ).map((opt) => {
                      const active = lang === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setLanguage(opt.id)}
                          className={`px-3 py-1.5 rounded-sm text-xs cursor-pointer transition-colors whitespace-nowrap ${
                            active
                              ? 'bg-[#E9EAEC] text-[#17191C] font-semibold'
                              : 'text-[#B4B7BA] hover:text-[#F2F2F0]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="p-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Captions className="w-4 h-4 text-[#B4B7BA]" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-medium text-[#F2F2F0]">{t.settings.subtitlesEnabledLabel}</p>
                      <p className="text-xs text-[#B4B7BA]">{t.settings.subtitlesEnabledDesc}</p>
                    </div>
                  </div>
                  <SwitchControl
                    checked={settings.subtitlesEnabled ?? true}
                    onClick={() =>
                      updateSettings({ subtitlesEnabled: !(settings.subtitlesEnabled ?? true) })
                    }
                    onLabel={t.common.on}
                    offLabel={t.common.off}
                  />
                </div>

                <div className="p-4 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-sm font-medium text-[#F2F2F0]">{t.settings.subtitleSizeLabel}</p>
                  <div className="flex items-center gap-1 bg-[#191B1E] p-1 rounded-sm border border-[#383D42]">
                    {(
                      [
                        { id: 'small', label: t.settings.subtitleSizeSmall },
                        { id: 'medium', label: t.settings.subtitleSizeMedium },
                        { id: 'large', label: t.settings.subtitleSizeLarge },
                      ] as Array<{ id: SubtitleSize; label: string }>
                    ).map((opt) => {
                      const active = (settings.subtitleSize ?? 'medium') === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          disabled={!(settings.subtitlesEnabled ?? true)}
                          onClick={() => updateSettings({ subtitleSize: opt.id })}
                          className={`px-2.5 py-1 rounded-sm text-xs cursor-pointer disabled:opacity-40 whitespace-nowrap ${
                            active
                              ? 'bg-[#E9EAEC] text-[#17191C] font-semibold'
                              : 'text-[#B4B7BA] hover:text-[#F2F2F0]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="p-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-[#F2F2F0]">{t.settings.subtitleHighContrastLabel}</p>
                    <p className="text-xs text-[#B4B7BA]">{t.settings.subtitleHighContrastDesc}</p>
                  </div>
                  <SwitchControl
                    checked={Boolean(settings.subtitleHighContrast)}
                    disabled={!(settings.subtitlesEnabled ?? true)}
                    onClick={() =>
                      updateSettings({ subtitleHighContrast: !settings.subtitleHighContrast })
                    }
                    onLabel={t.common.on}
                    offLabel={t.common.off}
                  />
                </div>
              </div>
            )}

            {/* 5. GAMEPLAY */}
            {activeTab === 'gameplay' && (
              <div className="space-y-5">
                <div className="border border-[#383D42] bg-[#111214] rounded-sm divide-y divide-[#383D42]">
                  <div className="p-4 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <Lightbulb className="w-4 h-4 text-[#B4B7BA]" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-medium text-[#F2F2F0]">{t.settings.hintsEnabledLabel}</p>
                        <p className="text-xs text-[#B4B7BA]">{t.settings.hintsEnabledDesc}</p>
                      </div>
                    </div>
                    <SwitchControl
                      checked={settings.hintsEnabled ?? true}
                      onClick={() =>
                        updateSettings({ hintsEnabled: !(settings.hintsEnabled ?? true) })
                      }
                      onLabel={t.common.on}
                      offLabel={t.common.off}
                    />
                  </div>

                  <div className="p-4 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <ShieldCheck className="w-4 h-4 text-[#B4B7BA]" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-medium text-[#F2F2F0]">{t.settings.confirmDecisionsLabel}</p>
                        <p className="text-xs text-[#B4B7BA]">{t.settings.confirmDecisionsDesc}</p>
                      </div>
                    </div>
                    <SwitchControl
                      checked={settings.confirmDecisions ?? true}
                      onClick={() =>
                        updateSettings({ confirmDecisions: !(settings.confirmDecisions ?? true) })
                      }
                      onLabel={t.common.on}
                      offLabel={t.common.off}
                    />
                  </div>

                  <div className="p-4 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <Highlighter className="w-4 h-4 text-[#B4B7BA]" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-medium text-[#F2F2F0]">
                          {lang === 'en' ? 'Interactive First-Case Tips' : 'Dicas Guiadas no Primeiro Caso'}
                        </p>
                        <p className="text-xs text-[#B4B7BA]">
                          {lang === 'en'
                            ? 'Show gentle contextual prompts while learning the investigation flow.'
                            : 'Exibir dicas discretas na tela enquanto você aprende o fluxo de investigação.'}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={resetCoachMarks}
                        className="px-2.5 py-1 rounded-sm border border-[#383D42] bg-[#222529] hover:bg-[#292D32] text-[11px] font-medium text-[#F2F2F0] cursor-pointer whitespace-nowrap transition-colors"
                      >
                        {lang === 'en' ? 'Reset tips' : 'Reativar'}
                      </button>
                      <SwitchControl
                        checked={settings.coachMarksEnabled ?? true}
                        onClick={() =>
                          updateSettings({ coachMarksEnabled: !(settings.coachMarksEnabled ?? true) })
                        }
                        onLabel={t.common.on}
                        offLabel={t.common.off}
                      />
                    </div>
                  </div>

                  <div className="p-4 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <Unlock className="w-4 h-4 text-[#B4B7BA]" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-medium text-[#F2F2F0]">{t.settings.freeMode}</p>
                        <p className="text-xs text-[#B4B7BA]">{t.settings.freeModeDesc}</p>
                      </div>
                    </div>
                    <SwitchControl
                      checked={settings.freeMode}
                      onClick={() => updateSettings({ freeMode: !settings.freeMode })}
                      onLabel={t.common.on}
                      offLabel={t.common.off}
                    />
                  </div>

                  <div className="p-4 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <Play className="w-4 h-4 text-[#B4B7BA]" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-medium text-[#F2F2F0]">
                          {lang === 'en' ? 'Game Opening' : 'Abertura do Jogo'}
                        </p>
                        <p className="text-xs text-[#B4B7BA]">
                          {lang === 'en'
                            ? 'Replay the Você Clicaria? workstation opening sequence.'
                            : 'Rever a sequência de abertura na bancada de Você Clicaria?.'}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={replayOpening}
                      className="px-3.5 py-2 rounded-sm border border-[#383D42] bg-[#222529] hover:bg-[#292D32] text-xs font-medium text-[#F2F2F0] cursor-pointer whitespace-nowrap transition-colors"
                    >
                      {lang === 'en' ? 'Replay Opening' : 'Rever Abertura'}
                    </button>
                  </div>

                  <div className="p-4 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <Compass className="w-4 h-4 text-[#B4B7BA]" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-medium text-[#F2F2F0]">{t.settings.replayTutorialBtn}</p>
                        <p className="text-xs text-[#B4B7BA]">{t.settings.replayTutorialDesc}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setOpen(false);
                        startTutorial(false);
                      }}
                      className="px-3.5 py-2 rounded-sm border border-[#383D42] bg-[#222529] hover:bg-[#292D32] text-xs font-medium text-[#F2F2F0] cursor-pointer whitespace-nowrap transition-colors"
                    >
                      {t.settings.replayTutorialBtn}
                    </button>
                  </div>
                </div>

                {/* Living World Notifications */}
                <div className="space-y-2">
                  <h3 className="text-[11px] font-mono uppercase tracking-wider text-[#858A90]">
                    {t.settings.notificationsSection}
                  </h3>
                  <div className="border border-[#383D42] bg-[#111214] rounded-sm divide-y divide-[#383D42]">
                    <div className="p-4 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <Bell className="w-4 h-4 text-[#B4B7BA]" aria-hidden="true" />
                        <p className="text-sm font-medium text-[#F2F2F0]">{t.settings.notifEnabled}</p>
                      </div>
                      <SwitchControl
                        checked={notificationSettings.enabled}
                        onClick={() =>
                          updateNotificationSettings({ enabled: !notificationSettings.enabled })
                        }
                        onLabel={t.common.on}
                        offLabel={t.common.off}
                      />
                    </div>

                    <div className="p-4 flex flex-wrap items-center justify-between gap-4">
                      <p className="text-sm font-medium text-[#F2F2F0]">{t.settings.notifFrequency}</p>
                      <div className="flex items-center gap-1 bg-[#191B1E] p-1 rounded-sm border border-[#383D42]">
                        {(
                          [
                            { id: 'minimal', label: t.settings.freqMinimal },
                            { id: 'normal', label: t.settings.freqNormal },
                            { id: 'frequent', label: t.settings.freqFrequent },
                          ] as Array<{ id: NotificationFrequency; label: string }>
                        ).map((opt) => {
                          const active = notificationSettings.frequency === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              disabled={!notificationSettings.enabled}
                              onClick={() => updateNotificationSettings({ frequency: opt.id })}
                              className={`px-2.5 py-1 rounded-sm text-xs cursor-pointer disabled:opacity-40 whitespace-nowrap ${
                                active
                                  ? 'bg-[#E9EAEC] text-[#17191C] font-semibold'
                                  : 'text-[#B4B7BA] hover:text-[#F2F2F0]'
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="p-4 flex items-center justify-between gap-4">
                      <p className="text-sm font-medium text-[#F2F2F0]">{t.settings.notifQuietMode}</p>
                      <SwitchControl
                        checked={notificationSettings.quietMode}
                        onClick={() =>
                          updateNotificationSettings({ quietMode: !notificationSettings.quietMode })
                        }
                        onLabel={t.common.on}
                        offLabel={t.common.off}
                      />
                    </div>
                  </div>
                </div>

                {/* Danger / Reset Progress */}
                <div className="p-4 border border-[#E05252]/40 bg-[#E05252]/8 rounded-sm flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-[#F2F2F0]">{t.settings.resetConfirmTitle}</p>
                    <p className="text-xs text-[#B4B7BA]">{t.settings.resetConfirmText}</p>
                  </div>
                  {!confirmReset ? (
                    <button
                      type="button"
                      onClick={() => setConfirmReset(true)}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-sm text-xs font-medium bg-[#E05252]/15 text-[#F2F2F0] border border-[#E05252]/50 hover:bg-[#E05252]/25 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.settings.resetBtn}</span>
                    </button>
                  ) : (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          resetAllProgress();
                          setConfirmReset(false);
                          setOpen(false);
                        }}
                        className="px-3.5 py-2 rounded-sm text-xs font-semibold bg-[#E05252] text-[#F2F2F0] hover:opacity-90 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {t.settings.resetConfirmBtn}
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmReset(false)}
                        className="px-3 py-2 rounded-sm text-xs font-medium border border-[#383D42] text-[#F2F2F0] hover:bg-[#222529] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {t.common.cancel}
                      </button>
                    </div>
                  )}
                </div>

                {/* Save Management / Export & Import */}
                <div className="p-4 border border-[#383D42] bg-[#191B1E] rounded-sm flex flex-wrap items-center justify-between gap-4 mt-4">
                  <div>
                    <p className="text-xs font-medium text-[#F2F2F0]">
                      {lang === 'en' ? 'Save Data Management' : 'Gerenciamento de Salvamento'}
                    </p>
                    <p className="text-xs text-[#B4B7BA]">
                      {lang === 'en'
                        ? 'Export your progress to a JSON backup or import a previous save.'
                        : 'Exporte seu progresso para um arquivo JSON ou importe um save anterior.'}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        exportSaveFile();
                        setSaveMessage({
                          type: 'success',
                          text: lang === 'en' ? 'Save exported successfully (.json)' : 'Save exportado com sucesso (.json)',
                        });
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm text-xs font-medium bg-[#222529] text-[#F2F2F0] border border-[#383D42] hover:bg-[#2A2E33] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{lang === 'en' ? 'Export Save' : 'Exportar Save'}</span>
                    </button>
                    <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm text-xs font-medium bg-[#222529] text-[#F2F2F0] border border-[#383D42] hover:bg-[#2A2E33] transition-colors cursor-pointer whitespace-nowrap">
                      <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{lang === 'en' ? 'Import Save' : 'Importar Save'}</span>
                      <input
                        type="file"
                        accept=".json"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          const reader = new FileReader();
                          reader.onload = (event) => {
                            const content = event.target?.result as string;
                            if (content) {
                              const success = importSaveFile(content);
                              if (success) {
                                setSaveMessage({
                                  type: 'success',
                                  text: t.settings.legal.rightsImportSuccess,
                                });
                              } else {
                                setSaveMessage({
                                  type: 'error',
                                  text: t.settings.legal.rightsImportError,
                                });
                              }
                            }
                          };
                          reader.readAsText(file);
                        }}
                      />
                    </label>
                  </div>
                </div>

                {saveMessage && (
                  <div
                    className={`p-3 rounded-sm border text-xs flex items-center justify-between gap-3 ${
                      saveMessage.type === 'success'
                        ? 'bg-[#4FA373]/15 border-[#4FA373]/40 text-[#A6E8C0]'
                        : 'bg-[#E05252]/15 border-[#E05252]/40 text-[#F5B5B5]'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {saveMessage.type === 'success' ? (
                        <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      )}
                      <span>{saveMessage.text}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSaveMessage(null)}
                      className="text-[11px] underline cursor-pointer"
                    >
                      {t.common.close}
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* 6. CONTROLS */}
            {activeTab === 'controls' && (
              <div className="space-y-5">
                <p className="text-xs text-[#B4B7BA]">{t.settings.controlsDesc}</p>

                {[
                  { title: t.settings.controlsGroups.global, rows: globalControls },
                  { title: t.settings.controlsGroups.workbench, rows: workbenchControls },
                  { title: t.settings.controlsGroups.navigation, rows: navigationControls },
                ].map((group) => (
                  <section key={group.title} className="space-y-2">
                    <h3 className="text-[11px] font-mono uppercase tracking-wider text-[#B4B7BA]">
                      {group.title}
                    </h3>
                    <div className="border border-[#383D42] bg-[#111214] rounded-sm divide-y divide-[#383D42]">
                      {group.rows.map((row) => (
                        <div
                          key={row.key}
                          className="px-4 py-3 flex items-center justify-between gap-4 text-xs"
                        >
                          <span className="text-[#F2F2F0]">{row.label}</span>
                          <kbd className="px-2 py-0.5 rounded-sm bg-[#222529] border border-[#383D42] font-mono text-[11px] text-[#E9EAEC] shrink-0">
                            {row.key}
                          </kbd>
                        </div>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            )}

            {/* 7. LEGAL & PRIVACY */}
            {activeTab === 'legal' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-base font-display font-bold text-[#F2F2F0]">
                    {t.settings.legal.title}
                  </h3>
                  <p className="text-xs text-[#B4B7BA] mt-0.5">{t.settings.legal.subtitle}</p>
                </div>

                {saveMessage && (
                  <div
                    className={`p-3 rounded-sm border text-xs flex items-center justify-between gap-3 ${
                      saveMessage.type === 'success'
                        ? 'bg-[#4FA373]/15 border-[#4FA373]/40 text-[#A6E8C0]'
                        : 'bg-[#E05252]/15 border-[#E05252]/40 text-[#F5B5B5]'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {saveMessage.type === 'success' ? (
                        <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      )}
                      <span>{saveMessage.text}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSaveMessage(null)}
                      className="text-[11px] underline cursor-pointer"
                    >
                      {t.common.close}
                    </button>
                  </div>
                )}

                {/* 1. Classificação Indicativa */}
                <div className="p-4 border border-[#383D42] bg-[#111214] rounded-sm space-y-3">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-sm bg-[#222529] border border-[#E9EAEC] flex items-center justify-center shrink-0">
                        <span className="font-display font-black text-xl text-[#F2F2F0]">10</span>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#F2F2F0]">
                          {t.settings.legal.classIndHeading}
                        </p>
                        <p className="text-xs font-mono text-[#D97B43]">
                          {t.settings.legal.classIndBadgeText}
                        </p>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-sm bg-[#222529] border border-[#383D42] text-[11px] font-mono text-[#B4B7BA]">
                      Portaria MJSP nº 502/2021
                    </span>
                  </div>
                  <div className="pt-2 border-t border-[#383D42]/60 space-y-1.5 text-xs text-[#B4B7BA]">
                    <p className="font-semibold text-[#E9EAEC]">
                      {t.settings.legal.classIndDescriptors}
                    </p>
                    <p className="leading-relaxed text-[11.5px]">
                      {t.settings.legal.classIndLegalNotice}
                    </p>
                  </div>
                </div>

                {/* 2. LGPD & Privacy by Design */}
                <div className="p-4 border border-[#383D42] bg-[#111214] rounded-sm space-y-3">
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-[#E9EAEC]" aria-hidden="true" />
                    <div>
                      <h4 className="text-sm font-semibold text-[#F2F2F0]">
                        {t.settings.legal.privacyHeading}
                      </h4>
                      <p className="text-xs text-[#B4B7BA]">{t.settings.legal.privacySubtitle}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-[#383D42]/60 text-xs">
                    <div className="p-3 bg-[#191B1E] border border-[#383D42]/80 rounded-sm space-y-1">
                      <p className="font-medium text-[#F2F2F0]">
                        {lang === 'en' ? 'Client Storage Only' : 'Armazenamento no Cliente'}
                      </p>
                      <p className="text-[#B4B7BA] text-[11px] leading-relaxed">
                        {t.settings.legal.privacyLocalFirst}
                      </p>
                    </div>
                    <div className="p-3 bg-[#191B1E] border border-[#383D42]/80 rounded-sm space-y-1">
                      <p className="font-medium text-[#F2F2F0]">
                        {lang === 'en' ? 'Zero Tracking' : 'Zero Telemetria'}
                      </p>
                      <p className="text-[#B4B7BA] text-[11px] leading-relaxed">
                        {t.settings.legal.privacyNoTelemetry}
                      </p>
                    </div>
                    <div className="p-3 bg-[#191B1E] border border-[#383D42]/80 rounded-sm space-y-1">
                      <p className="font-medium text-[#F2F2F0]">
                        {lang === 'en' ? 'No Backend Servers' : 'Ausência de Backend'}
                      </p>
                      <p className="text-[#B4B7BA] text-[11px] leading-relaxed">
                        {t.settings.legal.privacyNoServer}
                      </p>
                    </div>
                    <div className="p-3 bg-[#191B1E] border border-[#383D42]/80 rounded-sm space-y-1">
                      <p className="font-medium text-[#F2F2F0]">
                        {lang === 'en' ? '100% Bundled Assets' : 'Fontes e Mídias Locais'}
                      </p>
                      <p className="text-[#B4B7BA] text-[11px] leading-relaxed">
                        {t.settings.legal.privacyFontsLocal}
                      </p>
                    </div>
                  </div>
                </div>

                {/* 3. Direitos do Titular & Ações (Art. 18 LGPD) */}
                <div className="p-4 border border-[#383D42] bg-[#111214] rounded-sm space-y-3">
                  <div className="flex items-center gap-2.5">
                    <Scale className="w-4 h-4 text-[#E9EAEC]" aria-hidden="true" />
                    <div>
                      <h4 className="text-sm font-semibold text-[#F2F2F0]">
                        {t.settings.legal.rightsHeading}
                      </h4>
                      <p className="text-xs text-[#B4B7BA]">{t.settings.legal.rightsSubtitle}</p>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#383D42]/60 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          exportSaveFile();
                          setSaveMessage({
                            type: 'success',
                            text:
                              lang === 'en'
                                ? 'Save exported successfully as .json'
                                : 'Save exportado com sucesso em .json',
                          });
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-[#222529] hover:bg-[#292D32] border border-[#383D42] text-xs font-medium text-[#F2F2F0] cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5 text-[#E9EAEC]" aria-hidden="true" />
                        <span>{t.settings.legal.rightsExportBtn}</span>
                      </button>

                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-[#222529] hover:bg-[#292D32] border border-[#383D42] text-xs font-medium text-[#F2F2F0] cursor-pointer">
                        <Upload className="w-3.5 h-3.5 text-[#E9EAEC]" aria-hidden="true" />
                        <span>{t.settings.legal.rightsImportBtn}</span>
                        <input
                          type="file"
                          accept=".json"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            const reader = new FileReader();
                            reader.onload = (event) => {
                              const content = event.target?.result as string;
                              if (content) {
                                const success = importSaveFile(content);
                                if (success) {
                                  setSaveMessage({
                                    type: 'success',
                                    text: t.settings.legal.rightsImportSuccess,
                                  });
                                } else {
                                  setSaveMessage({
                                    type: 'error',
                                    text: t.settings.legal.rightsImportError,
                                  });
                                }
                              }
                            };
                            reader.readAsText(file);
                          }}
                        />
                      </label>
                    </div>

                    {!confirmReset ? (
                      <button
                        type="button"
                        onClick={() => setConfirmReset(true)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-[#E05252]/15 hover:bg-[#E05252]/25 border border-[#E05252]/40 text-xs font-medium text-[#F2F2F0] cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5 text-[#E05252]" aria-hidden="true" />
                        <span>{t.settings.legal.rightsEraseBtn}</span>
                      </button>
                    ) : (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            resetAllProgress();
                            setConfirmReset(false);
                            setOpen(false);
                          }}
                          className="px-3 py-1.5 rounded-sm bg-[#E05252] text-[#F2F2F0] text-xs font-semibold cursor-pointer"
                        >
                          {t.settings.resetConfirmBtn}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmReset(false)}
                          className="px-2.5 py-1.5 rounded-sm border border-[#383D42] text-xs text-[#B4B7BA] hover:text-[#F2F2F0] cursor-pointer"
                        >
                          {t.common.cancel}
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* 4. Termos de Uso & Marco Legal dos Jogos */}
                <div className="p-4 border border-[#383D42] bg-[#111214] rounded-sm space-y-3">
                  <div className="flex items-center gap-2.5">
                    <FileText className="w-4 h-4 text-[#E9EAEC]" aria-hidden="true" />
                    <div>
                      <h4 className="text-sm font-semibold text-[#F2F2F0]">
                        {t.settings.legal.termsHeading}
                      </h4>
                      <p className="text-xs text-[#B4B7BA]">{t.settings.legal.termsSubtitle}</p>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-[#383D42]/60 space-y-2 text-xs text-[#B4B7BA]">
                    <p className="leading-relaxed">
                      <span className="font-semibold text-[#F2F2F0]">
                        {lang === 'en' ? '100% Free: ' : 'Acesso Gratuito: '}
                      </span>
                      {t.settings.legal.termsFreeAccess}
                    </p>
                    <p className="leading-relaxed">
                      <span className="font-semibold text-[#F2F2F0]">
                        {lang === 'en' ? 'Zero Lootboxes: ' : 'Sem Mecânicas Predatórias: '}
                      </span>
                      {t.settings.legal.termsNoLootboxes}
                    </p>
                    <p className="leading-relaxed">
                      <span className="font-semibold text-[#F2F2F0]">
                        {lang === 'en' ? 'Voluntary Pix: ' : 'Apoio Voluntário via Pix: '}
                      </span>
                      {t.settings.legal.termsPixNotice}
                    </p>
                  </div>
                </div>

                {/* 5. Aviso Legal & Universo Ficcional */}
                <div className="p-4 border border-[#383D42] bg-[#111214] rounded-sm space-y-3">
                  <div className="flex items-center gap-2.5">
                    <Shield className="w-4 h-4 text-[#E9EAEC]" aria-hidden="true" />
                    <div>
                      <h4 className="text-sm font-semibold text-[#F2F2F0]">
                        {t.settings.legal.disclaimerHeading}
                      </h4>
                      <p className="text-xs text-[#B4B7BA]">{t.settings.legal.disclaimerSubtitle}</p>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-[#383D42]/60 space-y-2 text-xs text-[#B4B7BA]">
                    <p className="leading-relaxed">{t.settings.legal.disclaimerNotLegalAdvice}</p>
                    <p className="leading-relaxed">{t.settings.legal.disclaimerVeridia}</p>
                    <p className="leading-relaxed">{t.settings.legal.disclaimerReservedDomains}</p>
                    <p className="leading-relaxed">{t.settings.legal.disclaimerParody}</p>
                  </div>
                </div>

                {/* 6. Documentos Oficiais Arquivados */}
                <div className="p-4 border border-[#383D42] bg-[#191B1E] rounded-sm space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-semibold text-[#F2F2F0] uppercase tracking-wider font-mono">
                      {t.settings.legal.docsSectionTitle}
                    </h4>
                    <span className="text-[11px] font-mono text-[#858A90]">/docs/*.md</span>
                  </div>
                  <p className="text-xs text-[#B4B7BA]">{t.settings.legal.docsAvailableNote}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                    {[
                      {
                        id: 'privacy',
                        label:
                          lang === 'en'
                            ? 'Privacy Policy (LGPD)'
                            : 'Política de Privacidade (LGPD)',
                        file: 'docs/privacy-policy.md',
                      },
                      {
                        id: 'terms',
                        label: lang === 'en' ? 'Terms of Use' : 'Termos de Uso',
                        file: 'docs/terms-of-use.md',
                      },
                      {
                        id: 'disclaimer',
                        label: lang === 'en' ? 'Legal Disclaimer' : 'Aviso Legal e Isenção',
                        file: 'docs/legal-disclaimer.md',
                      },
                      {
                        id: 'fictional',
                        label:
                          lang === 'en'
                            ? 'Fictional Notice (Verídia)'
                            : 'Declaração Ficcional (Verídia)',
                        file: 'docs/fictional-universe-notice.md',
                      },
                      {
                        id: 'audit',
                        label:
                          lang === 'en'
                            ? 'Compliance Audit'
                            : 'Auditoria Técnica de Conformidade',
                        file: 'docs/legal-compliance-audit.md',
                      },
                      {
                        id: 'checklist',
                        label:
                          lang === 'en' ? 'Compliance Checklist' : 'Checklist de Conformidade',
                        file: 'docs/compliance-review-checklist.md',
                      },
                    ].map((doc) => (
                      <div
                        key={doc.id}
                        className="px-3 py-2 bg-[#111214] border border-[#383D42] rounded-sm flex items-center justify-between text-xs text-[#F2F2F0]"
                      >
                        <span className="truncate">{doc.label}</span>
                        <span className="text-[10px] font-mono text-[#858A90] ml-2 shrink-0">
                          {doc.file}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
