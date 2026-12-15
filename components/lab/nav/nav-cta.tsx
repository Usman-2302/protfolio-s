"use client";

// LAB ONLY: the hero's PrimaryCta (components/lab/hero/cta.tsx) mirrored at navbar scale: ink, a cut-red tab with a
// drawn arrow; hover floods red from the tab along the cut, the label rolls, the arrow leaves and comes back.
import Link from "next/link";
import s from "./nav-cta.module.css";

export function NavCta({ href, children, tone = "paper" }: { href: string; children: string; tone?: "paper" | "ink" }) {
  return (
    <Link href={href} className={s.btn} data-tone={tone}>
      <span className={s.flood} aria-hidden />
      <span className={s.roll}>
        <span className={s.a}>{children}</span>
        <span className={s.b} aria-hidden>
          {children}
        </span>
      </span>
      <span className={s.tab} aria-hidden>
        <svg className={s.arrow} viewBox="0 0 16 16">
          <path d="M2 8h11M8.5 5.47 13 8l-4.5 2.53" />
        </svg>
      </span>
    </Link>
  );
}
