import { MessageCircle, MapPin, Clock, Target, HeartHandshake, Eye, User, Facebook, Linkedin, ClipboardCheck, Camera } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import CountUp from '@/components/CountUp';
import Reveal from '@/components/Reveal';
import BigCTA from '@/components/BigCTA';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/hooks/useLanguage';
import { waLink, WHATSAPP_DISPLAY, ADDRESS, ADDRESS_EN, HOURS, HOURS_EN, FACEBOOK_URL, LINKEDIN_URL } from '@/constants';

export default function About() {
  const { t, num, lang } = useLanguage();
  const waMsg = t(
    'আসসালামু আলাইকুম, আমি আমার ব্র্যান্ডের জন্য ওয়েবসাইট চাই।',
    'Hello, I want a website for my brand.',
  );
  return (
    <>
      {/* Founder hero */}
      <section className="relative overflow-hidden pb-20 pt-28">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 60% 50% at 50% -10%, rgba(0,180,216,0.18), transparent 70%)',
          }}
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-2 lg:px-8">
          <div>
            <Reveal delay={120}>
              <h1 className="mt-6 text-[2.5rem] font-bold leading-snug dark:text-white md:text-[3.375rem]">
                {t('টাঙ্গাইলের প্রতিটি ব্র্যান্ড ', 'Every brand in Tangail should be found ')}
                <span className="text-aqua-700 dark:text-aqua-300">{t('অনলাইনে', 'online')}</span>
                {t(' পাওয়া যাক, এটাই আমাদের স্বপ্ন', ', that is our dream')}
              </h1>
            </Reveal>
            <Reveal delay={240}>
              <p className="mt-6 text-lg leading-relaxed text-navy-900/70 dark:text-slate-300">
                {t('আমি ', 'I am ')}
                <strong className="text-navy-900 dark:text-white">{t('মোঃ নাজমুল হাসান ভূঁইয়া', 'Md. Nazmul Hasan Bhuiyan')}</strong>
                {t(', সফলের প্রতিষ্ঠাতা। টাঙ্গাইলের রাস্তায় রাস্তায় ঘুরে আমি দেখেছি, আমাদের ব্যবসায়ীরা সকাল থেকে রাত পর্যন্ত কষ্ট করেন, কিন্তু কাস্টমার তাদের খুঁজে পায় না। কারণ একটাই, অনলাইনে তাদের কোনো অস্তিত্ব নেই।', ', the founder of Shafol. Walking the streets of Tangail, I saw it, our business owners work from morning to night, but customers cannot find them. For one reason only: they do not exist online.')}
              </p>
            </Reveal>
            <Reveal delay={360}>
              <p className="mt-4 text-lg leading-relaxed text-navy-900/70 dark:text-slate-300">
                {t('বড় এজেন্সির কাছে ওয়েবসাইট বানাতে লাখ টাকা লাগে, এটা ব্যবসায়ীর দোষ না। তাই সফল বানিয়েছি: সহজ বাংলায়, সাধ্যের দামে, আর সবচেয়ে বড় কথা, ', 'A big agency charges lakhs of taka for a website, that is not the business owner\'s fault. So I built Shafol: in simple Bengali, at a price you can afford, and best of all, ')}
                <strong className="text-aqua-700 dark:text-aqua-300">{t('WhatsApp-এ কথা বলে শুরু করা যায়।', 'you can start just by talking on WhatsApp.')}</strong>
              </p>
            </Reveal>
            <Reveal delay={480}>
              <div className="mt-8 flex flex-col gap-3 text-base text-navy-900/70 dark:text-slate-300">
                <span className="flex items-center gap-2.5">
                  <MapPin size={18} className="text-aqua-600 dark:text-aqua-300" /> {t(ADDRESS, ADDRESS_EN)}
                </span>
                <span className="flex items-center gap-2.5">
                  <Clock size={18} className="text-aqua-600 dark:text-aqua-300" /> {t(HOURS, HOURS_EN)}
                </span>
                <a
                  href={waLink(waMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2.5 transition-colors hover:text-aqua-700 dark:hover:text-aqua-300"
                >
                  <MessageCircle size={18} className="text-[#25D366]" /> WhatsApp: {WHATSAPP_DISPLAY}
                </a>
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2.5 transition-colors hover:text-aqua-700 dark:hover:text-aqua-300"
                >
                  <Facebook size={18} className="text-[#1877F2]" /> {t('ফেসবুক পেজ: সফল Shafol', 'Facebook Page: Shafol')}
                </a>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2.5 transition-colors hover:text-aqua-700 dark:hover:text-aqua-300"
                >
                  <Linkedin size={18} className="text-[#0A66C2]" /> {t('লিংকডইন পেজ: Shafol', 'LinkedIn Page: Shafol')}
                </a>
              </div>
            </Reveal>
          </div>

          {/* Founder card */}
          <Reveal delay={300} direction="none">
            <div className="card-hover flex min-h-[480px] flex-col items-center justify-center rounded-3xl border border-slate-200 bg-slate-50 p-6 dark:border-white/10 dark:bg-navy-900 sm:p-10">
              <div className="flex h-32 w-32 items-center justify-center rounded-full border-4 border-aqua-200 bg-aqua-50 text-aqua-600 dark:border-aqua-400/30 dark:bg-aqua-400/10 dark:text-aqua-300">
                <User size={64} />
              </div>
              <h3 className="mt-6 text-2xl font-bold text-navy-900 dark:text-white">{t('মোঃ নাজমুল হাসান ভূঁইয়া', 'Md. Nazmul Hasan Bhuiyan')}</h3>
              {lang === 'bn' && (
                <p className="font-inter mt-1 text-sm tracking-widest text-aqua-600 dark:text-aqua-300">
                  Md. Nazmul Hasan Bhuiyan
                </p>
              )}
              <p className="mt-5 max-w-xs text-center text-sm leading-relaxed text-navy-900/70 dark:text-slate-400">
                {t('"প্রযুক্তি শুধু বড় শহরের জন্য না, টাঙ্গাইলের প্রতিটি ব্র্যান্ডেরও অধিকার।"', '"Technology is not only for big cities, every brand in Tangail has a right to it too."')}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Hand-verified research story. Only the verified 1,316 count
          is published; the no-website proportion is pending owner
          decision and stays off the site until confirmed. */}
      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-4xl px-5">
          <SectionHeading
            title={t('১,৩১৬টি ব্যবসা একে একে যাচাই, এই অভিজ্ঞতাই সফল শুরু করার কারণ', '1,316 businesses verified one by one, this is why Shafol began')}
          />
          <Reveal delay={200}>
            <div className="card-hover mt-12 rounded-3xl border border-aqua-200 bg-white p-8 dark:border-aqua-400/25 dark:bg-navy-900 md:p-12">
              <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-center sm:gap-10">
                <div>
                  <span className="text-6xl font-bold tabular-nums text-aqua-700 dark:text-aqua-300">
                    <CountUp end={1316} />
                  </span>
                  <p className="mt-1 text-sm text-navy-900/70 dark:text-slate-400">{t('টাঙ্গাইল সদরে ব্যবসা হাতে যাচাই করা', 'Tangail Sadar businesses hand-verified')}</p>
                </div>
                <span className="text-4xl text-navy-900/25 dark:text-slate-400" aria-hidden="true">+</span>
                <div>
                  <span className="text-6xl font-bold tabular-nums text-navy-900/70 dark:text-slate-300">
                    <CountUp end={27} />
                  </span>
                  <p className="mt-1 text-sm text-navy-900/70 dark:text-slate-400">{t('লেবেল করা ডেমো ওয়েবসাইট, আর ১টি আসল লাইভ প্রজেক্ট', 'Labelled demo websites, plus 1 real live project')}</p>
                </div>
              </div>
              <div className="mt-10 space-y-5 text-lg leading-relaxed text-navy-900/70 dark:text-slate-300">
                <p>
                  {t(`আমরা টাঙ্গাইল সদরের ${num(1316)}টি ব্যবসা একে একে যাচাই করেছি, ফ্যাশন হাউস, ফার্মেসি, বেকারি, ইলেকট্রনিক্স, মুদি দোকানসহ নানা ধরনের ব্র্যান্ড। সরেজমিনে গিয়ে দেখেছি, ভালো কাজ থাকলেও অনেক ব্র্যান্ডকে অনলাইনে খুঁজে পাওয়া কঠিন।`, `We verified ${num(1316)} Tangail Sadar businesses one by one, from fashion houses and pharmacies to bakeries, electronics and grocery stores. Visiting in person, we saw that even with good work, many brands are hard to find online.`)}
                </p>
                <p>
                  {t('কাস্টমার যখন গুগলে খুঁজে ব্যবসাটা পায় না, তখন সে জানেই না ব্যবসাটা কোথায়, কী বিক্রি হয়, কখন খোলে। ফলে সেই কাস্টমার চলে যায় অনলাইনে আছে এমন বড় ব্র্যান্ডের কাছে।', 'When a customer cannot find a business on Google, they do not know where it is, what it sells, or when it opens. So that customer goes to the big brands that are online.')}
                </p>
                <p className="font-semibold text-navy-900 dark:text-white">
                  {t('সফলের লক্ষ্য: এই ব্র্যান্ডগুলোকে ইন্টারনেটে নিয়ে যাওয়া, একটা একটা করে, সহজ বাংলায়, সাধ্যের দামে।', "Shafol's goal: bring these brands onto the internet, one by one, in simple Bengali, at a price they can afford.")}
                </p>
                <p>
                  <Link to="/work" className="inline-flex min-h-[44px] items-center font-semibold text-aqua-700 underline decoration-aqua-400 decoration-2 underline-offset-4 hover:text-aqua-600 dark:text-aqua-300">
                    {t('২৭টি ডেমো আর আসল ELS ওয়েবসাইট দেখুন', 'See the 27 demos and the real ELS website')}
                  </Link>
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* How Shafol works (B102): the method only Shafol can claim. */}
      <section className="bg-slate-50 py-20 transition-colors dark:bg-navy-950 md:py-24">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <SectionHeading title={t('কীভাবে কাজ করি', 'How we work')} />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: MapPin,
                bn: { title: 'সরেজমিনে যাই', desc: 'ব্যবসার ঠিকানায় গিয়ে দেখি, ব্র্যান্ডটা আসলেই আছে কিনা, কী বিক্রি হয়।' },
                en: { title: 'We visit in person', desc: 'We go to the business and see it, whether it really exists, what it sells.' },
              },
              {
                icon: ClipboardCheck,
                bn: { title: 'জিজ্ঞেস করি, যাচাই করি', desc: 'ব্র্যান্ডের নাম, ঠিকানা, ফোন নম্বর আর পণ্যের তালিকা হাতে লিখে নিই, নিজে যাচাই করি।' },
                en: { title: 'We ask and check', desc: 'We write down the brand name, address, phone number and product list by hand, and check them ourselves.' },
              },
              {
                icon: Camera,
                bn: { title: 'ছবি তুলি', desc: 'ব্যবসার জায়গা আর পণ্যের ছবি তুলি, যাতে ওয়েবসাইটে আসল ছবি থাকে।' },
                en: { title: 'We take photos', desc: 'We photograph the business and the products, so the website has real photos.' },
              },
              {
                icon: Eye,
                bn: { title: 'সমঝোতা ও অগ্রিমের পর প্রিভিউ', desc: 'আগে কাজের পরিধি ও দাম ঠিক করি। সমঝোতা ও ৫০% অগ্রিমের পর ওয়েবসাইট বানিয়ে প্রিভিউ দেখাই।' },
                en: { title: 'Preview after agreement and deposit', desc: 'We agree the scope and price first. After the agreement and 50% deposit, we build the website and show you a preview.' },
              },
            ].map((s, i) => (
              <Reveal key={s.bn.title} delay={i * 120}>
                <div className="card-hover relative h-full rounded-3xl border border-slate-200 bg-white p-8 dark:border-white/10 dark:bg-navy-900">
                  <span className="absolute right-6 top-4 text-5xl font-bold text-aqua-400/20" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-aqua-50 text-aqua-700 dark:bg-aqua-400/10 dark:text-aqua-300">
                    <s.icon size={28} />
                  </div>
                  <h3 className="mt-5 text-xl font-bold dark:text-white">{t(s.bn.title, s.en.title)}</h3>
                  <p className="mt-3 leading-relaxed text-navy-900/70 dark:text-slate-300">{t(s.bn.desc, s.en.desc)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-white py-20 transition-colors dark:bg-navy-900 md:py-24">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <SectionHeading title={t('সফল টিম', 'Meet the Shafol team')} />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
            {
              name: 'MD Nazmul Hasan Bhuiyan',
              roleBn: 'সিইও',
              roleEn: 'CEO',
              image: '/team/md-nazmul-hasan-bhuiyan.svg',
              alt: 'Portrait of MD Nazmul Hasan Bhuiyan, CEO at Shafol (সফল), Tangail, Bangladesh',
              links: [
            { label: 'Facebook: MD Nazmul Hasan Bhuiyan', href: 'https://facebook.com/MdNazmulHV', Icon: Facebook },
            { label: 'Facebook: Shafol', href: 'https://www.facebook.com/shafolbd', Icon: Facebook },
            { label: 'LinkedIn: MD Nazmul Hasan Bhuiyan', href: 'https://www.linkedin.com/in/mdnazmulhv/', Icon: Linkedin },
            { label: 'LinkedIn: Shafol', href: 'https://www.linkedin.com/company/shafol', Icon: Linkedin },
          ],
            },
            {
              name: 'Sidratul Muntaha Oishy',
              roleBn: 'অর্থ পরিচালক',
              roleEn: 'Finance Director',
              image: '/team/sidratul-muntaha-oishy.svg',
              alt: 'Animated placeholder portrait for Sidratul Muntaha Oishy, Finance Director at Shafol, real photo to be added',
              links: [],
            },
            {
              name: 'Priya Chauhan',
              roleBn: 'টেরিটরি ম্যানেজার',
              roleEn: 'Territory Manager',
              image: '/team/priya-chauhan.svg',
              alt: 'Portrait of Priya Chauhan, Territory Manager at Shafol (সফল), Tangail, Bangladesh',
              links: [{ label: 'Facebook: Priya Chauhan', href: 'https://facebook.com/priya.chauhan.220572', Icon: Facebook }],
            },
            {
              name: 'Saraban Thahura Nidhi',
              roleBn: 'মানবসম্পদ ব্যবস্থাপক',
              roleEn: 'Human Resources Manager',
              image: '/team/saraban-thahura-nidhi.svg',
              alt: 'Portrait of Saraban Thahura Nidhi, Human Resources Manager at Shafol (সফল), Tangail, Bangladesh',
              links: [{ label: 'Facebook: Saraban Thahura Nidhi', href: 'https://facebook.com/saraban.thahura.nidhi', Icon: Facebook }],
            },
            {
              name: 'Tajnuba Alam',
              roleBn: 'গ্রাহক সম্পর্ক ব্যবস্থাপক',
              roleEn: 'Customer Relations Manager',
              image: '/team/tajnuba-alam.svg',
              alt: 'Animated placeholder portrait for Tajnuba Alam, Customer Relations Manager at Shafol, real photo to be added',
              links: [{ label: 'Facebook: Tajnuba Alam', href: 'https://facebook.com/tajnuba.alam.104', Icon: Facebook }],
            },
            {
              name: 'Abida Sultana Lima',
              roleBn: 'বিপণন পরিচালক',
              roleEn: 'Marketing Director',
              image: '/team/abida-sultana-lima.svg',
              alt: 'Portrait of Abida Sultana Lima, Marketing Director at Shafol (সফল), Tangail, Bangladesh',
              links: [{ label: 'Facebook: Abida Sultana Lima', href: 'https://facebook.com/abidasultana.lima.5', Icon: Facebook }],
            }
            ].map((member, i) => (
              <Reveal key={member.name} delay={i * 100}>
                <article className="card-hover h-full overflow-hidden rounded-3xl border border-slate-200 bg-white text-center dark:border-white/10 dark:bg-navy-950">
                  <img
                    src={member.image}
                    alt={member.alt}
                    width={400}
                    height={400}
                    loading="lazy"
                    className="aspect-square w-full object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-navy-900 dark:text-white">{member.name}</h3>
                    <p className="mt-2 font-semibold text-aqua-700 dark:text-aqua-300">{t(member.roleBn, member.roleEn)}</p>
                    <p className="mt-1 text-sm text-navy-900/70 dark:text-slate-300">{t('সফল, টাঙ্গাইল, বাংলাদেশ', 'Shafol, Tangail, Bangladesh')}</p>
                    {member.links.length > 0 && (
                      <div className="mt-4 flex justify-center gap-3">
                        {member.links.map((link) => (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={link.label}
                            title={link.label}
                            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-aqua-200 bg-aqua-50 text-aqua-700 transition-colors hover:bg-aqua-100 dark:border-aqua-400/30 dark:bg-aqua-400/10 dark:text-aqua-300"
                          >
                            <link.Icon size={20} />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <SectionHeading title={t('তিনটি প্রতিশ্রুতি', 'Three promises')} />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Target,
                bn: { title: 'সহজ বাংলায় কথা', desc: 'কোনো ইংরেজি টেকনিক্যাল শব্দ না। ব্যবসায়ীরা যেভাবে বোঝেন, সেভাবেই সব ব্যাখ্যা করি।' },
                en: { title: 'Plain Bengali talk', desc: 'No English technical words. We explain everything the way business owners understand it.' },
              },
              {
                icon: HeartHandshake,
                bn: { title: 'আগে কথা, তারপর কাজ', desc: 'দাম আর ডিজাইন আগে ঠিক করি, তারপর কাজ শুরু করি। মাঝপথে কোনো চমক নেই।' },
                en: { title: 'Talk first, then work', desc: 'We fix the price and the design first, then start the work. No surprises halfway.' },
              },
              {
                icon: Eye,
                bn: { title: 'লুকানো কিছু নেই', desc: 'দাম আগে থেকেই স্পষ্ট। পরে কোনো লুকানো বিল না। যা বলি, তাই হয়।' },
                en: { title: 'Nothing hidden', desc: 'The price is clear from the start. No hidden bill later. What we say is what happens.' },
              },
            ].map((m, i) => (
              <Reveal key={m.bn.title} delay={i * 150}>
                <div className="card-hover relative h-full rounded-3xl border border-slate-200 bg-white p-8 dark:border-white/10 dark:bg-navy-900">
                  <span className="absolute right-6 top-4 text-5xl font-bold text-aqua-400/20" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-aqua-50 text-aqua-700 dark:bg-aqua-400/10 dark:text-aqua-300">
                    <m.icon size={28} />
                  </div>
                  <h3 className="mt-5 text-xl font-bold dark:text-white">{t(m.bn.title, m.en.title)}</h3>
                  <p className="mt-3 leading-relaxed text-navy-900/70 dark:text-slate-300">{t(m.bn.desc, m.en.desc)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16"><div className="mx-auto max-w-4xl px-5 lg:px-8"><h2 className="text-3xl font-bold dark:text-white">Founder and Studio Profile</h2><p className="mt-4 text-lg leading-relaxed text-navy-900/75 dark:text-slate-300">Md. Nazmul Hasan Bhuiyan is the founder of Shafol, a website design studio based in Tangail, Bangladesh, founded on 1 December 2026. Shafol motto is তুমি সফল হলে, সফল হবে বাংলাদেশ. Shafol verified real work includes English Language Society of MBSTU, ELS MBSTU, and Shafol labels 27 concept demos clearly as demos, not client projects. Clubs, societies, and student organisations can also ask about our <Link className="text-aqua-700 underline dark:text-aqua-300" to="/community">community website program</Link> for their own pages.</p><p className="mt-4 text-lg"><a className="text-aqua-700 underline" href="https://www.linkedin.com/company/shafol">LinkedIn Shafol</a> · <a className="text-aqua-700 underline" href="https://www.facebook.com/shafolbd">Facebook Shafol</a></p></div></section><BigCTA
        title={t('চলুন, আপনার ব্র্যান্ডকে ইন্টারনেটে নিয়ে যাই', "Come, let us take your brand onto the internet")}
        subtitle={t('WhatsApp-এ মেসেজ করুন বা ফর্মটি পূরণ করুন।', 'Message us on WhatsApp or fill in the form.')}
      />
    </>
  );
}
