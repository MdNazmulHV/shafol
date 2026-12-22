import { Outlet, useLocation, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Header from './Header';
import Footer from './Footer';
import WhatsAppFloat from './WhatsAppFloat';
import ScrollProgress from './ScrollProgress';
import { BackToTop } from './InteractiveChrome';
import { useLanguage } from '@/hooks/useLanguage';

export default function Layout() {
  const { t } = useLanguage();
  const { pathname } = useLocation();
  const [consent,setConsent]=useState<string|null>('pending');
  const [showConsent,setShowConsent]=useState(false);
  const [barHidden,setBarHidden]=useState(true);
  useEffect(()=>{let lastY=window.scrollY;let ticking=false;const onScroll=()=>{if(ticking)return;ticking=true;requestAnimationFrame(()=>{const y=window.scrollY;if(y<520)setBarHidden(true);else if(y>lastY+6)setBarHidden(true);else if(y<lastY-6)setBarHidden(false);lastY=y;ticking=false})};window.addEventListener('scroll',onScroll,{passive:true});return()=>window.removeEventListener('scroll',onScroll)},[]);
  useEffect(()=>{try{setConsent(localStorage.getItem('shafol-consent'))}catch{};const q=new URLSearchParams(location.search);['utm_source','utm_medium','utm_campaign','fbclid','gclid'].forEach(k=>{const val=q.get(k);if(val)try{localStorage.setItem('shafol-'+k,val)}catch{}});
   const click=(e:MouseEvent)=>{const a=(e.target as HTMLElement).closest('a');if(!a)return;const href=a.getAttribute('href')||'';const w=window as any;w.dataLayer=w.dataLayer||[];if(href.includes('wa.me'))w.dataLayer.push({event:'whatsapp_click',link_url:href});if(href.startsWith('tel:'))w.dataLayer.push({event:'phone_click'});if(href.includes('/pricing'))w.dataLayer.push({event:'package_click'});if(href.includes('elsmbstu'))w.dataLayer.push({event:'els_live_click'});};
   document.addEventListener('click',click);return()=>document.removeEventListener('click',click)},[]);
  const loadClarity=()=>{const w=window as any;if(w.__shafolClarity)return;w.__shafolClarity=true;w.clarity=w.clarity||function(){(w.clarity.q=w.clarity.q||[]).push(arguments)};const j=document.createElement('script');j.async=true;j.src='https://www.clarity.ms/tag/zsxdz5xxtb';document.head.appendChild(j)};
  useEffect(()=>{if(consent==='granted')loadClarity()},[consent]);
  useEffect(()=>{if(consent!==null){setShowConsent(false);return}const onScroll=()=>{if(window.scrollY>520){setShowConsent(true);window.removeEventListener('scroll',onScroll)}};window.addEventListener('scroll',onScroll,{passive:true});const timer=window.setTimeout(()=>setShowConsent(true),12000);return()=>{window.removeEventListener('scroll',onScroll);window.clearTimeout(timer)}},[consent]);
  const choose=(val:string)=>{if(val==='granted')loadClarity();try{localStorage.setItem('shafol-consent',val)}catch{};setConsent(val);const w=window as any;w.dataLayer=w.dataLayer||[];w.dataLayer.push({event:'consent_update',consent:val});};
  return (
    <div className="relative min-h-screen bg-white transition-colors">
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
      <div aria-hidden={barHidden} className={`fixed inset-x-0 bottom-0 z-50 grid min-h-[52px] grid-cols-2 gap-2 bg-white p-2 pb-[env(safe-area-inset-bottom)] shadow-lg transition-transform duration-300 ease-out motion-reduce:transition-none md:hidden ${barHidden?'translate-y-full pointer-events-none':'translate-y-0'}`}><a tabIndex={barHidden?-1:undefined} className="flex min-h-[48px] items-center justify-center rounded-xl bg-[#25D366] font-bold text-navy-950" href="https://wa.me/8801521749687?text=Hi%20Shafol%2C%20I%20want%20a%20website." target="_blank" rel="noopener noreferrer">WhatsApp Chat</a><Link tabIndex={barHidden?-1:undefined} className="flex min-h-[48px] items-center justify-center rounded-xl bg-navy-900 font-bold text-white" to="/pricing">View Packages</Link></div>
      {showConsent&&<div role="dialog" aria-label={t('Cookie সম্মতি','Cookie consent')} className="fixed bottom-[76px] left-3 right-3 z-[60] mx-auto flex max-w-xl items-center gap-3 rounded-2xl border border-[#D7E6EC] bg-white p-3 text-navy-900 shadow-lift md:bottom-5"><p className="flex-1 text-sm font-medium leading-relaxed">{t('Analytics cookie ব্যবহার করি।','We use analytics cookies.')}</p><div className="flex shrink-0 gap-2"><button className="min-h-[44px] rounded-full bg-navy-900 px-4 text-sm font-bold text-white" onClick={()=>choose('granted')}>{t('Accept','Accept')}</button><button className="min-h-[44px] rounded-full border border-[#D7E6EC] bg-white px-4 text-sm font-bold text-navy-900" onClick={()=>choose('denied')}>{t('Reject','Reject')}</button></div></div>}
      <BackToTop />
    </div>
  );
}
