import { BellOff, FolderOpen, Globe, Settings, User, Volume2, VolumeX } from 'lucide-react';
import { useTranslation } from '../../../i18n';
import { useGameStore } from '../../../store/useGameStore';
import type { PhoneWallpaperStyle } from '../../../types/game';

export function PhoneSettingsApp() {
  const { lang, t } = useTranslation();
  const phoneState = useGameStore((s) => s.phoneState);
  const settings = useGameStore((s) => s.settings);
  const updatePhoneSettings = useGameStore((s) => s.updatePhoneSettings);
  const updateSettings = useGameStore((s) => s.updateSettings);
  const setLanguage = useGameStore((s) => s.setLanguage);
  const setPhoneOpen = useGameStore((s) => s.setPhoneOpen);
  const openProfileModal = useGameStore((s) => s.openProfileModal);
  const setSettingsModalOpen = useGameStore((s) => s.setSettingsModalOpen);
  const setScreen = useGameStore((s) => s.setScreen);

  const wallpapers: Array<{ id: PhoneWallpaperStyle; label: string; swatch: string }> = [
    { id: 'graphite', label: t.phone.settings.wallpaperGraphite, swatch: '#222529' },
    { id: 'midnight', label: t.phone.settings.wallpaperMidnight, swatch: '#161C24' },
    { id: 'amber', label: t.phone.settings.wallpaperAmber, swatch: '#2A231E' },
    { id: 'slate', label: t.phone.settings.wallpaperSlate, swatch: '#292D32' },
  ];

  return (
    <div className="h-full overflow-y-auto p-3.5 space-y-4 bg-[#111214]">
      <div className="bg-[#191B1E] border border-[#383D42] rounded-xl divide-y divide-[#383D42]/60 overflow-hidden">
        {/* Silent Mode */}
        <div className="p-3 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <BellOff className="w-3.5 h-3.5 text-[#D97B43] shrink-0" aria-hidden="true" />
              <p className="text-xs font-semibold text-[#F2F2F0]">{t.phone.settings.silentMode}</p>
            </div>
            <p className="text-[11px] text-[#858A90] mt-0.5">{t.phone.settings.silentModeDesc}</p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={phoneState.silentMode}
            onClick={() => updatePhoneSettings({ silentMode: !phoneState.silentMode })}
            className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold cursor-pointer shrink-0 transition-colors ${
              phoneState.silentMode
                ? 'bg-[#E9EAEC] text-[#17191C]'
                : 'bg-[#222529] text-[#B4B7BA] hover:bg-[#292D32]'
            }`}
          >
            {phoneState.silentMode ? t.common.on : t.common.off}
          </button>
        </div>

        {/* Master Audio Toggle */}
        <div className="p-3 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              {settings.audioEnabled ? (
                <Volume2 className="w-3.5 h-3.5 text-[#4FA373] shrink-0" aria-hidden="true" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 text-[#858A90] shrink-0" aria-hidden="true" />
              )}
              <p className="text-xs font-semibold text-[#F2F2F0]">{t.phone.settings.masterAudio}</p>
            </div>
            <p className="text-[11px] text-[#858A90] mt-0.5">{t.phone.settings.masterAudioDesc}</p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={settings.audioEnabled}
            onClick={() => updateSettings({ audioEnabled: !settings.audioEnabled })}
            className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold cursor-pointer shrink-0 transition-colors ${
              settings.audioEnabled
                ? 'bg-[#4FA373]/18 text-[#4FA373] border border-[#4FA373]/35'
                : 'bg-[#222529] text-[#858A90]'
            }`}
          >
            {settings.audioEnabled ? t.common.on : t.common.off}
          </button>
        </div>

        {/* Phone Wallpaper */}
        <div className="p-3 space-y-2.5">
          <p className="text-xs font-semibold text-[#F2F2F0]">{t.phone.settings.wallpaperTitle}</p>
          <div className="grid grid-cols-2 gap-2">
            {wallpapers.map((wp) => {
              const active = phoneState.wallpaperStyle === wp.id;
              return (
                <button
                  key={wp.id}
                  type="button"
                  onClick={() => updatePhoneSettings({ wallpaperStyle: wp.id })}
                  className={`flex items-center gap-2 px-2.5 py-2 rounded-lg border text-xs cursor-pointer transition-colors ${
                    active
                      ? 'border-[#E9EAEC] bg-[#292D32] text-[#F2F2F0] font-semibold'
                      : 'border-[#383D42] bg-[#111214] text-[#858A90] hover:text-[#F2F2F0]'
                  }`}
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-white/25 shrink-0"
                    style={{ backgroundColor: wp.swatch }}
                  />
                  <span className="truncate">{wp.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* System Language */}
        <div className="p-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#F2F2F0]">
            <Globe className="w-3.5 h-3.5 text-[#6B94B8]" aria-hidden="true" />
            <span>{t.phone.settings.languageLabel}</span>
          </div>
          <div className="flex items-center gap-1">
            {(['pt-BR', 'en'] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLanguage(code)}
                className={`px-2 py-1 rounded-md text-[11px] font-mono cursor-pointer ${
                  lang === code
                    ? 'bg-[#E9EAEC] text-[#17191C] font-semibold'
                    : 'bg-[#222529] text-[#858A90] hover:text-[#F2F2F0]'
                }`}
              >
                {code === 'pt-BR' ? 'PT' : 'EN'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Shortcuts to Desk Modals & Hub */}
      <div className="space-y-1.5">
        <p className="text-[10px] font-mono uppercase tracking-[0.12em] text-[#858A90] px-1">
          {t.phone.settings.shortcutsTitle}
        </p>
        <div className="bg-[#191B1E] border border-[#383D42] rounded-xl divide-y divide-[#383D42]/60 overflow-hidden">
          <button
            type="button"
            onClick={() => {
              setPhoneOpen(false);
              openProfileModal('edit');
            }}
            className="w-full flex items-center gap-2.5 px-3 py-2.5 hover:bg-[#222529] text-xs text-[#F2F2F0] cursor-pointer text-left"
          >
            <User className="w-3.5 h-3.5 text-[#858A90]" aria-hidden="true" />
            <span>{t.phone.settings.openProfile}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setPhoneOpen(false);
              setSettingsModalOpen(true);
            }}
            className="w-full flex items-center gap-2.5 px-3 py-2.5 hover:bg-[#222529] text-xs text-[#F2F2F0] cursor-pointer text-left"
          >
            <Settings className="w-3.5 h-3.5 text-[#858A90]" aria-hidden="true" />
            <span>{t.phone.settings.openDesktopSettings}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setPhoneOpen(false);
              setScreen('HUB');
            }}
            className="w-full flex items-center gap-2.5 px-3 py-2.5 hover:bg-[#222529] text-xs text-[#F2F2F0] cursor-pointer text-left"
          >
            <FolderOpen className="w-3.5 h-3.5 text-[#B4B7BA]" aria-hidden="true" />
            <span>{t.phone.settings.openCaseHub}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
