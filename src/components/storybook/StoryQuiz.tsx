import React, { useState } from 'react';
import { CheckCircle2, RotateCcw, Sparkles } from 'lucide-react';
import { StoryQuizQuestion } from '../../types/education';
import { soundFX } from '../../utils/sound';
import { AudioButton } from '../AudioControls';

interface StoryQuizProps {
  storyId: string;
  storyTitle: string;
  questions: StoryQuizQuestion[];
  onCompleteQuiz: () => void;
  onReplayStory: () => void;
}

export const StoryQuiz: React.FC<StoryQuizProps> = ({
  storyId,
  storyTitle,
  questions,
  onCompleteQuiz,
  onReplayStory,
}) => {
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  if (questions.length === 0) {
    return null;
  }

  const current = questions[step];

  const handleChoose = (idx: number) => {
    if (picked === current.correctIndex) return;
    setPicked(idx);
    if (idx === current.correctIndex) {
      soundFX.playSuccess();
      setScore((s) => s + 1);
      setTimeout(() => {
        if (step + 1 < questions.length) {
          setStep((s) => s + 1);
          setPicked(null);
        } else {
          soundFX.playCelebration();
          setFinished(true);
          onCompleteQuiz();
        }
      }, 1050);
    } else {
      soundFX.playTryAgain();
    }
  };

  if (finished) {
    return (
      <div className="rounded-3xl bg-gradient-to-br from-emerald-50 via-sky-50 to-amber-50 border border-emerald-200 p-6 text-center space-y-4">
        <Sparkles className="w-9 h-9 text-amber-500 mx-auto" />
        <h3 className="text-xl sm:text-2xl font-extrabold text-emerald-900">
          Giỏi quá! Bé đã hiểu câu chuyện rồi!
        </h3>
        <p className="text-sm sm:text-base text-slate-700">
          Bé đã trả lời đúng {score}/{questions.length} câu hỏi về truyện{' '}
          <strong>{storyTitle}</strong>.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              setStep(0);
              setPicked(null);
              setScore(0);
              setFinished(false);
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-sky-600 text-white font-bold text-sm cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Làm lại câu hỏi</span>
          </button>
          <button
            type="button"
            onClick={onReplayStory}
            className="px-5 py-2.5 rounded-2xl bg-amber-400 text-slate-950 font-bold text-sm cursor-pointer"
          >
            Kể lại câu chuyện
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl bg-white border border-amber-200 p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
        <div>
          <p className="text-xs font-bold text-amber-700 uppercase">
            Trò chơi hiểu câu chuyện · Câu {step + 1}/{questions.length}
          </p>
          <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mt-0.5">
            {current.question}
          </h3>
        </div>
        <AudioButton
          text={`${current.question}. ${current.options.map((o, i) => `Đáp án ${i + 1}: ${o}`).join('. ')}`}
          trackId={`story-quiz-${storyId}-${current.id}`}
          label="NGHE CÂU HỎI"
          variant="amber"
        />
      </div>

      <div className="space-y-2.5">
        {current.options.map((opt, idx) => {
          const isPicked = picked === idx;
          const isCorrect = idx === current.correctIndex;
          return (
            <div key={idx} className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleChoose(idx)}
                className={`flex-1 text-left px-4 py-3.5 rounded-2xl border text-sm sm:text-base font-bold transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                  isPicked && isCorrect
                    ? 'bg-emerald-600 border-emerald-600 text-white'
                    : isPicked && !isCorrect
                    ? 'bg-rose-100 border-rose-300 text-rose-900'
                    : 'bg-slate-50 border-slate-200 hover:bg-sky-50 text-slate-900'
                }`}
              >
                <span>{opt}</span>
                {isPicked && isCorrect && <CheckCircle2 className="w-5 h-5 shrink-0" />}
              </button>
              <AudioButton
                text={opt}
                trackId={`story-quiz-opt-${storyId}-${current.id}-${idx}`}
                label={`Nghe đáp án ${idx + 1}`}
                variant="icon"
              />
            </div>
          );
        })}
      </div>

      {picked !== null && (
        <div className="flex items-center justify-between gap-3 pt-1">
          <p
            className={`text-sm sm:text-base font-extrabold ${
              picked === current.correctIndex ? 'text-emerald-700' : 'text-rose-700'
            }`}
          >
            {picked === current.correctIndex
              ? 'Giỏi quá! Bé đã hiểu câu chuyện rồi!'
              : 'Không sao! Bé hãy nghe lại câu chuyện và thử nhé!'}
          </p>
          <AudioButton
            text={
              picked === current.correctIndex
                ? 'Giỏi quá! Bé đã hiểu câu chuyện rồi!'
                : 'Không sao! Bé hãy nghe lại câu chuyện và thử nhé!'
            }
            trackId={`story-quiz-fb-${storyId}-${current.id}-${picked}`}
            label="Nghe nhận xét"
            variant="icon"
          />
        </div>
      )}
    </div>
  );
};
