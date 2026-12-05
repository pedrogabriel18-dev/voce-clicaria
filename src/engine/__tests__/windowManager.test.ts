import { describe, expect, it } from 'vitest';
import {
  clampWindowGeometry,
  clampWindowPosition,
  computeResizedGeometry,
  computeSnappedGeometry,
  MIN_WINDOW_HEIGHT,
  MIN_WINDOW_WIDTH,
} from '../windowManager';

describe('windowManager geometry helpers', () => {
  const desktopBounds = { width: 1440, height: 900, dockHeight: 68 };

  it('clamps out-of-bounds window positions safely within visible titlebar area', () => {
    const high = clampWindowPosition(200, -120, 600, 400, desktopBounds);
    expect(high.y).toBe(8);

    const low = clampWindowPosition(200, 1200, 600, 400, desktopBounds);
    expect(low.y).toBe(900 - 68 - 44);

    const farRight = clampWindowPosition(1800, 100, 600, 400, desktopBounds);
    expect(farRight.x).toBe(1440 - 120);
  });

  it('enforces minimum and viewport-maximum dimensions on clampWindowGeometry', () => {
    const tiny = clampWindowGeometry({ x: 40, y: 40, w: 100, h: 90 }, desktopBounds);
    expect(tiny.w).toBe(MIN_WINDOW_WIDTH);
    expect(tiny.h).toBe(MIN_WINDOW_HEIGHT);

    const oversized = clampWindowGeometry({ x: 10, y: 10, w: 2400, h: 1600 }, desktopBounds);
    expect(oversized.w).toBe(1440 - 16);
    expect(oversized.h).toBe(900 - 68 - 16);
  });

  it('resizes smoothly from west and north edges without shifting opposite border', () => {
    const origin = { x: 300, y: 120, w: 600, h: 420 };
    const grownWest = computeResizedGeometry(origin, 'nw', -60, -40, desktopBounds);
    expect(grownWest.x).toBe(240);
    expect(grownWest.w).toBe(660);
    expect(grownWest.y).toBe(80);
    expect(grownWest.h).toBe(460);

    const shrunkPastMin = computeResizedGeometry(origin, 'nw', 500, 500, desktopBounds);
    expect(shrunkPastMin.w).toBe(MIN_WINDOW_WIDTH);
    expect(shrunkPastMin.h).toBe(MIN_WINDOW_HEIGHT);
  });

  it('computes clean half, quadrant, and centered snap geometries', () => {
    const left = computeSnappedGeometry('left', desktopBounds);
    const right = computeSnappedGeometry('right', desktopBounds);
    expect(left.x).toBe(8);
    expect(left.w).toBe(right.w);
    expect(right.x).toBeGreaterThan(left.x + left.w - 1);

    const topRight = computeSnappedGeometry('top-right', desktopBounds);
    const bottomRight = computeSnappedGeometry('bottom-right', desktopBounds);
    expect(bottomRight.y).toBeGreaterThan(topRight.y + topRight.h - 1);

    const center = computeSnappedGeometry('center', desktopBounds);
    expect(center.w).toBeGreaterThanOrEqual(MIN_WINDOW_WIDTH);
    expect(center.x).toBeGreaterThan(8);
  });
});
