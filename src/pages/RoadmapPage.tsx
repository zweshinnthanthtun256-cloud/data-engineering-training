import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  CircleDot,
  Clock,
  FolderKanban,
  Library,
  Map as MapIcon,
  RotateCcw,
} from 'lucide-react';
import type { Level } from '@/types/content';
import { phases } from '@/data/phases';
import { lessonsByPhase } from '@/data/lessons';
import { useProgressStore } from '@/store/useProgressStore';
import { getPhaseStats } from '@/utils/progress';
import {
  Badge,
  EmptyState,
  FilterPills,
  LevelBadge,
  PageHeader,
  PriorityBadge,
  ProgressBar,
  RichText,
  type FilterOption,
} from '@/components/ui';
import { cn } from '@/utils/cn';

type LevelFilter = 'all' | Level;
type PhaseStatusFilter = 'all' | 'not-started' | 'in-progress' | 'completed';

const LEVEL_OPTIONS: { value: LevelFilter; label: string }[] = [
  { value: 'all', label: 'အားလုံး' },
  { value: 'Beginner', label: 'Beginner' },
  { value: 'Intermediate', label: 'Intermediate' },
  { value: 'Advanced', label: 'Advanced' },
];

const STATUS_LABELS: Record<PhaseStatusFilter, string> = {
  all: 'အားလုံး',
  'not-started': 'မစသေးပါ',
  'in-progress': 'သင်နေဆဲ',
  completed: 'ပြီးစီးပြီ',
};

export function RoadmapPage() {
  const lessonStatus = useProgressStore((state) => state.lessonStatus);
  const quizScores = useProgressStore((state) => state.quizScores);
  const [levelFilter, setLevelFilter] = useState<LevelFilter>('all');
  const [statusFilter, setStatusFilter] = useState<PhaseStatusFilter>('all');

  const statsByPhase = useMemo(() => {
    const map = new Map<string, ReturnType<typeof getPhaseStats>>();
    for (const phase of phases) {
      map.set(phase.id, getPhaseStats(phase.id, lessonStatus, quizScores));
    }
    return map;
  }, [lessonStatus, quizScores]);

  const getStatus = (phaseId: string): Exclude<PhaseStatusFilter, 'all'> => {
    const stat = statsByPhase.get(phaseId);
    if (stat?.isComplete) return 'completed';
    if (stat?.isStarted) return 'in-progress';
    return 'not-started';
  };

  const levelCounts = useMemo(() => {
    const counts: Record<LevelFilter, number> = {
      all: phases.length,
      Beginner: 0,
      Intermediate: 0,
      Advanced: 0,
    };
    for (const phase of phases) counts[phase.level] += 1;
    return counts;
  }, []);

  const statusCounts = useMemo(() => {
    const counts: Record<PhaseStatusFilter, number> = {
      all: phases.length,
      'not-started': 0,
      'in-progress': 0,
      completed: 0,
    };
    for (const phase of phases) counts[getStatus(phase.id)] += 1;
    return counts;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statsByPhase]);

  const levelOptions: FilterOption<LevelFilter>[] = LEVEL_OPTIONS.map((option) => ({
    ...option,
    count: levelCounts[option.value],
  }));

  const statusOptions: FilterOption<PhaseStatusFilter>[] = (
    ['all', 'not-started', 'in-progress', 'completed'] as PhaseStatusFilter[]
  ).map((value) => ({ value, label: STATUS_LABELS[value], count: statusCounts[value] }));

  const filteredPhases = phases.filter((phase) => {
    if (levelFilter !== 'all' && phase.level !== levelFilter) return false;
    if (statusFilter !== 'all' && getStatus(phase.id) !== statusFilter) return false;
    return true;
  });

  const hasFilters = levelFilter !== 'all' || statusFilter !== 'all';
  const totalCompletedLessons = phases.reduce(
    (sum, phase) => sum + (statsByPhase.get(phase.id)?.completed ?? 0),
    0,
  );
  const totalLessons = phases.reduce((sum, phase) => sum + (statsByPhase.get(phase.id)?.total ?? 0), 0);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="LEARNING ROADMAP"
        title="Cloud Data Engineering လမ်းညွှန်"
        description="အခြေခံသဘောတရားများမှ စတင်ပြီး SQL, Python, AWS, Big Data, Streaming နှင့် Lakehouse Architecture အထိ အဆင့် ၁၂ ဆင့်ဖြင့် စနစ်တကျ သင်ယူပါ။ Phase တစ်ခုချင်းစီတွင် သင်ခန်းစာများ၊ လက်တွေ့ Project များနှင့် အရင်းအမြစ်များ ပါဝင်သည်။"
        actions={
          <>
            <Link to="/timeline" className="btn-secondary px-4 py-2.5">
              ၃ နှစ်တာ အစီအစဉ်
            </Link>
            <Link to="/projects" className="btn-primary px-4 py-2.5">
              လက်တွေ့ Projects
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </>
        }
      />

      {/* Summary strip */}
      <section aria-label="Roadmap အကျဉ်းချုပ်" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {
          [
            { label: 'စုစုပေါင်း Phase', value: phases.length, hint: 'အခြေခံမှ အဆင့်မြင့်အထိ' },
            { label: 'သင်ခန်းစာ စုစုပေါင်း', value: totalLessons, hint: 'မြန်မာလို ရှင်းလင်းချက်နှင့် လက်တွေ့လေ့ကျင့်ခန်းများ' },
            { label: 'ပြီးစီးသင်ခန်းစာ', value: `${totalCompletedLessons}/${totalLessons}`, hint: 'သင့်ရဲ့ လက်ရှိ တိုးတက်မှု' },
            { label: 'ပြီးစီး Phase', value: `${statusCounts.completed}/${phases.length}`, hint: 'Phase တစ်ခုလုံး ပြီးဆုံးမှု' },
          ].map((item) => (
            <div key={item.label} className="card p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">{item.label}</p>
              <p className="mt-1.5 text-2xl font-extrabold tracking-tight text-body">{item.value}</p>
              <p className="mm mt-1 text-xs leading-relaxed text-muted">{item.hint}</p>
            </div>
          ))
        }
      </section>

      {/* Filters */}
      <section className="card space-y-4 p-4 sm:p-5" aria-label="Phase စစ်ထုတ်ရန်">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.12em] text-muted">အဆင့်အလိုက်</p>
            <FilterPills
              options={levelOptions}
              value={levelFilter}
              onChange={setLevelFilter}
              ariaLabel="အဆင့်အလိုက် စစ်ထုတ်ရန်"
            />
          </div>
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.12em] text-muted">သင်ယူမှု အခြေအနေ</p>
            <FilterPills
              options={statusOptions}
              value={statusFilter}
              onChange={setStatusFilter}
              ariaLabel="သင်ယူမှုအခြေအနေအလိုက် စစ်ထုတ်ရန်"
            />
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 text-xs text-muted">
          <span>
            ပြသနေသည် <span className="font-bold text-body">{filteredPhases.length}</span> / {phases.length} Phase
          </span>
          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                setLevelFilter('all');
                setStatusFilter('all');
              }}
              className="inline-flex items-center gap-1.5 font-semibold text-brand-400 transition hover:text-brand-300"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden />
              စစ်ထုတ်မှု ရှင်းလင်းရန်
            </button>
          )}
        </div>
      </section>

      {filteredPhases.length === 0 ? (
        <EmptyState
          icon={MapIcon}
          title="ဒီစစ်ထုတ်မှုနဲ့ ကိုက်ညီတဲ့ Phase မရှိပါ"
          description="အခြား အဆင့် သို့မဟုတ် သင်ယူမှုအခြေအနေကို ရွေးချယ်ကြည့်ပါ။"
          action={
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                setLevelFilter('all');
                setStatusFilter('all');
              }}
            >
              စစ်ထုတ်မှု ရှင်းလင်းရန်
            </button>
          }
        />
      ) : (
        <div className="space-y-4">
          {filteredPhases.map((phase) => {
            const stat = statsByPhase.get(phase.id);
            const status = getStatus(phase.id);
            const lessonCount = lessonsByPhase[phase.id]?.length ?? 0;
            return (
              <article
                key={phase.id}
                className={cn(
                  'card card-hover p-4 sm:p-6',
                  status === 'completed' && 'border-emerald-500/25',
                  status === 'in-progress' && 'border-brand-500/25',
                )}
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:gap-5">
                  <div className="flex shrink-0 items-center gap-3 sm:flex-col sm:items-stretch sm:gap-2">
                    <div
                      className={cn(
                        'grid h-14 w-14 place-items-center rounded-2xl border text-xl font-extrabold tabular-nums sm:h-[4.5rem] sm:w-[4.5rem] sm:text-2xl',
                        status === 'completed'
                          ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300'
                          : status === 'in-progress'
                            ? 'border-brand-500/30 bg-brand-500/10 text-brand-500 dark:text-brand-300'
                            : 'border-line bg-elevated text-muted',
                      )}
                    >
                      {status === 'completed' ? (
                        <CheckCircle2 className="h-7 w-7" aria-hidden />
                      ) : (
                        String(phase.number).padStart(2, '0')
                      )}
                    </div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted sm:text-center">
                      Phase {String(phase.number).padStart(2, '0')}
                    </p>
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <LevelBadge level={phase.level} />
                      <PriorityBadge priority={phase.priority} />
                      <Badge tone="slate" icon={Clock}>
                        {phase.duration}
                      </Badge>
                      {status === 'completed' && (
                        <Badge tone="emerald" icon={CheckCircle2}>
                          ပြီးစီးပြီ
                        </Badge>
                      )}
                      {status === 'in-progress' && (
                        <Badge tone="amber" icon={CircleDot}>
                          သင်နေဆဲ
                        </Badge>
                      )}
                    </div>

                    <h2 className="mt-2.5 text-lg font-extrabold leading-[1.55] tracking-tight text-body sm:text-xl">
                      <Link to={`/phases/${phase.id}`} className="transition hover:text-brand-400">
                        <RichText text={phase.title} />
                      </Link>
                    </h2>
                    <p className="mt-1 text-xs font-medium text-muted sm:text-[13px]">{phase.titleEn}</p>

                    <p className="mm mt-3 text-sm leading-[1.85] text-muted">
                      <RichText text={phase.tagline} />
                    </p>

                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {phase.focus.slice(0, 4).map((focus) => (
                        <span
                          key={focus}
                          className="rounded-md border border-line bg-elevated/60 px-2 py-1 text-[11px] font-medium text-muted"
                        >
                          {focus}
                        </span>
                      ))}
                      {phase.focus.length > 4 && (
                        <span className="rounded-md border border-line bg-elevated/60 px-2 py-1 text-[11px] font-medium text-muted">
                          +{phase.focus.length - 4}
                        </span>
                      )}
                    </div>

                    <div className="mt-4 flex flex-col gap-3 border-t border-line pt-4 lg:flex-row lg:items-center lg:justify-between">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted">
                        <span className="inline-flex items-center gap-1.5">
                          <BookOpen className="h-3.5 w-3.5 text-brand-400" aria-hidden />
                          {stat?.completed ?? 0}/{lessonCount} သင်ခန်းစာ
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <FolderKanban className="h-3.5 w-3.5 text-emerald-500" aria-hidden />
                          Project {phase.projectIds.length}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Library className="h-3.5 w-3.5 text-violet-500" aria-hidden />
                          Resource {phase.resourceIds.length}
                        </span>
                      </div>
                      <Link
                        to={`/phases/${phase.id}`}
                        className="btn-secondary shrink-0 self-start px-3.5 py-2 text-xs lg:self-auto"
                      >
                        အသေးစိတ်ကြည့်ရန်
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                      </Link>
                    </div>

                    <div className="mt-4">
                      <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-muted">
                        <span>တိုးတက်မှု</span>
                        <span className="font-bold tabular-nums text-body">{stat?.percent ?? 0}%</span>
                      </div>
                      <ProgressBar
                        value={stat?.percent ?? 0}
                        tone={status === 'completed' ? 'emerald' : status === 'in-progress' ? 'brand' : 'slate'}
                        className="mt-1.5"
                        ariaLabel={`${phase.titleEn} တိုးတက်မှု`}
                      />
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <div className="card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <p className="label-eyebrow">STUDY PLAN</p>
          <h2 className="mt-1.5 text-base font-bold leading-relaxed text-body">
            Phase အားလုံးကို တစ်ခါတည်း မလုပ်ပါနဲ့ — အစီအစဉ်အတိုင်း ဆက်တိုက်သင်ယူပါ
          </h2>
          <p className="mm mt-1.5 max-w-2xl text-sm leading-relaxed text-muted">
            တစ်ပတ်လျှင် နာရီ ၁၀–၁၅ နာရီခန့် သင်ယူပြီး Phase တစ်ခုပြီးတိုင်း လက်တွေ့ Project နဲ့ စမ်းသပ်ပါ။
            ၃ နှစ်တာ လမ်းကြောင်းအပြည့်အစုံကို Timeline စာမျက်နှာမှာ ကြည့်ရှုနိုင်ပါတယ်။
          </p>
        </div>
        <Link to="/timeline" className="btn-primary shrink-0 px-4 py-2.5">
          ၃ နှစ်တာ Timeline
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </div>
  );
}
