"use client";

// LAB ONLY. Pricing page, direction A "The table", picked by the owner 2026-12-19 ("A is better but it has a lot
// of issues ... hero and pricing tables need improvements and later sections also"). Fix pass + major round.
// 1. The opening is the prices: the title beside three package cards on the table's own columns. Each card shows
//    what a month of it makes as a contact sheet of her real pieces at that volume (4 reels, 8 posts...), its
//    price counting up once, and one way to start. The table continues the same columns below.
// 2. The comparison (kit): grouped rows, coverage per group, ticks and dashes centred, a "what this means" line
//    under hard rows, row hover, the column you point at lights its card; a solid compact bar follows the navbar
//    while the rows scroll (phone too).
// 3. In every package (a ruled panel of four drawn glyphs), one-off extras (two columns of real-piece rows, each
//    row one WhatsApp tap), then the questions (one centred column). The footer's end card closes the page.
// Packages, table values and extras are MOCK (content/mock.ts, content/pricing.ts, each `mock: true`).
import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { addOns } from "@/content/pricing";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { PrimaryCta, WhatsAppCta } from "@/components/lab/hero/cta";
import { useTapStates } from "@/components/lab/nav/use-nav";
import { Count, reduced } from "@/components/lab/home/services/kit";
import { split } from "@/components/lab/home/pricing/shared";
import { Words, rise, step, useEntrance } from "@/components/lab/pages/case/shared";
import { CompareTable, EveryPackage, Faq, askHref, featured, packages, pricingNote, short, startHref, whyFeatured } from "../shared/kit";
import { WhatsAppGlyph } from "@/components/lab/hero/whatsapp-glyph";
import s from "./pricing-a.module.css";

const wa = (text: string) => `${site.whatsapp.href.split("?")[0]}?text=${encodeURIComponent(text)}`;

// her real pieces, for the month contact sheets: reel posters and finished designs
const reelPool = projects.flatMap((p) => p.media.flatMap((m) => (m.kind === "video" && m.format === "9:16" ? [m.poster ?? m.src.replace(/\.mp4$/, ".jpg")] : [])));
const postPool = projects.flatMap((p) => p.media.flatMap((m) => (m.kind === "image" ? [m.src] : m.kind === "carousel" ? [m.slides[0]] : [])));
const pick = (pool: string[], n: number, from: number) => Array.from({ length: n }, (_, i) => pool[(from + i) % pool.length]);

function Month({ name, reels, posts, i }: { name: string; reels: number; posts: number; i: number }) {
  return (
    <div className={s.month} aria-label={`A month of ${name}: ${reels} reels and ${posts} posts`} role="img">
      <div className={s.monthRow}>
        <span className={s.monthN}>{reels} reels</span>
        <span className={s.tiles}>
          {pick(reelPool, reels, i * 3).map((src, k) => (
            <Image key={k} src={src} alt="" width={36} height={64} sizes="36px" className={s.reel} style={{ "--n": k } as CSSProperties} />
          ))}
        </span>
      </div>
      <div className={s.monthRow}>
        <span className={s.monthN}>{posts} posts</span>
        <span className={s.tiles}>
          {pick(postPool, posts, i * 5).map((src, k) => (
            <Image key={k} src={src} alt="" width={48} height={48} sizes="48px" className={s.post} style={{ "--n": reels + k } as CSSProperties} />
          ))}
        </span>
      </div>
    </div>
  );
}

export function PricingA() {
  const root = useRef<HTMLElement>(null);
  const plans = useRef<HTMLOListElement>(null);
  const table = useRef<HTMLDivElement>(null);
  // prices: the server HTML holds the final figures; script drops them to 0 under the entrance, then rolls them once
  const [phase, setPhase] = useState<"final" | "zero" | "go">("final");
  // before the first paint after hydration, so the final figures never flash before they roll
  useLayoutEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- arm the count once, before the cards are shown
    if (!reduced()) setPhase("zero");
  }, []);
  useEntrance(root, (id) => id === "pa-plans" && requestAnimationFrame(() => requestAnimationFrame(() => setPhase((p) => (p === "zero" ? "go" : p)))));
  useTapStates(root, s.tapped);

  // the column the pointer is in lights its card and its column in the bar
  const [col, setCol] = useState<number | null>(null);

  // the compact bar: shown while the cards are scrolled away and the rows are still on screen
  const [bar, setBar] = useState(false);
  useEffect(() => {
    const h = plans.current;
    const t = table.current;
    if (!h || !t) return;
    let headsOut = false;
    let tableIn = false;
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (e.target === h) headsOut = !e.isIntersecting && e.boundingClientRect.top < 0;
        else tableIn = e.isIntersecting;
      });
      setBar(headsOut && tableIn);
    }, { rootMargin: "-140px 0px -35% 0px" });
    io.observe(h);
    io.observe(t);
    return () => io.disconnect();
  }, []);

  return (
    <article ref={root} className={s.page} style={{ "--feat": featured } as CSSProperties}>
      {/* 1. the opening: title + the three prices, on the table's columns */}
      <section className={s.top} aria-labelledby="pa-h1">
        <header className={s.intro} data-rv>
          <Words as="h1" id="pa-h1" text="What a month costs" className={s.h1} />
          <p className={`${s.lead} ${rise}`} style={step(1)}>
            Three monthly packages, each shown with the work a month of it makes. Every line is compared below; single pieces are priced one by one.
          </p>
          <p className={`${s.note} ${rise}`} style={step(2)}>{pricingNote}</p>
        </header>
        <ol id="pa-plans" ref={plans} className={s.plans} data-rv aria-label="Packages">
          {packages.map((p, i) => {
            const { counts, rest: all } = split(p);
            // list only what this package adds over the one before it (it includes that one)
            const before = i > 0 ? split(packages[i - 1]).rest : [];
            const rest = all.filter((x) => !before.includes(x));
            const feat = i === featured;
            return (
              <li key={p.name} className={`${s.plan} ${rise}`} style={step(i + 2)} data-feat={feat || undefined} data-hot={col === i || undefined} data-mock={p.mock || undefined}>
                <p className={s.flag}>{feat ? whyFeatured : ""}</p>
                <h2 className={s.name}>{p.name}</h2>
                <p className={s.for}>{p.for}</p>
                <p className={s.price}>
                  <Count value={p.price} phase={phase} dur="var(--dur-move)" className={s.amount} />
                  <span className={s.period}>per month</span>
                </p>
                <Month name={p.name} reels={counts.reels ?? 0} posts={counts.posts ?? 0} i={i} />
                <ul className={s.rest}>
                  {/* each package includes the one before it (the table shows the same lines ticked) */}
                  {i > 0 && <li className={s.plus}>{`Everything in ${short(packages[i - 1].name)}, plus`}</li>}
                  {rest.map((x) => <li key={x}>{x}</li>)}
                </ul>
                <div className={s.cta}>
                  {feat
                    ? <PrimaryCta href={startHref(p.name)}>{`Start with ${short(p.name)}`}</PrimaryCta>
                    : <WhatsAppCta href={askHref(p.name)}>{`Ask about ${short(p.name)}`}</WhatsAppCta>}
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {/* 2. the comparison */}
      <section className={s.compare} aria-labelledby="pa-compare-h">
        <div className={s.compareHead}>
          <h2 id="pa-compare-h" className={s.h2}>Every line, side by side</h2>
        </div>
        <div ref={table}>
          <CompareTable id="pa-compare-h" onCol={setCol} col={col} />
        </div>
        <div className={s.bar} data-on={bar || undefined} aria-hidden>
          <span className={s.barLead}>Per month</span>
          {packages.map((p, i) => (
            <span key={p.name} className={s.barCol} data-feat={i === featured || undefined} data-hot={col === i || undefined}>
              <span className={s.barName}>{short(p.name)}<span className={s.barLong}>{p.name.slice(short(p.name).length)}</span></span>
              <span className={s.barPrice}>{p.price}</span>
            </span>
          ))}
        </div>
      </section>

      {/* 3. what every package includes */}
      <EveryPackage id="pa-every-h" />

      {/* 4. one-off extras: each row is one WhatsApp tap, beside a real piece of that kind */}
      <section className={s.addons} data-rv aria-labelledby="pa-addons-h">
        <div className={s.addonsHead}>
          <Words text="Single pieces and extras" id="pa-addons-h" className={s.h2} />
          <p className={`${s.addonsLead} ${rise}`} style={step(1)}>Order one piece, or add it to any package. Tap a row to ask on WhatsApp.</p>
        </div>
        <ul className={s.addonList}>
          {addOns.map((x, i) => (
            <li key={x.name} className={rise} style={step(i + 2)} data-mock={x.mock || undefined}>
              <a className={s.addon} href={wa(`Hi Samra, I'd like to ask about: ${x.name} (${x.price} ${x.unit}).`)} target="_blank" rel="noopener" data-tap
                aria-label={`${x.name}, ${x.price} ${x.unit}. Ask on WhatsApp`}>
                <span className={s.thumb} style={{ aspectRatio: x.example.ratio }}>
                  <Image src={x.example.src} alt="" fill sizes="64px" className={s.thumbImg} />
                </span>
                <span className={s.addonText}>
                  <span className={s.addonName}>{x.name}</span>
                  <span className={s.addonLine}>{x.line}</span>
                  <span className={s.addonFrom}>Like {x.example.title}</span>
                </span>
                <span className={s.addonPrice}>{x.price}<span className={s.addonUnit}>{x.unit}</span></span>
                <span className={s.addonGo} aria-hidden><WhatsAppGlyph className={s.addonGlyph} /></span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* 5. questions; the footer's end card closes the page */}
      <Faq id="pa-faq-h" />
    </article>
  );
}
