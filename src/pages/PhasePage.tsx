import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Circle,
  ClipboardCheck,
  Clock,
  FolderKanban,
  Library,
  ListChecks,
  Play,
  ShieldCheck,
  Target,
  Wrench,
} from 'lucide-react';
import type { Phase, Resource } from '@/types/content';
import { phaseMap, phases } from '@/data/phases';
import { lessonsByPhase } from '@/data/lessons';
import { projects } from '@/data/projects';
import { resourceMap } from '@/data/resources';
import { useProgressStore } from '@/store/useProgressStore';
import { getPhaseStats } from '@/utils/progress';
import { cn } from '@/utils/cn';
import {
  BackLink,
  Badge,
  LevelBadge,
  PriorityBadge,
  ProgressBar,
  ProgressRing,
  RichText,
  SectionCard,
  StatusBadge,
} from '@/components/ui';
import { ResourceCompactCard } from '@/components/ResourceCard';
import { NotFoundPage } from './NotFoundPage';

function CheckList({ items, icon: Icon = CheckCircle2, tone = 'emerald' }: { items: string[]; icon?: typeof CheckCircle2; tone?: 'emerald' | 'brand' | 'amber' }) {
  const toneClass =
    tone === 'emerald'
      ? 'text-emerald-500'
      : tone === 'amber'
        ? 'text-amber-500'
        : 'text-brand-400';
  return (
    <ul className="space-y-2.5">
      {items.map((item, index) => (
        <li key={index} className="flex gap-2.5 text-sm leading-relaxed text-muted">
          <Icon className={cn('mt-0.5 h-4 w-4 shrink-0', toneClass)} aria-hidden />
          <span className="mm">
            <RichText text={item} />
          </span>
        </li>
      ))}
    </ul>
  );
}

function PhaseDetail({ phase }: { phase: Phase }) {
  const lessonStatus = useProgressStore((state) => state.lessonStatus);
  const quizScores = useProgressStore((state) => state.quizScores);
  const projectStatus = useProgressStore((state) => state.projectStatus);

  const phaseIndex = phases.findIndex((item) => item.id === phase.id);
  const prevPhase = phaseIndex > 0 ? phases[phaseIndex - 1] : undefined;
  const nextPhase = phaseIndex < phases.length - 1 ? phases[phaseIndex + 1] : undefined;

  const phaseLessons = lessonsByPhase[phase.id] ?? [];
  const phaseProjects = projects.filter((project) => phase.projectIds.includes(project.id));
  const phaseResources = phase.resourceIds
    .map((id) => resourceMap[id])
    .filter((resource): resource is Resource => Boolean(resource));
  const stats = getPhaseStats(phase.id, lessonStatus, quizScores);

  const resumeLesson =
    phaseLessons.find((lesson) => lessonStatus[lesson.id] === 'in-progress') ??
    phaseLessons.find((lesson) => (lessonStatus[lesson.id] ?? 'not-started') !== 'completed') ??
    phaseLessons[0];
  const resumeLabel =
    stats.completed === 0
      ? 'ပထမသင်ခန်းစာ စတင်ရန်'
      : stats.isComplete
        ? 'ပြန်လည်သုံးသပ်ရန်'
        : 'ဆက်လက်သင်ယူရန်';

  return (
    <div className="space-y-6">
      <BackLink to="/roadmap">Roadmap သို့ ပြန်သွားရန်</BackLink>

      {/* Phase hero */}
      <section className="relative overflow-hidden rounded-2xl border border-line bg-panel p-5 shadow-card sm:p-7 lg:p-8">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-brand-500/12 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-28 left-1/4 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl"
        />
        <div className="relative grid gap-7 lg:grid-cols-[1fr_auto] lg:items-start">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5">
              <Badge tone="brand">PHASE {String(phase.number).padStart(2, '0')}</Badge>
              <LevelBadge level={phase.level} />
              <PriorityBadge priority={phase.priority} />
            </div>
            <h1 className="mt-4 text-2xl font-extrabold leading-[1.5] tracking-tight text-body sm:text-[1.85rem]">
              <RichText text={phase.title} />
            </h1>
            <p className="mt-1.5 text-sm font-semibold text-muted">{phase.titleEn}</p>
            <p className="mm mt-4 max-w-3xl text-[15px] leading-[1.9] text-muted">
              <RichText text={phase.tagline} />
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-brand-400" aria-hidden />
                {phase.duration}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BookOpen className="h-4 w-4 text-brand-400" aria-hidden />
                သင်ခန်းစာ {phaseLessons.length} ခု
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FolderKanban className="h-4 w-4 text-emerald-500" aria-hidden />
                Project {phaseProjects.length} ခု
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Library className="h-4 w-4 text-violet-500" aria-hidden />
                Resource {phaseResources.length} ခု
              </span>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              {resumeLesson && (
                <Link to={`/lessons/${resumeLesson.id}`} className="btn-primary px-4 py-2.5">
                  <Play className="h-4 w-4" aria-hidden />
                  {resumeLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              )}
              <Link to="/projects" className="btn-secondary px-4 py-2.5">
                <FolderKanban className="h-4 w-4" aria-hidden />
                Projects ကြည့်ရန်
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-5 rounded-2xl border border-line bg-elevated/70 p-4 lg:min-w-[270px]">
            <ProgressRing
              value={stats.percent}
              size={114}
              stroke={10}
              tone={stats.isComplete ? 'emerald' : 'brand'}
              ariaLabel={`${phase.titleEn} တိုးတက်မှု`}
            >
              <div>
                <div className="text-2xl font-extrabold leading-none tracking-tight text-body">{stats.percent}%</div>
                <div className="mt-1 text-[9px] font-bold uppercase tracking-[0.12em] text-muted">Complete</div>
              </div>
            </ProgressRing>
            <div className="min-w-0">
              <p className="text-xs text-muted">ပြီးစီး / စုစုပေါင်း</p>
              <p className="mt-1 text-2xl font-extrabold tracking-tight text-body">
                {stats.completed}
                <span className="text-sm font-semibold text-muted">/{stats.total}</span>
              </p>
              <p className="text-xs text-muted">သင်ခန်းစာ</p>
              <StatusBadge
                status={stats.isComplete ? 'completed' : stats.isStarted ? 'in-progress' : 'not-started'}
                className="mt-2.5"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-5 xl:grid-cols-3">
        {/* Main column */}
        <div className="min-w-0 space-y-5 xl:col-span-2">
          <SectionCard icon={BookOpen} title="ဒီ Phase မှာ ဘာသင်မလဲ?" tone="brand">
            <p className="mm whitespace-pre-line text-[15px] leading-[1.95] text-body/90">
              <RichText text={phase.overviewMyanmar} />
            </p>
            <div className="mt-4 rounded-xl border border-line bg-elevated/50 p-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">English Overview</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                <RichText text={phase.description} />
              </p>
            </div>
          </SectionCard>

          <SectionCard icon={Target} title="သင်ယူပြီးရင် လုပ်နိုင်မယ့်အရာများ" tone="violet">
            <ol className="space-y-3">
              {phase.objectives.map((objective, index) => (
                <li key={index} className="flex gap-3 text-sm leading-relaxed text-muted">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-violet-500/30 bg-violet-500/10 text-[10px] font-bold text-violet-600 dark:text-violet-300">
                    {index + 1}
                  </span>
                  <span className="mm">
                    <RichText text={objective} />
                  </span>
                </li>
              ))}
            </ol>
          </SectionCard>

          {/* Lessons */}
          <SectionCard
            id="lessons"
            icon={ListChecks}
            title={`သင်ခန်းစာများ (${phaseLessons.length})`}
            subtitle="သင်ခန်းစာတစ်ခုချင်းစီမှာ မြန်မာလို ရှင်းလင်းချက်၊ လက်တွေ့ Code၊ Quiz နဲ့ Mini Project ပါဝင်သည်။"
            tone="brand"
            actions={
              <span className="text-xs font-bold tabular-nums text-muted">
                {stats.completed}/{stats.total} ပြီးစီး
              </span>
            }
          >
            <ProgressBar
              value={stats.percent}
              tone={stats.isComplete ? 'emerald' : 'brand'}
              size="sm"
              className="mb-4"
              ariaLabel="Phase သင်ခန်းစာ တိုးတက်မှု"
            />
            <ol className="space-y-2.5">
              {phaseLessons.map((lesson, index) => {
                const status = lessonStatus[lesson.id] ?? 'not-started';
                const quiz = quizScores[lesson.id];
                return (
                  <li key={lesson.id}>
                    <Link
                      to={`/lessons/${lesson.id}`}
                      className="group flex items-start gap-3 rounded-xl border border-line bg-elevated/40 p-3.5 transition hover:border-brand-400/50 hover:bg-elevated"
                    >
                      <span
                        className={cn(
                          'mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border text-[11px] font-bold tabular-nums',
                          status === 'completed'
                            ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300'
                            : status === 'in-progress'
                              ? 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300'
                              : 'border-line bg-panel text-muted',
                        )}
                      >
                        {status === 'completed' ? (
                          <CheckCircle2 className="h-4 w-4" aria-hidden />
                        ) : (
                          String(index + 1).padStart(2, '0')
                        )}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-bold leading-relaxed text-body transition group-hover:text-brand-400">
                          <RichText text={lesson.title} />
                        </span>
                        <span className="mt-0.5 block text-xs text-muted">{lesson.titleEn}</span>
                        <span className="mt-2 flex flex-wrap items-center gap-1.5">
                          <LevelBadge level={lesson.level} />
                          <Badge tone="slate" icon={Clock}>
                            {lesson.duration}
                          </Badge>
                          <StatusBadge status={status} />
                          {quiz && quiz.total > 0 && (
                            <Badge tone="violet" icon={Target}>
                              Quiz {quiz.score}/{quiz.total}
                            </Badge>
                          )}
                        </span>
                      </span>
                      <ChevronRight
                        className="mt-1 h-4 w-4 shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:text-brand-400"
                        aria-hidden
                      />
                    </Link>
                  </li>
                );
              })}
            </ol>
          </SectionCard>

          {/* Projects */}
          {phaseProjects.length > 0 && (
            <SectionCard
              icon={FolderKanban}
              title={`လက်တွေ့ Project များ (${phaseProjects.length})`}
              subtitle="သင်ယူထားတဲ့ သဘောတရားများကို လက်တွေ့အသုံးချပြီး Portfolio အတွက် သက်သေပြပါ။"
              tone="emerald"
              actions={
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-brand-400 hover:text-brand-300"
                >
                  Projects အားလုံး
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              }
            >
              <div className="grid gap-3 sm:grid-cols-2">
                {phaseProjects.map((project) => {
                  const status = projectStatus[project.id] ?? 'not-started';
                  return (
                    <Link
                      key={project.id}
                      to={`/projects/${project.id}`}
                      className="group flex h-full flex-col rounded-xl border border-line bg-elevated/40 p-4 transition hover:border-emerald-400/50 hover:bg-elevated"
                    >
                      <div className="flex flex-wrap items-center gap-1.5">
                        <LevelBadge level={project.level} />
                        <StatusBadge status={status} kind="project" />
                      </div>
                      <h3 className="mt-2.5 text-sm font-bold leading-relaxed text-body transition group-hover:text-brand-400">
                        <RichText text={project.title} />
                      </h3>
                      <p className="mm mt-1.5 text-xs leading-relaxed text-muted line-clamp-3">
                        <RichText text={project.objective} />
                      </p>
                      <div className="mt-3 flex items-center justify-between gap-2 border-t border-line pt-3 text-[11px] text-muted">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" aria-hidden />
                          {project.duration}
                        </span>
                        <span className="inline-flex items-center gap-1 font-semibold text-brand-400">
                          အသေးစိတ်
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </SectionCard>
          )}

          {/* Resources */}
          {phaseResources.length > 0 && (
            <SectionCard
              icon={Library}
              title={`အရင်းအမြစ်များ (${phaseResources.length})`}
              subtitle="ဒီ Phase အတွက် အဓိက အခမဲ့ Official Documentation နှင့် သင်တန်းများ။"
              tone="violet"
              actions={
                <Link
                  to="/resources"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-brand-400 hover:text-brand-300"
                >
                  Resource Library
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              }
            >
              <div className="grid gap-3 sm:grid-cols-2">
                {phaseResources.map((resource) => (
                  <ResourceCompactCard key={resource.id} resource={resource} />
                ))}
              </div>
            </SectionCard>
          )}
        </div>

        {/* Sidebar column */}
        <aside className="min-w-0 space-y-5">
          <SectionCard icon={ShieldCheck} title="လိုအပ်ချက်များ" tone="amber">
            <CheckList items={phase.prerequisites} icon={Circle} tone="amber" />
          </SectionCard>

          <SectionCard icon={Target} title="ပြီးဆုံးချိန် ရရှိမယ့် စွမ်းရည်" tone="emerald">
            <CheckList items={phase.outcomes} icon={CheckCircle2} tone="emerald" />
          </SectionCard>

          <SectionCard icon={Wrench} title="အဓိက အာရုံစိုက်ရမည့်အချက်များ" tone="brand">
            <div className="flex flex-wrap gap-1.5">
              {phase.focus.map((focus) => (
                <span
                  key={focus}
                  className="rounded-lg border border-line bg-elevated/60 px-2.5 py-1.5 text-xs font-medium leading-relaxed text-muted"
                >
                  {focus}
                </span>
              ))}
            </div>
          </SectionCard>

          <SectionCard icon={ClipboardCheck} title="အကဲဖြတ်ပုံ" tone="violet">
            <CheckList items={phase.assessment} icon={ClipboardCheck} tone="brand" />
          </SectionCard>

          <SectionCard icon={CheckCircle2} title="ပြီးစီးကြောင်း သတ်မှတ်ချက်" tone="emerald">
            <CheckList items={phase.completion} icon={CheckCircle2} tone="emerald" />
          </SectionCard>
        </aside>
      </div>

      {/* Prev / next phase */}
      <nav aria-label="Phase ရှေ့နောက် သွားလာရန်" className="grid gap-3 sm:grid-cols-2">
        {prevPhase ? (
          <Link
            to={`/phases/${prevPhase.id}`}
            className="card card-hover flex items-center gap-3 p-4 text-left"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line bg-elevated text-muted">
              <ArrowLeft className="h-4 w-4" aria-hidden />
            </span>
            <span className="min-w-0">
              <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
                ယခင် Phase · {String(prevPhase.number).padStart(2, '0')}
              </span>
              <span className="mt-0.5 block truncate text-sm font-bold text-body">{prevPhase.titleEn}</span>
            </span>
          </Link>
        ) : (
          <div className="card hidden items-center gap-3 p-4 opacity-60 sm:flex" aria-hidden>
            <span className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-elevated text-muted">
              <ArrowLeft className="h-4 w-4" />
            </span>
            <span className="text-xs text-muted">ဒါက ပထမဆုံး Phase ဖြစ်သည်</span>
          </div>
        )}
        {nextPhase ? (
          <Link
            to={`/phases/${nextPhase.id}`}
            className="card card-hover flex items-center justify-end gap-3 p-4 text-right"
          >
            <span className="min-w-0">
              <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
                နောက် Phase · {String(nextPhase.number).padStart(2, '0')}
              </span>
              <span className="mt-0.5 block truncate text-sm font-bold text-body">{nextPhase.titleEn}</span>
            </span>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line bg-elevated text-muted">
              <ArrowRight className="h-4 w-4" aria-hidden />
            </span>
          </Link>
        ) : (
          <Link to="/projects" className="card card-hover flex items-center justify-end gap-3 p-4 text-right">
            <span className="min-w-0">
              <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-muted">နောက်ခြေလှမ်း</span>
              <span className="mt-0.5 block text-sm font-bold text-body">Project များဖြင့် လက်တွေ့လုပ်ဆောင်ပါ</span>
            </span>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line bg-elevated text-muted">
              <ArrowRight className="h-4 w-4" aria-hidden />
            </span>
          </Link>
        )}
      </nav>
    </div>
  );
}

export function PhasePage() {
  const { phaseId } = useParams();
  const phase = phaseId ? phaseMap[phaseId] : undefined;
  if (!phase) return <NotFoundPage />;
  return <PhaseDetail key={phase.id} phase={phase} />;
}
