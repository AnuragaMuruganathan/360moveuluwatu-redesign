"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import { NAV, wa } from "@/lib/data";

// Scrolls to a section and moves keyboard focus there, so the next Tab continues from it.
export function goTo(hash: string) {
  const el = document.querySelector<HTMLElement>(hash);
  if (!el) return;
  const lenis = window.__lenis;
  if (lenis) {
    // An exact pixel target, so the section lands right under the sticky header
    // (Lenis would otherwise add the page's scroll-padding on top of any offset).
    const head = document.querySelector<HTMLElement>(".hdr")?.offsetHeight ?? 72;
    lenis.scrollTo(el.getBoundingClientRect().top + window.scrollY - head, { duration: 1.1, force: true });
  } else {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }
  if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
  el.focus({ preventScroll: true });
  history.replaceState(null, "", hash);
}

// In-page link handler; leaves Cmd/Ctrl/Shift/middle clicks to the browser.
export function navClick(e: React.MouseEvent<HTMLAnchorElement>, href: string, before?: () => void) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
  e.preventDefault();
  before?.();
  requestAnimationFrame(() => goTo(href));
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const burger = useRef<HTMLButtonElement>(null);

  // Highlight the menu item of the section under a line 35% down the screen.
  // Sections without a menu item count as part of the menu section before them.
  useEffect(() => {
    const navIds = new Set(NAV.map((n) => n.href));
    const owner = new Map<Element, string>();
    let last = "#home";
    document.querySelectorAll("main > section[id]").forEach((s) => {
      if (navIds.has(`#${s.id}`)) last = `#${s.id}`;
      owner.set(s, last);
    });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.isIntersecting && setActive(owner.get(en.target) ?? "#home")),
      { rootMargin: "-35% 0px -64% 0px" }
    );
    owner.forEach((_, s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // Mobile menu: lock scroll, make the page behind it unreachable, close on Escape.
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
    document.querySelectorAll("main, body > footer").forEach((el) => el.toggleAttribute("inert", open));
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        burger.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const onNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => navClick(e, href, () => setOpen(false));

  return (
    <header className="hdr">
      <a href="#home" className="hdr-logo" onClick={(e) => onNav(e, "#home")} aria-label="360 MOVE home" translate="no">
        <img src="/img/logo-white.webp" alt="360 MOVE" width={146} height={140} />
      </a>
      <nav className="hdr-nav" aria-label="Main">
        {NAV.map((n) => (
          <a key={n.href} href={n.href} onClick={(e) => onNav(e, n.href)} className={active === n.href ? "is-active" : undefined} aria-current={active === n.href ? "true" : undefined}>
            {n.label}
          </a>
        ))}
      </nav>
      <a className="btn btn-box hdr-cta" href={wa("Hi 360 MOVE, I'd like to save my spot.")} target="_blank" rel="noopener noreferrer">
        Save your spot
      </a>
      <button ref={burger} className="hdr-burger" aria-label="Menu" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)}>
        <span />
        <span />
      </button>
      <div id="mobile-menu" className={`mnav${open ? " is-open" : ""}`} aria-hidden={!open} inert={!open}>
        {NAV.map((n) => (
          <a key={n.href} href={n.href} onClick={(e) => onNav(e, n.href)}>
            {n.label}
          </a>
        ))}
        <a className="btn btn-sand" href={wa("Hi 360 MOVE, I'd like to save my spot.")} target="_blank" rel="noopener noreferrer">
          Save your spot
        </a>
      </div>
    </header>
  );
}
