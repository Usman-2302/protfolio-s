"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { hero, heroReels } from "@/content/home";
import { site } from "@/content/site";
import s from "./hero-a.module.css";

// Direction A, "The S plays": the mark is the hero's living object and a window onto her reels.
// Geometry from brand/mark.svg (90 × 160 units) as percentages of the frame.
const UPPER = "0 0, 100% 0, 100% 25%, 45.83% 25%, 33.33% 37.5%, 60.06% 37.5%, 35.06% 62.5%, 0 62.5%";
const LOWER = "100% 100%, 0 100%, 0 75%, 54.17% 75%, 66.67% 62.5%, 39.94% 62.5%, 64.94% 37.5%, 100% 37.5%";

function label(i: number) {
  const r = heroReels[i];
  return `${r.media.title}, ${r.media.note?.toLowerCase() ?? r.project.title}`;
}

export function HeroA() {
  const video = useRef<HTMLVideoElement>(null);
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false); // intro finished: the window is live
  const [edited, setEdited] = useState(false); // tap version of the hover: the duotone slides off
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = window.setTimeout(() => setReady(true), rm ? 0 : 1500);
    return () => window.clearTimeout(t);
  }, []);

  // Play only when ready, not paused, not reduced, and on screen (one loop per viewport, stops off screen).
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && ready && !paused && !reduced) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, [ready, paused, index]);

  const reel = heroReels[index].media;
  const src = reel.kind === "video" ? reel.src : "";
  const poster = reel.kind === "video" ? reel.poster : undefined;

  return (
    <section className={s.hero} aria-labelledby="hero-title">
      <h1 id="hero-title" className={`${s.title} font-display text-display font-semibold`}>
        {hero.title.split(" ").map((w, i) => (
          <span key={i}>
            <span className={s.word}>
              <span style={{ animationDelay: `${120 + i * 45}ms` }}>{w}</span>
            </span>{" "}
          </span>
        ))}
      </h1>

      <div className={s.crown}>
        <div className={`${s.wing} ${s.wingStart}`}>
          <p className="text-body text-graphite">{hero.lead}</p>
          <p className="mt-4 font-mono text-meta text-muted">{hero.fact}</p>
        </div>

        <figure className={s.object}>
          <button
            type="button"
            className={`${s.window} ${ready ? s.ready : ""} ${edited ? s.edited : ""}`}
            onClick={() => setEdited((e) => !e)}
            aria-pressed={edited}
            aria-label={`${label(index)}. Show the finished colour`}
          >
            <video
              key={src}
              ref={video}
              className={s.video}
              src={src}
              poster={poster}
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden
            />
            {/* the ink half shows the reel in duotone; hover or tap slides it off along the cut */}
            <span className={s.duotone} style={{ clipPath: `polygon(${UPPER})` }} />
            {/* the mark's slots and seam, in the page colour */}
            <svg className={s.cuts} viewBox="0 0 90 160" preserveAspectRatio="none" aria-hidden>
              <polygon points="41.25,40 97,40 97,60 30,60" />
              <polygon points="48.75,120 -7,120 -7,100 60,100" />
              <polygon points="54.05,60 58.45,60 35.95,100 31.55,100" />
            </svg>
            {/* intro: the solid mark's halves arrive along the cut, then open into the reel */}
            <span className={`${s.solid} ${s.solidUpper}`} style={{ clipPath: `polygon(${UPPER})` }} />
            <span className={`${s.solid} ${s.solidLower}`} style={{ clipPath: `polygon(${LOWER})` }} />
          </button>
          <figcaption className={s.caption}>
            <span className="font-mono text-meta text-muted" aria-live="polite">{label(index)}</span>
            <span className={s.controls}>
              <button type="button" className={s.ctl} onClick={() => setPaused((p) => !p)} aria-pressed={paused}>
                {paused ? "Play" : "Pause"}
              </button>
              <button
                type="button"
                className={s.ctl}
                onClick={() => {
                  setEdited(false);
                  setIndex((i) => (i + 1) % heroReels.length);
                }}
              >
                Next reel
              </button>
            </span>
          </figcaption>
        </figure>

        <div className={`${s.wing} ${s.wingEnd}`}>
          <Link href={hero.primary.href} className={s.primary}>
            <span>{hero.primary.label}</span>
          </Link>
          <a href={site.whatsapp.href} className={s.secondary} target="_blank" rel="noopener">
            <span>{hero.secondary.label}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
