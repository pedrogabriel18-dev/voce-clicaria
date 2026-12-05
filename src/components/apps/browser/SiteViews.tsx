import {
  ExternalLink,
  Newspaper,
  ShieldAlert,
  ShieldCheck,
  ShoppingBag,
  Star,
  ThumbsUp,
  User,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { soundEngine } from '../../../audio/soundEngine';
import type { UIStrings } from '../../../i18n';
import type { GameLanguage, SimulatedWebPage } from '../../../types/game';
import { InspectableTrigger } from '../../ui/InspectableTrigger';
import { PixelPortrait } from '../../ui/PixelPortrait';
import {
  fallbackIllustrationForPage,
  resolveIllustrationId,
  SimulatedIllustration,
} from '../../ui/SimulatedIllustration';
import { PulsoApp } from '../PulsoApp';
import { FeiraJaPortalView } from './FeiraJaPortalView';
import { ForumPortalView } from './ForumPortalView';
import { NewsPortalView } from './NewsPortalView';

interface SiteViewsProps {
  lang: GameLanguage;
  t: UIStrings;
  activePage: SimulatedWebPage;
  domain: string;
  triggeredEventIds: string[];
  onNavigate: (url: string) => void;
}

export function SiteViews({
  lang,
  t,
  activePage,
  domain,
  triggeredEventIds,
  onNavigate,
}: SiteViewsProps) {
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const [activeNavIdx, setActiveNavIdx] = useState<number | null>(null);
  const [upvotedPosts, setUpvotedPosts] = useState<Record<string, boolean>>({});
  const [marketplaceSectionFilter, setMarketplaceSectionFilter] = useState<
    'all' | 'checkout' | 'reviews' | 'legal'
  >('all');

  useEffect(() => {
    setActiveNavIdx(null);
    setMarketplaceSectionFilter('all');
  }, [activePage.url]);

  const urlNorm = activePage.url.trim().replace(/\/+$/, '');
  const hasPageEvidence =
    Boolean(activePage.heroEvidenceId) ||
    Boolean(activePage.priceInfo?.evidenceId) ||
    Boolean(activePage.urgencyNotice?.evidenceId) ||
    Boolean(activePage.paymentMethods?.evidenceId) ||
    Boolean(activePage.footerLegal.evidenceId) ||
    activePage.sections.some((sec) => Boolean(sec.evidenceId)) ||
    Boolean(activePage.reviews?.some((rev) => Boolean(rev.evidenceId)));

  if (urlNorm === 'https://pulso.example') {
    return <PulsoApp embedded onNavigateExternal={onNavigate} />;
  }

  if (urlNorm === 'https://feiraja.example' && !hasPageEvidence) {
    return <FeiraJaPortalView lang={lang} onNavigate={onNavigate} />;
  }

  if (urlNorm === 'https://forumbancada.example' && !hasPageEvidence) {
    return <ForumPortalView lang={lang} onNavigate={onNavigate} />;
  }

  if (urlNorm === 'https://folhadarede.example' && !hasPageEvidence) {
    return <NewsPortalView lang={lang} onNavigate={onNavigate} />;
  }

  const variant = activePage.layoutVariant ?? 'corporate_clean';
  const visibleSections = activePage.sections.filter(
    (sec) =>
      !sec.unlockConditionEventId || triggeredEventIds.includes(sec.unlockConditionEventId)
  );

  const isNewspaperSite =
    activePage.kind === 'article' || activePage.url.includes('folhadarede');
  const isForumSite =
    activePage.url.includes('forumbancada') ||
    activePage.url.includes('forumifigenia') ||
    activePage.url.includes('forum');
  const isCreatorSite =
    activePage.url.includes('pedrogabriel.example') || variant === 'indie_modest';
  const isBureaucraticPortal =
    !isNewspaperSite &&
    !isForumSite &&
    !isCreatorSite &&
    (variant === 'bureaucratic' || activePage.kind === 'portal');
  const isMarketplaceSite =
    activePage.kind === 'ecommerce' &&
    !isNewspaperSite &&
    !isForumSite &&
    !isCreatorSite &&
    !isBureaucraticPortal;

  const heroIllustrationId = resolveIllustrationId(activePage.heroImage);
  const fallbackIlloId = fallbackIllustrationForPage(activePage.kind, activePage.url, variant);

  if (isNewspaperSite) {
    const focusedSections =
      activeNavIdx !== null && visibleSections.length > 1
        ? visibleSections.filter((_, idx) => idx % (activePage.navLinks?.length ?? 1) === activeNavIdx || idx === activeNavIdx)
        : visibleSections;
    const shownSections = focusedSections.length > 0 ? focusedSections : visibleSections;

    return (
      <div className="min-h-full bg-[#F7F4ED] text-stone-900">
        <div className="border-b-2 border-stone-900 bg-[#FFFDF8] px-6 py-5">
          <div className="max-w-5xl mx-auto space-y-3">
            <div className="flex flex-wrap items-center justify-between text-[11px] font-mono text-stone-500 border-b border-stone-300 pb-2">
              <span>{domain}</span>
              <span>{lang === 'en' ? 'Digital Edition · Brazil' : 'Edição Digital · Brasil'}</span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Newspaper className="w-7 h-7 text-stone-900 shrink-0" aria-hidden="true" />
                <h1 className="font-editorial font-bold text-3xl sm:text-4xl tracking-tight text-stone-950">
                  {activePage.siteName}
                </h1>
              </div>
              {activePage.navLinks && (
                <nav className="flex flex-wrap gap-2 text-xs font-medium tracking-wide text-stone-600">
                  {activeNavIdx !== null && (
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setActiveNavIdx(null);
                      }}
                      className="px-2 py-1 rounded bg-stone-200 text-stone-900 cursor-pointer"
                    >
                      {lang === 'en' ? 'All' : 'Tudo'}
                    </button>
                  )}
                  {activePage.navLinks.map((n, idx) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setActiveNavIdx((prev) => (prev === idx ? null : idx));
                      }}
                      className={`px-2 py-1 rounded transition-colors cursor-pointer ${
                        activeNavIdx === idx
                          ? 'bg-stone-900 text-white'
                          : 'hover:bg-stone-200/70 text-stone-700'
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </nav>
              )}
            </div>
          </div>
        </div>

        <div className="max-w-5xl mx-auto p-6 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <article className="lg:col-span-8 bg-[#FFFDF8] border-y-2 border-stone-900 px-6 py-6 space-y-3">
              <InspectableTrigger
                evidenceId={activePage.heroEvidenceId}
                label={t.browser.inspectElementHint}
                variant="light"
              >
                <p className="text-[10.5px] font-mono uppercase tracking-[0.16em] text-stone-500 mb-1.5">
                  {lang === 'en' ? 'Lead Investigation' : 'Reportagem Especial'}
                </p>
                <h2 className="font-editorial font-bold text-2xl sm:text-3xl text-stone-950 leading-tight text-balance">
                  {activePage.heroTitle}
                </h2>
                <p className="font-editorial text-sm sm:text-base text-stone-700 mt-3 leading-relaxed first-letter:text-3xl first-letter:font-bold first-letter:mr-1 first-letter:float-left first-letter:leading-none">
                  {activePage.heroSubtitle}
                </p>
              </InspectableTrigger>
            </article>

            <aside className="lg:col-span-4 bg-[#FFFDF8] border border-stone-300 p-4 space-y-3">
              <p className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-stone-600 border-b border-stone-300 pb-1.5 font-semibold">
                {lang === 'en' ? 'Editorial Desk Index' : 'Notas da Redação'}
              </p>
              <div className="divide-y divide-stone-200">
                {visibleSections.slice(0, 2).map((sec) => (
                  <div key={sec.id} className="py-2.5 first:pt-0 last:pb-0">
                    <p className="font-editorial font-bold text-sm text-stone-900 leading-snug">
                      {sec.heading}
                    </p>
                    <p className="text-[11px] text-stone-600 mt-1 line-clamp-2">{sec.body}</p>
                  </div>
                ))}
              </div>
            </aside>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-stone-300 bg-[#FFFDF8] divide-y md:divide-y-0 md:divide-x divide-stone-300">
            {shownSections.map((sec) => (
              <InspectableTrigger
                key={sec.id}
                evidenceId={sec.evidenceId}
                label={t.browser.inspectElementHint}
                variant="light"
                className="p-5 h-full flex flex-col justify-between border-b border-stone-200/70"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2 text-[10.5px] font-mono uppercase tracking-[0.1em] text-stone-500">
                    <span>{lang === 'en' ? 'Dispatch' : 'Reportagem'}</span>
                    {sec.unlockConditionEventId && (
                      <span className="px-1.5 py-0.5 bg-stone-900 text-white rounded-sm">
                        {lang === 'en' ? 'Update' : 'Atualização'}
                      </span>
                    )}
                  </div>
                  <h3 className="font-editorial font-bold text-lg text-stone-950 leading-snug">
                    {sec.heading}
                  </h3>
                  <p className="font-editorial text-xs sm:text-sm text-stone-700 mt-2 leading-relaxed">
                    {sec.body}
                  </p>
                </div>
                {sec.ctaUrl && sec.ctaLabel && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigate(sec.ctaUrl!);
                    }}
                    className="mt-4 inline-flex items-center px-3 py-1.5 bg-stone-900 text-white text-xs font-medium cursor-pointer self-start rounded-sm"
                  >
                    {sec.ctaLabel}
                  </button>
                )}
              </InspectableTrigger>
            ))}
          </div>

          <InspectableTrigger
            evidenceId={activePage.footerLegal.evidenceId}
            label={t.browser.inspectFooter}
            variant="light"
            className="border-t-2 border-stone-300 pt-4 px-2 pb-2"
          >
            <div className="text-xs text-stone-500 font-mono space-y-0.5">
              <p className="font-semibold text-stone-800">{activePage.footerLegal.companyName}</p>
              <p>
                {activePage.footerLegal.cnpj} · {activePage.footerLegal.address}
              </p>
            </div>
          </InspectableTrigger>
        </div>
      </div>
    );
  }

  if (isForumSite) {
    return (
      <div className="min-h-full bg-[#E5E9F0] text-slate-900">
        <div className="bg-[#1B2434] text-white border-b-2 border-slate-700 px-6 py-4">
          <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="font-mono font-bold text-lg tracking-tight">{activePage.siteName}</h1>
              <p className="text-xs text-slate-300">{activePage.heroSubtitle}</p>
            </div>
            {activePage.navLinks && (
              <div className="flex flex-wrap gap-1.5 text-xs font-mono">
                {activePage.navLinks.map((n, idx) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setActiveNavIdx((prev) => (prev === idx ? null : idx));
                    }}
                    className={`px-2.5 py-1 rounded cursor-pointer transition-colors ${
                      activeNavIdx === idx
                        ? 'bg-white text-slate-900 font-semibold'
                        : 'text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="max-w-4xl mx-auto p-5 space-y-4">
          <div className="bg-white border border-slate-300 rounded-xl overflow-hidden shadow-2xs">
            <div className="bg-slate-100 border-b border-slate-300 px-4 py-2 text-[11px] font-mono font-semibold text-slate-600 flex justify-between gap-4">
              <span>{activePage.heroTitle}</span>
              <span>{domain}</span>
            </div>

            <div className="divide-y divide-slate-200">
              {visibleSections.map((sec, idx) => {
                const authorChar =
                  idx === 0 ? 'ch-lucia-explica' : idx === 1 ? 'ch-oficina-caico' : 'rafael-costa';
                const upvoted = Boolean(upvotedPosts[sec.id]);
                const baseVotes = 12 + idx * 7;
                return (
                  <InspectableTrigger
                    key={sec.id}
                    evidenceId={sec.evidenceId}
                    label={t.browser.inspectElementHint}
                    variant="light"
                    className="hover:bg-slate-50/70"
                  >
                    <div className="flex flex-col sm:flex-row">
                      <div className="sm:w-36 shrink-0 bg-slate-50 border-b sm:border-b-0 sm:border-r border-slate-200 p-3 flex sm:flex-col items-center sm:items-start gap-2.5">
                        <PixelPortrait characterId={authorChar} size={36} rounded="full" />
                        <div className="min-w-0">
                          <p className="text-[11px] font-mono font-semibold text-slate-700 tabular-nums">
                            #{String(idx + 1).padStart(2, '0')}
                          </p>
                          <p className="text-[10px] font-mono text-slate-500">
                            {idx === 0
                              ? lang === 'en'
                                ? 'Thread OP'
                                : 'Autor'
                              : lang === 'en'
                                ? 'Member'
                                : 'Membro'}
                          </p>
                        </div>
                      </div>
                      <div className="min-w-0 flex-1 p-4 space-y-2">
                        <h3 className="text-sm font-bold text-slate-900">{sec.heading}</h3>
                        <p className="text-xs text-slate-700 leading-relaxed">{sec.body}</p>
                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              soundEngine.playClick();
                              setUpvotedPosts((prev) => ({ ...prev, [sec.id]: !prev[sec.id] }));
                            }}
                            className={`inline-flex items-center gap-1 px-2 py-1 rounded border text-[11px] font-mono cursor-pointer ${
                              upvoted
                                ? 'bg-blue-50 border-blue-300 text-blue-800 font-semibold'
                                : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                            }`}
                          >
                            <ThumbsUp className="w-3 h-3" aria-hidden="true" />
                            <span className="tabular-nums">{baseVotes + (upvoted ? 1 : 0)}</span>
                          </button>

                          {sec.ctaUrl && sec.ctaLabel && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onNavigate(sec.ctaUrl!);
                              }}
                              className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-900 text-white text-[11px] font-mono rounded-md cursor-pointer"
                            >
                              <ExternalLink className="w-3 h-3" aria-hidden="true" />
                              <span>{sec.ctaLabel}</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </InspectableTrigger>
                );
              })}
            </div>
          </div>

          <InspectableTrigger
            evidenceId={activePage.footerLegal.evidenceId}
            label={t.browser.inspectFooter}
            variant="light"
            className="px-2 pb-2"
          >
            <p className="text-[11px] font-mono text-slate-500">
              {activePage.footerLegal.companyName} · {activePage.footerLegal.address}
            </p>
          </InspectableTrigger>
        </div>
      </div>
    );
  }

  if (isBureaucraticPortal) {
    return (
      <div className="min-h-full bg-[#ECEFF4] text-slate-900">
        <div className="bg-[#0F172A] text-white border-b-2 border-[#1E293B] px-6 py-4">
          <div className="max-w-3xl mx-auto flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
              <span className="font-display font-bold text-base tracking-tight">
                {activePage.siteName}
              </span>
            </div>
            {activePage.navLinks && activePage.navLinks.length > 0 && (
              <div className="hidden sm:flex items-center gap-2 text-xs font-mono">
                {activePage.navLinks.map((nav, idx) => (
                  <button
                    key={nav}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setActiveNavIdx((prev) => (prev === idx ? null : idx));
                    }}
                    className={`px-2 py-0.5 rounded cursor-pointer ${
                      activeNavIdx === idx ? 'bg-white/20 text-white' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {nav}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {activePage.bannerText && (
          <div
            className="px-6 py-2 text-xs font-mono text-white"
            style={{ backgroundColor: activePage.themeAccent }}
          >
            <div className="max-w-3xl mx-auto flex items-center justify-between gap-4">
              <span>{activePage.bannerText}</span>
              <span className="opacity-75">{domain}</span>
            </div>
          </div>
        )}

        <div className="max-w-3xl mx-auto p-6 space-y-5">
          <div className="bg-white border border-slate-300 rounded-xl overflow-hidden shadow-2xs">
            <div className="px-5 py-2.5 bg-slate-100 border-b border-slate-300 flex items-center justify-between text-[11px] font-mono text-slate-600">
              <span>{lang === 'en' ? 'OFFICIAL RECORD / PORTAL' : 'REGISTRO / ATENDIMENTO'}</span>
              <span>{domain}</span>
            </div>
            <div className="p-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
              {activePage.heroImage && (
                <div className="md:col-span-4 overflow-hidden bg-slate-100 aspect-[4/3] rounded-lg border border-slate-200">
                  {heroIllustrationId ? (
                    <SimulatedIllustration
                      id={heroIllustrationId}
                      alt={activePage.heroTitle}
                      className="w-full h-full border-0 rounded-none"
                    />
                  ) : !imgErrors[activePage.url] ? (
                    <img
                      src={activePage.heroImage}
                      alt={activePage.heroTitle}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setImgErrors((prev) => ({ ...prev, [activePage.url]: true }))
                      }
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <SimulatedIllustration
                      id={fallbackIlloId}
                      alt={activePage.heroTitle}
                      className="w-full h-full border-0 rounded-none"
                    />
                  )}
                </div>
              )}
              <div className={activePage.heroImage ? 'md:col-span-8 space-y-3' : 'md:col-span-12 space-y-3'}>
                <InspectableTrigger
                  evidenceId={activePage.heroEvidenceId}
                  label={t.browser.inspectElementHint}
                  variant="light"
                  className="p-2 -m-2"
                >
                  <h1 className="font-display text-xl font-bold text-slate-900">
                    {activePage.heroTitle}
                  </h1>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                    {activePage.heroSubtitle}
                  </p>
                </InspectableTrigger>

                {activePage.priceInfo && (
                  <InspectableTrigger
                    evidenceId={activePage.priceInfo.evidenceId}
                    label={t.browser.inspectPrice}
                    variant="light"
                    className="p-3 bg-slate-50 border border-slate-300 rounded-lg"
                  >
                    <div className="flex flex-wrap items-baseline gap-3 font-mono tabular-nums">
                      <span className="text-xs text-slate-400 line-through">
                        {activePage.priceInfo.originalPrice}
                      </span>
                      <span className="text-xl font-bold text-slate-900">
                        {activePage.priceInfo.offerPrice}
                      </span>
                      <span className="text-xs font-semibold text-slate-700">
                        {activePage.priceInfo.discountLabel}
                      </span>
                    </div>
                  </InspectableTrigger>
                )}

                {activePage.urgencyNotice && (
                  <InspectableTrigger
                    evidenceId={activePage.urgencyNotice.evidenceId}
                    label={t.browser.urgentPromoTag}
                    variant="light"
                    className="bg-amber-50 border border-amber-300 rounded-lg px-3 py-2"
                  >
                    <div className="flex items-center gap-2 text-xs font-medium text-amber-900">
                      <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{activePage.urgencyNotice.text}</span>
                    </div>
                  </InspectableTrigger>
                )}
              </div>
            </div>
          </div>

          {activePage.paymentMethods && (
            <InspectableTrigger
              evidenceId={activePage.paymentMethods.evidenceId}
              label={t.browser.inspectPayment}
              variant="light"
              className="bg-white border border-slate-300 rounded-xl overflow-hidden shadow-2xs"
            >
              <div className="px-4 py-2 bg-slate-100 border-b border-slate-300 text-[11px] font-mono font-semibold text-slate-700">
                {t.browser.paymentBoxTitle}
              </div>
              <div className="divide-y divide-slate-200 text-xs font-mono tabular-nums">
                <div className="px-4 py-2.5 flex justify-between gap-4">
                  <span className="text-slate-500">{t.browser.beneficiaryLabel}</span>
                  <span className="text-slate-900 font-semibold text-right">
                    {activePage.paymentMethods.beneficiaryName}
                  </span>
                </div>
                <div className="px-4 py-2.5 flex justify-between gap-4">
                  <span className="text-slate-500">ID / Pix</span>
                  <span className="text-slate-900 text-right">
                    {activePage.paymentMethods.beneficiaryDoc}
                  </span>
                </div>
                <div className="px-4 py-2.5 flex justify-between gap-4">
                  <span className="text-slate-500">{lang === 'en' ? 'Methods' : 'Meios'}</span>
                  <span className="text-slate-700 text-right font-sans">
                    {activePage.paymentMethods.methods.join(' · ')}
                  </span>
                </div>
              </div>
              <p className="px-4 py-2.5 bg-slate-50 border-t border-slate-200 text-xs text-slate-600">
                {activePage.paymentMethods.note}
              </p>
            </InspectableTrigger>
          )}

          {visibleSections.length > 0 && (
            <div className="bg-white border border-slate-300 rounded-xl divide-y divide-slate-200 overflow-hidden shadow-2xs">
              {visibleSections.map((sec) => (
                <InspectableTrigger
                  key={sec.id}
                  evidenceId={sec.evidenceId}
                  label={t.browser.inspectElementHint}
                  variant="light"
                  className="p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-sm font-semibold text-slate-900">{sec.heading}</h2>
                    {sec.unlockConditionEventId && (
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-md bg-slate-900 text-white">
                        {lang === 'en' ? 'New' : 'Recente'}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{sec.body}</p>
                  {sec.ctaUrl && sec.ctaLabel && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigate(sec.ctaUrl!);
                      }}
                      className="mt-3 inline-flex items-center px-3 py-1.5 rounded-md bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium cursor-pointer"
                    >
                      {sec.ctaLabel}
                    </button>
                  )}
                </InspectableTrigger>
              ))}
            </div>
          )}

          <InspectableTrigger
            evidenceId={activePage.footerLegal.evidenceId}
            label={t.browser.inspectFooter}
            variant="light"
            className="border-t border-slate-300 pt-4 px-2 pb-2"
          >
            <div className="text-xs text-slate-500 space-y-0.5 font-mono">
              <p className="font-semibold text-slate-700">{activePage.footerLegal.companyName}</p>
              <p>
                {activePage.footerLegal.cnpj} · {activePage.footerLegal.address}
              </p>
            </div>
          </InspectableTrigger>
        </div>
      </div>
    );
  }

  if (isMarketplaceSite) {
    return (
      <div className="min-h-full bg-[#EEF1F5] text-slate-900">
        {activePage.bannerText && (
          <div
            className={`px-4 py-2 text-center text-xs tracking-wide ${
              variant === 'flashy_scam' ? 'font-bold uppercase' : 'font-semibold'
            } text-white`}
            style={{ backgroundColor: activePage.themeAccent }}
          >
            {activePage.bannerText}
          </div>
        )}

        <header className="bg-white border-b border-slate-200 px-5 sm:px-6 py-3">
          <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border border-black/10"
                style={{ backgroundColor: `${activePage.themeAccent}18` }}
              >
                <ShoppingBag
                  className="w-4 h-4"
                  style={{ color: activePage.themeAccent }}
                  aria-hidden="true"
                />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-display font-bold text-base tracking-tight text-slate-950 truncate">
                    {activePage.siteName}
                  </span>
                  {activePage.isSecureBadge && variant !== 'flashy_scam' && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-700 shrink-0">
                      <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.browser.verifiedShopTag}</span>
                    </span>
                  )}
                </div>
                <p className="text-[10.5px] font-mono text-slate-400 truncate">{domain}</p>
              </div>
            </div>

            {activePage.navLinks && activePage.navLinks.length > 0 && (
              <nav className="hidden md:flex items-center gap-1 text-xs font-medium text-slate-600">
                {activePage.navLinks.map((nav, idx) => (
                  <button
                    key={nav}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setActiveNavIdx((prev) => (prev === idx ? null : idx));
                      const targetId =
                        idx === 1 && activePage.paymentMethods
                          ? 'marketplace-payment-box'
                          : idx === 2 && activePage.reviews?.length
                            ? 'marketplace-reviews-box'
                            : undefined;
                      if (targetId) {
                        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                      }
                    }}
                    className={`px-2.5 py-1 rounded-md cursor-pointer transition-colors ${
                      activeNavIdx === idx
                        ? 'bg-slate-900 text-white'
                        : 'hover:bg-slate-100 hover:text-slate-950'
                    }`}
                  >
                    {nav}
                  </button>
                ))}
              </nav>
            )}

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setMarketplaceSectionFilter('all');
                document
                  .getElementById('marketplace-payment-box')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 cursor-pointer shrink-0"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
              <span>{lang === 'en' ? 'Checkout Details' : 'Checkout e Pix'}</span>
            </button>
          </div>
        </header>

        <div className="max-w-5xl mx-auto p-5 sm:p-6 space-y-5">
          {/* Interactive Storefront Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-500">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'all', label: lang === 'en' ? 'Full Page' : 'Visão Completa' },
                  ...(activePage.paymentMethods
                    ? [{ id: 'checkout', label: lang === 'en' ? 'Checkout & Pix' : 'Pagamento e Pix' }]
                    : []),
                  ...(activePage.reviews && activePage.reviews.length > 0
                    ? [{ id: 'reviews', label: `${t.browser.reviewsTitle} (${activePage.reviews.length})` }]
                    : []),
                  { id: 'legal', label: t.browser.legalFooterTitle },
                ] as Array<{ id: 'all' | 'checkout' | 'reviews' | 'legal'; label: string }>
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setMarketplaceSectionFilter(tab.id);
                  }}
                  className={`px-2.5 py-1 rounded-md border font-sans text-xs cursor-pointer transition-colors ${
                    marketplaceSectionFilter === tab.id
                      ? 'bg-slate-900 text-white border-slate-900 font-semibold'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {activePage.reviews && activePage.reviews.length > 0 && (
              <span className="inline-flex items-center gap-1 text-amber-600 font-semibold tabular-nums">
                <Star className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                <span>
                  {(
                    activePage.reviews.reduce((sum, rev) => sum + rev.rating, 0) /
                    activePage.reviews.length
                  ).toFixed(1)}{' '}
                  ({activePage.reviews.length})
                </span>
              </span>
            )}
          </div>

          {marketplaceSectionFilter === 'all' && (
            <div
              className={`p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-start border ${
                variant === 'flashy_scam'
                  ? 'bg-[#FFFDF5] border-2 border-red-600 rounded-xl shadow-md'
                  : 'bg-white border-slate-200 rounded-xl shadow-2xs'
              }`}
            >
              <div className="md:col-span-6 space-y-2.5">
                <div className="overflow-hidden bg-slate-100 aspect-[4/3] rounded-lg border border-slate-200 relative">
                  {variant === 'flashy_scam' && (
                    <div className="absolute top-2.5 left-2.5 z-10 px-2.5 py-0.5 rounded-md bg-red-600 text-white font-mono text-[10px] font-bold uppercase tracking-wider shadow-xs">
                      {lang === 'en' ? 'FLASH DEAL' : 'OFERTA RELÂMPAGO'}
                    </div>
                  )}
                  {heroIllustrationId ? (
                    <SimulatedIllustration
                      id={heroIllustrationId}
                      alt={activePage.heroTitle}
                      className="w-full h-full border-0 rounded-none"
                    />
                  ) : activePage.heroImage && !imgErrors[activePage.url] ? (
                    <img
                      src={activePage.heroImage}
                      alt={activePage.heroTitle}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setImgErrors((prev) => ({ ...prev, [activePage.url]: true }))
                      }
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <SimulatedIllustration
                      id={fallbackIlloId}
                      alt={activePage.heroTitle}
                      className="w-full h-full border-0 rounded-none"
                    />
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-600">
                  <div className="px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 flex items-center gap-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-slate-500 shrink-0" aria-hidden="true" />
                    <span className="truncate">
                      {lang === 'en' ? 'Order tracking' : 'Rastreio digital'}
                    </span>
                  </div>
                  <div className="px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 flex items-center gap-2">
                    <ShoppingBag className="w-3.5 h-3.5 text-slate-500 shrink-0" aria-hidden="true" />
                    <span className="truncate">{activePage.siteName}</span>
                  </div>
                </div>
              </div>

              <div className="md:col-span-6 flex flex-col justify-between space-y-4">
                <InspectableTrigger
                  evidenceId={activePage.heroEvidenceId}
                  label={t.browser.inspectElementHint}
                  variant="light"
                  className="p-2 -m-2 rounded-lg"
                >
                  <div>
                    <p className="text-[10.5px] font-mono uppercase tracking-[0.12em] text-slate-500 mb-1">
                      {activePage.siteName}
                    </p>
                    <h1
                      className={`font-display text-xl sm:text-2xl font-bold tracking-tight ${
                        variant === 'flashy_scam' ? 'text-red-950' : 'text-slate-950'
                      }`}
                    >
                      {activePage.heroTitle}
                    </h1>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      {activePage.heroSubtitle}
                    </p>
                  </div>
                </InspectableTrigger>

                {activePage.priceInfo && (
                  <InspectableTrigger
                    evidenceId={activePage.priceInfo.evidenceId}
                    label={t.browser.inspectPrice}
                    variant="light"
                    className={`p-4 border rounded-xl ${
                      variant === 'flashy_scam'
                        ? 'bg-amber-100/80 border-red-500'
                        : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="space-y-1.5">
                      <span className="text-xs text-slate-500 line-through font-mono tabular-nums block">
                        {activePage.priceInfo.originalPrice}
                      </span>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          className={`text-2xl sm:text-3xl font-bold font-mono tabular-nums ${
                            variant === 'flashy_scam' ? 'text-red-700' : 'text-slate-950'
                          }`}
                        >
                          {activePage.priceInfo.offerPrice}
                        </span>
                        <span
                          className={`text-xs font-bold uppercase ${
                            variant === 'flashy_scam'
                              ? 'px-2 py-0.5 bg-red-600 text-white rounded-md'
                              : 'px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded-md'
                          }`}
                        >
                          {activePage.priceInfo.discountLabel}
                        </span>
                      </div>
                      {activePage.paymentMethods && (
                        <p className="text-[11px] text-slate-600 pt-1">
                          {activePage.paymentMethods.methods.join(' · ')}
                        </p>
                      )}
                    </div>
                  </InspectableTrigger>
                )}

                {activePage.urgencyNotice && (
                  <InspectableTrigger
                    evidenceId={activePage.urgencyNotice.evidenceId}
                    label={t.browser.urgentPromoTag}
                    variant="light"
                    className="bg-rose-50 border border-rose-300 rounded-lg px-3.5 py-2.5"
                  >
                    <div className="flex items-center gap-2 text-xs font-semibold text-rose-700">
                      <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{activePage.urgencyNotice.text}</span>
                    </div>
                  </InspectableTrigger>
                )}

                {activePage.paymentMethods && (
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setMarketplaceSectionFilter('checkout');
                    }}
                    className="w-full py-2.5 px-4 rounded-lg text-xs font-semibold text-white transition-opacity hover:opacity-90 cursor-pointer shadow-xs"
                    style={{
                      backgroundColor:
                        variant === 'flashy_scam' ? '#DC2626' : activePage.themeAccent || '#0F172A',
                    }}
                  >
                    {lang === 'en'
                      ? 'Inspect Payment & Checkout Terms'
                      : 'Ver Condições de Pagamento e Pix'}
                  </button>
                )}
              </div>
            </div>
          )}

          {activePage.paymentMethods &&
            (marketplaceSectionFilter === 'all' || marketplaceSectionFilter === 'checkout') && (
              <div id="marketplace-payment-box">
                <InspectableTrigger
                  evidenceId={activePage.paymentMethods.evidenceId}
                  label={t.browser.inspectPayment}
                  variant="light"
                  className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="text-sm font-semibold text-slate-900">
                        {t.browser.paymentBoxTitle}
                      </h2>
                      <span className="text-xs font-mono text-slate-500">
                        {activePage.paymentMethods.methods.join(' · ')}
                      </span>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg divide-y divide-slate-200 text-xs font-mono tabular-nums">
                      <div className="px-3.5 py-2.5 flex justify-between gap-4">
                        <span className="text-slate-500">{t.browser.beneficiaryLabel}:</span>
                        <span className="text-slate-900 font-semibold text-right">
                          {activePage.paymentMethods.beneficiaryName}
                        </span>
                      </div>
                      <div className="px-3.5 py-2.5 flex justify-between gap-4">
                        <span className="text-slate-500">ID / Pix:</span>
                        <span className="text-slate-900 text-right">
                          {activePage.paymentMethods.beneficiaryDoc}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {activePage.paymentMethods.note}
                    </p>
                  </div>
                </InspectableTrigger>
              </div>
            )}

          {visibleSections.length > 0 && marketplaceSectionFilter === 'all' && (
            <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200 overflow-hidden shadow-2xs">
              {visibleSections.map((sec) => (
                <InspectableTrigger
                  key={sec.id}
                  evidenceId={sec.evidenceId}
                  label={t.browser.inspectElementHint}
                  variant="light"
                  className="p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-sm font-semibold text-slate-900">{sec.heading}</h2>
                    {sec.unlockConditionEventId && (
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-md bg-slate-900 text-white">
                        {lang === 'en' ? 'New' : 'Recente'}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{sec.body}</p>
                  {sec.ctaUrl && sec.ctaLabel && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigate(sec.ctaUrl!);
                      }}
                      className="mt-3 inline-flex items-center px-3 py-1.5 rounded-md bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium cursor-pointer"
                    >
                      {sec.ctaLabel}
                    </button>
                  )}
                </InspectableTrigger>
              ))}
            </div>
          )}

          {activePage.reviews &&
            activePage.reviews.length > 0 &&
            (marketplaceSectionFilter === 'all' || marketplaceSectionFilter === 'reviews') && (
              <div
                id="marketplace-reviews-box"
                className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-2xs"
              >
                <div className="px-5 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-slate-900">
                    {t.browser.reviewsTitle}
                  </h2>
                  <span className="text-xs font-mono tabular-nums text-slate-500">
                    {activePage.reviews.length}
                  </span>
                </div>
                <div className="divide-y divide-slate-200">
                  {activePage.reviews.map((rev) => (
                    <InspectableTrigger
                      key={rev.id}
                      evidenceId={rev.evidenceId}
                      label={t.browser.inspectReviews}
                      variant="light"
                      className="p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <PixelPortrait name={rev.author} size={26} rounded="full" />
                          <span className="text-xs font-semibold text-slate-800">
                            {rev.author}
                          </span>
                          <span className="inline-flex items-center text-amber-500">
                            {Array.from({ length: rev.rating }).map((_, idx) => (
                              <Star key={idx} className="w-3 h-3 fill-current" aria-hidden="true" />
                            ))}
                          </span>
                        </div>
                        <span className="text-[11px] font-mono tabular-nums text-slate-400">
                          {rev.date}
                        </span>
                      </div>
                      <p className="text-xs text-slate-700 mt-1.5 leading-relaxed">{rev.comment}</p>
                    </InspectableTrigger>
                  ))}
                </div>
              </div>
            )}

          {(marketplaceSectionFilter === 'all' || marketplaceSectionFilter === 'legal') && (
            <InspectableTrigger
              evidenceId={activePage.footerLegal.evidenceId}
              label={t.browser.inspectFooter}
              variant="light"
              className="bg-white/70 border border-slate-200 rounded-xl p-4"
            >
              <div className="text-xs text-slate-500 space-y-0.5 font-mono">
                <p className="font-semibold text-slate-700">
                  {activePage.footerLegal.companyName}
                </p>
                <p>
                  {activePage.footerLegal.cnpj} · {activePage.footerLegal.address}
                </p>
              </div>
            </InspectableTrigger>
          )}
        </div>
      </div>
    );
  }

  /* Indie Creator & General Corporate Pages */
  return (
    <>
      {activePage.bannerText && (
        <div
          className={`px-4 py-2 text-center text-xs tracking-wide ${
            variant === 'flashy_scam' ? 'font-bold uppercase' : 'font-semibold'
          } text-white`}
          style={{ backgroundColor: activePage.themeAccent }}
        >
          {activePage.bannerText}
        </div>
      )}

      <div
        className={`border-b px-6 py-3.5 flex flex-wrap items-center justify-between gap-4 ${
          isCreatorSite
            ? 'bg-[#FFFDF9] border-stone-300 text-stone-900'
            : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        <div className="flex items-center gap-2.5">
          {activePage.url.includes('pedrogabriel') ? (
            <PixelPortrait characterId="pedro-gabriel" size={30} rounded="full" />
          ) : activePage.kind === 'ecommerce' ? (
            <ShoppingBag
              className="w-4 h-4 shrink-0"
              style={{ color: activePage.themeAccent }}
              aria-hidden="true"
            />
          ) : (
            <User
              className="w-4 h-4 shrink-0"
              style={{ color: activePage.themeAccent }}
              aria-hidden="true"
            />
          )}
          <span className="font-display font-bold text-base tracking-tight">
            {activePage.siteName}
          </span>
          {activePage.isSecureBadge && activePage.kind === 'ecommerce' && variant !== 'flashy_scam' && (
            <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-700">
              <span aria-hidden="true">·</span>
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.browser.verifiedShopTag}</span>
            </span>
          )}
        </div>

        {activePage.navLinks && activePage.navLinks.length > 0 && (
          <div className="hidden sm:flex items-center gap-2 text-xs">
            {activePage.navLinks.map((nav, idx) => (
              <button
                key={nav}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setActiveNavIdx((prev) => (prev === idx ? null : idx));
                }}
                className={`px-2 py-0.5 rounded cursor-pointer ${
                  activeNavIdx === idx ? 'bg-stone-900 text-white' : 'opacity-75 hover:opacity-100'
                }`}
              >
                {nav}
              </button>
            ))}
          </div>
        )}

        <span className="text-xs font-mono opacity-60">{domain}</span>
      </div>

      <div className="max-w-4xl mx-auto p-6 space-y-5">
        <div
          className={`p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch border ${
            variant === 'flashy_scam'
              ? 'bg-[#FFFDF5] border-2 border-red-600 rounded-xl shadow-md'
              : isCreatorSite
                ? 'bg-[#FFFDF9] border-stone-300 rounded-xl shadow-2xs'
                : 'bg-white border-slate-200 rounded-xl shadow-2xs'
          }`}
        >
          {activePage.heroImage && (
            <div className="md:col-span-5 overflow-hidden bg-slate-100 aspect-[4/3] rounded-lg border border-slate-200 relative">
              {variant === 'flashy_scam' && (
                <div className="absolute top-2 left-2 z-10 px-2 py-0.5 bg-red-600 text-white font-mono text-[10px] font-bold uppercase tracking-wider">
                  {lang === 'en' ? 'FLASH DEAL' : 'OFERTA RELÂMPAGO'}
                </div>
              )}
              {heroIllustrationId ? (
                <SimulatedIllustration
                  id={heroIllustrationId}
                  alt={activePage.heroTitle}
                  className="w-full h-full border-0 rounded-none"
                />
              ) : !imgErrors[activePage.url] ? (
                <img
                  src={activePage.heroImage}
                  alt={activePage.heroTitle}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setImgErrors((prev) => ({ ...prev, [activePage.url]: true }))
                  }
                  className="w-full h-full object-cover"
                />
              ) : (
                <SimulatedIllustration
                  id={fallbackIlloId}
                  alt={activePage.heroTitle}
                  className="w-full h-full border-0 rounded-none"
                />
              )}
            </div>
          )}

          <div
            className={
              activePage.heroImage
                ? 'md:col-span-7 flex flex-col justify-between space-y-3'
                : 'md:col-span-12 space-y-3'
            }
          >
            <InspectableTrigger
              evidenceId={activePage.heroEvidenceId}
              label={t.browser.inspectElementHint}
              variant="light"
              className="p-2 -m-2"
            >
              <div>
                <h1
                  className={`font-display text-xl sm:text-2xl font-bold tracking-tight ${
                    variant === 'flashy_scam' ? 'text-red-950' : 'text-slate-900'
                  }`}
                >
                  {activePage.heroTitle}
                </h1>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                  {activePage.heroSubtitle}
                </p>
              </div>
            </InspectableTrigger>

            {activePage.priceInfo && (
              <InspectableTrigger
                evidenceId={activePage.priceInfo.evidenceId}
                label={t.browser.inspectPrice}
                variant="light"
                className={`p-3.5 border rounded-sm ${
                  variant === 'flashy_scam'
                    ? 'bg-amber-100/80 border-red-500'
                    : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="text-xs text-slate-500 line-through font-mono tabular-nums">
                    {activePage.priceInfo.originalPrice}
                  </span>
                  <span
                    className={`text-2xl font-bold font-mono tabular-nums ${
                      variant === 'flashy_scam' ? 'text-red-700' : 'text-slate-900'
                    }`}
                  >
                    {activePage.priceInfo.offerPrice}
                  </span>
                  <span
                    className={`text-xs font-bold uppercase ${
                      variant === 'flashy_scam'
                        ? 'px-1.5 py-0.5 bg-red-600 text-white rounded-xs'
                        : 'text-emerald-700'
                    }`}
                  >
                    {activePage.priceInfo.discountLabel}
                  </span>
                </div>
              </InspectableTrigger>
            )}

            {activePage.urgencyNotice && (
              <InspectableTrigger
                evidenceId={activePage.urgencyNotice.evidenceId}
                label={t.browser.urgentPromoTag}
                variant="light"
                className="bg-rose-50 border border-rose-300 rounded-sm px-3 py-2"
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-rose-700">
                  <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{activePage.urgencyNotice.text}</span>
                </div>
              </InspectableTrigger>
            )}
          </div>
        </div>

        {activePage.paymentMethods && (
          <InspectableTrigger
            evidenceId={activePage.paymentMethods.evidenceId}
            label={t.browser.inspectPayment}
            variant="light"
            className="bg-white border border-slate-200 rounded-xl p-5"
          >
            <div className="space-y-2.5">
              <h2 className="text-sm font-semibold text-slate-900">{t.browser.paymentBoxTitle}</h2>
              <p className="text-xs text-slate-600">
                {activePage.paymentMethods.methods.join(' · ')}
              </p>
              <div className="bg-slate-50 border border-slate-200 rounded-lg divide-y divide-slate-200 text-xs font-mono tabular-nums">
                <div className="px-3 py-2 flex justify-between gap-4">
                  <span className="text-slate-500">{t.browser.beneficiaryLabel}:</span>
                  <span className="text-slate-900 font-semibold text-right">
                    {activePage.paymentMethods.beneficiaryName}
                  </span>
                </div>
                <div className="px-3 py-2 flex justify-between gap-4">
                  <span className="text-slate-500">ID / Pix:</span>
                  <span className="text-slate-900 text-right">
                    {activePage.paymentMethods.beneficiaryDoc}
                  </span>
                </div>
              </div>
              <p className="text-xs text-slate-500">{activePage.paymentMethods.note}</p>
            </div>
          </InspectableTrigger>
        )}

        {visibleSections.length > 0 && (
          <div
            className={`border rounded-xl divide-y overflow-hidden ${
              isCreatorSite
                ? 'bg-[#FFFDF9] border-stone-300 divide-stone-200'
                : 'bg-white border-slate-200 divide-slate-200'
            }`}
          >
            {visibleSections.map((sec) => (
              <InspectableTrigger
                key={sec.id}
                evidenceId={sec.evidenceId}
                label={t.browser.inspectElementHint}
                variant="light"
                className="p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-sm font-semibold text-slate-900">{sec.heading}</h2>
                  {sec.unlockConditionEventId && (
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-md bg-slate-900 text-white">
                      {lang === 'en' ? 'New' : 'Recente'}
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{sec.body}</p>
                {sec.ctaUrl && sec.ctaLabel && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigate(sec.ctaUrl!);
                    }}
                    className="mt-3 inline-flex items-center px-3 py-1.5 rounded-md bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium cursor-pointer"
                  >
                    {sec.ctaLabel}
                  </button>
                )}
              </InspectableTrigger>
            ))}
          </div>
        )}

        {activePage.reviews && activePage.reviews.length > 0 && (
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-5 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-900">{t.browser.reviewsTitle}</h2>
              <span className="text-xs font-mono tabular-nums text-slate-500">
                {activePage.reviews.length}
              </span>
            </div>
            <div className="divide-y divide-slate-200">
              {activePage.reviews.map((rev) => (
                <InspectableTrigger
                  key={rev.id}
                  evidenceId={rev.evidenceId}
                  label={t.browser.inspectReviews}
                  variant="light"
                  className="p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <PixelPortrait name={rev.author} size={26} rounded="full" />
                      <span className="text-xs font-semibold text-slate-800">{rev.author}</span>
                      <span className="inline-flex items-center text-amber-500">
                        {Array.from({ length: rev.rating }).map((_, idx) => (
                          <Star key={idx} className="w-3 h-3 fill-current" aria-hidden="true" />
                        ))}
                      </span>
                    </div>
                    <span className="text-[11px] font-mono tabular-nums text-slate-400">
                      {rev.date}
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 mt-1.5 leading-relaxed">{rev.comment}</p>
                </InspectableTrigger>
              ))}
            </div>
          </div>
        )}

        <InspectableTrigger
          evidenceId={activePage.footerLegal.evidenceId}
          label={t.browser.inspectFooter}
          variant="light"
          className="bg-white/70 border border-slate-200 rounded-xl p-4"
        >
          <div className="text-xs text-slate-500 space-y-0.5 font-mono">
            <p className="font-semibold text-slate-700">{activePage.footerLegal.companyName}</p>
            <p>
              {activePage.footerLegal.cnpj} · {activePage.footerLegal.address}
            </p>
          </div>
        </InspectableTrigger>
      </div>
    </>
  );
}
