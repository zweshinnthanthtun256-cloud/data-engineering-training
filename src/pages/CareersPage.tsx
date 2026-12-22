import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeftRight,
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  Compass,
  Layers,
  Plus,
  Sparkles,
  Target,
  TrendingUp,
  X,
} from 'lucide-react';
import {
  Legend,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import type { Career } from '@/types/content';
import {
  careers,
  careerMap,
  newSkillsForCloudData,
  transferableSkills,
} from '@/data/careers';
import { useProgressStore } from '@/store/useProgressStore';
import { cn } from '@/utils/cn';
import { Badge, PageHeader, RichText, SectionCard, type Tone } from '@/components/ui';

const COMPARE_COLORS = ['#08a4e8', '#10b981', '#8b5cf6'];
const TARGET_CAREER_ID = 'cloud-data';
const DEFAULT_SELECTED = ['fullstack', 'cloud-data', 'data'].filter((id) => Boolean(careerMap[id]));

const SCORE_DIMENSIONS: { key: keyof Career['scores']; label: string; short: string }[] = [
  { key: 'coding', label: 'Programming / Software Engineering', short: 'Coding' },
  { key: 'cloud', label: 'Cloud Platform Knowledge', short: 'Cloud' },
  { key: 'data', label: 'Data & SQL Engineering', short: 'Data' },
  { key: 'infrastructure', label: 'Infrastructure & Operations', short: 'Infra' },
  { key: 'ml', label: 'ML / AI', short: 'ML / AI' },
];

const DIFFICULTY_TONE: Record<Career['difficulty'], Tone> = {
  Medium: 'emerald',
  'Medium–High': 'amber',
  High: 'rose',
};

function RadarTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { name?: string; value?: number | string; color?: string }[];
  label?: string | number;
}) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="rounded-xl border border-line bg-panel px-3.5 py-3 text-xs shadow-lift">
      <p className="mb-2 font-bold text-body">{label}</p>
      <ul className="space-y-1.5">
        {payload.map((entry) => (
          <li key={String(entry.name)} className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-1.5 text-muted">
              <span
                className="inline-block h-2 w-2 rounded-full"
                style={{ backgroundColor: entry.color }}
                aria-hidden
              />
              {entry.name}
            </span>
            <span className="font-bold tabular-nums text-body">{entry.value} / 10</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CareerCard({ career }: { career: Career }) {
  const [expanded, setExpanded] = useState(career.id === TARGET_CAREER_ID);
  const isTarget = career.id === TARGET_CAREER_ID;
  const panelId = `career-panel-${career.id}`;

  return (
    <article
      id={career.id}
      className={cn(
        'card scroll-mt-24 transition',
        isTarget && 'border-brand-500/40 ring-1 ring-brand-500/15',
      )}
    >
      <div className="p-4 sm:p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex min-w-0 items-start gap-3.5">
            <span
              className={cn(
                'grid h-11 w-11 shrink-0 place-items-center rounded-xl border',
                isTarget
                  ? 'border-brand-500/30 bg-brand-500/15 text-brand-400'
                  : 'border-line bg-elevated text-muted',
              )}
            >
              <Briefcase className="h-5 w-5" aria-hidden />
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base font-extrabold leading-snug tracking-tight text-body sm:text-lg">
                  {career.title}
                </h3>
                {isTarget && (
                  <Badge tone="brand" icon={Target}>
                    ဤ Roadmap ၏ ရည်မှန်းချက်
                  </Badge>
                )}
              </div>
              <p className="mt-1 text-sm leading-relaxed text-muted">{career.tagline}</p>
              <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                <Badge tone={DIFFICULTY_TONE[career.difficulty]}>Difficulty · {career.difficulty}</Badge>
                <Badge tone="slate">{career.learningTime}</Badge>
              </div>
            </div>
          </div>

          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={panelId}
            onClick={() => setExpanded((value) => !value)}
            className="btn-secondary shrink-0 self-start px-3.5 py-2 text-xs"
          >
            {expanded ? 'အသေးစိတ် ပိတ်ရန်' : 'အသေးစိတ် ကြည့်ရန်'}
            <ChevronDown className={cn('h-3.5 w-3.5 transition', expanded && 'rotate-180')} aria-hidden />
          </button>
        </div>

        <div className="mt-4 grid gap-3 rounded-xl border border-line bg-elevated/40 p-3.5 sm:grid-cols-2">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">အဓိက အာရုံစိုက်ရာ</p>
            <p className="mt-1 text-[13px] font-semibold leading-relaxed text-body">{career.focusArea}</p>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">Full-Stack နှင့် တူညီသော စွမ်းရည်များ</p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {career.skillOverlap.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-line bg-panel px-2 py-0.5 text-[11px] font-medium text-muted"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {expanded && (
        <div id={panelId} className="animate-fade-in space-y-4 border-t border-line bg-elevated/25 p-4 sm:p-5">
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="rounded-xl border border-line bg-panel p-4">
              <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-muted">
                <Briefcase className="h-3.5 w-3.5 text-brand-400" aria-hidden />
                နေ့စဉ် တာဝန်များ
              </h4>
              <ul className="mt-3 space-y-2">
                {career.dailyResponsibilities.map((item, index) => (
                  <li key={index} className="flex gap-2.5 text-[13px] leading-relaxed text-muted">
                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <div className="rounded-xl border border-line bg-panel p-4">
                <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-muted">
                  <Layers className="h-3.5 w-3.5 text-violet-500" aria-hidden />
                  နည်းပညာများ
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {career.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-md border border-line bg-elevated/70 px-2 py-1 text-[11px] font-medium text-body/90"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-line bg-panel p-4">
                <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-muted">
                  <BarChart3 className="h-3.5 w-3.5 text-emerald-500" aria-hidden />
                  လိုအပ်သော စွမ်းရည် အဓိကအချက်များ
                </h4>
                <dl className="mt-3 space-y-3 text-[13px] leading-relaxed">
                  {[
                    { label: 'Programming', value: career.programming },
                    { label: 'Cloud Knowledge', value: career.cloudKnowledge },
                    { label: 'Database Knowledge', value: career.databaseKnowledge },
                  ].map((item) => (
                    <div key={item.label}>
                      <dt className="text-[11px] font-bold uppercase tracking-[0.08em] text-muted">{item.label}</dt>
                      <dd className="mt-0.5 text-body/90">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <div className="rounded-xl border border-line bg-panel p-4">
              <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-muted">
                <TrendingUp className="h-3.5 w-3.5 text-amber-500" aria-hidden />
                အလုပ်အကိုင် အခွင့်အလမ်းနှင့် ရေရှည်လမ်းကြောင်း
              </h4>
              <p className="mt-3 text-[13px] leading-relaxed text-body/90">{career.opportunities}</p>
              <p className="mt-3 border-t border-line pt-3 text-[13px] leading-relaxed text-muted">
                <span className="font-semibold text-body">ရေရှည် — </span>
                {career.longTerm}
              </p>
            </div>

            <div className="rounded-xl border border-line bg-panel p-4">
              <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-muted">
                <ArrowLeftRight className="h-3.5 w-3.5 text-brand-400" aria-hidden />
                အသက်မွေးဝမ်းကြောင်း ကူးပြောင်းလမ်းကြောင်းများ
              </h4>
              <ul className="mt-3 space-y-2">
                {career.transitionPaths.map((path, index) => (
                  <li key={index} className="flex gap-2.5 text-[13px] leading-relaxed text-body/90">
                    <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 text-brand-400" aria-hidden />
                    <span>{path}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-xl border border-line bg-panel p-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.1em] text-muted">အခန်းကဏ္ဍ အလိုက် အဓိကအချက် (၁–၁၀ စကေး)</h4>
            <div className="mt-3 grid gap-x-6 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-5">
              {SCORE_DIMENSIONS.map((dimension) => {
                const value = career.scores[dimension.key];
                return (
                  <div key={dimension.key} title={dimension.label}>
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-semibold text-muted">{dimension.short}</span>
                      <span className="font-bold tabular-nums text-body">{value}/10</span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-elevated">
                      <div
                        className="h-full rounded-full bg-brand-500"
                        style={{ width: `${value * 10}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </article>
  );
}

export function CareersPage() {
  const appTheme = useProgressStore((state) => state.theme);
  const [selected, setSelected] = useState<string[]>(DEFAULT_SELECTED);
  const [compareNote, setCompareNote] = useState<{ id: number; text: string } | null>(null);

  const isDark = appTheme === 'dark';

  // Auto-dismiss the comparison hint toast after a few seconds.
  useEffect(() => {
    if (!compareNote) return;
    const timer = window.setTimeout(() => setCompareNote(null), 5000);
    return () => window.clearTimeout(timer);
  }, [compareNote]);

  const toggleCareer = (id: string) => {
    if (selected.includes(id)) {
      setSelected(selected.filter((item) => item !== id));
      setCompareNote(null);
      return;
    }
    if (selected.length >= 3) {
      setCompareNote({
        id: Date.now(),
        text: 'တစ်ကြိမ်လျှင် Career ၃ ခုအထိသာ နှိုင်းယှဉ်နိုင်ပါသည်။ ရွေးထားသည့် တစ်ခုကို ဖယ်ပြီးမှ ထပ်ရွေးပါ။',
      });
      return;
    }
    setSelected([...selected, id]);
    setCompareNote(null);
  };

  const radarData = useMemo(
    () =>
      SCORE_DIMENSIONS.map((dimension) => {
        const row: Record<string, string | number> = { subject: dimension.short, fullLabel: dimension.label };
        for (const career of careers) {
          row[career.id] = career.scores[dimension.key];
        }
        return row;
      }),
    [],
  );

  const radarGrid = isDark ? 'rgba(148, 163, 184, 0.18)' : 'rgba(15, 23, 42, 0.1)';
  const radarTick = isDark ? '#94a3b8' : '#64748b';
  const selectedCareers = selected.map((id) => careerMap[id]).filter(Boolean);

  // Keep the order of the radar series aligned with the palette by career id.
  const paletteById: Record<string, string> = {};
  selected.forEach((id, index) => {
    paletteById[id] = COMPARE_COLORS[index % COMPARE_COLORS.length];
  });

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="CAREER COMPARISON · 10 ROLES"
        title="Full-Stack ကနေ ဘယ်လို Career ကို ရွေးချယ်မလဲ?"
        description="လက်ရှိ PHP/Laravel Full-Stack အတွေ့အကြုံကနေ ကူးပြောင်းနိုင်သည့် Career လမ်းကြောင်း ၁၀ ခုကို တာဝန်များ၊ နည်းပညာများ၊ လိုအပ်သော စွမ်းရည်များနှင့် ခက်ခဲမှုအလိုက် နှိုင်းယှဉ်ကြည့်ပါ။ ဤ Roadmap ၏ ရည်မှန်းချက်မှာ Cloud Data Engineer ဖြစ်သည်။"
        actions={
          <>
            <Link to="/roadmap" className="btn-primary px-4 py-2.5">
              Roadmap စတင်ရန်
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link to="/certifications" className="btn-secondary px-4 py-2.5">
              <BadgeCheck className="h-4 w-4" aria-hidden />
              Certifications
            </Link>
          </>
        }
      />

      {/* Transferable skills */}
      <SectionCard
        icon={ArrowLeftRight}
        title="သင်ပြီးသား စွမ်းရည်များ — Full-Stack အတွေ့အကြုံက ဘယ်လို အသုံးဝင်မလဲ"
        subtitle="သင်ဟာ အစကနေ ပြန်မစရပါဘူး။ Laravel/PHP, SQL, Linux, Docker နဲ့ Git အတွေ့အကြုံက Cloud Data Engineering မှာ တိုက်ရိုက် ကူးပြောင်းသုံးနိုင်ပါတယ်။"
        tone="emerald"
      >
        <div className="grid gap-3 md:grid-cols-2">
          {transferableSkills.map((skill) => (
            <div
              key={skill.from}
              className="rounded-xl border border-line bg-elevated/40 p-4 transition hover:border-emerald-400/40"
            >
              <div className="flex flex-wrap items-center gap-2 text-[13px] font-bold">
                <span className="rounded-lg border border-line bg-panel px-2.5 py-1 text-body">{skill.from}</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-emerald-500" aria-hidden />
                <span className="rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-emerald-700 dark:text-emerald-300">
                  {skill.to}
                </span>
              </div>
              <p className="mt-2.5 text-[13px] leading-relaxed text-muted">{skill.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-5 rounded-xl border border-violet-500/25 bg-violet-500/[0.05] p-4 sm:p-5">
          <h3 className="flex items-center gap-2 text-sm font-bold text-body">
            <Sparkles className="h-4 w-4 text-violet-500" aria-hidden />
            Cloud Data Engineer ဖြစ်ရန် အသစ်လေ့လာရမည့် စွမ်းရည် ၉ ချက်
          </h3>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {newSkillsForCloudData.map((skill, index) => (
              <li
                key={skill}
                className="flex items-start gap-2.5 rounded-lg border border-line bg-panel px-3 py-2.5 text-[13px] leading-relaxed text-body/90"
              >
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border border-violet-500/25 bg-violet-500/10 text-[10px] font-bold text-violet-600 dark:text-violet-300">
                  {index + 1}
                </span>
                <span>{skill}</span>
              </li>
            ))}
          </ul>
        </div>
      </SectionCard>

      {/* Radar comparison */}
      <SectionCard
        icon={BarChart3}
        title="Career နှိုင်းယှဉ်ချက် — အားသာချက် မြေပုံ"
        subtitle="Career တစ်ခုချင်းစီရဲ့ အဓိကအားသာချက်ကို အတိုင်းအတာ ၅ ခုနဲ့ နှိုင်းယှဉ်ထားသည်။ အောက်က Career ကတ်များမှ Career ၃ ခုအထိ ရွေးပြီး နှိုင်းယှဉ်နိုင်သည်။"
        tone="violet"
      >
        <div className="grid gap-5 lg:grid-cols-[1fr_minmax(0,380px)] lg:items-start">
          <div className="min-w-0">
            <div className="relative h-[320px] w-full sm:h-[380px]">
              {selected.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center rounded-xl border border-dashed border-line bg-elevated/30 p-6 text-center">
                  <Compass className="h-8 w-8 text-muted" aria-hidden />
                  <p className="mt-3 text-sm font-bold text-body">နှိုင်းယှဉ်ရန် Career ရွေးထားခြင်း မရှိပါ</p>
                  <p className="mm mt-1 text-xs text-muted">အောက်က Career ကတ်များမှ Career ၁–၃ ခုကို ရွေးပါ။</p>
                </div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={radarData} outerRadius="70%">
                    <PolarGrid stroke={radarGrid} />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: radarTick, fontSize: 11 }} />
                    <PolarRadiusAxis
                      angle={90}
                      domain={[0, 10]}
                      tickCount={6}
                      tick={{ fill: radarTick, fontSize: 9 }}
                      axisLine={false}
                    />
                    {selectedCareers.map((career) => (
                      <Radar
                        key={career.id}
                        name={career.title}
                        dataKey={career.id}
                        stroke={paletteById[career.id]}
                        fill={paletteById[career.id]}
                        fillOpacity={0.16}
                        strokeWidth={2}
                      />
                    ))}
                    <Tooltip content={<RadarTooltip />} />
                    <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
                  </RadarChart>
                </ResponsiveContainer>
              )}
            </div>
            <p className="mt-2 text-[11px] leading-relaxed text-muted">
              * ရမှတ်များသည် ၁–၁၀ စကေးဖြင့် Career တစ်ခုချင်းစီ၏ ပုံမှန် အဓိကအာရုံစိုက်ရာကို နှိုင်းယှဉ်ပြထားခြင်းဖြစ်ပြီး သိပ္ပံနည်းကျ တိုင်းတာမှု မဟုတ်ပါ။
            </p>
          </div>

          <div className="min-w-0 rounded-xl border border-line bg-elevated/40 p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted">
                နှိုင်းယှဉ်ရန် ရွေးထားသည် ({selected.length}/3)
              </p>
              {selected.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setSelected([]);
                    setCompareNote(null);
                  }}
                  className="text-[11px] font-semibold text-muted transition hover:text-rose-500"
                >
                  အားလုံးဖယ်ရန်
                </button>
              )}
            </div>

            <div className="mt-3 space-y-2">
              {selectedCareers.map((career) => (
                <div
                  key={career.id}
                  className="flex items-center gap-2.5 rounded-lg border border-line bg-panel px-3 py-2"
                >
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: paletteById[career.id] }}
                    aria-hidden
                  />
                  <span className="min-w-0 flex-1 truncate text-[13px] font-semibold text-body">
                    {career.title}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleCareer(career.id)}
                    aria-label={`${career.title} ကို နှိုင်းယှဉ်မှုမှ ဖယ်ရှားရန်`}
                    className="rounded-md p-1 text-muted transition hover:bg-elevated hover:text-rose-500"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden />
                  </button>
                </div>
              ))}
              {selected.length === 0 && (
                <p className="mm rounded-lg border border-dashed border-line px-3 py-4 text-center text-xs text-muted">
                  အောက်က Career ကတ်တစ်ခုခုရဲ့ “နှိုင်းယှဉ်ရန်” ခလုတ်ကို နှိပ်ပါ။
                </p>
              )}
            </div>

            <p className="mm mt-3 border-t border-line pt-3 text-xs leading-relaxed text-muted">
              <span className="font-semibold text-body">အကြံပြုချက် — </span>
              Full-Stack, Cloud Data Engineer နှင့် Data Engineer ကို နှိုင်းယှဉ်ကြည့်ပါ။ သင့်ရဲ့ လက်ရှိစွမ်းရည်နဲ့
              အနီးစပ်ဆုံးဖြစ်ပြီး ရည်မှန်းချက်နဲ့လည်း ကိုက်ညီတဲ့ လမ်းကြောင်းကို တွေ့နိုင်ပါတယ်။
            </p>
          </div>
        </div>
      </SectionCard>

      {/* Career cards */}
      <section aria-label="Career ကတ်များ" className="space-y-4">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="label-eyebrow">ALL CAREERS</p>
            <h2 className="mt-1 text-lg font-extrabold tracking-tight text-body sm:text-xl">
              Career ၁၀ ခု — အသေးစိတ် နှိုင်းယှဉ်ချက်
            </h2>
          </div>
          <p className="mm text-xs text-muted">
            ကတ်တစ်ခုချင်းစီရဲ့ “အသေးစိတ် ကြည့်ရန်” ကို နှိပ်ပြီး တာဝန်များ၊ နည်းပညာများနှင့် ကူးပြောင်းလမ်းကြောင်းများကို လေ့လာပါ။
          </p>
        </div>

        <div className="space-y-4">
          {careers.map((career) => {
            const active = selected.includes(career.id);
            const atLimit = !active && selected.length >= 3;
            const paletteIndex = selected.indexOf(career.id);
            return (
              <div key={career.id} className="space-y-0">
                <div className="mb-2 flex flex-wrap items-center gap-2 px-1">
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleCareer(career.id)}
                    title={atLimit ? 'အများဆုံး ၃ ခုသာ ရွေးနိုင်သည် — အသစ်ရွေးရန် တစ်ခုကို ဖယ်ပါ' : undefined}
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition',
                      active
                        ? 'border-brand-500/40 bg-brand-500/15 text-brand-600 dark:text-brand-200'
                        : atLimit
                          ? 'border-dashed border-line bg-panel text-muted opacity-60 hover:opacity-90'
                          : 'border-line bg-panel text-muted hover:border-brand-400/50 hover:text-body',
                    )}
                  >
                    {active ? (
                      <>
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: COMPARE_COLORS[paletteIndex % COMPARE_COLORS.length] }}
                          aria-hidden
                        />
                        နှိုင်းယှဉ်မှုတွင် ပါဝင်သည်
                      </>
                    ) : (
                      <>
                        <Plus className="h-3 w-3" aria-hidden />
                        နှိုင်းယှဉ်ရန် ရွေးချယ်ရန်
                      </>
                    )}
                  </button>
                </div>
                <CareerCard career={career} />
              </div>
            );
          })}
        </div>
      </section>

      <div className="card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <p className="label-eyebrow">NEXT STEP</p>
          <h2 className="mt-1.5 text-base font-bold leading-relaxed text-body">
            Cloud Data Engineer ဖြစ်ဖို့ ဆုံးဖြတ်ပြီးပြီလား? — နောက်အဆင့်ကို စတင်ပါ
          </h2>
          <p className="mm mt-1.5 max-w-2xl text-sm leading-relaxed text-muted">
            သင့်အတွက် အသင့်တော်ဆုံးလမ်းကြောင်းကို ရွေးချယ်ပြီးရင် ၃ နှစ်တာ အစီအစဉ်နဲ့ လိုအပ်သော Certification များကို ကြည့်ရှုပါ။
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <Link to="/timeline" className="btn-secondary px-4 py-2.5">
            <CheckCircle2 className="h-4 w-4" aria-hidden />
            ၃ နှစ်တာ အစီအစဉ်
          </Link>
          <Link to="/certifications" className="btn-primary px-4 py-2.5">
            <BadgeCheck className="h-4 w-4" aria-hidden />
            Certification လမ်းကြောင်း
          </Link>
        </div>
      </div>

      {/* Comparison limit hint (toast) */}
      {compareNote && (
        <div
          key={compareNote.id}
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 z-[60] flex w-[min(92vw,30rem)] -translate-x-1/2 animate-fade-up items-start gap-3 rounded-xl border border-amber-500/40 bg-panel p-3.5 shadow-2xl"
        >
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-300">
            <AlertTriangle className="h-4 w-4" aria-hidden />
          </span>
          <p className="mm min-w-0 flex-1 pt-0.5 text-[13px] font-semibold leading-[1.8] text-body">
            {compareNote.text}
          </p>
          <button
            type="button"
            onClick={() => setCompareNote(null)}
            aria-label="သတိပေးချက် ပိတ်ရန်"
            className="rounded-lg p-1.5 text-muted transition hover:bg-elevated hover:text-body"
          >
            <X className="h-4 w-4" aria-hidden />
          </button>
        </div>
      )}
    </div>
  );
}
