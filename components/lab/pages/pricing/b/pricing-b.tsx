"use client";

// LAB ONLY. Pricing page, direction B: "Your month". A business owner buys a month of work, so the page shows
// the month: pick a package (Growth preselected, said why) and a four-week calendar fills with what it brings:
// posts, reels, the weeks the ads run and are adjusted, the report, the calls. Beside it the price, and the
// one-off extras you can add to your first month, with an honest running estimate and the next step.
// Below: the full comparison, all three side by side (phone too), what every package includes, the FAQ.
// The calendar's fill is the page's one big move (glyphs arrive day by day, 12ms apart, state 330).
// Packages, values and add-ons are MOCK (flagged in content/mock.ts and content/pricing.ts).
import { useMemo, useRef, useState, type CSSProperties } from "react";
import { addOns, compare } from "@/content/pricing";
import { PrimaryCta, WhatsAppCta } from "@/components/lab/hero/cta";
import { useTapStates } from "@/components/lab/nav/use-nav";
import { split } from "@/components/lab/home/pricing/shared";
import { Words, rise, step, useEntrance } from "@/components/lab/pages/case/shared";
import { Close, CompareTable, EveryPackage, Faq, askHref, featured, money, packages, pricingNote, short, startHref, whyFeatured } from "../shared/kit";
import s from "./pricing-b.module.css";

const row = (label: string) => compare.flatMap((g) => g.rows).find((r) => r.label === label)!;
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
type Day = { n: number; pieces: ("post" | "reel")[]; report?: boolean; call?: boolean };

/** An example month: the package's posts and reels spread evenly over four weeks (posting days are planned with you). */
function month(i: number): { weeks: Day[][]; ads: boolean; calls: boolean } {
  const { counts } = split(packages[i]);
  const posts = counts.posts ?? 0;
  const reels = counts.reels ?? 0;
  const total = posts + reels;
  // interleave reels among posts as evenly as possible
  const seq: ("post" | "reel")[] = [];
  let r = 0;
  for (let k = 0; k < total; k++) {
    const wantReels = Math.round(((k + 1) * reels) / total);
    if (r < wantReels) { seq.push("reel"); r++; } else seq.push("post");
  }
  const ds: Day[] = Array.from({ length: 28 }, (_, d) => ({ n: d + 1, pieces: [] }));
  seq.forEach((kind, k) => ds[Math.min(27, Math.floor(((k + 0.5) * 28) / total))].pieces.push(kind));
  const ads = row("Ads management").values[i] !== false;
  const calls = row("Calls with Samra").values[i] !== false;
  if (row("Monthly report").values[i] !== false) ds[27].report = true;
  if (calls) { ds[13].call = true; ds[27].call = true; }
  return { weeks: [0, 1, 2, 3].map((w) => ds.slice(w * 7, w * 7 + 7)), ads, calls };
}

export function PricingB() {
  const root = useRef<HTMLElement>(null);
  const [pick, setPick] = useState(featured);
  const [extra, setExtra] = useState<Record<string, number>>({});
  useEntrance(root);
  useTapStates(root, s.tapped);

  const p = packages[pick];
  const m = useMemo(() => month(pick), [pick]);
  const { counts, rest } = split(p);
  const extras = addOns.filter((a) => extra[a.name]);
  const total = money(p.price) + extras.reduce((t, a) => t + money(a.price) * extra[a.name], 0);
  const fmt = (n: number) => `$${n.toLocaleString("en-US")}`;
  const query = extras.length ? `&extras=${encodeURIComponent(extras.map((a) => `${a.name} x${extra[a.name]}`).join(", "))}` : "";
  const bump = (name: string, d: number) => setExtra((e) => ({ ...e, [name]: Math.max(0, Math.min(9, (e[name] ?? 0) + d)) }));

  return (
    <article ref={root} className={s.page}>
      <header className={s.top} data-rv>
        <Words as="h1" text="Pricing" className={s.h1} />
        <p className={`${s.lead} ${rise}`} style={step(1)}>Pick a package and see the month it buys. Every price is per month; one-off pieces can be added.</p>
        <div className={`${s.picker} ${rise}`} style={step(2)} role="group" aria-label="Package">
          {packages.map((x, i) => (
            <button key={x.name} type="button" className={s.opt} aria-pressed={pick === i} onClick={() => setPick(i)} data-tap data-mock={x.mock || undefined}>
              <span className={s.optName}>{x.name}</span>
              <span className={s.optPrice}>{x.price}<span className={s.optPer}> a month</span></span>
              {i === featured && <span className={s.optFlag}>Recommended</span>}
            </button>
          ))}
        </div>
        {pick === featured && <p className={`${s.why} ${rise}`} style={step(3)}>{whyFeatured}</p>}
      </header>

      <section className={s.stage} data-rv aria-labelledby="pb-month-h">
        <div className={s.cal}>
          <div className={s.calHead}>
            <h2 id="pb-month-h" className={s.calTitle}>A month of {p.name}</h2>
            <p className={s.calNote}>An example. Posting days are planned with you.</p>
          </div>
          <div className={s.grid} role="table" aria-label={`Example month: ${counts.posts ?? 0} posts and ${counts.reels ?? 0} reels${m.ads ? ", ads running every week" : ""}`}>
            <div className={s.dow} role="row">
              {days.map((d) => <span key={d} role="columnheader">{d}</span>)}
            </div>
            {m.weeks.map((w, wi) => (
              <div key={`${pick}-${wi}`} className={s.week} role="row" data-ads={m.ads || undefined}>
                {w.map((d) => (
                  <div key={d.n} className={s.day} role="cell" style={{ "--d": d.n } as CSSProperties} data-full={d.pieces.length > 0 || undefined}>
                    <span className={s.dn}>{d.n}</span>
                    <span className={s.glyphs} aria-hidden>
                      {d.pieces.map((k, j) => <span key={j} className={k === "reel" ? s.reel : s.post} />)}
                    </span>
                    {(d.report || d.call) && (
                      <span className={s.tags} aria-hidden>
                        {d.call && <span className={s.tag}>Call</span>}
                        {d.report && <span className={s.tag}>Report</span>}
                      </span>
                    )}
                  </div>
                ))}
                {m.ads && <span className={s.adBand} aria-hidden><span>Ads live</span><span className={s.adTick}>Adjusted</span></span>}
              </div>
            ))}
          </div>
          <ul className={s.legend} aria-label="Key">
            <li><span className={s.post} aria-hidden /> Post <b>{counts.posts ?? 0}</b></li>
            <li><span className={s.reel} aria-hidden /> Reel <b>{counts.reels ?? 0}</b></li>
            <li data-off={!m.ads || undefined}><span className={s.adKey} aria-hidden /> Meta ads, adjusted weekly{m.ads ? "" : ": not in this package"}</li>
            <li data-off={!m.calls || undefined}><span className={s.tagKey} aria-hidden>Call</span> Calls{m.calls ? ", every two weeks" : ": not in this package"}</li>
          </ul>
        </div>

        <aside className={s.side} aria-label={`${p.name} summary`}>
          <div className={s.sum} key={p.name}>
            <p className={s.sumFor}>{p.for}</p>
            <p className={s.sumPrice}><span className={s.big}>{p.price}</span> <span className={s.per}>{p.period}</span></p>
            <ul className={s.inc}>
              {rest.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </div>
          <div className={s.extras}>
            <p className={s.extrasTitle}>Add to your first month</p>
            <ul className={s.extraList}>
              {addOns.slice(0, 4).map((a) => (
                <li key={a.name} className={s.extra} data-mock={a.mock || undefined}>
                  <span className={s.extraText}>
                    <span className={s.extraName}>{a.name}</span>
                    <span className={s.extraPrice}>{a.price} {a.unit}</span>
                  </span>
                  <span className={s.stepper}>
                    <button type="button" className={s.stepBtn} onClick={() => bump(a.name, -1)} disabled={!extra[a.name]} aria-label={`One fewer: ${a.name}`} data-tap>
                      <svg viewBox="0 0 12 12" aria-hidden><path d="M2 6h8" /></svg>
                    </button>
                    <span className={s.qty} aria-label={`${a.name}: ${extra[a.name] ?? 0}`}>{extra[a.name] ?? 0}</span>
                    <button type="button" className={s.stepBtn} onClick={() => bump(a.name, 1)} disabled={(extra[a.name] ?? 0) >= 9} aria-label={`Add one: ${a.name}`} data-tap>
                      <svg viewBox="0 0 12 12" aria-hidden><path d="M2 6h8M6 2v8" /></svg>
                    </button>
                  </span>
                </li>
              ))}
            </ul>
            <p className={s.total} aria-live="polite">
              <span>First month, estimated</span>
              <b>{fmt(total)}</b>
            </p>
            <p className={s.fine}>{pricingNote} Extras are one-off; the package repeats monthly.</p>
          </div>
          <div className={s.ctas}>
            <PrimaryCta href={startHref(p.name, query)}>{`Start with ${short(p.name)}`}</PrimaryCta>
            <WhatsAppCta href={askHref(p.name)}>{`Ask about ${short(p.name)}`}</WhatsAppCta>
          </div>
        </aside>
      </section>

      <section className={s.compare} data-rv aria-labelledby="pb-compare-h">
        <Words text="All three, line by line" id="pb-compare-h" className={s.h2} />
        <div className={rise} style={step(1)}>
          <CompareTable id="pb-compare-h" caption="What each package includes, side by side" />
        </div>
      </section>

      <EveryPackage id="pb-every-h" />
      <Faq id="pb-faq-h" />
      <Close id="pb-close-h" />
    </article>
  );
}
