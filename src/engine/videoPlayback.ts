export interface VideoPlaybackTracker {
  durationSec: number;
  playedSeconds: number[];
}

export function createVideoPlaybackTracker(durationSec: number): VideoPlaybackTracker {
  return {
    durationSec: Math.max(1, durationSec),
    playedSeconds: [],
  };
}

/**
 * Records genuine playback progress in discrete 1-second buckets.
 * Manual timeline scrubs (large jumps) or paused updates do not count toward watched progress.
 */
export function recordPlaybackTick(
  tracker: VideoPlaybackTracker,
  fromTimeSec: number,
  toTimeSec: number,
  isPlaying: boolean
): VideoPlaybackTracker {
  if (!isPlaying) return tracker;
  const delta = toTimeSec - fromTimeSec;
  if (delta <= 0 || delta > 1.5) {
    return tracker;
  }

  const maxBucket = Math.max(0, Math.floor(tracker.durationSec - 0.001));
  const startBucket = Math.max(0, Math.min(maxBucket, Math.floor(fromTimeSec)));
  const endBucket = Math.max(0, Math.min(maxBucket, Math.floor(toTimeSec)));

  let nextSet: Set<number> | null = null;
  for (let b = startBucket; b <= endBucket; b++) {
    if (!tracker.playedSeconds.includes(b)) {
      if (!nextSet) nextSet = new Set(tracker.playedSeconds);
      nextSet.add(b);
    }
  }

  if (!nextSet) return tracker;
  return {
    durationSec: tracker.durationSec,
    playedSeconds: Array.from(nextSet).sort((a, b) => a - b),
  };
}

export function getWatchedRatio(tracker: VideoPlaybackTracker): number {
  const totalBuckets = Math.max(1, Math.ceil(tracker.durationSec));
  return Math.min(1, tracker.playedSeconds.length / totalBuckets);
}

export function hasReachedWatchedThreshold(
  tracker: VideoPlaybackTracker,
  thresholdRatio = 0.45
): boolean {
  return getWatchedRatio(tracker) >= thresholdRatio;
}
