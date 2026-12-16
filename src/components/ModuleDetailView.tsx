import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Eye,
  Heart,
  Lightbulb,
  Sparkles,
  Star,
} from 'lucide-react';
import {
  ASSETS,
  GOOD_DEEDS_LIST,
  MODULES,
  SCHOOL_NAME,
} from '../data/curriculum';
import {
  LearningModule,
  LearningResource,
  ModuleId,
  PageId,
  StudentProgress,
} from '../types/education';
import { ttsService } from '../services/tts';
import { soundFX } from '../utils/sound';
import { AudioButton, SmartAudioPlayer, useTtsState } from './AudioControls';
import { PlantPartsDiagram, SafeImage, TrafficSignalGuide } from './Illustrations';
import { MascotGuide } from './MascotGuide';

interface ModuleDetailViewProps {
  moduleId: ModuleId;
  progress: StudentProgress;
  resources: LearningResource[];
  onCompleteLesson: (lessonId: string) => void;
  onCompleteModule: (moduleId: ModuleId) => void;
  onToggleDeed: (deedId: string) => void;
  onNavigate: (page: PageId) => void;
  onOpenResource: (res: LearningResource) => void;
}

export const ModuleDetailView: React.FC<ModuleDetailViewProps> = ({
  moduleId,
  progress,
  resources,
  onCompleteLesson,
  onCompleteModule,
  onToggleDeed,
  onNavigate,
  onOpenResource,
}) => {
  const mod: LearningModule = MODULES.find((m) => m.id === moduleId) || MODULES[0];
  const [activeLessonIdx, setActiveLessonIdx] = useState(0);
  const [highlightedIdx, setHighlightedIdx] = useState<number>(-1);
  const tts = useTtsState();

  useEffect(() => {
    setActiveLessonIdx(0);
    setHighlightedIdx(-1);
  }, [moduleId]);

  const activeLesson = mod.lessons[activeLessonIdx] || mod.lessons[0];
  const lessonTrackId = `lesson-${mod.id}-${activeLesson.id}`;
  const isReadingThisLesson =
    tts.activeTrackId === lessonTrackId && (tts.status === 'playing' || tts.status === 'paused');

  const lessonSegments: string[] = [
    `${activeLesson.number}: ${activeLesson.title}. ${activeLesson.summary}`,
    ...activeLesson.keyPoints,
    `Góc quan sát và trả lời: ${activeLesson.observationPrompt}`,
    `Thực hành cùng ba mẹ: ${activeLesson.practiceTip}`,
  ];

  const isLessonDone = progress.completedLessons.includes(activeLesson.id);
  const isModuleDone = progress.completedModules.includes(mod.id);
  const relatedResources = resources.filter((r) => r.topicId === mod.id);

  const prevModule = MODULES.find((m) => m.order === mod.order - 1);
  const nextModule = MODULES.find((m) => m.order === mod.order + 1);

  return (
    <div className="space-y-8">
      {/* Module Header */}
      <section className="rounded-3xl bg-white border border-sky-200 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-sky-700">
                <span>
                  Chủ đề {mod.order} / 6 · {SCHOOL_NAME}
                </span>
                {isModuleDone && (
                  <span className="inline-flex items-center gap-1 text-emerald-700">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                    <span>Đã nhận ngôi sao chủ đề {mod.order}</span>
                  </span>
                )}
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                {mod.title}
              </h1>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{mod.objective}</p>
            </div>

            {/* Lesson Stepper Tabs */}
            <div className="flex flex-wrap gap-2 pt-2">
              {mod.lessons.map((lesson, idx) => {
                const done = progress.completedLessons.includes(lesson.id);
                const active = idx === activeLessonIdx;
                return (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => {
                      ttsService.stop();
                      soundFX.playClick();
                      setActiveLessonIdx(idx);
                      setHighlightedIdx(-1);
                    }}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-bold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-sky-600 text-white border-sky-600'
                        : done
                        ? 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:bg-emerald-100'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-sky-50'
                    }`}
                  >
                    <span>
                      {lesson.number}: {lesson.title}
                    </span>
                    {done && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 min-h-[220px] bg-sky-50">
            <SafeImage
              src={mod.imagePath}
              alt={mod.imageAlt}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Active Lesson Card */}
      <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div>
            <p className="text-xs font-semibold text-sky-700">
              {activeLesson.number} · {mod.title}
            </p>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-0.5">
              {activeLesson.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              soundFX.playSuccess();
              onCompleteLesson(activeLesson.id);
            }}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isLessonDone
                ? 'bg-emerald-100 text-emerald-900 border border-emerald-200'
                : 'bg-emerald-600 hover:bg-emerald-700 text-white'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{isLessonDone ? 'Bé đã học xong bài này' : 'Đánh dấu đã học xong'}</span>
          </button>
        </div>

        <SmartAudioPlayer
          title={`${activeLesson.number}: ${activeLesson.title}`}
          segments={lessonSegments}
          trackId={lessonTrackId}
          primaryLabel="NGHE ĐỌC BÀI"
          replayLabel="NGHE LẠI TOÀN BÀI"
          onSegmentChange={(idx) => setHighlightedIdx(idx)}
          onComplete={() => setHighlightedIdx(-1)}
        />

        <div
          className={`flex items-start justify-between gap-3 rounded-2xl border p-4 transition-colors ${
            isReadingThisLesson && highlightedIdx === 0
              ? 'bg-amber-50 border-amber-400 text-slate-950 font-semibold'
              : 'bg-sky-50/70 border-sky-100 text-slate-800 font-medium'
          }`}
        >
          <p className="text-base sm:text-lg leading-relaxed">{activeLesson.summary}</p>
          <AudioButton
            text={activeLesson.summary}
            trackId={`${lessonTrackId}-summary`}
            label="Nghe lại câu này"
            variant="icon"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-3">
            <h3 className="font-bold text-base text-slate-900">
              Điều bé cần ghi nhớ (bấm loa ở từng câu để nghe lại)
            </h3>
            <ul className="space-y-2.5">
              {activeLesson.keyPoints.map((point, idx) => {
                const isPointHighlighted = isReadingThisLesson && highlightedIdx === idx + 1;
                return (
                  <li
                    key={idx}
                    className={`flex items-start justify-between gap-3 p-3.5 rounded-2xl border transition-colors ${
                      isPointHighlighted
                        ? 'bg-amber-50 border-amber-400'
                        : 'bg-slate-50 border-slate-100'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-sky-600 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                        {idx + 1}
                      </span>
                      <span
                        className={`text-sm sm:text-base leading-relaxed ${
                          isPointHighlighted ? 'font-bold text-slate-950' : 'text-slate-800'
                        }`}
                      >
                        {point}
                      </span>
                    </div>
                    <AudioButton
                      text={point}
                      trackId={`${lessonTrackId}-point-${idx}`}
                      label={`Nghe lại câu ${idx + 1}`}
                      variant="icon"
                    />
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div
              className={`rounded-2xl border p-4 space-y-2 transition-colors ${
                isReadingThisLesson && highlightedIdx === activeLesson.keyPoints.length + 1
                  ? 'bg-amber-100 border-amber-400'
                  : 'bg-amber-50 border-amber-200'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
                  <Eye className="w-4 h-4" />
                  <span>Góc quan sát & trả lời</span>
                </div>
                <AudioButton
                  text={activeLesson.observationPrompt}
                  trackId={`${lessonTrackId}-obs`}
                  label="Nghe câu hỏi quan sát"
                  variant="icon"
                />
              </div>
              <p className="text-sm text-amber-950 leading-relaxed">
                {activeLesson.observationPrompt}
              </p>
            </div>

            <div
              className={`rounded-2xl border p-4 space-y-2 transition-colors ${
                isReadingThisLesson && highlightedIdx === activeLesson.keyPoints.length + 2
                  ? 'bg-amber-100 border-amber-400'
                  : 'bg-emerald-50 border-emerald-200'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm">
                  <Lightbulb className="w-4 h-4" />
                  <span>Thực hành cùng ba mẹ</span>
                </div>
                <AudioButton
                  text={activeLesson.practiceTip}
                  trackId={`${lessonTrackId}-tip`}
                  label="Nghe gợi ý thực hành"
                  variant="icon"
                />
              </div>
              <p className="text-sm text-emerald-950 leading-relaxed">
                {activeLesson.practiceTip}
              </p>
            </div>

            <MascotGuide
              character={mod.order % 2 === 0 ? 'linh' : 'nam'}
              message="Bé bấm nút NGHE ĐỌC BÀI ở trên hoặc bấm biểu tượng loa ở từng câu để nghe lại nhé!"
              tone="pink"
            />
          </div>
        </div>

        {/* Module-specific visual interactive aid inside lessons */}
        {mod.id === 'module-1' && activeLessonIdx === 2 && (
          <div className="pt-2 space-y-2">
            <h3 className="font-bold text-base text-slate-900">
              Nhận biết đèn tín hiệu trên đường đến trường
            </h3>
            <TrafficSignalGuide />
          </div>
        )}

        {mod.id === 'module-4' && activeLessonIdx === 0 && (
          <div className="pt-2 space-y-2">
            <h3 className="font-bold text-base text-slate-900">
              Tương tác: Khám phá các bộ phận của cây xanh
            </h3>
            <PlantPartsDiagram onInteract={() => soundFX.playClick()} />
          </div>
        )}

        {mod.id === 'module-5' && activeLessonIdx === 0 && (
          <div className="pt-2 space-y-2">
            <h3 className="font-bold text-base text-slate-900">
              Thực hành nhận biết đèn giao thông
            </h3>
            <TrafficSignalGuide />
          </div>
        )}
      </section>

      {/* Module Interactive Activity / Mini-Game */}
      <section className="rounded-3xl bg-white border border-amber-200 p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold text-amber-700 uppercase">Hoạt động tương tác</p>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-0.5">
              {mod.activityTitle}
            </h2>
            <p className="text-sm text-slate-600 mt-1">{mod.activitySubtitle}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <AudioButton
              text={`${mod.activityTitle}. ${mod.activitySubtitle}`}
              trackId={`mod-act-intro-${mod.id}`}
              label="NGHE HƯỚNG DẪN"
              variant="soft"
            />
            <button
              type="button"
              onClick={() => {
                soundFX.playCelebration();
                onCompleteModule(mod.id);
              }}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-extrabold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isModuleDone
                  ? 'bg-amber-100 text-amber-950 border border-amber-300'
                  : 'bg-amber-400 hover:bg-amber-500 text-slate-950 shadow-sm'
              }`}
            >
              <Star className={`w-5 h-5 ${isModuleDone ? 'fill-amber-500 text-amber-600' : ''}`} />
              <span>{isModuleDone ? 'Đã nhận ngôi sao chủ đề' : 'Hoàn thành & Nhận 1 ngôi sao'}</span>
            </button>
          </div>
        </div>

        {mod.id === 'module-1' && (
          <Module1Activity onFinish={() => onCompleteModule('module-1')} />
        )}
        {mod.id === 'module-2' && (
          <Module2SchoolExplorer onFinish={() => onCompleteModule('module-2')} />
        )}
        {mod.id === 'module-3' && (
          <Module3CommunityMatcher onFinish={() => onCompleteModule('module-3')} />
        )}
        {mod.id === 'module-4' && (
          <Module4NatureQuiz onFinish={() => onCompleteModule('module-4')} />
        )}
        {mod.id === 'module-5' && (
          <Module5SafetyQuiz onFinish={() => onCompleteModule('module-5')} />
        )}
        {mod.id === 'module-6' && (
          <Module6GoodDeeds
            completedDeeds={progress.completedGoodDeeds}
            onToggleDeed={(id) => {
              onToggleDeed(id);
            }}
            onFinish={() => onCompleteModule('module-6')}
          />
        )}
      </section>

      {/* Related Resources */}
      {relatedResources.length > 0 && (
        <section className="rounded-3xl bg-white border border-slate-200 p-6 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-sky-600" />
              <h2 className="text-lg font-bold text-slate-900">Học liệu của chủ đề này</h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('library')}
              className="text-sm font-semibold text-sky-700 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Vào Thư viện học liệu
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {relatedResources.map((res) => (
              <button
                key={res.id}
                type="button"
                onClick={() => onOpenResource(res)}
                className="p-4 rounded-2xl border border-slate-200 hover:border-sky-300 hover:bg-sky-50/40 text-left flex items-center gap-4 transition-colors cursor-pointer"
              >
                <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-sky-50">
                  <SafeImage
                    src={res.imageUrl}
                    alt={res.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-sky-700">{res.category}</p>
                  <p className="font-bold text-sm text-slate-900 truncate mt-0.5">{res.title}</p>
                  <p className="text-xs text-slate-600 line-clamp-1 mt-0.5">{res.description}</p>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Bottom Module Pagination */}
      <div className="flex items-center justify-between gap-4 pt-2">
        {prevModule ? (
          <button
            type="button"
            onClick={() => onNavigate(prevModule.id)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white border border-slate-200 hover:bg-slate-50 text-sm font-bold text-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Chủ đề {prevModule.order}: {prevModule.shortTitle}</span>
          </button>
        ) : (
          <div />
        )}

        {nextModule ? (
          <button
            type="button"
            onClick={() => onNavigate(nextModule.id)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-sky-600 hover:bg-sky-700 text-sm font-bold text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Chủ đề {nextModule.order}: {nextModule.shortTitle}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onNavigate('games')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-orange-600 hover:bg-orange-700 text-sm font-bold text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Sang Góc trò chơi</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};

/* --- Interactive Activities per Module --- */

const Module1Activity: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const questions = [
    {
      q: 'Trường tiểu học của chúng mình ở phường Phước Long tên là gì?',
      options: [
        'TRƯỜNG TIỂU HỌC NGUYỄN VĂN BÁ',
        'Trường Tiểu học Hoa Mai',
        'Trường Mầm non Ánh Dương',
      ],
      correct: 0,
      image: ASSETS.schoolCampus,
    },
    {
      q: 'Bức tranh khu phố sạch đẹp nơi em sống có đặc điểm nào sau đây?',
      options: [
        'Có nhiều rác bừa bãi trên vỉa hè',
        'Có nhà ở ngăn nắp, cây xanh và vỉa hè sạch sẽ',
        'Không có cây xanh và người dân qua lại',
      ],
      correct: 1,
      image: ASSETS.heroNeighborhood,
    },
    {
      q: 'Trên đường đến trường, em đi bộ ở đâu để an toàn?',
      options: ['Đi giữa lòng đường', 'Chạy nhảy dưới lòng đường', 'Đi gọn trên vỉa hè cùng người lớn'],
      correct: 2,
      image: ASSETS.natureSafety,
    },
  ];

  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const current = questions[step];

  const choose = (idx: number) => {
    if (picked === current.correct) return;
    setPicked(idx);
    if (idx === current.correct) {
      soundFX.playSuccess();
      setScore((s) => s + 1);
      setTimeout(() => {
        if (step + 1 < questions.length) {
          setStep((s) => s + 1);
          setPicked(null);
        } else {
          setDone(true);
          onFinish();
        }
      }, 950);
    } else {
      soundFX.playTryAgain();
    }
  };

  if (done) {
    return (
      <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-6 text-center space-y-3">
        <Sparkles className="w-8 h-8 text-amber-500 mx-auto" />
        <h3 className="text-xl font-extrabold text-emerald-900">Chính xác! Bé giỏi quá!</h3>
        <p className="text-sm text-emerald-800">
          Bé đã trả lời đúng {score}/{questions.length} câu hỏi về phường Phước Long và nhận được 1
          ngôi sao!
        </p>
        <button
          type="button"
          onClick={() => {
            setStep(0);
            setPicked(null);
            setScore(0);
            setDone(false);
          }}
          className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-sm font-bold cursor-pointer"
        >
          Chơi lại
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
      <div className="md:col-span-5 aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200">
        <SafeImage src={current.image} alt={current.q} className="w-full h-full object-cover" />
      </div>
      <div className="md:col-span-7 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-xs font-bold text-sky-700 tabular-nums">
              Câu hỏi {step + 1} / {questions.length}
            </p>
            <h3 className="text-lg font-bold text-slate-900 mt-0.5">{current.q}</h3>
          </div>
          <AudioButton
            text={`${current.q}. ${current.options.join('. ')}`}
            trackId={`m1-q-${step}`}
            label="Nghe câu hỏi"
            variant="icon"
          />
        </div>
        <div className="space-y-2">
          {current.options.map((opt, idx) => {
            const isPicked = picked === idx;
            const isCorrect = idx === current.correct;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => choose(idx)}
                className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-semibold transition-colors cursor-pointer ${
                  isPicked && isCorrect
                    ? 'bg-emerald-600 border-emerald-600 text-white'
                    : isPicked && !isCorrect
                    ? 'bg-rose-100 border-rose-300 text-rose-900'
                    : 'bg-slate-50 border-slate-200 hover:bg-sky-50 text-slate-800'
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>
        {picked !== null && (
          <p
            className={`text-sm font-bold ${
              picked === current.correct ? 'text-emerald-700' : 'text-rose-700'
            }`}
          >
            {picked === current.correct ? 'Chính xác! Bé giỏi quá!' : 'Bé thử lại nhé!'}
          </p>
        )}
      </div>
    </div>
  );
};

const Module2SchoolExplorer: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const areas = [
    {
      id: 'classroom',
      name: 'Phòng học lớp 1',
      desc: 'Nơi em ngồi học chữ, học toán cùng cô giáo và các bạn tại Trường Tiểu học Nguyễn Văn Bá.',
      rule: 'Chăm chú nghe giảng, giơ tay phát biểu và giữ bàn ghế gọn gàng.',
    },
    {
      id: 'playground',
      name: 'Sân trường xanh mát',
      desc: 'Nơi em xếp hàng chào cờ, tập thể dục và vui chơi cùng bạn vào giờ ra chơi.',
      rule: 'Chơi trò chơi an toàn, không xô đẩy và bỏ rác đúng thùng.',
    },
    {
      id: 'library',
      name: 'Thư viện của trường',
      desc: 'Nơi có rất nhiều sách truyện tranh hay dành cho học sinh tiểu học.',
      rule: 'Đi nhẹ, nói khẽ và xếp sách ngay ngắn lên kệ sau khi đọc.',
    },
    {
      id: 'restroom',
      name: 'Khu vệ sinh sạch sẽ',
      desc: 'Nơi em đi vệ sinh và rửa tay bằng xà phòng trước khi ăn, sau khi ra chơi.',
      rule: 'Xả nước sạch sẽ và khóa vòi nước cẩn thận sau khi rửa tay.',
    },
  ];

  const [selected, setSelected] = useState(areas[0].id);
  const [visited, setVisited] = useState<string[]>([areas[0].id]);
  const current = areas.find((a) => a.id === selected) || areas[0];

  const handlePick = (id: string) => {
    soundFX.playClick();
    setSelected(id);
    if (!visited.includes(id)) {
      const next = [...visited, id];
      setVisited(next);
      if (next.length === areas.length) {
        soundFX.playSuccess();
        onFinish();
      }
    }
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {areas.map((area) => {
          const isVisited = visited.includes(area.id);
          const isSelected = selected === area.id;
          return (
            <button
              key={area.id}
              type="button"
              onClick={() => handlePick(area.id)}
              className={`p-4 rounded-2xl border text-left transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-orange-600 text-white border-orange-600'
                  : isVisited
                  ? 'bg-emerald-50 text-emerald-950 border-emerald-200'
                  : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-orange-50'
              }`}
            >
              <p className="text-xs font-semibold opacity-80">Khu vực trường</p>
              <p className="font-bold text-sm sm:text-base mt-1">{area.name}</p>
            </button>
          );
        })}
      </div>

      <div className="rounded-2xl bg-orange-50 border border-orange-200 p-5 flex flex-col sm:flex-row gap-4 items-center">
        <div className="w-full sm:w-48 aspect-[4/3] rounded-xl overflow-hidden shrink-0">
          <SafeImage
            src={ASSETS.schoolCampus}
            alt={current.name}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="space-y-2 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-xs font-bold text-orange-700">
                {SCHOOL_NAME} · Đã khám phá {visited.length}/{areas.length} khu vực
              </p>
              <h3 className="text-lg font-extrabold text-slate-900 mt-0.5">{current.name}</h3>
            </div>
            <AudioButton
              text={`${current.name}. ${current.desc} Nội quy nhỏ: ${current.rule}`}
              trackId={`m2-area-${current.id}`}
              label="Nghe giới thiệu khu vực"
              variant="icon"
            />
          </div>
          <p className="text-sm text-slate-700">{current.desc}</p>
          <p className="text-sm font-semibold text-emerald-800 bg-white/80 rounded-xl px-3 py-2 border border-orange-100">
            Nội quy nhỏ: {current.rule}
          </p>
        </div>
      </div>
    </div>
  );
};

const Module3CommunityMatcher: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const pairs = [
    { id: 'police', worker: 'Chú công an', job: 'Giữ trật tự và hướng dẫn giao thông an toàn' },
    { id: 'doctor', worker: 'Bác sĩ', job: 'Khám bệnh và chăm sóc sức khỏe cho mọi người' },
    { id: 'cleaner', worker: 'Cô công nhân vệ sinh', job: 'Quét dọn đường phố luôn sạch đẹp' },
    { id: 'vendor', worker: 'Cô bán hàng', job: 'Bán thực phẩm, đồ dùng hằng ngày tại chợ' },
  ];

  const [selectedWorker, setSelectedWorker] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<string>('');

  const shuffledJobs = [pairs[2], pairs[0], pairs[3], pairs[1]];

  const handleJobClick = (jobId: string) => {
    if (!selectedWorker) {
      setFeedback('Bé hãy bấm chọn một nghề nghiệp ở cột bên trái trước nhé!');
      return;
    }
    if (selectedWorker === jobId) {
      soundFX.playSuccess();
      const next = [...matched, jobId];
      setMatched(next);
      setSelectedWorker(null);
      setFeedback('Chính xác! Bé giỏi quá!');
      if (next.length === pairs.length) {
        onFinish();
      }
    } else {
      soundFX.playTryAgain();
      setFeedback('Bé thử lại nhé!');
    }
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2.5">
          <p className="text-xs font-bold text-slate-500 uppercase">1. Chọn người làm việc</p>
          {pairs.map((p) => {
            const isMatched = matched.includes(p.id);
            const isSelected = selectedWorker === p.id;
            return (
              <button
                key={p.id}
                type="button"
                disabled={isMatched}
                onClick={() => {
                  soundFX.playClick();
                  setSelectedWorker(p.id);
                  setFeedback('');
                }}
                className={`w-full p-3.5 rounded-2xl border text-left font-bold text-sm transition-colors cursor-pointer ${
                  isMatched
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800 opacity-75'
                    : isSelected
                    ? 'bg-amber-500 border-amber-600 text-white'
                    : 'bg-slate-50 border-slate-200 hover:bg-amber-50 text-slate-900'
                }`}
              >
                {p.worker} {isMatched ? '✓' : ''}
              </button>
            );
          })}
        </div>

        <div className="space-y-2.5">
          <p className="text-xs font-bold text-slate-500 uppercase">2. Nối với công việc phù hợp</p>
          {shuffledJobs.map((p) => {
            const isMatched = matched.includes(p.id);
            return (
              <button
                key={p.id}
                type="button"
                disabled={isMatched}
                onClick={() => handleJobClick(p.id)}
                className={`w-full p-3.5 rounded-2xl border text-left text-sm font-medium transition-colors cursor-pointer ${
                  isMatched
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800 opacity-75'
                    : 'bg-white border-slate-200 hover:bg-sky-50 text-slate-800'
                }`}
              >
                {p.job}
              </button>
            );
          })}
        </div>
      </div>

      {feedback && (
        <p
          className={`text-sm font-bold ${
            feedback.includes('Chính xác') ? 'text-emerald-700' : 'text-rose-700'
          }`}
        >
          {feedback}
        </p>
      )}
    </div>
  );
};

const Module4NatureQuiz: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const actions = [
    {
      title: 'Tưới nước cho chậu hoa nhỏ ở ban công và sân trường',
      isGood: true,
    },
    {
      title: 'Vứt vỏ bánh kẹo xuống bãi cỏ công viên',
      isGood: false,
    },
    {
      title: 'Khóa vòi nước cẩn thận sau khi rửa tay',
      isGood: true,
    },
    {
      title: 'Bẻ cành hoa trong vườn trường để chơi',
      isGood: false,
    },
  ];

  const [answers, setAnswers] = useState<Record<number, boolean>>({});
  const [feedback, setFeedback] = useState('');

  const handlePick = (idx: number, choice: boolean) => {
    const item = actions[idx];
    if (choice === item.isGood) {
      soundFX.playSuccess();
      const next = { ...answers, [idx]: true };
      setAnswers(next);
      setFeedback('Chính xác! Bé giỏi quá!');
      if (Object.keys(next).length === actions.length) {
        onFinish();
      }
    } else {
      soundFX.playTryAgain();
      setFeedback('Bé thử lại nhé!');
    }
  };

  return (
    <div className="space-y-3">
      {actions.map((item, idx) => {
        const solved = Boolean(answers[idx]);
        return (
          <div
            key={idx}
            className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
              solved ? 'bg-emerald-50 border-emerald-200' : 'bg-slate-50 border-slate-200'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <AudioButton
                text={item.title}
                trackId={`m4-act-${idx}`}
                label={`Nghe câu ${idx + 1}`}
                variant="icon"
              />
              <p className="font-semibold text-sm sm:text-base text-slate-900">{item.title}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                disabled={solved}
                onClick={() => handlePick(idx, true)}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-xs sm:text-sm font-bold cursor-pointer whitespace-nowrap"
              >
                Hành động đúng
              </button>
              <button
                type="button"
                disabled={solved}
                onClick={() => handlePick(idx, false)}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-60 text-white text-xs sm:text-sm font-bold cursor-pointer whitespace-nowrap"
              >
                Không nên làm
              </button>
            </div>
          </div>
        );
      })}
      {feedback && (
        <p
          className={`text-sm font-bold ${
            feedback.includes('Chính xác') ? 'text-emerald-700' : 'text-rose-700'
          }`}
        >
          {feedback}
        </p>
      )}
    </div>
  );
};

const Module5SafetyQuiz: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const scenarios = [
    {
      situation: 'Khi ngồi sau xe máy của ba mẹ đi học ở Trường Tiểu học Nguyễn Văn Bá, em cần làm gì?',
      options: [
        'Đội mũ bảo hiểm vừa vặn và cài quai chắc chắn',
        'Không cần đội mũ vì đoạn đường gần',
        'Đứng lên yên xe để nhìn đường',
      ],
      correct: 0,
    },
    {
      situation: 'Nếu thấy ổ cắm điện bị hở dây ở góc phòng, em nên làm gì?',
      options: [
        'Lấy que nhỏ chọc vào xem thử',
        'Tránh xa và báo ngay cho ba mẹ hoặc cô giáo',
        'Tự tay cầm vào dây điện',
      ],
      correct: 1,
    },
    {
      situation: 'Khi đi siêu thị đông người mà lỡ bị lạc ba mẹ, em làm gì để an toàn?',
      options: [
        'Đi theo một người lạ ngoài cửa',
        'Chạy thật nhanh ra đường lớn một mình',
        'Đứng yên ở nơi sáng và nhờ chú bảo vệ hoặc nhân viên siêu thị giúp đỡ',
      ],
      correct: 2,
    },
  ];

  const [picked, setPicked] = useState<Record<number, number>>({});
  const [feedback, setFeedback] = useState('');

  const choose = (sIdx: number, oIdx: number) => {
    setPicked((prev) => ({ ...prev, [sIdx]: oIdx }));
    if (oIdx === scenarios[sIdx].correct) {
      soundFX.playSuccess();
      setFeedback('Chính xác! Bé giỏi quá!');
      const correctCount = scenarios.filter(
        (sc, idx) => (idx === sIdx ? oIdx : picked[idx]) === sc.correct
      ).length;
      if (correctCount === scenarios.length) {
        onFinish();
      }
    } else {
      soundFX.playTryAgain();
      setFeedback('Bé thử lại nhé!');
    }
  };

  return (
    <div className="space-y-4">
      {scenarios.map((sc, sIdx) => (
        <div key={sIdx} className="rounded-2xl bg-rose-50/60 border border-rose-200 p-4 space-y-2.5">
          <div className="flex items-start justify-between gap-2">
            <p className="font-bold text-sm sm:text-base text-slate-900">
              Tình huống {sIdx + 1}: {sc.situation}
            </p>
            <AudioButton
              text={`Tình huống ${sIdx + 1}: ${sc.situation}. ${sc.options.join('. ')}`}
              trackId={`m5-sc-${sIdx}`}
              label={`Nghe tình huống ${sIdx + 1}`}
              variant="icon"
            />
          </div>
          <div className="grid grid-cols-1 gap-2">
            {sc.options.map((opt, oIdx) => {
              const isPicked = picked[sIdx] === oIdx;
              const isCorrect = oIdx === sc.correct;
              return (
                <button
                  key={oIdx}
                  type="button"
                  onClick={() => choose(sIdx, oIdx)}
                  className={`text-left px-4 py-2.5 rounded-xl border text-sm font-semibold transition-colors cursor-pointer ${
                    isPicked && isCorrect
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : isPicked && !isCorrect
                      ? 'bg-rose-100 border-rose-300 text-rose-900'
                      : 'bg-white border-rose-200 hover:bg-rose-100/60 text-slate-800'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      ))}
      {feedback && (
        <p
          className={`text-sm font-bold ${
            feedback.includes('Chính xác') ? 'text-emerald-700' : 'text-rose-700'
          }`}
        >
          {feedback}
        </p>
      )}
    </div>
  );
};

const Module6GoodDeeds: React.FC<{
  completedDeeds: string[];
  onToggleDeed: (id: string) => void;
  onFinish: () => void;
}> = ({ completedDeeds, onToggleDeed, onFinish }) => {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {GOOD_DEEDS_LIST.map((deed) => {
          const checked = completedDeeds.includes(deed.id);
          return (
            <button
              key={deed.id}
              type="button"
              onClick={() => {
                onToggleDeed(deed.id);
                if (!checked) {
                  soundFX.playSuccess();
                  if (completedDeeds.length + 1 >= 3) {
                    onFinish();
                  }
                } else {
                  soundFX.playClick();
                }
              }}
              className={`p-4 rounded-2xl border text-left flex items-start gap-3 transition-colors cursor-pointer ${
                checked
                  ? 'bg-teal-50 border-teal-300 text-teal-950'
                  : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-teal-50/50'
              }`}
            >
              <CheckCircle2
                className={`w-5 h-5 shrink-0 mt-0.5 ${
                  checked ? 'text-teal-600 fill-teal-100' : 'text-slate-300'
                }`}
              />
              <div>
                <p className="text-xs font-semibold text-teal-700">{deed.category}</p>
                <p className="font-bold text-sm mt-0.5">{deed.title}</p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="rounded-2xl bg-pink-50 border border-pink-200 p-4 flex items-center gap-3">
        <Heart className="w-5 h-5 text-pink-600 shrink-0" />
        <p className="text-sm font-medium text-pink-950">
          Bé đã đánh dấu <strong className="tabular-nums">{completedDeeds.length}</strong>/{GOOD_DEEDS_LIST.length}{' '}
          việc tốt. Làm từ 3 việc tốt trở lên là nhận ngay ngôi sao Chủ đề 6 rồi nhé!
        </p>
      </div>
    </div>
  );
};
