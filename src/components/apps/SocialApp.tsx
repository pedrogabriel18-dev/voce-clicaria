import {
  Bookmark,
  Calendar,
  Edit3,
  ExternalLink,
  Heart,
  Image as ImageIcon,
  MapPin,
  MessageCircle,
  Send,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import { deriveCharacterMood } from '../../art/pixelPortraits';
import { soundEngine } from '../../audio/soundEngine';
import { getLocalizedPersonalSocial, useTranslation } from '../../i18n';
import { useGameStore } from '../../store/useGameStore';
import type { CaseDefinition } from '../../types/game';
import { InspectableTrigger } from '../ui/InspectableTrigger';
import { PixelPortrait } from '../ui/PixelPortrait';
import { resolveIllustrationId, SimulatedIllustration } from '../ui/SimulatedIllustration';

interface SocialAppProps {
  caseDef?: CaseDefinition;
}

type SocialSubTab = 'feed' | 'photos' | 'about';

export function SocialApp({ caseDef }: SocialAppProps) {
  const { lang, t } = useTranslation();
  const screen = useGameStore((s) => s.screen);
  const activeInvestigation = useGameStore((s) => s.activeInvestigation);
  const playerProfile = useGameStore((s) => s.playerProfile);
  const playerAvatarDataUrl = useGameStore((s) => s.playerAvatarDataUrl);
  const triggeredEventIds = useGameStore((s) => s.worldState.triggeredEventIds);
  const openProfileModal = useGameStore((s) => s.openProfileModal);
  const navigateBrowser = useGameStore((s) => s.navigateBrowser);

  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const [selectedProfileId, setSelectedProfileId] = useState<string>('');
  const [subTab, setSubTab] = useState<SocialSubTab>('feed');
  const [likedPostIds, setLikedPostIds] = useState<string[]>([]);
  const [savedPostIds, setSavedPostIds] = useState<string[]>([]);
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({});
  const [sessionComments, setSessionComments] = useState<
    Record<string, Array<{ id: string; author: string; handle: string; text: string }>>
  >({});

  const isFreeRoam = screen === 'FREE_ROAM' || !caseDef;

  const profiles = isFreeRoam
    ? getLocalizedPersonalSocial(
        lang,
        playerProfile.displayName,
        playerProfile.handle,
        playerProfile.bio,
        playerAvatarDataUrl
      )
    : caseDef?.socialData ?? [];

  const profile = profiles.find((p) => p.id === selectedProfileId) ?? profiles[0];

  if (!profile) {
    return (
      <div className="h-full flex items-center justify-center bg-slate-50 text-slate-500 text-sm">
        {lang === 'en'
          ? 'No linked social profile.'
          : 'Nenhum perfil social vinculado.'}
      </div>
    );
  }

  const visiblePosts = profile.posts.filter(
    (p) => !p.unlockConditionEventId || triggeredEventIds.includes(p.unlockConditionEventId)
  );
  const photoPosts = visiblePosts.filter((p) => Boolean(p.image));
  const mainCharacterId =
    profile.characterId ??
    (isFreeRoam
      ? playerProfile.isDefaultIdentity
        ? 'alex-menezes'
        : playerProfile.handle
      : profile.id);

  const toggleLike = (postId: string) => {
    soundEngine.playClick();
    setLikedPostIds((prev) =>
      prev.includes(postId) ? prev.filter((id) => id !== postId) : [...prev, postId]
    );
  };

  const toggleSave = (postId: string) => {
    soundEngine.playPin();
    setSavedPostIds((prev) =>
      prev.includes(postId) ? prev.filter((id) => id !== postId) : [...prev, postId]
    );
  };

  const handleAddComment = (postId: string, e: React.FormEvent) => {
    e.preventDefault();
    const raw = (commentDrafts[postId] ?? '').trim();
    if (!raw) return;
    soundEngine.playClick();
    setSessionComments((prev) => ({
      ...prev,
      [postId]: [
        ...(prev[postId] ?? []),
        {
          id: `sc-${Date.now()}`,
          author: playerProfile.displayName,
          handle: playerProfile.handle,
          text: raw,
        },
      ],
    }));
    setCommentDrafts((prev) => ({ ...prev, [postId]: '' }));
  };

  return (
    <div className="h-full flex flex-col bg-[#F1F3F6] text-slate-900 overflow-hidden font-product">
      <header className="px-5 py-3 bg-[#26236B] text-white border-b border-indigo-950 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Users className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="font-semibold text-sm">{t.appShortNames.social}</span>
        </div>
        <div className="flex items-center gap-3">
          {isFreeRoam && (
            <button
              type="button"
              onClick={() => openProfileModal('edit')}
              className="inline-flex items-center gap-1 text-[11px] bg-white/15 hover:bg-white/25 px-2.5 py-1 rounded-sm cursor-pointer whitespace-nowrap"
            >
              <Edit3 className="w-3 h-3" aria-hidden="true" />
              <span>{lang === 'en' ? 'Edit My Profile' : 'Editar Meu Perfil'}</span>
            </button>
          )}
          <span className="text-[11px] font-mono text-indigo-100/80 whitespace-nowrap">
            {isFreeRoam
              ? lang === 'en'
                ? 'Your Local Account'
                : 'Sua Conta Local'
              : lang === 'en'
                ? 'Simulated Public Profile'
                : 'Perfil Público Simulado'}
          </span>
        </div>
      </header>

      {profiles.length > 1 && (
        <div className="px-5 bg-white border-b border-slate-200 flex items-center gap-1 overflow-x-auto shrink-0">
          {profiles.map((p) => {
            const active = p.id === profile.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setSelectedProfileId(p.id);
                }}
                className={`inline-flex items-center gap-2 px-3 py-2.5 text-xs border-b-2 transition-colors cursor-pointer shrink-0 whitespace-nowrap ${
                  active
                    ? 'border-[#312E81] text-slate-900 font-semibold'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <PixelPortrait
                  characterId={p.characterId ?? p.id}
                  name={p.displayName}
                  imageUrl={p.avatarImage}
                  size={18}
                  rounded="sm"
                />
                <span>{p.displayName}</span>
                <span className="font-mono text-[10px] text-slate-400">{p.handle}</span>
              </button>
            );
          })}
        </div>
      )}

      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-2xl mx-auto space-y-5">
          {/* Profile Sheet */}
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs">
            <div
              className="h-24 border-b border-slate-200 relative overflow-hidden"
              style={{
                background:
                  'radial-gradient(circle at 18% 35%, rgba(99, 102, 241, 0.34), transparent 55%), linear-gradient(135deg, #13192B 0%, #1F2947 65%, #161C2E 100%)',
              }}
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)',
                  backgroundSize: '20px 20px',
                }}
              />
            </div>
            <div className="px-6 pb-4">
              <div className="flex flex-wrap items-end justify-between gap-4 -mt-9 mb-4 relative z-10">
                <PixelPortrait
                  characterId={mainCharacterId}
                  name={profile.displayName}
                  imageUrl={profile.avatarImage}
                  expression={deriveCharacterMood({
                    characterId: mainCharacterId,
                    contactName: profile.displayName,
                    caseDef,
                    investigation: activeInvestigation,
                    isFreeRoam,
                  })}
                  size={72}
                  rounded="full"
                  className="border-2 border-white shadow-md"
                />

                <div className="flex items-center gap-4 text-xs text-slate-600">
                  <div>
                    <span className="font-bold text-slate-900 font-mono tabular-nums">
                      {profile.followers}
                    </span>{' '}
                    {t.apps.social.followersLabel}
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 font-mono tabular-nums">
                      {profile.following}
                    </span>{' '}
                    {t.apps.social.followingLabel}
                  </div>
                </div>
              </div>

              <InspectableTrigger
                evidenceId={profile.headerEvidenceId}
                label={t.apps.social.inspectProfile}
                variant="light"
                className="p-2.5 -mx-2.5"
              >
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900 tracking-tight">
                    {profile.displayName}
                  </h2>
                  <p className="text-xs font-mono text-indigo-700">{profile.handle}</p>

                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                      {profile.accountCreated}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                      {profile.location}
                    </span>
                  </div>
                </div>
              </InspectableTrigger>

              <InspectableTrigger
                evidenceId={profile.bioEvidenceId}
                label={
                  lang === 'en'
                    ? 'Inspect bio and external link'
                    : 'Examinar biografia e link externo'
                }
                variant="light"
                className="mt-3 p-2.5 -mx-2.5 border-t border-slate-100"
              >
                <p className="text-sm text-slate-700 leading-relaxed">{profile.bio}</p>
                {profile.websiteUrl && (
                  <div className="mt-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigateBrowser(profile.websiteUrl);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-indigo-700 hover:text-indigo-900 underline underline-offset-2 cursor-pointer"
                    >
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{profile.websiteUrl}</span>
                    </button>
                  </div>
                )}
              </InspectableTrigger>

              {/* Profile Section Tabs */}
              <div className="mt-3 pt-2 border-t border-slate-100 flex items-center gap-1">
                {(
                  [
                    {
                      id: 'feed',
                      label: lang === 'en' ? `Feed (${visiblePosts.length})` : `Publicações (${visiblePosts.length})`,
                    },
                    {
                      id: 'photos',
                      label: lang === 'en' ? `Photos (${photoPosts.length})` : `Fotos (${photoPosts.length})`,
                    },
                    {
                      id: 'about',
                      label: lang === 'en' ? 'Account Details' : 'Sobre a Conta',
                    },
                  ] as Array<{ id: SocialSubTab; label: string }>
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setSubTab(tab.id);
                    }}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                      subTab === tab.id
                        ? 'bg-[#26236B] text-white'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {subTab === 'about' ? (
            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3 text-xs">
              <h3 className="font-semibold text-slate-900 text-sm">
                {lang === 'en' ? 'Account Identity Summary' : 'Resumo de Identidade da Conta'}
              </h3>
              <div className="divide-y divide-slate-100 font-mono">
                <div className="py-2 flex justify-between gap-4">
                  <span className="text-slate-500">{lang === 'en' ? 'Handle' : 'Arroba'}</span>
                  <span className="text-slate-900 font-semibold">{profile.handle}</span>
                </div>
                <div className="py-2 flex justify-between gap-4">
                  <span className="text-slate-500">{lang === 'en' ? 'Joined' : 'Criação'}</span>
                  <span className="text-slate-900">{profile.accountCreated}</span>
                </div>
                <div className="py-2 flex justify-between gap-4">
                  <span className="text-slate-500">{lang === 'en' ? 'Region' : 'Localidade'}</span>
                  <span className="text-slate-900">{profile.location}</span>
                </div>
                <div className="py-2 flex justify-between gap-4">
                  <span className="text-slate-500">{lang === 'en' ? 'Saved posts' : 'Posts salvos'}</span>
                  <span className="text-slate-900 tabular-nums">{savedPostIds.length}</span>
                </div>
              </div>
            </div>
          ) : subTab === 'photos' ? (
            photoPosts.length === 0 ? (
              <div className="bg-white rounded-xl border border-slate-200 p-6 text-center text-xs text-slate-500">
                <ImageIcon className="w-6 h-6 mx-auto mb-2 text-slate-400" aria-hidden="true" />
                {lang === 'en' ? 'No media posts on this profile.' : 'Nenhuma foto publicada neste perfil.'}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {photoPosts.map((post) => {
                  const postIllustration = resolveIllustrationId(post.image);
                  return (
                    <InspectableTrigger
                      key={post.id}
                      evidenceId={post.evidenceId}
                      label={t.apps.social.inspectPost}
                      variant="light"
                      className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs"
                    >
                      <div className="aspect-[16/10] bg-slate-100 border-b border-slate-200 overflow-hidden">
                        {postIllustration ? (
                          <SimulatedIllustration
                            id={postIllustration}
                            alt={post.caption}
                            className="w-full h-full border-0 rounded-none"
                          />
                        ) : !imgErrors[post.id] ? (
                          <img
                            src={post.image}
                            alt={post.caption}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setImgErrors((prev) => ({ ...prev, [post.id]: true }))
                            }
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <SimulatedIllustration
                            id="office_workspace"
                            alt={post.caption}
                            className="w-full h-full border-0 rounded-none"
                          />
                        )}
                      </div>
                      <div className="p-3 space-y-1">
                        <p className="text-xs text-slate-800 line-clamp-2">{post.caption}</p>
                        <p className="text-[10.5px] font-mono tabular-nums text-slate-400">
                          {post.timestamp}
                        </p>
                      </div>
                    </InspectableTrigger>
                  );
                })}
              </div>
            )
          ) : (
            /* Posts Timeline */
            <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-200 overflow-hidden">
              {visiblePosts.map((post) => {
                const postIllustration = resolveIllustrationId(post.image);
                const hasSeparateCommentEvidence = post.comments.some(
                  (cm) => cm.evidenceId && cm.evidenceId !== post.evidenceId
                );
                const isLiked = likedPostIds.includes(post.id);
                const isSaved = savedPostIds.includes(post.id);
                const extraComments = sessionComments[post.id] ?? [];

                return (
                  <article key={post.id} className="p-5 space-y-3">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <div className="flex items-center gap-2">
                        <PixelPortrait
                          characterId={mainCharacterId}
                          name={profile.displayName}
                          imageUrl={profile.avatarImage}
                          size={26}
                          rounded="full"
                          className="border-slate-200"
                        />
                        <span className="font-semibold text-slate-800">{profile.displayName}</span>
                      </div>
                      <span className="font-mono tabular-nums">{post.timestamp}</span>
                    </div>

                    {hasSeparateCommentEvidence ? (
                      <InspectableTrigger
                        evidenceId={post.evidenceId}
                        label={t.apps.social.inspectPost}
                        variant="light"
                        className="p-2.5 -mx-2.5"
                      >
                        <p className="text-sm text-slate-800 leading-relaxed">{post.caption}</p>
                      </InspectableTrigger>
                    ) : (
                      <p className="text-sm text-slate-800 leading-relaxed">{post.caption}</p>
                    )}

                    {post.image && (
                      <div className="rounded-lg overflow-hidden bg-slate-100 aspect-[16/9] border border-slate-200">
                        {postIllustration ? (
                          <SimulatedIllustration
                            id={postIllustration}
                            alt={post.caption}
                            className="w-full h-full border-0 rounded-none"
                          />
                        ) : !imgErrors[post.id] ? (
                          <img
                            src={post.image}
                            alt={post.caption}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setImgErrors((prev) => ({ ...prev, [post.id]: true }))
                            }
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <SimulatedIllustration
                            id="office_workspace"
                            alt={post.caption}
                            className="w-full h-full border-0 rounded-none"
                          />
                        )}
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-1">
                      <div className="flex items-center gap-3 text-xs text-slate-500">
                        <button
                          type="button"
                          onClick={() => toggleLike(post.id)}
                          className={`inline-flex items-center gap-1.5 font-mono tabular-nums px-2 py-1 rounded-md cursor-pointer transition-colors ${
                            isLiked
                              ? 'bg-rose-50 text-rose-700 font-semibold'
                              : 'hover:bg-slate-100 text-slate-600'
                          }`}
                        >
                          <Heart
                            className={`w-3.5 h-3.5 ${isLiked ? 'fill-current' : ''}`}
                            aria-hidden="true"
                          />
                          <span>{isLiked ? `${post.likes} +1` : post.likes}</span>
                        </button>
                        <span className="inline-flex items-center gap-1.5 font-mono tabular-nums text-slate-600">
                          <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>
                            {post.commentsCount} {t.apps.social.commentsTitle.toLowerCase()}
                          </span>
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleSave(post.id)}
                        aria-label={lang === 'en' ? 'Save post' : 'Salvar publicação'}
                        className={`p-1.5 rounded-md cursor-pointer transition-colors ${
                          isSaved
                            ? 'text-indigo-700 bg-indigo-50'
                            : 'text-slate-400 hover:text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                      </button>
                    </div>

                    {post.comments.length > 0 && (
                      hasSeparateCommentEvidence ? (
                        <div className="pt-3 mt-2 border-t border-slate-200 divide-y divide-slate-100">
                          {post.comments.map((cm) => (
                            <InspectableTrigger
                              key={cm.id}
                              evidenceId={cm.evidenceId}
                              label={
                                lang === 'en' ? 'Inspect comment' : 'Examinar comentário'
                              }
                              variant="light"
                              className="py-2 px-1 -mx-1"
                            >
                              <div className="flex items-start gap-2.5 text-xs">
                                <PixelPortrait
                                  characterId={cm.characterId ?? cm.handle}
                                  name={cm.author}
                                  size={24}
                                  rounded="sm"
                                  className="border-slate-200 mt-0.5"
                                />
                                <div className="min-w-0">
                                  <span className="font-semibold text-slate-800">{cm.author}</span>{' '}
                                  <span className="font-mono text-slate-400">{cm.handle}</span>
                                  <p className="text-slate-600 mt-0.5">{cm.text}</p>
                                </div>
                              </div>
                            </InspectableTrigger>
                          ))}
                        </div>
                      ) : (
                        <InspectableTrigger
                          evidenceId={post.evidenceId}
                          label={t.apps.social.inspectPost}
                          variant="light"
                          className="mt-2 pt-3 border-t border-slate-200"
                        >
                          <div className="space-y-2.5">
                            {post.comments.map((cm) => (
                              <div key={cm.id} className="flex items-start gap-2.5 text-xs">
                                <PixelPortrait
                                  characterId={cm.characterId ?? cm.handle}
                                  name={cm.author}
                                  size={24}
                                  rounded="sm"
                                  className="border-slate-200 mt-0.5"
                                />
                                <div className="min-w-0">
                                  <span className="font-semibold text-slate-800">{cm.author}</span>{' '}
                                  <span className="font-mono text-slate-400">{cm.handle}</span>
                                  <p className="text-slate-600 mt-0.5">{cm.text}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </InspectableTrigger>
                      )
                    )}

                    {extraComments.length > 0 && (
                      <div className="pt-2 space-y-2 border-t border-slate-100">
                        {extraComments.map((cm) => (
                          <div key={cm.id} className="flex items-start gap-2.5 text-xs">
                            <PixelPortrait
                              characterId={
                                playerProfile.isDefaultIdentity ? 'alex-menezes' : playerProfile.handle
                              }
                              name={cm.author}
                              imageUrl={playerAvatarDataUrl}
                              size={24}
                              rounded="sm"
                            />
                            <div className="min-w-0">
                              <span className="font-semibold text-slate-800">{cm.author}</span>{' '}
                              <span className="font-mono text-slate-400">{cm.handle}</span>
                              <p className="text-slate-600 mt-0.5">{cm.text}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    <form
                      onSubmit={(e) => handleAddComment(post.id, e)}
                      className="flex items-center gap-2 pt-2 border-t border-slate-100"
                    >
                      <input
                        type="text"
                        value={commentDrafts[post.id] ?? ''}
                        onChange={(e) =>
                          setCommentDrafts((prev) => ({ ...prev, [post.id]: e.target.value }))
                        }
                        placeholder={
                          lang === 'en' ? 'Write a comment...' : 'Escrever comentário...'
                        }
                        className="flex-1 bg-slate-50 border border-slate-200 rounded-md px-2.5 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-indigo-600"
                      />
                      <button
                        type="submit"
                        aria-label={lang === 'en' ? 'Post comment' : 'Enviar comentário'}
                        className="p-1.5 rounded-md bg-[#26236B] hover:bg-indigo-900 text-white cursor-pointer shrink-0"
                      >
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </form>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
