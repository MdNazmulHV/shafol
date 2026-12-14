import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Layout from '@/components/Layout';
import ScrollToTop from '@/components/ScrollToTop';
import { useLanguage } from '@/hooks/useLanguage';
import { applyPageMeta } from '@/lib/pageMeta';
import Home from '@/pages/Home';

import Services from '@/pages/Services';
import Pricing from '@/pages/Pricing';
import Enquiry from '@/pages/Enquiry';
import Work from '@/pages/Work';
import About from '@/pages/About';
import Faq from '@/pages/Faq';
import Contact from '@/pages/Contact';
import Privacy from '@/pages/Privacy';
import Terms from '@/pages/Terms';
import Tools from '@/pages/Tools';
import Spoke from '@/pages/Spoke';
import NotFound from '@/pages/NotFound';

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
    >
      <ScrollToTop />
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
            <Route path="/portfolio-website" element={<Spoke kind="portfolio" />} />
            <Route path="/business-website" element={<Spoke kind="business" />} />
            <Route path="/landing-page" element={<Spoke kind="landing" />} />
            <Route path="/website-designer-tangail" element={<Spoke kind="tangail" />} />
            <Route path="*" element={<NotFound />} />
          </Route>
      </Routes>
    </div>
  );
}
