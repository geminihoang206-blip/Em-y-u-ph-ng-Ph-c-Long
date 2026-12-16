import React from 'react';

interface StoryProgressProps {
  currentSceneIndex: number;
  totalScenes: number;
  onSelectScene: (index: number) => void;
}

export const StoryProgress: React.FC<StoryProgressProps> = ({
  currentSceneIndex,
  totalScenes,
  onSelectScene,
}) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-sky-50 border border-sky-200 px-4 py-3">
      <span className="text-sm font-extrabold text-sky-900 tabular-nums">
        Tranh {currentSceneIndex + 1}/{totalScenes}
      </span>

      <div className="flex flex-wrap items-center gap-1.5">
        {Array.from({ length: totalScenes }).map((_, idx) => {
          const active = idx === currentSceneIndex;
          const passed = idx < currentSceneIndex;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => onSelectScene(idx)}
              aria-label={`Chuyển đến tranh ${idx + 1}`}
              className={`h-8 min-w-[32px] px-2 rounded-xl text-xs font-extrabold transition-colors cursor-pointer tabular-nums ${
                active
                  ? 'bg-sky-600 text-white'
                  : passed
                  ? 'bg-emerald-100 text-emerald-900 border border-emerald-200'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-sky-100'
              }`}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
};
