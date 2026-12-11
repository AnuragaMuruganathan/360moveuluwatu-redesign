"use client";
import { MotionConfig } from "framer-motion";

// Framer Motion follows the visitor's reduced-motion setting, like the GSAP and CSS motion.
export default function MotionPrefs({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
