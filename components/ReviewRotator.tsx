"use client";
import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { REVIEWS } from "@/lib/data";

// Member quotes that slowly take turns. All quotes share one grid cell, so the tile never changes size.
// Holds while hovered or focused and while off screen. No indicators or controls.
export default function ReviewRotator() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);

  useEffect(() => {
    if (!inView || hold || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setI((n) => (n + 1) % REVIEWS.length), 7000);
    return () => clearTimeout(t);
  }, [i, inView, hold]);

  return (
    <div
      className="rev"
      ref={ref}
      onPointerEnter={() => setHold(true)}
      onPointerLeave={() => setHold(false)}
      onFocusCapture={() => setHold(true)}
      onBlurCapture={() => setHold(false)}
    >
      <span className="stars" role="img" aria-label="Rated 5 out of 5">
        {[0, 1, 2, 3, 4].map((s) => (
          <svg key={s} viewBox="0 0 20 20" aria-hidden="true">
            <path d="M10 1.5l2.6 5.6 6.1.7-4.5 4.2 1.2 6L10 15l-5.4 3 1.2-6L1.3 7.8l6.1-.7z" />
          </svg>
        ))}
      </span>
      <div className="rev-stack">
        {REVIEWS.map((r, n) => (
          <figure key={r.name} className={n === i ? "is-on" : undefined} aria-hidden={n !== i || undefined}>
            <blockquote>“{r.text}”</blockquote>
            <figcaption>{r.name}, member</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
