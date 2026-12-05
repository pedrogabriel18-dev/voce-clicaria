import { Check, ExternalLink, Globe, Lock, Search, Star, Wrench } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  getLocalizedWorldBookmarks,
  getLocalizedWorldSearch,
  getLocalizedWorldWebPages,
  localizeCase,
  useTranslation,
} from '../../../i18n';
import { useGameStore } from '../../../store/useGameStore';
import type { CaseDefinition } from '../../../types/game';
import { FeiraJaPortalView } from '../../apps/browser/FeiraJaPortalView';
import { ForumPortalView } from '../../apps/browser/ForumPortalView';
import { NewsPortalView } from '../../apps/browser/NewsPortalView';
import { PhonePulsoApp } from './PhonePulsoApp';

interface PhoneBrowserAppProps {
  caseDef?: CaseDefinition | null;
}

export function PhoneBrowserApp({ caseDef }: PhoneBrowserAppProps) {
  const { lang, t } = useTranslation();
  const currentUrl = useGameStore((s) => s.phoneState.lastBrowserUrl);
  const triggeredEventIds = useGameStore((s) => s.worldState.triggeredEventIds);
  const activeInvestigation = useGameStore((s) => s.activeInvestigation);
  const navigatePhoneBrowser = useGameStore((s) => s.navigatePhoneBrowser);
  const navigateBrowser = useGameStore((s) => s.navigateBrowser);
  const inspectEvidence = useGameStore((s) => s.inspectEvidence);
  const sendToTool = useGameStore((s) => s.sendToTool);
  const setPhoneOpen = useGameStore((s) => s.setPhoneOpen);

  const [inputUrl, setInputUrl] = useState(currentUrl);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setInputUrl(currentUrl);
  }, [currentUrl]);

  const isCaseMode = Boolean(caseDef && activeInvestigation);
  const localizedCase = caseDef ? localizeCase(caseDef, lang) : null;
  const pages = localizedCase?.browserData?.pages ?? getLocalizedWorldWebPages(lang);
  const bookmarks = localizedCase?.browserData?.bookmarks ?? getLocalizedWorldBookmarks(lang);
  const searchEntries =
    localizedCase?.browserData?.searchIndex ?? getLocalizedWorldSearch(lang);

  const normalizedUrl = currentUrl.trim().replace(/\/+$/, '');
  const isHomeSearch =
    normalizedUrl === '' ||
    normalizedUrl === 'https://achatudo.example' ||
    normalizedUrl === 'achatudo.example';

  const activePage = isHomeSearch
    ? null
    : pages.find((p) => p.url.replace(/\/+$/, '') === normalizedUrl) ?? null;

  const discoveredIds = activeInvestigation?.discoveredEvidenceIds ?? [];

  const q = searchQuery.trim().toLowerCase();
  const filteredResults = q
    ? searchEntries.filter(
        (entry) =>
          entry.title.toLowerCase().includes(q) ||
          entry.snippet.toLowerCase().includes(q) ||
          entry.keywords.some((k) => k.toLowerCase().includes(q))
      )
    : searchEntries;

  const handleGo = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = inputUrl.trim();
    if (!raw) {
      navigatePhoneBrowser('https://achatudo.example');
      return;
    }
    const target =
      raw.startsWith('http://') || raw.startsWith('https://')
        ? raw
        : raw.includes('.example')
          ? `https://${raw}`
          : 'https://achatudo.example';
    if (!raw.includes('.example')) {
      setSearchQuery(raw);
    }
    navigatePhoneBrowser(target);
  };

  const renderInspectBtn = (evidenceId?: string) => {
    if (!isCaseMode || !evidenceId) return null;
    const done = discoveredIds.includes(evidenceId);
    return (
      <button
        type="button"
        onClick={() => inspectEvidence(evidenceId, true)}
        className={`inline-flex items-center gap-1 px-2 py-1 rounded text-[10.5px] font-semibold cursor-pointer transition-colors ${
          done
            ? 'bg-[#4FA373]/18 border border-[#4FA373]/40 text-[#1F5E3B]'
            : 'bg-[#E2E5E9] hover:bg-[#D5D8DC] border border-[#9FA5AE] text-[#17191C]'
        }`}
      >
        {done ? (
          <Check className="w-3 h-3" aria-hidden="true" />
        ) : (
          <Search className="w-3 h-3" aria-hidden="true" />
        )}
        <span>{done ? t.phone.browser.clueRecorded : t.phone.browser.inspectClue}</span>
      </button>
    );
  };

  const extractDomainFromUrl = (rawUrl: string): string => {
    try {
      const cleaned = rawUrl.startsWith('http') ? rawUrl : `https://${rawUrl}`;
      return new URL(cleaned).hostname;
    } catch {
      return rawUrl.replace(/^https?:\/\//, '').split('/')[0];
    }
  };

  const hasPageEvidence = Boolean(
    activePage &&
      (activePage.heroEvidenceId ||
        activePage.priceInfo?.evidenceId ||
        activePage.urgencyNotice?.evidenceId ||
        activePage.paymentMethods?.evidenceId ||
        activePage.footerLegal.evidenceId ||
        activePage.sections.some((sec) => Boolean(sec.evidenceId)) ||
        activePage.reviews?.some((rev) => Boolean(rev.evidenceId)))
  );

  const isPulsoPortal = normalizedUrl === 'https://pulso.example';
  const isFeiraJaPortal = normalizedUrl === 'https://feiraja.example' && !hasPageEvidence;
  const isForumPortal = normalizedUrl === 'https://forumbancada.example' && !hasPageEvidence;
  const isNewsPortal = normalizedUrl === 'https://folhadarede.example' && !hasPageEvidence;
  const isInteractivePortal =
    isPulsoPortal || isFeiraJaPortal || isForumPortal || isNewsPortal;

  const navigateInteractivePortal = (targetUrl: string) => {
    setInputUrl(targetUrl);
    navigatePhoneBrowser(targetUrl);
  };

  const isArticle = activePage?.kind === 'article' || activePage?.url.includes('folhadarede');

  return (
    <div className="h-full flex flex-col bg-[#F1F5F9] text-slate-900">
      {/* Crisp mobile address bar */}
      <form
        onSubmit={handleGo}
        className="shrink-0 p-2 border-b border-slate-300 bg-[#E2E8F0] flex items-center gap-1.5"
      >
        <div className="flex-1 flex items-center gap-1.5 bg-white border border-slate-300 rounded-lg px-2 py-1.5">
          <Lock
            className={`w-3 h-3 shrink-0 ${
              activePage?.isSecureBadge === false ? 'text-amber-600' : 'text-emerald-600'
            }`}
            aria-hidden="true"
          />
          <input
            type="text"
            value={inputUrl}
            onChange={(e) => setInputUrl(e.target.value)}
            placeholder={t.phone.browser.urlPlaceholder}
            className="w-full bg-transparent text-[11px] font-mono text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
        </div>
        {isCaseMode && activePage && (
          <button
            type="button"
            onClick={() => {
              sendToTool('domain', extractDomainFromUrl(activePage.url));
              setPhoneOpen(false);
            }}
            title={t.phone.browser.analyzeDomain}
            className="px-2 py-1.5 rounded-md bg-[#191B1E] hover:bg-[#292D32] text-[10px] font-medium text-[#F2F2F0] cursor-pointer shrink-0 inline-flex items-center gap-1"
          >
            <Wrench className="w-3 h-3" aria-hidden="true" />
          </button>
        )}
        <button
          type="button"
          onClick={() => {
            navigateBrowser(currentUrl || 'https://achatudo.example');
            setPhoneOpen(false);
          }}
          title={t.phone.browser.openOnDesktop}
          className="px-2 py-1.5 rounded-md bg-white hover:bg-slate-100 border border-slate-300 text-[10px] font-mono font-semibold text-slate-700 cursor-pointer shrink-0"
        >
          PC
        </button>
      </form>

      {/* Bookmarks ribbon */}
      <div className="shrink-0 px-2.5 border-b border-slate-300 bg-[#F8FAFC] flex items-center gap-1 overflow-x-auto">
        {bookmarks.map((bm) => {
          const isCurrent = bm.url === normalizedUrl;
          return (
            <button
              key={bm.url}
              type="button"
              onClick={() => {
                setInputUrl(bm.url);
                navigatePhoneBrowser(bm.url);
              }}
              className={`px-2 py-1.5 text-[10px] font-medium border-b-2 whitespace-nowrap cursor-pointer transition-colors ${
                isCurrent
                  ? 'border-[#1D4ED8] text-slate-950 font-semibold'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              {bm.label}
            </button>
          );
        })}
      </div>

      {/* Interactive Portal or Standard Mobile Web Viewport */}
      {isPulsoPortal ? (
        <div className="flex-1 min-h-0 overflow-hidden">
          <PhonePulsoApp />
        </div>
      ) : isInteractivePortal ? (
        <div className="flex-1 min-h-0 overflow-y-auto">
          {isFeiraJaPortal && (
            <FeiraJaPortalView lang={lang} onNavigate={navigateInteractivePortal} compact />
          )}
          {isForumPortal && (
            <ForumPortalView lang={lang} onNavigate={navigateInteractivePortal} compact />
          )}
          {isNewsPortal && (
            <NewsPortalView lang={lang} onNavigate={navigateInteractivePortal} compact />
          )}
        </div>
      ) : (
        <div
          className={`flex-1 overflow-y-auto p-3.5 space-y-3 ${
            isArticle ? 'bg-[#F4F5F7] text-[#17191C]' : 'bg-[#F8FAFC] text-slate-900'
          }`}
        >
        {isHomeSearch ? (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-[#1D4ED8] shrink-0" aria-hidden="true" />
              <span className="font-display text-sm font-bold text-slate-900">AchaTudo</span>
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
                placeholder={t.browser.achatudoSearchPlaceholder}
                className="w-full bg-white border border-slate-300 rounded-lg pl-8 pr-2.5 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#1D4ED8]"
              />
            </div>

            <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200 overflow-hidden">
              {filteredResults.map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => {
                    setInputUrl(entry.url);
                    navigatePhoneBrowser(entry.url);
                  }}
                  className="w-full text-left p-3 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <p className="text-[10px] font-mono text-emerald-700">{entry.displayUrl}</p>
                  <p className="text-xs font-semibold text-[#1D4ED8] mt-0.5">{entry.title}</p>
                  <p className="text-[11px] text-slate-600 mt-1 leading-snug">{entry.snippet}</p>
                </button>
              ))}
            </div>
          </div>
        ) : activePage ? (
          <article className="space-y-3">
            {activePage.bannerText && (
              <div
                className="px-2.5 py-1.5 rounded-md text-[10px] font-semibold text-white text-center"
                style={{ backgroundColor: activePage.themeAccent }}
              >
                {activePage.bannerText}
              </div>
            )}

            <header className="pb-2.5 border-b border-slate-300 space-y-1.5">
              <p className="text-[10px] font-mono uppercase tracking-[0.12em] text-slate-500">
                {activePage.siteName}
              </p>
              <h2
                className={`text-sm font-bold text-slate-950 leading-snug ${
                  isArticle ? 'font-editorial text-base' : 'font-display'
                }`}
              >
                {activePage.heroTitle}
              </h2>
              <p className="text-xs text-slate-700 leading-relaxed">{activePage.heroSubtitle}</p>
              {renderInspectBtn(activePage.heroEvidenceId)}
            </header>

            {activePage.urgencyNotice && (
              <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-300 space-y-1.5">
                <p className="text-[11px] font-semibold text-rose-800 leading-snug">
                  {activePage.urgencyNotice.text}
                </p>
                {renderInspectBtn(activePage.urgencyNotice.evidenceId)}
              </div>
            )}

            {activePage.priceInfo && (
              <div className="p-2.5 rounded-xl bg-white border border-slate-300 space-y-1.5">
                <div className="flex items-baseline justify-between gap-2 tabular-nums">
                  <div>
                    <span className="text-[10px] text-slate-400 line-through mr-2 font-mono">
                      {activePage.priceInfo.originalPrice}
                    </span>
                    <span className="text-sm font-bold text-slate-950 font-mono">
                      {activePage.priceInfo.offerPrice}
                    </span>
                  </div>
                  {activePage.priceInfo.discountLabel && (
                    <span className="text-[10px] font-mono font-bold text-rose-700">
                      {activePage.priceInfo.discountLabel}
                    </span>
                  )}
                </div>
                {renderInspectBtn(activePage.priceInfo.evidenceId)}
              </div>
            )}

            {activePage.paymentMethods && (
              <div className="p-2.5 rounded-xl bg-white border border-slate-300 space-y-1.5 text-[11px]">
                <p className="text-[10px] font-mono uppercase tracking-[0.1em] text-slate-500">
                  {t.phone.browser.paymentTitle}
                </p>
                <p className="text-slate-900 font-semibold">
                  {activePage.paymentMethods.methods.join(' · ')}
                </p>
                <p className="text-slate-700 tabular-nums">
                  {activePage.paymentMethods.beneficiaryName} ·{' '}
                  <span className="font-mono">{activePage.paymentMethods.beneficiaryDoc}</span>
                </p>
                <p className="text-slate-500 leading-snug">{activePage.paymentMethods.note}</p>
                {renderInspectBtn(activePage.paymentMethods.evidenceId)}
              </div>
            )}

            <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200 overflow-hidden">
              {activePage.sections
                .filter(
                  (sec) =>
                    !sec.unlockConditionEventId ||
                    triggeredEventIds.includes(sec.unlockConditionEventId)
                )
                .map((sec) => (
                  <section key={sec.id} className="p-3 space-y-1.5">
                    <h3 className="text-xs font-semibold text-slate-950 leading-snug">
                      {sec.heading}
                    </h3>
                    <p className="text-[11px] text-slate-700 leading-relaxed">{sec.body}</p>
                    <div className="flex flex-wrap items-center gap-2 pt-0.5">
                      {renderInspectBtn(sec.evidenceId)}
                      {sec.ctaUrl && (
                        <button
                          type="button"
                          onClick={() => {
                            setInputUrl(sec.ctaUrl!);
                            navigatePhoneBrowser(sec.ctaUrl!);
                          }}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1D4ED8] hover:underline cursor-pointer"
                        >
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                          <span>{sec.ctaLabel ?? sec.ctaUrl}</span>
                        </button>
                      )}
                    </div>
                  </section>
                ))}
            </div>

            {activePage.reviews && activePage.reviews.length > 0 && (
              <div className="space-y-2">
                <p className="text-[10px] font-mono uppercase tracking-[0.1em] text-slate-500">
                  {t.phone.browser.reviewsTitle}
                </p>
                <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200 overflow-hidden">
                  {activePage.reviews.map((rev) => (
                    <div key={rev.id} className="p-2.5 space-y-1 text-[11px]">
                      <div className="flex items-center justify-between gap-2 text-slate-500">
                        <span className="font-semibold text-slate-900">{rev.author}</span>
                        <span className="inline-flex items-center gap-1 font-mono tabular-nums text-amber-600">
                          <Star className="w-3 h-3 fill-current" aria-hidden="true" />
                          {rev.rating} · {rev.date}
                        </span>
                      </div>
                      <p className="text-slate-700 leading-snug">{rev.comment}</p>
                      {renderInspectBtn(rev.evidenceId)}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <footer className="pt-2.5 border-t border-slate-300 text-[10px] font-mono text-slate-500 space-y-1">
              <p className="font-semibold text-slate-700">{activePage.footerLegal.companyName}</p>
              <p>{activePage.footerLegal.cnpj}</p>
              <p>{activePage.footerLegal.address}</p>
              {renderInspectBtn(activePage.footerLegal.evidenceId)}
            </footer>
          </article>
        ) : (
          <div className="py-8 text-center space-y-3">
            <p className="text-xs font-semibold text-slate-900">
              {t.phone.browser.notFoundTitle}
            </p>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              {t.phone.browser.notFoundBody}
            </p>
            <button
              type="button"
              onClick={() => {
                setInputUrl('https://achatudo.example');
                navigatePhoneBrowser('https://achatudo.example');
              }}
              className="px-3 py-1.5 rounded-md bg-[#1D4ED8] text-white text-xs font-semibold cursor-pointer"
            >
              {t.phone.browser.goHome}
            </button>
          </div>
        )}
        </div>
      )}
    </div>
  );
}
