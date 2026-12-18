import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { SiteDataProvider } from './context/SiteDataContext';
import { LanguageProvider } from './context/LanguageContext';
import PublicSite from './pages/PublicSite';

const AdminLogin = lazy(() => import('./pages/AdminLogin'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));

function AdminRouteFallback() {
  return (
    <div className="min-h-screen bg-[#061324] flex flex-col items-center justify-center gap-3 text-white">
      <Loader2 className="w-8 h-8 text-[#D4AF37] animate-spin" />
      <p className="text-xs font-semibold text-amber-200/90 uppercase tracking-widest">
        Loading Admin Portal...
      </p>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <SiteDataProvider>
        <BrowserRouter>
          <Suspense fallback={<AdminRouteFallback />}>
            <Routes>
              <Route path="/" element={<PublicSite />} />
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </SiteDataProvider>
    </LanguageProvider>
  );
}
