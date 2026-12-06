import { FormEvent, useState } from 'react';
import { MessageCircle, CheckCircle2, Clock, Loader2 } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import PhoneMockup from '@/components/PhoneMockup';
import TiltCard from '@/components/TiltCard';
import Reveal from '@/components/Reveal';
import supabase from '@/lib/supabase';
import { waLink, WHATSAPP_DISPLAY } from '@/constants';

const SHOP_TYPES = ['ফ্যাশন হাউস', 'ফার্মেসি', 'বেকারি', 'ইলেকট্রনিক্স', 'মুদি দোকান', 'অন্যান্য'];

type Status = 'idle' | 'sending' | 'done' | 'error';

export default function FreeDemo() {
  const [status, setStatus] = useState<Status>('idle');
  const [form, setForm] = useState({
    shop_name: '',
    owner_name: '',
    phone: '',
    shop_type: '',
    products: '',
  });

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
            badge="ফ্রি ডেমো"
            title="নিচের ডেমোটা দেখুন — এমনটাই পাবেন আপনার দোকানের জন্য"
            subtitle="এটি একটি নমুনা ডেমো। আপনার দোকানের নাম-পণ্য দিয়ে আসল ডেমো বানিয়ে ৪৮ ঘণ্টার মধ্যে WhatsApp-এ পাঠানো হবে।"
          />

          {/* Sample demo phone */}
          <Reveal delay={200} direction="none">
            <div className="mt-14 flex justify-center">
              <TiltCard maxTilt={8}>
                <div className="relative">
                  <div
                    className="pointer-events-none absolute -inset-10 rounded-full"
                    style={{ background: 'radial-gradient(circle, rgba(0,180,216,0.22), transparent 70%)' }}
                  />
                  <PhoneMockup screen="products" shop="fashion" className="animate-floaty w-[300px]" />
                  <span className="glass-strong absolute -right-10 top-10 hidden rounded-2xl px-4 py-2.5 text-sm font-semibold text-aqua-300 md:block">
                    ← এটি একটি নমুনা ডেমো
                  </span>
                </div>
              </TiltCard>
            </div>
          </Reveal>

          <Reveal delay={250}>
            <div className="mx-auto mt-8 max-w-2xl text-center">
              <p className="inline-flex items-center gap-2 rounded-full border border-aqua-400/30 bg-aqua-400/10 px-5 py-2.5 text-base font-semibold text-aqua-300">
                <Clock size={18} />
                ডেমো পাবেন ৪৮ ঘণ্টার মধ্যে
              </p>
            </div>
          </Reveal>

          {/* Form / confirmation */}
          <div className="mx-auto mt-12 max-w-2xl">
            {status === 'done' ? (
              <Reveal clip>
                <div className="rounded-3xl border border-[#25D366]/40 bg-[#25D366]/8 p-10 text-center">
                  <CheckCircle2 size={64} className="mx-auto text-[#25D366]" />
                  <h3 className="mt-5 text-2xl font-bold">ধন্যবাদ!</h3>
                  <p className="mt-3 text-lg leading-relaxed text-white/75">
                    আপনার ডেমো ৪৮ ঘণ্টার মধ্যে WhatsApp-এ পাঠানো হবে।
                  </p>
                  <p className="mt-1.5 text-sm text-white/50">
                    জরুরি হলে সরাসরি মেসেজ করুন: {WHATSAPP_DISPLAY}
                  </p>
                  <a
                    href={waLink('আসসালামু আলাইকুম, আমি ফ্রি ডেমোর জন্য ফর্ম পূরণ করেছি।')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 inline-flex items-center gap-2.5 rounded-2xl bg-[#25D366] px-8 py-4 text-lg font-bold text-white transition-transform hover:scale-[1.03]"
                  >
                    <MessageCircle size={22} />
                    WhatsApp-এ মেসেজ করুন
                  </a>
                </div>
              </Reveal>
            ) : (
              <Reveal delay={300} clip>
                <form
                  onSubmit={handleSubmit}
                  className="rounded-3xl border border-aqua-400/20 bg-white/[0.03] p-8 md:p-10"
                >
                  <h3 className="text-2xl font-bold">ফ্রি ডেমোর জন্য ফর্ম পূরণ করুন</h3>
                  <p className="mt-2 text-[15px] text-white/55">
                    যতটুকু পারেন লিখুন — বাকিটা আমরা WhatsApp-এ জেনে নেব।
                  </p>

                  <div className="mt-8 grid gap-5 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-sm font-semibold text-white/70">
                        দোকানের নাম <span className="text-aqua-400">*</span>
                      </span>
                      <input
                        required
                        value={form.shop_name}
                        onChange={set('shop_name')}
                        placeholder="যেমন: রূপসা ফ্যাশন হাউস"
                        className="w-full rounded-xl border border-white/15 bg-navy-800/60 px-4 py-3 text-white placeholder:text-white/30 focus:border-aqua-400 focus:outline-none focus:ring-2 focus:ring-aqua-400/30"
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-sm font-semibold text-white/70">
                        আপনার নাম <span className="text-aqua-400">*</span>
                      </span>
                      <input
                        required
                        value={form.owner_name}
                        onChange={set('owner_name')}
                        placeholder="যেমন: মোঃ করিম মিয়া"
                        className="w-full rounded-xl border border-white/15 bg-navy-800/60 px-4 py-3 text-white placeholder:text-white/30 focus:border-aqua-400 focus:outline-none focus:ring-2 focus:ring-aqua-400/30"
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-sm font-semibold text-white/70">
                        ফোন / WhatsApp নম্বর <span className="text-aqua-400">*</span>
                      </span>
                      <input
                        required
                        type="tel"
                        value={form.phone}
                        onChange={set('phone')}
                        placeholder="01XXXXXXXXX"
                        className="w-full rounded-xl border border-white/15 bg-navy-800/60 px-4 py-3 text-white placeholder:text-white/30 focus:border-aqua-400 focus:outline-none focus:ring-2 focus:ring-aqua-400/30"
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-sm font-semibold text-white/70">
                        দোকানের ধরন <span className="text-aqua-400">*</span>
                      </span>
                      <select
                        required
                        value={form.shop_type}
                        onChange={set('shop_type')}
                        className="w-full appearance-none rounded-xl border border-white/15 bg-navy-800/60 px-4 py-3 text-white focus:border-aqua-400 focus:outline-none focus:ring-2 focus:ring-aqua-400/30"
                      >
                        <option value="" disabled className="bg-navy-800">
                          বেছে নিন...
                        </option>
                        {SHOP_TYPES.map((t) => (
                          <option key={t} value={t} className="bg-navy-800">
                            {t}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="block sm:col-span-2">
                      <span className="mb-1.5 block text-sm font-semibold text-white/70">
                        আপনি কী কী বিক্রি করেন?
                      </span>
                      <textarea
                        rows={4}
                        value={form.products}
                        onChange={set('products')}
                        placeholder="যেমন: পাঞ্জাবি, শাড়ি, থ্রি-পিস, লুঙ্গি — দাম ৩০০ থেকে ৫০০০ টাকা"
                        className="w-full resize-none rounded-xl border border-white/15 bg-navy-800/60 px-4 py-3 text-white placeholder:text-white/30 focus:border-aqua-400 focus:outline-none focus:ring-2 focus:ring-aqua-400/30"
                      />
                    </label>
                  </div>

                  {status === 'error' && (
                    <p className="mt-5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-[15px] text-red-300">
                      সমস্যা হয়েছে, আবার চেষ্টা করুন। কাজ না করলে WhatsApp-এ মেসেজ করুন।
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
                        পাঠানো হচ্ছে...
                      </>
                    ) : (
                      'ফ্রি ডেমোর জন্য পাঠান'
                    )}
                  </button>
                  <p className="mt-4 text-center text-sm text-white/45">
                    আপনার তথ্য শুধু ডেমো বানানোর জন্য ব্যবহার হবে। কাউকে বিক্রি করা হবে না।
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
