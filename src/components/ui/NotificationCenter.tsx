import { Bell, BellOff, CheckCheck, ExternalLink, RefreshCw, Settings } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from '../../i18n';
import { useGameStore } from '../../store/useGameStore';
import { AppIcon } from './AppIcon';

export function NotificationCenter() {
  const isOpen = useGameStore((s) => s.isNotificationDrawerOpen);
  const setOpen = useGameStore((s) => s.setNotificationDrawerOpen);
  const notificationSettings = useGameStore((s) => s.notificationSettings);
  const updateNotificationSettings = useGameStore((s) => s.updateNotificationSettings);
  const history = useGameStore((s) => s.worldState.notificationHistory);
  const markAllRead = useGameStore((s) => s.markAllNotificationsRead);
  const triggerNextEligibleEvent = useGameStore((s) => s.triggerNextEligibleEvent);
  const openNotificationTarget = useGameStore((s) => s.openNotificationTarget);
  const pushNotification = useGameStore((s) => s.pushNotification);
  const openWindow = useGameStore((s) => s.openWindow);
  const { lang, t } = useTranslation();

  const [filterMode, setFilterMode] = useState<'all' | 'unread'>('all');

  const unreadCount = history.filter((h) => !h.read).length;
  const visibleItems =
    filterMode === 'unread' ? history.filter((h) => !h.read) : history;

  const formatTime = (iso: string) => {
    try {
      const date = new Date(iso);
      if (Number.isNaN(date.getTime())) return '';
      return date.toLocaleTimeString(lang === 'en' ? 'en-US' : 'pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return '';
    }
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setOpen(!isOpen);
        }}
        aria-label={t.notifications.drawerTitle}
        className={`relative p-1.5 rounded-md transition-colors cursor-pointer ${
          isOpen
            ? 'bg-[#E9EAEC] text-[#17191C]'
            : 'text-[#858A90] hover:text-[#F2F2F0] hover:bg-[#292D32]'
        }`}
      >
        {notificationSettings.quietMode ? (
          <BellOff className="w-3.5 h-3.5" aria-hidden="true" />
        ) : (
          <Bell className="w-3.5 h-3.5" aria-hidden="true" />
        )}
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 min-w-[15px] h-[15px] px-1 bg-[#E05252] text-white font-mono tabular-nums text-[9px] font-bold flex items-center justify-center rounded-full">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute bottom-12 right-0 w-88 max-w-[calc(100vw-2rem)] bg-[#191B1E]/98 backdrop-blur-md border border-[#383D42] rounded-lg shadow-2xl z-50 flex flex-col max-h-[460px] overflow-hidden text-[#F2F2F0]"
        >
          <div className="px-4 py-3 border-b border-[#383D42] bg-[#222529] flex items-center justify-between gap-2">
            <div>
              <h3 className="text-xs font-semibold text-[#F2F2F0]">{t.notifications.drawerTitle}</h3>
              <p className="text-[11px] text-[#858A90]">
                {notificationSettings.quietMode
                  ? t.settings.notifQuietMode
                  : lang === 'en'
                    ? 'Simulated network updates'
                    : 'Atualizações da rede simulada'}
              </p>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() =>
                  updateNotificationSettings({ quietMode: !notificationSettings.quietMode })
                }
                className={`px-2 py-1 rounded-md text-[11px] font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                  notificationSettings.quietMode
                    ? 'bg-[#E9EAEC] text-[#17191C] border-[#E9EAEC] font-semibold'
                    : 'bg-transparent text-[#B4B7BA] border-[#383D42] hover:text-[#F2F2F0] hover:bg-[#292D32]'
                }`}
              >
                {notificationSettings.quietMode
                  ? lang === 'en'
                    ? 'Quiet'
                    : 'Silencioso'
                  : t.settings.freqNormal}
              </button>
              {history.length > 0 && (
                <button
                  type="button"
                  onClick={markAllRead}
                  title={t.notifications.markAllRead}
                  aria-label={t.notifications.markAllRead}
                  className="p-1 rounded-md text-[#858A90] hover:text-[#F2F2F0] hover:bg-[#292D32] transition-colors cursor-pointer"
                >
                  <CheckCheck className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  openWindow('settings');
                }}
                title={t.settings.title}
                aria-label={t.settings.title}
                className="p-1 rounded-md text-[#858A90] hover:text-[#F2F2F0] hover:bg-[#292D32] transition-colors cursor-pointer"
              >
                <Settings className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {history.length > 0 && (
            <div className="px-4 py-1.5 border-b border-[#383D42] bg-[#111214] flex items-center gap-2 text-[11px]">
              <button
                type="button"
                onClick={() => setFilterMode('all')}
                className={`px-2 py-0.5 rounded cursor-pointer ${
                  filterMode === 'all'
                    ? 'bg-[#292D32] text-[#F2F2F0] font-semibold'
                    : 'text-[#858A90] hover:text-[#F2F2F0]'
                }`}
              >
                {lang === 'en' ? 'All' : 'Todas'} ({history.length})
              </button>
              <button
                type="button"
                onClick={() => setFilterMode('unread')}
                className={`px-2 py-0.5 rounded cursor-pointer ${
                  filterMode === 'unread'
                    ? 'bg-[#292D32] text-[#F2F2F0] font-semibold'
                    : 'text-[#858A90] hover:text-[#F2F2F0]'
                }`}
              >
                {lang === 'en' ? 'Unread' : 'Não lidas'} ({unreadCount})
              </button>
            </div>
          )}

          <div className="flex-1 overflow-y-auto divide-y divide-[#383D42]/60">
            {visibleItems.length === 0 ? (
              <div className="p-5 text-center space-y-2">
                <p className="text-xs text-[#B4B7BA]">{t.notifications.empty}</p>
                <p className="text-[11px] text-[#858A90]">
                  {lang === 'en'
                    ? 'As you browse and solve cases, new videos, articles, and messages arrive organically.'
                    : 'Conforme você navega e avança na campanha, novos vídeos, reportagens e mensagens surgem naturalmente.'}
                </p>
              </div>
            ) : (
              visibleItems.map((item) => {
                const hhmm = formatTime(item.createdAt);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => openNotificationTarget(item)}
                    className={`w-full text-left px-4 py-3 hover:bg-white/[0.06] transition-colors flex items-start justify-between gap-3 cursor-pointer ${
                      !item.read ? 'bg-white/[0.03]' : ''
                    }`}
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      {item.targetApp && (
                        <div className="mt-0.5 shrink-0">
                          <AppIcon id={item.targetApp} size="xs" />
                        </div>
                      )}
                      <div className="min-w-0 space-y-1">
                        <div className="flex items-center gap-2">
                          <p className="text-xs font-semibold text-[#F2F2F0] truncate">
                            {item.title}
                          </p>
                          {hhmm && (
                            <span className="text-[10px] font-mono text-[#858A90] tabular-nums shrink-0">
                              {hhmm}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-[#B4B7BA] leading-snug">{item.message}</p>
                      </div>
                    </div>
                    <ExternalLink
                      className="w-3.5 h-3.5 text-[#858A90] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  </button>
                );
              })
            )}
          </div>

          <div className="px-4 py-2.5 border-t border-[#383D42] bg-[#111214] flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                const evt = triggerNextEligibleEvent(true);
                if (!evt) {
                  pushNotification({
                    title: lang === 'en' ? 'Network up to date' : 'Rede atualizada',
                    message:
                      lang === 'en'
                        ? 'All current world events have already arrived.'
                        : 'Todos os eventos atuais do mundo já foram entregues.',
                    tone: 'info',
                  });
                }
              }}
              className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#E9EAEC] hover:text-white transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" aria-hidden="true" />
              <span>{t.notifications.simulateEventBtn}</span>
            </button>
            <span className="text-[11px] font-mono tabular-nums text-[#858A90]">
              {history.length}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
