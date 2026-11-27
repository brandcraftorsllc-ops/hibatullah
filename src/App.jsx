import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import SiteLayout from './layouts/SiteLayout.jsx';
import Home from './pages/Home.jsx';
import { ToastProvider } from './context/ToastContext.jsx';

// Secondary pages are code-split; the home page ships in the main bundle.
const About = lazy(() => import('./pages/About.jsx'));
const SponsorAnOrphan = lazy(() => import('./pages/SponsorAnOrphan.jsx'));
const OurChildren = lazy(() => import('./pages/OurChildren.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));

export default function App() {
  return (
    <ToastProvider>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<Home />} />
          <Route
            path="about"
            element={
              <Suspense fallback={<div className="page-fallback" />}>
                <About />
              </Suspense>
            }
          />
          <Route
            path="sponsor-an-orphan"
            element={
              <Suspense fallback={<div className="page-fallback" />}>
                <SponsorAnOrphan />
              </Suspense>
            }
          />
          <Route
            path="our-children"
            element={
              <Suspense fallback={<div className="page-fallback" />}>
                <OurChildren />
              </Suspense>
            }
          />
        </Route>
        {/* Like the reference, the 404 screen renders without the site chrome. */}
        <Route
          path="*"
          element={
            <Suspense fallback={<div className="page-fallback" />}>
              <NotFound />
            </Suspense>
          }
        />
      </Routes>
    </ToastProvider>
  );
}
