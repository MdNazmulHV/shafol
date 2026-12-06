import { useEffect, useRef } from 'react';

type Vec = { x: number; y: number };

export default function SpringCursor() {
  const orbRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const mouse = useRef<Vec>({ x: -100, y: -100 });
  const orb = useRef<Vec>({ x: -100, y: -100 });
  const orbVel = useRef<Vec>({ x: 0, y: 0 });
  const trail = useRef<Vec>({ x: -100, y: -100 });
  const raf = useRef(0);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const orbEl = orbRef.current;
    const trailEl = trailRef.current;
    if (!orbEl || !trailEl) return;

    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', onMove);

    const tick = () => {
      // spring physics: acceleration towards target with damping
      const stiffness = 0.015;
      const damping = 0.82;

      let ax = (mouse.current.x - orb.current.x) * stiffness;
      let ay = (mouse.current.y - orb.current.y) * stiffness;
      orbVel.current.x = (orbVel.current.x + ax) * damping;
      orbVel.current.y = (orbVel.current.y + ay) * damping;
      orb.current.x += orbVel.current.x;
      orb.current.y += orbVel.current.y;

      // trail follows orb with softer spring
      ax = (orb.current.x - trail.current.x) * 0.08;
      ay = (orb.current.y - trail.current.y) * 0.08;
      trail.current.x += ax;
      trail.current.y += ay;

      orbEl.style.transform = `translate(${orb.current.x - 18}px, ${orb.current.y - 18}px)`;
      trailEl.style.transform = `translate(${trail.current.x - 9}px, ${trail.current.y - 9}px)`;

      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <>
      <div
        ref={trailRef}
        className="pointer-events-none fixed left-0 top-0 z-[60] hidden h-[18px] w-[18px] rounded-full bg-aqua-300/30 blur-sm md:block"
        aria-hidden="true"
      />
      <div
        ref={orbRef}
        className="pointer-events-none fixed left-0 top-0 z-[60] hidden h-9 w-9 rounded-full border-2 border-aqua-400/70 bg-aqua-400/10 shadow-[0_0_24px_rgba(0,180,216,0.5)] md:block"
        aria-hidden="true"
      />
    </>
  );
}
