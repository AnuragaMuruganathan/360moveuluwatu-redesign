"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from "react";
import { navClick } from "./Header";
import { EMAIL, FACEBOOK, INSTAGRAM, NAV, PHONE, PHONE_HREF, WHATSAPP } from "@/lib/data";

export default function Footer() {
  const ref = useRef<HTMLElement>(null);

  // Keeps --footer-h equal to the real footer height so the last section + footer fill one screen.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => document.documentElement.style.setProperty("--footer-h", `${el.offsetHeight}px`));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <footer className="ftr" ref={ref}>
      <div className="tile ftr-in">
        <a className="ftr-mail" href={`mailto:${EMAIL}`}>
          <span>{EMAIL}</span>
        </a>
        <div className="ftr-row">
          <div className="ftr-brand">
            <img src="/img/logo-white.webp" alt="360 MOVE" width={146} height={140} loading="lazy" />
            <p>Connect, sweat, smile.</p>
          </div>
          <nav className="ftr-nav" aria-label="Footer">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} onClick={(e) => navClick(e, n.href)}>
                {n.label}
              </a>
            ))}
          </nav>
          <div className="ftr-contact">
            <a href={PHONE_HREF}>{PHONE}</a>
            <div className="ftr-social">
              <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" /></svg>
              </a>
              <a href={FACEBOOK} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" /></svg>
              </a>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7L4 20z" /><path d="M9 9.5c.3 2 2.5 4.2 4.5 4.5l1-1.2 1.8.8-.4 1.6c-3 .3-7-3.7-6.7-6.7l1.6-.4.8 1.8L9 9.5z" /></svg>
              </a>
            </div>
          </div>
        </div>
        <p className="ftr-copy">© 2026 <span translate="no">360 MOVE</span> Uluwatu</p>
      </div>
    </footer>
  );
}
