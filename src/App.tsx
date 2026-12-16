import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  BookOpenText,
  Gamepad2,
  GraduationCap,
  Heart,
  Home,
  MapPin,
  Menu,
  School,
  ShieldCheck,
  Star,
  Trees,
  Users,
  X,
} from 'lucide-react';
import { AchievementModal } from './components/AchievementModal';
import { GlobalAudioToolbar } from './components/AudioControls';
import { GameCenter } from './components/GameCenter';
import { HomePage } from './components/HomePage';
import { ModuleDetailView } from './components/ModuleDetailView';
import { PhuocLongMap } from './components/PhuocLongMap';
import { ResourceLibrary, ResourceModal } from './components/ResourceLibrary';
import { StoryBook } from './components/storybook/StoryBook';
import { TeacherDashboard } from './components/TeacherDashboard';
import { MODULES, SCHOOL_NAME, WARD_NAME } from './data/curriculum';
import { storageService, toggleModuleCompleted } from './services/storage';
import { ttsService } from './services/tts';
import {
  LearningResource,
  MapLocationNode,
  ModuleId,
  PageId,
  StoryBookData,
  StudentProgress,
} from './types/education';
import { soundFX } from './utils/sound';

interface NavEntry {
  id: PageId;
  label: string;
  icon: React.ReactNode;
  isModule?: boolean;
}

const MAIN_MENU_ITEMS: NavEntry[] = [
  { id: 'home', label: 'Trang chủ', icon: <Home className="w-4 h-4 shrink-0" /> },
  {
    id: 'module-1',
    label: 'Phước Long quê em',
    icon: <MapPin className="w-4 h-4 shrink-0" />,
    isModule: true,
  },
  {
    id: 'module-2',
    label: 'Ngôi nhà và trường học',
    icon: <School className="w-4 h-4 shrink-0" />,
    isModule: true,
  },
  {
    id: 'module-3',
    label: 'Cộng đồng quanh em',
    icon: <Users className="w-4 h-4 shrink-0" />,
    isModule: true,
  },
  {
    id: 'module-4',
    label: 'Thiên nhiên và môi trường',
    icon: <Trees className="w-4 h-4 shrink-0" />,
    isModule: true,
  },
  {
    id: 'module-5',
    label: 'An toàn mỗi ngày',
    icon: <ShieldCheck className="w-4 h-4 shrink-0" />,
    isModule: true,
  },
  {
    id: 'module-6',
    label: 'Em làm việc tốt',
    icon: <Heart className="w-4 h-4 shrink-0" />,
    isModule: true,
  },
  { id: 'games', label: 'Góc trò chơi', icon: <Gamepad2 className="w-4 h-4 shrink-0" /> },
  { id: 'teacher', label: 'Góc giáo viên', icon: <GraduationCap className="w-4 h-4 shrink-0" /> },
];

export default function App() {
  const [progress, setProgress] = useState<StudentProgress>(() => storageService.getProgress());
  const [resources, setResources] = useState<LearningResource[]>(() =>
    storageService.getResources()
  );
  const [mapNodes, setMapNodes] = useState<MapLocationNode[]>(() => storageService.getMapNodes());
  const [stories, setStories] = useState<StoryBookData[]>(() => storageService.getStories());

  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [selectedStoryId, setSelectedStoryId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [achievementOpen, setAchievementOpen] = useState(false);
  const [previewResource, setPreviewResource] = useState<LearningResource | null>(null);

  useEffect(() => {
    storageService.saveProgress(progress);
  }, [progress]);

  const navigateTo = (page: PageId) => {
    ttsService.stop();
    soundFX.playClick();
    setCurrentPage(page);
    setMobileMenuOpen(false);
    setProgress((prev) => ({ ...prev, lastVisitedPage: page }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCompleteLesson = (lessonId: string) => {
    setProgress((prev) => {
      if (prev.completedLessons.includes(lessonId)) return prev;
      return {
        ...prev,
        completedLessons: [...prev.completedLessons, lessonId],
      };
    });
  };

  const handleCompleteModule = (moduleId: ModuleId) => {
    setProgress((prev) => {
      const next = toggleModuleCompleted(prev, moduleId);
      if (
        next.completedModules.length === MODULES.length &&
        prev.completedModules.length < MODULES.length
      ) {
        setTimeout(() => {
          soundFX.playCelebration();
          setAchievementOpen(true);
        }, 400);
      }
      return next;
    });
  };

  const handleToggleDeed = (deedId: string) => {
    setProgress((prev) => {
      const exists = prev.completedGoodDeeds.includes(deedId);
      const completedGoodDeeds = exists
        ? prev.completedGoodDeeds.filter((id) => id !== deedId)
        : [...prev.completedGoodDeeds, deedId];
      if (!exists) {
        soundFX.playSuccess();
      } else {
        soundFX.playClick();
      }
      return { ...prev, completedGoodDeeds };
    });
  };

  const handleSaveGameScore = (gameId: string, score: number) => {
    setProgress((prev) => {
      const best = Math.max(prev.gameScores[gameId] || 0, score);
      return {
        ...prev,
        gameScores: { ...prev.gameScores, [gameId]: best },
      };
    });
  };

  const handleSaveResources = (nextResources: LearningResource[]) => {
    setResources(nextResources);
    storageService.saveResources(nextResources);
  };

  const handleSaveMapNodes = (nextNodes: MapLocationNode[]) => {
    setMapNodes(nextNodes);
    storageService.saveMapNodes(nextNodes);
  };

  const handleSaveStories = (nextStories: StoryBookData[]) => {
    setStories(nextStories);
    storageService.saveStories(nextStories);
  };

  const handleOpenStory = (storyId: string) => {
    ttsService.stop();
    soundFX.playClick();
    setPreviewResource(null);
    setSelectedStoryId(storyId);
    setCurrentPage('stories');
    setMobileMenuOpen(false);
    setProgress((prev) => ({ ...prev, lastVisitedPage: 'stories' }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCompleteStory = (storyId: string) => {
    setProgress((prev) => {
      if (prev.completedStories.includes(storyId)) return prev;
      return {
        ...prev,
        completedStories: [...prev.completedStories, storyId],
      };
    });
  };

  const handleOpenResource = (res: LearningResource) => {
    if (res.storyId) {
      handleOpenStory(res.storyId);
      return;
    }
    setPreviewResource(res);
  };

  const handleResetDemoData = () => {
    ttsService.stop();
    storageService.resetAll();
    setProgress(storageService.getProgress());
    setResources(storageService.getResources());
    setMapNodes(storageService.getMapNodes());
    setStories(storageService.getStories());
  };

  const isModulePage = currentPage.startsWith('module-');

  return (
    <div className="min-h-screen flex flex-col bg-[#F4FAFF] text-slate-900">
      {/* Top Bar (Strict 3-zone single-row header) */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-sky-100 no-print">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Wordmark */}
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="text-base sm:text-lg font-extrabold tracking-tight text-sky-700 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Phước Long Quê Em
          </button>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600">
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className={`hover:text-sky-700 hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer ${
                currentPage === 'home' ? 'text-sky-700 underline' : ''
              }`}
            >
              Trang chủ
            </button>
            <button
              type="button"
              onClick={() => navigateTo('stories')}
              className={`hover:text-sky-700 hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer ${
                currentPage === 'stories' ? 'text-sky-700 underline' : ''
              }`}
            >
              Kể chuyện
            </button>
            <button
              type="button"
              onClick={() => navigateTo('map')}
              className={`hover:text-sky-700 hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer ${
                currentPage === 'map' ? 'text-sky-700 underline' : ''
              }`}
            >
              Bản đồ
            </button>
            <button
              type="button"
              onClick={() => navigateTo('library')}
              className={`hover:text-sky-700 hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer ${
                currentPage === 'library' ? 'text-sky-700 underline' : ''
              }`}
            >
              Thư viện
            </button>
            <button
              type="button"
              onClick={() => navigateTo('teacher')}
              className={`hover:text-sky-700 hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer ${
                currentPage === 'teacher' ? 'text-sky-700 underline' : ''
              }`}
            >
              Góc giáo viên
            </button>
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                setAchievementOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-extrabold text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
            >
              <Star className="w-4 h-4 fill-white text-amber-800" />
              <span>Thành tích: {progress.completedModules.length}/6</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Mở menu điều hướng"
              className="lg:hidden w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-sky-100 px-4 py-4 space-y-1.5 no-print">
          {MAIN_MENU_ITEMS.map((item) => {
            const active = currentPage === item.id;
            const done =
              item.isModule && progress.completedModules.includes(item.id as ModuleId);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                  active
                    ? 'bg-sky-600 text-white'
                    : 'text-slate-700 hover:bg-sky-50'
                }`}
              >
                <span className="flex items-center gap-2.5 truncate">
                  {item.icon}
                  <span className="truncate">{item.label}</span>
                </span>
                {done && <Star className="w-4 h-4 fill-amber-400 text-amber-500 shrink-0" />}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => navigateTo('stories')}
            className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-bold cursor-pointer ${
              currentPage === 'stories'
                ? 'bg-orange-500 text-white'
                : 'text-slate-700 hover:bg-orange-50'
            }`}
          >
            <BookOpenText className="w-4 h-4 shrink-0" />
            <span>Góc kể chuyện của bé</span>
          </button>
          <button
            type="button"
            onClick={() => navigateTo('map')}
            className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-bold cursor-pointer ${
              currentPage === 'map' ? 'bg-emerald-600 text-white' : 'text-slate-700 hover:bg-emerald-50'
            }`}
          >
            <MapPin className="w-4 h-4 shrink-0" />
            <span>Bản đồ khám phá Phước Long</span>
          </button>
          <button
            type="button"
            onClick={() => navigateTo('library')}
            className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-bold cursor-pointer ${
              currentPage === 'library' ? 'bg-sky-600 text-white' : 'text-slate-700 hover:bg-sky-50'
            }`}
          >
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>Thư viện học liệu số</span>
          </button>
        </div>
      )}

      {/* Main Content Layout with Desktop 9-Item Learning Sidebar */}
      <div className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 flex gap-6 items-start">
        <aside className="hidden lg:block w-64 shrink-0 sticky top-24 space-y-4 no-print">
          <div className="rounded-3xl bg-white border border-sky-100 p-3.5 space-y-1">
            <p className="px-3 py-1.5 text-xs font-bold text-slate-400 uppercase tracking-wide">
              Mục lục học tập
            </p>
            {MAIN_MENU_ITEMS.map((item) => {
              const active = currentPage === item.id;
              const done =
                item.isModule && progress.completedModules.includes(item.id as ModuleId);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-2xl text-sm font-bold transition-colors text-left cursor-pointer ${
                    active
                      ? 'bg-sky-600 text-white'
                      : 'text-slate-700 hover:bg-sky-50 hover:text-sky-800'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    {item.icon}
                    <span className="truncate">{item.label}</span>
                  </span>
                  {done && <Star className="w-4 h-4 fill-amber-400 text-amber-500 shrink-0" />}
                </button>
              );
            })}
          </div>

          <div className="rounded-3xl bg-white border border-emerald-100 p-3.5 space-y-1">
            <p className="px-3 py-1.5 text-xs font-bold text-slate-400 uppercase tracking-wide">
              Tiện ích khám phá
            </p>
            <button
              type="button"
              onClick={() => navigateTo('stories')}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-2xl text-sm font-bold text-left transition-colors cursor-pointer ${
                currentPage === 'stories'
                  ? 'bg-orange-500 text-white'
                  : 'text-slate-700 hover:bg-orange-50'
              }`}
            >
              <BookOpenText className="w-4 h-4 shrink-0" />
              <span className="truncate">Góc kể chuyện của bé</span>
            </button>
            <button
              type="button"
              onClick={() => navigateTo('map')}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-2xl text-sm font-bold text-left transition-colors cursor-pointer ${
                currentPage === 'map'
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-700 hover:bg-emerald-50'
              }`}
            >
              <MapPin className="w-4 h-4 shrink-0" />
              <span className="truncate">Bản đồ Phước Long</span>
            </button>
            <button
              type="button"
              onClick={() => navigateTo('library')}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-2xl text-sm font-bold text-left transition-colors cursor-pointer ${
                currentPage === 'library'
                  ? 'bg-sky-600 text-white'
                  : 'text-slate-700 hover:bg-sky-50'
              }`}
            >
              <BookOpen className="w-4 h-4 shrink-0" />
              <span className="truncate">Thư viện học liệu</span>
            </button>
          </div>
        </aside>

        <main className="flex-1 min-w-0">
          {currentPage === 'home' && (
            <HomePage
              progress={progress}
              resources={resources}
              stories={stories}
              onNavigate={navigateTo}
              onToggleDeed={handleToggleDeed}
              onOpenResource={handleOpenResource}
              onOpenStory={handleOpenStory}
            />
          )}

          {isModulePage && (
            <ModuleDetailView
              moduleId={currentPage as ModuleId}
              progress={progress}
              resources={resources}
              onCompleteLesson={handleCompleteLesson}
              onCompleteModule={handleCompleteModule}
              onToggleDeed={handleToggleDeed}
              onNavigate={navigateTo}
              onOpenResource={handleOpenResource}
            />
          )}

          {currentPage === 'stories' && (
            <StoryBook
              stories={stories}
              initialStoryId={selectedStoryId}
              completedStories={progress.completedStories}
              onCompleteStory={handleCompleteStory}
            />
          )}

          {currentPage === 'games' && (
            <GameCenter gameScores={progress.gameScores} onSaveScore={handleSaveGameScore} />
          )}

          {currentPage === 'map' && <PhuocLongMap nodes={mapNodes} onNavigate={navigateTo} />}

          {currentPage === 'library' && (
            <ResourceLibrary
              resources={resources}
              selectedResource={previewResource}
              onSelectResource={setPreviewResource}
              onOpenStory={handleOpenStory}
              onNavigate={navigateTo}
            />
          )}

          {currentPage === 'teacher' && (
            <TeacherDashboard
              resources={resources}
              mapNodes={mapNodes}
              stories={stories}
              onSaveResources={handleSaveResources}
              onSaveMapNodes={handleSaveMapNodes}
              onSaveStories={handleSaveStories}
              onResetDemoData={handleResetDemoData}
            />
          )}
        </main>
      </div>

      {/* Quiet Footer */}
      <footer className="bg-white border-t border-sky-100 mt-8 no-print">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-slate-600">
          <div className="text-center sm:text-left">
            <p className="font-bold text-slate-900">
              EM YÊU PHƯỜNG PHƯỚC LONG – NƠI EM SỐNG VÀ LỚN LÊN
            </p>
            <p className="mt-0.5">
              {SCHOOL_NAME} · {WARD_NAME}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 font-semibold">
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className="hover:text-sky-700 cursor-pointer"
            >
              Trang chủ
            </button>
            <button
              type="button"
              onClick={() => navigateTo('stories')}
              className="hover:text-sky-700 cursor-pointer"
            >
              Góc kể chuyện
            </button>
            <button
              type="button"
              onClick={() => navigateTo('map')}
              className="hover:text-sky-700 cursor-pointer"
            >
              Bản đồ
            </button>
            <button
              type="button"
              onClick={() => navigateTo('library')}
              className="hover:text-sky-700 cursor-pointer"
            >
              Thư viện học liệu
            </button>
            <button
              type="button"
              onClick={() => navigateTo('teacher')}
              className="hover:text-sky-700 cursor-pointer"
            >
              Góc giáo viên
            </button>
          </div>
        </div>
      </footer>

      {/* Global Resource Modal when triggered outside ResourceLibrary */}
      {previewResource && currentPage !== 'library' && (
        <ResourceModal
          resource={previewResource}
          onClose={() => setPreviewResource(null)}
          onGoTeacher={() => {
            setPreviewResource(null);
            navigateTo('teacher');
          }}
        />
      )}

      {/* Achievement & Motivation Modal */}
      <AchievementModal
        isOpen={achievementOpen}
        onClose={() => setAchievementOpen(false)}
        completedModules={progress.completedModules}
        completedDeedsCount={progress.completedGoodDeeds.length}
        gameScores={progress.gameScores}
        onSelectModule={(id) => navigateTo(id)}
      />

      {/* Global Floating Audio Controller while TTS is active */}
      <GlobalAudioToolbar />
    </div>
  );
}
