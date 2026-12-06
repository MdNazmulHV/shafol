import { useRef, useState, useCallback, ReactNode } from 'react';

type FlipCardProps = {
  front: ReactNode;
  back: ReactNode;
  className?: string;
};

export default function FlipCard({ front, back, className = '' }: FlipCardProps) {
  const [flipped, setFlipped] = useState(false);

  const toggle = useCallback(() => setFlipped((f) => !f), []);

  return (
    <div className={`perspective-1000 ${className}`} data-flipped={flipped}>
      <div
        className={`preserve-3d relative h-full w-full transition-transform duration-700 ${flipped ? 'rotate-y-180' : ''}`}
        style={{ transitionTimingFunction: 'cubic-bezier(0.4, 0.2, 0.2, 1)' }}
        onClick={toggle}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggle();
          }
        }}
        aria-pressed={flipped}
      >
        <div className="backface-hidden h-full w-full">{front}</div>
        <div className="backface-hidden rotate-y-180 absolute inset-0 h-full w-full">{back}</div>
      </div>
    </div>
  );
}
