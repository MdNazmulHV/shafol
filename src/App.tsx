import { useEffect, lazy, Suspense } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Layout from '@/components/Layout';
import ScrollToTop from '@/components/ScrollToTop';
import { useLanguage } from '@/hooks/useLanguage';
import { applyPageMeta } from '@/lib/pageMeta';
import Home from '@/pages/Home';

const Services=lazy(()=>import('@/pages/Services'));
const Pricing=lazy(()=>import('@/pages/Pricing'));
const Enquiry=lazy(()=>import('@/pages/Enquiry'));
const Work=lazy(()=>import('@/pages/Work'));
const About=lazy(()=>import('@/pages/About'));
const Faq=lazy(()=>import('@/pages/Faq'));
const Contact=lazy(()=>import('@/pages/Contact'));
const Privacy=lazy(()=>import('@/pages/Privacy'));
const Terms=lazy(()=>import('@/pages/Terms'));
const Tools=lazy(()=>import('@/pages/Tools'));
const Community=lazy(()=>import('@/pages/Community'));
const Ventures=lazy(()=>import('@/pages/Ventures'));

const Spoke=lazy(()=>import('@/pages/Spoke'));const Bn=lazy(()=>import('@/pages/Bn'));const WhatsappOrder=lazy(()=>import('@/pages/WhatsappOrder'));const Blog=lazy(()=>import('@/pages/Blog'));const Accessibility=lazy(()=>import('@/pages/Blog').then(m=>({default:m.Accessibility})));
const NotFound=lazy(()=>import('@/pages/NotFound'));

export default function App() {
  const { lang } = useLanguage();
  const { pathname } = useLocation();

  // Per-page title, description, OG/Twitter tags and canonical (B79).
  useEffect(() => {
    applyPageMeta(pathname, pathname.startsWith('/bn') ? 'bn' : lang);
  }, [pathname, lang]);

  return (
    <div
      className={`${
        lang === 'en' ? 'font-inter' : 'font-bengali'
      } bg-white text-navy-900 antialiased selection:bg-aqua-400/30 selection:text-navy-900`}
    >
      <ScrollToTop />
      <Suspense fallback={null}><Routes>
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
            <Route path="/community" element={<Community />} />
            <Route path="/ventures" element={<Ventures />} />
            <Route path="/portfolio-website" element={<Spoke kind="portfolio" />} />
            <Route path="/business-website" element={<Spoke kind="business" />} />
            <Route path="/landing-page" element={<Spoke kind="landing" />} />
            <Route path="/website-designer-tangail" element={<Spoke kind="tangail" />} />
            <Route path="/whatsapp-order" element={<WhatsappOrder />} />
            <Route path="/bn" element={<Bn kind="home" />} />
            <Route path="/bn/services" element={<Bn kind="services" />} />
            <Route path="/bn/pricing" element={<Bn kind="pricing" />} />
            <Route path="/bn/work" element={<Bn kind="work" />} />
            <Route path="/bn/about" element={<Bn kind="about" />} />
            <Route path="/bn/faq" element={<Bn kind="faq" />} />
            <Route path="/bn/contact" element={<Bn kind="contact" />} />
            <Route path="/blog" element={<Blog />} /><Route path="/blog/:slug" element={<Blog />} /><Route path="/accessibility" element={<Accessibility />} /><Route path="*" element={<NotFound />} />
          </Route>
      </Routes></Suspense>
    </div>
  );
}
