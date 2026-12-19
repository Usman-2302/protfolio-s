"use client";

// LAB ONLY. What both case directions share: the case data, a piece of work in any form (reel, design, carousel),
// a design opened large in a dialog, and the hero reel that loops a silent preview while it is on screen.
// Video rules (owner): posters always, preload="none", muted loops on the 4s preview clip, sound on the full file,
// one video at a time page-wide (kit's playOnly), paused off screen.
import { useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { cases } from "@/content/cases";
import type { Media } from "@/content/types";
import { ReelFrame, SOUND, preview } from "@/components/lab/home/quotes/reel-frame";
import { playOnly, reduced } from "@/components/lab/home/services/kit";
import s from "./shared.module.css";

export function getCase(slug: string) {
  const i = Math.max(0, projects.findIndex((p) => p.slug === slug));
  const project = projects[i];
  const extra = cases[project.slug];
  const next = projects[(i + 1) % projects.length];
  const serviceNames = project.services.map((k) => services.find((x) => x.slug === k)?.name ?? k);
  const results = project.results ?? extra.results ?? [];
  const reels = project.media.filter((m) => m.kind === "video").length;
  const designs = project.media.length - reels;
  return { project, extra, next, nextExtra: cases[next.slug], serviceNames, results, reels, designs, index: i, total: projects.length };
}
export type Case = ReturnType<typeof getCase>;

/** The client's colours as custom properties for the case's root. */
export const tone = (c: { deep: string; accent: string }) => ({ "--c-deep": c.deep, "--c-accent": c.accent }) as CSSProperties;

export const ratio = (m: Media) => m.format.replace(":", " / ");
export const poster = (m: Media) =>
  m.kind === "video" ? m.poster ?? m.src.replace(/\.mp4$/, ".jpg") : m.kind === "carousel" ? m.slides[0] : m.src;
export const count = (n: number, one: string) => `${n} ${one}${n === 1 ? "" : "s"}`;
/** "3 reels and 6 posts" from the case's own media. */
export function pieceLine(c: Case) {
  const parts = [c.reels ? count(c.reels, "reel") : "", c.designs ? count(c.designs, "design") : ""].filter(Boolean);
  return parts.join(" and ");
}
export const kindLabel = (m: Media) => (m.kind === "video" ? `Reel, ${m.format}` : m.kind === "carousel" ? `Carousel, ${m.slides.length} slides` : `Post, ${m.format}`);

/** A design opened large. Native dialog: Escape and the close button close it; focus returns to the opener. */
function Viewer({ src, title, open, onClose }: { src: string; title: string; open: boolean; onClose: () => void }) {
  const d = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = d.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);
  return (
    <dialog ref={d} className={s.viewer} onClose={onClose} onClick={(e) => e.target === d.current && onClose()} aria-label={title}>
      {open && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={title} className={s.viewerImg} />
      )}
      <button type="button" className={s.close} onClick={onClose} aria-label="Close">
        <svg viewBox="0 0 16 16" aria-hidden><path d="M3 3l10 10M13 3 3 13" /></svg>
      </button>
    </dialog>
  );
}

/** A single design: shown whole; a click or tap opens it large. */
function Design({ src, title, ar, className }: { src: string; title: string; ar: string; className?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className={`${s.design} ${className ?? ""}`} style={{ aspectRatio: ar }} onClick={() => setOpen(true)} aria-label={`Open ${title} large`} data-tap>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" loading="lazy" />
        <span className={s.open} aria-hidden>
          <svg viewBox="0 0 12 12"><path d="M7 1h4v4M11 1 6.5 5.5M5 11H1V7M1 11l4.5-4.5" /></svg>
        </span>
      </button>
      <Viewer src={src} title={title} open={open} onClose={() => setOpen(false)} />
    </>
  );
}

/** A carousel: swipe or step through its slides; the count says where you are. */
function Carousel({ slides, title, ar }: { slides: string[]; title: string; ar: string }) {
  const row = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const [open, setOpen] = useState(-1);
  const go = (n: number) => {
    const el = row.current;
    if (!el) return;
    const i = Math.max(0, Math.min(slides.length - 1, n));
    el.scrollTo({ left: i * el.clientWidth, behavior: reduced() ? "auto" : "smooth" });
  };
  return (
    <div className={s.carousel} role="group" aria-roledescription="carousel" aria-label={title}>
      <div ref={row} className={s.slides} style={{ aspectRatio: ar }} onScroll={(e) => setAt(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))} tabIndex={0} aria-label={`${title}, swipe for the next slide`}>
        {slides.map((src, i) => (
          <button key={src} type="button" className={s.slide} onClick={() => setOpen(i)} aria-label={`Open slide ${i + 1} of ${slides.length} large`} tabIndex={i === at ? 0 : -1}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" loading="lazy" />
          </button>
        ))}
      </div>
      <div className={s.steps}>
        <button type="button" className={s.step} onClick={() => go(at - 1)} disabled={at === 0} aria-label="Previous slide">
          <svg viewBox="0 0 12 12" aria-hidden><path d="M7.5 2 3.5 6l4 4" /></svg>
        </button>
        <span className={s.at} aria-live="polite">{at + 1} / {slides.length}</span>
        <button type="button" className={s.step} onClick={() => go(at + 1)} disabled={at === slides.length - 1} aria-label="Next slide">
          <svg viewBox="0 0 12 12" aria-hidden><path d="M4.5 2 8.5 6l-4 4" /></svg>
        </button>
      </div>
      <Viewer src={slides[Math.max(0, open)]} title={`${title}, slide ${open + 1}`} open={open >= 0} onClose={() => setOpen(-1)} />
    </div>
  );
}

/** One piece of work in its own form, at its real ratio. */
export function Piece({ m, sizes, className }: { m: Media; sizes: string; className?: string }) {
  if (m.kind === "video") return <ReelFrame src={m.src} poster={poster(m)} title={m.title} ratio={ratio(m)} sizes={sizes} className={className} />;
  if (m.kind === "carousel") return <Carousel slides={m.slides} title={m.title} ar={ratio(m)} />;
  return <Design src={m.src} title={m.title} ar={ratio(m)} className={className} />;
}

/**
 * The case's opening piece. A reel loops its silent preview while it is on screen (not under reduced motion);
 * its button plays the full reel with sound, and pauses. A design is shown whole.
 */
export function HeroPiece({ m, className, tone: t = "ink" }: { m: Media; className?: string; tone?: "ink" | "paper" }) {
  const v = useRef<HTMLVideoElement>(null);
  const [mode, setMode] = useState<"rest" | "muted" | "sound">("rest");
  const sound = useRef(false);

  useEffect(() => {
    const el = v.current;
    if (!el || m.kind !== "video") return;
    const load = (full: boolean) => {
      const want = new URL(full ? m.src : preview(m.src), window.location.href).href;
      if (el.src !== want) el.src = want;
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !reduced() && !sound.current && el.paused) {
        load(false);
        playOnly(el, true).then(() => setMode("muted"), () => {});
      } else if (!e.isIntersecting && !el.paused) el.pause();
    }, { threshold: 0.35 });
    const paused = () => {
      if (!el.paused) return; // a src swap fires pause after play() has already restarted it
      sound.current = false;
      setMode("rest");
    };
    const other = (e: Event) => (e as CustomEvent).detail !== el && !el.paused && el.pause();
    el.addEventListener("pause", paused);
    window.addEventListener(SOUND, other);
    io.observe(el);
    return () => {
      io.disconnect();
      el.removeEventListener("pause", paused);
      window.removeEventListener(SOUND, other);
    };
  }, [m]);

  if (m.kind !== "video") {
    return (
      <div className={`${s.hero} ${className ?? ""}`} data-tone={t} style={{ aspectRatio: ratio(m) }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={s.heroImg} src={poster(m)} alt={m.title} />
      </div>
    );
  }
  const toggle = () => {
    const el = v.current;
    if (!el) return;
    if (mode === "sound") {
      el.pause();
      return;
    }
    sound.current = true;
    const full = new URL(m.src, window.location.href).href;
    if (el.src !== full) el.src = full;
    window.dispatchEvent(new CustomEvent(SOUND, { detail: el }));
    playOnly(el, false).then(() => setMode("sound"), () => setMode("rest"));
  };
  return (
    <div className={`${s.hero} ${className ?? ""}`} data-tone={t} data-mode={mode} style={{ aspectRatio: ratio(m) }}>
      <video ref={v} className={s.heroVideo} poster={poster(m)} muted loop playsInline preload="none" aria-label={m.title} />
      <button type="button" className={s.sound} onClick={toggle} aria-label={mode === "sound" ? `Pause ${m.title}` : `Play ${m.title} with sound`} data-tap>
        <svg viewBox="0 0 12 12" aria-hidden>{mode === "sound" ? <path d="M3 2h2v8H3zM7 2h2v8H7z" /> : <path d="M3 1.8 10 6l-7 4.2z" />}</svg>
        <span>{mode === "sound" ? "Pause" : "Play with sound"}</span>
      </button>
    </div>
  );
}

/**
 * The site's entrance family (MOTION.md): every `[data-rv]` block inside the root arms, then plays once at 15% in
 * view: heading words rise from 105% in a clip (800ms, 45ms apart), content rises 16px (600ms). `onIn` hears
 * each block's id as it plays. Nothing is hidden without script.
 */
export function useEntrance(root: RefObject<HTMLElement | null>, onIn?: (id: string) => void) {
  const cb = useRef(onIn);
  useEffect(() => {
    cb.current = onIn;
  });
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const blocks = [...el.querySelectorAll<HTMLElement>("[data-rv]")];
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      const b = e.target as HTMLElement;
      b.dataset.in = "";
      io.unobserve(b);
      cb.current?.(b.id);
    }), { threshold: 0.15 });
    blocks.forEach((b) => {
      b.dataset.armed = "";
      io.observe(b);
    });
    return () => io.disconnect();
  }, [root]);
}

/** A heading whose words rise in a clip; keeps its full text as its accessible name. */
export function Words({ text, as: Tag = "h2", className, id }: { text: string; as?: "h1" | "h2" | "p"; className?: string; id?: string }) {
  return (
    <Tag className={className} id={id} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={i}>
          <span className={s.clip} aria-hidden>
            <span className={s.word} style={{ "--i": i } as CSSProperties}>{w}</span>
          </span>{" "}
        </span>
      ))}
    </Tag>
  );
}
export const rise = s.rise;
export const step = (n: number) => ({ "--step": n }) as CSSProperties;
