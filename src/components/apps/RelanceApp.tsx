import {
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Flame,
  MapPin,
  Send,
  Timer,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { soundEngine } from '../../audio/soundEngine';
import { getEcosystemData } from '../../data/world/ecosystemData';
import { useTranslation } from '../../i18n';
import { useGameStore } from '../../store/useGameStore';
import { PixelPortrait } from '../ui/PixelPortrait';
import {
  resolveIllustrationId,
  SimulatedIllustration,
  type SimulatedIllustrationId,
} from '../ui/SimulatedIllustration';

const SNAP_PRESET_VISUALS: Array<{ id: SimulatedIllustrationId; labelPt: string; labelEn: string }> = [
  { id: 'office_workspace', labelPt: 'Bancada noturna', labelEn: 'Night desk' },
  { id: 'tech_gadget', labelPt: 'Hardware & teclado', labelEn: 'Desk gear' },
  { id: 'market_craft', labelPt: 'Papelaria local', labelEn: 'Craft studio' },
  { id: 'news_bulletin', labelPt: 'Recorte de checagem', labelEn: 'Check note' },
];

export function RelanceApp() {
  const { lang } = useTranslation();
  const isEn = lang === 'en';
  const playerProfile = useGameStore((s) => s.playerProfile);
  const playerAvatarDataUrl = useGameStore((s) => s.playerAvatarDataUrl);
  const triggeredEventIds = useGameStore((s) => s.worldState.triggeredEventIds);
  const reports = useGameStore((s) => s.reports);
  const ecosystem = useGameStore((s) => s.worldState.ecosystem);
  const navigateBrowser = useGameStore((s) => s.navigateBrowser);

  const markRelanceStoryViewed = useGameStore((s) => s.markRelanceStoryViewed);
  const openRelanceSnap = useGameStore((s) => s.openRelanceSnap);
  const expireRelanceSnap = useGameStore((s) => s.expireRelanceSnap);
  const replyRelanceSnap = useGameStore((s) => s.replyRelanceSnap);
  const sendRelanceSnap = useGameStore((s) => s.sendRelanceSnap);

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

  const [activeStoryId, setActiveStoryId] = useState<string | null>(null);
  const [storyFrameIdx, setStoryFrameIdx] = useState(0);
  const [activeSnapId, setActiveSnapId] = useState<string | null>(null);
  const [snapRemainingMs, setSnapRemainingMs] = useState(0);
  const [snapReplyDraft, setSnapReplyDraft] = useState('');
  const [leftTab, setLeftTab] = useState<'inbox' | 'sent'>('inbox');

  const [composerRecipient, setComposerRecipient] = useState('@natan.suporte');
  const [composerVisual, setComposerVisual] = useState<SimulatedIllustrationId>('office_workspace');
  const [composerCaption, setComposerCaption] = useState('');

  const activeStory = data.relanceStories.find((s) => s.id === activeStoryId) ?? null;
  const activeSnap = data.relanceSnaps.find((s) => s.id === activeSnapId) ?? null;

  useEffect(() => {
    if (!activeSnapId || !activeSnap) return;
    if (snapRemainingMs <= 0) {
      expireRelanceSnap(activeSnap.id);
      setActiveSnapId(null);
      return;
    }
    const timer = window.setInterval(() => {
      setSnapRemainingMs((prev) => Math.max(0, prev - 100));
    }, 100);
    return () => window.clearInterval(timer);
  }, [activeSnapId, activeSnap, snapRemainingMs, expireRelanceSnap]);

  const handleOpenStory = (storyId: string) => {
    soundEngine.playSnapShutter();
    setActiveSnapId(null);
    setActiveStoryId(storyId);
    setStoryFrameIdx(0);
    markRelanceStoryViewed(storyId);
  };

  const handleOpenSnap = (snapId: string, durationSec: number) => {
    const isAlreadyExpired =
      snapId === 'snap-expired-01' || eco.relanceExpiredSnapIds.includes(snapId);
    if (isAlreadyExpired) {
      soundEngine.playClick();
      return;
    }
    setActiveStoryId(null);
    openRelanceSnap(snapId);
    setActiveSnapId(snapId);
    setSnapRemainingMs(durationSec * 1000);
    setSnapReplyDraft('');
  };

  const handleCloseSnap = () => {
    if (activeSnap) {
      expireRelanceSnap(activeSnap.id);
    }
    setActiveSnapId(null);
    setSnapRemainingMs(0);
  };

  const handleSendComposer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!composerCaption.trim()) return;
    const recipient =
      data.pulsoAccounts.find((a) => a.handle === composerRecipient) ?? data.pulsoAccounts[0];
    sendRelanceSnap({
      recipientName: recipient?.displayName ?? 'Natan Rocha',
      recipientHandle: recipient?.handle ?? '@natan.suporte',
      caption: composerCaption,
      visual: composerVisual,
    });
    setComposerCaption('');
    setLeftTab('sent');
  };

  return (
    <div className="h-full flex flex-col bg-[#14101C] text-[#F5F3FF] font-product overflow-hidden">
      {/* Stories Bar */}
      <header className="shrink-0 px-4 py-3 border-b border-[#2F2542] bg-[#191425] space-y-2.5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-[#A855F7] text-[#140A24] flex items-center justify-center shadow-sm">
              <Camera className="w-4 h-4" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-sm font-bold text-white leading-none">Relance</p>
              <p className="text-[10px] font-mono text-[#A78BFA] mt-0.5">
                {isEn ? 'Stories & Ephemeral Snaps' : 'Stories & Snaps Efêmeros'}
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#C4B5FD]">
            <Flame className="w-3.5 h-3.5 text-[#E879F9]" aria-hidden="true" />
            <span>
              {eco.relanceSentSnaps.length + eco.relanceOpenedSnapIds.length}{' '}
              {isEn ? 'interactions' : 'registros'}
            </span>
          </span>
        </div>

        <div className="flex items-center gap-3 overflow-x-auto pb-1">
          {data.relanceStories.map((st) => {
            const viewed = eco.relanceViewedStoryIds.includes(st.id);
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => handleOpenStory(st.id)}
                className="flex flex-col items-center gap-1 shrink-0 cursor-pointer group"
              >
                <span
                  className={`p-0.5 rounded-full ${
                    viewed
                      ? 'bg-[#3B2F54]'
                      : 'bg-gradient-to-tr from-[#A855F7] via-[#EC4899] to-[#F43F5E]'
                  }`}
                >
                  <span className="block p-0.5 rounded-full bg-[#191425]">
                    <PixelPortrait
                      characterId={st.characterId ?? st.senderHandle}
                      name={st.senderName}
                      size={40}
                      rounded="full"
                    />
                  </span>
                </span>
                <span className="text-[10.5px] text-[#E9D5FF] group-hover:text-white truncate max-w-[74px]">
                  {st.senderName.split(' ')[0]}
                </span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Split Area */}
      <div className="flex-1 min-h-0 flex flex-col md:flex-row overflow-hidden">
        {/* Left Snaps Inbox / Sent */}
        <aside className="w-full md:w-72 shrink-0 border-b md:border-b-0 md:border-r border-[#2F2542] bg-[#171222] flex flex-col min-h-0">
          <div className="px-3 py-2 border-b border-[#2F2542] flex items-center gap-1">
            {[
              { id: 'inbox', label: isEn ? 'Inbox Snaps' : 'Recebidos' },
              { id: 'sent', label: isEn ? `Sent (${eco.relanceSentSnaps.length})` : `Enviados (${eco.relanceSentSnaps.length})` },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setLeftTab(t.id as typeof leftTab);
                }}
                className={`flex-1 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                  leftTab === t.id
                    ? 'bg-[#A855F7]/20 text-[#E9D5FF] border border-[#A855F7]/40'
                    : 'text-[#9F95B8] hover:text-white'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-[#2F2542]/70 p-2 space-y-1">
            {leftTab === 'inbox' ? (
              data.relanceSnaps.map((snap) => {
                const isExpired =
                  snap.id === 'snap-expired-01' || eco.relanceExpiredSnapIds.includes(snap.id);
                const replySaved = eco.relanceRepliedSnaps[snap.id];
                const isActive = activeSnapId === snap.id;

                return (
                  <button
                    key={snap.id}
                    type="button"
                    onClick={() => handleOpenSnap(snap.id, snap.durationSec)}
                    className={`w-full text-left p-2.5 rounded-xl flex items-center gap-3 transition-colors ${
                      isExpired
                        ? 'opacity-70 bg-[#1B1528]/50 cursor-default'
                        : isActive
                          ? 'bg-[#2A1F40] ring-1 ring-[#A855F7]'
                          : 'hover:bg-[#221A33] cursor-pointer'
                    }`}
                  >
                    <PixelPortrait
                      characterId={snap.characterId ?? snap.senderHandle}
                      name={snap.senderName}
                      size={36}
                      rounded="full"
                      className="shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-white truncate">
                          {snap.senderName}
                        </span>
                        <span className="text-[10px] font-mono text-[#9F95B8] shrink-0">
                          {snap.sentAgoLabel}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 mt-1">
                        <span
                          className={`w-2.5 h-2.5 rounded-xs shrink-0 ${
                            isExpired
                              ? 'border border-[#A855F7]/60 bg-transparent'
                              : 'bg-[#EC4899]'
                          }`}
                        />
                        <span className="text-[11px] text-[#C4B5FD] truncate">
                          {isExpired
                            ? replySaved
                              ? `${isEn ? 'Replied' : 'Respondido'}: ${replySaved}`
                              : isEn
                                ? 'Opened · Expired'
                                : 'Aberto · Expirado'
                            : snap.previewLabel}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })
            ) : eco.relanceSentSnaps.length === 0 ? (
              <p className="p-4 text-center text-xs text-[#9F95B8]">
                {isEn
                  ? 'No snaps sent yet. Use the studio on the right to send one!'
                  : 'Nenhum snap enviado ainda. Use o estúdio ao lado para mandar um!'}
              </p>
            ) : (
              eco.relanceSentSnaps.map((sent) => (
                <div
                  key={sent.id}
                  className="p-2.5 rounded-xl bg-[#1D1729] border border-[#2F2542] space-y-1"
                >
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-semibold text-white truncate">
                      {isEn ? 'To:' : 'Para:'} {sent.recipientName}
                    </span>
                    <span className="font-mono text-[#9F95B8]">{sent.sentAtLabel}</span>
                  </div>
                  <p className="text-xs text-[#E9D5FF] line-clamp-2">{sent.caption}</p>
                </div>
              ))
            )}
          </div>
        </aside>

        {/* Right Viewer / Studio Canvas */}
        <main className="flex-1 min-w-0 bg-[#14101C] overflow-y-auto p-4 sm:p-5 flex items-center justify-center">
          {activeStory ? (
            (() => {
              const frame = activeStory.frames[storyFrameIdx] ?? activeStory.frames[0];
              const visualId = resolveIllustrationId(frame.visual) ?? 'office_workspace';
              return (
                <div className="w-full max-w-md rounded-2xl border border-[#2F2542] bg-[#1B1528] overflow-hidden shadow-2xl">
                  <div className="p-3 bg-black/50 space-y-2">
                    <div className="flex gap-1">
                      {activeStory.frames.map((fr, idx) => (
                        <div
                          key={fr.id}
                          className="h-1 flex-1 rounded-full bg-white/20 overflow-hidden"
                        >
                          <div
                            className={`h-full transition-all ${
                              idx <= storyFrameIdx ? 'w-full bg-[#E879F9]' : 'w-0'
                            }`}
                          />
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <PixelPortrait
                          characterId={activeStory.characterId ?? activeStory.senderHandle}
                          name={activeStory.senderName}
                          size={28}
                          rounded="full"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-white truncate">
                            {activeStory.senderName}
                          </p>
                          <p className="text-[10px] font-mono text-[#C4B5FD]">
                            {frame.timestampLabel} · {activeStory.expiresInLabel}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveStoryId(null)}
                        aria-label={isEn ? 'Close story' : 'Fechar story'}
                        className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="relative aspect-video bg-black">
                    <SimulatedIllustration id={visualId} alt={frame.overlayCaption} />
                    {frame.locationLabel && (
                      <div className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/75 border border-white/15 text-[10.5px] font-mono text-white">
                        <MapPin className="w-3 h-3 text-[#E879F9]" aria-hidden="true" />
                        <span>{frame.locationLabel}</span>
                      </div>
                    )}
                    <div className="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-black/90 via-black/60 to-transparent">
                      <p className="text-xs sm:text-sm text-white font-medium leading-snug">
                        {frame.overlayCaption}
                      </p>
                    </div>
                  </div>

                  <div className="p-3 flex items-center justify-between bg-[#14101C] border-t border-[#2F2542]">
                    <button
                      type="button"
                      disabled={storyFrameIdx <= 0}
                      onClick={() => setStoryFrameIdx((i) => Math.max(0, i - 1))}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#221A33] disabled:opacity-40 text-xs text-white cursor-pointer"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{isEn ? 'Prev' : 'Anterior'}</span>
                    </button>
                    <span className="text-[11px] font-mono tabular-nums text-[#A78BFA]">
                      {storyFrameIdx + 1} / {activeStory.frames.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        if (storyFrameIdx < activeStory.frames.length - 1) {
                          setStoryFrameIdx((i) => i + 1);
                        } else {
                          setActiveStoryId(null);
                        }
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#A855F7] text-[#140A24] text-xs font-bold cursor-pointer"
                    >
                      <span>
                        {storyFrameIdx < activeStory.frames.length - 1
                          ? isEn
                            ? 'Next'
                            : 'Próximo'
                          : isEn
                            ? 'Done'
                            : 'Concluir'}
                      </span>
                      <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })()
          ) : activeSnap ? (
            (() => {
              const secLeft = Math.ceil(snapRemainingMs / 1000);
              const visualId = resolveIllustrationId(activeSnap.visual) ?? 'tech_gadget';
              const replied = eco.relanceRepliedSnaps[activeSnap.id];
              return (
                <div className="w-full max-w-md rounded-2xl border border-[#A855F7]/50 bg-[#1B1528] overflow-hidden shadow-2xl">
                  <div className="p-3 bg-black/50 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <PixelPortrait
                        characterId={activeSnap.characterId ?? activeSnap.senderHandle}
                        name={activeSnap.senderName}
                        size={28}
                        rounded="full"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-white truncate">
                          {activeSnap.senderName}
                        </p>
                        <p className="text-[10px] font-mono text-[#E879F9]">
                          {activeSnap.senderHandle}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EC4899]/20 border border-[#EC4899]/50 text-xs font-mono tabular-nums text-[#F9A8D4]">
                        <Timer className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{secLeft}s</span>
                      </span>
                      <button
                        type="button"
                        onClick={handleCloseSnap}
                        aria-label={isEn ? 'Close snap' : 'Fechar snap'}
                        className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="relative aspect-video bg-black">
                    <SimulatedIllustration id={visualId} alt={activeSnap.caption} />
                    <div className="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-black/95 via-black/70 to-transparent">
                      <p className="text-xs sm:text-sm text-white leading-snug">
                        {activeSnap.caption}
                      </p>
                    </div>
                  </div>

                  <div className="p-3.5 space-y-2.5 bg-[#14101C]">
                    {activeSnap.linkedUrl && (
                      <button
                        type="button"
                        onClick={() => {
                          navigateBrowser(activeSnap.linkedUrl!);
                          handleCloseSnap();
                        }}
                        className="w-full px-3 py-1.5 rounded-lg bg-[#221A33] hover:bg-[#2F2542] border border-[#3B2F54] text-xs font-mono text-[#E9D5FF] flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <ExternalLink className="w-3.5 h-3.5 text-[#E879F9]" aria-hidden="true" />
                        <span>{activeSnap.linkedUrl}</span>
                      </button>
                    )}

                    {replied ? (
                      <p className="text-xs font-mono text-[#4FA373] inline-flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>
                          {isEn ? 'Reply sent:' : 'Resposta enviada:'} {replied}
                        </span>
                      </p>
                    ) : (
                      <>
                        <div className="flex flex-wrap gap-1.5">
                          {activeSnap.quickReplies.map((qr) => (
                            <button
                              key={qr}
                              type="button"
                              onClick={() => replyRelanceSnap(activeSnap.id, qr)}
                              className="px-2.5 py-1 rounded-full bg-[#221A33] hover:bg-[#A855F7] hover:text-[#140A24] border border-[#3B2F54] text-[11px] font-medium cursor-pointer transition-colors"
                            >
                              {qr}
                            </button>
                          ))}
                        </div>
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            if (!snapReplyDraft.trim()) return;
                            replyRelanceSnap(activeSnap.id, snapReplyDraft);
                            setSnapReplyDraft('');
                          }}
                          className="flex gap-2"
                        >
                          <input
                            type="text"
                            value={snapReplyDraft}
                            onChange={(e) => setSnapReplyDraft(e.target.value)}
                            placeholder={isEn ? 'Reply before it expires...' : 'Responder antes de expirar...'}
                            className="flex-1 bg-[#1D1729] border border-[#2F2542] rounded-full px-3 py-1.5 text-xs text-white focus:outline-none focus:border-[#A855F7]"
                          />
                          <button
                            type="submit"
                            className="px-3 py-1.5 rounded-full bg-[#A855F7] text-[#140A24] text-xs font-bold cursor-pointer"
                          >
                            {isEn ? 'Send' : 'Enviar'}
                          </button>
                        </form>
                      </>
                    )}
                  </div>
                </div>
              );
            })()
          ) : (
            /* Default Studio Composer */
            <form
              onSubmit={handleSendComposer}
              className="w-full max-w-md rounded-2xl border border-[#2F2542] bg-[#1B1528] overflow-hidden shadow-xl"
            >
              <div className="px-4 py-3 border-b border-[#2F2542] flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <PixelPortrait
                    characterId={
                      playerProfile.isDefaultIdentity ? 'alex-menezes' : playerProfile.handle
                    }
                    name={playerProfile.displayName}
                    imageUrl={playerAvatarDataUrl}
                    size={28}
                    rounded="full"
                  />
                  <div>
                    <p className="text-xs font-semibold text-white">
                      {isEn ? 'Send Quick Snap' : 'Enviar Novo Snap'}
                    </p>
                    <p className="text-[10px] font-mono text-[#A78BFA]">
                      {isEn ? 'Disappears after viewing' : 'Expira após visualização'}
                    </p>
                  </div>
                </div>
                <Clock className="w-4 h-4 text-[#A78BFA]" aria-hidden="true" />
              </div>

              <div className="relative aspect-video bg-black">
                <SimulatedIllustration id={composerVisual} alt={composerVisual} />
                <div className="absolute bottom-2 inset-x-2 flex flex-wrap gap-1.5 justify-center">
                  {SNAP_PRESET_VISUALS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setComposerVisual(preset.id);
                      }}
                      className={`px-2 py-0.5 rounded-full text-[10px] font-mono backdrop-blur-xs cursor-pointer ${
                        composerVisual === preset.id
                          ? 'bg-[#A855F7] text-[#140A24] font-bold'
                          : 'bg-black/70 text-[#E9D5FF] border border-white/15'
                      }`}
                    >
                      {isEn ? preset.labelEn : preset.labelPt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-4 space-y-3">
                <div>
                  <label className="block text-[10.5px] font-mono text-[#C4B5FD] mb-1">
                    {isEn ? 'Send to' : 'Destinatário'}
                  </label>
                  <select
                    value={composerRecipient}
                    onChange={(e) => setComposerRecipient(e.target.value)}
                    className="w-full bg-[#14101C] border border-[#2F2542] rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-[#A855F7]"
                  >
                    {data.pulsoAccounts.map((acc) => (
                      <option key={acc.id} value={acc.handle}>
                        {acc.displayName} ({acc.handle})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <input
                    type="text"
                    maxLength={140}
                    value={composerCaption}
                    onChange={(e) => setComposerCaption(e.target.value)}
                    placeholder={
                      isEn ? 'Add a caption overlay...' : 'Escreva a legenda sobre a foto...'
                    }
                    className="w-full bg-[#14101C] border border-[#2F2542] rounded-lg px-3 py-2 text-xs text-white placeholder:text-[#7E7498] focus:outline-none focus:border-[#A855F7]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={!composerCaption.trim()}
                  className="w-full inline-flex items-center justify-center gap-2 py-2 rounded-xl bg-gradient-to-r from-[#A855F7] to-[#EC4899] disabled:opacity-40 text-white text-xs font-bold cursor-pointer disabled:cursor-default"
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isEn ? 'Send Ephemeral Snap' : 'Enviar Snap Efêmero'}</span>
                </button>
              </div>
            </form>
          )}
        </main>
      </div>
    </div>
  );
}
