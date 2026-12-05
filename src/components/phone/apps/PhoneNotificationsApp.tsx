import {
  BellOff,
  Check,
  CheckCheck,
  ExternalLink,
  Landmark,
  MessageSquare,
  Package,
  RefreshCw,
  Search,
  ShieldAlert,
  Smartphone,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import { localizeCase, useTranslation } from '../../../i18n';
import { useGameStore } from '../../../store/useGameStore';
import type { CaseDefinition, CasePhoneNotificationItem } from '../../../types/game';

interface PhoneNotificationsAppProps {
  caseDef?: CaseDefinition | null;
}

export function PhoneNotificationsApp({ caseDef }: PhoneNotificationsAppProps) {
  const { lang, t } = useTranslation();
  const playerProfile = useGameStore((s) => s.playerProfile);
  const activeInvestigation = useGameStore((s) => s.activeInvestigation);
  const notificationHistory = useGameStore((s) => s.worldState.notificationHistory);
  const dismissedIds = useGameStore((s) => s.phoneState.dismissedNotificationIds);
  const silentMode = useGameStore((s) => s.phoneState.silentMode);
  const markAllNotificationsRead = useGameStore((s) => s.markAllNotificationsRead);
  const dismissPhoneNotification = useGameStore((s) => s.dismissPhoneNotification);
  const inspectPhoneNotification = useGameStore((s) => s.inspectPhoneNotification);
  const triggerNextEligibleEvent = useGameStore((s) => s.triggerNextEligibleEvent);
  const openNotificationTarget = useGameStore((s) => s.openNotificationTarget);
  const navigatePhoneBrowser = useGameStore((s) => s.navigatePhoneBrowser);
  const navigateBrowser = useGameStore((s) => s.navigateBrowser);
  const openPhoneChat = useGameStore((s) => s.openPhoneChat);
  const openPhoneSocialProfile = useGameStore((s) => s.openPhoneSocialProfile);
  const sendToTool = useGameStore((s) => s.sendToTool);
  const markNotificationRead = useGameStore((s) => s.markNotificationRead);
  const setPhoneOpen = useGameStore((s) => s.setPhoneOpen);

  const isCaseMode = Boolean(caseDef && activeInvestigation);
  const localizedCase = caseDef ? localizeCase(caseDef, lang, playerProfile.displayName) : null;
  const caseNotifications = localizedCase?.phoneNotificationsData ?? [];
  const inspectedNotifIds = activeInvestigation?.inspectedPhoneNotificationIds ?? [];

  const renderToneIcon = (tone: CasePhoneNotificationItem['tone']) => {
    switch (tone) {
      case 'bank':
        return <Landmark className="w-3.5 h-3.5 text-[#4FA373] shrink-0" aria-hidden="true" />;
      case 'delivery':
        return <Package className="w-3.5 h-3.5 text-[#D97B43] shrink-0" aria-hidden="true" />;
      case 'security':
      case 'alert':
        return <ShieldAlert className="w-3.5 h-3.5 text-[#E05252] shrink-0" aria-hidden="true" />;
      case 'social':
        return <Users className="w-3.5 h-3.5 text-[#6B94B8] shrink-0" aria-hidden="true" />;
      case 'message':
        return <MessageSquare className="w-3.5 h-3.5 text-[#4FA373] shrink-0" aria-hidden="true" />;
      default:
        return <Smartphone className="w-3.5 h-3.5 text-[#6B94B8] shrink-0" aria-hidden="true" />;
    }
  };

  if (isCaseMode) {
    return (
      <div className="h-full flex flex-col bg-[#111214]">
        {silentMode && (
          <div className="shrink-0 px-3 py-1.5 bg-[#D97B43]/12 border-b border-[#D97B43]/25 flex items-center gap-1.5 text-[11px] text-[#D97B43]">
            <BellOff className="w-3 h-3 shrink-0" aria-hidden="true" />
            <span>{t.phone.notifications.silentBanner}</span>
          </div>
        )}

        <div className="shrink-0 px-3 py-2 border-b border-[#383D42] bg-[#191B1E]">
          <p className="text-[11px] text-[#858A90] leading-snug">
            {t.phone.notifications.caseFeedBanner}
          </p>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-[#383D42]/60">
          {caseNotifications.length === 0 ? (
            <div className="p-6 text-center space-y-2">
              <p className="text-xs font-medium text-[#B4B7BA]">{t.phone.notifications.empty}</p>
            </div>
          ) : (
            caseNotifications.map((item) => {
              const inspected = inspectedNotifIds.includes(item.id);
              return (
                <div
                  key={item.id}
                  className={`px-3 py-3 space-y-2 transition-colors ${
                    inspected ? 'bg-transparent' : 'bg-[#191B1E]/60'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-1.5 min-w-0">
                      {renderToneIcon(item.tone)}
                      <span className="text-[10.5px] font-mono text-[#B4B7BA] truncate">
                        {item.appLabel}
                      </span>
                      {item.senderMeta && (
                        <>
                          <span aria-hidden="true" className="text-[#858A90] text-[10px]">
                            ·
                          </span>
                          <span className="text-[10px] font-mono text-[#858A90] truncate">
                            {item.senderMeta}
                          </span>
                        </>
                      )}
                    </div>
                    <span className="text-[10px] font-mono tabular-nums text-[#858A90] shrink-0">
                      {item.timestamp}
                    </span>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-[#F2F2F0] leading-snug">
                      {item.title}
                    </p>
                    <p className="text-[11.5px] text-[#B4B7BA] leading-relaxed mt-1 whitespace-pre-line">
                      {item.message ?? item.body}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                    <button
                      type="button"
                      onClick={() => inspectPhoneNotification(item.id)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium cursor-pointer transition-colors border ${
                        inspected
                          ? 'bg-[#4FA373]/18 border-[#4FA373]/35 text-[#4FA373]'
                          : 'bg-[#292D32] hover:bg-[#383D42] border-[#4A5058] text-[#F2F2F0]'
                      }`}
                    >
                      {inspected ? (
                        <Check className="w-3 h-3" aria-hidden="true" />
                      ) : (
                        <Search className="w-3 h-3" aria-hidden="true" />
                      )}
                      <span>
                        {inspected
                          ? t.phone.notifications.alertInspected
                          : t.phone.notifications.inspectAlert}
                      </span>
                    </button>

                    {item.inspectTool && (
                      <button
                        type="button"
                        onClick={() => {
                          inspectPhoneNotification(item.id);
                          sendToTool(item.inspectTool!.tool, item.inspectTool!.query);
                          setPhoneOpen(false);
                        }}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#222529] hover:bg-[#292D32] border border-[#383D42] text-[11px] font-medium text-[#F2F2F0] cursor-pointer"
                      >
                        <Wrench className="w-3 h-3 text-[#B4B7BA]" aria-hidden="true" />
                        <span>{t.phone.notifications.verifyTool}</span>
                      </button>
                    )}

                    {item.targetUrl && (
                      <>
                        <button
                          type="button"
                          onClick={() => {
                            inspectPhoneNotification(item.id);
                            navigatePhoneBrowser(item.targetUrl!);
                          }}
                          className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#6B94B8]/15 hover:bg-[#6B94B8]/25 border border-[#6B94B8]/30 text-[11px] font-mono text-[#F2F2F0] cursor-pointer"
                        >
                          <ExternalLink className="w-3 h-3 text-[#6B94B8]" aria-hidden="true" />
                          <span>{t.phone.notifications.openLinkMobile}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            inspectPhoneNotification(item.id);
                            navigateBrowser(item.targetUrl!);
                            setPhoneOpen(false);
                          }}
                          className="px-2 py-1 rounded-md bg-[#222529] hover:bg-[#292D32] border border-[#383D42] text-[10px] text-[#B4B7BA] cursor-pointer"
                        >
                          PC
                        </button>
                      </>
                    )}

                    {item.targetChatId && (
                      <button
                        type="button"
                        onClick={() => openPhoneChat(item.targetChatId!)}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#4FA373]/15 hover:bg-[#4FA373]/25 border border-[#4FA373]/30 text-[11px] text-[#4FA373] cursor-pointer"
                      >
                        <MessageSquare className="w-3 h-3" aria-hidden="true" />
                        <span>{t.phone.notifications.openChat}</span>
                      </button>
                    )}

                    {item.targetSocialProfileId && (
                      <button
                        type="button"
                        onClick={() => openPhoneSocialProfile(item.targetSocialProfileId!)}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#222529] hover:bg-[#292D32] border border-[#383D42] text-[11px] text-[#F2F2F0] cursor-pointer"
                      >
                        <Users className="w-3 h-3 text-[#6B94B8]" aria-hidden="true" />
                        <span>{t.phone.notifications.openSocial}</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    );
  }

  const visibleItems = notificationHistory.filter((item) => !dismissedIds.includes(item.id));
  const hasUnread = visibleItems.some((item) => !item.read);

  return (
    <div className="h-full flex flex-col bg-[#111214]">
      {silentMode && (
        <div className="shrink-0 px-3 py-1.5 bg-[#D97B43]/12 border-b border-[#D97B43]/25 flex items-center gap-1.5 text-[11px] text-[#D97B43]">
          <BellOff className="w-3 h-3 shrink-0" aria-hidden="true" />
          <span>{t.phone.notifications.silentBanner}</span>
        </div>
      )}

      <div className="shrink-0 px-3 py-2 border-b border-[#383D42] bg-[#191B1E] flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => triggerNextEligibleEvent(true)}
          className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#E9EAEC] hover:underline cursor-pointer"
        >
          <RefreshCw className="w-3 h-3" aria-hidden="true" />
          <span>{t.phone.notifications.checkUpdates}</span>
        </button>

        {hasUnread && (
          <button
            type="button"
            onClick={markAllNotificationsRead}
            className="inline-flex items-center gap-1 text-[11px] text-[#B4B7BA] hover:text-[#F2F2F0] cursor-pointer"
          >
            <CheckCheck className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.phone.notifications.markAllRead}</span>
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto divide-y divide-[#383D42]/60">
        {visibleItems.length === 0 ? (
          <div className="p-6 text-center space-y-2">
            <p className="text-xs font-medium text-[#B4B7BA]">{t.phone.notifications.empty}</p>
            <p className="text-[11px] text-[#858A90] leading-relaxed">
              {t.phone.notifications.emptyHint}
            </p>
          </div>
        ) : (
          visibleItems.map((item) => (
            <div
              key={item.id}
              className={`px-3 py-3 transition-colors ${
                item.read ? 'bg-transparent' : 'bg-[#191B1E]/60'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p
                      className={`text-xs truncate ${
                        item.read ? 'font-medium text-[#B4B7BA]' : 'font-semibold text-[#F2F2F0]'
                      }`}
                    >
                      {item.title}
                    </p>
                    {!item.read && (
                      <span className="text-[9px] font-mono uppercase tracking-wider text-[#E9EAEC] shrink-0">
                        {lang === 'en' ? 'New' : 'Nova'}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-[#858A90] leading-snug mt-1">{item.message}</p>
                </div>

                <button
                  type="button"
                  onClick={() => dismissPhoneNotification(item.id)}
                  aria-label={t.phone.notifications.dismiss}
                  title={t.phone.notifications.dismiss}
                  className="p-1 rounded-full text-[#858A90] hover:text-[#F2F2F0] hover:bg-[#292D32] cursor-pointer shrink-0"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              {(item.targetUrl || item.targetVideoId || item.targetApp) && (
                <div className="mt-2 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      markNotificationRead(item.id);
                      if (item.targetUrl && !item.targetVideoId) {
                        navigatePhoneBrowser(item.targetUrl);
                        return;
                      }
                      openNotificationTarget(item);
                      setPhoneOpen(false);
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#222529] hover:bg-[#292D32] border border-[#383D42] text-[11px] font-medium text-[#F2F2F0] cursor-pointer"
                  >
                    <ExternalLink className="w-3 h-3 text-[#B4B7BA]" aria-hidden="true" />
                    <span>
                      {item.targetUrl && !item.targetVideoId
                        ? t.phone.notifications.openAction
                        : lang === 'en'
                          ? 'Open on PC'
                          : 'Abrir no PC'}
                    </span>
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
