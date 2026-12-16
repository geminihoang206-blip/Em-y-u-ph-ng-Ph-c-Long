import React from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Eye,
  Gamepad2,
  Heart,
  MapPin,
  Star,
  Volume2,
} from 'lucide-react';
import {
  ASSETS,
  GOOD_DEEDS_LIST,
  MODULES,
  SCHOOL_NAME,
  WARD_NAME,
} from '../data/curriculum';
import {
  LearningResource,
  ModuleId,
  PageId,
  StoryBookData,
  StudentProgress,
} from '../types/education';
import { AudioButton } from './AudioControls';
import { SafeImage } from './Illustrations';
import { StorySceneIllustration } from './storybook/StorySceneIllustration';

interface HomePageProps {
  progress: StudentProgress;
  resources: LearningResource[];
  stories: StoryBookData[];
  onNavigate: (page: PageId) => void;
  onToggleDeed: (deedId: string) => void;
  onOpenResource: (res: LearningResource) => void;
  onOpenStory: (storyId: string) => void;
}

const ACCENT_CARD_STYLES: Record<
  string,
  { bg: string; border: string; btn: string; kicker: string }
> = {
  sky: {
    bg: 'bg-sky-50/80',
    border: 'border-sky-200',
    btn: 'bg-sky-600 hover:bg-sky-700 text-white',
    kicker: 'text-sky-700',
  },
  orange: {
    bg: 'bg-orange-50/80',
    border: 'border-orange-200',
    btn: 'bg-orange-600 hover:bg-orange-700 text-white',
    kicker: 'text-orange-700',
  },
  amber: {
    bg: 'bg-amber-50/80',
    border: 'border-amber-200',
    btn: 'bg-amber-600 hover:bg-amber-700 text-white',
    kicker: 'text-amber-800',
  },
  green: {
    bg: 'bg-emerald-50/80',
    border: 'border-emerald-200',
    btn: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    kicker: 'text-emerald-700',
  },
  rose: {
    bg: 'bg-rose-50/80',
    border: 'border-rose-200',
    btn: 'bg-rose-600 hover:bg-rose-700 text-white',
    kicker: 'text-rose-700',
  },
  teal: {
    bg: 'bg-teal-50/80',
    border: 'border-teal-200',
    btn: 'bg-teal-600 hover:bg-teal-700 text-white',
    kicker: 'text-teal-700',
  },
};

export const HomePage: React.FC<HomePageProps> = ({
  progress,
  resources,
  stories,
  onNavigate,
  onToggleDeed,
  onOpenResource,
  onOpenStory,
}) => {
  const newestResources = resources.slice(0, 3);
  const completedDeeds = progress.completedGoodDeeds;
  const featuredStory = stories[0];

  return (
    <div className="space-y-12">
      {/* Hero Banner */}
      <section className="rounded-3xl bg-white border border-sky-200 overflow-hidden shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <p className="text-xs sm:text-sm font-semibold text-sky-700">
                {SCHOOL_NAME} · {WARD_NAME}
              </p>

              <div className="space-y-2">
                <h1 className="text-3xl sm:text-4xl lg:text-[40px] font-extrabold text-slate-900 leading-tight text-balance">
                  EM YÊU PHƯỜNG PHƯỚC LONG
                </h1>
                <p className="text-lg sm:text-xl font-bold text-sky-600">
                  NƠI EM SỐNG VÀ LỚN LÊN
                </p>
              </div>

              <div className="rounded-2xl bg-sky-50 border border-sky-100 p-4 flex items-center gap-4">
                <div className="flex -space-x-2 shrink-0">
                  <SafeImage
                    src={ASSETS.mascotNam}
                    alt="Bạn Nam"
                    className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-sm"
                  />
                  <SafeImage
                    src={ASSETS.mascotLinh}
                    alt="Bạn Linh"
                    className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-sm"
                  />
                </div>
                <div className="min-w-0 flex-1 space-y-2">
                  <p className="text-sm sm:text-base font-medium text-slate-800 leading-relaxed">
                    &ldquo;Xin chào các bạn nhỏ! Chúng mình cùng khám phá phường Phước Long nhé!&rdquo;
                  </p>
                  <AudioButton
                    text={`Chào mừng bé đến với trang học tập Em yêu phường Phước Long, nơi em sống và lớn lên, Trường Tiểu học Nguyễn Văn Bá. Xin chào các bạn nhỏ! Chúng mình cùng khám phá phường Phước Long nhé!`}
                    trackId="home-welcome-intro"
                    label="NGHE HƯỚNG DẪN"
                    size="sm"
                    variant="amber"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('module-1')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-extrabold text-base transition-colors shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>KHÁM PHÁ NGAY</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('stories')}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-extrabold text-sm sm:text-base transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <BookOpen className="w-5 h-5" />
                <span>Góc kể chuyện của bé</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('map')}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 font-bold text-sm sm:text-base transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <MapPin className="w-5 h-5 text-emerald-600" />
                <span>Bản đồ Phước Long</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative min-h-[260px] lg:min-h-[380px] bg-sky-100">
            <SafeImage
              src={ASSETS.heroNeighborhood}
              alt="Khu phố xanh sạch đẹp nơi em sống tại phường Phước Long"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* BÉ HỌC CÙNG CÔ - 3 Big Child-Friendly Buttons */}
      <section className="rounded-3xl bg-white border border-sky-200 p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">BÉ HỌC CÙNG CÔ</h2>
          <AudioButton
            text="Bé học cùng cô gồm ba hoạt động lớn: Nghe cô đọc bài, Xem quan sát tranh ảnh, và Chơi trò chơi học tập."
            trackId="home-three-pillars"
            label="NGHE GIỚI THIỆU"
            size="sm"
            variant="soft"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            type="button"
            onClick={() => onNavigate('module-1')}
            className="p-5 rounded-2xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-left flex items-center gap-4 transition-colors cursor-pointer"
          >
            <div className="w-14 h-14 rounded-2xl bg-sky-600 text-white flex items-center justify-center shrink-0">
              <Volume2 className="w-7 h-7" />
            </div>
            <div>
              <p className="text-xl font-extrabold text-sky-900">NGHE</p>
              <p className="text-sm font-semibold text-sky-800 mt-0.5">Nghe cô đọc bài</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('map')}
            className="p-5 rounded-2xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-left flex items-center gap-4 transition-colors cursor-pointer"
          >
            <div className="w-14 h-14 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
              <Eye className="w-7 h-7" />
            </div>
            <div>
              <p className="text-xl font-extrabold text-emerald-900">XEM</p>
              <p className="text-sm font-semibold text-emerald-800 mt-0.5">Quan sát tranh ảnh</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('games')}
            className="p-5 rounded-2xl bg-orange-50 hover:bg-orange-100 border border-orange-200 text-left flex items-center gap-4 transition-colors cursor-pointer"
          >
            <div className="w-14 h-14 rounded-2xl bg-orange-600 text-white flex items-center justify-center shrink-0">
              <Gamepad2 className="w-7 h-7" />
            </div>
            <div>
              <p className="text-xl font-extrabold text-orange-900">CHƠI</p>
              <p className="text-sm font-semibold text-orange-800 mt-0.5">Chơi trò chơi học tập</p>
            </div>
          </button>
        </div>
      </section>

      {/* GÓC KỂ CHUYỆN CỦA BÉ Showcase */}
      {featuredStory && (
        <section className="rounded-3xl bg-white border border-amber-200 p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-6">
              <StorySceneIllustration
                preset={featuredStory.coverPreset}
                customImageUrl={featuredStory.coverImageUrl}
                mood="happy"
                title={featuredStory.title}
              />
            </div>

            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-extrabold text-amber-700 uppercase">
                GÓC KỂ CHUYỆN CỦA BÉ · {stories.length} TRUYỆN TRANH AI CÓ GIỌNG KỂ
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                {featuredStory.title}
              </h2>
              <p className="text-sm sm:text-base font-medium text-slate-700">
                Truyện tranh {featuredStory.scenes.length} bức – Có hình ảnh minh họa từng cảnh và
                giọng kể tiếng Việt truyền cảm cho học sinh lớp 1.
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onOpenStory(featuredStory.id)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-extrabold text-sm cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>Nghe toàn bộ truyện</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('stories')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-sky-50 hover:bg-sky-100 text-sky-900 border border-sky-200 font-bold text-sm cursor-pointer"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Xem cả {stories.length} truyện kể</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Six Main Educational Topic Cards */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <p className="text-xs font-semibold text-emerald-700">
              Môn Tự nhiên và Xã hội lớp 1 · Giáo dục địa phương
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              6 Chủ đề khám phá dành cho bé
            </h2>
          </div>
          <p className="text-sm text-slate-600 tabular-nums">
            Đã hoàn thành {progress.completedModules.length}/6 chủ đề
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {MODULES.map((mod) => {
            const style = ACCENT_CARD_STYLES[mod.accentColor] || ACCENT_CARD_STYLES.sky;
            const isDone = progress.completedModules.includes(mod.id);
            return (
              <article
                key={mod.id}
                className={`rounded-3xl border ${style.border} ${style.bg} p-5 flex flex-col justify-between gap-4 transition-transform duration-200 hover:-translate-y-0.5`}
              >
                <div className="space-y-4">
                  <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden bg-white border border-white/80">
                    <SafeImage
                      src={mod.imagePath}
                      alt={mod.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                      <span className={style.kicker}>Chủ đề {mod.order} · 3 bài học</span>
                      {isDone && (
                        <span className="inline-flex items-center gap-1 text-emerald-700">
                          <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                          <span>Đã đạt sao</span>
                        </span>
                      )}
                    </div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-xl font-bold text-slate-900">{mod.title}</h3>
                      <AudioButton
                        text={`Chủ đề ${mod.order}: ${mod.title}. ${mod.description}`}
                        trackId={`home-mod-${mod.id}`}
                        label={`Nghe giới thiệu ${mod.title}`}
                        variant="icon"
                      />
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">{mod.description}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate(mod.id as ModuleId)}
                  className={`w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl font-bold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${style.btn}`}
                >
                  <span>Khám phá</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* Four Featured Highlights Row */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Học liệu mới */}
        <div className="rounded-3xl bg-white border border-slate-200 p-6 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <BookOpen className="w-5 h-5 text-sky-600" />
              <h2 className="text-xl font-bold text-slate-900">Học liệu mới</h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('library')}
              className="text-sm font-semibold text-sky-700 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Xem tất cả
            </button>
          </div>
          <div className="space-y-3">
            {newestResources.map((res) => (
              <button
                key={res.id}
                type="button"
                onClick={() => onOpenResource(res)}
                className="w-full text-left p-3.5 rounded-2xl bg-sky-50/60 hover:bg-sky-50 border border-sky-100 flex items-center justify-between gap-3 transition-colors cursor-pointer"
              >
                <div className="min-w-0">
                  <p className="text-xs font-medium text-sky-700">
                    {res.category} · {res.topicLabel}
                  </p>
                  <p className="font-bold text-sm sm:text-base text-slate-900 truncate mt-0.5">
                    {res.title}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-sky-600 shrink-0" />
              </button>
            ))}
          </div>
        </div>

        {/* Trò chơi hôm nay */}
        <div className="rounded-3xl bg-white border border-slate-200 p-6 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Gamepad2 className="w-5 h-5 text-orange-600" />
              <h2 className="text-xl font-bold text-slate-900">Trò chơi hôm nay</h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('games')}
              className="text-sm font-semibold text-orange-700 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Mở góc trò chơi
            </button>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            6 trò chơi vui nhộn giúp bé ghi nhớ bài học nhanh hơn cùng bạn Nam và bạn Linh.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { title: 'Bé khám phá Phước Long', desc: 'Quan sát tranh và chọn đáp án đúng' },
              { title: 'Ai nhanh mắt hơn?', desc: 'Tìm nhanh hành động bảo vệ môi trường' },
              { title: 'Ghép hình đúng', desc: 'Nối cô chú lao động với nghề nghiệp' },
              { title: 'Bé đi chợ', desc: 'Chọn thực phẩm tươi và nói lời lễ phép' },
            ].map((g) => (
              <button
                key={g.title}
                type="button"
                onClick={() => onNavigate('games')}
                className="p-3.5 rounded-2xl bg-orange-50/70 hover:bg-orange-50 border border-orange-100 text-left transition-colors cursor-pointer"
              >
                <p className="font-bold text-sm text-slate-900">{g.title}</p>
                <p className="text-xs text-slate-600 mt-1">{g.desc}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Góc khám phá */}
        <div className="rounded-3xl bg-white border border-slate-200 p-6 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <Compass className="w-5 h-5 text-emerald-600" />
              <h2 className="text-xl font-bold text-slate-900">Góc khám phá</h2>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Bấm vào bản đồ minh họa phường Phước Long để ghé thăm{' '}
              <strong className="text-slate-800">{SCHOOL_NAME}</strong>, công viên cây xanh, chợ
              và khu dân cư quanh em.
            </p>
            <div className="rounded-2xl overflow-hidden border border-emerald-100 aspect-[16/9] bg-emerald-50">
              <SafeImage
                src={ASSETS.schoolCampus}
                alt="Khám phá Trường Tiểu học Nguyễn Văn Bá và phường Phước Long"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('map')}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <MapPin className="w-4 h-4" />
            <span>Mở Bản đồ khám phá phường Phước Long</span>
          </button>
        </div>

        {/* Những việc tốt em đã làm */}
        <div className="rounded-3xl bg-white border border-slate-200 p-6 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Heart className="w-5 h-5 text-pink-600" />
                <h2 className="text-xl font-bold text-slate-900">Những việc tốt em đã làm</h2>
              </div>
              <span className="text-sm font-bold text-pink-700 tabular-nums">
                {completedDeeds.length}/{GOOD_DEEDS_LIST.length} việc
              </span>
            </div>
            <p className="text-sm text-slate-600">
              Đánh dấu những việc tốt em đã thực hiện hôm nay cùng ba mẹ hoặc thầy cô:
            </p>
            <div className="space-y-2">
              {GOOD_DEEDS_LIST.slice(0, 4).map((deed) => {
                const checked = completedDeeds.includes(deed.id);
                return (
                  <button
                    key={deed.id}
                    type="button"
                    onClick={() => onToggleDeed(deed.id)}
                    className={`w-full flex items-center gap-3 p-3 rounded-2xl border text-left transition-colors cursor-pointer ${
                      checked
                        ? 'bg-pink-50 border-pink-200 text-pink-950'
                        : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-pink-50/50'
                    }`}
                  >
                    <CheckCircle2
                      className={`w-5 h-5 shrink-0 ${
                        checked ? 'text-pink-600 fill-pink-100' : 'text-slate-300'
                      }`}
                    />
                    <span className="text-sm font-medium">{deed.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('module-6')}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-pink-600 hover:bg-pink-700 text-white font-bold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Mở Nhật ký việc tốt (Chủ đề 6)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
};
