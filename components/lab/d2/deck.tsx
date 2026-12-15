"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { chapters, hero, heroServices, hooks, timelineReels, type Pick } from "@/content/home";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { Intro } from "@/components/lab/hero/intro";
import { SWindow, type SWindowHandle } from "@/components/lab/hero/s-window";
import { PrimaryCta, WhatsAppCta } from "@/components/lab/hero/cta";
import s from "./deck.module.css";

// Direction 2, "Reel deck" (research/lab/hero/ROUND2.md).
// Hero: the S window is the front card of a deck of her reels that recede on both flanks. Click a card,
// drag, or use the arrow keys: the deck steps and the card that reaches the front takes the S shape.
// Scrolling, the S cuts to the first client's reel, lets go of its slots and lands as the lead frame of
// section 2, client chapters. Deck maths after React Bits DepthCarousel (one fractional position, each card
// from d = i − pos), rebuilt: no blur, no tilt, the front card is the mark.

const reels = timelineReels.map((r) => r.media);
const HANDOVER = srcOf(chapters[0].lead);
function srcOf(p: Pick) { return p.media.kind === "carousel" ? p.media.slides[0] : p.media.src; }
const posterOf = (p: Pick) => (p.media.kind === "video" ? p.media.poster : srcOf(p));
const serviceName = (slug: string) => services.find((x) => x.slug === slug)?.name ?? "";
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function ReelDeck() {
  const root = useRef<HTMLDivElement>(null);
  const slot = useRef<HTMLDivElement>(null);
  const lead = useRef<HTMLDivElement>(null);
  const front = useRef<HTMLDivElement>(null);
  const win = useRef<SWindowHandle>(null);
  const drag = useRef<{ x: number; moved: boolean } | null>(null);

  const [pos, setPos] = useState(0);
  const [stageName, setStageName] = useState<"intro" | "in">("intro");
  const [intro, setIntro] = useState(true);
  const [travel, setTravel] = useState(true);
  const [handed, setHanded] = useState(false);

  const n = reels.length;
  const step = useCallback((d: number) => setPos((p) => (p + d + n) % n), [n]);
  const index = handed ? reels.findIndex((m) => m.src === HANDOVER) : pos;
  const now = timelineReels[pos];

  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    queueMicrotask(() => { if (rm) { setIntro(false); setStageName("in"); setTravel(false); win.current?.open(); } });
  }, []);

  // the hand-over: the front card travels in page space from the hero slot to chapter one's lead frame
  useEffect(() => {
    if (!travel) return;
    const r = root.current!, f = front.current!;
    let A = { x: 0, y: 0, w: 0, h: 0 }, B = A, start = 0, end = 1, raf = 0, last = false;
    const box = (el: HTMLElement) => {
      const a = el.getBoundingClientRect(), b = r.getBoundingClientRect();
      return { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height };
    };
    const measure = () => {
      A = box(slot.current!); B = box(lead.current!);
      const vh = window.innerHeight, top = r.getBoundingClientRect().top + window.scrollY;
      start = top + vh * 0.06;
      end = top + B.y - vh * 0.16;
      frame();
    };
    const frame = () => {
      raf = 0;
      const p = clamp01((window.scrollY - start) / (end - start));
      const e = ease(p);
      f.style.left = `${A.x + (B.x - A.x) * e}px`;
      f.style.top = `${A.y + (B.y - A.y) * e}px`;
      f.style.width = `${A.w + (B.w - A.w) * e}px`;
      f.style.height = `${A.h + (B.h - A.h) * e}px`;
      r.style.setProperty("--p", String(e));
      const h = p > 0.04;
      if (h !== last) { last = h; setHanded(h); }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(frame); };
    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("resize", measure); window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, [travel]);

  const reveal = useCallback(() => setStageName("in"), []);
  const land = useCallback(() => { setIntro(false); win.current?.open(); }, []);
  const target = useCallback(() => slot.current, []);
  const onEnd = useCallback(() => { if (!handed) step(1); }, [handed, step]);

  return (
    <div ref={root} className={`${s.root} ${travel ? "" : s.still}`} data-stage={stageName}>
      {intro && <Intro target={target} onReveal={reveal} onLand={land} />}

      <section className={s.hero} aria-labelledby="rd-title">
        <div className={s.top}>
          <div className={s.words}>
            <h1 id="rd-title" className={`${s.title} font-display font-semibold`}>
              {hero.title.split(" ").map((w, i) => (
                <span key={i}><span className={s.word}><span style={{ animationDelay: `${i * 45}ms` }}>{w}</span></span>{" "}</span>
              ))}
            </h1>
          </div>
          <div className={s.side}>
            <p className={s.lead}>{hero.lead}</p>
            <div className={s.ctas}>
              <PrimaryCta href={hero.primary.href}>{hero.primary.label}</PrimaryCta>
              <WhatsAppCta href={site.whatsapp.href}>{hero.secondary.label}</WhatsAppCta>
            </div>
          </div>
        </div>

        {/* the deck */}
        <div
          className={s.deck}
          role="group"
          aria-roledescription="carousel"
          aria-label="Her reels"
          tabIndex={0}
          onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}
          onPointerDown={(e) => { drag.current = { x: e.clientX, moved: false }; }}
          onPointerMove={(e) => { if (drag.current && Math.abs(e.clientX - drag.current.x) > 24) { step(e.clientX < drag.current.x ? 1 : -1); drag.current = { x: e.clientX, moved: true }; } }}
          onPointerUp={() => { drag.current = null; }}
          onPointerCancel={() => { drag.current = null; }}
        >
          {reels.map((m, i) => {
            let d = i - pos;
            if (d > n / 2) d -= n;
            if (d < -n / 2) d += n;
            const a = Math.abs(d);
            if (a > 3) return null;
            return (
              <button
                key={m.src}
                type="button"
                className={s.card}
                style={{ ["--d" as string]: d, ["--a" as string]: a, zIndex: 10 - a }}
                onClick={() => { if (!drag.current?.moved) setPos(i); }}
                tabIndex={a === 0 ? -1 : 0}
                aria-label={`${m.title}: bring to the front`}
                aria-hidden={a === 0}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={m.poster} alt="" draggable={false} />
                <span className={s.shade} aria-hidden />
              </button>
            );
          })}
          <div ref={slot} className={s.slot} aria-hidden />
          <div className={s.deckFoot}>
            <button type="button" className={s.arrow} onClick={() => step(-1)} aria-label="Previous reel">
              <svg viewBox="0 0 16 16" aria-hidden><path d="M14 8H3M7.5 5.47 3 8l4.5 2.53" /></svg>
            </button>
            <p className={s.caption} aria-live="polite">
              <span className={s.capTitle}>{now.media.title}</span>
              <span className={s.capMeta}>{now.project.title}, {heroServices.find((x) => x.reels.some((r) => r.media.src === now.media.src))?.label ?? serviceName(now.project.services[0])}</span>
            </p>
            <button type="button" className={s.arrow} onClick={() => step(1)} aria-label="Next reel">
              <svg viewBox="0 0 16 16" aria-hidden><path d="M2 8h11M8.5 5.47 13 8l-4.5 2.53" /></svg>
            </button>
          </div>
        </div>
      </section>

      {/* the traveller: the S window, front card of the deck, then chapter one's lead */}
      <div ref={front} className={s.front} style={intro ? { visibility: "hidden" } : undefined}>
        <SWindow ref={win} reels={reels} index={index} sealed={intro} onEnd={handed ? undefined : onEnd} className={s.window} />
      </div>

      {/* section 2: client chapters */}
      <section className={s.chapters} aria-labelledby="rd-work">
        <div className={s.workHead}>
          <h2 id="rd-work" className="font-display text-h2 font-semibold">Selected work</h2>
          <Link href="/work" className={s.all}>See all work</Link>
        </div>
        {chapters.map((c, ci) => (
          <article key={c.project.slug} className={s.chapter}>
            <header className={s.chHead}>
              <span className={s.chNum}>{String(ci + 1).padStart(2, "0")}</span>
              <h3 className={`${s.chName} font-display font-semibold`}>{c.project.title}</h3>
              <p className={s.chClient}>{c.project.client}</p>
              <p className={s.chServices}>{c.project.services.map(serviceName).join(", ")}</p>
              {c.lead.media.kind === "video" && hooks[c.lead.media.src] && <p className={s.chHook}>“{hooks[c.lead.media.src]}”</p>}
              <Link href={`/work/${c.project.slug}`} className={s.open}>Open the case</Link>
            </header>
            <div className={s.pieces}>
              {ci === 0 ? (
                <div ref={lead} className={`${s.piece} ${s.leadSlot}`} style={{ aspectRatio: "9 / 16" }}>
                  {/* the hero's S lands here; with reduced motion this frame shows its own poster */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {!travel && <img src={posterOf(c.lead)} alt="" />}
                </div>
              ) : (
                <Piece p={c.lead} lead />
              )}
              {c.pieces.map((p, i) => <Piece key={i} p={p} />)}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

function Piece({ p, lead = false }: { p: Pick; lead?: boolean }) {
  const v = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false);
  const fine = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const play = (sound: boolean) => { const el = v.current; if (!el) return; el.muted = !sound; el.play().then(() => setOn(true)).catch(() => {}); };
  const stop = () => { const el = v.current; if (!el) return; el.pause(); el.currentTime = 0; setOn(false); };
  const m = p.media;
  return (
    <figure className={`${s.piece} ${lead ? s.leadPiece : ""}`} style={{ aspectRatio: m.format.replace(":", " / ") }}
      onPointerEnter={() => { if (m.kind === "video" && fine()) play(false); }}
      onPointerLeave={() => { if (m.kind === "video" && fine()) stop(); }}>
      {m.kind === "video" ? (
        <>
          <video ref={v} src={m.src} poster={m.poster} muted loop playsInline preload="none" />
          <button type="button" className={s.tap} onClick={() => (on ? stop() : play(!fine()))} aria-pressed={on} aria-label={`${on ? "Pause" : "Play"} ${m.title}`}>
            <span className={`${s.tapIcon} ${on ? s.tapOn : ""}`} aria-hidden />
          </button>
        </>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={srcOf(p)} alt={m.title} loading="lazy" />
      )}
      <figcaption className={s.pieceCap}>{m.title}</figcaption>
    </figure>
  );
}
