import { FormEvent, useEffect, useRef, useState } from 'react';
import { MessageCircle, CheckCircle2, Loader2, ChevronDown } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import BrowserMockup from '@/components/BrowserMockup';
import { ELS_URL } from '@/components/ElsShowcase';
import Reveal from '@/components/Reveal';
import { getSupabase } from '@/lib/supabase';
import { backupLead, clearLeadBackup, formRateLimited } from '@/lib/formFallback';
import { useLanguage } from '@/hooks/useLanguage';
import { waLink, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from '@/constants';

const SHOP_TYPES = [
  { key: 'fashion', bn: 'ফ্যাশন হাউস', en: 'Fashion House' },
  { key: 'pharmacy', bn: 'ফার্মেসি', en: 'Pharmacy' },
  { key: 'bakery', bn: 'বেকারি', en: 'Bakery' },
  { key: 'electronics', bn: 'ইলেকট্রনিক্স', en: 'Electronics' },
  { key: 'grocery', bn: 'মুদি দোকান', en: 'Grocery Store' },
  { key: 'other', bn: 'অন্যান্য', en: 'Other' },
];

type Status = 'idle' | 'sending' | 'done' | 'error';

const toAsciiDigits = (s: string) => s.replace(/[০-৯]/g, (d) => '০১২৩৪৫৬৭৮৯'.indexOf(d).toString());

export default function Enquiry() {
  const [status, setStatus] = useState<Status>('idle');
  const [fieldError, setFieldError] = useState('');
  const successHeadingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (status === 'done') successHeadingRef.current?.focus();
  }, [status]);
  const [form, setForm] = useState({
    shop_name: '',
    owner_name: '',
    phone: '',
    shop_type: '',
    products: '',
    // Honeypot (B94): invisible to humans, bots that fill it get a fake
    // success and nothing is written to Supabase. Never inserted.
    website: '',
  });
  const { t } = useLanguage();

  // Success-panel WhatsApp message (B92): names the shop the visitor typed,
  // so the chat opens with their brand named.
  const shopName = form.shop_name.trim();
  const successWaMsg = shopName
    ? t(
        `আসসালামু আলাইকুম, আমি ${shopName} এর জন্য ওয়েবসাইট বানাতে চাই। ফর্ম পূরণ করেছি।`,
        `Hello, I want a website built for ${shopName}. I have filled in the form.`,
      )
    : t(
        'আসসালামু আলাইকুম, আমি ওয়েবসাইট বানানোর জন্য ফর্ম পূরণ করেছি।',
        'Hello, I have filled in the form to get a website built.',
      );

  const set = (k: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFieldError('');
    // Honeypot filled: a bot. Fake success, write nothing.
    if (form.website.trim()) {
      setStatus('done');
      return;
    }
    const shop = form.shop_name.trim();
    const owner = form.owner_name.trim();
    const phone = toAsciiDigits(form.phone.trim());
    if (!shop || !owner) {
      setFieldError(t('ব্র্যান্ডের নাম আর আপনার নাম, দুটোই লিখুন।', 'Please write both the brand name and your name.'));
      return;
    }
    if (!/^\+?[0-9\s-]{7,18}$/.test(phone)) {
      setFieldError(t('সঠিক ১১ সংখ্যার মোবাইল নম্বর লিখুন (যেমন: 01521XXXXXX)।', 'Please write a valid phone number with country code if outside Bangladesh.'));
      return;
    }
    if (formRateLimited()) {
      setFieldError(t('একটু অপেক্ষা করে আবার চেষ্টা করুন, অথবা WhatsApp-এ মেসেজ করুন।', 'Please wait a little and try again, or message us on WhatsApp.'));
      return;
    }
    backupLead({ shop_name: shop, owner_name: owner, phone, shop_type: form.shop_type, products: form.products.trim() });
    setStatus('sending');
    try {
      const { error } = await getSupabase().from('demo_requests').insert({
        shop_name: shop,
        owner_name: owner,
        phone,
        shop_type: form.shop_type,
        products: (form.products.trim()+' | Attribution: '+['utm_source','utm_medium','utm_campaign','fbclid','gclid'].map(k=>k+'='+(localStorage.getItem('shafol-'+k)||'')).join(' ')).trim(),
      });
      if (!error) clearLeadBackup();
      setStatus(error ? 'error' : 'done');
    } catch {
      setStatus('error');
    }
  };

  return (
    <>
      <section className="relative overflow-hidden pb-20 pt-28">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 60% 50% at 50% -10%, rgba(0,180,216,0.18), transparent 70%)',
          }}
        />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
          as="h1"
            title={t('ওয়েবসাইট বানাতে চান?', 'Want a website built?')}
            subtitle={t('আপনার ব্র্যান্ডের কথা লিখুন, আমরা WhatsApp-এ কথা বলবো।', 'Write about your brand, and we will talk on WhatsApp.')}
          />

          {/* Real website preview (v2: browser frame, real ELS site) */}
          <Reveal delay={200} direction="none">
            <div className="mx-auto mt-14 w-full max-w-2xl">
              <BrowserMockup
                url="elsmbstu.qzz.io"
                href={ELS_URL}
                siteName="English Language Society"
                linkLabel={t('ELS-এর লাইভ ওয়েবসাইট খুলুন', 'Open the live ELS website')}
              >
                <picture>
                  <source srcSet="/els-homepage.webp" type="image/webp" />
                  <img
                    src="/els-homepage.jpg"
                    alt={t('English Language Society-র ওয়েবসাইটের হোমপেজ', 'Homepage of the English Language Society website')}
                    width={1400}
                    height={990}
                    loading="lazy"
                  decoding="async"
                    className="block h-auto w-full"
                  />
                </picture>
              </BrowserMockup>
              <p className="mt-4 text-center text-sm font-semibold text-navy-900/70 dark:text-slate-300">{t('এমন দেখতে হবে আপনার ব্র্যান্ডের ওয়েবসাইট', 'Your brand website will look like this')}</p>
            </div>
          </Reveal>

          {/* Form / confirmation */}
          <div className="mx-auto mt-12 max-w-2xl">
            {status === 'done' ? (
              <Reveal>
                <div role="status" aria-live="polite" className="rounded-3xl border border-[#25D366]/40 bg-[#25D366]/10 p-10 text-center">
                  <CheckCircle2 size={64} className="mx-auto text-[#25D366]" />
                  <h2 ref={successHeadingRef} tabIndex={-1} className="mt-5 text-2xl font-bold dark:text-white">{t('ধন্যবাদ!', 'Thank you!')}</h2>
                  <p className="mt-3 text-lg leading-relaxed text-navy-900/75 dark:text-slate-300">
                    {t('আপনার মেসেজ পেয়ে গেছি। আমরা WhatsApp-এ কথা বলবো।', 'We have got your message. We will talk on WhatsApp.')}
                  </p>
                  <p className="mt-1.5 text-sm text-navy-900/70 dark:text-slate-300">
                    {t('জরুরি হলে সরাসরি মেসেজ করুন:', 'If it is urgent, message us directly:')}{' '}
                    <a href={waLink(successWaMsg)} target="_blank" rel="noopener noreferrer" className="font-bold text-[#075E54] underline dark:text-[#25D366]">
                      {WHATSAPP_DISPLAY}
                    </a>{' '}
                    {t('অথবা', 'or')}{' '}
                    <a href={`tel:+${WHATSAPP_NUMBER}`} className="font-bold text-[#075E54] underline dark:text-[#25D366]">
                      {t('কল করুন', 'call us')}
                    </a>
                  </p>
                  <a
                    href={waLink(successWaMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 inline-flex items-center gap-2.5 rounded-2xl bg-[#25D366] px-8 py-4 text-lg font-bold text-navy-950 transition-transform hover:scale-[1.03]"
                  >
                    <MessageCircle size={22} />
                    {t('WhatsApp-এ মেসেজ করুন', 'Message on WhatsApp')}
                  </a>
                  <div>
                    <button
                      type="button"
                      onClick={() => {
                        setForm({ shop_name: '', owner_name: '', phone: '', shop_type: '', products: '', website: '' });
                        setStatus('idle');
                      }}
                      className="btn-outline mt-4 inline-block rounded-2xl px-6 py-3 text-base font-bold"
                    >
                      {t('আরেকটি ফর্ম পূরণ করুন', 'Submit another enquiry')}
                    </button>
                  </div>
                </div>
              </Reveal>
            ) : (
              <Reveal delay={300}>
                <form
                  onSubmit={handleSubmit}
                  className="relative rounded-3xl border border-aqua-200 bg-white p-8 dark:border-aqua-400/25 dark:bg-navy-900 md:p-10"
                >
                  <h2 className="text-2xl font-bold dark:text-white">{t('আপনার ব্র্যান্ডের কথা লিখুন', 'Write about your brand')}</h2>
                  <p className="mt-2 text-base text-navy-900/70 dark:text-slate-300">
                    {t('যতটুকু পারেন লিখুন, বাকিটা আমরা WhatsApp-এ জেনে নেব।', 'Write as much as you can, we will ask the rest on WhatsApp.')}
                  </p>

                  <div className="mt-8 grid gap-5 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-sm font-semibold text-navy-900/70 dark:text-slate-300">
                        {t('ব্র্যান্ডের নাম', 'Brand name')} <span aria-hidden="true" className="text-aqua-600 dark:text-aqua-300">*</span>
                      </span>
                      <input
                        required
                        autoComplete="organization"
                        maxLength={100}
                        value={form.shop_name}
                        onChange={set('shop_name')}
                        placeholder={t('আপনার ব্র্যান্ডের নাম', 'Your brand name')}
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-navy-900 placeholder:text-navy-900/60 focus:border-aqua-400 focus:outline-none focus:ring-2 focus:ring-aqua-600 focus:ring-offset-2 dark:border-white/20 dark:bg-navy-950 dark:text-white dark:placeholder:text-slate-500"
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-sm font-semibold text-navy-900/70 dark:text-slate-300">
                        {t('আপনার নাম', 'Your name')} <span aria-hidden="true" className="text-aqua-600 dark:text-aqua-300">*</span>
                      </span>
                      <input
                        required
                        autoComplete="name"
                        maxLength={100}
                        value={form.owner_name}
                        onChange={set('owner_name')}
                        placeholder={t('যেমন: মোঃ করিম মিয়া', 'e.g. Md. Karim Mia')}
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-navy-900 placeholder:text-navy-900/60 focus:border-aqua-400 focus:outline-none focus:ring-2 focus:ring-aqua-600 focus:ring-offset-2 dark:border-white/20 dark:bg-navy-950 dark:text-white dark:placeholder:text-slate-500"
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-sm font-semibold text-navy-900/70 dark:text-slate-300">
                        {t('ফোন / WhatsApp নম্বর', 'Phone / WhatsApp number')} <span aria-hidden="true" className="text-aqua-600 dark:text-aqua-300">*</span>
                      </span>
                      <input
                        required
                        type="tel"
                        autoComplete="tel"
                        inputMode="tel"
                        maxLength={18}
                        pattern="^\+?[0-9\s-]{7,18}$" placeholder="+880 1XXX-XXXXXX or +1 555-0100"
                        value={form.phone}
                        onChange={(e) => setForm((f) => ({ ...f, phone: toAsciiDigits(e.target.value) }))}
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-navy-900 placeholder:text-navy-900/60 focus:border-aqua-400 focus:outline-none focus:ring-2 focus:ring-aqua-600 focus:ring-offset-2 dark:border-white/20 dark:bg-navy-950 dark:text-white dark:placeholder:text-slate-500"
                      />
                    </label>
                    <label className="relative block">
                      <span className="mb-1.5 block text-sm font-semibold text-navy-900/70 dark:text-slate-300">
                        {t('ব্যবসার ধরন', 'Business type')} <span aria-hidden="true" className="text-aqua-600 dark:text-aqua-300">*</span>
                      </span>
                      <select
                        required
                        value={form.shop_type}
                        onChange={set('shop_type')}
                        className="w-full appearance-none rounded-xl border border-slate-300 bg-white px-4 py-3 pr-10 text-navy-900 focus:border-aqua-400 focus:outline-none focus:ring-2 focus:ring-aqua-600 focus:ring-offset-2 dark:border-white/20 dark:bg-navy-950 dark:text-white"
                      >
                        <option value="" disabled className="bg-white">
                          {t('বেছে নিন...', 'Choose...')}
                        </option>
                        {SHOP_TYPES.map((ty) => (
                          <option key={ty.key} value={ty.key} className="bg-white">
                            {t(ty.bn, ty.en)}
                          </option>
                        ))}
                      </select>
                      <ChevronDown size={20} className="pointer-events-none absolute bottom-3.5 right-4 text-navy-900/50 dark:text-slate-400" />
                    </label>
                    <label className="block sm:col-span-2">
                      <span className="mb-1.5 block text-sm font-semibold text-navy-900/70 dark:text-slate-300">
                        {t('আপনি কী কী বিক্রি করেন?', 'What do you sell?')}
                      </span>
                      <textarea
                        rows={4}
                        maxLength={1000}
                        value={form.products}
                        onChange={set('products')}
                        placeholder={t('যেমন: পাঞ্জাবি, শাড়ি, থ্রি-পিস, লুঙ্গি, দাম ৩০০ থেকে ৫০০০ টাকা', 'e.g. Panjabi, saree, three-piece, lungi, prices from Tk 300 to Tk 5,000')}
                        className="w-full resize-none rounded-xl border border-slate-300 bg-white px-4 py-3 text-navy-900 placeholder:text-navy-900/60 focus:border-aqua-400 focus:outline-none focus:ring-2 focus:ring-aqua-600 focus:ring-offset-2 dark:border-white/20 dark:bg-navy-950 dark:text-white dark:placeholder:text-slate-500"
                      />
                    </label>
                  </div>

                  {fieldError && (
                    <p role="alert" className="mt-5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-base text-red-600 dark:text-red-400">
                      {fieldError}
                    </p>
                  )}

                  {/* Honeypot (B94): off-screen, hidden from screen readers and
                      the keyboard. A bot that fills it never reaches Supabase. */}
                  <div aria-hidden="true" className="absolute left-[-9999px] top-auto h-0 w-0 overflow-hidden">
                    <label>
                      Website
                      <input
                        type="text"
                        name="website"
                        autoComplete="off"
                        tabIndex={-1}
                        value={form.website}
                        onChange={set('website')}
                      />
                    </label>
                  </div>

                  {status === 'error' && (
                    <p role="alert" className="mt-5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-base text-red-600 dark:text-red-400">
                      {t('সমস্যা হয়েছে, আবার চেষ্টা করুন। কাজ না করলে WhatsApp-এ মেসেজ করুন।', 'Something went wrong, please try again. If it still does not work, message us on WhatsApp.')}{' '}<a href={waLink(successWaMsg)} target="_blank" rel="noopener noreferrer" className="font-bold underline">WhatsApp: {WHATSAPP_DISPLAY}</a>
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
                  <p className="mt-4 text-center text-sm text-navy-900/70 dark:text-slate-300">
                    {t('আপনার তথ্য শুধু আপনার সাথে কথা বলার জন্য ব্যবহার হবে। কাউকে বিক্রি করা হবে না।', 'Your information will only be used to talk to you. It will not be sold to anyone.')}
                  </p>
                </form>
              </Reveal>
            )}
          </div>

          <div className="mx-auto mt-16 max-w-3xl">
            <h2 className="text-2xl font-bold text-navy-900 dark:text-white">{t('Enquiry পাঠানোর পর যা হবে', 'What happens after you send an enquiry')}</h2>
            <p className="mt-3 text-lg leading-relaxed text-navy-900/75 dark:text-slate-300">{t('Enquiry পেলে আমরা WhatsApp 01521-749687 থেকে যোগাযোগ করে scope, পেজ সংখ্যা আর প্যাকেজ নিশ্চিত করি। প্যাকেজ Essential 3,999 BDT, Professional 6,999 BDT, Custom 14,999 BDT, revision যথাক্রমে 2, 3 ও 5 rounds। Scope নিশ্চিত হলে 50% advance দিয়ে কাজ শুরু, deal, content ও advance final হলে 7 দিনে initial draft, বাকি 50% launch ও handover এর আগে। Domain ও hosting আপনার নিজের নামে আলাদা, setup এ সাহায্য করা হয়। সফল Shafol টাঙ্গাইল, বাংলাদেশ থেকে সারা বিশ্বে অনলাইনে কাজ করে, প্রতিদিন সকাল 9টা থেকে বিকাল 5টা, weekend বন্ধ নেই।', 'After your enquiry, we contact you on WhatsApp 01521-749687 to confirm scope, page count, and package. Packages are Essential 3,999 BDT, Professional 6,999 BDT, and Custom 14,999 BDT, with 2, 3, and 5 revision rounds respectively. Once scope is confirmed, work starts with 50% advance, the initial draft arrives within 7 days after the deal, content, and advance are final, and the remaining 50% is due before launch and handover. Domain and hosting stay separate in your own name, with setup help from us. Shafol works from Tangail, Bangladesh for clients worldwide online, every day from 9 AM to 5 PM, with no weekend closure.')}</p>
          </div>
        </div>
      </section>
    </>
  );
}
