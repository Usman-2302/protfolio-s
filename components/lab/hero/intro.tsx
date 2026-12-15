"use client";

import { useEffect, useRef } from "react";
import s from "./intro.module.css";

// First load (GOAL exp. 2, owner 2026-12-15): the mark is drawn on clean paper with a short line under it;
// the line fades and the mark travels to its place in the hero (the S window), where it lands as the solid
// mark and opens into her reel. Skippable by any scroll, key, click or tap. Plays once per session (the lab
// plays it on every load). Timings: MOTION.md "Mark intro".
const UPPER = "0,0 90,0 90,40 41.25,40 30,60 54.05,60 31.55,100 0,100";
const LOWER = "90,160 0,160 0,120 48.75,120 60,100 35.95,100 58.45,60 90,60";
export const INTRO_LINE = "Reels and ads that sell."; // draft, content round

type Props = {
  /** The element the mark lands on (same 9:16 box). */
  target: () => HTMLElement | null;
  /** Start revealing the hero (heading, flanks): fires during the flight. */
  onReveal: () => void;
  /** The mark has landed: the window takes over. */
  onLand: () => void;
};

export function Intro({ target, onReveal, onLand }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const flyer = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const r = root.current!, f = flyer.current!;
    let done = false, revealed = false;
    const timers: number[] = [];
    const reveal = () => { if (!revealed) { revealed = true; onReveal(); } };
    const finish = () => {
      if (done) return;
      done = true;
      timers.forEach(clearTimeout);
      reveal();
      onLand();
      r.dataset.state = "gone";
      off();
    };

    const fly = () => {
      const t = target();
      if (!t) return finish();
      const a = f.getBoundingClientRect(), b = t.getBoundingClientRect();
      const sc = b.width / a.width;
      r.dataset.state = "flying";
      const anim = f.animate(
        [
          { transform: "translate(0,0) scale(1)" },
          { transform: `translate(${b.left - a.left}px, ${b.top - a.top}px) scale(${sc})` },
        ],
        { duration: 600, easing: "cubic-bezier(.7,0,.3,1)", fill: "forwards" },
      );
      timers.push(window.setTimeout(reveal, 250));
      anim.onfinish = finish;
    };

    // skip on any intent to move on (not Tab, not with modifier keys)
    const skip = (e: Event) => {
      if (e instanceof KeyboardEvent && (e.key === "Tab" || e.metaKey || e.ctrlKey || e.altKey)) return;
      f.getAnimations().forEach((a) => a.finish());
      finish();
    };
    const evs = ["wheel", "touchmove", "keydown", "pointerdown"] as const;
    evs.forEach((ev) => window.addEventListener(ev, skip, { passive: true }));
    function off() { evs.forEach((ev) => window.removeEventListener(ev, skip)); }

    timers.push(window.setTimeout(fly, 1000));
    return () => { timers.forEach(clearTimeout); off(); };
  }, [target, onReveal, onLand]);

  return (
    <div ref={root} className={s.intro} data-state="drawing" role="status" aria-label="Loading">
      <div className={s.stack}>
        <div ref={flyer} className={s.flyer}>
          <svg className={s.mark} viewBox="0 0 90 160" aria-hidden>
            <defs>
              <clipPath id="intro-frame"><rect width="90" height="160" rx="12" /></clipPath>
            </defs>
            <g className={s.upper} clipPath="url(#intro-frame)">
              <polygon className={s.fillU} points={UPPER} />
              <polygon className={s.stroke} points={UPPER} pathLength={1} />
            </g>
            <g className={s.lower} clipPath="url(#intro-frame)">
              <polygon className={s.fillL} points={LOWER} />
              <polygon className={`${s.stroke} ${s.strokeL}`} points={LOWER} pathLength={1} />
            </g>
          </svg>
        </div>
        <p ref={line} className={s.line}>{INTRO_LINE}</p>
      </div>
    </div>
  );
}
