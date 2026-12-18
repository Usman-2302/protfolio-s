"use client";

// LAB ONLY: the hero's PrimaryCta (components/lab/hero/cta.tsx) at navbar scale: ink, a cut-red slot before the
// label; hover floods red along the cut, the slot turns white, the label rolls.
import Link from "next/link";
import s from "./nav-cta.module.css";

export function NavCta({ href, children, tone = "paper" }: { href: string; children: string; tone?: "paper" | "ink" }) {
  return (
    <Link href={href} className={s.btn} data-tone={tone}>
      <span className={s.flood} aria-hidden />
      <span className={s.slot} aria-hidden />
      <span className={s.roll}>
        <span className={s.a}>{children}</span>
        <span className={s.b} aria-hidden>
          {children}
        </span>
      </span>
    </Link>
  );
}
