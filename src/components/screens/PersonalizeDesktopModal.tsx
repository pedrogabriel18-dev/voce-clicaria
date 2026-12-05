import { Check, Image as ImageIcon, Layout, Trash2, Upload, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { DESKTOP_WALLPAPERS, getWallpaperById } from '../../data/wallpapers';
import { useTranslation } from '../../i18n';
import { normalizeWallpaperImageFile } from '../../persistence/mediaDb';
import { useGameStore } from '../../store/useGameStore';
import type {
  DesktopDockStyle,
  DesktopIconSize,
  DesktopThemeTone,
  OsAccentTheme,
  WallpaperFitMode,
} from '../../types/game';
import { AppIcon } from '../ui/AppIcon';

const ACCENT_THEMES: Array<{
  id: OsAccentTheme;
  hex: string;
}> = [
  { id: 'tungsten', hex: '#E9EAEC' },
  { id: 'rain', hex: '#7A9EB2' },
  { id: 'phosphor', hex: '#6E987B' },
  { id: 'archival', hex: '#A9AEB5' },
];

export function PersonalizeDesktopModal() {
  const isOpen = useGameStore((s) => s.isPersonalizeModalOpen);
  const setOpen = useGameStore((s) => s.setPersonalizeModalOpen);
  const desktop = useGameStore((s) => s.settings.desktop);
  const customWallpaperDataUrl = useGameStore((s) => s.customWallpaperDataUrl);
  const updateDesktopSettings = useGameStore((s) => s.updateDesktopSettings);
  const saveCustomWallpaper = useGameStore((s) => s.saveCustomWallpaper);
  const removeCustomWallpaper = useGameStore((s) => s.removeCustomWallpaper);
  const { lang, t } = useTranslation();

  const [activeTab, setActiveTab] = useState<'wallpaper' | 'layout'>('wallpaper');
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setUploadError(null);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, setOpen]);

  if (!isOpen) return null;

  const activeAccent = desktop.osAccentTheme ?? 'tungsten';
  const activePreset = getWallpaperById(desktop.wallpaperId);
  const isCustomWp = desktop.wallpaperId === 'custom' && Boolean(customWallpaperDataUrl);
  const isSoft = desktop.osTheme === 'soft';

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setUploading(true);
    setUploadError(null);
    try {
      const normalizedDataUrl = await normalizeWallpaperImageFile(file);
      await saveCustomWallpaper(normalizedDataUrl);
    } catch {
      setUploadError(t.personalize.uploadErrorInvalid);
    } finally {
      setUploading(false);
    }
  };

  const accentName = (id: OsAccentTheme) => {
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
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="personalize-modal-title"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-3xl bg-[#191B1E] border border-[#383D42] rounded-lg shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#383D42] shrink-0 bg-[#222529]">
          <div className="flex items-center gap-3">
            <AppIcon id="personalize" size="md" />
            <div>
              <h2
                id="personalize-modal-title"
                className="text-lg font-display font-bold text-[#F2F2F0]"
              >
                {t.personalize.title}
              </h2>
              <p className="text-xs text-[#858A90]">{t.personalize.subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={t.common.close}
            className="p-2 rounded-md text-[#858A90] hover:text-[#F2F2F0] hover:bg-[#292D32] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Sub-navigation Tabs */}
        <div className="px-6 pt-1 border-b border-[#383D42] flex items-center gap-5 bg-[#111214] shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('wallpaper')}
            className={`inline-flex items-center gap-2 px-3 py-2.5 text-xs font-semibold border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'wallpaper'
                ? 'text-[#F2F2F0]'
                : 'border-transparent text-[#858A90] hover:text-[#F2F2F0]'
            }`}
            style={activeTab === 'wallpaper' ? { borderColor: 'var(--accent)' } : undefined}
          >
            <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.personalize.tabWallpaper}</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('layout')}
            className={`inline-flex items-center gap-2 px-3 py-2.5 text-xs font-semibold border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'layout'
                ? 'text-[#F2F2F0]'
                : 'border-transparent text-[#858A90] hover:text-[#F2F2F0]'
            }`}
            style={activeTab === 'layout' ? { borderColor: 'var(--accent)' } : undefined}
          >
            <Layout className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.personalize.tabLayout}</span>
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          {/* Live Interactive Mini-Desktop Preview */}
          <section className="space-y-2">
            <div className="flex items-center justify-between text-xs text-[#858A90]">
              <span className="font-medium">{t.personalize.previewTitle}</span>
              <span className="font-mono">{accentName(activeAccent)}</span>
            </div>
            <div className="relative h-36 rounded-md overflow-hidden border border-[#383D42] bg-[#111214]">
              {isCustomWp && customWallpaperDataUrl ? (
                <img
                  src={customWallpaperDataUrl}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover"
                />
              ) : activePreset.kind === 'image' && activePreset.imageSrc ? (
                <img
                  src={activePreset.imageSrc}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background: activePreset.patternCss ?? activePreset.previewBg,
                    backgroundSize:
                      activePreset.id === 'blueprint-grid' ? '18px 18px, 18px 18px, cover' : 'cover',
                  }}
                />
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background: `rgba(5, 7, 11, ${Math.min(0.85, Math.max(0.05, desktop.overlayDim))})`,
                }}
              />

              {/* Mini desktop icons */}
              <div className="relative z-10 p-2.5 flex gap-2 items-start">
                <div className="flex flex-col gap-1.5">
                  {(['messages', 'browser'] as const).map((id) => (
                    <div
                      key={id}
                      className="w-8 h-8 rounded bg-black/50 border border-white/15 flex items-center justify-center"
                    >
                      <AppIcon id={id} size="xs" />
                    </div>
                  ))}
                </div>

                {/* Mini active OS window */}
                <div
                  className={`ml-3 mt-1 w-56 h-20 rounded border overflow-hidden shadow-lg ${
                    isSoft ? 'bg-[#222529]' : 'bg-[#191B1E]'
                  }`}
                  style={{ borderColor: 'var(--accent-border)' }}
                >
                  <div
                    className={`h-5 px-2 flex items-center justify-between border-b border-[#383D42] ${
                      isSoft ? 'bg-[#292D32]' : 'bg-[#222529]'
                    }`}
                  >
                    <span className="text-[9px] font-mono text-[#F2F2F0]">NavegaBR</span>
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: 'var(--accent)' }}
                    />
                  </div>
                  <div className="p-2 space-y-1">
                    <div className="h-2 w-28 rounded-xs bg-white/15" />
                    <div className="h-1.5 w-40 rounded-xs bg-white/8" />
                    <div
                      className="mt-1.5 h-3 w-14 rounded-xs"
                      style={{ backgroundColor: 'var(--accent)' }}
                    />
                  </div>
                </div>
              </div>

              {/* Mini dock */}
              <div
                className={`absolute bottom-0 inset-x-0 flex items-center justify-between px-3 transition-all ${
                  desktop.dockStyle === 'floating'
                    ? `mx-auto mb-1.5 w-[72%] h-5 rounded-md border border-[#383D42] ${
                        isSoft ? 'bg-[#222529]/95' : 'bg-[#191B1E]/95'
                      }`
                    : `h-5 border-t border-[#383D42] ${isSoft ? 'bg-[#222529]' : 'bg-[#191B1E]'}`
                }`}
              >
                <span
                  className="w-6 h-2.5 rounded-xs"
                  style={{ backgroundColor: 'var(--accent)' }}
                />
                <span className="text-[8px] font-mono text-[#858A90]">22:40</span>
              </div>
            </div>
          </section>

          {activeTab === 'wallpaper' ? (
            <>
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <h3 className="text-xs font-medium text-[#B4B7BA]">
                    {t.personalize.wallpaperGalleryTitle}
                  </h3>
                  <div className="flex items-center gap-2">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    <button
                      type="button"
                      disabled={uploading}
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-semibold cursor-pointer disabled:opacity-50"
                      style={{
                        backgroundColor: 'var(--accent)',
                        color: 'var(--accent-ink)',
                      }}
                    >
                      <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.personalize.uploadCustomBtn}</span>
                    </button>
                    {customWallpaperDataUrl && (
                      <button
                        type="button"
                        onClick={() => void removeCustomWallpaper()}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-sm bg-[#E05252]/15 border border-[#E05252]/35 text-[#F2F2F0] hover:bg-[#E05252]/25 text-xs cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t.personalize.removeCustomBtn}</span>
                      </button>
                    )}
                  </div>
                </div>
                <p className="text-[11px] text-[#858A90] mb-3">{t.personalize.uploadHint}</p>
                {uploadError && (
                  <p className="text-xs text-[#E05252] mb-3 bg-[#E05252]/10 border border-[#E05252]/30 rounded-sm px-3 py-2">
                    {uploadError}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {customWallpaperDataUrl && (
                    <button
                      type="button"
                      onClick={() =>
                        updateDesktopSettings({ wallpaperId: 'custom', overlayDim: 0.36 })
                      }
                      className={`group text-left border rounded-md overflow-hidden transition-all cursor-pointer bg-[#111214] ${
                        desktop.wallpaperId === 'custom'
                          ? 'ring-1'
                          : 'border-[#383D42] hover:border-[#858A90]'
                      }`}
                      style={
                        desktop.wallpaperId === 'custom'
                          ? { borderColor: 'var(--accent)', boxShadow: '0 0 0 1px var(--accent)' }
                          : undefined
                      }
                    >
                      <div className="relative h-28 overflow-hidden bg-[#191B1E]">
                        <img
                          src={customWallpaperDataUrl}
                          alt={t.personalize.customUploadedLabel}
                          className="w-full h-full object-cover"
                        />
                        {desktop.wallpaperId === 'custom' && (
                          <span
                            className="absolute top-2 right-2 w-6 h-6 rounded-sm flex items-center justify-center"
                            style={{
                              backgroundColor: 'var(--accent)',
                              color: 'var(--accent-ink)',
                            }}
                          >
                            <Check className="w-3.5 h-3.5" />
                          </span>
                        )}
                      </div>
                      <div className="p-3">
                        <p className="text-xs font-semibold text-[#F2F2F0] truncate">
                          {t.personalize.customUploadedLabel}
                        </p>
                        <p className="text-[11px] text-[#858A90] mt-0.5">
                          {t.common.customLabel} · Local
                        </p>
                      </div>
                    </button>
                  )}

                  {DESKTOP_WALLPAPERS.map((wp) => {
                    const selected = desktop.wallpaperId === wp.id;
                    return (
                      <button
                        key={wp.id}
                        type="button"
                        onClick={() =>
                          updateDesktopSettings({
                            wallpaperId: wp.id,
                            overlayDim: wp.defaultDim,
                          })
                        }
                        className={`group text-left border rounded-md overflow-hidden transition-all cursor-pointer bg-[#111214] ${
                          selected ? 'ring-1' : 'border-[#383D42] hover:border-[#858A90]'
                        }`}
                        style={
                          selected
                            ? {
                                borderColor: 'var(--accent)',
                                boxShadow: '0 0 0 1px var(--accent)',
                              }
                            : undefined
                        }
                      >
                        <div
                          className="relative h-28 overflow-hidden"
                          style={{
                            background: wp.patternCss ?? wp.previewBg,
                            backgroundSize:
                              wp.id === 'blueprint-grid' ? '18px 18px, 18px 18px, cover' : 'cover',
                          }}
                        >
                          {wp.imageSrc && (
                            <img
                              src={wp.imageSrc}
                              alt={wp.title[lang]}
                              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                            />
                          )}
                          {selected && (
                            <span
                              className="absolute top-2 right-2 w-6 h-6 rounded-sm flex items-center justify-center shadow"
                              style={{
                                backgroundColor: 'var(--accent)',
                                color: 'var(--accent-ink)',
                              }}
                            >
                              <Check className="w-3.5 h-3.5" />
                            </span>
                          )}
                        </div>
                        <div className="p-3">
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-xs font-semibold text-[#F2F2F0] truncate">
                              {wp.title[lang]}
                            </p>
                            <span className="text-[10px] font-mono text-[#858A90] shrink-0">
                              {wp.category[lang]}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#858A90] mt-0.5 line-clamp-1">
                            {wp.subtitle[lang]}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Wallpaper fit & scrim */}
              <div className="border-t border-[#383D42] divide-y divide-[#383D42] pt-1">
                <div className="py-3.5 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-medium text-[#F2F2F0]">
                    {t.personalize.fitModeLabel}
                  </span>
                  <div className="flex items-center gap-1 bg-[#111214] p-1 rounded-sm border border-[#383D42]">
                    {(
                      [
                        { id: 'cover', label: t.personalize.fitCover },
                        { id: 'contain', label: t.personalize.fitContain },
                        { id: 'center', label: t.personalize.fitCenter },
                      ] as Array<{ id: WallpaperFitMode; label: string }>
                    ).map((opt) => {
                      const active = desktop.wallpaperFit === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => updateDesktopSettings({ wallpaperFit: opt.id })}
                          className={`px-3 py-1 rounded-sm text-xs cursor-pointer whitespace-nowrap ${
                            active ? 'font-semibold' : 'text-[#B4B7BA] hover:text-[#F2F2F0]'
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

                <div className="py-3.5 flex flex-wrap items-center justify-between gap-4">
                  <label htmlFor="overlay-dim-slider" className="text-xs font-medium text-[#F2F2F0]">
                    {t.personalize.overlayDimLabel} ({Math.round(desktop.overlayDim * 100)}%)
                  </label>
                  <input
                    id="overlay-dim-slider"
                    type="range"
                    min={0}
                    max={80}
                    value={Math.round(desktop.overlayDim * 100)}
                    onChange={(e) =>
                      updateDesktopSettings({ overlayDim: Number(e.target.value) / 100 })
                    }
                    className="w-52 cursor-pointer"
                    style={{ accentColor: 'var(--accent)' }}
                  />
                </div>
              </div>
            </>
          ) : (
            <div className="border-t border-[#383D42] divide-y divide-[#383D42]">
              {/* System Accent Color */}
              <div className="py-4 space-y-3">
                <span className="text-xs font-mono uppercase tracking-wider text-[#858A90] block">
                  {t.personalize.accentThemeLabel}
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {ACCENT_THEMES.map((sw) => {
                    const selected = activeAccent === sw.id;
                    return (
                      <button
                        key={sw.id}
                        type="button"
                        onClick={() => updateDesktopSettings({ osAccentTheme: sw.id })}
                        className={`flex items-center gap-2.5 px-3 py-2.5 rounded-sm border text-xs transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[#292D32] text-[#F2F2F0] font-semibold'
                            : 'bg-[#111214] border-[#383D42] text-[#B4B7BA] hover:bg-[#222529]'
                        }`}
                        style={
                          selected
                            ? { borderColor: sw.hex, boxShadow: `0 0 0 1px ${sw.hex}` }
                            : undefined
                        }
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full shrink-0 border border-black/30"
                          style={{ backgroundColor: sw.hex }}
                        />
                        <span className="truncate">{accentName(sw.id)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="py-4 flex flex-wrap items-center justify-between gap-4">
                <span className="text-sm font-medium text-[#F2F2F0]">
                  {t.personalize.iconSizeLabel}
                </span>
                <div className="flex items-center gap-1 bg-[#111214] p-1 rounded-sm border border-[#383D42]">
                  {(
                    [
                      { id: 'compact', label: t.personalize.iconCompact },
                      { id: 'medium', label: t.personalize.iconMedium },
                      { id: 'large', label: t.personalize.iconLarge },
                    ] as Array<{ id: DesktopIconSize; label: string }>
                  ).map((opt) => {
                    const active = desktop.iconSize === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => updateDesktopSettings({ iconSize: opt.id })}
                        className={`px-3 py-1.5 rounded-sm text-xs cursor-pointer whitespace-nowrap ${
                          active ? 'font-semibold' : 'text-[#B4B7BA] hover:text-[#F2F2F0]'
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

              <div className="py-4 flex flex-wrap items-center justify-between gap-4">
                <span className="text-sm font-medium text-[#F2F2F0]">
                  {t.personalize.dockStyleLabel}
                </span>
                <div className="flex items-center gap-1 bg-[#111214] p-1 rounded-sm border border-[#383D42]">
                  {(
                    [
                      { id: 'bar', label: t.personalize.dockBar },
                      { id: 'floating', label: t.personalize.dockFloating },
                    ] as Array<{ id: DesktopDockStyle; label: string }>
                  ).map((opt) => {
                    const active = desktop.dockStyle === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => updateDesktopSettings({ dockStyle: opt.id })}
                        className={`px-3 py-1.5 rounded-sm text-xs cursor-pointer whitespace-nowrap ${
                          active ? 'font-semibold' : 'text-[#B4B7BA] hover:text-[#F2F2F0]'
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

              <div className="py-4 flex flex-wrap items-center justify-between gap-4">
                <span className="text-sm font-medium text-[#F2F2F0]">
                  {t.personalize.osThemeLabel}
                </span>
                <div className="flex items-center gap-1 bg-[#111214] p-1 rounded-sm border border-[#383D42]">
                  {(
                    [
                      { id: 'dark', label: t.personalize.themeDark },
                      { id: 'soft', label: t.personalize.themeSoft },
                    ] as Array<{ id: DesktopThemeTone; label: string }>
                  ).map((opt) => {
                    const active = desktop.osTheme === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => updateDesktopSettings({ osTheme: opt.id })}
                        className={`px-3 py-1.5 rounded-sm text-xs cursor-pointer whitespace-nowrap ${
                          active ? 'font-semibold' : 'text-[#B4B7BA] hover:text-[#F2F2F0]'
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
          )}
        </div>

        <div className="px-6 py-3.5 border-t border-[#383D42] bg-[#111214] flex items-center justify-between shrink-0">
          <span className="text-xs text-[#858A90]">{t.personalize.applyDone}</span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="px-4 py-1.5 rounded-sm bg-[#E9EAEC] hover:bg-[#F2F2F0] text-[#17191C] text-xs font-semibold cursor-pointer whitespace-nowrap"
          >
            {t.common.close}
          </button>
        </div>
      </div>
    </div>
  );
}
