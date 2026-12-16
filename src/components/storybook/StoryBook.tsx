import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Gamepad2,
  Layers,
  Play,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { ASSETS, SCHOOL_NAME } from '../../data/curriculum';
import { ttsService } from '../../services/tts';
import { StoryBookData } from '../../types/education';
import { soundFX } from '../../utils/sound';
import { AudioButton, SmartAudioPlayer } from '../AudioControls';
import { SafeImage } from '../Illustrations';
import { StoryNarrator } from './StoryNarrator';
import { StoryProgress } from './StoryProgress';
import { StoryQuiz } from './StoryQuiz';
import { StoryScene, buildSceneSpeechText } from './StoryScene';
import { StorySceneIllustration } from './StorySceneIllustration';

interface StoryBookProps {
  stories: StoryBookData[];
  initialStoryId?: string | null;
  completedStories: string[];
  onCompleteStory: (storyId: string) => void;
}

type StoryViewMode = 'cover' | 'reading' | 'all-scenes' | 'ending' | 'quiz';

export const StoryBook: React.FC<StoryBookProps> = ({
  stories,
  initialStoryId,
  completedStories,
  onCompleteStory,
}) => {
  const [activeStoryId, setActiveStoryId] = useState<string>(
    initialStoryId || stories[0]?.id || 'story-1'
  );
  const [mode, setMode] = useState<StoryViewMode>('cover');
  const [sceneIdx, setSceneIdx] = useState(0);

  useEffect(() => {
    if (initialStoryId && stories.some((s) => s.id === initialStoryId)) {
      setActiveStoryId(initialStoryId);
      setMode('cover');
      setSceneIdx(0);
    }
  }, [initialStoryId, stories]);

  const story = stories.find((s) => s.id === activeStoryId) || stories[0];
  if (!story) return null;

  const currentScene = story.scenes[sceneIdx] || story.scenes[0];

  const selectStory = (id: string) => {
    ttsService.stop();
    soundFX.playClick();
    setActiveStoryId(id);
    setMode('cover');
    setSceneIdx(0);
  };

  const startStoryNarration = () => {
    setMode('reading');
    setSceneIdx(0);
    const segments = story.scenes.map((s) => buildSceneSpeechText(s));
    ttsService.speak(segments, {
      trackId: `story-full-${story.id}`,
      audioUrl: story.fullAudioUrl,
      startIndex: 0,
      onSegmentChange: (idx) => setSceneIdx(idx),
    });
  };

  const replayCurrentScene = () => {
    if (!currentScene) return;
    ttsService.speak(buildSceneSpeechText(currentScene), {
      trackId: `story-${story.id}-scene-${currentScene.id}`,
      audioUrl: currentScene.audioUrl,
    });
  };

  const allStorySegments = story.scenes.map((s) => buildSceneSpeechText(s));

  return (
    <div className="space-y-6">
      {/* Header & Story Shelf */}
      <section className="rounded-3xl bg-white border border-sky-200 p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-sky-700">
              {SCHOOL_NAME} · Truyện tranh kể chuyện tương tác lớp 1
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              GÓC KỂ CHUYỆN CỦA BÉ
            </h1>
          </div>
          <AudioButton
            text="Chào mừng bé đến với Góc kể chuyện của bé! Hãy chọn một câu chuyện bên dưới và bấm Bắt đầu nghe kể nhé."
            trackId="story-corner-intro"
            label="NGHE HƯỚNG DẪN"
            variant="soft"
          />
        </div>

        {/* 6-Story Shelf */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {stories.map((item) => {
            const selected = item.id === story.id;
            const done = completedStories.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectStory(item.id)}
                className={`p-3.5 rounded-2xl border text-left transition-colors cursor-pointer flex items-center gap-3 ${
                  selected
                    ? 'bg-sky-600 border-sky-600 text-white'
                    : 'bg-sky-50/70 border-sky-200 hover:bg-sky-100/70 text-slate-900'
                }`}
              >
                <div className="w-16 h-12 rounded-xl overflow-hidden shrink-0 bg-white">
                  <StorySceneIllustration
                    preset={item.coverPreset}
                    customImageUrl={item.coverImageUrl}
                    title={item.title}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1 text-[11px] font-bold opacity-85">
                    <span className="truncate">{item.topicLabel}</span>
                    {done && <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />}
                  </div>
                  <p className="font-extrabold text-xs sm:text-sm line-clamp-2 mt-0.5">
                    {item.title}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Storybook Stage */}
      <section className="rounded-3xl bg-white border border-slate-200 p-5 sm:p-8 space-y-6">
        {/* Global Smart Audio Player for current story */}
        <SmartAudioPlayer
          title={story.title}
          segments={allStorySegments}
          trackId={`story-full-${story.id}`}
          primaryLabel="NGHE TOÀN BỘ TRUYỆN"
          replayLabel="NGHE LẠI"
          audioUrl={story.fullAudioUrl}
          onSegmentChange={(idx) => {
            if (idx >= 0) {
              setMode('reading');
              setSceneIdx(idx);
            }
          }}
        />

        {/* Cover View */}
        {mode === 'cover' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7">
              <StorySceneIllustration
                preset={story.coverPreset}
                customImageUrl={story.coverImageUrl}
                mood="happy"
                title={story.title}
              />
            </div>

            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-bold text-emerald-700 uppercase">
                {story.topicLabel} · {story.scenes.length} bức tranh
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                {story.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {story.themeSummary}
              </p>

              <div className="rounded-2xl bg-sky-50 border border-sky-200 p-4 flex items-center gap-3">
                <div className="flex -space-x-2 shrink-0">
                  <SafeImage
                    src={ASSETS.mascotNam}
                    alt="Bạn Nam"
                    className="w-12 h-12 rounded-full object-cover border-2 border-white"
                  />
                  <SafeImage
                    src={ASSETS.mascotLinh}
                    alt="Bạn Linh"
                    className="w-12 h-12 rounded-full object-cover border-2 border-white"
                  />
                </div>
                <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                  {story.charactersIntro}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={startStoryNarration}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-extrabold text-sm sm:text-base cursor-pointer whitespace-nowrap"
                >
                  <Play className="w-5 h-5 fill-current" />
                  <span>BẮT ĐẦU NGHE KỂ</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('reading');
                    setSceneIdx(0);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-3.5 rounded-2xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 font-bold text-sm cursor-pointer whitespace-nowrap"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>ĐỌC TỪNG TRANH</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMode('all-scenes')}
                  className="inline-flex items-center gap-2 px-4 py-3.5 rounded-2xl bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-200 font-bold text-sm cursor-pointer whitespace-nowrap"
                >
                  <Layers className="w-4 h-4" />
                  <span>XEM TOÀN BỘ CÂU CHUYỆN</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Single-Scene Immersive Reading Mode */}
        {mode === 'reading' && currentScene && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  ttsService.stop();
                  setMode('cover');
                }}
                className="text-sm font-bold text-sky-700 hover:underline cursor-pointer"
              >
                ← Về bìa truyện
              </button>
              <button
                type="button"
                onClick={() => setMode('all-scenes')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-bold cursor-pointer"
              >
                <Layers className="w-4 h-4" />
                <span>XEM TOÀN BỘ CÂU CHUYỆN</span>
              </button>
            </div>

            <StoryNarrator
              story={story}
              currentSceneIndex={sceneIdx}
              onSceneAutoAdvance={(idx) => setSceneIdx(idx)}
              onModeSingleScene={() => setMode('reading')}
            />

            <StoryProgress
              currentSceneIndex={sceneIdx}
              totalScenes={story.scenes.length}
              onSelectScene={(idx) => {
                ttsService.stop();
                soundFX.playClick();
                setSceneIdx(idx);
              }}
            />

            <StoryScene
              storyId={story.id}
              scene={currentScene}
              totalScenes={story.scenes.length}
              isNarratingFullStory={true}
              onReplayScene={replayCurrentScene}
            />

            {/* Large Prev / Next Navigation */}
            <div className="flex items-center justify-between gap-4 pt-2">
              <button
                type="button"
                disabled={sceneIdx === 0}
                onClick={() => {
                  ttsService.stop();
                  soundFX.playClick();
                  setSceneIdx((i) => Math.max(0, i - 1));
                }}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-900 font-extrabold text-sm sm:text-base cursor-pointer whitespace-nowrap"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Tranh trước</span>
              </button>

              {sceneIdx + 1 < story.scenes.length ? (
                <button
                  type="button"
                  onClick={() => {
                    ttsService.stop();
                    soundFX.playClick();
                    setSceneIdx((i) => i + 1);
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-extrabold text-sm sm:text-base cursor-pointer whitespace-nowrap"
                >
                  <span>Tranh tiếp theo</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    ttsService.stop();
                    soundFX.playCelebration();
                    setMode('ending');
                    onCompleteStory(story.id);
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm sm:text-base cursor-pointer whitespace-nowrap"
                >
                  <Sparkles className="w-5 h-5" />
                  <span>Xem lời kết & Bài học</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* Full Story View ("XEM TOÀN BỘ CÂU CHUYỆN") */}
        {mode === 'all-scenes' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setMode('reading')}
                className="px-4 py-2 rounded-xl bg-sky-100 text-sky-900 font-bold text-sm cursor-pointer"
              >
                ← Xem từng tranh một
              </button>
              <button
                type="button"
                onClick={() => setMode('quiz')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-sm cursor-pointer"
              >
                <Gamepad2 className="w-4 h-4" />
                <span>CHƠI TRÒ CHƠI VỀ CÂU CHUYỆN</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {story.scenes.map((sc) => (
                <StoryScene
                  key={sc.id}
                  storyId={story.id}
                  scene={sc}
                  totalScenes={story.scenes.length}
                  isNarratingFullStory={false}
                  onReplayScene={() =>
                    ttsService.speak(buildSceneSpeechText(sc), {
                      trackId: `story-${story.id}-scene-${sc.id}`,
                      audioUrl: sc.audioUrl,
                    })
                  }
                />
              ))}
            </div>
          </div>
        )}

        {/* Ending Screen */}
        {mode === 'ending' && (
          <div className="rounded-3xl bg-gradient-to-br from-sky-50 via-emerald-50 to-amber-50 border border-emerald-200 p-6 sm:p-8 text-center space-y-5 animate-pop-in">
            <div className="max-w-lg mx-auto">
              <StorySceneIllustration
                preset={story.scenes[story.scenes.length - 1]?.illustrationPreset || story.coverPreset}
                customImageUrl={story.scenes[story.scenes.length - 1]?.customImageUrl}
                mood="proud"
                title={`Kết thúc truyện ${story.title}`}
              />
            </div>

            <div className="space-y-2 max-w-2xl mx-auto">
              <p className="text-xs font-bold text-emerald-700 uppercase">Bài học giáo dục</p>
              <h3 className="text-2xl font-extrabold text-slate-900">{story.title}</h3>
              <p className="text-base sm:text-lg font-bold text-sky-900 bg-white rounded-2xl p-4 border border-sky-200">
                {story.educationalMessage}
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              <AudioButton
                text={`Bài học giáo dục của câu chuyện ${story.title}: ${story.educationalMessage}`}
                trackId={`story-ending-${story.id}`}
                label="NGHE LỜI KẾT"
                variant="amber"
                size="lg"
              />
              <button
                type="button"
                onClick={() => {
                  setSceneIdx(0);
                  setMode('reading');
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-extrabold text-sm sm:text-base cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>KỂ LẠI CÂU CHUYỆN</span>
              </button>
              <button
                type="button"
                onClick={() => setMode('quiz')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-sm sm:text-base cursor-pointer"
              >
                <Gamepad2 className="w-5 h-5" />
                <span>CHƠI TRÒ CHƠI VỀ CÂU CHUYỆN</span>
              </button>
            </div>
          </div>
        )}

        {/* Comprehension Quiz */}
        {mode === 'quiz' && (
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => setMode('reading')}
              className="text-sm font-bold text-sky-700 hover:underline cursor-pointer"
            >
              ← Quay lại xem truyện
            </button>
            <StoryQuiz
              storyId={story.id}
              storyTitle={story.title}
              questions={story.quiz}
              onCompleteQuiz={() => onCompleteStory(story.id)}
              onReplayStory={() => {
                setSceneIdx(0);
                setMode('reading');
              }}
            />
          </div>
        )}
      </section>
    </div>
  );
};
