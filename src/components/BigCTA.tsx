import { MessageCircle, Facebook } from 'lucide-react';
import Reveal from './Reveal';
import { useLanguage } from '@/hooks/useLanguage';
import { waLink, FACEBOOK_URL } from '@/constants';

type Props = {
  title?: string;
  subtitle?: string;
  showFacebook?: boolean;
};

export default function BigCTA({ title, subtitle, showFacebook = false }: Props) {
  const { t } = useLanguage();
  const waMsg = t(
    'আসসালামু আলাইকুম, আমি আমার দোকানের জন্য ওয়েবসাইট চাই।',
    'Hello, I want a website for my shop.',
  );
  const shownTitle = title ?? t('আপনার দোকানের ওয়েবসাইট আজই শুরু করুন', 'Start your shop website today');
  const shownSubtitle = subtitle ?? t('আমাদের করা ওয়েবসাইটগুলো দেখুন।', 'See the websites we have made.');
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="rounded-[2rem] border border-aqua-100 bg-aqua-50 px-6 py-14 text-center transition-colors dark:border-aqua-400/20 dark:bg-aqua-400/10 md:py-16">
          <Reveal clip>
            <h2 className="mx-auto max-w-2xl text-3xl font-bold leading-snug text-navy-900 dark:text-white md:text-4xl">{shownTitle}</h2>
          </Reveal>
          <Reveal delay={150}>
            <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-navy-900/60 dark:text-slate-300">{shownSubtitle}</p>
          </Reveal>
          <Reveal delay={300}>
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href={waLink(waMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-aqua flex items-center gap-2 rounded-2xl px-8 py-4 text-lg font-bold"
              >
                <MessageCircle size={20} />
                {t('WhatsApp-এ মেসেজ করুন', 'Message on WhatsApp')}
              </a>
              <a
                href={waLink(waMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline flex items-center gap-2 rounded-2xl px-8 py-4 text-lg font-bold"
              >
                <MessageCircle size={20} />
                {t('WhatsApp-এ কথা বলুন', 'Chat on WhatsApp')}
              </a>
              {showFacebook && (
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline flex items-center gap-2 rounded-2xl border-[#1877F2]/40 px-8 py-4 text-lg font-bold text-[#1877F2]"
                >
                  <Facebook size={20} />
                  {t('ফেসবুক পেজ', 'Facebook Page')}
                </a>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
