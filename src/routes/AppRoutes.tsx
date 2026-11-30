import { Navigate, Route, Routes } from 'react-router-dom';
import { NAV_SECTIONS } from '../data/navigation';
import { StartPage } from '../pages/StartPage';
import { PlaceholderPage } from '../pages/PlaceholderPage';

export function AppRoutes() {
  const secondarySections = NAV_SECTIONS.filter((s) => s.path !== '/');

  return (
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
  );
}
