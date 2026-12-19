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
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.08em] text-aqua-600">
            {eyebrow}
          </p>
        </Reveal>
      )}
      {badge && (
        <Reveal>
          <p className="mb-4 inline-block rounded-full border border-aqua-200 bg-aqua-50 px-4 py-1.5 text-sm font-semibold tracking-wide text-aqua-700">
            {badge}
          </p>
        </Reveal>
      )}
      <Reveal delay={100}>
        <TitleTag
          className={
            as === 'h1'
              ? 'text-[clamp(36px,5vw,60px)] font-semibold leading-[1.05] tracking-tight text-navy-900'
              : 'text-[clamp(28px,3.5vw,40px)] font-semibold leading-[1.12] tracking-tight text-navy-900'
          }
        >
          {title}
        </TitleTag>
      </Reveal>
      {subtitle && (
        <Reveal delay={200}>
          <p
            className={`mt-4 text-base leading-relaxed text-[#475D65] ${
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
