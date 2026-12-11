"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Pic from "./Pic";
import { onTabKey } from "./tabKeys";
import { PRICES, wa } from "@/lib/data";

export default function PriceTabs() {
  const [id, setId] = useState(PRICES[0].id);
  const p = PRICES.find((x) => x.id === id)!;
  return (
    <>
      <div className="price-img" data-zoom>
        <AnimatePresence initial={false}>
          <motion.div key={p.id} className="fill" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
            <Pic name={p.img} alt={p.alt} sizes="(min-width: 1024px) 102vw, 134vw" pos="50% 30%" />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="price-panel">
        <div className="tabs" role="tablist" aria-label="Membership type">
          {PRICES.map((t, n) => (
            <button
              key={t.id}
              role="tab"
              id={`pt-${t.id}`}
              aria-selected={t.id === id}
              aria-controls="price-pane"
              tabIndex={t.id === id ? 0 : -1}
              className={t.id === id ? "is-on" : undefined}
              onClick={() => setId(t.id)}
              onKeyDown={(e) => onTabKey(e, n, PRICES.length, (k) => setId(PRICES[k].id))}
            >
              {t.id === id && <motion.span layoutId="tab-line" className="tab-line" transition={{ type: "spring", stiffness: 420, damping: 36 }} />}
              {t.label}
            </button>
          ))}
        </div>
        <div className="price-pane" id="price-pane" role="tabpanel" aria-labelledby={`pt-${p.id}`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.ul
            key={p.id}
            className="price-list"
            initial="h"
            animate="s"
            exit="h"
            variants={{ s: { transition: { staggerChildren: 0.04 } }, h: {} }}
          >
            {p.items.map((it) => (
              <motion.li key={it.name} variants={{ h: { opacity: 0, x: -12 }, s: { opacity: 1, x: 0 } }} transition={{ duration: 0.3 }}>
                <span>{it.name}</span>
                <i aria-hidden="true" />
                <b>
                  <small>IDR</small> {it.price}
                </b>
              </motion.li>
            ))}
          </motion.ul>
        </AnimatePresence>
        </div>
        <a className="btn btn-sand" href={wa(p.book)} target="_blank" rel="noopener noreferrer">
          Book {p.label.toLowerCase()}
        </a>
      </div>
    </>
  );
}
