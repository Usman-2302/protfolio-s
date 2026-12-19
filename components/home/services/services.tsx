"use client";

// Home section 3, Services, version A: "Index" (owner picked A, 2026-12-19: "need more improvement and
// betterment"; refinement pass).
// An editorial list of the five services (Collins' hovered-row list, Locomotive's type lists): each row names the
// service, says what it gets a business, and opens the service page. Desktop: the row you point at fills white
// (a straight wipe), the mark's red slot slides in (the section's one red), "See the service" turns ink and
// underlines, and the large 9:16 frame beside the list lifts and crossfades to her real piece for that service,
// playing it muted with the red playhead along its foot while a row is pointed at; its button plays it with sound.
// Owner, 2026-12-19: no diagonal line over video on hover.
// Phone: each row carries its own piece beside it; a tap on the piece plays it with sound, a tap on the words opens
// the service. The row nearest the middle of the screen is lit, as hover is on desktop.
// Video cost (owner's worry): every video is preload="none" with a poster and loads only when asked to play;
// muted loops use the 4s preview clip, the full file loads only to play with sound; every play goes through
// kit's playOnly, so one video plays at a time across the page; it stops off screen.
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { services } from "@/content/services";
import type { Media, ServiceSlug } from "@/content/types";
import { useTapStates } from "@/components/nav/use-nav";
import { ReelFrame, SOUND, preview } from "@/components/home/quotes/reel-frame";
import { examples, caption } from "./examples";
import { Words, kit, playOnly, reduced, still, useReveal } from "./kit";
import s from "./services.module.css";

// What each service gets a business, as an outcome (working copy for the content round).
const outcome: Record<ServiceSlug, string> = {
  "digital-marketing": "More inquiries from Facebook and Instagram",
  "video-editing": "Reels people watch to the end",
  "content-writing": "Words that get replies",
  "social-media": "A page that stays active all month",
  "graphic-design": "Posts and offers that look on-brand",
};

const query = "(min-width: 960px) and (hover: hover) and (pointer: fine)";
const wide = (cb: () => void) => {
  const m = window.matchMedia(query);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};
const isWide = () => window.matchMedia(query).matches;

/** Point a video at its 4s silent preview, or at the full file to play with sound (loads only then). */
function load(el: HTMLVideoElement, media: Media, full: boolean) {
  if (media.kind !== "video") return;
  const want = new URL(full ? media.src : preview(media.src), window.location.href).href;
  if (el.src !== want) el.src = want;
}

/** The large frame's player: plays muted while its row is pointed at; the button plays it with sound. */
function StageReel({ media, active }: { media: Media; active: boolean }) {
  const v = useRef<HTMLVideoElement>(null);
  const [mode, setMode] = useState<"rest" | "muted" | "sound">("rest");
  const sound = useRef(false); // playing with sound: leaving the row does not stop it
  useEffect(() => {
    sound.current = mode === "sound";
  }, [mode]);

  useEffect(() => {
    const el = v.current;
    if (!el) return;
    if (active && !reduced()) {
      if (!el.paused) return;
      load(el, media, false);
      playOnly(el, true).then(() => setMode("muted"), () => {});
    } else if (!active && !sound.current) {
      el.pause();
      queueMicrotask(() => setMode("rest"));
    }
  }, [active, media]);

  useEffect(() => {
    const el = v.current;
    if (!el) return;
    const other = (e: Event) => {
      if ((e as CustomEvent).detail === el || el.paused) return;
      el.pause();
      setMode("rest");
    };
    const paused = () => el.paused && setMode("rest"); // another video took the page's one slot
    // the playhead follows the clip without re-rendering
    const tick = () => el.parentElement?.style.setProperty("--t", el.duration ? (el.currentTime / el.duration).toFixed(3) : "0");
    el.addEventListener("pause", paused);
    el.addEventListener("timeupdate", tick);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting && !el.paused) {
        el.pause();
        setMode("rest");
      }
    }, { threshold: 0.2 });
    io.observe(el);
    window.addEventListener(SOUND, other);
    return () => {
      el.removeEventListener("pause", paused);
      el.removeEventListener("timeupdate", tick);
      io.disconnect();
      window.removeEventListener(SOUND, other);
    };
  }, []);

  if (media.kind !== "video") {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className={s.design} src={still(media)} alt={media.title} loading="lazy" />;
  }
  const toggle = () => {
    const el = v.current;
    if (!el) return;
    if (mode === "sound") {
      el.muted = true;
      if (!active) el.pause();
      setMode(active ? "muted" : "rest");
      return;
    }
    sound.current = true;
    load(el, media, true);
    window.dispatchEvent(new CustomEvent(SOUND, { detail: el }));
    playOnly(el, false).then(() => setMode("sound"), () => setMode("rest"));
  };
  return (
    <>
      <video ref={v} className={s.video} src={preview(media.src)} poster={media.poster} muted loop playsInline preload="none" aria-label={media.title} />
      <span className={s.head} data-on={mode !== "rest" || undefined} aria-hidden />
      <button type="button" className={s.sound} data-mode={mode} onClick={toggle} aria-label={mode === "sound" ? `Mute ${media.title}` : `Play ${media.title} with sound`}>
        <svg viewBox="0 0 12 12" aria-hidden>
          {mode === "sound" ? <path d="M3 2h2v8H3zM7 2h2v8H7z" /> : <path d="M3 1.8 10 6l-7 4.2z" />}
        </svg>
        <span>{mode === "sound" ? "Pause sound" : "Play with sound"}</span>
      </button>
    </>
  );
}

export function HomeServices() {
  const root = useRef<HTMLElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const [on, setOn] = useState(0);
  const [live, setLive] = useState(false); // a row is pointed at or focused: only then does the frame play
  const desk = useSyncExternalStore(wide, isWide, () => false);
  useReveal(root);
  useTapStates(root, s.tapped);

  // phone: the row nearest the middle of the screen is lit (the touch form of the row hover; no video plays)
  useEffect(() => {
    const ol = list.current;
    if (!ol || desk) return;
    const rows = [...ol.querySelectorAll<HTMLElement>("[data-row]")];
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) setOn(rows.indexOf(e.target as HTMLElement)); }),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    rows.forEach((r) => io.observe(r));
    return () => io.disconnect();
  }, [desk]);

  const cur = services[on];
  const ex = examples[cur.slug][0];

  return (
    <section ref={root} className={`${kit.section} ${s.sec}`} aria-labelledby="svc-a-h">
      <div className={kit.wrap}>
        <header className={s.head}>
          <h2 id="svc-a-h" className={`${kit.h2} ${s.h2}`}><Words text="What I can do for your business" /></h2>
          <p className={`${kit.rise} ${s.lead}`} style={{ "--r": 2 } as CSSProperties}>
            Five services, each with its own page: what you get, the tools, more of the work and the price range.
          </p>
        </header>

        <div className={s.body}>
          <ol ref={list} className={s.list} onPointerLeave={() => setLive(false)}>
            {services.map((sv, i) => {
              const piece = examples[sv.slug][0].media;
              return (
                <li key={sv.slug} className={`${kit.rise} ${s.item}`} data-row data-on={on === i || undefined} style={{ "--r": i + 1 } as CSSProperties}>
                  <Link
                    href={`/services/${sv.slug}`}
                    className={s.row}
                    data-tap
                    onPointerEnter={() => {
                      if (!desk) return;
                      setOn(i);
                      setLive(true);
                    }}
                    onFocus={() => {
                      setOn(i);
                      setLive(true);
                    }}
                    onBlur={() => setLive(false)}
                  >
                    <span className={s.fill} aria-hidden />
                    <span className={s.num} aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                    <span className={s.slot} aria-hidden />
                    <span className={s.text}>
                      <span className={s.name}>{sv.name}</span>
                      <span className={s.outcome}>{outcome[sv.slug]}</span>
                      <span className={s.promise}>{sv.promise}</span>
                      <span className={s.tools}>{sv.tools.join(", ")}</span>
                    </span>
                    <span className={s.go} aria-hidden>
                      <span className={s.goA}>See the service</span>
                    </span>
                  </Link>
                  {/* phone: the piece rides beside its row; a tap plays a reel with sound */}
                  <div className={s.piece}>
                    {piece.kind === "video" ? (
                      <ReelFrame src={piece.src} poster={piece.poster ?? ""} title={piece.title} ratio="9 / 16" sizes="112px" compact className={s.pieceFrame} />
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img className={s.pieceImg} src={still(piece)} alt={piece.title} loading="lazy" />
                    )}
                  </div>
                </li>
              );
            })}
          </ol>

          <aside className={`${s.aside} ${kit.rise}`} style={{ "--r": 3 } as CSSProperties} aria-label={`From her work: ${cur.name}`}>
            <div className={s.stage}>
              {services.map((sv, i) => (
                <div key={sv.slug} className={s.cut} data-on={on === i || undefined} inert={on !== i}>
                  <StageReel media={examples[sv.slug][0].media} active={desk && live && on === i} />
                </div>
              ))}
            </div>
            <div key={cur.slug} className={s.info}>
              <p className={s.caption}>
                <span className={s.capTitle}>{ex.project.title}</span> {caption(ex, cur.slug)}
              </p>
              <ul className={s.inc} aria-label={`${cur.name} includes`}>
                {cur.includes.slice(0, 4).map((x) => <li key={x}>{x}</li>)}
              </ul>
              <div className={s.links}>
                <Link href={`/services/${cur.slug}`} className={kit.link}>See {cur.name.split(" &")[0].toLowerCase()}</Link>
                <Link href={`/work/${ex.project.slug}`} className={kit.link}>Open the case</Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
