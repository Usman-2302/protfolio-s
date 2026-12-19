"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import type { Media } from "@/content/types";
import s from "./s-window.module.css";

// The S window: the mark at hero size, a frame her reels play in.
// Changing reel is a split edit: the next reel wipes in parallel to the mark's cut, holds on the
// seam (upper half new, lower half still the old reel), then finishes. One angle, ours.
// Geometry from brand/mark.svg (90 × 160 units).
type Video = Extract<Media, { kind: "video" }>;
// Muted, the window plays a 4s silent preview (~150 KB, public/media/preview/) instead of the full reel
// (1-5 MB): the hero shows little clips (owner, 2026-12-19). Sound on swaps the shot to the full reel.
const preview = (src: string) => src.replace("/media/", "/media/preview/");

export const MARK_UPPER = "0 0, 100% 0, 100% 25%, 45.83% 25%, 33.33% 37.5%, 60.06% 37.5%, 35.06% 62.5%, 0 62.5%";
export const MARK_LOWER = "100% 100%, 0 100%, 0 75%, 54.17% 75%, 66.67% 62.5%, 39.94% 62.5%, 64.94% 37.5%, 100% 37.5%";

export type SWindowHandle = { el: HTMLDivElement | null; open: () => void };

type Props = {
  reels: Video[];
  index: number;
  /** Seconds each reel shows before the next one (reels can be longer). */
  slot?: number;
  onEnd?: () => void;
  onTime?: (t: number, total: number) => void;
  /** Starts covered by the solid mark (the intro lands here), then opens. */
  sealed?: boolean;
  className?: string;
};

export const SWindow = forwardRef<SWindowHandle, Props>(function SWindow(
  { reels, index, slot = 9, onEnd, onTime, sealed = false, className = "" },
  ref,
) {
  const box = useRef<HTMLDivElement>(null);
  const [shots, setShots] = useState<{ i: number; k: number }[]>([{ i: index, k: 0 }]);
  const [open, setOpen] = useState(!sealed);
  const [sound, setSound] = useState(false);
  const [paused, setPaused] = useState(false);
  const k = useRef(0);
  const vids = useRef(new Map<number, HTMLVideoElement>());

  useImperativeHandle(ref, () => ({ el: box.current, open: () => setOpen(true) }), []);

  // a new index cuts in a new shot on top; the one under it stays until the cut lands
  useEffect(() => {
    setShots((sh) => (sh[sh.length - 1].i === index ? sh : [...sh.slice(-1), { i: index, k: ++k.current }]));
  }, [index]);

  const top = shots[shots.length - 1];

  // drive the top shot: play while open, on screen and not paused; report time; end after `slot`
  useEffect(() => {
    const v = vids.current.get(top.k);
    if (!v || !open) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    v.currentTime = 0;
    let visible = true;
    const run = () => (visible && !paused && !reduced ? v.play().catch(() => {}) : v.pause());
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); });
    io.observe(v);
    const tick = () => {
      const total = Math.min(slot, v.duration || slot);
      onTime?.(Math.min(v.currentTime, total), total);
      if (v.currentTime >= total - 0.05 && !reduced) onEnd?.();
    };
    v.addEventListener("timeupdate", tick);
    run();
    return () => { io.disconnect(); v.removeEventListener("timeupdate", tick); };
  }, [top.k, open, paused, slot, onEnd, onTime, sound]);

  useEffect(() => {
    vids.current.forEach((v, key) => { v.muted = key !== top.k || !sound; });
  }, [sound, top.k]);

  const reel = reels[top.i];

  return (
    <div ref={box} className={`${s.window} ${open ? s.isOpen : ""} ${className}`}>
      {shots.map((sh, n) => {
        const r = reels[sh.i];
        return (
          <div key={sh.k} className={`${s.shot} ${n > 0 ? s.cutIn : ""}`}>
            <video
              ref={(el) => { if (el) vids.current.set(sh.k, el); else vids.current.delete(sh.k); }}
              className={s.video}
              src={sound && n === shots.length - 1 ? r.src : preview(r.src)}
              poster={r.poster}
              muted
              loop
              playsInline
              preload={n === shots.length - 1 ? "auto" : "none"}
              aria-hidden
            />
          </div>
        );
      })}
      {/* the solid mark: what the intro lands as; opens with the same split edit */}
      <span className={`${s.solid} ${s.solidUpper}`} style={{ clipPath: `polygon(${MARK_UPPER})` }} aria-hidden />
      <span className={`${s.solid} ${s.solidLower}`} style={{ clipPath: `polygon(${MARK_LOWER})` }} aria-hidden />
      {/* the mark's slots, in the page colour */}
      <svg className={s.slots} viewBox="0 0 90 160" preserveAspectRatio="none" aria-hidden>
        <polygon points="41.25,40 97,40 97,60 30,60" />
        <polygon points="48.75,120 -7,120 -7,100 60,100" />
        <polygon points="54.05,60 58.45,60 35.95,100 31.55,100" />
      </svg>
      <button
        type="button"
        className={s.hit}
        onClick={() => setSound((x) => !x)}
        aria-pressed={sound}
        aria-label={`${reel.title}: ${sound ? "mute" : "play with sound"}`}
      >
        <span className={s.soundChip} aria-hidden>{sound ? "Sound on" : "Tap for sound"}</span>
      </button>
      <button type="button" className={s.pause} onClick={() => setPaused((p) => !p)} aria-pressed={paused} aria-label={paused ? "Play reels" : "Pause reels"}>
        <span className={paused ? s.iconPlay : s.iconPause} aria-hidden />
      </button>
    </div>
  );
});
