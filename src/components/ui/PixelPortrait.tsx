import { useEffect, useId, useState } from 'react';
import {
  resolveCharacterSpec,
  type PixelCharacterSpec,
  type PortraitMood,
} from '../../art/pixelPortraits';

interface PixelPortraitProps {
  characterId?: string;
  name?: string;
  imageUrl?: string | null;
  size?: number;
  rounded?: 'sm' | 'md' | 'full' | 'none';
  animateBlink?: boolean;
  expression?: PortraitMood;
  className?: string;
}

function IllustratedPortraitSvg({
  spec,
  blink,
  expression,
}: {
  spec: PixelCharacterSpec;
  blink: boolean;
  expression?: PortraitMood;
}) {
  const uid = useId().replace(/:/g, '');
  const mood: PortraitMood = expression ?? spec.expression;

  return (
    <svg
      viewBox="0 0 64 64"
      className="w-full h-full block"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`bg-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={spec.bgAccent} />
          <stop offset="100%" stopColor={spec.bgBase} />
        </linearGradient>
        <radialGradient id={`rim-${uid}`} cx="50%" cy="38%" r="55%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.11)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0)" />
        </radialGradient>
      </defs>

      {/* Studio backdrop */}
      <rect width="64" height="64" fill={`url(#bg-${uid})`} />
      <rect width="64" height="64" fill={`url(#rim-${uid})`} />

      {/* Back hair silhouettes */}
      {spec.hairStyle === 'waves_long' && (
        <g>
          <path
            d="M15 21 C11 36, 12 49, 14 58 L50 58 C52 49, 53 36, 49 21 C46 12, 18 12, 15 21 Z"
            fill={spec.hairColor}
          />
          <path
            d="M18 24 C16 36, 17 47, 19 55"
            stroke={spec.hairHighlight}
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
            opacity="0.65"
          />
        </g>
      )}
      {spec.hairStyle === 'locs' && (
        <g fill={spec.hairColor}>
          <rect x="13.5" y="18" width="3.8" height="35" rx="1.9" />
          <rect x="17.5" y="19" width="3.5" height="33" rx="1.75" fill={spec.hairHighlight} opacity="0.55" />
          <rect x="42.8" y="19" width="3.5" height="33" rx="1.75" fill={spec.hairHighlight} opacity="0.55" />
          <rect x="46.5" y="18" width="3.8" height="35" rx="1.9" />
        </g>
      )}
      {spec.hairStyle === 'bob' && (
        <path
          d="M15 22 C14 34, 15 44, 19 46 L45 46 C49 44, 50 34, 49 22 C47 12, 17 12, 15 22 Z"
          fill={spec.hairColor}
        />
      )}
      {spec.hairStyle === 'curly_full' && (
        <g fill={spec.hairColor}>
          <circle cx="20" cy="21" r="9.5" />
          <circle cx="44" cy="21" r="9.5" />
          <circle cx="26" cy="14.5" r="9" />
          <circle cx="38" cy="14.5" r="9" />
          <circle cx="32" cy="13" r="9.5" />
        </g>
      )}

      {/* Shoulders & outfit */}
      <path
        d="M6 64 C8 47.5, 16 45, 25.5 44.5 L38.5 44.5 C48 45, 56 47.5, 58 64 Z"
        fill={spec.outfitColor}
      />
      <path
        d="M9 64 C11 50, 18 46.2, 26 45.6 L38 45.6 C46 46.2, 53 50, 55 64"
        fill="none"
        stroke="rgba(255,255,255,0.09)"
        strokeWidth="1"
      />

      {spec.outfitStyle === 'hoodie' && (
        <g>
          <path
            d="M22 45.5 Q32 53 42 45.5"
            fill="none"
            stroke={spec.outfitTrim}
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.88"
          />
          <line x1="27.5" y1="49.5" x2="27.5" y2="61" stroke={spec.outfitTrim} strokeWidth="1.6" strokeLinecap="round" opacity="0.85" />
          <line x1="36.5" y1="49.5" x2="36.5" y2="61" stroke={spec.outfitTrim} strokeWidth="1.6" strokeLinecap="round" opacity="0.85" />
        </g>
      )}
      {(spec.outfitStyle === 'collar_shirt' || spec.outfitStyle === 'blazer') && (
        <g>
          <polygon points="24,44.5 32,59.5 40,44.5" fill={spec.outfitTrim} opacity="0.92" />
          <polygon points="23,44.5 28.5,51.5 25.5,54" fill={spec.outfitColor} opacity="0.4" />
          <polygon points="41,44.5 35.5,51.5 38.5,54" fill={spec.outfitColor} opacity="0.4" />
        </g>
      )}
      {(spec.outfitStyle === 'apron' || spec.outfitStyle === 'workshop_vest') && (
        <g fill={spec.outfitTrim} opacity="0.9">
          <rect x="20" y="47.5" width="3.5" height="16.5" rx="1.2" />
          <rect x="40.5" y="47.5" width="3.5" height="16.5" rx="1.2" />
          <path d="M23.5 54 H40.5 V64 H23.5 Z" opacity="0.45" />
        </g>
      )}
      {spec.outfitStyle === 'knit_sweater' && (
        <path
          d="M23 45 Q32 51 41 45"
          fill="none"
          stroke={spec.outfitTrim}
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.72"
        />
      )}

      {/* Neck */}
      <rect x="27" y="37" width="10" height="11" rx="4.5" fill={spec.skinShadow} />
      <path d="M27.5 40 Q32 42.5 36.5 40" fill="none" stroke={spec.skin} strokeWidth="2.5" opacity="0.55" />

      {/* Ears */}
      <ellipse cx="18.6" cy="29.5" rx="2.5" ry="4.1" fill={spec.skinShadow} />
      <ellipse cx="45.4" cy="29.5" rx="2.5" ry="4.1" fill={spec.skinShadow} />

      {spec.earrings && (
        <g fill="#FBBF24">
          <circle cx="18.2" cy="34.2" r="1.45" />
          <circle cx="45.8" cy="34.2" r="1.45" />
        </g>
      )}

      {/* Face contour */}
      <path
        d="M19.5 23.5 C19.5 14.5, 25 13.5, 32 13.5 C39 13.5, 44.5 14.5, 44.5 23.5 L44.2 31.5 C43.8 40, 38.2 43.2, 32 43.2 C25.8 43.2, 20.2 40, 19.8 31.5 Z"
        fill={spec.skin}
      />

      {/* Subtle cheekbone & nose shading */}
      <path
        d="M32 27.5 L31.2 33.4 Q32 34.6 33.4 33.4"
        fill="none"
        stroke={spec.skinShadow}
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.75"
      />
      <ellipse cx="24" cy="33" rx="2.4" ry="1.2" fill={spec.skinShadow} opacity="0.16" />
      <ellipse cx="40" cy="33" rx="2.4" ry="1.2" fill={spec.skinShadow} opacity="0.16" />

      {/* Beard / Facial hair */}
      {spec.beard && (
        <path
          d="M20.2 31 C20.6 40.5, 25.5 43.5, 32 43.5 C38.5 43.5, 43.4 40.5, 43.8 31 C41.5 34.8, 37 36.2, 32 35.8 C27 36.2, 22.5 34.8, 20.2 31 Z"
          fill={spec.hairColor}
          opacity="0.92"
        />
      )}

      {/* Eyes */}
      {blink ? (
        <g stroke={spec.eyeColor} strokeWidth="1.65" strokeLinecap="round">
          <path d="M23.5 28.4 Q26 29.4 28.5 28.4" fill="none" />
          <path d="M35.5 28.4 Q38 29.4 40.5 28.4" fill="none" />
        </g>
      ) : (
        <g>
          <ellipse cx="26" cy="28" rx="2.8" ry="2.2" fill="#F8FAFC" />
          <ellipse cx="38" cy="28" rx="2.8" ry="2.2" fill="#F8FAFC" />
          <circle cx="26.2" cy="28" r="1.65" fill={spec.eyeColor} />
          <circle cx="38.2" cy="28" r="1.65" fill={spec.eyeColor} />
          <circle cx="26.8" cy="27.4" r="0.6" fill="#FFFFFF" />
          <circle cx="38.8" cy="27.4" r="0.6" fill="#FFFFFF" />
        </g>
      )}

      {/* Eyebrows by mood */}
      <g stroke={spec.hairColor} strokeWidth="1.6" strokeLinecap="round" fill="none">
        {mood === 'worried' ? (
          <>
            <path d="M23 24.8 L28.5 23.4" />
            <path d="M35.5 23.4 L41 24.8" />
          </>
        ) : mood === 'alert' || mood === 'serious' ? (
          <>
            <path d="M23 23.5 L28.8 25" />
            <path d="M35.2 25 L41 23.5" />
          </>
        ) : (
          <>
            <path d="M23 24.2 Q26 23.2 28.8 24.2" />
            <path d="M35.2 24.2 Q38 23.2 41 24.2" />
          </>
        )}
      </g>

      {/* Mouth by mood */}
      <g stroke={spec.skinShadow} strokeWidth="1.6" strokeLinecap="round" fill="none">
        {mood === 'cheerful' || mood === 'warm' || mood === 'relieved' ? (
          <path d="M28.2 36.8 Q32 39.8 35.8 36.8" />
        ) : mood === 'worried' ? (
          <path d="M28.6 38.6 Q32 36.6 35.4 38.6" />
        ) : mood === 'alert' ? (
          <line x1="28.6" y1="37.6" x2="35.4" y2="37.6" />
        ) : (
          <path d="M29.2 37.5 Q32 38.2 34.8 37.5" />
        )}
      </g>

      {/* Top hair / headwear */}
      {spec.hairStyle === 'bun' ? (
        <g fill={spec.hairColor}>
          <circle cx="32" cy="9.5" r="6.2" />
          <path d="M29 8.5 Q32 7 35 8.5" stroke={spec.hairHighlight} strokeWidth="1.3" fill="none" />
          <path d="M19 23.5 C19 12, 26 11.5, 32 11.5 C38 11.5, 45 12, 45 23.5 C38 18, 26 18, 19 23.5 Z" />
        </g>
      ) : spec.hairStyle === 'cap_forward' ? (
        <g>
          <path d="M18.5 21 C18.5 10.5, 25 9.5, 32 9.5 C39 9.5, 45.5 10.5, 45.5 21 Z" fill="#0284C7" />
          <rect x="17.5" y="17.5" width="32" height="4.2" rx="2.1" fill="#0369A1" />
          <path d="M24 14.2 H34" stroke="#7DD3FC" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      ) : spec.hairStyle === 'beanie' ? (
        <g>
          <path d="M18.5 20 C18.5 10, 25 9, 32 9 C39 9, 45.5 10, 45.5 20 Z" fill="#5B21B6" />
          <rect x="17.5" y="16.2" width="29" height="4.8" rx="2.4" fill="#7C3AED" />
          <line x1="21" y1="18.6" x2="43" y2="18.6" stroke="#C4B5FD" strokeWidth="1.1" opacity="0.6" />
        </g>
      ) : spec.hairStyle === 'fade' ? (
        <g>
          <path
            d="M20 21 C20 12.5, 25.5 11, 32 11 C38.5 11, 44 12.5, 44 21 C38 17.5, 26 17.5, 20 21 Z"
            fill={spec.hairColor}
          />
          <path d="M25 14 Q32 12.5 39 14" stroke={spec.hairHighlight} strokeWidth="1.8" strokeLinecap="round" fill="none" />
        </g>
      ) : spec.hairStyle === 'messy_tech' ? (
        <g>
          <path
            d="M18 24 C18 11, 25 10.5, 32 10.5 C39 10.5, 46 11, 46 24 L41.5 18.5 L36 22 L31.5 17.2 L26 21.8 L22 18.5 Z"
            fill={spec.hairColor}
          />
          <path d="M24 13.5 Q31 11.5 37 14" stroke={spec.hairHighlight} strokeWidth="1.6" strokeLinecap="round" fill="none" />
        </g>
      ) : spec.hairStyle === 'curly_full' ? (
        <g>
          <path
            d="M18 22 C18 12, 24.5 11, 32 11 C39.5 11, 46 12, 46 22 C41 18.5, 36.5 19.5, 32 18 C27.5 19.5, 23 18.5, 18 22 Z"
            fill={spec.hairColor}
          />
          <circle cx="25" cy="14" r="2.2" fill={spec.hairHighlight} opacity="0.55" />
          <circle cx="38" cy="14" r="2.2" fill={spec.hairHighlight} opacity="0.55" />
        </g>
      ) : (
        <g>
          <path
            d="M19 23.5 C19 11.5, 25 11, 32 11 C39 11, 45 11.5, 45 23.5 C39 17.5, 34 18.5, 29 17.2 C25 16.5, 21.5 19.5, 19 23.5 Z"
            fill={spec.hairColor}
          />
          <path d="M24 14 Q32 12.2 39 14.5" stroke={spec.hairHighlight} strokeWidth="1.6" strokeLinecap="round" fill="none" opacity="0.8" />
        </g>
      )}

      {/* Glasses */}
      {spec.glasses === 'round' && (
        <g fill="none" stroke="#E2E8F0" strokeWidth="1.45">
          <circle cx="26" cy="28" r="4.5" fill="rgba(255,255,255,0.04)" />
          <circle cx="38" cy="28" r="4.5" fill="rgba(255,255,255,0.04)" />
          <line x1="30.5" y1="27.6" x2="33.5" y2="27.6" />
          <line x1="19.5" y1="27.4" x2="21.5" y2="27.4" />
          <line x1="42.5" y1="27.4" x2="44.5" y2="27.4" />
        </g>
      )}
      {spec.glasses === 'square' && (
        <g fill="none" stroke="#E2E8F0" strokeWidth="1.45">
          <rect x="21.3" y="24.3" width="9.4" height="7.4" rx="1.8" fill="rgba(255,255,255,0.04)" />
          <rect x="33.3" y="24.3" width="9.4" height="7.4" rx="1.8" fill="rgba(255,255,255,0.04)" />
          <line x1="30.7" y1="27.5" x2="33.3" y2="27.5" />
          <line x1="19.5" y1="27.3" x2="21.3" y2="27.3" />
          <line x1="42.7" y1="27.3" x2="44.5" y2="27.3" />
        </g>
      )}

      {/* Studio Headset */}
      {spec.headset && (
        <g>
          <path
            d="M16.5 26 C16.5 14.5, 23 10.2, 32 10.2 C41 10.2, 47.5 14.5, 47.5 26"
            fill="none"
            stroke="#64748B"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <rect x="14.5" y="24.5" width="4.2" height="9" rx="2.1" fill="#0EA5E9" stroke="#BAE6FD" strokeWidth="0.7" />
          <rect x="45.3" y="24.5" width="4.2" height="9" rx="2.1" fill="#0EA5E9" stroke="#BAE6FD" strokeWidth="0.7" />
          <path d="M16.5 33.5 Q18 37.5 23 37.5" fill="none" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}

export function PixelPortrait({
  characterId,
  name,
  imageUrl,
  size = 40,
  rounded = 'md',
  animateBlink = false,
  expression,
  className = '',
}: PixelPortraitProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    if (!animateBlink) return;
    const id = window.setInterval(() => {
      setBlink(true);
      window.setTimeout(() => setBlink(false), 160);
    }, 3800);
    return () => window.clearInterval(id);
  }, [animateBlink]);

  const spec = resolveCharacterSpec(characterId, name);
  const radiusClass =
    rounded === 'full'
      ? 'rounded-full'
      : rounded === 'md'
        ? 'rounded-md'
        : rounded === 'sm'
          ? 'rounded-sm'
          : 'rounded-none';

  return (
    <div
      style={{ width: size, height: size }}
      className={`shrink-0 overflow-hidden border border-[#383D42] bg-[#111214] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors hover:border-[#4A5058] ${radiusClass} ${className}`}
    >
      {imageUrl && !imgFailed ? (
        <img
          src={imageUrl}
          alt={name || spec.label}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <IllustratedPortraitSvg spec={spec} blink={blink} expression={expression} />
      )}
    </div>
  );
}
