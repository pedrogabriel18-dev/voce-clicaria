import { useGameStore } from '../../store/useGameStore';

interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
}

export function BrandMark({ size = 'md', showWordmark = true }: BrandMarkProps) {
  const lang = useGameStore((s) => s.settings.language);

  const dimension = size === 'sm' ? 'w-7 h-7' : size === 'lg' ? 'w-12 h-12' : 'w-9 h-9';
  const textSize = size === 'sm' ? 'text-base' : size === 'lg' ? 'text-2xl' : 'text-lg';

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div
        className={`${dimension} rounded-sm border border-[#383D42] bg-gradient-to-b from-[#222529] to-[#191B1E] shrink-0 flex items-center justify-center shadow-[inset_0_1px_0_rgba(242,242,240,0.08),0_4px_12px_rgba(0,0,0,0.4)]`}
      >
        <svg viewBox="0 0 40 40" className="w-full h-full p-1.5" fill="none" aria-hidden="true">
          <rect
            x="4"
            y="4"
            width="32"
            height="32"
            rx="1.5"
            stroke="rgba(242,242,240,0.16)"
            strokeWidth="1"
          />
          <circle
            cx="20"
            cy="20"
            r="9.5"
            stroke="#B4B7BA"
            strokeOpacity="0.48"
            strokeWidth="1"
            strokeDasharray="2.5 2.5"
          />
          <path
            d="M20 5.5V9M20 31V34.5M5.5 20H9M31 20H34.5"
            stroke="#E9EAEC"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M14.8 11.2L27.8 19.4L21.1 21.7L18.7 28.4L14.8 11.2Z"
            fill="#F2F2F0"
            stroke="#111214"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <circle cx="29.5" cy="10.5" r="2.2" fill="#E9EAEC" />
        </svg>
      </div>

      {showWordmark && (
        <span
          className={`font-display font-semibold tracking-tight text-[#F2F2F0] whitespace-nowrap ${textSize}`}
        >
          {lang === 'en' ? (
            <>
              Would You Click<span className="text-[#B4B7BA]">?</span>
            </>
          ) : (
            <>
              Você Clicaria<span className="text-[#B4B7BA]">?</span>
            </>
          )}
        </span>
      )}
    </div>
  );
}
