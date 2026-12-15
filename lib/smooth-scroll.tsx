"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/** Lenis on desktop pointers only; native scroll on touch and for reduced motion (MOTION.md). */
export function SmoothScroll() {
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    const lenis = new Lenis({ autoRaf: true });
    return () => lenis.destroy();
  }, []);
  return null;
}
