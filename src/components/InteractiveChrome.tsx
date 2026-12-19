import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { HOURS, HOURS_EN, toBn } from '@/constants';
import { useLanguage } from '@/hooks/useLanguage';
import { getLenis } from '@/lib/lenis';

/**
 * Live studio status pill for the hero. Tangail local time in the
 * Asia/Dhaka timezone, open every day 9 AM to 5 PM, matching the
 * published hours. Prerender shows only the hours, never a stale
 * open or closed state baked in at build time.
 */
export function StudioStatus() {
  const { t, lang } = useLanguage();
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 30000);
    return () => window.clearInterval(id);
  }, []);

  if (!now) {
    return (
      <p className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium text-[#475D65] dark:text-slate-300">
        <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-aqua-500" />
        <span>{t('টাঙ্গাইল', 'Tangail')}</span>
        <span aria-hidden="true" className="text-navy-900/35 dark:text-white/35">|</span>
        <span>{t(HOURS, HOURS_EN)}</span>
      </p>
    );
  }

  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Dhaka',
    hour: 'numeric',
    minute: '2-digit',
    hour12: false,
      }).formatToParts(now);
  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '0') % 24;
  const minute = parts.find((p) => p.type === 'minute')?.value ?? '00';
  const open = hour >= 9 && hour < 17;

  const hour12 = hour % 12 === 0 ? 12 : hour % 12;
  const meridiem = hour < 12 ? t('সকাল', 'AM') : hour < 17 ? t('দুপুর', 'PM') : t('রাত', 'PM');
  const clock =
    lang === 'bn'
      ? `${meridiem} ${toBn(hour12)}:${toBn(minute)}`
      : `${hour12}:${minute} ${meridiem}`;

  return (
    <p
      className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium text-[#475D65] dark:text-slate-300"
      aria-live="off"
    >
      <span
        aria-hidden="true"
        className={`h-2.5 w-2.5 shrink-0 rounded-full ${open ? 'status-dot-open bg-aqua-500' : 'bg-slate-400'}`}
      />
      <span className="hidden sm:inline" suppressHydrationWarning>
        {t('টাঙ্গাইল', 'Tangail')} · {clock}
      </span>
      <span aria-hidden="true" className="hidden text-navy-900/35 dark:text-white/35 sm:inline">
        |
      </span>
      <span className={open ? 'text-aqua-700 dark:text-aqua-300' : undefined} suppressHydrationWarning>
        {open
          ? t('স্টুডিও এখন খোলা', 'Studio open now')
          : t('স্টুডিও এখন বন্ধ, সকাল ৯টায় খুলবে', 'Studio closed, opens at 9am')}
      </span>
      <span aria-hidden="true" className="hidden text-navy-900/35 dark:text-white/35 sm:inline">
        |
      </span>
      <span className="hidden text-navy-900/70 dark:text-slate-300 sm:inline">{t(HOURS, HOURS_EN)}</span>
    </p>
  );
}

/**
 * Mobile sticky bar behaviour: hide on scroll down, show on scroll up.
 *
 * The bar itself (WhatsApp Chat + View Packages) lives in Layout.tsx,
 * which is outside this pass's file list, and BackToTop is mounted in
 * Layout right beside it. So this controller finds that bar in the DOM
 * (the fixed md:hidden bar holding the View Packages link), tags it
 * with data-mobile-sticky-bar, and drives it with transform only.
 * Long term, this logic belongs in Layout next to the markup.
 *
 * Rules: visible near the top, visible again near the page bottom and
 * on any scroll up, hidden only after a real scroll down, never hidden
 * while keyboard focus is inside it. Reduced motion gets an instant
 * show/hide with no slide. Body bottom padding matches the bar height
 * on mobile so the bar never covers footer content, and both links
 * are kept at a 48px minimum tap target.
 */
function useMobileStickyBar() {
  const { pathname } = useLocation();
  const showRef = useRef<(() => void) | null>(null);

  // A new route starts at the top, so the bar comes back with it.
  useEffect(() => {
    showRef.current?.();
  }, [pathname]);

  useEffect(() => {
    const packagesLink = Array.from(document.querySelectorAll('a')).find(
      (a) => a.textContent?.trim() === 'View Packages',
    );
    const bar = packagesLink?.parentElement;
    if (!bar || !bar.className.includes('md:hidden')) return;

    const mobile = window.matchMedia('(max-width: 767px)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const links = Array.from(bar.querySelectorAll('a'));
    let hidden = false;
    let lastY = window.scrollY;
    let raf = 0;
    let ticking = false;

    bar.dataset.mobileStickyBar = 'true';
    links.forEach((a) => {
      a.style.minHeight = '48px';
    });

    const apply = () => {
      const active = mobile.matches;
      bar.style.transition = reduced.matches
        ? 'none'
        : 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s ease';
      bar.style.willChange = active ? 'transform' : '';
      bar.style.transform = active && hidden ? 'translateY(calc(100% + env(safe-area-inset-bottom)))' : '';
      bar.style.opacity = active && hidden ? '0' : '';
      bar.style.pointerEvents = active && hidden ? 'none' : '';
      if (active && hidden) {
        bar.setAttribute('aria-hidden', 'true');
        (bar as HTMLElement & { inert?: boolean }).inert = true;
      } else {
        bar.removeAttribute('aria-hidden');
        (bar as HTMLElement & { inert?: boolean }).inert = false;
      }
      // Reserve exactly the bar height (plus a small gap) so page
      // content and the footer are never covered while it is shown.
      document.body.style.paddingBottom = active ? `${bar.offsetHeight + 8}px` : '';
    };

    const setHidden = (next: boolean) => {
      if (next && bar.contains(document.activeElement)) return;
      if (hidden === next) {
        apply();
        return;
      }
      hidden = next;
      apply();
    };
    showRef.current = () => {
      lastY = window.scrollY;
      setHidden(false);
    };

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const delta = y - lastY;
      const nearBottom =
        y + window.innerHeight >= document.documentElement.scrollHeight - 80;
      if (!mobile.matches || y < 80 || nearBottom) {
        setHidden(false);
      } else if (delta > 6 && y > 140) {
        setHidden(true);
      } else if (delta < -6) {
        setHidden(false);
      }
      if (Math.abs(delta) > 6) lastY = y;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        raf = requestAnimationFrame(update);
      }
    };
    const onFocusIn = () => setHidden(false);

    apply();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', apply);
    mobile.addEventListener('change', apply);
    reduced.addEventListener('change', apply);
    bar.addEventListener('focusin', onFocusIn);
    return () => {
      showRef.current = null;
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', apply);
      mobile.removeEventListener('change', apply);
      reduced.removeEventListener('change', apply);
      bar.removeEventListener('focusin', onFocusIn);
      delete bar.dataset.mobileStickyBar;
      bar.style.transition = '';
      bar.style.willChange = '';
      bar.style.transform = '';
      bar.style.opacity = '';
      bar.style.pointerEvents = '';
      bar.removeAttribute('aria-hidden');
      (bar as HTMLElement & { inert?: boolean }).inert = false;
      links.forEach((a) => {
        a.style.minHeight = '';
      });
      document.body.style.paddingBottom = '';
    };
  }, []);
}

/**
 * Back to top, bottom left so it never collides with the WhatsApp
 * float on the right. Appears after real scrolling, uses Lenis when
 * it is running, instant for reduced motion. On mobile it sits above
 * the sticky WhatsApp + View Packages bar instead of covering it.
 */
export function BackToTop() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);
  // Sticky bar hide/show lives in Layout.tsx next to the bar markup.

  useEffect(() => {
    let raf = 0;
    let ticking = false;
    const update = () => {
      ticking = false;
      setVisible(window.scrollY > 700);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        raf = requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const toTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(0, { immediate: reduced });
    } else {
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label={t('উপরে ফিরে যান', 'Back to top')}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`back-to-top fixed bottom-[calc(5.25rem+env(safe-area-inset-bottom))] left-4 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white/90 text-navy-900 shadow-lift backdrop-blur-sm transition-[transform,opacity] duration-300 hover:bg-aqua-400 hover:text-navy-950 active:scale-95 motion-reduce:transition-none motion-reduce:active:scale-100 dark:border-white/15 dark:bg-navy-900/90 dark:text-white md:bottom-5 md:left-5 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <ArrowUp size={21} aria-hidden="true" />
    </button>
  );
}
