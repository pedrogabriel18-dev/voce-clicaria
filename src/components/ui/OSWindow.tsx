import {
  AlignHorizontalJustifyCenter,
  Maximize2,
  Minimize2,
  Minus,
  PanelLeft,
  PanelRight,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useRef, type ReactNode } from 'react';
import { soundEngine } from '../../audio/soundEngine';
import {
  clampWindowPosition,
  computeResizedGeometry,
  type ResizeDirection,
  type WindowSnapTarget,
} from '../../engine/windowManager';
import { useTranslation } from '../../i18n';
import { useGameStore, type WindowGeometry } from '../../store/useGameStore';
import type { WindowId } from '../../types/game';

interface OSWindowProps {
  winId: WindowId;
  title: string;
  subtitle?: string;
  icon: ReactNode;
  geometry: WindowGeometry;
  zIndex: number;
  isActive: boolean;
  isMaximized: boolean;
  onFocus: () => void;
  onMinimize: () => void;
  onToggleMaximize: () => void;
  onClose: () => void;
  onMove: (x: number, y: number) => void;
  onResize?: (geometry: WindowGeometry) => void;
  onSnap?: (side: WindowSnapTarget) => void;
  children: ReactNode;
}

const WINDOW_ACCENTS: Partial<Record<WindowId, string>> = {
  messages: '#E9EAEC',
  browser: '#E9EAEC',
  videos: '#E9EAEC',
  records: '#E9EAEC',
  dossier: '#E9EAEC',
  notebook: '#E9EAEC',
  notes: '#E9EAEC',
  files: '#E9EAEC',
  tools: '#E9EAEC',
  evidence: '#E9EAEC',
  social: '#E9EAEC',
  pulse: '#E9EAEC',
  relance: '#E9EAEC',
  email: '#E9EAEC',
  creator: '#E9EAEC',
  settings: '#E9EAEC',
};

const getContainerBounds = (node: HTMLElement | null) => {
  const parent = node?.parentElement;
  if (parent) {
    const rect = parent.getBoundingClientRect();
    if (rect.width > 120 && rect.height > 120) {
      return {
        width: rect.width,
        height: rect.height,
        dockHeight: 8,
        topPadding: 8,
      };
    }
  }
  return {
    width: typeof window !== 'undefined' ? window.innerWidth : 1440,
    height: typeof window !== 'undefined' ? Math.max(460, window.innerHeight - 92) : 808,
    dockHeight: 8,
    topPadding: 8,
  };
};

export function OSWindow({
  winId,
  title,
  subtitle,
  icon,
  geometry,
  zIndex,
  isActive,
  isMaximized,
  onFocus,
  onMinimize,
  onToggleMaximize,
  onClose,
  onMove,
  onResize,
  onSnap,
  children,
}: OSWindowProps) {
  const osTheme = useGameStore((s) => s.settings.desktop.osTheme);
  const reducedMotion = useGameStore((s) => s.settings.reducedMotion);
  const { lang, t } = useTranslation();

  const sectionRef = useRef<HTMLElement | null>(null);
  const rafRef = useRef<number>(0);

  const dragStateRef = useRef<{
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    lastDx: number;
    lastDy: number;
  } | null>(null);

  const resizeStateRef = useRef<{
    dir: ResizeDirection;
    startX: number;
    startY: number;
    origin: WindowGeometry;
    preview: WindowGeometry;
  } | null>(null);

  useEffect(() => {
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleHeaderPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    if (isMaximized) return;
    onFocus();
    dragStateRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      originX: geometry.x,
      originY: geometry.y,
      lastDx: 0,
      lastDy: 0,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleHeaderPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    const node = sectionRef.current;
    if (!drag || !node) return;

    const bounds = getContainerBounds(node);
    const rawX = drag.originX + (e.clientX - drag.startX);
    const rawY = drag.originY + (e.clientY - drag.startY);
    const clamped = clampWindowPosition(rawX, rawY, geometry.w, geometry.h, bounds);
    drag.lastDx = clamped.x - drag.originX;
    drag.lastDy = clamped.y - drag.originY;

    if (!rafRef.current) {
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = 0;
        const activeDrag = dragStateRef.current;
        if (sectionRef.current && activeDrag) {
          sectionRef.current.style.transform = `translate3d(${activeDrag.lastDx}px, ${activeDrag.lastDy}px, 0)`;
        }
      });
    }
  };

  const finishHeaderDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag) return;
    dragStateRef.current = null;
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    if (sectionRef.current) {
      sectionRef.current.style.transform = '';
    }
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (drag.lastDx !== 0 || drag.lastDy !== 0) {
      onMove(drag.originX + drag.lastDx, drag.originY + drag.lastDy);
    }
  };

  const handleResizePointerDown = (
    dir: ResizeDirection,
    e: React.PointerEvent<HTMLDivElement>
  ) => {
    if (isMaximized || !onResize) return;
    e.stopPropagation();
    onFocus();
    resizeStateRef.current = {
      dir,
      startX: e.clientX,
      startY: e.clientY,
      origin: { ...geometry },
      preview: { ...geometry },
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleResizePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = resizeStateRef.current;
    if (!st || !onResize) return;

    const bounds = getContainerBounds(sectionRef.current);
    const dx = e.clientX - st.startX;
    const dy = e.clientY - st.startY;
    st.preview = computeResizedGeometry(st.origin, st.dir, dx, dy, bounds);

    if (!rafRef.current) {
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = 0;
        const active = resizeStateRef.current;
        const node = sectionRef.current;
        if (node && active) {
          node.style.left = `${active.preview.x}px`;
          node.style.top = `${active.preview.y}px`;
          node.style.width = `${active.preview.w}px`;
          node.style.height = `${active.preview.h}px`;
        }
      });
    }
  };

  const finishResize = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = resizeStateRef.current;
    if (!st) return;
    resizeStateRef.current = null;
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (onResize) {
      onResize(st.preview);
    }
  };

  const style: React.CSSProperties = isMaximized
    ? {
        left: 6,
        top: 6,
        width: 'calc(100% - 12px)',
        height: 'calc(100% - 12px)',
        zIndex,
      }
    : {
        left: geometry.x,
        top: geometry.y,
        width: geometry.w,
        height: geometry.h,
        zIndex,
      };

  const windowShellClass =
    osTheme === 'soft'
      ? isActive
        ? 'bg-[#222529]/98 border-[#4A5058] os-window-chrome'
        : 'bg-[#191B1E]/95 border-[#383D42] shadow-xl'
      : isActive
        ? 'bg-[#191B1E]/98 border-[#4A5058] os-window-chrome'
        : 'bg-[#111214]/95 border-[#383D42] shadow-xl';

  const headerClass =
    osTheme === 'soft'
      ? isActive
        ? 'bg-[#292D32] border-[#383D42]'
        : 'bg-[#222529] border-[#383D42]'
      : isActive
        ? 'bg-[#222529] border-[#383D42]'
        : 'bg-[#191B1E] border-[#383D42]';

  const winAccent = WINDOW_ACCENTS[winId] ?? '#E9EAEC';
  const resizeHandleBase = 'absolute z-20 select-none touch-none';

  return (
    <motion.section
      ref={sectionRef}
      style={{
        ...style,
        borderTopColor: isActive ? winAccent : undefined,
      }}
      initial={reducedMotion ? false : { opacity: 0, scale: 0.985, y: 6 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={reducedMotion ? undefined : { opacity: 0, scale: 0.985, y: 4 }}
      transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
      onPointerDown={() => {
        if (!isActive) onFocus();
      }}
      aria-label={title}
      className={`absolute flex flex-col rounded-md border overflow-hidden ${windowShellClass}`}
    >
      {/* Window Titlebar */}
      <div
        onPointerDown={handleHeaderPointerDown}
        onPointerMove={handleHeaderPointerMove}
        onPointerUp={finishHeaderDrag}
        onPointerCancel={finishHeaderDrag}
        onDoubleClick={onToggleMaximize}
        className={`h-9 shrink-0 px-3 flex items-center justify-between gap-2 border-b select-none touch-none ${
          isMaximized ? 'cursor-default' : 'cursor-grab active:cursor-grabbing'
        } ${headerClass}`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span
            className="w-1 h-4 rounded-full shrink-0 transition-colors"
            style={{
              backgroundColor: isActive ? winAccent : 'rgba(133,138,144,0.35)',
            }}
            aria-hidden="true"
          />
          <span className="shrink-0 flex items-center">{icon}</span>
          <div className="min-w-0 flex items-baseline gap-2">
            <h2 className="font-display text-[12.5px] font-semibold tracking-tight text-[#F2F2F0] truncate">
              {title}
            </h2>
            {subtitle && (
              <span className="hidden sm:inline text-[10.5px] font-mono text-[#858A90] truncate">
                {subtitle}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-0.5 shrink-0">
          {onSnap && (
            <div className="hidden md:flex items-center gap-0.5 mr-1.5 pr-1.5 border-r border-[#383D42]">
              <button
                type="button"
                onClick={() => onSnap('left')}
                aria-label={lang === 'en' ? 'Snap window left' : 'Ajustar janela à esquerda'}
                title={t.desktop.snapLeft}
                className="p-1 rounded-sm text-[#858A90] hover:text-[#F2F2F0] hover:bg-[#292D32] transition-colors cursor-pointer"
              >
                <PanelLeft className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onSnap('center')}
                aria-label={lang === 'en' ? 'Center window' : 'Centralizar janela'}
                title={lang === 'en' ? 'Center window' : 'Centralizar'}
                className="p-1 rounded-sm text-[#858A90] hover:text-[#F2F2F0] hover:bg-[#292D32] transition-colors cursor-pointer"
              >
                <AlignHorizontalJustifyCenter className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onSnap('right')}
                aria-label={lang === 'en' ? 'Snap window right' : 'Ajustar janela à direita'}
                title={t.desktop.snapRight}
                className="p-1 rounded-sm text-[#858A90] hover:text-[#F2F2F0] hover:bg-[#292D32] transition-colors cursor-pointer"
              >
                <PanelRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onMinimize}
            aria-label={t.desktop.minimize}
            title={t.desktop.minimize}
            className="p-1.5 rounded-sm text-[#B4B7BA] hover:text-[#F2F2F0] hover:bg-[#292D32] transition-colors cursor-pointer"
          >
            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onToggleMaximize}
            aria-label={isMaximized ? t.desktop.restore : t.desktop.maximize}
            title={isMaximized ? t.desktop.restore : t.desktop.maximize}
            className="p-1.5 rounded-sm text-[#B4B7BA] hover:text-[#F2F2F0] hover:bg-[#292D32] transition-colors cursor-pointer"
          >
            {isMaximized ? (
              <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.desktop.closeWindow}
            title={t.desktop.closeWindow}
            className="p-1.5 rounded-sm text-[#B4B7BA] hover:text-white hover:bg-[#E05252] transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Window Body */}
      <div className="flex-1 min-h-0 flex flex-col overflow-hidden">{children}</div>

      {/* Interactive Edge & Corner Resize Handles */}
      {!isMaximized && onResize && (
        <>
          <div
            onPointerDown={(e) => handleResizePointerDown('n', e)}
            onPointerMove={handleResizePointerMove}
            onPointerUp={finishResize}
            onPointerCancel={finishResize}
            className={`${resizeHandleBase} top-0 left-2 right-2 h-1.5 cursor-ns-resize`}
          />
          <div
            onPointerDown={(e) => handleResizePointerDown('s', e)}
            onPointerMove={handleResizePointerMove}
            onPointerUp={finishResize}
            onPointerCancel={finishResize}
            className={`${resizeHandleBase} bottom-0 left-2 right-2 h-1.5 cursor-ns-resize`}
          />
          <div
            onPointerDown={(e) => handleResizePointerDown('w', e)}
            onPointerMove={handleResizePointerMove}
            onPointerUp={finishResize}
            onPointerCancel={finishResize}
            className={`${resizeHandleBase} left-0 top-2 bottom-2 w-1.5 cursor-ew-resize`}
          />
          <div
            onPointerDown={(e) => handleResizePointerDown('e', e)}
            onPointerMove={handleResizePointerMove}
            onPointerUp={finishResize}
            onPointerCancel={finishResize}
            className={`${resizeHandleBase} right-0 top-2 bottom-2 w-1.5 cursor-ew-resize`}
          />
          <div
            onPointerDown={(e) => handleResizePointerDown('nw', e)}
            onPointerMove={handleResizePointerMove}
            onPointerUp={finishResize}
            onPointerCancel={finishResize}
            className={`${resizeHandleBase} top-0 left-0 w-3 h-3 cursor-nwse-resize`}
          />
          <div
            onPointerDown={(e) => handleResizePointerDown('ne', e)}
            onPointerMove={handleResizePointerMove}
            onPointerUp={finishResize}
            onPointerCancel={finishResize}
            className={`${resizeHandleBase} top-0 right-0 w-3 h-3 cursor-nesw-resize`}
          />
          <div
            onPointerDown={(e) => handleResizePointerDown('sw', e)}
            onPointerMove={handleResizePointerMove}
            onPointerUp={finishResize}
            onPointerCancel={finishResize}
            className={`${resizeHandleBase} bottom-0 left-0 w-3 h-3 cursor-nesw-resize`}
          />
          <div
            onPointerDown={(e) => handleResizePointerDown('se', e)}
            onPointerMove={handleResizePointerMove}
            onPointerUp={finishResize}
            onPointerCancel={finishResize}
            className={`${resizeHandleBase} bottom-0 right-0 w-3.5 h-3.5 cursor-nwse-resize`}
          >
            <svg viewBox="0 0 12 12" className="w-full h-full opacity-45" aria-hidden="true">
              <line x1="4" y1="11" x2="11" y2="4" stroke="#94A3B8" strokeWidth="1.2" />
              <line x1="8" y1="11" x2="11" y2="8" stroke="#94A3B8" strokeWidth="1.2" />
            </svg>
          </div>
        </>
      )}
    </motion.section>
  );
}
