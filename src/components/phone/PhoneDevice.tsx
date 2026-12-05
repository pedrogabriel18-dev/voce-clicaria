import {
  Bell,
  BellOff,
  CheckSquare,
  ChevronLeft,
  Home,
  Lock,
  MessageSquare,
  Signal,
  Unlock,
  Wifi,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { soundEngine } from '../../audio/soundEngine';
import { getEcosystemData } from '../../data/world/ecosystemData';
import { derivePhoneTasks } from '../../engine/phoneTasks';
import { getLocalizedPersonalChats, localizeCase, useTranslation } from '../../i18n';
import { useGameStore } from '../../store/useGameStore';
import type { CaseDefinition, PhoneAppId, PhoneWallpaperStyle } from '../../types/game';
import { PhoneBrowserApp } from './apps/PhoneBrowserApp';
import { PhoneCallsApp } from './apps/PhoneCallsApp';
import { PhoneContactsApp } from './apps/PhoneContactsApp';
import { PhoneEmailApp } from './apps/PhoneEmailApp';
import { PhoneGalleryApp } from './apps/PhoneGalleryApp';
import { PhoneHomeScreen } from './apps/PhoneHomeScreen';
import { PhoneMessagesApp } from './apps/PhoneMessagesApp';
import { PhoneNotificationsApp } from './apps/PhoneNotificationsApp';
import { PhonePulsoApp } from './apps/PhonePulsoApp';
import { PhoneRelanceApp } from './apps/PhoneRelanceApp';
import { PhoneSettingsApp } from './apps/PhoneSettingsApp';
import { PhoneSocialApp } from './apps/PhoneSocialApp';
import { PhoneTasksApp } from './apps/PhoneTasksApp';

interface PhoneDeviceProps {
  caseDef?: CaseDefinition | null;
}

const WALLPAPER_STYLES: Record<PhoneWallpaperStyle, string> = {
  graphite:
    'radial-gradient(circle at 22% 14%, rgba(233, 234, 236, 0.08), transparent 46%), linear-gradient(170deg, #222529 0%, #111214 100%)',
  midnight:
    'radial-gradient(circle at 75% 18%, rgba(107, 148, 184, 0.14), transparent 48%), linear-gradient(170deg, #161C24 0%, #111214 100%)',
  amber:
    'radial-gradient(circle at 25% 15%, rgba(217, 123, 67, 0.12), transparent 48%), linear-gradient(170deg, #221D1A 0%, #111214 100%)',
  slate:
    'radial-gradient(circle at 70% 15%, rgba(180, 183, 186, 0.12), transparent 48%), linear-gradient(170deg, #292D32 0%, #111214 100%)',
};

export function usePhoneBadgeCounts(caseDef?: CaseDefinition | null) {
  const { lang } = useTranslation();
  const playerProfile = useGameStore((s) => s.playerProfile);
  const triggeredEventIds = useGameStore((s) => s.worldState.triggeredEventIds);
  const notificationHistory = useGameStore((s) => s.worldState.notificationHistory);
  const reports = useGameStore((s) => s.reports);
  const worldState = useGameStore((s) => s.worldState);
  const phoneState = useGameStore((s) => s.phoneState);
  const activeInvestigation = useGameStore((s) => s.activeInvestigation);

  const threads = caseDef
    ? localizeCase(caseDef, lang, playerProfile.displayName).messagesData ?? []
    : getLocalizedPersonalChats(lang, playerProfile.displayName, playerProfile.handle).filter(
        (th) =>
          !th.unlockConditionEventId ||
          triggeredEventIds.includes(th.unlockConditionEventId)
      );

  const unreadMessagesCount = threads.filter(
    (th) => !phoneState.readChatIds.includes(th.id)
  ).length;

  const caseNotifs = caseDef
    ? localizeCase(caseDef, lang, playerProfile.displayName).phoneNotificationsData ?? []
    : [];

  const unreadNotificationsCount = caseDef
    ? caseNotifs.filter(
        (n) =>
          !phoneState.dismissedNotificationIds.includes(n.id) &&
          !(activeInvestigation?.inspectedPhoneNotificationIds ?? []).includes(n.id)
      ).length
    : notificationHistory.filter(
        (n) => !n.read && !phoneState.dismissedNotificationIds.includes(n.id)
      ).length;

  const tasks = derivePhoneTasks({
    lang,
    reports,
    worldState,
    phoneState,
    playerProfile,
    activeInvestigation,
    caseDef,
  });
  const activeTasksCount = tasks.filter((t) => t.status === 'active').length;

  return {
    unreadMessagesCount,
    unreadNotificationsCount,
    activeTasksCount,
    totalAlertBadge: unreadMessagesCount + unreadNotificationsCount,
    topTask: tasks.find((t) => t.status === 'active') ?? tasks[0],
  };
}

export function PhoneDevice({ caseDef }: PhoneDeviceProps) {
  const { lang, t } = useTranslation();
  const phoneState = useGameStore((s) => s.phoneState);
  const playerProfile = useGameStore((s) => s.playerProfile);
  const worldState = useGameStore((s) => s.worldState);
  const reports = useGameStore((s) => s.reports);
  const reducedMotion = useGameStore((s) => s.settings.reducedMotion);
  const setPhoneOpen = useGameStore((s) => s.setPhoneOpen);
  const openPhoneApp = useGameStore((s) => s.openPhoneApp);
  const goPhoneHome = useGameStore((s) => s.goPhoneHome);

  const [now, setNow] = useState(() => new Date());
  const [isLocked, setIsLocked] = useState(false);

  const unopenedSnapsCount = useMemo(() => {
    const ecoData = getEcosystemData(
      lang,
      playerProfile,
      worldState.triggeredEventIds,
      reports
    );
    const opened = worldState.ecosystem?.relanceOpenedSnapIds ?? [];
    const expired = worldState.ecosystem?.relanceExpiredSnapIds ?? [];
    return ecoData.relanceSnaps.filter(
      (snap) => !opened.includes(snap.id) && !expired.includes(snap.id)
    ).length;
  }, [lang, playerProfile, worldState.triggeredEventIds, worldState.ecosystem, reports]);

  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 15000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (phoneState.activeApp !== 'home') {
      setIsLocked(false);
    }
  }, [phoneState.activeApp]);

  const clockLabel = now.toLocaleTimeString(lang === 'en' ? 'en-US' : 'pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  });
  const lockDateLabel = now.toLocaleDateString(lang === 'en' ? 'en-US' : 'pt-BR', {
    weekday: 'long',
    day: '2-digit',
    month: 'short',
  });

  const {
    unreadMessagesCount,
    unreadNotificationsCount,
    activeTasksCount,
    topTask,
  } = usePhoneBadgeCounts(caseDef);

  const handleUnlockTo = (app: PhoneAppId = 'home') => {
    soundEngine.playClick();
    setIsLocked(false);
    if (app !== 'home') {
      openPhoneApp(app);
    }
  };

  const activeTitle = (() => {
    if (isLocked) return t.phone.deviceName;
    switch (phoneState.activeApp) {
      case 'messages':
        return t.phone.messages.title;
      case 'social':
        return t.phone.social.title;
      case 'pulse':
        return t.phone.appLabels.pulse;
      case 'relance':
        return t.phone.appLabels.relance;
      case 'contacts':
        return t.phone.contacts.title;
      case 'notifications':
        return t.phone.notifications.title;
      case 'tasks':
        return t.phone.tasks.title;
      case 'browser':
        return t.phone.browser.title;
      case 'calls':
        return t.phone.calls.title;
      case 'gallery':
        return t.phone.gallery.title;
      case 'email':
        return t.phone.email.title;
      case 'settings':
        return t.phone.settings.title;
      default:
        return t.phone.deviceName;
    }
  })();

  const renderApp = () => {
    switch (phoneState.activeApp) {
      case 'messages':
        return <PhoneMessagesApp caseDef={caseDef} />;
      case 'social':
        return <PhoneSocialApp caseDef={caseDef} />;
      case 'pulse':
        return <PhonePulsoApp />;
      case 'relance':
        return <PhoneRelanceApp />;
      case 'contacts':
        return <PhoneContactsApp caseDef={caseDef} />;
      case 'notifications':
        return <PhoneNotificationsApp caseDef={caseDef} />;
      case 'tasks':
        return <PhoneTasksApp caseDef={caseDef} />;
      case 'browser':
        return <PhoneBrowserApp caseDef={caseDef} />;
      case 'calls':
        return <PhoneCallsApp caseDef={caseDef} />;
      case 'gallery':
        return <PhoneGalleryApp caseDef={caseDef} />;
      case 'email':
        return <PhoneEmailApp caseDef={caseDef} />;
      case 'settings':
        return <PhoneSettingsApp />;
      default:
        return (
          <PhoneHomeScreen
            unreadMessagesCount={unreadMessagesCount}
            unreadNotificationsCount={unreadNotificationsCount}
            activeTasksCount={activeTasksCount}
            unopenedSnapsCount={unopenedSnapsCount}
            silentMode={phoneState.silentMode}
            topTask={topTask}
            onOpenApp={openPhoneApp}
          />
        );
    }
  };

  return (
    <AnimatePresence>
      {phoneState.isOpen && (
        <div
          className="fixed inset-0 z-40 pointer-events-none flex items-end justify-center md:justify-end p-3 md:pb-14 md:pr-4"
          aria-live="polite"
        >
          {/* Mobile backdrop tap-to-dismiss */}
          <div
            onClick={() => setPhoneOpen(false)}
            className="md:hidden fixed inset-0 bg-black/55 backdrop-blur-xs pointer-events-auto"
            aria-hidden="true"
          />

          <motion.aside
            role="dialog"
            aria-label={t.phone.deviceName}
            onClick={(e) => e.stopPropagation()}
            initial={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 24, scale: 0.97 }
            }
            animate={
              reducedMotion
                ? { opacity: 1 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 20, scale: 0.97 }
            }
            transition={{ duration: reducedMotion ? 0.05 : 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto relative w-[342px] max-w-[calc(100vw-1.25rem)] h-[610px] max-h-[calc(100dvh-4.75rem)] rounded-[30px] p-[9px] border border-[#383D42] shadow-[0_28px_72px_rgba(0,0,0,0.82)] flex flex-col font-product"
            style={{
              background:
                'linear-gradient(145deg, #292D32 0%, #191B1E 45%, #111214 100%)',
              boxShadow:
                'inset 0 1px 0 rgba(255,255,255,0.14), inset 0 -1px 0 rgba(0,0,0,0.6), 0 28px 72px rgba(0,0,0,0.82)',
            }}
          >
            {/* Subtle hardware side buttons */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -left-[3px] top-24 w-[3px] h-9 rounded-l bg-[#383D42] border-y border-white/10"
            />
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -left-[3px] top-36 w-[3px] h-9 rounded-l bg-[#383D42] border-y border-white/10"
            />
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -right-[3px] top-28 w-[3px] h-12 rounded-r bg-[#383D42] border-y border-white/10"
            />

            {/* Inner Display Screen */}
            <div
              className="flex-1 min-h-0 rounded-[22px] overflow-hidden border border-[#383D42] ring-1 ring-inset ring-white/6 flex flex-col text-[#F2F2F0]"
              style={{ background: WALLPAPER_STYLES[phoneState.wallpaperStyle] }}
            >
              {/* Top Phone Hardware Dynamic Capsule + Status Bar */}
              <div className="shrink-0 pt-2 pb-1.5 px-4 bg-[#111214]/88 backdrop-blur-sm border-b border-[#383D42]/70">
                <div className="flex items-center justify-center mb-1.5" aria-hidden="true">
                  <div className="w-20 h-3 rounded-full bg-[#090A0B] border border-[#383D42] flex items-center justify-end pr-2 gap-1.5">
                    <span className="w-6 h-0.5 rounded-full bg-white/15 mr-auto ml-2" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#222529] ring-1 ring-white/15" />
                  </div>
                </div>

                <div className="flex items-center justify-between text-[10px] font-mono tabular-nums text-[#F2F2F0]">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{clockLabel}</span>
                    {phoneState.silentMode ? (
                      <BellOff className="w-3 h-3 text-[#D97B43]" aria-label={t.phone.silentLabel} />
                    ) : unreadNotificationsCount > 0 ? (
                      <Bell className="w-3 h-3 text-[#E05252]" aria-hidden="true" />
                    ) : null}
                  </div>

                  <div className="flex items-center gap-1.5 text-[#B4B7BA]">
                    <Signal className="w-3 h-3" aria-hidden="true" />
                    <Wifi className="w-3 h-3" aria-hidden="true" />
                    <span className="text-[10px] text-[#858A90]">86%</span>
                    <span
                      aria-hidden="true"
                      className="inline-flex items-center w-4 h-2.5 rounded-[3px] border border-white/40 p-[1px]"
                    >
                      <span className="block h-full w-[78%] bg-[#4FA373] rounded-[1px]" />
                    </span>
                  </div>
                </div>
              </div>

              {/* Phone App Header (Hidden on Lock Screen) */}
              {!isLocked && (
                <div className="shrink-0 h-10 px-3 bg-[#191B1E]/92 backdrop-blur-sm border-b border-[#383D42] flex items-center justify-between gap-2">
                  {phoneState.activeApp !== 'home' ? (
                    <button
                      type="button"
                      onClick={goPhoneHome}
                      className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg hover:bg-[#292D32] text-[11px] font-medium text-[#B4B7BA] hover:text-[#F2F2F0] cursor-pointer whitespace-nowrap"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.phone.backBtn}</span>
                    </button>
                  ) : (
                    <span className="text-[11px] font-mono text-[#858A90] truncate">
                      {t.phone.networkLabel}
                    </span>
                  )}

                  <span className="text-xs font-semibold text-[#F2F2F0] truncate">
                    {activeTitle}
                  </span>

                  <div className="flex items-center gap-1">
                    {phoneState.activeApp === 'home' ? (
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          setIsLocked(true);
                        }}
                        aria-label={lang === 'en' ? 'Lock screen' : 'Bloquear tela'}
                        title={lang === 'en' ? 'Lock screen' : 'Bloquear tela'}
                        className="p-1.5 rounded-lg hover:bg-[#292D32] text-[#858A90] hover:text-[#F2F2F0] cursor-pointer"
                      >
                        <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openPhoneApp('home')}
                        aria-label={t.phone.homeBtn}
                        title={t.phone.homeBtn}
                        className="p-1.5 rounded-lg hover:bg-[#292D32] text-[#858A90] hover:text-[#F2F2F0] cursor-pointer"
                      >
                        <Home className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setPhoneOpen(false)}
                      aria-label={t.phone.closePhoneBtn}
                      title={t.phone.closePhoneBtn}
                      className="p-1.5 rounded-lg hover:bg-[#292D32] text-[#858A90] hover:text-[#F2F2F0] cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}

              {/* Active Screen Content or Lock Screen */}
              <div className="flex-1 min-h-0 overflow-hidden relative">
                {isLocked ? (
                  <div className="h-full flex flex-col justify-between p-4 select-none">
                    <div className="pt-4 text-center space-y-1">
                      <div className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.16em] text-[#858A90]">
                        <Lock className="w-3 h-3" aria-hidden="true" />
                        <span>{t.phone.networkLabel}</span>
                      </div>
                      <p className="font-mono text-4xl font-semibold tracking-tight text-[#F2F2F0] tabular-nums">
                        {clockLabel}
                      </p>
                      <p className="text-xs text-[#B4B7BA] capitalize">{lockDateLabel}</p>
                    </div>

                    <div className="space-y-2">
                      {unreadMessagesCount > 0 && (
                        <button
                          type="button"
                          onClick={() => handleUnlockTo('messages')}
                          className="w-full text-left p-3 rounded-2xl bg-[#191B1E]/90 hover:bg-[#222529] backdrop-blur-md border border-[#383D42] transition-colors cursor-pointer flex items-center gap-3"
                        >
                          <div className="w-8 h-8 rounded-xl bg-[#4FA373]/18 text-[#4FA373] flex items-center justify-center shrink-0">
                            <MessageSquare className="w-4 h-4" aria-hidden="true" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-[11px] font-semibold text-[#F2F2F0]">
                              {t.phone.appLabels.messages}
                            </p>
                            <p className="text-[11px] text-[#858A90] truncate tabular-nums">
                              {lang === 'en'
                                ? `${unreadMessagesCount} unread conversation(s)`
                                : `${unreadMessagesCount} conversa(s) não lida(s)`}
                            </p>
                          </div>
                        </button>
                      )}

                      {unreadNotificationsCount > 0 && (
                        <button
                          type="button"
                          onClick={() => handleUnlockTo('notifications')}
                          className="w-full text-left p-3 rounded-2xl bg-[#191B1E]/90 hover:bg-[#222529] backdrop-blur-md border border-[#383D42] transition-colors cursor-pointer flex items-center gap-3"
                        >
                          <div className="w-8 h-8 rounded-xl bg-[#D97B43]/18 text-[#D97B43] flex items-center justify-center shrink-0">
                            <Bell className="w-4 h-4" aria-hidden="true" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-[11px] font-semibold text-[#F2F2F0]">
                              {t.phone.appLabels.notifications}
                            </p>
                            <p className="text-[11px] text-[#858A90] truncate tabular-nums">
                              {lang === 'en'
                                ? `${unreadNotificationsCount} pending alert(s)`
                                : `${unreadNotificationsCount} alerta(s) pendente(s)`}
                            </p>
                          </div>
                        </button>
                      )}

                      {topTask && (
                        <button
                          type="button"
                          onClick={() => handleUnlockTo('tasks')}
                          className="w-full text-left p-3 rounded-2xl bg-[#191B1E]/90 hover:bg-[#222529] backdrop-blur-md border border-[#383D42] transition-colors cursor-pointer flex items-center gap-3"
                        >
                          <div className="w-8 h-8 rounded-xl bg-[#6B94B8]/18 text-[#6B94B8] flex items-center justify-center shrink-0">
                            <CheckSquare className="w-4 h-4" aria-hidden="true" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-[11px] font-semibold text-[#F2F2F0]">
                              {t.phone.appLabels.tasks}
                            </p>
                            <p className="text-[11px] text-[#858A90] truncate">{topTask.title}</p>
                          </div>
                        </button>
                      )}

                      {unreadMessagesCount === 0 && unreadNotificationsCount === 0 && !topTask && (
                        <div className="p-3 rounded-2xl bg-[#191B1E]/75 border border-[#383D42] text-center text-[11px] text-[#858A90]">
                          {t.phone.notifications.empty}
                        </div>
                      )}
                    </div>

                    <div className="pb-1 flex flex-col items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleUnlockTo('home')}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#292D32] hover:bg-[#383D42] border border-[#4A5058] text-xs font-medium text-[#F2F2F0] cursor-pointer transition-colors"
                      >
                        <Unlock className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{lang === 'en' ? 'Unlock device' : 'Desbloquear aparelho'}</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={phoneState.activeApp}
                      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                      transition={{ duration: reducedMotion ? 0 : 0.14 }}
                      className="h-full"
                    >
                      {renderApp()}
                    </motion.div>
                  </AnimatePresence>
                )}
              </div>

              {/* Bottom Navigation / Gesture Strip */}
              <div className="shrink-0 h-7 bg-[#111214]/92 border-t border-[#383D42]/70 flex items-center justify-center px-4">
                <button
                  type="button"
                  onClick={() => {
                    if (isLocked) {
                      handleUnlockTo('home');
                    } else if (phoneState.activeApp === 'home') {
                      setPhoneOpen(false);
                    } else {
                      openPhoneApp('home');
                    }
                  }}
                  aria-label={
                    isLocked
                      ? lang === 'en'
                        ? 'Unlock device'
                        : 'Desbloquear aparelho'
                      : phoneState.activeApp === 'home'
                        ? t.phone.closePhoneBtn
                        : t.phone.homeBtn
                  }
                  title={
                    isLocked
                      ? lang === 'en'
                        ? 'Unlock device'
                        : 'Desbloquear aparelho'
                      : phoneState.activeApp === 'home'
                        ? t.phone.closePhoneBtn
                        : t.phone.homeBtn
                  }
                  className="group w-24 h-5 flex items-center justify-center cursor-pointer"
                >
                  <span className="w-16 h-1 rounded-full bg-white/30 group-hover:bg-white/60 transition-colors" />
                </button>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
