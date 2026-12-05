import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  ExternalLink,
  PackageCheck,
  Search,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Star,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { soundEngine } from '../../../audio/soundEngine';
import { getEcosystemData } from '../../../data/world/ecosystemData';
import { useGameStore } from '../../../store/useGameStore';
import type { GameLanguage, MarketplaceProduct } from '../../../types/game';
import { resolveIllustrationId, SimulatedIllustration } from '../../ui/SimulatedIllustration';

interface FeiraJaPortalViewProps {
  lang: GameLanguage;
  onNavigate: (url: string) => void;
  compact?: boolean;
}

function formatBRL(cents: number): string {
  return `R$ ${(cents / 100).toFixed(2).replace('.', ',')}`;
}

export function FeiraJaPortalView({ lang, onNavigate, compact = false }: FeiraJaPortalViewProps) {
  const isEn = lang === 'en';
  const playerProfile = useGameStore((s) => s.playerProfile);
  const triggeredEventIds = useGameStore((s) => s.worldState.triggeredEventIds);
  const reports = useGameStore((s) => s.reports);
  const ecosystem = useGameStore((s) => s.worldState.ecosystem);

  const toggleMarketplaceSaved = useGameStore((s) => s.toggleMarketplaceSaved);
  const placeMarketplaceOrder = useGameStore((s) => s.placeMarketplaceOrder);

  const data = useMemo(
    () => getEcosystemData(lang, playerProfile, triggeredEventIds, reports),
    [lang, playerProfile, triggeredEventIds, reports]
  );

  const eco = ecosystem ?? {
    pulsoLikedIds: [],
    pulsoRepostedIds: [],
    pulsoBookmarkedIds: [],
    pulsoFollowingHandles: [],
    pulsoUserPosts: [],
    pulsoUserReplies: {},
    relanceViewedStoryIds: [],
    relanceOpenedSnapIds: [],
    relanceExpiredSnapIds: [],
    relanceRepliedSnaps: {},
    relanceSentSnaps: [],
    forumVotes: {},
    forumUserComments: {},
    marketplaceSavedIds: [],
    marketplaceOrders: [],
  };

  const [view, setView] = useState<'catalog' | 'saved' | 'orders'>('catalog');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price_asc' | 'rating_desc'>('featured');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'Pix' | 'Cartão 3x'>('Pix');
  const [reviewFilter, setReviewFilter] = useState<'all' | 'verified'>('all');
  const [checkoutSuccessId, setCheckoutSuccessId] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: isEn ? 'All' : 'Tudo' },
    { id: 'Eletrônicos', label: isEn ? 'Electronics' : 'Eletrônicos' },
    { id: 'Periféricos', label: isEn ? 'Peripherals' : 'Periféricos' },
    { id: 'Papelaria & Artesanato', label: isEn ? 'Stationery' : 'Papelaria' },
    { id: 'Casa & Bancada', label: isEn ? 'Workbench' : 'Casa & Bancada' },
  ];

  const selectedProduct: MarketplaceProduct | null = selectedProductId
    ? data.marketplaceProducts.find((p) => p.id === selectedProductId) ?? null
    : null;

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = data.marketplaceProducts.filter((p) => {
      if (view === 'saved' && !eco.marketplaceSavedIds.includes(p.id)) return false;
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
      if (q) {
        const hay = `${p.title} ${p.sellerName} ${p.category} ${p.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    if (sortBy === 'price_asc') {
      return [...list].sort((a, b) => a.pixPriceCents - b.pixPriceCents);
    }
    if (sortBy === 'rating_desc') {
      return [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [data.marketplaceProducts, view, eco.marketplaceSavedIds, selectedCategory, searchQuery, sortBy]);

  const handleCheckout = (product: MarketplaceProduct) => {
    const total = paymentMethod === 'Pix' ? product.pixPriceCents : product.priceCents;
    placeMarketplaceOrder({
      productId: product.id,
      productTitle: product.title,
      sellerName: product.sellerName,
      paymentMethod,
      totalCents: total,
    });
    setCheckoutSuccessId(product.id);
  };

  return (
    <div className="min-h-full bg-[#F5F6F8] text-slate-900 font-product">
      {/* Top FeiraJá Coral Header */}
      <header className="bg-[#EE4D2D] text-white px-4 sm:px-6 py-3.5 shadow-xs">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setSelectedProductId(null);
                setView('catalog');
              }}
              className="flex items-center gap-2 cursor-pointer"
            >
              <span className="w-8 h-8 rounded-lg bg-white text-[#EE4D2D] flex items-center justify-center shadow-xs">
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              </span>
              <div className="text-left">
                <p className="font-display font-bold text-base leading-none tracking-tight">
                  FeiraJá
                </p>
                <p className="text-[10px] font-mono text-white/85 mt-0.5">feiraja.example</p>
              </div>
            </button>
          </div>

          <div className="flex-1 min-w-[200px] max-w-md relative">
            <Search
              className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (selectedProductId) setSelectedProductId(null);
              }}
              placeholder={
                isEn ? 'Search FeiraJá stores and gear...' : 'Buscar produtos e lojas na FeiraJá...'
              }
              className="w-full bg-white rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-1.5 text-xs">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setSelectedProductId(null);
                setView(view === 'saved' ? 'catalog' : 'saved');
              }}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg cursor-pointer transition-colors ${
                view === 'saved' ? 'bg-white text-[#EE4D2D] font-bold' : 'bg-white/15 hover:bg-white/25'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="tabular-nums">
                {isEn ? 'Saved' : 'Salvos'} ({eco.marketplaceSavedIds.length})
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setSelectedProductId(null);
                setView(view === 'orders' ? 'catalog' : 'orders');
              }}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg cursor-pointer transition-colors ${
                view === 'orders' ? 'bg-white text-[#EE4D2D] font-bold' : 'bg-white/15 hover:bg-white/25'
              }`}
            >
              <PackageCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="tabular-nums">
                {isEn ? 'Orders' : 'Pedidos'} ({eco.marketplaceOrders.length})
              </span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto p-4 sm:p-6 space-y-5">
        {view === 'orders' ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-slate-900">
                {isEn ? 'Protected Order History' : 'Meus Pedidos Protegidos'}
              </h2>
              <button
                type="button"
                onClick={() => setView('catalog')}
                className="text-xs font-semibold text-[#EE4D2D] hover:underline cursor-pointer"
              >
                {isEn ? 'Back to catalog' : 'Voltar ao catálogo'}
              </button>
            </div>

            {eco.marketplaceOrders.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-xs text-slate-500">
                {isEn
                  ? 'No simulated orders placed yet. Open any verified item to test escrow checkout.'
                  : 'Nenhum pedido simulado ainda. Abra qualquer item para testar o checkout protegido.'}
              </div>
            ) : (
              <div className="space-y-3">
                {eco.marketplaceOrders.map((ord) => (
                  <div
                    key={ord.id}
                    className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <p className="text-[11px] font-mono text-slate-500">
                        #{ord.id} · {ord.orderedAtLabel}
                      </p>
                      <p className="text-sm font-semibold text-slate-900">{ord.productTitle}</p>
                      <p className="text-xs text-slate-600">
                        {ord.sellerName} · {ord.paymentMethod}
                      </p>
                    </div>
                    <div className="text-right space-y-1">
                      <p className="text-sm font-bold font-mono tabular-nums text-slate-900">
                        {formatBRL(ord.totalCents)}
                      </p>
                      <p className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-700">
                        <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{ord.statusLabel}</span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : selectedProduct ? (
          /* Product Detail View */
          <div className="space-y-5">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setSelectedProductId(null);
                setCheckoutSuccessId(null);
              }}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{isEn ? 'Back to listings' : 'Voltar aos anúncios'}</span>
            </button>

            {selectedProduct.safetyNotice && (
              <div className="rounded-xl bg-rose-50 border border-rose-300 p-4 flex items-start gap-3 text-rose-900">
                <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="text-xs leading-relaxed">
                  <p className="font-bold">
                    {isEn ? 'Buyer Protection Check' : 'Alerta de Conferência FeiraJá'}
                  </p>
                  <p className="mt-0.5">{selectedProduct.safetyNotice}</p>
                </div>
              </div>
            )}

            <div className="bg-white border border-slate-200 rounded-xl p-5 grid grid-cols-1 md:grid-cols-12 gap-6">
              <div className="md:col-span-5 space-y-3">
                <div className="aspect-[4/3] rounded-xl overflow-hidden border border-slate-200 bg-slate-900">
                  <SimulatedIllustration
                    id={resolveIllustrationId(selectedProduct.visual) ?? 'tech_gadget'}
                    alt={selectedProduct.title}
                  />
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-1.5 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-slate-900">{selectedProduct.sellerName}</span>
                    {selectedProduct.sellerVerified ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-700 font-semibold">
                        <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{isEn ? 'Verified' : 'Verificada'}</span>
                      </span>
                    ) : (
                      <span className="text-[11px] font-mono text-rose-700 font-semibold">
                        {isEn ? 'Unverified' : 'Não verificada'}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] font-mono text-slate-500">
                    {selectedProduct.sellerHandle} · {selectedProduct.sellerCity}
                  </p>
                  <p className="text-[11px] text-slate-600">{selectedProduct.sellerJoinedLabel}</p>
                  {selectedProduct.externalShopUrl && (
                    <button
                      type="button"
                      onClick={() => onNavigate(selectedProduct.externalShopUrl!)}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#EE4D2D] hover:underline pt-1 cursor-pointer"
                    >
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      <span>{selectedProduct.externalShopUrl}</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="md:col-span-7 space-y-4">
                <div className="space-y-1.5">
                  <p className="text-[11px] font-mono text-slate-500">
                    {selectedProduct.category} · ★ {selectedProduct.rating.toFixed(1)} ·{' '}
                    {selectedProduct.soldCountLabel}
                  </p>
                  <h1 className="font-display text-lg sm:text-xl font-bold text-slate-950 leading-snug">
                    {selectedProduct.title}
                  </h1>
                </div>

                <div className="p-4 rounded-xl bg-[#FFF6F4] border border-[#EE4D2D]/25 space-y-2">
                  <div className="flex flex-wrap items-baseline gap-3 tabular-nums">
                    <span className="text-xs text-slate-400 line-through font-mono">
                      {formatBRL(selectedProduct.originalPriceCents)}
                    </span>
                    <span className="text-2xl font-bold font-mono text-[#EE4D2D]">
                      {formatBRL(
                        paymentMethod === 'Pix'
                          ? selectedProduct.pixPriceCents
                          : selectedProduct.priceCents
                      )}
                    </span>
                    <span className="text-xs font-mono text-emerald-700 font-semibold">
                      {paymentMethod === 'Pix'
                        ? isEn
                          ? 'Pix discount'
                          : 'com Pix'
                        : isEn
                          ? 'or 3x interest-free'
                          : 'em até 3x sem juros'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">{selectedProduct.shippingLabel}</p>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {selectedProduct.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {selectedProduct.specs.map((sp) => (
                    <div
                      key={sp.label}
                      className="rounded-lg bg-slate-50 border border-slate-200 p-2.5 text-xs"
                    >
                      <p className="text-[10px] font-mono uppercase text-slate-400">{sp.label}</p>
                      <p className="font-semibold text-slate-800 mt-0.5">{sp.value}</p>
                    </div>
                  ))}
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <div className="inline-flex rounded-lg border border-slate-300 bg-slate-50 p-0.5 text-xs">
                    {(['Pix', 'Cartão 3x'] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setPaymentMethod(m)}
                        className={`px-3 py-1 rounded-md cursor-pointer ${
                          paymentMethod === m
                            ? 'bg-white text-slate-900 font-semibold shadow-2xs'
                            : 'text-slate-600'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCheckout(selectedProduct)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#EE4D2D] hover:bg-[#D73E1F] text-white text-xs font-bold cursor-pointer"
                  >
                    <ShoppingCart className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {selectedProduct.isSuspiciousSignal
                        ? isEn
                          ? 'Test Protected Escrow Order'
                          : 'Simular Pedido Protegido'
                        : isEn
                          ? 'Simulate Order'
                          : 'Simular Compra Protegida'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleMarketplaceSaved(selectedProduct.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 cursor-pointer"
                  >
                    <Bookmark
                      className={`w-3.5 h-3.5 ${
                        eco.marketplaceSavedIds.includes(selectedProduct.id)
                          ? 'fill-[#EE4D2D] text-[#EE4D2D]'
                          : ''
                      }`}
                      aria-hidden="true"
                    />
                    <span>
                      {eco.marketplaceSavedIds.includes(selectedProduct.id)
                        ? isEn
                          ? 'Saved'
                          : 'Salvo'
                        : isEn
                          ? 'Save'
                          : 'Salvar'}
                    </span>
                  </button>
                </div>

                {checkoutSuccessId === selectedProduct.id && (
                  <div className="rounded-lg bg-emerald-50 border border-emerald-300 p-3 flex items-center justify-between gap-2 text-xs text-emerald-900">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                      <span>
                        {isEn
                          ? 'Simulated order logged inside FeiraJá Escrow.'
                          : 'Pedido simulado registrado na garantia FeiraJá.'}
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedProductId(null);
                        setView('orders');
                      }}
                      className="font-semibold underline cursor-pointer shrink-0"
                    >
                      {isEn ? 'View Orders' : 'Ver Pedidos'}
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Product Reviews */}
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="px-5 py-3 border-b border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-semibold text-slate-900">
                  {isEn ? 'Buyer Reviews' : 'Avaliações de Compradores'}
                </h2>
                <div className="flex items-center gap-1 text-xs">
                  {(['all', 'verified'] as const).map((rf) => (
                    <button
                      key={rf}
                      type="button"
                      onClick={() => setReviewFilter(rf)}
                      className={`px-2.5 py-1 rounded-md cursor-pointer ${
                        reviewFilter === rf
                          ? 'bg-slate-900 text-white font-semibold'
                          : 'text-slate-600 hover:bg-slate-200/70'
                      }`}
                    >
                      {rf === 'all'
                        ? isEn
                          ? 'All'
                          : 'Todas'
                        : isEn
                          ? 'Verified only'
                          : 'Só verificadas'}
                    </button>
                  ))}
                </div>
              </div>
              <div className="divide-y divide-slate-200">
                {selectedProduct.reviews.filter((r) =>
                  reviewFilter === 'verified' ? r.verifiedPurchase : true
                ).length === 0 ? (
                  <p className="p-5 text-xs text-slate-500">
                    {isEn
                      ? 'No reviews match this filter yet.'
                      : 'Nenhuma avaliação neste filtro ainda.'}
                  </p>
                ) : (
                  selectedProduct.reviews
                    .filter((r) => (reviewFilter === 'verified' ? r.verifiedPurchase : true))
                    .map((rev) => (
                      <div key={rev.id} className="p-4 space-y-1 text-xs">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-slate-900">{rev.author}</span>
                            <span className="inline-flex items-center text-amber-500">
                              {Array.from({ length: rev.rating }).map((_, idx) => (
                                <Star key={idx} className="w-3 h-3 fill-current" aria-hidden="true" />
                              ))}
                            </span>
                            {rev.verifiedPurchase ? (
                              <span className="text-[10.5px] font-mono text-emerald-700">
                                · {isEn ? 'Verified purchase' : 'Compra confirmada'}
                              </span>
                            ) : (
                              <span className="text-[10.5px] font-mono text-slate-400">
                                · {isEn ? 'Unverified review' : 'Sem compra verificada'}
                              </span>
                            )}
                          </div>
                          <span className="text-[11px] font-mono text-slate-400">
                            {rev.dateLabel}
                          </span>
                        </div>
                        <p className="text-slate-700 leading-relaxed">{rev.comment}</p>
                      </div>
                    ))
                )}
              </div>
            </div>
          </div>
        ) : (
          /* Catalog View */
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setSelectedCategory(cat.id);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                      selectedCategory === cat.id
                        ? 'bg-[#EE4D2D] text-white font-semibold'
                        : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                aria-label={isEn ? 'Sort products' : 'Ordenar produtos'}
                className="bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-700"
              >
                <option value="featured">{isEn ? 'Featured' : 'Destaques'}</option>
                <option value="price_asc">{isEn ? 'Lowest Price' : 'Menor preço'}</option>
                <option value="rating_desc">{isEn ? 'Top Rated' : 'Melhor avaliados'}</option>
              </select>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-xs text-slate-500">
                {isEn ? 'No products match this search.' : 'Nenhum produto encontrado.'}
              </div>
            ) : (
              <div
                className={`grid gap-4 ${
                  compact
                    ? 'grid-cols-1'
                    : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                }`}
              >
                {filteredProducts.map((product) => {
                  const visualId = resolveIllustrationId(product.visual) ?? 'tech_gadget';
                  return (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setSelectedProductId(product.id);
                      }}
                      className="text-left bg-white hover:border-[#EE4D2D] border border-slate-200 rounded-xl overflow-hidden transition-all cursor-pointer flex flex-col shadow-2xs group"
                    >
                      <div className="aspect-[4/3] w-full relative bg-slate-900 overflow-hidden">
                        <SimulatedIllustration id={visualId} alt={product.title} />
                        {product.isSuspiciousSignal && (
                          <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-rose-600 text-white text-[10px] font-mono font-bold">
                            {isEn ? 'CHECK SELLER' : 'CONFERIR LOJA'}
                          </span>
                        )}
                      </div>

                      <div className="p-3.5 flex-1 flex flex-col justify-between gap-2.5">
                        <div className="space-y-1">
                          <h3 className="text-xs font-semibold text-slate-900 group-hover:text-[#EE4D2D] line-clamp-2 leading-snug">
                            {product.title}
                          </h3>
                          <p className="text-[11px] text-slate-500 truncate flex items-center gap-1">
                            {product.sellerVerified && (
                              <ShieldCheck className="w-3 h-3 text-emerald-600 shrink-0" aria-hidden="true" />
                            )}
                            <span className="truncate">{product.sellerName}</span>
                          </p>
                        </div>

                        <div className="pt-1 border-t border-slate-100 flex items-baseline justify-between gap-2 tabular-nums">
                          <div>
                            <p className="text-sm font-bold font-mono text-[#EE4D2D]">
                              {formatBRL(product.pixPriceCents)}
                            </p>
                            <p className="text-[10px] text-slate-400 line-through font-mono">
                              {formatBRL(product.originalPriceCents)}
                            </p>
                          </div>
                          <span className="text-[10.5px] font-mono text-slate-500">
                            ★ {product.rating.toFixed(1)} · {product.soldCountLabel}
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
