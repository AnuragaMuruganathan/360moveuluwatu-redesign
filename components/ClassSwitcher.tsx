"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import Pic from "./Pic";
import Words from "./Words";
import { onTabKey } from "./tabKeys";
import { CLASSES, wa } from "@/lib/data";

// Large-type class index on the left, photo stage and details on the right.
// A new photo slides up over the old one like a curtain; the old one drifts up behind it.
export default function ClassSwitcher() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const inView = useInView(stage, { amount: 0.3 });
  const c = CLASSES[i];

  // Gently cycles through the classes until the visitor picks one.
  useEffect(() => {
    if (paused || reduce || !inView) return;
    const t = setTimeout(() => setI((n) => (n + 1) % CLASSES.length), 6000);
    return () => clearTimeout(t);
  }, [i, paused, reduce, inView]);

  return (
    <div className="cls" onPointerOver={() => setPaused(true)} onFocusCapture={() => setPaused(true)}>
      <div className="tile cls-index">
        <Words text="Find your class" />
        <div className="cls-list" role="tablist" aria-label="Classes" aria-orientation="vertical">
          {CLASSES.map((k, n) => (
            <button
              key={k.id}
              role="tab"
              id={`cls-tab-${k.id}`}
              aria-selected={n === i}
              aria-controls="cls-panel"
              tabIndex={n === i ? 0 : -1}
              className={n === i ? "is-on" : undefined}
              onClick={() => setI(n)}
              onPointerEnter={() => setI(n)}
              onKeyDown={(e) => onTabKey(e, n, CLASSES.length, setI)}
            >
              <span className="cls-name">{k.name}</span>
              <span className="cls-kind">{k.kind}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="cls-stage" ref={stage} id="cls-panel" role="tabpanel" aria-labelledby={`cls-tab-${c.id}`}>
        <div className="tile cls-img">
          <AnimatePresence initial={false}>
            <motion.div
              key={c.id}
              className="fill"
              initial={{ y: "100%" }}
              animate={{ y: "0%", zIndex: 1 }}
              exit={{ y: "-28%", zIndex: 0 }}
              transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
            >
              <Pic name={c.img} alt={c.alt} sizes="(min-width: 1024px) 82vw, 134vw" pos={c.pos} />
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="tile cls-card">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={c.id}
              className="cls-card-in"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.32, ease: "easeOut" }}
            >
              <ul className="ticks">
                {c.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <a className="btn btn-sand" href={wa(`Hi 360 MOVE, I'd like to book ${c.name}.`)} target="_blank" rel="noopener noreferrer">
                Book {c.name}
              </a>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
