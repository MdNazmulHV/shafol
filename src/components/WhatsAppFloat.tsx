import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { waLink } from '@/constants';

export default function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const t = setInterval(() => setPulse((p) => !p), 2000);
    return () => clearInterval(t);
  }, [visible]);

  return (
    <a
      href={waLink('আসসালামু আলাইকুম, আমি আমার দোকানের জন্য ওয়েবসাইট চাই।')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp-এ মেসেজ করুন"
      className={`fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#25D366] py-3.5 pl-4 pr-5 font-bold text-white shadow-[0_10px_36px_rgba(37,211,102,0.45)] transition-all duration-500 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-24 opacity-0'
      }`}
      style={{ transform: pulse ? 'scale(1.05)' : 'scale(1)', transition: 'transform 0.4s cubic-bezier(0.34,1.56,0.64,1), opacity 0.5s ease, translate 0.5s ease' }}
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/40" aria-hidden="true" />
      <MessageCircle size={24} />
      <span className="hidden sm:inline">WhatsApp-এ মেসেজ করুন</span>
    </a>
  );
}
