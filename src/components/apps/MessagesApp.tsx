import {
  ArrowLeft,
  CheckCheck,
  Clock,
  ExternalLink,
  FileText,
  Forward,
  Info,
  MessageSquare,
  Mic,
  Paperclip,
  Pause,
  Play,
  Reply,
  Search,
  Send,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { deriveCharacterMood } from '../../art/pixelPortraits';
import { soundEngine } from '../../audio/soundEngine';
import {
  getLocalizedPersonalChats,
  getLocalizedWorldWebPages,
  useTranslation,
} from '../../i18n';
import { useGameStore } from '../../store/useGameStore';
import type { CaseDefinition } from '../../types/game';
import { InspectableTrigger } from '../ui/InspectableTrigger';
import { PixelPortrait } from '../ui/PixelPortrait';
import { resolveIllustrationId, SimulatedIllustration } from '../ui/SimulatedIllustration';

interface MessagesAppProps {
  caseDef?: CaseDefinition;
}

const VOICE_WAVEFORM = [28, 52, 74, 42, 88, 60, 35, 78, 92, 54, 40, 68, 84, 48, 62, 30];

const GROUP_SENDER_TONES = [
  'text-emerald-800',
  'text-sky-800',
  'text-rose-800',
  'text-indigo-800',
];

function senderToneClass(sender: string): string {
  let hash = 0;
  for (let i = 0; i < sender.length; i++) {
    hash = (hash * 31 + sender.charCodeAt(i)) >>> 0;
  }
  return GROUP_SENDER_TONES[hash % GROUP_SENDER_TONES.length];
}

function formatDurationSec(totalSec: number): string {
  const s = Math.max(0, Math.floor(totalSec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, '0')}`;
}

export function MessagesApp({ caseDef }: MessagesAppProps) {
  const { lang, t } = useTranslation();
  const screen = useGameStore((s) => s.screen);
  const activeInvestigation = useGameStore((s) => s.activeInvestigation);
  const freeRoamDesktop = useGameStore((s) => s.freeRoamDesktop);
  const playerProfile = useGameStore((s) => s.playerProfile);
  const triggeredEventIds = useGameStore((s) => s.worldState.triggeredEventIds);
  const setActiveChat = useGameStore((s) => s.setActiveChat);
  const navigateBrowser = useGameStore((s) => s.navigateBrowser);
  const sendPhoneChatReply = useGameStore((s) => s.sendPhoneChatReply);

  const [filterText, setFilterText] = useState('');
  const [inChatSearchOpen, setInChatSearchOpen] = useState(false);
  const [inChatQuery, setInChatQuery] = useState('');
  const [showContactInfo, setShowContactInfo] = useState(false);
  const [mobileShowList, setMobileShowList] = useState(false);
  const [playingVoiceId, setPlayingVoiceId] = useState<string | null>(null);
  const [voiceElapsedSec, setVoiceElapsedSec] = useState(0);
  const [openTranscriptIds, setOpenTranscriptIds] = useState<string[]>([]);

  const isFreeRoam = screen === 'FREE_ROAM' || !caseDef;

  const allThreads = isFreeRoam
    ? getLocalizedPersonalChats(lang, playerProfile.displayName, playerProfile.handle).filter(
        (th) =>
          !th.unlockConditionEventId ||
          triggeredEventIds.includes(th.unlockConditionEventId)
      )
    : caseDef?.messagesData ?? [];

  const q = filterText.trim().toLowerCase();
  const threads = q
    ? allThreads.filter(
        (th) =>
          th.contactName.toLowerCase().includes(q) ||
          th.contactSubtitle.toLowerCase().includes(q) ||
          th.messages.some(
            (m) =>
              m.text.toLowerCase().includes(q) ||
              (m.voiceTranscript?.toLowerCase().includes(q) ?? false)
          )
      )
    : allThreads;

  const currentChatId = isFreeRoam
    ? freeRoamDesktop.activeChatId
    : activeInvestigation?.activeChatId;

  const activeChat = threads.find((th) => th.id === currentChatId) ?? threads[0] ?? allThreads[0];

  useEffect(() => {
    setPlayingVoiceId(null);
    setVoiceElapsedSec(0);
  }, [activeChat?.id]);

  useEffect(() => {
    if (!playingVoiceId || !activeChat) return;
    const msg = activeChat.messages.find((m) => m.id === playingVoiceId);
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
  }, [playingVoiceId, activeChat]);

  const toggleVoicePlayback = (msgId: string, durationSec: number) => {
    if (playingVoiceId === msgId) {
      setPlayingVoiceId(null);
      return;
    }
    soundEngine.playVoiceNote(Math.min(10, Math.max(1, durationSec % 7)));
    setVoiceElapsedSec(0);
    setPlayingVoiceId(msgId);
  };

  const toggleTranscript = (msgId: string) => {
    soundEngine.playClick();
    setOpenTranscriptIds((prev) =>
      prev.includes(msgId) ? prev.filter((id) => id !== msgId) : [...prev, msgId]
    );
  };

  const availableUrls = isFreeRoam
    ? getLocalizedWorldWebPages(lang).map((p) => p.url)
    : caseDef?.browserData?.pages.map((p) => p.url) ?? [];

  if (!activeChat) {
    return (
      <div className="h-full flex items-center justify-center bg-slate-100 text-slate-500 text-sm">
        {t.apps.messages.noThreads}
      </div>
    );
  }

  const chatQuery = inChatQuery.trim().toLowerCase();
  const visibleMessages = chatQuery
    ? activeChat.messages.filter(
        (m) =>
          m.text.toLowerCase().includes(chatQuery) ||
          m.sender.toLowerCase().includes(chatQuery) ||
          (m.attachmentLabel?.toLowerCase().includes(chatQuery) ?? false) ||
          (m.voiceTranscript?.toLowerCase().includes(chatQuery) ?? false)
      )
    : activeChat.messages;

  const sharedLinks = activeChat.messages.filter((m) => m.linkUrl);
  const attachmentCount = activeChat.messages.filter(
    (m) => m.attachmentLabel || m.imageVisual || m.voiceDurationSec
  ).length;

  return (
    <div className="h-full flex flex-col sm:flex-row bg-[#EFEAE2] text-slate-900 overflow-hidden font-product">
      {/* Left contact sidebar */}
      <aside
        className={`${
          mobileShowList ? 'flex flex-1 sm:flex-none' : 'hidden sm:flex'
        } w-full sm:w-64 shrink-0 bg-white sm:border-r border-slate-200 flex-col min-h-0`}
      >
        <div className="px-4 py-3 bg-[#0D4A2E] text-white flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="font-semibold text-sm truncate">{t.appShortNames.messages}</span>
          </div>
          <span className="text-[11px] text-emerald-100/80 font-mono tabular-nums whitespace-nowrap">
            {allThreads.length}{' '}
            {allThreads.length === 1
              ? lang === 'en'
                ? 'chat'
                : 'conversa'
              : lang === 'en'
                ? 'chats'
                : 'conversas'}
          </span>
        </div>

        <div className="p-2 border-b border-slate-200 bg-[#F7F8FA]">
          <div className="relative">
            <Search
              className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              placeholder={t.apps.messages.searchPlaceholder}
              className="w-full bg-white border border-slate-200 rounded-lg pl-8 pr-2.5 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-emerald-700"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-slate-100 p-1.5 space-y-1">
          {threads.length === 0 ? (
            <p className="p-4 text-xs text-slate-500 text-center">{t.apps.messages.noThreads}</p>
          ) : (
            threads.map((thread) => {
              const isSelected = thread.id === activeChat.id;
              const lastMsg = thread.messages[thread.messages.length - 1];
              const previewText = lastMsg
                ? lastMsg.voiceDurationSec && !lastMsg.text
                  ? lang === 'en'
                    ? `Voice note (${formatDurationSec(lastMsg.voiceDurationSec)})`
                    : `Áudio (${formatDurationSec(lastMsg.voiceDurationSec)})`
                  : lastMsg.text
                : thread.contactSubtitle;
              return (
                <button
                  key={thread.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveChat(thread.id);
                    setInChatQuery('');
                    setMobileShowList(false);
                  }}
                  className={`w-full text-left px-3 py-2.5 rounded-lg flex items-start gap-3 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#E6F4EC] text-slate-900 ring-1 ring-emerald-700/20'
                      : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="relative shrink-0">
                    <PixelPortrait
                      characterId={thread.characterId ?? thread.id}
                      name={thread.contactName}
                      imageUrl={thread.avatarImage}
                      expression={deriveCharacterMood({
                        characterId: thread.characterId ?? thread.id,
                        contactName: thread.contactName,
                        caseDef,
                        investigation: activeInvestigation,
                        isFreeRoam,
                      })}
                      size={40}
                      rounded="full"
                      className="border-slate-200"
                    />
                    {thread.isGroup && (
                      <span
                        title={lang === 'en' ? 'Group chat' : 'Grupo'}
                        className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-emerald-700 text-white flex items-center justify-center border border-white"
                      >
                        <Users className="w-2.5 h-2.5" aria-hidden="true" />
                      </span>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-slate-900 truncate">
                        {thread.contactName}
                      </span>
                      <span className="text-[11px] text-slate-400 font-mono tabular-nums shrink-0">
                        {lastMsg?.timestamp ?? ''}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 truncate mt-0.5">{previewText}</p>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </aside>

      {/* Active chat stream */}
      <div
        className={`${
          mobileShowList ? 'hidden sm:flex' : 'flex'
        } flex-1 flex-col min-w-0 min-h-0 relative`}
      >
        <header className="px-3.5 sm:px-5 py-3 bg-[#F0F2F5] border-b border-slate-200 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileShowList(true)}
              aria-label={t.appShortNames.messages}
              className="sm:hidden p-1.5 -ml-1 rounded-sm text-slate-600 hover:bg-slate-200/70 cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <PixelPortrait
              characterId={activeChat.characterId ?? activeChat.id}
              name={activeChat.contactName}
              imageUrl={activeChat.avatarImage}
              expression={deriveCharacterMood({
                characterId: activeChat.characterId ?? activeChat.id,
                contactName: activeChat.contactName,
                caseDef,
                investigation: activeInvestigation,
                isFreeRoam,
              })}
              size={38}
              rounded="full"
              className="border-slate-300"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 min-w-0">
                <h3 className="text-sm font-semibold text-slate-900 truncate">
                  {activeChat.contactName}
                </h3>
                {activeChat.isGroup && (
                  <span className="inline-flex items-center gap-0.5 text-[10px] font-mono text-emerald-800 shrink-0">
                    <Users className="w-3 h-3" aria-hidden="true" />
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 truncate">{activeChat.contactSubtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <span className="hidden lg:inline-flex items-center gap-1 text-[11px] text-slate-500 mr-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
              <span>
                {isFreeRoam
                  ? playerProfile.handle
                  : lang === 'en'
                    ? 'Case thread'
                    : 'Conversa do caso'}
              </span>
            </span>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setInChatSearchOpen((v) => {
                  if (v) setInChatQuery('');
                  return !v;
                });
              }}
              aria-label={lang === 'en' ? 'Search in chat' : 'Buscar na conversa'}
              title={lang === 'en' ? 'Search in chat' : 'Buscar na conversa'}
              className={`p-1.5 rounded-md cursor-pointer transition-colors ${
                inChatSearchOpen
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'text-slate-600 hover:bg-slate-200/70'
              }`}
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setShowContactInfo((v) => !v);
              }}
              aria-label={lang === 'en' ? 'Contact details' : 'Detalhes do contato'}
              title={lang === 'en' ? 'Contact details' : 'Detalhes do contato'}
              className={`p-1.5 rounded-md cursor-pointer transition-colors ${
                showContactInfo
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'text-slate-600 hover:bg-slate-200/70'
              }`}
            >
              <Info className="w-4 h-4" />
            </button>
          </div>
        </header>

        {inChatSearchOpen && (
          <div className="px-4 py-2 bg-[#F8F9FA] border-b border-slate-200 flex items-center gap-2 shrink-0">
            <Search className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
            <input
              type="text"
              value={inChatQuery}
              onChange={(e) => setInChatQuery(e.target.value)}
              placeholder={
                lang === 'en'
                  ? 'Search messages in this thread...'
                  : 'Buscar mensagens nesta conversa...'
              }
              className="flex-1 bg-transparent text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />
            {inChatQuery && (
              <span className="text-[10.5px] font-mono tabular-nums text-slate-500">
                {visibleMessages.length}
              </span>
            )}
            <button
              type="button"
              onClick={() => {
                setInChatQuery('');
                setInChatSearchOpen(false);
              }}
              aria-label={t.common.close}
              className="p-1 rounded text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        <div className="flex-1 min-h-0 flex overflow-hidden">
          <div
            className="flex-1 overflow-y-auto p-5 space-y-2.5"
            style={{
              backgroundColor: '#EAE4DA',
              backgroundImage: 'radial-gradient(rgba(30, 41, 59, 0.065) 1px, transparent 0)',
              backgroundSize: '18px 18px',
            }}
          >
            {visibleMessages.map((msg, idx) => {
              const prev = visibleMessages[idx - 1];
              const showSender = !prev || prev.sender !== msg.sender || Boolean(msg.evidenceId);
              const isPlayingThis = playingVoiceId === msg.id;
              const transcriptOpen = openTranscriptIds.includes(msg.id);
              const voiceDuration = msg.voiceDurationSec ?? 0;
              const voiceProgressRatio =
                isPlayingThis && voiceDuration > 0 ? voiceElapsedSec / voiceDuration : 0;

              const linkElement = msg.linkUrl ? (
                <div className="pt-1.5">
                  {availableUrls.includes(msg.linkUrl) ? (
                    <button
                      type="button"
                      onClick={() => navigateBrowser(msg.linkUrl!)}
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-700 hover:text-emerald-900 underline underline-offset-2 cursor-pointer text-left break-all"
                    >
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>
                        {t.apps.messages.openLink}: {msg.linkText ?? msg.linkUrl}
                      </span>
                    </button>
                  ) : (
                    <span className="text-xs font-mono text-slate-600 break-all">
                      {msg.linkText ?? msg.linkUrl}
                    </span>
                  )}
                </div>
              ) : null;

              const bubbleBody = (
                <div className="space-y-1.5">
                  {showSender && (
                    <div className="flex items-center gap-2">
                      {activeChat.isGroup && !msg.isPlayer && (
                        <PixelPortrait
                          characterId={msg.senderCharacterId ?? msg.sender}
                          name={msg.sender}
                          size={18}
                          rounded="full"
                          className="border-slate-300 shrink-0"
                        />
                      )}
                      <span
                        className={`text-xs font-semibold ${
                          msg.isPlayer
                            ? 'text-slate-700'
                            : activeChat.isGroup
                              ? senderToneClass(msg.sender)
                              : 'text-emerald-800'
                        }`}
                      >
                        {msg.sender}
                      </span>
                    </div>
                  )}

                  {msg.forwarded && (
                    <div className="inline-flex items-center gap-1 text-[11px] italic text-slate-500">
                      <Forward className="w-3 h-3" aria-hidden="true" />
                      <span>{t.apps.messages.forwardedTag}</span>
                    </div>
                  )}

                  {msg.replyToSender && msg.replyToText && (
                    <div className="rounded-lg bg-black/[0.045] border border-black/[0.08] px-2.5 py-1.5 text-xs space-y-0.5">
                      <p className="inline-flex items-center gap-1 font-semibold text-emerald-800 text-[11px]">
                        <Reply className="w-3 h-3" aria-hidden="true" />
                        <span>{msg.replyToSender}</span>
                      </p>
                      <p className="text-slate-600 line-clamp-2">{msg.replyToText}</p>
                    </div>
                  )}

                  {msg.imageVisual && (
                    <div className="rounded-lg overflow-hidden border border-slate-200 bg-slate-900">
                      <div className="aspect-video w-full max-w-xs">
                        <SimulatedIllustration
                          id={resolveIllustrationId(msg.imageVisual) ?? 'office_workspace'}
                          alt={msg.imageCaption ?? msg.sender}
                        />
                      </div>
                      {msg.imageCaption && (
                        <p className="px-2.5 py-1.5 bg-white text-[11px] text-slate-600 border-t border-slate-200">
                          {msg.imageCaption}
                        </p>
                      )}
                    </div>
                  )}

                  {msg.text && (
                    <p className="text-sm text-slate-800 leading-relaxed whitespace-pre-line">
                      {msg.text}
                    </p>
                  )}

                  {voiceDuration > 0 && (
                    <div className="mt-1 rounded-xl bg-black/[0.04] border border-black/[0.08] p-2.5 space-y-2">
                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => toggleVoicePlayback(msg.id, voiceDuration)}
                          aria-label={
                            isPlayingThis
                              ? lang === 'en'
                                ? 'Pause voice note'
                                : 'Pausar áudio'
                              : lang === 'en'
                                ? 'Play voice note'
                                : 'Ouvir áudio'
                          }
                          className="w-8 h-8 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                        >
                          {isPlayingThis ? (
                            <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                          ) : (
                            <Play className="w-3.5 h-3.5 ml-0.5 fill-current" aria-hidden="true" />
                          )}
                        </button>

                        <div className="flex-1 min-w-0 space-y-1">
                          <div className="flex items-end gap-0.5 h-5" aria-hidden="true">
                            {VOICE_WAVEFORM.map((bar, barIdx) => {
                              const barThreshold = (barIdx + 1) / VOICE_WAVEFORM.length;
                              const activeBar = isPlayingThis && barThreshold <= voiceProgressRatio + 0.08;
                              return (
                                <span
                                  key={barIdx}
                                  style={{ height: `${bar}%` }}
                                  className={`flex-1 rounded-xs transition-colors ${
                                    activeBar ? 'bg-emerald-700' : 'bg-slate-400/70'
                                  }`}
                                />
                              );
                            })}
                          </div>
                          <div className="flex items-center justify-between text-[10px] font-mono tabular-nums text-slate-500">
                            <span className="inline-flex items-center gap-1">
                              <Mic className="w-2.5 h-2.5 text-emerald-700" aria-hidden="true" />
                              <span>
                                {isPlayingThis
                                  ? formatDurationSec(voiceElapsedSec)
                                  : formatDurationSec(voiceDuration)}
                              </span>
                            </span>
                            {msg.voiceTranscript && (
                              <button
                                type="button"
                                onClick={() => toggleTranscript(msg.id)}
                                className="inline-flex items-center gap-1 text-emerald-800 hover:underline cursor-pointer font-sans font-medium"
                              >
                                <FileText className="w-2.5 h-2.5" aria-hidden="true" />
                                <span>
                                  {transcriptOpen
                                    ? lang === 'en'
                                      ? 'Hide transcript'
                                      : 'Ocultar transcrição'
                                    : lang === 'en'
                                      ? 'Transcript'
                                      : 'Transcrição'}
                                </span>
                              </button>
                            )}
                          </div>
                        </div>
                      </div>

                      {transcriptOpen && msg.voiceTranscript && (
                        <p className="text-xs text-slate-700 leading-relaxed pt-1.5 border-t border-black/[0.08]">
                          “{msg.voiceTranscript}”
                        </p>
                      )}
                    </div>
                  )}

                  {msg.attachmentLabel && (
                    <div className="mt-1.5 px-2.5 py-2 rounded-lg bg-black/[0.04] border border-black/[0.08] flex items-center gap-2 text-xs font-mono text-slate-700">
                      <Paperclip className="w-3.5 h-3.5 text-slate-500 shrink-0" aria-hidden="true" />
                      <span className="truncate">{msg.attachmentLabel}</span>
                    </div>
                  )}

                  {!msg.evidenceId && linkElement}

                  <div className="flex items-center justify-end gap-1 text-[10px] font-mono tabular-nums text-slate-400 pt-0.5">
                    <span>{msg.timestamp}</span>
                    {msg.isPlayer && (
                      <CheckCheck className="w-3.5 h-3.5 text-sky-600" aria-hidden="true" />
                    )}
                  </div>
                </div>
              );

              return (
                <div
                  key={msg.id}
                  className={`max-w-xl ${msg.isPlayer ? 'ml-auto' : ''}`}
                >
                  {msg.evidenceId ? (
                    <div className="bg-white rounded-xl shadow-xs border border-slate-200/80 overflow-hidden">
                      <InspectableTrigger
                        evidenceId={msg.evidenceId}
                        label={t.apps.messages.inspectEvidence}
                        variant="light"
                        className="p-3.5"
                      >
                        {bubbleBody}
                      </InspectableTrigger>
                      {linkElement && (
                        <div className="px-3.5 pb-3 pt-1.5 border-t border-slate-100 bg-slate-50/75">
                          {linkElement}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div
                      className={`px-3.5 py-2.5 border shadow-2xs ${
                        msg.isPlayer
                          ? 'rounded-xl rounded-tr-xs bg-[#D9FDD3] border-emerald-300/70'
                          : 'rounded-xl rounded-tl-xs bg-white border-slate-200'
                      }`}
                    >
                      {bubbleBody}
                    </div>
                  )}
                </div>
              );
            })}

            {!isFreeRoam &&
              !chatQuery &&
              (activeChat.replyChoices ?? [])
                .filter((opt) =>
                  (activeInvestigation?.phoneReplyHistory?.[activeChat.id] ?? []).includes(opt.id)
                )
                .map((opt) => {
                  const isPending = opt.deliveryStatus === 'offline_pending';
                  return (
                    <div key={opt.id} className="space-y-2.5">
                      <div className="max-w-xl ml-auto">
                        <div className="rounded-xl rounded-tr-xs px-3.5 py-2.5 border bg-[#D9FDD3] border-emerald-300/70 space-y-1">
                          <p className="text-sm text-slate-800 leading-relaxed whitespace-pre-line">
                            {opt.playerMessage ?? opt.label}
                          </p>
                          <div className="flex items-center justify-end gap-1 text-[10px] font-mono tabular-nums text-slate-500 pt-0.5">
                            <span>{lang === 'en' ? 'Now' : 'Agora'}</span>
                            {isPending ? (
                              <Clock className="w-3.5 h-3.5 text-amber-600" aria-hidden="true" />
                            ) : (
                              <CheckCheck className="w-3.5 h-3.5 text-sky-600" aria-hidden="true" />
                            )}
                          </div>
                          {isPending && (
                            <p className="text-[11px] font-mono text-amber-700 text-right">
                              {t.phone.messages.pendingDelivery}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="max-w-xl">
                        {opt.evidenceId ? (
                          <InspectableTrigger
                            evidenceId={opt.evidenceId}
                            label={t.apps.messages.inspectEvidence}
                            variant="light"
                            className="bg-white p-3.5 border border-slate-200 rounded-xl"
                          >
                            <div className="space-y-1">
                              <span className="text-xs font-semibold text-emerald-800">
                                {opt.responseSender ?? activeChat.contactName}
                              </span>
                              <p className="text-sm text-slate-800 leading-relaxed whitespace-pre-line">
                                {opt.responseText}
                              </p>
                            </div>
                          </InspectableTrigger>
                        ) : (
                          <div className="rounded-xl rounded-tl-xs px-3.5 py-2.5 border bg-white border-slate-200 space-y-1">
                            <span className="text-xs font-semibold text-emerald-800">
                              {opt.responseSender ?? activeChat.contactName}
                            </span>
                            <p className="text-sm text-slate-800 leading-relaxed whitespace-pre-line">
                              {opt.responseText}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
          </div>

          {showContactInfo && (
            <aside className="w-64 shrink-0 bg-white border-l border-slate-200 p-4 overflow-y-auto space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-800">
                  {activeChat.isGroup
                    ? lang === 'en'
                      ? 'Group Info'
                      : 'Dados do Grupo'
                    : lang === 'en'
                      ? 'Contact Info'
                      : 'Dados do Contato'}
                </span>
                <button
                  type="button"
                  onClick={() => setShowContactInfo(false)}
                  aria-label={t.common.close}
                  className="p-1 rounded text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="text-center space-y-2 pb-3 border-b border-slate-200">
                <div className="flex justify-center">
                  <PixelPortrait
                    characterId={activeChat.characterId ?? activeChat.id}
                    name={activeChat.contactName}
                    imageUrl={activeChat.avatarImage}
                    size={56}
                    rounded="full"
                    className="border-slate-300"
                  />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">{activeChat.contactName}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{activeChat.contactSubtitle}</p>
                  {activeChat.characterId && !activeChat.isGroup && (
                    <p className="text-[11px] font-mono text-emerald-700 mt-1">
                      @{activeChat.characterId.replace(/[^a-z0-9._-]/gi, '')}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>{lang === 'en' ? 'Messages' : 'Mensagens'}</span>
                  <span className="font-mono tabular-nums text-slate-900">
                    {activeChat.messages.length}
                  </span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>{lang === 'en' ? 'Media & notes' : 'Mídias & anexos'}</span>
                  <span className="font-mono tabular-nums text-slate-900">{attachmentCount}</span>
                </div>
              </div>

              {sharedLinks.length > 0 && (
                <div className="pt-2 border-t border-slate-200 space-y-2">
                  <p className="text-[11px] font-semibold text-slate-700">
                    {lang === 'en' ? 'Shared links' : 'Links compartilhados'}
                  </p>
                  <div className="space-y-1.5">
                    {sharedLinks.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        disabled={!availableUrls.includes(m.linkUrl!)}
                        onClick={() => m.linkUrl && navigateBrowser(m.linkUrl)}
                        className="w-full text-left p-2 rounded-md bg-slate-50 border border-slate-200 hover:border-emerald-500 disabled:opacity-60 text-[11px] font-mono text-emerald-800 truncate cursor-pointer disabled:cursor-default"
                      >
                        {m.linkUrl}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          )}
        </div>

        {!isFreeRoam &&
          (activeChat.replyChoices ?? []).some(
            (opt) => !(activeInvestigation?.phoneReplyHistory?.[activeChat.id] ?? []).includes(opt.id)
          ) && (
            <div className="shrink-0 px-5 py-3 bg-[#F0F2F5] border-t border-slate-200 space-y-1.5">
              <p className="text-[11px] font-mono text-slate-500">
                {t.phone.messages.replyPromptTitle}
              </p>
              <div className="flex flex-wrap gap-2">
                {(activeChat.replyChoices ?? [])
                  .filter(
                    (opt) =>
                      !(activeInvestigation?.phoneReplyHistory?.[activeChat.id] ?? []).includes(opt.id)
                  )
                  .map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => sendPhoneChatReply(activeChat.id, opt.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-emerald-50 border border-slate-300 hover:border-emerald-500 text-xs font-medium text-slate-800 cursor-pointer transition-colors"
                    >
                      <Send className="w-3 h-3 text-emerald-700" aria-hidden="true" />
                      <span>{opt.label}</span>
                    </button>
                  ))}
              </div>
            </div>
          )}
      </div>
    </div>
  );
}
