import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Circle,
  Download,
  FileJson,
  Flame,
  FolderKanban,
  ListChecks,
  RotateCcw,
  ShieldCheck,
  Target,
  Trash2,
  TrendingUp,
  Upload,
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
import type { CertStatus, ProgressState } from '@/store/useProgressStore';
import { useProgressStore } from '@/store/useProgressStore';
import { computeProgressStats } from '@/utils/progress';
import { computeStreak, lastNDates } from '@/utils/streak';
import { formatDate, percent, todayKey } from '@/utils/format';
import { lessons } from '@/data/lessons';
import { phases } from '@/data/phases';
import { projects as allProjects } from '@/data/projects';
import { certifications } from '@/data/certifications';
import { checklist, checklistByCategory } from '@/data/checklist';
import { cn } from '@/utils/cn';
import {
  Badge,
  PageHeader,
  ProgressBar,
  ProgressRing,
  RichText,
  SectionCard,
  StatCard,
  StatusBadge,
  type Tone,
} from '@/components/ui';

const CHECKLIST_CATEGORIES = ['Foundation', 'Portfolio', 'Production', 'Career'] as const;
type ChecklistCategory = (typeof CHECKLIST_CATEGORIES)[number];

const CHECKLIST_META: Record<ChecklistCategory, { title: string; description: string; tone: Tone }> = {
  Foundation: {
    title: 'Foundation — အခြေခံ စွမ်းရည်',
    description: 'SQL, Python, Linux, Data Modeling နှင့် AWS လုံခြုံရေး အခြေခံများ။',
    tone: 'brand',
  },
  Portfolio: {
    title: 'Portfolio — သက်သေပြရမည့် လက်ရာများ',
    description: 'အလုပ်ရှင်ကို ပြသနိုင်မည့် Project များ၊ GitHub နှင့် Resume။',
    tone: 'violet',
  },
  Production: {
    title: 'Production — ထုတ်လုပ်ရေး စွမ်းရည်',
    description: 'Idempotency, Orchestration, Data Quality, Observability, IaC နှင့် ကုန်ကျစရိတ် ထိန်းချုပ်မှု။',
    tone: 'emerald',
  },
  Career: {
    title: 'Career — အလုပ်အကိုင် အဆင်သင့်ဖြစ်မှု',
    description: 'Certification, အင်တာဗျူး လေ့ကျင့်မှု၊ အင်္ဂလိပ်လို ရှင်းပြနိုင်မှုနှင့် Network။',
    tone: 'amber',
  },
};

const PROJECT_LEVEL_ORDER = ['Beginner', 'Intermediate', 'Advanced', 'Professional'] as const;
const PROJECT_LEVEL_TONE: Record<string, Tone> = {
  Beginner: 'emerald',
  Intermediate: 'sky',
  Advanced: 'violet',
  Professional: 'rose',
};

function getDateLabel(key: string): string {
  const date = new Date(`${key}T00:00:00`);
  if (Number.isNaN(date.getTime())) return key;
  return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
}

/* ───────────────────────────── Import validation ───────────────────────────── */

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

const LESSON_STATUSES = new Set(['not-started', 'in-progress', 'completed']);
const CERT_STATUSES = new Set(['not-started', 'studying', 'passed']);

function sanitizeState(raw: unknown): Partial<ProgressState> {
  if (!isRecord(raw)) throw new Error('ဖိုင်ထဲတွင် မှန်ကန်သော Progress data မတွေ့ပါ။');
  const candidate = isRecord(raw.state) ? raw.state : raw;

  const clean: Partial<ProgressState> = {};

  if (candidate.theme === 'dark' || candidate.theme === 'light') clean.theme = candidate.theme;

  if (isRecord(candidate.lessonStatus)) {
    const out: Record<string, 'not-started' | 'in-progress' | 'completed'> = {};
    for (const [key, value] of Object.entries(candidate.lessonStatus)) {
      if (typeof value === 'string' && LESSON_STATUSES.has(value)) {
        out[key] = value as 'not-started' | 'in-progress' | 'completed';
      }
    }
    clean.lessonStatus = out;
  }

  if (isRecord(candidate.quizScores)) {
    const out: Record<string, { score: number; total: number; updatedAt: string }> = {};
    for (const [key, value] of Object.entries(candidate.quizScores)) {
      if (!isRecord(value)) continue;
      const score = Number(value.score);
      const total = Number(value.total);
      if (!Number.isFinite(score) || !Number.isFinite(total) || total <= 0) continue;
      out[key] = {
        score: Math.max(0, Math.min(score, total)),
        total,
        updatedAt: typeof value.updatedAt === 'string' ? value.updatedAt : new Date().toISOString(),
      };
    }
    clean.quizScores = out;
  }

  if (Array.isArray(candidate.bookmarks)) {
    clean.bookmarks = Array.from(
      new Set(candidate.bookmarks.filter((item): item is string => typeof item === 'string')),
    );
  }

  if (isRecord(candidate.notes)) {
    const out: Record<string, string> = {};
    for (const [key, value] of Object.entries(candidate.notes)) {
      if (typeof value === 'string') out[key] = value;
    }
    clean.notes = out;
  }

  if (isRecord(candidate.projectStatus)) {
    const out: Record<string, 'not-started' | 'in-progress' | 'completed'> = {};
    for (const [key, value] of Object.entries(candidate.projectStatus)) {
      if (typeof value === 'string' && LESSON_STATUSES.has(value)) {
        out[key] = value as 'not-started' | 'in-progress' | 'completed';
      }
    }
    clean.projectStatus = out;
  }

  if (isRecord(candidate.certStatus)) {
    const out: Record<string, CertStatus> = {};
    for (const [key, value] of Object.entries(candidate.certStatus)) {
      if (typeof value === 'string' && CERT_STATUSES.has(value)) out[key] = value as CertStatus;
    }
    clean.certStatus = out;
  }

  if (isRecord(candidate.checklist)) {
    const out: Record<string, boolean> = {};
    for (const [key, value] of Object.entries(candidate.checklist)) {
      if (typeof value === 'boolean') out[key] = value;
    }
    clean.checklist = out;
  }

  if (isRecord(candidate.activity)) {
    const out: Record<string, number> = {};
    for (const [key, value] of Object.entries(candidate.activity)) {
      const count = Number(value);
      if (/^\d{4}-\d{2}-\d{2}$/.test(key) && Number.isFinite(count) && count > 0) {
        out[key] = Math.floor(count);
      }
    }
    clean.activity = out;
  }

  const recognized = Object.keys(clean).length;
  if (recognized === 0) {
    throw new Error('ဖိုင်ထဲတွင် CloudPath progress data မတွေ့ပါ။ မှန်ကန်သော Export ဖိုင်ကို ရွေးပါ။');
  }
  return clean;
}

function Heatmap({ activity }: { activity: Record<string, number> }) {
  const days = useMemo(() => lastNDates(84), []);
  const counts = days.map((key) => activity[key] ?? 0);
  const max = Math.max(1, ...counts);
  return (
    <div className="overflow-x-auto pb-1">
      <div className="grid min-w-max grid-flow-col grid-rows-7 gap-1.5" role="img" aria-label="နောက်ဆုံး ၈၄ ရက် လှုပ်ရှားမှု မြေပုံ">
        {days.map((key, index) => {
          const count = counts[index];
          const intensity = count === 0 ? 0 : 0.22 + 0.78 * Math.min(1, count / max);
          return (
            <span
              key={key}
              title={`${formatDate(key)} — လုပ်ဆောင်ချက် ${count} ခု`}
              className={cn(
                'h-3.5 w-3.5 rounded-[4px] border transition',
                count === 0 ? 'border-line bg-elevated' : 'border-brand-500/40',
              )}
              style={count > 0 ? { backgroundColor: `rgba(8, 164, 232, ${intensity})` } : undefined}
            />
          );
        })}
      </div>
      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted">
        <span>နောက်ဆုံး ၈၄ ရက် · ရက်တစ်ရက်လျှင် လုပ်ဆောင်ချက် အရေအတွက်</span>
        <span className="inline-flex items-center gap-1.5">
          နည်း
          <span className="h-3 w-3 rounded-[3px] border border-line bg-elevated" aria-hidden />
          <span className="h-3 w-3 rounded-[3px] border border-brand-500/40" style={{ backgroundColor: 'rgba(8, 164, 232, 0.3)' }} aria-hidden />
          <span className="h-3 w-3 rounded-[3px] border border-brand-500/40" style={{ backgroundColor: 'rgba(8, 164, 232, 0.6)' }} aria-hidden />
          <span className="h-3 w-3 rounded-[3px] border border-brand-500/40" style={{ backgroundColor: 'rgba(8, 164, 232, 1)' }} aria-hidden />
          များ
        </span>
      </div>
    </div>
  );
}

export function ProgressPage() {
  const theme = useProgressStore((state) => state.theme);
  const lessonStatus = useProgressStore((state) => state.lessonStatus);
  const quizScores = useProgressStore((state) => state.quizScores);
  const projectStatus = useProgressStore((state) => state.projectStatus);
  const certStatus = useProgressStore((state) => state.certStatus);
  const checklistState = useProgressStore((state) => state.checklist);
  const notes = useProgressStore((state) => state.notes);
  const bookmarks = useProgressStore((state) => state.bookmarks);
  const activity = useProgressStore((state) => state.activity);
  const toggleChecklist = useProgressStore((state) => state.toggleChecklist);
  const importState = useProgressStore((state) => state.importState);
  const resetProgress = useProgressStore((state) => state.resetProgress);

  const [confirmReset, setConfirmReset] = useState(false);
  const [dataMessage, setDataMessage] = useState<{ tone: 'success' | 'error'; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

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
      lastNDates(30).map((key) => ({
        key,
        label: getDateLabel(key),
        actions: activity[key] ?? 0,
      })),
    [activity],
  );

  const quizAttempts = useMemo(() => {
    return lessons
      .filter((lesson) => quizScores[lesson.id] && quizScores[lesson.id].total > 0)
      .map((lesson) => {
        const score = quizScores[lesson.id];
        return {
          lesson,
          score,
          percent: percent(score.score, score.total),
        };
      })
      .sort((a, b) => (a.score.updatedAt < b.score.updatedAt ? 1 : -1));
  }, [quizScores]);

  const isDark = theme === 'dark';
  const chartGrid = isDark ? 'rgba(148, 163, 184, 0.12)' : 'rgba(15, 23, 42, 0.08)';
  const chartTick = isDark ? '#8fa3b8' : '#64748b';

  const exportData = () => {
    const current = useProgressStore.getState();
    const payload = {
      app: 'cloudpath',
      version: 1,
      exportedAt: new Date().toISOString(),
      state: {
        theme: current.theme,
        lessonStatus: current.lessonStatus,
        quizScores: current.quizScores,
        bookmarks: current.bookmarks,
        notes: current.notes,
        projectStatus: current.projectStatus,
        certStatus: current.certStatus,
        checklist: current.checklist,
        activity: current.activity,
      },
    };
    try {
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = `cloudpath-progress-${todayKey()}.json`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(url);
      setDataMessage({ tone: 'success', text: 'တိုးတက်မှု data ကို JSON ဖိုင်အဖြစ် သိမ်းဆည်းပြီးပါပြီ။ ဖိုင်ကို လုံခြုံသောနေရာတွင် သိမ်းထားပါ။' });
    } catch {
      setDataMessage({ tone: 'error', text: 'Export မလုပ်နိုင်ပါ။ Browser ရဲ့ Download ခွင့်ပြုချက်ကို စစ်ဆေးပါ။' });
    }
  };

  const handleImportFile = async (file: File | undefined) => {
    if (!file) return;
    try {
      const text = await file.text();
      let parsed: unknown;
      try {
        parsed = JSON.parse(text);
      } catch {
        throw new Error('ရွေးထားသော ဖိုင်သည် မှန်ကန်သော JSON ဖိုင် မဟုတ်ပါ။');
      }
      const sanitized = sanitizeState(parsed);
      importState(sanitized);
      setConfirmReset(false);
      setDataMessage({
        tone: 'success',
        text: 'Import အောင်မြင်ပါသည်။ သင့်ရဲ့ တိုးတက်မှုများကို ပြန်လည်တင်သွင်းပြီးပါပြီ။',
      });
    } catch (error) {
      setDataMessage({
        tone: 'error',
        text: error instanceof Error ? error.message : 'Import မလုပ်နိုင်ပါ။ ဖိုင်ကို စစ်ဆေးပြီး ထပ်စမ်းပါ။',
      });
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleReset = () => {
    resetProgress();
    setConfirmReset(false);
    setDataMessage({ tone: 'success', text: 'တိုးတက်မှုများအားလုံးကို ဖျက်ပြီး အစကနေ ပြန်စနိုင်ပါပြီ။ Theme ရွေးချယ်မှုကို မပြောင်းလဲထားပါ။' });
  };

  const quizTotalBest = quizAttempts.reduce((sum, item) => sum + item.score.total, 0);
  const projectLevels = PROJECT_LEVEL_ORDER.map((level) => {
    const levelProjects = allProjects.filter((project) => project.level === level);
    const completed = levelProjects.filter((project) => projectStatus[project.id] === 'completed').length;
    return { level, total: levelProjects.length, completed, percent: percent(completed, levelProjects.length) };
  });

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="PROGRESS & ANALYTICS"
        title="တိုးတက်မှု စောင့်ကြည့်ခြင်း"
        description="သင့်ရဲ့ သင်ခန်းစာ ပြီးစီးမှု၊ Quiz ရမှတ်များ၊ Project များ၊ Certification များနှင့် Career Readiness ကို တစ်နေရာတည်းမှာ ကြည့်ရှုပါ။ Data အားလုံးကို သင့် Browser ရဲ့ LocalStorage ထဲတွင်သာ သိမ်းဆည်းထားပြီး လိုအပ်ပါက Export/Import လုပ်နိုင်ပါသည်။"
        actions={
          <>
            <button type="button" onClick={exportData} className="btn-secondary px-4 py-2.5">
              <Download className="h-4 w-4" aria-hidden />
              Export JSON
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="btn-secondary px-4 py-2.5"
            >
              <Upload className="h-4 w-4" aria-hidden />
              Import JSON
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              className="sr-only"
              aria-label="Progress JSON ဖိုင် ရွေးချယ်ရန်"
              onChange={(event) => void handleImportFile(event.target.files?.[0])}
            />
          </>
        }
      />

      {dataMessage && (
        <div
          role="status"
          className={cn(
            'flex items-start justify-between gap-3 rounded-xl border p-4 text-sm leading-relaxed',
            dataMessage.tone === 'success'
              ? 'border-emerald-500/30 bg-emerald-500/[0.06] text-emerald-800 dark:text-emerald-200'
              : 'border-rose-500/30 bg-rose-500/[0.06] text-rose-800 dark:text-rose-200',
          )}
        >
          <span className="flex items-start gap-2.5">
            {dataMessage.tone === 'success' ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            ) : (
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            )}
            <span className="mm">{dataMessage.text}</span>
          </span>
          <button
            type="button"
            onClick={() => setDataMessage(null)}
            className="shrink-0 text-xs font-semibold underline underline-offset-2 opacity-80 transition hover:opacity-100"
          >
            ပိတ်ရန်
          </button>
        </div>
      )}

      {/* Stat cards */}
      <section aria-label="အဓိက စာရင်းအင်းများ" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          label="ပြီးစီးသင်ခန်းစာ"
          value={
            <span>
              {stats.completedLessons}
              <span className="text-base font-semibold text-muted">/{stats.totalLessons}</span>
            </span>
          }
          hint={`${stats.lessonPercent}% ပြီးစီး · ${stats.inProgressLessons} ခု သင်နေဆဲ · Phase ${stats.completedPhases}/${stats.totalPhases} ပြီးစီး`}
          icon={BookOpen}
          tone="brand"
        />
        <StatCard
          label="Quiz ပျမ်းမျှရမှတ်"
          value={`${stats.quizAverage}%`}
          hint={
            stats.totalQuizzesTaken > 0
              ? `Quiz ${stats.totalQuizzesTaken} ခု ဖြေဆိုပြီး · ${stats.perfectQuizzes} ခု အပြည့်မှတ် · စုစုပေါင်း မေးခွန်း ${quizTotalBest}`
              : 'Quiz မဖြေဆိုရသေးပါ — သင်ခန်းစာတစ်ခုပြီးတိုင်း Quiz ဖြေပါ'
          }
          icon={Target}
          tone="violet"
        />
        <StatCard
          label="ပြီးစီး Projects"
          value={
            <span>
              {stats.completedProjects}
              <span className="text-base font-semibold text-muted">/{stats.totalProjects}</span>
            </span>
          }
          hint={`${stats.projectPercent}% ပြီးစီး · ${stats.inProgressProjects} ခု လုပ်နေဆဲ`}
          icon={FolderKanban}
          tone="emerald"
        />
        <StatCard
          label="Certifications အောင်မြင်မှု"
          value={
            <span>
              {stats.passedCerts}
              <span className="text-base font-semibold text-muted">/{stats.totalCerts}</span>
            </span>
          }
          hint={`${stats.studyingCerts} ခု လေ့လာနေဆဲ · DEA-C01 သည် အဓိကဦးစားပေး`}
          icon={BadgeCheck}
          tone="sky"
        />
        <StatCard
          label="Career Readiness"
          value={
            <span>
              {stats.checklistDone}
              <span className="text-base font-semibold text-muted">/{stats.checklistTotal}</span>
            </span>
          }
          hint={`${stats.checklistPercent}% ပြည့်မီပြီး · အောက်က Checklist မှာ ဆက်ဖြည့်ပါ`}
          icon={ListChecks}
          tone="amber"
        />
        <StatCard
          label="ဆက်တိုက်သင်ယူမှု"
          value={`${streak.current} ရက်`}
          hint={`အရှည်ဆုံး ${streak.longest} ရက် · စုစုပေါင်း ${streak.totalActiveDays} ရက် · လုပ်ဆောင်ချက် ${stats.totalActions} ခု`}
          icon={Flame}
          tone="rose"
        />
      </section>

      {/* Overall + phases */}
      <div className="grid gap-5 xl:grid-cols-[minmax(0,340px)_minmax(0,1fr)]">
        <SectionCard icon={TrendingUp} title="စုစုပေါင်း တိုးတက်မှု" tone="brand">
          <div className="flex flex-col items-center gap-5">
            <ProgressRing
              value={stats.lessonPercent}
              size={190}
              stroke={14}
              ariaLabel="စုစုပေါင်း သင်ခန်းစာ တိုးတက်မှု"
            >
              <div className="text-center">
                <div className="text-4xl font-extrabold leading-none tracking-tight text-body">{stats.lessonPercent}%</div>
                <div className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-muted">Overall Progress</div>
              </div>
            </ProgressRing>
            <div className="grid w-full grid-cols-2 gap-2.5">
              {[
                { label: 'ပြီးစီး', value: stats.completedLessons, tone: 'text-emerald-600 dark:text-emerald-300' },
                { label: 'သင်နေဆဲ', value: stats.inProgressLessons, tone: 'text-amber-600 dark:text-amber-300' },
                { label: 'မစသေးပါ', value: stats.notStartedLessons, tone: 'text-muted' },
                { label: 'လှုပ်ရှားခဲ့သောရက်', value: stats.activeDays, tone: 'text-brand-500 dark:text-brand-300' },
              ].map((item) => (
                <div key={item.label} className="rounded-lg border border-line bg-elevated/50 px-3 py-2.5 text-center">
                  <p className={cn('text-lg font-extrabold tabular-nums', item.tone)}>{item.value}</p>
                  <p className="mt-0.5 text-[11px] text-muted">{item.label}</p>
                </div>
              ))}
            </div>
            <div className="w-full space-y-3 border-t border-line pt-4">
              {[
                { label: 'Notes ရေးထားသော သင်ခန်းစာ', value: stats.notesCount, icon: FileJson },
                { label: 'Bookmark ထားသော သင်ခန်းစာ', value: stats.bookmarksCount, icon: BookOpen },
                { label: 'ကိုယ်တိုင်စစ်ဆေးပြီး Readiness', value: `${stats.checklistDone}/${stats.checklistTotal}`, icon: ShieldCheck },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between gap-2 text-xs">
                  <span className="flex items-center gap-2 text-muted">
                    <item.icon className="h-3.5 w-3.5 text-brand-400" aria-hidden />
                    {item.label}
                  </span>
                  <span className="font-bold tabular-nums text-body">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </SectionCard>

        <SectionCard
          icon={BarChart3}
          title="Phase အလိုက် တိုးတက်မှု"
          subtitle="Phase တစ်ခုချင်းစီရဲ့ သင်ခန်းစာ ပြီးစီးမှုကို ကြည့်ရှုပြီး နောက်ထပ် အာရုံစိုက်ရမည့် Phase ကို ဆုံးဖြတ်ပါ။"
          tone="violet"
          actions={
            <Link to="/roadmap" className="inline-flex items-center gap-1 text-xs font-semibold text-brand-400 transition hover:text-brand-300">
              Roadmap
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          }
        >
          <ul className="grid gap-2.5 sm:grid-cols-2">
            {phases.map((phase) => {
              const phaseStat = stats.phaseStats[phase.id];
              const phasePercent = phaseStat?.percent ?? 0;
              const isComplete = phaseStat?.isComplete ?? false;
              const isStarted = phaseStat?.isStarted ?? false;
              return (
                <li key={phase.id}>
                  <Link
                    to={`/phases/${phase.id}`}
                    className="group block rounded-xl border border-line bg-elevated/40 p-3 transition hover:border-brand-400/50 hover:bg-elevated"
                  >
                    <div className="flex items-start gap-2.5">
                      <span
                        className={cn(
                          'grid h-7 w-7 shrink-0 place-items-center rounded-lg border text-[10px] font-extrabold tabular-nums',
                          isComplete
                            ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300'
                            : isStarted
                              ? 'border-brand-500/30 bg-brand-500/10 text-brand-500 dark:text-brand-300'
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
                          <span className="shrink-0 text-[11px] font-bold tabular-nums text-muted">{phasePercent}%</span>
                        </div>
                        <p className="mt-0.5 text-[11px] text-muted">
                          {phaseStat?.completed ?? 0}/{phaseStat?.total ?? 0} သင်ခန်းစာ
                          {phaseStat && phaseStat.quizzesTaken > 0 ? ` · Quiz ပျမ်းမျှ ${phaseStat.quizAverage}%` : ''}
                        </p>
                        <ProgressBar
                          value={phasePercent}
                          tone={isComplete ? 'emerald' : isStarted ? 'brand' : 'slate'}
                          size="sm"
                          className="mt-2"
                          ariaLabel={`${phase.titleEn} တိုးတက်မှု`}
                        />
                      </div>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </SectionCard>
      </div>

      {/* Activity chart + heatmap */}
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <SectionCard
          icon={Activity}
          title="လှုပ်ရှားမှု — နောက်ဆုံး ၃၀ ရက်"
          subtitle="သင်ခန်းစာအခြေအနေ ပြောင်းလဲမှု၊ Quiz ဖြေဆိုမှု၊ Project အခြေအနေနှင့် Checklist မှတ်သားမှုများကို နေ့အလိုက် ရေတွက်ထားသည်။"
          tone="brand"
          actions={
            <Badge tone={streak.activeToday ? 'emerald' : 'slate'} icon={Flame}>
              {streak.activeToday ? 'ယနေ့ လှုပ်ရှားမှု ရှိသည်' : 'ယနေ့ လှုပ်ရှားမှု မရှိသေးပါ'}
            </Badge>
          }
        >
          <div className="relative h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={activityData} margin={{ top: 8, right: 4, left: -18, bottom: 0 }} accessibilityLayer>
                <CartesianGrid vertical={false} stroke={chartGrid} strokeDasharray="3 3" />
                <XAxis
                  dataKey="label"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: chartTick, fontSize: 10 }}
                  interval="preserveStartEnd"
                  minTickGap={22}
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
                  labelFormatter={(label, payload) => {
                    const key = payload && payload[0] ? (payload[0].payload as { key?: string }).key : undefined;
                    return key ? formatDate(key) : String(label);
                  }}
                  formatter={(value) => [`${value} ခု`, 'လုပ်ဆောင်ချက်']}
                />
                <Bar dataKey="actions" fill="#08a4e8" radius={[5, 5, 0, 0]} maxBarSize={18} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>

        <SectionCard
          icon={Flame}
          title="လှုပ်ရှားမှု မြေပုံ (၈၄ ရက်)"
          subtitle="နေ့စဉ် လေ့လာမှု ဆက်တိုက်ဖြစ်စေဖို့ Heatmap ကို အသုံးပြုပြီး ကိုယ်တိုင်စောင့်ကြည့်ပါ။"
          tone="amber"
        >
          <Heatmap activity={activity} />
          <div className="mt-4 grid grid-cols-3 gap-2.5 border-t border-line pt-4">
            {[
              { label: 'လက်ရှိ ဆက်တိုက်', value: `${streak.current} ရက်` },
              { label: 'အရှည်ဆုံး ဆက်တိုက်', value: `${streak.longest} ရက်` },
              { label: 'နောက်ဆုံး လှုပ်ရှားချိန်', value: streak.lastActive ? formatDate(streak.lastActive) : '—' },
            ].map((item) => (
              <div key={item.label} className="rounded-lg border border-line bg-elevated/50 p-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-muted">{item.label}</p>
                <p className="mt-1 text-sm font-extrabold tabular-nums text-body">{item.value}</p>
              </div>
            ))}
          </div>
          <p className="mm mt-3 text-xs leading-relaxed text-muted">
            ဆက်တိုက်သင်ယူမှုကို ထိန်းသိမ်းရန် နေ့တိုင်း အနည်းဆုံး လုပ်ဆောင်ချက်တစ်ခု (ဥပမာ သင်ခန်းစာ status ပြောင်းခြင်း၊ Quiz ဖြေခြင်း)
            လုပ်ဆောင်ပါ။ ရက်တစ်ရက် လွတ်သွားလည်း စိတ်မပျက်ဘဲ ပြန်စပါ။
          </p>
        </SectionCard>
      </div>

      {/* Quiz results + Projects/Certs */}
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <SectionCard
          icon={Target}
          title="Quiz ရမှတ် မှတ်တမ်း"
          subtitle="သင်ခန်းစာတစ်ခုချင်းစီရဲ့ အကောင်းဆုံး Quiz ရမှတ်ကို သိမ်းဆည်းထားသည်။ ၈၀% အထက်ရရှိမှ သင်ခန်းစာကို နားလည်ပြီဟု မှတ်ယူနိုင်ပါသည်။"
          tone="violet"
          actions={
            quizAttempts.length > 0 ? (
              <Badge tone="violet" icon={Target}>
                ပျမ်းမျှ {stats.quizAverage}%
              </Badge>
            ) : undefined
          }
        >
          {quizAttempts.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-line bg-elevated/30 px-5 py-10 text-center">
              <span className="grid h-11 w-11 place-items-center rounded-xl border border-violet-500/25 bg-violet-500/10 text-violet-500">
                <Target className="h-5 w-5" aria-hidden />
              </span>
              <p className="mt-3 text-sm font-bold text-body">Quiz ရမှတ် မှတ်တမ်း မရှိသေးပါ</p>
              <p className="mm mt-1.5 max-w-md text-xs leading-relaxed text-muted">
                သင်ခန်းစာတစ်ခုကို ဖတ်ပြီးတိုင်း အောက်ဆုံးက Quiz ကို ဖြေဆိုပါ။ ရမှတ်များကို ဒီနေရာမှာ အလိုအလျောက် မှတ်တမ်းတင်ထားမည်။
              </p>
              <Link to="/roadmap" className="btn-primary mt-4 px-4 py-2.5 text-xs">
                <BookOpen className="h-4 w-4" aria-hidden />
                သင်ခန်းစာများ စတင်ရန်
              </Link>
            </div>
          ) : (
            <ul className="max-h-[430px] space-y-2 overflow-y-auto pr-1">
              {quizAttempts.map(({ lesson, score, percent: scorePercent }) => (
                <li key={lesson.id}>
                  <Link
                    to={`/lessons/${lesson.id}`}
                    className="group block rounded-xl border border-line bg-elevated/40 p-3.5 transition hover:border-violet-400/50 hover:bg-elevated"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="line-clamp-1 text-[13px] font-bold text-body transition group-hover:text-brand-400">
                          <RichText text={lesson.title} />
                        </p>
                        <p className="mt-0.5 text-[11px] text-muted">
                          {lesson.titleEn} · {formatDate(score.updatedAt)}
                        </p>
                      </div>
                      <div className="shrink-0 text-right">
                        <p
                          className={cn(
                            'text-sm font-extrabold tabular-nums',
                            scorePercent >= 80
                              ? 'text-emerald-600 dark:text-emerald-300'
                              : scorePercent >= 50
                                ? 'text-amber-600 dark:text-amber-300'
                                : 'text-rose-600 dark:text-rose-300',
                          )}
                        >
                          {score.score}/{score.total} · {scorePercent}%
                        </p>
                        <p className="text-[10px] text-muted">
                          {scorePercent >= 80 ? 'ကျွမ်းကျင်ပြီး' : scorePercent >= 50 ? 'ထပ်လေ့လာပါ' : 'ပြန်လေ့လာပါ'}
                        </p>
                      </div>
                    </div>
                    <ProgressBar
                      value={scorePercent}
                      tone={scorePercent >= 80 ? 'emerald' : scorePercent >= 50 ? 'amber' : 'rose'}
                      size="sm"
                      className="mt-2.5"
                      ariaLabel={`${lesson.titleEn} Quiz ရမှတ်`}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </SectionCard>

        <div className="min-w-0 space-y-5">
          <SectionCard
            icon={FolderKanban}
            title="Project အဆင့်အလိုက် တိုးတက်မှု"
            tone="emerald"
            actions={
              <Link to="/projects" className="inline-flex items-center gap-1 text-xs font-semibold text-brand-400 transition hover:text-brand-300">
                Projects
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            }
          >
            <div className="space-y-4">
              {projectLevels.map((item) => (
                <div key={item.level}>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="flex items-center gap-2 font-semibold text-body">
                      <Badge tone={PROJECT_LEVEL_TONE[item.level]}>{item.level}</Badge>
                    </span>
                    <span className="text-muted">
                      {item.completed}/{item.total} · <span className="font-bold tabular-nums text-body">{item.percent}%</span>
                    </span>
                  </div>
                  <ProgressBar
                    value={item.percent}
                    tone={PROJECT_LEVEL_TONE[item.level]}
                    size="sm"
                    className="mt-2"
                    ariaLabel={`${item.level} Project တိုးတက်မှု`}
                  />
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard
            icon={BadgeCheck}
            title="Certification အခြေအနေ"
            tone="sky"
            actions={
              <Link to="/certifications" className="inline-flex items-center gap-1 text-xs font-semibold text-brand-400 transition hover:text-brand-300">
                Certifications
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            }
          >
            <ul className="space-y-2">
              {certifications.map((cert) => {
                const status = certStatus[cert.id] ?? 'not-started';
                return (
                  <li key={cert.id} className="flex items-center justify-between gap-3 rounded-lg border border-line bg-elevated/40 px-3 py-2.5">
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-semibold text-body">{cert.shortName}</p>
                      <p className="text-[11px] text-muted">
                        {cert.code} ·{' '}
                        {cert.importanceForCDE === 'High' ? 'အဓိကဦးစားပေး' : cert.importanceForCDE === 'Medium' ? 'အသုံးဝင်သော' : 'ရွေးချယ်နိုင်သော'}
                      </p>
                    </div>
                    <StatusBadge status={status} kind="cert" />
                  </li>
                );
              })}
            </ul>
          </SectionCard>
        </div>
      </div>

      {/* Career readiness checklist */}
      <SectionCard
        icon={ShieldCheck}
        title="Career Readiness Checklist"
        subtitle="အလုပ်ခွင်အတွက် အဆင်သင့်ဖြစ်မှုကို ကိုယ်တိုင်အကဲဖြတ်ပါ။ ကိုယ်တိုင်လုပ်နိုင်ပြီဟု သေချာမှသာ အမှန်ခြစ်ပါ — ရိုးသားမှုက သင့်ကို ပိုကောင်းစေပါသည်။"
        tone="amber"
        actions={
          <Badge tone={stats.checklistPercent >= 80 ? 'emerald' : stats.checklistPercent >= 40 ? 'amber' : 'slate'} icon={ListChecks}>
            {stats.checklistDone}/{stats.checklistTotal} · {stats.checklistPercent}%
          </Badge>
        }
      >
        <ProgressBar
          value={stats.checklistPercent}
          tone={stats.checklistPercent >= 80 ? 'emerald' : 'amber'}
          className="mb-5"
          ariaLabel="Career readiness တိုးတက်မှု"
        />
        <div className="grid gap-5 lg:grid-cols-2">
          {CHECKLIST_CATEGORIES.map((category) => {
            const meta = CHECKLIST_META[category];
            const items = checklistByCategory[category];
            const done = items.filter((item) => checklistState[item.id]).length;
            return (
              <div key={category} className="rounded-xl border border-line bg-elevated/30 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-bold text-body">{meta.title}</h3>
                    <p className="mm mt-1 text-xs leading-relaxed text-muted">{meta.description}</p>
                  </div>
                  <Badge tone={done === items.length ? 'emerald' : meta.tone}>
                    {done}/{items.length}
                  </Badge>
                </div>
                <ProgressBar
                  value={items.length ? (done / items.length) * 100 : 0}
                  tone={done === items.length ? 'emerald' : meta.tone}
                  size="sm"
                  className="mt-3"
                  ariaLabel={`${meta.title} တိုးတက်မှု`}
                />
                <ul className="mt-3.5 space-y-2">
                  {items.map((item) => {
                    const checked = Boolean(checklistState[item.id]);
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          role="checkbox"
                          aria-checked={checked}
                          onClick={() => toggleChecklist(item.id)}
                          className={cn(
                            'flex w-full items-start gap-3 rounded-lg border p-3 text-left transition',
                            checked
                              ? 'border-emerald-500/30 bg-emerald-500/[0.06]'
                              : 'border-line bg-panel hover:border-brand-400/40 hover:bg-elevated/60',
                          )}
                        >
                          <span
                            className={cn(
                              'mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border transition',
                              checked
                                ? 'border-emerald-500 bg-emerald-500 text-white'
                                : 'border-line bg-elevated text-transparent',
                            )}
                            aria-hidden
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span
                              className={cn(
                                'block text-[13px] font-semibold leading-relaxed',
                                checked ? 'text-muted line-through decoration-emerald-500/50' : 'text-body',
                              )}
                            >
                              {item.label}
                            </span>
                            <span className="mm mt-1 block text-xs leading-[1.75] text-muted">{item.description}</span>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
        <p className="mm mt-4 flex items-start gap-2 text-xs leading-relaxed text-muted">
          <Circle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" aria-hidden />
          Checklist စုစုပေါင်း {checklist.length} ချက်ရှိသည်။ ၈၀% အထက်ပြည့်မီပြီး လက်တွေ့ Project များဖြင့် သက်သေပြနိုင်ပါက
          သင်ဟာ Cloud Data Engineer အလုပ်များအတွက် အဆင်သင့်ဖြစ်နေပါပြီ။
        </p>
      </SectionCard>

      {/* Data management */}
      <SectionCard
        icon={FileJson}
        title="Data စီမံခန့်ခွဲမှု — Export / Import / Reset"
        subtitle="သင့်ရဲ့ တိုးတက်မှုများကို JSON ဖိုင်အဖြစ် သိမ်းဆည်းထားနိုင်ပြီး အခြား Device တွင် ပြန်လည်တင်သွင်းနိုင်ပါသည်။"
        tone="slate"
      >
        <div className="grid gap-3 md:grid-cols-3">
          <div className="rounded-xl border border-line bg-elevated/40 p-4">
            <h3 className="flex items-center gap-2 text-sm font-bold text-body">
              <Download className="h-4 w-4 text-brand-400" aria-hidden />
              Export
            </h3>
            <p className="mm mt-1.5 text-xs leading-relaxed text-muted">
              သင်ခန်းစာ status, Quiz ရမှတ်, Note, Bookmark, Project, Certification, Checklist နှင့် Activity အားလုံးကို ဖိုင်တစ်ခုတည်းအဖြစ် သိမ်းဆည်းသည်။
            </p>
            <button type="button" onClick={exportData} className="btn-secondary mt-3 w-full px-3.5 py-2 text-xs">
              <Download className="h-3.5 w-3.5" aria-hidden />
              JSON ဖိုင် သိမ်းဆည်းရန်
            </button>
          </div>

          <div className="rounded-xl border border-line bg-elevated/40 p-4">
            <h3 className="flex items-center gap-2 text-sm font-bold text-body">
              <Upload className="h-4 w-4 text-emerald-500" aria-hidden />
              Import
            </h3>
            <p className="mm mt-1.5 text-xs leading-relaxed text-muted">
              CloudPath မှ Export လုပ်ထားသော JSON ဖိုင်ကို ရွေးပြီး တိုးတက်မှုများကို ပြန်လည်တင်သွင်းနိုင်သည်။ ဖိုင်၏ Data ဖွဲ့စည်းပုံကို စစ်ဆေးပြီးမှသာ ထည့်သွင်းမည်။
            </p>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="btn-secondary mt-3 w-full px-3.5 py-2 text-xs"
            >
              <Upload className="h-3.5 w-3.5" aria-hidden />
              JSON ဖိုင် ရွေးချယ်ရန်
            </button>
          </div>

          <div className="rounded-xl border border-rose-500/25 bg-rose-500/[0.04] p-4">
            <h3 className="flex items-center gap-2 text-sm font-bold text-body">
              <Trash2 className="h-4 w-4 text-rose-500" aria-hidden />
              Reset
            </h3>
            <p className="mm mt-1.5 text-xs leading-relaxed text-muted">
              တိုးတက်မှုများအားလုံးကို ဖျက်ပြီး အစကနေ ပြန်စနိုင်သည်။ ဖျက်ပြီးနောက် ပြန်လည်ရယူရန် Export ဖိုင်ဖြင့်သာ ဖြစ်နိုင်သဖြင့် ကြိုတင်သိမ်းထားပါ။
            </p>
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-rose-500/35 bg-panel px-3.5 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-500/10 dark:text-rose-300"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden />
                တိုးတက်မှု အားလုံး ဖျက်ရန်
              </button>
            ) : (
              <div className="mt-3 rounded-lg border border-rose-500/35 bg-panel p-3" role="alertdialog" aria-label="Reset အတည်ပြုရန်">
                <p className="mm text-xs font-semibold leading-relaxed text-rose-800 dark:text-rose-200">
                  သေချာပါသလား? သင်ခန်းစာ status, Quiz ရမှတ်, Note နှင့် အခြားအားလုံး ပြန်လည်ရယူ၍ မရနိုင်ပါ။
                </p>
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-rose-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-rose-500"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden />
                    ဟုတ်ကဲ့၊ ဖျက်ပါ
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="btn-secondary flex-1 px-3 py-2 text-xs"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden />
                    မလုပ်တော့ပါ
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
        <p className="mm mt-4 text-xs leading-relaxed text-muted">
          လုံခြုံရေး — Data များသည် ဤ Browser ၏ LocalStorage (<code className="rounded bg-elevated px-1.5 py-0.5 font-mono text-[11px] text-body">cloudpath-progress-v1</code>) တွင်သာ ရှိပြီး
          Server သို့ မပို့ပါ။ Browser data ကို ရှင်းလင်းပါက တိုးတက်မှုများ ပျောက်ဆုံးနိုင်သဖြင့် Export ဖိုင်ကို အခါအားလျော်စွာ သိမ်းဆည်းထားပါ။
        </p>
      </SectionCard>
    </div>
  );
}
