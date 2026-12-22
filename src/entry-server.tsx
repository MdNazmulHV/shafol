import { Suspense } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from '@/components/Layout';
import { LanguageProvider } from '@/hooks/useLanguage';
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
import Community from '@/pages/Community';
import Ventures from '@/pages/Ventures';
import Spoke from '@/pages/Spoke';
import Bn from '@/pages/Bn';
import WhatsappOrder from '@/pages/WhatsappOrder';
import Blog, { Accessibility } from '@/pages/Blog';
import NotFound from '@/pages/NotFound';

export { FAQS } from '@/data/faqs';
export { DEMOS } from '@/lib/demos';
export { getRouteMeta, SITE_URL } from '@/lib/pageMeta';

/** Every public route that gets a prerendered HTML file at build time. */
export const PRERENDER_ROUTES = [
  '/',
  '/services',
  '/pricing',
  '/enquiry',
  '/work',
  '/about',
  '/faq',
  '/contact',
  '/privacy',
  '/terms',
  '/tools',
  '/community','/ventures','/portfolio-website','/business-website','/landing-page','/website-designer-tangail','/blog','/accessibility','/blog/portfolio-website-price-bangladesh','/blog/student-portfolio-website','/blog/freelancer-portfolio-website','/blog/business-website-bangladesh','/blog/landing-page-vs-website','/blog/website-designer-tangail-guide','/blog/domain-hosting-ownership','/blog/portfolio-website-checklist','/blog/ai-website-builder-bangladesh-vs-website-designer','/blog/google-trends-category-keyword-research','/blog/appear-in-chatgpt-gemini-answers-bangladesh-business','/blog/student-portfolio-website-jobs-internships-bangladesh','/blog/portfolio-template-vs-custom-website-bangladesh','/blog/ai-chat-whatsapp-inquiry-business-website-bangladesh','/blog/mobile-first-business-website-bangladesh','/blog/bangla-voice-search-website-optimization','/blog/garment-buying-house-website-bangladesh-trust-checklist','/blog/ecommerce-website-bkash-nagad-bangladesh','/whatsapp-order','/bn','/bn/services','/bn/pricing','/bn/work','/bn/about','/bn/faq','/bn/contact',
];

/**
 * Build-time prerender entry (scripts/prerender.mjs). Renders the same
 * tree the client hydrates, minus browser-only pieces (SmoothScroll /
 * Lenis, lazy route chunks). Providers fall back to English + light in
 * Node because localStorage is unavailable, which is exactly the
 * default first paint the client hydrates against.
 *
 * The Suspense boundary must match App.tsx: without it the prerendered
 * HTML has no boundary markers for the client tree to claim, and
 * hydration fails with React errors #418 / #423 on English routes
 * (Bangla routes client-render instead, so they never showed it).
 */
export function render(url: string): string {
  return renderToString(
    <LanguageProvider initialLang={url.startsWith('/bn') ? 'bn' : 'en'}>
      
        <StaticRouter location={url}>
          <div className="font-inter bg-white text-navy-900 antialiased selection:bg-aqua-400/30 selection:text-navy-900">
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
        </StaticRouter>
      
    </LanguageProvider>,
  );
}
