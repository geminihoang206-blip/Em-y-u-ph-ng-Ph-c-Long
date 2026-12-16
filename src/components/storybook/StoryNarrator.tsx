import React from 'react';
import { BookOpen, Pause, Play, RotateCcw, Square, Volume2 } from 'lucide-react';
import { ttsService } from '../../services/tts';
import { StoryBookData } from '../../types/education';
import { useTtsState } from '../AudioControls';
import { buildSceneSpeechText } from './StoryScene';

interface StoryNarratorProps {
  story: StoryBookData;
  currentSceneIndex: number;
  onSceneAutoAdvance: (sceneIndex: number) => void;
  onModeSingleScene: () => void;
}

export const StoryNarrator: React.FC<StoryNarratorProps> = ({
  story,
  currentSceneIndex,
  onSceneAutoAdvance,
  onModeSingleScene,
}) => {
  const tts = useTtsState();
  const fullTrackId = `story-full-${story.id}`;
  const isFullPlaying = tts.activeTrackId === fullTrackId && tts.status === 'playing';
  const isFullPaused = tts.activeTrackId === fullTrackId && tts.status === 'paused';

  const startFullStory = (fromSceneIndex = 0) => {
    onModeSingleScene();
    const segments = story.scenes.map((s) => buildSceneSpeechText(s));
    ttsService.speak(segments, {
      trackId: fullTrackId,
      audioUrl: story.fullAudioUrl,
      startIndex: fromSceneIndex,
      onSegmentChange: (idx) => {
        onSceneAutoAdvance(idx);
      },
    });
  };

  const speakCurrentScene = () => {
    const scene = story.scenes[currentSceneIndex];
    if (!scene) return;
    ttsService.speak(buildSceneSpeechText(scene), {
      trackId: `story-${story.id}-scene-${scene.id}`,
      audioUrl: scene.audioUrl,
    });
  };

  return (
    <div className="rounded-2xl bg-sky-50 border border-sky-200 p-4 space-y-3">
      <div className="flex flex-wrap items-center gap-2.5">
        {!isFullPlaying && !isFullPaused ? (
          <button
            type="button"
            disabled={!tts.supported}
            onClick={() => startFullStory(0)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-extrabold text-xs sm:text-sm cursor-pointer disabled:opacity-50 whitespace-nowrap"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>NGHE KỂ CHUYỆN</span>
          </button>
        ) : isFullPlaying ? (
          <button
            type="button"
            onClick={() => ttsService.pause()}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-extrabold text-xs sm:text-sm cursor-pointer whitespace-nowrap"
          >
            <Pause className="w-4 h-4" />
            <span>TẠM DỪNG</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => ttsService.resume()}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm cursor-pointer whitespace-nowrap"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>TIẾP TỤC</span>
          </button>
        )}

        <button
          type="button"
          disabled={!tts.supported}
          onClick={() => startFullStory(0)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white hover:bg-sky-100 text-sky-900 border border-sky-200 font-bold text-xs sm:text-sm cursor-pointer disabled:opacity-50 whitespace-nowrap"
        >
          <RotateCcw className="w-4 h-4" />
          <span>NGHE LẠI</span>
        </button>

        <button
          type="button"
          disabled={!tts.supported}
          onClick={speakCurrentScene}
          className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm cursor-pointer disabled:opacity-50 whitespace-nowrap"
        >
          <BookOpen className="w-4 h-4" />
          <span>NGHE TỪNG TRANH</span>
        </button>

        <button
          type="button"
          disabled={!tts.supported}
          onClick={speakCurrentScene}
          className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 border border-amber-300 font-bold text-xs sm:text-sm cursor-pointer disabled:opacity-50 whitespace-nowrap"
        >
          <Volume2 className="w-4 h-4" />
          <span>ĐỌC LẠI ĐOẠN NÀY</span>
        </button>

        {(isFullPlaying || isFullPaused) && (
          <button
            type="button"
            onClick={() => ttsService.stop()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-rose-100 text-rose-800 font-bold text-xs sm:text-sm cursor-pointer whitespace-nowrap"
          >
            <Square className="w-4 h-4 fill-current" />
            <span>DỪNG</span>
          </button>
        )}
      </div>

      {!tts.supported && (
        <p className="text-xs text-amber-800">
          Trình duyệt không hỗ trợ đọc tự động. Bé có thể xem tranh và đọc chữ cùng ba mẹ hoặc cô giáo.
        </p>
      )}
    </div>
  );
};
