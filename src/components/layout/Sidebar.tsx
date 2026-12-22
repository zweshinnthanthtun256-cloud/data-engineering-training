import { useEffect, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Bookmark,
  CalendarRange,
  Cloud,
  Compass,
  FolderKanban,
  LayoutDashboard,
  Library,
  Map as MapIcon,
  X,
  type LucideIcon,
} from 'lucide-react';
import { useProgressStore } from '@/store/useProgressStore';
import { lessons } from '@/data/lessons';
import { percent } from '@/utils/format';
import { cn } from '@/utils/cn';
import { ProgressBar } from '@/components/ui';

interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    title: 'လေ့လာသင်ယူရန်',
    items: [
      { to: '/', label: 'Dashboard', icon: LayoutDashboard },
      { to: '/roadmap', label: 'Roadmap', icon: MapIcon },
      { to: '/projects', label: 'Projects', icon: FolderKanban },
      { to: '/resources', label: 'Resources', icon: Library },
    ],
  },
  {
    title: 'အသက်မွေးဝမ်းကြောင်း',
    items: [
      { to: '/careers', label: 'Careers', icon: Compass },
      { to: '/certifications', label: 'Certifications', icon: BadgeCheck },
      { to: '/timeline', label: '3-Year Timeline', icon: CalendarRange },
    ],
  },
  {
    title: 'တိုးတက်မှု စောင့်ကြည့်ရန်',
    items: [
      { to: '/progress', label: 'Progress', icon: BarChart3 },
      { to: '/bookmarks', label: 'Bookmarks', icon: Bookmark },
    ],
  },
];

function isNavActive(to: string, pathname: string): boolean {
  if (to === '/') return pathname === '/';
  if (to === '/roadmap') {
    return (
      pathname.startsWith('/roadmap') ||
      pathname.startsWith('/phases') ||
      pathname.startsWith('/lessons')
    );
  }
  if (to === '/projects') return pathname.startsWith('/projects');
  return pathname === to || pathname.startsWith(`${to}/`);
}

export function Sidebar({
  mobileOpen,
  onClose,
}: {
  mobileOpen: boolean;
  onClose: () => void;
}) {
  const location = useLocation();
  const lessonStatus = useProgressStore((state) => state.lessonStatus);
  const bookmarkCount = useProgressStore((state) => state.bookmarks.length);

  const completedLessons = useMemo(
    () => lessons.filter((lesson) => lessonStatus[lesson.id] === 'completed').length,
    [lessonStatus],
  );
  const overallPercent = percent(completedLessons, lessons.length);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [mobileOpen, onClose]);

  return (
    <>
      {mobileOpen && (
        <button
          type="button"
          aria-label="Navigation menu ပိတ်ရန်"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        aria-label="Main navigation"
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-line bg-panel transition-transform duration-300 ease-out lg:translate-x-0',
          mobileOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full',
        )}
      >
        <div className="flex h-16 shrink-0 items-center justify-between gap-3 border-b border-line px-4">
          <Link to="/" className="group flex min-w-0 items-center gap-2.5" onClick={onClose}>
            <span className="relative grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-brand-500 via-sky-500 to-violet-600 text-white shadow-lg shadow-brand-500/20">
              <Cloud className="h-5 w-5" aria-hidden />
              <span className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-panel" aria-hidden />
            </span>
            <span className="min-w-0">
              <span className="block text-[17px] font-extrabold leading-tight tracking-tight text-body">
                Cloud<span className="text-brand-400">Path</span>
              </span>
              <span className="block truncate text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                Cloud Data Engineering
              </span>
            </span>
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Navigation menu ပိတ်ရန်"
            className="rounded-lg p-2 text-muted transition hover:bg-elevated hover:text-body lg:hidden"
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-3 py-5">
          <nav aria-label="CloudPath sections" className="space-y-6">
            {NAV_GROUPS.map((group) => (
              <div key={group.title}>
                <p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-muted/80">
                  {group.title}
                </p>
                <ul className="space-y-1">
                  {group.items.map((item) => {
                    const active = isNavActive(item.to, location.pathname);
                    const Icon = item.icon;
                    return (
                      <li key={item.to}>
                        <Link
                          to={item.to}
                          onClick={onClose}
                          aria-current={active ? 'page' : undefined}
                          className={cn(
                            'group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition',
                            active
                              ? 'bg-brand-500/10 text-body ring-1 ring-inset ring-brand-500/25'
                              : 'text-muted hover:bg-elevated hover:text-body',
                          )}
                        >
                          <span
                            className={cn(
                              'grid h-8 w-8 shrink-0 place-items-center rounded-lg border transition',
                              active
                                ? 'border-brand-500/25 bg-brand-500/15 text-brand-400'
                                : 'border-transparent bg-elevated/60 text-muted group-hover:text-body',
                            )}
                          >
                            <Icon className="h-4 w-4" aria-hidden />
                          </span>
                          <span className="min-w-0 flex-1 truncate">{item.label}</span>
                          {item.to === '/bookmarks' && bookmarkCount > 0 && (
                            <span className="rounded-full border border-line bg-elevated px-2 py-0.5 text-[10px] font-bold tabular-nums text-muted">
                              {bookmarkCount}
                            </span>
                          )}
                          {active && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" aria-hidden />}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="shrink-0 border-t border-line p-3">
          <div className="rounded-xl border border-line bg-elevated/60 p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-body">သင်ခန်းစာ တိုးတက်မှု</span>
              <span className="text-xs font-bold tabular-nums text-brand-400">{overallPercent}%</span>
            </div>
            <ProgressBar value={overallPercent} size="sm" className="mt-2" ariaLabel="သင်ခန်းစာ တိုးတက်မှု" />
            <div className="mt-2 flex items-center justify-between gap-2">
              <span className="text-[11px] text-muted">
                {completedLessons} / {lessons.length} ပြီးစီး
              </span>
              <Link
                to="/progress"
                onClick={onClose}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand-400 transition hover:text-brand-300"
              >
                အသေးစိတ်
                <ArrowRight className="h-3 w-3" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
