import React from 'react';
import { Award, CheckCircle2, Star, X } from 'lucide-react';
import { ASSETS, MODULES, SCHOOL_NAME } from '../data/curriculum';
import { ModuleId } from '../types/education';
import { SafeImage } from './Illustrations';

interface AchievementModalProps {
  isOpen: boolean;
  onClose: () => void;
  completedModules: ModuleId[];
  completedDeedsCount: number;
  gameScores: Record<string, number>;
  onSelectModule: (id: ModuleId) => void;
}

export const AchievementModal: React.FC<AchievementModalProps> = ({
  isOpen,
  onClose,
  completedModules,
  completedDeedsCount,
  gameScores,
  onSelectModule,
}) => {
  if (!isOpen) return null;

  const earnedStars = completedModules.length;
  const allCompleted = earnedStars >= MODULES.length;
  const totalGamePoints = Object.values(gameScores).reduce((sum, val) => sum + val, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="achievement-title"
    >
      <div className="relative w-full max-w-2xl rounded-3xl bg-white border border-sky-200 shadow-xl overflow-hidden animate-pop-in max-h-[90vh] overflow-y-auto">
        {allCompleted && (
          <div className="pointer-events-none absolute inset-x-0 top-0 h-44 overflow-hidden" aria-hidden="true">
            {['#0EA5E9', '#22C55E', '#FACC15', '#FB923C', '#EC4899', '#0EA5E9'].map((color, idx) => (
              <span
                key={idx}
                className="absolute top-0 w-3 h-3 rounded-sm animate-confetti"
                style={{
                  left: `${12 + idx * 15}%`,
                  backgroundColor: color,
                  animationDelay: `${idx * 0.25}s`,
                }}
              />
            ))}
          </div>
        )}

        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-sky-50">
          <div className="flex items-center gap-2.5">
            <Award className="w-6 h-6 text-amber-500" />
            <h2 id="achievement-title" className="text-lg sm:text-xl font-bold text-slate-900">
              Bảng thành tích của bé
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng bảng thành tích"
            className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-600 hover:bg-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {allCompleted ? (
            <div className="rounded-2xl bg-gradient-to-br from-sky-50 via-amber-50 to-emerald-50 border border-amber-200 p-6 text-center space-y-4">
              <div className="flex justify-center items-center gap-4">
                <SafeImage
                  src={ASSETS.mascotNam}
                  alt="Bạn Nam chúc mừng"
                  className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-sm animate-float-slow"
                />
                <div className="w-16 h-16 rounded-2xl bg-amber-400 text-white flex items-center justify-center shadow-sm">
                  <Award className="w-9 h-9" />
                </div>
                <SafeImage
                  src={ASSETS.mascotLinh}
                  alt="Bạn Linh chúc mừng"
                  className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-sm animate-float-slow"
                />
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-sky-700">
                  CHÚC MỪNG BÉ!
                </h3>
                <p className="text-base sm:text-lg font-bold text-slate-900">
                  EM ĐÃ HOÀN THÀNH HÀNH TRÌNH KHÁM PHÁ PHƯỜNG PHƯỚC LONG!
                </p>
                <div className="inline-block px-5 py-2.5 rounded-2xl bg-amber-400 text-slate-950 font-extrabold text-base">
                  Danh hiệu: BÉ YÊU PHƯỜNG PHƯỚC LONG
                </div>
                <p className="text-sm text-slate-600">
                  Học sinh chăm ngoan · {SCHOOL_NAME}
                </p>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl bg-sky-50 border border-sky-200 p-5 flex flex-col sm:flex-row items-center gap-4">
              <div className="flex -space-x-2 shrink-0">
                <SafeImage
                  src={ASSETS.mascotNam}
                  alt="Bạn Nam"
                  className="w-16 h-16 rounded-full object-cover border-2 border-white"
                />
                <SafeImage
                  src={ASSETS.mascotLinh}
                  alt="Bạn Linh"
                  className="w-16 h-16 rounded-full object-cover border-2 border-white"
                />
              </div>
              <div className="text-center sm:text-left">
                <h3 className="font-bold text-lg text-slate-900">
                  Bé đã thu thập được {earnedStars}/6 ngôi sao!
                </h3>
                <p className="text-sm text-slate-700 mt-1">
                  Hãy hoàn thành đủ 6 chủ đề để nhận danh hiệu{' '}
                  <strong className="text-sky-700">BÉ YÊU PHƯỜNG PHƯỚC LONG</strong> nhé!
                </p>
              </div>
            </div>
          )}

          {/* Stars grid */}
          <div>
            <h4 className="font-bold text-slate-900 mb-3">Ngôi sao theo 6 chủ đề học tập</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {MODULES.map((mod) => {
                const done = completedModules.includes(mod.id);
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => {
                      onSelectModule(mod.id);
                      onClose();
                    }}
                    className={`flex items-center justify-between p-3.5 rounded-2xl border text-left transition-colors cursor-pointer ${
                      done
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-sky-50'
                    }`}
                  >
                    <div className="min-w-0 pr-2">
                      <p className="text-xs font-semibold text-slate-500">Chủ đề {mod.order}</p>
                      <p className="font-bold text-sm truncate">{mod.title}</p>
                    </div>
                    {done ? (
                      <span className="flex items-center gap-1 text-amber-600 font-bold text-sm shrink-0">
                        <Star className="w-5 h-5 fill-amber-400 text-amber-500" />
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      </span>
                    ) : (
                      <Star className="w-5 h-5 text-slate-300 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-100">
            <div className="rounded-2xl bg-pink-50 border border-pink-200 p-4 text-center">
              <p className="text-xs font-semibold text-pink-700">Việc tốt đã làm</p>
              <p className="text-2xl font-extrabold text-pink-900 tabular-nums mt-1">
                {completedDeedsCount} việc
              </p>
            </div>
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 text-center">
              <p className="text-xs font-semibold text-amber-800">Điểm trò chơi</p>
              <p className="text-2xl font-extrabold text-amber-950 tabular-nums mt-1">
                {totalGamePoints} điểm
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
