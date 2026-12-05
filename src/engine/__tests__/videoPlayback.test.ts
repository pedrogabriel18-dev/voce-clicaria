import { describe, expect, it } from 'vitest';
import {
  createVideoPlaybackTracker,
  getWatchedRatio,
  hasReachedWatchedThreshold,
  recordPlaybackTick,
} from '../videoPlayback';

describe('videoPlayback cumulative watched tracking', () => {
  it('ignores manual scrubbing jumps and paused ticks', () => {
    let tracker = createVideoPlaybackTracker(60);

    // Seeking straight from 0s to 55s must not count as watched
    tracker = recordPlaybackTick(tracker, 0, 55, true);
    expect(getWatchedRatio(tracker)).toBe(0);
    expect(hasReachedWatchedThreshold(tracker, 0.45)).toBe(false);

    // Ticks while paused must not accumulate progress
    tracker = recordPlaybackTick(tracker, 5, 5.5, false);
    expect(getWatchedRatio(tracker)).toBe(0);
  });

  it('marks video watched once cumulative playback reaches 45% duration', () => {
    let tracker = createVideoPlaybackTracker(40);
    let time = 0;

    // Play 19 seconds in 0.25s steps (~47.5% of 40s)
    for (let i = 0; i < 76; i++) {
      const next = time + 0.25;
      tracker = recordPlaybackTick(tracker, time, next, true);
      time = next;
    }

    expect(getWatchedRatio(tracker)).toBeGreaterThanOrEqual(0.45);
    expect(hasReachedWatchedThreshold(tracker, 0.45)).toBe(true);
  });
});
