import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  BookOpen,
  CalendarDays,
  CalendarRange,
  CheckCircle2,
  Circle,
  Clock,
  FolderKanban,
  Layers,
  Repeat,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import { timeline, studyAssumptions, weeklyRhythm, careerReadinessSignals } from '@/data/timeline';
import { phases, phaseMap } from '@/data/phases';
import { lessonsByPhase } from '@/data/lessons';
import { projectMap, projects } from '@/data/projects';
import { certifications } from '@/data/certifications';
import { useProgressStore } from '@/store/useProgressStore';
import { cn } from '@/utils/cn';
import {
  Badge,
  LevelBadge,
  PageHeader,
  ProgressBar,
  RichText,
  SectionCard,
  StatusBadge,
} from '@/components/ui';

const YEAR_ACCENT: Record<number, { tone: 'emerald' | 'brand' | 'violet'; text: string; bg: string; border: string }> = {
  1: { tone: 'emerald', text: 'text-emerald-600 dark:text-emerald-300', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30' },
  2: { tone: 'brand', text: 'text-brand-500 dark:text-brand-300', bg: 'bg-brand-500/10', border: 'border-brand-500/30' },
  3: { tone: 'violet', text: 'text-violet-600 dark:text-violet-300', bg: 'bg-violet-500/10', border: 'border-violet-500/30' },
};

export function TimelinePage() {
  const lessonStatus = useProgressStore((state) => state.lessonStatus);
  const projectStatus = useProgressStore((state) => state.projectStatus);
  const certStatus = useProgressStore((state) => state.certStatus);
  const [activeYear, setActiveYear] = useState<1 | 2 | 3>(1);

  const year = timeline.find((item) => item.year === activeYear) ?? timeline[0];
  const accent = YEAR_ACCENT[activeYear] ?? YEAR_ACCENT[1];

  const yearStats = useMemo(() => {
    const map: Record<number, { total: number; completed: number; percent: number }> = {};
    for (const item of timeline) {
      const phaseIds = new Set(item.phases);
      const yearLessons = phases
        .filter((phase) => phaseIds.has(phase.id))
        .flatMap((phase) => lessonsByPhase[phase.id] ?? []);
      const completed = yearLessons.filter((lesson) => lessonStatus[lesson.id] === 'completed').length;
      const total = yearLessons.length;
      map[item.year] = { total, completed, percent: total ? Math.round((completed / total) * 100) : 0 };
    }
    return map;
  }, [lessonStatus]);

  const phaseItems = year.phases.map((id) => phaseMap[id]).filter((phase): phase is NonNullable<typeof phase> => Boolean(phase));
  const projectItems = year.projects.map((id) => projectMap[id]).filter((project): project is NonNullable<typeof project> => Boolean(project));

  const yearProjectsCompleted = projectItems.filter((project) => projectStatus[project.id] === 'completed').length;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="REALISTIC 3-YEAR PLAN"
        title="၃ နှစ်တာ လမ်းကြောင်း — အလုပ်လုပ်ရင်း ပြောင်းလဲခြင်း"
        description="အလုပ်ဆက်လုပ်ရင်း တစ်ပတ်လျှင် နာရီ ၁၀–၁၅ နာရီ လေ့လာသူတစ်ဦးအတွက် ရေးဆွဲထားသော လက်တွေ့ကျသည့် ၃ နှစ်တာ အစီအစဉ်ဖြစ်သည်။ ဤအစီအစဉ်သည် လမ်းညွှန်ချက်တစ်ခုသာဖြစ်ပြီး အာမခံချက်မဟုတ်ပါ — သင့်ရဲ့ အခြေအနေနှင့် လိုက်လျောညီထွေ ပြင်ဆင်သုံးပါ။"
        actions={
          <>
            <Link to="/roadmap" className="btn-secondary px-4 py-2.5">
              <Layers className="h-4 w-4" aria-hidden />
              Phases ကြည့်ရန်
            </Link>
            <Link to="/certifications" className="btn-primary px-4 py-2.5">
              <BadgeCheck className="h-4 w-4" aria-hidden />
              Certification လမ်းကြောင်း
            </Link>
          </>
        }
      />

      {/* Study assumptions + rhythm */}
      <div className="grid gap-5 xl:grid-cols-2">
        <SectionCard
          icon={Clock}
          title="လေ့လာမှု စံနှုန်းများ (Study Assumptions)"
          subtitle="ဒီအစီအစဉ်ကို တွက်ချက်ရာမှာ သုံးထားတဲ့ အခြေခံယူဆချက်များ။"
          tone="brand"
        >
          <ul className="grid gap-2.5 sm:grid-cols-2">
            {studyAssumptions.map((item, index) => (
              <li
                key={index}
                className="flex items-start gap-2.5 rounded-xl border border-line bg-elevated/40 p-3 text-[13px] leading-[1.8] text-body/90"
              >
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border border-brand-500/30 bg-brand-500/10 text-[10px] font-bold text-brand-500 dark:text-brand-300">
                  {index + 1}
                </span>
                <span className="mm min-w-0">{item}</span>
              </li>
            ))}
          </ul>
        </SectionCard>

        <SectionCard
          icon={Repeat}
          title="တစ်ပတ်တာ လေ့လာမှု ပုံစံ (Weekly Rhythm)"
          subtitle="အလုပ်နဲ့ လေ့လာမှုကို ဟန်ချက်ညီအောင် ဒီပုံစံအတိုင်း ခွဲဝေနိုင်ပါတယ်။"
          tone="emerald"
        >
          <ol className="relative space-y-3 border-l border-line pl-5">
            {weeklyRhythm.map((item) => (
              <li key={item.day} className="relative">
                <span className="absolute -left-[26px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-panel bg-emerald-500" aria-hidden />
                <p className="text-sm font-bold text-body">{item.day}</p>
                <p className="mm mt-0.5 text-[13px] leading-relaxed text-muted">{item.activity}</p>
              </li>
            ))}
          </ol>
          <p className="mm mt-4 rounded-lg border border-line bg-elevated/40 p-3 text-xs leading-relaxed text-muted">
            <span className="font-semibold text-body">စည်းကမ်း — </span>
            နေ့တိုင်း အနည်းငယ်လုပ်ခြင်းက တစ်ပတ်တစ်ခါ အများကြီးလုပ်ခြင်းထက် ပိုထိရောက်ပါတယ်။ မလုပ်နိုင်တဲ့ ရက်ရှိရင်
            နောက်ရက်မှာ အနည်းဆုံး ၁၅ မိနစ်ပဲဖြစ်ဖြစ် ပြန်စပါ။
          </p>
        </SectionCard>
      </div>

      {/* Year tabs */}
      <section aria-label="နှစ်အလိုက် အစီအစဉ်">
        <div role="tablist" aria-label="နှစ် ရွေးချယ်ရန်" className="grid gap-2 sm:grid-cols-3">
          {timeline.map((item) => {
            const active = activeYear === item.year;
            const tone = YEAR_ACCENT[item.year] ?? YEAR_ACCENT[1];
            const stat = yearStats[item.year];
            return (
              <button
                key={item.year}
                type="button"
                role="tab"
                id={`timeline-tab-${item.year}`}
                aria-selected={active}
                aria-controls={`timeline-panel-${item.year}`}
                tabIndex={active ? 0 : -1}
                onClick={() => setActiveYear(item.year)}
                onKeyDown={(event) => {
                  if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
                  event.preventDefault();
                  const order: (1 | 2 | 3)[] = [1, 2, 3];
                  const currentIndex = order.indexOf(activeYear);
                  const nextIndex =
                    event.key === 'ArrowRight'
                      ? (currentIndex + 1) % order.length
                      : (currentIndex - 1 + order.length) % order.length;
                  const nextYear = order[nextIndex];
                  setActiveYear(nextYear);
                  document.getElementById(`timeline-tab-${nextYear}`)?.focus();
                }}
                className={cn(
                  'group rounded-xl border p-4 text-left transition',
                  active
                    ? cn('bg-panel shadow-card', tone.border, 'ring-1', tone.border)
                    : 'border-line bg-panel/60 hover:border-brand-400/40 hover:bg-panel',
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={cn('text-[11px] font-extrabold uppercase tracking-[0.14em]', active ? tone.text : 'text-muted')}>
                    Year {item.year}
                  </span>
                  {active && <Badge tone={tone.tone}>လက်ရှိ ကြည့်ရှုနေသည်</Badge>}
                </div>
                <p className="mt-1.5 text-[15px] font-bold leading-snug text-body">{item.title}</p>
                <p className="mm mt-1 line-clamp-2 text-xs leading-relaxed text-muted">{item.subtitle}</p>
                <div className="mt-3">
                  <div className="flex items-center justify-between text-[11px] text-muted">
                    <span>
                      သင်ခန်းစာ {stat.completed}/{stat.total}
                    </span>
                    <span className="font-bold tabular-nums text-body">{stat.percent}%</span>
                  </div>
                  <ProgressBar value={stat.percent} tone={tone.tone} size="sm" className="mt-1.5" ariaLabel={`Year ${item.year} သင်ခန်းစာ တိုးတက်မှု`} />
                </div>
              </button>
            );
          })}
        </div>

        <div
          key={year.year}
          id={`timeline-panel-${year.year}`}
          role="tabpanel"
          aria-labelledby={`timeline-tab-${year.year}`}
          className="mt-4 animate-fade-up space-y-5"
        >
          {/* Year hero */}
          <div className="relative overflow-hidden rounded-2xl border border-line bg-panel p-5 shadow-card sm:p-7">
            <div
              aria-hidden
              className={cn('pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full blur-3xl', accent.bg)}
            />
            <div className="relative">
              <div className="flex flex-wrap items-center gap-2">
                <span className={cn('inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.12em]', accent.border, accent.bg, accent.text)}>
                  <CalendarRange className="h-3.5 w-3.5" aria-hidden />
                  Year {year.year}
                </span>
                <Badge tone="slate">Phases {year.phases.length} ခု</Badge>
                <Badge tone="slate">Projects {year.projects.length} ခု</Badge>
              </div>
              <h2 className="mt-3 text-xl font-extrabold leading-[1.5] tracking-tight text-body sm:text-2xl">
                {year.title}
              </h2>
              <p className="mm mt-2 max-w-3xl text-sm leading-[1.9] text-muted">{year.subtitle}</p>

              <div className="mt-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted">ဒီနှစ်ရဲ့ အာရုံစိုက်ရမည့်အချက်များ</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {year.focus.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-elevated/60 px-2.5 py-1.5 text-xs font-medium leading-relaxed text-body/90"
                    >
                      <Sparkles className={cn('h-3.5 w-3.5 shrink-0', accent.text)} aria-hidden />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-5 xl:grid-cols-3">
            {/* Quarters */}
            <div className="min-w-0 space-y-5 xl:col-span-2">
              <SectionCard
                icon={CalendarDays}
                title="လေးပုံတစ်ပုံအလိုက် လုပ်ဆောင်ရမည်များ"
                subtitle="တစ်နှစ်ကို Quarter ၄ ခုခွဲပြီး တစ်ခုချင်းစီမှာ ဘာတွေပြီးမြောက်ရမလဲ သတ်မှတ်ထားသည်။"
                tone={accent.tone}
              >
                <div className="grid gap-4 md:grid-cols-2">
                  {year.quarters.map((quarter, quarterIndex) => (
                    <div
                      key={quarter.label}
                      className="flex h-full flex-col rounded-xl border border-line bg-elevated/40 p-4"
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={cn(
                            'grid h-8 w-8 shrink-0 place-items-center rounded-lg border text-xs font-extrabold tabular-nums',
                            accent.border,
                            accent.bg,
                            accent.text,
                          )}
                        >
                          Q{quarterIndex + 1}
                        </span>
                        <h3 className="text-sm font-bold leading-snug text-body">{quarter.label}</h3>
                      </div>
                      <ul className="mt-3 space-y-2">
                        {quarter.items.map((item, itemIndex) => (
                          <li key={itemIndex} className="flex gap-2.5 text-[13px] leading-[1.8] text-muted">
                            <span className={cn('mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full', accent.bg.replace('/10', ''))} aria-hidden style={{ backgroundColor: accent.tone === 'emerald' ? '#10b981' : accent.tone === 'brand' ? '#08a4e8' : '#8b5cf6' }} />
                            <span className="mm min-w-0">
                              <RichText text={item} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </SectionCard>

              <SectionCard
                icon={Target}
                title="ဒီနှစ်အကုန် ရည်မှန်းချက်"
                subtitle="နှစ်ကုန်ချိန်မှာ ဘယ်လိုအလုပ်တာဝန်များကို လုပ်နိုင်နေရမလဲ။"
                tone="emerald"
              >
                <p className="mm rounded-xl border border-emerald-500/20 bg-emerald-500/[0.04] p-4 text-[15px] leading-[1.95] text-body/90">
                  <RichText text={year.target} />
                </p>
              </SectionCard>
            </div>

            {/* Side panel */}
            <aside className="min-w-0 space-y-5">
              <SectionCard icon={Layers} title="သက်ဆိုင်ရာ Phases" tone={accent.tone}>
                <ul className="space-y-2">
                  {phaseItems.map((phase) => {
                    const phaseLessons = lessonsByPhase[phase.id] ?? [];
                    const completed = phaseLessons.filter((lesson) => lessonStatus[lesson.id] === 'completed').length;
                    const isComplete = phaseLessons.length > 0 && completed === phaseLessons.length;
                    return (
                      <li key={phase.id}>
                        <Link
                          to={`/phases/${phase.id}`}
                          className="group flex items-center gap-3 rounded-xl border border-line bg-elevated/40 p-3 transition hover:border-brand-400/50 hover:bg-elevated"
                        >
                          <span
                            className={cn(
                              'grid h-8 w-8 shrink-0 place-items-center rounded-lg border text-[11px] font-extrabold tabular-nums',
                              isComplete
                                ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300'
                                : 'border-line bg-panel text-muted',
                            )}
                          >
                            {isComplete ? <CheckCircle2 className="h-4 w-4" aria-hidden /> : String(phase.number).padStart(2, '0')}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-[13px] font-bold text-body transition group-hover:text-brand-400">
                              <RichText text={phase.title} />
                            </span>
                            <span className="mt-0.5 block text-[11px] text-muted">
                              {phase.titleEn} · {completed}/{phaseLessons.length} ပြီးစီး
                            </span>
                          </span>
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-muted" aria-hidden />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </SectionCard>

              <SectionCard
                icon={FolderKanban}
                title="သက်ဆိုင်ရာ Projects"
                tone="emerald"
                actions={
                  <span className="text-[11px] font-bold tabular-nums text-muted">
                    {yearProjectsCompleted}/{projectItems.length} ပြီးစီး
                  </span>
                }
              >
                <ul className="space-y-2">
                  {projectItems.map((project) => {
                    const status = projectStatus[project.id] ?? 'not-started';
                    return (
                      <li key={project.id}>
                        <Link
                          to={`/projects/${project.id}`}
                          className="group flex items-start gap-3 rounded-xl border border-line bg-elevated/40 p-3 transition hover:border-emerald-400/50 hover:bg-elevated"
                        >
                          <span className="mt-0.5 shrink-0">
                            <LevelBadge level={project.level} />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-[13px] font-bold leading-snug text-body transition group-hover:text-brand-400">
                              <RichText text={project.title} />
                            </span>
                            <span className="mt-1 flex flex-wrap items-center gap-1.5">
                              <StatusBadge status={status} kind="project" />
                              <span className="text-[11px] text-muted">{project.duration}</span>
                            </span>
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
                <Link
                  to="/projects"
                  className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-400 transition hover:text-brand-300"
                >
                  Projects အားလုံး
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </SectionCard>

              <SectionCard icon={BadgeCheck} title="Certification မျှော်မှန်းချက်" tone="violet">
                <p className="mm text-sm leading-[1.9] text-body/90">
                  <RichText text={year.certification} />
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {certifications
                    .filter((cert) => cert.importanceForCDE === 'High' || /Cloud Practitioner|Solutions Architect/.test(cert.name))
                    .slice(0, 3)
                    .map((cert) => (
                      <Badge key={cert.id} tone={certStatus[cert.id] === 'passed' ? 'emerald' : 'slate'}>
                        {cert.code}
                        {certStatus[cert.id] === 'passed' ? ' ✓' : ''}
                      </Badge>
                    ))}
                </div>
                <Link
                  to="/certifications"
                  className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-400 transition hover:text-brand-300"
                >
                  Certification အသေးစိတ်
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </SectionCard>

              {year.caveat && (
                <div className="rounded-xl border border-amber-500/30 bg-amber-500/[0.06] p-4">
                  <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-amber-700 dark:text-amber-300">
                    <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden />
                    လက်တွေ့ သတိပြုရန်
                  </p>
                  <p className="mm mt-2 text-[13px] leading-[1.85] text-amber-900/90 dark:text-amber-100/85">
                    <RichText text={year.caveat} />
                  </p>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>

      {/* Career readiness signals */}
      <SectionCard
        icon={TrendingUp}
        title="အလုပ်အကိုင်အတွက် အဆင်သင့်ဖြစ်မှု အချက်ပြများ (Readiness Signals)"
        subtitle="ဒီအချက်တွေကို လုပ်နိုင်ပြီဆိုရင် သင်ဟာ လက်တွေ့အလုပ်ခွင်အတွက် အဆင်သင့်ဖြစ်နေပါပြီ။ ကိုယ်တိုင်စစ်ဆေးပြီး အားနည်းချက်ရှိတဲ့အချက်ကို ပြန်လေ့ကျင့်ပါ။"
        tone="emerald"
        actions={
          <Link to="/progress" className="inline-flex items-center gap-1 text-xs font-semibold text-brand-400 transition hover:text-brand-300">
            Readiness Checklist ဖြည့်ရန်
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        }
      >
        <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {careerReadinessSignals.map((signal, index) => (
            <li
              key={index}
              className="flex items-start gap-2.5 rounded-xl border border-line bg-elevated/40 p-3.5 text-[13px] leading-[1.8] text-body/90"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden />
              <span>{signal}</span>
            </li>
          ))}
        </ul>
        <p className="mm mt-4 flex items-start gap-2 text-xs leading-relaxed text-muted">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" aria-hidden />
          <span>
            ဤအချက်ပြများသည် မိမိကိုယ်ကို ပြန်လည်သုံးသပ်ရန် ဖြစ်သည်။ အားလုံးကို တစ်ပြိုင်နက် မပြည့်မီသေးလည်း စိတ်မပျက်ပါနှင့် —
            Project တစ်ခုချင်းစီ ပြီးတိုင်း ပိုမိုခိုင်မာလာပါလိမ့်မည်။
          </span>
        </p>
      </SectionCard>

      <div className="card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <p className="label-eyebrow">KEEP GOING</p>
          <h2 className="mt-1.5 text-base font-bold leading-relaxed text-body">
            အစီအစဉ်ကို လက်တွေ့အကောင်အထည်ဖော်ရန် — ယနေ့ပဲ စတင်ပါ
          </h2>
          <p className="mm mt-1.5 max-w-2xl text-sm leading-relaxed text-muted">
            သင့်ရဲ့ တိုးတက်မှုကို Dashboard နှင့် Progress စာမျက်နှာများတွင် စောင့်ကြည့်နိုင်ပြီး Project {projects.length} ခုအတွက်
            Resume ဖော်ပြချက်များကိုလည်း အသုံးပြုနိုင်ပါတယ်။
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <Link to="/roadmap" className="btn-secondary px-4 py-2.5">
            <BookOpen className="h-4 w-4" aria-hidden />
            Roadmap
          </Link>
          <Link to="/progress" className="btn-primary px-4 py-2.5">
            တိုးတက်မှု ကြည့်ရန်
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </div>
  );
}
