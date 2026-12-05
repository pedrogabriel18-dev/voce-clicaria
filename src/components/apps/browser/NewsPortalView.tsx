import { ArrowLeft, ExternalLink, Newspaper, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { soundEngine } from '../../../audio/soundEngine';
import { getEcosystemData } from '../../../data/world/ecosystemData';
import { getSafeEcosystem } from '../../../engine/reactiveWorldEngine';
import { useGameStore } from '../../../store/useGameStore';
import type { GameLanguage, NewsArticle } from '../../../types/game';
import { resolveIllustrationId, SimulatedIllustration } from '../../ui/SimulatedIllustration';

interface NewsPortalViewProps {
  lang: GameLanguage;
  onNavigate: (url: string) => void;
  compact?: boolean;
}

export function NewsPortalView({ lang, onNavigate, compact = false }: NewsPortalViewProps) {
  const isEn = lang === 'en';
  const playerProfile = useGameStore((s) => s.playerProfile);
  const worldState = useGameStore((s) => s.worldState);
  const triggeredEventIds = worldState.triggeredEventIds;
  const reports = useGameStore((s) => s.reports);
  const markNewsArticleRead = useGameStore((s) => s.markNewsArticleRead);

  const eco = useMemo(() => getSafeEcosystem(worldState), [worldState]);
  const readReactiveIds = eco.readReactiveArticleIds ?? [];

  const data = useMemo(
    () => getEcosystemData(lang, playerProfile, triggeredEventIds, reports, eco),
    [lang, playerProfile, triggeredEventIds, reports, eco]
  );

  const handleOpenArticle = (articleId: string) => {
    soundEngine.playClick();
    setSelectedArticleId(articleId);
    if (articleId.startsWith('na-react-')) {
      markNewsArticleRead(articleId);
    }
  };

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: isEn ? 'Front Page' : 'Capa' },
    { id: 'Segurança Digital', label: isEn ? 'Digital Safety' : 'Segurança Digital' },
    { id: 'Tecnologia', label: isEn ? 'Technology' : 'Tecnologia' },
    { id: 'Economia', label: isEn ? 'Economy' : 'Economia' },
    { id: 'Brasil', label: 'Brasil' },
    { id: 'Guia Prático', label: isEn ? 'Field Guides' : 'Guias' },
  ];

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return data.newsArticles.filter((art) => {
      if (selectedCategory !== 'all' && art.category !== selectedCategory) return false;
      if (q) {
        const hay = `${art.headline} ${art.deck} ${art.author} ${art.paragraphs.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [data.newsArticles, selectedCategory, searchQuery]);

  const selectedArticle: NewsArticle | null = selectedArticleId
    ? data.newsArticles.find((a) => a.id === selectedArticleId) ?? null
    : null;

  const leadArticle = filteredArticles.find((a) => a.isFeatured) ?? filteredArticles[0] ?? null;
  const secondaryArticles = filteredArticles.filter((a) => a.id !== leadArticle?.id);

  return (
    <div className="min-h-full bg-[#FBF9F4] text-stone-900 font-product">
      <header className="border-b-2 border-stone-900 bg-[#FFFDF9] px-4 sm:px-6 py-4">
        <div className="max-w-5xl mx-auto space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-stone-500 border-b border-stone-200 pb-2">
            <span>folhadarede.example</span>
            <span>{isEn ? 'Independent Digital Journalism · Brazil' : 'Jornalismo Digital Independente'}</span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setSelectedArticleId(null);
                setSelectedCategory('all');
              }}
              className="flex items-center gap-2.5 cursor-pointer"
            >
              <Newspaper className="w-6 h-6 text-stone-950 shrink-0" aria-hidden="true" />
              <h1 className="font-editorial font-bold text-2xl sm:text-3xl tracking-tight text-stone-950">
                Folha da Rede
              </h1>
            </button>

            <div className="relative w-full sm:w-56">
              <Search
                className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (selectedArticleId) setSelectedArticleId(null);
                }}
                placeholder={isEn ? 'Search articles...' : 'Buscar matérias...'}
                className="w-full bg-white border border-stone-300 rounded-sm pl-8 pr-2.5 py-1 text-xs text-stone-900 focus:outline-none focus:border-stone-900"
              />
            </div>
          </div>

          <nav className="flex flex-wrap gap-1.5 pt-1">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setSelectedCategory(cat.id);
                  setSelectedArticleId(null);
                }}
                className={`px-2.5 py-1 text-xs font-medium rounded-sm cursor-pointer transition-colors ${
                  selectedCategory === cat.id
                    ? 'bg-stone-900 text-white'
                    : 'text-stone-600 hover:bg-stone-200/70'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <div className="max-w-5xl mx-auto p-4 sm:p-6">
        {selectedArticle ? (
          <article className="max-w-3xl mx-auto bg-[#FFFDF9] border border-stone-300 p-5 sm:p-8 space-y-5">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setSelectedArticleId(null);
              }}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-600 hover:text-stone-950 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{isEn ? 'Back to front page' : 'Voltar para a capa'}</span>
            </button>

            <header className="space-y-3 border-b border-stone-200 pb-4">
              <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#B91C1C] font-semibold">
                {selectedArticle.kicker}
              </p>
              <h2 className="font-editorial font-bold text-2xl sm:text-3xl text-stone-950 leading-tight">
                {selectedArticle.headline}
              </h2>
              <p className="font-editorial text-sm sm:text-base text-stone-700 leading-relaxed">
                {selectedArticle.deck}
              </p>
              <p className="text-xs font-mono text-stone-500">
                {selectedArticle.author} ({selectedArticle.authorRole}) ·{' '}
                {selectedArticle.publishedLabel} · {selectedArticle.readTimeLabel}
              </p>
            </header>

            <div className="aspect-video w-full overflow-hidden border border-stone-200 bg-stone-900">
              <SimulatedIllustration
                id={resolveIllustrationId(selectedArticle.visual) ?? 'news_bulletin'}
                alt={selectedArticle.headline}
              />
            </div>

            <div className="space-y-4 font-editorial text-sm sm:text-[15px] text-stone-800 leading-relaxed max-w-prose">
              {selectedArticle.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {selectedArticle.relatedLinks && selectedArticle.relatedLinks.length > 0 && (
              <div className="pt-4 border-t border-stone-200 space-y-2">
                <p className="text-[11px] font-mono uppercase tracking-wider text-stone-500">
                  {isEn ? 'Verified references in this report' : 'Fontes citadas nesta reportagem'}
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedArticle.relatedLinks.map((lnk) => (
                    <button
                      key={lnk.url + lnk.label}
                      type="button"
                      onClick={() => onNavigate(lnk.url)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-stone-900 hover:bg-stone-800 text-white text-xs font-medium cursor-pointer"
                    >
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      <span>{lnk.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </article>
        ) : filteredArticles.length === 0 ? (
          <div className="bg-[#FFFDF9] border border-stone-300 p-8 text-center text-xs text-stone-500">
            {isEn ? 'No articles match this filter.' : 'Nenhuma reportagem encontrada.'}
          </div>
        ) : (
          <div className="space-y-6">
            {leadArticle && (
              <button
                type="button"
                onClick={() => handleOpenArticle(leadArticle.id)}
                className="w-full text-left bg-[#FFFDF9] border-y-2 border-stone-900 p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-5 items-center cursor-pointer group"
              >
                <div className={compact ? 'md:col-span-12 space-y-2.5' : 'md:col-span-7 space-y-2.5'}>
                  <p className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#B91C1C] font-semibold">
                    {leadArticle.kicker}
                    {leadArticle.id.startsWith('na-react-') &&
                      !readReactiveIds.includes(leadArticle.id) && (
                        <span className="ml-2 text-stone-900">
                          · {isEn ? 'NEW' : 'NOVA EDIÇÃO'}
                        </span>
                      )}
                  </p>
                  <h2 className="font-editorial font-bold text-xl sm:text-2xl text-stone-950 group-hover:underline leading-tight">
                    {leadArticle.headline}
                  </h2>
                  <p className="font-editorial text-xs sm:text-sm text-stone-700 leading-relaxed">
                    {leadArticle.deck}
                  </p>
                  <p className="text-[11px] font-mono text-stone-500">
                    {leadArticle.author} · {leadArticle.publishedLabel} · {leadArticle.readTimeLabel}
                  </p>
                </div>
                {!compact && (
                  <div className="md:col-span-5 aspect-video border border-stone-300 bg-stone-900 overflow-hidden">
                    <SimulatedIllustration
                      id={resolveIllustrationId(leadArticle.visual) ?? 'news_bulletin'}
                      alt={leadArticle.headline}
                    />
                  </div>
                )}
              </button>
            )}

            {secondaryArticles.length > 0 && (
              <div
                className={`grid border border-stone-300 bg-[#FFFDF9] divide-y ${
                  compact
                    ? 'grid-cols-1'
                    : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 md:divide-y-0 md:divide-x'
                } divide-stone-300`}
              >
                {secondaryArticles.map((art) => (
                  <button
                    key={art.id}
                    type="button"
                    onClick={() => handleOpenArticle(art.id)}
                    className="text-left p-5 flex flex-col justify-between gap-3 hover:bg-stone-50 transition-colors cursor-pointer group"
                  >
                    <div className="space-y-2">
                      <p className="text-[10px] font-mono uppercase tracking-[0.12em] text-stone-500">
                        {art.kicker}
                        {art.id.startsWith('na-react-') && !readReactiveIds.includes(art.id) && (
                          <span className="ml-1.5 text-[#B91C1C] font-semibold">
                            · {isEn ? 'NEW' : 'NOVO'}
                          </span>
                        )}
                      </p>
                      <h3 className="font-editorial font-bold text-base text-stone-950 group-hover:underline leading-snug">
                        {art.headline}
                      </h3>
                      <p className="text-xs text-stone-600 leading-relaxed line-clamp-3">
                        {art.deck}
                      </p>
                    </div>
                    <p className="text-[10.5px] font-mono text-stone-500">
                      {art.author} · {art.readTimeLabel}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
