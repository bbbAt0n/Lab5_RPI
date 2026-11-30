import { Suspense, lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { NAV_SECTIONS } from '../data/navigation';
import { StartPage } from '../pages/StartPage';

const PlaceholderPage = lazy(() =>
  import('../pages/PlaceholderPage').then((module) => ({
    default: module.PlaceholderPage,
  }))
);

export function AppRoutes() {
  const secondarySections = NAV_SECTIONS.filter((s) => s.path !== '/');

  return (
    <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<StartPage />} />
        {secondarySections.map((section) => (
          <Route
            key={section.id}
            path={section.path}
            element={<PlaceholderPage section={section} />}
          />
        ))}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}
