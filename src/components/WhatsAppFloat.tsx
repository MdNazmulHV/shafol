import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { X } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { waLink } from '@/constants';

function WhatsAppIcon({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.336 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

const PAGE_MESSAGES: Record<string, { bn: string; en: string }> = {
  '/pricing': { bn: 'আসসালামু আলাইকুম, প্যাকেজের দাম সম্পর্কে জানতে চাই।', en: 'Hello, I want to know about the package prices.' },
  '/work': { bn: 'আসসালামু আলাইকুম, নমুনার মতো ওয়েবসাইট চাই।', en: 'Hello, I want a website like the samples.' },
  '/services': { bn: 'আসসালামু আলাইকুম, সেবা সম্পর্কে জানতে চাই।', en: 'Hello, I want to know about the services.' },
};

export default function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const [greeted, setGreeted] = useState(false);
  const [autoOpened, setAutoOpened] = useState(false);
  const [openedAt, setOpenedAt] = useState<Date | null>(null);
  const interactedRef = useRef(false);
  const floatBtnRef = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();
  const { t, lang } = useLanguage();

  const pageMsg = PAGE_MESSAGES[pathname];
  const chatLink = waLink(
    pageMsg ? t(pageMsg.bn, pageMsg.en) : t('আসসালামু আলাইকুম, আমি আমার দোকানের জন্য ওয়েবসাইট চাই।', 'Hello, I want a website for my shop.'),
  );

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!visible || greeted) return;
    // Mobile: never auto-open, the card would cover most of the screen.
    if (window.matchMedia('(max-width: 767px)').matches) return;
    const t = setTimeout(() => {
      setOpen(true);
      setGreeted(true);
      setAutoOpened(true);
    }, 6000);
    return () => clearTimeout(t);
  }, [visible, greeted]);

  // An auto-opened popup must never sit on top of content: close it after
  // 8s unless the user touched it. A popup the user opened by hand stays.
  useEffect(() => {
    if (!autoOpened || !open) return;
    const t = setTimeout(() => {
      if (!interactedRef.current) {
        setOpen(false);
        setAutoOpened(false);
      }
    }, 8000);
    return () => clearTimeout(t);
  }, [autoOpened, open]);

  const closePopup = (returnFocus = false) => {
    setOpen(false);
    setAutoOpened(false);
    if (returnFocus) floatBtnRef.current?.focus();
  };

  // Capture the time once, when the popup opens, not on every render.
  useEffect(() => {
    if (open) setOpenedAt(new Date());
  }, [open]);

  // Escape closes the popup and returns focus to the float button.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closePopup(true);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div
      className={`fixed bottom-[calc(88px+env(safe-area-inset-bottom))] right-4 z-50 flex flex-col items-end gap-3 transition-all duration-500 lg:bottom-5 lg:right-5 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-24 opacity-0'
      }`}
    >
      {open && (
        <div
          role="dialog"
          aria-label={t('WhatsApp চ্যাট', 'WhatsApp chat')}
          aria-live="polite"
          onPointerDown={() => {
            interactedRef.current = true;
          }}
          className="wa-popup w-[320px] max-w-[calc(100vw-2.5rem)] overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lift dark:border-white/10 dark:bg-navy-900"
        >          <div className="flex items-center gap-3 bg-[#075E54] px-4 py-3 text-white">
            <img
              src="/logo-mark.png"
              alt=""
              width={36}
              height={36}
              className="rounded-full bg-white"
            />
            <div className="min-w-0 flex-1 leading-tight">
              <p className="font-bold">সফল Shafol</p>
              <p className="text-xs text-white/80">{t('একজন মানুষ এই নম্বর থেকে উত্তর দেবে', 'A person will reply from this number')}</p>
            </div>
            <button
              type="button"
              onClick={() => closePopup(true)}
              aria-label={t('বন্ধ করুন', 'Close')}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-white/15"
            >
              <X size={18} />
            </button>
          </div>
          <div className="bg-[#ECE5DD] px-4 py-4 dark:bg-navy-950">
            <div className="max-w-[85%] rounded-xl rounded-tl-sm bg-white px-3.5 py-2.5 text-base leading-relaxed text-navy-900 shadow-sm dark:bg-navy-800 dark:text-slate-100">
              {t('আসসালামু আলাইকুম! আপনার দোকানের নামটা লিখে পাঠান।', 'Hello! Send us your shop name.')}
            </div>
            <p className="mt-2 text-right text-xs text-navy-900/70 dark:text-slate-400">
              {openedAt
                ? openedAt.toLocaleTimeString(lang === 'bn' ? 'bn-BD' : 'en-BD', { hour: '2-digit', minute: '2-digit' })
                : ''}
            </p>
          </div>
          <div className="p-3">
            <a
              href={chatLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-4 py-3 font-bold text-navy-950 transition-colors hover:bg-[#1eb856]"
            >
              <WhatsAppIcon size={22} />
              {t('WhatsApp-এ চ্যাট শুরু করুন', 'Start a WhatsApp chat')}
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        ref={floatBtnRef}
        onClick={() => {
          if (open) {
            closePopup(true);
          } else {
            setAutoOpened(false);
            setOpen(true);
          }
        }}
        aria-label={t('WhatsApp-এ মেসেজ করুন', 'Message on WhatsApp')}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-navy-950 shadow-[0_10px_28px_rgba(37,211,102,0.45)] transition-transform hover:scale-105 active:scale-95"
      >
        {open ? <X size={26} /> : <WhatsAppIcon size={30} />}
      </button>
    </div>
  );
}
