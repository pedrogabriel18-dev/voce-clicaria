import { useEffect, useRef, useState } from 'react';
import { soundEngine } from '../../audio/soundEngine';
import { useGameStore } from '../../store/useGameStore';

export type OpeningSceneBeat =
  | 'dark'
  | 'ambience'
  | 'room'
  | 'monitor_off'
  | 'monitor_boot'
  | 'monitor_desktop'
  | 'ready';

interface OfficeScene25DProps {
  mode?: 'menu' | 'intro' | 'boot' | 'desk_view' | 'opening';
  openingBeat?: OpeningSceneBeat;
  monitorLit?: boolean;
  cameraZoom?: number;
  interactiveProps?: boolean;
  solvedCount?: number;
  menuFocusSection?: string;
  lampOn?: boolean;
  onToggleLamp?: (next: boolean) => void;
  phoneUnreadCount?: number;
  onClickMonitor?: () => void;
  onClickPhone?: () => void;
  onClickNote?: () => void;
}

export function OfficeScene25D({
  mode = 'menu',
  openingBeat,
  monitorLit = true,
  cameraZoom = 1,
  interactiveProps = false,
  solvedCount = 0,
  menuFocusSection = 'continue',
  lampOn: controlledLampOn,
  onToggleLamp,
  phoneUnreadCount = 0,
  onClickMonitor,
  onClickPhone,
  onClickNote,
}: OfficeScene25DProps) {
  const reducedMotion = useGameStore((s) => s.settings.reducedMotion);
  const lang = useGameStore((s) => s.settings.language);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [internalLampOn, setInternalLampOn] = useState(true);
  const lampOn = controlledLampOn ?? internalLampOn;
  const [steamBurst, setSteamBurst] = useState(0);
  const [notePeekOpen, setNotePeekOpen] = useState(false);

  const toggleLamp = () => {
    const next = !lampOn;
    soundEngine.playLampToggle(next);
    if (onToggleLamp) {
      onToggleLamp(next);
    } else {
      setInternalLampOn(next);
    }
  };

  // Smooth zero-re-render mouse-driven 2.5D parallax via CSS custom properties + RAF
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (reducedMotion || mode === 'opening') {
      root.style.setProperty('--px', '0');
      root.style.setProperty('--py', '0');
      return;
    }

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const tick = () => {
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;
      root.style.setProperty('--px', currentX.toFixed(4));
      root.style.setProperty('--py', currentY.toFixed(4));
      if (Math.abs(targetX - currentX) > 0.002 || Math.abs(targetY - currentY) > 0.002) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onMove = (e: MouseEvent) => {
      targetX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      targetY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion, mode]);

  // Canvas nocturnal rain outside window + warm dust motes under tungsten desk lamp
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const drops = Array.from({ length: 88 }, () => ({
      x: window.innerWidth * (0.34 + Math.random() * 0.68),
      y: Math.random() * window.innerHeight,
      len: 14 + Math.random() * 28,
      speed: 3.5 + Math.random() * 4.4,
      alpha: 0.045 + Math.random() * 0.095,
    }));

    const motes = Array.from({ length: 30 }, () => ({
      x: window.innerWidth * (0.42 + Math.random() * 0.5),
      y: window.innerHeight * (0.2 + Math.random() * 0.55),
      r: 0.8 + Math.random() * 1.4,
      vx: (Math.random() - 0.5) * 0.14,
      vy: -0.06 - Math.random() * 0.14,
      alpha: 0.08 + Math.random() * 0.18,
    }));

    const renderFrame = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      if (openingBeat === 'dark') {
        return;
      }

      ctx.lineWidth = 1;
      for (const d of drops) {
        ctx.strokeStyle = `rgba(113, 154, 165, ${d.alpha})`;
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - 2.6, d.y + d.len);
        ctx.stroke();

        if (!reducedMotion) {
          d.y += d.speed;
          d.x -= 0.55;
          if (d.y > h) {
            d.y = -d.len;
            d.x = w * (0.32 + Math.random() * 0.7);
          }
        }
      }

      for (const m of motes) {
        const mult = lampOn ? 1 : monitorLit ? 0.34 : 0.08;
        ctx.fillStyle = lampOn
          ? `rgba(233, 234, 236, ${m.alpha * mult})`
          : `rgba(180, 183, 186, ${m.alpha * mult})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();

        if (!reducedMotion) {
          m.x += m.vx;
          m.y += m.vy;
          if (m.y < h * 0.14) m.y = h * 0.86;
        }
      }

      if (!reducedMotion) {
        animId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();
    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [reducedMotion, monitorLit, lampOn, openingBeat]);

  const visibleFolders = Math.min(5, Math.max(2, solvedCount + 1));
  const isDeskView = mode === 'desk_view';
  const focus = menuFocusSection;

  // Reactive artwork inside the hero widescreen monitor
  const renderPrimaryMonitorContent = () => {
    if (!monitorLit || openingBeat === 'dark' || openingBeat === 'ambience' || openingBeat === 'room' || openingBeat === 'monitor_off') {
      return (
        <g>
          <rect x="844" y="354" width="416" height="244" fill="#0B0C0E" />
          <polygon points="844,354 960,354 890,598 844,598" fill="#F2F2F0" opacity="0.025" />
          <circle cx="1256" cy="603" r="2.2" fill="#858A90" opacity="0.55" />
        </g>
      );
    }

    if (openingBeat === 'monitor_boot') {
      return (
        <g>
          <rect x="844" y="354" width="416" height="244" fill="#111214" />
          <rect x="844" y="354" width="416" height="20" fill="#191B1E" />
          <rect x="858" y="361" width="64" height="5" fill="#E9EAEC" opacity="0.88" />
          <rect x="1202" y="361" width="44" height="5" fill="#4FA373" opacity="0.7" />
          {/* Mesa OS Boot Crest inside monitor */}
          <rect x="976" y="408" width="152" height="114" fill="#191B1E" stroke="#383D42" strokeWidth="1.2" />
          <circle cx="1052" cy="446" r="18" fill="#111214" stroke="#E9EAEC" strokeWidth="2" />
          <circle cx="1052" cy="446" r="5" fill="#E9EAEC" />
          <rect x="1008" y="476" width="88" height="6" fill="#F2F2F0" opacity="0.85" />
          <rect x="1024" y="489" width="56" height="4" fill="#B4B7BA" opacity="0.55" />
          {/* Boot progress bar */}
          <rect x="996" y="505" width="112" height="5" fill="#222529" />
          <rect x="996" y="505" width="76" height="5" fill="#E9EAEC" />
          {/* Subtle hardware lines */}
          <rect x="920" y="544" width="264" height="4" fill="#858A90" opacity="0.45" />
          <rect x="954" y="556" width="196" height="3.5" fill="#B4B7BA" opacity="0.28" />
        </g>
      );
    }

    if (focus === 'credits') {
      return (
        <g>
          <rect x="844" y="354" width="416" height="244" fill="#111214" />
          <rect x="844" y="354" width="416" height="22" fill="#191B1E" />
          <rect x="858" y="362" width="72" height="5" fill="#E9EAEC" opacity="0.82" />
          <rect x="938" y="396" width="228" height="156" fill="#191B1E" stroke="#383D42" strokeWidth="1.5" />
          <circle cx="994" cy="448" r="24" fill="#111214" stroke="#E9EAEC" strokeWidth="2.4" />
          <circle cx="994" cy="448" r="8" fill="#858A90" opacity="0.8" />
          <line x1="1011" y1="465" x2="1028" y2="482" stroke="#E9EAEC" strokeWidth="3.2" strokeLinecap="round" />
          <rect x="1036" y="428" width="108" height="8" fill="#F2F2F0" opacity="0.88" />
          <rect x="1036" y="444" width="84" height="5" fill="#B4B7BA" opacity="0.78" />
          <rect x="1036" y="458" width="98" height="4" fill="#858A90" opacity="0.45" />
          <rect x="962" y="502" width="180" height="28" fill="#222529" stroke="#383D42" />
          <rect x="974" y="513" width="112" height="5" fill="#B4B7BA" opacity="0.75" />
        </g>
      );
    }

    if (focus === 'cases' || focus === 'case-archive') {
      return (
        <g>
          <rect x="844" y="354" width="416" height="244" fill="#111214" />
          <rect x="844" y="354" width="416" height="24" fill="#191B1E" />
          <rect x="858" y="363" width="82" height="6" fill="#E9EAEC" opacity="0.88" />
          {Array.from({ length: 12 }).map((_, idx) => {
            const col = idx % 4;
            const row = Math.floor(idx / 4);
            const x = 860 + col * 98;
            const y = 392 + row * 64;
            const isSolved = idx < solvedCount;
            const isUnlocked = idx <= solvedCount;
            return (
              <g key={idx}>
                <rect
                  x={x}
                  y={y}
                  width="88"
                  height="52"
                  fill={isSolved ? '#1B2821' : isUnlocked ? '#191B1E' : '#141619'}
                  stroke={isSolved ? '#4FA373' : isUnlocked ? '#B4B7BA' : '#383D42'}
                  strokeWidth="1.2"
                  opacity={isUnlocked ? 0.96 : 0.65}
                />
                <rect
                  x={x + 8}
                  y={y + 9}
                  width="24"
                  height="5"
                  fill={isSolved ? '#4FA373' : isUnlocked ? '#E9EAEC' : '#64686E'}
                />
                <rect x={x + 8} y={y + 21} width="66" height="4" fill="#F2F2F0" opacity="0.45" />
                <rect x={x + 8} y={y + 30} width="48" height="3.5" fill="#B4B7BA" opacity="0.24" />
                {isSolved && <circle cx={x + 74} cy={y + 12} r="3.5" fill="#4FA373" />}
              </g>
            );
          })}
        </g>
      );
    }

    if (focus === 'how-to-play') {
      return (
        <g>
          <rect x="844" y="354" width="416" height="244" fill="#111214" />
          <rect x="844" y="354" width="416" height="24" fill="#191B1E" />
          <rect x="860" y="363" width="96" height="5" fill="#E9EAEC" opacity="0.82" />
          <line x1="910" y1="476" x2="1194" y2="476" stroke="#383D42" strokeWidth="2" />
          {['#858A90', '#E9EAEC', '#B4B7BA', '#4FA373'].map((col, step) => {
            const cx = 910 + step * 94;
            return (
              <g key={step}>
                <circle cx={cx} cy="476" r="22" fill="#191B1E" stroke={col} strokeWidth="2" />
                <circle cx={cx} cy="476" r="6" fill={col} />
                <rect x={cx - 24} y="510" width="48" height="5" fill="#F2F2F0" opacity="0.55" />
                <rect x={cx - 16} y="520" width="32" height="3.5" fill="#B4B7BA" opacity="0.32" />
              </g>
            );
          })}
          <rect x="888" y="402" width="328" height="28" fill="#191B1E" stroke="#383D42" />
          <rect x="904" y="413" width="144" height="6" fill="#E9EAEC" opacity="0.85" />
        </g>
      );
    }

    if (focus === 'options' || focus === 'settings') {
      return (
        <g>
          <rect x="844" y="354" width="416" height="244" fill="#111214" />
          <rect x="844" y="354" width="416" height="24" fill="#191B1E" />
          <rect x="858" y="363" width="92" height="5" fill="#E9EAEC" opacity="0.8" />
          {[0, 1, 2, 3].map((row) => {
            const y = 402 + row * 44;
            const pct = [0.76, 0.58, 0.88, 0.64][row];
            const fill = ['#E9EAEC', '#B4B7BA', '#858A90', '#D2D5DA'][row];
            return (
              <g key={row}>
                <rect x="876" y={y} width="94" height="5" fill="#F2F2F0" opacity="0.5" />
                <rect x="996" y={y - 2} width="228" height="8" fill="#222529" />
                <rect x="996" y={y - 2} width={228 * pct} height="8" fill={fill} opacity="0.9" />
                <rect x={996 + 228 * pct - 4} y={y - 4} width="8" height="12" fill="#F2F2F0" />
              </g>
            );
          })}
        </g>
      );
    }

    if (focus === 'free-roam' || isDeskView) {
      return (
        <g>
          <rect x="844" y="354" width="416" height="244" fill="#111214" />
          <path d="M844 548 L940 490 L1035 532 L1150 475 L1260 520 L1260 598 L844 598 Z" fill="#191B1E" opacity="0.85" />
          {/* TelaFio Window */}
          <rect x="862" y="370" width="238" height="172" fill="#191B1E" stroke="#383D42" strokeWidth="1.2" />
          <rect x="862" y="370" width="238" height="18" fill="#222529" />
          <rect x="872" y="376" width="58" height="5" fill="#E05252" />
          <rect x="876" y="398" width="210" height="92" fill="#111214" />
          <circle cx="981" cy="444" r="19" fill="#E05252" opacity="0.9" />
          <polygon points="975,435 975,453 991,444" fill="#F2F2F0" />
          <rect x="876" y="498" width="134" height="6" fill="#F2F2F0" opacity="0.68" />
          <rect x="876" y="510" width="90" height="4" fill="#B4B7BA" opacity="0.4" />
          {/* Chat Widget Window */}
          <rect x="1112" y="370" width="134" height="122" fill="#191B1E" stroke="#383D42" strokeWidth="1.2" />
          <rect x="1112" y="370" width="134" height="16" fill="#222529" />
          <rect x="1122" y="396" width="84" height="18" fill="#222529" />
          <rect x="1146" y="422" width="88" height="18" fill="#24382C" />
          <rect x="1122" y="448" width="76" height="18" fill="#222529" />
          {/* OS Dock */}
          <rect x="926" y="564" width="252" height="24" fill="#191B1E" stroke="#383D42" strokeWidth="1" />
          {['#4FA373', '#6B94B8', '#E05252', '#E9EAEC', '#858A90'].map((col, i) => (
            <rect key={i} x={946 + i * 44} y="569" width="18" height="14" fill={col} opacity="0.9" />
          ))}
        </g>
      );
    }

    if (focus === 'exit') {
      return (
        <g>
          <rect x="844" y="354" width="416" height="244" fill="#0B0C0E" />
          <circle
            cx="1052"
            cy="476"
            r="24"
            stroke="#E9EAEC"
            strokeWidth="2.4"
            strokeDasharray="112 34"
            strokeDashoffset="-18"
            fill="none"
            opacity="0.72"
          />
          <line x1="1052" y1="448" x2="1052" y2="474" stroke="#E9EAEC" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      );
    }

    // Default ('continue' / 'start-investigation' / 'new-game' / 'monitor_desktop' / 'ready'):
    // Active Mesa OS Case Investigation Workspace
    return (
      <g>
        <rect x="844" y="354" width="416" height="244" fill="#111214" />
        {/* Top OS Bar */}
        <rect x="844" y="354" width="416" height="22" fill="#191B1E" />
        <rect x="858" y="362" width="66" height="5" fill="#E9EAEC" opacity="0.9" />
        <rect x="1194" y="362" width="50" height="6" fill="#4FA373" opacity="0.82" />

        {/* Left Simulated Browser / Message Window */}
        <rect x="858" y="388" width="244" height="194" fill="#ECEEF1" stroke="#383D42" strokeWidth="1.2" />
        <rect x="858" y="388" width="244" height="20" fill="#191B1E" />
        <rect x="870" y="395" width="124" height="6" fill="#222529" />
        <rect x="1062" y="394" width="28" height="8" fill="#E9EAEC" />
        {/* Website hero inside miniature screen */}
        <rect x="872" y="420" width="94" height="64" fill="#191B1E" />
        <circle cx="919" cy="452" r="18" fill="#E9EAEC" opacity="0.2" />
        <rect x="905" y="438" width="28" height="32" fill="#111214" stroke="#E9EAEC" strokeWidth="1.5" />
        <rect x="976" y="422" width="110" height="7" fill="#17191C" opacity="0.85" />
        <rect x="976" y="435" width="92" height="5" fill="#52565C" opacity="0.65" />
        <rect x="976" y="452" width="78" height="18" fill="#E05252" />
        <rect x="984" y="458" width="54" height="5" fill="#F2F2F0" />
        {/* Highlighted inspectable evidence line */}
        <rect x="872" y="498" width="214" height="32" fill="#DDE0E5" stroke="#383D42" strokeDasharray="3 2" />
        <rect x="882" y="508" width="142" height="5" fill="#17191C" />
        <rect x="882" y="518" width="96" height="4" fill="#52565C" opacity="0.72" />
        {/* Verification reticle corner */}
        <circle cx="1062" cy="552" r="14" fill="#111214" stroke="#E9EAEC" strokeWidth="1.5" />
        <circle cx="1062" cy="552" r="4" fill="#E9EAEC" />

        {/* Right Notebook / Evidence Column */}
        <rect x="1114" y="388" width="132" height="194" fill="#191B1E" stroke="#383D42" strokeWidth="1.2" />
        <rect x="1126" y="402" width="68" height="5" fill="#6B94B8" />
        <rect x="1126" y="420" width="108" height="36" fill="#222529" stroke="#E9EAEC" strokeOpacity="0.4" />
        <rect x="1134" y="428" width="54" height="4" fill="#E9EAEC" />
        <rect x="1134" y="438" width="84" height="3" fill="#B4B7BA" opacity="0.45" />
        <rect x="1126" y="466" width="108" height="36" fill="#222529" />
        <rect x="1134" y="476" width="62" height="4" fill="#4FA373" />
        <rect x="1134" y="486" width="76" height="3" fill="#B4B7BA" opacity="0.35" />
        <rect x="1126" y="516" width="108" height="52" fill="#ECEEF1" />
        <line x1="1134" y1="530" x2="1220" y2="530" stroke="#858A90" strokeWidth="1.5" />
        <line x1="1134" y1="542" x2="1206" y2="542" stroke="#858A90" strokeWidth="1.5" />
        <line x1="1134" y1="554" x2="1188" y2="554" stroke="#383D42" strokeWidth="1.5" />
      </g>
    );
  };

  const showRoomReveal = openingBeat !== 'dark';

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 overflow-hidden bg-[#111214] select-none"
      style={{
        transform: `scale(${cameraZoom})`,
        transition: reducedMotion ? 'none' : 'transform 1.15s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      aria-hidden={!interactiveProps}
    >
      {/* Layer 1: Nocturnal City Skyline, Apartment Wall, Bookshelf & Corkboard */}
      <div
        className="absolute inset-0 flex justify-end items-stretch pointer-events-none transition-opacity duration-700"
        style={{
          opacity: showRoomReveal ? 1 : 0,
          transform: 'translate3d(calc(var(--px, 0) * -10px), calc(var(--py, 0) * -6px), 0)',
          willChange: 'transform',
        }}
      >
        <svg
          viewBox="0 0 1600 900"
          preserveAspectRatio={isDeskView ? 'xMaxYMid slice' : 'xMidYMid slice'}
          className="w-full h-full"
        >
          <defs>
            <linearGradient id="nightSkyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#090A0C" />
              <stop offset="52%" stopColor="#121417" />
              <stop offset="100%" stopColor="#1A1D21" />
            </linearGradient>
            <linearGradient id="leftRoomShadow" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#111214" stopOpacity={isDeskView ? '0.42' : '0.88'} />
              <stop offset="38%" stopColor="#111214" stopOpacity={isDeskView ? '0.24' : '0.56'} />
              <stop offset="65%" stopColor="#111214" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#111214" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="tungstenCone" cx="78%" cy="42%" r="44%">
              <stop
                offset="0%"
                stopColor={lampOn ? 'rgba(233, 234, 236, 0.14)' : 'rgba(107, 148, 184, 0.05)'}
              />
              <stop
                offset="56%"
                stopColor={lampOn ? 'rgba(233, 234, 236, 0.045)' : 'rgba(0,0,0,0)'}
              />
              <stop offset="100%" stopColor="rgba(0,0,0,0)" />
            </radialGradient>
            <radialGradient id="monitorHalo" cx="66%" cy="52%" r="36%">
              <stop
                offset="0%"
                stopColor={monitorLit ? 'rgba(180, 183, 186, 0.12)' : 'rgba(0,0,0,0)'}
              />
              <stop offset="100%" stopColor="rgba(0,0,0,0)" />
            </radialGradient>
          </defs>

          <rect width="1600" height="900" fill="url(#nightSkyGrad)" />

          {/* Far background urban skyline */}
          <g fill="#0E1013" opacity="0.88">
            <rect x="740" y="250" width="76" height="390" />
            <rect x="838" y="210" width="84" height="430" />
            <rect x="1028" y="185" width="90" height="455" />
            <rect x="1152" y="220" width="74" height="420" />
            <rect x="1310" y="175" width="96" height="465" />
          </g>

          {/* Foreground urban towers & rooftop beacon */}
          <g fill="#0A0B0D">
            <rect x="780" y="190" width="102" height="460" />
            <rect x="905" y="110" width="132" height="540" />
            <rect x="945" y="88" width="44" height="22" />
            <line x1="967" y1="64" x2="967" y2="88" stroke="#222529" strokeWidth="2.5" />
            <circle cx="967" cy="64" r="2.6" fill="#E05252" opacity="0.85" />
            <rect x="1062" y="235" width="94" height="415" />
            <rect x="1182" y="140" width="146" height="510" />
            <rect x="1224" y="116" width="52" height="24" />
            <rect x="1354" y="210" width="124" height="440" />
          </g>

          {/* Subtle nocturnal apartment windows */}
          <g>
            <rect x="932" y="155" width="12" height="18" fill="#E9EAEC" opacity="0.22" />
            <rect x="956" y="155" width="12" height="18" fill="#B4B7BA" opacity="0.16" />
            <rect x="932" y="228" width="12" height="18" fill="#6B94B8" opacity="0.24" />
            <rect x="988" y="286" width="14" height="18" fill="#E9EAEC" opacity="0.2" />
            <rect x="1214" y="192" width="14" height="20" fill="#F2F2F0" opacity="0.22" />
            <rect x="1244" y="258" width="14" height="20" fill="#B4B7BA" opacity="0.22" />
            <rect x="1282" y="258" width="14" height="20" fill="#858A90" opacity="0.18" />
            <rect x="1380" y="270" width="12" height="16" fill="#6B94B8" opacity="0.24" />
            <rect x="1086" y="330" width="10" height="14" fill="#E9EAEC" opacity="0.22" />
            <rect x="814" y="264" width="10" height="14" fill="#F2F2F0" opacity="0.18" />
            <rect x="814" y="312" width="10" height="14" fill="#6B94B8" opacity="0.18" />
          </g>

          {/* Distant avenue haze + window glass rain reflections */}
          <rect x="720" y="586" width="880" height="42" fill="rgba(180, 183, 186, 0.045)" />
          <polygon points="735,45 815,45 755,280 735,280" fill="#F2F2F0" opacity="0.014" />
          <polygon points="1135,45 1190,45 1150,280 1135,280" fill="#F2F2F0" opacity="0.012" />

          {/* Venetian blind slats */}
          <g stroke="#0B0C0E" strokeWidth="2.5" opacity="0.54">
            <line x1="720" y1="36" x2="1600" y2="36" />
            <line x1="720" y1="62" x2="1600" y2="62" />
            <line x1="720" y1="88" x2="1600" y2="88" />
            <line x1="720" y1="114" x2="1600" y2="114" />
            <line x1="720" y1="140" x2="1600" y2="140" />
          </g>

          {/* Window mullions */}
          <g stroke="#0B0C0E" strokeWidth="14">
            <line x1="720" y1="0" x2="720" y2="680" />
            <line x1="1120" y1="0" x2="1120" y2="680" />
            <line x1="720" y1="295" x2="1600" y2="295" />
            <line x1="720" y1="620" x2="1600" y2="620" />
          </g>

          {/* Interior Wall: Charcoal Graphite Plaster + Shelf + Corkboard */}
          <rect x="0" y="0" width="714" height="680" fill="#111214" />
          <rect x="708" y="0" width="8" height="680" fill="#191B1E" />

          {/* Floating Shelf with Books & Potted Desk Fern */}
          <g opacity={isDeskView ? '0.92' : '0.72'}>
            <rect x="438" y="138" width="236" height="10" fill="#222529" stroke="#383D42" strokeWidth="1" />
            <rect x="454" y="88" width="14" height="50" fill="#383D42" />
            <rect x="470" y="96" width="12" height="42" fill="#292D32" />
            <rect x="484" y="82" width="16" height="56" fill="#464B52" />
            <rect x="502" y="98" width="12" height="40" fill="#5A6068" />
            {/* Matte planter & fern leaves */}
            <polygon points="618,110 650,110 644,138 624,138" fill="#383D42" />
            <rect x="615" y="106" width="38" height="6" fill="#4B5158" />
            <path d="M634 106 Q618 82 606 78 Q625 82 634 98 Q640 74 654 72 Q643 92 634 106 Z" fill="#4A6B57" />
            <path d="M634 106 Q648 86 664 88 Q648 96 634 106 Z" fill="#4FA373" opacity="0.65" />
          </g>

          {/* Evidence Pinboard with Pinned Polaroids, Clippings & String */}
          <g opacity={isDeskView ? '0.94' : '0.72'}>
            <rect x="440" y="182" width="234" height="176" fill="#191B1E" stroke="#383D42" strokeWidth="4" />
            <rect x="448" y="190" width="218" height="160" fill="#222529" />

            <g transform="rotate(-3 488 232)">
              <rect x="460" y="200" width="58" height="72" fill="#ECEEF1" stroke="#858A90" strokeWidth="0.8" />
              <rect x="467" y="209" width="42" height="5" fill="#17191C" />
              <rect x="467" y="218" width="44" height="3" fill="#858A90" />
              <rect x="467" y="224" width="36" height="3" fill="#858A90" />
              <rect x="467" y="233" width="42" height="26" fill="#D2D5DA" />
            </g>

            <g transform="rotate(3 566 232)">
              <rect x="534" y="202" width="64" height="68" fill="#F2F2F0" />
              <rect x="540" y="208" width="52" height="42" fill="#191B1E" />
              <circle cx="566" cy="226" r="10" fill="#B4B7BA" opacity="0.4" />
              <rect x="546" y="256" width="40" height="4" fill="#52565C" opacity="0.65" />
            </g>

            <rect x="606" y="210" width="48" height="44" fill="#D2D5DA" transform="rotate(-2 630 232)" />
            <rect x="572" y="280" width="76" height="52" fill="#B4B7BA" transform="rotate(-1.5 610 306)" />
            <rect x="582" y="292" width="52" height="4" fill="#17191C" opacity="0.65" />
            <rect x="582" y="302" width="44" height="3" fill="#292D32" opacity="0.55" />

            <line x1="490" y1="206" x2="564" y2="208" stroke="#E05252" strokeWidth="1.4" opacity="0.85" />
            <line x1="564" y1="208" x2="610" y2="284" stroke="#E05252" strokeWidth="1.4" opacity="0.85" />
            <line x1="564" y1="208" x2="628" y2="215" stroke="#B4B7BA" strokeWidth="1.1" opacity="0.72" />
            <circle cx="490" cy="206" r="3" fill="#E05252" />
            <circle cx="564" cy="208" r="3" fill="#E9EAEC" />
            <circle cx="628" cy="215" r="2.8" fill="#6B94B8" />
            <circle cx="610" cy="284" r="3" fill="#E05252" />
          </g>

          <rect x="0" y="0" width="1100" height="900" fill="url(#leftRoomShadow)" />
          <rect width="1600" height="900" fill="url(#tungstenCone)" />
          <rect width="1600" height="900" fill="url(#monitorHalo)" />
        </svg>
      </div>

      {/* Canvas Rain & Dust Motes */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      {/* Layer 2: Desk, Dual Monitors, Lamp, Headphones, Mug, Smartphone & Case Folders */}
      <div
        className={`absolute inset-0 flex items-end justify-end transition-opacity duration-700 ${
          interactiveProps ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
        style={{
          opacity: showRoomReveal ? 1 : 0,
          transform: 'translate3d(calc(var(--px, 0) * -20px), calc(var(--py, 0) * -11px), 0)',
          willChange: 'transform',
        }}
      >
        <svg
          viewBox="0 0 1600 900"
          preserveAspectRatio={isDeskView ? 'xMaxYMid slice' : 'xMidYMid slice'}
          className="w-full h-full"
        >
          <defs>
            <linearGradient id="deskSurfaceGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={lampOn ? '#1F2226' : '#191B1E'} />
              <stop offset="35%" stopColor="#141619" />
              <stop offset="100%" stopColor="#0C0D0F" />
            </linearGradient>
            <radialGradient id="deskAmbientBounce" cx="68%" cy="15%" r="54%">
              <stop
                offset="0%"
                stopColor={
                  lampOn
                    ? 'rgba(233, 234, 236, 0.1)'
                    : monitorLit
                      ? 'rgba(180, 183, 186, 0.08)'
                      : 'rgba(0,0,0,0)'
                }
              />
              <stop offset="100%" stopColor="rgba(0,0,0,0)" />
            </radialGradient>
          </defs>

          {/* Desk tabletop with matte charcoal architectural trim */}
          <polygon points="480,680 1600,680 1600,900 320,900" fill="url(#deskSurfaceGrad)" />
          <polygon points="480,680 1600,680 1600,900 320,900" fill="url(#deskAmbientBounce)" />
          <line x1="480" y1="680" x2="1600" y2="680" stroke="#383D42" strokeWidth="3.5" />
          <line x1="478" y1="683.5" x2="1600" y2="683.5" stroke="#111214" strokeWidth="1.8" />

          {/* Subtle keyboard/monitor cable routing */}
          <path d="M982 691 C982 674, 1020 672, 1044 656" fill="none" stroke="#292D32" strokeWidth="2.4" />
          <path d="M735 676 C735 660, 770 656, 804 646" fill="none" stroke="#222529" strokeWidth="2" />

          {/* Architect Desk Lamp (Interactive) */}
          <g
            onClick={interactiveProps ? toggleLamp : undefined}
            className={interactiveProps ? 'cursor-pointer' : undefined}
          >
            {interactiveProps && (
              <title>{lang === 'en' ? 'Toggle desk lamp' : 'Ligar/desligar luminária'}</title>
            )}
            <ellipse cx="1390" cy="680" rx="34" ry="7.5" fill="#191B1E" stroke="#383D42" strokeWidth="1.2" />
            <g stroke="#292D32" strokeWidth="7" strokeLinecap="round" fill="none">
              <path d="M1390 680 L1356 488 L1246 368" />
            </g>
            <circle cx="1356" cy="488" r="5.5" fill="#383D42" />
            <polygon points="1206,356 1278,378 1258,410 1198,384" fill="#222529" stroke="#4B5158" strokeWidth="1.5" />
            <line
              x1="1214"
              y1="395"
              x2="1248"
              y2="406"
              stroke={lampOn ? '#E9EAEC' : '#52565C'}
              strokeWidth="3.5"
              opacity={lampOn ? 0.98 : 0.4}
            />
            {lampOn && (
              <polygon
                points="1208,397 1254,408 1356,680 1054,680"
                fill="rgba(233, 234, 236, 0.055)"
              />
            )}
          </g>

          {/* Secondary Vertical Reference Monitor (Left of hero display) */}
          <rect x="660" y="395" width="148" height="232" fill="#191B1E" stroke="#383D42" strokeWidth="2.5" />
          <rect x="669" y="404" width="130" height="214" fill={monitorLit && openingBeat !== 'monitor_boot' ? '#111214' : '#0B0C0E'} />
          {monitorLit && openingBeat !== 'monitor_boot' ? (
            <g>
              <rect x="669" y="404" width="130" height="16" fill="#191B1E" />
              <rect x="678" y="410" width="54" height="4" fill="#4FA373" />
              <rect x="678" y="428" width="96" height="22" fill="#222529" />
              <rect x="684" y="434" width="66" height="3.5" fill="#F2F2F0" opacity="0.7" />
              <rect x="684" y="441" width="44" height="3" fill="#B4B7BA" opacity="0.4" />
              <rect x="698" y="456" width="92" height="22" fill="#1B2821" />
              <rect x="706" y="463" width="64" height="3.5" fill="#4FA373" opacity="0.85" />
              <rect x="678" y="492" width="112" height="58" fill="#191B1E" stroke="#383D42" strokeWidth="1" />
              <rect x="688" y="502" width="64" height="4" fill="#E9EAEC" opacity="0.88" />
              <rect x="688" y="513" width="88" height="3" fill="#F2F2F0" opacity="0.4" />
              <rect x="688" y="523" width="70" height="3" fill="#B4B7BA" opacity="0.28" />
              <rect x="688" y="534" width="46" height="8" fill="#E05252" opacity="0.7" />
              <rect x="678" y="560" width="112" height="46" fill="#222529" />
              <rect x="686" y="570" width="72" height="3.5" fill="#E9EAEC" opacity="0.65" />
              <rect x="686" y="580" width="86" height="3" fill="#F2F2F0" opacity="0.3" />
              <polygon points="669,404 714,404 684,618 669,618" fill="#F2F2F0" opacity="0.024" />
            </g>
          ) : (
            <polygon points="669,404 736,404 696,618 669,618" fill="#F2F2F0" opacity="0.018" />
          )}
          <rect x="723" y="627" width="22" height="53" fill="#191B1E" />
          <rect x="698" y="676" width="72" height="5" fill="#292D32" />

          {/* Primary Widescreen Hero Monitor */}
          <g
            onClick={interactiveProps && onClickMonitor ? onClickMonitor : undefined}
            className={interactiveProps && onClickMonitor ? 'cursor-pointer' : undefined}
          >
            {interactiveProps && onClickMonitor && (
              <title>{lang === 'en' ? 'Return to monitor screen' : 'Voltar para a tela do monitor'}</title>
            )}
            {monitorLit && (
              <rect
                x="824"
                y="334"
                width="456"
                height="284"
                fill="rgba(233, 234, 236, 0.045)"
              />
            )}
            <rect
              x="834"
              y="344"
              width="436"
              height="264"
              fill="#191B1E"
              stroke={interactiveProps && onClickMonitor ? '#B4B7BA' : '#383D42'}
              strokeWidth="2.5"
            />
            <rect x="838" y="348" width="428" height="254" fill="#111214" />
            {renderPrimaryMonitorContent()}
            {monitorLit && (
              <polygon points="844,354 904,354 866,598 844,598" fill="#F2F2F0" opacity="0.018" />
            )}
            <circle cx="1052" cy="349" r="1.4" fill="#383D42" />
            <circle cx="1256" cy="603" r="2" fill={monitorLit ? '#4FA373' : '#858A90'} opacity="0.88" />
          </g>

          {/* Brushed dark aluminum monitor arm/stand */}
          <rect x="1038" y="608" width="28" height="72" fill="#191B1E" />
          <rect x="984" y="675" width="136" height="6" fill="#292D32" />

          {/* Studio Headphones resting to the left of desk mat */}
          <g transform="translate(556, 648)">
            <path d="M12 22 C12 2, 46 2, 46 22" fill="none" stroke="#383D42" strokeWidth="4.5" strokeLinecap="round" />
            <rect x="6" y="18" width="10" height="16" rx="2" fill="#191B1E" stroke="#858A90" strokeWidth="1.2" />
            <rect x="42" y="18" width="10" height="16" rx="2" fill="#191B1E" stroke="#858A90" strokeWidth="1.2" />
          </g>

          {/* Desk leather mat, mechanical keyboard & mouse */}
          <rect x="835" y="684" width="365" height="44" fill="#141619" stroke="#292D32" strokeWidth="1.5" />
          <rect x="895" y="691" width="215" height="28" fill="#191B1E" stroke="#383D42" strokeWidth="1.5" />
          <g fill="#292D32">
            <rect x="902" y="695" width="12" height="5" fill="#858A90" opacity="0.72" />
            <rect x="917" y="695" width="12" height="5" />
            <rect x="932" y="695" width="12" height="5" />
            <rect x="947" y="695" width="12" height="5" />
            <rect x="962" y="695" width="12" height="5" />
            <rect x="977" y="695" width="12" height="5" />
            <rect x="992" y="695" width="12" height="5" />
            <rect x="1007" y="695" width="12" height="5" />
            <rect x="1022" y="695" width="12" height="5" />
            <rect x="1037" y="695" width="12" height="5" />
            <rect x="1052" y="695" width="12" height="5" />
            <rect x="1067" y="695" width="26" height="5" fill="#E9EAEC" opacity="0.75" />
            <rect x="905" y="703" width="18" height="5" />
            <rect x="926" y="703" width="14" height="5" />
            <rect x="943" y="703" width="14" height="5" />
            <rect x="960" y="703" width="14" height="5" />
            <rect x="977" y="703" width="14" height="5" />
            <rect x="994" y="703" width="14" height="5" />
            <rect x="1011" y="703" width="14" height="5" />
            <rect x="1028" y="703" width="14" height="5" />
            <rect x="1045" y="703" width="22" height="5" />
            <rect x="1070" y="703" width="23" height="5" />
            <rect x="906" y="711" width="22" height="5" />
            <rect x="932" y="711" width="96" height="5" fill="#383D42" />
            <rect x="1032" y="711" width="20" height="5" />
            <rect x="1056" y="711" width="40" height="5" />
          </g>
          <rect x="1136" y="694" width="26" height="22" rx="6" fill="#191B1E" stroke="#383D42" strokeWidth="1.5" />
          <line x1="1149" y1="696" x2="1149" y2="704" stroke="#E9EAEC" strokeWidth="1.6" opacity="0.82" />

          {/* Physical Smartphone resting beside desk mat */}
          <g
            onClick={interactiveProps && onClickPhone ? onClickPhone : undefined}
            className={interactiveProps && onClickPhone ? 'cursor-pointer' : undefined}
          >
            {interactiveProps && onClickPhone && (
              <title>{lang === 'en' ? 'Pick up smartphone' : 'Pegar celular da mesa'}</title>
            )}
            <polygon
              points="1218,691 1261,691 1273,725 1229,725"
              fill="#111214"
              stroke={phoneUnreadCount > 0 ? '#E9EAEC' : '#383D42'}
              strokeWidth="1.5"
            />
            <polygon
              points="1222,695 1257,695 1267,721 1232,721"
              fill={phoneUnreadCount > 0 ? '#222529' : '#141619'}
            />
            <line x1="1235" y1="699" x2="1245" y2="699" stroke="#383D42" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="1234" y1="704" x2="1250" y2="704" stroke="#F2F2F0" strokeWidth="1.8" opacity="0.55" />
            {phoneUnreadCount > 0 ? (
              <>
                <line x1="1232" y1="710" x2="1254" y2="710" stroke="#E9EAEC" strokeWidth="2.2" opacity="0.95" />
                <line x1="1235" y1="715" x2="1250" y2="715" stroke="#6B94B8" strokeWidth="1.6" opacity="0.72" />
              </>
            ) : (
              <line x1="1234" y1="711" x2="1248" y2="711" stroke="#4FA373" strokeWidth="1.6" opacity="0.52" />
            )}
          </g>

          {/* Interactive Steaming Ceramic Mug on Matte Coaster */}
          <g
            onClick={
              interactiveProps
                ? () => {
                    soundEngine.playCeramicClink();
                    setSteamBurst((c) => c + 1);
                  }
                : undefined
            }
            className={interactiveProps ? 'cursor-pointer' : undefined}
          >
            {interactiveProps && (
              <title>{lang === 'en' ? 'Warm coffee mug' : 'Caneca de café quente'}</title>
            )}
            <ellipse cx="1309" cy="685" rx="22" ry="4.5" fill="#292D32" stroke="#111214" strokeWidth="1" />
            <rect x="1295" y="652" width="28" height="31" rx="2" fill="#ECEEF1" stroke="#858A90" strokeWidth="1.5" />
            <ellipse cx="1309" cy="654" rx="11.5" ry="2.5" fill="#222529" />
            <rect x="1299" y="661" width="20" height="8" fill="#383D42" />
            <path d="M1323 659 H1329 C1332 659 1332 673 1329 673 H1323" fill="none" stroke="#B4B7BA" strokeWidth="2.2" />
            {monitorLit && mode !== 'boot' && (
              <g
                key={steamBurst}
                stroke="#F2F2F0"
                strokeWidth="1.5"
                opacity={steamBurst > 0 ? 0.65 : 0.3}
                fill="none"
                strokeLinecap="round"
              >
                <path d="M1304 646 Q1299 634 1305 624" />
                <path d="M1313 645 Q1318 633 1312 622" />
              </g>
            )}
          </g>

          {/* Dynamic Case Folder Stack with Paper Sheets Peeking Out */}
          <g>
            {Array.from({ length: visibleFolders }).map((_, idx) => {
              const offsetY = idx * -5;
              const offsetX = idx * 4;
              const isLatest = idx === visibleFolders - 1;
              return (
                <g key={idx}>
                  <polygon
                    points={`${636 + offsetX},${692 + offsetY} ${670 + offsetX},${690 + offsetY} ${674 + offsetX},${696 + offsetY} ${634 + offsetX},${698 + offsetY}`}
                    fill={isLatest ? '#B4B7BA' : '#52565C'}
                  />
                  {isLatest && (
                    <polygon
                      points={`${624 + offsetX},${695 + offsetY} ${732 + offsetX},${689 + offsetY} ${738 + offsetX},${704 + offsetY} ${628 + offsetX},${710 + offsetY}`}
                      fill="#ECEEF1"
                      opacity="0.88"
                    />
                  )}
                  <polygon
                    points={`${615 + offsetX},${698 + offsetY} ${737 + offsetX},${691 + offsetY} ${749 + offsetX},${726 + offsetY} ${627 + offsetX},${733 + offsetY}`}
                    fill={isLatest ? '#383D42' : idx % 2 === 0 ? '#292D32' : '#222529'}
                    stroke="#111214"
                    strokeWidth="1.2"
                  />
                </g>
              );
            })}
          </g>

          {/* Interactive Curled Desk Note */}
          <g
            onClick={
              interactiveProps
                ? () => {
                    soundEngine.playPaperRustle();
                    if (onClickNote) {
                      onClickNote();
                    } else {
                      setNotePeekOpen((v) => !v);
                    }
                  }
                : undefined
            }
            className={interactiveProps ? 'cursor-pointer' : undefined}
          >
            {interactiveProps && (
              <title>{lang === 'en' ? 'Read desk note' : 'Ler recado na mesa'}</title>
            )}
            <polygon points="782,608 818,610 814,644 778,642" fill="#ECEEF1" stroke="#858A90" strokeWidth="1" />
            <polygon points="804,644 814,644 815,634" fill="#B4B7BA" opacity="0.8" />
            <line x1="786" y1="617" x2="810" y2="618" stroke="#222529" strokeWidth="1.4" />
            <line x1="785" y1="624" x2="806" y2="625" stroke="#222529" strokeWidth="1.4" />
            <line x1="784" y1="631" x2="801" y2="632" stroke="#52565C" strokeWidth="1.2" />
          </g>
        </svg>

        {interactiveProps && notePeekOpen && (
          <div className="absolute right-8 bottom-24 z-30 w-64 rounded-md bg-[#191B1E] border border-[#383D42] p-3.5 shadow-2xl text-xs text-[#F2F2F0]">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-semibold text-[#B4B7BA]">
                {lang === 'en' ? 'Bench Reminder' : 'Recado da Bancada'}
              </span>
              <button
                type="button"
                onClick={() => setNotePeekOpen(false)}
                className="text-[#858A90] hover:text-[#F2F2F0] font-semibold px-1 cursor-pointer"
              >
                ×
              </button>
            </div>
            <p className="font-editorial text-[13px] leading-relaxed text-[#F2F2F0]">
              {lang === 'en'
                ? '“Never judge by layout alone. Check the domain age, Pix recipient, and email SPF before clicking.”'
                : '“Nunca julgue só pela aparência. Confira idade do domínio, recebedor do Pix e SPF antes de clicar.”'}
            </p>
          </div>
        )}
      </div>

      {/* Subtle nocturnal vignette & optical grain */}
      {!isDeskView && (
        <div className="absolute inset-0 bg-gradient-to-r from-[#111214]/92 via-[#111214]/45 to-transparent pointer-events-none" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[#111214]/90 via-transparent to-[#111214]/45 pointer-events-none" />
      <div className="absolute inset-0 noir-grain opacity-45 pointer-events-none" />
    </div>
  );
}
