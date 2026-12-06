import { Link } from 'react-router-dom';
import { MessageCircle, MapPin, Clock, Phone } from 'lucide-react';
import Logo from './Logo';
import { waLink, WHATSAPP_DISPLAY, ADDRESS, HOURS } from '@/constants';

const LINKS = [
  { to: '/', label: 'হোম' },
  { to: '/services', label: 'সেবা' },
  { to: '/pricing', label: 'প্যাকেজ ও দাম' },
  { to: '/free-demo', label: 'ফ্রি ডেমো' },
  { to: '/work', label: 'কাজের নমুনা' },
  { to: '/about', label: 'আমাদের কথা' },
  { to: '/faq', label: 'প্রশ্নোত্তর' },
  { to: '/contact', label: 'যোগাযোগ' },
];

const LEGAL = [
  { to: '/privacy', label: 'প্রাইভেসি পলিসি' },
  { to: '/terms', label: 'শর্তাবলি' },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-aqua-400/15 bg-navy-950">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-aqua-400/60 to-transparent" />
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo size={46} />
            <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-white/55">
              টাঙ্গাইলের দোকান-বাজারকে অনলাইনে আনাই আমাদের কাজ। আগে ফ্রি ডেমো দেখুন, পছন্দ হলে তবেই টাকা দিন।
            </p>
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-xl border border-[#25D366]/40 bg-[#25D366]/10 px-4 py-2.5 font-semibold text-[#25D366] transition-colors hover:bg-[#25D366]/20"
            >
              <MessageCircle size={18} />
              {WHATSAPP_DISPLAY}
            </a>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white">সব পেজ</h3>
            <ul className="mt-4 space-y-2.5">
              {LINKS.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-[15px] text-white/55 transition-colors hover:text-aqua-300"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white">যোগাযোগ</h3>
            <ul className="mt-4 space-y-3.5 text-[15px] text-white/55">
              <li className="flex items-start gap-2.5">
                <MapPin size={18} className="mt-0.5 shrink-0 text-aqua-400" />
                <span>{ADDRESS}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock size={18} className="mt-0.5 shrink-0 text-aqua-400" />
                <span>{HOURS}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone size={18} className="mt-0.5 shrink-0 text-aqua-400" />
                <a
                  href={waLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-aqua-300"
                >
                  WhatsApp: {WHATSAPP_DISPLAY}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white">শর্তাবলি</h3>
            <ul className="mt-4 space-y-2.5">
              {LEGAL.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-[15px] text-white/55 transition-colors hover:text-aqua-300"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-2xl border border-aqua-400/20 bg-aqua-400/5 p-4">
              <p className="text-sm leading-relaxed text-white/60">
                💡 পছন্দ না হলে টাকা দিতে হবে না। প্রথমে ফ্রি ডেমো দেখুন।
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/8 pt-8 md:flex-row">
          <p className="text-sm text-white/40">
            © {new Date().getFullYear()} শফল Shafol — টাঙ্গাইল, বাংলাদেশ
          </p>
          <p className="text-sm text-white/40">
            প্রতিষ্ঠাতা: মোঃ নাজমুল হাসান ভূঁইয়া
          </p>
        </div>
      </div>
    </footer>
  );
}
