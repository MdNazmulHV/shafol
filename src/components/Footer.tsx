import { Link } from 'react-router-dom';
import { MessageCircle, MapPin, Clock, Phone, Facebook } from 'lucide-react';
import Logo from './Logo';
import { waLink, WHATSAPP_DISPLAY, ADDRESS, HOURS, FACEBOOK_URL } from '@/constants';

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
    <footer className="relative border-t border-slate-200 bg-slate-50">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-aqua-400/60 to-transparent" />
      <div className="mx-auto max-w-7xl px-5 pb-28 pt-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo size={46} />
            <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-navy-900/60">
              টাঙ্গাইলের দোকান-বাজারকে অনলাইনে আনাই আমাদের কাজ। আগে ফ্রি ডেমো দেখুন, পছন্দ হলে তবেই টাকা দিন।
            </p>
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-xl border border-[#25D366]/40 bg-[#25D366]/10 px-4 py-3.5 font-semibold text-[#25D366] transition-colors hover:bg-[#25D366]/20"
            >
              <MessageCircle size={18} />
              {WHATSAPP_DISPLAY}
            </a>
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 rounded-xl border border-[#1877F2]/40 bg-[#1877F2]/10 px-4 py-3.5 font-semibold text-[#1877F2] transition-colors hover:bg-[#1877F2]/20"
            >
              <Facebook size={18} />
              ফেসবুক পেজ
            </a>
          </div>

          <div>
            <h3 className="text-lg font-bold text-navy-900">সব পেজ</h3>
            <ul className="mt-4 space-y-2.5">
              {LINKS.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-[15px] text-navy-900/60 transition-colors hover:text-aqua-600"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-navy-900">যোগাযোগ</h3>
            <ul className="mt-4 space-y-3.5 text-[15px] text-navy-900/60">
              <li className="flex items-start gap-2.5">
                <MapPin size={18} className="mt-0.5 shrink-0 text-aqua-600" />
                <span>{ADDRESS}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock size={18} className="mt-0.5 shrink-0 text-aqua-600" />
                <span>{HOURS}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone size={18} className="mt-0.5 shrink-0 text-aqua-600" />
                <a
                  href={waLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-aqua-600"
                >
                  WhatsApp: {WHATSAPP_DISPLAY}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-navy-900">শর্তাবলি</h3>
            <ul className="mt-4 space-y-2.5">
              {LEGAL.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-[15px] text-navy-900/60 transition-colors hover:text-aqua-600"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-2xl border border-aqua-200 bg-aqua-50 p-4">
              <p className="text-sm leading-relaxed text-navy-900/65">
                পছন্দ না হলে টাকা দিতে হবে না। প্রথমে ফ্রি ডেমো দেখুন।
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 md:flex-row">
          <p className="text-sm text-navy-900/45">
            © {new Date().getFullYear()} সফল Shafol — টাঙ্গাইল, বাংলাদেশ
          </p>
          <p className="text-sm text-navy-900/45">
            প্রতিষ্ঠাতা: মোঃ নাজমুল হাসান ভূঁইয়া
          </p>
        </div>
      </div>
    </footer>
  );
}
