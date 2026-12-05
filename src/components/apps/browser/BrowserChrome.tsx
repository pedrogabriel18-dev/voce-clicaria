import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Clock,
  Home,
  Lock,
  Plus,
  RotateCw,
  Search,
  Star,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { soundEngine } from '../../../audio/soundEngine';
import type { UIStrings } from '../../../i18n';
import type { BrowserTabState } from '../../../store/useGameStore';
import type { GameLanguage, SimulatedWebPage } from '../../../types/game';
import { AppIcon } from '../../ui/AppIcon';

interface BrowserChromeProps {
  lang: GameLanguage;
  t: UIStrings;
  tabs: BrowserTabState[];
  activeTab?: BrowserTabState;
  activeUrl: string;
  activePage?: SimulatedWebPage;
  allPages: SimulatedWebPage[];
  bookmarks: Array<{ label: string; url: string }>;
  userBookmarks: Array<{ label: string; url: string }>;
  domain: string;
  isSearchPage: boolean;
  isFreeRoam: boolean;
  isLoading: boolean;
  canGoBack: boolean;
  canGoForward: boolean;
  onSwitchTab: (tabId: string) => void;
  onCloseTab: (tabId: string) => void;
  onOpenTab: (url?: string) => void;
  onBack: () => void;
  onForward: () => void;
  onRefresh: () => void;
  onNavigate: (url: string) => void;
  onSubmitAddress: (raw: string) => void;
  onToggleBookmark: (url: string, label: string) => void;
  onSendToDomainTool: (domain: string) => void;
}

export function getTabLabel(
  url: string,
  allPages: SimulatedWebPage[],
  fallbackTabLabel: string
): string {
  if (url.startsWith('https://achatudo.example')) {
    return 'AchaTudo';
  }
  const page = allPages.find((p) => p.url === url);
  if (page) return page.siteName;
  const clean = url.replace(/^https?:\/\//, '').split('/')[0];
  return clean || fallbackTabLabel;
}

export function BrowserChrome({
  lang,
  t,
  tabs,
  activeTab,
  activeUrl,
  activePage,
  allPages,
  bookmarks,
  userBookmarks,
  domain,
  isSearchPage,
  isFreeRoam,
  isLoading,
  canGoBack,
  canGoForward,
  onSwitchTab,
  onCloseTab,
  onOpenTab,
  onBack,
  onForward,
  onRefresh,
  onNavigate,
  onSubmitAddress,
  onToggleBookmark,
  onSendToDomainTool,
}: BrowserChromeProps) {
  const [addressValue, setAddressValue] = useState(activeUrl);
  const [showHistoryPopover, setShowHistoryPopover] = useState(false);
  const [showCertPopover, setShowCertPopover] = useState(false);
  const historyRef = useRef<HTMLDivElement | null>(null);
  const certRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setAddressValue(activeUrl);
    setShowHistoryPopover(false);
    setShowCertPopover(false);
  }, [activeUrl]);

  useEffect(() => {
    if (!showHistoryPopover && !showCertPopover) return;
    const onPointerDown = (e: MouseEvent) => {
      if (historyRef.current && !historyRef.current.contains(e.target as Node)) {
        setShowHistoryPopover(false);
      }
      if (certRef.current && !certRef.current.contains(e.target as Node)) {
        setShowCertPopover(false);
      }
    };
    window.addEventListener('mousedown', onPointerDown);
    return () => window.removeEventListener('mousedown', onPointerDown);
  }, [showHistoryPopover, showCertPopover]);

  const mergedBookmarks = [
    ...bookmarks,
    ...userBookmarks.filter((ub) => !bookmarks.some((b) => b.url === ub.url)),
  ];
  const isCurrentBookmarked = mergedBookmarks.some((bm) => bm.url === activeUrl);
  const tabHistoryUrls = activeTab?.history ?? [];

  return (
    <>
      {/* Tab Bar */}
      <div className="bg-[#DCE2EC] border-b border-slate-300 px-2.5 pt-2 flex items-end gap-1 overflow-x-auto shrink-0">
        <div className="flex items-center gap-1.5 pr-2 pb-1.5 shrink-0">
          <AppIcon id="browser" size="xs" />
          <span className="text-[11px] font-semibold tracking-tight text-slate-700 hidden sm:inline">
            NavegaBR
          </span>
        </div>

        {tabs.map((tab) => {
          const isCurrent = tab.id === activeTab?.id;
          return (
            <div
              key={tab.id}
              className={`group flex items-center gap-2 px-3 py-1.5 text-xs rounded-t-lg border-t border-x max-w-[195px] shrink-0 transition-colors ${
                isCurrent
                  ? 'bg-[#F8FAFC] border-slate-300 text-slate-900 font-semibold -mb-px pb-2 shadow-2xs'
                  : 'bg-[#CFD7E2]/80 border-transparent text-slate-600 hover:text-slate-900 hover:bg-[#E2E8F0]'
              }`}
            >
              <button
                type="button"
                onClick={() => onSwitchTab(tab.id)}
                className="flex items-center gap-1.5 min-w-0 flex-1 text-left cursor-pointer"
              >
                <span className="truncate text-[11px]">
                  {getTabLabel(tab.url, allPages, t.browser.newTabTooltip)}
                </span>
              </button>
              {tabs.length > 1 && (
                <button
                  type="button"
                  onClick={() => onCloseTab(tab.id)}
                  aria-label={t.common.close}
                  className="p-0.5 rounded-full text-slate-400 hover:text-slate-900 hover:bg-slate-200 cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          );
        })}

        <button
          type="button"
          onClick={() => onOpenTab('https://achatudo.example')}
          aria-label={t.browser.newTabTooltip}
          title={t.browser.newTabTooltip}
          className="mb-1 p-1.5 rounded-md text-slate-600 hover:text-slate-900 hover:bg-slate-300/70 cursor-pointer shrink-0"
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Omnibox + Bookmarks */}
      <div className="bg-[#F8FAFC] text-slate-800 px-3 pt-2 border-b border-slate-300 shrink-0 relative">
        <div className="flex items-center gap-1.5 pb-2">
          <button
            type="button"
            disabled={!canGoBack}
            onClick={onBack}
            aria-label={t.browser.backTooltip}
            title={t.browser.backTooltip}
            className="p-1.5 rounded-md hover:bg-slate-200/80 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            disabled={!canGoForward}
            onClick={onForward}
            aria-label={t.browser.forwardTooltip}
            title={t.browser.forwardTooltip}
            className="p-1.5 rounded-md hover:bg-slate-200/80 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={onRefresh}
            aria-label={t.browser.reloadTooltip}
            title={t.browser.reloadTooltip}
            className="p-1.5 rounded-md hover:bg-slate-200/80 transition-colors cursor-pointer"
          >
            <RotateCw
              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                isLoading ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('https://achatudo.example')}
            aria-label="AchaTudo Home"
            title="AchaTudo"
            className="p-1.5 rounded-md hover:bg-slate-200/80 transition-colors cursor-pointer"
          >
            <Home className="w-3.5 h-3.5" />
          </button>

          {/* Address Omnibox */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onSubmitAddress(addressValue);
            }}
            className="flex-1 flex items-center gap-2 bg-white border border-slate-300 rounded-lg px-2.5 py-1 min-w-0 focus-within:border-[#1D4ED8] focus-within:ring-2 focus-within:ring-blue-500/15 relative transition-all"
          >
            <div className="relative shrink-0" ref={certRef}>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setShowCertPopover((v) => !v);
                }}
                className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[11px] font-medium hover:bg-slate-100 cursor-pointer transition-colors ${
                  isSearchPage
                    ? 'text-slate-500'
                    : activePage?.isSecureBadge === false
                      ? 'text-amber-700'
                      : 'text-emerald-700'
                }`}
              >
                <Lock className="w-3 h-3" aria-hidden="true" />
                <span className="hidden md:inline">
                  {activePage?.isSecureBadge === false
                    ? t.browser.warningLabel
                    : t.browser.secureLabel}
                </span>
              </button>

              {showCertPopover && (
                <div className="absolute left-0 mt-2 w-72 bg-white border border-slate-300 rounded-xl shadow-xl z-30 p-3.5 space-y-2 text-left">
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200">
                    <span className="font-mono text-xs font-semibold text-slate-900 truncate">
                      {domain || 'achatudo.example'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowCertPopover(false)}
                      className="p-0.5 rounded-full text-slate-400 hover:text-slate-700 cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    {activePage?.isSecureBadge === false
                      ? lang === 'en'
                        ? 'Connection warning: missing or mismatched transport details. Always verify domain age and registrant.'
                        : 'Alerta de conexão: verifique a idade do domínio e quem o registrou antes de confiar.'
                      : lang === 'en'
                        ? 'Encrypted HTTPS connection. Note: the padlock confirms transport encryption only — never site legitimacy.'
                        : 'Conexão HTTPS criptografada. Atenção: o cadeado confirma apenas o tráfego cifrado, não a legitimidade do domínio.'}
                  </p>
                  {!isFreeRoam && !isSearchPage && domain && (
                    <button
                      type="button"
                      onClick={() => {
                        setShowCertPopover(false);
                        onSendToDomainTool(domain);
                      }}
                      className="w-full py-1.5 px-2.5 rounded-md bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-semibold cursor-pointer"
                    >
                      {t.workbench.sendToDomainTool}
                    </button>
                  )}
                </div>
              )}
            </div>
            <span className="text-slate-300 hidden md:inline" aria-hidden="true">
              |
            </span>
            <input
              type="text"
              value={addressValue}
              onChange={(e) => setAddressValue(e.target.value)}
              placeholder={t.browser.urlPlaceholder}
              aria-label={t.browser.urlPlaceholder}
              className="w-full bg-transparent font-mono text-xs text-slate-800 focus:outline-none min-w-0"
            />
            {!isSearchPage && activePage && (
              <button
                type="button"
                onClick={() => onToggleBookmark(activeUrl, activePage.siteName)}
                title={lang === 'en' ? 'Bookmark page' : 'Salvar nos favoritos'}
                aria-label={lang === 'en' ? 'Bookmark page' : 'Salvar nos favoritos'}
                className={`p-1 rounded hover:bg-slate-100 cursor-pointer shrink-0 ${
                  isCurrentBookmarked ? 'text-amber-500' : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                <Star className={`w-3.5 h-3.5 ${isCurrentBookmarked ? 'fill-current' : ''}`} />
              </button>
            )}
            <button
              type="submit"
              className="text-[11px] font-semibold text-[#1D4ED8] hover:text-[#1E40AF] px-1.5 cursor-pointer shrink-0 whitespace-nowrap"
            >
              {t.browser.goBtn}
            </button>
          </form>

          {/* Tab History Popover */}
          <div className="relative" ref={historyRef}>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setShowHistoryPopover((v) => !v);
              }}
              aria-label={t.browser.historyTooltip}
              title={t.browser.historyTooltip}
              className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                showHistoryPopover
                  ? 'bg-blue-100 text-blue-800'
                  : 'hover:bg-slate-200/80 text-slate-600'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
            </button>

            {showHistoryPopover && (
              <div className="absolute right-0 mt-2 w-72 bg-white border border-slate-300 rounded-xl shadow-xl z-30 overflow-hidden">
                <div className="px-3 py-2 bg-slate-100 border-b border-slate-200 flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-slate-700">
                    {t.browser.historyTitle}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowHistoryPopover(false)}
                    className="p-0.5 rounded-full text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
                {tabHistoryUrls.length === 0 ? (
                  <p className="p-3 text-xs text-slate-500">{t.browser.historyEmpty}</p>
                ) : (
                  <div className="max-h-56 overflow-y-auto divide-y divide-slate-100">
                    {[...tabHistoryUrls].reverse().map((histUrl, idx) => (
                      <button
                        key={`${histUrl}-${idx}`}
                        type="button"
                        onClick={() => {
                          onNavigate(histUrl);
                          setShowHistoryPopover(false);
                        }}
                        className="w-full text-left px-3 py-2 hover:bg-blue-50/70 transition-colors cursor-pointer"
                      >
                        <p className="text-xs font-medium text-slate-800 truncate">
                          {getTabLabel(histUrl, allPages, t.browser.newTabTooltip)}
                        </p>
                        <p className="text-[10px] font-mono text-slate-400 truncate">{histUrl}</p>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {!isFreeRoam && !isSearchPage && domain && (
            <button
              type="button"
              onClick={() => onSendToDomainTool(domain)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Search className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.workbench.sendToDomainTool}</span>
            </button>
          )}
        </div>

        {/* Bookmarks Strip */}
        <div className="flex items-center gap-1 overflow-x-auto border-t border-slate-200/80 pt-1">
          <span className="inline-flex items-center gap-1 text-[10.5px] font-mono text-slate-500 shrink-0 mr-1.5 pb-1.5">
            <Bookmark className="w-3 h-3" aria-hidden="true" />
            <span>{t.browser.bookmarksLabel}:</span>
          </span>
          {mergedBookmarks.map((bm) => {
            const isCurrent =
              bm.url === activeUrl ||
              (bm.url === 'https://achatudo.example' && isSearchPage);
            return (
              <button
                key={bm.url}
                type="button"
                onClick={() => onNavigate(bm.url)}
                className={`px-2.5 pb-1.5 pt-1 text-[11px] border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                  isCurrent
                    ? 'border-[#1D4ED8] text-slate-900 font-semibold'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                {bm.label}
              </button>
            );
          })}
        </div>

        {/* Subtle Page Loading Bar */}
        {isLoading && (
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#1D4ED8] opacity-85"
          />
        )}
      </div>
    </>
  );
}
