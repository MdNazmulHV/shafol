import { MessageCircle, Globe, ShoppingBag, Camera, MapPin, Server, HeartHandshake } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import TiltCard from '@/components/TiltCard';
import FlipCard from '@/components/FlipCard';
import Reveal from '@/components/Reveal';
import BigCTA from '@/components/BigCTA';
import { waLink } from '@/constants';

const SERVICES = [
  {
    icon: Globe,
    title: 'ওয়েবসাইট',
    short: 'আপনার দোকানের নিজের পেজ',
    detail: 'গুগলে খুঁজলেই আপনার দোকান পাওয়া যাবে। দোকানের নাম, ঠিকানা, ফোন নম্বর, পণ্যের তালিকা — সব এক জায়গায়। মোবাইলে সুন্দর দেখায়।',
    price: '৳৩,৯৯৯ থেকে',
  },
  {
    icon: ShoppingBag,
    title: 'WhatsApp অর্ডার',
    short: 'কাস্টমার মেসেজ করেই অর্ডার',
    detail: 'কাস্টমার ওয়েবসাইটে পণ্য দেখে এক ক্লিকে আপনার WhatsApp-এ মেসেজ পাঠাবে। অর্ডার হাতড়ে ধরার মতো সহজ — কোনো অ্যাপ ডাউনলোড লাগবে না।',
    price: '৳৬,৯৯৯ থেকে',
  },
  {
    icon: Camera,
    title: 'ছবি ও পণ্য তালিকা',
    short: 'পণ্যের সুন্দর ছবি ও দাম',
    detail: 'আপনার পণ্যের ছবি তুলে পরিষ্কার করে সাজিয়ে দেব, দামসহ। ভালো ছবি দেখলে কাস্টমারের আগ্রহ বাড়ে — বিক্রিও বাড়ে।',
    price: '৳১,৫০০ থেকে',
  },
  {
    icon: MapPin,
    title: 'গুগল ম্যাপ',
    short: 'দোকান ম্যাপে খুঁজে পাওয়া যাবে',
    detail: 'গুগল ম্যাপে আপনার দোকানের লোকেশন যোগ করে দেব। কাস্টমার "নিয়ার মি" খুঁজলেই আপনার দোকান দেখাবে এবং রাস্তা দেখে আসতে পারবে।',
    price: '৳৫০০ থেকে',
  },
  {
    icon: Server,
    title: 'ডোমেইন ও হোস্টিং',
    short: 'আপনার নিজের নামে ঠিকানা',
    detail: 'যেমন apnardokan.com — আপনার দোকানের নিজের ওয়েব ঠিকানা। সারা বছর চলবে, আমরাই সব রিনিউ করে রাখব। নামটা আপনারই থাকবে।',
    price: '৳১,২০০/বছর থেকে',
  },
  {
    icon: HeartHandshake,
    title: 'মাসিক যত্ন',
    short: 'আমরাই সব আপডেট রাখব',
    detail: 'নতুন পণ্য, নতুন দাম, ছবি বদলানো — মাসে মাসে সব আপডেট করে দেব। সমস্যা হলে সাথে সাথে ঠিক করব। আপনি চিন্তাই করবেন না।',
    price: '৳৫০০/মাস থেকে',
  },
];

export default function Services() {
  return (
    <>
      <section className="relative overflow-hidden pb-20 pt-36">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 60% 50% at 50% -10%, rgba(0,180,216,0.18), transparent 70%)',
          }}
        />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            badge="আমাদের সেবা"
            title="যা যা পাবেন — সব সহজ ভাষায়"
            subtitle="প্রতিটি কার্ডে ক্লিক করলে পেছনে বিস্তারিত দেখা যায়। পছন্দ হলে WhatsApp-এ মেসেজ করুন।"
          />
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 120} clip={i % 2 === 0}>
                <FlipCard
                  className="h-[380px]"
                  front={
                    <TiltCard className="h-full rounded-3xl" maxTilt={11}>
                      <div className="flex h-full flex-col rounded-3xl border border-aqua-400/20 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-8">
                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-aqua-400/12 text-aqua-300">
                          <s.icon size={32} />
                        </div>
                        <h3 className="mt-6 text-2xl font-bold">{s.title}</h3>
                        <p className="mt-2 text-white/60">{s.short}</p>
                        <p className="mt-auto text-sm font-semibold text-aqua-300">{s.price}</p>
                        <p className="mt-1 text-xs text-white/40">বিস্তারিত দেখতে ক্লিক করুন ↻</p>
                      </div>
                    </TiltCard>
                  }
                  back={
                    <div className="flex h-full flex-col rounded-3xl border border-aqua-400/40 bg-gradient-to-b from-aqua-900/70 to-navy-950 p-8">
                      <h3 className="text-2xl font-bold text-aqua-300">{s.title}</h3>
                      <p className="mt-4 flex-1 text-[15px] leading-relaxed text-white/80">{s.detail}</p>
                      <p className="text-sm font-bold text-aqua-300">{s.price}</p>
                      <a
                        href={waLink(`আমি "${s.title}" সেবা সম্পর্কে জানতে চাই।`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 font-bold text-white transition-transform hover:scale-[1.03]"
                      >
                        <MessageCircle size={18} />
                        WhatsApp-এ জিজ্ঞেস করুন
                      </a>
                    </div>
                  }
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <BigCTA
        title="কোন সেবা আপনার দরকার বুঝতে পারছেন না?"
        subtitle="কোনো সমস্যা নেই। WhatsApp-এ আপনার দোকানের নাম বলুন — আমরা বুঝিয়ে বলব কোনটা আপনার জন্য ভালো।"
      />
    </>
  );
}
