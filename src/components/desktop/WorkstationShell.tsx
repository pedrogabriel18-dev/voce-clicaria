import {
  Calendar,
  Clock,
  FileText,
  FolderOpen,
  LampDesk,
  LayoutGrid,
  Monitor,
  NotebookPen,
  Palette,
  RotateCw,
  Search,
  Settings,
  Volume2,
  VolumeX,
  Wifi,
} from 'lucide-react';
import { AnimatePresence } from 'motion/react';
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { soundEngine } from '../../audio/soundEngine';
import { getWallpaperById } from '../../data/wallpapers';
import { getLocalizedWorldFiles, useTranslation } from '../../i18n';
import { useGameStore, type WindowGeometry } from '../../store/useGameStore';
import type { CaseDefinition, WindowId } from '../../types/game';
import { PhoneDevice, usePhoneBadgeCounts } from '../phone/PhoneDevice';
import { HandsetTrayIcon } from '../phone/PhoneIcons';
import { OfficeScene25D } from '../scene/OfficeScene25D';
import { AppIcon } from '../ui/AppIcon';
import { NotificationCenter } from '../ui/NotificationCenter';
import { OSWindow } from '../ui/OSWindow';
import { PixelPortrait } from '../ui/PixelPortrait';

interface DesktopWindowState {
  openWindows: WindowId[];
  minimizedWindows: WindowId[];
  maximizedWindows: WindowId[];
  windowOrder: WindowId[];
  windowGeometries: Partial<Record<WindowId, WindowGeometry>>;
}

interface WorkstationShellProps {
  mode: 'free-roam' | 'investigation';
  caseDef?: CaseDefinition | null;
  desktopState: DesktopWindowState;
  desktopIcons: WindowId[];
  launcherExtraApps?: WindowId[];
  headerLeft: ReactNode;
  headerRight: ReactNode;
  renderWindowContent: (winId: WindowId) => ReactNode;
  renderMobileView: () => ReactNode;
  renderFloatingCoach?: () => ReactNode;
  getIconBadge?: (winId: WindowId) => number;
  getWindowTitle?: (winId: WindowId) => string;
  extraTrayActions?: ReactNode;
  launcherSectionLabel: string;
  launcherSecondaryLabel?: string;
  deskPeekOpen?: boolean;
  onToggleDeskPeek?: (next: boolean) => void;
  solvedCount?: number;
  overlays?: ReactNode;
}

const GRID_ROWS = 6;
const CELL_W = 102;
const CELL_H = 92;
const GRID_PAD_X = 14;
const GRID_PAD_Y = 14;

export function WorkstationShell({
  mode,
  caseDef,
  desktopState,
  desktopIcons,
  launcherExtraApps = [],
  headerLeft,
  headerRight,
  renderWindowContent,
  renderMobileView,
  renderFloatingCoach,
  getIconBadge,
  getWindowTitle,
  extraTrayActions,
  launcherSectionLabel,
  launcherSecondaryLabel,
  deskPeekOpen = false,
  onToggleDeskPeek,
  solvedCount = 0,
  overlays,
}: WorkstationShellProps) {
  const playerProfile = useGameStore((s) => s.playerProfile);
  const playerAvatarDataUrl = useGameStore((s) => s.playerAvatarDataUrl);
  const customWallpaperDataUrl = useGameStore((s) => s.customWallpaperDataUrl);
  const settings = useGameStore((s) => s.settings);
  const phoneState = useGameStore((s) => s.phoneState);
  const openWindow = useGameStore((s) => s.openWindow);
  const closeWindow = useGameStore((s) => s.closeWindow);
  const minimizeWindow = useGameStore((s) => s.minimizeWindow);
  const toggleMaximizeWindow = useGameStore((s) => s.toggleMaximizeWindow);
  const focusWindow = useGameStore((s) => s.focusWindow);
  const moveWindow = useGameStore((s) => s.moveWindow);
  const resizeWindow = useGameStore((s) => s.resizeWindow);
  const snapWindow = useGameStore((s) => s.snapWindow);
  const resetWindowLayout = useGameStore((s) => s.resetWindowLayout);
  const updateSettings = useGameStore((s) => s.updateSettings);
  const setDesktopIconPosition = useGameStore((s) => s.setDesktopIconPosition);
  const resetDesktopIconPositions = useGameStore((s) => s.resetDesktopIconPositions);
  const setPersonalizeModalOpen = useGameStore((s) => s.setPersonalizeModalOpen);
  const setSettingsModalOpen = useGameStore((s) => s.setSettingsModalOpen);
  const openProfileModal = useGameStore((s) => s.openProfileModal);
  const setNotificationDrawerOpen = useGameStore((s) => s.setNotificationDrawerOpen);
  const setScreen = useGameStore((s) => s.setScreen);
  const togglePhone = useGameStore((s) => s.togglePhone);
  const setPhoneOpen = useGameStore((s) => s.setPhoneOpen);

  const { lang, t } = useTranslation();
  const { totalAlertBadge } = usePhoneBadgeCounts(caseDef);

  const [launcherOpen, setLauncherOpen] = useState(false);
  const [launcherQuery, setLauncherQuery] = useState('');
  const [clockOpen, setClockOpen] = useState(false);
  const [networkOpen, setNetworkOpen] = useState(false);
  const [lampWarmth, setLampWarmth] = useState(true);
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);
  const [now, setNow] = useState(() => new Date());

  const monitorCanvasRef = useRef<HTMLDivElement | null>(null);
  const iconDragRef = useRef<{
    winId: WindowId;
    startX: number;
    startY: number;
    originPxX: number;
    originPxY: number;
    moved: boolean;
  } | null>(null);
  const [draggingIcon, setDraggingIcon] = useState<{
    winId: WindowId;
    dx: number;
    dy: number;
  } | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 15000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!launcherOpen) setLauncherQuery('');
  }, [launcherOpen]);

  useEffect(() => {
    if (!launcherOpen && !clockOpen && !networkOpen && !contextMenu) return;
    const onEscapeCapture = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      e.preventDefault();
      e.stopImmediatePropagation();
      setLauncherOpen(false);
      setClockOpen(false);
      setNetworkOpen(false);
      setContextMenu(null);
    };
    window.addEventListener('keydown', onEscapeCapture, { capture: true });
    return () => window.removeEventListener('keydown', onEscapeCapture, { capture: true });
  }, [launcherOpen, clockOpen, networkOpen, contextMenu]);

  const clockTime = now.toLocaleTimeString(lang === 'en' ? 'en-US' : 'pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  });
  const clockDate = now.toLocaleDateString(lang === 'en' ? 'en-US' : 'pt-BR', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
  });

  const calendarDays = useMemo(() => {
    const year = now.getFullYear();
    const month = now.getMonth();
    const firstWeekday = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells: Array<number | null> = Array.from({ length: firstWeekday }, () => null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(d);
    return {
      monthLabel: now.toLocaleDateString(lang === 'en' ? 'en-US' : 'pt-BR', {
        month: 'long',
        year: 'numeric',
      }),
      today: now.getDate(),
      cells,
    };
  }, [now, lang]);

  const dCfg = settings.desktop;
  const activePreset = getWallpaperById(dCfg.wallpaperId);
  const isCustomWallpaper = dCfg.wallpaperId === 'custom' && Boolean(customWallpaperDataUrl);
  const isSoft = dCfg.osTheme === 'soft';

  const iconSizeMap = {
    compact: { box: 'w-[84px]', icon: 'md' as const, label: 'text-[10px]' },
    medium: { box: 'w-[94px]', icon: 'lg' as const, label: 'text-[11px]' },
    large: { box: 'w-[104px]', icon: 'xl' as const, label: 'text-xs' },
  }[dCfg.iconSize];

  const fitClass =
    dCfg.wallpaperFit === 'contain'
      ? 'object-contain'
      : dCfg.wallpaperFit === 'center'
        ? 'object-none'
        : 'object-cover';

  const topWindowId = desktopState.windowOrder[desktopState.windowOrder.length - 1];
  const portraitCharId = playerProfile.isDefaultIdentity
    ? 'alex-menezes'
    : playerProfile.handle;

  const resolveTitle = (winId: WindowId) =>
    getWindowTitle ? getWindowTitle(winId) : t.windowNames[winId];

  const computedIconGrid = useMemo(() => {
    const saved = dCfg.iconPositions ?? {};
    const occupied = new Set<string>();
    const coords: Record<string, { col: number; row: number }> = {};

    desktopIcons.forEach((winId) => {
      const custom = saved[winId];
      if (custom) {
        const key = `${custom.col},${custom.row}`;
        if (!occupied.has(key)) {
          occupied.add(key);
          coords[winId] = custom;
        }
      }
    });

    desktopIcons.forEach((winId, index) => {
      if (coords[winId]) return;
      let col = Math.floor(index / GRID_ROWS);
      let row = index % GRID_ROWS;
      while (occupied.has(`${col},${row}`)) {
        row += 1;
        if (row >= GRID_ROWS) {
          row = 0;
          col += 1;
        }
      }
      occupied.add(`${col},${row}`);
      coords[winId] = { col, row };
    });

    return coords;
  }, [desktopIcons, dCfg.iconPositions]);

  const worldFiles = useMemo(() => getLocalizedWorldFiles(lang), [lang]);
  const allLauncherApps = useMemo(() => {
    const base = [...desktopIcons, ...launcherExtraApps];
    if (!base.includes('settings')) base.push('settings');
    return base;
  }, [desktopIcons, launcherExtraApps]);

  const trimmedQuery = launcherQuery.trim().toLowerCase();
  const filteredLauncherApps = useMemo(() => {
    if (!trimmedQuery) return null;
    return allLauncherApps.filter((id) => {
      const short = resolveTitle(id).toLowerCase();
      const full = (t.windowNames[id] ?? '').toLowerCase();
      return short.includes(trimmedQuery) || full.includes(trimmedQuery) || id.includes(trimmedQuery);
    });
  }, [trimmedQuery, allLauncherApps, t.windowNames]);

  const filteredLauncherFiles = useMemo(() => {
    if (!trimmedQuery) return [];
    const pool = [...worldFiles, ...(caseDef?.filesData ?? [])];
    return pool
      .filter(
        (f) =>
          f.filename.toLowerCase().includes(trimmedQuery) ||
          f.preview.toLowerCase().includes(trimmedQuery)
      )
      .slice(0, 4);
  }, [trimmedQuery, worldFiles, caseDef]);

  const handleDesktopContextMenu = (e: React.MouseEvent<HTMLDivElement>) => {
    if (deskPeekOpen) return;
    if ((e.target as HTMLElement).closest('section[aria-label], nav, button')) return;
    e.preventDefault();
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.min(rect.width - 240, Math.max(12, e.clientX - rect.left));
    const y = Math.min(rect.height - 250, Math.max(12, e.clientY - rect.top));
    setContextMenu({ x, y });
    setLauncherOpen(false);
    setClockOpen(false);
    setNetworkOpen(false);
  };

  const handleIconPointerDown = (
    winId: WindowId,
    pos: { col: number; row: number },
    e: React.PointerEvent<HTMLButtonElement>
  ) => {
    if (e.button !== 0) return;
    const originPxX = GRID_PAD_X + pos.col * CELL_W;
    const originPxY = GRID_PAD_Y + pos.row * CELL_H;
    iconDragRef.current = {
      winId,
      startX: e.clientX,
      startY: e.clientY,
      originPxX,
      originPxY,
      moved: false,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleIconPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const drag = iconDragRef.current;
    if (!drag) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    if (!drag.moved && Math.hypot(dx, dy) > 6) {
      drag.moved = true;
    }
    if (drag.moved) {
      setDraggingIcon({ winId: drag.winId, dx, dy });
    }
  };

  const handleIconPointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    const drag = iconDragRef.current;
    if (!drag) return;
    iconDragRef.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (!drag.moved) {
      setDraggingIcon(null);
      openWindow(drag.winId);
      return;
    }

    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    const targetPxX = drag.originPxX + dx;
    const targetPxY = drag.originPxY + dy;

    const containerRect = monitorCanvasRef.current?.getBoundingClientRect();
    const maxCol = containerRect
      ? Math.max(1, Math.floor((containerRect.width - CELL_W - GRID_PAD_X) / CELL_W))
      : 10;
    const maxRow = containerRect
      ? Math.max(1, Math.floor((containerRect.height - CELL_H - GRID_PAD_Y) / CELL_H))
      : GRID_ROWS - 1;

    const nextCol = Math.max(0, Math.min(maxCol, Math.round((targetPxX - GRID_PAD_X) / CELL_W)));
    const nextRow = Math.max(0, Math.min(maxRow, Math.round((targetPxY - GRID_PAD_Y) / CELL_H)));

    const occupiedByOther = Object.entries(computedIconGrid).some(
      ([otherId, otherPos]) =>
        otherId !== drag.winId && otherPos.col === nextCol && otherPos.row === nextRow
    );

    if (!occupiedByOther) {
      setDesktopIconPosition(drag.winId, nextCol, nextRow);
      soundEngine.playClick();
    }
    setDraggingIcon(null);
  };

  return (
    <div
      className={`h-screen w-screen flex flex-col text-[#F2F2F0] overflow-hidden select-none ${
        isSoft ? 'bg-[#191B1E]' : 'bg-[#111214]'
      }`}
      onClick={() => {
        if (launcherOpen) setLauncherOpen(false);
        if (clockOpen) setClockOpen(false);
        if (networkOpen) setNetworkOpen(false);
        if (contextMenu) setContextMenu(null);
        setNotificationDrawerOpen(false);
      }}
    >
      {/* Top Monitor Bezel & Game HUD Strip */}
      <header
        className={`shrink-0 h-10 px-3.5 sm:px-4 border-b border-[#383D42] flex items-center justify-between gap-3 z-30 ${
          isSoft ? 'bg-[#222529]/95' : 'bg-[#191B1E]/95'
        } backdrop-blur-sm`}
      >
        <div className="flex items-center gap-2.5 min-w-0">{headerLeft}</div>

        <div className="flex items-center gap-1.5 shrink-0">
          {onToggleDeskPeek && (
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onToggleDeskPeek(!deskPeekOpen);
              }}
              title={
                lang === 'en'
                  ? deskPeekOpen
                    ? 'Focus back on monitor'
                    : 'Step back and view physical desk'
                  : deskPeekOpen
                    ? 'Voltar para a tela do monitor'
                    : 'Afastar e olhar a mesa física'
              }
              className={`hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm border text-xs transition-colors cursor-pointer whitespace-nowrap ${
                deskPeekOpen
                  ? 'bg-[#E9EAEC] text-[#17191C] border-[#E9EAEC] font-semibold'
                  : 'bg-[#222529] hover:bg-[#292D32] border-[#383D42] text-[#F2F2F0]'
              }`}
            >
              <LampDesk className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {deskPeekOpen
                  ? lang === 'en'
                    ? 'Focus Monitor'
                    : 'Voltar ao Monitor'
                  : lang === 'en'
                    ? 'Desk View'
                    : 'Olhar Mesa'}
              </span>
            </button>
          )}
          {headerRight}
        </div>
      </header>

      {/* Desktop Surface / Monitor Display (md and above) */}
      <div
        ref={monitorCanvasRef}
        onContextMenu={handleDesktopContextMenu}
        className="hidden md:block flex-1 relative overflow-hidden bg-[#111214] workstation-bezel"
      >
        {/* Optional Physical Desk Peek Mode in Free Roam */}
        {deskPeekOpen ? (
          <div className="absolute inset-0 z-20">
            <OfficeScene25D
              mode="desk_view"
              monitorLit
              interactiveProps
              solvedCount={solvedCount}
              lampOn={lampWarmth}
              onToggleLamp={setLampWarmth}
              phoneUnreadCount={totalAlertBadge}
              onClickMonitor={() => {
                soundEngine.playMonitorPowerOn();
                onToggleDeskPeek?.(false);
              }}
              onClickPhone={() => {
                setPhoneOpen(true);
              }}
              onClickNote={() => {
                onToggleDeskPeek?.(false);
                openWindow('notes');
              }}
            />

            <div className="pointer-events-none absolute top-4 left-4 z-30 max-w-xs bg-[#191B1E]/95 backdrop-blur-md border border-[#383D42] rounded-md px-3.5 py-2.5 shadow-xl">
              <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#E9EAEC]">
                {lang === 'en' ? 'Apartment Desk' : 'Mesa do Apartamento'}
              </p>
              <p className="text-xs text-[#B4B7BA] mt-1 leading-relaxed">
                {lang === 'en'
                  ? 'Click the monitor to focus, pick up the smartphone, toggle the lamp, or click the note & coffee mug.'
                  : 'Clique no monitor para focar a tela, pegue o celular na mesa, acenda a luminária ou toque no recado e café.'}
              </p>
            </div>
          </div>
        ) : (
          <>
            {/* Wallpaper Layer */}
            {isCustomWallpaper && customWallpaperDataUrl ? (
              <img
                src={customWallpaperDataUrl}
                alt=""
                className={`absolute inset-0 w-full h-full pointer-events-none ${fitClass}`}
              />
            ) : activePreset.kind === 'image' && activePreset.imageSrc ? (
              <img
                src={activePreset.imageSrc}
                alt=""
                className={`absolute inset-0 w-full h-full pointer-events-none ${fitClass}`}
              />
            ) : (
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: activePreset.patternCss ?? activePreset.previewBg,
                  backgroundSize:
                    activePreset.id === 'blueprint-grid' ? '36px 36px, 36px 36px, cover' : 'cover',
                }}
              />
            )}

            {/* Readability Scrim + Subtle Ambient Lamp Wash */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none transition-opacity"
              style={{
                background: `rgba(11, 12, 14, ${Math.min(0.85, Math.max(0.05, dCfg.overlayDim))})`,
              }}
            />
            {lampWarmth && (
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle at 86% 14%, rgba(233, 234, 236, 0.05) 0%, transparent 48%)',
                }}
              />
            )}

            {/* Subtle Anti-Glare Monitor Glass Sheen */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none crt-scanlines opacity-65"
            />

            {/* Grounded Wallpaper Desk Stamp */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-4 right-5 z-[5] text-right opacity-50 select-none"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#F2F2F0]">
                MESA OS
              </p>
              <p className="font-mono text-[11px] text-[#B4B7BA] tabular-nums">
                {caseDef ? caseDef.title : clockDate}
              </p>
            </div>

            {/* Repositionable Desktop Shortcut Grid */}
            <nav
              aria-label={launcherSectionLabel}
              className="absolute inset-0 z-10 pointer-events-none"
            >
              {desktopIcons.map((winId) => {
                const pos = computedIconGrid[winId] ?? { col: 0, row: 0 };
                const isOpen = desktopState.openWindows.includes(winId);
                const isFocused =
                  isOpen &&
                  topWindowId === winId &&
                  !desktopState.minimizedWindows.includes(winId);
                const badgeCount = getIconBadge ? getIconBadge(winId) : 0;
                const isDragging = draggingIcon?.winId === winId;
                const left = GRID_PAD_X + pos.col * CELL_W;
                const top = GRID_PAD_Y + pos.row * CELL_H;

                return (
                  <button
                    key={winId}
                    type="button"
                    onPointerDown={(e) => handleIconPointerDown(winId, pos, e)}
                    onPointerMove={handleIconPointerMove}
                    onPointerUp={handleIconPointerUp}
                    onPointerCancel={() => {
                      iconDragRef.current = null;
                      setDraggingIcon(null);
                    }}
                    style={{
                      left,
                      top,
                      transform: isDragging
                        ? `translate3d(${draggingIcon.dx}px, ${draggingIcon.dy}px, 0) scale(1.04)`
                        : undefined,
                      zIndex: isDragging ? 40 : undefined,
                      borderColor: isFocused ? 'var(--accent-border)' : undefined,
                    }}
                    className={`pointer-events-auto absolute group ${iconSizeMap.box} flex flex-col items-center gap-1.5 p-2 rounded-md text-center border touch-none cursor-pointer ${
                      isDragging
                        ? 'bg-[#292D32]/90 border-[#858A90] shadow-2xl transition-none'
                        : isFocused
                          ? 'bg-[#292D32]/80 text-[#F2F2F0] shadow-[0_8px_22px_rgba(0,0,0,0.45)] backdrop-blur-xs transition-colors'
                          : isOpen
                            ? 'bg-[#222529]/55 hover:bg-[#292D32]/75 border-[#383D42] text-[#F2F2F0] transition-colors'
                            : 'bg-transparent hover:bg-[#222529]/65 border-transparent hover:border-[#383D42] text-[#F2F2F0] transition-colors'
                    }`}
                  >
                    <AppIcon id={winId} size={iconSizeMap.icon} />
                    <span
                      className={`${iconSizeMap.label} leading-tight font-medium truncate w-full [text-shadow:0_1px_4px_rgba(0,0,0,0.95)]`}
                    >
                      {resolveTitle(winId)}
                    </span>
                    {isOpen && (
                      <span
                        aria-hidden="true"
                        className="w-3 h-[2px] rounded-full"
                        style={{
                          backgroundColor: isFocused
                            ? 'var(--accent)'
                            : 'rgba(242,242,240,0.45)',
                        }}
                      />
                    )}
                    {badgeCount > 0 && (
                      <span
                        className="absolute top-1.5 right-1.5 min-w-[18px] h-[18px] px-1 rounded-full font-mono text-[10px] font-bold flex items-center justify-center shadow tabular-nums"
                        style={{
                          backgroundColor: 'var(--accent)',
                          color: 'var(--accent-ink)',
                        }}
                      >
                        {badgeCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Draggable & Resizable OS Windows */}
            <AnimatePresence>
              {desktopState.openWindows
                .filter((winId) => !desktopState.minimizedWindows.includes(winId))
                .map((winId) => {
                  const label = resolveTitle(winId);
                  const orderIdx = desktopState.windowOrder.indexOf(winId);
                  const zIndex = 12 + (orderIdx >= 0 ? orderIdx : 0);
                  const isActive = topWindowId === winId;
                  const isMaximized = desktopState.maximizedWindows.includes(winId);
                  const geometry = desktopState.windowGeometries[winId] ?? {
                    x: 130,
                    y: 24,
                    w: 760,
                    h: 560,
                  };

                  return (
                    <OSWindow
                      key={winId}
                      winId={winId}
                      title={label}
                      icon={<AppIcon id={winId} size="xs" />}
                      geometry={geometry}
                      zIndex={zIndex}
                      isActive={isActive}
                      isMaximized={isMaximized}
                      onFocus={() => focusWindow(winId)}
                      onMinimize={() => minimizeWindow(winId)}
                      onToggleMaximize={() => toggleMaximizeWindow(winId)}
                      onClose={() => closeWindow(winId)}
                      onMove={(x, y) => moveWindow(winId, x, y)}
                      onResize={(geo) => resizeWindow(winId, geo)}
                      onSnap={(side) => snapWindow(winId, side)}
                    >
                      {renderWindowContent(winId)}
                    </OSWindow>
                  );
                })}
            </AnimatePresence>

            {renderFloatingCoach && (
              <div className="absolute bottom-3 right-3 z-30 pointer-events-none max-w-[min(26rem,calc(100vw-1.5rem))]">
                {renderFloatingCoach()}
              </div>
            )}

            {/* Desktop Right-Click Context Menu */}
            {contextMenu && (
              <div
                onClick={(e) => e.stopPropagation()}
                style={{ left: contextMenu.x, top: contextMenu.y }}
                className="absolute z-50 w-60 bg-[#191B1E]/97 backdrop-blur-md border border-[#383D42] rounded-md shadow-2xl py-1 text-xs divide-y divide-[#383D42] overflow-hidden"
              >
                <div className="py-0.5">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      resetWindowLayout();
                      setContextMenu(null);
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 text-[#B4B7BA] hover:bg-[#292D32] hover:text-[#F2F2F0] cursor-pointer text-left"
                  >
                    <LayoutGrid className="w-3.5 h-3.5 text-[#858A90]" aria-hidden="true" />
                    <span>{t.desktop.resetLayoutBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      resetDesktopIconPositions();
                      setContextMenu(null);
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 text-[#B4B7BA] hover:bg-[#292D32] hover:text-[#F2F2F0] cursor-pointer text-left"
                  >
                    <RotateCw className="w-3.5 h-3.5 text-[#858A90]" aria-hidden="true" />
                    <span>{lang === 'en' ? 'Auto-align desktop icons' : 'Alinhar ícones'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      openWindow('notes');
                      setContextMenu(null);
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 text-[#B4B7BA] hover:bg-[#292D32] hover:text-[#F2F2F0] cursor-pointer text-left"
                  >
                    <NotebookPen className="w-3.5 h-3.5 text-[#858A90]" aria-hidden="true" />
                    <span>{t.desktop.newNoteAction}</span>
                  </button>
                </div>
                <div className="py-0.5">
                  <button
                    type="button"
                    onClick={() => {
                      setPersonalizeModalOpen(true);
                      setContextMenu(null);
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 text-[#B4B7BA] hover:bg-[#292D32] hover:text-[#F2F2F0] cursor-pointer text-left"
                  >
                    <Palette className="w-3.5 h-3.5 text-[#858A90]" aria-hidden="true" />
                    <span>{t.desktop.personalizeBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      openWindow('settings');
                      setContextMenu(null);
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 text-[#B4B7BA] hover:bg-[#292D32] hover:text-[#F2F2F0] cursor-pointer text-left"
                  >
                    <Settings className="w-3.5 h-3.5 text-[#858A90]" aria-hidden="true" />
                    <span>{t.settings.title}</span>
                  </button>
                  {onToggleDeskPeek && (
                    <button
                      type="button"
                      onClick={() => {
                        onToggleDeskPeek(true);
                        setContextMenu(null);
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 text-[#B4B7BA] hover:bg-[#292D32] hover:text-[#F2F2F0] cursor-pointer text-left"
                    >
                      <LampDesk className="w-3.5 h-3.5 text-[#858A90]" aria-hidden="true" />
                      <span>{lang === 'en' ? 'Look at physical desk' : 'Olhar mesa física'}</span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Narrow / Mobile Fallback (< md) */}
      <div className="md:hidden flex-1 min-h-0 flex flex-col">{renderMobileView()}</div>

      {/* Desktop Bottom Taskbar / Dock (md and above) */}
      <footer
        className={`hidden md:flex shrink-0 items-center justify-between gap-3 px-3 z-40 transition-all ${
          dCfg.dockStyle === 'floating'
            ? 'mx-3 mb-2.5 h-11 rounded-md border border-[#383D42] shadow-[0_12px_36px_rgba(0,0,0,0.65)]'
            : 'h-11 border-t border-[#383D42]'
        } ${isSoft ? 'bg-[#222529]/95' : 'bg-[#191B1E]/95'} backdrop-blur-md relative`}
      >
        {/* Left: Start/Launcher Button + Open Window Tabs */}
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              soundEngine.playClick();
              setClockOpen(false);
              setNetworkOpen(false);
              setLauncherOpen((v) => !v);
            }}
            aria-expanded={launcherOpen}
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-sm border text-xs font-semibold transition-colors cursor-pointer shrink-0 ${
              launcherOpen
                ? 'bg-[#E9EAEC] text-[#17191C] border-[#E9EAEC]'
                : 'bg-[#222529] hover:bg-[#292D32] border-[#383D42] text-[#F2F2F0]'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Mesa OS</span>
          </button>

          <div className="h-5 w-px bg-[#383D42] shrink-0" aria-hidden="true" />

          <div className="flex items-center gap-1 overflow-x-auto min-w-0">
            {desktopState.openWindows.map((winId) => {
              const isMin = desktopState.minimizedWindows.includes(winId);
              const isActive = !isMin && topWindowId === winId;
              return (
                <button
                  key={winId}
                  type="button"
                  onClick={() => {
                    if (deskPeekOpen && onToggleDeskPeek) {
                      onToggleDeskPeek(false);
                      focusWindow(winId);
                      return;
                    }
                    if (isActive) {
                      minimizeWindow(winId);
                    } else {
                      focusWindow(winId);
                    }
                  }}
                  className={`relative h-8 inline-flex items-center gap-1.5 px-2.5 rounded-sm text-xs transition-colors cursor-pointer shrink-0 whitespace-nowrap ${
                    isActive
                      ? 'bg-[#292D32] text-[#F2F2F0] font-medium'
                      : isMin
                        ? 'bg-transparent text-[#858A90] hover:text-[#F2F2F0] hover:bg-[#222529]'
                        : 'bg-[#222529]/60 text-[#B4B7BA] hover:text-[#F2F2F0] hover:bg-[#292D32]'
                  }`}
                >
                  <AppIcon id={winId} size="xs" />
                  <span>{resolveTitle(winId)}</span>
                  {!isMin && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-2 bottom-0 h-[2px] rounded-full"
                      style={{
                        backgroundColor: isActive ? 'var(--accent)' : 'rgba(180,183,186,0.3)',
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Tray */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => openProfileModal('edit')}
            title={t.desktop.profileBtn}
            className="inline-flex items-center gap-1.5 px-2 py-1 rounded-sm hover:bg-[#292D32] text-[11px] font-mono text-[#B4B7BA] hover:text-[#F2F2F0] cursor-pointer whitespace-nowrap"
          >
            <PixelPortrait
              characterId={portraitCharId}
              name={playerProfile.displayName}
              imageUrl={playerAvatarDataUrl}
              size={18}
              rounded="full"
            />
            <span className="max-w-[96px] truncate">{playerProfile.handle}</span>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              togglePhone();
            }}
            aria-label={t.phone.openPhoneBtn}
            aria-expanded={phoneState.isOpen}
            title={`${t.phone.openPhoneBtn} (${t.phone.shortcutHint})`}
            className={`relative inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
              phoneState.isOpen
                ? 'bg-[#E9EAEC] text-[#17191C] border-[#E9EAEC] font-semibold'
                : totalAlertBadge > 0
                  ? 'bg-[#292D32] hover:bg-[#383D42] border-[#858A90] text-[#F2F2F0]'
                  : 'bg-[#222529] hover:bg-[#292D32] border-[#383D42] text-[#F2F2F0]'
            }`}
          >
            <HandsetTrayIcon active={phoneState.isOpen} />
            <span>{t.phone.openPhoneBtn}</span>
            <kbd className="hidden lg:inline text-[10px] font-mono opacity-65">P</kbd>
            {totalAlertBadge > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[16px] h-4 px-1 bg-[#E05252] text-white font-mono tabular-nums text-[10px] font-bold flex items-center justify-center rounded-full">
                {totalAlertBadge > 99 ? '99+' : totalAlertBadge}
              </span>
            )}
          </button>

          <NotificationCenter />

          {extraTrayActions}

          <div className="flex items-center border-l border-[#383D42] pl-1.5 gap-0.5 relative">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                soundEngine.playClick();
                setClockOpen(false);
                setLauncherOpen(false);
                setNetworkOpen((v) => !v);
              }}
              aria-label={lang === 'en' ? 'Network status' : 'Status da rede'}
              title="MesaNet (.example)"
              className={`p-1.5 rounded-sm transition-colors cursor-pointer ${
                networkOpen
                  ? 'bg-[#292D32] text-[#E9EAEC]'
                  : 'text-[#4FA373] hover:text-[#F2F2F0] hover:bg-[#292D32]'
              }`}
            >
              <Wifi className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            {networkOpen && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="absolute bottom-12 right-0 w-64 bg-[#191B1E]/97 backdrop-blur-md border border-[#383D42] rounded-md shadow-2xl p-3.5 space-y-2.5 z-50 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-[#F2F2F0]">MesaNet Local Bridge</span>
                  <span className="font-mono text-[10.5px] text-[#4FA373]">
                    {lang === 'en' ? 'Active' : 'Ativo'}
                  </span>
                </div>
                <p className="text-[11px] text-[#B4B7BA] leading-relaxed">
                  {lang === 'en'
                    ? 'Isolated .example sandbox active. Local verification tools ready.'
                    : 'Rede sandbox .example ativa e isolada. Ferramentas locais prontas.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    openWindow('settings');
                    setNetworkOpen(false);
                  }}
                  className="w-full py-1.5 rounded-sm bg-[#222529] hover:bg-[#292D32] border border-[#383D42] text-[11px] font-medium text-[#F2F2F0] cursor-pointer"
                >
                  {lang === 'en' ? 'Open System Settings' : 'Abrir Configurações do Sistema'}
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                soundEngine.playLampToggle(!lampWarmth);
                setLampWarmth((v) => !v);
              }}
              aria-label={lang === 'en' ? 'Toggle desk lamp' : 'Luminária da mesa'}
              title={lang === 'en' ? 'Desk lamp tint' : 'Luminária da mesa'}
              className={`p-1.5 rounded-sm transition-colors cursor-pointer ${
                lampWarmth
                  ? 'text-[#E9EAEC] hover:bg-[#292D32]'
                  : 'text-[#858A90] hover:text-[#F2F2F0] hover:bg-[#292D32]'
              }`}
            >
              <LampDesk className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                resetWindowLayout();
              }}
              aria-label={t.desktop.resetLayoutBtn}
              title={t.desktop.resetLayoutBtn}
              className="p-1.5 rounded-sm text-[#858A90] hover:text-[#F2F2F0] hover:bg-[#292D32] transition-colors cursor-pointer"
            >
              <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setPersonalizeModalOpen(true)}
              aria-label={t.desktop.personalizeBtn}
              title={t.desktop.personalizeBtn}
              className="p-1.5 rounded-sm text-[#858A90] hover:text-[#F2F2F0] hover:bg-[#292D32] transition-colors cursor-pointer"
            >
              <Palette className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => updateSettings({ audioEnabled: !settings.audioEnabled })}
              aria-label={settings.audioEnabled ? t.settings.masterAudio : t.common.off}
              className="p-1.5 rounded-sm text-[#858A90] hover:text-[#F2F2F0] hover:bg-[#292D32] transition-colors cursor-pointer"
            >
              {settings.audioEnabled ? (
                <Volume2 className="w-3.5 h-3.5" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 text-[#858A90]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => openWindow('settings')}
              aria-label={t.desktop.settingsBtn}
              title={t.settings.title}
              className="p-1.5 rounded-sm text-[#858A90] hover:text-[#F2F2F0] hover:bg-[#292D32] transition-colors cursor-pointer"
            >
              <Settings className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="relative border-l border-[#383D42] pl-1.5">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                soundEngine.playClick();
                setLauncherOpen(false);
                setNetworkOpen(false);
                setClockOpen((v) => !v);
              }}
              aria-label={t.desktop.clockPopoverTitle}
              className="font-mono text-[11px] text-[#B4B7BA] hover:text-[#F2F2F0] px-2 py-1 rounded-sm hover:bg-[#292D32] tabular-nums cursor-pointer"
            >
              {clockTime}
            </button>

            {clockOpen && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="absolute bottom-12 right-0 w-72 bg-[#191B1E]/97 backdrop-blur-md border border-[#383D42] rounded-md shadow-2xl p-4 space-y-3 z-50"
              >
                <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-[#858A90]">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.desktop.clockPopoverTitle}</span>
                  </span>
                  <Calendar className="w-3.5 h-3.5 text-[#E9EAEC]" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono text-2xl font-bold text-[#F2F2F0] tabular-nums">
                    {clockTime}
                  </p>
                  <p className="text-xs text-[#B4B7BA] capitalize">{clockDate}</p>
                </div>

                {/* Mini Calendar */}
                <div className="pt-2 border-t border-[#383D42] space-y-1.5">
                  <p className="text-[11px] font-semibold text-[#F2F2F0] capitalize">
                    {calendarDays.monthLabel}
                  </p>
                  <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-mono text-[#858A90]">
                    {(lang === 'en'
                      ? ['S', 'M', 'T', 'W', 'T', 'F', 'S']
                      : ['D', 'S', 'T', 'Q', 'Q', 'S', 'S']
                    ).map((d, idx) => (
                      <span key={idx}>{d}</span>
                    ))}
                  </div>
                  <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-mono tabular-nums">
                    {calendarDays.cells.map((day, idx) =>
                      day === null ? (
                        <span key={`empty-${idx}`} />
                      ) : (
                        <span
                          key={day}
                          className={`py-0.5 rounded-sm ${
                            day === calendarDays.today
                              ? 'bg-[#E9EAEC] text-[#17191C] font-bold'
                              : 'text-[#B4B7BA]'
                          }`}
                        >
                          {day}
                        </span>
                      )
                    )}
                  </div>
                </div>

                <p className="pt-2 border-t border-[#383D42] text-[11px] text-[#858A90]">
                  {t.desktop.clockNightNote}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Start / Launcher Menu — Searchable Two-Column Mesa OS Drawer */}
        {launcherOpen && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute bottom-13 left-3 w-[480px] max-w-[calc(100vw-24px)] bg-[#191B1E]/97 backdrop-blur-md border border-[#383D42] rounded-md shadow-2xl overflow-hidden z-50 flex flex-col"
          >
            {/* Search bar */}
            <div className="px-3.5 py-2.5 border-b border-[#383D42] bg-[#111214] flex items-center gap-2">
              <Search className="w-3.5 h-3.5 text-[#858A90] shrink-0" aria-hidden="true" />
              <input
                type="text"
                value={launcherQuery}
                onChange={(e) => setLauncherQuery(e.target.value)}
                placeholder={
                  lang === 'en'
                    ? 'Search apps, files, or settings...'
                    : 'Buscar aplicativos, arquivos ou ajustes...'
                }
                autoFocus
                className="flex-1 bg-transparent text-xs text-[#F2F2F0] placeholder:text-[#858A90] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-12">
              {/* Left Column: Apps / Search Results */}
              <div className="col-span-7 border-r border-[#383D42] py-2">
                {filteredLauncherApps !== null ? (
                  <div className="py-1 max-h-72 overflow-y-auto space-y-2">
                    <p className="px-3.5 text-[10px] font-mono uppercase tracking-[0.14em] text-[#858A90]">
                      {lang === 'en' ? 'Matching Apps' : 'Aplicativos'}
                    </p>
                    {filteredLauncherApps.length === 0 ? (
                      <p className="px-3.5 py-1 text-xs text-[#858A90]">
                        {lang === 'en' ? 'No apps matched.' : 'Nenhum aplicativo encontrado.'}
                      </p>
                    ) : (
                      filteredLauncherApps.map((winId) => (
                        <button
                          key={winId}
                          type="button"
                          onClick={() => {
                            onToggleDeskPeek?.(false);
                            openWindow(winId);
                            setLauncherOpen(false);
                          }}
                          className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-[#F2F2F0] hover:bg-[#292D32] cursor-pointer text-left"
                        >
                          <AppIcon id={winId} size="xs" />
                          <span className="truncate">{resolveTitle(winId)}</span>
                        </button>
                      ))
                    )}

                    {filteredLauncherFiles.length > 0 && (
                      <>
                        <p className="px-3.5 pt-2 text-[10px] font-mono uppercase tracking-[0.14em] text-[#858A90] border-t border-[#383D42]">
                          {lang === 'en' ? 'Local Files' : 'Arquivos Locais'}
                        </p>
                        {filteredLauncherFiles.map((file) => (
                          <button
                            key={file.id}
                            type="button"
                            onClick={() => {
                              onToggleDeskPeek?.(false);
                              openWindow('files');
                              setLauncherOpen(false);
                            }}
                            className="w-full flex items-center gap-2.5 px-3.5 py-1.5 text-xs text-[#B4B7BA] hover:bg-[#292D32] hover:text-[#F2F2F0] cursor-pointer text-left"
                          >
                            <FileText className="w-3.5 h-3.5 text-[#E9EAEC] shrink-0" aria-hidden="true" />
                            <span className="truncate font-mono text-[11px]">{file.filename}</span>
                          </button>
                        ))}
                      </>
                    )}
                  </div>
                ) : (
                  <>
                    <p className="px-3.5 py-1.5 text-[10px] font-mono uppercase tracking-[0.14em] text-[#858A90] border-b border-[#383D42]">
                      {launcherSectionLabel}
                    </p>
                    <div className="py-1 max-h-64 overflow-y-auto">
                      {desktopIcons.map((winId) => (
                        <button
                          key={winId}
                          type="button"
                          onClick={() => {
                            onToggleDeskPeek?.(false);
                            openWindow(winId);
                            setLauncherOpen(false);
                          }}
                          className="w-full flex items-center justify-between px-3.5 py-2 text-xs text-[#F2F2F0] hover:bg-[#292D32] cursor-pointer"
                        >
                          <span className="flex items-center gap-2.5 min-w-0">
                            <AppIcon id={winId} size="xs" />
                            <span className="truncate">{resolveTitle(winId)}</span>
                          </span>
                        </button>
                      ))}
                    </div>

                    {launcherExtraApps.length > 0 && launcherSecondaryLabel && (
                      <>
                        <p className="px-3.5 pt-2 pb-1 text-[10px] font-mono uppercase tracking-[0.14em] text-[#858A90] border-t border-[#383D42]">
                          {launcherSecondaryLabel}
                        </p>
                        <div className="py-1">
                          {launcherExtraApps.map((winId) => (
                            <button
                              key={winId}
                              type="button"
                              onClick={() => {
                                onToggleDeskPeek?.(false);
                                openWindow(winId);
                                setLauncherOpen(false);
                              }}
                              className="w-full flex items-center justify-between px-3.5 py-1.5 text-xs text-[#B4B7BA] hover:bg-[#292D32] hover:text-[#F2F2F0] cursor-pointer"
                            >
                              <span className="flex items-center gap-2.5 min-w-0">
                                <AppIcon id={winId} size="xs" />
                                <span className="truncate">{resolveTitle(winId)}</span>
                              </span>
                            </button>
                          ))}
                        </div>
                      </>
                    )}
                  </>
                )}
              </div>

              {/* Right Column: Investigator Identity & Desk Actions */}
              <div className="col-span-5 bg-[#222529] p-3 flex flex-col justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    openProfileModal('edit');
                    setLauncherOpen(false);
                  }}
                  className="w-full text-left p-2.5 rounded-sm bg-[#111214] border border-[#383D42] hover:border-[#858A90] transition-colors cursor-pointer flex items-center gap-2.5"
                >
                  <PixelPortrait
                    characterId={portraitCharId}
                    name={playerProfile.displayName}
                    imageUrl={playerAvatarDataUrl}
                    size={34}
                    rounded="md"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#F2F2F0] truncate">
                      {playerProfile.displayName}
                    </p>
                    <p className="text-[10px] font-mono text-[#858A90] truncate">
                      {playerProfile.handle}
                    </p>
                  </div>
                </button>

                <div className="space-y-1 text-xs">
                  {onToggleDeskPeek && (
                    <button
                      type="button"
                      onClick={() => {
                        onToggleDeskPeek(!deskPeekOpen);
                        setLauncherOpen(false);
                      }}
                      className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-sm text-[#B4B7BA] hover:bg-[#292D32] hover:text-[#F2F2F0] cursor-pointer text-left"
                    >
                      <LampDesk className="w-3.5 h-3.5 text-[#E9EAEC]" aria-hidden="true" />
                      <span>{lang === 'en' ? 'Desk View' : 'Olhar Mesa'}</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      openWindow('settings');
                      setLauncherOpen(false);
                    }}
                    className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-sm text-[#B4B7BA] hover:bg-[#292D32] hover:text-[#F2F2F0] cursor-pointer text-left"
                  >
                    <AppIcon id="settings" size="xs" />
                    <span>{t.windowNames.settings}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setPersonalizeModalOpen(true);
                      setLauncherOpen(false);
                    }}
                    className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-sm text-[#B4B7BA] hover:bg-[#292D32] hover:text-[#F2F2F0] cursor-pointer text-left"
                  >
                    <AppIcon id="personalize" size="xs" />
                    <span>{t.personalize.title}</span>
                  </button>

                  {mode === 'free-roam' && (
                    <button
                      type="button"
                      onClick={() => {
                        setLauncherOpen(false);
                        setScreen('HUB');
                      }}
                      className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-sm text-[#B4B7BA] hover:bg-[#292D32] hover:text-[#F2F2F0] cursor-pointer text-left"
                    >
                      <FolderOpen className="w-3.5 h-3.5 text-[#E9EAEC]" aria-hidden="true" />
                      <span>{t.hub.title}</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setSettingsModalOpen(true);
                      setLauncherOpen(false);
                    }}
                    className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-sm text-[#858A90] hover:bg-[#292D32] hover:text-[#F2F2F0] cursor-pointer text-left"
                  >
                    <Settings className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{lang === 'en' ? 'Game Options' : 'Opções do Jogo'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </footer>

      {/* Persistent Smartphone Overlay */}
      <PhoneDevice caseDef={caseDef ?? undefined} />

      {/* Screen-Specific Contextual Modals */}
      {overlays}
    </div>
  );
}
