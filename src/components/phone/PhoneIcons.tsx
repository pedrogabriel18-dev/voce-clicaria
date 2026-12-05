import type { PhoneAppId } from '../../types/game';

interface PhoneAppIconProps {
  app: Exclude<PhoneAppId, 'home'>;
  size?: number;
}

export function PhoneAppIcon({ app, size = 44 }: PhoneAppIconProps) {
  switch (app) {
    case 'messages':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 44 44"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect width="44" height="44" rx="11" fill="#11382B" stroke="#22C55E" strokeOpacity="0.4" />
          <path
            d="M12 15.5C12 13.84 13.34 12.5 15 12.5H29C30.66 12.5 32 13.84 32 15.5V25.5C32 27.16 30.66 28.5 29 28.5H20.5L15 32.5V28.5C13.34 28.5 12 27.16 12 25.5V15.5Z"
            fill="#22C55E"
            fillOpacity="0.18"
            stroke="#4ADE80"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="18" cy="20.5" r="1.4" fill="#86EFAC" />
          <circle cx="22" cy="20.5" r="1.4" fill="#86EFAC" />
          <circle cx="26" cy="20.5" r="1.4" fill="#86EFAC" />
        </svg>
      );

    case 'social':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 44 44"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect width="44" height="44" rx="11" fill="#1E1B4B" stroke="#818CF8" strokeOpacity="0.45" />
          <circle cx="18" cy="18.5" r="3.4" stroke="#C7D2FE" strokeWidth="1.7" fill="#6366F1" fillOpacity="0.22" />
          <circle cx="27.5" cy="19.5" r="2.6" stroke="#A5B4FC" strokeWidth="1.5" />
          <path
            d="M11.5 29.5C12.2 26 15 24.4 18 24.4C21 24.4 23.8 26 24.5 29.5"
            stroke="#C7D2FE"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M25.5 25.2C28 25.3 30.2 26.6 31 29.3"
            stroke="#A5B4FC"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'contacts':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 44 44"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect width="44" height="44" rx="11" fill="#17253B" stroke="#38BDF8" strokeOpacity="0.38" />
          <circle cx="22" cy="17" r="4.5" stroke="#7DD3FC" strokeWidth="1.8" fill="#38BDF8" fillOpacity="0.18" />
          <path
            d="M13.5 30.5C14.2 26.5 17.6 24.5 22 24.5C26.4 24.5 29.8 26.5 30.5 30.5"
            stroke="#7DD3FC"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'notifications':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 44 44"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect width="44" height="44" rx="11" fill="#2E1B16" stroke="#F59E0B" strokeOpacity="0.42" />
          <path
            d="M22 12C17.8 12 15 15 15 19.2V24.5L13 27.5H31L29 24.5V19.2C29 15 26.2 12 22 12Z"
            fill="#F59E0B"
            fillOpacity="0.2"
            stroke="#FBBF24"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M19.5 30C20.1 31.3 21 32 22 32C23 32 23.9 31.3 24.5 30" stroke="#FBBF24" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'tasks':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 44 44"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect width="44" height="44" rx="11" fill="#1F2430" stroke="#A78BFA" strokeOpacity="0.4" />
          <rect x="13" y="13" width="18" height="18" rx="4" stroke="#C4B5FD" strokeWidth="1.8" fill="#8B5CF6" fillOpacity="0.16" />
          <path d="M17.5 22L20.5 25L26.8 18.5" stroke="#DDD6FE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'browser':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 44 44"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect width="44" height="44" rx="11" fill="#112734" stroke="#22D3EE" strokeOpacity="0.4" />
          <circle cx="22" cy="22" r="9.5" stroke="#67E8F9" strokeWidth="1.8" fill="#06B6D4" fillOpacity="0.15" />
          <ellipse cx="22" cy="22" rx="4.2" ry="9.5" stroke="#67E8F9" strokeWidth="1.4" />
          <path d="M13 22H31" stroke="#67E8F9" strokeWidth="1.4" />
        </svg>
      );

    case 'settings':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 44 44"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect width="44" height="44" rx="11" fill="#1B1F27" stroke="#94A3B8" strokeOpacity="0.38" />
          <circle cx="22" cy="22" r="4" stroke="#E2E8F0" strokeWidth="1.8" />
          <path
            d="M22 12.5V15.2M22 28.8V31.5M12.5 22H15.2M28.8 22H31.5M15.3 15.3L17.2 17.2M26.8 26.8L28.7 28.7M28.7 15.3L26.8 17.2M17.2 26.8L15.3 28.7"
            stroke="#CBD5E1"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'calls':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 44 44"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect width="44" height="44" rx="11" fill="#112E22" stroke="#10B981" strokeOpacity="0.45" />
          <path
            d="M15.5 14C14.7 14 14 14.7 14 15.6C14 23.8 20.2 30 28.4 30C29.3 30 30 29.3 30 28.5V25.2C30 24.5 29.5 23.9 28.8 23.8L25.4 23.1C24.8 23 24.2 23.2 23.9 23.7L22.6 25.3C19.9 23.9 18.1 22.1 16.7 19.4L18.3 18.1C18.8 17.8 19 17.2 18.9 16.6L18.2 13.2C18.1 12.5 17.5 12 16.8 12"
            fill="#10B981"
            fillOpacity="0.2"
            stroke="#6EE7B7"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'gallery':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 44 44"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect width="44" height="44" rx="11" fill="#291A2E" stroke="#E879F9" strokeOpacity="0.42" />
          <rect x="11.5" y="13.5" width="21" height="17" rx="3" stroke="#F5D0FE" strokeWidth="1.7" fill="#C026D3" fillOpacity="0.16" />
          <circle cx="17.5" cy="19" r="2" fill="#F5D0FE" />
          <path d="M13 28L19.5 22L24.5 26L28 23L31 28" stroke="#F0ABFC" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'email':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 44 44"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect width="44" height="44" rx="11" fill="#132245" stroke="#60A5FA" strokeOpacity="0.45" />
          <rect x="11" y="14" width="22" height="16" rx="2.5" stroke="#93C5FD" strokeWidth="1.7" fill="#3B82F6" fillOpacity="0.18" />
          <path d="M12.5 15.5L22 23L31.5 15.5" stroke="#BFDBFE" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'pulse':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 44 44"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect width="44" height="44" rx="11" fill="#0F172A" stroke="#38BDF8" strokeOpacity="0.5" />
          <path
            d="M11 23H15.5L19 14.5L23.8 29.5L27.8 20L30.2 23H33.5"
            stroke="#38BDF8"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="32.5" cy="12.5" r="2.2" fill="#E0F2FE" />
        </svg>
      );

    case 'relance':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 44 44"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect width="44" height="44" rx="11" fill="#2E1065" stroke="#E879F9" strokeOpacity="0.52" />
          <circle cx="22" cy="22" r="8.2" fill="#581C87" stroke="#F5D0FE" strokeWidth="1.8" />
          <circle cx="22" cy="22" r="3.4" fill="#F0ABFC" />
          <circle cx="31.5" cy="13.5" r="1.8" fill="#FDE68A" />
        </svg>
      );
  }
}

export function HandsetTrayIcon({ active }: { active?: boolean }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        x="4"
        y="1.5"
        width="8"
        height="13"
        rx="1.8"
        stroke="currentColor"
        strokeWidth="1.4"
        fill={active ? 'currentColor' : 'none'}
        fillOpacity={active ? 0.16 : 0}
      />
      <line x1="6.8" y1="3.4" x2="9.2" y2="3.4" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
      <circle cx="8" cy="12.2" r="0.7" fill="currentColor" />
    </svg>
  );
}
