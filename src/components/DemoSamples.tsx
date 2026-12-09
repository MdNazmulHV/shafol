import { Link } from 'react-router-dom';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import ElsShowcase from './ElsShowcase';
import { useLanguage } from '@/hooks/useLanguage';

/**
 * Real-sites strip (v2 Part 6): only real built websites, in browser frames,
 * with live links. The four invented shops are gone (v2 Fix set 3 item 13).
 * ELS is the one real site live so far; the five demo sites join once hosted.
 */
export default function DemoSamples({ heading, showAllLink = true, siteName }: { heading?: string; showAllLink?: boolean; siteName?: string }) {
  const { t } = useLanguage();
  const shownHeading = heading ?? t('আমাদের বানানো কাজ', 'Our built work');
  return (
    <section className="bg-white py-20 transition-colors dark:bg-navy-950 md:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          badge={t('০৩ · আসল ওয়েবসাইট', '03 · Real websites')}
          title={shownHeading}
          subtitle={t('আসল ওয়েবসাইট। লাইভ দেখুন।', 'A real website. See it live.')}
        />
        <div className="mt-12">
          <ElsShowcase siteName={siteName} />
        </div>
        {showAllLink && (
          <Reveal delay={200}>
            <div className="mt-10 text-center">
              <Link
                to="/work"
                className="btn-outline inline-block rounded-2xl px-8 py-3.5 text-lg font-semibold"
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
