import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import SiteLayout from './layouts/SiteLayout.jsx';
import Home from './pages/Home.jsx';
import { ToastProvider } from './context/ToastContext.jsx';

// Secondary pages are code-split; the home page ships in the main bundle.
const About = lazy(() => import('./pages/About.jsx'));
const SponsorAnOrphan = lazy(() => import('./pages/SponsorAnOrphan.jsx'));
const OurChildren = lazy(() => import('./pages/OurChildren.jsx'));
const Education = lazy(() => import('./pages/Education.jsx'));
const EducationProgram = lazy(() => import('./pages/EducationProgram.jsx'));
const AdminReports = lazy(() => import('./pages/AdminReports.jsx'));
const FoundersMessage = lazy(() => import('./pages/FoundersMessage.jsx'));
const Trust = lazy(() => import('./pages/Trust.jsx'));
const Donate = lazy(() => import('./pages/Donate.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));

function LazyPage({ children }) {
  return <Suspense fallback={<div className="page-fallback" />}>{children}</Suspense>;
}

export default function App() {
  return (
    <ToastProvider>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<LazyPage><About /></LazyPage>} />
          <Route path="sponsor-an-orphan" element={<LazyPage><SponsorAnOrphan /></LazyPage>} />
          <Route path="our-children" element={<LazyPage><OurChildren /></LazyPage>} />
          <Route path="education" element={<LazyPage><Education /></LazyPage>} />
          <Route path="education/:slug" element={<LazyPage><EducationProgram /></LazyPage>} />
          <Route path="admin/reports" element={<LazyPage><AdminReports /></LazyPage>} />
          <Route path="founders-message" element={<LazyPage><FoundersMessage /></LazyPage>} />
          <Route path="trust" element={<LazyPage><Trust /></LazyPage>} />
          <Route path="donate" element={<LazyPage><Donate /></LazyPage>} />
          <Route path="contact" element={<LazyPage><Contact /></LazyPage>} />
        </Route>
        <Route path="*" element={<LazyPage><NotFound /></LazyPage>} />
      </Routes>
    </ToastProvider>
  );
}
