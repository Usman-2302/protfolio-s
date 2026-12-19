"use client";

// LAB ONLY. The Pricing page's parts: the full comparison (all three packages side by side at every width, GOAL #6:
// comparable without clicking), what every package includes, the questions.
// Packages and comparison values are MOCK (content/mock.ts, content/pricing.ts, each `mock: true`).
import type { CSSProperties } from "react";
import { packages, pricingNote } from "@/content/mock";
import { compare, everyPackage, priceFaqs, type Cell } from "@/content/pricing";
import { PrimaryCta, WhatsAppCta } from "@/components/lab/hero/cta";
import { askHref, Tick } from "@/components/lab/home/pricing/shared";
import { Words, rise, step } from "@/components/lab/pages/case/shared";
import s from "./kit.module.css";

export { packages, pricingNote, askHref, Tick };
export const featured = Math.max(0, packages.findIndex((p) => "featured" in p && p.featured));
export const short = (name: string) => name.split(" ")[0];
export const startHref = (name: string, extra = "") => `/contact?package=${encodeURIComponent(name)}${extra}`;

/** Why the recommended package is recommended, in plain words (no popularity claim: there is no such data). */
export const whyFeatured = "Recommended: first with Meta ads";

function CellView({ v }: { v: Cell }) {
  if (v === true) return <><Tick className={s.tick} /><span className={s.sr}>Included</span></>;
  if (v === false) return <><span className={s.dash} aria-hidden /><span className={s.sr}>Not included</span></>;
  return <span className={s.word}>{v}</span>;
}

/**
 * The comparison: a real table laid out as grid rows (roles kept explicit, because display changes them).
 * Each group row shows how much of the group each package covers. The column under the pointer is reported up
 * (`onCol`) so the page can light that package's card. Phone: each row's label runs full width above three
 * narrow value columns, so all three packages stay side by side.
 */
export function CompareTable({ id, onCol, col }: { id: string; onCol?: (i: number | null) => void; col?: number | null }) {
  return (
    <div className={s.tableWrap} data-col={col ?? undefined}
      onPointerOver={(e) => { if (e.pointerType !== "mouse") return; const c = (e.target as HTMLElement).closest<HTMLElement>("[data-c]"); onCol?.(c ? Number(c.dataset.c) : null); }}
      onPointerLeave={() => onCol?.(null)}>
      <table className={s.table} role="table" aria-labelledby={id}>
        <thead role="rowgroup" className={s.srHead}>
          <tr role="row">
            <td role="cell">Included</td>
            {packages.map((p) => <th key={p.name} scope="col" role="columnheader">{p.name}, {p.price} per month</th>)}
          </tr>
        </thead>
        {compare.map((g) => (
          <tbody key={g.name} role="rowgroup" className={s.body}>
            <tr role="row" className={s.groupRow}>
              <th scope="colgroup" role="rowheader" className={s.group}>
                {g.name}
                <span className={s.groupN}>{g.rows.length} lines</span>
              </th>
              {packages.map((p, i) => {
                const have = g.rows.filter((r) => r.values[i] !== false).length;
                return (
                  <td key={p.name} role="cell" className={s.cover} data-feat={i === featured || undefined} data-c={i}>
                    <span className={s.coverN}>{have} of {g.rows.length}</span>
                    <span className={s.segs} aria-hidden>
                      {g.rows.map((r, k) => <span key={k} className={s.seg} data-on={r.values[i] !== false || undefined} style={{ "--k": k + i } as CSSProperties} />)}
                    </span>
                  </td>
                );
              })}
            </tr>
            {g.rows.map((r) => (
              <tr key={r.label} role="row" className={s.row} data-mock={r.mock || undefined}>
                <th scope="row" role="rowheader" className={s.label}>
                  <span className={s.labelText}>{r.label}</span>
                  {r.hint && <span className={s.hint}>{r.hint}</span>}
                </th>
                {r.values.map((v, i) => (
                  <td key={i} role="cell" className={s.cell} data-feat={i === featured || undefined} data-c={i} data-on={v !== false || undefined}>
                    <CellView v={v} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        ))}
        <tfoot role="rowgroup" className={s.foot}>
          <tr role="row" className={s.footRow}>
            <td role="cell" className={s.footNote}>{pricingNote}</td>
            {packages.map((p, i) => (
              <td key={p.name} role="cell" className={s.footCell} data-feat={i === featured || undefined} data-c={i}>
                {i === featured
                  ? <PrimaryCta href={startHref(p.name)}>{`Start with ${short(p.name)}`}</PrimaryCta>
                  : <WhatsAppCta href={askHref(p.name)}>{`Ask about ${short(p.name)}`}</WhatsAppCta>}
              </td>
            ))}
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

/** Drawn glyphs for "in every package", from the mark's line: 2px stroke, square ends. They draw in on entrance. */
const glyphs = [
  // a plan: a page with the month's lines
  <svg key="plan" aria-hidden viewBox="0 0 40 40"><path d="M9 5h22v30H9z" /><path d="M14 13h12M14 19h12M14 25h7" /></svg>,
  // you review: a frame and a yes
  <svg key="review" aria-hidden viewBox="0 0 40 40"><path d="M11 4h18v32H11z" /><path d="m15 21 4 4 7-9" /></svg>,
  // every format: 9:16, 1:1, 4:5
  <svg key="formats" aria-hidden viewBox="0 0 40 40"><path d="M4 8h10v18H4z" /><path d="M17 14h10v10H17z" /><path d="M30 12h8v10h-8z" /></svg>,
  // a straight answer: a message
  <svg key="answer" aria-hidden viewBox="0 0 40 40"><path d="M5 8h30v20H17l-8 6v-6H5z" /><path d="M12 16h16M12 21h10" /></svg>,
];

/** What comes with every package: drawn from how a project runs, so it is not repeated in each column. */
export function EveryPackage({ id = "every-h" }: { id?: string }) {
  return (
    <section className={s.every} data-rv aria-labelledby={id}>
      <Words text="In every package" id={id} className={s.h2} />
      <ul className={s.everyList}>
        {everyPackage.map((x, i) => (
          <li key={x.title} className={`${s.everyItem} ${rise}`} style={step(i + 1)}>
            <span className={s.glyph} aria-hidden style={{ "--k": i } as CSSProperties}>{glyphs[i]}</span>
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
      <Words text="Questions about price" id={id} className={s.h2} />
      <div className={s.faqList}>
        {priceFaqs.map((f, i) => (
          <details key={f.q} className={`${s.qa} ${rise}`} style={step(i + 1)} name="price-faq">
            <summary className={s.q} data-tap>
              <span className={s.qNo} aria-hidden>{String(i + 1).padStart(2, "0")}</span>
              <span className={s.qText}>{f.q}</span>
              <span className={s.plus} aria-hidden />
            </summary>
            <div className={s.a}>
              {f.a ? <p>{f.a}</p> : <p className={s.slot}><span className={s.slotTag}>To confirm with Samra</span> {f.slot?.replace(/: to confirm with Samra\.?$/, ".")}</p>}
            </div>
          </details>
        ))}
      </div>
      <div className={`${s.faqAsk} ${rise}`} style={step(priceFaqs.length + 1)}>
        <p className={s.faqLead}>Not here? Ask and get a straight answer.</p>
        <WhatsAppCta href={askHref("right")}>Ask on WhatsApp</WhatsAppCta>
      </div>
    </section>
  );
}
