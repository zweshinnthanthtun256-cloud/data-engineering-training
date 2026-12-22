import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Circle,
  CircleDot,
  Copy,
  Search,
  X,
  type LucideIcon,
} from 'lucide-react';
import type { CertStatus } from '@/store/useProgressStore';
import type { LessonStatus, Level, Priority } from '@/types/content';
import { cn } from '@/utils/cn';

/* ────────────────────────────── Tones & badges ────────────────────────────── */

export type Tone = 'brand' | 'emerald' | 'amber' | 'rose' | 'violet' | 'slate' | 'sky';

const badgeTones: Record<Tone, string> = {
  brand: 'border-brand-500/25 bg-brand-500/10 text-sky-700 dark:text-brand-300',
  emerald: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  amber: 'border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-300',
  rose: 'border-rose-500/25 bg-rose-500/10 text-rose-700 dark:text-rose-300',
  violet: 'border-violet-500/25 bg-violet-500/10 text-violet-700 dark:text-violet-300',
  slate: 'border-line bg-elevated text-muted',
  sky: 'border-sky-500/25 bg-sky-500/10 text-sky-700 dark:text-sky-300',
};

export const iconTones: Record<Tone, string> = {
  brand: 'border-brand-500/25 bg-brand-500/10 text-brand-500 dark:text-brand-300',
  emerald: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300',
  amber: 'border-amber-500/25 bg-amber-500/10 text-amber-600 dark:text-amber-300',
  rose: 'border-rose-500/25 bg-rose-500/10 text-rose-600 dark:text-rose-300',
  violet: 'border-violet-500/25 bg-violet-500/10 text-violet-600 dark:text-violet-300',
  slate: 'border-line bg-elevated text-muted',
  sky: 'border-sky-500/25 bg-sky-500/10 text-sky-600 dark:text-sky-300',
};

const barTones: Record<Tone, string> = {
  brand: 'bg-brand-500',
  emerald: 'bg-emerald-500',
  amber: 'bg-amber-500',
  rose: 'bg-rose-500',
  violet: 'bg-violet-500',
  slate: 'bg-slate-400',
  sky: 'bg-sky-500',
};

export const ringHex: Record<Tone, string> = {
  brand: '#08a4e8',
  emerald: '#10b981',
  amber: '#f59e0b',
  rose: '#f43f5e',
  violet: '#8b5cf6',
  slate: '#94a3b8',
  sky: '#0ea5e9',
};

export function Badge({
  children,
  tone = 'slate',
  icon: Icon,
  className,
  title,
}: {
  children: ReactNode;
  tone?: Tone;
  icon?: LucideIcon;
  className?: string;
  title?: string;
}) {
  return (
    <span
      title={title}
      className={cn(
        'inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-semibold leading-[1.65]',
        badgeTones[tone],
        className,
      )}
    >
      {Icon && <Icon className="h-3 w-3 shrink-0" aria-hidden />}
      {children}
    </span>
  );
}

const levelTones: Record<string, Tone> = {
  Beginner: 'emerald',
  Intermediate: 'sky',
  Advanced: 'violet',
  Professional: 'rose',
  Foundational: 'slate',
  Associate: 'brand',
  'All Levels': 'slate',
};

export function LevelBadge({ level, className }: { level: Level | string; className?: string }) {
  return (
    <Badge tone={levelTones[level] ?? 'slate'} className={className}>
      {level}
    </Badge>
  );
}

const priorityTones: Record<Priority, Tone> = {
  'Must Learn': 'rose',
  Important: 'amber',
  Optional: 'slate',
  'Advanced Specialization': 'violet',
};

export function PriorityBadge({ priority, className }: { priority: Priority; className?: string }) {
  return (
    <Badge tone={priorityTones[priority] ?? 'slate'} className={className}>
      {priority}
    </Badge>
  );
}

/* ─────────────────────────────── Rich text ─────────────────────────────── */

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return parts.map((part, index) => {
    const key = `${keyPrefix}-${index}`;
    if (part.length > 2 && part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={key}
          className="mx-0.5 rounded-md border border-brand-500/20 bg-brand-500/10 px-1.5 py-0.5 font-mono text-[0.84em] font-medium text-sky-800 dark:text-brand-200"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.length > 4 && part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={key} className="font-semibold text-body">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

/** Renders inline `code` and **bold** markers used throughout the lesson content. */
export function RichText({ text, className }: { text: string; className?: string }) {
  return <span className={className}>{renderInline(text, 'rt')}</span>;
}

/* ─────────────────────────────── Layout blocks ─────────────────────────────── */

export function BackLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link
      to={to}
      className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition hover:text-brand-400"
    >
      <ArrowLeft className="h-4 w-4" aria-hidden />
      {children}
    </Link>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="relative overflow-hidden rounded-2xl border border-line bg-panel p-5 shadow-card sm:p-7 lg:p-8">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-brand-500/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 left-1/3 h-48 w-48 rounded-full bg-violet-500/10 blur-3xl"
      />
      <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0 max-w-3xl">
          {eyebrow && <p className="label-eyebrow">{eyebrow}</p>}
          <h1 className="mt-2 text-2xl font-extrabold leading-[1.45] tracking-tight text-body sm:text-3xl lg:text-[2.05rem]">
            <RichText text={title} />
          </h1>
          {description && (
            <p className="mm mt-3 max-w-2xl text-sm leading-[1.85] text-muted sm:text-[15px]">
              <RichText text={description} />
            </p>
          )}
          {children}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2 lg:justify-end">{actions}</div>}
      </div>
    </header>
  );
}

export function SectionCard({
  id,
  icon: Icon,
  title,
  subtitle,
  actions,
  children,
  className,
  tone = 'brand',
}: {
  id?: string;
  icon?: LucideIcon;
  title?: string;
  subtitle?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
  tone?: Tone;
}) {
  return (
    <section
      id={id}
      className={cn('scroll-mt-24 rounded-xl border border-line bg-panel p-5 shadow-card sm:p-6', className)}
    >
      {(title || actions) && (
        <header className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-3">
            {Icon && (
              <span className={cn('grid h-9 w-9 shrink-0 place-items-center rounded-lg border', iconTones[tone])}>
                <Icon className="h-[18px] w-[18px]" aria-hidden />
              </span>
            )}
            <div className="min-w-0">
              {title && (
                <h2 className="text-base font-bold leading-snug tracking-tight text-body sm:text-lg">
                  <RichText text={title} />
                </h2>
              )}
              {subtitle && (
                <p className="mm mt-1 text-sm leading-relaxed text-muted">
                  <RichText text={subtitle} />
                </p>
              )}
            </div>
          </div>
          {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
        </header>
      )}
      {children}
    </section>
  );
}

/* ─────────────────────────────── Progress ─────────────────────────────── */

function clamp(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(100, Math.max(0, Math.round(value)));
}

export function ProgressBar({
  value,
  tone = 'brand',
  className,
  size = 'md',
  ariaLabel,
}: {
  value: number;
  tone?: Tone;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  ariaLabel?: string;
}) {
  const safe = clamp(value);
  const heights = { sm: 'h-1.5', md: 'h-2', lg: 'h-2.5' };
  return (
    <div
      role="progressbar"
      aria-label={ariaLabel ?? 'တိုးတက်မှု'}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={safe}
      className={cn('w-full overflow-hidden rounded-full bg-elevated ring-1 ring-inset ring-line/70', heights[size], className)}
    >
      <div
        className={cn('h-full rounded-full transition-[width] duration-500 ease-out', barTones[tone])}
        style={{ width: `${safe}%` }}
      />
    </div>
  );
}

export function ProgressRing({
  value,
  size = 120,
  stroke = 10,
  tone = 'brand',
  children,
  className,
  ariaLabel,
}: {
  value: number;
  size?: number;
  stroke?: number;
  tone?: Tone;
  children?: ReactNode;
  className?: string;
  ariaLabel?: string;
}) {
  const safe = clamp(value);
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (safe / 100) * circumference;
  return (
    <div
      role="progressbar"
      aria-label={ariaLabel ?? 'တိုးတက်မှု'}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={safe}
      className={cn('relative inline-grid shrink-0 place-items-center', className)}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" aria-hidden>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={stroke}
          className="stroke-line"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          stroke={ringHex[tone]}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 700ms cubic-bezier(0.22, 1, 0.36, 1)' }}
        />
      </svg>
      {children && <div className="absolute inset-0 grid place-items-center text-center leading-none">{children}</div>}
    </div>
  );
}

export function StatCard({
  label,
  value,
  hint,
  icon: Icon,
  tone = 'brand',
}: {
  label: string;
  value: ReactNode;
  hint?: ReactNode;
  icon: LucideIcon;
  tone?: Tone;
}) {
  return (
    <div className="card flex items-start justify-between gap-3 p-4 sm:p-5">
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">{label}</p>
        <p className="mt-1.5 text-2xl font-extrabold tracking-tight text-body sm:text-[1.7rem]">{value}</p>
        {hint && <p className="mt-1.5 text-xs leading-relaxed text-muted">{hint}</p>}
      </div>
      <span className={cn('grid h-10 w-10 shrink-0 place-items-center rounded-xl border', iconTones[tone])}>
        <Icon className="h-5 w-5" aria-hidden />
      </span>
    </div>
  );
}

/* ─────────────────────────────── Form controls ─────────────────────────────── */

export function SearchField({
  value,
  onChange,
  placeholder = 'ရှာဖွေရန်...',
  ariaLabel,
  className,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  ariaLabel: string;
  className?: string;
}) {
  return (
    <div className={cn('relative', className)}>
      <Search
        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
        aria-hidden
      />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className="w-full rounded-xl border border-line bg-panel py-2.5 pl-9 pr-9 text-sm text-body shadow-sm outline-none transition placeholder:text-muted/70 focus:border-brand-500/60 focus:ring-2 focus:ring-brand-500/20 [&::-webkit-search-cancel-button]:appearance-none"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="ရှာဖွေမှု ရှင်းလင်းရန်"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted transition hover:bg-elevated hover:text-body"
        >
          <X className="h-3.5 w-3.5" aria-hidden />
        </button>
      )}
    </div>
  );
}

export interface FilterOption<T extends string> {
  value: T;
  label: string;
  count?: number;
}

export function FilterPills<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  className,
}: {
  options: FilterOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  className?: string;
}) {
  return (
    <div role="group" aria-label={ariaLabel} className={cn('flex flex-wrap items-center gap-1.5', className)}>
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition',
              active
                ? 'border-brand-500/40 bg-brand-500/15 text-sky-700 shadow-sm dark:text-brand-200'
                : 'border-line bg-panel text-muted hover:border-brand-500/30 hover:text-body',
            )}
          >
            {option.label}
            {typeof option.count === 'number' && (
              <span
                className={cn(
                  'rounded-full px-1.5 py-px text-[10px] font-bold tabular-nums',
                  active ? 'bg-brand-500/20 text-sky-700 dark:text-brand-100' : 'bg-elevated text-muted',
                )}
              >
                {option.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

/* ─────────────────────────────── Status controls ─────────────────────────────── */

export interface StatusOption<T extends string> {
  value: T;
  label: string;
  icon: LucideIcon;
  activeClass: string;
}

const ACTIVE_NEUTRAL = 'bg-slate-500/15 text-slate-700 ring-1 ring-slate-500/25 dark:text-slate-100';
const ACTIVE_PROGRESS = 'bg-amber-500/15 text-amber-700 ring-1 ring-amber-500/30 dark:text-amber-300';
const ACTIVE_DONE = 'bg-emerald-500/15 text-emerald-700 ring-1 ring-emerald-500/30 dark:text-emerald-300';

export const LESSON_STATUS_OPTIONS: StatusOption<LessonStatus>[] = [
  { value: 'not-started', label: 'မစသေးပါ', icon: Circle, activeClass: ACTIVE_NEUTRAL },
  { value: 'in-progress', label: 'သင်နေဆဲ', icon: CircleDot, activeClass: ACTIVE_PROGRESS },
  { value: 'completed', label: 'ပြီးစီးပြီ', icon: CheckCircle2, activeClass: ACTIVE_DONE },
];

export const PROJECT_STATUS_OPTIONS: StatusOption<LessonStatus>[] = [
  { value: 'not-started', label: 'မစသေးပါ', icon: Circle, activeClass: ACTIVE_NEUTRAL },
  { value: 'in-progress', label: 'လုပ်နေဆဲ', icon: CircleDot, activeClass: ACTIVE_PROGRESS },
  { value: 'completed', label: 'ပြီးစီးပြီ', icon: CheckCircle2, activeClass: ACTIVE_DONE },
];

export const CERT_STATUS_OPTIONS: StatusOption<CertStatus>[] = [
  { value: 'not-started', label: 'မစသေးပါ', icon: Circle, activeClass: ACTIVE_NEUTRAL },
  { value: 'studying', label: 'လေ့လာနေဆဲ', icon: CircleDot, activeClass: ACTIVE_PROGRESS },
  { value: 'passed', label: 'အောင်မြင်ပြီး', icon: CheckCircle2, activeClass: ACTIVE_DONE },
];

export function StatusToggle<T extends string>({
  value,
  onChange,
  options,
  ariaLabel,
  size = 'md',
  iconOnly = false,
  className,
}: {
  value: T;
  onChange: (value: T) => void;
  options: StatusOption<T>[];
  ariaLabel: string;
  size?: 'sm' | 'md';
  iconOnly?: boolean;
  className?: string;
}) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={cn('inline-flex w-full items-center gap-1 rounded-xl border border-line bg-elevated/80 p-1', className)}
    >
      {options.map((option) => {
        const active = option.value === value;
        const Icon = option.icon;
        return (
          <button
            key={option.value}
            type="button"
            title={option.label}
            aria-pressed={active}
            aria-label={iconOnly ? option.label : undefined}
            onClick={() => onChange(option.value)}
            className={cn(
              'inline-flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-lg font-semibold transition',
              size === 'sm' ? 'px-2 py-1 text-[11px]' : 'px-2.5 py-1.5 text-xs',
              active ? cn(option.activeClass, 'shadow-sm') : 'text-muted hover:bg-panel hover:text-body',
            )}
          >
            <Icon className={cn('shrink-0', size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4')} aria-hidden />
            <span className={iconOnly ? 'sr-only' : 'truncate'}>{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}

const STATUS_META: Record<string, { label: string; tone: Tone; icon: LucideIcon }> = {
  'not-started': { label: 'မစသေးပါ', tone: 'slate', icon: Circle },
  'in-progress': { label: 'သင်နေဆဲ', tone: 'amber', icon: CircleDot },
  completed: { label: 'ပြီးစီးပြီ', tone: 'emerald', icon: CheckCircle2 },
  studying: { label: 'လေလ့လာနေဆဲ', tone: 'amber', icon: CircleDot },
  passed: { label: 'အောင်မြင်ပြီး', tone: 'emerald', icon: CheckCircle2 },
};

export function StatusBadge({
  status,
  kind = 'lesson',
  className,
}: {
  status: LessonStatus | CertStatus;
  kind?: 'lesson' | 'project' | 'cert';
  className?: string;
}) {
  const meta = STATUS_META[status] ?? STATUS_META['not-started'];
  let label = meta.label;
  if (kind === 'project' && status === 'in-progress') label = 'လုပ်နေဆဲ';
  if (kind === 'cert' && status === 'studying') label = 'လေ့လာနေဆဲ';
  return (
    <Badge tone={meta.tone} icon={meta.icon} className={className}>
      {label}
    </Badge>
  );
}

/* ─────────────────────────────── Misc ─────────────────────────────── */

export function CopyButton({
  text,
  label = 'ကူးယူရန်',
  copiedLabel = 'ကူးယူပြီး',
  className,
}: {
  text: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current);
    },
    [],
  );

  const handleCopy = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      try {
        ok = document.execCommand('copy');
      } catch {
        ok = false;
      }
      area.remove();
    }
    if (!ok) return;
    setCopied(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-lg border border-line bg-panel px-3 py-2 text-xs font-semibold text-muted transition hover:border-brand-400/60 hover:text-body',
        copied && 'border-emerald-500/40 text-emerald-700 dark:text-emerald-300',
        className,
      )}
    >
      {copied ? <Check className="h-3.5 w-3.5" aria-hidden /> : <Copy className="h-3.5 w-3.5" aria-hidden />}
      {copied ? copiedLabel : label}
    </button>
  );
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}: {
  icon: LucideIcon;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-2xl border border-dashed border-line bg-panel/70 px-6 py-12 text-center',
        className,
      )}
    >
      <span className="grid h-12 w-12 place-items-center rounded-xl border border-brand-500/20 bg-brand-500/10 text-brand-400">
        <Icon className="h-6 w-6" aria-hidden />
      </span>
      <h3 className="mt-4 text-base font-bold leading-relaxed text-body">{title}</h3>
      {description && <p className="mm mt-1.5 max-w-md text-sm leading-relaxed text-muted">{description}</p>}
      {action && <div className="mt-5 flex flex-wrap items-center justify-center gap-2">{action}</div>}
    </div>
  );
}
