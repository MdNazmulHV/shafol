import { FormEvent, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HeartHandshake,
  Users,
  ClipboardList,
  MessagesSquare,
  FolderOpen,
  Globe,
  CheckCircle2,
  XCircle,
  Loader2,
  MessageCircle,
  ChevronDown,
  ShieldCheck,
} from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';
import { getSupabase } from '@/lib/supabase';
import { useLanguage } from '@/hooks/useLanguage';
import { waLink, WHATSAPP_DISPLAY } from '@/constants';

type Status = 'idle' | 'sending' | 'done' | 'error';

const toAsciiDigits = (s: string) => s.replace(/[০-৯]/g, (d) => '০১২৩৪৫৬৭৮৯'.indexOf(d).toString());

const ORG_TYPES = [
  { key: 'nonprofit', bn: 'অলাভজনক সংগঠন', en: 'Nonprofit organisation' },
  { key: 'club', bn: 'ক্লাব', en: 'Club' },
  { key: 'community-group', bn: 'কমিউনিটি গ্রুপ', en: 'Community group' },
  { key: 'other-nonprofit', bn: 'অন্য অলাভজনক উদ্যোগ', en: 'Other nonprofit initiative' },
];

const INPUT =
  'w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-navy-900 placeholder:text-navy-900/60 focus:border-aqua-400 focus:outline-none focus:ring-2 focus:ring-aqua-600 focus:ring-offset-2 dark:border-white/20 dark:bg-navy-950 dark:text-white dark:placeholder:text-slate-500';
const LABEL = 'mb-1.5 block text-sm font-semibold text-navy-900/70 dark:text-slate-300';
const REQ = (
  <span aria-hidden="true" className="text-aqua-600 dark:text-aqua-300">
    *
  </span>
);

const EMPTY = {
  org_name: '',
  org_type: '',
  contact_person: '',
  phone: '',
  email: '',
  facebook: '',
  field_work: '',
  assets_logo: false,
  assets_photos: false,
  assets_text: false,
  assets_none: false,
  domain_pay: '',
  meeting_time: '',
  consent_credit: false,
  website: '',
};

export default function Community() {
  const { t } = useLanguage();
  const [status, setStatus] = useState<Status>('idle');
  const [fieldError, setFieldError] = useState('');
  const [form, setForm] = useState(EMPTY);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (status === 'done') successHeadingRef.current?.focus();
  }, [status]);

  const set = (k: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));
  const setCheck = (k: keyof typeof form) => (e: { target: { checked: boolean } }) =>
    setForm((f) => ({ ...f, [k]: e.target.checked }));

  const assetsList = [
    form.assets_logo ? 'logo' : '',
    form.assets_photos ? 'photos' : '',
    form.assets_text ? 'text/content' : '',
    form.assets_none ? 'none ready yet' : '',
  ]
    .filter(Boolean)
    .join(', ');

  const summary = [
    '[Community Website Program application]',
    `Organisation: ${form.org_name.trim()}`,
    `Type: ${form.org_type}`,
    `Contact person: ${form.contact_person.trim()}`,
    `Phone/WhatsApp: ${toAsciiDigits(form.phone.trim())}`,
    form.email.trim() ? `Email: ${form.email.trim()}` : '',
    form.facebook.trim() ? `Facebook page: ${form.facebook.trim()}` : '',
    `Field work: ${form.field_work.trim()}`,
    `Assets ready: ${assetsList || 'not stated'}`,
    `Domain/hosting pay: ${form.domain_pay || 'not stated'}`,
    form.meeting_time.trim() ? `Meeting time preference: ${form.meeting_time.trim()}` : '',
    `Footer credit consent (Website by Shafol): ${form.consent_credit ? 'yes' : 'no'}`,
  ]
    .filter(Boolean)
    .join('\n');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFieldError('');
    if (form.website.trim()) {
      setStatus('done');
      return;
    }
    const phone = toAsciiDigits(form.phone.trim());
    if (!form.org_name.trim() || !form.contact_person.trim()) {
      setFieldError(
        t('সংগঠনের নাম আর যোগাযোগের ব্যক্তির নাম লিখুন।', 'Please write the organisation name and the contact person.'),
      );
      return;
    }
    if (!form.org_type) {
      setFieldError(
        t(
          'সংগঠনের ধরন বেছে নিন। এই প্রোগ্রাম শুধু অলাভজনক সংগঠন, ক্লাব ও কমিউনিটি গ্রুপের জন্য।',
          'Please choose the organisation type. This program is only for nonprofit organisations, clubs and community groups.',
        ),
      );
      return;
    }
    if (!/^01[3-9][0-9]{8}$/.test(phone)) {
      setFieldError(
        t('সঠিক ১১ সংখ্যার মোবাইল নম্বর লিখুন (যেমন: 01521XXXXXX)।', 'Please write a correct 11-digit mobile number (e.g. 01521XXXXXX).'),
      );
      return;
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setFieldError(t('ইমেইল ঠিকানাটা ঠিক করে লিখুন, অথবা খালি রাখুন।', 'Please correct the email address, or leave it blank.'));
      return;
    }
    if (!form.field_work.trim()) {
      setFieldError(
        t('আপনাদের মাঠের কাজ সম্পর্কে কিছু লিখুন।', 'Please write something about your field work.'),
      );
      return;
    }
    if (!form.domain_pay) {
      setFieldError(
        t('ডোমেইন ও হোস্টিংয়ের খরচ নিয়ে একটি অপশন বেছে নিন।', 'Please choose an option about domain and hosting cost.'),
      );
      return;
    }
    if (!form.consent_credit) {
      setFieldError(
        t(
          'আবেদন পাঠাতে ফুটারে "Website by Shafol" ক্রেডিটে সম্মতি দিন।',
          'To send the application, please agree to the "Website by Shafol" footer credit.',
        ),
      );
      return;
    }
    setStatus('sending');
    try {
      const { error } = await getSupabase().from('contact_messages').insert({
        name: form.contact_person.trim(),
        phone,
        message: summary,
      });
      setStatus(error ? 'error' : 'done');
    } catch {
      setStatus('error');
    }
  };

  const steps = [
    {
      Icon: ClipboardList,
      bnT: '১. আবেদন করুন',
      enT: '1. Apply',
      bn: 'নিচের ফর্মে সংগঠনের কথা লিখুন। আবেদন মানেই ওয়েবসাইট নিশ্চিত নয়, সক্ষমতা অনুযায়ী বেছে নেওয়া হয়।',
      en: 'Fill in the form below about your organisation. Applying does not guarantee a website. Selection depends on capacity.',
    },
    {
      Icon: MessagesSquare,
      bnT: '২. মিটিং',
      enT: '2. Meeting',
      bn: 'যোগ্য মনে হলে আমরা কথা বলব। কাজের পরিধি, পেজ আর সময় দুই পক্ষ মিলে ঠিক করব।',
      en: 'If it looks eligible, we will talk. Scope, pages and timing are agreed together.',
    },
    {
      Icon: FolderOpen,
      bnT: '৩. আপনাদের উপকরণ',
      enT: '3. Your assets',
      bn: 'লোগো, ছবি আর লেখা সংগঠনকেই দিতে হবে। উপকরণ যত তৈরি, ওয়েবসাইট তত দ্রুত হবে।',
      en: 'The organisation provides the logo, photos and text. The more ready your assets, the faster the website.',
    },
    {
      Icon: Globe,
      bnT: '৪. ওয়েবসাইট তৈরি',
      enT: '4. Website built',
      bn: 'সম্মত পরিধির মধ্যে মৌলিক পেজসহ মোবাইল-বান্ধব ওয়েবসাইট বানিয়ে দেওয়া হবে।',
      en: 'We build the website within the agreed scope, with basic pages and a mobile friendly layout.',
    },
  ];

  const included = [
    { bn: 'সম্মত পরিধির মধ্যে ওয়েবসাইট তৈরি', en: 'Website build within the agreed scope' },
    { bn: 'মৌলিক পেজ, যেমন হোম, আমাদের কথা, কাজ, যোগাযোগ', en: 'Basic pages, such as home, about, work and contact' },
    { bn: 'মোবাইলে ঠিকমতো দেখা যায় এমন লেআউট', en: 'A layout that works properly on mobile' },
    { bn: 'সংগঠনের দেওয়া লোগো, ছবি ও লেখা বসানো', en: 'Placing the logo, photos and text you provide' },
  ];
  const notIncluded = [
    { bn: 'ডোমেইন ও হোস্টিংয়ের খরচ', en: 'Domain and hosting cost' },
    { bn: 'পেইড সার্ভিস বা পেইড টুলের খরচ', en: 'Paid services or paid tools' },
    { bn: 'লোগো, ছবি তোলা বা লেখা তৈরি, আলাদা সম্মতি ছাড়া', en: 'Logo design, photography or content writing, unless agreed separately' },
    { bn: 'দোকান, পেমেন্ট বা কাস্টম সফটওয়্যার', en: 'Shop, payment or custom software' },
    { bn: 'নিয়মিত রক্ষণাবেক্ষণ, আলাদা সম্মতি ছাড়া', en: 'Ongoing maintenance, unless agreed separately' },
  ];

  return (
    <>
      <section className="relative overflow-hidden pb-20 pt-28">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 60% 50% at 50% -10%, rgba(0,180,216,0.18), transparent 70%)',
          }}
        />
        <div className="relative mx-auto max-w-6xl px-5 lg:px-8">
          <SectionHeading
            as="h1"
            badge={t('সফল Shafol', 'Shafol')}
            title={t('কমিউনিটি ওয়েবসাইট প্রোগ্রাম', 'Community Website Program')}
            subtitle={t(
              'মাঠে কাজ করা অলাভজনক সংগঠন, ক্লাব ও কমিউনিটি গ্রুপের জন্য আবেদনের মাধ্যমে বিনামূল্যে ওয়েবসাইট। এটা দান নয়, সক্ষমতা অনুযায়ী একটি সুযোগ।',
              'A free website by application for nonprofit organisations, clubs and community groups doing real field work. This is not charity. It is an opportunity offered according to capacity.',
            )}
          />

          <Reveal delay={150}>
            <div className="mx-auto mt-10 max-w-3xl rounded-3xl border border-aqua-200 bg-aqua-50 p-6 dark:border-aqua-400/25 dark:bg-aqua-400/10 md:p-8">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-aqua-700 dark:bg-navy-900 dark:text-aqua-300">
                  <HeartHandshake size={26} />
                </span>
                <div>
                  <h2 className="text-xl font-bold text-navy-900 dark:text-white">
                    {t('কারা আবেদন করতে পারবে?', 'Who can apply?')}
                  </h2>
                  <p className="mt-2 leading-relaxed text-navy-900/75 dark:text-slate-300">
                    {t(
                      'শুধু অলাভজনক সংগঠন, ক্লাব ও কমিউনিটি গ্রুপ। যেমন পথশিশুদের নিয়ে কাজ করা বা ক্যাম্পাস পরিষ্কার রাখা ধরনের উদ্যোগ, যাদের মাঠের কাজ আছে কিন্তু অনলাইনে উপস্থিতি কম।',
                      'Only nonprofit organisations, clubs and community groups. For example, initiatives working with street children or keeping a campus clean, groups with real field work but low online visibility.',
                    )}
                  </p>
                  <p className="mt-3 leading-relaxed text-navy-900/75 dark:text-slate-300">
                    {t('ব্যবসার জন্য এই প্রোগ্রাম নয়। ব্যবসা ও ব্যক্তিগত ওয়েবসাইটের জন্য আমাদের পেইড প্যাকেজ দেখুন:', 'This program is not for businesses. For business and personal websites, see our paid packages:')}{' '}
                    <Link to="/pricing" className="font-bold text-aqua-700 underline dark:text-aqua-300">
                      {t('প্যাকেজ', 'Pricing')}
                    </Link>{' '}
                    {t('অথবা', 'or')}{' '}
                    <Link to="/enquiry" className="font-bold text-aqua-700 underline dark:text-aqua-300">
                      {t('ওয়েবসাইটের জন্য আবেদন করুন', 'start a website enquiry')}
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.enT} delay={i * 100}>
                <div className="card-hover h-full rounded-3xl border border-aqua-200 bg-white p-6 dark:border-aqua-400/25 dark:bg-navy-900">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-aqua-50 text-aqua-700 dark:bg-aqua-400/10 dark:text-aqua-300">
                    <s.Icon size={24} />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-navy-900 dark:text-white">{t(s.bnT, s.enT)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-900/70 dark:text-slate-300">{t(s.bn, s.en)}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-3xl border border-aqua-200 bg-white p-7 dark:border-aqua-400/25 dark:bg-navy-900">
                <h3 className="flex items-center gap-2 text-xl font-bold text-navy-900 dark:text-white">
                  <CheckCircle2 size={22} className="text-aqua-600 dark:text-aqua-300" />
                  {t('যা থাকবে', 'What is included')}
                </h3>
                <ul className="mt-4 space-y-3">
                  {included.map((x) => (
                    <li key={x.en} className="flex items-start gap-2.5 leading-relaxed text-navy-900/75 dark:text-slate-300">
                      <CheckCircle2 size={18} className="mt-1 shrink-0 text-aqua-600 dark:text-aqua-300" />
                      {t(x.bn, x.en)}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="h-full rounded-3xl border border-slate-200 bg-white p-7 dark:border-white/10 dark:bg-navy-900">
                <h3 className="flex items-center gap-2 text-xl font-bold text-navy-900 dark:text-white">
                  <XCircle size={22} className="text-navy-900/50 dark:text-slate-400" />
                  {t('যা থাকবে না', 'What is not included')}
                </h3>
                <ul className="mt-4 space-y-3">
                  {notIncluded.map((x) => (
                    <li key={x.en} className="flex items-start gap-2.5 leading-relaxed text-navy-900/75 dark:text-slate-300">
                      <XCircle size={18} className="mt-1 shrink-0 text-navy-900/40 dark:text-slate-500" />
                      {t(x.bn, x.en)}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <Reveal delay={100}>
            <div className="mt-10 rounded-3xl border border-aqua-200 bg-white p-7 dark:border-aqua-400/25 dark:bg-navy-900 md:p-8">
              <h3 className="flex items-center gap-2 text-xl font-bold text-navy-900 dark:text-white">
                <Users size={22} className="text-aqua-600 dark:text-aqua-300" />
                {t('ডোমেইন ও হোস্টিং', 'Domain and hosting')}
              </h3>
              <p className="mt-3 leading-relaxed text-navy-900/75 dark:text-slate-300">
                {t(
                  'ডোমেইন ও হোস্টিংয়ের খরচ সংগঠন নিজের নামে দেবে, যাতে ওয়েবসাইটের মালিকানা সংগঠনের কাছেই থাকে। এখন খরচ দিতে না পারলেও আমরা বিনামূল্যে ওয়েবসাইটটি বানিয়ে দেব। তারপর সংগঠন ঠিক করবে কখন ও কীভাবে সেটা চালু করবে।',
                  'The organisation pays for its domain and hosting in its own name, so ownership stays with the organisation. If you cannot pay right now, we will still build the free website. Your organisation then decides when and how to launch it.',
                )}
              </p>
              <p className="mt-3 flex items-start gap-2.5 leading-relaxed text-navy-900/75 dark:text-slate-300">
                <ShieldCheck size={20} className="mt-0.5 shrink-0 text-aqua-600 dark:text-aqua-300" />
                {t(
                  'ওয়েবসাইটের ফুটারে "Website by Shafol" ক্রেডিট থাকবে, সফল Shafol-এর ওয়েবসাইটে লিংকসহ। আবেদনের সময় এতে সম্মতি দিতে হবে।',
                  'The website footer will carry a "Website by Shafol" credit, linking to the Shafol website. You agree to this when you apply.',
                )}
              </p>
            </div>
          </Reveal>

          <div className="mx-auto mt-14 max-w-3xl" id="apply">
            {status === 'done' ? (
              <Reveal>
                <div role="status" aria-live="polite" className="rounded-3xl border border-[#25D366]/40 bg-[#25D366]/10 p-10 text-center">
                  <CheckCircle2 size={64} className="mx-auto text-[#25D366]" />
                  <h3 ref={successHeadingRef} tabIndex={-1} className="mt-5 text-2xl font-bold dark:text-white">
                    {t('আবেদন পেয়ে গেছি, ধন্যবাদ!', 'Application received, thank you!')}
                  </h3>
                  <p className="mt-3 text-lg leading-relaxed text-navy-900/75 dark:text-slate-300">
                    {t(
                      'যোগ্য মনে হলে মিটিংয়ের জন্য আমরা যোগাযোগ করব। সক্ষমতা অনুযায়ী বেছে নেওয়া হয়, তাই সব আবেদনে ওয়েবসাইট করা সম্ভব নাও হতে পারে।',
                      'If it looks eligible, we will contact you for a meeting. Selection depends on capacity, so a website may not be possible for every application.',
                    )}
                  </p>
                  <a
                    href={waLink(
                      t(
                        `আসসালামু আলাইকুম, আমি ${form.org_name.trim()} এর পক্ষ থেকে Community Website Program-এ আবেদন করেছি।`,
                        `Hello, I have applied to the Community Website Program for ${form.org_name.trim()}.`,
                      ),
                    )}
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
                        setForm(EMPTY);
                        setStatus('idle');
                      }}
                      className="btn-outline mt-4 inline-block rounded-2xl px-6 py-3 text-base font-bold"
                    >
                      {t('আরেকটি আবেদন করুন', 'Submit another application')}
                    </button>
                  </div>
                </div>
              </Reveal>
            ) : (
              <Reveal>
                <form
                  onSubmit={handleSubmit}
                  className="relative rounded-3xl border border-aqua-200 bg-white p-8 dark:border-aqua-400/25 dark:bg-navy-900 md:p-10"
                >
                  <h3 className="text-2xl font-bold dark:text-white">
                    {t('আবেদন ফর্ম', 'Application form')}
                  </h3>
                  <div className="mt-4 rounded-2xl border border-aqua-200 bg-aqua-50 px-4 py-3 text-base leading-relaxed text-navy-900/80 dark:border-aqua-400/25 dark:bg-aqua-400/10 dark:text-slate-200">
                    {t(
                      'যোগ্যতা: শুধু অলাভজনক সংগঠন, ক্লাব ও কমিউনিটি গ্রুপ এই ফর্মে আবেদন করতে পারবে। ব্যবসা হলে ',
                      'Eligibility: only nonprofit organisations, clubs and community groups can apply with this form. If you are a business, please use ',
                    )}
                    <Link to="/pricing" className="font-bold text-aqua-700 underline dark:text-aqua-300">
                      {t('পেইড প্যাকেজ', 'the paid packages')}
                    </Link>
                    {t(' অথবা ', ' or ')}
                    <Link to="/enquiry" className="font-bold text-aqua-700 underline dark:text-aqua-300">
                      {t('ওয়েবসাইটের আবেদন ফর্ম', 'the website enquiry form')}
                    </Link>
                    {t(' ব্যবহার করুন।', '.')}
                  </div>

                  <div className="mt-8 grid gap-5 sm:grid-cols-2">
                    <label className="block">
                      <span className={LABEL}>
                        {t('সংগঠনের নাম', 'Organisation name')} {REQ}
                      </span>
                      <input
                        required
                        autoComplete="organization"
                        maxLength={120}
                        value={form.org_name}
                        onChange={set('org_name')}
                        placeholder={t('আপনার সংগঠনের নাম', 'Your organisation name')}
                        className={INPUT}
                      />
                    </label>
                    <label className="relative block">
                      <span className={LABEL}>
                        {t('সংগঠনের ধরন', 'Organisation type')} {REQ}
                      </span>
                      <select required value={form.org_type} onChange={set('org_type')} className={`${INPUT} appearance-none pr-10`}>
                        <option value="" disabled>
                          {t('বেছে নিন...', 'Choose...')}
                        </option>
                        {ORG_TYPES.map((ty) => (
                          <option key={ty.key} value={ty.key}>
                            {t(ty.bn, ty.en)}
                          </option>
                        ))}
                      </select>
                      <ChevronDown size={20} className="pointer-events-none absolute bottom-3.5 right-4 text-navy-900/50 dark:text-slate-400" />
                      <span className="mt-1.5 block text-sm text-navy-900/60 dark:text-slate-400">
                        {t(
                          'শুধু অলাভজনক সংগঠন, ক্লাব ও কমিউনিটি গ্রুপ। ব্যবসা এই প্রোগ্রামে পড়ে না।',
                          'Nonprofit organisations, clubs and community groups only. Businesses are not eligible for this program.',
                        )}
                      </span>
                    </label>
                    <label className="block">
                      <span className={LABEL}>
                        {t('যোগাযোগের ব্যক্তি', 'Contact person')} {REQ}
                      </span>
                      <input
                        required
                        autoComplete="name"
                        maxLength={100}
                        value={form.contact_person}
                        onChange={set('contact_person')}
                        placeholder={t('যার সাথে আমরা কথা বলব', 'The person we will talk to')}
                        className={INPUT}
                      />
                    </label>
                    <label className="block">
                      <span className={LABEL}>
                        {t('ফোন / WhatsApp নম্বর', 'Phone / WhatsApp number')} {REQ}
                      </span>
                      <input
                        required
                        type="tel"
                        autoComplete="tel"
                        inputMode="numeric"
                        maxLength={11}
                        pattern="^01[3-9][0-9]{8}$"
                        value={form.phone}
                        onChange={(e) => setForm((f) => ({ ...f, phone: toAsciiDigits(e.target.value) }))}
                        placeholder="01XXXXXXXXX"
                        className={INPUT}
                      />
                    </label>
                    <label className="block">
                      <span className={LABEL}>{t('ইমেইল (থাকলে)', 'Email (if any)')}</span>
                      <input
                        type="email"
                        autoComplete="email"
                        maxLength={120}
                        value={form.email}
                        onChange={set('email')}
                        placeholder="name@example.com"
                        className={INPUT}
                      />
                    </label>
                    <label className="block">
                      <span className={LABEL}>{t('ফেসবুক পেজ (থাকলে)', 'Facebook page (if any)')}</span>
                      <input
                        type="url"
                        maxLength={200}
                        value={form.facebook}
                        onChange={set('facebook')}
                        placeholder="https://www.facebook.com/..."
                        className={INPUT}
                      />
                    </label>
                    <label className="block sm:col-span-2">
                      <span className={LABEL}>
                        {t('আপনাদের মাঠের কাজ', 'Your field work')} {REQ}
                      </span>
                      <textarea
                        required
                        rows={4}
                        maxLength={1000}
                        value={form.field_work}
                        onChange={set('field_work')}
                        placeholder={t(
                          'কারা উপকৃত হয়, কোথায় কাজ করেন, কতদিন ধরে করছেন, লিখুন।',
                          'Who benefits, where you work, and how long you have been doing it.',
                        )}
                        className={`${INPUT} resize-none`}
                      />
                    </label>

                    <fieldset className="sm:col-span-2">
                      <legend className={LABEL}>{t('কোন উপকরণ তৈরি আছে?', 'Which assets are ready?')}</legend>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {(
                          [
                            ['assets_logo', 'লোগো', 'Logo'],
                            ['assets_photos', 'ছবি', 'Photos'],
                            ['assets_text', 'লেখা / তথ্য', 'Text / content'],
                            ['assets_none', 'এখনো কিছুই তৈরি নেই', 'Nothing ready yet'],
                          ] as const
                        ).map(([k, bn, en]) => (
                          <label
                            key={k}
                            className="flex min-h-[48px] cursor-pointer items-center gap-3 rounded-xl border border-slate-300 px-4 py-3 text-navy-900 dark:border-white/20 dark:text-white"
                          >
                            <input
                              type="checkbox"
                              checked={form[k]}
                              onChange={setCheck(k)}
                              className="h-5 w-5 accent-[#00B4D8]"
                            />
                            {t(bn, en)}
                          </label>
                        ))}
                      </div>
                    </fieldset>

                    <fieldset className="sm:col-span-2">
                      <legend className={LABEL}>
                        {t('ডোমেইন ও হোস্টিংয়ের খরচ সংগঠন দিতে পারবে?', 'Can the organisation pay for domain and hosting?')} {REQ}
                      </legend>
                      <div className="grid gap-3 sm:grid-cols-3">
                        {(
                          [
                            ['yes', 'হ্যাঁ, পারব', 'Yes, we can'],
                            ['no', 'এখন পারব না', 'Not right now'],
                            ['not-sure', 'নিশ্চিত নই', 'Not sure'],
                          ] as const
                        ).map(([v, bn, en]) => (
                          <label
                            key={v}
                            className="flex min-h-[48px] cursor-pointer items-center gap-3 rounded-xl border border-slate-300 px-4 py-3 text-navy-900 dark:border-white/20 dark:text-white"
                          >
                            <input
                              type="radio"
                              name="domain_pay"
                              value={v}
                              required
                              checked={form.domain_pay === v}
                              onChange={set('domain_pay')}
                              className="h-5 w-5 accent-[#00B4D8]"
                            />
                            {t(bn, en)}
                          </label>
                        ))}
                      </div>
                      <span className="mt-1.5 block text-sm text-navy-900/60 dark:text-slate-400">
                        {t(
                          'এখন না পারলেও আবেদন করুন। ওয়েবসাইট বানিয়ে দেওয়া হবে, চালুর সিদ্ধান্ত আপনাদের।',
                          'Apply even if you cannot pay now. The website will still be built, and the launch decision stays yours.',
                        )}
                      </span>
                    </fieldset>

                    <label className="block sm:col-span-2">
                      <span className={LABEL}>{t('মিটিংয়ের পছন্দের সময়', 'Preferred meeting time')}</span>
                      <input
                        maxLength={120}
                        value={form.meeting_time}
                        onChange={set('meeting_time')}
                        placeholder={t('যেমন: শুক্রবার বিকাল, অথবা যেকোনো সন্ধ্যা', 'e.g. Friday afternoon, or any evening')}
                        className={INPUT}
                      />
                    </label>

                    <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-aqua-200 bg-aqua-50 px-4 py-4 dark:border-aqua-400/25 dark:bg-aqua-400/10 sm:col-span-2">
                      <input
                        type="checkbox"
                        required
                        checked={form.consent_credit}
                        onChange={setCheck('consent_credit')}
                        className="mt-1 h-5 w-5 shrink-0 accent-[#00B4D8]"
                      />
                      <span className="leading-relaxed text-navy-900/85 dark:text-slate-200">
                        {t(
                          'আমি সম্মত যে ওয়েবসাইটের ফুটারে "Website by Shafol" ক্রেডিট থাকবে, সফল Shafol-এর ওয়েবসাইটে লিংকসহ।',
                          'I agree that the website footer will carry a "Website by Shafol" credit, linking to the Shafol website.',
                        )}{' '}
                        {REQ}
                      </span>
                    </label>
                  </div>

                  <div aria-hidden="true" className="absolute left-[-9999px] top-auto h-0 w-0 overflow-hidden">
                    <label>
                      Website
                      <input type="text" name="website" autoComplete="off" tabIndex={-1} value={form.website} onChange={set('website')} />
                    </label>
                  </div>

                  {fieldError && (
                    <p role="alert" className="mt-5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-base text-red-600 dark:text-red-400">
                      {fieldError}
                    </p>
                  )}
                  {status === 'error' && (
                    <p role="alert" className="mt-5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-base text-red-600 dark:text-red-400">
                      {t(
                        'সমস্যা হয়েছে, আবার চেষ্টা করুন। কাজ না করলে নিচের WhatsApp বাটনে আবেদন পাঠান।',
                        'Something went wrong, please try again. If it still does not work, send the application with the WhatsApp button below.',
                      )}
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
                      t('আবেদন পাঠান', 'Send application')
                    )}
                  </button>
                  <a
                    href={waLink(summary)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 flex w-full items-center justify-center gap-2.5 rounded-2xl border border-[#25D366]/40 bg-[#25D366]/10 px-6 py-4 text-lg font-bold text-[#075E54] transition hover:bg-[#25D366]/20 dark:text-[#25D366]"
                  >
                    <MessageCircle size={22} />
                    {t('WhatsApp-এ আবেদন পাঠান', 'Send application on WhatsApp')} ({WHATSAPP_DISPLAY})
                  </a>
                  <p className="mt-4 text-center text-sm text-navy-900/70 dark:text-slate-300">
                    {t(
                      'আপনার তথ্য শুধু আবেদন যাচাই ও যোগাযোগের জন্য ব্যবহার হবে। কাউকে বিক্রি করা হবে না।',
                      'Your information will only be used to review the application and contact you. It will not be sold to anyone.',
                    )}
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
