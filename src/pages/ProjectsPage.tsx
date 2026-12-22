import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FolderKanban,
  Layers,
  RotateCcw,
  Target,
} from 'lucide-react';
import type { ProjectLevel } from '@/types/content';
import { projects } from '@/data/projects';
import { phases } from '@/data/phases';
import { useProgressStore } from '@/store/useProgressStore';
import { cn } from '@/utils/cn';
import {
  Badge,
  EmptyState,
  FilterPills,
  LevelBadge,
  PageHeader,
  ProgressBar,
  PROJECT_STATUS_OPTIONS,
  RichText,
  SearchField,
  StatusBadge,
  StatusToggle,
  type FilterOption,
  type Tone,
} from '@/components/ui';

type LevelFilter = 'all' | ProjectLevel;
type StatusFilter = 'all' | 'not-started' | 'in-progress' | 'completed';

const LEVEL_ORDER: ProjectLevel[] = ['Beginner', 'Intermediate', 'Advanced', 'Professional'];

const LEVEL_META: Record<ProjectLevel, { label: string; tone: Tone; description: string }> = {
  Beginner: {
    label: 'အခြေခံအဆင့်',
    tone: 'emerald',
    description: 'Programming အခြေခံရှိပြီး Data Engineering ကို စတင်လေ့လာသူများအတွက် လမ်းကြောင်းပြသပေးမည့် Project များ။',
  },
  Intermediate: {
    label: 'အလယ်အလတ်အဆင့်',
    tone: 'sky',
    description: 'SQL, Python နှင့် AWS အခြေခံသိပြီးသူများ အတွေ့အကြုံတည်ဆောက်ရန် Project များ။',
  },
  Advanced: {
    label: 'အဆင့်မြင့်',
    tone: 'violet',
    description: 'Big Data, Warehousing နှင့် Streaming ကို ထုတ်လုပ်ရေးအဆင့် ချဉ်းကပ်နည်းဖြင့် လုပ်ဆောင်ရန် Project များ။',
  },
  Professional: {
    label: 'Professional အဆင့်',
    tone: 'rose',
    description: 'Platform, Lakehouse နှင့် AI-ready Data Pipeline များကို ဗိသုကာရှုထောင့်မှ ဒီဇိုင်းဆွဲရန် Capstone Project များ။',
  },
};

const STATUS_LABELS: Record<StatusFilter, string> = {
  all: 'အားလုံး',
  'not-started': 'မစသေးပါ',
  'in-progress': 'လုပ်နေဆဲ',
  completed: 'ပြီးစီးပြီ',
};

function levelCounts(): Record<LevelFilter, number> {
  const counts: Record<LevelFilter, number> = {
    all: projects.length,
    Beginner: 0,
    Intermediate: 0,
    Advanced: 0,
    Professional: 0,
  };
  for (const project of projects) counts[project.level] += 1;
  return counts;
}

export function ProjectsPage() {
  const projectStatus = useProgressStore((state) => state.projectStatus);
  const setProjectStatus = useProgressStore((state) => state.setProjectStatus);

  const [levelFilter, setLevelFilter] = useState<LevelFilter>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [query, setQuery] = useState('');

  const counts = useMemo(() => levelCounts(), []);

  const statusCounts = useMemo(() => {
    const result: Record<StatusFilter, number> = {
      all: projects.length,
      'not-started': 0,
      'in-progress': 0,
      completed: 0,
    };
    for (const project of projects) {
      const status = projectStatus[project.id] ?? 'not-started';
      result[status] += 1;
    }
    return result;
  }, [projectStatus]);

  const completed = statusCounts.completed;
  const inProgress = statusCounts['in-progress'];

  const levelOptions: FilterOption<LevelFilter>[] = (
    ['all', ...LEVEL_ORDER] as LevelFilter[]
  ).map((value) => ({
    value,
    label: value === 'all' ? 'အားလုံး' : value,
    count: counts[value],
  }));

  const statusOptions: FilterOption<StatusFilter>[] = (
    ['all', 'not-started', 'in-progress', 'completed'] as StatusFilter[]
  ).map((value) => ({ value, label: STATUS_LABELS[value], count: statusCounts[value] }));

  const normalizedQuery = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    return projects.filter((project) => {
      if (levelFilter !== 'all' && project.level !== levelFilter) return false;
      if (statusFilter !== 'all' && (projectStatus[project.id] ?? 'not-started') !== statusFilter) return false;
      if (normalizedQuery) {
        const haystack = [
          project.title,
          project.objective,
          project.businessProblem,
          project.technologies.join(' '),
          project.skills.join(' '),
          project.level,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(normalizedQuery)) return false;
      }
      return true;
    });
  }, [levelFilter, statusFilter, normalizedQuery, projectStatus]);

  const grouped = useMemo(() => {
    return LEVEL_ORDER.map((level) => ({
      level,
      items: filtered.filter((project) => project.level === level),
    })).filter((group) => group.items.length > 0);
  }, [filtered]);

  const hasFilters = levelFilter !== 'all' || statusFilter !== 'all' || normalizedQuery.length > 0;

  const resetFilters = () => {
    setLevelFilter('all');
    setStatusFilter('all');
    setQuery('');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="HANDS-ON PROJECTS · 20"
        title="လက်တွေ့ Projects — Portfolio တည်ဆောက်ရန်"
        description="သင်ယူထားတဲ့ သဘောတရားများကို အလုပ်ခွင်နှင့်တူသော ပြဿနာများဖြင့် လက်တွေ့အသုံးချပါ။ Project တစ်ခုချင်းစီတွင် ရည်မှန်းချက်၊ Business ပြဿနာ၊ Architecture၊ အဆင့်လိုက် လုပ်ဆောင်ရမည့်အချက်များ၊ Repo ဖွဲ့စည်းပုံ၊ ရလဒ်များနှင့် Resume အတွက် ဖော်ပြချက်များ ပါဝင်သည်။"
        actions={
          <>
            <Link to="/roadmap" className="btn-secondary px-4 py-2.5">
              Roadmap ကြည့်ရန်
            </Link>
            <Link
              to={inProgress > 0 ? `/projects/${projects.find((p) => projectStatus[p.id] === 'in-progress')?.id ?? projects[0].id}` : `/projects/${projects[0].id}`}
              className="btn-primary px-4 py-2.5"
            >
              {inProgress > 0 ? 'လုပ်နေဆဲ Project ဆက်လုပ်ရန်' : 'ပထမ Project စတင်ရန်'}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </>
        }
      />

      {/* Summary */}
      <section aria-label="Project အကျဉ်းချုပ်" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: 'စုစုပေါင်း Projects', value: projects.length, hint: 'အဆင့် ၄ ဆင့် · တစ်ဆင့်လျှင် ၅ ခု' },
          { label: 'ပြီးစီးပြီ', value: `${completed}/${projects.length}`, hint: 'Portfolio အတွက် အသင့်ဖြစ်ပြီးသား' },
          { label: 'လုပ်နေဆဲ', value: inProgress, hint: 'ဆက်လက်ပြီးစီးအောင် လုပ်ဆောင်ပါ' },
          {
            label: 'မစသေးသော Projects',
            value: statusCounts['not-started'],
            hint: 'အခြေခံမှ စတင်ပြီး အဆင့်လိုက် တက်ပါ',
          },
        ].map((item) => (
          <div key={item.label} className="card p-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">{item.label}</p>
            <p className="mt-1.5 text-2xl font-extrabold tracking-tight text-body">{item.value}</p>
            <p className="mm mt-1 text-xs leading-relaxed text-muted">{item.hint}</p>
          </div>
        ))}
      </section>

      {/* Filters */}
      <section className="card space-y-4 p-4 sm:p-5" aria-label="Project စစ်ထုတ်ရန်">
        <SearchField
          value={query}
          onChange={setQuery}
          placeholder="Project နာမည်၊ နည်းပညာ (ဥပမာ Glue, Spark, Airflow) ဖြင့် ရှာပါ…"
          ariaLabel="Projects ရှာဖွေရန်"
        />
        <div className="flex flex-col gap-4 border-t border-line pt-4 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.12em] text-muted">အဆင့်အလိုက်</p>
            <FilterPills options={levelOptions} value={levelFilter} onChange={setLevelFilter} ariaLabel="Project အဆင့်အလိုက် စစ်ထုတ်ရန်" />
          </div>
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.12em] text-muted">လုပ်ဆောင်မှု အခြေအနေ</p>
            <FilterPills options={statusOptions} value={statusFilter} onChange={setStatusFilter} ariaLabel="Project အခြေအနေအလိုက် စစ်ထုတ်ရန်" />
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 text-xs text-muted">
          <span>
            ပြသနေသည် <span className="font-bold text-body">{filtered.length}</span> / {projects.length} Project
          </span>
          {hasFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 font-semibold text-brand-400 transition hover:text-brand-300"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden />
              စစ်ထုတ်မှု ရှင်းလင်းရန်
            </button>
          )}
        </div>
      </section>

      {grouped.length === 0 ? (
        <EmptyState
          icon={FolderKanban}
          title="ဒီစစ်ထုတ်မှုနဲ့ ကိုက်ညီတဲ့ Project မရှိပါ"
          description="ရှာဖွေမှု စကားလုံး သို့မဟုတ် စစ်ထုတ်မှုကို ပြောင်းကြည့်ပါ။"
          action={
            <button type="button" className="btn-secondary" onClick={resetFilters}>
              စစ်ထုတ်မှု ရှင်းလင်းရန်
            </button>
          }
        />
      ) : (
        <div className="space-y-8">
          {grouped.map((group) => {
            const meta = LEVEL_META[group.level];
            const groupTotal = projects.filter((project) => project.level === group.level).length;
            const groupDone = projects.filter(
              (project) => project.level === group.level && projectStatus[project.id] === 'completed',
            ).length;
            return (
              <section key={group.level} aria-labelledby={`level-${group.level}`}>
                <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 id={`level-${group.level}`} className="text-lg font-extrabold tracking-tight text-body">
                        {group.level}
                      </h2>
                      <Badge tone={meta.tone}>{meta.label}</Badge>
                      <Badge tone="slate">
                        {groupDone}/{groupTotal} ပြီးစီး
                      </Badge>
                    </div>
                    <p className="mm mt-1.5 max-w-3xl text-sm leading-relaxed text-muted">{meta.description}</p>
                  </div>
                  <div className="w-full sm:max-w-[180px]">
                    <ProgressBar
                      value={groupTotal ? (groupDone / groupTotal) * 100 : 0}
                      tone={meta.tone}
                      size="sm"
                      ariaLabel={`${group.level} Project တိုးတက်မှု`}
                    />
                  </div>
                </div>

                <div className="grid gap-4 lg:grid-cols-2">
                  {group.items.map((project) => {
                    const status = projectStatus[project.id] ?? 'not-started';
                    const projectPhases = project.phaseIds
                      .map((id) => phases.find((phase) => phase.id === id))
                      .filter((phase): phase is NonNullable<typeof phase> => Boolean(phase));
                    return (
                      <article
                        key={project.id}
                        className={cn(
                          'card card-hover flex h-full flex-col p-4 sm:p-5',
                          status === 'completed' && 'border-emerald-500/30',
                          status === 'in-progress' && 'border-brand-500/30',
                        )}
                      >
                        <div className="flex flex-wrap items-center gap-1.5">
                          <LevelBadge level={project.level} />
                          <Badge tone="slate" icon={Clock}>
                            {project.duration}
                          </Badge>
                          <StatusBadge status={status} kind="project" />
                          <span className="ml-auto font-mono text-[11px] font-semibold text-muted">
                            {project.id.toUpperCase()}
                          </span>
                        </div>

                        <h3 className="mt-3 text-[15px] font-bold leading-[1.65] text-body sm:text-base">
                          <Link to={`/projects/${project.id}`} className="transition hover:text-brand-400">
                            <RichText text={project.title} />
                          </Link>
                        </h3>

                        <p className="mm mt-2 text-sm leading-[1.85] text-muted">
                          <RichText text={project.objective} />
                        </p>

                        <div className="mt-3.5 flex flex-wrap gap-1.5">
                          {project.technologies.slice(0, 5).map((technology) => (
                            <span
                              key={technology}
                              className="rounded-md border border-line bg-elevated/70 px-2 py-1 text-[11px] font-medium text-muted"
                            >
                              {technology}
                            </span>
                          ))}
                          {project.technologies.length > 5 && (
                            <span className="rounded-md border border-line bg-elevated/70 px-2 py-1 text-[11px] font-semibold text-muted">
                              +{project.technologies.length - 5}
                            </span>
                          )}
                        </div>

                        {projectPhases.length > 0 && (
                          <p className="mt-3 flex flex-wrap items-center gap-1.5 text-[11px] text-muted">
                            <Layers className="h-3.5 w-3.5 text-brand-400" aria-hidden />
                            သက်ဆိုင်ရာ Phase —
                            {projectPhases.map((phase) => (
                              <span key={phase.id} className="font-semibold text-body/80">
                                {String(phase.number).padStart(2, '0')}
                              </span>
                            ))}
                          </p>
                        )}

                        <div className="mt-auto space-y-3 pt-4">
                          <div className="flex flex-col gap-2.5 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
                            <div className="w-full sm:max-w-[260px]">
                              <StatusToggle
                                value={status}
                                onChange={(next) => setProjectStatus(project.id, next)}
                                options={PROJECT_STATUS_OPTIONS}
                                ariaLabel={`${project.title} လုပ်ဆောင်မှု အခြေအနေ`}
                                size="sm"
                              />
                            </div>
                            <Link
                              to={`/projects/${project.id}`}
                              className="btn-secondary shrink-0 justify-center px-3.5 py-2 text-xs"
                            >
                              <Target className="h-3.5 w-3.5" aria-hidden />
                              အသေးစိတ်
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                            </Link>
                          </div>
                          {status === 'completed' && (
                            <p className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-300">
                              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden />
                              ပြီးစီးပြီ — README, Diagram နှင့် Resume Bullet ကို အပ်ဒိတ်လုပ်ထားပြီးလား ပြန်စစ်ပါ။
                            </p>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
