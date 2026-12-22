import { lazy, useEffect } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { useProgressStore } from '@/store/useProgressStore';

// Route-level code splitting keeps the initial shell small; each page's data and
// heavy dependencies (charts, diagrams) load only when that route is visited.
const DashboardPage = lazy(() =>
  import('@/pages/DashboardPage').then((module) => ({ default: module.DashboardPage })),
);
const RoadmapPage = lazy(() =>
  import('@/pages/RoadmapPage').then((module) => ({ default: module.RoadmapPage })),
);
const PhasePage = lazy(() =>
  import('@/pages/PhasePage').then((module) => ({ default: module.PhasePage })),
);
const LessonPage = lazy(() =>
  import('@/pages/LessonPage').then((module) => ({ default: module.LessonPage })),
);
const ProjectsPage = lazy(() =>
  import('@/pages/ProjectsPage').then((module) => ({ default: module.ProjectsPage })),
);
const ProjectDetailPage = lazy(() =>
  import('@/pages/ProjectDetailPage').then((module) => ({ default: module.ProjectDetailPage })),
);
const CareersPage = lazy(() =>
  import('@/pages/CareersPage').then((module) => ({ default: module.CareersPage })),
);
const CertificationsPage = lazy(() =>
  import('@/pages/CertificationsPage').then((module) => ({ default: module.CertificationsPage })),
);
const TimelinePage = lazy(() =>
  import('@/pages/TimelinePage').then((module) => ({ default: module.TimelinePage })),
);
const ResourcesPage = lazy(() =>
  import('@/pages/ResourcesPage').then((module) => ({ default: module.ResourcesPage })),
);
const ProgressPage = lazy(() =>
  import('@/pages/ProgressPage').then((module) => ({ default: module.ProgressPage })),
);
const BookmarksPage = lazy(() =>
  import('@/pages/BookmarksPage').then((module) => ({ default: module.BookmarksPage })),
);
const NotFoundPage = lazy(() =>
  import('@/pages/NotFoundPage').then((module) => ({ default: module.NotFoundPage })),
);

const THEME_COLORS: Record<'dark' | 'light', string> = {
  dark: '#080d18',
  light: '#f4f6fa',
};

/** Keeps the `<html>` class, color-scheme and browser toolbar color in sync with the store theme. */
function ThemeSync() {
  const theme = useProgressStore((state) => state.theme);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.style.colorScheme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', THEME_COLORS[theme]);
  }, [theme]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeSync />
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="roadmap" element={<RoadmapPage />} />
          <Route path="phases/:phaseId" element={<PhasePage />} />
          <Route path="lessons/:lessonId" element={<LessonPage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="projects/:projectId" element={<ProjectDetailPage />} />
          <Route path="careers" element={<CareersPage />} />
          <Route path="certifications" element={<CertificationsPage />} />
          <Route path="timeline" element={<TimelinePage />} />
          <Route path="resources" element={<ResourcesPage />} />
          <Route path="progress" element={<ProgressPage />} />
          <Route path="bookmarks" element={<BookmarksPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
