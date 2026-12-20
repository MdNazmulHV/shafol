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
          <p className="mb-4"><span className="eyebrow-pill">{eyebrow}</span></p>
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
              ? 'text-[clamp(42px,6.5vw,72px)] font-semibold leading-[1.03] tracking-tight text-navy-900'
              : 'text-[clamp(34px,5vw,54px)] font-semibold leading-[1.06] tracking-tight text-navy-900'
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
