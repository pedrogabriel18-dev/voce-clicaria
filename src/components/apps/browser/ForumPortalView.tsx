import {
  ArrowBigDown,
  ArrowBigUp,
  ArrowLeft,
  ExternalLink,
  MessageSquare,
  Search,
  Send,
  Shield,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { soundEngine } from '../../../audio/soundEngine';
import { getEcosystemData } from '../../../data/world/ecosystemData';
import { getSafeEcosystem } from '../../../engine/reactiveWorldEngine';
import { useGameStore } from '../../../store/useGameStore';
import type { ForumComment, GameLanguage } from '../../../types/game';
import { PixelPortrait } from '../../ui/PixelPortrait';

interface ForumPortalViewProps {
  lang: GameLanguage;
  onNavigate: (url: string) => void;
  compact?: boolean;
}

export function ForumPortalView({ lang, onNavigate, compact = false }: ForumPortalViewProps) {
  const isEn = lang === 'en';
  const playerProfile = useGameStore((s) => s.playerProfile);
  const worldState = useGameStore((s) => s.worldState);
  const triggeredEventIds = worldState.triggeredEventIds;
  const reports = useGameStore((s) => s.reports);

  const voteForumItem = useGameStore((s) => s.voteForumItem);
  const addForumComment = useGameStore((s) => s.addForumComment);
  const markForumThreadRead = useGameStore((s) => s.markForumThreadRead);

  const eco = useMemo(() => getSafeEcosystem(worldState), [worldState]);
  const readReactiveThreadIds = eco.readReactiveThreadIds ?? [];

  const data = useMemo(
    () => getEcosystemData(lang, playerProfile, triggeredEventIds, reports, eco),
    [lang, playerProfile, triggeredEventIds, reports, eco]
  );

  const [selectedSlug, setSelectedSlug] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'hot' | 'new'>('hot');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedThreadId, setSelectedThreadId] = useState<string | null>(null);
  const [replyDraft, setReplyDraft] = useState('');

  const handleOpenThread = (threadId: string) => {
    soundEngine.playClick();
    setSelectedThreadId(threadId);
    if (threadId.startsWith('ft-react-')) {
      markForumThreadRead(threadId);
    }
  };

  const activeCommunity =
    data.forumCommunities.find((c) => c.slug === selectedSlug) ?? data.forumCommunities[0];

  const selectedThread = selectedThreadId
    ? data.forumThreads.find((th) => th.id === selectedThreadId) ?? null
    : null;

  const filteredThreads = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = data.forumThreads.filter((th) => {
      if (selectedSlug !== 'all' && th.communitySlug !== selectedSlug) return false;
      if (q) {
        const hay = `${th.title} ${th.body} ${th.author} ${th.flair}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    if (sortBy === 'hot') {
      return [...list].sort((a, b) => b.scoreBase - a.scoreBase);
    }
    return list;
  }, [data.forumThreads, selectedSlug, searchQuery, sortBy]);

  const countAllComments = (comments: ForumComment[]): number =>
    comments.reduce((acc, c) => acc + 1 + (c.replies ? countAllComments(c.replies) : 0), 0);

  const renderComment = (comment: ForumComment, depth = 0) => {
    const userVoteDir = eco.forumVotes[comment.id];
    const voteDelta = userVoteDir === 'up' ? 1 : userVoteDir === 'down' ? -1 : 0;
    return (
      <div
        key={comment.id}
        className={`space-y-2 ${depth > 0 ? 'ml-5 pl-3 border-l-2 border-slate-200' : ''}`}
      >
        <div className="flex items-start gap-2.5">
          <PixelPortrait
            characterId={comment.characterId ?? comment.handle}
            name={comment.author}
            size={24}
            rounded="full"
            className="shrink-0 mt-0.5"
          />
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
              <span className="font-semibold text-slate-900">{comment.author}</span>
              {comment.badge && (
                <span className="px-1.5 py-0.5 rounded bg-slate-800 text-white text-[9.5px] font-mono">
                  {comment.badge}
                </span>
              )}
              <span className="font-mono text-slate-500">{comment.handle}</span>
              <span className="text-slate-400">·</span>
              <span className="font-mono text-slate-400">{comment.timestampLabel}</span>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">{comment.text}</p>
            <div className="flex items-center gap-2 text-[11px] font-mono tabular-nums text-slate-500">
              <button
                type="button"
                onClick={() => voteForumItem(comment.id, 'up')}
                aria-label="Upvote comment"
                className={`p-0.5 rounded cursor-pointer ${
                  userVoteDir === 'up' ? 'text-[#EA580C]' : 'hover:text-slate-900'
                }`}
              >
                <ArrowBigUp className="w-4 h-4" />
              </button>
              <span className="font-semibold text-slate-700">{comment.score + voteDelta}</span>
              <button
                type="button"
                onClick={() => voteForumItem(comment.id, 'down')}
                aria-label="Downvote comment"
                className={`p-0.5 rounded cursor-pointer ${
                  userVoteDir === 'down' ? 'text-blue-600' : 'hover:text-slate-900'
                }`}
              >
                <ArrowBigDown className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
        {comment.replies && comment.replies.map((r) => renderComment(r, depth + 1))}
      </div>
    );
  };

  return (
    <div className="min-h-full bg-[#ECEFF4] text-slate-900 font-product">
      <header className="bg-[#161D29] text-white border-b border-slate-700 px-4 sm:px-6 py-3.5">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-[#EA580C] text-white flex items-center justify-center font-mono font-bold text-sm">
              c/
            </span>
            <div>
              <h1 className="font-display font-bold text-sm sm:text-base tracking-tight leading-none">
                {isEn ? 'Open Hardware Forum' : 'Fórum Hardware Livre'}
              </h1>
              <p className="text-[10.5px] font-mono text-slate-400 mt-0.5">forumbancada.example</p>
            </div>
          </div>

          <div className="relative w-full sm:w-64">
            <Search
              className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (selectedThreadId) setSelectedThreadId(null);
              }}
              placeholder={isEn ? 'Search threads...' : 'Buscar discussões...'}
              className="w-full bg-[#0F141D] border border-slate-700 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-[#EA580C]"
            />
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className={compact ? 'lg:col-span-12 space-y-4' : 'lg:col-span-8 space-y-4'}>
          <div className="flex flex-wrap items-center justify-between gap-2 bg-white border border-slate-200 rounded-xl p-2">
            <div className="flex flex-wrap items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setSelectedSlug('all');
                  setSelectedThreadId(null);
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium cursor-pointer ${
                  selectedSlug === 'all'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {isEn ? 'All communities' : 'Todas'}
              </button>
              {data.forumCommunities.map((comm) => (
                <button
                  key={comm.slug}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setSelectedSlug(comm.slug);
                    setSelectedThreadId(null);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono cursor-pointer ${
                    selectedSlug === comm.slug
                      ? 'bg-[#EA580C] text-white font-semibold'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {comm.name}
                </button>
              ))}
            </div>

            {!selectedThread && (
              <div className="flex items-center gap-1 text-xs">
                {(['hot', 'new'] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSortBy(s)}
                    className={`px-2 py-1 rounded-md cursor-pointer ${
                      sortBy === s ? 'bg-slate-200 text-slate-900 font-semibold' : 'text-slate-500'
                    }`}
                  >
                    {s === 'hot' ? (isEn ? 'Top' : 'Populares') : isEn ? 'Recent' : 'Recentes'}
                  </button>
                ))}
              </div>
            )}
          </div>

          {selectedThread ? (
            (() => {
              const userVoteDir = eco.forumVotes[selectedThread.id];
              const voteDelta = userVoteDir === 'up' ? 1 : userVoteDir === 'down' ? -1 : 0;
              const userComments = eco.forumUserComments[selectedThread.id] ?? [];
              const allThreadComments = [...userComments, ...selectedThread.comments];
              return (
                <div className="space-y-4">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setSelectedThreadId(null);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    <span>{isEn ? 'Back to forum feed' : 'Voltar aos tópicos'}</span>
                  </button>

                  <article className="bg-white border border-slate-200 rounded-xl p-5 flex gap-4">
                    <div className="flex flex-col items-center gap-1 text-xs font-mono tabular-nums text-slate-500 shrink-0">
                      <button
                        type="button"
                        onClick={() => voteForumItem(selectedThread.id, 'up')}
                        className={`p-1 rounded cursor-pointer ${
                          userVoteDir === 'up' ? 'text-[#EA580C]' : 'hover:bg-slate-100'
                        }`}
                      >
                        <ArrowBigUp className="w-5 h-5" />
                      </button>
                      <span className="font-bold text-slate-900">
                        {selectedThread.scoreBase + voteDelta}
                      </span>
                      <button
                        type="button"
                        onClick={() => voteForumItem(selectedThread.id, 'down')}
                        className={`p-1 rounded cursor-pointer ${
                          userVoteDir === 'down' ? 'text-blue-600' : 'hover:bg-slate-100'
                        }`}
                      >
                        <ArrowBigDown className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="min-w-0 flex-1 space-y-3">
                      <div className="flex flex-wrap items-center gap-2 text-[11px]">
                        <span className="font-mono font-semibold text-[#EA580C]">
                          c/{selectedThread.communitySlug}
                        </span>
                        <span className="text-slate-400">·</span>
                        <span className="font-medium text-slate-700">{selectedThread.author}</span>
                        {selectedThread.authorBadge && (
                          <span className="px-1.5 py-0.5 rounded bg-slate-800 text-white text-[9.5px] font-mono">
                            {selectedThread.authorBadge}
                          </span>
                        )}
                        <span className="text-slate-400">·</span>
                        <span className="font-mono text-slate-400">
                          {selectedThread.timestampLabel}
                        </span>
                      </div>

                      <h2 className="font-display text-base sm:text-lg font-bold text-slate-950 leading-snug">
                        {selectedThread.title}
                      </h2>

                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                        {selectedThread.body}
                      </p>

                      {selectedThread.linkedUrl && (
                        <button
                          type="button"
                          onClick={() => onNavigate(selectedThread.linkedUrl!)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium cursor-pointer"
                        >
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{selectedThread.linkedLabel ?? selectedThread.linkedUrl}</span>
                        </button>
                      )}
                    </div>
                  </article>

                  <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (!replyDraft.trim()) return;
                        addForumComment(selectedThread.id, replyDraft);
                        setReplyDraft('');
                      }}
                      className="flex gap-2"
                    >
                      <input
                        type="text"
                        value={replyDraft}
                        onChange={(e) => setReplyDraft(e.target.value)}
                        placeholder={
                          isEn
                            ? `Comment as ${playerProfile.handle}...`
                            : `Responder como ${playerProfile.handle}...`
                        }
                        className="flex-1 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#EA580C]"
                      />
                      <button
                        type="submit"
                        disabled={!replyDraft.trim()}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#EA580C] disabled:opacity-40 text-white text-xs font-semibold cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{isEn ? 'Post' : 'Comentar'}</span>
                      </button>
                    </form>

                    <div className="space-y-4 pt-2 border-t border-slate-100">
                      {allThreadComments.length === 0 ? (
                        <p className="text-xs text-slate-500">
                          {isEn
                            ? 'No replies yet. Add the first workbench note!'
                            : 'Ainda sem respostas. Deixe o primeiro comentário!'}
                        </p>
                      ) : (
                        allThreadComments.map((c) => renderComment(c, 0))
                      )}
                    </div>
                  </div>
                </div>
              );
            })()
          ) : (
            <div className="space-y-3">
              {filteredThreads.map((th) => {
                const userVoteDir = eco.forumVotes[th.id];
                const voteDelta = userVoteDir === 'up' ? 1 : userVoteDir === 'down' ? -1 : 0;
                const totalComments =
                  countAllComments(th.comments) + (eco.forumUserComments[th.id]?.length ?? 0);
                return (
                  <article
                    key={th.id}
                    className="bg-white border border-slate-200 hover:border-slate-300 rounded-xl p-4 flex gap-3.5 transition-colors"
                  >
                    <div className="flex flex-col items-center gap-0.5 text-xs font-mono tabular-nums text-slate-500 shrink-0">
                      <button
                        type="button"
                        onClick={() => voteForumItem(th.id, 'up')}
                        aria-label="Upvote thread"
                        className={`p-1 rounded cursor-pointer ${
                          userVoteDir === 'up' ? 'text-[#EA580C]' : 'hover:bg-slate-100'
                        }`}
                      >
                        <ArrowBigUp className="w-5 h-5" />
                      </button>
                      <span className="font-bold text-slate-900">{th.scoreBase + voteDelta}</span>
                      <button
                        type="button"
                        onClick={() => voteForumItem(th.id, 'down')}
                        aria-label="Downvote thread"
                        className={`p-1 rounded cursor-pointer ${
                          userVoteDir === 'down' ? 'text-blue-600' : 'hover:bg-slate-100'
                        }`}
                      >
                        <ArrowBigDown className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                        <span className="font-mono font-semibold text-[#EA580C]">
                          c/{th.communitySlug}
                        </span>
                        <span className="text-slate-400">·</span>
                        <span className="text-slate-600">{th.author}</span>
                        {th.authorBadge && (
                          <span className="px-1.5 py-0.5 rounded bg-slate-800 text-white text-[9.5px] font-mono">
                            {th.authorBadge}
                          </span>
                        )}
                        <span className="text-slate-400">·</span>
                        <span className="font-mono text-slate-400">{th.timestampLabel}</span>
                        {th.id.startsWith('ft-react-') && !readReactiveThreadIds.includes(th.id) && (
                          <span className="font-mono text-[10px] font-semibold text-[#EA580C] uppercase tracking-wider">
                            · {isEn ? 'NEW' : 'NOVO'}
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => handleOpenThread(th.id)}
                        className="text-left block w-full cursor-pointer group"
                      >
                        <h2 className="text-sm font-bold text-slate-950 group-hover:text-[#EA580C] leading-snug">
                          {th.title}
                        </h2>
                        <p className="text-xs text-slate-600 line-clamp-2 mt-1 leading-relaxed">
                          {th.body}
                        </p>
                      </button>

                      <div className="flex flex-wrap items-center gap-3 pt-1 text-[11px] font-mono text-slate-500">
                        <button
                          type="button"
                          onClick={() => handleOpenThread(th.id)}
                          className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                        >
                          <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>
                            {totalComments} {isEn ? 'replies' : 'respostas'}
                          </span>
                        </button>
                        {th.linkedUrl && (
                          <button
                            type="button"
                            onClick={() => onNavigate(th.linkedUrl!)}
                            className="inline-flex items-center gap-1 text-[#1D4ED8] hover:underline cursor-pointer"
                          >
                            <ExternalLink className="w-3 h-3" aria-hidden="true" />
                            <span>{th.linkedLabel ?? th.linkedUrl}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>

        {!compact && (
          <aside className="lg:col-span-4 space-y-4">
            <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-[#EA580C]" aria-hidden="true" />
                <h3 className="text-sm font-bold text-slate-900">{activeCommunity.name}</h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{activeCommunity.description}</p>
              <p className="text-[11px] font-mono text-slate-500">{activeCommunity.membersLabel}</p>
              <div className="pt-2 border-t border-slate-100 space-y-1.5">
                <p className="text-[10.5px] font-mono uppercase tracking-wider text-slate-500">
                  {isEn ? 'Community Rules' : 'Regras da Bancada'}
                </p>
                <ul className="space-y-1 text-xs text-slate-700 list-disc pl-4">
                  {activeCommunity.rules.map((rule) => (
                    <li key={rule}>{rule}</li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
