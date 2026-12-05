import { ExternalLink } from 'lucide-react';
import { soundEngine } from '../../../audio/soundEngine';
import type { UIStrings } from '../../../i18n';
import type { GameLanguage, SimulatedSearchEntry, SimulatedWebPage } from '../../../types/game';

export type SearchFilterKind = 'all' | 'news' | 'forum' | 'shop' | 'creators';

interface AchaTudoHomeProps {
  lang: GameLanguage;
  t: UIStrings;
  searchQuery: string;
  searchCategory: SearchFilterKind;
  showCenteredHome: boolean;
  filteredEntries: SimulatedSearchEntry[];
  totalEntriesCount: number;
  allPages: SimulatedWebPage[];
  quickTopics: Array<{ label: string; url: string }>;
  onSearchQueryChange: (val: string) => void;
  onCategoryChange: (cat: SearchFilterKind) => void;
  onSubmitSearch: (e: React.FormEvent) => void;
  onNavigate: (url: string) => void;
  onResetHome: () => void;
}

export function AchaTudoHome({
  lang,
  t,
  searchQuery,
  searchCategory,
  showCenteredHome,
  filteredEntries,
  totalEntriesCount,
  allPages,
  quickTopics,
  onSearchQueryChange,
  onCategoryChange,
  onSubmitSearch,
  onNavigate,
  onResetHome,
}: AchaTudoHomeProps) {
  if (showCenteredHome) {
    return (
      <div className="min-h-full bg-[#FAFAFC] text-slate-900 flex flex-col justify-between px-6 py-10">
        <div className="max-w-2xl w-full mx-auto space-y-6 text-center pt-4">
          <div className="inline-flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#1D4ED8] text-white flex items-center justify-center font-display font-bold text-lg shadow-sm">
              A
            </div>
            <div className="text-left">
              <h1 className="font-display font-bold text-3xl tracking-tight text-slate-900 leading-none">
                AchaTudo
              </h1>
              <p className="text-[11px] font-mono text-[#1D4ED8] mt-1">achatudo.example</p>
            </div>
          </div>

          <p className="text-xs text-slate-500">{t.browser.achatudoSubtitle}</p>

          <form onSubmit={onSubmitSearch} className="flex gap-2">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchQueryChange(e.target.value)}
              placeholder={t.browser.achatudoSearchPlaceholder}
              aria-label={t.browser.achatudoSearchPlaceholder}
              className="flex-1 bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:border-[#1D4ED8] focus:ring-2 focus:ring-blue-500/15 focus:outline-none shadow-2xs"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold cursor-pointer whitespace-nowrap shadow-xs"
            >
              {t.browser.achatudoSearchBtn}
            </button>
          </form>

          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            {[
              { id: 'news', label: t.browser.achatudoNewsFilter },
              { id: 'forum', label: t.browser.achatudoForumFilter },
              { id: 'shop', label: t.browser.achatudoShopFilter },
              { id: 'creators', label: t.browser.achatudoCreatorsFilter },
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onCategoryChange(cat.id as SearchFilterKind);
                }}
                className="px-3 py-1.5 bg-white border border-slate-300 hover:border-[#1D4ED8] rounded-lg text-xs font-medium text-slate-700 hover:text-[#1D4ED8] cursor-pointer transition-colors"
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="pt-6 text-left space-y-2.5">
            <p className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-slate-500">
              {t.browser.achatudoQuickTopics}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {quickTopics.map((qt) => (
                <button
                  key={qt.url}
                  type="button"
                  onClick={() => onNavigate(qt.url)}
                  className="p-3 bg-white border border-slate-200 hover:border-[#1D4ED8] rounded-xl text-left transition-colors cursor-pointer group shadow-2xs"
                >
                  <p className="text-xs font-semibold text-[#1D4ED8] group-hover:underline">
                    {qt.label}
                  </p>
                  <p className="text-[10.5px] font-mono text-slate-400 truncate mt-0.5">
                    {qt.url}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="max-w-2xl w-full mx-auto pt-8 text-center">
          <button
            type="button"
            onClick={() => onCategoryChange('news')}
            className="text-[11px] font-mono text-slate-500 hover:text-[#1D4ED8] cursor-pointer"
          >
            {lang === 'en'
              ? `Browse all ${totalEntriesCount} indexed records →`
              : `Ver todos os ${totalEntriesCount} registros indexados →`}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-full bg-[#FAFAFC] text-slate-900">
      <div className="border-b border-slate-200 bg-white px-6 pt-6">
        <div className="max-w-3xl mx-auto space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onResetHome}
                className="w-8 h-8 rounded-lg bg-[#1D4ED8] text-white flex items-center justify-center font-display font-bold text-sm cursor-pointer"
              >
                A
              </button>
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="font-display font-bold text-2xl tracking-tight text-slate-900">
                    AchaTudo
                  </span>
                  <span className="text-xs font-mono text-[#1D4ED8]">achatudo.example</span>
                </div>
                <p className="text-xs text-slate-500">{t.browser.achatudoSubtitle}</p>
              </div>
            </div>
          </div>

          <form onSubmit={onSubmitSearch} className="flex gap-2">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchQueryChange(e.target.value)}
              placeholder={t.browser.achatudoSearchPlaceholder}
              aria-label={t.browser.achatudoSearchPlaceholder}
              className="flex-1 bg-white border border-slate-300 rounded-lg px-4 py-2 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none"
            />
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
            >
              {t.browser.achatudoSearchBtn}
            </button>
          </form>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-1">
              {[
                { id: 'all', label: t.browser.achatudoAllFilter },
                { id: 'news', label: t.browser.achatudoNewsFilter },
                { id: 'forum', label: t.browser.achatudoForumFilter },
                { id: 'shop', label: t.browser.achatudoShopFilter },
                { id: 'creators', label: t.browser.achatudoCreatorsFilter },
              ].map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onCategoryChange(cat.id as SearchFilterKind);
                  }}
                  className={`px-3 py-2 text-xs font-medium border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                    searchCategory === cat.id
                      ? 'border-slate-900 text-slate-900 font-semibold'
                      : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500 pb-1.5">
              <span>{t.browser.achatudoQuickTopics}:</span>
              {quickTopics.map((qt) => (
                <button
                  key={qt.url}
                  type="button"
                  onClick={() => onNavigate(qt.url)}
                  className="text-[#1D4ED8] hover:underline font-medium cursor-pointer"
                >
                  {qt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-6">
        {filteredEntries.length === 0 ? (
          <div className="border border-slate-200 rounded-xl bg-white p-6 text-sm text-slate-600">
            {lang === 'en'
              ? `No indexed results for "${searchQuery}". Clear your search or switch to "${t.browser.achatudoAllFilter}".`
              : `Nenhum resultado encontrado para "${searchQuery}". Limpe a busca ou mude o filtro para "${t.browser.achatudoAllFilter}".`}
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200 overflow-hidden shadow-2xs">
            {filteredEntries.map((entry) => {
              const isKnownPage =
                entry.url !== 'https://achatudo.example' &&
                allPages.some((p) => p.url === entry.url);
              return (
                <article
                  key={entry.id}
                  className={`p-4 ${
                    entry.isSponsored
                      ? 'bg-amber-50/45'
                      : entry.isWarning
                        ? 'bg-rose-50/35'
                        : 'bg-white'
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
                    {entry.isSponsored && (
                      <>
                        <span className="font-sans font-semibold text-amber-800">
                          {t.browser.sponsoredLabel}
                        </span>
                        <span aria-hidden="true">·</span>
                      </>
                    )}
                    <span>{entry.displayUrl}</span>
                  </div>

                  {isKnownPage ? (
                    <button
                      type="button"
                      onClick={() => onNavigate(entry.url)}
                      className="mt-1 text-left text-base font-semibold text-[#1D4ED8] hover:underline cursor-pointer flex items-center gap-1.5"
                    >
                      <span>{entry.title}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-65" aria-hidden="true" />
                    </button>
                  ) : (
                    <h3 className="mt-1 text-base font-semibold text-slate-700">{entry.title}</h3>
                  )}

                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">{entry.snippet}</p>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
