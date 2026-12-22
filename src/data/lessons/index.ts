import type { Lesson, LessonSeed } from '@/types/content';
import { phases } from '@/data/phases';
import { phase01Lessons } from './phase01';
import { phase02Lessons } from './phase02';
import { phase03Lessons } from './phase03';
import { phase04Lessons } from './phase04';
import { phase05Lessons } from './phase05';
import { phase06LessonsA } from './phase06a';
import { phase06LessonsB } from './phase06b';
import { phase06LessonsC } from './phase06c';
import { phase06LessonsD } from './phase06d';
import { phase06LessonsE } from './phase06e';
import { phase06LessonsF } from './phase06f';
import { phase06LessonsG } from './phase06g';
import { phase07LessonsA } from './phase07a';
import { phase07LessonsB } from './phase07b';
import { phase08LessonsA } from './phase08a';
import { phase08LessonsB } from './phase08b';
import { phase09LessonsA } from './phase09a';
import { phase09LessonsB } from './phase09b';
import { phase10LessonsA } from './phase10a';
import { phase10LessonsB } from './phase10b';
import { phase11LessonsA } from './phase11a';
import { phase11LessonsB } from './phase11b';
import { phase12LessonsA } from './phase12a';
import { phase12LessonsB } from './phase12b';

const groups: Record<string, LessonSeed[]> = {
  'phase-01': phase01Lessons,
  'phase-02': phase02Lessons,
  'phase-03': phase03Lessons,
  'phase-04': phase04Lessons,
  'phase-05': phase05Lessons,
  'phase-06': [
    ...phase06LessonsA,
    ...phase06LessonsB,
    ...phase06LessonsC,
    ...phase06LessonsD,
    ...phase06LessonsE,
    ...phase06LessonsF,
    ...phase06LessonsG,
  ],
  'phase-07': [...phase07LessonsA, ...phase07LessonsB],
  'phase-08': [...phase08LessonsA, ...phase08LessonsB],
  'phase-09': [...phase09LessonsA, ...phase09LessonsB],
  'phase-10': [...phase10LessonsA, ...phase10LessonsB],
  'phase-11': [...phase11LessonsA, ...phase11LessonsB],
  'phase-12': [...phase12LessonsA, ...phase12LessonsB],
};

const collected: Lesson[] = [];

for (const phase of phases) {
  const seeds = groups[phase.id] ?? [];
  seeds.forEach((seed, indexInPhase) => {
    collected.push({
      ...seed,
      id: `${phase.id}-l${String(indexInPhase + 1).padStart(2, '0')}`,
      phaseId: phase.id,
      order: phase.number * 100 + indexInPhase,
      indexInPhase,
    });
  });
}

export const lessons: Lesson[] = collected.sort((a, b) => a.order - b.order);

export const lessonMap: Record<string, Lesson> = Object.fromEntries(
  lessons.map((lesson) => [lesson.id, lesson]),
);

export const lessonsByPhase: Record<string, Lesson[]> = Object.fromEntries(
  phases.map((phase) => [phase.id, lessons.filter((lesson) => lesson.phaseId === phase.id)]),
);

export function getLesson(id: string | undefined): Lesson | undefined {
  if (!id) return undefined;
  return lessonMap[id];
}

export function getPhaseLessons(phaseId: string): Lesson[] {
  return lessonsByPhase[phaseId] ?? [];
}

export interface AdjacentLessons {
  previous?: Lesson;
  next?: Lesson;
}

export function getAdjacentLessons(id: string): AdjacentLessons {
  const index = lessons.findIndex((lesson) => lesson.id === id);
  if (index === -1) return {};
  return {
    previous: index > 0 ? lessons[index - 1] : undefined,
    next: index < lessons.length - 1 ? lessons[index + 1] : undefined,
  };
}

/** The first lesson in the roadmap that has not been completed yet. */
export function firstIncompleteLesson(status: Record<string, string>): Lesson | undefined {
  return lessons.find((lesson) => (status[lesson.id] ?? 'not-started') !== 'completed');
}
