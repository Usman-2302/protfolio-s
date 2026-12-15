"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { hero, heroReels } from "@/content/home";
import { site } from "@/content/site";
import s from "./hero-b.module.css";

// Direction B, "The title card": a live reel set inside the headline, like a film's opening card.
// Scrolling, that one reel grows to fill the screen and hands over to the dark work chapter.
// One video only: the inline slot is an empty measure; the traveller sits over it.
const BEFORE = "Reels";
const AFTER = "and Meta ads that bring you customers";

export function HeroB() {
  const stage = useRef<HTMLDivElement>(null);
  const sticky = useRef<HTMLDivElement>(null);
  const slot = useRef<HTMLSpanElement>(null);
  const reel = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const st = stage.current!, sk = sticky.current!, sl = slot.current!, r = reel.current!, v = video.current!, f = frame.current!, c = copy.current!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let from = { x: 0, y: 0, w: 0, h: 0 };
    let raf = 0;

    const measure = () => {
      const a = sl.getBoundingClientRect(), b = sk.getBoundingClientRect();
      from = { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height };
      draw();
    };
    // ease in-out (MOTION.md in-out) applied to scroll progress
    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const draw = () => {
      raf = 0;
      const span = st.offsetHeight - sk.offsetHeight;
      const p = reduced || span <= 0 ? 0 : Math.min(1, Math.max(0, -st.getBoundingClientRect().top / span));
      const e = ease(p);
      const W = sk.offsetWidth, H = sk.offsetHeight;
      r.style.left = `${from.x * (1 - e)}px`;
      r.style.top = `${from.y * (1 - e)}px`;
      r.style.width = `${from.w + (W - from.w) * e}px`;
      r.style.height = `${from.h + (H - from.h) * e}px`;
      r.style.borderRadius = `${10 * (1 - e)}px`;
      // the reel itself keeps 9:16 and grows to the edit bay's player size, centred
      const fh = from.h + (Math.min(H * 0.74, 700) - from.h) * e;
      f.style.height = `${fh}px`;
      f.style.width = `${fh * 0.5625}px`;
      v.style.opacity = String(1 - Math.max(0, (p - 0.7) / 0.3) * 0.75);
      c.style.opacity = String(1 - Math.min(1, p * 2.2));
      c.style.transform = `translateY(${-40 * e}px)`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(draw); };

    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(([en]) => (en.isIntersecting && !reduced ? v.play().catch(() => {}) : v.pause()));
    io.observe(st);
    return () => {
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  const first = heroReels[0].media;
  const words = (t: string, start: number) =>
    t.split(" ").map((w, i) => (
      <span key={w + i}>
        <span className={s.word}>
          <span style={{ animationDelay: `${120 + (start + i) * 45}ms` }}>{w}</span>
        </span>{" "}
      </span>
    ));

  return (
    <div ref={stage} className={s.stage}>
      <div ref={sticky} className={s.sticky}>
        <div ref={copy} className={s.copy}>
          <h1 className={`${s.title} font-display font-semibold`}>
            {words(BEFORE, 0)}
            <span ref={slot} className={s.slot} aria-hidden />{" "}
            {words(AFTER, 2)}
          </h1>
          <div className={s.row}>
            <p className="text-body text-graphite">{hero.lead}</p>
            <div className={s.actions}>
              <Link href={hero.primary.href} className={s.primary}><span>{hero.primary.label}</span></Link>
              <a href={site.whatsapp.href} className={s.secondary} target="_blank" rel="noopener"><span>{hero.secondary.label}</span></a>
            </div>
          </div>
          <p className={`${s.fact} font-mono text-meta text-muted`}>{hero.fact}</p>
        </div>

        <div ref={reel} className={s.reel} aria-hidden>
          <div ref={frame} className={s.frame}>
          <video
            ref={video}
            className={s.video}
            src={first.kind === "video" ? first.src : undefined}
            poster={first.kind === "video" ? first.poster : undefined}
            muted
            loop
            playsInline
            preload="metadata"
          />
          </div>
        </div>
      </div>
    </div>
  );
}
