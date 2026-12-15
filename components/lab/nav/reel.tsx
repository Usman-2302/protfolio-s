"use client";

// LAB ONLY: a service's real piece in a 9:16 frame. Muted reel plays while `playing` (hover or focus on its row),
// stops and rewinds when it ends; a cut-red playhead shows where it is. Poster always; reduced motion never plays.
import { useEffect, useRef } from "react";
import type { Reel } from "./shared";
import { reduced } from "./shared";
import s from "./reel.module.css";

export function HoverReel({ reel, playing, className }: { reel: Reel; playing: boolean; className?: string }) {
  const v = useRef<HTMLVideoElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = v.current;
    if (!el) return;
    let raf = 0;
    const tick = () => {
      if (bar.current && el.duration) bar.current.style.transform = `scaleX(${el.currentTime / el.duration})`;
      raf = requestAnimationFrame(tick);
    };
    if (playing && !reduced()) {
      el.preload = "auto";
      el.play().catch(() => {});
      raf = requestAnimationFrame(tick);
    } else {
      el.pause();
    }
    return () => cancelAnimationFrame(raf);
  }, [playing]);
  useEffect(() => {
    // leaving rewinds after the fade, so the poster is what returns
    if (playing) return;
    const t = window.setTimeout(() => {
      if (v.current) v.current.currentTime = 0;
      if (bar.current) bar.current.style.transform = "scaleX(0)";
    }, 300);
    return () => clearTimeout(t);
  }, [playing]);

  return (
    <span className={`${s.frame} ${className ?? ""}`} data-whole={reel.whole || undefined} data-playing={playing || undefined}>
      {/* eslint-disable-next-line @next/next/no-img-element -- lab: poster under the reel */}
      <img src={reel.poster} alt="" className={s.poster} loading="lazy" />
      {reel.video && <video ref={v} className={s.video} src={reel.video} poster={reel.poster} muted loop playsInline preload="none" aria-hidden />}
      {reel.video && (
        <span className={s.track} aria-hidden>
          <span ref={bar} className={s.head} />
        </span>
      )}
    </span>
  );
}
