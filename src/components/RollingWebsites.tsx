import { DEMOS, type Demo } from '@/lib/demos';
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
      className="roll-card group block w-[280px] shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-navy-900 shadow-[0_18px_44px_rgba(0,0,0,0.45),0_0_28px_rgba(0,180,216,0.14)] transition duration-300 hover:-translate-y-1.5 hover:border-aqua-400/60 sm:w-[340px]"
    >
      <span className="flex items-center gap-1.5 border-b border-white/10 bg-white/5 px-3.5 py-2.5">
        <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#FF5F57]" />
        <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#FEBC2E]" />
        <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#28C840]" />
        <span className="ml-1.5 flex-1 truncate rounded-md bg-white/10 px-2.5 py-1 text-center font-mono text-[11px] font-medium text-cyan-100/85">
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
        <span className="truncate text-sm font-bold text-white">{demo.name}</span>
        <span className="shrink-0 truncate text-xs font-semibold text-cyan-200/80">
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
  const rowA = DEMOS.slice(0, half);
  const rowB = DEMOS.slice(half);

  return (
    <section className="hero-future relative overflow-hidden bg-[#040D1C] py-16 text-white md:py-24">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-orb hero-orb-a" aria-hidden="true" />
      <div className="hero-orb hero-orb-b" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 text-center lg:px-8">
        <p className="inline-flex items-center gap-2.5 rounded-full border border-aqua-400/40 bg-aqua-400/10 px-4 py-2 text-sm font-bold text-cyan-200 shadow-[0_0_24px_rgba(0,180,216,0.25)] backdrop-blur">
          <span className="hero-pulse-dot" aria-hidden="true" />
          {t('আমাদের বানানো ওয়েবসাইট', 'Websites we build')}
        </p>
        <h2 className="font-hero mx-auto mt-6 max-w-4xl text-[clamp(1.9rem,5.5vw,3.6rem)] font-extrabold leading-[1.3] [filter:drop-shadow(0_4px_24px_rgba(0,180,216,0.35))]">
          <span className="block text-white">{t('এখান থেকে একের পর এক', 'Websites rolling out,')}</span>
          <span className="block text-cyan-300">{t('ওয়েবসাইট বের হচ্ছে', 'one after another')}</span>
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-200/90">
          {t(
            'প্রতিটি কার্ডই একটি আসল লাইভ ওয়েবসাইট। যেকোনো একটিতে ক্লিক করে নিজে ঘুরে দেখুন, এমন ওয়েবসাইটই আমরা আপনার ব্যবসার জন্য বানাই।',
            'Every card is a real live website. Click any one and look around yourself, this is the kind of website we build for your business.',
          )}
        </p>
      </div>
      <div className="relative mt-12 space-y-5">
        <RollRow demos={rowA} />
        <div className="hidden sm:block">
          <RollRow demos={rowB} reverse />
        </div>
      </div>
    </section>
  );
}
