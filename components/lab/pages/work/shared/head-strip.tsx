"use client";

// LAB ONLY. The Work header's right column: her real work, as a contact strip. Every piece the filter shows, at
// its real ratio and a common height, each frame's top corner cut on the brand angle. The first reel plays its
// preview muted while the header is on screen (the page's one ambient loop); reduced motion keeps it still.
// Each frame is a jump link to that piece (B) or its case (A). It follows the filter.
import { useEffect, useRef, type CSSProperties } from "react";
import type { Format } from "@/content/types";
import { preview, src, type Piece } from "./data";
import { playOnly } from "./media";
import s from "./head-strip.module.css";

const ratio: Record<Format, number> = { "9:16": 9 / 16, "4:5": 4 / 5, "1:1": 1, "5:7": 5 / 7, "6:5": 6 / 5 };

export function HeadStrip({ items, href, label }: { items: Piece[]; href: (p: Piece) => string; label: string }) {
  const live = items.find((p) => p.media.kind === "video");
  const v = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = v.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) playOnly(el).catch(() => {});
      else el.pause();
    }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, [live?.key]);

  return (
    <nav className={s.strip} aria-label={label}>
      <ul className={s.track}>
        {items.map((p, i) => {
          const m = p.media;
          const poster = m.kind === "video" ? m.poster : src(m);
          return (
            <li key={p.key} className={s.item} style={{ "--ar": ratio[m.format], "--i": Math.min(i, 9) } as CSSProperties}>
              <a href={href(p)} className={s.frame} aria-label={`${m.title}, ${p.project.title}`}>
                {p === live && m.kind === "video" ? (
                  <video ref={v} src={preview(m.src)} poster={m.poster} muted loop playsInline preload="none" aria-hidden tabIndex={-1} />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={poster} alt="" loading={i < 6 ? "eager" : "lazy"} />
                )}
                {m.kind === "video" && <span className={s.tag} aria-hidden>Reel</span>}
                {m.kind === "carousel" && <span className={s.tag} aria-hidden>{m.slides.length} slides</span>}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
