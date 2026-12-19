"use client";

// LAB ONLY. Service page: "The spec", picked by the owner 2026-12-19.
// Read like an editorial spec sheet for one service: the name and the job with her work for it moving beside it,
// who it was made for (the real clients, each a way into the case), what's included as a ruled numbered list,
// the work itself in one dark chapter where reels play, the tools and the starting price side by side, the FAQ,
// then the next service and the call to action.
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { ServiceSlug } from "@/content/types";
import { HeadStrip } from "../../work/shared/head-strip";
import { Media } from "../../work/shared/media";
import { bySlug, closeTitle, casesFor, examples, nextOf } from "../shared/data";
import { Close, Faq, Price, Tools, Words, parts, useReveal } from "../shared/parts";
import s from "./a.module.css";

const ar: Record<string, number> = { "9:16": 9 / 16, "4:5": 4 / 5, "1:1": 1, "5:7": 5 / 7, "6:5": 6 / 5 };

/** Arrows for a sideways row, shown only when it overflows; disabled at either end. */
function useRow() {
  const track = useRef<HTMLUListElement>(null);
  const [over, setOver] = useState(false);
  const [edge, setEdge] = useState<"start" | "mid" | "end">("start");
  useEffect(() => {
    const t = track.current;
    if (!t) return;
    const ro = new ResizeObserver(() => setOver(t.scrollWidth > t.clientWidth + 2));
    ro.observe(t);
    return () => ro.disconnect();
  }, []);
  const onScroll = () => {
    const t = track.current;
    if (t) setEdge(t.scrollLeft < 8 ? "start" : t.scrollLeft + t.clientWidth > t.scrollWidth - 8 ? "end" : "mid");
  };
  const nudge = (dir: 1 | -1) => track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.8, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  return { track, over, edge, onScroll, nudge };
}

function Block({ id, title, children, className, tone }: { id: string; title: string; children: React.ReactNode; className?: string; tone?: "ink" }) {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  return (
    <section ref={ref} className={`${s.block} ${className ?? ""}`} data-tone={tone} aria-labelledby={id}>
      <div className={parts.wrap}>
        <h2 id={id} className={s.blockH}><Words text={title} /></h2>
        {children}
      </div>
    </section>
  );
}

export function ServiceA({ slug }: { slug: ServiceSlug }) {
  const svc = bySlug(slug)!;
  const head = useRef<HTMLElement>(null);
  useReveal(head);
  const all = examples(slug, 14);
  const lead = all.slice(0, 4); // the hero strip
  const ex = all.slice(4); // the work chapter: the rest, so nothing shows twice
  const cases = casesFor(slug);
  const next = nextOf(slug);
  const [hot, setHot] = useState<string | null>(null);
  const { track: exTrack, over: exOver, edge: exEdge, onScroll: exScroll, nudge: exNudge } = useRow();

  return (
    <>
      <header ref={head} className={s.sHead}>
        <div className={`${parts.wrap} ${s.sHeadIn}`}>
          <Link href="/lab/services" className={`${s.crumb} ${parts.rise}`} style={{ "--r": 0 } as CSSProperties}>Services</Link>
          <h1 className={s.sTitle}><Words text={svc.name} /></h1>
          <p className={`${s.sLead} ${parts.rise}`} style={{ "--r": 3 } as CSSProperties}>{svc.promise}</p>
          <div className={s.sStrip}>
            <HeadStrip items={lead} href={(p) => `/work/${p.project.slug}`} label={`Work for ${svc.name}`} />
          </div>
          <div className={`${s.made} ${parts.rise}`} style={{ "--r": 5 } as CSSProperties}>
            <p className={s.madeH}>Made for</p>
            <ul className={s.madeList}>
              {cases.map((p) => (
                <li key={p.slug}><Link href={`/work/${p.slug}`} className={s.madeLink}>{p.client}</Link></li>
              ))}
            </ul>
          </div>
        </div>
      </header>

      <Block id="inc" title="What's included">
        <ol className={s.inc}>
          {svc.includes.map((x, i) => (
            <li key={x} className={`${s.incRow} ${parts.rise}`} style={{ "--r": i } as CSSProperties}>
              <span className={s.incN}>{String(i + 1).padStart(2, "0")}</span>
              <span className={s.incTick} aria-hidden />
              <span className={s.incT}>{x}</span>
            </li>
          ))}
        </ol>
      </Block>

      <Block id="ex" title="The work" tone="ink" className={s.exBlock}>
        <div className={s.exTop}>
          <p className={`${s.exLead} ${parts.rise}`}>
            {all.length} pieces in all, from {cases.length} {cases.length === 1 ? "case" : "cases"}.
            <span className={s.fineOnly}> Point at a reel to preview it; its play button plays it with sound.</span>
            <span className={s.touchOnly}> Swipe for more; tap a reel&apos;s play button for sound.</span>
          </p>
          {exOver && (
            <div className={s.exArrows}>
              <button type="button" className={s.exArrow} onClick={() => exNudge(-1)} disabled={exEdge === "start"} aria-label="Earlier pieces">
                <span className={s.chev} data-dir="prev" aria-hidden />
              </button>
              <button type="button" className={s.exArrow} onClick={() => exNudge(1)} disabled={exEdge === "end"} aria-label="More pieces">
                <span className={s.chev} aria-hidden />
              </button>
            </div>
          )}
        </div>
        <ul ref={exTrack} className={s.ex} onScroll={exScroll}>
          {ex.map((p) => (
            <li
              key={p.key}
              className={s.exItem}
              style={{ "--ar": ar[p.media.format] } as CSSProperties}
              data-split={hot === p.key || undefined}
              onPointerEnter={(e) => e.pointerType === "mouse" && setHot(p.key)}
              onPointerLeave={() => setHot(null)}
            >
              <Media media={p.media} hover={hot === p.key} className={s.exMedia} sizes="(max-width: 767px) 62vw, 280px" />
              <p className={s.exCap}>
                <span className={s.exT}>{p.media.title}</span>
                <Link href={`/work/${p.project.slug}`} className={s.exCase}>{p.project.title}</Link>
              </p>
            </li>
          ))}
        </ul>
      </Block>

      <Block id="tp" title="Tools and price">
        <div className={s.tp}>
          <Tools slug={slug} className={`${s.tpTools} ${parts.rise}`} />
          <Price slug={slug} className={`${s.tpPrice} ${parts.rise}`} />
        </div>
      </Block>

      <Block id="faq" title="Questions" className={s.faqBlock}>
        <Faq slug={slug} className={`${s.faq} ${parts.rise}`} />
      </Block>

      <nav className={s.next} aria-label="Next service">
        <div className={parts.wrap}>
          <Link href={`/lab/services/${next.slug}`} className={s.nextLink}>
            <span className={s.nextK}>Next service</span>
            <span className={s.nextN}>{next.name}</span>
          </Link>
        </div>
      </nav>
      <Close title={closeTitle[slug]} lead="Tell me about your page and what a good month looks like. WhatsApp is the quickest way to reach me." />
    </>
  );
}
