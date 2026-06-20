import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Word, words as allWords } from '../data/words';

export type SortMode = 'random' | 'alphabetical';
export type ViewMode = 'study' | 'mastered' | 'pending' | 'review';
export type WordStatus = 'mastered' | 'pending' | 'new';

const EBINGHAUS_INTERVALS = [
  5 * 60 * 1000,
  30 * 60 * 1000,
  12 * 60 * 60 * 1000,
  24 * 60 * 60 * 1000,
  2 * 24 * 60 * 60 * 1000,
  4 * 24 * 60 * 60 * 1000,
  7 * 24 * 60 * 60 * 1000,
  15 * 24 * 60 * 60 * 1000,
  30 * 24 * 60 * 60 * 1000,
];

export const INTERVAL_LABELS = [
  '5 分钟后',
  '30 分钟后',
  '12 小时后',
  '1 天后',
  '2 天后',
  '4 天后',
  '7 天后',
  '15 天后',
  '30 天后',
];

interface WordProgress {
  status: 'mastered' | 'pending';
  reviewCount: number;
  lastReviewed: number;
  level: number;
  nextReviewAt: number;
  consecutiveCorrect: number;
}

interface AppState {
  progress: Record<number, WordProgress>;
  sortMode: SortMode;
  activeFilter: string | null;
  currentView: ViewMode;
  currentIndex: number;
  isFlipped: boolean;
  smartPushEnabled: boolean;
  smartPushCount: number;
  smartPushCards: number[];
  smartPushGeneratedAt: number;

  getFilteredWords: () => Word[];
  getMasteredWords: () => Word[];
  getPendingWords: () => Word[];
  getReviewWords: () => Word[];
  getSmartPushWords: () => Word[];
  getCurrentWord: () => Word | null;
  getStats: () => { total: number; mastered: number; pending: number; progress: number; dueReview: number; newWords: number };
  getWordProgress: (id: number) => WordProgress | undefined;

  markAsMastered: () => void;
  markAsPending: () => void;
  goToNext: () => void;
  goToPrev: () => void;
  goToIndex: (index: number) => void;
  setSortMode: (mode: SortMode) => void;
  setActiveFilter: (filter: string | null) => void;
  setCurrentView: (view: ViewMode) => void;
  toggleFlip: () => void;
  resetFlip: () => void;
  resetProgress: () => void;
  toggleSmartPush: () => void;
  setSmartPushCount: (count: number) => void;
  generateSmartPushCards: () => void;
}

const shuffleArray = <T>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      progress: {},
      sortMode: 'alphabetical',
      activeFilter: null,
      currentView: 'study',
      currentIndex: 0,
      isFlipped: false,
      smartPushEnabled: false,
      smartPushCount: 20,
      smartPushCards: [],
      smartPushGeneratedAt: 0,

      getWordProgress: (id: number) => {
        return get().progress[id];
      },

      getFilteredWords: () => {
        const { sortMode, activeFilter } = get();
        let result = [...allWords];

        if (activeFilter) {
          result = result.filter(word => word.tags.includes(activeFilter));
        }

        if (sortMode === 'alphabetical') {
          result.sort((a, b) => a.word.localeCompare(b.word));
        } else {
          result = shuffleArray(result);
        }

        return result;
      },

      getMasteredWords: () => {
        const { progress, getFilteredWords } = get();
        return getFilteredWords().filter(word => progress[word.id]?.status === 'mastered');
      },

      getPendingWords: () => {
        const { progress, getFilteredWords } = get();
        return getFilteredWords().filter(word => {
          const p = progress[word.id];
          return !p || p.status === 'pending';
        });
      },

      getReviewWords: () => {
        const { progress, getFilteredWords } = get();
        const now = Date.now();
        return getFilteredWords().filter(word => {
          const p = progress[word.id];
          if (!p) return false;
          return p.status === 'mastered' && p.nextReviewAt <= now;
        }).sort((a, b) => {
          const pa = progress[a.id];
          const pb = progress[b.id];
          return (pa?.nextReviewAt ?? 0) - (pb?.nextReviewAt ?? 0);
        });
      },

      getSmartPushWords: () => {
        const { smartPushCards } = get();
        if (smartPushCards.length === 0) return [];
        return smartPushCards
          .map(id => allWords.find(w => w.id === id))
          .filter((w): w is Word => w !== undefined);
      },

      getCurrentWord: () => {
        const { currentView, currentIndex, getFilteredWords, getMasteredWords, getPendingWords, getReviewWords, getSmartPushWords, smartPushEnabled } = get();

        if (smartPushEnabled && currentView === 'study') {
          const list = getSmartPushWords();
          if (list.length > 0) {
            const safeIndex = Math.min(currentIndex, list.length - 1);
            return list[safeIndex] || null;
          }
        }

        let list: Word[];

        switch (currentView) {
          case 'mastered':
            list = getMasteredWords();
            break;
          case 'pending':
            list = getPendingWords();
            break;
          case 'review':
            list = getReviewWords();
            break;
          default:
            list = getFilteredWords();
        }

        if (list.length === 0) return null;
        const safeIndex = Math.min(currentIndex, list.length - 1);
        return list[safeIndex] || null;
      },

      getStats: () => {
        const { getFilteredWords, progress } = get();
        const filtered = getFilteredWords();
        const total = filtered.length;
        let mastered = 0;
        let pending = 0;
        let dueReview = 0;
        let newWords = 0;
        const now = Date.now();

        filtered.forEach(word => {
          const p = progress[word.id];
          if (p?.status === 'mastered') {
            mastered++;
            if (p.nextReviewAt <= now) {
              dueReview++;
            }
          } else if (p?.status === 'pending') {
            pending++;
          } else {
            newWords++;
          }
        });

        const progressPercent = total > 0 ? Math.round((mastered / total) * 100) : 0;

        return { total, mastered, pending, progress: progressPercent, dueReview, newWords };
      },

      markAsMastered: () => {
        const { getCurrentWord, progress, smartPushEnabled, currentView } = get();
        const word = getCurrentWord();
        if (!word) return;

        const existing = progress[word.id];
        const prevConsecutive = existing?.consecutiveCorrect || 0;
        const newConsecutive = prevConsecutive + 1;
        let newLevel = Math.min((existing?.level || 0) + 1, EBINGHAUS_INTERVALS.length - 1);

        if (newConsecutive >= 3) {
          newLevel = Math.min(newLevel + 1, EBINGHAUS_INTERVALS.length - 1);
        }

        const interval = EBINGHAUS_INTERVALS[newLevel];
        const nextReviewAt = Date.now() + interval;

        set({
          progress: {
            ...progress,
            [word.id]: {
              status: 'mastered',
              reviewCount: (existing?.reviewCount || 0) + 1,
              lastReviewed: Date.now(),
              level: newLevel,
              nextReviewAt,
              consecutiveCorrect: newConsecutive,
            },
          },
          isFlipped: false,
        });

        if (smartPushEnabled && currentView === 'study') {
          setTimeout(() => {
            const state = get();
            const remaining = state.smartPushCards.filter(id => id !== word.id);
            set({ smartPushCards: remaining, currentIndex: 0, isFlipped: false });
          }, 300);
        } else {
          setTimeout(() => get().goToNext(), 300);
        }
      },

      markAsPending: () => {
        const { getCurrentWord, progress, smartPushEnabled, currentView } = get();
        const word = getCurrentWord();
        if (!word) return;

        const existing = progress[word.id];

        set({
          progress: {
            ...progress,
            [word.id]: {
              status: 'pending',
              reviewCount: (existing?.reviewCount || 0) + 1,
              lastReviewed: Date.now(),
              level: 0,
              nextReviewAt: Date.now() + EBINGHAUS_INTERVALS[0],
              consecutiveCorrect: 0,
            },
          },
          isFlipped: false,
        });

        if (smartPushEnabled && currentView === 'study') {
          setTimeout(() => {
            const state = get();
            const reviewWordIds = state.getReviewWords().map(w => w.id);
            if (reviewWordIds.length > 0 && !state.smartPushCards.includes(reviewWordIds[0])) {
              const newCards = [...state.smartPushCards];
              const insertIdx = Math.min(2, newCards.length);
              newCards.splice(insertIdx, 0, reviewWordIds[0]);
              set({ smartPushCards: newCards });
            }
            const remaining = state.smartPushCards.filter(id => id !== word.id);
            set({ smartPushCards: remaining, currentIndex: 0, isFlipped: false });
          }, 300);
        } else {
          setTimeout(() => get().goToNext(), 300);
        }
      },

      goToNext: () => {
        const { currentView, currentIndex, getFilteredWords, getMasteredWords, getPendingWords, getReviewWords, getSmartPushWords, smartPushEnabled } = get();

        if (smartPushEnabled && currentView === 'study') {
          const list = getSmartPushWords();
          if (list.length === 0) return;
          const nextIndex = (currentIndex + 1) % list.length;
          set({ currentIndex: nextIndex, isFlipped: false });
          return;
        }

        let list: Word[];

        switch (currentView) {
          case 'mastered':
            list = getMasteredWords();
            break;
          case 'pending':
            list = getPendingWords();
            break;
          case 'review':
            list = getReviewWords();
            break;
          default:
            list = getFilteredWords();
        }

        if (list.length === 0) return;
        const nextIndex = (currentIndex + 1) % list.length;
        set({ currentIndex: nextIndex, isFlipped: false });
      },

      goToPrev: () => {
        const { currentView, currentIndex, getFilteredWords, getMasteredWords, getPendingWords, getReviewWords, getSmartPushWords, smartPushEnabled } = get();

        if (smartPushEnabled && currentView === 'study') {
          const list = getSmartPushWords();
          if (list.length === 0) return;
          const prevIndex = (currentIndex - 1 + list.length) % list.length;
          set({ currentIndex: prevIndex, isFlipped: false });
          return;
        }

        let list: Word[];

        switch (currentView) {
          case 'mastered':
            list = getMasteredWords();
            break;
          case 'pending':
            list = getPendingWords();
            break;
          case 'review':
            list = getReviewWords();
            break;
          default:
            list = getFilteredWords();
        }

        if (list.length === 0) return;
        const prevIndex = (currentIndex - 1 + list.length) % list.length;
        set({ currentIndex: prevIndex, isFlipped: false });
      },

      goToIndex: (index: number) => {
        set({ currentIndex: index, isFlipped: false });
      },

      setSortMode: (mode: SortMode) => {
        set({ sortMode: mode, currentIndex: 0, isFlipped: false });
      },

      setActiveFilter: (filter: string | null) => {
        set({ activeFilter: filter, currentIndex: 0, isFlipped: false });
      },

      setCurrentView: (view: ViewMode) => {
        set({ currentView: view, currentIndex: 0, isFlipped: false });
      },

      toggleFlip: () => {
        set(state => ({ isFlipped: !state.isFlipped }));
      },

      resetFlip: () => {
        set({ isFlipped: false });
      },

      resetProgress: () => {
        set({ progress: {}, currentIndex: 0, isFlipped: false, smartPushCards: [], smartPushGeneratedAt: 0 });
      },

      toggleSmartPush: () => {
        const { smartPushEnabled } = get();
        set({ smartPushEnabled: !smartPushEnabled, currentIndex: 0, isFlipped: false });
        if (!smartPushEnabled) {
          get().generateSmartPushCards();
        } else {
          set({ smartPushCards: [] });
        }
      },

      setSmartPushCount: (count: number) => {
        set({ smartPushCount: count });
      },

      generateSmartPushCards: () => {
        const { smartPushCount, progress, activeFilter } = get();
        const now = Date.now();

        let pool = [...allWords];
        if (activeFilter) {
          pool = pool.filter(w => w.tags.includes(activeFilter));
        }

        const reviewCandidates = pool.filter(w => {
          const p = progress[w.id];
          return p && p.status === 'mastered' && p.nextReviewAt <= now;
        }).sort((a, b) => {
          const pa = progress[a.id];
          const pb = progress[b.id];
          return (pa?.nextReviewAt ?? 0) - (pb?.nextReviewAt ?? 0);
        });

        const newCandidates = pool.filter(w => !progress[w.id]);

        const reviewCount = Math.round(smartPushCount * 0.4);
        const newCount = smartPushCount - reviewCount;

        const selectedReview = shuffleArray(reviewCandidates).slice(0, reviewCount);
        const selectedNew = shuffleArray(newCandidates).slice(0, newCount);

        const mixed = shuffleArray([...selectedReview, ...selectedNew]);
        const cardIds = mixed.map(w => w.id);

        set({
          smartPushCards: cardIds,
          smartPushGeneratedAt: now,
          currentIndex: 0,
          isFlipped: false,
        });
      },
    }),
    {
      name: 'vocab-flashcards-storage',
      partialize: (state) => ({
        progress: state.progress,
        sortMode: state.sortMode,
        activeFilter: state.activeFilter,
        currentIndex: state.currentIndex,
        smartPushEnabled: state.smartPushEnabled,
        smartPushCount: state.smartPushCount,
        smartPushCards: state.smartPushCards,
        smartPushGeneratedAt: state.smartPushGeneratedAt,
      }),
    }
  )
);
