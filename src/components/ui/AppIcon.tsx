import type { WindowId } from '../../types/game';

export type OSIconId = WindowId | 'personalize';

interface AppIconProps {
  id: OSIconId;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const SIZE_MAP: Record<NonNullable<AppIconProps['size']>, string> = {
  xs: 'w-4 h-4',
  sm: 'w-5 h-5',
  md: 'w-7 h-7',
  lg: 'w-9 h-9',
  xl: 'w-11 h-11',
};

/**
 * Contemporary silhouette-driven vector icon set for Mesa OS.
 * Each app carries a distinct, unmistakable tactile silhouette rather than generic uniform tiles.
 */
export function AppIcon({ id, size = 'md', className = '' }: AppIconProps) {
  const cls = `${SIZE_MAP[size]} shrink-0 select-none drop-shadow-[0_2px_5px_rgba(0,0,0,0.48)] ${className}`;

  switch (id) {
    case 'messages':
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <path
            d="M4.5 7.5C4.5 5.6 6.1 4 8 4H24C25.9 4 27.5 5.6 27.5 7.5V19.5C27.5 21.4 25.9 23 24 23H13.5L7 28V23H8C6.1 23 4.5 21.4 4.5 19.5V7.5Z"
            fill="#108860"
            stroke="#6EE7B7"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <rect x="9" y="9.6" width="13.5" height="2.4" rx="1.2" fill="#ECFDF5" />
          <rect x="9" y="14.3" width="9.5" height="2.4" rx="1.2" fill="#A7F3D0" />
        </svg>
      );

    case 'email':
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <g transform="rotate(-2.5 16 16)">
            <rect x="3" y="7" width="25" height="18" rx="2.5" fill="#ECEEF1" stroke="#64748B" strokeWidth="1.4" />
            <path d="M4.2 8.8L15.5 17.6L26.8 8.8" fill="none" stroke="#1E3A5F" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M4.5 23.2L11.5 16.5M26.5 23.2L19.5 16.5" stroke="#94A3B8" strokeWidth="1.25" strokeLinecap="round" />
          </g>
          <circle cx="25.2" cy="7.5" r="3.6" fill="#E05252" stroke="#ECEEF1" strokeWidth="1.2" />
        </svg>
      );

    case 'browser':
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <circle cx="16" cy="16" r="12" fill="#222529" stroke="#858A90" strokeWidth="1.45" />
          <ellipse cx="16" cy="16" rx="5.5" ry="12" fill="none" stroke="#B4B7BA" strokeWidth="1.15" />
          <line x1="4.5" y1="16" x2="27.5" y2="16" stroke="#B4B7BA" strokeWidth="1.15" />
          <polygon points="16,7.5 19.2,16 16,24.5 12.8,16" fill="#F2F2F0" opacity="0.94" />
          <polygon points="16,7.5 19.2,16 12.8,16" fill="#E05252" />
        </svg>
      );

    case 'social':
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <rect x="6" y="4" width="21" height="23" rx="3" fill="#4A1D4D" stroke="#F0ABFC" strokeWidth="1.2" transform="rotate(5 16 16)" />
          <rect x="4" y="5" width="21" height="23" rx="3" fill="#FAF5FF" stroke="#A21CAF" strokeWidth="1.45" />
          <rect x="6.5" y="7.5" width="16" height="12.5" rx="1.6" fill="#F3E8FF" />
          <circle cx="11.5" cy="12" r="2.2" fill="#D946EF" />
          <path d="M7 19.5L11.5 14.8L15 17.6L18.5 13.5L22 19.5H7Z" fill="#701A75" />
          <rect x="7" y="22.5" width="11" height="2" rx="1" fill="#86198F" />
        </svg>
      );

    case 'records':
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <rect x="5" y="4" width="22" height="24" rx="2.5" fill="#191B1E" stroke="#E9EAEC" strokeWidth="1.45" />
          <rect x="8.5" y="4" width="2.4" height="24" fill="#383D42" />
          <rect x="13" y="8" width="11" height="3" rx="0.8" fill="#E9EAEC" />
          <rect x="13" y="13.5" width="10" height="1.8" rx="0.8" fill="#B4B7BA" />
          <rect x="13" y="17.2" width="8" height="1.8" rx="0.8" fill="#858A90" />
          <circle cx="22.5" cy="22.5" r="4" fill="#E9EAEC" stroke="#17191C" strokeWidth="1" />
          <path d="M21 22.5L22.2 23.8L24.4 21.4" fill="none" stroke="#17191C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'videos':
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <rect x="3" y="6.5" width="26" height="19" rx="3.5" fill="#18121B" stroke="#FB7185" strokeWidth="1.45" />
          <rect x="5.5" y="9" width="21" height="14" rx="2" fill="#BE123C" />
          <polygon points="13.5,12.5 21,16 13.5,19.5" fill="#FFF1F2" />
          <rect x="9" y="26.5" width="14" height="1.8" rx="0.9" fill="#64748B" />
        </svg>
      );

    case 'files':
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <path
            d="M3.5 8.5C3.5 7.1 4.6 6 6 6H12.5L15 9H26C27.4 9 28.5 10.1 28.5 11.5V23.5C28.5 24.9 27.4 26 26 26H6C4.6 26 3.5 24.9 3.5 23.5V8.5Z"
            fill="#525860"
            stroke="#B4B7BA"
            strokeWidth="1.2"
          />
          <rect x="7" y="10.5" width="18" height="4" rx="1" fill="#ECEEF1" />
          <rect x="3.5" y="12.5" width="25" height="13.5" rx="2.5" fill="#858A90" stroke="#383D42" strokeWidth="1.2" />
          <rect x="9.5" y="17.5" width="13" height="2" rx="1" fill="#191B1E" />
        </svg>
      );

    case 'notes':
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <rect x="6" y="5" width="20" height="23" rx="2.5" fill="#ECEEF1" stroke="#4A5058" strokeWidth="1.4" />
          <rect x="6" y="5" width="20" height="4.5" rx="1.5" fill="#292D32" />
          <circle cx="10" cy="5.5" r="1.2" fill="#111214" />
          <circle cx="16" cy="5.5" r="1.2" fill="#111214" />
          <circle cx="22" cy="5.5" r="1.2" fill="#111214" />
          <line x1="9.5" y1="14" x2="22.5" y2="14" stroke="#222529" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="9.5" y1="18.2" x2="22.5" y2="18.2" stroke="#4A5058" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="9.5" y1="22.4" x2="17.5" y2="22.4" stroke="#4A5058" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'creator':
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <path d="M12 6C11 4.5 13 3.5 12 2.2M17 6C16 4.5 18 3.5 17 2.2" stroke="#B4B7BA" strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />
          <rect x="6" y="9" width="16" height="16" rx="3" fill="#222529" stroke="#B4B7BA" strokeWidth="1.5" />
          <path d="M22 12.5H25C26.7 12.5 27.5 13.8 27.5 16C27.5 18.2 26.7 19.5 25 19.5H22" fill="none" stroke="#B4B7BA" strokeWidth="1.8" />
          <path d="M11.5 14.5L9 17L11.5 19.5M16.5 14.5L19 17L16.5 19.5" fill="none" stroke="#E9EAEC" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="5" y="25.5" width="18" height="2" rx="1" fill="#858A90" opacity="0.6" />
        </svg>
      );

    case 'pulse':
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <rect x="4" y="4" width="24" height="24" rx="6" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.45" />
          <path
            d="M7.5 17H11.2L13.8 11.2L17.4 21.4L20.3 14.8L22.2 17H24.8"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="9.5" r="2.1" fill="#E0F2FE" />
        </svg>
      );

    case 'relance':
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <rect x="4" y="5" width="24" height="22" rx="6.5" fill="#2E1065" stroke="#E879F9" strokeWidth="1.45" />
          <circle cx="16" cy="16" r="6" fill="#4C1D95" stroke="#F5D0FE" strokeWidth="1.6" />
          <circle cx="16" cy="16" r="2.6" fill="#F0ABFC" />
          <circle cx="22.8" cy="10.2" r="1.5" fill="#FDE68A" />
        </svg>
      );

    case 'dossier':
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <rect x="5.5" y="5.5" width="21" height="23" rx="2.5" fill="#292D32" stroke="#4A5058" strokeWidth="1.3" />
          <rect x="7.5" y="7.5" width="17" height="19" rx="1.5" fill="#ECEEF1" />
          <rect x="11.5" y="3.5" width="9" height="4" rx="1.2" fill="#B4B7BA" stroke="#383D42" strokeWidth="1" />
          <rect x="10" y="11.5" width="12" height="2.2" fill="#17191C" />
          <rect x="10" y="15.8" width="11" height="1.8" fill="#4A5058" />
          <rect x="10" y="19.5" width="8" height="1.8" fill="#4A5058" />
        </svg>
      );

    case 'tools':
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <circle cx="13.5" cy="13.5" r="8.5" fill="#191B1E" stroke="#B4B7BA" strokeWidth="2.1" />
          <circle cx="13.5" cy="13.5" r="4.5" fill="none" stroke="#858A90" strokeWidth="1.1" strokeDasharray="2 2" />
          <circle cx="13.5" cy="13.5" r="1.6" fill="#E9EAEC" />
          <line x1="19.8" y1="19.8" x2="27" y2="27" stroke="#858A90" strokeWidth="3.6" strokeLinecap="round" />
          <line x1="20.4" y1="20.4" x2="26.5" y2="26.5" stroke="#E9EAEC" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'evidence':
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <g transform="rotate(-5 16 17)">
            <path d="M9 6H23L25 10V26H7V10L9 6Z" fill="#ECEEF1" stroke="#383D42" strokeWidth="1.4" strokeLinejoin="round" />
            <circle cx="16" cy="9.5" r="2.2" fill="#E05252" />
            <rect x="10.5" y="14.5" width="11" height="2" rx="1" fill="#191B1E" />
            <rect x="10.5" y="18.5" width="8.5" height="2" rx="1" fill="#4A5058" opacity="0.85" />
            <rect x="10.5" y="22.2" width="6" height="1.6" rx="0.8" fill="#858A90" opacity="0.7" />
          </g>
        </svg>
      );

    case 'notebook':
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <rect x="5" y="4" width="21.5" height="24" rx="2.5" fill="#191B1E" stroke="#858A90" strokeWidth="1.4" />
          <rect x="7.5" y="4" width="2.8" height="24" fill="#111214" />
          <rect x="12" y="7" width="12.5" height="18" rx="1.2" fill="#ECEEF1" />
          <line x1="14" y1="11.5" x2="22.5" y2="11.5" stroke="#222529" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="14" y1="15.5" x2="22.5" y2="15.5" stroke="#4A5058" strokeWidth="1.3" strokeLinecap="round" />
          <line x1="14" y1="19.5" x2="19.5" y2="19.5" stroke="#4A5058" strokeWidth="1.3" strokeLinecap="round" />
          <rect x="24.5" y="9" width="3" height="5" rx="0.8" fill="#E9EAEC" />
          <rect x="24.5" y="15.5" width="3" height="4.5" rx="0.8" fill="#4FA373" />
        </svg>
      );

    case 'settings':
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <rect x="4" y="4" width="24" height="24" rx="5.5" fill="#191B1E" stroke="#383D42" strokeWidth="1.4" />
          <path
            d="M16 9.5L17.4 11.4L19.7 11.1L20.3 13.3L22.4 14.3L21.7 16.5L22.4 18.7L20.3 19.7L19.7 21.9L17.4 21.6L16 23.5L14.6 21.6L12.3 21.9L11.7 19.7L9.6 18.7L10.3 16.5L9.6 14.3L11.7 13.3L12.3 11.1L14.6 11.4L16 9.5Z"
            fill="#292D32"
            stroke="#F2F2F0"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="16.5" r="2.7" fill="#E9EAEC" stroke="#111214" strokeWidth="1" />
        </svg>
      );

    case 'personalize':
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <rect x="4" y="6" width="24" height="16.5" rx="2.5" fill="#191B1E" stroke="#B4B7BA" strokeWidth="1.45" />
          <path d="M6.5 20L12.5 13.5L17 17.5L21 14L25.5 20H6.5Z" fill="#4A5058" />
          <circle cx="21" cy="10.8" r="1.8" fill="#E9EAEC" />
          <rect x="11.5" y="24" width="9" height="2.4" rx="1.2" fill="#B4B7BA" />
        </svg>
      );
  }
}
