import Link from "next/link";
import { WhatsAppGlyph } from "./whatsapp-glyph";
import s from "./cta.module.css";

// The button pair (owner 2026-12-15: "buttons are good, but i need better hover and buttons styling").
// Primary: ink with a cut-red tab holding a drawn arrow; hover floods the red from the tab along the cut,
// the label rolls, the arrow leaves and comes back. Secondary: a framed button with WhatsApp's real mark;
// hover floods ink along the cut. Press settles; focus shows the hover state plus a ring.
// Label roll, letter by letter: 12ms per letter (hero survey: 4 of 8 award winners roll their labels).
function Label({ children }: { children: string }) {
  const letters = (key: string) =>
    [...children].map((c, i) => (
      <span key={key + i} className={s.ch} style={{ transitionDelay: `${i * 12}ms` }}>{c === " " ? "\u00a0" : c}</span>
    ));
  return (
    <span className={s.roll} aria-label={children}>
      <span className={s.rollA} aria-hidden>{letters("a")}</span>
      <span className={s.rollB} aria-hidden>{letters("b")}</span>
    </span>
  );
}

export function PrimaryCta({ href, children }: { href: string; children: string }) {
  return (
    <Link href={href} className={`${s.btn} ${s.primary}`}>
      <span className={s.flood} aria-hidden />
      <Label>{children}</Label>
      <span className={s.tab} aria-hidden>
        <svg className={s.arrow} viewBox="0 0 16 16">
          {/* the head's arms sit at the brand angle */}
          <path d="M2 8h11M8.5 5.47 13 8l-4.5 2.53" />
        </svg>
      </span>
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
