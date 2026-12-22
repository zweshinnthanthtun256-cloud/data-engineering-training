export type Level = 'Beginner' | 'Intermediate' | 'Advanced';

export type Priority = 'Must Learn' | 'Important' | 'Optional' | 'Advanced Specialization';

export type ResourceCost = 'Free' | 'Free Trial' | 'Paid';

export type ResourceType =
  | 'Documentation'
  | 'Course'
  | 'Workshop'
  | 'Practice'
  | 'Book'
  | 'Video'
  | 'GitHub'
  | 'Certification';

export type ResourceLevel = Level | 'All Levels';

export interface Resource {
  id: string;
  name: string;
  url: string;
  provider: string;
  cost: ResourceCost;
  level: ResourceLevel;
  type: ResourceType;
  description: string;
  learn: string[];
  chapters?: string[];
  note?: string;
}

export interface CodeExample {
  title: string;
  language: string;
  code: string;
  note?: string;
}

export interface QuizQuestion {
  id?: string;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface AwsServiceDetail {
  name: string;
  category: 'Core' | 'Data Engineering';
  what: string;
  why: string;
  how: string;
  useCases: string[];
  pricing: string;
  freeTier: string;
  security: string[];
  handsOn: string;
  whenToUse: string[];
  whenNotToUse: string[];
  interview: { question: string; answer: string }[];
  equivalents: { azure: string; gcp: string };
  architecture?: { caption?: string; mermaid: string };
}

/** Compact AWS service detail used by Phase 6 service lessons. */
export interface AwsDetails {
  pricing: string;
  freeTier: string;
  security: string[];
  handsOn: string;
  whenToUse: string[];
  whenNotToUse: string[];
  interview: { question: string; answer: string }[];
  equivalents: { azure: string; gcp: string };
}

export interface ComparisonTable {
  title: string;
  intro?: string;
  rows: { aspect: string; fullstack: string; dataEngineering: string }[];
}

export interface LessonSeed {
  title: string;
  titleEn: string;
  level: Level;
  priority: Priority;
  duration: string;
  summary: string;
  /** Syllabus topics covered by this lesson. */
  topics?: string[];
  objectives: string[];
  myanmar: string[];
  definition: string;
  why: string[];
  how: string[];
  realWorld: string[];
  architecture?: { caption?: string; mermaid: string };
  code?: CodeExample[];
  comparison?: ComparisonTable;
  prerequisites: string[];
  mistakes: string[];
  exercises: string[];
  quiz: QuizQuestion[];
  miniProject: { title: string; brief: string; deliverables: string[] };
  resourceIds: string[];
  completion: string[];
  awsServices?: AwsServiceDetail[];
  /** Per-service AWS deep dive (pricing, security, equivalents...). */
  aws?: AwsDetails;
  tags?: string[];
}

export interface Lesson extends LessonSeed {
  id: string;
  phaseId: string;
  order: number;
  indexInPhase: number;
}

export interface Phase {
  id: string;
  number: number;
  title: string;
  titleEn: string;
  tagline: string;
  description: string;
  overviewMyanmar: string;
  level: Level;
  duration: string;
  priority: Priority;
  focus: string[];
  objectives: string[];
  prerequisites: string[];
  outcomes: string[];
  assessment: string[];
  completion: string[];
  projectIds: string[];
  resourceIds: string[];
}

export type ProjectLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Professional';

export interface Project {
  id: string;
  order: number;
  title: string;
  level: ProjectLevel;
  duration: string;
  phaseIds: string[];
  objective: string;
  businessProblem: string;
  technologies: string[];
  architecture: { caption?: string; mermaid: string };
  steps: string[];
  repoStructure: string;
  expectedOutput: string[];
  skills: string[];
  resumeDescription: string;
  resourceIds?: string[];
}

export interface Career {
  id: string;
  title: string;
  tagline: string;
  focusArea: string;
  dailyResponsibilities: string[];
  technologies: string[];
  programming: string;
  cloudKnowledge: string;
  databaseKnowledge: string;
  difficulty: 'Medium' | 'Medium–High' | 'High';
  learningTime: string;
  opportunities: string;
  longTerm: string;
  skillOverlap: string[];
  transitionPaths: string[];
  scores: {
    coding: number;
    cloud: number;
    data: number;
    infrastructure: number;
    ml: number;
  };
}

export interface Certification {
  id: string;
  order: number;
  name: string;
  shortName: string;
  code: string;
  level: 'Foundational' | 'Associate';
  duration: string;
  questions: string;
  costUsd: string;
  validity: string;
  prerequisites: string;
  proves: string;
  difficulty: 'Easy–Medium' | 'Medium' | 'Medium–High';
  examTopics: { name: string; weight: string }[];
  prepResourceIds: string[];
  officialUrl: string;
  examGuideUrl: string;
  importanceForCDE: 'High' | 'Medium' | 'Low';
  importanceNote: string;
  recommendedTiming: string;
  orderNote: string;
}

export interface TimelineYear {
  year: 1 | 2 | 3;
  title: string;
  subtitle: string;
  focus: string[];
  phases: string[];
  quarters: { label: string; items: string[] }[];
  projects: string[];
  certification: string;
  target: string;
  caveat?: string;
}

export interface ChecklistItem {
  id: string;
  category: 'Foundation' | 'Portfolio' | 'Production' | 'Career';
  label: string;
  description: string;
}

export interface SearchResult {
  type: 'lesson' | 'phase' | 'project' | 'career' | 'resource' | 'certification';
  id: string;
  title: string;
  subtitle: string;
  url: string;
}

export type LessonStatus = 'not-started' | 'in-progress' | 'completed';
