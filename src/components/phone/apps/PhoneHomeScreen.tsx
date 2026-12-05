import { ArrowRight, BellOff } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useTranslation } from '../../../i18n';
import type { PhoneAppId, PhoneTaskItem } from '../../../types/game';
import { PhoneAppIcon } from '../PhoneIcons';

interface PhoneHomeScreenProps {
  unreadMessagesCount: number;
  unreadNotificationsCount: number;
  activeTasksCount: number;
  unopenedSnapsCount?: number;
  silentMode: boolean;
  topTask?: PhoneTaskItem;
  onOpenApp: (app: PhoneAppId) => void;
}

export function PhoneHomeScreen({
  unreadMessagesCount,
  unreadNotificationsCount,
  activeTasksCount,
  unopenedSnapsCount = 0,
  silentMode,
  topTask,
  onOpenApp,
}: PhoneHomeScreenProps) {
  const { lang, t } = useTranslation();
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 15000);
    return () => window.clearInterval(id);
  }, []);

  const clockTime = now.toLocaleTimeString(lang === 'en' ? 'en-US' : 'pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  });
  const clockDate = now.toLocaleDateString(lang === 'en' ? 'en-US' : 'pt-BR', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
  });

  const gridApps: Array<{
    id: Exclude<PhoneAppId, 'home'>;
    label: string;
    badge?: number;
  }> = [
    {
      id: 'calls',
      label: t.phone.appLabels.calls,
    },
    {
      id: 'email',
      label: t.phone.appLabels.email,
    },
    {
      id: 'gallery',
      label: t.phone.appLabels.gallery,
    },
    {
      id: 'social',
      label: t.phone.appLabels.social,
    },
    {
      id: 'pulse',
      label: t.phone.appLabels.pulse,
    },
    {
      id: 'relance',
      label: t.phone.appLabels.relance,
      badge: unopenedSnapsCount > 0 ? unopenedSnapsCount : undefined,
    },
    {
      id: 'contacts',
      label: t.phone.appLabels.contacts,
    },
    {
      id: 'tasks',
      label: t.phone.appLabels.tasks,
      badge: activeTasksCount > 0 ? activeTasksCount : undefined,
    },
  ];

  const dockApps: Array<{
    id: Exclude<PhoneAppId, 'home'>;
    label: string;
    badge?: number;
  }> = [
    {
      id: 'messages',
      label: t.phone.appLabels.messages,
      badge: unreadMessagesCount > 0 ? unreadMessagesCount : undefined,
    },
    {
      id: 'browser',
      label: t.phone.appLabels.browser,
    },
    {
      id: 'notifications',
      label: t.phone.appLabels.notifications,
      badge: unreadNotificationsCount > 0 ? unreadNotificationsCount : undefined,
    },
    {
      id: 'settings',
      label: t.phone.appLabels.settings,
    },
  ];

  return (
    <div className="h-full flex flex-col justify-between p-3.5 select-none">
      <div className="space-y-3.5">
        {/* Live Pocket Clock & Status Widget */}
        <div className="rounded-2xl bg-[#191B1E]/90 backdrop-blur-sm border border-[#383D42] px-3.5 py-3 space-y-1 shadow-xs">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#858A90]">
              {t.phone.deviceName} · Mesa OS
            </p>
            {silentMode && (
              <span className="inline-flex items-center gap-1 text-[10px] font-mono text-[#D97B43]">
                <BellOff className="w-3 h-3" aria-hidden="true" />
                <span>{t.phone.silentLabel}</span>
              </span>
            )}
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-mono text-2xl font-bold tracking-tight text-[#F2F2F0] tabular-nums">
              {clockTime}
            </span>
            <span className="text-[11px] font-mono text-[#858A90] capitalize">{clockDate}</span>
          </div>
          <p className="text-[11px] text-[#B4B7BA] leading-snug">{t.phone.homeSubtitle}</p>
        </div>

        {/* Live Quick Focus Strip */}
        {topTask && (
          <button
            type="button"
            onClick={() => onOpenApp('tasks')}
            className="w-full text-left p-3 rounded-2xl bg-[#191B1E]/90 hover:bg-[#222529] border border-[#383D42] transition-colors cursor-pointer group"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-mono uppercase tracking-[0.12em] text-[#B4B7BA]">
                {t.phone.appLabels.tasks}
              </span>
              <ArrowRight
                className="w-3.5 h-3.5 text-[#858A90] group-hover:translate-x-0.5 transition-transform"
                aria-hidden="true"
              />
            </div>
            <p className="text-xs font-medium text-[#F2F2F0] truncate mt-1">{topTask.title}</p>
          </button>
        )}

        {/* Secondary App Grid */}
        <div className="grid grid-cols-4 gap-x-1.5 gap-y-2 pt-0.5">
          {gridApps.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenApp(item.id)}
              className="group relative flex flex-col items-center gap-1.5 py-1.5 rounded-xl hover:bg-white/[0.06] active:scale-[0.97] transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <div className="relative">
                <PhoneAppIcon app={item.id} size={40} />
                {item.badge !== undefined && (
                  <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#E05252] text-white font-mono tabular-nums text-[10px] font-bold flex items-center justify-center ring-2 ring-[#111214]">
                    {item.badge > 99 ? '99+' : item.badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-medium text-[#B4B7BA] group-hover:text-[#F2F2F0] tracking-tight text-center leading-tight truncate max-w-full px-0.5">
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Bottom Translucent Mobile Dock */}
      <div className="rounded-2xl bg-[#191B1E]/85 backdrop-blur-md border border-[#383D42] px-2 py-2 grid grid-cols-4 gap-1 shadow-lg">
        {dockApps.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onOpenApp(item.id)}
            aria-label={item.label}
            title={item.label}
            className="group relative flex flex-col items-center justify-center gap-1 py-1 rounded-xl hover:bg-white/[0.08] active:scale-[0.96] transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <div className="relative">
              <PhoneAppIcon app={item.id} size={42} />
              {item.badge !== undefined && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#E05252] text-white font-mono tabular-nums text-[10px] font-bold flex items-center justify-center ring-2 ring-[#111214]">
                  {item.badge > 99 ? '99+' : item.badge}
                </span>
              )}
            </div>
            <span className="text-[9.5px] font-medium text-[#B4B7BA] group-hover:text-[#F2F2F0] truncate max-w-full px-0.5">
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
