import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { LessonStatus } from '@/types/content';
import { todayKey } from '@/utils/format';

export type CertStatus = 'not-started' | 'studying' | 'passed';

export interface QuizScore {
  score: number;
  total: number;
  updatedAt: string;
}

export interface ProgressState {
  theme: 'dark' | 'light';
  lessonStatus: Record<string, LessonStatus>;
  quizScores: Record<string, QuizScore>;
  bookmarks: string[];
  notes: Record<string, string>;
  projectStatus: Record<string, LessonStatus>;
  certStatus: Record<string, CertStatus>;
  checklist: Record<string, boolean>;
  /** date (YYYY-MM-DD) → number of study actions recorded that day */
  activity: Record<string, number>;
  setTheme: (theme: 'dark' | 'light') => void;
  toggleTheme: () => void;
  setLessonStatus: (lessonId: string, status: LessonStatus) => void;
  setQuizScore: (lessonId: string, score: number, total: number) => void;
  toggleBookmark: (id: string) => void;
  setNote: (lessonId: string, note: string) => void;
  setProjectStatus: (projectId: string, status: LessonStatus) => void;
  setCertStatus: (certId: string, status: CertStatus) => void;
  toggleChecklist: (itemId: string) => void;
  resetProgress: () => void;
  importState: (state: Partial<ProgressState>) => void;
}

type Persisted = Pick<
  ProgressState,
  | 'theme'
  | 'lessonStatus'
  | 'quizScores'
  | 'bookmarks'
  | 'notes'
  | 'projectStatus'
  | 'certStatus'
  | 'checklist'
  | 'activity'
>;

export const STORAGE_KEY = 'cloudpath-progress-v1';

function bumpActivity(activity: Record<string, number>): Record<string, number> {
  const key = todayKey();
  return { ...activity, [key]: (activity[key] ?? 0) + 1 };
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      theme: 'dark',
      lessonStatus: {},
      quizScores: {},
      bookmarks: [],
      notes: {},
      projectStatus: {},
      certStatus: {},
      checklist: {},
      activity: {},

      setTheme: (theme) => set({ theme }),
      toggleTheme: () => set({ theme: get().theme === 'dark' ? 'light' : 'dark' }),

      setLessonStatus: (lessonId, status) =>
        set((state) => ({
          lessonStatus: { ...state.lessonStatus, [lessonId]: status },
          activity: bumpActivity(state.activity),
        })),

      setQuizScore: (lessonId, score, total) =>
        set((state) => {
          const prev = state.quizScores[lessonId];
          const best = prev && prev.total === total ? Math.max(prev.score, score) : score;
          return {
            quizScores: {
              ...state.quizScores,
              [lessonId]: { score: best, total, updatedAt: new Date().toISOString() },
            },
            activity: bumpActivity(state.activity),
          };
        }),

      toggleBookmark: (id) =>
        set((state) => ({
          bookmarks: state.bookmarks.includes(id)
            ? state.bookmarks.filter((b) => b !== id)
            : [...state.bookmarks, id],
        })),

      setNote: (lessonId, note) =>
        set((state) => ({ notes: { ...state.notes, [lessonId]: note } })),

      setProjectStatus: (projectId, status) =>
        set((state) => ({
          projectStatus: { ...state.projectStatus, [projectId]: status },
          activity: bumpActivity(state.activity),
        })),

      setCertStatus: (certId, status) =>
        set((state) => ({ certStatus: { ...state.certStatus, [certId]: status } })),

      toggleChecklist: (itemId) =>
        set((state) => ({
          checklist: { ...state.checklist, [itemId]: !state.checklist[itemId] },
        })),

      resetProgress: () =>
        set({
          lessonStatus: {},
          quizScores: {},
          bookmarks: [],
          notes: {},
          projectStatus: {},
          certStatus: {},
          checklist: {},
          activity: {},
        }),

      importState: (incoming) => {
        const current = get();
        set({
          theme: incoming.theme ?? current.theme,
          lessonStatus: incoming.lessonStatus ?? current.lessonStatus,
          quizScores: incoming.quizScores ?? current.quizScores,
          bookmarks: incoming.bookmarks ?? current.bookmarks,
          notes: incoming.notes ?? current.notes,
          projectStatus: incoming.projectStatus ?? current.projectStatus,
          certStatus: incoming.certStatus ?? current.certStatus,
          checklist: incoming.checklist ?? current.checklist,
          activity: incoming.activity ?? current.activity,
        });
      },
    }),
    {
      name: STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      version: 1,
      partialize: (state): Persisted => ({
        theme: state.theme,
        lessonStatus: state.lessonStatus,
        quizScores: state.quizScores,
        bookmarks: state.bookmarks,
        notes: state.notes,
        projectStatus: state.projectStatus,
        certStatus: state.certStatus,
        checklist: state.checklist,
        activity: state.activity,
      }),
    },
  ),
);
