"use client";

// LAB ONLY. Shared by the Services, Results and Process sketches (one builder): the site's entrance family,
// a reel that plays like a reel, and a rolling count. Values: MOTION.md through the tokens in app/globals.css.
import { useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import { projects } from "@/content/projects";
import type { Media, Project } from "@/content/types";
import s from "./kit.module.css";

export { s as kit };

export const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const finePointer = () => typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/** Entrance, once, at 15% in view (MOTION.md triggers). Hidden only after script arms it, so nothing waits without JS. */
export function useReveal(ref: RefObject<HTMLElement | null>, onIn?: () => void, threshold = 0.15) {
  const cb = useRef(onIn);
  useEffect(() => {
    cb.current = onIn;
  });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.dataset.in = "";
        cb.current?.();
        io.disconnect();
      },
      { threshold },
    );
    el.dataset.armed = "";
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold]);
}

/** A heading whose words rise from 105% inside a clip, 45ms apart. */
export function Words({ text }: { text: string }) {
  return (
    <span aria-label={text} role="text">
      {text.split(" ").map((w, i) => (
        <span key={i}>
          <span className={s.wm} aria-hidden>
            <span className={s.w} style={{ "--i": i } as CSSProperties}>{w}</span>
          </span>{" "}
        </span>
      ))}
    </span>
  );
}

/**
 * Video budget (owner, 2026-12-19: too many videos): one reel plays at a time page-wide, and a reel that leaves
 * the screen pauses. Videos are preload="none" with a poster, so nothing loads until a reel is asked to play.
 */
let playing: HTMLVideoElement | null = null;
let offscreen: IntersectionObserver | null = null;
export function playOnly(v: HTMLVideoElement, muted = true) {
  if (playing && playing !== v) playing.pause();
  playing = v;
  offscreen ??= new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) (e.target as HTMLVideoElement).pause(); }));
  offscreen.observe(v);
  v.muted = muted;
  return v.play();
}

export type Pick = { project: Project; media: Media };
export function pick(slug: string, src: string): Pick {
  const project = projects.find((p) => p.slug === slug);
  const media = project?.media.find((m) => (m.kind === "carousel" ? m.slides[0] : m.src) === src);
  if (!project || !media) throw new Error(`Missing piece: ${slug} ${src}`);
  return { project, media };
}
export const still = (m: Media) => (m.kind === "video" ? m.poster ?? "" : m.kind === "carousel" ? m.slides[0] : m.src);

/**
 * A reel frame. Always a poster. Desktop: plays muted on hover after a 120ms intent delay and stops on leave
 * (or follows `active` when a parent decides). Touch and keyboard: the play chip plays with sound, and pauses.
 * Designs (images) are shown whole.
 */
export function Reel({ media, active, className, tone = "paper", sizes }: { media: Media; active?: boolean; className?: string; tone?: "paper" | "ink"; sizes?: string }) {
  const v = useRef<HTMLVideoElement>(null);
  const t = useRef<number | undefined>(undefined);
  const [state, setState] = useState<"rest" | "muted" | "sound">("rest");

  useEffect(() => {
    const el = v.current;
    if (!el || active === undefined || reduced()) return;
    if (active) {
      playOnly(el).then(() => setState("muted"), () => {});
    } else {
      el.pause();
      queueMicrotask(() => setState("rest"));
    }
  }, [active]);

  if (media.kind !== "video") {
    return (
      <div className={`${s.frame} ${s.design} ${className ?? ""}`} data-tone={tone}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={still(media)} alt={media.title} loading="lazy" sizes={sizes} />
      </div>
    );
  }

  const enter = () => {
    if (active !== undefined || !finePointer() || reduced() || state === "sound") return;
    t.current = window.setTimeout(() => {
      const el = v.current;
      if (!el) return;
      playOnly(el).then(() => setState("muted"), () => {});
    }, 120);
  };
  const leave = () => {
    window.clearTimeout(t.current);
    if (active !== undefined || state === "sound") return;
    v.current?.pause();
    setState("rest");
  };
  const toggle = () => {
    const el = v.current;
    if (!el) return;
    if (state === "sound") {
      el.pause();
      setState("rest");
      return;
    }
    playOnly(el, false).then(() => setState("sound"), () => setState("rest"));
  };

  return (
    <div className={`${s.frame} ${className ?? ""}`} data-tone={tone} data-state={state} onPointerEnter={enter} onPointerLeave={leave}>
      <video ref={v} src={media.src} poster={media.poster} muted loop playsInline preload="none" aria-label={media.title} onPause={() => setState("rest")} />
      <button type="button" className={s.play} onClick={toggle} aria-label={state === "sound" ? `Pause ${media.title}` : `Play ${media.title} with sound`}>
        <span className={s.playIcon} data-on={state === "sound" || undefined} aria-hidden />
      </button>
    </div>
  );
}

/**
 * A rolling count. The server HTML holds the final value; script drops the digits to 0 only when the count
 * will be seen starting, then rolls them on `go()`. Each digit 60ms after the one before.
 */
export function useCount(root: RefObject<HTMLElement | null>) {
  const [phase, setPhase] = useState<"final" | "zero" | "go">("final");
  const [dur, setDur] = useState("var(--dur-move)");
  useEffect(() => {
    const el = root.current;
    if (!el || reduced()) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.85) return; // already on screen: keep the finished numbers
    // eslint-disable-next-line react-hooks/set-state-in-effect -- arm before first view, once
    setPhase("zero");
  }, [root]);
  const go = (replay = false, replayDur = "var(--dur-state)") => {
    if (reduced()) return;
    if (replay) {
      setDur(replayDur);
      setPhase("zero");
    }
    requestAnimationFrame(() => requestAnimationFrame(() => setPhase("go")));
  };
  return { phase, dur, go };
}

export function Count({ value, phase, dur, className }: { value: string; phase: "final" | "zero" | "go"; dur: string; className?: string }) {
  let n = 0;
  return (
    <span className={`${s.count} ${className ?? ""}`} aria-label={value} role="text" data-phase={phase} style={{ "--rd": dur } as CSSProperties}>
      {[...value].map((c, i) => {
        if (!/\d/.test(c)) return <span key={i} aria-hidden>{c}</span>;
        const k = n++;
        return (
          <span key={i} className={s.slot} aria-hidden>
            <span className={s.ghost}>{c}</span>
            <span className={s.strip} style={{ "--d": phase === "zero" ? 0 : +c, "--k": k } as CSSProperties}>
              {"0123456789".split("").map((d) => <span key={d}>{d}</span>)}
            </span>
          </span>
        );
      })}
    </span>
  );
}
