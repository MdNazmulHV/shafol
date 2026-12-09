import { ReactNode, useEffect, useState } from 'react';
import { useReveal } from '@/hooks/useReveal';

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
  direction?: 'up' | 'left' | 'right' | 'none';
};

/**
 * Gentle scroll reveal that can never hide content.
 *
 * Content is ALWAYS rendered fully visible by default. Only when the
 * element actually scrolls into view does the observer add the animation
 * class (a one-shot fade/slide from 16px away). If the observer never
 * fires, if animations are disabled, or if the user prefers reduced
 * motion, the content simply stays visible — nothing is ever hidden.
 */
export default function Reveal({
  children,
  delay = 0,
  className = '',
  direction = 'up',
}: RevealProps) {
  const [shown, setShown] = useState(false);
  const [reduced, setReduced] = useState(false);
  const ref = useReveal<HTMLDivElement>(() => setShown(true));

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(true);
      setReduced(true);
    }
  }, []);

  const animName =
    reduced
      ? undefined
      : direction === 'left'
      ? 'reveal-left'
      : direction === 'right'
        ? 'reveal-right'
        : direction === 'none'
          ? undefined
          : 'reveal-up';

  return (
    <div
      ref={ref}
      className={className}
      style={
        shown && animName
          ? { animationName: animName, animationDuration: '0.6s', animationTimingFunction: 'ease-out', animationFillMode: 'both', animationDelay: `${delay}ms` }
          : undefined
      }
    >
      {children}
    </div>
  );
}
