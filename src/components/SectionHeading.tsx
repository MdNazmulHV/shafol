import { ReactNode } from 'react';
import Reveal from './Reveal';

type Props = {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
};

export default function SectionHeading({ badge, title, subtitle, align = 'center' }: Props) {
  return (
    <div className={align === 'center' ? 'text-center' : ''}>
      {badge && (
        <Reveal>
          <p className="mb-4 inline-block rounded-full border border-aqua-200 bg-aqua-50 px-4 py-1.5 text-sm font-semibold tracking-wide text-aqua-700 dark:border-aqua-400/30 dark:bg-aqua-400/10 dark:text-aqua-300">
            {badge}
          </p>
        </Reveal>
      )}
      <Reveal delay={100} clip>
        <h2 className="text-3xl font-bold leading-snug text-navy-900 dark:text-white md:text-[2.6rem] md:leading-[1.25]">{title}</h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={200}>
          <p
            className={`mt-4 text-lg leading-relaxed text-navy-900/60 dark:text-slate-300 ${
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
