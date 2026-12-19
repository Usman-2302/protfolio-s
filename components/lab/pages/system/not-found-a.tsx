import Link from "next/link";
import { site } from "@/content/site";
import { PrimaryCta, WhatsAppCta } from "@/components/lab/hero/cta";
import s from "./not-found-a.module.css";

// 404, direction A "Split mark": the mark's two halves have slipped apart along the cut (29.36°), and the gap
// between them is where the page should be. Pointing at a way out (or focusing one) closes the halves again.
// Pure CSS: the halves part once on load; :has() on the page closes them while a way out is pointed at.
const UPPER = "0,0 90,0 90,40 41.25,40 30,60 54.05,60 31.55,100 0,100";
const LOWER = "90,160 0,160 0,120 48.75,120 60,100 35.95,100 58.45,60 90,60";

const ways = [
  { href: "/lab", label: "Home", note: "Reels, ads and the work up front" },
  { href: "/lab/work", label: "Work", note: "Every project, filterable by service" },
  { href: "/lab/services", label: "Services", note: "What I do and what it includes" },
  { href: "/lab/pricing", label: "Pricing", note: "Packages side by side" },
];

export function NotFoundA() {
  return (
    <section className={s.page} aria-labelledby="nf-a">
      <div className={s.art} aria-hidden>
        <svg viewBox="-40 -40 170 240" className={s.mark}>
          <defs>
            <clipPath id="nf-frame"><rect width="90" height="160" rx="12" /></clipPath>
          </defs>
          <rect className={s.ghost} width="90" height="160" rx="12" />
          <g className={s.upper}><polygon points={UPPER} clipPath="url(#nf-frame)" /></g>
          <g className={s.lower}><polygon points={LOWER} clipPath="url(#nf-frame)" /></g>
        </svg>
        <span className={s.code}>404</span>
      </div>
      <div className={s.text}>
        <h1 id="nf-a" className={s.title}>This page slipped out of the edit</h1>
        <p className={s.lead}>The link may be old, or the page has moved. Here is where everything lives now.</p>
        <ul className={s.ways}>
          {ways.map((w) => (
            <li key={w.href}>
              <Link href={w.href} className={s.way} data-way>
                <span className={s.wayName}>{w.label}</span>
                <span className={s.wayNote}>{w.note}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className={s.ctas} data-way>
          <PrimaryCta href="/contact">Start a project</PrimaryCta>
          <WhatsAppCta href={site.whatsapp.href}>WhatsApp me</WhatsAppCta>
        </div>
      </div>
    </section>
  );
}
