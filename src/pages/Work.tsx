import SectionHeading from '@/components/SectionHeading';
import BigCTA from '@/components/BigCTA';
import ElsShowcase from '@/components/ElsShowcase';
import { useLanguage } from '@/hooks/useLanguage';

/**
 * Work page (v2 Part 6): real sites only. ELS first, the five demo sites
 * join once hosted. The four invented shops are gone (v2 Fix set 3 item 13).
 * No phone mockups anywhere.
 */
export default function Work() {
  const { t } = useLanguage();
  return (
    <>
      <section className="bg-white pb-20 pt-36 dark:bg-navy-950">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            badge={t('কাজের নমুনা', 'Work Samples')}
            title={t('আমাদের বানানো কাজ', 'Our built work')}
            subtitle={t('আসল ওয়েবসাইট। লাইভ দেখুন।', 'Real websites. See them live.')}
          />

          <div className="mt-14">
            <ElsShowcase />
          </div>
        </div>
      </section>
      <BigCTA
        title={t('আপনার দোকানের ওয়েবসাইট বানাতে চান?', 'Want a website for your shop?')}
        subtitle={t('দোকানের নাম বলুন, আমাদের করা ওয়েবসাইটগুলো দেখুন।', 'Tell us your shop name, and see the websites we have made.')}
      />
    </>
  );
}
