import {
  BadgeCheck,
  Bookmark,
  Check,
  Edit3,
  ExternalLink,
  Heart,
  MessageCircle,
  Repeat2,
  Send,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { soundEngine } from '../../../audio/soundEngine';
import { getEcosystemData } from '../../../data/world/ecosystemData';
import { getAvailablePulsoDrafts } from '../../../data/world/protagonistContent';
import { calculateProtagonistMetrics, getSafeEcosystem } from '../../../engine/reactiveWorldEngine';
import { useTranslation } from '../../../i18n';
import { useGameStore } from '../../../store/useGameStore';
import type { PublicationTone } from '../../../types/game';
import { PixelPortrait } from '../../ui/PixelPortrait';
import { resolveIllustrationId, SimulatedIllustration } from '../../ui/SimulatedIllustration';

export function PhonePulsoApp() {
  const { lang } = useTranslation();
  const isEn = lang === 'en';
  const playerProfile = useGameStore((s) => s.playerProfile);
  const playerAvatarDataUrl = useGameStore((s) => s.playerAvatarDataUrl);
  const worldState = useGameStore((s) => s.worldState);
  const triggeredEventIds = worldState.triggeredEventIds;
  const reports = useGameStore((s) => s.reports);

  const openWindow = useGameStore((s) => s.openWindow);
  const setPhoneOpen = useGameStore((s) => s.setPhoneOpen);
  const openProfileModal = useGameStore((s) => s.openProfileModal);
  const navigatePhoneBrowser = useGameStore((s) => s.navigatePhoneBrowser);
  const togglePulsoLike = useGameStore((s) => s.togglePulsoLike);
  const togglePulsoRepost = useGameStore((s) => s.togglePulsoRepost);
  const togglePulsoBookmark = useGameStore((s) => s.togglePulsoBookmark);
  const createPulsoPost = useGameStore((s) => s.createPulsoPost);
  const addPulsoReply = useGameStore((s) => s.addPulsoReply);
  const publishPredefinedPulsoDraft = useGameStore((s) => s.publishPredefinedPulsoDraft);

  const [tab, setTab] = useState<'foryou' | 'following' | 'saved' | 'profile'>('foryou');
  const [composer, setComposer] = useState('');
  const [replyTargetId, setReplyTargetId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');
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
  const metrics = useMemo(() => calculateProtagonistMetrics(reports, eco), [reports, eco]);

  const posts = useMemo(() => {
    const merged = [...eco.pulsoUserPosts, ...data.pulsoPosts];
    if (tab === 'following') {
      return merged.filter(
        (p) =>
          p.authorHandle === playerProfile.handle ||
          eco.pulsoFollowingHandles.includes(p.authorHandle)
      );
    }
    if (tab === 'saved') {
      return merged.filter((p) => eco.pulsoBookmarkedIds.includes(p.id));
    }
    if (tab === 'profile') {
      return merged.filter((p) => p.authorHandle === playerProfile.handle);
    }
    return merged;
  }, [eco, data.pulsoPosts, tab, playerProfile.handle]);

  const playerCharId = playerProfile.isDefaultIdentity ? 'alex-menezes' : playerProfile.handle;

  return (
    <div className="h-full flex flex-col bg-[#0B0D10] text-[#F1F5F9]">
      <header className="shrink-0 px-3 py-2.5 border-b border-[#23272F] bg-[#0B0D10] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-md bg-[#0EA5E9] text-[#05131C] flex items-center justify-center">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
          <span className="font-display text-xs font-bold text-white">Pulso</span>
        </div>

        <div className="flex items-center gap-1 text-[10px]">
          {[
            { id: 'foryou', label: isEn ? 'For You' : 'Feed' },
            { id: 'following', label: isEn ? 'Following' : 'Seguindo' },
            { id: 'saved', label: isEn ? 'Saved' : 'Salvos' },
            { id: 'profile', label: isEn ? 'Profile' : 'Perfil' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                soundEngine.playPhoneTap();
                setTab(item.id as typeof tab);
              }}
              className={`px-1.5 py-1 rounded-full cursor-pointer inline-flex items-center gap-1 ${
                tab === item.id
                  ? 'bg-[#0EA5E9] text-[#05131C] font-bold'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              {item.id === 'profile' && <User className="w-2.5 h-2.5" aria-hidden="true" />}
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            openWindow('pulse');
            setPhoneOpen(false);
          }}
          className="text-[10px] font-mono px-2 py-1 rounded-md bg-[#13161B] hover:bg-[#191E26] border border-[#23272F] text-[#94A3B8] cursor-pointer"
        >
          PC
        </button>
      </header>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!composer.trim()) return;
          createPulsoPost(composer, isEn ? 'Mobile Pulse' : 'Do Celular');
          setComposer('');
        }}
        className="shrink-0 p-2.5 border-b border-[#23272F] bg-[#10141A] flex items-center gap-2"
      >
        <PixelPortrait
          characterId={playerCharId}
          name={playerProfile.displayName}
          imageUrl={playerAvatarDataUrl}
          size={26}
          rounded="full"
          className="shrink-0"
        />
        <input
          type="text"
          maxLength={280}
          value={composer}
          onChange={(e) => setComposer(e.target.value)}
          placeholder={isEn ? 'Post a quick Pulse...' : 'Escrever um pulso rápido...'}
          className="flex-1 bg-[#13161B] border border-[#23272F] rounded-full px-3 py-1.5 text-[11px] text-white placeholder:text-[#64748B] focus:outline-none focus:border-[#0EA5E9]"
        />
        <button
          type="submit"
          disabled={!composer.trim()}
          aria-label={isEn ? 'Send pulse' : 'Enviar pulso'}
          className="p-1.5 rounded-full bg-[#0EA5E9] disabled:opacity-40 text-[#05131C] cursor-pointer"
        >
          <Send className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </form>

      <div className="flex-1 overflow-y-auto divide-y divide-[#23272F]">
        {tab === 'profile' && (
          <div className="p-3 space-y-3 bg-[#10141A]">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2.5 min-w-0">
                <PixelPortrait
                  characterId={playerCharId}
                  name={playerProfile.displayName}
                  imageUrl={playerAvatarDataUrl}
                  size={36}
                  rounded="full"
                  className="shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-white truncate">{playerProfile.displayName}</p>
                  <p className="text-[10px] font-mono text-[#64748B] truncate">{playerProfile.handle}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => openProfileModal('edit')}
                className="inline-flex items-center gap-1 px-2 py-1 rounded border border-[#23272F] bg-[#13161B] text-[10px] text-[#E2E8F0] cursor-pointer"
              >
                <Edit3 className="w-3 h-3" aria-hidden="true" />
                <span>{isEn ? 'Edit' : 'Editar'}</span>
              </button>
            </div>
            <p className="text-[11px] text-[#CBD5E1] leading-snug">{playerProfile.bio}</p>
            <div className="flex items-center gap-3 text-[10px] font-mono tabular-nums text-[#94A3B8]">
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
            </div>

            {availableDrafts.length > 0 && (
              <div className="pt-2 border-t border-[#23272F] space-y-2">
                <p className="text-[10px] font-mono uppercase tracking-wider text-[#38BDF8]">
                  {isEn ? 'Prepared Briefings' : 'Notas Preparadas'}
                </p>
                {availableDrafts.map((draft) => {
                  const published = eco.publishedPulsoDrafts?.[draft.id];
                  const activeTone: PublicationTone =
                    published?.tone ?? selectedTones[draft.id] ?? 'informative';
                  const variant = draft.variants[activeTone];
                  const isConfirming = confirmingDraftId === draft.id;

                  return (
                    <div
                      key={draft.id}
                      className="rounded-lg border border-[#23272F] bg-[#0B0D10] p-2.5 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[11px] font-semibold text-white truncate">{draft.title}</p>
                        {published && (
                          <Check className="w-3.5 h-3.5 text-[#10B981] shrink-0" aria-hidden="true" />
                        )}
                      </div>
                      {!published && (
                        <div className="flex gap-1">
                          {(['informative', 'cautious', 'personal'] as const).map((tKey) => (
                            <button
                              key={tKey}
                              type="button"
                              onClick={() =>
                                setSelectedTones((prev) => ({ ...prev, [draft.id]: tKey }))
                              }
                              className={`px-1.5 py-0.5 rounded text-[10px] border cursor-pointer ${
                                activeTone === tKey
                                  ? 'border-[#0EA5E9] text-[#38BDF8]'
                                  : 'border-[#23272F] text-[#94A3B8]'
                              }`}
                            >
                              {draft.variants[tKey].label}
                            </button>
                          ))}
                        </div>
                      )}
                      <p className="text-[11px] text-[#CBD5E1] leading-snug">{variant.text}</p>
                      {!published && (
                        <div className="flex justify-end gap-1.5">
                          {isConfirming ? (
                            <>
                              <button
                                type="button"
                                onClick={() => setConfirmingDraftId(null)}
                                className="px-2 py-1 rounded border border-[#23272F] text-[10px] text-[#94A3B8] cursor-pointer"
                              >
                                {isEn ? 'Cancel' : 'Cancelar'}
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  publishPredefinedPulsoDraft(draft.id, activeTone);
                                  setConfirmingDraftId(null);
                                }}
                                className="px-2.5 py-1 rounded bg-[#0EA5E9] text-[#05131C] text-[10px] font-bold cursor-pointer"
                              >
                                {isEn ? 'Confirm' : 'Publicar'}
                              </button>
                            </>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmingDraftId(draft.id)}
                              className="px-2 py-1 rounded border border-[#0EA5E9]/40 text-[10px] text-[#38BDF8] font-semibold cursor-pointer"
                            >
                              {isEn ? 'Review & Publish' : 'Revisar'}
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
        {posts.length === 0 ? (
          <p className="p-6 text-center text-xs text-[#64748B]">
            {isEn ? 'No pulses saved yet.' : 'Nenhum pulso aqui ainda.'}
          </p>
        ) : (
          posts.map((post) => {
            const isLiked = eco.pulsoLikedIds.includes(post.id);
            const isReposted = eco.pulsoRepostedIds.includes(post.id);
            const isSaved = eco.pulsoBookmarkedIds.includes(post.id);
            const replies = [...post.replies, ...(eco.pulsoUserReplies[post.id] ?? [])];
            const mediaId = post.mediaVisual ? resolveIllustrationId(post.mediaVisual) : null;
            const replyOpen = replyTargetId === post.id;

            return (
              <div key={post.id} className="p-3 space-y-2">
                <div className="flex items-start gap-2.5">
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
                    size={28}
                    rounded="full"
                    className="shrink-0"
                  />
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex items-center gap-1 text-[11px] min-w-0">
                      <span className="font-bold text-white truncate">{post.authorName}</span>
                      {post.verified && (
                        <BadgeCheck className="w-3 h-3 text-[#0EA5E9] shrink-0" aria-hidden="true" />
                      )}
                      <span className="font-mono text-[#64748B] truncate text-[10px]">
                        {post.authorHandle}
                      </span>
                      <span className="ml-auto font-mono text-[10px] text-[#64748B] shrink-0">
                        {post.timestampLabel}
                      </span>
                    </div>

                    <p className="text-xs text-[#E2E8F0] leading-relaxed">{post.text}</p>

                    {mediaId && (
                      <div className="rounded-lg overflow-hidden border border-[#23272F] bg-black aspect-video">
                        <SimulatedIllustration id={mediaId} alt={post.authorName} />
                      </div>
                    )}

                    {post.linkCard && (
                      <button
                        type="button"
                        onClick={() => navigatePhoneBrowser(post.linkCard!.url)}
                        className="w-full text-left rounded-lg border border-[#23272F] bg-[#13161B] px-2.5 py-2 flex items-center justify-between gap-2 cursor-pointer"
                      >
                        <div className="min-w-0">
                          <p className="text-[10px] font-mono text-[#38BDF8]">
                            {post.linkCard.domainLabel}
                          </p>
                          <p className="text-[11px] font-medium text-white truncate">
                            {post.linkCard.title}
                          </p>
                        </div>
                        <ExternalLink className="w-3.5 h-3.5 text-[#64748B] shrink-0" aria-hidden="true" />
                      </button>
                    )}

                    <div className="flex items-center gap-5 pt-0.5 text-[10.5px] font-mono tabular-nums text-[#64748B]">
                      <button
                        type="button"
                        onClick={() => setReplyTargetId(replyOpen ? null : post.id)}
                        className={`inline-flex items-center gap-1 cursor-pointer ${
                          replyOpen ? 'text-[#38BDF8]' : ''
                        }`}
                      >
                        <MessageCircle className="w-3 h-3" aria-hidden="true" />
                        <span>{replies.length}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => togglePulsoRepost(post.id)}
                        className={`inline-flex items-center gap-1 cursor-pointer ${
                          isReposted ? 'text-[#10B981]' : ''
                        }`}
                      >
                        <Repeat2 className="w-3 h-3" aria-hidden="true" />
                        <span>{post.repostsBase + (isReposted ? 1 : 0)}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => togglePulsoLike(post.id)}
                        className={`inline-flex items-center gap-1 cursor-pointer ${
                          isLiked ? 'text-rose-400' : ''
                        }`}
                      >
                        <Heart
                          className={`w-3 h-3 ${isLiked ? 'fill-current' : ''}`}
                          aria-hidden="true"
                        />
                        <span>{post.likesBase + (isLiked ? 1 : 0)}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => togglePulsoBookmark(post.id)}
                        className={`inline-flex items-center gap-1 cursor-pointer ${
                          isSaved ? 'text-[#38BDF8]' : ''
                        }`}
                      >
                        <Bookmark
                          className={`w-3 h-3 ${isSaved ? 'fill-current' : ''}`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    {replyOpen && (
                      <div className="pt-2 mt-1 border-t border-[#23272F] space-y-2">
                        {replies.map((rep) => (
                          <div key={rep.id} className="text-[11px] bg-[#13161B] rounded-lg p-2">
                            <p className="font-semibold text-white">
                              {rep.authorName}{' '}
                              <span className="font-mono font-normal text-[#64748B]">
                                {rep.authorHandle}
                              </span>
                            </p>
                            <p className="text-[#CBD5E1] mt-0.5">{rep.text}</p>
                          </div>
                        ))}
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            if (!replyText.trim()) return;
                            addPulsoReply(post.id, replyText);
                            setReplyText('');
                          }}
                          className="flex gap-1.5"
                        >
                          <input
                            type="text"
                            value={replyText}
                            onChange={(e) => setReplyText(e.target.value)}
                            placeholder={isEn ? 'Reply...' : 'Responder...'}
                            className="flex-1 bg-[#13161B] border border-[#23272F] rounded-full px-2.5 py-1 text-[11px] text-white focus:outline-none focus:border-[#0EA5E9]"
                          />
                          <button
                            type="submit"
                            className="px-2.5 py-1 rounded-full bg-[#0EA5E9] text-[#05131C] text-[10.5px] font-bold cursor-pointer"
                          >
                            {isEn ? 'Send' : 'Enviar'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setReplyTargetId(null)}
                            aria-label="Close"
                            className="p-1 text-[#64748B] cursor-pointer"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </form>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
