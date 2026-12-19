import { Link } from 'react-router-dom';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import ElsShowcase from './ElsShowcase';
import { useLanguage } from '@/hooks/useLanguage';

/**
 * Real-sites strip (v2 Part 6): only real built websites, in browser frames,
 * with live links. The four invented shops are gone (v2 Fix set 3 item 13).
 * ELS is the verified real site; the 27 labelled demos are on the Work page.
 */
export default function DemoSamples({ heading, showAllLink = true, siteName, eyebrow }: { heading?: string; showAllLink?: boolean; siteName?: string; eyebrow?: string }) {
  const { t } = useLanguage();
  const shownHeading = heading ?? t('আমাদের বানানো কাজ', 'Our built work');
  return (
    <section className="bg-white py-16 transition-colors dark:bg-navy-950 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <SectionHeading
          eyebrow={eyebrow}
          title={shownHeading}
          subtitle={t('কমিউনিটি প্রজেক্ট, আসল লাইভ সাইট। নিজে খুলে দেখুন।', 'A community project and a real live site. Open it and see.')}
        />
        <div className="mt-12">
          <ElsShowcase siteName={siteName} />
        </div>
        {showAllLink && (
          <Reveal delay={200}>
            <div className="mt-10 text-center">
              <Link
                to="/work"
                className="btn-outline inline-flex min-h-[48px] items-center justify-center rounded-full px-8 py-3.5 text-base font-semibold transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                {t('আমাদের কাজ দেখুন →', 'See our work →')}
              </Link>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
