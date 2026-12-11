"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Scroll motion for the whole page. Transform and opacity only, each effect inside its own clipped
// section, no pinning. Reduced motion gets the finished page with nothing moving.
export default function Motion() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Text and blocks rise in once.
      const reveal = gsap.utils.toArray<HTMLElement>("[data-reveal]");
      const kidsOf = (el: Element) => (el.hasAttribute("data-stagger") ? Array.from(el.children) : [el]);
      reveal.forEach((el) => gsap.set(kidsOf(el), { y: 24, opacity: 0 }));
      ScrollTrigger.batch(reveal, {
        start: "top bottom",
        once: true,
        onEnter: (batch) =>
          batch.forEach((el, i) => {
            const kids = kidsOf(el);
            gsap.to(kids, {
              y: 0,
              opacity: 1,
              duration: 0.6,
              ease: "power3.out",
              delay: 0.15 + i * 0.06,
              stagger: { each: 0.07, amount: Math.min(0.07 * kids.length, 0.3) },
            });
          }),
      });

      // Headings: each word rises out of its own mask.
      const heads = gsap.utils.toArray<HTMLElement>("[data-words]");
      heads.forEach((el) => gsap.set(el.querySelectorAll(".wi"), { yPercent: 112 }));
      ScrollTrigger.batch(heads, {
        start: "top bottom",
        once: true,
        onEnter: (batch) =>
          batch.forEach((el) => {
            gsap.to(el.querySelectorAll(".wi"), { yPercent: 0, duration: 1.2, ease: "expo.out", stagger: 0.07 });
          }),
      });

      // Statements light up word by word with the scroll, fully lit by the time they reach the upper third.
      gsap.utils.toArray<HTMLElement>("[data-scrub]").forEach((el) => {
        const ws = Array.from(el.querySelectorAll<HTMLElement>(".w"));
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 92%", end: "top 34%", scrub: true } });
        ws.forEach((w, i) => {
          tl.fromTo(w, { opacity: 0.36 }, { opacity: 1, duration: 1, ease: "none" }, i * 0.32); // 0.36 keeps unlit words at 3:1 or better
        });
      });

      // Still photos (phones and fallbacks) settle from a slight zoom inside their tile.
      const pics = gsap.utils.toArray<HTMLElement>("[data-zoom] .pic");
      gsap.set(pics, { scale: 1.12 });
      ScrollTrigger.batch(pics, {
        start: "top bottom",
        once: true,
        onEnter: (batch) => gsap.to(batch, { scale: 1, duration: 1.4, ease: "power3.out", stagger: 0.06 }),
      });

      // The stage light travels down the page as you scroll, drifting across from left to right.
      gsap.fromTo(
        ".stage-light",
        { x: () => -window.innerWidth * 0.22, y: () => -window.innerHeight * 0.25 },
        {
          x: () => window.innerWidth * 0.24,
          y: () => window.innerHeight * 0.55,
          ease: "none",
          scrollTrigger: { trigger: document.documentElement, start: 0, end: "max", scrub: 0.6, invalidateOnRefresh: true },
        }
      );

      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh);
      document.fonts?.ready.then(refresh);
      return () => window.removeEventListener("load", refresh);
    });
  });

  return null;
}
