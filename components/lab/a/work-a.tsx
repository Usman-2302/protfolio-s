"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { selectedWork, type Pick } from "@/content/home";
import { services } from "@/content/services";
import s from "./work-a.module.css";

// Direction A · Selected work: the cut, brought back from the hero, opens each piece.
const ratio = (f: string) => f.replace(":", " / ");
/** Where a 29.36° cut meets the top and bottom edges of a frame of this format, in % of width. */
function cutVars(f: string) {
  const [w, h] = f.split(":").map(Number);
  const k = Math.min(50, 0.5625 * (h / w) * 50);
  return { ["--t" as string]: `${50 + k}%`, ["--b" as string]: `${50 - k}%` };
}
const serviceName = (slug: string) => services.find((x) => x.slug === slug)?.name ?? "";

function useOnlyOnePlaying(id: string, stop: () => void) {
  useEffect(() => {
    const on = (e: Event) => { if ((e as CustomEvent<string>).detail !== id) stop(); };
    window.addEventListener("reel-play", on);
    return () => window.removeEventListener("reel-play", on);
  }, [id, stop]);
}

function Card({ item, i }: { item: Pick; i: number }) {
  const { project, media } = item;
  const id = useId();
  const v = useRef<HTMLVideoElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const [playing, setPlaying] = useState(false);
  const isVideo = media.kind === "video";
  const still = media.kind === "carousel" ? media.slides[0] : media.kind === "image" ? media.src : media.poster;

  const stop = () => {
    window.clearTimeout(timer.current);
    const el = v.current;
    if (el) { el.pause(); el.currentTime = 0; el.muted = true; }
    setPlaying(false);
  };
  useOnlyOnePlaying(id, stop);

  const start = (withSound: boolean) => {
    const el = v.current;
    if (!el) return;
    window.dispatchEvent(new CustomEvent("reel-play", { detail: id }));
    el.muted = !withSound;
    el.play().then(() => setPlaying(true)).catch(() => {});
  };

  const fine = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  return (
    <article className={s.card} style={{ ["--i" as string]: i }}>
      <div
        className={`${s.media} ${playing ? s.playing : ""}`}
        style={{ aspectRatio: ratio(media.format), ...cutVars(media.format) }}
        onPointerEnter={() => { if (isVideo && fine()) timer.current = window.setTimeout(() => start(false), 120); }}
        onPointerLeave={() => { if (isVideo && fine()) stop(); }}
      >
        {isVideo ? (
          <>
            <video ref={v} className={s.fill} src={media.src} poster={media.poster} muted loop playsInline preload="none" aria-hidden />
            {/* poster split on the cut; it opens as the reel starts */}
            {media.poster && <Split src={media.poster} />}
            <button
              type="button"
              className={s.play}
              onClick={() => (playing ? stop() : start(!fine()))}
              aria-pressed={playing}
              aria-label={`${playing ? "Pause" : "Play"} ${media.title}`}
            >
              <span className={s.playIcon} aria-hidden />
            </button>
          </>
        ) : (
          <Link href={`/work/${project.slug}`} className={s.fillLink} aria-label={`${media.title}, open case`}>
            {still && <Split src={still} />}
          </Link>
        )}
      </div>
      <div className={s.meta}>
        <h3 className={s.title}>
          <Link href={`/work/${project.slug}`}>{media.title}</Link>
        </h3>
        <p className="font-mono text-meta text-muted">
          {project.title === media.title ? serviceName(project.services[0]) : project.title}, {media.format}
        </p>
      </div>
    </article>
  );
}

function Split({ src }: { src: string }) {
  return (
    <span className={s.split} aria-hidden>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={s.halfA} src={src} alt="" loading="lazy" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={s.halfB} src={src} alt="" loading="lazy" />
    </span>
  );
}

export function WorkA() {
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      // first callback: arm the entrance only if the grid is still below the fold
      setArmed((a) => a || !e.isIntersecting);
      if (e.isIntersecting) { setSeen(true); io.disconnect(); }
    }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className={`${s.section} ${armed ? s.armed : ""} ${seen ? s.seen : ""}`} aria-labelledby="work-title">
      <div className={s.head}>
        <h2 id="work-title" className="font-display text-h2 font-semibold">Selected work</h2>
        <Link href="/work" className={s.all}>See all work</Link>
      </div>
      <div className={s.grid}>
        {selectedWork.map((item, i) => <Card key={i} item={item} i={i} />)}
      </div>
    </section>
  );
}
