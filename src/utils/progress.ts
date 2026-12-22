import type { Lesson, LessonStatus } from '@/types/content';
import type { CertStatus, QuizScore } from '@/store/useProgressStore';
import { lessons, lessonsByPhase } from '@/data/lessons';
import { phases } from '@/data/phases';
import { projects } from '@/data/projects';
import { certifications } from '@/data/certifications';
import { checklist } from '@/data/checklist';
import { percent } from './format';

export interface PhaseStats {
  phaseId: string;
  total: number;
  completed: number;
  inProgress: number;
  notStarted: number;
  percent: number;
  quizzesTaken: number;
  quizAverage: number;
  isComplete: boolean;
  isStarted: boolean;
}

export interface ProgressInput {
  lessonStatus: Record<string, LessonStatus>;
  quizScores: Record<string, QuizScore>;
  projectStatus: Record<string, LessonStatus>;
  certStatus: Record<string, CertStatus>;
  checklist: Record<string, boolean>;
  notes: Record<string, string>;
  bookmarks: string[];
  activity: Record<string, number>;
}

export interface ProgressStats {
  totalLessons: number;
  completedLessons: number;
  inProgressLessons: number;
  notStartedLessons: number;
  lessonPercent: number;
  totalPhases: number;
  completedPhases: number;
  startedPhases: number;
  phaseStats: Record<string, PhaseStats>;
  totalQuizzesTaken: number;
  quizAverage: number;
  perfectQuizzes: number;
  totalQuizzes: number;
  totalProjects: number;
  completedProjects: number;
  inProgressProjects: number;
  projectPercent: number;
  totalCerts: number;
  passedCerts: number;
  studyingCerts: number;
  certPercent: number;
  checklistTotal: number;
  checklistDone: number;
  checklistPercent: number;
  activeDays: number;
  totalActions: number;
  notesCount: number;
  bookmarksCount: number;
  nextLesson?: Lesson;
  resumeLesson?: Lesson;
}

export function getPhaseStats(
  phaseId: string,
  lessonStatus: Record<string, LessonStatus>,
  quizScores: Record<string, QuizScore>,
): PhaseStats {
  const phaseLessons = lessonsByPhase[phaseId] ?? [];
  const total = phaseLessons.length;
  let completed = 0;
  let inProgress = 0;
  let quizScoreSum = 0;
  let quizTotalSum = 0;
  let quizzesTaken = 0;

  for (const lesson of phaseLessons) {
    const status = lessonStatus[lesson.id] ?? 'not-started';
    if (status === 'completed') completed += 1;
    else if (status === 'in-progress') inProgress += 1;

    const score = quizScores[lesson.id];
    if (score && score.total > 0) {
      quizzesTaken += 1;
      quizScoreSum += score.score;
      quizTotalSum += score.total;
    }
  }

  return {
    phaseId,
    total,
    completed,
    inProgress,
    notStarted: total - completed - inProgress,
    percent: percent(completed, total),
    quizzesTaken,
    quizAverage: quizTotalSum ? Math.round((quizScoreSum / quizTotalSum) * 100) : 0,
    isComplete: total > 0 && completed === total,
    isStarted: completed > 0 || inProgress > 0,
  };
}

export function findNextLesson(lessonStatus: Record<string, LessonStatus>): Lesson | undefined {
  return (
    lessons.find((lesson) => lessonStatus[lesson.id] === 'in-progress') ??
    lessons.find((lesson) => (lessonStatus[lesson.id] ?? 'not-started') === 'not-started')
  );
}

export function findResumeLesson(lessonStatus: Record<string, LessonStatus>): Lesson | undefined {
  return findNextLesson(lessonStatus) ?? lessons[lessons.length - 1];
}

export function computeProgressStats(input: ProgressInput): ProgressStats {
  const {
    lessonStatus,
    quizScores,
    projectStatus,
    certStatus,
    checklist: checklistState,
    notes,
    bookmarks,
    activity,
  } = input;

  const totalLessons = lessons.length;
  let completedLessons = 0;
  let inProgressLessons = 0;
  let totalQuizzesTaken = 0;
  let quizScoreSum = 0;
  let quizTotalSum = 0;
  let perfectQuizzes = 0;
  let totalQuizzes = 0;

  for (const lesson of lessons) {
    const status = lessonStatus[lesson.id] ?? 'not-started';
    if (status === 'completed') completedLessons += 1;
    else if (status === 'in-progress') inProgressLessons += 1;
    totalQuizzes += lesson.quiz.length;

    const score = quizScores[lesson.id];
    if (score && score.total > 0) {
      totalQuizzesTaken += 1;
      quizScoreSum += score.score;
      quizTotalSum += score.total;
      if (score.score === score.total) perfectQuizzes += 1;
    }
  }

  const phaseStats: Record<string, PhaseStats> = {};
  let completedPhases = 0;
  let startedPhases = 0;
  for (const phase of phases) {
    const stats = getPhaseStats(phase.id, lessonStatus, quizScores);
    phaseStats[phase.id] = stats;
    if (stats.isComplete) completedPhases += 1;
    if (stats.isStarted) startedPhases += 1;
  }

  const completedProjects = projects.filter((p) => projectStatus[p.id] === 'completed').length;
  const inProgressProjects = projects.filter((p) => projectStatus[p.id] === 'in-progress').length;
  const passedCerts = certifications.filter((c) => certStatus[c.id] === 'passed').length;
  const studyingCerts = certifications.filter((c) => certStatus[c.id] === 'studying').length;
  const checklistDone = checklist.filter((item) => checklistState[item.id]).length;

  const activeDays = Object.values(activity).filter((count) => count > 0).length;
  const totalActions = Object.values(activity).reduce((sum, count) => sum + count, 0);

  return {
    totalLessons,
    completedLessons,
    inProgressLessons,
    notStartedLessons: totalLessons - completedLessons - inProgressLessons,
    lessonPercent: percent(completedLessons, totalLessons),
    totalPhases: phases.length,
    completedPhases,
    startedPhases,
    phaseStats,
    totalQuizzesTaken,
    quizAverage: quizTotalSum ? Math.round((quizScoreSum / quizTotalSum) * 100) : 0,
    perfectQuizzes,
    totalQuizzes,
    totalProjects: projects.length,
    completedProjects,
    inProgressProjects,
    projectPercent: percent(completedProjects, projects.length),
    totalCerts: certifications.length,
    passedCerts,
    studyingCerts,
    certPercent: percent(passedCerts, certifications.length),
    checklistTotal: checklist.length,
    checklistDone,
    checklistPercent: percent(checklistDone, checklist.length),
    activeDays,
    totalActions,
    notesCount: Object.values(notes).filter((value) => value.trim().length > 0).length,
    bookmarksCount: bookmarks.length,
    nextLesson: findNextLesson(lessonStatus),
    resumeLesson: findResumeLesson(lessonStatus),
  };
}
