import { Camera, Check, ChevronRight, Send, Timer, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { soundEngine } from '../../../audio/soundEngine';
import { getEcosystemData } from '../../../data/world/ecosystemData';
import { useTranslation } from '../../../i18n';
import { useGameStore } from '../../../store/useGameStore';
import { PixelPortrait } from '../../ui/PixelPortrait';
import { resolveIllustrationId, SimulatedIllustration } from '../../ui/SimulatedIllustration';

export function PhoneRelanceApp() {
  const { lang } = useTranslation();
  const isEn = lang === 'en';
  const playerProfile = useGameStore((s) => s.playerProfile);
  const triggeredEventIds = useGameStore((s) => s.worldState.triggeredEventIds);
  const reports = useGameStore((s) => s.reports);
  const ecosystem = useGameStore((s) => s.worldState.ecosystem);

  const openWindow = useGameStore((s) => s.openWindow);
  const setPhoneOpen = useGameStore((s) => s.setPhoneOpen);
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

  const [viewingStoryId, setViewingStoryId] = useState<string | null>(null);
  const [frameIdx, setFrameIdx] = useState(0);
  const [viewingSnapId, setViewingSnapId] = useState<string | null>(null);
  const [snapMsLeft, setSnapMsLeft] = useState(0);
  const [showSendForm, setShowSendForm] = useState(false);
  const [caption, setCaption] = useState('');

  const activeStory = data.relanceStories.find((s) => s.id === viewingStoryId) ?? null;
  const activeSnap = data.relanceSnaps.find((s) => s.id === viewingSnapId) ?? null;

  useEffect(() => {
    if (!viewingSnapId || !activeSnap) return;
    if (snapMsLeft <= 0) {
      expireRelanceSnap(activeSnap.id);
      setViewingSnapId(null);
      return;
    }
    const timer = window.setInterval(() => {
      setSnapMsLeft((prev) => Math.max(0, prev - 100));
    }, 100);
    return () => window.clearInterval(timer);
  }, [viewingSnapId, activeSnap, snapMsLeft, expireRelanceSnap]);

  if (activeStory) {
    const frame = activeStory.frames[frameIdx] ?? activeStory.frames[0];
    const visualId = resolveIllustrationId(frame.visual) ?? 'office_workspace';
    return (
      <div className="h-full flex flex-col bg-black text-white">
        <div className="p-2.5 bg-[#191425] space-y-2">
          <div className="flex gap-1">
            {activeStory.frames.map((fr, i) => (
              <div key={fr.id} className="h-1 flex-1 bg-white/20 rounded-full overflow-hidden">
                <div className={`h-full ${i <= frameIdx ? 'w-full bg-[#E879F9]' : 'w-0'}`} />
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold truncate">{activeStory.senderName}</span>
            <button
              type="button"
              onClick={() => setViewingStoryId(null)}
              aria-label="Close"
              className="p-1 text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="flex-1 relative">
          <SimulatedIllustration id={visualId} alt={frame.overlayCaption} />
          <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/95 to-transparent">
            <p className="text-xs leading-snug">{frame.overlayCaption}</p>
          </div>
        </div>
        <div className="p-2.5 bg-[#14101C] flex justify-end">
          <button
            type="button"
            onClick={() => {
              if (frameIdx < activeStory.frames.length - 1) {
                setFrameIdx((i) => i + 1);
              } else {
                setViewingStoryId(null);
              }
            }}
            className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#A855F7] text-[#140A24] text-xs font-bold cursor-pointer"
          >
            <span>
              {frameIdx < activeStory.frames.length - 1
                ? isEn
                  ? 'Next'
                  : 'Próximo'
                : isEn
                  ? 'Close'
                  : 'Fechar'}
            </span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    );
  }

  if (activeSnap) {
    const secLeft = Math.ceil(snapMsLeft / 1000);
    const visualId = resolveIllustrationId(activeSnap.visual) ?? 'tech_gadget';
    const replied = eco.relanceRepliedSnaps[activeSnap.id];
    return (
      <div className="h-full flex flex-col bg-[#14101C] text-white">
        <div className="p-2.5 bg-[#191425] flex items-center justify-between">
          <span className="text-xs font-semibold">{activeSnap.senderName}</span>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#EC4899]/25 text-[11px] font-mono tabular-nums text-[#F9A8D4]">
              <Timer className="w-3 h-3" aria-hidden="true" />
              <span>{secLeft}s</span>
            </span>
            <button
              type="button"
              onClick={() => {
                expireRelanceSnap(activeSnap.id);
                setViewingSnapId(null);
              }}
              aria-label="Close"
              className="p-1 text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="flex-1 relative bg-black">
          <SimulatedIllustration id={visualId} alt={activeSnap.caption} />
          <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/95 to-transparent">
            <p className="text-xs leading-snug">{activeSnap.caption}</p>
          </div>
        </div>
        <div className="p-2.5 bg-[#191425] space-y-2">
          {replied ? (
            <p className="text-[11px] text-[#4FA373] inline-flex items-center gap-1">
              <Check className="w-3 h-3" />
              <span>{replied}</span>
            </p>
          ) : (
            <div className="flex flex-wrap gap-1">
              {activeSnap.quickReplies.map((qr) => (
                <button
                  key={qr}
                  type="button"
                  onClick={() => replyRelanceSnap(activeSnap.id, qr)}
                  className="px-2 py-1 rounded-full bg-[#221A33] border border-[#3B2F54] text-[10.5px] cursor-pointer"
                >
                  {qr}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-[#14101C] text-[#F5F3FF]">
      <header className="shrink-0 px-3 py-2.5 border-b border-[#2F2542] bg-[#191425] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-md bg-[#A855F7] text-[#140A24] flex items-center justify-center">
            <Camera className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
          <span className="font-display text-xs font-bold text-white">Relance</span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              soundEngine.playPhoneTap();
              setShowSendForm((v) => !v);
            }}
            className="text-[10px] font-semibold px-2 py-1 rounded-full bg-[#A855F7] text-[#140A24] cursor-pointer"
          >
            {showSendForm ? (isEn ? 'Inbox' : 'Caixa') : isEn ? '+ Snap' : '+ Snap'}
          </button>
          <button
            type="button"
            onClick={() => {
              openWindow('relance');
              setPhoneOpen(false);
            }}
            className="text-[10px] font-mono px-2 py-1 rounded-md bg-[#221A33] border border-[#2F2542] text-[#C4B5FD] cursor-pointer"
          >
            PC
          </button>
        </div>
      </header>

      <div className="shrink-0 px-3 py-2.5 border-b border-[#2F2542] flex gap-2.5 overflow-x-auto">
        {data.relanceStories.map((st) => {
          const viewed = eco.relanceViewedStoryIds.includes(st.id);
          return (
            <button
              key={st.id}
              type="button"
              onClick={() => {
                soundEngine.playSnapShutter();
                setViewingStoryId(st.id);
                setFrameIdx(0);
                markRelanceStoryViewed(st.id);
              }}
              className="flex flex-col items-center gap-1 shrink-0 cursor-pointer"
            >
              <span
                className={`p-0.5 rounded-full ${
                  viewed ? 'bg-[#3B2F54]' : 'bg-gradient-to-tr from-[#A855F7] to-[#EC4899]'
                }`}
              >
                <PixelPortrait
                  characterId={st.characterId ?? st.senderHandle}
                  name={st.senderName}
                  size={34}
                  rounded="full"
                />
              </span>
              <span className="text-[9.5px] text-[#E9D5FF] truncate max-w-[54px]">
                {st.senderName.split(' ')[0]}
              </span>
            </button>
          );
        })}
      </div>

      {showSendForm ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!caption.trim()) return;
            sendRelanceSnap({
              recipientName: 'Natan Rocha',
              recipientHandle: '@natan.suporte',
              caption,
              visual: 'office_workspace',
            });
            setCaption('');
            setShowSendForm(false);
          }}
          className="p-3 space-y-3"
        >
          <p className="text-xs font-semibold text-white">
            {isEn ? 'Quick Snap to @natan.suporte' : 'Snap rápido para @natan.suporte'}
          </p>
          <div className="aspect-video rounded-xl overflow-hidden border border-[#2F2542]">
            <SimulatedIllustration id="office_workspace" alt="Desk snap" />
          </div>
          <input
            type="text"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder={isEn ? 'Snap caption...' : 'Legenda do snap...'}
            className="w-full bg-[#191425] border border-[#2F2542] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[#A855F7]"
          />
          <button
            type="submit"
            disabled={!caption.trim()}
            className="w-full py-2 rounded-xl bg-[#A855F7] disabled:opacity-40 text-[#140A24] text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{isEn ? 'Send' : 'Enviar'}</span>
          </button>
        </form>
      ) : (
        <div className="flex-1 overflow-y-auto divide-y divide-[#2F2542]/70 p-2 space-y-1">
          {data.relanceSnaps.map((snap) => {
            const isExpired =
              snap.id === 'snap-expired-01' || eco.relanceExpiredSnapIds.includes(snap.id);
            return (
              <button
                key={snap.id}
                type="button"
                onClick={() => {
                  if (isExpired) return;
                  openRelanceSnap(snap.id);
                  setViewingSnapId(snap.id);
                  setSnapMsLeft(snap.durationSec * 1000);
                }}
                className={`w-full text-left p-2.5 rounded-xl flex items-center gap-2.5 ${
                  isExpired ? 'opacity-65 cursor-default' : 'hover:bg-[#221A33] cursor-pointer'
                }`}
              >
                <PixelPortrait
                  characterId={snap.characterId ?? snap.senderHandle}
                  name={snap.senderName}
                  size={30}
                  rounded="full"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-white truncate">{snap.senderName}</span>
                    <span className="text-[10px] font-mono text-[#9F95B8]">
                      {snap.sentAgoLabel}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span
                      className={`w-2 h-2 rounded-xs ${
                        isExpired ? 'border border-[#A855F7]/60' : 'bg-[#EC4899]'
                      }`}
                    />
                    <span className="text-[10.5px] text-[#C4B5FD] truncate">
                      {isExpired
                        ? isEn
                          ? 'Opened · Expired'
                          : 'Aberto · Expirado'
                        : snap.previewLabel}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
