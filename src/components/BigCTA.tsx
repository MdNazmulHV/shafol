import { MessageCircle, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import Reveal from './Reveal';
import { useLanguage } from '@/hooks/useLanguage';
import { waLink } from '@/constants';

type Props = {
  title?: string;
  subtitle?: string;
  showFacebook?: boolean;
};

export default function BigCTA({ title, subtitle }: Props) {
  const { t } = useLanguage();
  const waMsg = t(
    'আসসালামু আলাইকুম, আমি আমার ব্র্যান্ডের জন্য ওয়েবসাইট চাই।',
    'Hello, I want a website for my brand.',
  );
  const shownTitle = title ?? t('আপনার ব্র্যান্ডকে ইন্টারনেটে নিয়ে যান আজই', 'Bring your brand onto the internet today');
  const shownSubtitle = subtitle ?? t('দাম আগেই জানিয়ে দেওয়া হয়, লুকানো খরচ নেই। ডোমেইন আপনার নিজের নামে থাকবে।', 'The price is told upfront, with no hidden cost. The domain stays in your own name.');
  return (
    <section className="bg-white py-16 dark:bg-navy-950 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="rounded-[37px] border border-[#E5EFF1] bg-[#EEF6F9] px-5 py-12 md:px-6 text-center transition-colors dark:border-white/10 dark:bg-navy-900 md:py-16">
          <Reveal>
            <h2 className="mx-auto max-w-2xl text-[clamp(28px,3.5vw,40px)] font-semibold leading-[1.12] tracking-tight text-navy-900 dark:text-white">{shownTitle}</h2>
          </Reveal>
          <Reveal delay={150}>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#475D65] dark:text-slate-300">{shownSubtitle}</p>
          </Reveal>
          <Reveal delay={300}>
            <div className="mt-9 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
              <a
                href={waLink(waMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-aqua flex w-full items-center justify-center gap-2 rounded-full px-8 py-4 sm:w-auto text-base font-semibold"
              >
                <MessageCircle size={20} />
                {t('WhatsApp-এ মেসেজ করুন', 'Message on WhatsApp')}
              </a>
              <Link
                to="/enquiry"
                className="btn-outline flex w-full items-center justify-center gap-2 rounded-full px-8 py-4 sm:w-auto text-base font-semibold"
              >
                <Send size={20} />
                {t('ওয়েবসাইট বানাতে চান?', 'Want a website?')}
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
