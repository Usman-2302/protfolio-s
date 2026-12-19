import Link from "next/link";
import { WhatsAppGlyph } from "./whatsapp-glyph";
import s from "./cta.module.css";

// The button pair. 2026-12-19 owner: "button which have arrow are very bad": the red tab and arrow are gone.
// Primary: ink, the label led by a small cut-red slot (the parallelogram from the S mark, ends at the brand
// angle); hover floods red along the cut, the slot turns white, the label rolls. Secondary: a framed button
// with WhatsApp's real mark; hover floods ink along the cut. Press settles; focus shows the hover state + ring.
// Label roll, letter by letter: 12ms per letter (hero survey: 4 of 8 award winners roll their labels).
function Label({ children }: { children: string }) {
  const letters = (key: string) =>
    [...children].map((c, i) => (
      <span key={key + i} className={s.ch} style={{ transitionDelay: `${i * 12}ms` }}>{c === " " ? "\u00a0" : c}</span>
    ));
  // The label is read once, from the hidden real text; both letter-roll copies are visual only.
  return (
    <>
      <span className={s.sr}>{children}</span>
      <span className={s.roll} aria-hidden>
        <span className={s.rollA}>{letters("a")}</span>
        <span className={s.rollB}>{letters("b")}</span>
      </span>
    </>
  );
}

export function PrimaryCta({ href, children }: { href: string; children: string }) {
  return (
    <Link href={href} className={`${s.btn} ${s.primary}`}>
      <span className={s.flood} aria-hidden />
      <span className={s.slot} aria-hidden />
      <Label>{children}</Label>
    </Link>
  );
}

export function WhatsAppCta({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} className={`${s.btn} ${s.secondary}`} target="_blank" rel="noopener">
      <span className={s.flood} aria-hidden />
      <WhatsAppGlyph className={s.glyph} />
      <Label>{children}</Label>
    </a>
  );
}
