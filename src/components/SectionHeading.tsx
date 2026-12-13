import Reveal from './Reveal';

type Props = {
  badge?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  as?: 'h1' | 'h2';
};

export default function SectionHeading({ badge, eyebrow, title, subtitle, align = 'center', as = 'h2' }: Props) {
  const TitleTag = as === 'h1' ? 'h1' : 'h2';
  return (
    <div className={align === 'center' ? 'text-center' : ''}>
      {eyebrow && (
        <Reveal>
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.08em] text-aqua-600 dark:text-aqua-300">
            {eyebrow}
          </p>
        </Reveal>
      )}
      {badge && (
        <Reveal>
          <p className="mb-4 inline-block rounded-full border border-aqua-200 bg-aqua-50 px-4 py-1.5 text-sm font-semibold tracking-wide text-aqua-700 dark:border-aqua-400/30 dark:bg-aqua-400/10 dark:text-aqua-300">
            {badge}
          </p>
        </Reveal>
      )}
      <Reveal delay={100}>
        <TitleTag
          className={
            as === 'h1'
              ? 'text-[clamp(36px,5vw,60px)] font-semibold leading-[1.05] tracking-tight text-navy-900 dark:text-white'
              : 'text-[clamp(28px,3.5vw,40px)] font-semibold leading-[1.12] tracking-tight text-navy-900 dark:text-white'
          }
        >
          {title}
        </TitleTag>
      </Reveal>
      {subtitle && (
        <Reveal delay={200}>
          <p
            className={`mt-4 text-base leading-relaxed text-[#475D65] dark:text-slate-300 ${
              align === 'center' ? 'mx-auto max-w-2xl' : 'max-w-2xl'
            }`}
          >
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}
