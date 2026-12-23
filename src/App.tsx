import { useEffect, lazy, Suspense } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Layout from '@/components/Layout';
import ScrollToTop from '@/components/ScrollToTop';
import { useLanguage } from '@/hooks/useLanguage';
import { applyPageMeta } from '@/lib/pageMeta';
import Home from '@/pages/Home';
import ClonePage from '@/clone/ClonePage';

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
                    <Route path="/" element={<ClonePage page="index" />} />
            <Route path="/index.html" element={<ClonePage page="index" />} />
            <Route path="/services" element={<ClonePage page="services" />} />
            <Route path="/services.html" element={<ClonePage page="services" />} />
            <Route path="/work" element={<ClonePage page="work" />} />
            <Route path="/work.html" element={<ClonePage page="work" />} />
            <Route path="/pricing" element={<ClonePage page="pricing" />} />
            <Route path="/pricing.html" element={<ClonePage page="pricing" />} />
            <Route path="/ventures" element={<ClonePage page="ventures" />} />
            <Route path="/ventures.html" element={<ClonePage page="ventures" />} />
            <Route path="/about" element={<ClonePage page="about" />} />
            <Route path="/about.html" element={<ClonePage page="about" />} />
            <Route path="/faq" element={<ClonePage page="faq" />} />
            <Route path="/faq.html" element={<ClonePage page="faq" />} />
            <Route path="/contact" element={<ClonePage page="contact" />} />
            <Route path="/contact.html" element={<ClonePage page="contact" />} />
            <Route path="/privacy" element={<ClonePage page="privacy" />} />
            <Route path="/privacy.html" element={<ClonePage page="privacy" />} />
            <Route path="/terms" element={<ClonePage page="terms" />} />
            <Route path="/terms.html" element={<ClonePage page="terms" />} />
            <Route path="/accessibility" element={<ClonePage page="accessibility" />} />
            <Route path="/accessibility.html" element={<ClonePage page="accessibility" />} />
            <Route path="/sitemap" element={<ClonePage page="sitemap" />} />
            <Route path="/sitemap.html" element={<ClonePage page="sitemap" />} />
            <Route element={<Layout />}>
            <Route path="/enquiry" element={<Enquiry />} />
            <Route path="/free-demo" element={<Navigate to="/enquiry" replace />} />
            <Route path="/tools" element={<Tools />} />
            <Route path="/community" element={<Community />} />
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
            <Route path="/blog" element={<Blog />} /><Route path="/blog/:slug" element={<Blog />} /><Route path="*" element={<ClonePage page="404" />} />
          </Route>
      </Routes></Suspense>
    </div>
  );
}
