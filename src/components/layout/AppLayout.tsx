import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { SearchContext } from '@/components/search/SearchContext';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';

// The command palette (and its search index over all content) loads on demand.
const SearchDialog = lazy(() =>
  import('@/components/search/SearchDialog').then((module) => ({ default: module.SearchDialog })),
);

function PageLoader() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[55vh] flex-col items-center justify-center gap-3 text-muted"
    >
      <span
        className="h-8 w-8 animate-spin rounded-full border-2 border-line border-t-brand-500"
        aria-hidden
      />
      <span className="text-xs font-semibold">စာမျက်နှာ ဖွင့်နေသည်…</span>
    </div>
  );
}

export function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  const openSearch = useCallback(() => setSearchOpen(true), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);
  const closeMobile = useCallback(() => setMobileOpen(false), []);

  const searchValue = useMemo(
    () => ({ openSearch, closeSearch, isSearchOpen: searchOpen }),
    [openSearch, closeSearch, searchOpen],
  );

  // Close the mobile drawer and reset scroll on every route change.
  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [location.pathname]);

  // Global Ctrl/Cmd+K shortcut.
  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  // Warm the search palette module during idle time so Ctrl/Cmd+K feels instant.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      void import('@/components/search/SearchDialog');
    }, 1500);
    return () => window.clearTimeout(timer);
  }, []);

  // Lock page scroll while an overlay is open.
  useEffect(() => {
    document.body.style.overflow = mobileOpen || searchOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen, searchOpen]);

  return (
    <SearchContext.Provider value={searchValue}>
      <div className="min-h-screen bg-surface text-body">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-panel focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-body focus:shadow-lg"
        >
          အဓိကအကြောင်းအရာသို့ ကျော်သွားရန်
        </a>

        <Sidebar mobileOpen={mobileOpen} onClose={closeMobile} />

        <div className="flex min-h-screen flex-col lg:pl-72">
          <Topbar onMenu={() => setMobileOpen(true)} onOpenSearch={openSearch} />

          <main
            id="main-content"
            tabIndex={-1}
            className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 outline-none sm:px-6 lg:px-8 lg:py-8"
          >
            <Suspense fallback={<PageLoader />}>
              <Outlet />
            </Suspense>
          </main>

          <footer className="border-t border-line px-4 py-5 text-center sm:px-6 lg:px-8">
            <p className="text-[11px] leading-relaxed text-muted">
              CloudPath · Cloud Data Engineering Roadmap (Myanmar) · သင့်တိုးတက်မှုများကို ဤစက်၏ Browser
              LocalStorage ထဲတွင်သာ သိမ်းဆည်းထားပါသည်။
            </p>
          </footer>
        </div>

        {searchOpen && (
          <Suspense fallback={null}>
            <SearchDialog open={searchOpen} onClose={closeSearch} />
          </Suspense>
        )}
      </div>
    </SearchContext.Provider>
  );
}
