import {
  BadgeCheck,
  Bookmark,
  Check,
  Edit3,
  ExternalLink,
  FileText,
  Flame,
  Heart,
  Home,
  MessageCircle,
  Repeat2,
  Search,
  Send,
  Sparkles,
  User,
  UserCheck,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { soundEngine } from '../../audio/soundEngine';
import { getEcosystemData } from '../../data/world/ecosystemData';
import { getAvailablePulsoDrafts } from '../../data/world/protagonistContent';
import { calculateProtagonistMetrics, getSafeEcosystem } from '../../engine/reactiveWorldEngine';
import { useTranslation } from '../../i18n';
import { useGameStore } from '../../store/useGameStore';
import type { PublicationTone, PulsoPost } from '../../types/game';
import { PixelPortrait } from '../ui/PixelPortrait';
import { resolveIllustrationId, SimulatedIllustration } from '../ui/SimulatedIllustration';

interface PulsoAppProps {
  embedded?: boolean;
  onNavigateExternal?: (url: string) => void;
}

export function PulsoApp({ embedded = false, onNavigateExternal }: PulsoAppProps) {
  const { lang } = useTranslation();
  const isEn = lang === 'en';
  const playerProfile = useGameStore((s) => s.playerProfile);
  const playerAvatarDataUrl = useGameStore((s) => s.playerAvatarDataUrl);
  const worldState = useGameStore((s) => s.worldState);
  const triggeredEventIds = worldState.triggeredEventIds;
  const reports = useGameStore((s) => s.reports);
  const ecosystem = worldState.ecosystem;
  const navigateBrowser = useGameStore((s) => s.navigateBrowser);
  const openProfileModal = useGameStore((s) => s.openProfileModal);

  const togglePulsoLike = useGameStore((s) => s.togglePulsoLike);
  const togglePulsoRepost = useGameStore((s) => s.togglePulsoRepost);
  const togglePulsoBookmark = useGameStore((s) => s.togglePulsoBookmark);
  const togglePulsoFollow = useGameStore((s) => s.togglePulsoFollow);
  const createPulsoPost = useGameStore((s) => s.createPulsoPost);
  const addPulsoReply = useGameStore((s) => s.addPulsoReply);
  const publishPredefinedPulsoDraft = useGameStore((s) => s.publishPredefinedPulsoDraft);

  const [activeNav, setActiveNav] = useState<'foryou' | 'following' | 'trending' | 'saved' | 'profile'>('foryou');
  const [topicFilter, setTopicFilter] = useState<string | null>(null);
  const [authorFilter, setAuthorFilter] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [composerText, setComposerText] = useState('');
  const [composerTopic, setComposerTopic] = useState(isEn ? 'Digital Safety' : 'Segurança Digital');
  const [openThreadPostId, setOpenThreadPostId] = useState<string | null>(null);
  const [replyDraft, setReplyDraft] = useState('');
  const [selectedTones, setSelectedTones] = useState<Record<string, PublicationTone>>({});
  const [confirmingDraftId, setConfirmingDraftId] = useState<string | null>(null);

  const eco = useMemo(() => getSafeEcosystem(worldState), [worldState]);

  const data = useMemo(
    () => getEcosystemData(lang, playerProfile, triggeredEventIds, reports, eco),
    [lang, playerProfile, triggeredEventIds, reports, eco]
  );

  const availableDrafts = useMemo(
    () => getAvailablePulsoDrafts(lang, reports, playerProfile.displayName),
    [lang, reports, playerProfile.displayName]
  );
  const pendingDraftsCount = useMemo(
    () => availableDrafts.filter((d) => !eco.publishedPulsoDrafts?.[d.id]).length,
    [availableDrafts, eco.publishedPulsoDrafts]
  );
  const metrics = useMemo(() => calculateProtagonistMetrics(reports, eco), [reports, eco]);

  const allPosts: PulsoPost[] = useMemo(() => {
    return [...eco.pulsoUserPosts, ...data.pulsoPosts];
  }, [eco.pulsoUserPosts, data.pulsoPosts]);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allPosts.filter((post) => {
      if (activeNav === 'following') {
        const isSelf = post.authorHandle === playerProfile.handle;
        if (!isSelf && !eco.pulsoFollowingHandles.includes(post.authorHandle)) {
          return false;
        }
      }
      if (activeNav === 'saved' && !eco.pulsoBookmarkedIds.includes(post.id)) {
        return false;
      }
      if (activeNav === 'profile' && post.authorHandle !== playerProfile.handle) {
        return false;
      }
      if (topicFilter && post.topicTag.toLowerCase() !== topicFilter.toLowerCase()) {
        return false;
      }
      if (authorFilter && post.authorHandle !== authorFilter) {
        return false;
      }
      if (q) {
        const hay = `${post.authorName} ${post.authorHandle} ${post.topicTag} ${post.text}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [
    allPosts,
    activeNav,
    playerProfile.handle,
    eco.pulsoFollowingHandles,
    eco.pulsoBookmarkedIds,
    topicFilter,
    authorFilter,
    searchQuery,
  ]);

  const handleOpenLink = (url: string) => {
    soundEngine.playClick();
    if (onNavigateExternal) {
      onNavigateExternal(url);
    } else {
      navigateBrowser(url);
    }
  };

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!composerText.trim()) return;
    createPulsoPost(composerText, composerTopic);
    setComposerText('');
    if (activeNav === 'saved') setActiveNav('foryou');
  };

  const handleReplySubmit = (e: React.FormEvent, postId: string) => {
    e.preventDefault();
    if (!replyDraft.trim()) return;
    addPulsoReply(postId, replyDraft);
    setReplyDraft('');
  };

  const playerCharId = playerProfile.isDefaultIdentity ? 'alex-menezes' : playerProfile.handle;
  const topicOptions = isEn
    ? ['Digital Safety', 'Hardware', 'Daily Check', 'Gaming']
    : ['Segurança Digital', 'Hardware', 'Na Rede', 'Jogos'];

  return (
    <div
      className={`h-full flex bg-[#0B0D10] text-[#F1F5F9] font-product overflow-hidden ${
        embedded ? '' : 'select-text'
      }`}
    >
      {/* Left navigation rail */}
      <aside className="w-14 sm:w-48 shrink-0 border-r border-[#23272F] bg-[#0B0D10] flex flex-col justify-between p-2 sm:p-3">
        <div className="space-y-4">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setActiveNav('foryou');
              setTopicFilter(null);
              setAuthorFilter(null);
            }}
            className="w-full flex items-center gap-2.5 px-2 py-1.5 rounded-lg hover:bg-[#13161B] cursor-pointer"
          >
            <span className="w-8 h-8 rounded-lg bg-[#0EA5E9] text-[#05131C] flex items-center justify-center shrink-0 shadow-sm">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
            </span>
            <div className="hidden sm:block text-left">
              <p className="font-display text-sm font-bold tracking-tight text-white leading-none">
                Pulso
              </p>
              <p className="text-[10px] font-mono text-[#64748B] mt-0.5">pulso.example</p>
            </div>
          </button>

          <nav className="space-y-1">
            {[
              { id: 'foryou', label: isEn ? 'For You' : 'Para Você', icon: Home },
              { id: 'following', label: isEn ? 'Following' : 'Seguindo', icon: Users },
              { id: 'trending', label: isEn ? 'Topics' : 'Em Alta', icon: Flame },
              {
                id: 'saved',
                label: isEn
                  ? `Saved (${eco.pulsoBookmarkedIds.length})`
                  : `Salvos (${eco.pulsoBookmarkedIds.length})`,
                icon: Bookmark,
              },
              {
                id: 'profile',
                label:
                  pendingDraftsCount > 0
                    ? `${isEn ? 'My Profile' : 'Meu Perfil'} (${pendingDraftsCount})`
                    : isEn
                      ? 'My Profile'
                      : 'Meu Perfil',
                icon: User,
              },
            ].map((item) => {
              const Icon = item.icon;
              const active = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveNav(item.id as typeof activeNav);
                    setTopicFilter(null);
                    setAuthorFilter(null);
                  }}
                  className={`w-full flex items-center gap-3 px-2.5 py-2 rounded-lg text-xs transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0EA5E9]/15 text-[#38BDF8] font-semibold'
                      : 'text-[#94A3B8] hover:text-white hover:bg-[#13161B]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="hidden sm:inline truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="hidden sm:flex items-center gap-2.5 p-2 rounded-lg bg-[#13161B] border border-[#23272F]">
          <PixelPortrait
            characterId={playerCharId}
            name={playerProfile.displayName}
            imageUrl={playerAvatarDataUrl}
            size={30}
            rounded="full"
          />
          <div className="min-w-0">
            <p className="text-xs font-semibold text-white truncate">
              {playerProfile.displayName}
            </p>
            <p className="text-[10.5px] font-mono text-[#64748B] truncate">
              {playerProfile.handle}
            </p>
          </div>
        </div>
      </aside>

      {/* Center stream */}
      <main className="flex-1 min-w-0 flex flex-col border-r border-[#23272F] bg-[#0B0D10] overflow-hidden">
        <header className="shrink-0 px-4 py-3 border-b border-[#23272F] bg-[#0B0D10]/95 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <h2 className="text-sm font-display font-bold text-white truncate">
              {authorFilter
                ? authorFilter
                : topicFilter
                  ? topicFilter
                  : activeNav === 'following'
                    ? isEn
                      ? 'Following'
                      : 'Seguindo'
                    : activeNav === 'trending'
                      ? isEn
                        ? 'Trending Now'
                        : 'Assuntos em Alta'
                      : activeNav === 'saved'
                        ? isEn
                          ? 'Saved Pulses'
                          : 'Pulsos Salvos'
                        : activeNav === 'profile'
                          ? playerProfile.displayName
                          : isEn
                            ? 'Live Feed'
                            : 'Linha do Tempo'}
            </h2>
            {(topicFilter || authorFilter) && (
              <button
                type="button"
                onClick={() => {
                  setTopicFilter(null);
                  setAuthorFilter(null);
                }}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#13161B] border border-[#23272F] text-[10.5px] text-[#94A3B8] hover:text-white cursor-pointer"
              >
                <X className="w-3 h-3" aria-hidden="true" />
                <span>{isEn ? 'Clear filter' : 'Limpar'}</span>
              </button>
            )}
          </div>

          <div className="relative w-44 sm:w-56">
            <Search
              className="w-3.5 h-3.5 text-[#64748B] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isEn ? 'Search Pulso...' : 'Buscar no Pulso...'}
              className="w-full bg-[#13161B] border border-[#23272F] rounded-full pl-8 pr-3 py-1 text-xs text-white placeholder:text-[#64748B] focus:outline-none focus:border-[#0EA5E9]"
            />
          </div>
        </header>

        <div className="flex-1 overflow-y-auto divide-y divide-[#23272F]">
          {activeNav === 'trending' && (
            <div className="p-4 bg-[#11151B] space-y-2.5">
              <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#38BDF8]">
                {isEn ? 'Pulse Radar · Tap a topic to filter' : 'Radar Pulso · Clique para filtrar'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {data.pulsoTrends.map((trend) => (
                  <button
                    key={trend.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setTopicFilter(trend.topic);
                      setActiveNav('foryou');
                    }}
                    className="text-left p-3 rounded-xl bg-[#13161B] hover:bg-[#191E26] border border-[#23272F] transition-colors cursor-pointer space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2 text-[10.5px] font-mono text-[#64748B]">
                      <span>{trend.category}</span>
                      <span className="tabular-nums">{trend.postsLabel}</span>
                    </div>
                    <p className="text-xs font-bold text-white">{trend.topic}</p>
                    <p className="text-[11px] text-[#94A3B8] line-clamp-2">{trend.summary}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeNav === 'profile' && (
            <div className="bg-[#0E1116] divide-y divide-[#23272F]">
              <section className="p-4 sm:p-5 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <PixelPortrait
                      characterId={playerCharId}
                      name={playerProfile.displayName}
                      imageUrl={playerAvatarDataUrl}
                      size={56}
                      rounded="full"
                      className="shrink-0"
                    />
                    <div className="min-w-0 space-y-1">
                      <h3 className="font-display text-base font-bold text-white truncate">
                        {playerProfile.displayName}
                      </h3>
                      <p className="text-xs font-mono text-[#64748B] truncate">
                        {playerProfile.handle}
                      </p>
                      <p className="text-xs text-[#CBD5E1] leading-relaxed max-w-lg">
                        {playerProfile.bio}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => openProfileModal('edit')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#23272F] bg-[#13161B] hover:bg-[#191E26] text-xs font-medium text-[#E2E8F0] cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isEn ? 'Edit profile' : 'Editar perfil'}</span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono tabular-nums text-[#94A3B8] pt-1">
                  <span>
                    <strong className="text-white">{metrics.followersCount}</strong>{' '}
                    {isEn ? 'followers' : 'seguidores'}
                  </span>
                  <span>
                    <strong className="text-white">{metrics.followingCount}</strong>{' '}
                    {isEn ? 'following' : 'seguindo'}
                  </span>
                  <span>
                    <strong className="text-white">{metrics.pulsesCount}</strong>{' '}
                    {isEn ? 'pulses' : 'pulsos'}
                  </span>
                  <span>
                    <strong className="text-white">{metrics.publishedBriefingsCount}</strong>{' '}
                    {isEn ? 'briefings' : 'notas publicadas'}
                  </span>
                </div>
              </section>

              <section className="p-4 sm:p-5 space-y-3 bg-[#11151B]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                    <h3 className="text-xs font-display font-bold uppercase tracking-[0.08em] text-white">
                      {isEn ? 'Prepared Briefings' : 'Publicações Preparadas'}
                    </h3>
                  </div>
                  <span className="text-[11px] font-mono text-[#64748B]">
                    {isEn
                      ? `${pendingDraftsCount} ready from your desk`
                      : `${pendingDraftsCount} pendente(s) dos casos`}
                  </span>
                </div>

                {availableDrafts.length === 0 ? (
                  <p className="text-xs text-[#94A3B8] leading-relaxed">
                    {isEn
                      ? 'Complete campaign cases to unlock curated briefing drafts reflecting your investigations.'
                      : 'Conclua casos da campanha na bancada para liberar notas preparadas sobre suas análises.'}
                  </p>
                ) : (
                  <div className="space-y-3">
                    {availableDrafts.map((draft) => {
                      const published = eco.publishedPulsoDrafts?.[draft.id];
                      const activeTone: PublicationTone =
                        published?.tone ?? selectedTones[draft.id] ?? 'informative';
                      const variant = draft.variants[activeTone];
                      const isConfirming = confirmingDraftId === draft.id;

                      return (
                        <div
                          key={draft.id}
                          className="rounded-xl border border-[#23272F] bg-[#0B0D10] p-3.5 space-y-3"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div className="space-y-0.5 min-w-0">
                              <p className="text-xs font-bold text-white">{draft.title}</p>
                              <p className="text-[11px] text-[#94A3B8]">{draft.summary}</p>
                            </div>
                            {published ? (
                              <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#10B981]">
                                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>
                                  {isEn
                                    ? `Published (${variant.label})`
                                    : `Publicado (${variant.label})`}
                                </span>
                              </span>
                            ) : (
                              <span className="text-[11px] font-mono text-[#38BDF8]">
                                {isEn ? 'Ready to review' : 'Pronto para revisar'}
                              </span>
                            )}
                          </div>

                          {!published && (
                            <div className="flex flex-wrap items-center gap-1.5">
                              {(['informative', 'cautious', 'personal'] as const).map((toneKey) => {
                                const toneDef = draft.variants[toneKey];
                                const selected = activeTone === toneKey;
                                return (
                                  <button
                                    key={toneKey}
                                    type="button"
                                    onClick={() => {
                                      soundEngine.playClick();
                                      setSelectedTones((prev) => ({
                                        ...prev,
                                        [draft.id]: toneKey,
                                      }));
                                    }}
                                    className={`px-2.5 py-1 rounded-md text-[11px] font-medium border cursor-pointer transition-colors ${
                                      selected
                                        ? 'border-[#0EA5E9] bg-[#0EA5E9]/15 text-[#38BDF8]'
                                        : 'border-[#23272F] bg-[#13161B] text-[#94A3B8] hover:text-white'
                                    }`}
                                  >
                                    {toneDef.label}
                                  </button>
                                );
                              })}
                            </div>
                          )}

                          <div className="rounded-lg border border-[#23272F] bg-[#13161B] p-3 space-y-1.5">
                            <div className="flex items-center justify-between gap-2 text-[10.5px] font-mono text-[#64748B]">
                              <span>
                                {playerProfile.displayName} · {playerProfile.handle}
                              </span>
                              <span className="text-[#38BDF8]">{variant.topicTag}</span>
                            </div>
                            <p className="text-xs text-[#E2E8F0] leading-relaxed">{variant.text}</p>
                            {variant.replies.length > 0 && (
                              <p className="text-[10.5px] font-mono text-[#64748B] pt-1">
                                {isEn
                                  ? `Expected community replies: ${variant.replies.length}`
                                  : `Reações esperadas na rede: ${variant.replies.length}`}
                              </p>
                            )}
                          </div>

                          {!published && (
                            <div className="flex flex-wrap items-center justify-end gap-2">
                              {isConfirming ? (
                                <>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      soundEngine.playClick();
                                      setConfirmingDraftId(null);
                                    }}
                                    className="px-3 py-1.5 rounded-lg border border-[#23272F] text-xs text-[#94A3B8] hover:text-white cursor-pointer"
                                  >
                                    {isEn ? 'Cancel' : 'Cancelar'}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      publishPredefinedPulsoDraft(draft.id, activeTone);
                                      setConfirmingDraftId(null);
                                    }}
                                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#0EA5E9] hover:bg-[#38BDF8] text-[#05131C] text-xs font-bold cursor-pointer"
                                  >
                                    <Send className="w-3 h-3" aria-hidden="true" />
                                    <span>
                                      {isEn ? 'Confirm & Publish' : 'Confirmar publicação'}
                                    </span>
                                  </button>
                                </>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => {
                                    soundEngine.playClick();
                                    setConfirmingDraftId(draft.id);
                                  }}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#0EA5E9]/40 text-xs font-semibold text-[#38BDF8] hover:bg-[#0EA5E9]/10 cursor-pointer"
                                >
                                  <span>
                                    {isEn ? 'Review & Publish' : 'Revisar e publicar'}
                                  </span>
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            </div>
          )}

          {activeNav === 'foryou' && pendingDraftsCount > 0 && !topicFilter && !authorFilter && (
            <div className="px-4 py-2.5 bg-[#11151B] flex items-center justify-between gap-3 text-xs">
              <span className="text-[#CBD5E1]">
                {isEn
                  ? `${pendingDraftsCount} prepared briefing(s) unlocked from your investigations.`
                  : `${pendingDraftsCount} publicação(ões) preparada(s) liberada(s) pelas suas análises.`}
              </span>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setActiveNav('profile');
                }}
                className="text-[#38BDF8] hover:underline font-semibold shrink-0 cursor-pointer"
              >
                {isEn ? 'Open profile studio' : 'Abrir no meu perfil'}
              </button>
            </div>
          )}

          {/* Post Composer */}
          {activeNav !== 'saved' && (
            <form onSubmit={handlePublish} className="p-4 flex gap-3 bg-[#0E1116]">
              <PixelPortrait
                characterId={playerCharId}
                name={playerProfile.displayName}
                imageUrl={playerAvatarDataUrl}
                size={36}
                rounded="full"
                className="shrink-0"
              />
              <div className="flex-1 min-w-0 space-y-2.5">
                <textarea
                  rows={2}
                  maxLength={280}
                  value={composerText}
                  onChange={(e) => setComposerText(e.target.value)}
                  placeholder={
                    isEn
                      ? 'Share a link check, hardware tip, or field note...'
                      : 'Compartilhe uma checagem, dica de bancada ou comentário...'
                  }
                  className="w-full bg-transparent text-xs sm:text-sm text-white placeholder:text-[#64748B] resize-none focus:outline-none leading-relaxed"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#23272F]/80">
                  <div className="flex items-center gap-1.5">
                    <select
                      value={composerTopic}
                      onChange={(e) => setComposerTopic(e.target.value)}
                      aria-label={isEn ? 'Post topic' : 'Assunto do pulso'}
                      className="bg-[#13161B] border border-[#23272F] rounded-md px-2 py-1 text-[11px] text-[#38BDF8] focus:outline-none"
                    >
                      {topicOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[10.5px] font-mono tabular-nums text-[#64748B]">
                      {composerText.length}/280
                    </span>
                    <button
                      type="submit"
                      disabled={!composerText.trim()}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0EA5E9] hover:bg-[#38BDF8] disabled:opacity-40 text-[#05131C] text-xs font-bold cursor-pointer disabled:cursor-default transition-colors"
                    >
                      <Send className="w-3 h-3" aria-hidden="true" />
                      <span>{isEn ? 'Pulse' : 'Pulsar'}</span>
                    </button>
                  </div>
                </div>
              </div>
            </form>
          )}

          {/* Timeline stream */}
          {filteredPosts.length === 0 ? (
            <div className="p-10 text-center text-xs text-[#64748B]">
              {isEn ? 'No pulses match this view yet.' : 'Nenhum pulso encontrado nesta visualização.'}
            </div>
          ) : (
            filteredPosts.map((post) => {
              const isLiked = eco.pulsoLikedIds.includes(post.id);
              const isReposted = eco.pulsoRepostedIds.includes(post.id);
              const isSaved = eco.pulsoBookmarkedIds.includes(post.id);
              const userReplies = eco.pulsoUserReplies[post.id] ?? [];
              const allReplies = [...post.replies, ...userReplies];
              const isThreadOpen = openThreadPostId === post.id;
              const mediaId = post.mediaVisual ? resolveIllustrationId(post.mediaVisual) : null;

              return (
                <article
                  key={post.id}
                  className="p-4 hover:bg-[#11151B]/70 transition-colors space-y-2.5"
                >
                  <div className="flex items-start gap-3">
                    <PixelPortrait
                      characterId={
                        post.authorHandle === playerProfile.handle
                          ? playerCharId
                          : post.characterId ?? post.authorHandle
                      }
                      name={post.authorName}
                      imageUrl={
                        post.authorHandle === playerProfile.handle ? playerAvatarDataUrl : undefined
                      }
                      size={38}
                      rounded="full"
                      className="shrink-0"
                    />
                    <div className="min-w-0 flex-1 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <button
                            type="button"
                            onClick={() => setAuthorFilter(post.authorHandle)}
                            className="text-xs font-bold text-white hover:underline truncate cursor-pointer"
                          >
                            {post.authorName}
                          </button>
                          {post.verified && (
                            <BadgeCheck className="w-3.5 h-3.5 text-[#0EA5E9] shrink-0" aria-hidden="true" />
                          )}
                          <span className="text-[11px] font-mono text-[#64748B] truncate">
                            {post.authorHandle}
                          </span>
                          <span className="text-[#475569]" aria-hidden="true">
                            ·
                          </span>
                          <span className="text-[11px] font-mono text-[#64748B] shrink-0">
                            {post.timestampLabel}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setTopicFilter(post.topicTag)}
                          className="text-[10.5px] font-mono text-[#38BDF8] hover:underline cursor-pointer"
                        >
                          {post.topicTag}
                        </button>
                      </div>

                      <p className="text-xs sm:text-[13px] text-[#E2E8F0] leading-relaxed whitespace-pre-line">
                        {post.text}
                      </p>

                      {mediaId && (
                        <div className="rounded-xl overflow-hidden border border-[#23272F] bg-black aspect-video max-w-md">
                          <SimulatedIllustration id={mediaId} alt={post.authorName} />
                        </div>
                      )}

                      {post.quotedPost && (
                        <div className="rounded-xl border border-[#23272F] bg-[#13161B] p-3 space-y-1">
                          <p className="text-[11px] font-semibold text-white">
                            {post.quotedPost.authorName}{' '}
                            <span className="font-mono font-normal text-[#64748B]">
                              {post.quotedPost.authorHandle}
                            </span>
                          </p>
                          <p className="text-xs text-[#94A3B8] leading-snug">
                            {post.quotedPost.text}
                          </p>
                        </div>
                      )}

                      {post.linkCard && (
                        <button
                          type="button"
                          onClick={() => handleOpenLink(post.linkCard!.url)}
                          className="w-full max-w-md text-left rounded-xl border border-[#23272F] hover:border-[#0EA5E9]/60 bg-[#13161B] p-3 flex items-center justify-between gap-3 transition-colors cursor-pointer group"
                        >
                          <div className="min-w-0">
                            <p className="text-[10.5px] font-mono text-[#38BDF8]">
                              {post.linkCard.domainLabel}
                            </p>
                            <p className="text-xs font-semibold text-white group-hover:underline truncate mt-0.5">
                              {post.linkCard.title}
                            </p>
                          </div>
                          <ExternalLink className="w-4 h-4 text-[#64748B] group-hover:text-[#38BDF8] shrink-0" aria-hidden="true" />
                        </button>
                      )}

                      <div className="flex items-center gap-6 pt-1 text-[11px] font-mono tabular-nums text-[#64748B]">
                        <button
                          type="button"
                          onClick={() => {
                            soundEngine.playClick();
                            setOpenThreadPostId(isThreadOpen ? null : post.id);
                          }}
                          className={`inline-flex items-center gap-1.5 hover:text-[#38BDF8] cursor-pointer ${
                            isThreadOpen ? 'text-[#38BDF8]' : ''
                          }`}
                        >
                          <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{allReplies.length}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => togglePulsoRepost(post.id)}
                          className={`inline-flex items-center gap-1.5 hover:text-[#10B981] cursor-pointer ${
                            isReposted ? 'text-[#10B981]' : ''
                          }`}
                        >
                          <Repeat2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{post.repostsBase + (isReposted ? 1 : 0)}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => togglePulsoLike(post.id)}
                          className={`inline-flex items-center gap-1.5 hover:text-rose-400 cursor-pointer ${
                            isLiked ? 'text-rose-400' : ''
                          }`}
                        >
                          <Heart
                            className={`w-3.5 h-3.5 ${isLiked ? 'fill-current' : ''}`}
                            aria-hidden="true"
                          />
                          <span>{post.likesBase + (isLiked ? 1 : 0)}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => togglePulsoBookmark(post.id)}
                          aria-label={isEn ? 'Save pulse' : 'Salvar pulso'}
                          className={`inline-flex items-center gap-1 hover:text-[#38BDF8] cursor-pointer ${
                            isSaved ? 'text-[#38BDF8]' : ''
                          }`}
                        >
                          <Bookmark
                            className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`}
                            aria-hidden="true"
                          />
                        </button>
                      </div>

                      {isThreadOpen && (
                        <div className="mt-2 pt-2.5 border-t border-[#23272F] space-y-2.5">
                          {allReplies.map((rep) => (
                            <div
                              key={rep.id}
                              className="flex items-start gap-2.5 pl-2 border-l border-[#23272F]"
                            >
                              <PixelPortrait
                                characterId={
                                  rep.authorHandle === playerProfile.handle
                                    ? playerCharId
                                    : rep.characterId ?? rep.authorHandle
                                }
                                name={rep.authorName}
                                imageUrl={
                                  rep.authorHandle === playerProfile.handle
                                    ? playerAvatarDataUrl
                                    : undefined
                                }
                                size={24}
                                rounded="full"
                                className="shrink-0 mt-0.5"
                              />
                              <div className="min-w-0 flex-1">
                                <p className="text-[11px] font-semibold text-white">
                                  {rep.authorName}{' '}
                                  <span className="font-mono font-normal text-[#64748B]">
                                    {rep.authorHandle} · {rep.timestampLabel}
                                  </span>
                                </p>
                                <p className="text-xs text-[#CBD5E1] mt-0.5 leading-snug">
                                  {rep.text}
                                </p>
                              </div>
                            </div>
                          ))}

                          <form
                            onSubmit={(e) => handleReplySubmit(e, post.id)}
                            className="flex gap-2"
                          >
                            <input
                              type="text"
                              value={replyDraft}
                              onChange={(e) => setReplyDraft(e.target.value)}
                              placeholder={
                                isEn ? 'Write a reply...' : 'Responder neste fio...'
                              }
                              className="flex-1 bg-[#13161B] border border-[#23272F] rounded-full px-3 py-1.5 text-xs text-white placeholder:text-[#64748B] focus:outline-none focus:border-[#0EA5E9]"
                            />
                            <button
                              type="submit"
                              disabled={!replyDraft.trim()}
                              className="px-3 py-1.5 rounded-full bg-[#0EA5E9] disabled:opacity-40 text-[#05131C] text-xs font-bold cursor-pointer"
                            >
                              {isEn ? 'Reply' : 'Enviar'}
                            </button>
                          </form>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </main>

      {/* Right Discovery Sidebar */}
      <aside className="hidden lg:flex w-72 shrink-0 flex-col bg-[#0B0D10] p-3.5 space-y-4 overflow-y-auto">
        <section className="rounded-xl border border-[#23272F] bg-[#13161B] p-3.5 space-y-2.5">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-display font-bold text-white flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-[#0EA5E9]" aria-hidden="true" />
              <span>{isEn ? 'Trending in Rede' : 'Em Alta'}</span>
            </h3>
          </div>
          <div className="divide-y divide-[#23272F]/80">
            {data.pulsoTrends.map((tr) => (
              <button
                key={tr.id}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setTopicFilter(tr.topic);
                  setActiveNav('foryou');
                }}
                className="w-full text-left py-2.5 first:pt-1 last:pb-1 hover:opacity-90 cursor-pointer space-y-0.5"
              >
                <p className="text-[10px] font-mono text-[#64748B]">
                  {tr.category} · {tr.postsLabel}
                </p>
                <p className="text-xs font-semibold text-white">{tr.topic}</p>
              </button>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-[#23272F] bg-[#13161B] p-3.5 space-y-3">
          <h3 className="text-xs font-display font-bold text-white">
            {isEn ? 'Local Voices' : 'Perfis Locais'}
          </h3>
          <div className="space-y-3">
            {data.pulsoAccounts.map((acc) => {
              const following = eco.pulsoFollowingHandles.includes(acc.handle);
              return (
                <div key={acc.id} className="flex items-start justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setAuthorFilter(acc.handle)}
                    className="flex items-start gap-2.5 min-w-0 text-left cursor-pointer group"
                  >
                    <PixelPortrait
                      characterId={acc.characterId ?? acc.handle}
                      name={acc.displayName}
                      size={32}
                      rounded="full"
                      className="shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-white group-hover:underline truncate flex items-center gap-1">
                        <span className="truncate">{acc.displayName}</span>
                        {acc.verified && (
                          <BadgeCheck className="w-3 h-3 text-[#0EA5E9] shrink-0" aria-hidden="true" />
                        )}
                      </p>
                      <p className="text-[10.5px] font-mono text-[#64748B] truncate">
                        {acc.handle}
                      </p>
                      <p className="text-[10.5px] text-[#94A3B8] line-clamp-1 mt-0.5">
                        {acc.roleTag}
                      </p>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => togglePulsoFollow(acc.handle)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-semibold shrink-0 cursor-pointer transition-colors ${
                      following
                        ? 'bg-[#1D222B] text-[#E2E8F0] border border-[#333A46]'
                        : 'bg-[#0EA5E9] text-[#05131C]'
                    }`}
                  >
                    {following ? (
                      <span className="inline-flex items-center gap-1">
                        <UserCheck className="w-3 h-3" aria-hidden="true" />
                        <span>{isEn ? 'Following' : 'Seguindo'}</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1">
                        <UserPlus className="w-3 h-3" aria-hidden="true" />
                        <span>{isEn ? 'Follow' : 'Seguir'}</span>
                      </span>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      </aside>
    </div>
  );
}
