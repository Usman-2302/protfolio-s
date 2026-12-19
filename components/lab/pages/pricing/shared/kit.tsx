"use client";

// LAB ONLY. Pricing page pieces both directions share: the full comparison (all three packages side by side at
// every width, GOAL #6: comparable without clicking), what every package includes, the FAQ, the close.
// Packages and comparison values are MOCK (content/mock.ts, content/pricing.ts, each `mock: true`).
import type { CSSProperties } from "react";
import { packages, pricingNote } from "@/content/mock";
import { compare, everyPackage, priceFaqs, type Cell } from "@/content/pricing";
import { PrimaryCta, WhatsAppCta } from "@/components/lab/hero/cta";
import { askHref, Tick } from "@/components/lab/home/pricing/shared";
import { Words, rise, step } from "@/components/lab/pages/case/shared";
import s from "./kit.module.css";

export { packages, pricingNote, askHref, Tick };
export type Pkg = (typeof packages)[number];
export const featured = Math.max(0, packages.findIndex((p) => "featured" in p && p.featured));
export const money = (v: string) => Number(v.replace(/[^\d.]/g, ""));
export const short = (name: string) => name.split(" ")[0];
export const startHref = (name: string, extra = "") => `/contact?package=${encodeURIComponent(name)}${extra}`;

/** Why the recommended package is recommended, in plain words (no popularity claim: there is no such data). */
export const whyFeatured = "Recommended if you want inquiries from ads: it is the first package with Meta ads.";

function CellView({ v }: { v: Cell }) {
  if (v === true) return <><Tick className={s.tick} /><span className={s.sr}>Included</span></>;
  if (v === false) return <><span className={s.dash} aria-hidden /><span className={s.sr}>Not included</span></>;
  return <span className={s.word}>{v}</span>;
}

/**
 * The comparison. A real table (roles kept explicit, because the phone layout changes its display).
 * `sticky`: the head row sticks under the navbar while the rows scroll. On phones each row's label runs full
 * width above three narrow value columns, so all three packages stay side by side.
 */
export function CompareTable({ id, caption, sticky = true, ctas = true, head = true }: { id: string; caption: string; sticky?: boolean; ctas?: boolean | "phone"; head?: boolean }) {
  return (
    <div className={s.tableWrap} data-sticky={sticky || undefined} style={{ "--feat": featured } as CSSProperties}>
      <table className={s.table} role="table" aria-labelledby={id}>
        <caption className={s.sr}>{caption}</caption>
        <colgroup className={s.cols}><col className={s.colLabel} /><col /><col /><col /></colgroup>
        <thead role="rowgroup" className={head ? undefined : s.srHead}>
          <tr role="row" className={s.headRow}>
            <td className={s.corner} role="cell"><span className={s.cornerNote}>Per month, ad spend separate</span></td>
            {packages.map((p, i) => (
              <th key={p.name} scope="col" role="columnheader" className={s.colHead} data-feat={i === featured || undefined} data-mock={p.mock || undefined}>
                <span className={s.colName}>{p.name}</span>
                <span className={s.colPrice}>{p.price}</span>
              </th>
            ))}
          </tr>
        </thead>
        {compare.map((g) => (
          <tbody key={g.name} role="rowgroup">
            <tr role="row" className={s.groupRow}>
              <th scope="colgroup" role="rowheader" className={s.group}>{g.name}</th>
              {/* empty cells keep the recommended column's surface unbroken through the group heads */}
              {packages.map((p, i) => <td key={p.name} role="cell" className={s.groupGap} data-feat={i === featured || undefined} aria-hidden />)}
            </tr>
            {g.rows.map((r) => (
              <tr key={r.label} role="row" className={s.row} data-mock={r.mock || undefined}>
                <th scope="row" role="rowheader" className={s.label}>
                  <span className={s.labelText}>{r.label}</span>
                  {r.hint && <span className={s.hint}>{r.hint}</span>}
                </th>
                {r.values.map((v, i) => (
                  <td key={i} role="cell" className={s.cell} data-feat={i === featured || undefined} data-on={v !== false || undefined}>
                    <CellView v={v} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        ))}
        {ctas && (
          <tfoot role="rowgroup" className={ctas === "phone" ? s.phoneOnly : undefined}>
            <tr role="row" className={s.footRow}>
              <td role="cell" className={s.corner} />
              {packages.map((p, i) => (
                <td key={p.name} role="cell" className={s.footCell} data-feat={i === featured || undefined}>
                  {i === featured
                    ? <PrimaryCta href={startHref(p.name)}>{`Start with ${short(p.name)}`}</PrimaryCta>
                    : <WhatsAppCta href={askHref(p.name)}>{`Ask about ${short(p.name)}`}</WhatsAppCta>}
                </td>
              ))}
            </tr>
          </tfoot>
        )}
      </table>
    </div>
  );
}

/** What comes with every package: drawn from how a project runs, so it is not repeated in each column. */
export function EveryPackage({ id = "every-h" }: { id?: string }) {
  return (
    <section className={s.every} data-rv aria-labelledby={id}>
      <Words text="In every package" id={id} className={s.h2} />
      <ul className={s.everyList}>
        {everyPackage.map((x, i) => (
          <li key={x.title} className={rise} style={step(i + 1)}>
            <span className={s.everyMark} aria-hidden />
            <span className={s.everyTitle}>{x.title}</span>
            <span className={s.everyLine}>{x.line}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Pricing questions; unconfirmed facts read as "to confirm with Samra", never invented. Native disclosure. */
export function Faq({ id = "faq-h" }: { id?: string }) {
  return (
    <section className={s.faq} data-rv aria-labelledby={id}>
      <div className={s.faqHead}>
        <Words text="Questions about price" id={id} className={s.h2} />
        <p className={`${s.faqLead} ${rise}`} style={step(1)}>Not here? Ask on WhatsApp and get a straight answer.</p>
      </div>
      <div className={s.faqList}>
        {priceFaqs.map((f, i) => (
          <details key={f.q} className={`${s.qa} ${rise}`} style={step(i + 1)} name="price-faq">
            <summary className={s.q} data-tap>
              <span>{f.q}</span>
              <span className={s.plus} aria-hidden />
            </summary>
            <div className={s.a}>
              {f.a ? <p>{f.a}</p> : <p className={s.slot}><span className={s.slotTag}>To confirm with Samra</span> {f.slot?.replace(/: to confirm with Samra\.?$/, ".")}</p>}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

/** The close: the form and WhatsApp, one tap each. */
export function Close({ id = "close-h", title = "Not sure which package fits?" }: { id?: string; title?: string }) {
  return (
    <section className={s.close} data-rv aria-labelledby={id}>
      <Words text={title} id={id} className={s.closeH} />
      <p className={`${s.closeLead} ${rise}`} style={step(2)}>
        Tell me what you sell and what a good month looks like. I&apos;ll tell you which package fits, or if a few one-off pieces would do.
      </p>
      <div className={`${s.closeCtas} ${rise}`} style={step(3)}>
        <PrimaryCta href="/contact?topic=pricing">Start a project</PrimaryCta>
        <WhatsAppCta href={askHref("right")}>Ask on WhatsApp</WhatsAppCta>
      </div>
    </section>
  );
}
