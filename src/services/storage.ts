import { INITIAL_MAP_NODES, INITIAL_RESOURCES } from '../data/curriculum';
import { INITIAL_STORIES } from '../data/stories';
import {
  LearningResource,
  MapLocationNode,
  ModuleId,
  StorageAdapter,
  StoryBookData,
  StudentProgress,
} from '../types/education';

const KEYS = {
  PROGRESS: 'phuoc_long_grade1_progress_v1',
  RESOURCES: 'phuoc_long_grade1_resources_v2',
  MAP_NODES: 'phuoc_long_grade1_map_v1',
  STORIES: 'phuoc_long_grade1_stories_v1',
};

const DEFAULT_PROGRESS: StudentProgress = {
  completedLessons: [],
  completedModules: [],
  completedGoodDeeds: [],
  completedStories: [],
  gameScores: {},
  lastVisitedPage: 'home',
};

class LocalStorageAdapter implements StorageAdapter {
  getProgress(): StudentProgress {
    try {
      const raw = localStorage.getItem(KEYS.PROGRESS);
      if (!raw) return { ...DEFAULT_PROGRESS };
      const parsed = JSON.parse(raw) as Partial<StudentProgress>;
      return {
        completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
        completedModules: Array.isArray(parsed.completedModules) ? parsed.completedModules : [],
        completedGoodDeeds: Array.isArray(parsed.completedGoodDeeds)
          ? parsed.completedGoodDeeds
          : [],
        completedStories: Array.isArray(parsed.completedStories) ? parsed.completedStories : [],
        gameScores:
          parsed.gameScores && typeof parsed.gameScores === 'object' ? parsed.gameScores : {},
        lastVisitedPage: parsed.lastVisitedPage || 'home',
      };
    } catch {
      return { ...DEFAULT_PROGRESS };
    }
  }

  saveProgress(progress: StudentProgress): void {
    try {
      localStorage.setItem(KEYS.PROGRESS, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }

  getResources(): LearningResource[] {
    try {
      const raw = localStorage.getItem(KEYS.RESOURCES);
      if (!raw) return INITIAL_RESOURCES;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_RESOURCES;
    } catch {
      return INITIAL_RESOURCES;
    }
  }

  saveResources(resources: LearningResource[]): void {
    try {
      localStorage.setItem(KEYS.RESOURCES, JSON.stringify(resources));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }

  getMapNodes(): MapLocationNode[] {
    try {
      const raw = localStorage.getItem(KEYS.MAP_NODES);
      if (!raw) return INITIAL_MAP_NODES;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_MAP_NODES;
    } catch {
      return INITIAL_MAP_NODES;
    }
  }

  saveMapNodes(nodes: MapLocationNode[]): void {
    try {
      localStorage.setItem(KEYS.MAP_NODES, JSON.stringify(nodes));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }

  getStories(): StoryBookData[] {
    try {
      const raw = localStorage.getItem(KEYS.STORIES);
      if (!raw) return INITIAL_STORIES;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_STORIES;
    } catch {
      return INITIAL_STORIES;
    }
  }

  saveStories(stories: StoryBookData[]): void {
    try {
      localStorage.setItem(KEYS.STORIES, JSON.stringify(stories));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }

  resetAll(): void {
    try {
      localStorage.removeItem(KEYS.PROGRESS);
      localStorage.removeItem(KEYS.RESOURCES);
      localStorage.removeItem(KEYS.MAP_NODES);
      localStorage.removeItem(KEYS.STORIES);
    } catch {
      // Ignore
    }
  }
}

export const storageService = new LocalStorageAdapter();

export function toggleModuleCompleted(
  current: StudentProgress,
  moduleId: ModuleId
): StudentProgress {
  const exists = current.completedModules.includes(moduleId);
  const completedModules = exists
    ? current.completedModules
    : [...current.completedModules, moduleId];
  return { ...current, completedModules };
}

export function extractYouTubeEmbedUrl(url?: string): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  const regExp =
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/;
  const match = trimmed.match(regExp);
  if (match && match[1]) {
    return `https://www.youtube.com/embed/${match[1]}`;
  }
  return null;
}
