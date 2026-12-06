import { ReactNode, useRef, useCallback } from 'react';

type MagneticButtonProps = {
  children: ReactNode;
  className?: string;
  strength?: number;
  onClick?: () => void;
  'aria-label'?: string;
};

export default function MagneticButton({
  children,
  className = '',
  strength = 0.25,
  onClick,
  ...rest
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const raf = useRef<number>(0);

  const animate = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const current = { x: 0, y: 0 };
    current.x = pos.current.x;
    current.y = pos.current.y;
    el.style.transform = `translate(${current.x}px, ${current.y}px)`;
  }, []);

  const handleMove = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - rect.left - rect.width / 2;
      const relY = e.clientY - rect.top - rect.height / 2;
      cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(() => {
        pos.current = { x: relX * strength, y: relY * strength };
        animate();
      });
    },
    [strength, animate],
  );

  const handleLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    cancelAnimationFrame(raf.current);
    pos.current = { x: 0, y: 0 };
    el.style.transform = 'translate(0px, 0px)';
    el.style.transition = 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
    setTimeout(() => {
      if (el) el.style.transition = '';
    }, 400);
  }, []);

  return (
    <button
      ref={ref}
      className={className}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      {...rest}
    >
      {children}
    </button>
  );
}
