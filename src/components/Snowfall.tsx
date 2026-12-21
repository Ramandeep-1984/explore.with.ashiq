"use client";

import { useEffect, useRef } from "react";

type Flake = {
  x: number;
  y: number;
  r: number;
  speed: number;
  sway: number;
  phase: number;
  alpha: number;
};

/**
 * Subtle drifting snowfall over the whole page.
 * Pauses when the tab is hidden and never runs for
 * visitors who prefer reduced motion.
 */
export function Snowfall() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let flakes: Flake[] = [];
    let raf = 0;
    let last = performance.now();

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.round(Math.min(80, Math.max(32, width / 22)));
      flakes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.6 + Math.random() * 1.7,
        speed: 9 + Math.random() * 22,
        sway: 6 + Math.random() * 16,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.22 + Math.random() * 0.45,
      }));
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (document.hidden) {
        last = now;
        return;
      }
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      ctx.clearRect(0, 0, width, height);
      for (const f of flakes) {
        f.y += f.speed * dt;
        f.phase += dt * 0.9;
        f.x += Math.sin(f.phase) * f.sway * dt;
        if (f.y - f.r > height) {
          f.y = -f.r;
          f.x = Math.random() * width;
        }
        if (f.x > width + 4) f.x = -4;
        if (f.x < -4) f.x = width + 4;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245, 249, 252, ${f.alpha})`;
        ctx.fill();
      }
    };

    build();
    raf = requestAnimationFrame(tick);

    const onResize = () => build();
    window.addEventListener("resize", onResize);
    const onMotionChange = () => {
      if (reduce.matches) cancelAnimationFrame(raf);
    };
    reduce.addEventListener("change", onMotionChange);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      reduce.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 h-screen w-screen opacity-80"
    />
  );
}
