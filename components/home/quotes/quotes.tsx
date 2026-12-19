"use client";

// Home section 7, Testimonials, version A: "Three voices" (owner picked A, 2026-12-19: "is better, but
// it need alot more work"; refinement pass).
// One lead voice set large, the other two beside it, smaller: a familiar editorial hierarchy (designjoy.co sets its
// quotes large in a serif and signs each one). We have no client logos or faces, and invent none: each quote is
// signed by the kind of business and set beside a real piece of Samra's work in that field. Reels play on hover
// (muted) and on a click or tap (with sound); a design opens its case. The opening mark is drawn from the S mark's
// two slots at the brand angle, in ink (red is kept for the reel that plays), set above the quote.
// Quotes: content/mock.ts `testimonials`, MOCK (mock: true on every entry, carried in ./shared and shown as data-mock).
import Link from "next/link";
import { Words, rise, riseStyle, useReveal } from "@/components/home/pricing/reveal";
import f from "@/components/home/pricing/section.module.css";
import { quotes, type Quote } from "./shared";
import { ReelFrame } from "./reel-frame";
import { WorkFrame } from "./work-frame";
import s from "./quotes.module.css";

/** The opening mark: two slots from the S mark, slanted at 29.36° (14 tall: 14 × tan 29.36° ≈ 7.9 across). */
function Open({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 22 14" aria-hidden>
      <path d="M7.9 0h5L5 14H0zM16.9 0h5L14 14H9z" />
    </svg>
  );
}

function Piece({ q, size }: { q: Quote; size: "lead" | "small" }) {
  if (!q.work) return null;
  const w = q.work;
  const sizes = size === "lead" ? "(max-width: 860px) 128px, 240px" : "96px";
  return w.video ? (
    <ReelFrame src={w.video} poster={w.poster} title={w.title} ratio={w.ratio} sizes={sizes} className={s.frame} compact={size === "small"} />
  ) : (
    <WorkFrame work={w} sizes={sizes} className={s.frame} />
  );
}

function Voice({ q, size, step }: { q: Quote; size: "lead" | "small"; step: number }) {
  return (
    <li className={`${s.card} ${rise}`} data-size={size} style={riseStyle(step)}>
      <figure className={s.fig}>
        <div className={s.text}>
          <Open className={s.open} />
          <blockquote className={s.quote}>
            <p>{q.quote}</p>
          </blockquote>
          <figcaption className={s.by}>
            <span className={s.name}>{q.name}</span>
            <span className={s.biz}>{q.business}</span>
          </figcaption>
          {q.work && (
            <p className={s.piece}>
              <span className={s.project}>{q.work.project}</span>
              <Link href={q.work.href} className={`${f.link} ${s.case}`}>
                Open the case
              </Link>
            </p>
          )}
        </div>
        <div className={s.media}>
          <Piece q={q} size={size} />
        </div>
      </figure>
    </li>
  );
}

export function HomeQuotes() {
  const root = useReveal<HTMLElement>();
  const [lead, ...others] = quotes;
  return (
    <section ref={root} className={f.sec} aria-labelledby="qa-h" data-mock>
      <div className={f.wrap}>
        <header className={f.head}>
          <Words text="What clients say." className={f.h2} id="qa-h" />
          <p className={`${f.lead} ${rise}`} style={riseStyle(1)}>
            Business owners on what changed for their page, beside the work I made for businesses like theirs.
          </p>
        </header>
        <ul className={s.grid}>
          <Voice q={lead} size="lead" step={2} />
          {others.map((q, i) => (
            <Voice key={q.business} q={q} size="small" step={3 + i} />
          ))}
        </ul>
      </div>
    </section>
  );
}
