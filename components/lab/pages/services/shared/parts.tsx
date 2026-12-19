"use client";

// LAB ONLY. Pieces both Services directions share: the FAQ (accordion: height opens in --dur-state on the cut curve,
// the plus folds to a minus), the tools list (real logos, what each is for), the price block (mock prices, flagged
// in data) and the closing call to action. Entrance family and wrap come from the Work page's shared parts.
import Link from "next/link";
import { useId, useRef, useState } from "react";
import { PrimaryCta, WhatsAppCta } from "@/components/lab/hero/cta";
import { site } from "@/content/site";
import type { ServiceSlug } from "@/content/types";
import { Words, parts, useReveal } from "../../work/shared/parts";
import { faqs, page, priceFor, toolsFor, type Faq as F } from "./data";
import s from "./parts.module.css";

export { Words, parts, useReveal, s as sp };

function Item({ f, open, onToggle }: { f: F; open: boolean; onToggle: () => void }) {
  const id = useId();
  return (
    <li className={s.qa} data-open={open || undefined}>
      <h3 className={s.qh}>
        <button type="button" className={s.q} aria-expanded={open} aria-controls={id} onClick={onToggle}>
          <span>{f.q}</span>
          <span className={s.plus} aria-hidden />
        </button>
      </h3>
      <div id={id} className={s.a} role="region" aria-label={f.q} inert={!open}>
        <div className={s.aIn}>
          {"a" in f ? <p>{f.a}</p> : <p className={s.slot} data-slot>{f.slot}</p>}
        </div>
      </div>
    </li>
  );
}

export function Faq({ slug, className }: { slug: ServiceSlug; className?: string }) {
  const [open, setOpen] = useState(0);
  return (
    <ul className={`${s.faq} ${className ?? ""}`}>
      {faqs[slug].map((f, i) => <Item key={f.q} f={f} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />)}
    </ul>
  );
}

export function Tools({ slug, className }: { slug: ServiceSlug; className?: string }) {
  return (
    <ul className={`${s.tools} ${className ?? ""}`}>
      {toolsFor(slug).map((t) => (
        <li key={t.name} className={s.tool}>
          <span className={s.logo} aria-hidden>
            {t.logo ? <span className={s.logoMark} style={{ maskImage: `url(${t.logo})`, WebkitMaskImage: `url(${t.logo})` }} /> : <span className={s.logoType}>{t.name.slice(0, 2)}</span>}
          </span>
          <span className={s.toolName}>{t.name}</span>
          <span className={s.toolUse}>{t.use}</span>
        </li>
      ))}
    </ul>
  );
}

const andList = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);

export function Price({ slug, className, onInk }: { slug: ServiceSlug; className?: string; onInk?: boolean }) {
  const p = priceFor(slug);
  return (
    <div className={`${s.price} ${onInk ? s.priceInk : ""} ${className ?? ""}`} data-mock={p.mock}>
      <p className={s.from}>From</p>
      <p className={s.figure}>{p.from}<span className={s.per}>{p.period}</span></p>
      <p className={s.inPk}>
        {p.packages.length === 3 ? "In every package" : `In the ${andList(p.packages.map((k) => k.name))} packages`}.
        {p.note && <> {p.note}</>}
      </p>
      <Link href="/pricing" className={s.toPricing}>Compare the packages</Link>
    </div>
  );
}

export function Close({ title = page.closeTitle, lead = page.closeLead }: { title?: string; lead?: string }) {
  const root = useRef<HTMLElement>(null);
  useReveal(root);
  return (
    <section ref={root} className={parts.close} aria-labelledby="svc-close-h">
      <div className={parts.wrap}>
        <h2 id="svc-close-h" className={parts.closeH}><Words text={title} /></h2>
        <div className={`${parts.closeSide} ${parts.rise}`}>
          <p className={parts.closeLead}>{lead}</p>
          <div className={parts.btns}>
            <PrimaryCta href="/contact">Start a project</PrimaryCta>
            <WhatsAppCta href={site.whatsapp.href}>WhatsApp me</WhatsAppCta>
          </div>
        </div>
      </div>
    </section>
  );
}
