export type PageId =
  | 'home'
  | 'module-1'
  | 'module-2'
  | 'module-3'
  | 'module-4'
  | 'module-5'
  | 'module-6'
  | 'games'
  | 'library'
  | 'stories'
  | 'map'
  | 'teacher';

export type ModuleId =
  | 'module-1'
  | 'module-2'
  | 'module-3'
  | 'module-4'
  | 'module-5'
  | 'module-6';

export type ResourceCategory =
  | 'Hình ảnh địa phương'
  | 'Video khám phá'
  | 'Truyện tranh AI'
  | 'Trò chơi tương tác'
  | 'Phiếu học tập'
  | 'Tài liệu dành cho giáo viên';

export type SpeechSpeed = 'slow' | 'normal' | 'fast';

export interface LessonItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  keyPoints: string[];
  observationPrompt: string;
  practiceTip: string;
}

export interface ComicPanel {
  id: string;
  speaker: 'Nam' | 'Linh' | 'Cô giáo' | 'Người dẫn chuyện';
  caption: string;
  dialogue: string;
  sceneTheme: 'sky' | 'green' | 'yellow' | 'orange' | 'pink';
}

export type SceneIllustrationPreset =
  | 'neighborhood-trash'
  | 'park-discussion'
  | 'cleaning-together'
  | 'watering-trees'
  | 'green-street-happy'
  | 'school-gate-morning'
  | 'classroom-greeting'
  | 'school-break-play'
  | 'classroom-tidy'
  | 'market-entrance'
  | 'market-veggies'
  | 'market-polite'
  | 'traffic-helmet'
  | 'traffic-sidewalk'
  | 'traffic-light'
  | 'traffic-crosswalk'
  | 'neighbor-heavy-bags'
  | 'neighbor-helping'
  | 'neighbor-thank-you'
  | 'explore-houses'
  | 'explore-school-map'
  | 'explore-park-family'
  | 'celebration-phuoc-long';

export interface StoryDialogueLine {
  speaker: 'Nam' | 'Linh' | 'Mẹ' | 'Cô giáo' | 'Bà hàng xóm' | 'Cô bán hàng' | 'Ba';
  text: string;
}

export interface StorySceneData {
  id: string;
  sceneNumber: number;
  title: string;
  narrative: string;
  dialogues: StoryDialogueLine[];
  illustrationPreset: SceneIllustrationPreset;
  customImageUrl?: string;
  audioUrl?: string;
  mood: 'happy' | 'curious' | 'concerned' | 'helping' | 'proud';
}

export type StoryQuizType = 'choice' | 'order' | 'good-bad' | 'match';

export interface StoryQuizQuestion {
  id: string;
  type: StoryQuizType;
  question: string;
  options: string[];
  correctIndex: number;
  orderItems?: string[]; // For 'order' question type
}

export interface StoryBookData {
  id: string;
  title: string;
  topicId: ModuleId;
  topicLabel: string;
  themeSummary: string;
  coverPreset: SceneIllustrationPreset;
  coverImageUrl?: string;
  charactersIntro: string;
  educationalMessage: string;
  fullAudioUrl?: string;
  scenes: StorySceneData[];
  quiz: StoryQuizQuestion[];
  isCustom?: boolean;
  createdAt: string;
}

export interface LearningModule {
  id: ModuleId;
  order: number;
  title: string;
  shortTitle: string;
  description: string;
  objective: string;
  accentColor: 'sky' | 'green' | 'orange' | 'amber' | 'rose' | 'teal';
  imagePath: string;
  imageAlt: string;
  lessons: LessonItem[];
  activityTitle: string;
  activitySubtitle: string;
}

export interface LearningResource {
  id: string;
  title: string;
  category: ResourceCategory;
  topicId: ModuleId | 'general';
  topicLabel: string;
  description: string;
  imageUrl?: string;
  mediaUrl?: string;
  content?: string;
  comicPanels?: ComicPanel[];
  storyId?: string;
  isPlaceholder?: boolean;
  createdAt: string;
}

export interface GoodDeedItem {
  id: string;
  title: string;
  category: string;
  iconName: 'heart' | 'trash' | 'book' | 'smile' | 'tree' | 'users';
}

export interface MapLocationNode {
  id: string;
  title: string;
  category: string;
  xPercent: number;
  yPercent: number;
  description: string;
  activityQuestion: string;
  activityOptions: string[];
  correctOptionIndex: number;
  imageUrl?: string;
  videoUrl?: string;
  isIllustrative: boolean;
  notice?: string;
}

export interface StudentProgress {
  completedLessons: string[];
  completedModules: ModuleId[];
  completedGoodDeeds: string[];
  completedStories: string[];
  gameScores: Record<string, number>;
  lastVisitedPage: PageId;
}

export interface StorageAdapter {
  getProgress(): StudentProgress;
  saveProgress(progress: StudentProgress): void;
  getResources(): LearningResource[];
  saveResources(resources: LearningResource[]): void;
  getMapNodes(): MapLocationNode[];
  saveMapNodes(nodes: MapLocationNode[]): void;
  getStories(): StoryBookData[];
  saveStories(stories: StoryBookData[]): void;
}
