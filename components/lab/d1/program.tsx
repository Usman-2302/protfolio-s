"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { hero, heroServices, hooks, timelineDesigns, timelineReels } from "@/content/home";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { Intro } from "@/components/lab/hero/intro";
import { SWindow, type SWindowHandle } from "@/components/lab/hero/s-window";
import { PrimaryCta, WhatsAppCta } from "@/components/lab/hero/cta";
import s from "./program.module.css";

// Direction 1, "Program monitor" (research/lab/hero/ROUND2.md).
// Hero: the S window plays her reels; the services on the left drive it; the slate on the right reports it;
// a thin timeline of her clips runs under it. Scrolling, the S docks left as the program monitor and the
// timeline opens into Selected work: three tracks (reels, designs, the hook lines she wrote) scrubbed by
// the scroll under a cut-red playhead. The monitor plays the reel under the playhead.
// Mechanism after React Bits ScrollExpand (sticky stage, smoothed progress, hold), rebuilt: the frame docks.

const reels = timelineReels.map((r) => r.media);
const srcIndex = (src: string) => Math.max(0, reels.findIndex((m) => m.src === src));
const serviceName = (slug: string) => services.find((x) => x.slug === slug)?.name ?? "";
const tc = (t: number) => `00:${String(Math.floor(t)).padStart(2, "0")}`;

const GAP = 8; // reel clip width comes from --clip (280 desktop, 168 phone)
const HANDOFF = 0.9; // screens
const SCRUB = 2.6; // screens
const HOLD = 0.35; // screens

type Rect = { x: number; y: number; w: number; h: number };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function ProgramMonitor() {
  const stage = useRef<HTMLDivElement>(null);
  const sticky = useRef<HTMLDivElement>(null);
  const heroSlot = useRef<HTMLDivElement>(null);
  const dockSlot = useRef<HTMLDivElement>(null);
  const stripSlot = useRef<HTMLDivElement>(null);
  const tracksSlot = useRef<HTMLDivElement>(null);
  const monitor = useRef<HTMLDivElement>(null);
  const timeline = useRef<HTMLDivElement>(null);
  const reelTrack = useRef<HTMLDivElement>(null);
  const win = useRef<SWindowHandle>(null);

  const [stageName, setStageName] = useState<"intro" | "in">("intro");
  const [mode, setMode] = useState<"hero" | "work">("hero");
  const [svc, setSvc] = useState(0);
  const [svcReel, setSvcReel] = useState(0);
  const [workIndex, setWorkIndex] = useState(0);
  const [time, setTime] = useState({ t: 0, total: 9 });
  const [pinned, setPinned] = useState(true);
  const [intro, setIntro] = useState(true);

  const heroIndex = srcIndex(heroServices[svc].reels[svcReel].media.src);
  const index = mode === "hero" ? heroIndex : workIndex;
  const now = timelineReels[index];

  // hero: when a reel ends, the next reel of this service, then the next service
  const onEnd = useCallback(() => {
    if (mode !== "hero") return;
    setSvcReel((r) => {
      if (r + 1 < heroServices[svc].reels.length) return r + 1;
      setSvc((x) => (x + 1) % heroServices.length);
      return 0;
    });
  }, [mode, svc]);
  const onTime = useCallback((t: number, total: number) => setTime({ t, total }), []);
  const pickService = (i: number) => { setSvc(i); setSvcReel(0); };

  // reduced motion or short landscape screens: no intro, no pin. Phones get the same scene as desktop.
  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.matchMedia("(max-height: 560px)").matches;
    // after the first paint (the server HTML has the full version)
    queueMicrotask(() => {
      if (rm) { setIntro(false); setStageName("in"); win.current?.open(); }
      if (rm || small) setPinned(false);
    });
  }, []);

  // the scroll scene
  useEffect(() => {
    if (!pinned) return;
    const st = stage.current!, sk = sticky.current!, mon = monitor.current!, tl = timeline.current!, rt = reelTrack.current!;
    let A: Rect, B: Rect, C: Rect, D: Rect, clip = 280, raf = 0, shown = -1, cur = 0, target = 0, lastMode = "hero";
    const rel = (el: HTMLElement): Rect => {
      const a = el.getBoundingClientRect(), b = sk.getBoundingClientRect();
      return { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height };
    };
    const place = (el: HTMLElement, r: Rect) => {
      el.style.left = `${r.x}px`; el.style.top = `${r.y}px`; el.style.width = `${r.w}px`; el.style.height = `${r.h}px`;
    };
    const measure = () => {
      clip = parseFloat(getComputedStyle(sk).getPropertyValue("--clip")) || 280;
      A = rel(heroSlot.current!); B = rel(dockSlot.current!); C = rel(stripSlot.current!); D = rel(tracksSlot.current!);
      frame();
    };
    const frame = () => {
      raf = 0;
      const H = sk.offsetHeight;
      const y = -st.getBoundingClientRect().top;
      target = clamp01(y / (H * (HANDOFF + SCRUB)));
      // smoothing, as ScrollExpand: 1 - exp(-1 / (60 × 0.1)) per frame
      cur += (target - cur) * (1 - Math.exp(-1 / 6));
      if (Math.abs(target - cur) > 0.0005) raf = requestAnimationFrame(frame); else cur = target;
      const yScreens = cur * (HANDOFF + SCRUB);
      const h = ease(clamp01(yScreens / HANDOFF));
      const sc = clamp01((yScreens - HANDOFF) / SCRUB);

      place(mon, { x: lerp(A.x, B.x, h), y: lerp(A.y, B.y, h), w: lerp(A.w, B.w, h), h: lerp(A.h, B.h, h) });
      place(tl, { x: lerp(C.x, D.x, h), y: lerp(C.y, D.y, h), w: lerp(C.w, D.w, h), h: lerp(C.h, D.h, h) });
      sk.style.setProperty("--h", String(h));
      // scrub: the tracks pass under a playhead fixed at 30% of the timeline's width
      const head = tl.offsetWidth * 0.3;
      const travel = rt.scrollWidth - clip;
      const x = head - clip / 2 - sc * travel;
      sk.style.setProperty("--x", `${x}px`);
      const i = Math.min(reels.length - 1, Math.max(0, Math.floor((head - x) / (clip + GAP))));
      const m = h > 0.5 ? "work" : "hero";
      if (m !== lastMode) { lastMode = m; setMode(m); }
      if (m === "work" && i !== shown) { shown = i; setWorkIndex(i); }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(frame); };
    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("resize", measure); window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, [pinned]);

  // plain version: the monitor simply sits on the hero slot
  useEffect(() => {
    if (pinned) return;
    const place = () => {
      const a = heroSlot.current!.getBoundingClientRect(), b = sticky.current!.getBoundingClientRect(), m = monitor.current!;
      m.style.left = `${a.left - b.left}px`; m.style.top = `${a.top - b.top}px`; m.style.width = `${a.width}px`; m.style.height = `${a.height}px`;
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [pinned]);

  // click a clip: scroll so the playhead lands on it
  const goTo = (i: number) => {
    const st = stage.current!, H = sticky.current!.offsetHeight;
    const top = st.getBoundingClientRect().top + window.scrollY;
    const y = top + H * (HANDOFF + ((i + 0.5) / reels.length) * SCRUB);
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  const designs = useMemo(() => timelineDesigns, []);
  const reveal = useCallback(() => setStageName("in"), []);
  const land = useCallback(() => { setIntro(false); win.current?.open(); }, []);
  const target = useCallback(() => heroSlot.current, []);

  return (
    <div
      ref={stage}
      className={`${s.stage} ${pinned ? s.pinned : s.plain}`}
      style={pinned ? { height: `${(1 + HANDOFF + SCRUB + HOLD) * 100}svh` } : undefined}
      data-stage={stageName}
      data-mode={mode}
    >
      {intro && <Intro target={target} onReveal={reveal} onLand={land} />}
      <div ref={sticky} className={s.sticky}>
        {/* ---------------- hero layer ---------------- */}
        <section className={s.hero} aria-labelledby="pm-title">
          <h1 id="pm-title" className={`${s.title} font-display font-semibold`}>
            {hero.title.split(" ").map((w, i) => (
              <span key={i}>
                <span className={s.word}><span style={{ animationDelay: `${i * 45}ms` }}>{w}</span></span>{" "}
              </span>
            ))}
          </h1>

          <div className={s.crown}>
            <div className={`${s.wing} ${s.left}`}>
              <p className={s.lead}>{hero.shortLead}</p>
              <p className={s.who}>{hero.who}</p>
              <ol className={s.services}>
                {heroServices.map((x, i) => (
                  <li key={x.slug} className={`${s.svc} ${svc === i ? s.on : ""}`} style={{ ["--p" as string]: svc === i ? time.t / time.total : 0 }}>
                    <button
                      type="button"
                      className={s.svcBtn}
                      onPointerEnter={(e) => { if (e.pointerType === "mouse") pickService(i); }}
                      onFocus={() => pickService(i)}
                      onClick={() => pickService(i)}
                      aria-pressed={svc === i}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img className={s.svcThumb} src={x.reels[0].media.poster} alt="" />
                      <span className={s.svcName}>{x.label}</span>
                    </button>
                    <span className={s.svcLine}><span>{x.line}</span></span>
                    <Link href={`/services/${x.slug}`} className={s.svcGo} aria-label={`${x.label}: see the service`}>
                      <svg viewBox="0 0 16 16" aria-hidden><path d="M2 8h11M8.5 5.47 13 8l-4.5 2.53" /></svg>
                    </Link>
                    <span className={s.playhead} aria-hidden />
                  </li>
                ))}
              </ol>
            </div>

            <div ref={heroSlot} className={s.slot} aria-hidden />

            <div className={`${s.wing} ${s.right}`}>
              <div className={s.slate} aria-live="polite" style={{ ["--p" as string]: time.t / time.total }}>
                <p className={s.slateTop}>
                  <span className={s.liveTag}>Now playing</span>
                  <span className={s.tc}>{tc(time.t)} / {tc(time.total)}</span>
                </p>
                <p className={s.slatePiece}>{now.media.title}</p>
                <p className={s.slateMeta}>{now.project.title}, {mode === "hero" ? heroServices[svc].label : serviceName(now.project.services[0])}</p>
                <span className={s.slateBar} aria-hidden />
              </div>
              <div className={s.ctas}>
                <PrimaryCta href={hero.primary.href}>{hero.primary.label}</PrimaryCta>
                <WhatsAppCta href={site.whatsapp.href}>{hero.secondary.label}</WhatsAppCta>
              </div>
              <p className={s.fact}>{hero.fact}</p>
            </div>
          </div>

          <div ref={stripSlot} className={s.stripSlot} aria-hidden />
        </section>

        {/* ---------------- work layer (same box) ---------------- */}
        <section className={s.work} aria-labelledby="pm-work">
          <div ref={dockSlot} className={s.dockSlot} aria-hidden />
          <div className={s.workHead}>
            <h2 id="pm-work" className="font-display text-h2 font-semibold">Selected work</h2>
            <Link href="/work" className={s.all}>See all work</Link>
          </div>
          <div ref={tracksSlot} className={s.tracksSlot} aria-hidden />
        </section>

        {/* ---------------- the two travellers ---------------- */}
        <div ref={monitor} className={s.monitor} style={intro ? { visibility: "hidden" } : undefined}>
          <SWindow
            ref={win}
            reels={reels}
            index={index}
            sealed={intro}
            onEnd={mode === "hero" ? onEnd : undefined}
            onTime={onTime}
            className={s.window}
          />
        </div>

        {pinned ? (
        <div ref={timeline} className={s.timeline}>
          <div className={s.tbar} aria-hidden>
            <span className={s.tbarName}>Timeline</span>
            <span className={s.tbarCount}>{reels.length} reels, {designs.length} designs</span>
            <span className={s.tbarHint}>Scroll to scrub</span>
            <span className={s.tbarTc}>{tc(time.t)} <em>/ {tc(time.total)}</em></span>
          </div>
          <div className={s.ruler} aria-hidden>
            {Array.from({ length: 48 }, (_, i) => <span key={i} />)}
          </div>
          <div className={s.track} data-track="reels">
            <span className={s.trackName}>Reels</span>
            <div ref={reelTrack} className={s.lane}>
              {timelineReels.map((r, i) => (
                <button key={r.media.src} type="button" className={`${s.clip} ${i === index && mode === "work" ? s.live : ""}`} onClick={() => goTo(i)} aria-label={`${r.media.title}, ${r.project.title}: show in the monitor`}>
                  <span className={s.film} style={{ backgroundImage: `url(${r.media.poster})` }} aria-hidden />
                  <span className={s.clipName}>{r.media.title}</span>
                </button>
              ))}
            </div>
          </div>
          <div className={s.track} data-track="hooks">
            <span className={s.trackName}>Hooks</span>
            <div className={s.lane}>
              {timelineReels.map((r) => (
                <span key={r.media.src} className={s.hook}>{hooks[r.media.src] ?? ""}</span>
              ))}
            </div>
          </div>
          <div className={s.track} data-track="designs">
            <span className={s.trackName}>Designs</span>
            <div className={`${s.lane} ${s.designLane}`}>
              {designs.map((d, i) => {
                const src = d.media.kind === "carousel" ? d.media.slides[0] : d.media.kind === "image" ? d.media.src : "";
                return (
                  <Link key={i} href={`/work/${d.project.slug}`} className={s.design} aria-label={`${d.media.title}, open case`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={src} alt="" loading="lazy" />
                    <span className={s.designName}>{d.media.title}</span>
                  </Link>
                );
              })}
            </div>
          </div>
          <div className={s.tslate} aria-live="polite">
            <span className={s.tsProject}><em>Project</em>{now.project.title}</span>
            <span><em>Piece</em>{now.media.title}</span>
            <span className={s.tsService}><em>Service</em>{serviceName(now.project.services[0])}</span>
            <span className={s.tc}><em>Time</em>{tc(time.t)} / {tc(time.total)}</span>
            <Link href={`/work/${now.project.slug}`} className={s.open}>Open case</Link>
          </div>
          <span className={s.head} aria-hidden />
        </div>
        ) : (
          <PlainRow />
        )}
      </div>
    </div>
  );
}

/** Phones and reduced motion: the reels as a swipe row; tap plays with sound, one at a time. */
function PlainRow() {
  const [playing, setPlaying] = useState<number | null>(null);
  const refs = useRef<(HTMLVideoElement | null)[]>([]);
  const toggle = (i: number) => {
    refs.current.forEach((v, n) => { if (v && n !== i) { v.pause(); v.currentTime = 0; } });
    const v = refs.current[i];
    if (!v) return;
    if (playing === i) { v.pause(); setPlaying(null); }
    else { v.muted = false; v.play().then(() => setPlaying(i)).catch(() => {}); }
  };
  return (
    <ul className={s.row}>
      {timelineReels.map((r, i) => (
        <li key={r.media.src} className={s.card}>
          <div className={s.cardMedia}>
            <video ref={(el) => { refs.current[i] = el; }} src={r.media.src} poster={r.media.poster} loop playsInline preload="none" />
            <button type="button" className={s.tap} onClick={() => toggle(i)} aria-pressed={playing === i} aria-label={`${playing === i ? "Pause" : "Play"} ${r.media.title} with sound`}>
              <span className={`${s.tapIcon} ${playing === i ? s.tapOn : ""}`} aria-hidden />
            </button>
          </div>
          <Link href={`/work/${r.project.slug}`} className={s.cardName}>{r.media.title}</Link>
          <span className={s.cardMeta}>{r.project.title}</span>
        </li>
      ))}
    </ul>
  );
}
