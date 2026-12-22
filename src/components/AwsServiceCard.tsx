import { useId, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  CircleDollarSign,
  Cloud,
  Globe2,
  KeyRound,
  MessageSquareText,
  Rocket,
  ShieldCheck,
  Terminal,
  XCircle,
} from 'lucide-react';
import type { AwsServiceDetail } from '@/types/content';
import { cn } from '@/utils/cn';
import { Badge, RichText } from '@/components/ui';
import { MermaidDiagram } from '@/components/MermaidDiagram';

function DetailBlock({
  icon: Icon,
  title,
  children,
  tone = 'brand',
}: {
  icon: typeof Cloud;
  title: string;
  children: React.ReactNode;
  tone?: 'brand' | 'emerald' | 'rose' | 'amber' | 'violet';
}) {
  const toneClass: Record<string, string> = {
    brand: 'text-brand-400',
    emerald: 'text-emerald-500',
    rose: 'text-rose-500',
    amber: 'text-amber-500',
    violet: 'text-violet-500',
  };
  return (
    <div className="rounded-xl border border-line bg-panel p-3.5 sm:p-4">
      <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-muted">
        <Icon className={cn('h-3.5 w-3.5 shrink-0', toneClass[tone])} aria-hidden />
        {title}
      </h4>
      <div className="mt-2.5 text-sm leading-relaxed text-body/90">{children}</div>
    </div>
  );
}

function BulletList({ items, tone = 'brand' }: { items: string[]; tone?: 'brand' | 'emerald' | 'rose' | 'muted' }) {
  const dot: Record<string, string> = {
    brand: 'bg-brand-400',
    emerald: 'bg-emerald-500',
    rose: 'bg-rose-500',
    muted: 'bg-slate-400',
  };
  return (
    <ul className="space-y-1.5">
      {items.map((item, index) => (
        <li key={index} className="flex gap-2 text-[13px] leading-relaxed text-muted">
          <span className={cn('mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full', dot[tone])} aria-hidden />
          <span className="mm">
            <RichText text={item} />
          </span>
        </li>
      ))}
    </ul>
  );
}

export function AwsServiceCard({
  service,
  defaultOpen = false,
}: {
  service: AwsServiceDetail;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();

  return (
    <div
      className={cn(
        'overflow-hidden rounded-xl border bg-elevated/40 transition',
        open ? 'border-brand-500/40 shadow-card' : 'border-line hover:border-brand-400/40',
      )}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-start gap-3 p-4 text-left sm:p-5"
      >
        <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-brand-500/25 bg-brand-500/10 text-brand-400">
          <Cloud className="h-5 w-5" aria-hidden />
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-1.5">
            <Badge tone={service.category === 'Core' ? 'brand' : 'violet'}>{service.category}</Badge>
            <Badge tone="slate">AWS Service</Badge>
          </span>
          <span className="mt-1.5 block text-[15px] font-bold leading-snug text-body sm:text-base">
            {service.name}
          </span>
          <span className="mm mt-1 block text-xs leading-relaxed text-muted line-clamp-2 sm:text-[13px]">
            <RichText text={service.what} />
          </span>
        </span>
        <span
          className={cn(
            'mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-line bg-panel text-muted transition',
            open && 'rotate-180 border-brand-500/40 text-brand-400',
          )}
          aria-hidden
        >
          <ChevronDown className="h-4 w-4" />
        </span>
      </button>

      {open && (
        <div id={panelId} className="animate-fade-in border-t border-line bg-panel/60 p-4 sm:p-5">
          <div className="grid gap-3.5 lg:grid-cols-2">
            <DetailBlock icon={Cloud} title="What is it? (ဘာလဲ)">
              <p className="mm">
                <RichText text={service.what} />
              </p>
            </DetailBlock>
            <DetailBlock icon={Rocket} title="Why it matters (ဘာကြောင့် အရေးကြီးလဲ)" tone="violet">
              <p className="mm">
                <RichText text={service.why} />
              </p>
            </DetailBlock>
            <DetailBlock icon={Terminal} title="How it works (ဘယ်လိုအလုပ်လုပ်လဲ)" tone="emerald">
              <p className="mm">
                <RichText text={service.how} />
              </p>
            </DetailBlock>
            <DetailBlock icon={CheckCircle2} title="Use cases (အသုံးပြုပုံများ)" tone="emerald">
              <BulletList items={service.useCases} tone="emerald" />
            </DetailBlock>
            <DetailBlock icon={CircleDollarSign} title="Pricing (ကုန်ကျစရိတ်)" tone="amber">
              <p className="mm text-[13px]">
                <RichText text={service.pricing} />
              </p>
              <div className="mt-3 flex gap-2 rounded-lg border border-amber-500/20 bg-amber-500/5 p-2.5 text-[12px] leading-relaxed text-amber-800 dark:text-amber-200/90">
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
                <span className="mm">
                  <span className="font-bold">Free Tier — </span>
                  <RichText text={service.freeTier} />
                </span>
              </div>
            </DetailBlock>
            <DetailBlock icon={ShieldCheck} title="Security (လုံခြုံရေး)" tone="rose">
              <BulletList items={service.security} tone="rose" />
            </DetailBlock>
            <DetailBlock icon={Terminal} title="Hands-on (လက်တွေ့လုပ်ဆောင်ရန်)" tone="brand">
              <p className="mm text-[13px]">
                <RichText text={service.handsOn} />
              </p>
            </DetailBlock>
            <DetailBlock icon={Rocket} title="When to use / When NOT to use" tone="violet">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <p className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden /> သင့်တော်သောအခါ
                  </p>
                  <BulletList items={service.whenToUse} tone="emerald" />
                </div>
                <div>
                  <p className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold text-rose-700 dark:text-rose-300">
                    <XCircle className="h-3.5 w-3.5" aria-hidden /> မသင့်တော်သောအခါ
                  </p>
                  <BulletList items={service.whenNotToUse} tone="rose" />
                </div>
              </div>
            </DetailBlock>
            <DetailBlock icon={MessageSquareText} title="Interview Questions" tone="brand">
              <div className="space-y-3">
                {service.interview.map((item, index) => (
                  <div key={index} className="rounded-lg border border-line bg-elevated/50 p-3">
                    <p className="text-[13px] font-semibold leading-relaxed text-body">
                      Q{index + 1}. <RichText text={item.question} />
                    </p>
                    <p className="mm mt-1.5 text-[12.5px] leading-[1.8] text-muted">
                      <RichText text={item.answer} />
                    </p>
                  </div>
                ))}
              </div>
            </DetailBlock>
            <DetailBlock icon={Globe2} title="Other clouds (Azure / GCP equivalents)" tone="violet">
              <dl className="space-y-2.5 text-[13px]">
                <div className="flex gap-2">
                  <dt className="w-16 shrink-0 font-bold text-muted">Azure</dt>
                  <dd className="mm min-w-0 text-body/90">
                    <RichText text={service.equivalents.azure} />
                  </dd>
                </div>
                <div className="flex gap-2">
                  <dt className="w-16 shrink-0 font-bold text-muted">GCP</dt>
                  <dd className="mm min-w-0 text-body/90">
                    <RichText text={service.equivalents.gcp} />
                  </dd>
                </div>
              </dl>
            </DetailBlock>
          </div>

          {service.architecture?.mermaid && (
            <MermaidDiagram
              className="mt-4"
              code={service.architecture.mermaid}
              caption={service.architecture.caption}
              label={`${service.name} — Architecture`}
            />
          )}
        </div>
      )}
    </div>
  );
}
