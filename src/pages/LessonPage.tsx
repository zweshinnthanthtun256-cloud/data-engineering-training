import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  CheckSquare,
  Clock,
  Code2,
  Dumbbell,
  FileText,
  Flag,
  GitCompare,
  Globe2,
  HelpCircle,
  Layers,
  Library,
  Lightbulb,
  ListChecks,
  Rocket,
  ShieldCheck,
  Sparkles,
  StickyNote,
  Target,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import type { Lesson, Resource } from '@/types/content';
import { getAdjacentLessons, getLesson } from '@/data/lessons';
import { phaseMap } from '@/data/phases';
import { resourceMap } from '@/data/resources';
import { useProgressStore } from '@/store/useProgressStore';
import { cn } from '@/utils/cn';
import {
  BackLink,
  Badge,
  CopyButton,
  LESSON_STATUS_OPTIONS,
  LevelBadge,
  PriorityBadge,
  RichText,
  SectionCard,
  StatusToggle,
} from '@/components/ui';
import { CodeBlock } from '@/components/CodeBlock';
import { MermaidDiagram } from '@/components/MermaidDiagram';
import { QuizSection } from '@/components/QuizSection';
import { AwsServiceCard } from '@/components/AwsServiceCard';
import { ResourceCompactCard } from '@/components/ResourceCard';
import { NotFoundPage } from './NotFoundPage';

interface TocItem {
  id: string;
  label: string;
}

function BulletItems({
  items,
  tone = 'brand',
  numbered = false,
  icon: Icon,
}: {
  items: string[];
  tone?: 'brand' | 'emerald' | 'rose' | 'amber' | 'violet';
  numbered?: boolean;
  icon?: LucideIcon;
}) {
  const dot: Record<string, string> = {
    brand: 'bg-brand-400',
    emerald: 'bg-emerald-500',
    rose: 'bg-rose-500',
    amber: 'bg-amber-500',
    violet: 'bg-violet-500',
  };
  const numberTone: Record<string, string> = {
    brand: 'border-brand-500/30 bg-brand-500/10 text-brand-500 dark:text-brand-300',
    emerald: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300',
    rose: 'border-rose-500/30 bg-rose-500/10 text-rose-600 dark:text-rose-300',
    amber: 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300',
    violet: 'border-violet-500/30 bg-violet-500/10 text-violet-600 dark:text-violet-300',
  };

  return (
    <ul className="space-y-2.5">
      {items.map((item, index) => (
        <li key={index} className="flex gap-2.5 text-sm leading-[1.85] text-body/90">
          {numbered ? (
            <span
              className={cn(
                'mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border text-[10px] font-bold tabular-nums',
                numberTone[tone],
              )}
              aria-hidden
            >
              {index + 1}
            </span>
          ) : Icon ? (
            <Icon
              className={cn(
                'mt-1 h-4 w-4 shrink-0',
                tone === 'emerald'
                  ? 'text-emerald-500'
                  : tone === 'amber'
                    ? 'text-amber-500'
                    : tone === 'rose'
                      ? 'text-rose-500'
                      : tone === 'violet'
                        ? 'text-violet-500'
                        : 'text-brand-400',
              )}
              aria-hidden
            />
          ) : (
            <span className={cn('mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full', dot[tone])} aria-hidden />
          )}
          <span className="mm min-w-0">
            <RichText text={item} />
          </span>
        </li>
      ))}
    </ul>
  );
}

function ComparisonView({ comparison }: { comparison: NonNullable<Lesson['comparison']> }) {
  return (
    <div className="space-y-3">
      {comparison.intro && (
        <p className="mm text-sm leading-[1.85] text-muted">
          <RichText text={comparison.intro} />
        </p>
      )}
      <div className="overflow-x-auto rounded-xl border border-line">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-line bg-elevated/70 text-[11px] font-bold uppercase tracking-[0.08em] text-muted">
              <th scope="col" className="w-[20%] px-4 py-3">
                အချက်အလက်
              </th>
              <th scope="col" className="w-[40%] px-4 py-3">
                <span className="inline-flex items-center gap-1.5">
                  <Code2 className="h-3.5 w-3.5 text-brand-400" aria-hidden />
                  Full-Stack (ယခု)
                </span>
              </th>
              <th scope="col" className="w-[40%] px-4 py-3">
                <span className="inline-flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5 text-violet-500" aria-hidden />
                  Data Engineering (ရည်မှန်းချက်)
                </span>
              </th>
            </tr>
          </thead>
          <tbody>
            {comparison.rows.map((row, index) => (
              <tr
                key={index}
                className={cn(
                  'border-b border-line last:border-b-0',
                  index % 2 === 1 && 'bg-elevated/30',
                )}
              >
                <th scope="row" className="px-4 py-3 align-top text-[13px] font-semibold leading-relaxed text-body">
                  <RichText text={row.aspect} />
                </th>
                <td className="px-4 py-3 align-top text-[13px] leading-[1.8] text-muted">
                  <span className="mm">
                    <RichText text={row.fullstack} />
                  </span>
                </td>
                <td className="px-4 py-3 align-top text-[13px] leading-[1.8] text-body/90">
                  <span className="mm">
                    <RichText text={row.dataEngineering} />
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function TocList({
  items,
  activeId,
  onSelect,
}: {
  items: TocItem[];
  activeId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <ol className="space-y-0.5 border-l border-line">
      {items.map((item) => {
        const active = activeId === item.id;
        return (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => onSelect(item.id)}
              aria-current={active ? 'location' : undefined}
              className={cn(
                '-ml-px block w-full border-l-2 py-1.5 pl-3 text-left text-[12px] leading-snug transition',
                active
                  ? 'border-brand-400 font-semibold text-brand-400'
                  : 'border-transparent text-muted hover:border-line hover:text-body',
              )}
            >
              {item.label}
            </button>
          </li>
        );
      })}
    </ol>
  );
}

function LessonDetail({ lesson }: { lesson: Lesson }) {
  const phase = phaseMap[lesson.phaseId];
  const { previous, next } = getAdjacentLessons(lesson.id);

  const storedStatus = useProgressStore((state) => state.lessonStatus[lesson.id] ?? 'not-started');
  const setLessonStatus = useProgressStore((state) => state.setLessonStatus);
  const isBookmarked = useProgressStore((state) => state.bookmarks.includes(lesson.id));
  const toggleBookmark = useProgressStore((state) => state.toggleBookmark);
  const storedNote = useProgressStore((state) => state.notes[lesson.id] ?? '');
  const setNote = useProgressStore((state) => state.setNote);

  const [note, setNoteValue] = useState(storedNote);
  const [activeSection, setActiveSection] = useState('overview');

  const resources = useMemo(
    () =>
      lesson.resourceIds
        .map((id) => resourceMap[id])
        .filter((resource): resource is Resource => Boolean(resource)),
    [lesson.resourceIds],
  );

  const toc = useMemo<TocItem[]>(() => {
    const base: TocItem[] = [
      { id: 'overview', label: 'ရည်မှန်းချက်များ' },
      { id: 'myanmar', label: 'မြန်မာလို ရှင်းလင်းချက်' },
      { id: 'definition', label: 'English Definition' },
      { id: 'why', label: 'ဘာကြောင့် အရေးကြီးသလဲ' },
      { id: 'how', label: 'လက်တွေ့ လုပ်ဆောင်ပုံ' },
      { id: 'realworld', label: 'လက်တွေ့အသုံးချမှု' },
    ];
    if (lesson.architecture?.mermaid) base.push({ id: 'architecture', label: 'Architecture' });
    if (lesson.code?.length) base.push({ id: 'code', label: 'Code Examples' });
    if (lesson.comparison) base.push({ id: 'comparison', label: 'PHP/Laravel နှိုင်းယှဉ်ချက်' });
    if (lesson.awsServices?.length) base.push({ id: 'aws-services', label: 'AWS Services' });
    base.push(
      { id: 'mistakes', label: 'အဖြစ်များသော အမှားများ' },
      { id: 'exercises', label: 'လေ့ကျင့်ခန်းများ' },
      { id: 'mini-project', label: 'Mini Project' },
      { id: 'quiz', label: 'Quiz' },
    );
    if (resources.length > 0) base.push({ id: 'resources', label: 'အရင်းအမြစ်များ' });
    base.push({ id: 'completion', label: 'ပြီးစီးကြောင်း စစ်ဆေးရန်' }, { id: 'notes', label: 'ကိုယ်ပိုင် Note' });
    return base;
  }, [lesson.architecture, lesson.code, lesson.comparison, lesson.awsServices, resources.length]);

  // Highlight the TOC entry for the section currently in view.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveSection(visible[0].target.id);
      },
      { rootMargin: '-96px 0px -62% 0px', threshold: 0 },
    );
    for (const item of toc) {
      const element = document.getElementById(item.id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [toc]);

  const handleTocSelect = (id: string) => {
    const element = document.getElementById(id);
    if (!element) return;
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveSection(id);
  };

  const handleNoteChange = (value: string) => {
    setNoteValue(value);
    setNote(lesson.id, value);
  };

  const noteSaved = note === storedNote && note.trim().length > 0;
  const phaseNumber = String(phase?.number ?? 0).padStart(2, '0');

  return (
    <div className="space-y-6">
      <BackLink to={`/phases/${lesson.phaseId}`}>
        Phase {phaseNumber} · {phase?.titleEn ?? 'Roadmap'}
      </BackLink>

      {/* Hero */}
      <section className="relative overflow-hidden rounded-2xl border border-line bg-panel p-5 shadow-card sm:p-7 lg:p-8">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-brand-500/12 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-28 left-1/3 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl"
        />
        <div className="relative">
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge tone="brand">
              PHASE {phaseNumber} · သင်ခန်းစာ {String(lesson.indexInPhase + 1).padStart(2, '0')}
            </Badge>
            <LevelBadge level={lesson.level} />
            <PriorityBadge priority={lesson.priority} />
            <Badge tone="slate" icon={Clock}>
              {lesson.duration}
            </Badge>
          </div>

          <h1 className="mt-4 max-w-4xl text-2xl font-extrabold leading-[1.55] tracking-tight text-body sm:text-[1.9rem]">
            <RichText text={lesson.title} />
          </h1>
          <p className="mt-1.5 text-sm font-semibold leading-relaxed text-muted sm:text-[15px]">{lesson.titleEn}</p>
          <p className="mm mt-4 max-w-3xl text-[15px] leading-[1.9] text-body/90">
            <RichText text={lesson.summary} />
          </p>

          {lesson.topics && lesson.topics.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {lesson.topics.map((topic) => (
                <span
                  key={topic}
                  className="rounded-md border border-line bg-elevated/60 px-2 py-1 text-[11px] font-medium text-muted"
                >
                  {topic}
                </span>
              ))}
            </div>
          )}

          <div className="mt-6 flex flex-col gap-3 border-t border-line pt-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="w-full max-w-md">
              <p className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-muted">သင်ယူမှု အခြေအနေ</p>
              <StatusToggle
                value={storedStatus}
                onChange={(status) => setLessonStatus(lesson.id, status)}
                options={LESSON_STATUS_OPTIONS}
                ariaLabel="သင်ခန်းစာ သင်ယူမှုအခြေအနေ"
              />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => toggleBookmark(lesson.id)}
                aria-pressed={isBookmarked}
                className={cn(
                  'btn-secondary px-4 py-2.5',
                  isBookmarked && 'border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300',
                )}
              >
                {isBookmarked ? (
                  <BookmarkCheck className="h-4 w-4" aria-hidden />
                ) : (
                  <Bookmark className="h-4 w-4" aria-hidden />
                )}
                {isBookmarked ? 'Bookmark ထားပြီး' : 'Bookmark လုပ်ရန်'}
              </button>
              <Link to="/bookmarks" className="btn-ghost px-3 py-2.5 text-xs">
                Bookmarks ကြည့်ရန်
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile TOC */}
      <nav aria-label="သင်ခန်းစာ အခန်းများ" className="xl:hidden">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {toc.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleTocSelect(item.id)}
              className={cn(
                'shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold transition',
                activeSection === item.id
                  ? 'border-brand-500/40 bg-brand-500/15 text-brand-600 dark:text-brand-200'
                  : 'border-line bg-panel text-muted hover:text-body',
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </nav>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_240px]">
        {/* Article */}
        <article className="min-w-0 space-y-5">
          <SectionCard
            id="overview"
            icon={Target}
            title="သင်ယူရမည့် ရည်မှန်းချက်များ"
            subtitle="ဒီသင်ခန်းစာပြီးဆုံးချိန်မှာ အောက်ပါအချက်များကို လုပ်နိုင်ရမည်။"
            tone="brand"
          >
            <BulletItems items={lesson.objectives} tone="emerald" icon={CheckCircle2} />
          </SectionCard>

          <SectionCard
            id="myanmar"
            icon={BookOpen}
            title="မြန်မာလို ရှင်းလင်းချက်"
            subtitle="သဘောတရားနှင့် လက်တွေ့အသုံးချပုံကို မြန်မာလို အသေးစိတ်ရှင်းပြထားသည်။"
            tone="brand"
          >
            <div className="space-y-4">
              {lesson.myanmar.map((paragraph, index) => (
                <p
                  key={index}
                  className="mm whitespace-pre-line text-[15px] leading-[2] text-body/95 [&:not(:first-child)]:border-t [&:not(:first-child)]:border-line/70 [&:not(:first-child)]:pt-4"
                >
                  <RichText text={paragraph} />
                </p>
              ))}
            </div>
          </SectionCard>

          <SectionCard
            id="definition"
            icon={FileText}
            title="English Definition (Interview-ready)"
            subtitle="အင်တာဗျူးမှာ ပြောနိုင်ရမည့် တိကျသော English အဓိပ္ပာယ်ဖွင့်ဆိုချက်။"
            tone="violet"
          >
            <p className="text-[15px] leading-[1.9] text-body/90">
              <RichText text={lesson.definition} />
            </p>
          </SectionCard>

          <div className="grid gap-5 lg:grid-cols-2">
            <SectionCard id="why" icon={Lightbulb} title="ဘာကြောင့် အရေးကြီးသလဲ?" tone="amber">
              <BulletItems items={lesson.why} tone="amber" />
            </SectionCard>
            <SectionCard id="how" icon={Wrench} title="လက်တွေ့ ဘယ်လိုလုပ်မလဲ?" tone="brand">
              <BulletItems items={lesson.how} tone="brand" numbered />
            </SectionCard>
          </div>

          <SectionCard
            id="realworld"
            icon={Globe2}
            title="လက်တွေ့အသုံးချမှု (Real-world Use Cases)"
            subtitle="အလုပ်ခွင်မှာ ဒီအချက်ကို ဘယ်လိုနေရာများတွင် တွေ့ရလဲ။"
            tone="emerald"
          >
            <BulletItems items={lesson.realWorld} tone="emerald" icon={Sparkles} />
          </SectionCard>

          {lesson.architecture?.mermaid && (
            <SectionCard
              id="architecture"
              icon={Layers}
              title="Architecture Diagram"
              subtitle="ဒေတာ စီးဆင်းပုံနှင့် Service များ ချိတ်ဆက်ပုံကို ပုံဖြင့် လေ့လာပါ။"
              tone="violet"
            >
              <MermaidDiagram
                code={lesson.architecture.mermaid}
                caption={lesson.architecture.caption}
                label={`${lesson.titleEn} — Architecture`}
              />
            </SectionCard>
          )}

          {lesson.code && lesson.code.length > 0 && (
            <SectionCard
              id="code"
              icon={Code2}
              title="လက်တွေ့ Code နမူနာများ"
              subtitle="Code ကို ကိုယ်တိုင် Run ကြည့်ပြီး Output ကို နှိုင်းယှဉ်ပါ။ နားမလည်တဲ့ စာကြောင်းတိုင်းကို မှတ်ထားပါ။"
              tone="brand"
            >
              <div className="space-y-5">
                {lesson.code.map((example, index) => (
                  <CodeBlock
                    key={index}
                    title={example.title}
                    language={example.language}
                    code={example.code}
                    note={example.note}
                  />
                ))}
              </div>
            </SectionCard>
          )}

          {lesson.comparison && (
            <SectionCard
              id="comparison"
              icon={GitCompare}
              title={lesson.comparison.title}
              subtitle="သင်ပြီးခဲ့တဲ့ PHP/Laravel Full-Stack အတွေ့အကြုံနှင့် ယခု Data Engineering ချဉ်းကပ်ပုံကို နှိုင်းယှဉ်ပါ။"
              tone="violet"
            >
              <ComparisonView comparison={lesson.comparison} />
            </SectionCard>
          )}

          {lesson.awsServices && lesson.awsServices.length > 0 && (
            <SectionCard
              id="aws-services"
              icon={ShieldCheck}
              title={`AWS Services Deep Dive (${lesson.awsServices.length})`}
              subtitle="Service တစ်ခုချင်းစီကို နှိပ်ပြီး အသုံးပြုပုံ၊ ကုန်ကျစရိတ်၊ လုံခြုံရေး၊ အင်တာဗျူးမေးခွန်းများနှင့် အခြား Cloud နှင့် နှိုင်းယှဉ်ချက်များကို ကြည့်ပါ။"
              tone="brand"
            >
              <div className="space-y-3">
                {lesson.awsServices.map((service, index) => (
                  <AwsServiceCard key={service.name} service={service} defaultOpen={index === 0} />
                ))}
              </div>
            </SectionCard>
          )}

          <SectionCard
            id="mistakes"
            icon={AlertTriangle}
            title="အဖြစ်များသော အမှားများ (ဤအမှားများကို ရှောင်ပါ)"
            tone="rose"
          >
            <div className="rounded-xl border border-rose-500/20 bg-rose-500/[0.04] p-4 sm:p-5">
              <BulletItems items={lesson.mistakes} tone="rose" numbered />
            </div>
          </SectionCard>

          <SectionCard
            id="exercises"
            icon={Dumbbell}
            title="လက်တွေ့ လေ့ကျင့်ခန်းများ"
            subtitle="ဖတ်ရုံမဟုတ်ဘဲ ကိုယ်တိုင်လုပ်ကြည့်ပါ။ Exercise တစ်ခုပြီးတိုင်း Note မှာ သင်ယူတာကို မှတ်တမ်းတင်ပါ။"
            tone="emerald"
          >
            <div className="space-y-2.5">
              {lesson.exercises.map((exercise, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 rounded-xl border border-line bg-elevated/40 p-3.5"
                >
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-[11px] font-bold text-emerald-600 dark:text-emerald-300">
                    {index + 1}
                  </span>
                  <p className="mm min-w-0 flex-1 text-sm leading-[1.85] text-body/90">
                    <RichText text={exercise} />
                  </p>
                  <CheckSquare className="mt-1 h-4 w-4 shrink-0 text-muted/60" aria-hidden />
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard
            id="mini-project"
            icon={Rocket}
            title="Mini Project — သင်ယူမှုကို လက်တွေ့သက်သေပြပါ"
            subtitle={lesson.miniProject.title}
            tone="violet"
          >
            <p className="mm text-sm leading-[1.9] text-body/90">
              <RichText text={lesson.miniProject.brief} />
            </p>
            <div className="mt-4 rounded-xl border border-violet-500/20 bg-violet-500/[0.04] p-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-violet-600 dark:text-violet-300">
                ပေးအပ်ရမည့် Deliverables
              </p>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {lesson.miniProject.deliverables.map((item, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm leading-relaxed text-body/90">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-500" aria-hidden />
                    <span className="mm min-w-0">
                      <RichText text={item} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </SectionCard>

          <QuizSection lesson={lesson} />

          {resources.length > 0 && (
            <SectionCard
              id="resources"
              icon={Library}
              title={`အရင်းအမြစ်များ (${resources.length})`}
              subtitle="ဒီသင်ခန်းစာအတွက် အတည်ပြုထားသော လေ့လာရေးအရင်းအမြစ်များ — Free ကို ဦးစားပေးထားသည်။"
              tone="violet"
            >
              <div className="grid gap-3 sm:grid-cols-2">
                {resources.map((resource) => (
                  <ResourceCompactCard key={resource.id} resource={resource} />
                ))}
              </div>
            </SectionCard>
          )}

          <SectionCard
            id="completion"
            icon={Flag}
            title="ပြီးစီးကြောင်း စစ်ဆေးရန်"
            subtitle="အောက်ပါအချက်အားလုံးကို ကိုယ်တိုင်လုပ်နိုင်ပြီဆိုမှ သင်ခန်းစာကို ပြီးစီးအဖြစ် သတ်မှတ်ပါ။"
            tone="emerald"
          >
            <BulletItems items={lesson.completion} tone="emerald" icon={CheckCircle2} />
            {storedStatus !== 'completed' && (
              <button
                type="button"
                onClick={() => setLessonStatus(lesson.id, 'completed')}
                className="btn-primary mt-5 px-4 py-2.5"
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden />
                ပြီးစီးအဖြစ် သတ်မှတ်ရန်
              </button>
            )}
          </SectionCard>

          <SectionCard
            id="notes"
            icon={StickyNote}
            title="ကိုယ်ပိုင် Note"
            subtitle="ဒီသင်ခန်းစာအတွက် သင်နားလည်ထားတာကို ကိုယ်ပိုင်စကားနဲ့ ရေးမှတ်ပါ။ Browser ထဲမှာ အလိုအလျောက် သိမ်းဆည်းထားမည်။"
            tone="amber"
          >
            <label htmlFor="lesson-note" className="sr-only">
              သင်ခန်းစာ Note
            </label>
            <textarea
              id="lesson-note"
              value={note}
              onChange={(event) => handleNoteChange(event.target.value)}
              rows={6}
              placeholder="ဥပမာ — ဒီသင်ခန်းစာရဲ့ အဓိကအချက် ၃ ချက်၊ နားမလည်သေးတဲ့ အချက်များ၊ ပြန်လုပ်ရမည့် Exercise များ…"
              className="mm w-full resize-y rounded-xl border border-line bg-elevated/50 p-3.5 text-sm leading-[1.9] text-body outline-none transition placeholder:text-muted/70 focus:border-brand-500/60 focus:ring-2 focus:ring-brand-500/20"
            />
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted">
              <span>
                {note.trim().length > 0
                  ? `${note.trim().split(/\s+/).length} လုံး · ${note.length} characters`
                  : 'Note မရှိသေးပါ'}
              </span>
              <span className={cn(noteSaved && 'font-semibold text-emerald-600 dark:text-emerald-300')}>
                {noteSaved ? 'သိမ်းဆည်းပြီး ✓' : note.length === 0 && storedNote.length === 0 ? '' : 'သိမ်းဆည်းနေသည်…'}
              </span>
            </div>
          </SectionCard>

          {/* Prev / Next */}
          <nav aria-label="ရှေ့နောက် သင်ခန်းစာ" className="grid gap-3 sm:grid-cols-2">
            {previous ? (
              <Link to={`/lessons/${previous.id}`} className="card card-hover flex items-start gap-3 p-4">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line bg-elevated text-muted">
                  <ArrowLeft className="h-4 w-4" aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
                    ယခင်သင်ခန်းစာ
                  </span>
                  <span className="mt-0.5 line-clamp-2 text-sm font-bold leading-relaxed text-body">
                    <RichText text={previous.title} />
                  </span>
                </span>
              </Link>
            ) : (
              <Link to={`/phases/${lesson.phaseId}`} className="card card-hover flex items-start gap-3 p-4">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line bg-elevated text-muted">
                  <ArrowLeft className="h-4 w-4" aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
                    Phase အနှစ်ချုပ်
                  </span>
                  <span className="mt-0.5 block text-sm font-bold leading-relaxed text-body">
                    Phase {phaseNumber} သင်ခန်းစာများ
                  </span>
                </span>
              </Link>
            )}
            {next ? (
              <Link
                to={`/lessons/${next.id}`}
                className="card card-hover flex items-start justify-end gap-3 p-4 text-right"
              >
                <span className="min-w-0">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
                    နောက်သင်ခန်းစာ
                  </span>
                  <span className="mt-0.5 line-clamp-2 text-sm font-bold leading-relaxed text-body">
                    <RichText text={next.title} />
                  </span>
                </span>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line bg-elevated text-muted">
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </span>
              </Link>
            ) : (
              <Link
                to="/projects"
                className="card card-hover flex items-start justify-end gap-3 p-4 text-right"
              >
                <span className="min-w-0">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
                    နောက်ခြေလှမ်း
                  </span>
                  <span className="mt-0.5 block text-sm font-bold leading-relaxed text-body">
                    လက်တွေ့ Projects များဖြင့် ဆက်လက်လေ့ကျင့်ပါ
                  </span>
                </span>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line bg-elevated text-muted">
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </span>
              </Link>
            )}
          </nav>
        </article>

        {/* Desktop TOC */}
        <aside className="hidden xl:block">
          <div className="sticky top-24 space-y-4">
            <div className="rounded-xl border border-line bg-panel p-4 shadow-card">
              <p className="mb-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-muted">
                <ListChecks className="h-3.5 w-3.5 text-brand-400" aria-hidden />
                ဒီသင်ခန်းစာထဲမှာ
              </p>
              <TocList items={toc} activeId={activeSection} onSelect={handleTocSelect} />
            </div>

            <div className="rounded-xl border border-line bg-panel p-4 shadow-card">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted">ဒီသင်ခန်းစာအတွက်</p>
              <dl className="mt-3 space-y-2 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-muted">အခြေအနေ</dt>
                  <dd className="font-semibold text-body">
                    {storedStatus === 'completed'
                      ? 'ပြီးစီးပြီ'
                      : storedStatus === 'in-progress'
                        ? 'သင်နေဆဲ'
                        : 'မစသေးပါ'}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-muted">ကြာချိန်</dt>
                  <dd className="font-semibold text-body">{lesson.duration}</dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-muted">Quiz မေးခွန်း</dt>
                  <dd className="font-semibold tabular-nums text-body">{lesson.quiz.length} ခု</dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-muted">Resource</dt>
                  <dd className="font-semibold tabular-nums text-body">{resources.length} ခု</dd>
                </div>
                {storedNote.trim().length > 0 && (
                  <div className="flex items-center justify-between gap-2 border-t border-line pt-2">
                    <dt className="text-muted">Note</dt>
                    <dd className="max-w-[110px] truncate font-semibold text-violet-600 dark:text-violet-300" title={storedNote}>
                      ရေးထားပြီး ({storedNote.trim().split(/\s+/).length} လုံး)
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

export function LessonPage() {
  const { lessonId } = useParams();
  const lesson = getLesson(lessonId);
  if (!lesson) return <NotFoundPage />;
  return <LessonDetail key={lesson.id} lesson={lesson} />;
}
