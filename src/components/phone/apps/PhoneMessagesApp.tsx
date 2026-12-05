import {
  Check,
  CheckCheck,
  ChevronLeft,
  Clock,
  ExternalLink,
  FileText,
  Forward,
  Mic,
  Paperclip,
  Pause,
  Play,
  Reply,
  Search,
  Send,
  Users,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { deriveCharacterMood } from '../../../art/pixelPortraits';
import { soundEngine } from '../../../audio/soundEngine';
import { getLocalizedPersonalChats, localizeCase, useTranslation } from '../../../i18n';
import { useGameStore } from '../../../store/useGameStore';
import type { CaseDefinition } from '../../../types/game';
import { PixelPortrait } from '../../ui/PixelPortrait';
import { resolveIllustrationId, SimulatedIllustration } from '../../ui/SimulatedIllustration';

interface PhoneMessagesAppProps {
  caseDef?: CaseDefinition | null;
}

const MOBILE_WAVEFORM = [30, 58, 82, 46, 92, 62, 38, 76, 86, 50, 42, 70];

function formatDurationSec(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export function PhoneMessagesApp({ caseDef }: PhoneMessagesAppProps) {
  const { lang, t } = useTranslation();
  const playerProfile = useGameStore((s) => s.playerProfile);
  const triggeredEventIds = useGameStore((s) => s.worldState.triggeredEventIds);
  const phoneState = useGameStore((s) => s.phoneState);
  const activeInvestigation = useGameStore((s) => s.activeInvestigation);
  const openPhoneChat = useGameStore((s) => s.openPhoneChat);
  const navigatePhoneBrowser = useGameStore((s) => s.navigatePhoneBrowser);
  const navigateBrowser = useGameStore((s) => s.navigateBrowser);
  const openWindow = useGameStore((s) => s.openWindow);
  const setActiveChat = useGameStore((s) => s.setActiveChat);
  const setPhoneOpen = useGameStore((s) => s.setPhoneOpen);
  const inspectEvidence = useGameStore((s) => s.inspectEvidence);
  const sendPhoneChatReply = useGameStore((s) => s.sendPhoneChatReply);

  const [query, setQuery] = useState('');
  const [playingVoiceId, setPlayingVoiceId] = useState<string | null>(null);
  const [voiceElapsedSec, setVoiceElapsedSec] = useState(0);
  const [openTranscriptIds, setOpenTranscriptIds] = useState<string[]>([]);

  const isCaseMode = Boolean(caseDef && activeInvestigation);
  const threads = caseDef
    ? localizeCase(caseDef, lang, playerProfile.displayName).messagesData ?? []
    : getLocalizedPersonalChats(lang, playerProfile.displayName, playerProfile.handle).filter(
        (th) =>
          !th.unlockConditionEventId ||
          triggeredEventIds.includes(th.unlockConditionEventId)
      );

  const normalizedQuery = query.trim().toLowerCase();
  const filteredThreads = normalizedQuery
    ? threads.filter(
        (th) =>
          th.contactName.toLowerCase().includes(normalizedQuery) ||
          th.contactSubtitle.toLowerCase().includes(normalizedQuery) ||
          th.messages.some(
            (m) =>
              m.text.toLowerCase().includes(normalizedQuery) ||
              (m.voiceTranscript?.toLowerCase().includes(normalizedQuery) ?? false)
          )
      )
    : threads;

  const activeThread = phoneState.activeChatId
    ? threads.find((th) => th.id === phoneState.activeChatId) ?? null
    : null;

  useEffect(() => {
    setPlayingVoiceId(null);
    setVoiceElapsedSec(0);
  }, [activeThread?.id]);

  useEffect(() => {
    if (!playingVoiceId || !activeThread) return;
    const msg = activeThread.messages.find((m) => m.id === playingVoiceId);
    const total = msg?.voiceDurationSec ?? 12;
    const timer = window.setInterval(() => {
      setVoiceElapsedSec((prev) => {
        if (prev + 1 >= total) {
          setPlayingVoiceId(null);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [playingVoiceId, activeThread]);

  const discoveredIds = activeInvestigation?.discoveredEvidenceIds ?? [];
  const sentOptionIds = activeThread
    ? activeInvestigation?.phoneReplyHistory?.[activeThread.id] ?? []
    : [];

  if (activeThread) {
    const replyChoices = activeThread.replyChoices ?? [];
    const sentReplies = replyChoices.filter((opt) => sentOptionIds.includes(opt.id));
    const availableReplies = replyChoices.filter((opt) => !sentOptionIds.includes(opt.id));

    return (
      <div className="h-full flex flex-col bg-[#111214]">
        <div className="shrink-0 px-3 py-2.5 border-b border-[#383D42] bg-[#191B1E] flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => openPhoneChat(null)}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#B4B7BA] hover:text-[#F2F2F0] cursor-pointer shrink-0"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            <span>{t.phone.backBtn}</span>
          </button>

          <div className="flex items-center gap-2 min-w-0">
            <PixelPortrait
              characterId={activeThread.characterId ?? activeThread.id}
              name={activeThread.contactName}
              imageUrl={activeThread.avatarImage}
              expression={deriveCharacterMood({
                characterId: activeThread.characterId ?? activeThread.id,
                contactName: activeThread.contactName,
                caseDef,
                investigation: activeInvestigation,
                isFreeRoam: !isCaseMode,
              })}
              size={26}
              rounded="full"
            />
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#F2F2F0] truncate flex items-center gap-1">
                <span className="truncate">{activeThread.contactName}</span>
                {activeThread.isGroup && (
                  <Users className="w-3 h-3 text-[#4FA373] shrink-0" aria-hidden="true" />
                )}
              </p>
              <p className="text-[10px] text-[#858A90] truncate">{activeThread.contactSubtitle}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setActiveChat(activeThread.id);
              openWindow('messages');
              setPhoneOpen(false);
            }}
            title={t.phone.messages.openOnDesktop}
            className="text-[10px] font-mono px-2 py-1 rounded-md bg-[#222529] hover:bg-[#292D32] border border-[#383D42] text-[#B4B7BA] cursor-pointer shrink-0"
          >
            PC
          </button>
        </div>

        <div
          className="flex-1 overflow-y-auto p-3 space-y-2.5"
          style={{
            backgroundImage: 'radial-gradient(rgba(180, 183, 186, 0.08) 1px, transparent 0)',
            backgroundSize: '16px 16px',
          }}
        >
          {activeThread.messages.map((msg) => {
            const evInspected = msg.evidenceId ? discoveredIds.includes(msg.evidenceId) : false;
            const isPlayingThis = playingVoiceId === msg.id;
            const transcriptOpen = openTranscriptIds.includes(msg.id);
            const voiceDuration = msg.voiceDurationSec ?? 0;
            const ratio = isPlayingThis && voiceDuration > 0 ? voiceElapsedSec / voiceDuration : 0;

            return (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.isPlayer ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] px-3 py-2 text-xs leading-relaxed border space-y-1.5 ${
                    msg.isPlayer
                      ? 'rounded-2xl rounded-tr-xs bg-[#133A2E] border-[#4FA373]/40 text-[#ECFDF5]'
                      : 'rounded-2xl rounded-tl-xs bg-[#191B1E] border-[#383D42] text-[#F2F2F0]'
                  }`}
                >
                  {msg.forwarded && (
                    <p className="inline-flex items-center gap-1 text-[10px] font-mono text-[#D97B43]">
                      <Forward className="w-3 h-3" aria-hidden="true" />
                      <span>{t.apps.messages.forwardedTag}</span>
                    </p>
                  )}
                  {!msg.isPlayer && (
                    <p className="text-[10px] font-semibold text-[#858A90]">{msg.sender}</p>
                  )}

                  {msg.replyToSender && msg.replyToText && (
                    <div className="rounded-lg bg-black/30 border border-[#383D42] px-2 py-1 text-[10.5px]">
                      <p className="inline-flex items-center gap-1 font-semibold text-[#4FA373]">
                        <Reply className="w-2.5 h-2.5" aria-hidden="true" />
                        <span>{msg.replyToSender}</span>
                      </p>
                      <p className="text-[#B4B7BA] line-clamp-2">{msg.replyToText}</p>
                    </div>
                  )}

                  {msg.imageVisual && (
                    <div className="rounded-lg overflow-hidden border border-[#383D42] bg-black">
                      <div className="aspect-video w-full">
                        <SimulatedIllustration
                          id={resolveIllustrationId(msg.imageVisual) ?? 'office_workspace'}
                          alt={msg.imageCaption ?? msg.sender}
                        />
                      </div>
                      {msg.imageCaption && (
                        <p className="px-2 py-1 text-[10px] text-[#B4B7BA] bg-[#111214]">
                          {msg.imageCaption}
                        </p>
                      )}
                    </div>
                  )}

                  {msg.text && <p className="whitespace-pre-line">{msg.text}</p>}

                  {voiceDuration > 0 && (
                    <div className="rounded-lg bg-[#111214]/80 border border-[#383D42] p-2 space-y-1.5">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            if (isPlayingThis) {
                              setPlayingVoiceId(null);
                              return;
                            }
                            soundEngine.playVoiceNote(Math.min(10, Math.max(1, voiceDuration % 7)));
                            setVoiceElapsedSec(0);
                            setPlayingVoiceId(msg.id);
                          }}
                          className="w-7 h-7 rounded-full bg-[#4FA373] text-[#09150F] flex items-center justify-center shrink-0 cursor-pointer"
                        >
                          {isPlayingThis ? (
                            <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                          ) : (
                            <Play className="w-3.5 h-3.5 ml-0.5 fill-current" aria-hidden="true" />
                          )}
                        </button>
                        <div className="flex-1 min-w-0 space-y-1">
                          <div className="flex items-end gap-0.5 h-4" aria-hidden="true">
                            {MOBILE_WAVEFORM.map((bar, idx) => (
                              <span
                                key={idx}
                                style={{ height: `${bar}%` }}
                                className={`flex-1 rounded-xs ${
                                  isPlayingThis && (idx + 1) / MOBILE_WAVEFORM.length <= ratio + 0.1
                                    ? 'bg-[#4FA373]'
                                    : 'bg-[#858A90]/60'
                                }`}
                              />
                            ))}
                          </div>
                          <div className="flex items-center justify-between text-[9.5px] font-mono tabular-nums text-[#858A90]">
                            <span className="inline-flex items-center gap-1">
                              <Mic className="w-2.5 h-2.5 text-[#4FA373]" aria-hidden="true" />
                              <span>
                                {isPlayingThis
                                  ? formatDurationSec(voiceElapsedSec)
                                  : formatDurationSec(voiceDuration)}
                              </span>
                            </span>
                            {msg.voiceTranscript && (
                              <button
                                type="button"
                                onClick={() =>
                                  setOpenTranscriptIds((prev) =>
                                    prev.includes(msg.id)
                                      ? prev.filter((id) => id !== msg.id)
                                      : [...prev, msg.id]
                                  )
                                }
                                className="inline-flex items-center gap-0.5 text-[#4FA373] hover:underline cursor-pointer font-sans"
                              >
                                <FileText className="w-2.5 h-2.5" aria-hidden="true" />
                                <span>
                                  {transcriptOpen
                                    ? lang === 'en'
                                      ? 'Hide'
                                      : 'Ocultar'
                                    : lang === 'en'
                                      ? 'Transcript'
                                      : 'Texto'}
                                </span>
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                      {transcriptOpen && msg.voiceTranscript && (
                        <p className="text-[11px] text-[#B4B7BA] pt-1 border-t border-[#383D42]">
                          “{msg.voiceTranscript}”
                        </p>
                      )}
                    </div>
                  )}

                  {msg.attachmentLabel && (
                    <div className="mt-1.5 px-2.5 py-1.5 rounded-lg bg-[#111214]/70 border border-[#383D42] flex items-center gap-1.5 text-[11px] font-mono text-[#B4B7BA]">
                      <Paperclip className="w-3 h-3 text-[#858A90] shrink-0" aria-hidden="true" />
                      <span className="truncate">{msg.attachmentLabel}</span>
                    </div>
                  )}

                  {msg.linkUrl && (
                    <div className="mt-2 pt-2 border-t border-[#383D42]/60 flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => navigatePhoneBrowser(msg.linkUrl!)}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded bg-[#6B94B8]/18 hover:bg-[#6B94B8]/28 border border-[#6B94B8]/35 text-[11px] font-mono text-[#F2F2F0] cursor-pointer"
                      >
                        <ExternalLink className="w-3 h-3 text-[#6B94B8]" aria-hidden="true" />
                        <span>{msg.linkText ?? t.phone.messages.openLinkMobile}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          navigateBrowser(msg.linkUrl!);
                          setPhoneOpen(false);
                        }}
                        className="px-2 py-1 rounded bg-[#222529] hover:bg-[#292D32] border border-[#383D42] text-[10px] text-[#B4B7BA] cursor-pointer"
                      >
                        {t.phone.messages.openOnDesktop}
                      </button>
                    </div>
                  )}

                  {isCaseMode && msg.evidenceId && (
                    <div className="mt-2 pt-2 border-t border-[#383D42]/60">
                      <button
                        type="button"
                        onClick={() => inspectEvidence(msg.evidenceId!, true)}
                        className={`inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-medium cursor-pointer transition-colors border ${
                          evInspected
                            ? 'bg-[#4FA373]/18 border-[#4FA373]/35 text-[#4FA373]'
                            : 'bg-[#292D32] hover:bg-[#383D42] border-[#4A5058] text-[#F2F2F0]'
                        }`}
                      >
                        {evInspected ? (
                          <Check className="w-3 h-3" aria-hidden="true" />
                        ) : (
                          <Search className="w-3 h-3" aria-hidden="true" />
                        )}
                        <span>
                          {evInspected
                            ? t.phone.messages.clueRecorded
                            : t.phone.messages.inspectClue}
                        </span>
                      </button>
                    </div>
                  )}

                  <div className="mt-1 flex items-center justify-end gap-1 text-[10px] font-mono text-[#858A90]">
                    <span>{msg.timestamp}</span>
                    {msg.isPlayer && (
                      <CheckCheck className="w-3 h-3 text-[#4FA373]" aria-hidden="true" />
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Sent investigative phone replies + real-time contact reactions */}
          {sentReplies.map((opt) => {
            const evInspected = opt.evidenceId ? discoveredIds.includes(opt.evidenceId) : false;
            const isPending = opt.deliveryStatus === 'offline_pending';
            return (
              <div key={opt.id} className="space-y-2.5">
                <div className="flex flex-col items-end">
                  <div className="max-w-[88%] rounded-2xl rounded-tr-xs px-3 py-2 text-xs leading-relaxed border bg-[#133A2E] border-[#4FA373]/40 text-[#ECFDF5]">
                    <p className="whitespace-pre-line">{opt.playerMessage ?? opt.label}</p>
                    <div className="mt-1 flex items-center justify-end gap-1 text-[10px] font-mono tabular-nums text-[#B4B7BA]">
                      <span>{t.common.yes === 'Yes' ? 'Now' : 'Agora'}</span>
                      {isPending ? (
                        <Clock className="w-3 h-3 text-[#D97B43]" aria-hidden="true" />
                      ) : (
                        <CheckCheck className="w-3 h-3 text-[#4FA373]" aria-hidden="true" />
                      )}
                    </div>
                    {isPending && (
                      <p className="text-[10px] font-mono text-[#D97B43] mt-0.5 text-right">
                        {t.phone.messages.pendingDelivery}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-col items-start">
                  <div
                    className={`max-w-[88%] rounded-2xl rounded-tl-xs px-3 py-2 text-xs leading-relaxed border ${
                      isPending
                        ? 'bg-[#1F1B18] border-[#D97B43]/35 text-[#F2F2F0]'
                        : 'bg-[#191B1E] border-[#383D42] text-[#F2F2F0]'
                    }`}
                  >
                    <p className="text-[10px] font-semibold text-[#858A90] mb-0.5">
                      {opt.responseSender ?? activeThread.contactName}
                    </p>
                    <p className="whitespace-pre-line">{opt.responseText}</p>
                    {opt.evidenceId && (
                      <div className="mt-2 pt-2 border-t border-[#383D42]/60">
                        <button
                          type="button"
                          onClick={() => inspectEvidence(opt.evidenceId!, true)}
                          className={`inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-medium cursor-pointer transition-colors border ${
                            evInspected
                              ? 'bg-[#4FA373]/18 border-[#4FA373]/35 text-[#4FA373]'
                              : 'bg-[#292D32] hover:bg-[#383D42] border-[#4A5058] text-[#F2F2F0]'
                          }`}
                        >
                          {evInspected ? (
                            <Check className="w-3 h-3" aria-hidden="true" />
                          ) : (
                            <Search className="w-3 h-3" aria-hidden="true" />
                          )}
                          <span>
                            {evInspected
                              ? t.phone.messages.clueRecorded
                              : t.phone.messages.inspectClue}
                          </span>
                        </button>
                      </div>
                    )}
                    {opt.responseTimestamp && (
                      <div className="mt-1 flex items-center justify-end text-[10px] font-mono text-[#858A90]">
                        <span>{opt.responseTimestamp}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Investigative Reply Options */}
        {isCaseMode && availableReplies.length > 0 && (
          <div className="shrink-0 p-2.5 border-t border-[#383D42] bg-[#191B1E] space-y-1.5">
            <p className="text-[10px] font-mono uppercase tracking-[0.1em] text-[#858A90]">
              {t.phone.messages.replyPromptTitle}
            </p>
            <div className="space-y-1.5 max-h-32 overflow-y-auto">
              {availableReplies.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => sendPhoneChatReply(activeThread.id, opt.id)}
                  className="w-full text-left px-3 py-2 rounded-lg bg-[#222529] hover:bg-[#292D32] border border-[#383D42] text-[11px] font-medium text-[#F2F2F0] flex items-center justify-between gap-2 cursor-pointer transition-colors"
                >
                  <span className="leading-snug">{opt.label}</span>
                  <Send className="w-3.5 h-3.5 text-[#E9EAEC] shrink-0" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-[#111214]">
      <div className="p-2.5 border-b border-[#383D42] bg-[#191B1E]">
        <div className="relative">
          <Search
            className="w-3.5 h-3.5 text-[#858A90] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.phone.messages.searchPlaceholder}
            className="w-full bg-[#111214] border border-[#383D42] rounded-lg pl-8 pr-2.5 py-1.5 text-xs text-[#F2F2F0] placeholder:text-[#858A90] focus:outline-none focus:border-[#E9EAEC]"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto divide-y divide-[#383D42]/60">
        {filteredThreads.length === 0 ? (
          <p className="p-6 text-center text-xs text-[#858A90]">{t.phone.messages.empty}</p>
        ) : (
          filteredThreads.map((th) => {
            const lastMsg = th.messages[th.messages.length - 1];
            const isUnread = !phoneState.readChatIds.includes(th.id);
            return (
              <button
                key={th.id}
                type="button"
                onClick={() => openPhoneChat(th.id)}
                className="w-full text-left px-3.5 py-3 hover:bg-[#191B1E]/60 transition-colors flex items-start gap-2.5 cursor-pointer"
              >
                <PixelPortrait
                  characterId={th.characterId ?? th.id}
                  name={th.contactName}
                  imageUrl={th.avatarImage}
                  expression={deriveCharacterMood({
                    characterId: th.characterId ?? th.id,
                    contactName: th.contactName,
                    caseDef,
                    investigation: activeInvestigation,
                    isFreeRoam: !isCaseMode,
                  })}
                  size={36}
                  rounded="full"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#F2F2F0] truncate flex items-center gap-1.5">
                      <span>{th.contactName}</span>
                      {isUnread && (
                        <span className="text-[9px] font-mono uppercase tracking-wider text-[#4FA373] shrink-0">
                          {t.phone.messages.unreadDot}
                        </span>
                      )}
                    </span>
                    <span className="text-[10px] font-mono tabular-nums text-[#858A90] shrink-0">
                      {lastMsg?.timestamp ?? ''}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#858A90] truncate mt-0.5">
                    {lastMsg?.text ?? th.contactSubtitle}
                  </p>
                </div>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}
