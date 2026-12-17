import { BrowserRouter, Navigate, Route, Routes } from 'react-router';

import { ROUTES } from '@/constants/routes.js';
import MainLayout from '@/layouts/MainLayout/MainLayout.jsx';
import CountryDetails from '@/pages/CountryDetails/CountryDetails.jsx';
import Dashboard from '@/pages/Dashboard/Dashboard.jsx';
import NotFound from '@/pages/NotFound/NotFound.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path={ROUTES.HOME} element={<Dashboard />} />
          <Route path={ROUTES.COUNTRY_DETAILS} element={<CountryDetails />} />
          <Route
            path={ROUTES.COUNTRY_BASE}
            element={<Navigate to={ROUTES.HOME} replace />}
          />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
