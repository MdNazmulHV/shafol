import { Outlet, useLocation, Link } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import WhatsAppFloat from './WhatsAppFloat';
import ScrollProgress from './ScrollProgress';
import { BackToTop } from './InteractiveChrome';
import { useLanguage } from '@/hooks/useLanguage';

export default function Layout() {
  const { t } = useLanguage();
  const { pathname } = useLocation();
  return (
    <div className="relative min-h-screen bg-white transition-colors dark:bg-navy-950">
      <ScrollProgress />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:rounded-xl focus:bg-navy-950 focus:px-4 focus:py-2.5 focus:font-bold focus:text-white"
      >
        {t('মূল বিষয়বস্তুতে যান', 'Skip to main content')}
      </a>
      <Header />
      <main id="main-content">
        {/* Keyed by route so each page fades + rises in on navigation
            instead of popping in after the lazy chunk loads. */}
        <div key={pathname} className="page-enter">
          <Outlet />
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
      <div className="fixed inset-x-0 bottom-0 z-50 grid min-h-[52px] grid-cols-2 gap-2 bg-white p-2 pb-[env(safe-area-inset-bottom)] shadow-lg md:hidden dark:bg-navy-900"><a className="flex min-h-[48px] items-center justify-center rounded-xl bg-[#25D366] font-bold text-navy-950" href="https://wa.me/8801521749687?text=Hi%20Shafol%2C%20I%20want%20a%20website." target="_blank" rel="noopener noreferrer">WhatsApp Chat</a><Link className="flex min-h-[48px] items-center justify-center rounded-xl bg-navy-900 font-bold text-white" to="/pricing">View Packages</Link></div>
      <BackToTop />
    </div>
  );
}
