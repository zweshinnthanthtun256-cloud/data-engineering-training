import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  BookmarkX,
  Clock,
  Layers,
  Map as MapIcon,
  NotebookPen,
  Search,
  StickyNote,
  Trash2,
} from 'lucide-react';
import type { Lesson } from '@/types/content';
import { lessonMap } from '@/data/lessons';
import { phaseMap } from '@/data/phases';
import { useProgressStore } from '@/store/useProgressStore';
import { cn } from '@/utils/cn';
import {
  Badge,
  EmptyState,
  LevelBadge,
  PageHeader,
  PriorityBadge,
  RichText,
  SearchField,
  StatusBadge,
} from '@/components/ui';

type TabKey = 'bookmarks' | 'notes';

interface SavedLesson {
  lesson: Lesson;
  savedAt: number;
}

function orderByLesson<T extends { lesson: Lesson }>(items: T[]): T[] {
  return [...items].sort((a, b) => a.lesson.order - b.lesson.order);
}

function PhaseLine({ lesson }: { lesson: Lesson }) {
  const phase = phaseMap[lesson.phaseId];
  return (
    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-muted">
      <Layers className="h-3.5 w-3.5 text-brand-400" aria-hidden />
      Phase {String(phase?.number ?? 0).padStart(2, '0')} · {phase?.titleEn ?? 'Roadmap'}
    </span>
  );
}

export function BookmarksPage() {
  const bookmarks = useProgressStore((state) => state.bookmarks);
  const notes = useProgressStore((state) => state.notes);
  const lessonStatus = useProgressStore((state) => state.lessonStatus);
  const toggleBookmark = useProgressStore((state) => state.toggleBookmark);
  const setNote = useProgressStore((state) => state.setNote);

  const [tab, setTab] = useState<TabKey>('bookmarks');
  const [query, setQuery] = useState('');
  const [confirmClearNoteId, setConfirmClearNoteId] = useState<string | null>(null);

  // Ignore unknown / stale IDs so removed or renamed lessons never break the page.
  const bookmarkedLessons = useMemo<SavedLesson[]>(() => {
    const seen = new Set<string>();
    const items: SavedLesson[] = [];
    bookmarks.forEach((id, index) => {
      if (seen.has(id)) return;
      seen.add(id);
      const lesson = lessonMap[id];
      if (lesson) items.push({ lesson, savedAt: index });
    });
    return orderByLesson(items);
  }, [bookmarks]);

  const notedLessons = useMemo<SavedLesson[]>(() => {
    const items: SavedLesson[] = [];
    for (const [lessonId, note] of Object.entries(notes)) {
      if (note.trim().length === 0) continue;
      const lesson = lessonMap[lessonId];
      if (lesson) items.push({ lesson, savedAt: 0 });
    }
    return orderByLesson(items);
  }, [notes]);

  const invalidBookmarkCount = bookmarks.length - bookmarkedLessons.length;

  const normalizedQuery = query.trim().toLowerCase();

  const visibleBookmarks = useMemo(() => {
    if (!normalizedQuery) return bookmarkedLessons;
    return bookmarkedLessons.filter(({ lesson }) => {
      const haystack = [
        lesson.title,
        lesson.titleEn,
        lesson.summary,
        lesson.topics?.join(' ') ?? '',
        notes[lesson.id] ?? '',
        phaseMap[lesson.phaseId]?.titleEn ?? '',
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [bookmarkedLessons, normalizedQuery, notes]);

  const visibleNotes = useMemo(() => {
    if (!normalizedQuery) return notedLessons;
    return notedLessons.filter(({ lesson }) => {
      const haystack = [
        lesson.title,
        lesson.titleEn,
        notes[lesson.id] ?? '',
        phaseMap[lesson.phaseId]?.titleEn ?? '',
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [notedLessons, normalizedQuery, notes]);

  const currentCount = tab === 'bookmarks' ? bookmarkedLessons.length : notedLessons.length;
  const visibleCount = tab === 'bookmarks' ? visibleBookmarks.length : visibleNotes.length;

  const statusSummary = useMemo(() => {
    const summary = { completed: 0, inProgress: 0, notStarted: 0 };
    for (const { lesson } of bookmarkedLessons) {
      const status = lessonStatus[lesson.id] ?? 'not-started';
      if (status === 'completed') summary.completed += 1;
      else if (status === 'in-progress') summary.inProgress += 1;
      else summary.notStarted += 1;
    }
    return summary;
  }, [bookmarkedLessons, lessonStatus]);

  const clearNote = (lessonId: string) => {
    setNote(lessonId, '');
    setConfirmClearNoteId((current) => (current === lessonId ? null : current));
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="SAVED FOR LATER"
        title="Bookmarks နှင့် ကိုယ်ပိုင် Notes"
        description="နောက်မှ ပြန်ဖတ်လိုသော သင်ခန်းစာများကို Bookmark တွင် သိမ်းထားပြီး သင်ရေးမှတ်ထားသော Note များကို တစ်နေရာတည်းမှ ပြန်လည်ကြည့်ရှုနိုင်ပါသည်။ အားလုံးကို ဤ Browser ထဲတွင်သာ သိမ်းဆည်းထားသည်။"
        actions={
          <>
            <Link to="/roadmap" className="btn-secondary px-4 py-2.5">
              <MapIcon className="h-4 w-4" aria-hidden />
              Roadmap ကြည့်ရန်
            </Link>
            <Link to="/progress" className="btn-primary px-4 py-2.5">
              တိုးတက်မှု ကြည့်ရန်
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </>
        }
      />

      {/* Summary strip */}
      <section aria-label="သိမ်းဆည်းထားမှု အကျဉ်းချုပ်" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <div className="card flex items-center gap-4 p-4 sm:p-5">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-amber-500/25 bg-amber-500/10 text-amber-500">
            <Bookmark className="h-5 w-5" aria-hidden />
          </span>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">Bookmark ထားသော သင်ခန်းစာ</p>
            <p className="mt-0.5 text-2xl font-extrabold tabular-nums tracking-tight text-body">{bookmarkedLessons.length}</p>
          </div>
        </div>
        <div className="card flex items-center gap-4 p-4 sm:p-5">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-violet-500/25 bg-violet-500/10 text-violet-500">
            <StickyNote className="h-5 w-5" aria-hidden />
          </span>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">Note ရေးထားသော သင်ခန်းစာ</p>
            <p className="mt-0.5 text-2xl font-extrabold tabular-nums tracking-tight text-body">{notedLessons.length}</p>
          </div>
        </div>
        <div className="card flex items-center gap-4 p-4 sm:p-5">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-500">
            <Bookmark className="h-5 w-5" aria-hidden />
          </span>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">Bookmark ထဲက ပြီးစီးပြီး</p>
            <p className="mt-0.5 text-2xl font-extrabold tabular-nums tracking-tight text-body">
              {statusSummary.completed}
              <span className="text-base font-semibold text-muted">/{bookmarkedLessons.length}</span>
            </p>
          </div>
        </div>
        <div className="card flex items-center gap-4 p-4 sm:p-5">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-brand-500/25 bg-brand-500/10 text-brand-400">
            <Bookmark className="h-5 w-5" aria-hidden />
          </span>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">သင်နေဆဲ / မစသေးပါ</p>
            <p className="mt-0.5 text-2xl font-extrabold tabular-nums tracking-tight text-body">
              {statusSummary.inProgress}
              <span className="text-base font-semibold text-muted"> / {statusSummary.notStarted}</span>
            </p>
          </div>
        </div>
      </section>

      {/* Tabs + search */}
      <section className="card space-y-4 p-4 sm:p-5" aria-label="Bookmarks နှင့် Notes ကြည့်ရှုရန်">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div role="tablist" aria-label="သိမ်းဆည်းထားမှု အမျိုးအစား" className="inline-flex w-full rounded-xl border border-line bg-elevated/70 p-1 sm:w-auto">
            {(
              [
                { key: 'bookmarks', label: 'Bookmarks', icon: Bookmark, count: bookmarkedLessons.length },
                { key: 'notes', label: 'Notes', icon: NotebookPen, count: notedLessons.length },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const active = tab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  id={`saved-tab-${item.key}`}
                  aria-selected={active}
                  aria-controls={`saved-panel-${item.key}`}
                  onClick={() => {
                    setTab(item.key);
                    setConfirmClearNoteId(null);
                  }}
                  className={cn(
                    'inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition sm:flex-none',
                    active
                      ? 'bg-panel text-body shadow-sm ring-1 ring-line'
                      : 'text-muted hover:text-body',
                  )}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden />
                  {item.label}
                  <span
                    className={cn(
                      'rounded-full px-1.5 py-px text-[10px] font-bold tabular-nums',
                      active ? 'bg-brand-500/15 text-brand-500 dark:text-brand-300' : 'bg-panel text-muted',
                    )}
                  >
                    {item.count}
                  </span>
                </button>
              );
            })}
          </div>

          <SearchField
            value={query}
            onChange={setQuery}
            placeholder={
              tab === 'bookmarks'
                ? 'Bookmark ထဲက သင်ခန်းစာ၊ Note သို့မဟုတ် Phase ဖြင့် ရှာပါ…'
                : 'Note ထဲက စာသား သို့မဟုတ် သင်ခန်းစာအမည်ဖြင့် ရှာပါ…'
            }
            ariaLabel={tab === 'bookmarks' ? 'Bookmark ထားသော သင်ခန်းစာများ ရှာဖွေရန်' : 'Note များ ရှာဖွေရန်'}
            className="w-full lg:max-w-md"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 text-xs text-muted">
          <span>
            {normalizedQuery ? (
              <>
                ရှာဖွေမှုနှင့် ကိုက်ညီသည် <span className="font-bold text-body">{visibleCount}</span> / {currentCount} ခု
              </>
            ) : (
              <>
                စုစုပေါင်း <span className="font-bold text-body">{currentCount}</span> ခု · သင်ခန်းစာအစဉ်အတိုင်း စီထားသည်
              </>
            )}
          </span>
          {normalizedQuery && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="inline-flex items-center gap-1.5 font-semibold text-brand-400 transition hover:text-brand-300"
            >
              <Search className="h-3.5 w-3.5" aria-hidden />
              ရှာဖွေမှု ရှင်းလင်းရန်
            </button>
          )}
        </div>
      </section>

      {tab === 'bookmarks' ? (
        <div
          id="saved-panel-bookmarks"
          role="tabpanel"
          aria-labelledby="saved-tab-bookmarks"
          className="animate-fade-in space-y-4"
        >
          {bookmarkedLessons.length === 0 ? (
            <EmptyState
              icon={Bookmark}
              title="Bookmark ထားသော သင်ခန်းစာ မရှိသေးပါ"
              description="သင်ခန်းစာတစ်ခုကို ဖတ်နေစဉ် “Bookmark လုပ်ရန်” ကို နှိပ်ထားပါ။ နောက်မှ ပြန်ဖတ်လိုသော သင်ခန်းစာများကို ဒီနေရာမှာ စုစည်းတွေ့ရမည်။"
              action={
                <Link to="/roadmap" className="btn-primary px-4 py-2.5">
                  <MapIcon className="h-4 w-4" aria-hidden />
                  Roadmap ကြည့်ပြီး သင်ခန်းစာ ရွေးပါ
                </Link>
              }
            />
          ) : visibleBookmarks.length === 0 ? (
            <EmptyState
              icon={Search}
              title="ရှာဖွေမှုနှင့် ကိုက်ညီသော Bookmark မတွေ့ပါ"
              description="အခြား စကားလုံးတစ်ခုဖြင့် ရှာကြည့်ပါ သို့မဟုတ် ရှာဖွေမှုကို ရှင်းလင်းပါ။"
              action={
                <button type="button" className="btn-secondary" onClick={() => setQuery('')}>
                  ရှာဖွေမှု ရှင်းလင်းရန်
                </button>
              }
            />
          ) : (
            <>
              <ul className="grid gap-4 lg:grid-cols-2">
                {visibleBookmarks.map(({ lesson }) => {
                  const status = lessonStatus[lesson.id] ?? 'not-started';
                  const note = notes[lesson.id]?.trim() ?? '';
                  return (
                    <li key={lesson.id}>
                      <article
                        className={cn(
                          'card card-hover flex h-full flex-col p-4 sm:p-5',
                          status === 'completed' && 'border-emerald-500/25',
                        )}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0 space-y-1.5">
                            <PhaseLine lesson={lesson} />
                            <h2 className="text-[15px] font-bold leading-[1.65] text-body">
                              <Link to={`/lessons/${lesson.id}`} className="transition hover:text-brand-400">
                                <RichText text={lesson.title} />
                              </Link>
                            </h2>
                            <p className="text-xs font-medium leading-relaxed text-muted">{lesson.titleEn}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => toggleBookmark(lesson.id)}
                            aria-label={`${lesson.titleEn} ကို Bookmark မှ ဖယ်ရှားရန်`}
                            title="Bookmark မှ ဖယ်ရှားရန်"
                            className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-600 transition hover:border-rose-500/40 hover:bg-rose-500/10 hover:text-rose-500 dark:text-amber-300"
                          >
                            <BookmarkX className="h-4 w-4" aria-hidden />
                          </button>
                        </div>

                        <p className="mm mt-2.5 line-clamp-2 text-sm leading-[1.85] text-muted">
                          <RichText text={lesson.summary} />
                        </p>

                        <div className="mt-3 flex flex-wrap items-center gap-1.5">
                          <StatusBadge status={status} kind="lesson" />
                          <LevelBadge level={lesson.level} />
                          <PriorityBadge priority={lesson.priority} />
                          <Badge tone="slate" icon={Clock}>
                            {lesson.duration}
                          </Badge>
                        </div>

                        {note.length > 0 && (
                          <div className="mt-4 rounded-xl border border-violet-500/20 bg-violet-500/[0.05] p-3">
                            <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-violet-600 dark:text-violet-300">
                              <StickyNote className="h-3 w-3" aria-hidden />
                              သင့် Note
                            </p>
                            <p className="mm mt-1.5 line-clamp-3 whitespace-pre-line text-[13px] leading-[1.85] text-body/90">
                              {note}
                            </p>
                          </div>
                        )}

                        <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
                          <Link
                            to={`/lessons/${lesson.id}`}
                            className="btn-primary flex-1 justify-center px-3.5 py-2 text-xs"
                          >
                            သင်ခန်းစာ ဆက်ဖတ်ရန်
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                          </Link>
                          <button
                            type="button"
                            onClick={() => toggleBookmark(lesson.id)}
                            className="btn-secondary px-3.5 py-2 text-xs"
                          >
                            <BookmarkX className="h-3.5 w-3.5" aria-hidden />
                            ဖယ်ရှားရန်
                          </button>
                        </div>
                      </article>
                    </li>
                  );
                })}
              </ul>
              {invalidBookmarkCount > 0 && (
                <p className="mm rounded-xl border border-dashed border-line bg-elevated/40 px-4 py-3 text-xs leading-relaxed text-muted">
                  မမှန်ကန်သော Bookmark ID {invalidBookmarkCount} ခုကို လျစ်လျူရှုထားသည်။ သင်ခန်းစာစာရင်း ပြောင်းလဲမှုကြောင့် ဖြစ်နိုင်ပြီး
                  သင့်တိုးတက်မှုကို ထိခိုက်စေမည် မဟုတ်ပါ။
                </p>
              )}
            </>
          )}
        </div>
      ) : (
        <div
          id="saved-panel-notes"
          role="tabpanel"
          aria-labelledby="saved-tab-notes"
          className="animate-fade-in space-y-4"
        >
          {notedLessons.length === 0 ? (
            <EmptyState
              icon={NotebookPen}
              title="Note ရေးထားသော သင်ခန်းစာ မရှိသေးပါ"
              description="သင်ခန်းစာတစ်ခုရဲ့ အောက်ဆုံးမှာ “ကိုယ်ပိုင် Note” ကို ဖြည့်ပါ။ သင်နားလည်တာကို ကိုယ်ပိုင်စကားနဲ့ ပြန်ရေးခြင်းက မှတ်ဉာဏ်မှာ ပိုကြာကြာကျန်စေပါတယ်။"
              action={
                <Link to="/roadmap" className="btn-primary px-4 py-2.5">
                  <MapIcon className="h-4 w-4" aria-hidden />
                  သင်ခန်းစာ ရွေးပြီး Note ရေးပါ
                </Link>
              }
            />
          ) : visibleNotes.length === 0 ? (
            <EmptyState
              icon={Search}
              title="ရှာဖွေမှုနှင့် ကိုက်ညီသော Note မတွေ့ပါ"
              description="Note ထဲက စကားလုံး သို့မဟုတ် သင်ခန်းစာအမည်ဖြင့် ထပ်ရှာကြည့်ပါ။"
              action={
                <button type="button" className="btn-secondary" onClick={() => setQuery('')}>
                  ရှာဖွေမှု ရှင်းလင်းရန်
                </button>
              }
            />
          ) : (
            <ul className="space-y-4">
              {visibleNotes.map(({ lesson }) => {
                const note = notes[lesson.id] ?? '';
                const wordCount = note.trim() ? note.trim().split(/\s+/).length : 0;
                const confirming = confirmClearNoteId === lesson.id;
                return (
                  <li key={lesson.id}>
                    <article className="card p-4 sm:p-5">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div className="min-w-0">
                          <PhaseLine lesson={lesson} />
                          <h2 className="mt-1 text-[15px] font-bold leading-[1.65] text-body">
                            <Link to={`/lessons/${lesson.id}`} className="transition hover:text-brand-400">
                              <RichText text={lesson.title} />
                            </Link>
                          </h2>
                          <p className="mt-0.5 text-xs font-medium text-muted">{lesson.titleEn}</p>
                        </div>
                        <div className="flex shrink-0 flex-wrap items-center gap-2">
                          <StatusBadge status={lessonStatus[lesson.id] ?? 'not-started'} kind="lesson" />
                          <Link
                            to={`/lessons/${lesson.id}`}
                            className="btn-secondary px-3 py-2 text-xs"
                          >
                            သင်ခန်းစာဖွင့်ရန်
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                          </Link>
                        </div>
                      </div>

                      <div className="mt-4 rounded-xl border border-line bg-elevated/40 p-4">
                        <p className="mm whitespace-pre-line text-sm leading-[1.95] text-body/90">{note}</p>
                        <p className="mt-3 border-t border-line pt-2.5 text-[11px] text-muted">
                          {wordCount} လုံး · {note.length} characters
                        </p>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center justify-end gap-2">
                        {!confirming ? (
                          <button
                            type="button"
                            onClick={() => setConfirmClearNoteId(lesson.id)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-panel px-3 py-2 text-xs font-semibold text-muted transition hover:border-rose-500/40 hover:text-rose-500"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden />
                            Note ဖျက်ရန်
                          </button>
                        ) : (
                          <div
                            role="alertdialog"
                            aria-label="Note ဖျက်ရန် အတည်ပြုခြင်း"
                            className="flex flex-wrap items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/[0.06] p-2.5"
                          >
                            <span className="mm text-xs font-semibold text-rose-800 dark:text-rose-200">
                              ဒီ Note ကို ဖျက်မှာ သေချာပါသလား?
                            </span>
                            <button
                              type="button"
                              onClick={() => clearNote(lesson.id)}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-rose-500"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden />
                              ဟုတ်ကဲ့၊ ဖျက်ပါ
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmClearNoteId(null)}
                              className="btn-secondary px-3 py-1.5 text-xs"
                            >
                              မလုပ်တော့ပါ
                            </button>
                          </div>
                        )}
                      </div>
                    </article>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
