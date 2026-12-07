import { WifiOff } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { soundEngine } from '../../audio/soundEngine';
import { normalizeDomainQuery } from '../../engine/caseEngine';
import {
  getLocalizedWorldBookmarks,
  getLocalizedWorldSearch,
  getLocalizedWorldWebPages,
  useTranslation,
} from '../../i18n';
import { useGameStore } from '../../store/useGameStore';
import type { CaseDefinition, SimulatedSearchEntry, SimulatedWebPage } from '../../types/game';
import { AchaTudoHome, type SearchFilterKind } from './browser/AchaTudoHome';
import { BrowserChrome } from './browser/BrowserChrome';
import { SiteViews } from './browser/SiteViews';

interface BrowserAppProps {
  caseDef?: CaseDefinition;
}

function classifySearchEntry(
  entry: SimulatedSearchEntry,
  allPages: SimulatedWebPage[]
): SearchFilterKind {
  const page = allPages.find((p) => p.url === entry.url);
  if (
    entry.url.includes('pedrogabriel') ||
    entry.url.includes('pulso') ||
    entry.keywords.includes('criador') ||
    entry.keywords.includes('creator')
  ) {
    return 'creators';
  }
  if (entry.url.includes('forum') || entry.keywords.includes('forum')) {
    return 'forum';
  }
  if (page?.kind === 'article' || entry.url.includes('folha')) {
    return 'news';
  }
  if (
    page?.kind === 'ecommerce' ||
    entry.url.includes('feiraja') ||
    entry.keywords.includes('loja') ||
    entry.keywords.includes('shop')
  ) {
    return 'shop';
  }
  return 'all';
}

export function BrowserApp({ caseDef }: BrowserAppProps) {
  const screen = useGameStore((s) => s.screen);
  const activeInvestigation = useGameStore((s) => s.activeInvestigation);
  const freeRoamDesktop = useGameStore((s) => s.freeRoamDesktop);
  const triggeredEventIds = useGameStore((s) => s.worldState.triggeredEventIds);
  const reducedMotion = useGameStore((s) => s.settings.reducedMotion);
  const navigateBrowser = useGameStore((s) => s.navigateBrowser);
  const browserBack = useGameStore((s) => s.browserBack);
  const browserForward = useGameStore((s) => s.browserForward);
  const openBrowserTab = useGameStore((s) => s.openBrowserTab);
  const closeBrowserTab = useGameStore((s) => s.closeBrowserTab);
  const switchBrowserTab = useGameStore((s) => s.switchBrowserTab);
  const sendToTool = useGameStore((s) => s.sendToTool);
  const { lang, t } = useTranslation();

  const [searchQuery, setSearchQuery] = useState('');
  const [searchCategory, setSearchCategory] = useState<SearchFilterKind>('all');
  const [isLoading, setIsLoading] = useState(false);
  const [userBookmarks, setUserBookmarks] = useState<Array<{ label: string; url: string }>>([]);

  const isFreeRoam = screen === 'FREE_ROAM' || !caseDef;

  const worldPages = useMemo(() => getLocalizedWorldWebPages(lang), [lang]);
  const worldBookmarks = useMemo(() => getLocalizedWorldBookmarks(lang), [lang]);
  const worldSearch = useMemo(() => getLocalizedWorldSearch(lang), [lang]);

  const casePages = caseDef?.browserData?.pages ?? [];
  const allPages: SimulatedWebPage[] = isFreeRoam
    ? worldPages
    : [...casePages, ...worldPages.filter((wp) => !casePages.some((cp) => cp.url === wp.url))];

  const bookmarks = isFreeRoam
    ? worldBookmarks
    : caseDef?.browserData?.bookmarks ?? worldBookmarks;

  const searchEntries = isFreeRoam
    ? worldSearch
    : [
        ...(caseDef?.browserData?.searchIndex ?? []),
        ...worldSearch.filter(
          (we) => !(caseDef?.browserData?.searchIndex ?? []).some((ce) => ce.url === we.url)
        ),
      ];

  const tabs = isFreeRoam ? freeRoamDesktop.browserTabs : activeInvestigation?.browserTabs ?? [];
  const activeTabId = isFreeRoam
    ? freeRoamDesktop.activeBrowserTabId
    : activeInvestigation?.activeBrowserTabId;
  const activeTab = tabs.find((tItem) => tItem.id === activeTabId) ?? tabs[0];
  const activeUrl =
    activeTab?.url ??
    (isFreeRoam
      ? freeRoamDesktop.activeBrowserUrl
      : activeInvestigation?.activeBrowserUrl ??
        caseDef?.browserData?.initialUrl ??
        'https://achatudo.example');

  useEffect(() => {
    if (activeUrl.includes('?q=')) {
      const q = decodeURIComponent(activeUrl.split('?q=')[1] ?? '');
      setSearchQuery(q);
    } else if (activeUrl === 'https://achatudo.example') {
      setSearchQuery('');
    }
    if (reducedMotion) {
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    const timer = window.setTimeout(() => setIsLoading(false), 180);
    return () => window.clearTimeout(timer);
  }, [activeUrl, reducedMotion]);

  const canGoBack = (activeTab?.historyIndex ?? 0) > 0;
  const canGoForward =
    activeTab !== undefined && activeTab.historyIndex < activeTab.history.length - 1;

  const isSearchPage = activeUrl.startsWith('https://achatudo.example');
  const activePage: SimulatedWebPage | undefined = isSearchPage
    ? undefined
    : allPages.find((p) => p.url === activeUrl);

  const domain = normalizeDomainQuery(activeUrl);

  const handleRefresh = () => {
    soundEngine.playClick();
    if (reducedMotion) return;
    setIsLoading(true);
    window.setTimeout(() => setIsLoading(false), 200);
  };

  const handleSubmitAddress = (rawInput: string) => {
    const raw = rawInput.trim();
    if (!raw) return;

    const normalized = raw.startsWith('http') ? raw : `https://${raw}`;
    const exactPage = allPages.find(
      (p) => p.url === normalized || normalizeDomainQuery(p.url) === normalizeDomainQuery(raw)
    );
    if (exactPage) {
      navigateBrowser(exactPage.url);
      return;
    }

    if (normalizeDomainQuery(raw) === 'achatudo.example') {
      navigateBrowser('https://achatudo.example');
      return;
    }

    if (raw.includes('.') && !raw.includes(' ')) {
      navigateBrowser(normalized);
      return;
    }

    setSearchQuery(raw);
    navigateBrowser(`https://achatudo.example?q=${encodeURIComponent(raw)}`);
  };

  const handleSubmitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    navigateBrowser(
      q ? `https://achatudo.example?q=${encodeURIComponent(q)}` : 'https://achatudo.example'
    );
  };

  const handleToggleBookmark = (url: string, label: string) => {
    soundEngine.playPin();
    setUserBookmarks((prev) => {
      if (prev.some((b) => b.url === url)) {
        return prev.filter((b) => b.url !== url);
      }
      return [...prev, { label, url }];
    });
  };

  const trimmedSearch = searchQuery.trim().toLowerCase();
  const filteredSearchEntries = searchEntries.filter((entry) => {
    if (searchCategory !== 'all') {
      const cat = classifySearchEntry(entry, allPages);
      if (cat !== searchCategory) return false;
    }
    if (!trimmedSearch) return true;
    const hay =
      `${entry.title} ${entry.displayUrl} ${entry.snippet} ${entry.keywords.join(' ')}`.toLowerCase();
    return hay.includes(trimmedSearch);
  });

  const quickTopics = useMemo(
    () =>
      lang === 'en'
        ? [
            { label: 'Folha da Rede', url: 'https://folhadarede.example' },
            { label: 'Open Hardware Forum', url: 'https://forumbancada.example' },
            { label: 'Pulso', url: 'https://pulso.example' },
            { label: 'FeiraJá', url: 'https://feiraja.example' },
            { label: 'Ateliê Veridia', url: 'https://veridiacrafts.example' },
            { label: 'Pedro Gabriel', url: 'https://pedrogabriel.example' },
          ]
        : [
            { label: 'Folha da Rede', url: 'https://folhadarede.example' },
            { label: 'Fórum Hardware Livre', url: 'https://forumbancada.example' },
            { label: 'Pulso', url: 'https://pulso.example' },
            { label: 'FeiraJá', url: 'https://feiraja.example' },
            { label: 'Ateliê Veridia', url: 'https://veridiacrafts.example' },
            { label: 'Pedro Gabriel', url: 'https://pedrogabriel.example' },
          ],
    [lang]
  );

  const showCenteredSearchHome =
    isSearchPage &&
    activeUrl === 'https://achatudo.example' &&
    trimmedSearch === '' &&
    searchCategory === 'all';

  return (
    <div className="h-full flex flex-col bg-[#F1F5F9] text-slate-900 overflow-hidden font-product">
      <BrowserChrome
        lang={lang}
        t={t}
        tabs={tabs}
        activeTab={activeTab}
        activeUrl={activeUrl}
        activePage={activePage}
        allPages={allPages}
        bookmarks={bookmarks}
        userBookmarks={userBookmarks}
        domain={domain}
        isSearchPage={isSearchPage}
        isFreeRoam={isFreeRoam}
        isLoading={isLoading}
        canGoBack={canGoBack}
        canGoForward={canGoForward}
        onSwitchTab={switchBrowserTab}
        onCloseTab={closeBrowserTab}
        onOpenTab={openBrowserTab}
        onBack={browserBack}
        onForward={browserForward}
        onRefresh={handleRefresh}
        onNavigate={navigateBrowser}
        onSubmitAddress={handleSubmitAddress}
        onToggleBookmark={handleToggleBookmark}
        onSendToDomainTool={(dom) => sendToTool('domain', dom)}
      />

      <main className="flex-1 overflow-y-auto bg-[#F8FAFC]">
        {isSearchPage ? (
          <AchaTudoHome
            lang={lang}
            t={t}
            searchQuery={searchQuery}
            searchCategory={searchCategory}
            showCenteredHome={showCenteredSearchHome}
            filteredEntries={filteredSearchEntries}
            totalEntriesCount={searchEntries.length}
            allPages={allPages}
            quickTopics={quickTopics}
            onSearchQueryChange={setSearchQuery}
            onCategoryChange={setSearchCategory}
            onSubmitSearch={handleSubmitSearch}
            onNavigate={navigateBrowser}
            onResetHome={() => {
              setSearchQuery('');
              setSearchCategory('all');
              navigateBrowser('https://achatudo.example');
            }}
          />
        ) : activePage ? (
          <SiteViews
            lang={lang}
            t={t}
            activePage={activePage}
            domain={domain}
            triggeredEventIds={triggeredEventIds}
            onNavigate={navigateBrowser}
          />
        ) : (
          <div className="min-h-full bg-[#F8FAFC] text-slate-800 flex items-center justify-center p-8">
            <div className="max-w-md w-full bg-white border border-slate-200 rounded-xl p-6 space-y-4 shadow-2xs">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600 shrink-0">
                  <WifiOff className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-mono text-slate-500">ERR_SANDBOX_ADDRESS</p>
                  <h2 className="font-display text-base font-bold text-slate-900">
                    {t.browser.notFoundTitle}
                  </h2>
                </div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t.browser.notFoundBody}
              </p>
              <p className="text-xs font-mono text-slate-500 bg-slate-50 border border-slate-200 rounded-md px-3 py-2 break-all">
                {activeUrl}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => navigateBrowser('https://achatudo.example')}
                  className="px-4 py-2 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold cursor-pointer"
                >
                  {t.browser.notFoundBackHome}
                </button>
                {!isFreeRoam && domain && (
                  <button
                    type="button"
                    onClick={() => sendToTool('domain', domain)}
                    className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer"
                  >
                    {t.workbench.sendToDomainTool}
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
