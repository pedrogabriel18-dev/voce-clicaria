import {
  Bell,
  ChevronRight,
  FolderCog,
  Globe,
  HardDrive,
  Info,
  Monitor,
  Palette,
  RotateCcw,
  Shield,
  Sliders,
  User,
  Volume2,
  Wifi,
} from 'lucide-react';
import { useState } from 'react';
import { soundEngine } from '../../audio/soundEngine';
import { DESKTOP_WALLPAPERS } from '../../data/wallpapers';
import { useTranslation } from '../../i18n';
import { useGameStore } from '../../store/useGameStore';
import type {
  DesktopDockStyle,
  DesktopIconSize,
  DesktopThemeTone,
  NotificationFrequency,
  OsAccentTheme,
  WindowId,
} from '../../types/game';
import { AppIcon } from '../ui/AppIcon';

type SettingsSectionId =
  | 'appearance'
  | 'display'
  | 'audio'
  | 'notifications'
  | 'network'
  | 'apps'
  | 'about';

const ACCENT_THEMES: Array<{ id: OsAccentTheme; hex: string }> = [
  { id: 'tungsten', hex: '#E9EAEC' },
  { id: 'rain', hex: '#7A9EB2' },
  { id: 'phosphor', hex: '#6E987B' },
  { id: 'archival', hex: '#A9AEB5' },
];

const SYSTEM_APPS: WindowId[] = [
  'messages',
  'email',
  'browser',
  'social',
  'pulse',
  'relance',
  'videos',
  'records',
  'files',
  'notes',
  'creator',
];

export function SystemSettingsApp() {
  const settings = useGameStore((s) => s.settings);
  const notificationSettings = useGameStore((s) => s.notificationSettings);
  const playerProfile = useGameStore((s) => s.playerProfile);
  const reports = useGameStore((s) => s.reports);
  const worldState = useGameStore((s) => s.worldState);
  const activeInvestigation = useGameStore((s) => s.activeInvestigation);
  const updateSettings = useGameStore((s) => s.updateSettings);
  const updateDesktopSettings = useGameStore((s) => s.updateDesktopSettings);
  const updateNotificationSettings = useGameStore((s) => s.updateNotificationSettings);
  const resetDesktopIconPositions = useGameStore((s) => s.resetDesktopIconPositions);
  const resetWindowLayout = useGameStore((s) => s.resetWindowLayout);
  const setPersonalizeModalOpen = useGameStore((s) => s.setPersonalizeModalOpen);
  const setSettingsModalOpen = useGameStore((s) => s.setSettingsModalOpen);
  const openProfileModal = useGameStore((s) => s.openProfileModal);
  const openWindow = useGameStore((s) => s.openWindow);
  const setLanguage = useGameStore((s) => s.setLanguage);
  const { lang, t } = useTranslation();

  const [section, setSection] = useState<SettingsSectionId>('appearance');
  const isEn = lang === 'en';
  const dCfg = settings.desktop;

  const navItems: Array<{ id: SettingsSectionId; label: string; icon: typeof Palette }> = [
    { id: 'appearance', label: isEn ? 'Appearance & Desktop' : 'Aparência e Área de Trabalho', icon: Palette },
    { id: 'display', label: isEn ? 'Display & Reading' : 'Tela e Leitura', icon: Monitor },
    { id: 'audio', label: isEn ? 'Sound & Mixer' : 'Som e Mixer', icon: Volume2 },
    { id: 'notifications', label: isEn ? 'Notifications' : 'Notificações', icon: Bell },
    { id: 'network', label: isEn ? 'Network & Sandbox' : 'Rede e Privacidade', icon: Wifi },
    { id: 'apps', label: isEn ? 'Installed Apps' : 'Aplicativos Instalados', icon: FolderCog },
    { id: 'about', label: isEn ? 'About Mesa OS' : 'Sobre o Mesa OS', icon: Info },
  ];

  const accentLabel = (id: OsAccentTheme) => {
    switch (id) {
      case 'tungsten':
        return t.personalize.accentTungsten;
      case 'rain':
        return t.personalize.accentRain;
      case 'phosphor':
        return t.personalize.accentPhosphor;
      case 'archival':
        return t.personalize.accentArchival;
    }
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col md:flex-row bg-[#191B1E] text-[#F2F2F0]">
      {/* Sidebar */}
      <aside className="w-full md:w-56 shrink-0 border-b md:border-b-0 md:border-r border-[#383D42] bg-[#111214] p-3 flex flex-col gap-3">
        <button
          type="button"
          onClick={() => openProfileModal('edit')}
          className="flex items-center gap-2.5 p-2.5 rounded-lg bg-[#222529] border border-[#383D42] hover:border-[#4A5058] text-left transition-colors cursor-pointer"
        >
          <div className="w-8 h-8 rounded-md bg-[var(--accent)]/18 border border-[var(--accent-border)] flex items-center justify-center shrink-0">
            <User className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-[#F2F2F0] truncate">
              {playerProfile.displayName}
            </p>
            <p className="text-[10.5px] font-mono text-[#858A90] truncate">
              {playerProfile.handle}
            </p>
          </div>
          <ChevronRight className="w-3.5 h-3.5 text-[#858A90] shrink-0" aria-hidden="true" />
        </button>

        <nav className="flex md:flex-col gap-1 overflow-x-auto md:overflow-visible">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = section === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setSection(item.id);
                }}
                className={`flex items-center gap-2.5 px-2.5 py-2 rounded-md text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#292D32] text-[#F2F2F0] font-semibold border border-[#383D42]'
                    : 'text-[#B4B7BA] hover:text-[#F2F2F0] hover:bg-[#222529] border border-transparent'
                }`}
              >
                <Icon
                  className="w-3.5 h-3.5 shrink-0"
                  style={{ color: active ? 'var(--accent)' : undefined }}
                  aria-hidden="true"
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="hidden md:block mt-auto pt-3 border-t border-[#383D42] text-[10.5px] font-mono text-[#858A90] space-y-1">
          <p>MESA OS 2.4 LTS</p>
          <p className="tabular-nums">
            {isEn ? 'Cases logged:' : 'Casos salvos:'} {Object.keys(reports).length}
          </p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-h-0 overflow-y-auto p-5 space-y-6">
        {section === 'appearance' && (
          <div className="space-y-5 max-w-2xl">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-base font-bold text-[#F2F2F0]">
                  {isEn ? 'Desktop & Appearance' : 'Aparência e Área de Trabalho'}
                </h3>
                <p className="text-xs text-[#858A90] mt-0.5">
                  {isEn
                    ? 'Adjust wallpaper preset, window surface tone, accent hue, and icon layout.'
                    : 'Ajuste papel de parede, contraste das janelas, cor de destaque e ícones.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPersonalizeModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-ink)',
                }}
              >
                <Palette className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.personalize.title}</span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {DESKTOP_WALLPAPERS.slice(0, 6).map((wp) => {
                const selected = dCfg.wallpaperId === wp.id;
                return (
                  <button
                    key={wp.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      updateDesktopSettings({ wallpaperId: wp.id, overlayDim: wp.defaultDim });
                    }}
                    className={`text-left rounded-lg overflow-hidden border transition-colors cursor-pointer bg-[#222529] ${
                      selected ? 'border-[var(--accent)]' : 'border-[#383D42] hover:border-[#4A5058]'
                    }`}
                  >
                    <div
                      className="h-16 relative overflow-hidden"
                      style={{
                        background: wp.patternCss ?? wp.previewBg,
                        backgroundSize:
                          wp.id === 'blueprint-grid' ? '14px 14px, 14px 14px, cover' : 'cover',
                      }}
                    >
                      {wp.imageSrc && (
                        <img
                          src={wp.imageSrc}
                          alt={wp.title[lang]}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                    <div className="px-2.5 py-2">
                      <p className="text-[11px] font-semibold text-[#F2F2F0] truncate">
                        {wp.title[lang]}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="border-t border-[#383D42] divide-y divide-[#383D42]/60">
              <div className="py-3.5 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-medium text-[#F2F2F0]">
                  {t.personalize.accentThemeLabel}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {ACCENT_THEMES.map((sw) => {
                    const active = (dCfg.osAccentTheme ?? 'tungsten') === sw.id;
                    return (
                      <button
                        key={sw.id}
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          updateDesktopSettings({ osAccentTheme: sw.id });
                        }}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[11px] cursor-pointer ${
                          active
                            ? 'bg-[#292D32] text-[#F2F2F0] font-semibold'
                            : 'bg-[#111214] border-[#383D42] text-[#B4B7BA] hover:text-[#F2F2F0]'
                        }`}
                        style={active ? { borderColor: sw.hex } : undefined}
                      >
                        <span
                          className="w-2.5 h-2.5 rounded-full border border-black/30"
                          style={{ backgroundColor: sw.hex }}
                        />
                        <span>{accentLabel(sw.id)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="py-3.5 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-medium text-[#F2F2F0]">
                  {t.personalize.iconSizeLabel}
                </span>
                <div className="flex items-center gap-1 bg-[#111214] p-1 rounded-md border border-[#383D42]">
                  {(
                    [
                      { id: 'compact', label: t.personalize.iconCompact },
                      { id: 'medium', label: t.personalize.iconMedium },
                      { id: 'large', label: t.personalize.iconLarge },
                    ] as Array<{ id: DesktopIconSize; label: string }>
                  ).map((opt) => {
                    const active = dCfg.iconSize === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => updateDesktopSettings({ iconSize: opt.id })}
                        className={`px-2.5 py-1 rounded text-[11px] cursor-pointer ${
                          active ? 'font-semibold' : 'text-[#B4B7BA]'
                        }`}
                        style={
                          active
                            ? { backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }
                            : undefined
                        }
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="py-3.5 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-medium text-[#F2F2F0]">
                  {t.personalize.dockStyleLabel}
                </span>
                <div className="flex items-center gap-1 bg-[#111214] p-1 rounded-md border border-[#383D42]">
                  {(
                    [
                      { id: 'bar', label: t.personalize.dockBar },
                      { id: 'floating', label: t.personalize.dockFloating },
                    ] as Array<{ id: DesktopDockStyle; label: string }>
                  ).map((opt) => {
                    const active = dCfg.dockStyle === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => updateDesktopSettings({ dockStyle: opt.id })}
                        className={`px-2.5 py-1 rounded text-[11px] cursor-pointer ${
                          active ? 'font-semibold' : 'text-[#B4B7BA]'
                        }`}
                        style={
                          active
                            ? { backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }
                            : undefined
                        }
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="py-3.5 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-medium text-[#F2F2F0]">
                  {t.personalize.osThemeLabel}
                </span>
                <div className="flex items-center gap-1 bg-[#111214] p-1 rounded-md border border-[#383D42]">
                  {(
                    [
                      { id: 'dark', label: t.personalize.themeDark },
                      { id: 'soft', label: t.personalize.themeSoft },
                    ] as Array<{ id: DesktopThemeTone; label: string }>
                  ).map((opt) => {
                    const active = dCfg.osTheme === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => updateDesktopSettings({ osTheme: opt.id })}
                        className={`px-2.5 py-1 rounded text-[11px] cursor-pointer ${
                          active ? 'font-semibold' : 'text-[#B4B7BA]'
                        }`}
                        style={
                          active
                            ? { backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }
                            : undefined
                        }
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="py-3.5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-[#F2F2F0]">
                    {isEn ? 'Desktop Icon & Window Grid' : 'Grade de Ícones e Janelas'}
                  </p>
                  <p className="text-[11px] text-[#858A90]">
                    {isEn
                      ? 'Drag desktop icons freely to arrange them, or reset to default.'
                      : 'Arraste os ícones na área de trabalho ou restaure o alinhamento padrão.'}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      resetDesktopIconPositions();
                    }}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[#222529] hover:bg-[#292D32] border border-[#383D42] text-[11px] text-[#F2F2F0] cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" aria-hidden="true" />
                    <span>{isEn ? 'Align Icons' : 'Alinhar Ícones'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={resetWindowLayout}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[#222529] hover:bg-[#292D32] border border-[#383D42] text-[11px] text-[#F2F2F0] cursor-pointer"
                  >
                    <Sliders className="w-3 h-3" aria-hidden="true" />
                    <span>{t.desktop.resetLayoutBtn}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {section === 'display' && (
          <div className="space-y-5 max-w-2xl">
            <div>
              <h3 className="font-display text-base font-bold text-[#F2F2F0]">
                {isEn ? 'Display, Readability & Language' : 'Tela, Leitura e Idioma'}
              </h3>
              <p className="text-xs text-[#858A90] mt-0.5">{t.settings.languageDesc}</p>
            </div>

            <div className="border-t border-[#383D42] divide-y divide-[#383D42]/60">
              <div className="py-3.5 flex items-center justify-between gap-4">
                <span className="text-xs font-medium text-[#F2F2F0]">{t.common.languageLabel}</span>
                <div className="flex gap-1 bg-[#111214] p-1 rounded-md border border-[#383D42]">
                  {(['pt-BR', 'en'] as const).map((code) => {
                    const active = settings.language === code;
                    return (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setLanguage(code)}
                        className={`px-3 py-1 rounded text-xs cursor-pointer ${
                          active ? 'font-semibold' : 'text-[#B4B7BA]'
                        }`}
                        style={
                          active
                            ? { backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }
                            : undefined
                        }
                      >
                        {code === 'pt-BR' ? t.common.portugueseLabel : t.common.englishLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="py-3.5 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#F2F2F0]">
                    {t.settings.uiScaleLabel} ({Math.round((settings.uiScale ?? 1) * 100)}%)
                  </p>
                  <p className="text-[11px] text-[#858A90]">{t.settings.uiScaleDesc}</p>
                </div>
                <input
                  type="range"
                  min={90}
                  max={115}
                  step={5}
                  value={Math.round((settings.uiScale ?? 1) * 100)}
                  onChange={(e) => updateSettings({ uiScale: Number(e.target.value) / 100 })}
                  className="w-40 cursor-pointer"
                  style={{ accentColor: 'var(--accent)' }}
                />
              </div>

              <div className="py-3.5 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#F2F2F0]">
                    {t.settings.textScaleLabel} ({Math.round((settings.textScale ?? 1) * 100)}%)
                  </p>
                  <p className="text-[11px] text-[#858A90]">{t.settings.textScaleDesc}</p>
                </div>
                <input
                  type="range"
                  min={95}
                  max={125}
                  step={5}
                  value={Math.round((settings.textScale ?? 1) * 100)}
                  onChange={(e) => updateSettings({ textScale: Number(e.target.value) / 100 })}
                  className="w-40 cursor-pointer"
                  style={{ accentColor: 'var(--accent)' }}
                />
              </div>

              <div className="py-3.5 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#F2F2F0]">{t.settings.highContrast}</p>
                  <p className="text-[11px] text-[#858A90]">{t.settings.highContrastDesc}</p>
                </div>
                <button
                  type="button"
                  onClick={() => updateSettings({ highContrast: !settings.highContrast })}
                  className={`px-3 py-1 rounded-md text-xs font-semibold border cursor-pointer ${
                    settings.highContrast
                      ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)]'
                      : 'bg-[#222529] border-[#383D42] text-[#B4B7BA]'
                  }`}
                >
                  {settings.highContrast ? t.common.on : t.common.off}
                </button>
              </div>

              <div className="py-3.5 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#F2F2F0]">{t.settings.reducedMotion}</p>
                  <p className="text-[11px] text-[#858A90]">{t.settings.reducedMotionDesc}</p>
                </div>
                <button
                  type="button"
                  onClick={() => updateSettings({ reducedMotion: !settings.reducedMotion })}
                  className={`px-3 py-1 rounded-md text-xs font-semibold border cursor-pointer ${
                    settings.reducedMotion
                      ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)]'
                      : 'bg-[#222529] border-[#383D42] text-[#B4B7BA]'
                  }`}
                >
                  {settings.reducedMotion ? t.common.on : t.common.off}
                </button>
              </div>

              <div className="py-3.5 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#F2F2F0]">{t.settings.highlightClues}</p>
                  <p className="text-[11px] text-[#858A90]">{t.settings.highlightCluesDesc}</p>
                </div>
                <button
                  type="button"
                  onClick={() => updateSettings({ highlightClues: !settings.highlightClues })}
                  className={`px-3 py-1 rounded-md text-xs font-semibold border cursor-pointer ${
                    settings.highlightClues
                      ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)]'
                      : 'bg-[#222529] border-[#383D42] text-[#B4B7BA]'
                  }`}
                >
                  {settings.highlightClues ? t.common.on : t.common.off}
                </button>
              </div>
            </div>
          </div>
        )}

        {section === 'audio' && (
          <div className="space-y-5 max-w-2xl">
            <div>
              <h3 className="font-display text-base font-bold text-[#F2F2F0]">
                {t.settings.audioSection}
              </h3>
              <p className="text-xs text-[#858A90] mt-0.5">{t.settings.masterAudioDesc}</p>
            </div>

            <div className="border-t border-[#383D42] divide-y divide-[#383D42]/60">
              <div className="py-3.5 flex items-center justify-between gap-4">
                <span className="text-xs font-medium text-[#F2F2F0]">{t.settings.masterAudio}</span>
                <button
                  type="button"
                  onClick={() => updateSettings({ audioEnabled: !settings.audioEnabled })}
                  className={`px-3 py-1 rounded-md text-xs font-semibold border cursor-pointer ${
                    settings.audioEnabled
                      ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)]'
                      : 'bg-[#222529] border-[#383D42] text-[#B4B7BA]'
                  }`}
                >
                  {settings.audioEnabled ? t.common.on : t.common.off}
                </button>
              </div>

              <div className="py-3.5 flex items-center justify-between gap-4">
                <span className="text-xs font-medium text-[#F2F2F0]">
                  {t.settings.masterVolumeLabel} ({Math.round((settings.masterVolume ?? 0.85) * 100)}%)
                </span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={Math.round((settings.masterVolume ?? 0.85) * 100)}
                  onChange={(e) => updateSettings({ masterVolume: Number(e.target.value) / 100 })}
                  className="w-44 cursor-pointer"
                  style={{ accentColor: 'var(--accent)' }}
                />
              </div>

              <div className="py-3.5 flex items-center justify-between gap-4">
                <span className="text-xs font-medium text-[#F2F2F0]">
                  {t.settings.sfxVolume} ({Math.round(settings.volume * 100)}%)
                </span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={Math.round(settings.volume * 100)}
                  onChange={(e) => updateSettings({ volume: Number(e.target.value) / 100 })}
                  className="w-44 cursor-pointer"
                  style={{ accentColor: 'var(--accent)' }}
                />
              </div>

              <div className="py-3.5 flex items-center justify-between gap-4">
                <span className="text-xs font-medium text-[#F2F2F0]">
                  {t.settings.ambienceToggle}
                </span>
                <button
                  type="button"
                  onClick={() => updateSettings({ ambienceEnabled: !settings.ambienceEnabled })}
                  className={`px-3 py-1 rounded-md text-xs font-semibold border cursor-pointer ${
                    settings.ambienceEnabled
                      ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)]'
                      : 'bg-[#222529] border-[#383D42] text-[#B4B7BA]'
                  }`}
                >
                  {settings.ambienceEnabled ? t.common.on : t.common.off}
                </button>
              </div>

              <div className="py-3.5 flex items-center justify-between gap-4">
                <span className="text-xs font-medium text-[#F2F2F0]">
                  {t.settings.videoAudioToggle}
                </span>
                <button
                  type="button"
                  onClick={() => updateSettings({ videoAudioEnabled: !settings.videoAudioEnabled })}
                  className={`px-3 py-1 rounded-md text-xs font-semibold border cursor-pointer ${
                    settings.videoAudioEnabled
                      ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)]'
                      : 'bg-[#222529] border-[#383D42] text-[#B4B7BA]'
                  }`}
                >
                  {settings.videoAudioEnabled ? t.common.on : t.common.off}
                </button>
              </div>
            </div>
          </div>
        )}

        {section === 'notifications' && (
          <div className="space-y-5 max-w-2xl">
            <div>
              <h3 className="font-display text-base font-bold text-[#F2F2F0]">
                {t.settings.notificationsSection}
              </h3>
              <p className="text-xs text-[#858A90] mt-0.5">
                {isEn
                  ? 'Manage how desktop and phone alerts arrive during sessions.'
                  : 'Gerencie como alertas da mesa e do celular chegam durante as sessões.'}
              </p>
            </div>

            <div className="border-t border-[#383D42] divide-y divide-[#383D42]/60">
              <div className="py-3.5 flex items-center justify-between gap-4">
                <span className="text-xs font-medium text-[#F2F2F0]">{t.settings.notifEnabled}</span>
                <button
                  type="button"
                  onClick={() =>
                    updateNotificationSettings({ enabled: !notificationSettings.enabled })
                  }
                  className={`px-3 py-1 rounded-md text-xs font-semibold border cursor-pointer ${
                    notificationSettings.enabled
                      ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)]'
                      : 'bg-[#222529] border-[#383D42] text-[#B4B7BA]'
                  }`}
                >
                  {notificationSettings.enabled ? t.common.on : t.common.off}
                </button>
              </div>

              <div className="py-3.5 flex items-center justify-between gap-4">
                <span className="text-xs font-medium text-[#F2F2F0]">
                  {t.settings.notifQuietMode}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    updateNotificationSettings({ quietMode: !notificationSettings.quietMode })
                  }
                  className={`px-3 py-1 rounded-md text-xs font-semibold border cursor-pointer ${
                    notificationSettings.quietMode
                      ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)]'
                      : 'bg-[#222529] border-[#383D42] text-[#B4B7BA]'
                  }`}
                >
                  {notificationSettings.quietMode ? t.common.on : t.common.off}
                </button>
              </div>

              <div className="py-3.5 flex items-center justify-between gap-4">
                <span className="text-xs font-medium text-[#F2F2F0]">{t.settings.notifSound}</span>
                <button
                  type="button"
                  onClick={() =>
                    updateNotificationSettings({ soundEnabled: !notificationSettings.soundEnabled })
                  }
                  className={`px-3 py-1 rounded-md text-xs font-semibold border cursor-pointer ${
                    notificationSettings.soundEnabled
                      ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)]'
                      : 'bg-[#222529] border-[#383D42] text-[#B4B7BA]'
                  }`}
                >
                  {notificationSettings.soundEnabled ? t.common.on : t.common.off}
                </button>
              </div>

              <div className="py-3.5 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs font-medium text-[#F2F2F0]">
                  {t.settings.notifFrequency}
                </span>
                <div className="flex gap-1 bg-[#111214] p-1 rounded-md border border-[#383D42]">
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
                        onClick={() => updateNotificationSettings({ frequency: opt.id })}
                        className={`px-2.5 py-1 rounded text-[11px] cursor-pointer ${
                          active ? 'font-semibold' : 'text-[#B4B7BA]'
                        }`}
                        style={
                          active
                            ? { backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }
                            : undefined
                        }
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {section === 'network' && (
          <div className="space-y-4 max-w-2xl">
            <div>
              <h3 className="font-display text-base font-bold text-[#F2F2F0]">
                {isEn ? 'Network & Sandbox Isolation' : 'Rede Local e Sandbox'}
              </h3>
              <p className="text-xs text-[#858A90] mt-0.5">
                {isEn
                  ? 'All simulated websites run inside an offline .example namespace with zero external tracking.'
                  : 'Todos os sites simulados operam em ambiente isolado .example, sem rastreamento externo.'}
              </p>
            </div>

            <div className="rounded-lg border border-[#383D42] bg-[#222529] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Globe className="w-4 h-4 text-[#4FA373]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-[#F2F2F0]">MesaNet Local Bridge</p>
                    <p className="text-[11px] font-mono text-[#858A90]">DNS: *.example (Offline)</p>
                  </div>
                </div>
                <span className="text-[11px] font-mono text-[#4FA373]">
                  {isEn ? 'Connected' : 'Conectado'}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 border-t border-[#383D42] text-xs">
                <div>
                  <p className="text-[10.5px] font-mono text-[#858A90]">
                    {isEn ? 'Pages visited' : 'Páginas visitadas'}
                  </p>
                  <p className="font-mono font-semibold text-[#F2F2F0] tabular-nums mt-0.5">
                    {worldState.visitedUrls.length}
                  </p>
                </div>
                <div>
                  <p className="text-[10.5px] font-mono text-[#858A90]">
                    {isEn ? 'Files read' : 'Arquivos lidos'}
                  </p>
                  <p className="font-mono font-semibold text-[#F2F2F0] tabular-nums mt-0.5">
                    {worldState.readFileIds.length}
                  </p>
                </div>
                <div>
                  <p className="text-[10.5px] font-mono text-[#858A90]">
                    {isEn ? 'Mode' : 'Sessão'}
                  </p>
                  <p className="font-mono font-semibold text-[#F2F2F0] mt-0.5">
                    {activeInvestigation ? activeInvestigation.caseId : 'Free Roam'}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-[#383D42] bg-[#222529] p-4 flex items-start gap-3">
              <Shield className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1 text-xs text-[#B4B7BA]">
                <p className="font-semibold text-[#F2F2F0]">
                  {isEn ? 'Local-First Storage' : 'Armazenamento Local'}
                </p>
                <p className="leading-relaxed">
                  {isEn
                    ? 'Notes, profile portrait, custom wallpapers, and case verdicts stay strictly inside your browser storage.'
                    : 'Anotações, avatar, papéis de parede personalizados e pareceres ficam salvos exclusivamente no armazenamento local do navegador.'}
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-[#383D42] bg-[#222529] p-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-[#F2F2F0]">
                  {isEn ? 'Legal Compliance & Transparency' : 'Conformidade Legal & LGPD'}
                </p>
                <p className="text-[11px] text-[#858A90] mt-0.5">
                  {isEn
                    ? 'Review data rights, ClassInd rating (Age 10), and game terms.'
                    : 'Consulte direitos do titular, classificação indicativa (10 anos) e termos.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSettingsModalOpen(true, 'legal')}
                className="px-3 py-1.5 rounded-md bg-[#292D32] hover:bg-[#383D42] border border-[#383D42] text-xs font-medium text-[#F2F2F0] cursor-pointer whitespace-nowrap"
              >
                {isEn ? 'Open Legal Notice' : 'Abrir Termos'}
              </button>
            </div>
          </div>
        )}

        {section === 'apps' && (
          <div className="space-y-4 max-w-2xl">
            <div>
              <h3 className="font-display text-base font-bold text-[#F2F2F0]">
                {isEn ? 'Installed Mesa OS Applications' : 'Aplicativos Instalados no Mesa OS'}
              </h3>
              <p className="text-xs text-[#858A90] mt-0.5">
                {isEn
                  ? 'Launch any system application directly into a desktop window.'
                  : 'Abra qualquer aplicativo instalado diretamente em uma janela do sistema.'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {SYSTEM_APPS.map((appId) => (
                <div
                  key={appId}
                  className="flex items-center justify-between gap-3 p-3 rounded-lg border border-[#383D42] bg-[#222529]"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <AppIcon id={appId} size="sm" />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#F2F2F0] truncate">
                        {t.windowNames[appId]}
                      </p>
                      <p className="text-[10.5px] font-mono text-[#858A90] truncate">
                        mesa.{appId}.app
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => openWindow(appId)}
                    className="px-2.5 py-1 rounded bg-[#292D32] hover:bg-[#383D42] border border-[#383D42] text-[11px] font-medium text-[#F2F2F0] cursor-pointer shrink-0"
                  >
                    {t.common.open}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {section === 'about' && (
          <div className="space-y-4 max-w-2xl">
            <div>
              <h3 className="font-display text-base font-bold text-[#F2F2F0]">
                Mesa Digital OS · v2.4
              </h3>
              <p className="text-xs text-[#858A90] mt-0.5">
                {isEn
                  ? 'Simulated investigation workstation environment for Você Clicaria?.'
                  : 'Ambiente simulado de estação investigativa para Você Clicaria?.'}
              </p>
            </div>

            <div className="rounded-lg border border-[#383D42] bg-[#222529] p-4 space-y-2.5 text-xs">
              <div className="flex items-center justify-between py-1 border-b border-[#383D42]">
                <span className="text-[#858A90]">{isEn ? 'Operating System' : 'Sistema'}</span>
                <span className="font-mono text-[#F2F2F0]">Mesa OS 2.4.0 (Graphite Shell)</span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-[#383D42]">
                <span className="text-[#858A90]">{isEn ? 'Workstation User' : 'Usuário local'}</span>
                <span className="font-mono text-[#F2F2F0]">{playerProfile.displayName}</span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-[#383D42]">
                <span className="text-[#858A90]">{isEn ? 'Storage Engine' : 'Persistência'}</span>
                <span className="font-mono text-[#F2F2F0] inline-flex items-center gap-1.5">
                  <HardDrive className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                  <span>LocalStorage v2 + MediaDB</span>
                </span>
              </div>
              <div className="flex items-center justify-between py-1">
                <span className="text-[#858A90]">{isEn ? 'Active Session Time' : 'Tempo ativo'}</span>
                <span className="font-mono text-[#F2F2F0] tabular-nums">
                  {Math.floor(worldState.activePlaytimeSec / 60)} min
                </span>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
