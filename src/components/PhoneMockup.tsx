import { CSSProperties } from 'react';

export type ScreenId = 'home' | 'products' | 'whatsapp' | 'map' | 'payment' | 'order';
export type ShopKind = 'fashion' | 'pharmacy' | 'bakery' | 'electronics' | 'grocery';

type ShopConfig = {
  name: string;
  accent: string;
  accentSoft: string;
  tagline: string;
  categories: string[];
  products: { name: string; price: string; emoji: string }[];
  mapAddress: string;
};

const SHOPS: Record<ShopKind, ShopConfig> = {
  fashion: {
    name: 'রূপসা ফ্যাশন হাউস',
    accent: '#00B4D8',
    accentSoft: 'rgba(0,180,216,0.12)',
    tagline: 'নতুন পোশাকে নতুন আপনি',
    categories: ['পাঞ্জাবি', 'শাড়ি', 'থ্রি-পিস', 'শার্ট', 'টি-শার্ট'],
    products: [
      { name: 'কটন পাঞ্জাবি', price: '৳১,২৫০', emoji: '👔' },
      { name: 'রেশমি শাড়ি', price: '৳২,৪০০', emoji: '🥻' },
      { name: 'সেমিফরমাল শার্ট', price: '৳১,১০০', emoji: '👕' },
      { name: 'থ্রি-পিস সেট', price: '৳৩,৮০০', emoji: '👗' },
    ],
    mapAddress: 'টাঙ্গাইল সদর, মেইন রোড',
  },
  pharmacy: {
    name: 'জীবনদায়ী ফার্মেসি',
    accent: '#2DD4A8',
    accentSoft: 'rgba(45,212,168,0.12)',
    tagline: 'আপনার স্বাস্থ্যসেবা পাশেই',
    categories: ['ট্যাবলেট', 'সিরাপ', 'ডায়াপার', 'স্বাস্থ্যপণ্য', 'শিশুপণ্য'],
    products: [
      { name: 'ভিটামিন-সি ট্যাবলেট', price: '৳৮০', emoji: '💊' },
      { name: 'বেবি ডায়াপার (প্যাক)', price: '৳৪৫০', emoji: '🍼' },
      { name: 'স্যানিটাইজার ৫০০ মি.লি.', price: '৳১৫০', emoji: '🧴' },
      { name: 'গ্লুকোমিটার কিট', price: '৳১,৬০০', emoji: '🩸' },
    ],
    mapAddress: 'টাঙ্গাইল সদর, হাসপাতাল রোড',
  },
  bakery: {
    name: 'মিষ্টি ঘর বেকারি',
    accent: '#F4A950',
    accentSoft: 'rgba(244,169,80,0.12)',
    tagline: 'সবসময় টাটকা, সবসময় মিষ্টি',
    categories: ['কেক', 'পিঠা', 'রুটি', 'কুকিজ', 'চাটনি'],
    products: [
      { name: 'চকলেট কেক (১ পাউন্ড)', price: '৳৬৫০', emoji: '🎂' },
      { name: 'চিনির পিঠা (৪টি)', price: '৳১২০', emoji: '🥮' },
      { name: 'বাটার কুকিজ (প্যাকেট)', price: '৳১৮০', emoji: '🍪' },
      { name: 'মালাই চাপ রুটি', price: '৳৬০', emoji: '🥖' },
    ],
    mapAddress: 'টাঙ্গাইল সদর, বাস স্ট্যান্ড সংলগ্ন',
  },
  electronics: {
    name: 'ডিজিটাল ওয়ার্ল্ড',
    accent: '#5B8DEF',
    accentSoft: 'rgba(91,141,239,0.12)',
    tagline: 'আসল পণ্য, আসল ওয়ারেন্টি',
    categories: ['মোবাইল', 'চার্জার', 'ইয়ারফোন', 'পাওয়ার ব্যাংক', 'অ্যাক্সেসরিজ'],
    products: [
      { name: 'ওয়্যারলেস ইয়ারবাডস', price: '৳১,৮০০', emoji: '🎧' },
      { name: 'ফাস্ট চার্জার ৩৩W', price: '৳৯৫০', emoji: '🔌' },
      { name: 'পাওয়ার ব্যাংক ১০০০০mAh', price: '৳১,৫০০', emoji: '🔋' },
      { name: 'টাইপ-সি ক্যাবল', price: '৳২৫০', emoji: '🔗' },
    ],
    mapAddress: 'টাঙ্গাইল সদর, নিউ মার্কেট রোড',
  },
  grocery: {
    name: 'সবুজ মুদি দোকান',
    accent: '#6BCB77',
    accentSoft: 'rgba(107,203,119,0.12)',
    tagline: 'ঘরের সব চাহিদা এক দোকানে',
    categories: ['চাল ডাল', 'তেল ঘি', 'মসলা', 'সাবান', 'বিস্কুট'],
    products: [
      { name: 'সরিষার তেল ১ লিটার', price: '৳২২০', emoji: '🫒' },
      { name: 'আটা ২ কেজি', price: '৳১১০', emoji: '🌾' },
      { name: 'মিক্স মসলা ৫০০ গ্রাম', price: '৳১৬০', emoji: '🧂' },
      { name: 'লাল মসুর ১ কেজি', price: '৳১৩৫', emoji: '🫘' },
    ],
    mapAddress: 'টাঙ্গাইল সদর, কাঁচাবাজার রোড',
  },
};

type Props = {
  screen: ScreenId;
  shop?: ShopKind;
  className?: string;
  style?: CSSProperties;
};

function StatusBar({ accent }: { accent: string }) {
  return (
    <div className="flex items-center justify-between px-5 pt-3 pb-1 text-[10px] font-semibold" style={{ color: accent }}>
      <span>৯:৪১</span>
      <div className="flex items-center gap-1">
        <div className="flex h-2 items-end gap-[1.5px]">
          <div className="w-[2.5px] h-[4px] rounded-sm" style={{ background: accent }} />
          <div className="w-[2.5px] h-[6px] rounded-sm" style={{ background: accent }} />
          <div className="w-[2.5px] h-[8px] rounded-sm" style={{ background: accent }} />
        </div>
        <div className="h-2 w-4 rounded-[3px] border border-current opacity-70">
          <div className="h-full w-3/4 rounded-[1.5px] bg-current" />
        </div>
      </div>
    </div>
  );
}

function Header({ shop }: { shop: ShopConfig }) {
  return (
    <div className="flex items-center gap-2.5 px-4 pt-2 pb-3">
      <div
        className="flex h-8 w-8 items-center justify-center rounded-xl text-sm"
        style={{ background: shop.accentSoft, color: shop.accent }}
      >
        🏪
      </div>
      <div>
        <p className="text-[13px] font-bold leading-tight text-navy-900">{shop.name}</p>
        <p className="text-[9px] text-navy-900/50">{shop.tagline}</p>
      </div>
    </div>
  );
}

function ProductCard({ shop, p }: { shop: ShopConfig; p: { name: string; price: string; emoji: string } }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-2">
      <div
        className="mb-1.5 flex h-14 items-center justify-center rounded-lg text-2xl"
        style={{ background: shop.accentSoft }}
      >
        {p.emoji}
      </div>
      <p className="truncate text-[9.5px] font-semibold text-navy-900/90">{p.name}</p>
      <div className="mt-0.5 flex items-center justify-between">
        <p className="text-[10px] font-bold" style={{ color: shop.accent }}>
          {p.price}
        </p>
        <span
          className="rounded-md px-1.5 py-0.5 text-[7.5px] font-bold"
          style={{ background: shop.accent, color: '#06263d' }}
        >
          অর্ডার
        </span>
      </div>
    </div>
  );
}

function HomeScreen({ shop }: { shop: ShopConfig }) {
  return (
    <>
      <Header shop={shop} />
      <div className="px-4">
        <div
          className="rounded-2xl p-3.5"
          style={{ background: `linear-gradient(135deg, ${shop.accent}26, ${shop.accent}0d)`, border: `1px solid ${shop.accent}40` }}
        >
          <p className="text-[12px] font-bold text-navy-900">স্বাগতম! 🎉</p>
          <p className="mt-0.5 text-[9px] leading-relaxed text-navy-900/60">
            অনলাইনে দেখে নিন, ডোরস্টেপে বুক করুন। ফ্রি হোম ডেলিভারি টাঙ্গাইল শহরে।
          </p>
        </div>
        <p className="mt-3 text-[10px] font-bold text-navy-900/70">ক্যাটাগরি</p>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {shop.categories.map((c) => (
            <span
              key={c}
              className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[8.5px] text-navy-900/75"
            >
              {c}
            </span>
          ))}
        </div>
        <p className="mt-3 text-[10px] font-bold text-navy-900/70">জনপ্রিয় পণ্য</p>
        <div className="mt-1.5 grid grid-cols-2 gap-2">
          {shop.products.slice(0, 2).map((p) => (
            <ProductCard key={p.name} shop={shop} p={p} />
          ))}
        </div>
      </div>
    </>
  );
}

function ProductsScreen({ shop }: { shop: ShopConfig }) {
  return (
    <>
      <Header shop={shop} />
      <div className="px-4">
        <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2">
          <span className="text-[10px]">🔍</span>
          <span className="text-[9px] text-navy-900/40">পণ্য খুঁজুন...</span>
        </div>
        <div className="mt-2 flex gap-1.5 overflow-hidden">
          {shop.categories.slice(0, 3).map((c, i) => (
            <span
              key={c}
              className="shrink-0 rounded-full px-2.5 py-1 text-[8px] font-semibold"
              style={
                i === 0
                  ? { background: shop.accent, color: '#06263d' }
                  : { border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(10,25,47,0.7)' }
              }
            >
              {c}
            </span>
          ))}
        </div>
        <div className="mt-2.5 grid grid-cols-2 gap-2">
          {shop.products.map((p) => (
            <ProductCard key={p.name} shop={shop} p={p} />
          ))}
        </div>
      </div>
    </>
  );
}

function WhatsAppScreen({ shop }: { shop: ShopConfig }) {
  return (
    <>
      <div
        className="flex items-center gap-2 px-4 pt-3 pb-2"
        style={{ background: 'rgba(37,211,102,0.12)', borderBottom: '1px solid rgba(37,211,102,0.25)' }}
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366]/20 text-sm">🏪</div>
        <div>
          <p className="text-[11px] font-bold text-navy-900">{shop.name}</p>
          <p className="text-[8px] text-[#25D366]">অনলাইন</p>
        </div>
        <span className="ml-auto text-[10px]">📞</span>
      </div>
      <div className="space-y-2 px-3 pt-2">
        <div className="max-w-[80%] rounded-xl rounded-tl-sm bg-slate-100 p-2.5">
          <p className="text-[9px] leading-relaxed text-navy-900/85">
            আসসালামু আলাইকুম। আপনার দোকানের {shop.products[0].name} আছে কি?
          </p>
          <p className="mt-0.5 text-right text-[7px] text-navy-900/35">৯:৩২ এ.এম.</p>
        </div>
        <div className="ml-auto max-w-[80%] rounded-xl rounded-tr-sm bg-[#DCF8C6] p-2.5">
          <p className="text-[9px] leading-relaxed text-navy-900/90">
            ওয়ালাইকুম সালাম। জি আছে! আজকেই পাঠিয়ে দেব। মোট: {shop.products[0].price}
          </p>
          <p className="mt-0.5 text-right text-[7px] text-navy-900/40">৯:৩৪ এ.এম.</p>
        </div>
        <div className="max-w-[85%] rounded-xl rounded-tl-sm bg-slate-100 p-2.5">
          <p className="text-[9px] leading-relaxed text-navy-900/85">ঠিক আছে, অর্ডার কনফার্ম! 🎉</p>
          <p className="mt-0.5 text-right text-[7px] text-navy-900/35">৯:৩৫ এ.এম.</p>
        </div>
        <div className="rounded-full border border-slate-300 bg-slate-50 px-3 py-2">
          <p className="text-[8.5px] text-navy-900/40">মেসেজ লিখুন...</p>
        </div>
      </div>
    </>
  );
}

function MapScreen({ shop }: { shop: ShopConfig }) {
  return (
    <>
      <Header shop={shop} />
      <div className="px-4">
        <div
          className="relative h-40 overflow-hidden rounded-2xl border border-slate-200"
          style={{ background: '#E8F1F5' }}
        >
          <svg viewBox="0 0 300 160" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
            <path d="M-10 130 Q80 100 150 118 T310 90" stroke="#C3D5E0" strokeWidth="14" fill="none" />
            <path d="M40 -10 Q60 70 30 170" stroke="#C3D5E0" strokeWidth="10" fill="none" />
            <path d="M120 -10 Q130 60 110 170" stroke="#D3E0E8" strokeWidth="8" fill="none" />
            <path d="M220 -10 Q200 80 240 170" stroke="#C3D5E0" strokeWidth="12" fill="none" />
            <path d="M-10 60 Q100 45 310 55" stroke="#D3E0E8" strokeWidth="7" fill="none" />
            <path
              d="M60 140 Q110 120 150 90 T240 40"
              stroke={shop.accent}
              strokeWidth="3.5"
              fill="none"
              strokeDasharray="7 5"
              strokeLinecap="round"
            />
            <circle cx="240" cy="40" r="26" fill={`${shop.accent}22`} />
          </svg>
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full">
            <div className="flex flex-col items-center">
              <div
                className="flex h-9 w-9 items-center justify-center rounded-full text-sm shadow-lg"
                style={{ background: shop.accent, boxShadow: `0 0 24px ${shop.accent}88` }}
              >
                📍
              </div>
              <div className="mt-0.5 h-1.5 w-6 rounded-full bg-white/15 blur-[2px]" />
            </div>
          </div>
          <div className="absolute bottom-2 left-2 rounded-lg bg-white/90 px-2 py-1 text-[8px] text-navy-900/80">
            🕐 প্রতিদিন সকাল ৯টা - রাত ৯টা
          </div>
        </div>
        <div className="mt-2.5 rounded-xl border border-slate-200 bg-white p-3">
          <p className="text-[10px] font-bold text-navy-900">{shop.name}</p>
          <p className="mt-0.5 text-[8.5px] leading-relaxed text-navy-900/55">📍 {shop.mapAddress}</p>
          <div className="mt-2 flex gap-1.5">
            <span
              className="flex-1 rounded-lg py-1.5 text-center text-[8.5px] font-bold"
              style={{ background: shop.accent, color: '#06263d' }}
            >
              🧭 রাস্তা দেখুন
            </span>
            <span className="flex-1 rounded-lg border border-slate-300 py-1.5 text-center text-[8.5px] text-navy-900/75">
              📞 কল করুন
            </span>
          </div>
        </div>
      </div>
    </>
  );
}

function PaymentScreen({ shop }: { shop: ShopConfig }) {
  return (
    <>
      <Header shop={shop} />
      <div className="px-4">
        <div
          className="rounded-2xl p-3"
          style={{ background: `linear-gradient(135deg, ${shop.accent}26, ${shop.accent}0d)`, border: `1px solid ${shop.accent}40` }}
        >
          <p className="text-[9px] text-navy-900/60">অর্ডার সামারি</p>
          <div className="mt-1.5 space-y-1">
            {shop.products.slice(0, 3).map((p) => (
              <div key={p.name} className="flex justify-between text-[8.5px]">
                <span className="text-navy-900/75">{p.name}</span>
                <span className="font-semibold text-navy-900/90">{p.price}</span>
              </div>
            ))}
          </div>
          <div className="mt-2 flex justify-between border-t border-slate-300 pt-1.5 text-[10px] font-bold">
            <span>সর্বমোট</span>
            <span style={{ color: shop.accent }}>৳২,০৩০</span>
          </div>
        </div>
        <p className="mt-3 text-[10px] font-bold text-navy-900/70">পেমেন্ট মাধ্যম</p>
        <div className="mt-1.5 space-y-1.5">
          {[
            { name: 'বিকাশ', color: '#E2136E', emoji: '📱' },
            { name: 'নগদ', color: '#F6921E', emoji: '💳' },
            { name: 'ক্যাশ অন ডেলিভারি', color: '#6BCB77', emoji: '💵' },
          ].map((m, i) => (
            <div
              key={m.name}
              className="flex items-center gap-2 rounded-xl border p-2"
              style={
                i === 0
                  ? { borderColor: `${m.color}88`, background: `${m.color}14` }
                  : { borderColor: 'rgba(10,25,47,0.12)', background: 'rgba(10,25,47,0.03)' }
              }
            >
              <span className="text-sm">{m.emoji}</span>
              <span className="text-[9.5px] font-semibold text-navy-900/85">{m.name}</span>
              {i === 0 && (
                <span className="ml-auto flex h-3.5 w-3.5 items-center justify-center rounded-full text-[7px] font-bold" style={{ background: m.color, color: '#fff' }}>
                  ✓
                </span>
              )}
            </div>
          ))}
        </div>
        <button
          className="mt-3 w-full rounded-xl py-2.5 text-center text-[10px] font-bold"
          style={{ background: shop.accent, color: '#06263d' }}
        >
          অর্ডার কনফার্ম করুন
        </button>
      </div>
    </>
  );
}

function OrderScreen({ shop }: { shop: ShopConfig }) {
  return (
    <>
      <Header shop={shop} />
      <div className="px-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-3.5 text-center">
          <div
            className="mx-auto flex h-12 w-12 items-center justify-center rounded-full text-2xl"
            style={{ background: shop.accentSoft }}
          >
            ✅
          </div>
          <p className="mt-2 text-[12px] font-bold text-navy-900">অর্ডার সফল হয়েছে!</p>
          <p className="mt-0.5 text-[8.5px] text-navy-900/55">অর্ডার নম্বর: #{shop.name.length}৪২৯</p>
        </div>
        <div className="mt-3 rounded-xl border border-slate-200 bg-white p-3">
          <p className="text-[9px] font-bold text-navy-900/80">অর্ডার স্ট্যাটাস</p>
          <div className="mt-2 space-y-2">
            {[
              { label: 'অর্ডার প্লেস হয়েছে', done: true },
              { label: 'দোকানে প্রস্তুত হচ্ছে', done: true },
              { label: 'ডেলিভারিতে আসছে', done: false },
              { label: 'ডেলিভারি সম্পন্ন', done: false },
            ].map((s, i) => (
              <div key={s.label} className="flex items-center gap-2">
                <div
                  className="flex h-4 w-4 items-center justify-center rounded-full text-[7px]"
                  style={s.done ? { background: shop.accent, color: '#06263d' } : { border: '1px solid rgba(255,255,255,0.2)' }}
                >
                  {s.done ? '✓' : ''}
                </div>
                {i < 3 && <div className="absolute" />}
                <span className={`text-[8.5px] ${s.done ? 'text-navy-900/85' : 'text-navy-900/40'}`}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-3 rounded-xl p-3" style={{ background: 'rgba(37,211,102,0.1)', border: '1px solid rgba(37,211,102,0.3)' }}>
          <p className="text-[8.5px] leading-relaxed text-navy-900/75">
            ডেলিভারি আপডেট পেতে WhatsApp-এ মেসেজ করুন। আমরা ১ ঘণ্টার মধ্যে উত্তর দিই।
          </p>
        </div>
      </div>
    </>
  );
}

export default function PhoneMockup({ screen, shop = 'fashion', className = '', style }: Props) {
  const cfg = SHOPS[shop];
  return (
    <div
      className={`relative rounded-[2.2rem] border-[3px] border-slate-300 bg-gradient-to-b from-navy-800 to-navy-950 p-2 shadow-[0_30px_80px_rgba(0,0,0,0.55),0_0_60px_rgba(0,180,216,0.12)] ${className}`}
      style={style}
    >
      <div className="pointer-events-none absolute left-1/2 top-2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-black/60" />
      <div className="overflow-hidden rounded-[1.7rem] bg-white" style={{ minHeight: 0 }}>
        <StatusBar accent={cfg.accent} />
        {screen === 'home' && <HomeScreen shop={cfg} />}
        {screen === 'products' && <ProductsScreen shop={cfg} />}
        {screen === 'whatsapp' && <WhatsAppScreen shop={cfg} />}
        {screen === 'map' && <MapScreen shop={cfg} />}
        {screen === 'payment' && <PaymentScreen shop={cfg} />}
        {screen === 'order' && <OrderScreen shop={cfg} />}
        <div className="pb-2" />
      </div>
    </div>
  );
}

export const SHOP_CONFIGS = SHOPS;
