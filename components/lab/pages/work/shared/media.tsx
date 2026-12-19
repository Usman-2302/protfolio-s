"use client";

// LAB ONLY. One piece of her work, as it should be seen: a reel keeps 9:16 and always has a poster; a design is
// shown whole at its real ratio; a carousel shows its slide count and steps through its slides on hover.
// Desktop: hovering lifts the frame and a reel plays its preview clip muted after a 120ms intent delay, a red
// playhead running along its foot; it stops on leave. Touch and
// keyboard: the play chip plays the full reel with sound. One video plays at a time; a video that leaves the
// screen pauses; nothing loads before it is asked to play (preload="none").
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Format, Media as M } from "@/content/types";
import { preview } from "./data";
import s from "./media.module.css";

const ratio: Record<Format, string> = { "9:16": "9 / 16", "4:5": "4 / 5", "1:1": "1 / 1", "5:7": "5 / 7", "6:5": "6 / 5" };

let playing: HTMLVideoElement | null = null;
let offscreen: IntersectionObserver | null = null;
export function playOnly(v: HTMLVideoElement) {
  if (playing && playing !== v) playing.pause();
  playing = v;
  offscreen ??= new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) (e.target as HTMLVideoElement).pause(); }));
  offscreen.observe(v);
  return v.play();
}
const fine = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function Media({ media, className, hover, sizes }: { media: M; className?: string; hover?: boolean; sizes?: string }) {
  const v = useRef<HTMLVideoElement>(null);
  const t = useRef<number | undefined>(undefined);
  const [state, setState] = useState<"rest" | "preview" | "sound">("rest");
  const [slide, setSlide] = useState(0);
  const bar = useRef<HTMLSpanElement>(null);

  // the playhead follows the clip's time while it plays
  useEffect(() => {
    const el = v.current, b = bar.current;
    if (!el || !b || state === "rest") return;
    let id = 0;
    const tick = () => { if (el.duration) b.style.setProperty("--p", String(el.currentTime / el.duration)); id = requestAnimationFrame(tick); };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [state]);
  const style = { aspectRatio: ratio[media.format] } as CSSProperties;

  // a parent card's hover (or this frame's own) starts the preview; leaving stops it
  useEffect(() => {
    if (media.kind === "carousel") {
      if (!hover || still()) return;
      const id = window.setInterval(() => setSlide((n) => (n + 1) % media.slides.length), 1100); // MOTION.md: carousel step
      return () => { window.clearInterval(id); setSlide(0); };
    }
    if (media.kind !== "video" || hover === undefined) return;
    const el = v.current;
    if (!el) return;
    if (hover && fine() && !still() && state !== "sound") {
      t.current = window.setTimeout(() => {
        if (el.dataset.full) { el.src = preview(media.src); delete el.dataset.full; }
        el.muted = true;
        playOnly(el).then(() => setState("preview"), () => {});
      }, 120);
    } else if (!hover && state === "preview") {
      el.pause();
    }
    return () => window.clearTimeout(t.current);
  }, [hover, media, state]);

  if (media.kind === "image") {
    return (
      <div className={`${s.frame} ${s.design} ${className ?? ""}`} style={style}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={media.src} alt={media.title} loading="lazy" sizes={sizes} />
      </div>
    );
  }
  if (media.kind === "carousel") {
    return (
      <div className={`${s.frame} ${s.design} ${className ?? ""}`} style={style}>
        <div className={s.slides} style={{ "--n": slide } as CSSProperties}>
          {media.slides.map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={src} src={src} alt={i === 0 ? `${media.title}, slide 1 of ${media.slides.length}` : ""} loading="lazy" />
          ))}
        </div>
        <span className={s.count} aria-hidden>
          <span className={s.dots}>{media.slides.map((_, i) => <i key={i} data-on={i === slide || undefined} />)}</span>
          {media.slides.length} slides
        </span>
      </div>
    );
  }

  const toggle = () => {
    const el = v.current;
    if (!el) return;
    if (state === "sound") { el.pause(); return; }
    if (!el.dataset.full) { el.src = media.src; el.dataset.full = "1"; }
    el.muted = false;
    playOnly(el).then(() => setState("sound"), () => setState("rest"));
  };
  // no poster file for two reels: show their own first frame (metadata only) until a poster exists
  const first = !media.poster;

  return (
    <div className={`${s.frame} ${className ?? ""}`} style={style} data-state={state}>
      <video
        ref={v}
        src={first ? `${preview(media.src)}#t=0.1` : preview(media.src)}
        poster={media.poster}
        muted
        loop
        playsInline
        preload={first ? "metadata" : "none"}
        aria-label={media.title}
        onPause={() => setState("rest")}
      />
      <span ref={bar} className={s.bar} aria-hidden />
      <button type="button" className={s.play} onClick={toggle} aria-label={state === "sound" ? `Pause ${media.title}` : `Play ${media.title} with sound`}>
        <span className={s.icon} data-on={state === "sound" || undefined} aria-hidden />
      </button>
    </div>
  );
}
