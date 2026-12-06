import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import MagneticButton from './MagneticButton';
import Reveal from './Reveal';
import { waLink } from '@/constants';

type Props = {
  title?: string;
  subtitle?: string;
};

export default function BigCTA({
  title = 'আপনার দোকানের ওয়েবসাইট আজই শুরু করুন',
  subtitle = 'আগে ফ্রি ডেমো দেখুন। পছন্দ হলে তবেই টাকা দিন — কোনো ঝুঁকি নেই।',
}: Props) {
  return (
    <section className="relative overflow-hidden py-24">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 90% at 50% 110%, rgba(0,180,216,0.22), transparent 65%)',
        }}
      />
      <div className="relative mx-auto max-w-3xl px-5 text-center">
        <Reveal clip>
          <h2 className="text-3xl font-bold leading-snug md:text-5xl">{title}</h2>
        </Reveal>
        <Reveal delay={150}>
          <p className="mt-5 text-lg leading-relaxed text-white/60">{subtitle}</p>
        </Reveal>
        <Reveal delay={300}>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <MagneticButton className="btn-aqua rounded-2xl px-8 py-4 text-lg font-bold">
              <Link to="/free-demo">ফ্রি ডেমো নিন</Link>
            </MagneticButton>
            <MagneticButton className="btn-outline rounded-2xl px-8 py-4 text-lg font-bold">
              <a
                href={waLink('আসসালামু আলাইকুম, আমি আমার দোকানের জন্য ওয়েবসাইট চাই।')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <MessageCircle size={20} />
                WhatsApp-এ কথা বলুন
              </a>
            </MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
