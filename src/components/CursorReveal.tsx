import { useRef, useState, useCallback, CSSProperties, ReactNode } from 'react';

type CursorRevealProps = {
  children: ReactNode;
  className?: string;
  radius?: number;
  backdrop?: string;
};

export default function CursorReveal({
  children,
  className = '',
  radius = 180,
  backdrop = 'rgba(6,15,30,0.92)',
}: CursorRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);

  const handleMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  }, []);

  const handleLeave = useCallback(() => setPos(null), []);

  const maskStyle: CSSProperties = pos
    ? {
        WebkitMaskImage: `radial-gradient(circle ${radius}px at ${pos.x}px ${pos.y}px, black 55%, transparent 100%)`,
        maskImage: `radial-gradient(circle ${radius}px at ${pos.x}px ${pos.y}px, black 55%, transparent 100%)`,
      }
    : { opacity: 0 };

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden ${className}`}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      {children}
      <div
        className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center transition-opacity duration-300"
        style={{ backgroundColor: backdrop, ...maskStyle }}
        aria-hidden="true"
      >
        <div className="max-w-md px-6 text-center">
          <p className="text-lg leading-relaxed text-white/90">{children}</p>
        </div>
      </div>
      {pos && (
        <div
          className="pointer-events-none absolute z-20 h-3 w-3 rounded-full bg-aqua-300 shadow-[0_0_16px_rgba(0,180,216,0.9)]"
          style={{ left: pos.x - 6, top: pos.y - 6 }}
          aria-hidden="true"
        />
      )}
    </div>
  );
}
