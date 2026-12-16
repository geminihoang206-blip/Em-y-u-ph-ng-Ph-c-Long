import React from 'react';
import { Volume2 } from 'lucide-react';
import { StorySceneData } from '../../types/education';
import { AudioButton, useTtsState } from '../AudioControls';
import { StorySceneIllustration } from './StorySceneIllustration';

interface StorySceneProps {
  storyId: string;
  scene: StorySceneData;
  totalScenes: number;
  isNarratingFullStory: boolean;
  onReplayScene: () => void;
}

export function buildSceneSpeechText(scene: StorySceneData): string {
  const dialogueText = scene.dialogues
    .map((d) => `${d.speaker} nói: ${d.text}`)
    .join('. ');
  return `${scene.title}. ${scene.narrative}${dialogueText ? `. ${dialogueText}` : ''}`;
}

export const StoryScene: React.FC<StorySceneProps> = ({
  storyId,
  scene,
  totalScenes,
  isNarratingFullStory,
  onReplayScene,
}) => {
  const tts = useTtsState();
  const sceneTrackId = `story-${storyId}-scene-${scene.id}`;
  const isPlayingThisScene =
    (tts.activeTrackId === sceneTrackId && tts.status === 'playing') ||
    (isNarratingFullStory &&
      tts.activeTrackId === `story-full-${storyId}` &&
      tts.status === 'playing');

  const sceneSpeech = buildSceneSpeechText(scene);

  return (
    <article
      className={`rounded-3xl border p-5 sm:p-6 space-y-5 transition-colors ${
        isPlayingThisScene
          ? 'bg-amber-50/70 border-amber-400 shadow-sm'
          : 'bg-white border-sky-200'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold text-sky-700 tabular-nums">
            Tranh {scene.sceneNumber}/{totalScenes}
          </p>
          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-0.5">
            {scene.title}
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <AudioButton
            text={sceneSpeech}
            trackId={sceneTrackId}
            audioUrl={scene.audioUrl}
            label="NGHE KỂ"
            activeLabel="ĐANG KỂ..."
            variant="primary"
          />
          <button
            type="button"
            onClick={onReplayScene}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 border border-amber-300 text-xs sm:text-sm font-extrabold cursor-pointer whitespace-nowrap"
          >
            <Volume2 className="w-4 h-4" />
            <span>ĐỌC LẠI ĐOẠN NÀY</span>
          </button>
        </div>
      </div>

      {/* Large Scene Illustration */}
      <StorySceneIllustration
        preset={scene.illustrationPreset}
        customImageUrl={scene.customImageUrl}
        mood={scene.mood}
        title={scene.title}
        className="w-full"
      />

      {/* Narrative + Dialogues */}
      <div className="space-y-3">
        <p
          className={`text-base sm:text-lg leading-relaxed p-4 rounded-2xl border ${
            isPlayingThisScene
              ? 'bg-white border-amber-300 text-slate-950 font-semibold'
              : 'bg-sky-50/60 border-sky-100 text-slate-800 font-medium'
          }`}
        >
          {scene.narrative}
        </p>

        {scene.dialogues.length > 0 && (
          <div className="space-y-2">
            {scene.dialogues.map((d, idx) => (
              <div
                key={idx}
                className="flex items-start justify-between gap-3 p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200"
              >
                <p className="text-sm sm:text-base text-slate-900 leading-relaxed">
                  <strong className="text-emerald-800">{d.speaker}:</strong> &ldquo;{d.text}&rdquo;
                </p>
                <AudioButton
                  text={`${d.speaker} nói: ${d.text}`}
                  trackId={`${sceneTrackId}-dlg-${idx}`}
                  label="Nghe câu nói"
                  variant="icon"
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </article>
  );
};
