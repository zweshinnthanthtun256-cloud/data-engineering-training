import {
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Compass,
  CornerDownLeft,
  FolderKanban,
  Library,
  Map as MapIcon,
  Search,
  X,
  type LucideIcon,
} from 'lucide-react';
import type { SearchResult } from '@/types/content';
import {
  searchContent,
  searchTypeLabels,
  searchTypeOrder,
} from '@/utils/search';
import { cn } from '@/utils/cn';
import { FilterPills, RichText, type FilterOption } from '@/components/ui';

const TYPE_ICONS: Record<SearchResult['type'], LucideIcon> = {
  lesson: BookOpen,
  phase: MapIcon,
  project: FolderKanban,
  career: Compass,
  certification: BadgeCheck,
  resource: Library,
};

const TYPE_ICON_CLASSES: Record<SearchResult['type'], string> = {
  lesson: 'border-brand-500/25 bg-brand-500/10 text-brand-500 dark:text-brand-300',
  phase: 'border-violet-500/25 bg-violet-500/10 text-violet-600 dark:text-violet-300',
  project: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300',
  career: 'border-amber-500/25 bg-amber-500/10 text-amber-600 dark:text-amber-300',
  certification: 'border-rose-500/25 bg-rose-500/10 text-rose-600 dark:text-rose-300',
  resource: 'border-sky-500/25 bg-sky-500/10 text-sky-600 dark:text-sky-300',
};

const SUGGESTIONS = ['Data Lake', 'Glue', 'Spark', 'Airflow', 'Redshift', 'IAM', 'Kinesis', 'dbt'];
const QUICK_LINKS = [
  { label: 'Roadmap', url: '/roadmap' },
  { label: 'Projects', url: '/projects' },
  { label: 'Careers', url: '/careers' },
  { label: 'Certifications', url: '/certifications' },
  { label: 'Resources', url: '/resources' },
  { label: 'Progress', url: '/progress' },
];

type TypeFilter = 'all' | SearchResult['type'];

export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const deferredQuery = useDeferredValue(query);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const rawResults = useMemo(() => searchContent(deferredQuery, 80), [deferredQuery]);

  const counts = useMemo(() => {
    const map: Record<TypeFilter, number> = {
      all: rawResults.length,
      lesson: 0,
      phase: 0,
      project: 0,
      career: 0,
      certification: 0,
      resource: 0,
    };
    for (const result of rawResults) map[result.type] += 1;
    return map;
  }, [rawResults]);

  const ordered = useMemo(() => {
    const filtered = typeFilter === 'all' ? rawResults : rawResults.filter((item) => item.type === typeFilter);
    return searchTypeOrder.flatMap((type) => filtered.filter((item) => item.type === type)).slice(0, 36);
  }, [rawResults, typeFilter]);

  const groups = useMemo(() => {
    const out: { type: SearchResult['type']; items: { item: SearchResult; index: number }[] }[] = [];
    let flatIndex = 0;
    for (const type of searchTypeOrder) {
      const items = ordered
        .filter((item) => item.type === type)
        .map((item) => ({ item, index: flatIndex++ }));
      if (items.length > 0) out.push({ type, items });
    }
    return out;
  }, [ordered]);

  const hasQuery = query.trim().length > 0;

  // Reset transient state whenever the palette opens.
  useEffect(() => {
    if (!open) return;
    setQuery('');
    setTypeFilter('all');
    setActiveIndex(0);
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [deferredQuery, typeFilter]);

  // Focus management, Escape handling and a simple focus trap.
  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 20);

    const handleDocumentKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab') return;
      const dialog = dialogRef.current;
      if (!dialog) return;
      const focusables = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => el.offsetParent !== null);
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleDocumentKey);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleDocumentKey);
      previousFocus?.focus?.();
    };
  }, [open, onClose]);

  // Keep the active option in view while navigating with the keyboard.
  useEffect(() => {
    if (!open) return;
    const node = listRef.current?.querySelector<HTMLElement>(`#search-opt-${activeIndex}`);
    node?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex, open, ordered]);

  if (!open) return null;

  const closeAndNavigate = (url: string) => {
    onClose();
    navigate(url);
  };

  const typeOptions: FilterOption<TypeFilter>[] = [
    { value: 'all', label: 'အားလုံး', count: counts.all },
    ...searchTypeOrder
      .filter((type) => counts[type] > 0 || typeFilter === type)
      .map((type) => ({ value: type, label: searchTypeLabels[type], count: counts[type] })),
  ];

  const handleInputKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (ordered.length > 0) setActiveIndex((index) => (index + 1) % ordered.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (ordered.length > 0) setActiveIndex((index) => (index - 1 + ordered.length) % ordered.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const target = ordered[activeIndex];
      if (target) closeAndNavigate(target.url);
    }
  };

  const activeResult = ordered[activeIndex];
  const activeDescendant = hasQuery && activeResult ? `search-opt-${activeIndex}` : undefined;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center bg-slate-950/70 p-3 pt-[6vh] backdrop-blur-sm sm:p-6 sm:pt-[9vh]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="search-dialog-title"
        className="flex max-h-[84vh] w-full max-w-2xl animate-fade-up flex-col overflow-hidden rounded-2xl border border-line bg-panel shadow-2xl"
      >
        <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-brand-500/15 text-brand-400">
              <Search className="h-3.5 w-3.5" aria-hidden />
            </span>
            <h2 id="search-dialog-title" className="text-xs font-bold uppercase tracking-[0.14em] text-muted">
              Global Search
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="ရှာဖွေမှုကို ပိတ်ရန်"
            className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-elevated px-2 py-1 text-[11px] font-semibold text-muted transition hover:text-body"
          >
            <X className="h-3.5 w-3.5" aria-hidden />
            Esc
          </button>
        </div>

        <div className="border-b border-line px-4 py-3 sm:px-5">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted"
              aria-hidden
            />
            <input
              ref={inputRef}
              type="text"
              role="combobox"
              aria-expanded={hasQuery}
              aria-controls="search-results"
              aria-autocomplete="list"
              aria-activedescendant={activeDescendant}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={handleInputKeyDown}
              placeholder="သင်ခန်းစာ၊ Project၊ AWS Service၊ Career ရှာဖွေရန်…"
              className="w-full rounded-xl border border-line bg-elevated/70 py-3 pl-10 pr-3 text-sm text-body outline-none transition placeholder:text-muted/75 focus:border-brand-500/60 focus:ring-2 focus:ring-brand-500/20"
              autoComplete="off"
              spellCheck={false}
            />
          </div>

          {hasQuery && rawResults.length > 0 && (
            <div className="mt-3">
              <FilterPills
                options={typeOptions}
                value={typeFilter}
                onChange={setTypeFilter}
                ariaLabel="ရှာဖွေမှု အမျိုးအစား စစ်ထုတ်ရန်"
              />
            </div>
          )}
        </div>

        <div ref={listRef} id="search-results" className="min-h-0 flex-1 overflow-y-auto p-2 sm:p-3" role="listbox" aria-label="ရှာဖွေမှု ရလဒ်များ">
          {!hasQuery && (
            <div className="p-2 sm:p-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">လူကြိုက်များသော ရှာဖွေမှုများ</p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {SUGGESTIONS.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => {
                      setQuery(suggestion);
                      inputRef.current?.focus();
                    }}
                    className="rounded-full border border-line bg-elevated px-3 py-1.5 text-xs font-medium text-muted transition hover:border-brand-400/50 hover:text-body"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>

              <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">အမြန်သွားရန်</p>
              <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {QUICK_LINKS.map((link) => (
                  <button
                    key={link.url}
                    type="button"
                    onClick={() => closeAndNavigate(link.url)}
                    className="flex items-center justify-between gap-2 rounded-xl border border-line bg-elevated/50 px-3 py-2.5 text-left text-xs font-semibold text-body transition hover:border-brand-400/50 hover:bg-elevated"
                  >
                    {link.label}
                    <ArrowRight className="h-3.5 w-3.5 text-muted" aria-hidden />
                  </button>
                ))}
              </div>

              <div className="mt-6 rounded-xl border border-line bg-elevated/40 p-3.5 text-xs leading-relaxed text-muted">
                <span className="font-semibold text-body">အကြံပြုချက် — </span>
                မြန်မာစာ သို့မဟုတ် English စကားလုံးများနဲ့ ရှာနိုင်ပါသည်။ ဥပမာ “Glue”, “Window Function”, “Data Lake”,
                “Airflow” သို့မဟုတ် “Certification”။
              </div>
            </div>
          )}

          {hasQuery && rawResults.length === 0 && (
            <div className="flex flex-col items-center justify-center px-4 py-12 text-center">
              <span className="grid h-12 w-12 place-items-center rounded-xl border border-line bg-elevated text-muted">
                <Search className="h-5 w-5" aria-hidden />
              </span>
              <p className="mt-4 text-sm font-bold text-body">“{query.trim()}” အတွက် ရလဒ် မတွေ့ပါ</p>
              <p className="mm mt-1.5 max-w-sm text-xs leading-relaxed text-muted">
                စကားလုံး အနည်းငယ်တိုသုံးကြည့်ပါ၊ သို့မဟုတ် English technical term (ဥပမာ S3, Spark, IAM) နဲ့ ရှာကြည့်ပါ။
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {SUGGESTIONS.slice(0, 5).map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => setQuery(suggestion)}
                    className="rounded-full border border-line bg-elevated px-3 py-1.5 text-xs font-medium text-muted transition hover:border-brand-400/50 hover:text-body"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          {hasQuery && rawResults.length > 0 && ordered.length === 0 && (
            <div className="px-4 py-10 text-center">
              <p className="text-sm font-semibold text-body">ဒီအမျိုးအစားထဲမှာ ရလဒ် မရှိပါ</p>
              <button
                type="button"
                onClick={() => setTypeFilter('all')}
                className="mt-3 rounded-lg border border-line bg-elevated px-3 py-1.5 text-xs font-semibold text-body transition hover:border-brand-400/50"
              >
                အားလုံးပြန်ကြည့်ရန်
              </button>
            </div>
          )}

          {hasQuery &&
            groups.map((group) => (
              <div key={group.type} className="mb-2 last:mb-0">
                <div className="flex items-center justify-between px-2.5 pb-1.5 pt-2">
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                    {searchTypeLabels[group.type]}
                  </span>
                  <span className="text-[10px] tabular-nums text-muted">
                    {group.items.length}
                  </span>
                </div>
                {group.items.map(({ item, index }) => {
                  const Icon = TYPE_ICONS[item.type];
                  const active = index === activeIndex;
                  return (
                    <button
                      key={`${item.type}-${item.id}`}
                      id={`search-opt-${index}`}
                      type="button"
                      role="option"
                      aria-selected={active}
                      title={item.type === 'resource' ? 'Resource Library သို့သွားရန်' : item.title}
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => closeAndNavigate(item.url)}
                      className={cn(
                        'flex w-full items-start gap-3 rounded-xl px-2.5 py-2.5 text-left transition',
                        active ? 'bg-brand-500/10 ring-1 ring-inset ring-brand-500/25' : 'hover:bg-elevated/60',
                      )}
                    >
                      <span className={cn('mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border', TYPE_ICON_CLASSES[item.type])}>
                        <Icon className="h-4 w-4" aria-hidden />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-body">
                          <RichText text={item.title} />
                        </span>
                        <span className="mt-0.5 block truncate text-xs text-muted">
                          <RichText text={item.subtitle} />
                        </span>
                      </span>
                      <span
                        className={cn(
                          'mt-1 hidden shrink-0 items-center gap-1 text-[10px] font-semibold text-muted sm:inline-flex',
                          active && 'text-brand-400',
                        )}
                      >
                        {active ? (
                          <>
                            ဖွင့်ရန် <CornerDownLeft className="h-3 w-3" aria-hidden />
                          </>
                        ) : null}
                      </span>
                    </button>
                  );
                })}
              </div>
            ))}
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-line bg-elevated/40 px-4 py-2.5 text-[11px] text-muted sm:px-5">
          <span className="hidden items-center gap-3 sm:flex">
            <span className="inline-flex items-center gap-1">
              <kbd className="rounded border border-line bg-panel px-1.5 py-0.5 font-mono text-[10px]">↑</kbd>
              <kbd className="rounded border border-line bg-panel px-1.5 py-0.5 font-mono text-[10px]">↓</kbd>
              ရွေးရန်
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="rounded border border-line bg-panel px-1.5 py-0.5 font-mono text-[10px]">Enter</kbd>
              ဖွင့်ရန်
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="rounded border border-line bg-panel px-1.5 py-0.5 font-mono text-[10px]">Esc</kbd>
              ပိတ်ရန်
            </span>
          </span>
          <span className="tabular-nums">
            {hasQuery ? `${rawResults.length} ရလဒ်` : `${SUGGESTIONS.length} အကြံပြုချက်`}
          </span>
        </div>
      </div>
    </div>
  );
}
