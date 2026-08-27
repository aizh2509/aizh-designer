import { Route, Routes } from 'react-router-dom';

import { Layout } from './app/Layout';
import { LandingPage } from './features/landing/LandingPage';
import { SurveyFlow } from './features/survey/SurveyFlow';
import { ReportPage } from './features/report/ReportPage';
import { AboutPage } from './features/about/AboutPage';
import { AdminPage } from './features/admin/AdminPage';
import { UiKitPage } from './features/uikit/UiKitPage';
import { NotFoundPage } from './app/NotFoundPage';

export function App() {
  return (
    <Routes>
      {/* Опрос — отдельный immersive-флоу без общего хрома сайта (PRD §10). */}
      <Route path="/survey" element={<SurveyFlow />} />

      <Route element={<Layout />}>
        <Route index element={<LandingPage />} />
        <Route path="/report" element={<ReportPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/ui-kit" element={<UiKitPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
