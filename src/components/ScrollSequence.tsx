import { useEffect, useRef, useState } from 'react';
import PhoneMockup, { ScreenId } from './PhoneMockup';
import { useReveal } from '@/hooks/useReveal';

type Props = {
  screens: { id: ScreenId; shop?: 'fashion' | 'pharmacy' | 'bakery' | 'electronics' | 'grocery'; title: string; desc: string }[];
  className?: string;
};

export default function ScrollSequence({ screens, className = '' }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const sectionRef = useReveal<HTMLDivElement>();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const onScroll = () => {
      const rect = container.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      if (total <= 0) return;
      const p = Math.min(Math.max(-rect.top / total, 0), 1);
      setProgress(p);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const idx = Math.min(Math.floor(progress * screens.length), screens.length - 1);
  const current = screens[idx];

  return (
    <div ref={containerRef} className={`relative ${className}`} style={{ height: `${screens.length * 100}vh` }}>
      <div ref={stickyRef} className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(ellipse 60% 50% at ${20 + progress * 60}% 50%, rgba(0,180,216,${0.14 + progress * 0.1}), transparent 70%)`,
          }}
        />
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 md:grid-cols-2 md:gap-16">
          <div>
            <p className="mb-3 inline-block rounded-full border border-aqua-400/30 bg-aqua-400/10 px-4 py-1 text-sm font-semibold text-aqua-300">
              ডেমো দেখুন — স্ক্রল করে
            </p>
            <h2 className="font-bengali text-3xl font-bold leading-snug md:text-4xl">
              একটি ওয়েবসাইটে কী কী থাকে?
            </h2>
            <div className="mt-8 space-y-3">
              {screens.map((s, i) => (
                <div
                  key={s.id}
                  className={`flex items-start gap-3 rounded-2xl border p-4 transition-all duration-500 ${
                    i === idx
                      ? 'border-aqua-400/50 bg-aqua-400/10 shadow-[0_0_30px_rgba(0,180,216,0.15)]'
                      : 'border-white/8 bg-white/[0.02] opacity-45'
                  }`}
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-sm font-bold ${
                      i === idx ? 'bg-aqua-400 text-navy-900' : 'bg-white/10 text-white/60'
                    }`}
                  >
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-white">{s.title}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-white/55">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative flex justify-center">
            <div
              className="relative w-[270px]"
              style={{ transform: `perspective(1200px) rotateY(${(progress - 0.5) * -14}deg) rotateX(${Math.sin(progress * Math.PI) * -4}deg)` }}
            >
              <div key={idx} className="animate-fadeInUp">
                <PhoneMockup screen={current.id} shop={current.shop} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 gap-1.5">
          {screens.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all duration-400 ${
                i === idx ? 'w-8 bg-aqua-400' : 'w-3 bg-white/20'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
