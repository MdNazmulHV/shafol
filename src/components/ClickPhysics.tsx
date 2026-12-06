import { useEffect } from 'react';

type Shape = {
  el: HTMLDivElement;
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vr: number;
  size: number;
  settling: boolean;
  sx: number;
  sy: number;
  life: number;
};

const COLORS = ['#00B4D8', '#48CAE4', '#7FE0EE', '#0096C7'];

export default function ClickPhysics() {
  useEffect(() => {
    const shapes: Shape[] = [];
    let raf = 0;

    const spawn = (cx: number, cy: number) => {
      const count = 6 + Math.floor(Math.random() * 4);
      for (let i = 0; i < count; i++) {
        const el = document.createElement('div');
        const size = 8 + Math.random() * 12;
        const color = COLORS[Math.floor(Math.random() * COLORS.length)];
        const isCube = Math.random() > 0.5;
        el.style.position = 'fixed';
        el.style.left = `${cx - size / 2}px`;
        el.style.top = `${cy - size / 2}px`;
        el.style.width = `${size}px`;
        el.style.height = `${size}px`;
        el.style.background = color;
        el.style.borderRadius = isCube ? '3px' : '50%';
        el.style.pointerEvents = 'none';
        el.style.zIndex = '9999';
        el.style.boxShadow = `0 0 12px ${color}66`;
        document.body.appendChild(el);

        const angle = Math.random() * Math.PI * 2;
        const speed = 3 + Math.random() * 7;
        shapes.push({
          el,
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 3,
          rot: 0,
          vr: (Math.random() - 0.5) * 16,
          size,
          settling: false,
          sx: 0,
          sy: 0,
          life: 0,
        });
      }
    };

    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('button, a, input, textarea, select, [data-no-clickfx]')) return;
      spawn(e.clientX, e.clientY);
    };

    const tick = () => {
      for (let i = shapes.length - 1; i >= 0; i--) {
        const s = shapes[i];
        s.life += 1;
        if (!s.settling) {
          // ballistic flight + gravity
          s.vy += 0.45;
          s.x += s.vx;
          s.y += s.vy;
          s.rot += s.vr;
          if (s.life > 14) {
            s.settling = true;
            s.sx = s.x;
            s.sy = s.y;
          }
        } else {
          // spring back to origin (click point)
          const k = 0.12;
          const damp = 0.78;
          s.vx += (s.sx - s.x) * k;
          s.vy += (s.sy - s.y) * k;
          s.vx *= damp;
          s.vy *= damp;
          s.x += s.vx;
          s.y += s.vy;
          s.rot *= 0.9;
        }
        s.el.style.transform = `translate(${s.x - s.sx}px, ${s.y - s.sy}px) rotate(${s.rot}deg)`;
        s.el.style.left = `${s.sx - s.size / 2}px`;
        s.el.style.top = `${s.sy - s.size / 2}px`;
        s.el.style.opacity = String(Math.max(0, 1 - Math.max(0, s.life - 40) / 30));

        if (s.life > 70) {
          s.el.remove();
          shapes.splice(i, 1);
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    window.addEventListener('click', onClick);

    return () => {
      window.removeEventListener('click', onClick);
      cancelAnimationFrame(raf);
      shapes.forEach((s) => s.el.remove());
    };
  }, []);

  return null;
}
