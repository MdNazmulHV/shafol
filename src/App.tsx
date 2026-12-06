import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from '@/components/Layout';
import ScrollToTop from '@/components/ScrollToTop';
import Home from '@/pages/Home';

const Services = lazy(() => import('@/pages/Services'));
const Pricing = lazy(() => import('@/pages/Pricing'));
const FreeDemo = lazy(() => import('@/pages/FreeDemo'));
const Work = lazy(() => import('@/pages/Work'));
const About = lazy(() => import('@/pages/About'));
const Faq = lazy(() => import('@/pages/Faq'));
const Contact = lazy(() => import('@/pages/Contact'));
const Privacy = lazy(() => import('@/pages/Privacy'));
const Terms = lazy(() => import('@/pages/Terms'));

function PageFallback() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-navy-900">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-aqua-400/30 border-t-aqua-400" />
    </div>
  );
}

export default function App() {
  return (
    <div className="font-bengali bg-navy-900 text-white antialiased selection:bg-aqua-400/30 selection:text-white">
      <ScrollToTop />
      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/free-demo" element={<FreeDemo />} />
            <Route path="/work" element={<Work />} />
            <Route path="/about" element={<About />} />
            <Route path="/faq" element={<Faq />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="*" element={<Home />} />
          </Route>
        </Routes>
      </Suspense>
    </div>
  );
}
