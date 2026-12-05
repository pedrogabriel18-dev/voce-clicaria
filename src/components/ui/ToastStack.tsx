import { AlertTriangle, Award, Bell, CheckCircle2, Info, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useTranslation } from '../../i18n';
import { useGameStore } from '../../store/useGameStore';
import { AppIcon } from './AppIcon';

export function ToastStack() {
  const notifications = useGameStore((s) => s.notifications);
  const dismissNotification = useGameStore((s) => s.dismissNotification);
  const openNotificationTarget = useGameStore((s) => s.openNotificationTarget);
  const reducedMotion = useGameStore((s) => s.settings.reducedMotion);
  const { t } = useTranslation();

  if (notifications.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-14 right-4 z-50 flex flex-col gap-2 w-80 max-w-[calc(100vw-2rem)] pointer-events-none"
    >
      {notifications.map((note) => {
        const Icon =
          note.tone === 'achievement'
            ? Award
            : note.tone === 'warning'
              ? AlertTriangle
              : note.tone === 'discovery'
                ? CheckCircle2
                : note.tone === 'world'
                  ? Bell
                  : Info;

        const accent =
          note.tone === 'achievement'
            ? 'text-[#E9EAEC]'
            : note.tone === 'warning'
              ? 'text-[#E05252]'
              : note.tone === 'discovery'
                ? 'text-[#4FA373]'
                : note.tone === 'world'
                  ? 'text-[#6B94B8]'
                  : 'text-[#B4B7BA]';

        const hasTarget = Boolean(note.targetApp || note.targetUrl || note.targetVideoId);

        return (
          <motion.div
            key={note.id}
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto flex items-start gap-3 bg-[#191B1E]/96 backdrop-blur-sm border border-[#383D42] rounded-lg px-4 py-3 shadow-2xl text-[#F2F2F0]"
          >
            {note.targetApp ? (
              <div className="mt-0.5 shrink-0">
                <AppIcon id={note.targetApp} size="xs" />
              </div>
            ) : (
              <Icon className={`w-4 h-4 mt-0.5 shrink-0 ${accent}`} aria-hidden="true" />
            )}
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-[#F2F2F0]">{note.title}</p>
              <p className="text-xs text-[#B4B7BA] mt-0.5 leading-snug">{note.message}</p>
              {hasTarget && (
                <button
                  type="button"
                  onClick={() => {
                    openNotificationTarget(note);
                    dismissNotification(note.id);
                  }}
                  className="mt-1.5 text-[11px] font-mono text-[#E9EAEC] hover:text-white underline cursor-pointer"
                >
                  {t.common.open}
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissNotification(note.id)}
              aria-label={t.common.close}
              className="p-1 rounded text-[#858A90] hover:text-[#F2F2F0] transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        );
      })}
    </div>
  );
}
