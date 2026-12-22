import {
  BadgeCheck,
  BookOpen,
  Code2,
  ExternalLink,
  FileText,
  GraduationCap,
  Info,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import type { Resource, ResourceCost, ResourceType } from '@/types/content';
import { cn } from '@/utils/cn';
import { Badge, RichText, type Tone } from '@/components/ui';

const COST_META: Record<ResourceCost, { tone: Tone; label: string }> = {
  Free: { tone: 'emerald', label: 'Free' },
  'Free Trial': { tone: 'amber', label: 'Free Trial' },
  Paid: { tone: 'rose', label: 'Paid' },
};

const TYPE_ICONS: Record<ResourceType, LucideIcon> = {
  Documentation: FileText,
  Course: GraduationCap,
  Workshop: Wrench,
  Practice: Code2,
  Book: BookOpen,
  Video: BookOpen,
  GitHub: Code2,
  Certification: BadgeCheck,
};

function ResourceTypeIcon({ type }: { type: ResourceType }) {
  const Icon = TYPE_ICONS[type] ?? FileText;
  return <Icon className="h-4 w-4" aria-hidden />;
}

export function ResourceCard({ resource, className }: { resource: Resource; className?: string }) {
  const cost = COST_META[resource.cost] ?? COST_META.Free;
  return (
    <article className={cn('card card-hover flex h-full flex-col p-4 sm:p-5', className)}>
      <div className="flex flex-wrap items-center gap-1.5">
        <Badge tone={cost.tone}>{cost.label}</Badge>
        <Badge tone="slate">{resource.type}</Badge>
        <Badge tone="slate">{resource.level}</Badge>
      </div>

      <div className="mt-3 flex items-start gap-2.5">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-brand-500/20 bg-brand-500/10 text-brand-500 dark:text-brand-300">
          <ResourceTypeIcon type={resource.type} />
        </span>
        <div className="min-w-0">
          <h3 className="text-[15px] font-bold leading-snug text-body">
            <RichText text={resource.name} />
          </h3>
          <p className="mt-0.5 text-xs text-muted">{resource.provider}</p>
        </div>
      </div>

      <p className="mm mt-2.5 text-sm leading-relaxed text-muted">
        <RichText text={resource.description} />
      </p>

      {resource.learn.length > 0 && (
        <ul className="mt-3 space-y-1.5">
          {resource.learn.map((item, index) => (
            <li key={index} className="flex gap-2 text-xs leading-relaxed text-muted">
              <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-brand-400" aria-hidden />
              <span>
                <RichText text={item} />
              </span>
            </li>
          ))}
        </ul>
      )}

      {resource.note && (
        <div className="mt-3 flex gap-2 rounded-lg border border-amber-500/20 bg-amber-500/5 p-2.5 text-xs leading-relaxed text-amber-800 dark:text-amber-200/90">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
          <span className="mm">
            <RichText text={resource.note} />
          </span>
        </div>
      )}

      <div className="mt-auto pt-4">
        <a
          href={resource.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-line bg-elevated px-3 py-2 text-xs font-semibold text-body transition hover:border-brand-400/60 hover:text-brand-400"
        >
          အရင်းအမြစ်ဖွင့်ရန်
          <ExternalLink className="h-3.5 w-3.5" aria-hidden />
        </a>
      </div>
    </article>
  );
}

/** Compact resource row used inside lessons and phases. */
export function ResourceCompactCard({ resource }: { resource: Resource }) {
  const cost = COST_META[resource.cost] ?? COST_META.Free;
  return (
    <a
      href={resource.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-start gap-3 rounded-xl border border-line bg-elevated/50 p-3.5 transition hover:border-brand-400/50 hover:bg-elevated"
    >
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-brand-500/20 bg-brand-500/10 text-brand-500 dark:text-brand-300">
        <ResourceTypeIcon type={resource.type} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-1.5">
          <span className="text-sm font-semibold leading-snug text-body group-hover:text-brand-400">
            <RichText text={resource.name} />
          </span>
          <Badge tone={cost.tone} className="px-2 py-0 text-[10px]">
            {cost.label}
          </Badge>
        </span>
        <span className="mt-0.5 block text-xs text-muted">
          {resource.provider} · {resource.type} · {resource.level}
        </span>
        <span className="mm mt-1 block text-xs leading-relaxed text-muted line-clamp-2">
          <RichText text={resource.description} />
        </span>
      </span>
      <ExternalLink
        className="mt-1 h-4 w-4 shrink-0 text-muted transition group-hover:text-brand-400"
        aria-hidden
      />
    </a>
  );
}
