import { SpeechSpeed } from '../types/education';

export type PlaybackStatus = 'idle' | 'playing' | 'paused';

export interface TtsStateSnapshot {
  status: PlaybackStatus;
  supported: boolean;
  hasVietnameseVoice: boolean;
  activeVoiceName: string | null;
  speed: SpeechSpeed;
  volume: number;
  activeTrackId: string | null;
  currentSegmentIndex: number;
}

type Listener = (snapshot: TtsStateSnapshot) => void;

const SPEED_RATES: Record<SpeechSpeed, number> = {
  slow: 0.76,
  normal: 0.9, // Slightly slower than 1.0 by default for Grade 1 students
  fast: 1.12,
};

const FEMALE_VI_VOICE_HINTS = [
  'hoaimy',
  'linh',
  'mai',
  'lan',
  'huong',
  'my',
  'chi',
  'google tiếng việt',
  'tieng viet',
  'female',
  'nu',
];

function cleanTextForSpeech(text: string): string {
  return text
    .replace(/[`*_#<>[\]]/g, ' ')
    .replace(/\s*·\s*/g, ', ')
    .replace(/\s+/g, ' ')
    .trim();
}

class VietnameseTtsService {
  private listeners = new Set<Listener>();
  private status: PlaybackStatus = 'idle';
  private speed: SpeechSpeed = 'normal';
  private volume = 1.0;
  private activeTrackId: string | null = null;
  private currentSegmentIndex = -1;
  private segments: string[] = [];
  private activeAudioEl: HTMLAudioElement | null = null;
  private onSegmentChangeCb: ((idx: number) => void) | null = null;
  private onCompleteCb: (() => void) | null = null;
  private sessionToken = 0;

  private voices: SpeechSynthesisVoice[] = [];
  private selectedVoice: SpeechSynthesisVoice | null = null;
  private hasVietnameseVoice = false;

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.refreshVoices();
      window.speechSynthesis.addEventListener?.('voiceschanged', () => {
        this.refreshVoices();
      });
    }
  }

  private refreshVoices(): void {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const all = window.speechSynthesis.getVoices();
    if (!all || all.length === 0) return;

    this.voices = all;
    const viVoices = all.filter((v) => v.lang.toLowerCase().startsWith('vi'));
    this.hasVietnameseVoice = viVoices.length > 0;

    if (viVoices.length > 0) {
      const preferredFemale = viVoices.find((v) => {
        const lower = v.name.toLowerCase();
        return FEMALE_VI_VOICE_HINTS.some((hint) => lower.includes(hint));
      });
      this.selectedVoice = preferredFemale || viVoices[0];
    } else {
      this.selectedVoice = null;
    }

    this.emit();
  }

  public isSupported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }

  public getSnapshot(): TtsStateSnapshot {
    return {
      status: this.status,
      supported: this.isSupported(),
      hasVietnameseVoice: this.hasVietnameseVoice,
      activeVoiceName: this.selectedVoice?.name || null,
      speed: this.speed,
      volume: this.volume,
      activeTrackId: this.activeTrackId,
      currentSegmentIndex: this.currentSegmentIndex,
    };
  }

  public subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener(this.getSnapshot());
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emit(): void {
    const snap = this.getSnapshot();
    this.listeners.forEach((fn) => fn(snap));
  }

  public setSpeed(speed: SpeechSpeed): void {
    this.speed = speed;
    if (this.activeAudioEl) {
      this.activeAudioEl.playbackRate = SPEED_RATES[speed];
    }
    this.emit();
  }

  public setVolume(volume: number): void {
    const clamped = Math.max(0, Math.min(1, volume));
    this.volume = clamped;
    if (this.activeAudioEl) {
      this.activeAudioEl.volume = clamped;
    }
    this.emit();
  }

  public stop(): void {
    this.sessionToken += 1;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (this.activeAudioEl) {
      this.activeAudioEl.pause();
      this.activeAudioEl.currentTime = 0;
      this.activeAudioEl = null;
    }
    this.status = 'idle';
    this.activeTrackId = null;
    this.currentSegmentIndex = -1;
    this.segments = [];
    this.onSegmentChangeCb = null;
    this.onCompleteCb = null;
    this.emit();
  }

  public pause(): void {
    if (this.status !== 'playing') return;
    if (this.activeAudioEl) {
      this.activeAudioEl.pause();
    } else if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.pause();
    }
    this.status = 'paused';
    this.emit();
  }

  public resume(): void {
    if (this.status !== 'paused') return;
    if (this.activeAudioEl) {
      this.activeAudioEl.play().catch(() => {});
    } else if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.resume();
    }
    this.status = 'playing';
    this.emit();
  }

  /**
   * Speak a single string or an array of segments sequentially with sentence highlight callbacks.
   * Always stops any prior playback to prevent overlapping audio.
   */
  public speak(
    input: string | string[],
    options?: {
      trackId?: string;
      audioUrl?: string;
      startIndex?: number;
      onSegmentChange?: (index: number) => void;
      onComplete?: () => void;
    }
  ): boolean {
    this.stop();
    const token = this.sessionToken;
    const trackId = options?.trackId || 'default';

    // Support optional pre-recorded Vietnamese audio URL (e.g. teacher-provided narration MP3)
    if (options?.audioUrl) {
      try {
        const audio = new Audio(options.audioUrl);
        audio.volume = this.volume;
        audio.playbackRate = SPEED_RATES[this.speed];
        this.activeAudioEl = audio;
        this.activeTrackId = trackId;
        this.status = 'playing';
        this.currentSegmentIndex = 0;
        this.onCompleteCb = options.onComplete || null;
        this.emit();

        audio.onended = () => {
          if (this.sessionToken !== token) return;
          const cb = this.onCompleteCb;
          this.stop();
          cb?.();
        };
        audio.onerror = () => {
          // Gracefully fall back to Web Speech API if custom audio URL fails
          if (this.sessionToken !== token) return;
          this.activeAudioEl = null;
          this.speakViaWebSpeech(input, token, trackId, options);
        };
        audio.play().catch(() => {
          if (this.sessionToken !== token) return;
          this.activeAudioEl = null;
          this.speakViaWebSpeech(input, token, trackId, options);
        });
        return true;
      } catch {
        // Fallback below
      }
    }

    return this.speakViaWebSpeech(input, token, trackId, options);
  }

  private speakViaWebSpeech(
    input: string | string[],
    token: number,
    trackId: string,
    options?: {
      startIndex?: number;
      onSegmentChange?: (index: number) => void;
      onComplete?: () => void;
    }
  ): boolean {
    if (!this.isSupported()) {
      return false;
    }

    const rawSegments = Array.isArray(input) ? input : [input];
    const cleaned = rawSegments.map(cleanTextForSpeech).filter(Boolean);
    if (cleaned.length === 0) return false;

    this.refreshVoices();

    this.segments = cleaned;
    this.activeTrackId = trackId;
    this.onSegmentChangeCb = options?.onSegmentChange || null;
    this.onCompleteCb = options?.onComplete || null;
    this.status = 'playing';

    const startIdx = Math.max(0, Math.min(cleaned.length - 1, options?.startIndex ?? 0));
    this.speakSegmentAt(startIdx, token);
    return true;
  }

  private speakSegmentAt(index: number, token: number): void {
    if (this.sessionToken !== token) return;
    if (index >= this.segments.length) {
      const done = this.onCompleteCb;
      this.stop();
      done?.();
      return;
    }

    this.currentSegmentIndex = index;
    this.onSegmentChangeCb?.(index);
    this.emit();

    const text = this.segments[index];
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'vi-VN';
    if (this.selectedVoice) {
      utterance.voice = this.selectedVoice;
    }
    utterance.rate = SPEED_RATES[this.speed];
    utterance.pitch = 1.04; // Warm, friendly tone
    utterance.volume = this.volume;

    utterance.onend = () => {
      if (this.sessionToken !== token) return;
      // Natural brief pause between sentences for Grade 1 comprehension
      setTimeout(() => {
        if (this.sessionToken !== token) return;
        this.speakSegmentAt(index + 1, token);
      }, 260);
    };

    utterance.onerror = () => {
      if (this.sessionToken !== token) return;
      this.stop();
    };

    window.speechSynthesis.speak(utterance);
  }
}

export const ttsService = new VietnameseTtsService();
