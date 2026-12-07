import { FormEvent, useState } from 'react';
import { MessageCircle, CheckCircle2, Loader2 } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import BrowserMockup from '@/components/BrowserMockup';
import { ELS_URL } from '@/components/ElsShowcase';
import Reveal from '@/components/Reveal';
import supabase from '@/lib/supabase';
import { useLanguage } from '@/hooks/useLanguage';
import { waLink, WHATSAPP_DISPLAY } from '@/constants';

const SHOP_TYPES = [
  { bn: 'ফ্যাশন হাউস', en: 'Fashion House' },
  { bn: 'ফার্মেসি', en: 'Pharmacy' },
  { bn: 'বেকারি', en: 'Bakery' },
  { bn: 'ইলেকট্রনিক্স', en: 'Electronics' },
  { bn: 'মুদি দোকান', en: 'Grocery Store' },
  { bn: 'অন্যান্য', en: 'Other' },
];

type Status = 'idle' | 'sending' | 'done' | 'error';

export default function Enquiry() {
  const [status, setStatus] = useState<Status>('idle');
  const [form, setForm] = useState({
    shop_name: '',
    owner_name: '',
    phone: '',
    shop_type: '',
    products: '',
  });
  const { t } = useLanguage();

  const set = (k: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    const { error } = await supabase.from('demo_requests').insert({
      shop_name: form.shop_name.trim(),
      owner_name: form.owner_name.trim(),
      phone: form.phone.trim(),
      shop_type: form.shop_type,
      products: form.products.trim() || null,
    });
    setStatus(error ? 'error' : 'done');
  };

  return (
    <>
      <section className="relative overflow-hidden pb-24 pt-36">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 60% 50% at 50% -10%, rgba(0,180,216,0.18), transparent 70%)',
          }}
        />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            badge={t('মেসেজ পাঠান', 'Send a message')}
            title={t('ওয়েবসাইট বানাতে চান?', 'Want a website built?')}
            subtitle={t('আপনার দোকানের কথা লিখুন, আমরা WhatsApp-এ কথা বলবো।', 'Write about your shop, and we will talk on WhatsApp.')}
          />

          {/* Real website preview (v2: browser frame, real ELS site) */}
          <Reveal delay={200} direction="none">
            <div className="mx-auto mt-14 w-full max-w-[640px]">
              <BrowserMockup
                url="elsmbstu.qzz.io"
                href={ELS_URL}
                siteName="English Language Society"
                linkLabel={t('ELS-এর লাইভ ওয়েবসাইট খুলুন', 'Open the live ELS website')}
              >
                <img
                  src="/els-homepage.jpg"
                  alt={t('English Language Society-র ওয়েবসাইটের হোমপেজ', 'Homepage of the English Language Society website')}
                  className="block h-auto w-full"
                />
              </BrowserMockup>
              <p className="mt-4 text-center text-sm font-semibold text-navy-900/50">{t('এমন দেখতে হবে আপনার দোকানের ওয়েবসাইট', 'Your shop website will look like this')}</p>
            </div>
          </Reveal>

          {/* Form / confirmation */}
          <div className="mx-auto mt-12 max-w-2xl">
            {status === 'done' ? (
              <Reveal clip>
                <div className="rounded-3xl border border-[#25D366]/40 bg-[#25D366]/8 p-10 text-center">
                  <CheckCircle2 size={64} className="mx-auto text-[#25D366]" />
                  <h3 className="mt-5 text-2xl font-bold">{t('ধন্যবাদ!', 'Thank you!')}</h3>
                  <p className="mt-3 text-lg leading-relaxed text-navy-900/75">
                    {t('আপনার মেসেজ পেয়ে গেছি। আমরা WhatsApp-এ কথা বলবো।', 'We have got your message. We will talk on WhatsApp.')}
                  </p>
                  <p className="mt-1.5 text-sm text-navy-900/50">
                    {t('জরুরি হলে সরাসরি মেসেজ করুন:', 'If it is urgent, message us directly:')} {WHATSAPP_DISPLAY}
                  </p>
                  <a
                    href={waLink(t('আসসালামু আলাইকুম, আমি ওয়েবসাইট বানানোর জন্য ফর্ম পূরণ করেছি।', 'Hello, I have filled in the form to get a website built.'))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 inline-flex items-center gap-2.5 rounded-2xl bg-[#25D366] px-8 py-4 text-lg font-bold text-white transition-transform hover:scale-[1.03]"
                  >
                    <MessageCircle size={22} />
                    {t('WhatsApp-এ মেসেজ করুন', 'Message on WhatsApp')}
                  </a>
                </div>
              </Reveal>
            ) : (
              <Reveal delay={300} clip>
                <form
                  onSubmit={handleSubmit}
                  className="rounded-3xl border border-aqua-200 bg-white p-8 md:p-10"
                >
                  <h3 className="text-2xl font-bold">{t('আপনার দোকানের কথা লিখুন', 'Write about your shop')}</h3>
                  <p className="mt-2 text-[15px] text-navy-900/55">
                    {t('যতটুকু পারেন লিখুন — বাকিটা আমরা WhatsApp-এ জেনে নেব।', 'Write as much as you can — we will ask the rest on WhatsApp.')}
                  </p>

                  <div className="mt-8 grid gap-5 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-sm font-semibold text-navy-900/70">
                        {t('দোকানের নাম', 'Shop name')} <span className="text-aqua-600">*</span>
                      </span>
                      <input
                        required
                        value={form.shop_name}
                        onChange={set('shop_name')}
                        placeholder={t('আপনার দোকানের নাম', 'Your shop name')}
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-navy-900 placeholder:text-navy-900/30 focus:border-aqua-400 focus:outline-none focus:ring-2 focus:ring-aqua-400/30"
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-sm font-semibold text-navy-900/70">
                        {t('আপনার নাম', 'Your name')} <span className="text-aqua-600">*</span>
                      </span>
                      <input
                        required
                        value={form.owner_name}
                        onChange={set('owner_name')}
                        placeholder={t('যেমন: মোঃ করিম মিয়া', 'e.g. Md. Karim Mia')}
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-navy-900 placeholder:text-navy-900/30 focus:border-aqua-400 focus:outline-none focus:ring-2 focus:ring-aqua-400/30"
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-sm font-semibold text-navy-900/70">
                        {t('ফোন / WhatsApp নম্বর', 'Phone / WhatsApp number')} <span className="text-aqua-600">*</span>
                      </span>
                      <input
                        required
                        type="tel"
                        value={form.phone}
                        onChange={set('phone')}
                        placeholder="01XXXXXXXXX"
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-navy-900 placeholder:text-navy-900/30 focus:border-aqua-400 focus:outline-none focus:ring-2 focus:ring-aqua-400/30"
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-sm font-semibold text-navy-900/70">
                        {t('দোকানের ধরন', 'Shop type')} <span className="text-aqua-600">*</span>
                      </span>
                      <select
                        required
                        value={form.shop_type}
                        onChange={set('shop_type')}
                        className="w-full appearance-none rounded-xl border border-slate-300 bg-white px-4 py-3 text-navy-900 focus:border-aqua-400 focus:outline-none focus:ring-2 focus:ring-aqua-400/30"
                      >
                        <option value="" disabled className="bg-white">
                          {t('বেছে নিন...', 'Choose...')}
                        </option>
                        {SHOP_TYPES.map((ty) => (
                          <option key={ty.bn} value={ty.bn} className="bg-white">
                            {t(ty.bn, ty.en)}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="block sm:col-span-2">
                      <span className="mb-1.5 block text-sm font-semibold text-navy-900/70">
                        {t('আপনি কী কী বিক্রি করেন?', 'What do you sell?')}
                      </span>
                      <textarea
                        rows={4}
                        value={form.products}
                        onChange={set('products')}
                        placeholder={t('যেমন: পাঞ্জাবি, শাড়ি, থ্রি-পিস, লুঙ্গি — দাম ৩০০ থেকে ৫০০০ টাকা', 'e.g. Panjabi, saree, three-piece, lungi — prices from Tk 300 to Tk 5,000')}
                        className="w-full resize-none rounded-xl border border-slate-300 bg-white px-4 py-3 text-navy-900 placeholder:text-navy-900/30 focus:border-aqua-400 focus:outline-none focus:ring-2 focus:ring-aqua-400/30"
                      />
                    </label>
                  </div>

                  {status === 'error' && (
                    <p className="mt-5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-[15px] text-red-600">
                      {t('সমস্যা হয়েছে, আবার চেষ্টা করুন। কাজ না করলে WhatsApp-এ মেসেজ করুন।', 'Something went wrong, please try again. If it still does not work, message us on WhatsApp.')}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="btn-aqua mt-8 flex w-full items-center justify-center gap-2.5 rounded-2xl px-6 py-4 text-lg font-bold disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === 'sending' ? (
                      <>
                        <Loader2 size={22} className="animate-spin" />
                        {t('পাঠানো হচ্ছে...', 'Sending...')}
                      </>
                    ) : (
                      t('মেসেজ পাঠান', 'Send message')
                    )}
                  </button>
                  <p className="mt-4 text-center text-sm text-navy-900/45">
                    {t('আপনার তথ্য শুধু আপনার সাথে কথা বলার জন্য ব্যবহার হবে। কাউকে বিক্রি করা হবে না।', 'Your information will only be used to talk to you. It will not be sold to anyone.')}
                  </p>
                </form>
              </Reveal>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
