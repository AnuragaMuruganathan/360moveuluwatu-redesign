"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Pic from "./Pic";
import Words from "./Words";
import HeroDust from "./HeroDust";
import { navClick } from "./Header";
import { HERO_SLIDES, wa } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const inView = useInView(root);
  const [hover, setHover] = useState(false);
  const [tick, setTick] = useState(0);
  const [live, setLive] = useState(false);
  const idx = tick % HERO_SLIDES.length;
  // First paint gets one photo only. Once the page is idle, mount the next one,
  // then keep one photo ahead so the page never fetches all five at once.
  const seen = live ? Math.min(tick + 2, HERO_SLIDES.length) : 1;

  useEffect(() => {
    let id = 0;
    const go = () => {
      id = window.requestIdleCallback ? window.requestIdleCallback(() => setLive(true), { timeout: 2500 }) : window.setTimeout(() => setLive(true), 1200);
    };
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });
    return () => {
      window.removeEventListener("load", go);
      if (window.cancelIdleCallback) window.cancelIdleCallback(id);
      clearTimeout(id);
    };
  }, []);

  // Slow crossfade of the dim photos behind the light. No indicators or controls.
  useEffect(() => {
    if (!live || !inView || hover || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setTick((n) => n + 1), 6400);
    return () => clearInterval(t);
  }, [live, inView, hover]);

  // The signet switches on like a lamp, then breathes; scrolling away dims it.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const light = ".hero-light";
        gsap
          .timeline({ delay: 0.15 })
          .fromTo(light, { opacity: 0 }, { opacity: 0.45, duration: 0.07, ease: "none" })
          .to(light, { opacity: 0.08, duration: 0.09, ease: "none" })
          .to(light, { opacity: 0.7, duration: 0.06, ease: "none" })
          .to(light, { opacity: 0.2, duration: 0.14, ease: "none" })
          .to(light, { opacity: 1, duration: 0.6, ease: "power2.out" })
          .fromTo(".hero-light .sig", { scale: 0.94 }, { scale: 1, duration: 1.8, ease: "expo.out" }, 0)
          .fromTo(".hero-light .glow-wide", { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 2.2, ease: "power2.out" }, 0.3)
          .fromTo(".hero-dust", { opacity: 0 }, { opacity: 1, duration: 1.6, ease: "power1.out" }, 0.5)
          .add(() => {
            gsap.to(".hero-light .glow-wide", { opacity: 0.72, duration: 3.6, ease: "sine.inOut", yoyo: true, repeat: -1 });
          });
        gsap.to(".hero-lamp", {
          yPercent: -18,
          autoAlpha: 0.35,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
    },
    { scope: root }
  );

  return (
    <section
      id="home"
      ref={root}
      className={`frame sec hero${live ? " is-live" : ""}`}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
      onPointerLeave={() => setHover(false)}
    >
      <div className="tile hero-main">
        <div className="hero-media">
          {HERO_SLIDES.slice(0, seen).map((s, i) => (
            <div key={s.src} className={`hero-slide${i === idx ? " is-on" : ""}`}>
              <Pic name={s.src} alt={i === 0 ? s.alt : ""} sizes="(max-aspect-ratio: 16/9) 178vh, 100vw" pos={s.pos} eager priority={i === 0} mobile />
            </div>
          ))}
          <div className="hero-shade" />
        </div>
        <HeroDust />
        <div className="hero-lamp" aria-hidden="true">
          <div className="hero-light">
            <img className="glow-wide" src="/img/signet-glow.webp" alt="" width={512} height={512} />
            <img className="glow-tight" src="/img/signet-glow-tight.webp" alt="" width={512} height={512} />
            <img className="sig" src="/img/signet-white.webp" alt="" width={560} height={560} />
          </div>
        </div>
        <div className="hero-body">
          <Words as="h1" className="hero-h" text="Not your typical fitness." />
          <div className="hero-side">
            <p className="hero-sub" data-reveal>Uluwatu’s gym for strength, fitness and performance.</p>
            <div className="btn-row" data-reveal>
              <a className="btn btn-sand" href={wa("Hi 360 MOVE, I'd like to save my spot.")} target="_blank" rel="noopener noreferrer">
                Save your spot
              </a>
              <a className="btn btn-ghost" href="#schedule" onClick={(e) => navClick(e, "#schedule")}>
                See the schedule
              </a>
            </div>
          </div>
        </div>
        <span className="hero-cue" aria-hidden="true" />
      </div>
      <ul className="hero-info">
        <li className="tile"><b>Open gym</b><span>Mon to Sat, 06:00 to 20:00</span></li>
        <li className="tile"><b>Classes</b><span>Drop-ins from 150K</span></li>
        <li className="tile"><b>Hot Pilates</b><span>Heated studio, 60 minutes</span></li>
        <li className="tile"><b>Find us</b><span>Pantai Suluban St, Uluwatu</span></li>
      </ul>
    </section>
  );
}
