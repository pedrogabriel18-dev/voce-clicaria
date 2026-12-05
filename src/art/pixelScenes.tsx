import { useEffect, useRef } from 'react';
import {
  drawPixelCharacterToRect,
  resolveCharacterSpec,
  type PixelCharacterSpec,
} from './pixelPortraits';
import type { VideoSceneVisual } from '../types/game';

/**
 * High-definition 16:9 antialiased 2D vector illustration renderer for TelaFio video streams
 * and thumbnails. Replaces legacy nearest-neighbor pixel art with contemporary digital studio scenes.
 */
const SCENE_W = 480;
const SCENE_H = 270;

export function drawPixelVideoScene(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  visual: VideoSceneVisual,
  accent: string,
  phase: number,
  isPlaying: boolean,
  hostSpec?: PixelCharacterSpec
) {
  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.scale(w / SCENE_W, h / SCENE_H);

  const t = phase;
  const blink = isPlaying && Math.floor(t * 1.4) % 7 === 0 && (t * 1.4) % 1 > 0.85;
  const talkOpen = isPlaying && Math.floor(t * 7) % 3 !== 0;

  // Base atmospheric gradient
  const baseGrad = ctx.createLinearGradient(0, 0, SCENE_W, SCENE_H);
  baseGrad.addColorStop(0, '#0B0F17');
  baseGrad.addColorStop(1, '#070A0F');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, SCENE_W, SCENE_H);

  if (visual === 'gaming_room') {
    const wallGrad = ctx.createLinearGradient(0, 0, 0, 195);
    wallGrad.addColorStop(0, '#101626');
    wallGrad.addColorStop(1, '#161C2E');
    ctx.fillStyle = wallGrad;
    ctx.fillRect(0, 0, SCENE_W, 195);

    ctx.fillStyle = '#18141E';
    ctx.fillRect(0, 195, SCENE_W, 75);

    // Framed poster
    ctx.fillStyle = '#1D253B';
    ctx.beginPath();
    ctx.roundRect(28, 28, 78, 92, 6);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = accent;
    ctx.globalAlpha = 0.25;
    ctx.beginPath();
    ctx.arc(67, 68, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.roundRect(45, 58, 44, 18, 4);
    ctx.fill();

    // Floating shelf with studio gear
    ctx.fillStyle = '#2B243A';
    ctx.beginPath();
    ctx.roundRect(352, 46, 102, 7, 3);
    ctx.fill();
    const cases = ['#EF4444', '#3B82F6', '#10B981', '#E8A23B'];
    cases.forEach((col, i) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.roundRect(362 + i * 21, 24 + (i % 2) * 3, 13, 22 - (i % 2) * 3, 2);
      ctx.fill();
    });

    // Desk + Ultrawide Monitor
    ctx.fillStyle = '#262033';
    ctx.beginPath();
    ctx.roundRect(84, 174, 300, 14, 4);
    ctx.fill();
    ctx.fillStyle = accent;
    ctx.globalAlpha = 0.45;
    ctx.fillRect(92, 174, 284, 2);
    ctx.globalAlpha = 1;

    ctx.fillStyle = '#1B2130';
    ctx.beginPath();
    ctx.roundRect(136, 48, 206, 114, 8);
    ctx.fill();
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#0B1220';
    ctx.beginPath();
    ctx.roundRect(144, 56, 190, 96, 4);
    ctx.fill();

    // Animated game waveform/platform inside monitor
    ctx.fillStyle = '#14532D';
    ctx.fillRect(144, 134, 190, 18);
    const heroX = 166 + ((t * 48) % 116);
    const jumpY = isPlaying ? Math.abs(Math.sin(t * 4.8)) * 22 : 0;
    ctx.fillStyle = '#F43F5E';
    ctx.beginPath();
    ctx.roundRect(heroX, 118 - jumpY, 14, 16, 4);
    ctx.fill();
    ctx.fillStyle = '#38BDF8';
    ctx.beginPath();
    ctx.roundRect(192, 96, 42, 6, 3);
    ctx.fill();

    // Stand
    ctx.fillStyle = '#334155';
    ctx.fillRect(224, 162, 30, 12);

    if (hostSpec) {
      ctx.fillStyle = '#0E1420';
      ctx.beginPath();
      ctx.roundRect(354, 146, 98, 98, 10);
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2;
      ctx.stroke();
      drawPixelCharacterToRect(ctx, hostSpec, 361, 153, 84, { blink, talkOpen });
    }
  } else if (visual === 'city_vlog') {
    const sky = ctx.createLinearGradient(0, 0, 0, 178);
    sky.addColorStop(0, '#0C1322');
    sky.addColorStop(1, '#151E32');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, SCENE_W, 178);

    ctx.fillStyle = '#161A24';
    ctx.fillRect(0, 178, SCENE_W, 92);

    const buildings = [
      { x: 18, y: 42, w: 68, h: 136 },
      { x: 96, y: 24, w: 80, h: 154 },
      { x: 190, y: 54, w: 64, h: 124 },
      { x: 268, y: 32, w: 86, h: 146 },
      { x: 370, y: 58, w: 90, h: 120 },
    ];
    for (const b of buildings) {
      ctx.fillStyle = '#131A2C';
      ctx.beginPath();
      ctx.roundRect(b.x, b.y, b.w, b.h, [4, 4, 0, 0]);
      ctx.fill();
      for (let wy = b.y + 12; wy < 168; wy += 16) {
        for (let wx = b.x + 10; wx < b.x + b.w - 12; wx += 14) {
          if ((wx + wy) % 3 !== 0) {
            ctx.fillStyle = 'rgba(253, 230, 138, 0.55)';
            ctx.beginPath();
            ctx.roundRect(wx, wy, 6, 8, 1.5);
            ctx.fill();
          }
        }
      }
    }

    // Warm streetlamp cone
    const cone = ctx.createRadialGradient(70, 74, 4, 70, 148, 86);
    cone.addColorStop(0, 'rgba(232, 162, 59, 0.24)');
    cone.addColorStop(1, 'rgba(232, 162, 59, 0)');
    ctx.fillStyle = cone;
    ctx.fillRect(10, 68, 130, 160);
    ctx.fillStyle = '#334155';
    ctx.fillRect(67, 74, 5, 114);
    ctx.fillStyle = '#E8A23B';
    ctx.beginPath();
    ctx.roundRect(58, 68, 23, 6, 3);
    ctx.fill();

    // Moving night traffic streak
    const carX = ((t * 78) % 540) - 55;
    ctx.fillStyle = '#3B82F6';
    ctx.beginPath();
    ctx.roundRect(carX, 174, 44, 15, 5);
    ctx.fill();
    ctx.fillStyle = '#FEF08A';
    ctx.beginPath();
    ctx.arc(carX + 41, 181, 3, 0, Math.PI * 2);
    ctx.fill();

    // Rain streaks
    ctx.strokeStyle = 'rgba(186, 230, 253, 0.28)';
    ctx.lineWidth = 1.2;
    ctx.lineCap = 'round';
    for (let i = 0; i < 24; i++) {
      const rx = (i * 37 + t * 44) % SCENE_W;
      const ry = (i * 41 + t * 110) % 210;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 3, ry + 11);
      ctx.stroke();
    }

    if (hostSpec) {
      const bob = isPlaying ? Math.sin(t * 5) * 2.5 : 0;
      ctx.fillStyle = '#0F1522';
      ctx.beginPath();
      ctx.roundRect(334, 126 + bob, 112, 112, 12);
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2.2;
      ctx.stroke();
      drawPixelCharacterToRect(ctx, hostSpec, 342, 134 + bob, 96, { blink, talkOpen });
    }
  } else if (visual === 'comedy_desk') {
    ctx.fillStyle = '#1B1622';
    ctx.fillRect(0, 0, SCENE_W, 195);
    ctx.fillStyle = '#261E29';
    ctx.fillRect(0, 195, SCENE_W, 75);

    // Wall studio frame
    ctx.fillStyle = '#2D243C';
    ctx.beginPath();
    ctx.roundRect(30, 28, 138, 96, 8);
    ctx.fill();
    ctx.fillStyle = '#FBBF24';
    ctx.beginPath();
    ctx.roundRect(44, 44, 34, 28, 5);
    ctx.fill();
    ctx.fillStyle = '#F472B6';
    ctx.beginPath();
    ctx.roundRect(88, 46, 62, 10, 4);
    ctx.fill();
    ctx.fillStyle = '#38BDF8';
    ctx.beginPath();
    ctx.roundRect(88, 64, 48, 10, 4);
    ctx.fill();

    // Floating note card
    const floatY = isPlaying ? Math.sin(t * 3.5) * 3 : 0;
    ctx.fillStyle = '#FEF08A';
    ctx.beginPath();
    ctx.roundRect(322, 34 + floatY, 124, 54, 6);
    ctx.fill();
    ctx.fillStyle = '#78350F';
    ctx.beginPath();
    ctx.roundRect(336, 48 + floatY, 96, 6, 3);
    ctx.roundRect(336, 62 + floatY, 68, 6, 3);
    ctx.fill();

    // Studio monitor + mug
    ctx.fillStyle = '#1E293B';
    ctx.beginPath();
    ctx.roundRect(184, 78, 122, 74, 7);
    ctx.fill();
    ctx.fillStyle = '#0F172A';
    ctx.beginPath();
    ctx.roundRect(192, 86, 106, 56, 4);
    ctx.fill();
    const divShift = isPlaying ? Math.sin(t * 6) * 18 : 0;
    ctx.fillStyle = '#F43F5E';
    ctx.beginPath();
    ctx.roundRect(222 + divShift, 104, 46, 18, 5);
    ctx.fill();

    ctx.fillStyle = '#F1ECE1';
    ctx.beginPath();
    ctx.roundRect(356, 166, 26, 29, 5);
    ctx.fill();

    if (hostSpec) {
      drawPixelCharacterToRect(ctx, hostSpec, 38, 124, 114, { blink, talkOpen });
    }
  } else if (visual === 'news_desk' || visual === 'browser_demo') {
    ctx.fillStyle = '#0B1019';
    ctx.fillRect(0, 0, SCENE_W, SCENE_H);

    // Sleek browser/editorial frame
    ctx.fillStyle = '#151D2B';
    ctx.beginPath();
    ctx.roundRect(28, 32, 286, 198, 10);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#1E283B';
    ctx.beginPath();
    ctx.roundRect(28, 32, 286, 28, [10, 10, 0, 0]);
    ctx.fill();

    ['#EF4444', '#FBBF24', '#10B981'].forEach((c, idx) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(46 + idx * 14, 46, 4, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.fillStyle = '#0D131F';
    ctx.beginPath();
    ctx.roundRect(96, 39, 200, 14, 7);
    ctx.fill();

    // Document preview cards inside viewport
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.roundRect(46, 76, 250, 36, 6);
    ctx.fill();
    ctx.fillStyle = '#334155';
    ctx.beginPath();
    ctx.roundRect(46, 126, 148, 16, 4);
    ctx.fill();
    ctx.fillStyle = '#1E293B';
    ctx.beginPath();
    ctx.roundRect(46, 152, 224, 10, 3);
    ctx.roundRect(46, 170, 186, 10, 3);
    ctx.roundRect(46, 188, 160, 10, 3);
    ctx.fill();

    if (isPlaying) {
      const scanY = 76 + ((t * 44) % 130);
      ctx.strokeStyle = 'rgba(248, 250, 252, 0.45)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(42, scanY);
      ctx.lineTo(300, scanY);
      ctx.stroke();
    }

    if (hostSpec) {
      ctx.fillStyle = '#111827';
      ctx.beginPath();
      ctx.roundRect(334, 76, 118, 138, 12);
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2;
      ctx.stroke();
      drawPixelCharacterToRect(ctx, hostSpec, 344, 88, 98, { blink, talkOpen });
    }
  } else if (visual === 'workshop' || visual === 'robotics_lab') {
    ctx.fillStyle = '#0D1419';
    ctx.fillRect(0, 0, SCENE_W, 180);
    ctx.fillStyle = '#1A2128';
    ctx.fillRect(0, 180, SCENE_W, 90);

    // PCB board on bench
    ctx.fillStyle = '#065F46';
    ctx.beginPath();
    ctx.roundRect(72, 162, 336, 76, 8);
    ctx.fill();
    ctx.strokeStyle = '#10B981';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#1E293B';
    ctx.beginPath();
    ctx.roundRect(162, 180, 108, 40, 5);
    ctx.fill();
    ctx.fillStyle = '#E8A23B';
    ctx.beginPath();
    ctx.roundRect(178, 190, 30, 18, 3);
    ctx.fill();
    const blinkLed = isPlaying && Math.floor(t * 4) % 2 === 0;
    ctx.fillStyle = blinkLed ? '#34D399' : '#064E3B';
    ctx.beginPath();
    ctx.arc(238, 199, 6, 0, Math.PI * 2);
    ctx.fill();

    // Oscilloscope monitor
    ctx.fillStyle = '#1E242E';
    ctx.beginPath();
    ctx.roundRect(294, 58, 146, 88, 8);
    ctx.fill();
    ctx.fillStyle = '#071411';
    ctx.beginPath();
    ctx.roundRect(306, 70, 122, 64, 5);
    ctx.fill();

    ctx.strokeStyle = '#34D399';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let x = 0; x <= 110; x += 4) {
      const wy = 102 + Math.sin(t * 7 + x * 0.12) * 14;
      if (x === 0) ctx.moveTo(312 + x, wy);
      else ctx.lineTo(312 + x, wy);
    }
    ctx.stroke();

    if (hostSpec) {
      ctx.fillStyle = '#111827';
      ctx.beginPath();
      ctx.roundRect(32, 38, 108, 108, 10);
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 1.8;
      ctx.stroke();
      drawPixelCharacterToRect(ctx, hostSpec, 38, 44, 96, { blink, talkOpen });
    }
  } else if (visual === 'waveform' || visual === 'radio_tape') {
    ctx.fillStyle = '#0D0B18';
    ctx.fillRect(0, 0, SCENE_W, SCENE_H);

    // Rainy studio window
    ctx.fillStyle = '#151229';
    ctx.beginPath();
    ctx.roundRect(34, 30, 156, 168, 8);
    ctx.fill();
    ctx.strokeStyle = '#2B244B';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(112, 30);
    ctx.lineTo(112, 198);
    ctx.moveTo(34, 114);
    ctx.lineTo(190, 114);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(196, 181, 253, 0.42)';
    ctx.lineWidth = 1.3;
    for (let i = 0; i < 18; i++) {
      const rx = 46 + ((i * 23) % 132);
      const ry = 42 + ((i * 29 + t * 55) % 140);
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 2, ry + 8);
      ctx.stroke();
    }

    // Reel / cassette console
    ctx.fillStyle = '#1B1630';
    ctx.beginPath();
    ctx.roundRect(228, 46, 214, 90, 10);
    ctx.fill();
    ctx.fillStyle = '#100C1E';
    ctx.beginPath();
    ctx.roundRect(248, 64, 174, 44, 6);
    ctx.fill();

    const angle = isPlaying ? t * 3.2 : 0;
    for (const cx of [292, 378]) {
      ctx.strokeStyle = '#A78BFA';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(cx, 86, 14, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(angle) * 10, 86 + Math.sin(angle) * 10);
      ctx.lineTo(cx - Math.cos(angle) * 10, 86 - Math.sin(angle) * 10);
      ctx.stroke();
    }

    // Smooth equalizer spectrum
    for (let i = 0; i < 24; i++) {
      const barH = 12 + Math.abs(Math.sin(t * 4.2 + i * 0.45)) * 58;
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.roundRect(228 + i * 9, 232 - barH, 6, barH, 3);
      ctx.fill();
    }
  } else if (visual === 'terminal') {
    ctx.fillStyle = '#070D0B';
    ctx.fillRect(0, 0, SCENE_W, SCENE_H);

    ctx.fillStyle = '#0B1612';
    ctx.beginPath();
    ctx.roundRect(30, 30, 420, 210, 10);
    ctx.fill();
    ctx.strokeStyle = '#1B3A2F';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#132720';
    ctx.beginPath();
    ctx.roundRect(30, 30, 420, 28, [10, 10, 0, 0]);
    ctx.fill();

    for (let row = 0; row < 6; row++) {
      const lineW = 120 + ((row * 78) % 210);
      ctx.fillStyle = row === 2 ? accent : '#34D399';
      ctx.beginPath();
      ctx.roundRect(54, 78 + row * 22, lineW, 8, 4);
      ctx.fill();
    }

    if (hostSpec) {
      ctx.fillStyle = '#09110E';
      ctx.beginPath();
      ctx.roundRect(342, 130, 92, 92, 10);
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 1.8;
      ctx.stroke();
      drawPixelCharacterToRect(ctx, hostSpec, 348, 136, 80, { blink, talkOpen });
    }
  } else if (visual === 'chart') {
    ctx.fillStyle = '#0B101A';
    ctx.fillRect(0, 0, SCENE_W, SCENE_H);

    ctx.fillStyle = '#111827';
    ctx.beginPath();
    ctx.roundRect(40, 38, 400, 194, 10);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(68, 202);
    ctx.lineTo(412, 202);
    ctx.stroke();

    for (let i = 0; i < 6; i++) {
      const targetH = 42 + ((i * 33) % 108);
      const animH = isPlaying ? Math.max(24, targetH + Math.sin(t * 3 + i) * 12) : targetH;
      ctx.fillStyle = i >= 4 ? accent : '#38BDF8';
      ctx.beginPath();
      ctx.roundRect(84 + i * 54, 202 - animH, 32, animH, [5, 5, 0, 0]);
      ctx.fill();
    }
  } else {
    // Editorial talk / commentary studio
    ctx.fillStyle = '#0C121D';
    ctx.fillRect(0, 0, SCENE_W, 175);
    ctx.fillStyle = '#151923';
    ctx.fillRect(0, 175, SCENE_W, 95);

    ctx.fillStyle = '#131A2C';
    ctx.beginPath();
    ctx.roundRect(54, 34, 146, 114, 8);
    ctx.fill();
    ctx.fillStyle = '#1E293B';
    ctx.fillRect(72, 64, 26, 56);
    ctx.fillRect(108, 48, 30, 72);
    ctx.fillRect(148, 76, 26, 44);

    ctx.fillStyle = '#1D2433';
    ctx.beginPath();
    ctx.roundRect(244, 68, 168, 98, 8);
    ctx.fill();
    ctx.fillStyle = '#0C121D';
    ctx.beginPath();
    ctx.roundRect(254, 78, 148, 78, 4);
    ctx.fill();
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.roundRect(272, 96, 108, 12, 4);
    ctx.fill();
    ctx.fillStyle = '#64748B';
    ctx.beginPath();
    ctx.roundRect(272, 120, 74, 8, 4);
    ctx.fill();

    if (hostSpec) {
      drawPixelCharacterToRect(ctx, hostSpec, 68, 128, 112, { blink, talkOpen });
    }
  }

  ctx.restore();
}

interface PixelThumbnailProps {
  visual: VideoSceneVisual;
  accentColor: string;
  characterId?: string;
  authorName?: string;
  className?: string;
}

export function PixelThumbnail({
  visual,
  accentColor,
  characterId,
  authorName,
  className = 'w-full h-full',
}: PixelThumbnailProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const spec = resolveCharacterSpec(characterId, authorName);
    drawPixelVideoScene(ctx, canvas.width, canvas.height, visual, accentColor, 1.4, false, spec);
  }, [visual, accentColor, characterId, authorName]);

  return (
    <canvas
      ref={canvasRef}
      width={480}
      height={270}
      className={className}
    />
  );
}
