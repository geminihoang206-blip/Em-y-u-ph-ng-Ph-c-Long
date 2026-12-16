import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  Pause,
  Play,
  RotateCcw,
  Square,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ttsService, TtsStateSnapshot } from '../services/tts';
import { SpeechSpeed } from '../types/education';

export function useTtsState(): TtsStateSnapshot {
  const [snap, setSnap] = useState<TtsStateSnapshot>(() => ttsService.getSnapshot());
  useEffect(() => {
    return ttsService.subscribe(setSnap);
  }, []);
  return snap;
}

interface AudioButtonProps {
  text: string | string[];
  trackId: string;
  label?: string;
  activeLabel?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'primary' | 'soft' | 'amber' | 'icon';
  audioUrl?: string;
  onSegmentChange?: (index: number) => void;
  onComplete?: () => void;
  className?: string;
}

export const AudioButton: React.FC<AudioButtonProps> = ({
  text,
  trackId,
  label = 'NGHE ĐỌC BÀI',
  activeLabel = 'ĐANG ĐỌC...',
  size = 'md',
  variant = 'primary',
  audioUrl,
  onSegmentChange,
  onComplete,
  className = '',
}) => {
  const tts = useTtsState();
  const isThisTrack = tts.activeTrackId === trackId;
  const isPlaying = isThisTrack && tts.status === 'playing';
  const isPaused = isThisTrack && tts.status === 'paused';

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!tts.supported) return;
    if (isPlaying) {
      ttsService.pause();
    } else if (isPaused) {
      ttsService.resume();
    } else {
      ttsService.speak(text, {
        trackId,
        audioUrl,
        onSegmentChange,
        onComplete,
      });
    }
  };

  if (variant === 'icon') {
    return (
      <button
        type="button"
        onClick={handleClick}
        disabled={!tts.supported}
        title={tts.supported ? label : 'Trình duyệt không hỗ trợ đọc giọng nói'}
        aria-label={label}
        className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-colors shrink-0 cursor-pointer disabled:opacity-40 ${
          isPlaying
            ? 'bg-sky-600 text-white border-sky-600'
            : 'bg-sky-50 hover:bg-sky-100 text-sky-700 border-sky-200'
        } ${className}`}
      >
        {isPlaying ? <Pause className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
      </button>
    );
  }

  const sizeClass =
    size === 'lg'
      ? 'px-5 py-3 text-sm sm:text-base rounded-2xl'
      : size === 'sm'
      ? 'px-3 py-1.5 text-xs rounded-xl'
      : 'px-4 py-2.5 text-xs sm:text-sm rounded-xl';

  const variantClass =
    variant === 'amber'
      ? isPlaying
        ? 'bg-amber-500 text-slate-950 border-amber-500'
        : 'bg-amber-400 hover:bg-amber-500 text-slate-950 border-amber-400'
      : variant === 'soft'
      ? isPlaying
        ? 'bg-sky-600 text-white border-sky-600'
        : 'bg-sky-50 hover:bg-sky-100 text-sky-900 border-sky-200'
      : isPlaying
      ? 'bg-emerald-600 text-white border-emerald-600'
      : 'bg-sky-600 hover:bg-sky-700 text-white border-sky-600';

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={!tts.supported}
      className={`inline-flex items-center justify-center gap-2 font-extrabold border transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 ${sizeClass} ${variantClass} ${className}`}
    >
      {isPlaying ? (
        <>
          <Pause className="w-4 h-4 shrink-0" />
          <span>{activeLabel}</span>
        </>
      ) : isPaused ? (
        <>
          <Play className="w-4 h-4 shrink-0" />
          <span>TIẾP TỤC NGHE</span>
        </>
      ) : (
        <>
          <Volume2 className="w-4 h-4 shrink-0" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
};

interface SmartAudioPlayerProps {
  title: string;
  segments: string[];
  trackId: string;
  primaryLabel?: string;
  replayLabel?: string;
  audioUrl?: string;
  onSegmentChange?: (index: number) => void;
  onComplete?: () => void;
}

const SPEED_OPTIONS: { id: SpeechSpeed; label: string }[] = [
  { id: 'slow', label: 'Chậm' },
  { id: 'normal', label: 'Bình thường' },
  { id: 'fast', label: 'Nhanh' },
];

export const SmartAudioPlayer: React.FC<SmartAudioPlayerProps> = ({
  title,
  segments,
  trackId,
  primaryLabel = 'NGHE ĐỌC BÀI',
  replayLabel = 'NGHE LẠI TOÀN BÀI',
  audioUrl,
  onSegmentChange,
  onComplete,
}) => {
  const tts = useTtsState();
  const isThisTrack = tts.activeTrackId === trackId;
  const isPlaying = isThisTrack && tts.status === 'playing';
  const isPaused = isThisTrack && tts.status === 'paused';

  const startReading = () => {
    ttsService.speak(segments, {
      trackId,
      audioUrl,
      startIndex: 0,
      onSegmentChange,
      onComplete,
    });
  };

  if (!tts.supported) {
    return (
      <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 flex items-center gap-3 text-sm text-amber-950">
        <AlertCircle className="w-5 h-5 text-amber-700 shrink-0" />
        <span>
          Trình duyệt hiện tại không hỗ trợ đọc giọng nói tự động. Phụ huynh hoặc thầy cô có thể đọc
          trực tiếp cùng bé.
        </span>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-sky-50 border border-sky-200 p-4 sm:p-5 space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-sky-600 text-white flex items-center justify-center shrink-0">
            <Volume2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-sky-700 uppercase">Trình đọc hỗ trợ lớp 1</p>
            <p className="font-bold text-sm sm:text-base text-slate-900">{title}</p>
          </div>
        </div>

        {/* Large Touch-Friendly Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {!isThisTrack || tts.status === 'idle' ? (
            <button
              type="button"
              onClick={startReading}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-extrabold text-sm cursor-pointer whitespace-nowrap"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>{primaryLabel}</span>
            </button>
          ) : isPlaying ? (
            <button
              type="button"
              onClick={() => ttsService.pause()}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-extrabold text-sm cursor-pointer whitespace-nowrap"
            >
              <Pause className="w-4 h-4" />
              <span>TẠM DỪNG</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => ttsService.resume()}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm cursor-pointer whitespace-nowrap"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>TIẾP TỤC</span>
            </button>
          )}

          {isThisTrack && (
            <button
              type="button"
              onClick={() => {
                ttsService.stop();
                onSegmentChange?.(-1);
              }}
              aria-label="Dừng đọc"
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-2xl bg-white hover:bg-rose-50 text-rose-700 border border-rose-200 font-bold text-sm cursor-pointer whitespace-nowrap"
            >
              <Square className="w-4 h-4 fill-current" />
              <span>DỪNG</span>
            </button>
          )}

          <button
            type="button"
            onClick={startReading}
            className="inline-flex items-center gap-1.5 px-4 py-3 rounded-2xl bg-white hover:bg-sky-100 text-sky-800 border border-sky-200 font-bold text-sm cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{replayLabel}</span>
          </button>
        </div>
      </div>

      {/* Speed & Volume Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-sky-200/70">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-slate-700">Tốc độ đọc:</span>
          {SPEED_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => ttsService.setSpeed(opt.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                tts.speed === opt.id
                  ? 'bg-sky-600 text-white border-sky-600'
                  : 'bg-white text-slate-700 border-sky-200 hover:bg-sky-100'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => ttsService.setVolume(tts.volume > 0 ? 0 : 1)}
            aria-label={tts.volume > 0 ? 'Tắt tiếng đọc' : 'Bật tiếng đọc'}
            className="p-1.5 rounded-lg bg-white border border-sky-200 text-sky-700 cursor-pointer"
          >
            {tts.volume > 0 ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-rose-600" />}
          </button>
          <label className="text-xs font-bold text-slate-700" htmlFor={`vol-${trackId}`}>
            Âm lượng
          </label>
          <input
            id={`vol-${trackId}`}
            type="range"
            min={0}
            max={1}
            step={0.1}
            value={tts.volume}
            onChange={(e) => ttsService.setVolume(parseFloat(e.target.value))}
            className="w-24 accent-sky-600 cursor-pointer"
          />
        </div>
      </div>

      {!tts.hasVietnameseVoice && (
        <p className="text-xs text-slate-600">
          Lưu ý: Thiết bị chưa cài đặt riêng gói giọng nữ tiếng Việt (vi-VN), trình duyệt sẽ dùng
          giọng đọc hệ thống sẵn có.
        </p>
      )}
    </div>
  );
};

export const GlobalAudioToolbar: React.FC = () => {
  const tts = useTtsState();
  if (!tts.supported) return null;

  const isActive = tts.status === 'playing' || tts.status === 'paused';
  if (!isActive) return null;

  return (
    <div className="fixed bottom-4 right-4 z-40 rounded-2xl bg-white border border-sky-300 shadow-lg p-3 flex items-center gap-2.5 no-print">
      <Volume2 className="w-5 h-5 text-sky-600 shrink-0" />
      <span className="text-xs font-bold text-slate-800 whitespace-nowrap">
        {tts.status === 'playing' ? 'Đang đọc bài...' : 'Đã tạm dừng'}
      </span>
      {tts.status === 'playing' ? (
        <button
          type="button"
          onClick={() => ttsService.pause()}
          className="px-2.5 py-1.5 rounded-xl bg-amber-400 text-slate-950 text-xs font-bold cursor-pointer whitespace-nowrap"
        >
          Tạm dừng
        </button>
      ) : (
        <button
          type="button"
          onClick={() => ttsService.resume()}
          className="px-2.5 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-bold cursor-pointer whitespace-nowrap"
        >
          Tiếp tục
        </button>
      )}
      <button
        type="button"
        onClick={() => ttsService.stop()}
        className="px-2.5 py-1.5 rounded-xl bg-rose-100 text-rose-800 text-xs font-bold cursor-pointer whitespace-nowrap"
      >
        Dừng
      </button>
    </div>
  );
};
