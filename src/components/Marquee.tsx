import { ReactNode } from 'react';

type MarqueeProps = {
  items: ReactNode[];
  speed?: 'normal' | 'slow';
  className?: string;
};

export default function Marquee({ items, speed = 'normal', className = '' }: MarqueeProps) {
  const row = (key: string) => (
    <div key={key} className="flex shrink-0 items-center gap-4 pr-4">
      {items.map((item, i) => (
        <div
          key={i}
          className="flex shrink-0 items-center gap-2 rounded-2xl border border-aqua-400/20 bg-white/[0.03] px-5 py-2.5"
        >
          {item}
        </div>
      ))}
    </div>
  );

  return (
    <div className={`mask-fade-x overflow-hidden ${className}`}>
      <div className={`flex w-max ${speed === 'slow' ? 'animate-marqueeSlow' : 'animate-marquee'}`}>
        {row('a')}
        {row('b')}
      </div>
    </div>
  );
}
