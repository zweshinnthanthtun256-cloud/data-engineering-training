import { useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Flame, Menu, Moon, Search, Sun } from 'lucide-react';
import { useProgressStore } from '@/store/useProgressStore';
import { computeStreak } from '@/utils/streak';

function getSectionLabel(pathname: string): string {
  if (pathname === '/') return 'Dashboard';
  if (pathname.startsWith('/roadmap')) return 'Roadmap';
  if (pathname.startsWith('/phases') || pathname.startsWith('/lessons')) return 'Roadmap · သင်ခန်းစာ';
  if (pathname.startsWith('/projects')) return 'Projects';
  if (pathname.startsWith('/careers')) return 'Careers';
  if (pathname.startsWith('/certifications')) return 'Certifications';
  if (pathname.startsWith('/timeline')) return '3-Year Timeline';
  if (pathname.startsWith('/resources')) return 'Resources';
  if (pathname.startsWith('/progress')) return 'Progress';
  if (pathname.startsWith('/bookmarks')) return 'Bookmarks';
  return 'CloudPath';
}

export function Topbar({
  onMenu,
  onOpenSearch,
}: {
  onMenu: () => void;
  onOpenSearch: () => void;
}) {
  const location = useLocation();
  const theme = useProgressStore((state) => state.theme);
  const toggleTheme = useProgressStore((state) => state.toggleTheme);
  const activity = useProgressStore((state) => state.activity);
  const streak = useMemo(() => computeStreak(activity), [activity]);
  const sectionLabel = getSectionLabel(location.pathname);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-surface/85 backdrop-blur-xl">
      <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            type="button"
            onClick={onMenu}
            aria-label="Navigation menu ဖွင့်ရန်"
            className="rounded-lg border border-line bg-panel p-2 text-muted transition hover:text-body lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden />
          </button>
          <div className="min-w-0">
            <p className="hidden text-[10px] font-semibold uppercase tracking-[0.14em] text-muted sm:block">
              CloudPath
            </p>
            <p className="truncate text-sm font-bold text-body sm:text-[15px]">{sectionLabel}</p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="ရှာဖွေရန် (Ctrl + K)"
            className="group inline-flex items-center gap-2 rounded-xl border border-line bg-panel px-2.5 py-2 text-sm text-muted shadow-sm transition hover:border-brand-400/50 hover:text-body sm:px-3"
          >
            <Search className="h-4 w-4 shrink-0" aria-hidden />
            <span className="hidden text-xs font-medium sm:inline">ရှာဖွေရန်…</span>
            <kbd className="ml-1 hidden rounded-md border border-line bg-elevated px-1.5 py-0.5 font-mono text-[10px] font-semibold text-muted lg:inline-block">
              Ctrl K
            </kbd>
          </button>

          <Link
            to="/progress"
            aria-label={`လက်ရှိ ဆက်တိုက်သင်ယူမှု ${streak.current} ရက်`}
            title={`လက်ရှိ ဆက်တိုက်သင်ယူမှု ${streak.current} ရက် · စုစုပေါင်း ${streak.totalActiveDays} ရက်`}
            className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-panel px-2.5 py-2 text-xs font-bold text-body shadow-sm transition hover:border-amber-400/50"
          >
            <Flame
              className={streak.current > 0 ? 'h-4 w-4 text-amber-500' : 'h-4 w-4 text-muted'}
              aria-hidden
            />
            <span className="tabular-nums">{streak.current}</span>
            <span className="hidden text-[11px] font-medium text-muted sm:inline">ရက်ဆက်</span>
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Light theme သို့ ပြောင်းရန်' : 'Dark theme သို့ ပြောင်းရန်'}
            title={theme === 'dark' ? 'Light theme သို့ ပြောင်းရန်' : 'Dark theme သို့ ပြောင်းရန်'}
            className="rounded-xl border border-line bg-panel p-2 text-muted shadow-sm transition hover:border-brand-400/50 hover:text-brand-400"
          >
            {theme === 'dark' ? <Sun className="h-[18px] w-[18px]" aria-hidden /> : <Moon className="h-[18px] w-[18px]" aria-hidden />}
          </button>
        </div>
      </div>
    </header>
  );
}
