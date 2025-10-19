import { BrowserRouter, Routes, Route } from 'react-router-dom';

import { LanguageProvider } from '@/i18n/provider';
import Home from '@/pages/home';

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <Routes>
          <Route path="/:lang?">
            <Route index element={<Home />} />
          </Route>
        </Routes>
      </LanguageProvider>
    </BrowserRouter>
  );
}
