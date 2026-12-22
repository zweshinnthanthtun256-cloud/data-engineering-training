import type { SearchResult } from '@/types/content';
import { lessons } from '@/data/lessons';
import { phases, phaseMap } from '@/data/phases';
import { projects } from '@/data/projects';
import { careers } from '@/data/careers';
import { certifications } from '@/data/certifications';
import { resources } from '@/data/resources';

interface SearchDoc extends SearchResult {
  haystack: string;
  titleLc: string;
  subtitleLc: string;
  priority: number;
}

let cachedIndex: SearchDoc[] | null = null;

function joinText(...parts: (string | string[] | undefined | null)[]): string {
  return parts
    .flatMap((part) => (Array.isArray(part) ? part : [part]))
    .filter((part): part is string => typeof part === 'string' && part.length > 0)
    .join(' ');
}

function buildIndex(): SearchDoc[] {
  const docs: SearchDoc[] = [];

  for (const lesson of lessons) {
    const phase = phaseMap[lesson.phaseId];
    const title = lesson.title;
    const subtitle = `Phase ${phase?.number ?? ''} · ${lesson.titleEn}`;
    const haystack = joinText(
      title,
      lesson.titleEn,
      lesson.summary,
      lesson.definition,
      lesson.topics,
      lesson.tags,
      lesson.objectives,
      lesson.myanmar,
      lesson.why,
      lesson.how,
      lesson.realWorld,
      lesson.mistakes,
      lesson.exercises,
      lesson.prerequisites,
      lesson.quiz.map((q) => q.question),
      lesson.miniProject.title,
      lesson.miniProject.brief,
      lesson.awsServices?.map((service) => `${service.name} ${service.what} ${service.why}`),
      phase?.title,
      phase?.titleEn,
    );
    docs.push({
      type: 'lesson',
      id: lesson.id,
      title,
      subtitle,
      url: `/lessons/${lesson.id}`,
      haystack: haystack.toLowerCase(),
      titleLc: title.toLowerCase(),
      subtitleLc: subtitle.toLowerCase(),
      priority: 6,
    });
  }

  for (const phase of phases) {
    const title = `Phase ${phase.number} · ${phase.title}`;
    const subtitle = phase.titleEn;
    const haystack = joinText(
      title,
      subtitle,
      phase.tagline,
      phase.description,
      phase.overviewMyanmar,
      phase.focus,
      phase.objectives,
      phase.outcomes,
      phase.prerequisites,
      phase.completion,
    );
    docs.push({
      type: 'phase',
      id: phase.id,
      title,
      subtitle,
      url: `/phases/${phase.id}`,
      haystack: haystack.toLowerCase(),
      titleLc: title.toLowerCase(),
      subtitleLc: subtitle.toLowerCase(),
      priority: 4,
    });
  }

  for (const project of projects) {
    const title = project.title;
    const subtitle = `${project.level} · ${project.duration} · ${project.technologies.slice(0, 4).join(', ')}`;
    const haystack = joinText(
      title,
      project.objective,
      project.businessProblem,
      project.technologies,
      project.steps,
      project.skills,
      project.expectedOutput,
      project.resumeDescription,
      project.level,
      project.phaseIds,
      'project hands-on portfolio',
    );
    docs.push({
      type: 'project',
      id: project.id,
      title,
      subtitle,
      url: `/projects/${project.id}`,
      haystack: haystack.toLowerCase(),
      titleLc: title.toLowerCase(),
      subtitleLc: subtitle.toLowerCase(),
      priority: 5,
    });
  }

  for (const career of careers) {
    const title = career.title;
    const subtitle = `${career.focusArea} · ${career.difficulty}`;
    const haystack = joinText(
      title,
      career.tagline,
      career.focusArea,
      career.dailyResponsibilities,
      career.technologies,
      career.programming,
      career.cloudKnowledge,
      career.databaseKnowledge,
      career.opportunities,
      career.longTerm,
      career.skillOverlap,
      career.transitionPaths,
      'career role',
    );
    docs.push({
      type: 'career',
      id: career.id,
      title,
      subtitle,
      url: '/careers',
      haystack: haystack.toLowerCase(),
      titleLc: title.toLowerCase(),
      subtitleLc: subtitle.toLowerCase(),
      priority: 3,
    });
  }

  for (const cert of certifications) {
    const title = cert.name;
    const subtitle = `${cert.code} · ${cert.level} · ${cert.importanceForCDE} priority for this path`;
    const haystack = joinText(
      title,
      cert.shortName,
      cert.code,
      cert.level,
      cert.proves,
      cert.prerequisites,
      cert.importanceNote,
      cert.recommendedTiming,
      cert.orderNote,
      cert.examTopics.map((topic) => topic.name),
      'certification exam aws',
    );
    docs.push({
      type: 'certification',
      id: cert.id,
      title,
      subtitle,
      url: '/certifications',
      haystack: haystack.toLowerCase(),
      titleLc: title.toLowerCase(),
      subtitleLc: subtitle.toLowerCase(),
      priority: 3,
    });
  }

  for (const resource of resources) {
    const title = resource.name;
    const subtitle = `${resource.provider} · ${resource.cost} · ${resource.type} · ${resource.level}`;
    const haystack = joinText(
      title,
      resource.provider,
      resource.description,
      resource.learn,
      resource.chapters,
      resource.note,
      resource.cost,
      resource.type,
      resource.level,
      'resource course documentation',
    );
    docs.push({
      type: 'resource',
      id: resource.id,
      title,
      subtitle,
      url: '/resources',
      haystack: haystack.toLowerCase(),
      titleLc: title.toLowerCase(),
      subtitleLc: subtitle.toLowerCase(),
      priority: 2,
    });
  }

  return docs;
}

function getIndex(): SearchDoc[] {
  if (!cachedIndex) cachedIndex = buildIndex();
  return cachedIndex;
}

function scoreDoc(doc: SearchDoc, query: string, tokens: string[], requireAll: boolean): number {
  let matched = 0;
  let tokenScore = 0;

  for (const token of tokens) {
    if (doc.haystack.includes(token)) {
      matched += 1;
      if (doc.titleLc.includes(token)) tokenScore += 8;
      else if (doc.subtitleLc.includes(token)) tokenScore += 4;
      else tokenScore += 1;
    }
  }

  if (requireAll ? matched !== tokens.length : matched === 0) return -1;

  let score = tokenScore;
  if (query.length >= 2) {
    if (doc.titleLc === query) score += 40;
    else if (doc.titleLc.startsWith(query)) score += 24;
    else if (doc.titleLc.includes(query)) score += 16;
    else if (doc.subtitleLc.includes(query)) score += 6;
    if (doc.haystack.includes(query)) score += 3;
  }
  // Prefer concise titles when relevance is otherwise equal.
  return score + doc.priority - Math.min(doc.titleLc.length / 120, 2);
}

export function searchContent(query: string, limit = 36): SearchResult[] {
  const normalized = query.trim().toLowerCase().replace(/\s+/g, ' ');
  if (!normalized) return [];

  const tokens = normalized.split(' ').filter(Boolean);
  const docs = getIndex();

  let ranked = docs
    .map((doc) => ({ doc, score: scoreDoc(doc, normalized, tokens, true) }))
    .filter((item) => item.score >= 0)
    .sort((a, b) => b.score - a.score);

  // If a multi-word query is too strict, fall back to documents matching any word.
  if (ranked.length === 0 && tokens.length > 1) {
    ranked = docs
      .map((doc) => ({ doc, score: scoreDoc(doc, normalized, tokens, false) }))
      .filter((item) => item.score >= 0)
      .sort((a, b) => b.score - a.score);
  }

  return ranked.slice(0, limit).map(({ doc }) => ({
    type: doc.type,
    id: doc.id,
    title: doc.title,
    subtitle: doc.subtitle,
    url: doc.url,
  }));
}

export const searchTypeOrder: SearchResult['type'][] = [
  'lesson',
  'phase',
  'project',
  'career',
  'certification',
  'resource',
];

export const searchTypeLabels: Record<SearchResult['type'], string> = {
  lesson: 'သင်ခန်းစာ',
  phase: 'Phase',
  project: 'Project',
  career: 'Career',
  certification: 'Certification',
  resource: 'Resource',
};
