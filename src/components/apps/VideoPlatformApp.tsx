import {
  AudioLines,
  Bookmark,
  Captions,
  CaptionsOff,
  Check,
  ChevronLeft,
  Clock,
  Edit3,
  Film,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Radio,
  Search,
  Send,
  Sparkles,
  ThumbsUp,
  Trash2,
  Tv,
  Upload,
  UserPlus,
  Users,
  Volume2,
  VolumeOff,
  VolumeX,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { resolveCharacterSpec } from '../../art/pixelPortraits';
import { drawPixelVideoScene, PixelThumbnail } from '../../art/pixelScenes';
import { soundEngine } from '../../audio/soundEngine';
import {
  buildProtagonistVideoDefinition,
  getAllVideoTopics,
  getAvailableVideoTopics,
  getTelafioBannerPresets,
} from '../../data/world/protagonistContent';
import {
  calculateProtagonistMetrics,
  getSafeEcosystem,
} from '../../engine/reactiveWorldEngine';
import {
  createVideoPlaybackTracker,
  hasReachedWatchedThreshold,
  recordPlaybackTick,
  type VideoPlaybackTracker,
} from '../../engine/videoPlayback';
import { getLocalizedVideos, useTranslation } from '../../i18n';
import { useGameStore } from '../../store/useGameStore';
import type {
  CaseDefinition,
  CaseVideoItem,
  ProtagonistChannelBannerId,
  VideoDefinition,
  VideoScene,
} from '../../types/game';
import { InspectableTrigger } from '../ui/InspectableTrigger';
import { PixelPortrait } from '../ui/PixelPortrait';

function formatTime(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${String(rem).padStart(2, '0')}`;
}

function getSceneAtTime(
  video: VideoDefinition,
  currentSec: number
): { scene: VideoScene; sceneIndex: number; localProgress: number } {
  const scenes = video.scenes;
  const totalRatio = scenes.reduce((acc, s) => acc + s.durationRatio, 0) || 1;
  let elapsed = 0;
  for (let i = 0; i < scenes.length; i++) {
    const segDur = (scenes[i].durationRatio / totalRatio) * video.durationSec;
    if (currentSec <= elapsed + segDur || i === scenes.length - 1) {
      const localProgress =
        segDur > 0 ? Math.min(1, Math.max(0, (currentSec - elapsed) / segDur)) : 0;
      return { scene: scenes[i], sceneIndex: i, localProgress };
    }
    elapsed += segDur;
  }
  return { scene: scenes[0], sceneIndex: 0, localProgress: 0 };
}

interface VideoPlatformAppProps {
  caseDef?: CaseDefinition;
}

export function VideoPlatformApp({ caseDef }: VideoPlatformAppProps) {
  const screen = useGameStore((s) => s.screen);
  const freeRoamActiveVideoId = useGameStore((s) => s.freeRoamDesktop.activeVideoId);
  const selectVideo = useGameStore((s) => s.selectVideo);
  const worldState = useGameStore((s) => s.worldState);
  const playerProfile = useGameStore((s) => s.playerProfile);
  const playerAvatarDataUrl = useGameStore((s) => s.playerAvatarDataUrl);
  const reducedMotion = useGameStore((s) => s.settings.reducedMotion);
  const audioEnabled = useGameStore((s) => s.settings.audioEnabled);
  const videoAudioEnabled = useGameStore((s) => s.settings.videoAudioEnabled);
  const dialogueAudioEnabled = useGameStore((s) => s.settings.dialogueAudioEnabled);
  const globalSubtitlesEnabled = useGameStore((s) => s.settings.subtitlesEnabled ?? true);

  const markVideoWatched = useGameStore((s) => s.markVideoWatched);
  const toggleLikeVideo = useGameStore((s) => s.toggleLikeVideo);
  const toggleSaveVideo = useGameStore((s) => s.toggleSaveVideo);
  const toggleSubscribeChannel = useGameStore((s) => s.toggleSubscribeChannel);
  const addVideoComment = useGameStore((s) => s.addVideoComment);
  const saveVideoProgress = useGameStore((s) => s.saveVideoProgress);
  const clearVideoHistory = useGameStore((s) => s.clearVideoHistory);
  const reports = useGameStore((s) => s.reports);
  const createTelafioChannel = useGameStore((s) => s.createTelafioChannel);
  const updateTelafioChannel = useGameStore((s) => s.updateTelafioChannel);
  const publishTelafioVideo = useGameStore((s) => s.publishTelafioVideo);
  const { lang, t } = useTranslation();

  const isEn = lang === 'en';
  const eco = useMemo(() => getSafeEcosystem(worldState), [worldState]);
  const telafioChannel = eco.telafioChannel ?? null;
  const bannerPresets = useMemo(() => getTelafioBannerPresets(lang), [lang]);
  const unlockedTopics = useMemo(() => getAvailableVideoTopics(lang, reports), [lang, reports]);
  const metrics = useMemo(() => calculateProtagonistMetrics(reports, eco), [reports, eco]);

  const isCaseVideoMode =
    screen !== 'FREE_ROAM' && Boolean(caseDef?.videosData && caseDef.videosData.length > 0);
  const [caseVideoId, setCaseVideoId] = useState<string>(caseDef?.videosData?.[0]?.id ?? '');
  useEffect(() => {
    if (caseDef?.videosData?.[0]?.id) {
      setCaseVideoId(caseDef.videosData[0].id);
    }
  }, [caseDef?.id]);
  const activeVideoId = isCaseVideoMode ? caseVideoId : freeRoamActiveVideoId;

  const [viewMode, setViewMode] = useState<'watch' | 'feed' | 'saved' | 'history' | 'channel' | 'my_channel'>('watch');
  const [selectedChannelId, setSelectedChannelId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [commentInput, setCommentInput] = useState('');
  const [commentFilter, setCommentFilter] = useState<'all' | 'pinned'>('all');
  const [likedCommentIds, setLikedCommentIds] = useState<string[]>([]);

  const [channelNameInput, setChannelNameInput] = useState(
    () => telafioChannel?.channelName ?? `${playerProfile.displayName} · ${isEn ? 'Desk' : 'Bancada'}`
  );
  const [channelDescInput, setChannelDescInput] = useState(
    () =>
      telafioChannel?.description ??
      (playerProfile.bio ||
        (isEn
          ? 'Clear breakdowns on everyday online traps, domain checks, and honest digital commerce.'
          : 'Explicações diretas sobre armadilhas digitais, checagem de domínios e compras seguras.'))
  );
  const [channelBannerInput, setChannelBannerInput] = useState<ProtagonistChannelBannerId>(
    () => telafioChannel?.bannerId ?? 'workbench_dark'
  );
  const [isEditingChannel, setIsEditingChannel] = useState(false);
  const [previewTopicId, setPreviewTopicId] = useState<string | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [playback, setPlayback] = useState<{ videoId: string; time: number }>({
    videoId: activeVideoId ?? '',
    time: 0,
  });
  const [playbackRate, setPlaybackRate] = useState<1 | 1.25 | 1.5>(1);
  const [playerVolume, setPlayerVolume] = useState(0.85);
  const [isMuted, setIsMuted] = useState(false);
  const [showSubtitles, setShowSubtitles] = useState(globalSubtitlesEnabled);
  const [chatterOn, setChatterOn] = useState(true);
  const [isExpandedPlayer, setIsExpandedPlayer] = useState(false);

  const trackersRef = useRef<Record<string, VideoPlaybackTracker>>({});
  const lastSavedSecRef = useRef<number>(-1);

  useEffect(() => {
    setShowSubtitles(globalSubtitlesEnabled);
  }, [globalSubtitlesEnabled]);

  useEffect(() => {
    soundEngine.setVideoVolume(isMuted ? 0 : playerVolume);
    return () => {
      soundEngine.setVideoVolume(1);
    };
  }, [isMuted, playerVolume]);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const lastSceneIdxRef = useRef<number>(-1);

  const localizedVideos = useMemo(() => getLocalizedVideos(lang), [lang]);

  const playerChannelVideos: VideoDefinition[] = useMemo(() => {
    if (!telafioChannel) return [];
    const allTopics = getAllVideoTopics(lang);
    const list: VideoDefinition[] = [];
    for (const topic of allTopics) {
      const pubRec = eco.publishedVideos?.[topic.id];
      if (pubRec) {
        list.push(
          buildProtagonistVideoDefinition(
            topic,
            telafioChannel,
            lang,
            playerProfile,
            pubRec.publishedAtLabel
          )
        );
      }
    }
    return list;
  }, [telafioChannel, eco.publishedVideos, lang, playerProfile]);

  const availableVideos: CaseVideoItem[] = useMemo(() => {
    if (isCaseVideoMode && caseDef?.videosData) {
      return caseDef.videosData;
    }
    const worldFiltered = localizedVideos.filter(
      (v) =>
        !v.unlockConditionEventId ||
        worldState.triggeredEventIds.includes(v.unlockConditionEventId)
    );
    return [...playerChannelVideos, ...worldFiltered];
  }, [
    isCaseVideoMode,
    caseDef?.videosData,
    localizedVideos,
    worldState.triggeredEventIds,
    playerChannelVideos,
  ]);

  const handleSelectVideo = (videoId: string) => {
    if (isCaseVideoMode) {
      soundEngine.playClick();
      setCaseVideoId(videoId);
    } else {
      selectVideo(videoId);
    }
  };

  const activeVideo =
    availableVideos.find((v) => v.id === activeVideoId) ?? availableVideos[0];

  const categoryItems = useMemo(
    () => [
      { key: 'all', label: t.videos.allCategories },
      { key: 'Tecnologia', label: t.videos.categories.tech },
      { key: 'Segurança Digital', label: t.videos.categories.security },
      { key: 'Cotidiano', label: t.videos.categories.daily },
      { key: 'Maker & Robótica', label: t.videos.categories.maker },
      { key: 'Música & Foco', label: t.videos.categories.music },
      { key: 'Jogos & Humor', label: t.videos.categories.gamingComedy },
    ],
    [t]
  );

  const getCategoryLabel = (cat: VideoDefinition['category']) => {
    return categoryItems.find((c) => c.key === cat)?.label ?? cat;
  };

  const filteredVideos = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return availableVideos.filter((v) => {
      if (viewMode === 'saved' && !worldState.videoState.savedIds.includes(v.id)) {
        return false;
      }
      if (viewMode === 'history' && !worldState.videoState.historyIds.includes(v.id)) {
        return false;
      }
      if (selectedCategory !== 'all' && v.category !== selectedCategory) {
        return false;
      }
      if (q) {
        const hay = `${v.title} ${v.channelName} ${v.description} ${v.tags.join(' ')}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }, [availableVideos, viewMode, selectedCategory, searchQuery, worldState.videoState]);

  const currentTime =
    activeVideo && playback.videoId === activeVideo.id ? playback.time : 0;

  const seekTo = (sec: number) => {
    if (!activeVideo) return;
    setPlayback({
      videoId: activeVideo.id,
      time: Math.min(activeVideo.durationSec, Math.max(0, sec)),
    });
  };

  useEffect(() => {
    setIsPlaying(false);
    lastSceneIdxRef.current = -1;
    lastSavedSecRef.current = -1;
    soundEngine.stopDialogueChatter();
    if (activeVideo) {
      const savedSec = worldState.videoProgressSec?.[activeVideo.id] ?? 0;
      const resumeSec = savedSec > 1 && savedSec < activeVideo.durationSec - 1 ? savedSec : 0;
      setPlayback({ videoId: activeVideo.id, time: resumeSec });
      if (!trackersRef.current[activeVideo.id]) {
        trackersRef.current[activeVideo.id] = createVideoPlaybackTracker(activeVideo.durationSec);
      }
    }
  }, [activeVideo?.id]);

  useEffect(() => {
    return () => {
      soundEngine.stopDialogueChatter();
    };
  }, []);

  // Genuine playback tick loop (updates cumulative watched tracker; scrubs never skip threshold)
  useEffect(() => {
    if (!isPlaying || !activeVideo) return;
    const videoId = activeVideo.id;
    const durationSec = activeVideo.durationSec;
    const stepSec = 0.25 * playbackRate;
    const interval = window.setInterval(() => {
      setPlayback((prev) => {
        const base = prev.videoId === videoId ? prev.time : 0;
        const next = Math.min(durationSec, base + stepSec);
        const currentTracker =
          trackersRef.current[videoId] ?? createVideoPlaybackTracker(durationSec);
        trackersRef.current[videoId] = recordPlaybackTick(currentTracker, base, next, true);
        return { videoId, time: next };
      });
    }, 250);
    return () => window.clearInterval(interval);
  }, [isPlaying, activeVideo, playbackRate]);

  useEffect(() => {
    if (!activeVideo || playback.videoId !== activeVideo.id) return;
    const rounded = Math.floor(playback.time);
    if (rounded > 0 && Math.abs(rounded - lastSavedSecRef.current) >= 3) {
      lastSavedSecRef.current = rounded;
      saveVideoProgress(activeVideo.id, rounded);
    }
    if (isPlaying && playback.time >= activeVideo.durationSec) {
      setIsPlaying(false);
      saveVideoProgress(activeVideo.id, activeVideo.durationSec);
    }
    const tracker = trackersRef.current[activeVideo.id];
    if (tracker && hasReachedWatchedThreshold(tracker, 0.45)) {
      markVideoWatched(activeVideo.id);
    }
  }, [playback, isPlaying, activeVideo, markVideoWatched, saveVideoProgress]);

  useEffect(() => {
    const canPlayVideoAudio =
      Boolean(activeVideo) &&
      isPlaying &&
      !isMuted &&
      playerVolume > 0.01 &&
      audioEnabled &&
      videoAudioEnabled;

    if (!canPlayVideoAudio || !activeVideo) {
      soundEngine.stopDialogueChatter();
      if (!isPlaying) {
        lastSceneIdxRef.current = -1;
      }
      return;
    }

    const { scene, sceneIndex } = getSceneAtTime(activeVideo, currentTime);
    if (sceneIndex !== lastSceneIdxRef.current) {
      lastSceneIdxRef.current = sceneIndex;
      soundEngine.playVideoMoodCue(activeVideo.audioMood);
      if (dialogueAudioEnabled && chatterOn) {
        soundEngine.playDialogueChatter(
          scene.chatterMood ?? 'casual',
          activeVideo.channelCharacterId ?? activeVideo.channelId
        );
      } else {
        soundEngine.stopDialogueChatter();
      }
    }
  }, [
    activeVideo,
    currentTime,
    isPlaying,
    isMuted,
    playerVolume,
    audioEnabled,
    videoAudioEnabled,
    dialogueAudioEnabled,
    chatterOn,
  ]);

  useEffect(() => {
    if (
      !chatterOn ||
      !dialogueAudioEnabled ||
      isMuted ||
      playerVolume <= 0.01 ||
      !isPlaying ||
      !audioEnabled ||
      !videoAudioEnabled
    ) {
      soundEngine.stopDialogueChatter();
    }
  }, [chatterOn, dialogueAudioEnabled, isMuted, playerVolume, isPlaying, audioEnabled, videoAudioEnabled]);

  const sceneSnapshot = activeVideo ? getSceneAtTime(activeVideo, currentTime) : null;
  const activeSceneIndex = sceneSnapshot?.sceneIndex ?? 0;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !activeVideo) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const hostSpec = resolveCharacterSpec(
      activeVideo.channelCharacterId ?? activeVideo.channelId,
      activeVideo.channelName
    );
    const currentScene =
      activeVideo.scenes[activeSceneIndex] ?? activeVideo.scenes[0];
    if (!currentScene) return;

    let animId = 0;
    let phase = activeSceneIndex * 1.4;
    let lastDrawMs = 0;

    const renderFrame = (now: number) => {
      if (isPlaying && !reducedMotion && now - lastDrawMs < 82) {
        animId = window.requestAnimationFrame(renderFrame);
        return;
      }
      lastDrawMs = now;
      drawPixelVideoScene(
        ctx,
        canvas.width,
        canvas.height,
        currentScene.visual,
        currentScene.accentColor,
        phase,
        isPlaying,
        hostSpec
      );
      if (isPlaying && !reducedMotion) {
        phase += 0.14 * playbackRate;
        animId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame(performance.now());
    return () => {
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, [activeVideo, activeSceneIndex, isPlaying, reducedMotion, playbackRate]);

  if (!activeVideo) return null;

  const isLiked = worldState.videoState.likedIds.includes(activeVideo.id);
  const isSaved = worldState.videoState.savedIds.includes(activeVideo.id);
  const isSubscribed = worldState.videoState.subscribedChannelIds.includes(activeVideo.channelId);
  const currentSceneInfo = getSceneAtTime(activeVideo, currentTime);
  const progressPct = Math.min(100, (currentTime / activeVideo.durationSec) * 100);
  const combinedComments = [
    ...(worldState.videoState.userComments[activeVideo.id] ?? []),
    ...activeVideo.comments,
  ];
  const shownComments =
    commentFilter === 'pinned'
      ? combinedComments.filter((c) => c.isPinned)
      : combinedComments;

  const relatedVideos = availableVideos.filter((v) => v.id !== activeVideo.id);
  const playerCharacterId = playerProfile.isDefaultIdentity
    ? 'alex-menezes'
    : playerProfile.handle;
  const localeStr = lang === 'en' ? 'en-US' : 'pt-BR';

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentInput.trim()) return;
    addVideoComment(activeVideo.id, commentInput);
    setCommentInput('');
  };

  return (
    <div className="h-full flex flex-col bg-[#191B1E] text-[#F2F2F0] font-product overflow-hidden">
      <header className="shrink-0 px-4 py-2.5 bg-[#222529] border-b border-[#383D42] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setViewMode('feed');
            }}
            className="flex items-center gap-2 cursor-pointer"
          >
            <span className="w-6 h-6 bg-rose-600 text-white flex items-center justify-center rounded">
              <Tv className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
            <span className="font-display font-bold text-sm tracking-tight text-[#F2F2F0]">
              {t.videos.platformName}
            </span>
          </button>

          <div className="hidden sm:flex items-center gap-1 text-xs">
            {[
              { id: 'watch', label: t.videos.tabPlayer },
              { id: 'feed', label: t.videos.tabExplore },
              { id: 'saved', label: `${t.videos.tabSaved} (${worldState.videoState.savedIds.length})` },
              { id: 'history', label: t.videos.tabHistory },
              { id: 'my_channel', label: lang === 'en' ? 'My Channel' : 'Meu Canal' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setViewMode(tab.id as typeof viewMode);
                }}
                className={`px-2.5 py-1 rounded transition-colors cursor-pointer whitespace-nowrap ${
                  viewMode === tab.id
                    ? 'bg-[var(--accent)] text-[var(--accent-ink)] font-semibold'
                    : 'text-[#B4B7BA] hover:text-[#F2F2F0] hover:bg-[#292D32]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setViewMode('feed');
          }}
          className="flex items-center bg-[#111214] border border-[#383D42] rounded-sm px-2.5 py-1 w-full sm:w-64 focus-within:border-[var(--accent)]"
        >
          <Search className="w-3.5 h-3.5 text-[#858A90] mr-2 shrink-0" aria-hidden="true" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.videos.searchPlaceholder}
            aria-label={t.videos.searchPlaceholder}
            className="w-full bg-transparent text-xs text-[#F2F2F0] placeholder:text-[#858A90] focus:outline-none"
          />
        </form>
      </header>

      {viewMode === 'my_channel' ? (
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {!telafioChannel ? (
            <div className="max-w-2xl mx-auto rounded-xl border border-[#383D42] bg-[#222529] overflow-hidden">
              <div
                className={`h-24 border-b border-[#383D42] px-6 py-3 flex items-end justify-between ${
                  bannerPresets.find((b) => b.id === channelBannerInput)?.gradientClass ??
                  bannerPresets[0].gradientClass
                }`}
              >
                <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#E9EAEC]">
                  {t.videos.platformName} ·{' '}
                  {isEn ? 'Optional Channel Setup' : 'Criar Canal Pessoal (Opcional)'}
                </span>
                <span className="text-[11px] font-mono text-[#B4B7BA]">
                  {playerProfile.handle}
                </span>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  createTelafioChannel({
                    channelName: channelNameInput,
                    description: channelDescInput,
                    bannerId: channelBannerInput,
                  });
                }}
                className="p-5 sm:p-6 space-y-5"
              >
                <div className="flex items-start gap-3.5">
                  <PixelPortrait
                    characterId={playerCharacterId}
                    name={playerProfile.displayName}
                    imageUrl={playerAvatarDataUrl}
                    size={52}
                    rounded="full"
                  />
                  <div className="space-y-1">
                    <h2 className="font-display text-base sm:text-lg font-bold text-[#F2F2F0]">
                      {isEn
                        ? 'Launch your personal channel on TelaFio'
                        : 'Configure seu canal pessoal no TelaFio'}
                    </h2>
                    <p className="text-xs text-[#B4B7BA] leading-relaxed">
                      {isEn
                        ? 'Creating a channel is optional and never blocks campaign progress. Once set up, you can publish curated episode breakdowns unlocked by completed cases.'
                        : 'Criar um canal é opcional e nunca bloqueia a campanha. Depois de configurar nome e estilo, você poderá publicar episódios baseados nos casos concluídos.'}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="block text-[11px] font-mono text-[#B4B7BA]">
                      {isEn ? 'Channel name' : 'Nome do canal'}
                    </label>
                    <input
                      type="text"
                      maxLength={40}
                      value={channelNameInput}
                      onChange={(e) => setChannelNameInput(e.target.value)}
                      className="w-full bg-[#111214] border border-[#383D42] rounded-md px-3 py-2 text-xs text-[#F2F2F0] focus:outline-none focus:border-[var(--accent)]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[11px] font-mono text-[#B4B7BA]">
                      {isEn ? 'Channel description' : 'Descrição do canal'}
                    </label>
                    <textarea
                      rows={2}
                      maxLength={180}
                      value={channelDescInput}
                      onChange={(e) => setChannelDescInput(e.target.value)}
                      className="w-full bg-[#111214] border border-[#383D42] rounded-md px-3 py-2 text-xs text-[#F2F2F0] focus:outline-none focus:border-[var(--accent)] resize-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <p className="text-[11px] font-mono text-[#B4B7BA]">
                      {isEn ? 'Banner visual' : 'Banner do canal'}
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {bannerPresets.map((preset) => (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => {
                            soundEngine.playClick();
                            setChannelBannerInput(preset.id);
                          }}
                          className={`p-2 rounded-lg border text-left transition-colors cursor-pointer ${
                            channelBannerInput === preset.id
                              ? 'border-[var(--accent)] bg-[#292D32]'
                              : 'border-[#383D42] bg-[#191B1E] hover:bg-[#292D32]/70'
                          }`}
                        >
                          <div
                            className={`h-6 rounded border border-white/10 mb-1.5 ${preset.gradientClass}`}
                          />
                          <p className="text-[10.5px] font-mono text-[#E9EAEC] truncate">
                            {preset.label}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#383D42]">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setViewMode('feed');
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#383D42] text-xs text-[#B4B7BA] hover:text-[#F2F2F0] cursor-pointer"
                  >
                    <Radio className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.videos.tabExplore}</span>
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[var(--accent)] hover:bg-[var(--accent-strong)] text-[var(--accent-ink)] text-xs font-semibold cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isEn ? 'Create Channel' : 'Criar Canal'}</span>
                  </button>
                </div>
              </form>
            </div>
          ) : (
            (() => {
              const activeBanner =
                bannerPresets.find((b) => b.id === telafioChannel.bannerId) ?? bannerPresets[0];
              return (
                <>
                  <div className="rounded-xl border border-[#383D42] bg-[#222529] overflow-hidden">
                    <div
                      className={`h-24 border-b border-[#383D42] flex items-end justify-between px-6 py-3 ${activeBanner.gradientClass}`}
                    >
                      <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#E9EAEC]">
                        {t.videos.platformName} ·{' '}
                        {isEn ? 'Creator Studio' : 'Estúdio de Criador'}
                      </span>
                      <span className="text-[11px] font-mono text-[#B4B7BA]">
                        {telafioChannel.createdAtLabel}
                      </span>
                    </div>

                    <div className="p-5 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-4 min-w-0">
                        <PixelPortrait
                          characterId={playerCharacterId}
                          name={telafioChannel.channelName}
                          imageUrl={playerAvatarDataUrl}
                          size={60}
                          rounded="full"
                        />
                        <div className="min-w-0">
                          <h2 className="font-display text-lg font-bold text-[#F2F2F0] truncate">
                            {telafioChannel.channelName}
                          </h2>
                          <p className="text-xs font-mono text-[#858A90]">
                            {telafioChannel.handle} ·{' '}
                            {metrics.telafioSubscribersCount.toLocaleString(localeStr)}{' '}
                            {t.videos.subscribersSuffix}
                          </p>
                          <p className="text-xs text-[#B4B7BA] mt-1 max-w-xl">
                            {telafioChannel.description}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 text-xs font-mono tabular-nums text-[#B4B7BA]">
                        <div>
                          <span className="text-[#F2F2F0] font-semibold">
                            {metrics.telafioVideosCount}
                          </span>{' '}
                          {isEn ? 'episodes' : 'episódios'}
                        </div>
                        <div>
                          <span className="text-[#F2F2F0] font-semibold">
                            {metrics.telafioTotalViews.toLocaleString(localeStr)}
                          </span>{' '}
                          {t.videos.viewsSuffix}
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            soundEngine.playClick();
                            setChannelNameInput(telafioChannel.channelName);
                            setChannelDescInput(telafioChannel.description);
                            setChannelBannerInput(telafioChannel.bannerId);
                            setIsEditingChannel((prev) => !prev);
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#383D42] bg-[#191B1E] hover:bg-[#292D32] text-xs font-sans font-medium text-[#F2F2F0] cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{isEn ? 'Edit channel' : 'Editar canal'}</span>
                        </button>
                      </div>
                    </div>

                    {isEditingChannel && (
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          updateTelafioChannel({
                            channelName: channelNameInput,
                            description: channelDescInput,
                            bannerId: channelBannerInput,
                          });
                          setIsEditingChannel(false);
                        }}
                        className="border-t border-[#383D42] bg-[#191B1E] p-5 space-y-3"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <label className="block text-[11px] font-mono text-[#B4B7BA]">
                              {isEn ? 'Channel name' : 'Nome do canal'}
                            </label>
                            <input
                              type="text"
                              maxLength={40}
                              value={channelNameInput}
                              onChange={(e) => setChannelNameInput(e.target.value)}
                              className="w-full bg-[#111214] border border-[#383D42] rounded-md px-3 py-1.5 text-xs text-[#F2F2F0] focus:outline-none focus:border-[var(--accent)]"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="block text-[11px] font-mono text-[#B4B7BA]">
                              {isEn ? 'Banner visual' : 'Banner'}
                            </label>
                            <div className="flex flex-wrap gap-1.5">
                              {bannerPresets.map((preset) => (
                                <button
                                  key={preset.id}
                                  type="button"
                                  onClick={() => setChannelBannerInput(preset.id)}
                                  className={`px-2 py-1.5 rounded text-[10.5px] font-mono border cursor-pointer ${
                                    channelBannerInput === preset.id
                                      ? 'border-[var(--accent)] text-[#F2F2F0] bg-[#292D32]'
                                      : 'border-[#383D42] text-[#858A90] bg-[#111214]'
                                  }`}
                                >
                                  {preset.label}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                        <div className="space-y-1">
                          <label className="block text-[11px] font-mono text-[#B4B7BA]">
                            {isEn ? 'Description' : 'Descrição'}
                          </label>
                          <input
                            type="text"
                            maxLength={180}
                            value={channelDescInput}
                            onChange={(e) => setChannelDescInput(e.target.value)}
                            className="w-full bg-[#111214] border border-[#383D42] rounded-md px-3 py-1.5 text-xs text-[#F2F2F0] focus:outline-none focus:border-[var(--accent)]"
                          />
                        </div>
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => setIsEditingChannel(false)}
                            className="px-3 py-1.5 rounded-md border border-[#383D42] text-xs text-[#B4B7BA] cursor-pointer"
                          >
                            {isEn ? 'Cancel' : 'Cancelar'}
                          </button>
                          <button
                            type="submit"
                            className="px-3.5 py-1.5 rounded-md bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-semibold cursor-pointer"
                          >
                            {isEn ? 'Save changes' : 'Salvar alterações'}
                          </button>
                        </div>
                      </form>
                    )}
                  </div>

                  {playerChannelVideos.length > 0 && (
                    <section className="space-y-3">
                      <h3 className="text-xs font-mono uppercase tracking-[0.12em] text-[#B4B7BA]">
                        {isEn ? 'Published Episodes' : 'Episódios Publicados'}
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {playerChannelVideos.map((vid) => (
                          <button
                            key={vid.id}
                            type="button"
                            onClick={() => {
                              handleSelectVideo(vid.id);
                              setViewMode('watch');
                            }}
                            className="text-left bg-[#222529] hover:bg-[#292D32] border border-[#383D42] rounded-xl overflow-hidden transition-all cursor-pointer group flex flex-col"
                          >
                            <div className="aspect-video w-full relative overflow-hidden bg-[#111214]">
                              <PixelThumbnail
                                visual={vid.scenes[0]?.visual ?? 'desk'}
                                accentColor={vid.accentColor}
                                characterId={vid.channelCharacterId ?? vid.channelId}
                                authorName={vid.channelName}
                                className="w-full h-full object-cover"
                              />
                              <span className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/80 text-[10px] font-mono text-white tabular-nums">
                                {formatTime(vid.durationSec)}
                              </span>
                            </div>
                            <div className="p-3.5 space-y-1">
                              <h4 className="text-xs font-semibold text-[#F2F2F0] group-hover:underline line-clamp-2">
                                {vid.title}
                              </h4>
                              <p className="text-[10px] font-mono tabular-nums text-[#858A90]">
                                {vid.viewsCount.toLocaleString(localeStr)} {t.videos.viewsSuffix} ·{' '}
                                {vid.publishedLabel}
                              </p>
                            </div>
                          </button>
                        ))}
                      </div>
                    </section>
                  )}

                  <section className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-xs font-mono uppercase tracking-[0.12em] text-[#B4B7BA]">
                        {isEn
                          ? 'Unlocked Episode Topics'
                          : 'Roteiros Desbloqueados pelos Casos'}
                      </h3>
                      <span className="text-[11px] font-mono text-[#858A90]">
                        {unlockedTopics.length}{' '}
                        {isEn ? 'topic(s) unlocked' : 'roteiro(s) liberado(s)'}
                      </span>
                    </div>

                    {unlockedTopics.length === 0 ? (
                      <div className="rounded-xl border border-dashed border-[#383D42] bg-[#191B1E] p-6 text-center space-y-2">
                        <Upload className="w-5 h-5 text-[#858A90] mx-auto" aria-hidden="true" />
                        <p className="text-xs text-[#B4B7BA] max-w-md mx-auto">
                          {isEn
                            ? 'Complete campaign cases to unlock playable video topics based on your field findings.'
                            : 'Conclua casos da campanha para liberar roteiros completos de vídeos inspirados nas suas análises.'}
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {unlockedTopics.map((topic) => {
                          const publishedRec = eco.publishedVideos?.[topic.id];
                          const isPreviewing = previewTopicId === topic.id;
                          return (
                            <div
                              key={topic.id}
                              className="rounded-xl border border-[#383D42] bg-[#222529] p-4 space-y-3"
                            >
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                <div className="flex items-start gap-3.5 min-w-0">
                                  <div className="w-28 h-16 shrink-0 rounded-md overflow-hidden bg-[#111214] border border-[#383D42]">
                                    <PixelThumbnail
                                      visual={topic.scenes[0]?.visual ?? 'desk'}
                                      accentColor={topic.accentColor}
                                      characterId={playerCharacterId}
                                      authorName={telafioChannel.channelName}
                                      className="w-full h-full object-cover"
                                    />
                                  </div>
                                  <div className="min-w-0 space-y-1">
                                    <p className="text-[10.5px] font-mono text-[#858A90]">
                                      {getCategoryLabel(topic.category)} · {formatTime(topic.durationSec)} ·{' '}
                                      {topic.scenes.length} {isEn ? 'scenes' : 'cenas'}
                                    </p>
                                    <h4 className="text-xs sm:text-sm font-semibold text-[#F2F2F0]">
                                      {topic.title}
                                    </h4>
                                    <p className="text-xs text-[#B4B7BA] leading-relaxed">
                                      {topic.description}
                                    </p>
                                  </div>
                                </div>

                                <div className="shrink-0 flex items-center gap-2">
                                  {publishedRec ? (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        handleSelectVideo(publishedRec.videoId);
                                        setViewMode('watch');
                                      }}
                                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#383D42] bg-[#191B1E] hover:bg-[#292D32] text-xs font-medium text-[#4FA373] cursor-pointer"
                                    >
                                      <Play className="w-3.5 h-3.5" aria-hidden="true" />
                                      <span>{isEn ? 'Watch episode' : 'Assistir episódio'}</span>
                                    </button>
                                  ) : (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        soundEngine.playClick();
                                        setPreviewTopicId(isPreviewing ? null : topic.id);
                                      }}
                                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-semibold cursor-pointer"
                                    >
                                      <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                                      <span>
                                        {isEn ? 'Preview & Publish' : 'Pré-visualizar e publicar'}
                                      </span>
                                    </button>
                                  )}
                                </div>
                              </div>

                              {isPreviewing && !publishedRec && (
                                <div className="rounded-lg border border-[#383D42] bg-[#191B1E] p-3.5 space-y-3">
                                  <div className="space-y-1.5">
                                    <p className="text-[10.5px] font-mono uppercase tracking-wider text-[#858A90]">
                                      {isEn ? 'Episode Scene Outline' : 'Estrutura das Cenas'}
                                    </p>
                                    <ol className="space-y-1 text-xs text-[#B4B7BA]">
                                      {topic.scenes.map((sc, sIdx) => (
                                        <li key={sc.id}>
                                          <span className="font-mono text-[#858A90] mr-2">
                                            {String(sIdx + 1).padStart(2, '0')}
                                          </span>
                                          <strong className="text-[#F2F2F0]">{sc.headline}</strong> —{' '}
                                          {sc.subline}
                                        </li>
                                      ))}
                                    </ol>
                                  </div>

                                  <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-[#383D42]">
                                    <button
                                      type="button"
                                      onClick={() => setPreviewTopicId(null)}
                                      className="px-3 py-1.5 rounded-md border border-[#383D42] text-xs text-[#B4B7BA] hover:text-[#F2F2F0] cursor-pointer"
                                    >
                                      {isEn ? 'Cancel' : 'Cancelar'}
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        const published = publishTelafioVideo(topic.id);
                                        setPreviewTopicId(null);
                                        if (published && !isCaseVideoMode) {
                                          handleSelectVideo(published.id);
                                          setViewMode('watch');
                                        }
                                      }}
                                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-md bg-[var(--accent)] hover:bg-[var(--accent-strong)] text-[var(--accent-ink)] text-xs font-semibold cursor-pointer"
                                    >
                                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                      <span>
                                        {isEn ? 'Confirm & Publish Video' : 'Confirmar e Publicar Vídeo'}
                                      </span>
                                    </button>
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </section>
                </>
              );
            })()
          )}
        </div>
      ) : viewMode === 'channel' && selectedChannelId ? (
        (() => {
          const channelVideos = availableVideos.filter((v) => v.channelId === selectedChannelId);
          const lead = channelVideos[0] ?? activeVideo;
          const isChannelSub = worldState.videoState.subscribedChannelIds.includes(selectedChannelId);
          return (
            <div className="flex-1 overflow-y-auto p-5 space-y-5">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setViewMode('watch');
                }}
                className="inline-flex items-center gap-1 text-xs text-[#B4B7BA] hover:text-[#F2F2F0] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span>{t.common.back}</span>
              </button>

              <div className="rounded-xl border border-[#383D42] bg-[#222529] p-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <PixelPortrait
                    characterId={lead.channelCharacterId ?? lead.channelId}
                    name={lead.channelName}
                    imageUrl={lead.channelId === 'ch-player-studio' ? playerAvatarDataUrl : undefined}
                    size={54}
                    rounded="full"
                  />
                  <div>
                    <h2 className="font-display text-base font-bold text-[#F2F2F0]">
                      {lead.channelName}
                    </h2>
                    <p className="text-xs font-mono text-[#858A90]">
                      {lead.channelHandle} ·{' '}
                      {(lead.channelSubscribersBase + (isChannelSub ? 1 : 0)).toLocaleString(localeStr)}{' '}
                      {t.videos.subscribersSuffix} · {channelVideos.length}{' '}
                      {lang === 'en' ? 'videos' : 'vídeos'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => toggleSubscribeChannel(lead.channelId)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
                    isChannelSub
                      ? 'bg-[#292D32] text-[#F2F2F0] border border-[#383D42]'
                      : 'bg-[var(--accent)] text-[var(--accent-ink)]'
                  }`}
                >
                  {isChannelSub ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.videos.subscribed}</span>
                    </>
                  ) : (
                    <>
                      <UserPlus className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.videos.subscribe}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {channelVideos.map((vid) => {
                  const savedSec = worldState.videoProgressSec?.[vid.id] ?? 0;
                  const savedPct = Math.min(100, Math.round((savedSec / vid.durationSec) * 100));
                  return (
                    <button
                      key={vid.id}
                      type="button"
                      onClick={() => {
                        handleSelectVideo(vid.id);
                        setViewMode('watch');
                      }}
                      className="text-left bg-[#222529] hover:bg-[#292D32] border border-[#383D42] rounded-xl overflow-hidden transition-all cursor-pointer group flex flex-col"
                    >
                      <div className="aspect-video w-full relative overflow-hidden bg-[#111214]">
                        <PixelThumbnail
                          visual={vid.scenes[0]?.visual ?? 'desk'}
                          accentColor={vid.accentColor}
                          characterId={vid.channelCharacterId ?? vid.channelId}
                          authorName={vid.channelName}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/80 text-[10px] font-mono text-white tabular-nums">
                          {formatTime(vid.durationSec)}
                        </span>
                        {savedPct > 0 && (
                          <div className="absolute bottom-0 inset-x-0 h-1 bg-white/15">
                            <div
                              style={{ width: `${savedPct}%` }}
                              className="h-full bg-rose-500"
                            />
                          </div>
                        )}
                      </div>
                      <div className="p-3.5 space-y-1">
                        <h3 className="text-xs font-semibold text-[#F2F2F0] group-hover:underline line-clamp-2">
                          {vid.title}
                        </h3>
                        <p className="text-[10px] font-mono tabular-nums text-[#858A90]">
                          {vid.viewsCount.toLocaleString(localeStr)} {t.videos.viewsSuffix} ·{' '}
                          {vid.publishedLabel}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })()
      ) : viewMode !== 'watch' ? (
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#383D42]">
            <div className="flex flex-wrap items-center gap-1">
              {categoryItems.map((cat) => (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setSelectedCategory(cat.key);
                  }}
                  className={`px-3 py-2 text-xs border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                    selectedCategory === cat.key
                      ? 'border-[var(--accent)] text-[#F2F2F0] font-semibold'
                      : 'border-transparent text-[#858A90] hover:text-[#B4B7BA]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
            {viewMode === 'history' && worldState.videoState.historyIds.length > 0 && (
              <button
                type="button"
                onClick={clearVideoHistory}
                className="inline-flex items-center gap-1 px-2.5 py-1 mb-1 rounded text-[11px] font-mono text-[#B4B7BA] hover:text-[#F2F2F0] hover:bg-[#292D32] cursor-pointer"
              >
                <Trash2 className="w-3 h-3" aria-hidden="true" />
                <span>{lang === 'en' ? 'Clear history' : 'Limpar histórico'}</span>
              </button>
            )}
          </div>

          {filteredVideos.length === 0 ? (
            <div className="border border-[#383D42] rounded-sm bg-[#222529] p-8 text-center text-xs text-[#858A90]">
              {t.videos.noResults}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredVideos.map((vid) => {
                const isWatched = worldState.videoState.watchedIds.includes(vid.id);
                const savedSec = worldState.videoProgressSec?.[vid.id] ?? 0;
                const savedPct = Math.min(100, Math.round((savedSec / vid.durationSec) * 100));
                return (
                  <button
                    key={vid.id}
                    type="button"
                    onClick={() => {
                      handleSelectVideo(vid.id);
                      setViewMode('watch');
                    }}
                    className="text-left bg-[#222529] hover:bg-[#292D32] border border-[#383D42] rounded-xl overflow-hidden transition-all cursor-pointer group flex flex-col shadow-md"
                  >
                    <div className="aspect-video w-full relative overflow-hidden bg-[#111214]">
                      <PixelThumbnail
                        visual={vid.scenes[0]?.visual ?? 'desk'}
                        accentColor={vid.accentColor}
                        characterId={vid.channelCharacterId ?? vid.channelId}
                        authorName={vid.channelName}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/35 pointer-events-none" />
                      <div className="absolute top-2 inset-x-2 flex items-center justify-between text-[10px] font-mono">
                        <span className="text-[#F2F2F0]/90 drop-shadow">
                          {getCategoryLabel(vid.category)}
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-black/80 text-white tabular-nums">
                          {formatTime(vid.durationSec)}
                        </span>
                      </div>
                      {isWatched && (
                        <span className="absolute bottom-2 right-2 text-[10px] font-mono text-[#4FA373] bg-black/85 px-1.5 py-0.5 rounded">
                          {t.videos.watchedBadge}
                        </span>
                      )}
                      {savedPct > 0 && (
                        <div className="absolute bottom-0 inset-x-0 h-1 bg-white/15">
                          <div style={{ width: `${savedPct}%` }} className="h-full bg-rose-500" />
                        </div>
                      )}
                    </div>

                    <div className="p-3.5 space-y-2 flex-1">
                      <h3 className="text-xs font-semibold text-[#F2F2F0] group-hover:underline line-clamp-2">
                        {vid.title}
                      </h3>
                      <div className="flex items-center gap-2">
                        <PixelPortrait
                          characterId={vid.channelCharacterId ?? vid.channelId}
                          name={vid.channelName}
                          imageUrl={
                            vid.channelId === 'ch-player-studio' ? playerAvatarDataUrl : undefined
                          }
                          size={22}
                          rounded="full"
                        />
                        <span className="text-[11px] text-[#B4B7BA] truncate">
                          {vid.channelName}
                        </span>
                      </div>
                      <p className="text-[10px] font-mono tabular-nums text-[#858A90]">
                        {vid.viewsCount.toLocaleString(localeStr)} {t.videos.viewsSuffix}
                        <span aria-hidden="true"> · </span>
                        {vid.publishedLabel}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto p-4 lg:p-5">
          <div
            className={`grid gap-5 ${
              isExpandedPlayer ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12'
            }`}
          >
            <div className={isExpandedPlayer ? 'space-y-4' : 'lg:col-span-8 space-y-4'}>
              <div className="bg-black border border-[#383D42] rounded-xl overflow-hidden relative shadow-[0_20px_48px_rgba(0,0,0,0.65)] ring-1 ring-white/6">
                <div className="relative aspect-video w-full bg-[#0B0C0E]">
                  <canvas
                    ref={canvasRef}
                    width={480}
                    height={270}
                    onClick={() => {
                      soundEngine.playClick();
                      setIsPlaying((p) => !p);
                    }}
                    className="w-full h-full block cursor-pointer"
                  />

                  <div className="absolute inset-x-0 top-0 p-3 sm:p-4 bg-gradient-to-b from-black/75 via-black/35 to-transparent pointer-events-none flex items-start justify-between gap-4">
                    <div className="max-w-lg space-y-0.5">
                      <p className="font-mono text-[10px] text-[#B4B7BA]">
                        {t.videos.platformName} · {activeVideo.channelHandle}
                      </p>
                      <p className="font-display font-bold text-sm sm:text-base text-white leading-snug drop-shadow">
                        {currentSceneInfo.scene.headline}
                      </p>
                      <p className="text-[11px] sm:text-xs text-[#B4B7BA] drop-shadow line-clamp-1">
                        {currentSceneInfo.scene.subline}
                      </p>
                    </div>
                  </div>

                  {showSubtitles && (
                    <div className="absolute bottom-4 inset-x-4 flex justify-center pointer-events-none">
                      <p className="subtitle-caption bg-black/85 backdrop-blur-xs text-[#F2F2F0] px-4 py-1.5 rounded-sm border border-[#383D42] text-center max-w-xl shadow-lg">
                        {currentSceneInfo.scene.caption}
                      </p>
                    </div>
                  )}

                  {!isPlaying && (
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        if (currentTime >= activeVideo.durationSec) {
                          seekTo(0);
                        }
                        setIsPlaying(true);
                      }}
                      aria-label={t.videos.play}
                      className="absolute inset-0 flex items-center justify-center bg-black/25 hover:bg-black/15 transition-colors cursor-pointer"
                    >
                      <span className="w-14 h-14 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] flex items-center justify-center shadow-2xl">
                        <Play className="w-6 h-6 ml-0.5 fill-current" />
                      </span>
                    </button>
                  )}
                </div>

                <div className="bg-[#111214] border-t border-[#383D42] px-3.5 py-2.5 space-y-2">
                  <div className="space-y-1.5">
                    <input
                      type="range"
                      min={0}
                      max={activeVideo.durationSec}
                      step={0.25}
                      value={currentTime}
                      onChange={(e) => seekTo(Number(e.target.value))}
                      aria-label={t.videos.timelineLabel}
                      className="w-full accent-[var(--accent)] h-1.5 cursor-pointer"
                    />
                    {activeVideo.scenes.length > 1 && (
                      <div className="flex items-center gap-1.5 overflow-x-auto">
                        {activeVideo.scenes.map((sc, idx) => {
                          const totalRatio =
                            activeVideo.scenes.reduce((acc, s) => acc + s.durationRatio, 0) || 1;
                          const startRatio = activeVideo.scenes
                            .slice(0, idx)
                            .reduce((acc, s) => acc + s.durationRatio, 0);
                          const startSec = (startRatio / totalRatio) * activeVideo.durationSec;
                          const isCurrentScene = idx === currentSceneInfo.sceneIndex;
                          return (
                            <button
                              key={`${sc.headline}-${idx}`}
                              type="button"
                              onClick={() => {
                                soundEngine.playClick();
                                seekTo(startSec);
                              }}
                              className={`px-2 py-0.5 rounded-md text-[9.5px] font-mono tabular-nums transition-colors cursor-pointer shrink-0 ${
                                isCurrentScene
                                  ? 'bg-[var(--accent-soft)] text-[var(--accent-strong)] border border-[var(--accent-border)]'
                                  : 'text-[#858A90] hover:text-[#B4B7BA] bg-[#191B1E]'
                              }`}
                            >
                              {String(idx + 1).padStart(2, '0')} · {formatTime(startSec)}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          if (currentTime >= activeVideo.durationSec) seekTo(0);
                          setIsPlaying((p) => !p);
                        }}
                        aria-label={isPlaying ? t.videos.pause : t.videos.play}
                        className="p-1.5 rounded text-[#F2F2F0] hover:bg-[#292D32] cursor-pointer"
                      >
                        {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                      </button>

                      <button
                        type="button"
                        onClick={() => setIsMuted((m) => !m)}
                        aria-label={isMuted ? t.videos.unmuteVideo : t.videos.muteVideo}
                        title={isMuted ? t.videos.unmuteVideo : t.videos.muteVideo}
                        className="p-1.5 rounded text-[#B4B7BA] hover:text-[#F2F2F0] hover:bg-[#292D32] cursor-pointer"
                      >
                        {isMuted || playerVolume <= 0.01 ? (
                          <VolumeX className="w-4 h-4" />
                        ) : (
                          <Volume2 className="w-4 h-4" />
                        )}
                      </button>

                      <input
                        type="range"
                        min={0}
                        max={1}
                        step={0.05}
                        value={isMuted ? 0 : playerVolume}
                        onChange={(e) => {
                          const v = Number(e.target.value);
                          setPlayerVolume(v);
                          if (v > 0 && isMuted) setIsMuted(false);
                        }}
                        aria-label={lang === 'en' ? 'Video volume' : 'Volume do vídeo'}
                        className="hidden sm:block w-16 accent-[var(--accent)] h-1 cursor-pointer"
                      />

                      <button
                        type="button"
                        onClick={() => setChatterOn((c) => !c)}
                        aria-label={chatterOn ? t.videos.dialogueAudioOn : t.videos.dialogueAudioOff}
                        title={chatterOn ? t.videos.dialogueAudioOn : t.videos.dialogueAudioOff}
                        className={`inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-mono transition-colors cursor-pointer ${
                          chatterOn && dialogueAudioEnabled
                            ? 'text-[var(--accent)] bg-[var(--accent-soft)]'
                            : 'text-[#858A90] hover:text-[#B4B7BA]'
                        }`}
                      >
                        {chatterOn && dialogueAudioEnabled ? (
                          <AudioLines className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <VolumeOff className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span className="hidden md:inline">
                          {chatterOn && dialogueAudioEnabled
                            ? t.videos.dialogueAudioOn
                            : t.videos.dialogueAudioOff}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setShowSubtitles((s) => !s)}
                        aria-label={showSubtitles ? t.videos.subtitlesOn : t.videos.subtitlesOff}
                        title={showSubtitles ? t.videos.subtitlesOn : t.videos.subtitlesOff}
                        className={`inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-mono transition-colors cursor-pointer ${
                          showSubtitles
                            ? 'text-[#F2F2F0] bg-[#292D32]'
                            : 'text-[#858A90] hover:text-[#B4B7BA]'
                        }`}
                      >
                        {showSubtitles ? (
                          <Captions className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <CaptionsOff className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span className="hidden md:inline">
                          {showSubtitles ? t.videos.subtitlesOn : t.videos.subtitlesOff}
                        </span>
                      </button>

                      <span className="text-[11px] font-mono text-[#B4B7BA] tabular-nums ml-1">
                        {formatTime(currentTime)} / {formatTime(activeVideo.durationSec)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          setPlaybackRate((prev) => (prev === 1 ? 1.25 : prev === 1.25 ? 1.5 : 1));
                        }}
                        aria-label={lang === 'en' ? 'Playback speed' : 'Velocidade de reprodução'}
                        className="px-2 py-0.5 rounded bg-[#222529] hover:bg-[#292D32] text-[11px] font-mono tabular-nums text-[#B4B7BA] cursor-pointer"
                      >
                        {playbackRate}x
                      </button>
                      <span className="hidden sm:inline text-[11px] font-mono tabular-nums text-[#858A90]">
                        {t.videos.scenePrefix} {currentSceneInfo.sceneIndex + 1}/
                        {activeVideo.scenes.length} · {progressPct.toFixed(0)}%
                      </span>
                      <button
                        type="button"
                        onClick={() => setIsExpandedPlayer((v) => !v)}
                        aria-label={
                          isExpandedPlayer ? t.videos.compactPlayer : t.videos.expandPlayer
                        }
                        className="p-1.5 rounded text-[#B4B7BA] hover:text-[#F2F2F0] hover:bg-[#292D32] cursor-pointer"
                      >
                        {isExpandedPlayer ? (
                          <Minimize2 className="w-3.5 h-3.5" />
                        ) : (
                          <Maximize2 className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h1 className="text-base sm:text-lg font-display font-bold text-[#F2F2F0] leading-snug">
                  {activeVideo.title}
                </h1>

                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#383D42]">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setSelectedChannelId(activeVideo.channelId);
                        setViewMode('channel');
                      }}
                      className="flex items-center gap-3 text-left group cursor-pointer"
                    >
                      <PixelPortrait
                        characterId={activeVideo.channelCharacterId ?? activeVideo.channelId}
                        name={activeVideo.channelName}
                        imageUrl={
                          activeVideo.channelId === 'ch-player-studio'
                            ? playerAvatarDataUrl
                            : undefined
                        }
                        size={40}
                        rounded="full"
                      />
                      <div>
                        <p className="text-xs font-semibold text-[#F2F2F0] group-hover:underline">
                          {activeVideo.channelName}{' '}
                          <span className="font-mono text-[#858A90] font-normal">
                            {activeVideo.channelHandle}
                          </span>
                        </p>
                        <p className="text-[11px] text-[#858A90] font-mono tabular-nums">
                          {(
                            activeVideo.channelSubscribersBase + (isSubscribed ? 1 : 0)
                          ).toLocaleString(localeStr)}{' '}
                          {t.videos.subscribersSuffix}
                        </p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleSubscribeChannel(activeVideo.channelId)}
                      className={`ml-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                        isSubscribed
                          ? 'bg-[#292D32] text-[#F2F2F0] border border-[#383D42]'
                          : 'bg-[var(--accent)] hover:bg-[var(--accent-strong)] text-[var(--accent-ink)]'
                      }`}
                    >
                      {isSubscribed ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{t.videos.subscribed}</span>
                        </>
                      ) : (
                        <>
                          <UserPlus className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{t.videos.subscribe}</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleLikeVideo(activeVideo.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-xs font-medium cursor-pointer transition-colors ${
                        isLiked
                          ? 'bg-rose-500/20 border-rose-500/40 text-rose-200'
                          : 'bg-[#222529] border-[#383D42] text-[#B4B7BA] hover:bg-[#292D32]'
                      }`}
                    >
                      <ThumbsUp className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{isLiked ? t.videos.liked : t.videos.like}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleSaveVideo(activeVideo.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-xs font-medium cursor-pointer transition-colors ${
                        isSaved
                          ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)] font-semibold'
                          : 'bg-[#222529] border-[#383D42] text-[#B4B7BA] hover:bg-[#292D32]'
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{isSaved ? t.videos.saved : t.videos.save}</span>
                    </button>
                  </div>
                </div>

                <InspectableTrigger
                  evidenceId={isCaseVideoMode ? activeVideo.evidenceId : undefined}
                  label={
                    activeVideo.inspectLabel ??
                    (lang === 'en'
                      ? 'Inspect video date, uncut audio & description'
                      : 'Examinar data, áudio integral e descrição do vídeo')
                  }
                  variant="dark"
                >
                  <div className="bg-[#222529] border border-[#383D42] rounded-lg p-3.5 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono tabular-nums text-[#858A90]">
                      <span>
                        {activeVideo.viewsCount.toLocaleString(localeStr)} {t.videos.viewsSuffix}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{activeVideo.publishedLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{getCategoryLabel(activeVideo.category)}</span>
                    </div>
                    <p className="text-xs text-[#B4B7BA] leading-relaxed">{activeVideo.description}</p>
                  </div>
                </InspectableTrigger>
              </div>

              <section className="space-y-4 pt-2">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-xs font-semibold text-[#F2F2F0] tabular-nums">
                    {t.videos.commentsTitle} ({shownComments.length})
                  </h2>
                  <div className="flex items-center gap-1">
                    {(['all', 'pinned'] as const).map((f) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          setCommentFilter(f);
                        }}
                        className={`px-2 py-0.5 rounded text-[11px] cursor-pointer ${
                          commentFilter === f
                            ? 'bg-[#292D32] text-[#F2F2F0] font-medium'
                            : 'text-[#858A90] hover:text-[#B4B7BA]'
                        }`}
                      >
                        {f === 'all'
                          ? lang === 'en'
                            ? 'All'
                            : 'Todos'
                          : lang === 'en'
                            ? 'Pinned'
                            : 'Fixados'}
                      </button>
                    ))}
                  </div>
                </div>

                <form onSubmit={handlePostComment} className="flex items-start gap-3">
                  <PixelPortrait
                    characterId={playerCharacterId}
                    name={playerProfile.displayName}
                    imageUrl={playerAvatarDataUrl}
                    size={32}
                    rounded="full"
                  />
                  <div className="flex-1 flex gap-2">
                    <input
                      type="text"
                      value={commentInput}
                      onChange={(e) => setCommentInput(e.target.value)}
                      placeholder={`${t.videos.commentPlaceholder} (${playerProfile.handle})`}
                      className="flex-1 bg-[#111214] border border-[#383D42] rounded-md px-3 py-1.5 text-xs text-[#F2F2F0] placeholder:text-[#858A90] focus:border-[var(--accent)] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[var(--accent)] hover:bg-[var(--accent-strong)] text-[var(--accent-ink)] text-xs font-semibold cursor-pointer whitespace-nowrap"
                    >
                      <Send className="w-3 h-3" aria-hidden="true" />
                      <span>{t.videos.commentSubmit}</span>
                    </button>
                  </div>
                </form>

                <div className="bg-[#222529] border border-[#383D42] rounded-lg divide-y divide-[#383D42]/60 overflow-hidden">
                  {shownComments.length === 0 ? (
                    <p className="p-4 text-xs text-[#858A90]">
                      {lang === 'en' ? 'No comments match this filter.' : 'Nenhum comentário neste filtro.'}
                    </p>
                  ) : (
                    shownComments.map((cm) => {
                      const cmLiked = likedCommentIds.includes(cm.id);
                      return (
                        <div key={cm.id} className="p-3.5 flex items-start gap-3">
                          <PixelPortrait
                            characterId={cm.characterId ?? cm.handle}
                            name={cm.author}
                            size={28}
                            rounded="full"
                            className="mt-0.5"
                          />
                          <div className="min-w-0 flex-1 space-y-1">
                            <div className="flex items-center justify-between gap-2 text-[11px]">
                              <span className="font-semibold text-[#F2F2F0]">
                                {cm.author}{' '}
                                <span className="font-mono text-[#858A90] font-normal">
                                  {cm.handle}
                                </span>
                              </span>
                              <span className="font-mono tabular-nums text-[#858A90]">
                                {cm.timestampLabel}
                              </span>
                            </div>
                            <p className="text-xs text-[#B4B7BA] leading-relaxed">{cm.text}</p>
                            <button
                              type="button"
                              onClick={() => {
                                soundEngine.playPin();
                                setLikedCommentIds((prev) =>
                                  prev.includes(cm.id)
                                    ? prev.filter((id) => id !== cm.id)
                                    : [...prev, cm.id]
                                );
                              }}
                              className={`inline-flex items-center gap-1 text-[10.5px] font-mono tabular-nums cursor-pointer pt-0.5 ${
                                cmLiked ? 'text-rose-300' : 'text-[#858A90] hover:text-[#B4B7BA]'
                              }`}
                            >
                              <ThumbsUp className="w-3 h-3" aria-hidden="true" />
                              <span>{cm.likes + (cmLiked ? 1 : 0)}</span>
                            </button>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </section>
            </div>

            <aside className={isExpandedPlayer ? 'space-y-3' : 'lg:col-span-4 space-y-3'}>
              <div className="flex items-center justify-between text-xs font-mono text-[#858A90]">
                <span className="inline-flex items-center gap-1.5">
                  <Film className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                  <span>{t.videos.upNextTitle}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setViewMode('feed')}
                  className="text-[var(--accent)] hover:text-[var(--accent-strong)] underline cursor-pointer"
                >
                  {t.videos.viewGrid}
                </button>
              </div>

              <div className="bg-[#222529] border border-[#383D42] rounded-lg divide-y divide-[#383D42]/60 overflow-hidden">
                {relatedVideos.map((vid) => (
                  <button
                    key={vid.id}
                    type="button"
                    onClick={() => handleSelectVideo(vid.id)}
                    className="w-full text-left flex gap-2.5 p-2.5 hover:bg-[#292D32] transition-colors cursor-pointer"
                  >
                    <div className="w-28 h-16 shrink-0 relative rounded-md overflow-hidden bg-[#111214]">
                      <PixelThumbnail
                        visual={vid.scenes[0]?.visual ?? 'desk'}
                        accentColor={vid.accentColor}
                        characterId={vid.channelCharacterId ?? vid.channelId}
                        authorName={vid.channelName}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute bottom-1 right-1 text-[9px] font-mono tabular-nums bg-black/80 text-white px-1 rounded">
                        <Clock className="w-2.5 h-2.5 inline mr-0.5" aria-hidden="true" />
                        {formatTime(vid.durationSec)}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1 space-y-1">
                      <p className="text-xs font-semibold text-[#F2F2F0] line-clamp-2 leading-snug">
                        {vid.title}
                      </p>
                      <p className="text-[11px] text-[#858A90] truncate">{vid.channelName}</p>
                      <p className="text-[10px] font-mono text-[#858A90] truncate">
                        {getCategoryLabel(vid.category)}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </aside>
          </div>
        </div>
      )}
    </div>
  );
}
