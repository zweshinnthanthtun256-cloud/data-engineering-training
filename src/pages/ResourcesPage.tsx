import { useMemo, useState } from 'react';
import {
  BadgeCheck,
  Info,
  Library,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import type { Resource, ResourceCost, ResourceLevel, ResourceType } from '@/types/content';
import { resources, resourceCostOrder } from '@/data/resources';
import {
  Badge,
  EmptyState,
  FilterPills,
  PageHeader,
  SearchField,
  type FilterOption,
  type Tone,
} from '@/components/ui';
import { ResourceCard } from '@/components/ResourceCard';

type CostFilter = 'all' | ResourceCost;
type TypeFilter = 'all' | ResourceType;
type LevelFilter = 'all' | ResourceLevel;

const COST_ORDER: ResourceCost[] = ['Free', 'Free Trial', 'Paid'];

const COST_META: Record<
  ResourceCost,
  { tone: Tone; title: string; description: string }
> = {
  Free: {
    tone: 'emerald',
    title: 'Free — အခမဲ့ အရင်းအမြစ်များ',
    description:
      'Official Documentation, အခမဲ့ သင်တန်းများနှင့် လက်တွေ့လေ့ကျင့်နိုင်သော Platform များ။ ဒီ Roadmap တစ်ခုလုံးကို ဒီအရင်းအမြစ်များဖြင့်သာ ပြီးမြောက်နိုင်ပါသည်။',
  },
  'Free Trial': {
    tone: 'amber',
    title: 'Free Trial — အခမဲ့ စမ်းသုံးကာလ',
    description:
      'ကန့်သတ်ထားသော အခမဲ့ ကာလ သို့မဟုတ် Credit ဖြင့် လက်တွေ့လေ့ကျင့်နိုင်သည်။ စည်းမျဉ်းနှင့် သက်တမ်းကို သတိပြုပါ။',
  },
  Paid: {
    tone: 'rose',
    title: 'Paid — ပေးချေရသော အရင်းအမြစ်များ',
    description:
      'ဤလမ်းကြောင်းအတွက် မလိုအပ်ပါ။ အခမဲ့ အရင်းအမြစ်များဖြင့် မလုံလောက်မှသာ ရွေးချယ်စဉ်းစားပါ။',
  },
};

const RESOURCE_TYPES: ResourceType[] = [
  'Documentation',
  'Course',
  'Workshop',
  'Practice',
  'Book',
  'Video',
  'GitHub',
  'Certification',
];

const LEVEL_ORDER: ResourceLevel[] = ['Beginner', 'Intermediate', 'Advanced', 'All Levels'];

export function ResourcesPage() {
  const [costFilter, setCostFilter] = useState<CostFilter>('all');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all');
  const [levelFilter, setLevelFilter] = useState<LevelFilter>('all');
  const [query, setQuery] = useState('');

  const costCounts = useMemo(() => {
    const counts: Record<ResourceCost, number> = { Free: 0, 'Free Trial': 0, Paid: 0 };
    for (const resource of resources) counts[resource.cost] += 1;
    return counts;
  }, []);

  const costOptions: FilterOption<CostFilter>[] = [
    { value: 'all', label: 'အားလုံး', count: resources.length },
    ...COST_ORDER.map((cost) => ({ value: cost as CostFilter, label: cost, count: costCounts[cost] })),
  ];

  const normalizedQuery = query.trim().toLowerCase();

  // Base list after cost + query; type and level counts reflect this base list.
  const baseList = useMemo(() => {
    return resources.filter((resource) => {
      if (costFilter !== 'all' && resource.cost !== costFilter) return false;
      if (normalizedQuery) {
        const haystack = [
          resource.name,
          resource.provider,
          resource.description,
          resource.type,
          resource.level,
          resource.cost,
          ...resource.learn,
          ...(resource.chapters ?? []),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(normalizedQuery)) return false;
      }
      return true;
    });
  }, [costFilter, normalizedQuery]);

  const typeCounts = useMemo(() => {
    const counts: Partial<Record<ResourceType, number>> = {};
    for (const resource of baseList) counts[resource.type] = (counts[resource.type] ?? 0) + 1;
    return counts;
  }, [baseList]);

  const levelCounts = useMemo(() => {
    const counts: Partial<Record<ResourceLevel, number>> = {};
    for (const resource of baseList) counts[resource.level] = (counts[resource.level] ?? 0) + 1;
    return counts;
  }, [baseList]);

  const typeOptions: FilterOption<TypeFilter>[] = [
    { value: 'all', label: 'အားလုံး', count: baseList.length },
    ...RESOURCE_TYPES.filter((type) => (typeCounts[type] ?? 0) > 0 || typeFilter === type).map((type) => ({
      value: type as TypeFilter,
      label: type,
      count: typeCounts[type] ?? 0,
    })),
  ];

  const levelOptions: FilterOption<LevelFilter>[] = [
    { value: 'all', label: 'အားလုံး', count: baseList.length },
    ...LEVEL_ORDER.filter((level) => (levelCounts[level] ?? 0) > 0 || levelFilter === level).map((level) => ({
      value: level as LevelFilter,
      label: level === 'All Levels' ? 'All Levels' : level,
      count: levelCounts[level] ?? 0,
    })),
  ];

  const filtered = useMemo(() => {
    return baseList.filter((resource) => {
      if (typeFilter !== 'all' && resource.type !== typeFilter) return false;
      if (levelFilter !== 'all' && resource.level !== levelFilter) return false;
      return true;
    });
  }, [baseList, typeFilter, levelFilter]);

  const sorted = useMemo(
    () =>
      [...filtered].sort((a, b) => {
        const costDiff = resourceCostOrder[a.cost] - resourceCostOrder[b.cost];
        if (costDiff !== 0) return costDiff;
        return a.name.localeCompare(b.name);
      }),
    [filtered],
  );

  const grouped = useMemo(() => {
    return COST_ORDER.map((cost) => ({
      cost,
      items: sorted.filter((resource) => resource.cost === cost),
    })).filter((group) => group.items.length > 0);
  }, [sorted]);

  const hasFilters =
    costFilter !== 'all' || typeFilter !== 'all' || levelFilter !== 'all' || normalizedQuery.length > 0;

  const resetFilters = () => {
    setCostFilter('all');
    setTypeFilter('all');
    setLevelFilter('all');
    setQuery('');
  };

  const freePercent = Math.round((costCounts.Free / resources.length) * 100);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="RESOURCE LIBRARY · FREE FIRST"
        title="အရင်းအမြစ်များ — အခမဲ့ Official Documentation ကို ဦးစားပေးပါ"
        description="ဒီ Roadmap တစ်ခုလုံးအတွက် လိုအပ်သော လေ့လာရေးအရင်းအမြစ်များကို တစ်နေရာတည်းမှာ စုစည်းထားသည်။ Official Documentation နှင့် အခမဲ့ သင်တန်းများကို ဦးစားပေးပြီး Free / Free Trial / Paid ကို ရှင်းရှင်းလင်းလင်း ခွဲခြားဖော်ပြထားသည်။"
        actions={
          <>
            <span className="chip">
              <Sparkles className="h-3.5 w-3.5 text-emerald-500" aria-hidden />
              {freePercent}% အခမဲ့
            </span>
          </>
        }
      />

      {/* Summary strip */}
      <section aria-label="အရင်းအမြစ် အကျဉ်းချုပ်" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <div className="card p-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">စုစုပေါင်း အရင်းအမြစ်များ</p>
          <p className="mt-1.5 text-2xl font-extrabold tracking-tight text-body">{resources.length}</p>
          <p className="mm mt-1 text-xs leading-relaxed text-muted">အတည်ပြုထားသော Official နှင့် ယုံကြည်ရသော Link များသာ</p>
        </div>
        {COST_ORDER.map((cost) => {
          const meta = COST_META[cost];
          return (
            <div key={cost} className="card p-4">
              <p className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">
                <span>{cost}</span>
                <Badge tone={meta.tone}>{Math.round((costCounts[cost] / resources.length) * 100)}%</Badge>
              </p>
              <p className="mt-1.5 text-2xl font-extrabold tracking-tight text-body">{costCounts[cost]}</p>
              <p className="mm mt-1 text-xs leading-relaxed text-muted">
                {cost === 'Free'
                  ? 'အဓိကအားထားရမည့် အရင်းအမြစ်များ'
                  : cost === 'Free Trial'
                    ? 'အခမဲ့ စမ်းသုံးကာလဖြင့် လေ့ကျင့်နိုင်သည်'
                    : 'မလိုအပ်သော ရွေးချယ်စရာများ'}
              </p>
            </div>
          );
        })}
      </section>

      {/* Filters */}
      <section className="card space-y-4 p-4 sm:p-5" aria-label="အရင်းအမြစ်များ စစ်ထုတ်ရန်">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <SearchField
            value={query}
            onChange={setQuery}
            placeholder="အမည်၊ Provider၊ ခေါင်းစဉ် (ဥပမာ Glue, Airflow, Spark) ဖြင့် ရှာပါ…"
            ariaLabel="အရင်းအမြစ်များ ရှာဖွေရန်"
            className="w-full lg:max-w-xl"
          />
          <p className="mm flex items-start gap-2 text-xs leading-relaxed text-muted lg:max-w-md">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" aria-hidden />
            အောက်ပါအရင်းအမြစ်များသည် အခမဲ့ သို့မဟုတ် အခမဲ့ဖြင့် စတင်နိုင်သော ပြင်ပဝက်ဘ်ဆိုက်များဖြစ်သည်။ စည်းမျဉ်းများ
            ပြောင်းလဲနိုင်သဖြင့် ဝင်ကြည့်ချိန်တွင် စစ်ဆေးပါ။
          </p>
        </div>

        <div className="border-t border-line pt-4">
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.12em] text-muted">ကုန်ကျစရိတ်အလိုက်</p>
          <FilterPills options={costOptions} value={costFilter} onChange={setCostFilter} ariaLabel="ကုန်ကျစရိတ်အလိုက် စစ်ထုတ်ရန်" />
        </div>

        <div className="grid gap-4 border-t border-line pt-4 xl:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.12em] text-muted">အမျိုးအစားအလိုက်</p>
            <FilterPills options={typeOptions} value={typeFilter} onChange={setTypeFilter} ariaLabel="အရင်းအမြစ် အမျိုးအစားအလိုက် စစ်ထုတ်ရန်" />
          </div>
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.12em] text-muted">အဆင့်အလိုက်</p>
            <FilterPills options={levelOptions} value={levelFilter} onChange={setLevelFilter} ariaLabel="အရင်းအမြစ် အဆင့်အလိုက် စစ်ထုတ်ရန်" />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 text-xs text-muted">
          <span>
            ပြသနေသည် <span className="font-bold text-body">{filtered.length}</span> / {resources.length} အရင်းအမြစ်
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
          icon={Library}
          title="ဒီစစ်ထုတ်မှုနဲ့ ကိုက်ညီတဲ့ အရင်းအမြစ် မတွေ့ပါ"
          description="ရှာဖွေမှု စကားလုံး သို့မဟုတ် စစ်ထုတ်မှုများကို ပြောင်းကြည့်ပါ။"
          action={
            <button type="button" className="btn-secondary" onClick={resetFilters}>
              စစ်ထုတ်မှု ရှင်းလင်းရန်
            </button>
          }
        />
      ) : (
        <div className="space-y-8">
          {grouped.map((group) => {
            const meta = COST_META[group.cost];
            return (
              <section key={group.cost} aria-labelledby={`cost-${group.cost.replace(/\s+/g, '-').toLowerCase()}`}>
                <div className="mb-4 flex flex-col gap-2 border-b border-line pb-4 sm:flex-row sm:items-end sm:justify-between">
                  <div className="min-w-0">
                    <h2
                      id={`cost-${group.cost.replace(/\s+/g, '-').toLowerCase()}`}
                      className="flex flex-wrap items-center gap-2 text-lg font-extrabold tracking-tight text-body"
                    >
                      {group.cost === 'Free' && <BadgeCheck className="h-5 w-5 text-emerald-500" aria-hidden />}
                      {meta.title}
                      <Badge tone={meta.tone}>{group.items.length} ခု</Badge>
                    </h2>
                    <p className="mm mt-1.5 max-w-3xl text-sm leading-relaxed text-muted">{meta.description}</p>
                  </div>
                </div>
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {group.items.map((resource: Resource) => (
                    <ResourceCard key={resource.id} resource={resource} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
