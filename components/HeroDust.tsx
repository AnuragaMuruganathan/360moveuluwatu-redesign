"use client";
import { useEffect, useRef } from "react";

// Warm dust drifting up through the light of the signet. Brightest near the light, nearly gone at the edges.
// Runs only while the hero is on screen; reduced motion gets one still frame.
export default function HeroDust() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.innerWidth < 768;
    const dpr = Math.min(window.devicePixelRatio || 1, small ? 1 : 1.5);

    // one soft sprite, stamped for every speck
    const sprite = document.createElement("canvas");
    sprite.width = sprite.height = 32;
    const sc = sprite.getContext("2d")!;
    const g = sc.createRadialGradient(16, 16, 0, 16, 16, 16);
    g.addColorStop(0, "rgba(240,226,210,1)");
    g.addColorStop(0.35, "rgba(232,214,196,0.5)");
    g.addColorStop(1, "rgba(232,214,196,0)");
    sc.fillStyle = g;
    sc.fillRect(0, 0, 32, 32);

    let w = 0;
    let h = 0;
    const N = small ? 42 : 90;
    type P = { x: number; y: number; r: number; vy: number; ph: number; sp: number };
    let ps: P[] = [];
    const seed = (p: Partial<P> = {}): P => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.6 + Math.pow(Math.random(), 3) * 3.4,
      vy: 0.08 + Math.random() * 0.28,
      ph: Math.random() * Math.PI * 2,
      sp: 0.002 + Math.random() * 0.006,
      ...p,
    });
    const size = () => {
      w = cv.clientWidth;
      h = cv.clientHeight;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ps = Array.from({ length: N }, () => seed());
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      const lx = w / 2;
      const ly = h * (small ? 0.3 : 0.38);
      const reach = Math.max(w, h) * 0.55;
      for (const p of ps) {
        if (!still) {
          p.y -= p.vy;
          p.x += Math.sin(t * p.sp + p.ph) * 0.18;
          if (p.y < -8) Object.assign(p, seed({ y: h + 8 }));
        }
        const d = Math.hypot(p.x - lx, p.y - ly) / reach;
        const a = Math.max(0, 1 - d) * (0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 0.0012 + p.ph)));
        if (a < 0.02) continue;
        ctx.globalAlpha = a;
        const s = p.r * 4;
        ctx.drawImage(sprite, p.x - s / 2, p.y - s / 2, s, s);
      }
      ctx.globalAlpha = 1;
    };

    size();
    let raf = 0;
    let on = false;
    const loop = (t: number) => {
      draw(t);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (on || still) return;
      on = true;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      on = false;
      cancelAnimationFrame(raf);
    };
    if (still) draw(0);
    const io = new IntersectionObserver(([e]) => (e.isIntersecting && !document.hidden ? start() : stop()));
    io.observe(cv);
    const vis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", vis);
    const ro = new ResizeObserver(() => {
      size();
      if (still) draw(0);
    });
    ro.observe(cv);
    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", vis);
    };
  }, []);

  return <canvas ref={ref} className="hero-dust" aria-hidden="true" />;
}
