"use client";

// LAB ONLY. Home section 6, Pricing preview, version A: "One sheet" (owner picked A, 2026-12-19: "need alot of work
// yet ... make it better"; refinement pass).
// The three packages as columns on one white sheet (linear.app / framer.com pricing: plans as columns on one
// surface read calmest). Every column has the same rows, so a glance across compares them: who it is for, the
// price, the month's posts and reels as figures, what else is included, then one way on. The recommended package
// stands up out of the sheet, wears an ink tab, and carries the main button (the one red); the others ask on WhatsApp.
// Phone: a swipe row that opens on the recommended package, with an index of all three prices kept above it,
// so the packages stay comparable without scrolling back (DESIGN-BAR conviction 6).
// Data: content/mock.ts `packages` + `pricingNote`, MOCK (mock: true on every entry, shown as data-mock).
import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { PrimaryCta, WhatsAppCta } from "@/components/lab/hero/cta";
import { useTapStates } from "@/components/lab/nav/use-nav";
import { Words, rise, riseStyle, useReveal } from "./reveal";
import { Tick, askHref, packages, pricingNote, split } from "./shared";
import f from "./section.module.css";
import s from "./a.module.css";

const featuredIndex = Math.max(0, packages.findIndex((p) => "featured" in p && p.featured));

export function PricingA() {
  const root = useReveal<HTMLElement>();
  useTapStates(root, s.tapped);
  const row = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(featuredIndex);

  const centre = (i: number, smooth: boolean) => {
    const el = row.current;
    const card = el?.querySelector<HTMLElement>(`[data-i="${i}"]`);
    if (!el || !card || el.scrollWidth <= el.clientWidth) return;
    el.scrollTo({ left: card.offsetLeft - (el.clientWidth - card.clientWidth) / 2, behavior: smooth ? "smooth" : "auto" });
  };

  // phone: open on the recommended package; then follow which card sits in the row's centre
  useEffect(() => {
    const el = row.current;
    if (!el) return;
    centre(featuredIndex, false);
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setCurrent(Number((e.target as HTMLElement).dataset.i))),
      { root: el, threshold: 0.6 },
    );
    el.querySelectorAll("[data-i]").forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  const show = (i: number) => centre(i, !window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  return (
    <section ref={root} className={`${f.sec} ${s.sec}`} aria-labelledby="pa-h" data-mock>
      <div className={f.wrap}>
        <header className={f.head}>
          <Words text="Packages, priced before we talk." className={f.h2} id="pa-h" />
          <p className={`${f.lead} ${rise}`} style={riseStyle(1)}>
            Each package is one month of work. Compare what is included, then message me about the one that fits.
          </p>
        </header>

        {/* phone only: every price in view, and a way to jump to each card */}
        <div className={`${s.index} ${rise}`} style={riseStyle(2)} role="group" aria-label="Jump to a package">
          {packages.map((p, i) => (
            <button key={p.name} type="button" data-tap className={s.pick} aria-pressed={current === i} onClick={() => show(i)}>
              <span className={s.pickName}>{p.name}</span>
              <span className={s.pickPrice}>{p.price}</span>
            </button>
          ))}
        </div>

        <div ref={row} className={`${s.sheet} ${rise}`} style={riseStyle(2)} role="list">
          {packages.map((p, i) => {
            const featured = i === featuredIndex && "featured" in p && p.featured;
            const { counts, rest } = split(p);
            return (
              <article key={p.name} role="listitem" data-i={i} className={s.col} data-featured={featured || undefined} aria-labelledby={`pa-${i}`}>
                {featured ? <span className={s.tab}>Recommended</span> : <span className={s.tabGap} aria-hidden />}
                <h3 id={`pa-${i}`} className={s.name}>{p.name}</h3>
                <p className={s.for}>{p.for}</p>
                <p className={s.price}>
                  <span className={s.amount}>{p.price}</span>
                  <span className={s.period}>{p.period}</span>
                </p>
                <dl className={s.counts}>
                  {(["posts", "reels"] as const).map((k) =>
                    counts[k] === null ? null : (
                      <div key={k} className={s.figure}>
                        <dt className={s.unit}>{k} a month</dt>
                        <dd className={s.num}>{counts[k]}</dd>
                      </div>
                    ),
                  )}
                </dl>
                <ul className={s.list} aria-label={`Also in ${p.name}`}>
                  {rest.map((line, j) => (
                    <li key={line} style={{ "--j": j } as CSSProperties}>
                      <Tick className={s.tick} />
                      {line}
                    </li>
                  ))}
                </ul>
                <div className={s.cta}>
                  {featured ? (
                    <PrimaryCta href={`/contact?package=${encodeURIComponent(p.name)}`}>{`Start with ${p.name}`}</PrimaryCta>
                  ) : (
                    <WhatsAppCta href={askHref(p.name)}>{`Ask about ${p.name}`}</WhatsAppCta>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <div className={`${s.foot} ${rise}`} style={riseStyle(3)}>
          <p className={s.note}>
            <svg className={s.noteGlyph} viewBox="0 0 16 16" aria-hidden>
              {/* a slot from the mark, standing in for "note" */}
              <path d="M9.6 2h3.2L6.05 14H2.85z" />
            </svg>
            {pricingNote}
          </p>
          <Link className={f.link} href="/pricing">See full pricing and add-ons</Link>
        </div>
      </div>
    </section>
  );
}
