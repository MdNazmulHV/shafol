import { useEffect, useRef } from 'react';

type Particle = {
  angle: number;
  radius: number;
  speed: number;
  size: number;
  depth: number;
  color: string;
  ox: number;
  oy: number;
  vx: number;
  vy: number;
};

type Props = {
  className?: string;
  particleCount?: number;
};

const COLORS = ['#00B4D8', '#48CAE4', '#7FE0EE', '#0096C7', '#0A4E7A', '#90E0EF'];

export default function ParticleVortex({ className = '', particleCount = 1600 }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: -9999, y: -9999, inside: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let raf = 0;
    let particles: Particle[] = [];
    let time = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const isMobile = window.innerWidth < 768;

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cx = width / 2;
      const cy = height * 0.45;
      const maxR = Math.hypot(cx, cy) * 1.05;
      const count = isMobile ? Math.floor(particleCount * 0.45) : particleCount;
      particles = Array.from({ length: count }, () => {
        const depth = Math.random();
        return {
          angle: Math.random() * Math.PI * 2,
          radius: Math.pow(Math.random(), 0.6) * maxR,
          speed: (0.0015 + Math.random() * 0.004) * (depth > 0.6 ? 1.6 : 1),
          size: 0.6 + depth * 2.2 + (Math.random() > 0.97 ? 3 : 0),
          depth,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          ox: 0,
          oy: 0,
          vx: 0,
          vy: 0,
        };
      });
    };

    build();

    const onResize = () => build();
    window.addEventListener('resize', onResize);

    const onMouse = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        inside: true,
      };
    };
    const onTouch = (e: TouchEvent) => {
      if (!e.touches[0]) return;
      const rect = canvas.getBoundingClientRect();
      mouse.current = {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top,
        inside: true,
      };
    };
    const onLeave = () => {
      mouse.current.inside = false;
      mouse.current.x = -9999;
      mouse.current.y = -9999;
    };
    window.addEventListener('mousemove', onMouse);
    window.addEventListener('touchmove', onTouch, { passive: true });
    window.addEventListener('mouseout', onLeave);

    const render = () => {
      time += 1;
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height * 0.45;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // vortex motion
        const inward = 0.12 + p.depth * 0.22;
        p.radius -= inward * 0.4;
        p.angle += p.speed * (1 + (1 - p.radius / (width * 0.5)) * 0.6);

        if (p.radius < 8) {
          const maxR = Math.hypot(cx, cy) * 1.05;
          p.radius = maxR * (0.85 + Math.random() * 0.15);
          p.angle = Math.random() * Math.PI * 2;
        }

        const wobble = Math.sin(time * 0.01 + i * 0.7) * (2 + p.depth * 4);
        let px = cx + Math.cos(p.angle) * p.radius + wobble;
        let py = cy + Math.sin(p.angle) * p.radius * 0.72 + wobble * 0.6;

        // cursor repel with spring-back
        const mdx = px - mouse.current.x;
        const mdy = py - mouse.current.y;
        const md2 = mdx * mdx + mdy * mdy;
        const REPEL_R = isMobile ? 90 : 150;
        if (mouse.current.inside && md2 < REPEL_R * REPEL_R) {
          const md = Math.sqrt(md2) || 1;
          const force = (1 - md / REPEL_R) * 8;
          p.vx += (mdx / md) * force;
          p.vy += (mdy / md) * force;
        }
        p.vx *= 0.86;
        p.vy *= 0.86;
        p.ox = (p.ox + p.vx) * 0.94;
        p.oy = (p.oy + p.vy) * 0.94;
        px += p.ox;
        py += p.oy;

        // twinkle alpha
        const tw = 0.35 + 0.65 * Math.abs(Math.sin(time * 0.02 + i));
        ctx.globalAlpha = tw * (0.35 + p.depth * 0.65);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('touchmove', onTouch);
      window.removeEventListener('mouseout', onLeave);
    };
  }, [particleCount]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      aria-hidden="true"
    />
  );
}
