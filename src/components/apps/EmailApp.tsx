import {
  Archive,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Inbox,
  Mail,
  MailOpen,
  Paperclip,
  Search,
  Send,
  ShieldAlert,
  ShieldCheck,
  Star,
  Trash2,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { soundEngine } from '../../audio/soundEngine';
import {
  getLocalizedPersonalEmails,
  getLocalizedWorldWebPages,
  useTranslation,
} from '../../i18n';
import { useGameStore } from '../../store/useGameStore';
import type { CaseDefinition } from '../../types/game';
import { InspectableTrigger } from '../ui/InspectableTrigger';
import { PixelPortrait } from '../ui/PixelPortrait';

interface EmailAppProps {
  caseDef?: CaseDefinition;
}

type MailFolder = 'inbox' | 'starred' | 'sent' | 'archived' | 'spam';

export function EmailApp({ caseDef }: EmailAppProps) {
  const { lang, t } = useTranslation();
  const screen = useGameStore((s) => s.screen);
  const activeInvestigation = useGameStore((s) => s.activeInvestigation);
  const freeRoamDesktop = useGameStore((s) => s.freeRoamDesktop);
  const playerProfile = useGameStore((s) => s.playerProfile);
  const triggeredEventIds = useGameStore((s) => s.worldState.triggeredEventIds);
  const setActiveEmail = useGameStore((s) => s.setActiveEmail);
  const markEmailHeadersViewed = useGameStore((s) => s.markEmailHeadersViewed);
  const navigateBrowser = useGameStore((s) => s.navigateBrowser);

  const [showTechHeaders, setShowTechHeaders] = useState(false);
  const [mobileShowList, setMobileShowList] = useState(false);
  const [folder, setFolder] = useState<MailFolder>('inbox');
  const [searchQuery, setSearchQuery] = useState('');
  const [starredIds, setStarredIds] = useState<string[]>([]);
  const [readIds, setReadIds] = useState<string[]>([]);
  const [archivedIds, setArchivedIds] = useState<string[]>([]);
  const [spamIds, setSpamIds] = useState<string[]>([]);

  const isFreeRoam = screen === 'FREE_ROAM' || !caseDef;

  const emails = useMemo(
    () =>
      isFreeRoam
        ? getLocalizedPersonalEmails(lang, playerProfile.displayName, playerProfile.handle).filter(
            (em) =>
              !em.unlockConditionEventId ||
              triggeredEventIds.includes(em.unlockConditionEventId)
          )
        : caseDef?.emailData ?? [],
    [isFreeRoam, lang, playerProfile.displayName, playerProfile.handle, triggeredEventIds, caseDef?.emailData]
  );

  const currentEmailId = isFreeRoam
    ? freeRoamDesktop.activeEmailId
    : activeInvestigation?.activeEmailId;

  // Reset technical header drawer closed when selecting a different message
  useEffect(() => {
    setShowTechHeaders(false);
  }, [currentEmailId]);

  const folderFilteredEmails = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return emails.filter((em) => {
      const isArchived = archivedIds.includes(em.id);
      const isSpam = spamIds.includes(em.id);
      const isStarred = starredIds.includes(em.id);
      const isSent = em.fromAddress === playerProfile.handle || em.fromAddress.includes(playerProfile.handle.replace('@', ''));

      if (folder === 'inbox' && (isArchived || isSpam)) return false;
      if (folder === 'starred' && (!isStarred || isSpam)) return false;
      if (folder === 'archived' && !isArchived) return false;
      if (folder === 'spam' && !isSpam) return false;
      if (folder === 'sent' && !isSent) return false;

      if (!q) return true;
      const hay = `${em.fromName} ${em.fromAddress} ${em.subject} ${em.preview} ${em.paragraphs.join(' ')}`.toLowerCase();
      return hay.includes(q);
    });
  }, [emails, folder, searchQuery, archivedIds, spamIds, starredIds, playerProfile.handle]);

  const activeEmail =
    folderFilteredEmails.find((em) => em.id === currentEmailId) ??
    folderFilteredEmails[0] ??
    emails.find((em) => em.id === currentEmailId) ??
    emails[0];

  const availableUrls = isFreeRoam
    ? getLocalizedWorldWebPages(lang).map((p) => p.url)
    : caseDef?.browserData?.pages.map((p) => p.url) ?? [];

  const handleSelectEmail = (emailId: string) => {
    soundEngine.playClick();
    setActiveEmail(emailId);
    setReadIds((prev) => (prev.includes(emailId) ? prev : [...prev, emailId]));
    setMobileShowList(false);
  };

  const handleToggleHeaders = () => {
    soundEngine.playClick();
    setShowTechHeaders((prev) => {
      const next = !prev;
      if (next && activeEmail) {
        markEmailHeadersViewed(activeEmail.id);
      }
      return next;
    });
  };

  const toggleStar = (id: string) => {
    soundEngine.playClick();
    setStarredIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const toggleRead = (id: string) => {
    soundEngine.playClick();
    setReadIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const toggleArchive = (id: string) => {
    soundEngine.playClick();
    setSpamIds((prev) => prev.filter((x) => x !== id));
    setArchivedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const toggleSpam = (id: string) => {
    soundEngine.playClick();
    setArchivedIds((prev) => prev.filter((x) => x !== id));
    setSpamIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const folderItems: Array<{ id: MailFolder; label: string; count: number; icon: typeof Inbox }> = [
    {
      id: 'inbox',
      label: lang === 'en' ? 'Inbox' : 'Entrada',
      count: emails.filter((e) => !archivedIds.includes(e.id) && !spamIds.includes(e.id)).length,
      icon: Inbox,
    },
    {
      id: 'starred',
      label: lang === 'en' ? 'Starred' : 'Favoritos',
      count: starredIds.filter((id) => !spamIds.includes(id)).length,
      icon: Star,
    },
    {
      id: 'archived',
      label: lang === 'en' ? 'Archive' : 'Arquivo',
      count: archivedIds.length,
      icon: Archive,
    },
    {
      id: 'spam',
      label: lang === 'en' ? 'Spam / Risk' : 'Spam / Risco',
      count: spamIds.length,
      icon: ShieldAlert,
    },
    {
      id: 'sent',
      label: lang === 'en' ? 'Sent' : 'Enviados',
      count: emails.filter((e) => e.fromAddress === playerProfile.handle).length,
      icon: Send,
    },
  ];

  if (!activeEmail) {
    return (
      <div className="h-full flex items-center justify-center bg-slate-50 text-slate-500 text-sm">
        {t.apps.email.noEmails}
      </div>
    );
  }

  const isStarred = starredIds.includes(activeEmail.id);
  const isArchived = archivedIds.includes(activeEmail.id);
  const isSpam = spamIds.includes(activeEmail.id);
  const isRead = readIds.includes(activeEmail.id);

  return (
    <div className="h-full flex flex-col sm:flex-row bg-white text-slate-900 overflow-hidden font-product">
      {/* Left Folders Rail */}
      <nav
        aria-label={lang === 'en' ? 'Mail folders' : 'Pastas do correio'}
        className="shrink-0 bg-[#111D3E] text-slate-200 border-b sm:border-b-0 sm:border-r border-slate-800 sm:w-44 flex sm:flex-col justify-between p-2 gap-1 overflow-x-auto sm:overflow-visible"
      >
        <div className="flex sm:flex-col gap-1">
          <div className="hidden sm:flex items-center gap-2 px-2.5 py-2 mb-1 border-b border-white/10">
            <Mail className="w-4 h-4 text-sky-300 shrink-0" aria-hidden="true" />
            <span className="font-semibold text-sm text-white truncate">{t.appShortNames.email}</span>
          </div>
          {folderItems.map((item) => {
            const Icon = item.icon;
            const active = folder === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setFolder(item.id);
                  setMobileShowList(true);
                }}
                className={`inline-flex items-center justify-between gap-2 px-2.5 py-2 rounded-md text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 sm:w-full ${
                  active
                    ? 'bg-white/14 text-white font-semibold'
                    : 'text-slate-300 hover:bg-white/8 hover:text-white'
                }`}
              >
                <span className="inline-flex items-center gap-2 min-w-0">
                  <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{item.label}</span>
                </span>
                <span className="text-[10.5px] font-mono tabular-nums text-slate-400 shrink-0">
                  {item.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="hidden sm:block px-2.5 pt-2 border-t border-white/10 text-[10.5px] font-mono text-slate-400 truncate">
          {playerProfile.handle}
        </div>
      </nav>

      {/* Middle Message List */}
      <aside
        className={`${
          mobileShowList ? 'flex flex-1 sm:flex-none' : 'hidden sm:flex'
        } w-full sm:w-64 shrink-0 bg-[#F6F7F9] sm:border-r border-slate-200 flex-col min-h-0`}
      >
        <div className="p-2.5 border-b border-slate-200 bg-[#EEF1F5] space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-600 px-0.5">
            <span>{folderItems.find((f) => f.id === folder)?.label}</span>
            <span className="tabular-nums">{folderFilteredEmails.length}</span>
          </div>
          <div className="relative">
            <Search
              className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === 'en' ? 'Filter inbox...' : 'Buscar no correio...'}
              className="w-full bg-white border border-slate-200 rounded-md pl-8 pr-2.5 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#1D4ED8]"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-slate-200/70 p-1.5 space-y-1">
          {folderFilteredEmails.length === 0 ? (
            <p className="p-4 text-xs text-slate-500 text-center">{t.apps.email.noEmails}</p>
          ) : (
            folderFilteredEmails.map((item) => {
              const isSelected = item.id === activeEmail.id;
              const itemStarred = starredIds.includes(item.id);
              const itemRead = readIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectEmail(item.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg transition-colors cursor-pointer flex items-start gap-2.5 ${
                    isSelected
                      ? 'bg-white ring-1 ring-slate-300 shadow-2xs'
                      : 'hover:bg-slate-200/55'
                  }`}
                >
                  <PixelPortrait
                    characterId={item.characterId ?? item.fromAddress}
                    name={item.fromName}
                    size={32}
                    rounded="full"
                    className="border-slate-200 mt-0.5"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-xs truncate ${
                          !itemRead
                            ? 'font-bold text-[#162756]'
                            : isSelected
                              ? 'font-semibold text-slate-900'
                              : 'font-medium text-slate-700'
                        }`}
                      >
                        {item.fromName}
                      </span>
                      <div className="flex items-center gap-1 shrink-0">
                        {itemStarred && (
                          <Star className="w-3 h-3 text-amber-500 fill-current" aria-hidden="true" />
                        )}
                        <span className="text-[10.5px] font-mono tabular-nums text-slate-400">
                          {item.timestamp}
                        </span>
                      </div>
                    </div>
                    <p
                      className={`text-xs truncate mt-0.5 ${
                        !itemRead ? 'font-semibold text-slate-900' : 'text-slate-700'
                      }`}
                    >
                      {item.subject}
                    </p>
                    <p className="text-[11px] text-slate-500 truncate mt-0.5">{item.preview}</p>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </aside>

      {/* Right Reading Pane */}
      <div
        className={`${
          mobileShowList ? 'hidden sm:flex' : 'flex'
        } flex-1 flex-col min-w-0 min-h-0 overflow-y-auto bg-white`}
      >
        {/* Reading Toolbar */}
        <div className="px-4 py-2 bg-[#F8F9FB] border-b border-slate-200 flex items-center justify-between gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setMobileShowList(true)}
            className="sm:hidden inline-flex items-center gap-1.5 text-xs font-medium text-[#1D4ED8] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{folderItems.find((f) => f.id === folder)?.label}</span>
          </button>

          <div className="hidden sm:flex items-center gap-2 text-[11px] font-mono text-slate-500">
            <span>{activeEmail.fromAddress}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{activeEmail.timestamp}</span>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => toggleStar(activeEmail.id)}
              aria-label={lang === 'en' ? 'Toggle star' : 'Favoritar'}
              title={lang === 'en' ? 'Toggle star' : 'Favoritar'}
              className={`p-1.5 rounded-md hover:bg-slate-200/70 cursor-pointer ${
                isStarred ? 'text-amber-500' : 'text-slate-500'
              }`}
            >
              <Star className={`w-3.5 h-3.5 ${isStarred ? 'fill-current' : ''}`} />
            </button>
            <button
              type="button"
              onClick={() => toggleRead(activeEmail.id)}
              aria-label={isRead ? (lang === 'en' ? 'Mark unread' : 'Marcar não lido') : (lang === 'en' ? 'Mark read' : 'Marcar lido')}
              title={isRead ? (lang === 'en' ? 'Mark unread' : 'Marcar não lido') : (lang === 'en' ? 'Mark read' : 'Marcar lido')}
              className="p-1.5 rounded-md text-slate-500 hover:text-slate-800 hover:bg-slate-200/70 cursor-pointer"
            >
              {isRead ? <MailOpen className="w-3.5 h-3.5" /> : <Mail className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={() => toggleArchive(activeEmail.id)}
              aria-label={isArchived ? (lang === 'en' ? 'Move to Inbox' : 'Mover para Entrada') : (lang === 'en' ? 'Archive' : 'Arquivar')}
              title={isArchived ? (lang === 'en' ? 'Move to Inbox' : 'Mover para Entrada') : (lang === 'en' ? 'Archive' : 'Arquivar')}
              className={`p-1.5 rounded-md hover:bg-slate-200/70 cursor-pointer ${
                isArchived ? 'text-sky-700 bg-sky-50' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Archive className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => toggleSpam(activeEmail.id)}
              aria-label={isSpam ? (lang === 'en' ? 'Not spam' : 'Não é spam') : (lang === 'en' ? 'Flag spam' : 'Marcar spam')}
              title={isSpam ? (lang === 'en' ? 'Not spam' : 'Não é spam') : (lang === 'en' ? 'Flag spam' : 'Marcar spam')}
              className={`p-1.5 rounded-md hover:bg-slate-200/70 cursor-pointer ${
                isSpam ? 'text-rose-700 bg-rose-50' : 'text-slate-500 hover:text-rose-700'
              }`}
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-6 border-b border-slate-200 space-y-4">
          <h2 className="font-display text-base sm:text-lg font-bold text-slate-900 leading-snug tracking-tight text-balance">
            {activeEmail.subject}
          </h2>

          <InspectableTrigger
            evidenceId={activeEmail.headerEvidenceId}
            label={t.apps.email.inspectHeaderBtn}
            variant="light"
            className="p-4 border border-slate-200 rounded-lg bg-[#F8F9FB]"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-start gap-3 min-w-0">
                <PixelPortrait
                  characterId={activeEmail.characterId ?? activeEmail.fromAddress}
                  name={activeEmail.fromName}
                  size={38}
                  rounded="full"
                  className="border-slate-300"
                />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-900">
                    {activeEmail.fromName}{' '}
                    <span className="font-mono text-xs font-normal text-slate-600">
                      &lt;{activeEmail.fromAddress}&gt;
                    </span>
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {t.apps.email.toLabel}{' '}
                    <span className="font-mono">{activeEmail.toAddress}</span> ·{' '}
                    <span className="font-mono tabular-nums">{activeEmail.timestamp}</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs font-mono tabular-nums">
                <span
                  className={`inline-flex items-center gap-1 font-medium ${
                    activeEmail.spfStatus === 'PASS' ? 'text-emerald-700' : 'text-rose-700'
                  }`}
                >
                  {activeEmail.spfStatus === 'PASS' ? (
                    <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  SPF: {activeEmail.spfStatus}
                </span>
                <span className="text-slate-300" aria-hidden="true">·</span>
                <span
                  className={`font-medium ${
                    activeEmail.dkimStatus === 'PASS' ? 'text-emerald-700' : 'text-rose-700'
                  }`}
                >
                  DKIM: {activeEmail.dkimStatus}
                </span>
              </div>
            </div>
          </InspectableTrigger>

          <div>
            <button
              type="button"
              onClick={handleToggleHeaders}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 hover:text-blue-900 cursor-pointer"
            >
              {showTechHeaders ? (
                <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>
                {t.apps.email.headersToggle}{' '}
                {showTechHeaders
                  ? lang === 'en'
                    ? '(Hide)'
                    : '(Ocultar)'
                  : lang === 'en'
                    ? '(Show)'
                    : '(Mostrar)'}
              </span>
            </button>

            {showTechHeaders && (
              <div className="mt-2 rounded-lg bg-[#111214] text-[#F2F2F0] border border-[#383D42] divide-y divide-[#383D42] text-xs font-mono tabular-nums overflow-hidden">
                <div className="px-3.5 py-2 flex flex-wrap justify-between gap-2">
                  <span className="text-slate-400">{t.apps.email.replyToLabel}</span>
                  <span className="text-slate-100 break-all">
                    {activeEmail.replyTo ?? activeEmail.fromAddress}
                  </span>
                </div>
                <div className="px-3.5 py-2 flex flex-wrap justify-between gap-2">
                  <span className="text-slate-400">{t.apps.email.returnPathLabel}</span>
                  <span className="text-slate-100 break-all">
                    {activeEmail.returnPath ?? activeEmail.fromAddress}
                  </span>
                </div>
                <div className="px-3.5 py-2 flex flex-wrap justify-between gap-2">
                  <span className="text-slate-400">Authentication-Results</span>
                  <span>
                    <span className={activeEmail.spfStatus === 'PASS' ? 'text-emerald-400' : 'text-rose-400'}>
                      spf={activeEmail.spfStatus.toLowerCase()}
                    </span>{' '}
                    <span className={activeEmail.dkimStatus === 'PASS' ? 'text-emerald-400' : 'text-rose-400'}>
                      dkim={activeEmail.dkimStatus.toLowerCase()}
                    </span>
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="p-6 space-y-4 max-w-2xl">
          {activeEmail.paragraphs.map((p, idx) => {
            const matchedRule = activeEmail.bodyEvidenceIds?.find((rule) =>
              p.includes(rule.matchText)
            );
            if (matchedRule) {
              return (
                <InspectableTrigger
                  key={idx}
                  evidenceId={matchedRule.evidenceId}
                  label={
                    lang === 'en'
                      ? 'Inspect message excerpt'
                      : 'Examinar trecho da mensagem'
                  }
                  variant="light"
                  className="p-3 border border-slate-200 rounded-lg bg-[#F8F9FB]"
                >
                  <p className="text-sm text-slate-800 leading-relaxed">{p}</p>
                </InspectableTrigger>
              );
            }
            return (
              <p key={idx} className="text-sm text-slate-800 leading-relaxed">
                {p}
              </p>
            );
          })}

          {activeEmail.ctaButton && (
            <div className="pt-2 space-y-2">
              {availableUrls.includes(activeEmail.ctaButton.targetUrl) ? (
                <button
                  type="button"
                  onClick={() => navigateBrowser(activeEmail.ctaButton!.targetUrl)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  <span>{activeEmail.ctaButton.label}</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </button>
              ) : null}

              <p className="text-xs font-mono text-slate-500">
                {lang === 'en' ? 'Link destination:' : 'Destino do link:'}{' '}
                {activeEmail.ctaButton.targetUrl}
              </p>

              {activeEmail.ctaButton.evidenceId && (
                <InspectableTrigger
                  evidenceId={activeEmail.ctaButton.evidenceId}
                  label={
                    lang === 'en'
                      ? 'Inspect button behavior and target URL'
                      : 'Examinar comportamento e destino do botão'
                  }
                  variant="light"
                  className="p-2.5 border border-slate-200 rounded-lg"
                >
                  <span className="text-xs text-slate-600">
                    {lang === 'en' ? 'Inspect action link:' : 'Inspecionar link de ação:'}{' '}
                    {activeEmail.ctaButton.targetUrl}
                  </span>
                </InspectableTrigger>
              )}
            </div>
          )}

          {activeEmail.attachments && activeEmail.attachments.length > 0 && (
            <div className="pt-3 border-t border-slate-200 space-y-2">
              <p className="text-[11px] font-mono text-slate-500">
                {t.apps.email.attachmentsLabel}
              </p>
              <div className="border border-slate-200 rounded-lg bg-[#F8F9FB] divide-y divide-slate-200 overflow-hidden">
                {activeEmail.attachments.map((att) => (
                  <InspectableTrigger
                    key={att.filename}
                    evidenceId={att.evidenceId}
                    label={
                      lang === 'en'
                        ? `Inspect attachment: ${att.filename}`
                        : `Examinar anexo: ${att.filename}`
                    }
                    variant="light"
                    className="px-3 py-2.5"
                  >
                    <div className="flex items-center justify-between gap-3 text-xs">
                      <span className="inline-flex items-center gap-2 font-mono text-slate-800">
                        <Paperclip className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                        {att.filename}
                      </span>
                      <span className="font-mono tabular-nums text-slate-500 shrink-0">{att.size}</span>
                    </div>
                  </InspectableTrigger>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
