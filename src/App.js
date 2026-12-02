import React, { Suspense, lazy, useLayoutEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import ClassicPortfolio from './pages/ClassicPortfolio';
import Csc424 from './pages/Csc424';
import SitePulse from './pages/SitePulse';

const InteractivePortfolio = lazy(() => import('./interactive/InteractivePortfolio'));

const TITLES = {
  '/': 'Sushant Aryal | AI Engineer and CS Student at Southern Miss',
  '/classic': 'Sushant Aryal | Experience, Projects and Research',
  '/interactive': 'Sushant Aryal | Interactive 3D Portfolio',
  '/csc424': 'Sushant Aryal | CSC 424 Capstone',
  '/sitepulse': 'Team SitePulse',
};

function ScrollToTop() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    document.title = TITLES[pathname] || 'Sushant Aryal';
  }, [pathname]);
  return null;
}

function InteractiveLoading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-bg">
      <p className="font-mono text-accent text-sm tracking-[0.3em] uppercase">Loading level…</p>
    </div>
  );
}

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/classic" element={<ClassicPortfolio />} />
        <Route path="/csc424" element={<Csc424 />} />
        <Route path="/sitepulse" element={<SitePulse />} />
        <Route
          path="/interactive"
          element={
            <Suspense fallback={<InteractiveLoading />}>
              <InteractivePortfolio />
            </Suspense>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
