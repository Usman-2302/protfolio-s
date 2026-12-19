"use client";

// LAB ONLY. Pricing page, direction A: "The table". The comparison is the page (Linear, Framer, Superside):
// the three package heads stand over a full, grouped comparison in the same columns, so every line is read
// across all three at once; the recommended column is one white surface with an ink rule from head to foot.
// The compact head (name and price) sticks under the navbar while the rows scroll. Phone: three narrow
// columns stay side by side (GOAL #6: comparable without clicking), each row's label above its values.
// Then: what every package includes, one-off add-ons (each row asks on WhatsApp), the FAQ, the close.
// Prices count up once as the heads arrive (count 1200). All packages, values and add-ons are MOCK (flagged).
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { addOns } from "@/content/pricing";
import { site } from "@/content/site";
import { PrimaryCta, WhatsAppCta } from "@/components/lab/hero/cta";
import { useTapStates } from "@/components/lab/nav/use-nav";
import { Count, useCount } from "@/components/lab/home/services/kit";
import { Words, rise, step, useEntrance } from "@/components/lab/pages/case/shared";
import { Close, CompareTable, EveryPackage, Faq, askHref, featured, packages, pricingNote, short, startHref, whyFeatured } from "../shared/kit";
import s from "./pricing-a.module.css";

const wa = (text: string) => `${site.whatsapp.href.split("?")[0]}?text=${encodeURIComponent(text)}`;

export function PricingA() {
  const root = useRef<HTMLElement>(null);
  const heads = useRef<HTMLDivElement>(null);
  const counts = useCount(heads);
  useEntrance(root, (id) => id === "pa-heads" && counts.go());
  useTapStates(root, s.tapped);

  // the compact head: shown while the heads are scrolled away and the table is still on screen
  const table = useRef<HTMLDivElement>(null);
  const [bar, setBar] = useState(false);
  useEffect(() => {
    const h = heads.current;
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
    }, { rootMargin: "-140px 0px -40% 0px" });
    io.observe(h);
    io.observe(t);
    return () => io.disconnect();
  }, []);

  return (
    <article ref={root} className={s.page}>
      <header className={s.top} data-rv>
        <Words as="h1" text="Pricing" className={s.h1} />
        <p className={`${s.lead} ${rise}`} style={step(1)}>
          Three monthly packages, compared line by line. Single reels and designs are priced one by one further down.
        </p>
        <p className={`${s.note} ${rise}`} style={step(2)}>{pricingNote}</p>
      </header>

      <section className={s.compare} aria-labelledby="pa-compare-h">
        <h2 id="pa-compare-h" className={s.sr}>Compare the packages</h2>
        <div id="pa-heads" ref={heads} className={s.heads} data-rv style={{ "--feat": featured } as CSSProperties}>
          <div className={s.headsLead}>
            <p className={`${s.why} ${rise}`} style={step(1)}>{whyFeatured}</p>
          </div>
          {packages.map((p, i) => (
            <div key={p.name} className={`${s.head} ${rise}`} style={step(i + 2)} data-feat={i === featured || undefined} data-mock={p.mock || undefined}>
              {i === featured && <span className={s.flag}>Recommended</span>}
              <span className={s.name}>{p.name}</span>
              <span className={s.for}>{p.for}</span>
              <span className={s.price}>
                <Count value={p.price} phase={counts.phase} dur={counts.dur} className={s.amount} />
                <span className={s.period}>{p.period}</span>
              </span>
              <span className={s.cta}>
                {i === featured
                  ? <PrimaryCta href={startHref(p.name)}>{`Start with ${short(p.name)}`}</PrimaryCta>
                  : <WhatsAppCta href={askHref(p.name)}>{`Ask about ${short(p.name)}`}</WhatsAppCta>}
              </span>
            </div>
          ))}
        </div>
        <div ref={table}>
          <CompareTable id="pa-compare-h" caption="What each package includes, side by side" ctas="phone" head={false} sticky={false} />
        </div>
        <div className={s.bar} data-on={bar || undefined} aria-hidden>
          <span className={s.barLead}>Per month</span>
          {packages.map((p, i) => (
            <span key={p.name} className={s.barCol} data-feat={i === featured || undefined}>
              <span className={s.barName}>{p.name}</span>
              <span className={s.barPrice}>{p.price}</span>
            </span>
          ))}
        </div>
      </section>

      <EveryPackage id="pa-every-h" />

      <section className={s.addons} data-rv aria-labelledby="pa-addons-h">
        <div className={s.addonsHead}>
          <Words text="One-off work and extras" id="pa-addons-h" className={s.h2} />
          <p className={`${s.addonsLead} ${rise}`} style={step(1)}>Order a single piece, or add it on top of any package. Tap one to ask about it.</p>
        </div>
        <ul className={s.addonList}>
          {addOns.map((x, i) => (
            <li key={x.name} className={rise} style={step(i + 1)} data-mock={x.mock || undefined}>
              <a className={s.addon} href={wa(`Hi Samra, I'd like to ask about: ${x.name} (${x.price} ${x.unit}).`)} target="_blank" rel="noopener" data-tap>
                <span className={s.addonFill} aria-hidden />
                <span className={s.addonText}>
                  <span className={s.addonName}>{x.name}</span>
                  <span className={s.addonLine}>{x.line}</span>
                </span>
                <span className={s.addonPrice}>{x.price}<span className={s.addonUnit}>{x.unit}</span></span>
                <span className={s.addonGo} aria-hidden>Ask</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <Faq id="pa-faq-h" />
      <Close id="pa-close-h" />
    </article>
  );
}
