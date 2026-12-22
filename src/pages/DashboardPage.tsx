import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Compass,
  Flame,
  FolderKanban,
  Lightbulb,
  ListChecks,
  Map as MapIcon,
  Play,
  Search,
  Sparkles,
  Target,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useProgressStore } from '@/store/useProgressStore';
import { computeProgressStats } from '@/utils/progress';
import { computeStreak, lastNDates } from '@/utils/streak';
import { phases } from '@/data/phases';
import { lessons } from '@/data/lessons';
import { projects } from '@/data/projects';
import { certifications } from '@/data/certifications';
import { checklist } from '@/data/checklist';
import { useSearch } from '@/components/search/SearchContext';
import {
  Badge,
  LevelBadge,
  PriorityBadge,
  ProgressBar,
  ProgressRing,
  RichText,
  SectionCard,
  StatCard,
} from '@/components/ui';
import { cn } from '@/utils/cn';

function getDateLabel(key: string): string {
  const date = new Date(`${key}T00:00:00`);
  if (Number.isNaN(date.getTime())) return key;
  return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
}

export function DashboardPage() {
  const theme = useProgressStore((state) => state.theme);
  const lessonStatus = useProgressStore((state) => state.lessonStatus);
  const quizScores = useProgressStore((state) => state.quizScores);
  const projectStatus = useProgressStore((state) => state.projectStatus);
  const certStatus = useProgressStore((state) => state.certStatus);
  const checklistState = useProgressStore((state) => state.checklist);
  const activity = useProgressStore((state) => state.activity);
  const notes = useProgressStore((state) => state.notes);
  const bookmarks = useProgressStore((state) => state.bookmarks);
  const openSearch = useSearch().openSearch;

  const stats = useMemo(
    () =>
      computeProgressStats({
        lessonStatus,
        quizScores,
        projectStatus,
        certStatus,
        checklist: checklistState,
        notes,
        bookmarks,
        activity,
      }),
    [lessonStatus, quizScores, projectStatus, certStatus, checklistState, notes, bookmarks, activity],
  );

  const streak = useMemo(() => computeStreak(activity), [activity]);

  const activityData = useMemo(
    () =>
      lastNDates(14).map((key) => ({
        key,
        label: getDateLabel(key),
        actions: activity[key] ?? 0,
      })),
    [activity],
  );

  const recentActions = activityData.reduce((sum, day) => sum + day.actions, 0);
  const activeInLast14 = activityData.filter((day) => day.actions > 0).length;
  const isDark = theme === 'dark';
  const chartGrid = isDark ? 'rgba(148, 163, 184, 0.12)' : 'rgba(15, 23, 42, 0.08)';
  const chartTick = isDark ? '#8fa3b8' : '#64748b';

  const resumeLesson = stats.resumeLesson;
  const resumeUrl = resumeLesson ? `/lessons/${resumeLesson.id}` : '/roadmap';
  const resumePhase = resumeLesson ? phases.find((phase) => phase.id === resumeLesson.phaseId) : undefined;
  const allDone = stats.totalLessons > 0 && stats.completedLessons === stats.totalLessons;
  const resumeLabel =
    stats.completedLessons === 0
      ? 'ပထမဆုံးသင်ခန်းစာ စတင်ရန်'
      : allDone
        ? 'ပြန်လည်သုံးသပ်ရန်'
        : 'ဆက်လက်သင်ယူရန်';

  const tip =
    stats.completedLessons === 0
      ? 'ပထမဆုံးအနေနဲ့ Phase 01 ကို စတင်ပါ။ နေ့တိုင်း ၄၅ မိနစ်ခန့် လုပ်ပြီး သင်ခန်းစာတစ်ခု ပြီးတိုင်း Quiz ဖြေဆိုကာ Note တိုတို ရေးသားပါ။'
      : streak.current === 0
        ? 'ယနေ့ သင်ခန်းစာတစ်ခုခုကို စတင်ပြီး ဆက်တိုက်သင်ယူမှုကို ပြန်လည်စတင်ပါ။ နည်းနည်းချင်းစီ နေ့စဉ်လုပ်ခြင်းက အကြီးမားဆုံး အကျိုးရလဒ်ကို ပေးပါတယ်။'
        : allDone
          ? 'သင်ခန်းစာအားလုံး ပြီးစီးပါပြီ။ ယခု Project များကို ပြန်လည်သုံးသပ်ပြီး Portfolio နဲ့ Resume Bullet များကို အဆင့်မြှင့်တင်ပါ။'
          : 'သင်ခန်းစာတစ်ခု ပြီးတိုင်း ကိုယ်ပိုင်စကားနဲ့ Note တိုတို ရေးပါ။ ပြီးရင် သက်ဆိုင်ရာ Project ကို လက်တွေ့လုပ်ကြည့်ပြီး သင်ယူမှုကို ခိုင်မာစေပါ။';

  return (
    <div className="space-y-6">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-2xl border border-line bg-panel p-5 shadow-card sm:p-7 lg:p-8">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-brand-500/15 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-violet-500/10 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgb(var(--c-line)/0.5)_1px,transparent_0)] [background-size:24px_24px] [mask-image:linear-gradient(to_bottom_right,black,transparent_70%)]"
        />

        <div className="relative grid gap-8 lg:grid-cols-[1.55fr_1fr] lg:items-center">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="brand" icon={Sparkles}>
                Full-Stack → Cloud Data Engineer
              </Badge>
              <Badge tone="slate">Myanmar · AWS · Hands-on</Badge>
            </div>
            <h1 className="mt-4 text-[1.7rem] font-extrabold leading-[1.5] tracking-tight text-body sm:text-4xl sm:leading-[1.45]">
              Full-Stack Developer ကနေ{' '}
              <span className="bg-gradient-to-r from-brand-400 via-sky-400 to-violet-400 bg-clip-text text-transparent">
                Cloud Data Engineer
              </span>{' '}
              ဆီသို့
            </h1>
            <p className="mm mt-4 max-w-2xl text-sm leading-[1.9] text-muted sm:text-[15px]">
              PHP/Laravel အတွေ့အကြုံကို အားသာချက်အဖြစ် ပြောင်းလဲပြီး SQL, Python, Data Pipeline, AWS နဲ့
              Lakehouse Architecture အထိ — အဆင့် {phases.length} ဆင့်ရှိတဲ့ လမ်းညွှန်အတိုင်း လက်တွေ့ Project {projects.length}{' '}
              ခုနဲ့ သင်ယူပါ။
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <Link to={resumeUrl} className="btn-primary px-4 py-2.5">
                <Play className="h-4 w-4" aria-hidden />
                {resumeLabel}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link to="/roadmap" className="btn-secondary px-4 py-2.5">
                <MapIcon className="h-4 w-4" aria-hidden />
                Roadmap ကြည့်ရန်
              </Link>
              <button type="button" onClick={openSearch} className="btn-ghost px-3 py-2.5">
                <Search className="h-4 w-4" aria-hidden />
                ရှာဖွေရန်
              </button>
            </div>

            <dl className="mt-7 grid max-w-xl grid-cols-3 gap-3">
              {[
                { label: 'Phases', value: phases.length },
                { label: 'သင်ခန်းစာ', value: lessons.length },
                { label: 'လက်တွေ့ Project', value: projects.length },
              ].map((item) => (
                <div key={item.label} className="border-l-2 border-brand-500/30 pl-3">
                  <dd className="text-xl font-extrabold tracking-tight text-body sm:text-2xl">{item.value}</dd>
                  <dt className="mt-0.5 text-[11px] font-medium text-muted">{item.label}</dt>
                </div>
              ))}
            </dl>
          </div>

          {/* Overall progress panel */}
          <div className="rounded-2xl border border-line bg-elevated/70 p-5 shadow-sm backdrop-blur">
            <div className="flex flex-wrap items-center gap-5">
              <ProgressRing value={stats.lessonPercent} size={136} stroke={11} ariaLabel="စုစုပေါင်း သင်ခန်းစာ တိုးတက်မှု">
                <div>
                  <div className="text-[1.7rem] font-extrabold leading-none tracking-tight text-body">
                    {stats.lessonPercent}%
                  </div>
                  <div className="mt-1 text-[9px] font-bold uppercase tracking-[0.12em] text-muted">Overall</div>
                </div>
              </ProgressRing>
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">သင့်ရဲ့ တိုးတက်မှု</p>
                <p className="mt-1 text-3xl font-extrabold tracking-tight text-body">
                  {stats.completedLessons}
                  <span className="text-base font-semibold text-muted">/{stats.totalLessons}</span>
                </p>
                <p className="text-xs text-muted">သင်ခန်းစာများ ပြီးစီး</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  <Badge tone="emerald" icon={CheckCircle2}>
                    Phase {stats.completedPhases}/{stats.totalPhases}
                  </Badge>
                  <Badge tone="amber" icon={Flame}>
                    {streak.current} ရက်ဆက်
                  </Badge>
                </div>
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-line bg-panel p-3.5">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                {allDone ? 'ပြန်လည်သုံးသပ်ရန်' : stats.inProgressLessons > 0 ? 'သင်နေဆဲ သင်ခန်းစာ' : 'နောက်ထပ် သင်ခန်းစာ'}
              </p>
              <Link to={resumeUrl} className="group mt-2 flex items-start justify-between gap-3">
                <span className="min-w-0">
                  <span className="block text-sm font-bold leading-relaxed text-body transition group-hover:text-brand-400">
                    {resumeLesson ? <RichText text={resumeLesson.title} /> : 'Roadmap ကို ကြည့်ရှုပါ'}
                  </span>
                  {resumePhase && (
                    <span className="mt-1 block text-xs text-muted">
                      Phase {resumePhase.number} · {resumeLesson?.duration}
                    </span>
                  )}
                </span>
                <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-line bg-elevated text-muted transition group-hover:border-brand-400/50 group-hover:text-brand-400">
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stat cards */}
      <section aria-label="အဓိက စာရင်းအင်းများ" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="ပြီးစီးသင်ခန်းစာ"
          value={
            <span>
              {stats.completedLessons}
              <span className="text-base font-semibold text-muted">/{stats.totalLessons}</span>
            </span>
          }
          hint={stats.inProgressLessons > 0 ? `${stats.inProgressLessons} ခု သင်နေဆဲ` : 'နောက်သင်ခန်းစာကို စတင်နိုင်ပါပြီ'}
          icon={BookOpen}
          tone="brand"
        />
        <StatCard
          label="ဆက်တိုက်သင်ယူမှု"
          value={`${streak.current} ရက်`}
          hint={`စုစုပေါင်း ${streak.totalActiveDays} ရက် လှုပ်ရှားခဲ့သည်`}
          icon={Flame}
          tone="amber"
        />
        <StatCard
          label="ပြီးစီး Project"
          value={
            <span>
              {stats.completedProjects}
              <span className="text-base font-semibold text-muted">/{stats.totalProjects}</span>
            </span>
          }
          hint={stats.inProgressProjects > 0 ? `${stats.inProgressProjects} ခု လုပ်နေဆဲ` : 'လက်တွေ့ Project များဖြင့် အတွေ့အကြုံတည်ဆောက်ပါ'}
          icon={FolderKanban}
          tone="emerald"
        />
        <StatCard
          label="Quiz ပျမ်းမျှ"
          value={`${stats.quizAverage}%`}
          hint={
            stats.totalQuizzesTaken > 0
              ? `Quiz ${stats.totalQuizzesTaken} ခု ဖြေဆိုပြီး · ${stats.perfectQuizzes} ခု အပြည့်မှတ်`
              : 'Quiz မဖြေဆိုရသေးပါ'
          }
          icon={Target}
          tone="violet"
        />
      </section>

      <div className="grid gap-5 xl:grid-cols-3">
        <div className="min-w-0 space-y-5 xl:col-span-2">
          {/* Activity chart */}
          <SectionCard
            icon={BarChart3}
            title="လှုပ်ရှားမှု — နောက်ဆုံး ၁၄ ရက်"
            subtitle="သင်ခန်းစာအခြေအနေ ပြောင်းလဲမှု၊ Quiz ဖြေဆိုမှုနဲ့ Project အခြေအနေများကို နေ့အလိုက် မှတ်တမ်းတင်ထားသည်။"
            actions={
              <Badge tone="brand" icon={BarChart3}>
                လုပ်ဆောင်ချက် {recentActions} ခု
              </Badge>
            }
            tone="brand"
          >
            <div className="relative h-[230px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={activityData} margin={{ top: 8, right: 4, left: -18, bottom: 0 }} accessibilityLayer>
                  <CartesianGrid vertical={false} stroke={chartGrid} strokeDasharray="3 3" />
                  <XAxis
                    dataKey="label"
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: chartTick, fontSize: 10 }}
                    interval="preserveStartEnd"
                    minTickGap={16}
                  />
                  <YAxis
                    allowDecimals={false}
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: chartTick, fontSize: 10 }}
                    width={46}
                  />
                  <Tooltip
                    cursor={{ fill: isDark ? 'rgba(148,163,184,0.08)' : 'rgba(15,23,42,0.04)' }}
                    contentStyle={{
                      backgroundColor: isDark ? '#121b2b' : '#ffffff',
                      border: `1px solid ${isDark ? '#26364d' : '#e0e7ef'}`,
                      borderRadius: 12,
                      fontSize: 12,
                      color: isDark ? '#e2e8f0' : '#0f172a',
                      boxShadow: '0 12px 30px -12px rgba(2, 32, 71, 0.35)',
                    }}
                    labelStyle={{ color: isDark ? '#94a3b8' : '#64748b', marginBottom: 4 }}
                    formatter={(value) => [`${value} ခု`, 'လုပ်ဆောင်ချက်']}
                  />
                  <Bar dataKey="actions" fill="#08a4e8" radius={[6, 6, 0, 0]} maxBarSize={24} />
                </BarChart>
              </ResponsiveContainer>
              {recentActions === 0 && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <div className="rounded-xl border border-line bg-panel/95 px-4 py-3 text-center shadow-sm backdrop-blur">
                    <p className="text-sm font-semibold text-body">လှုပ်ရှားမှု မှတ်တမ်း မရှိသေးပါ</p>
                    <p className="mm mt-1 text-xs text-muted">ပထမဆုံးသင်ခန်းစာကို စတင်ပြီး သင့်လှုပ်ရှားမှုကို စတင်မှတ်တမ်းတင်ပါ။</p>
                  </div>
                </div>
              )}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4 text-xs text-muted">
              <span>
                <span className="font-bold text-body">{activeInLast14}</span> / ၁၄ ရက် လှုပ်ရှားခဲ့သည်
              </span>
              <span>
                စုစုပေါင်း လုပ်ဆောင်ချက် <span className="font-bold text-body">{stats.totalActions}</span> ခု
              </span>
              {bookmarks.length > 0 && (
                <Link to="/bookmarks" className="ml-auto inline-flex items-center gap-1 font-semibold text-brand-400 hover:text-brand-300">
                  Bookmark {bookmarks.length} ခု
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              )}
            </div>
          </SectionCard>

          {/* Phase path */}
          <SectionCard
            icon={MapIcon}
            title="သင်ခန်းစာ Phase များ"
            subtitle="Phase တစ်ခုချင်းစီရဲ့ တိုးတက်မှုကို ကြည့်ရှုပြီး ဆက်လက်သင်ယူပါ။"
            actions={
              <Link
                to="/roadmap"
                className="inline-flex items-center gap-1 text-xs font-semibold text-brand-400 transition hover:text-brand-300"
              >
                Roadmap အားလုံး
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            }
            tone="violet"
          >
            <div className="grid gap-2.5 sm:grid-cols-2">
              {phases.map((phase) => {
                const phaseStat = stats.phaseStats[phase.id];
                const phaseLessons = lessons.filter((lesson) => lesson.phaseId === phase.id);
                const isComplete = phaseStat?.isComplete ?? false;
                const isStarted = phaseStat?.isStarted ?? false;
                return (
                  <Link
                    key={phase.id}
                    to={`/phases/${phase.id}`}
                    className="group rounded-xl border border-line bg-elevated/40 p-3 transition hover:border-brand-400/50 hover:bg-elevated"
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={cn(
                          'grid h-8 w-8 shrink-0 place-items-center rounded-lg border text-[11px] font-extrabold tabular-nums',
                          isComplete
                            ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300'
                            : isStarted
                              ? 'border-brand-500/30 bg-brand-500/10 text-brand-400'
                              : 'border-line bg-panel text-muted',
                        )}
                      >
                        {isComplete ? <CheckCircle2 className="h-4 w-4" aria-hidden /> : String(phase.number).padStart(2, '0')}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <p className="line-clamp-1 text-[13px] font-bold text-body transition group-hover:text-brand-400">
                            <RichText text={phase.title} />
                          </p>
                          <span className="shrink-0 text-[11px] font-bold tabular-nums text-muted">
                            {phaseStat?.percent ?? 0}%
                          </span>
                        </div>
                        <p className="mt-0.5 line-clamp-1 text-[11px] text-muted">{phase.titleEn}</p>
                        <ProgressBar
                          value={phaseStat?.percent ?? 0}
                          tone={isComplete ? 'emerald' : 'brand'}
                          size="sm"
                          className="mt-2"
                          ariaLabel={`${phase.titleEn} တိုးတက်မှု`}
                        />
                        <p className="mt-1.5 text-[10px] text-muted">
                          {phaseStat?.completed ?? 0}/{phaseLessons.length} သင်ခန်းစာ
                        </p>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </SectionCard>
        </div>

        {/* Right column */}
        <div className="min-w-0 space-y-5">
          <SectionCard icon={ListChecks} title="သင်ယူမှု အစိတ်အပိုင်းများ" tone="emerald">
            <div className="space-y-4">
              <Link to="/projects" className="group block">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="flex items-center gap-1.5 font-semibold text-body group-hover:text-brand-400">
                    <FolderKanban className="h-3.5 w-3.5 text-emerald-500" aria-hidden />
                    လက်တွေ့ Projects
                  </span>
                  <span className="tabular-nums text-muted">
                    {stats.completedProjects}/{stats.totalProjects}
                  </span>
                </div>
                <ProgressBar value={stats.projectPercent} tone="emerald" size="sm" className="mt-2" ariaLabel="Project တိုးတက်မှု" />
              </Link>

              <Link to="/certifications" className="group block">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="flex items-center gap-1.5 font-semibold text-body group-hover:text-brand-400">
                    <BadgeCheck className="h-3.5 w-3.5 text-brand-400" aria-hidden />
                    AWS Certifications
                  </span>
                  <span className="tabular-nums text-muted">
                    {stats.passedCerts}/{stats.totalCerts} အောင်မြင်
                  </span>
                </div>
                <ProgressBar value={stats.certPercent} tone="brand" size="sm" className="mt-2" ariaLabel="Certification တိုးတက်မှု" />
                {stats.studyingCerts > 0 && (
                  <p className="mt-1.5 text-[11px] text-muted">{stats.studyingCerts} ခု လေ့လာနေဆဲ</p>
                )}
              </Link>

              <Link to="/progress" className="group block">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="flex items-center gap-1.5 font-semibold text-body group-hover:text-brand-400">
                    <Target className="h-3.5 w-3.5 text-violet-500" aria-hidden />
                    Career Readiness
                  </span>
                  <span className="tabular-nums text-muted">
                    {stats.checklistDone}/{stats.checklistTotal}
                  </span>
                </div>
                <ProgressBar value={stats.checklistPercent} tone="violet" size="sm" className="mt-2" ariaLabel="Career readiness တိုးတက်မှု" />
              </Link>

              <div className="rounded-xl border border-line bg-elevated/50 p-3">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-body">Quiz ပျမ်းမျှ</span>
                  <span className="font-bold tabular-nums text-violet-600 dark:text-violet-300">{stats.quizAverage}%</span>
                </div>
                <ProgressBar value={stats.quizAverage} tone="violet" size="sm" className="mt-2" ariaLabel="Quiz ပျမ်းမျှ ရမှတ်" />
                <p className="mt-1.5 text-[11px] text-muted">
                  သင်ခန်းစာ Quiz စုစုပေါင်း {stats.totalQuizzes} ခု ရှိသည်
                </p>
              </div>
            </div>
            <Link
              to="/progress"
              className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-line bg-elevated px-3 py-2 text-xs font-semibold text-body transition hover:border-brand-400/50 hover:text-brand-400"
            >
              တိုးတက်မှု အပြည့်အစုံ ကြည့်ရန်
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </SectionCard>

          <SectionCard icon={Lightbulb} title="ဒီနေ့အတွက် အကြံပြုချက်" tone="amber">
            <p className="mm text-sm leading-[1.85] text-muted">{tip}</p>
            <div className="mt-4 space-y-2 border-t border-line pt-4 text-xs text-muted">
              <p className="flex items-start gap-2">
                <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-amber-400" aria-hidden />
                တစ်ပတ်လျှင် နာရီ ၁၀–၁၅ နာရီ ခန့် သင်ယူရန် စီစဉ်ထားပြီး လက်တွေ့လုပ်ဆောင်မှုကို ၆၀% အထက် ထားပါ။
              </p>
              <p className="flex items-start gap-2">
                <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-amber-400" aria-hidden />
                AWS Lab တစ်ခုပြီးတိုင်း ကုန်ကျစရိတ် မကျန်အောင် Resource များကို ရှင်းလင်းပါ။
              </p>
            </div>
            <Link
              to="/timeline"
              className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-400 transition hover:text-brand-300"
            >
              ၃ နှစ်တာ အစီအစဉ် ကြည့်ရန်
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </SectionCard>

          <SectionCard icon={Compass} title="Career ရွေးချယ်မှု" tone="violet">
            <p className="mm text-sm leading-[1.85] text-muted">
              ဒီ Roadmap ရဲ့ ရည်မှန်းချက်က <span className="font-semibold text-body">Cloud Data Engineer</span> ဖြစ်ပြီး
              အခြား Career {careersCount()} ခုနဲ့ နှိုင်းယှဉ်ပြီး သင့်အတွက် သင့်တော်တာကို ရွေးချယ်နိုင်ပါတယ်။
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <Link
                to="/careers"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-line bg-elevated px-3 py-2 text-xs font-semibold text-body transition hover:border-brand-400/50 hover:text-brand-400"
              >
                Career နှိုင်းယှဉ်ရန်
              </Link>
              <Link
                to="/certifications"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-line bg-elevated px-3 py-2 text-xs font-semibold text-body transition hover:border-brand-400/50 hover:text-brand-400"
              >
                Certification ကြည့်ရန်
              </Link>
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}

function careersCount(): number {
  // Kept local so the dashboard bundle does not pull career details just for a count.
  return 10;
}
