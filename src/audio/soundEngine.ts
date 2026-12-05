// Procedural Web Audio synthesizer for tactile UI effects, boot sequence, nocturnal ambience,
// and original non-copyrighted simulated character dialogue chatter ("Simlish-inspired").
// Zero external audio dependencies; cleanly stops active chatter nodes when paused or closed.

import type { DialogueMood } from '../types/game';

interface AudioConfig {
  audioEnabled: boolean;
  masterVolume?: number;
  volume: number;
  ambienceEnabled: boolean;
  ambienceVolume: number;
  videoAudioEnabled?: boolean;
  dialogueAudioEnabled?: boolean;
  musicAudioEnabled?: boolean;
  musicVolume?: number;
}

class SoundEngine {
  private ctx: AudioContext | null = null;
  private userUnlocked = false;
  private autoUnlockInstalled = false;
  private ambiencePending = false;
  private enabled = true;
  private masterVolume = 0.85;
  private volume = 0.45;
  private ambienceEnabled = true;
  private ambienceVolume = 0.3;
  private videoAudioEnabled = true;
  private dialogueAudioEnabled = true;
  private musicAudioEnabled = true;
  private musicVolume = 0.55;
  private videoGain = 1.0;

  private ambienceSource: AudioBufferSourceNode | null = null;
  private ambienceGain: GainNode | null = null;
  private ambienceHumOsc: OscillatorNode | null = null;

  private chatterTimer: number | null = null;
  private activeChatterNodes: Set<AudioNode> = new Set();
  private introTimeouts: number[] = [];
  private activeIntroNodes: Set<AudioNode> = new Set();

  constructor() {
    this.installAutoUnlock();
  }

  private installAutoUnlock() {
    if (this.autoUnlockInstalled || typeof window === 'undefined') return;
    this.autoUnlockInstalled = true;
    const onGesture = () => {
      window.removeEventListener('pointerdown', onGesture, true);
      window.removeEventListener('keydown', onGesture, true);
      this.unlockAudioContext();
    };
    window.addEventListener('pointerdown', onGesture, { once: true, capture: true });
    window.addEventListener('keydown', onGesture, { once: true, capture: true });
  }

  public isAudioUnlocked(): boolean {
    return this.userUnlocked;
  }

  public setVideoVolume(level: number) {
    this.videoGain = Math.max(0, Math.min(1, level));
    if (this.videoGain <= 0.01) {
      this.stopDialogueChatter();
    }
  }

  private effectiveSfxGain(): number {
    return this.masterVolume * this.volume;
  }

  private effectiveMusicGain(): number {
    return this.masterVolume * this.musicVolume;
  }

  private effectiveAmbienceGain(): number {
    return this.masterVolume * this.ambienceVolume * 0.06;
  }

  public configure(
    enabledOrConfig: boolean | AudioConfig,
    volume = this.volume,
    ambienceEnabled = this.ambienceEnabled,
    ambienceVolume = this.ambienceVolume
  ) {
    if (typeof enabledOrConfig === 'object') {
      this.enabled = enabledOrConfig.audioEnabled;
      if (enabledOrConfig.masterVolume !== undefined) {
        this.masterVolume = Math.max(0, Math.min(1, enabledOrConfig.masterVolume));
      }
      this.volume = Math.max(0, Math.min(1, enabledOrConfig.volume));
      this.ambienceEnabled = enabledOrConfig.ambienceEnabled;
      this.ambienceVolume = Math.max(0, Math.min(1, enabledOrConfig.ambienceVolume));
      if (enabledOrConfig.videoAudioEnabled !== undefined) {
        this.videoAudioEnabled = enabledOrConfig.videoAudioEnabled;
      }
      if (enabledOrConfig.dialogueAudioEnabled !== undefined) {
        this.dialogueAudioEnabled = enabledOrConfig.dialogueAudioEnabled;
      }
      if (enabledOrConfig.musicAudioEnabled !== undefined) {
        this.musicAudioEnabled = enabledOrConfig.musicAudioEnabled;
      }
      if (enabledOrConfig.musicVolume !== undefined) {
        this.musicVolume = Math.max(0, Math.min(1, enabledOrConfig.musicVolume));
      }
    } else {
      this.enabled = enabledOrConfig;
      this.volume = Math.max(0, Math.min(1, volume));
      this.ambienceEnabled = ambienceEnabled;
      this.ambienceVolume = Math.max(0, Math.min(1, ambienceVolume));
    }

    if (this.ambienceGain && this.ctx) {
      const target =
        this.enabled && this.ambienceEnabled && this.effectiveAmbienceGain() > 0.0005
          ? this.effectiveAmbienceGain()
          : 0.0001;
      this.ambienceGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.2);
    }

    if (!this.enabled || !this.videoAudioEnabled || !this.dialogueAudioEnabled || this.masterVolume <= 0.01) {
      this.stopDialogueChatter();
    }
    if (!this.enabled || this.masterVolume <= 0.01 || this.volume <= 0.01) {
      this.stopOpeningAudio();
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    this.installAutoUnlock();
    if (!this.userUnlocked && !this.ctx) {
      return null;
    }

    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public startAmbience() {
    if (!this.enabled || !this.ambienceEnabled || this.masterVolume <= 0.01 || this.ambienceVolume <= 0.01) {
      this.ambiencePending = false;
      return;
    }
    const ctx = this.ensureContext();
    if (!ctx) {
      this.ambiencePending = true;
      return;
    }
    this.ambiencePending = false;
    if (this.ambienceSource) return;

    const bufferSize = ctx.sampleRate * 3;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.025 * white) / 1.025;
      lastOut = data[i];
      data[i] *= 2.5;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(420, ctx.currentTime);

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterGain.gain.linearRampToValueAtTime(
      Math.max(0.0005, this.effectiveAmbienceGain()),
      ctx.currentTime + 1.2
    );

    const hum = ctx.createOscillator();
    hum.type = 'sine';
    hum.frequency.setValueAtTime(62, ctx.currentTime);
    const humGain = ctx.createGain();
    humGain.gain.setValueAtTime(0.14, ctx.currentTime);

    noise.connect(filter);
    filter.connect(masterGain);
    hum.connect(humGain);
    humGain.connect(masterGain);
    masterGain.connect(ctx.destination);

    noise.start();
    hum.start();

    this.ambienceSource = noise;
    this.ambienceHumOsc = hum;
    this.ambienceGain = masterGain;
  }

  public stopAmbience() {
    this.ambiencePending = false;
    try {
      this.ambienceSource?.stop();
      this.ambienceHumOsc?.stop();
    } catch {
      // Ignore already stopped
    }
    this.ambienceSource = null;
    this.ambienceHumOsc = null;
    this.ambienceGain = null;
  }

  private tone(
    freq: number,
    durationSec: number,
    type: OscillatorType = 'sine',
    gainMultiplier = 0.14,
    delaySec = 0,
    endFreq?: number,
    channel: 'sfx' | 'music' = 'sfx'
  ) {
    const channelGain = channel === 'music' ? this.effectiveMusicGain() : this.effectiveSfxGain();
    if (!this.enabled || channelGain <= 0.005) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + durationSec);
    }

    const peakGain = Math.max(0.001, channelGain * gainMultiplier);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peakGain, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + durationSec + 0.02);
  }

  public playMenuHover() {
    this.tone(410, 0.03, 'sine', 0.04, 0, 440);
  }

  public playClick() {
    this.tone(540, 0.04, 'triangle', 0.08, 0, 390);
  }

  public playKeystroke() {
    this.tone(240 + Math.random() * 60, 0.025, 'square', 0.025, 0, 140);
  }

  public playPowerOn() {
    this.tone(110, 0.25, 'sine', 0.1, 0, 220);
    this.tone(587.33, 0.14, 'sine', 0.1, 0.25);
    this.tone(880, 0.22, 'sine', 0.11, 0.36);
  }

  public playWindowOpen() {
    this.tone(360, 0.08, 'sine', 0.07, 0, 520);
  }

  public playWindowClose() {
    this.tone(480, 0.07, 'sine', 0.06, 0, 300);
  }

  public playDiscovery() {
    this.tone(587.33, 0.11, 'sine', 0.11, 0);
    this.tone(880, 0.16, 'sine', 0.1, 0.065);
  }

  public playPin() {
    this.tone(640, 0.07, 'triangle', 0.09, 0, 780);
  }

  public playScan() {
    this.tone(440, 0.06, 'sine', 0.06, 0);
    this.tone(554.37, 0.06, 'sine', 0.06, 0.05);
    this.tone(659.25, 0.11, 'sine', 0.08, 0.1);
  }

  public playContradiction() {
    this.tone(480, 0.09, 'triangle', 0.1, 0);
    this.tone(720, 0.16, 'triangle', 0.11, 0.075);
  }

  public playVerdict(isSuccess: boolean) {
    if (isSuccess) {
      this.tone(523.25, 0.14, 'sine', 0.12, 0);
      this.tone(659.25, 0.14, 'sine', 0.12, 0.09);
      this.tone(783.99, 0.28, 'sine', 0.13, 0.18);
    } else {
      this.tone(330, 0.16, 'triangle', 0.1, 0, 280);
      this.tone(246.94, 0.25, 'triangle', 0.1, 0.12, 200);
    }
  }

  public playAchievement() {
    this.tone(659.25, 0.1, 'sine', 0.11, 0);
    this.tone(880, 0.1, 'sine', 0.11, 0.08);
    this.tone(1174.66, 0.24, 'sine', 0.12, 0.16);
  }

  public playNotification() {
    this.tone(523.25, 0.08, 'sine', 0.075, 0);
    this.tone(698.46, 0.14, 'sine', 0.07, 0.07);
  }

  public playPaperRustle() {
    const sfxGain = this.effectiveSfxGain();
    if (!this.enabled || sfxGain <= 0.005) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const dur = 0.09;
    const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < ch.length; i++) {
      const env = Math.sin((i / ch.length) * Math.PI);
      ch[i] = (Math.random() * 2 - 1) * env * 0.45;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1900, ctx.currentTime);
    filter.Q.setValueAtTime(1.1, ctx.currentTime);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(Math.max(0.001, sfxGain * 0.14), ctx.currentTime);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start();
  }

  public playStampThud() {
    this.tone(135, 0.08, 'triangle', 0.18, 0, 62);
    this.tone(240, 0.04, 'sine', 0.08, 0.015, 110);
  }

  public playCeramicClink() {
    this.tone(1480, 0.09, 'sine', 0.06, 0, 1420);
    this.tone(2160, 0.07, 'sine', 0.04, 0.015, 2080);
  }

  public playVideoMoodCue(mood: 'tech' | 'chill' | 'maker' | 'alert' | 'gaming' | 'comedy') {
    if (!this.enabled || !this.videoAudioEnabled || !this.musicAudioEnabled || this.videoGain <= 0.01) return;
    const scale = this.videoGain;
    if (mood === 'chill') {
      this.tone(293.66, 0.35, 'sine', 0.04 * scale, 0, undefined, 'music');
    } else if (mood === 'maker') {
      this.tone(392, 0.12, 'triangle', 0.045 * scale, 0, 440, 'music');
    } else if (mood === 'alert') {
      this.tone(493.88, 0.1, 'sine', 0.05 * scale, 0, undefined, 'music');
    } else if (mood === 'gaming') {
      this.tone(523.25, 0.08, 'square', 0.03 * scale, 0, undefined, 'music');
      this.tone(659.25, 0.1, 'square', 0.03 * scale, 0.07, undefined, 'music');
    } else if (mood === 'comedy') {
      this.tone(392, 0.08, 'triangle', 0.045 * scale, 0, 523.25, 'music');
    } else {
      this.tone(349.23, 0.14, 'sine', 0.04 * scale, 0, undefined, 'music');
    }
  }

  /**
   * Plays a short sequence of original, procedural pseudo-speech vocalizations ("syllable chatter").
   * Uses a formant bandpass filter + gentle pitch contour so it reads as playful game dialogue
   * without using copyrighted assets or harsh square beeps.
   */
  public playDialogueChatter(mood: DialogueMood = 'casual', speakerKey = 'host') {
    this.stopDialogueChatter();
    if (
      !this.enabled ||
      !this.videoAudioEnabled ||
      !this.dialogueAudioEnabled ||
      this.volume <= 0.01
    ) {
      return;
    }

    const ctx = this.ensureContext();
    if (!ctx) return;

    // Deterministic subtle voice pitch offset per speaker
    let hash = 0;
    for (let i = 0; i < speakerKey.length; i++) {
      hash = (hash * 31 + speakerKey.charCodeAt(i)) >>> 0;
    }
    const basePitch = 165 + (hash % 75);

    const moodProfile: Record<
      DialogueMood,
      { syllables: number; tempoMs: number; span: number; formantHz: number; riseEnd: boolean }
    > = {
      casual: { syllables: 4, tempoMs: 135, span: 28, formantHz: 920, riseEnd: false },
      excited: { syllables: 5, tempoMs: 105, span: 55, formantHz: 1180, riseEnd: true },
      serious: { syllables: 4, tempoMs: 160, span: 16, formantHz: 740, riseEnd: false },
      humor: { syllables: 5, tempoMs: 115, span: 68, formantHz: 1080, riseEnd: true },
      curious: { syllables: 4, tempoMs: 140, span: 42, formantHz: 1020, riseEnd: true },
    };

    const profile = moodProfile[mood] ?? moodProfile.casual;
    let step = 0;

    const triggerSyllable = () => {
      if (
        !this.enabled ||
        !this.videoAudioEnabled ||
        !this.dialogueAudioEnabled ||
        step >= profile.syllables
      ) {
        this.stopDialogueChatter();
        return;
      }

      const now = ctx.currentTime;
      const dur = 0.075 + (step % 2) * 0.02;
      const contour =
        profile.riseEnd && step === profile.syllables - 1
          ? profile.span * 0.85
          : ((step * 17 + hash) % profile.span) - profile.span * 0.35;
      const pitch = Math.max(125, basePitch + contour);

      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(pitch, now);
      osc.frequency.exponentialRampToValueAtTime(
        Math.max(115, pitch * (profile.riseEnd && step === profile.syllables - 1 ? 1.18 : 0.92)),
        now + dur
      );

      const formant = ctx.createBiquadFilter();
      formant.type = 'bandpass';
      formant.frequency.setValueAtTime(
        profile.formantHz + (step % 3) * 140,
        now
      );
      formant.Q.setValueAtTime(3.2, now);

      const gain = ctx.createGain();
      const peak = Math.max(0.001, this.effectiveSfxGain() * 0.055 * this.videoGain);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(peak, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      osc.connect(formant);
      formant.connect(gain);
      gain.connect(ctx.destination);

      this.activeChatterNodes.add(osc);
      osc.onended = () => {
        this.activeChatterNodes.delete(osc);
      };

      osc.start(now);
      osc.stop(now + dur + 0.015);
      step += 1;
    };

    triggerSyllable();
    this.chatterTimer = window.setInterval(triggerSyllable, profile.tempoMs);
  }

  public stopDialogueChatter() {
    if (this.chatterTimer !== null && typeof window !== 'undefined') {
      window.clearInterval(this.chatterTimer);
      this.chatterTimer = null;
    }
    this.activeChatterNodes.forEach((node) => {
      try {
        if ('stop' in node && typeof (node as OscillatorNode).stop === 'function') {
          (node as OscillatorNode).stop();
        }
        node.disconnect();
      } catch {
        // Ignore already finished oscillators
      }
    });
    this.activeChatterNodes.clear();
  }

  /**
   * Unlocks Web Audio on user interaction so AudioContext is only constructed after a valid gesture.
   */
  public unlockAudioContext() {
    this.userUnlocked = true;
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      void ctx.resume().catch(() => {});
    }
    if (this.ambiencePending) {
      this.startAmbience();
    }
  }

  private scheduleIntroNode(
    freq: number,
    durationSec: number,
    type: OscillatorType,
    gainMultiplier: number,
    delaySec: number,
    endFreq?: number,
    channel: 'sfx' | 'music' = 'music'
  ) {
    const mult = channel === 'music' ? this.effectiveMusicGain() : this.effectiveSfxGain();
    if (!this.enabled || mult <= 0.005) return;
    if (channel === 'music' && !this.musicAudioEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || ctx.state === 'suspended') return;

    const now = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + durationSec);
    }

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1650, now);

    const peak = Math.max(0.001, mult * gainMultiplier);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peak, now + Math.min(0.075, durationSec * 0.25));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    this.activeIntroNodes.add(osc);
    this.activeIntroNodes.add(gain);
    osc.onended = () => {
      this.activeIntroNodes.delete(osc);
      this.activeIntroNodes.delete(gain);
    };

    osc.start(now);
    osc.stop(now + durationSec + 0.03);
  }

  /**
   * Warm, atmospheric Web Audio cues synchronized with the Você Clicaria? opening sequence.
   */
  public playOpeningCue(stage: 'ping' | 'pause' | 'question' | 'workspace' | 'boot' | 'ready') {
    if (!this.enabled || this.masterVolume <= 0.01) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const runCue = () => {
      if (!this.enabled || this.masterVolume <= 0.01) return;
      if (stage === 'workspace') {
        this.scheduleIntroNode(146.83, 1.35, 'sine', 0.05, 0, undefined, 'music');
        this.scheduleIntroNode(220.0, 1.2, 'triangle', 0.03, 0.14, undefined, 'music');
      } else if (stage === 'ping') {
        this.scheduleIntroNode(659.25, 0.14, 'sine', 0.065, 0, undefined, 'sfx');
        this.scheduleIntroNode(987.77, 0.24, 'sine', 0.07, 0.085, undefined, 'sfx');
      } else if (stage === 'pause') {
        this.scheduleIntroNode(440.0, 0.12, 'triangle', 0.055, 0, 523.25, 'sfx');
        this.scheduleIntroNode(587.33, 0.22, 'sine', 0.045, 0.12, undefined, 'sfx');
      } else if (stage === 'boot') {
        this.scheduleIntroNode(329.63, 0.15, 'sine', 0.05, 0, undefined, 'sfx');
        this.scheduleIntroNode(440.0, 0.2, 'sine', 0.05, 0.09, undefined, 'sfx');
        this.scheduleIntroNode(587.33, 0.28, 'sine', 0.055, 0.19, undefined, 'sfx');
      } else if (stage === 'question' || stage === 'ready') {
        this.scheduleIntroNode(261.63, 0.85, 'sine', 0.055, 0, undefined, 'music');
        this.scheduleIntroNode(329.63, 0.9, 'sine', 0.04, 0.08, undefined, 'music');
        this.scheduleIntroNode(392.0, 0.95, 'triangle', 0.038, 0.16, undefined, 'music');
      }
    };

    if (ctx.state === 'suspended') {
      void ctx
        .resume()
        .then(() => {
          runCue();
        })
        .catch(() => {});
    } else {
      runCue();
    }
  }

  /**
   * Distinct physical display activation sound: mechanical bezel switch + gentle panel backlight swell.
   */
  public playMonitorPowerOn() {
    if (!this.enabled || this.effectiveSfxGain() <= 0.005) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const trigger = () => {
      if (!this.enabled || this.effectiveSfxGain() <= 0.005) return;
      this.scheduleIntroNode(175, 0.042, 'triangle', 0.095, 0, 88, 'sfx');
      this.scheduleIntroNode(130.81, 0.45, 'sine', 0.08, 0.05, 261.63, 'sfx');
      this.scheduleIntroNode(523.25, 0.28, 'sine', 0.04, 0.19, undefined, 'sfx');
    };

    if (ctx.state === 'suspended') {
      void ctx
        .resume()
        .then(() => {
          trigger();
        })
        .catch(() => {});
    } else {
      trigger();
    }
  }

  public stopOpeningAudio() {
    if (typeof window !== 'undefined') {
      this.introTimeouts.forEach((id) => window.clearTimeout(id));
    }
    this.introTimeouts = [];
    this.activeIntroNodes.forEach((node) => {
      try {
        if ('stop' in node && typeof (node as OscillatorNode).stop === 'function') {
          (node as OscillatorNode).stop();
        }
        node.disconnect();
      } catch {
        // Ignore already stopped or disconnected nodes
      }
    });
    this.activeIntroNodes.clear();
  }

  /* ---------------- Smartphone Procedural SFX ---------------- */

  public playPhoneOpen() {
    this.tone(420, 0.055, 'sine', 0.06, 0, 640);
    this.tone(760, 0.07, 'sine', 0.045, 0.035, 880);
  }

  public playPhoneClose() {
    this.tone(520, 0.055, 'sine', 0.05, 0, 310);
  }

  public playPhoneTap() {
    this.tone(680, 0.032, 'triangle', 0.05, 0, 520);
  }

  public playPhoneAlert() {
    this.tone(783.99, 0.075, 'sine', 0.075, 0);
    this.tone(1046.5, 0.14, 'sine', 0.08, 0.065);
  }

  public playPhoneDial() {
    this.tone(440, 0.14, 'sine', 0.06, 0);
    this.tone(480, 0.14, 'sine', 0.045, 0.02);
  }

  /* ---------------- Investigation Notebook Procedural SFX ---------------- */

  public playNotebookOpen() {
    this.playPaperRustle();
    this.tone(330, 0.08, 'sine', 0.055, 0.02, 440);
  }

  public playNotebookClose() {
    this.tone(392, 0.07, 'sine', 0.05, 0, 261.63);
  }

  public playNotebookPage() {
    this.playPaperRustle();
    this.tone(520, 0.035, 'triangle', 0.035, 0.015, 620);
  }

  public playObjectiveComplete() {
    this.tone(587.33, 0.08, 'sine', 0.085, 0);
    this.tone(783.99, 0.14, 'sine', 0.09, 0.065);
  }

  public playLampToggle(isOn: boolean) {
    if (isOn) {
      this.tone(290, 0.038, 'triangle', 0.095, 0, 420);
      this.tone(180, 0.09, 'sine', 0.05, 0.025, 240);
    } else {
      this.tone(240, 0.038, 'triangle', 0.08, 0, 140);
    }
  }

  public playWindowSnap() {
    this.tone(420, 0.045, 'triangle', 0.06, 0, 620);
  }

  /* ---------------- Phase 3B Ecosystem SFX ---------------- */

  public playVoiceNote(seed = 1) {
    if (!this.enabled || this.effectiveSfxGain() <= 0.005) return;
    const base = 185 + ((seed % 5) * 18);
    this.tone(base, 0.09, 'triangle', 0.055, 0, base * 1.18);
    this.tone(base * 1.15, 0.11, 'sine', 0.05, 0.12, base * 0.96);
    this.tone(base * 1.05, 0.09, 'triangle', 0.048, 0.27, base * 1.24);
    this.tone(base * 0.92, 0.12, 'sine', 0.045, 0.4, base * 1.02);
  }

  public playSnapShutter() {
    this.tone(920, 0.025, 'square', 0.04, 0, 420);
    this.tone(640, 0.045, 'triangle', 0.055, 0.03, 840);
  }

  public playSnapExpire() {
    this.tone(540, 0.08, 'sine', 0.05, 0, 220);
  }

  public playPostChirp() {
    this.tone(523.25, 0.045, 'sine', 0.05, 0, 659.25);
    this.tone(783.99, 0.065, 'sine', 0.045, 0.045, 880);
  }
}

export const soundEngine = new SoundEngine();
