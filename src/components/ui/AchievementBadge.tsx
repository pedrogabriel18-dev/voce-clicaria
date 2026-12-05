interface AchievementBadgeProps {
  id: string;
  unlocked: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function AchievementBadge({ id, unlocked, size = 'md' }: AchievementBadgeProps) {
  const dim = size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-12 h-12' : 'w-10 h-10';
  const fill = unlocked ? '#E9EAEC' : '#565B62';
  const mutedFill = unlocked ? '#B4B7BA' : '#45494F';
  const bg = unlocked ? '#222529' : '#111214';
  const ring = unlocked ? '#383D42' : 'rgba(255,255,255,0.08)';

  return (
    <div
      className={`${dim} rounded-md flex items-center justify-center shrink-0 transition-opacity ${
        unlocked ? 'opacity-100' : 'opacity-45 grayscale'
      }`}
      style={{
        backgroundColor: bg,
        border: `1px solid ${ring}`,
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 28 28" className="w-4/5 h-4/5" shapeRendering="crispEdges">
        {id === 'first-case' && (
          <>
            <rect x="6" y="4" width="16" height="20" fill="#ECEEF1" />
            <rect x="9" y="3" width="10" height="3" fill={mutedFill} />
            <rect x="9" y="9" width="10" height="2" fill="#222529" />
            <rect x="9" y="13" width="8" height="2" fill="#858A90" />
            <rect x="11" y="17" width="8" height="4" fill="#292D32" />
          </>
        )}
        {id === 'sharp-eye' && (
          <>
            <circle cx="12" cy="12" r="6" fill="none" stroke={fill} strokeWidth="2.2" />
            <circle cx="12" cy="12" r="2.2" fill="#F2F2F0" />
            <line x1="16.5" y1="16.5" x2="23" y2="23" stroke={mutedFill} strokeWidth="2.8" strokeLinecap="round" />
          </>
        )}
        {id === 'evidence-curator' && (
          <>
            <polygon points="14,3 17,10 24,10 18.5,14.5 20.5,22 14,17.5 7.5,22 9.5,14.5 4,10 11,10" fill={fill} />
            <rect x="11" y="11" width="6" height="6" fill="#191B1E" />
            <rect x="12.5" y="12.5" width="3" height="3" fill="#B4B7BA" />
          </>
        )}
        {id === 'cross-examiner' && (
          <>
            <rect x="4" y="6" width="9" height="11" fill="#ECEEF1" />
            <rect x="15" y="11" width="9" height="11" fill="#B4B7BA" />
            <line x1="10" y1="11" x2="18" y2="16" stroke="#17191C" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="14" cy="13.5" r="2.5" fill={fill} />
          </>
        )}
        {id === 'verified-not-paranoid' && (
          <>
            <path d="M14 4L23 8V14C23 19.5 19 23 14 25C9 23 5 19.5 5 14V8L14 4Z" fill="#17241D" stroke={unlocked ? '#4FA373' : '#565B62'} strokeWidth="2" />
            <path d="M10 14.5L13 17.5L18.5 11.5" fill="none" stroke={unlocked ? '#A7F3D0' : '#858A90'} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}
        {id === 'easter-egg-hunter' && (
          <>
            <rect x="6" y="7" width="16" height="15" rx="2" fill="#E9EAEC" />
            <circle cx="11" cy="12" r="1.5" fill="#17191C" />
            <circle cx="17" cy="12" r="1.5" fill="#17191C" />
            <path d="M10 17C12 19 16 19 18 17" fill="none" stroke="#17191C" strokeWidth="1.8" strokeLinecap="round" />
            <rect x="12" y="3" width="4" height="4" fill={mutedFill} />
          </>
        )}
        {id === 'honest-doubt' && (
          <>
            <line x1="14" y1="5" x2="14" y2="23" stroke={fill} strokeWidth="2" />
            <line x1="6" y1="9" x2="22" y2="9" stroke={fill} strokeWidth="2" />
            <polygon points="6,9 3.5,16 8.5,16" fill={mutedFill} />
            <polygon points="22,9 19.5,16 24.5,16" fill={mutedFill} />
            <rect x="10" y="22" width="8" height="2.2" fill={fill} />
          </>
        )}
        {id === 'campaign-master' && (
          <>
            <rect x="4" y="8" width="20" height="15" rx="2" fill="#383D42" stroke={fill} strokeWidth="1.5" />
            <rect x="7" y="5" width="7" height="3" fill={mutedFill} />
            <rect x="8" y="13" width="12" height="4" fill="#111214" />
            <rect x="10" y="14.2" width="8" height="1.5" fill="#E9EAEC" />
          </>
        )}
        {id === 'source-verifier' && (
          <>
            <rect x="4" y="6" width="20" height="16" rx="2.5" fill="#191B1E" stroke={fill} strokeWidth="1.6" />
            <polygon points="12,10 19,14 12,18" fill={fill} />
            <rect x="6" y="20" width="16" height="1.5" fill="#858A90" />
          </>
        )}
        {id === 'archive-detective' && (
          <>
            <rect x="5" y="4" width="12" height="16" rx="1.5" fill="#ECEEF1" stroke={mutedFill} strokeWidth="1.4" />
            <rect x="11" y="8" width="12" height="16" rx="1.5" fill="#D2D5DA" stroke={fill} strokeWidth="1.4" />
            <line x1="13" y1="13" x2="20" y2="13" stroke="#17191C" strokeWidth="1.6" />
            <line x1="13" y1="17" x2="18" y2="17" stroke="#17191C" strokeWidth="1.6" />
          </>
        )}
        {id === 'full-season' && (
          <>
            <circle cx="14" cy="14" r="9.5" fill="#191B1E" stroke={fill} strokeWidth="2" />
            <polygon points="14,7 16,11.5 21,12 17.3,15.3 18.4,20 14,17.4 9.6,20 10.7,15.3 7,12 12,11.5" fill={fill} />
          </>
        )}
      </svg>
    </div>
  );
}
