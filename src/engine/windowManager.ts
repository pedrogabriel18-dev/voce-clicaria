import type { WindowGeometry } from '../store/useGameStore';

export interface ViewportBounds {
  width: number;
  height: number;
  dockHeight?: number;
  topPadding?: number;
  sidePadding?: number;
}

export const MIN_WINDOW_WIDTH = 340;
export const MIN_WINDOW_HEIGHT = 240;

export function clampWindowPosition(
  x: number,
  y: number,
  w: number,
  h: number,
  bounds: ViewportBounds
): { x: number; y: number } {
  const dockH = bounds.dockHeight ?? 68;
  const topPad = bounds.topPadding ?? 8;
  const minVisibleX = 120;
  const maxX = Math.max(8, bounds.width - minVisibleX);
  const minX = Math.min(-w + minVisibleX, 8);
  const maxY = Math.max(topPad, bounds.height - dockH - 44);

  return {
    x: Math.round(Math.max(minX, Math.min(maxX, x))),
    y: Math.round(Math.max(topPad, Math.min(maxY, y))),
  };
}

export function clampWindowGeometry(
  geo: WindowGeometry,
  bounds: ViewportBounds,
  minW = MIN_WINDOW_WIDTH,
  minH = MIN_WINDOW_HEIGHT
): WindowGeometry {
  const dockH = bounds.dockHeight ?? 68;
  const maxW = Math.max(minW, bounds.width - 16);
  const maxH = Math.max(minH, bounds.height - dockH - 16);

  const w = Math.round(Math.max(minW, Math.min(maxW, geo.w)));
  const h = Math.round(Math.max(minH, Math.min(maxH, geo.h)));
  const pos = clampWindowPosition(geo.x, geo.y, w, h, bounds);

  return { x: pos.x, y: pos.y, w, h };
}

export type ResizeDirection = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw';

export function computeResizedGeometry(
  origin: WindowGeometry,
  dir: ResizeDirection,
  dx: number,
  dy: number,
  bounds: ViewportBounds,
  minW = MIN_WINDOW_WIDTH,
  minH = MIN_WINDOW_HEIGHT
): WindowGeometry {
  let { x, y, w, h } = origin;
  const maxRight = Math.max(minW, bounds.width - 8);
  const maxBottom = Math.max(minH, bounds.height - (bounds.dockHeight ?? 68) - 8);

  if (dir.includes('e')) {
    w = Math.max(minW, Math.min(maxRight - x, origin.w + dx));
  }
  if (dir.includes('s')) {
    h = Math.max(minH, Math.min(maxBottom - y, origin.h + dy));
  }
  if (dir.includes('w')) {
    const nextW = Math.max(minW, origin.w - dx);
    const shiftedX = origin.x + (origin.w - nextW);
    if (shiftedX >= 8) {
      x = shiftedX;
      w = nextW;
    } else {
      x = 8;
      w = Math.max(minW, origin.x + origin.w - 8);
    }
  }
  if (dir.includes('n')) {
    const nextH = Math.max(minH, origin.h - dy);
    const shiftedY = origin.y + (origin.h - nextH);
    if (shiftedY >= 8) {
      y = shiftedY;
      h = nextH;
    } else {
      y = 8;
      h = Math.max(minH, origin.y + origin.h - 8);
    }
  }

  return clampWindowGeometry({ x, y, w, h }, bounds, minW, minH);
}

export type WindowSnapTarget =
  | 'left'
  | 'right'
  | 'top-left'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-right'
  | 'center';

export function computeSnappedGeometry(
  target: WindowSnapTarget,
  bounds: ViewportBounds & { desktopLeft?: number },
  preferredSize?: { w: number; h: number }
): WindowGeometry {
  const dockH = bounds.dockHeight ?? 8;
  const topPad = bounds.topPadding ?? 8;
  const sidePad = bounds.sidePadding ?? 10;
  const desktopLeft = bounds.desktopLeft ?? 8;
  const usableW = Math.max(MIN_WINDOW_WIDTH, bounds.width - desktopLeft - sidePad);
  const usableH = Math.max(MIN_WINDOW_HEIGHT, bounds.height - dockH - topPad - 4);
  const halfW = Math.max(MIN_WINDOW_WIDTH, Math.floor((usableW - 8) / 2));
  const halfH = Math.max(MIN_WINDOW_HEIGHT, Math.floor((usableH - 8) / 2));

  let raw: WindowGeometry;
  switch (target) {
    case 'left':
      raw = { x: desktopLeft, y: topPad, w: halfW, h: usableH };
      break;
    case 'right':
      raw = { x: desktopLeft + usableW - halfW, y: topPad, w: halfW, h: usableH };
      break;
    case 'top-left':
      raw = { x: desktopLeft, y: topPad, w: halfW, h: halfH };
      break;
    case 'top-right':
      raw = { x: desktopLeft + usableW - halfW, y: topPad, w: halfW, h: halfH };
      break;
    case 'bottom-left':
      raw = { x: desktopLeft, y: topPad + usableH - halfH, w: halfW, h: halfH };
      break;
    case 'bottom-right':
      raw = { x: desktopLeft + usableW - halfW, y: topPad + usableH - halfH, w: halfW, h: halfH };
      break;
    case 'center': {
      const w = Math.min(usableW, preferredSize?.w ?? Math.round(usableW * 0.72));
      const h = Math.min(usableH, preferredSize?.h ?? Math.round(usableH * 0.84));
      raw = {
        x: Math.round(desktopLeft + (usableW - w) / 2),
        y: Math.round(topPad + (usableH - h) / 2),
        w,
        h,
      };
      break;
    }
  }

  return clampWindowGeometry(raw, {
    width: bounds.width,
    height: bounds.height,
    dockHeight: dockH,
    topPadding: topPad,
    sidePadding: sidePad,
  });
}

