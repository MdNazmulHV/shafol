import { Link } from 'react-router-dom';
import { DEMOS, type Demo } from '@/lib/demos';

// The one real live site, shown first so visitors see real work before demos.
const ELS_SITE: Demo = {
  name: 'English Language Society',
  typeBn: 'আসল লাইভ সাইট',
  typeEn: 'Real live site',
  url: 'https://elsmbstu.qzz.io',
  shot: '/els-homepage.jpg',
  shotAltBn: 'English Language Society-র আসল লাইভ ওয়েবসাইট',
  shotAltEn: 'The real live English Language Society website',
};
import { useLanguage } from '@/hooks/useLanguage';

function hostOf(url: string) {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

function RollCard({ demo, duplicate }: { demo: Demo; duplicate?: boolean }) {
  const { t } = useLanguage();
  return (
    <a
      href={demo.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-hidden={duplicate || undefined}
      tabIndex={duplicate ? -1 : undefined}
      aria-label={duplicate ? undefined : t(demo.shotAltBn, demo.shotAltEn)}
      className="roll-card group block w-[280px] shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_16px_40px_rgba(10,25,47,0.10)] transition duration-300 hover:-translate-y-1.5 hover:border-aqua-400/60 dark:border-white/10 dark:bg-navy-900 sm:w-[340px]"
    >
      <span className="flex items-center gap-1.5 border-b border-slate-200 bg-slate-50 px-3.5 py-2.5 dark:border-white/10 dark:bg-navy-950">
        <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#FF5F57]" />
        <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#FEBC2E]" />
        <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#28C840]" />
        <span className="ml-1.5 flex-1 truncate rounded-md bg-white px-2.5 py-1 text-center font-mono text-[11px] font-medium text-navy-900/70 dark:bg-navy-900 dark:text-slate-300">
          {hostOf(demo.url)}
        </span>
      </span>
      <img
        src={demo.shot}
        alt={duplicate ? '' : t(demo.shotAltBn, demo.shotAltEn)}
        loading="lazy"
        className="aspect-[16/10] w-full object-cover object-top transition duration-500 group-hover:scale-[1.04]"
      />
      <span className="flex items-baseline justify-between gap-3 px-4 py-3">
        <span className="truncate text-sm font-bold text-navy-900 dark:text-white">{demo.name}</span>
        <span className="shrink-0 truncate text-xs font-semibold text-aqua-700 dark:text-cyan-200/80">
          {t(demo.typeBn, demo.typeEn)}
        </span>
      </span>
    </a>
  );
}

function RollRow({ demos, reverse }: { demos: Demo[]; reverse?: boolean }) {
  return (
    <div className="roll-mask overflow-hidden">
      <div className={`roll-track flex w-max gap-5 pr-5 ${reverse ? 'roll-reverse' : ''}`}>
        {demos.map((d) => (
          <RollCard key={d.name} demo={d} />
        ))}
        {demos.map((d) => (
          <RollCard key={`${d.name}-copy`} demo={d} duplicate />
        ))}
      </div>
    </div>
  );
}

export default function RollingWebsites() {
  const { t } = useLanguage();
  const half = Math.ceil(DEMOS.length / 2);
  const rowA = [ELS_SITE, ...DEMOS.slice(0, half)];
  const rowB = DEMOS.slice(half);

  return (
    <section id="rolling-websites" className="relative overflow-hidden bg-white py-16 text-navy-900 transition-colors dark:bg-navy-950 dark:text-white md:py-24">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% -10%, rgba(0,180,216,0.14), transparent 70%)',
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-5 text-center lg:px-8">
        <h2 className="font-hero mx-auto max-w-4xl text-[clamp(1.9rem,5.5vw,3.6rem)] font-extrabold leading-[1.3]">
          <span className="block text-navy-900 dark:text-white">{t('এখান থেকে একের পর এক', 'Websites rolling out,')}</span>
          <span className="block text-aqua-600 dark:text-cyan-300">{t('ওয়েবসাইট বের হচ্ছে', 'one after another')}</span>
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-navy-900/70 dark:text-slate-300">
          {t(
            'প্রথম কার্ডটি আসল লাইভ সাইট, বাকিগুলো ডেমো। যেকোনো কার্ডে ক্লিক করে নিজে ঘুরে দেখুন।',
            'The first card is a real live site, the rest are demos. Click any card and look around yourself.',
          )}
        </p>
      </div>
      <div className="relative mt-12 space-y-5">
        <RollRow demos={rowA} />
        <div className="hidden sm:block">
          <RollRow demos={rowB} reverse />
        </div>
      </div>
      <div className="relative mt-10 text-center">
        <Link to="/work" className="btn-outline inline-block rounded-2xl px-8 py-3.5 text-lg font-semibold">
          {t('সব কাজ দেখুন →', 'See all work →')}
        </Link>
      </div>
    </section>
  );
}
