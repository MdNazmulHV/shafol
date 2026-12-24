import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Layout from '@/components/Layout';
import ScrollToTop from '@/components/ScrollToTop';
import { useLanguage } from '@/hooks/useLanguage';
import { applyPageMeta } from '@/lib/pageMeta';
import Home from '@/pages/Home';

const Services = lazy(() => import('@/pages/Services'));
const Pricing = lazy(() => import('@/pages/Pricing'));
const Enquiry = lazy(() => import('@/pages/Enquiry'));
const Work = lazy(() => import('@/pages/Work'));
const About = lazy(() => import('@/pages/About'));
const Faq = lazy(() => import('@/pages/Faq'));
const Contact = lazy(() => import('@/pages/Contact'));
const Privacy = lazy(() => import('@/pages/Privacy'));
const Terms = lazy(() => import('@/pages/Terms'));
const Tools = lazy(() => import('@/pages/Tools'));
const NotFound = lazy(() => import('@/pages/NotFound'));

function PageFallback() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-white dark:bg-navy-950">
      <div
        className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-aqua-500 dark:border-white/10 dark:border-t-aqua-400"
        role="status"
        aria-label="Loading"
      />
    </div>
  );
}

export default function App() {
  const { lang } = useLanguage();
  const { pathname } = useLocation();

  // Per-page title, description, OG/Twitter tags and canonical (B79).
  useEffect(() => {
    applyPageMeta(pathname, lang);
  }, [pathname, lang]);

  return (
    <div
      className={`${
        lang === 'en' ? 'font-inter' : 'font-bengali'
      } bg-white text-navy-900 antialiased selection:bg-aqua-400/30 selection:text-navy-900 dark:bg-navy-950 dark:text-white`}
    >      <ScrollToTop />
      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/enquiry" element={<Enquiry />} />
            <Route path="/free-demo" element={<Navigate to="/enquiry" replace />} />
            <Route path="/work" element={<Work />} />
            <Route path="/about" element={<About />} />
            <Route path="/faq" element={<Faq />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/tools" element={<Tools />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </div>
  );
}
