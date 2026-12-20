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
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="field-navy frame-lift relative overflow-hidden rounded-[37px] px-5 py-14 md:px-6 text-center md:py-20"><span aria-hidden="true" className="ghost-word -bottom-8 left-1/2 -translate-x-1/2 text-[8rem] md:text-[11rem]" style={{ WebkitTextStrokeColor: 'rgba(72,202,228,0.35)' }}>সফল</span><div className="relative">
          <Reveal>
            <h2 className="mx-auto max-w-2xl text-[clamp(34px,5vw,54px)] font-semibold leading-[1.08] tracking-tight text-white">{shownTitle}</h2>
          </Reveal>
          <Reveal delay={150}>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/85">{shownSubtitle}</p>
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
                className="flex w-full items-center justify-center gap-2 rounded-full bg-white px-8 py-4 sm:w-auto text-base font-semibold text-navy-900 transition hover:bg-[#EEF6F9]"
              >
                <Send size={20} />
                {t('ওয়েবসাইট বানাতে চান?', 'Want a website?')}
              </Link>
            </div>
          </Reveal>
        </div>
        </div>
      </div>
    </section>
  );
}
