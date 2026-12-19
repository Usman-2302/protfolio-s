"use client";

// A real reel of Samra's, as GOAL exp. 3 asks: on desktop it plays muted while the pointer rests on it
// (after a 120ms intent delay) and stops when it leaves; a click or a tap plays it with sound, and again pauses.
// One video plays at a time across the page (kit's playOnly); muted previews use the 4s preview clip and the
// full file loads only to play with sound. Always a poster. The playhead runs along the foot in cut red. Off screen it pauses. Reduced motion: no hover
// preview; the click still plays, because the visitor asked for it.
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { playOnly } from "@/components/home/services/kit";
import s from "./reel-frame.module.css";

type Props = { src: string; poster: string; title: string; ratio: string; sizes: string; className?: string; compact?: boolean };
type Mode = "rest" | "preview" | "sound";

/** Fired when a reel starts with sound, so every other reel on the page stops. */
export const SOUND = "lab:reel-sound";
/** The silent 4s preview clip made from a reel (public/media/preview/), for muted loops; the full file plays with sound. */
export const preview = (src: string) => src.replace("/media/", "/media/preview/");
const fine = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const reduce = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function ReelFrame({ src, poster, title, ratio, sizes, className, compact }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const head = useRef<HTMLSpanElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const [mode, setMode] = useState<Mode>("rest");

  const stop = () => {
    const v = video.current;
    window.clearTimeout(timer.current);
    if (!v) return;
    v.pause();
    v.currentTime = 0;
    v.muted = true;
    setMode("rest");
  };
  const play = (withSound: boolean) => {
    const v = video.current;
    if (!v) return;
    const want = new URL(withSound ? src : preview(src), window.location.href).href;
    if (v.src !== want) v.src = want; // the full file loads only when asked to play with sound
    if (withSound) window.dispatchEvent(new CustomEvent(SOUND, { detail: v })); // other reels stop
    playOnly(v, !withSound) // one video at a time across the page
      .then(() => setMode(withSound ? "sound" : "preview"))
      .catch(() => setMode("rest"));
  };

  // the playhead follows the video without re-rendering; pause when the frame leaves the screen
  useEffect(() => {
    const v = video.current;
    const el = box.current;
    if (!v || !el) return;
    const tick = () => head.current?.style.setProperty("--p", String(v.duration ? v.currentTime / v.duration : 0));
    v.addEventListener("timeupdate", tick);
    const io = new IntersectionObserver(([e]) => !e.isIntersecting && stop(), { threshold: 0.2 });
    io.observe(el);
    const other = (e: Event) => (e as CustomEvent).detail !== v && !v.paused && stop();
    window.addEventListener(SOUND, other);
    // paused from outside (another video took the page's one slot): back to rest
    const paused = () => v.paused && setMode("rest");
    v.addEventListener("pause", paused);
    return () => {
      v.removeEventListener("pause", paused);
      window.removeEventListener(SOUND, other);
      v.removeEventListener("timeupdate", tick);
      io.disconnect();
      window.clearTimeout(timer.current);
    };
  }, []);

  return (
    <div
      ref={box}
      className={`${s.frame} ${className ?? ""}`}
      style={{ aspectRatio: ratio }}
      data-mode={mode}
      data-compact={compact || undefined}
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse" || !fine() || reduce() || mode === "sound") return;
        timer.current = window.setTimeout(() => play(false), 120);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        window.clearTimeout(timer.current);
        if (mode !== "sound") stop();
      }}
    >
      <Image src={poster} alt="" fill sizes={sizes} className={s.poster} />
      <video ref={video} className={s.video} src={preview(src)} poster={poster} muted playsInline loop preload="none" aria-hidden tabIndex={-1} />
      <button
        type="button"
        className={s.hit}
        aria-label={mode === "sound" ? `Pause ${title}` : `Play ${title} with sound`}
        onClick={() => (mode === "sound" ? stop() : play(true))}
      >
        <span className={s.chip} aria-hidden>
          <svg className={s.glyph} viewBox="0 0 12 12">
            {mode === "sound" ? <path d="M3 2h2v8H3zM7 2h2v8H7z" /> : <path d="M3 1.8 10 6l-7 4.2z" />}
          </svg>
          <span className={s.chipText}>{mode === "sound" ? "Pause" : mode === "preview" ? "Play with sound" : "Play"}</span>
        </span>
      </button>
      <span ref={head} className={s.head} aria-hidden />
    </div>
  );
}
