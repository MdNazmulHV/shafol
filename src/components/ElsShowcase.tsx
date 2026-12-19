import { ArrowUpRight, MessageCircle } from 'lucide-react';
import Reveal from './Reveal';
import BrowserMockup from './BrowserMockup';
import { useLanguage } from '@/hooks/useLanguage';
import { waLink } from '@/constants';
import { ELS_URL } from '@/lib/demos';

export { ELS_URL };

/**
 * The one real built website we show: the English Language Society of MBSTU
 * site (elsmbstu.qzz.io). A browser frame with the real homepage screenshot
 * inside, and a mini site header strip that shows the typed shop name when
 * a siteName is passed (hero shop-name preview).
 */
export default function ElsShowcase({
  siteName,
  headingLevel = 'h2',
}: {
  siteName?: string;
  /** h3 when a section heading (Work page Community projects) sits above it. */
  headingLevel?: 'h2' | 'h3';
}) {
  const { t } = useLanguage();
  const Heading = headingLevel;
  const shownName = siteName ?? t('ইংলিশ ল্যাঙ্গুয়েজ সোসাইটি', 'English Language Society');
  return (
    <Reveal delay={100}>
      <div className="overflow-hidden rounded-[30px] border border-[#E5EFF1] bg-white shadow-card dark:border-white/10 dark:bg-navy-900">
        <div className="grid items-center gap-8 p-6 md:p-8 lg:grid-cols-2">
          {/* Browser frame (shared component: whole frame links to the live site) */}
          <div>
            <BrowserMockup
              url="elsmbstu.qzz.io"
              href={ELS_URL}
              siteName={shownName}
              linkLabel={t('ELS-এর লাইভ ওয়েবসাইট খুলুন', 'Open the live ELS website')}
            >
              <picture>
                <source srcSet="/els-homepage.webp" type="image/webp" />
                <img
                  src="/els-homepage.webp" srcSet="/els-homepage-mobile.webp 480w, /els-homepage.webp 1400w" sizes="(max-width: 640px) 100vw, 800px"
                  alt={t('English Language Society-র ওয়েবসাইটের হোমপেজ', 'Homepage of the English Language Society website')}
                  width={1400}
                  height={990}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              </picture>
            </BrowserMockup>
            <p className="mt-3 text-center text-xs text-navy-900/70 dark:text-slate-400">
              {t('স্ক্রিনশট: ৭ ডিসেম্বর ২০২৬', 'Screenshot: 7 December 2026')}
            </p>
          </div>

          {/* Text */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-4 py-1.5 text-xs font-bold tracking-wide text-white dark:bg-aqua-400 dark:text-navy-950">
              <span className="status-dot-open h-2 w-2 rounded-full bg-aqua-400 dark:bg-navy-950" aria-hidden="true" />
              {t('কমিউনিটি প্রজেক্ট, আসল লাইভ সাইট, ডেমো নয়', 'COMMUNITY PROJECT, REAL LIVE SITE, NOT A DEMO')}
            </span>
            <Heading className="mt-4 text-2xl font-bold leading-snug text-navy-900 dark:text-white md:text-3xl">
              English Language Society of MBSTU
            </Heading>
            <p className="mt-3 text-base leading-relaxed text-navy-900/70 dark:text-slate-300">
              {t('মাওলানা ভাসানী বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়ের ইংলিশ ক্লাবের ওয়েবসাইট। ফ্রি লেসন, ইভেন্ট আর কমিটি, সব এক জায়গায়।', 'The website of the English club of Mawlana Bhashani Science and Technology University. free lessons, events and committee, all in one place.')}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={ELS_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('English Language Society of MBSTU-এর আসল লাইভ ওয়েবসাইট খুলুন', 'Open the real live English Language Society of MBSTU website')}
                className="btn-aqua flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 py-3.5 text-base font-semibold transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                {t('লাইভ সাইট দেখুন', 'See the live site')}
                <ArrowUpRight size={20} />
              </a>
              <a
                href={waLink(t('আমি ELS-এর মতো ওয়েবসাইট চাই।', 'I want a website like the ELS one.'))}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 py-3.5 text-lg font-bold transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <MessageCircle size={20} className="text-[#25D366]" />
                {t('এমন ওয়েবসাইট চাই', 'I want a website like this')}
              </a>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
