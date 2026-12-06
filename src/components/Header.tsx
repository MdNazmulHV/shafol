import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, MessageCircle } from 'lucide-react';
import Logo from './Logo';
import { waLink } from '@/constants';

const NAV = [
  { to: '/', label: 'হোম' },
  { to: '/services', label: 'সেবা' },
  { to: '/pricing', label: 'প্যাকেজ' },
  { to: '/work', label: 'কাজের নমুনা' },
  { to: '/about', label: 'আমাদের কথা' },
  { to: '/faq', label: 'প্রশ্নোত্তর' },
  { to: '/contact', label: 'যোগাযোগ' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-aqua-400/15 bg-navy-900/85 shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link to="/" aria-label="শফল হোম">
          <Logo size={42} />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="প্রধান মেনু">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className={({ isActive }) =>
                `rounded-xl px-3.5 py-2 text-[15px] font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-aqua-400/15 text-aqua-300'
                    : 'text-white/70 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              {n.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/free-demo"
            className="btn-aqua hidden rounded-xl px-5 py-2.5 text-[15px] font-semibold md:inline-flex"
          >
            ফ্রি ডেমো নিন
          </Link>
          <a
            href={waLink('আসসালামু আলাইকুম, আমি আমার দোকানের জন্য ওয়েবসাইট চাই।')}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-11 w-11 items-center justify-center rounded-xl bg-[#25D366]/15 text-[#25D366] transition-all hover:bg-[#25D366]/25 md:flex"
            aria-label="WhatsApp-এ মেসেজ করুন"
          >
            <MessageCircle size={22} />
          </a>
          <button
            ref={menuBtnRef}
            onClick={() => setOpen(!open)}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-aqua-400/25 bg-white/[0.05] text-white lg:hidden"
            aria-label={open ? 'মেনু বন্ধ করুন' : 'মেনু খুলুন'}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div
        className={`fixed inset-0 top-[72px] z-40 bg-navy-900/97 backdrop-blur-xl transition-all duration-300 lg:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <nav className="flex h-full flex-col gap-1 overflow-y-auto px-6 py-8" aria-label="মোবাইল মেনু">
          {NAV.map((n, i) => (
            <NavLink
              key={n.to}
              to={n.to}
              style={{ transitionDelay: open ? `${i * 40}ms` : '0ms' }}
              className={({ isActive }) =>
                `rounded-2xl px-4 py-3.5 text-xl font-semibold transition-all duration-300 ${
                  open ? 'translate-x-0 opacity-100' : 'translate-x-6 opacity-0'
                } ${
                  isActive
                    ? 'bg-aqua-400/15 text-aqua-300'
                    : 'text-white/80 hover:bg-white/5'
                }`
              }
            >
              {n.label}
            </NavLink>
          ))}
          <div className="mt-auto flex flex-col gap-3 pb-8">
            <Link
              to="/free-demo"
              className="btn-aqua rounded-2xl px-5 py-4 text-center text-lg font-bold"
            >
              ফ্রি ডেমো নিন
            </Link>
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-2xl border border-[#25D366]/40 bg-[#25D366]/10 px-5 py-4 text-lg font-bold text-[#25D366]"
            >
              <MessageCircle size={22} />
              WhatsApp: 01521-749687
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
