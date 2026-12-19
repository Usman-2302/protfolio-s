"use client";

// LAB ONLY. Service page, direction B: "The timeline".
// Built like an edit: a programme monitor up top (one of her reels for this service playing muted, its playhead
// running under it; tap for sound), then the page laid out as chapters on a timeline. On desktop the chapter list
// stays at the left with a playhead that follows the scroll; on the phone it becomes a bar under the navbar. Each
// chapter: who it's for (the real cases), what's included, the work (one wall at real ratios), tools, price, FAQ.
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { ServiceSlug } from "@/content/types";
import { Media, playOnly } from "../../work/shared/media";
import { preview } from "../../work/shared/data";
import { bySlug, closeTitle, casesFor, examples, nextOf } from "../shared/data";
import { Close, Faq, Price, Tools, Words, parts, useReveal } from "../shared/parts";
import s from "./b.module.css";

const chapters = [
  { id: "for", label: "Who it's for" },
  { id: "inc", label: "What's included" },
  { id: "work", label: "The work" },
  { id: "tools", label: "Tools" },
  { id: "price", label: "Price" },
  { id: "faq", label: "Questions" },
] as const;

function Chapter({ id, n, title, children }: { id: string; n: number; title: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  return (
    <section ref={ref} id={id} className={s.chapter} aria-labelledby={`${id}-h`} data-chapter>
      <p className={s.chN}>{String(n).padStart(2, "0")}</p>
      <h2 id={`${id}-h`} className={s.chH}><Words text={title} /></h2>
      {children}
    </section>
  );
}

/** The programme monitor: one reel, muted, with a playhead that runs with the clip. Tap or click toggles sound. */
function Monitor({ slug }: { slug: ServiceSlug }) {
  const pick = examples(slug, 12).find((x) => x.media.kind === "video");
  const v = useRef<HTMLVideoElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [sound, setSound] = useState(false);

  useEffect(() => {
    const el = v.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const tick = () => { if (bar.current && el.duration) bar.current.style.transform = `scaleX(${el.currentTime / el.duration})`; raf = requestAnimationFrame(tick); };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !still) { playOnly(el).catch(() => {}); raf = requestAnimationFrame(tick); }
      else { el.pause(); cancelAnimationFrame(raf); }
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  if (!pick || pick.media.kind !== "video") return null;
  const m = pick.media;
  const toggle = () => {
    const el = v.current;
    if (!el) return;
    if (sound) { el.muted = true; setSound(false); return; }
    if (!el.dataset.full) { const t = el.currentTime; el.src = m.src; el.dataset.full = "1"; el.currentTime = t; }
    el.muted = false;
    playOnly(el).then(() => setSound(true), () => {});
  };
  return (
    <figure className={s.monitor2}>
      <div className={s.mFrame}>
        <video ref={v} src={preview(m.src)} poster={m.poster} muted loop playsInline preload="none" aria-label={m.title} onPause={() => setSound(false)} />
        <button type="button" className={s.mSound} onClick={toggle} aria-pressed={sound} aria-label={sound ? `Mute ${m.title}` : `Play ${m.title} with sound`}>
          <span className={s.mIcon} data-on={sound || undefined} aria-hidden />
          <span>{sound ? "Sound on" : "Sound off"}</span>
        </button>
      </div>
      <figcaption className={s.mCap}>
        <span className={s.mTrack}><span ref={bar} className={s.mHead} /></span>
        <span className={s.mT}>{m.title}</span>
        <Link href={`/work/${pick.project.slug}`} className={s.mCase}>{pick.project.title}</Link>
      </figcaption>
    </figure>
  );
}

export function ServiceB({ slug }: { slug: ServiceSlug }) {
  const svc = bySlug(slug)!;
  const head = useRef<HTMLElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const [p, setP] = useState(0);
  useReveal(head);
  const mon = examples(slug, 12).find((x) => x.media.kind === "video");
  const ex = examples(slug, 12, new Set(mon ? [mon.key] : []));
  const cases = casesFor(slug);
  const next = nextOf(slug);

  // the timeline's playhead: page progress through the chapters, and which chapter is under the reading line
  useEffect(() => {
    let raf = 0;
    const frame = () => {
      raf = 0;
      const el = body.current;
      if (!el) return;
      const r = el.getBoundingClientRect(), line = innerHeight * 0.35;
      setP(Math.min(1, Math.max(0, (line - r.top) / r.height)));
      const secs = [...el.querySelectorAll<HTMLElement>("[data-chapter]")];
      let k = 0;
      secs.forEach((sec, i) => { if (sec.getBoundingClientRect().top < line) k = i; });
      setAt(k);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(frame); };
    frame();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => { removeEventListener("scroll", on); removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);

  // phone: keep the current chapter visible in the sideways chapter bar
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const l = list.current;
    const a = l?.children[at] as HTMLElement | undefined;
    if (l && a && l.scrollWidth > l.clientWidth) l.scrollTo({ left: a.offsetLeft - 20, behavior: "smooth" });
  }, [at]);

  return (
    <>
      <header ref={head} className={s.sHead}>
        <div className={`${parts.wrap} ${s.sHeadIn}`}>
          <div className={s.sText}>
            <Link href="/lab/services?v=b" className={`${s.crumb} ${parts.rise}`} style={{ "--r": 0 } as CSSProperties}>Services</Link>
            <h1 className={s.sTitle}><Words text={svc.name} /></h1>
            <p className={`${s.sLead} ${parts.rise}`} style={{ "--r": 3 } as CSSProperties}>{svc.promise}</p>
            {svc.speciality && <p className={`${s.sSpec} ${parts.rise}`} style={{ "--r": 4 } as CSSProperties}>One of my three specialities</p>}
          </div>
          <div className={`${s.sMon} ${parts.rise}`} style={{ "--r": 2 } as CSSProperties}>
            <Monitor slug={slug} />
          </div>
        </div>
      </header>

      <div className={`${parts.wrap} ${s.tl}`}>
        <nav className={s.index} aria-label="On this page" style={{ "--p": p } as CSSProperties}>
          <span className={s.rail} aria-hidden><span className={s.railFill} /></span>
          <ol ref={list} className={s.idxList}>
            {chapters.map((c, i) => (
              <li key={c.id}>
                <a href={`#${c.id}`} className={s.idxLink} aria-current={at === i ? "location" : undefined}>
                  <span className={s.idxN}>{String(i + 1).padStart(2, "0")}</span>
                  {c.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div ref={body} className={s.chapters}>
          <Chapter id="for" n={1} title="Who it's for">
            <p className={`${s.chLead} ${parts.rise}`}>Done so far for these businesses. Each one opens its case.</p>
            <ul className={s.cases}>
              {cases.map((c, i) => {
                const m = c.media[0];
                const img = m.kind === "video" ? m.poster : m.kind === "carousel" ? m.slides[0] : m.src;
                return (
                  <li key={c.slug} className={parts.rise} style={{ "--r": i } as CSSProperties}>
                    <Link href={`/work/${c.slug}`} className={s.case}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={img} alt="" loading="lazy" className={s.caseImg} />
                      <span className={s.caseT}>{c.client}</span>
                      <span className={s.caseM}>{c.title}, {c.media.length} pieces</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Chapter>

          <Chapter id="inc" n={2} title="What's included">
            <ul className={s.inc}>
              {svc.includes.map((x, i) => (
                <li key={x} className={`${s.incRow} ${parts.rise}`} style={{ "--r": i } as CSSProperties}>
                  <span className={s.incMark} aria-hidden />
                  {x}
                </li>
              ))}
            </ul>
          </Chapter>

          <Chapter id="work" n={3} title="The work">
            <WorkWall items={ex} />
          </Chapter>

          <Chapter id="tools" n={4} title="Tools">
            <Tools slug={slug} className={parts.rise} />
          </Chapter>

          <Chapter id="price" n={5} title="Price">
            <div className={`${s.pricePanel} ${parts.rise}`}>
              <Price slug={slug} onInk />
            </div>
          </Chapter>

          <Chapter id="faq" n={6} title="Questions">
            <Faq slug={slug} className={parts.rise} />
          </Chapter>
        </div>
      </div>

      <nav className={s.next} aria-label="Next service">
        <div className={parts.wrap}>
          <Link href={`/lab/services/${next.slug}?v=b`} className={s.nextLink}>
            <span className={s.nextK}>Next channel</span>
            <span className={s.nextN}>{next.name}</span>
          </Link>
        </div>
      </nav>
      <Close title={closeTitle[slug]} lead="Tell me about your page and what a good month looks like. WhatsApp is the quickest way to reach me." />
    </>
  );
}

function WorkWall({ items }: { items: ReturnType<typeof examples> }) {
  const [hot, setHot] = useState<string | null>(null);
  return (
    <ul className={s.wall}>
      {items.map((p) => (
        <li
          key={p.key}
          className={s.tile}
          data-split={hot === p.key || undefined}
          onPointerEnter={(e) => e.pointerType === "mouse" && setHot(p.key)}
          onPointerLeave={() => setHot(null)}
        >
          <Media media={p.media} hover={hot === p.key} sizes="(max-width: 767px) 45vw, 240px" />
          <p className={s.tileCap}>
            <span>{p.media.title}</span>
            <Link href={`/work/${p.project.slug}`} className={s.tileCase}>{p.project.title}</Link>
          </p>
        </li>
      ))}
    </ul>
  );
}
