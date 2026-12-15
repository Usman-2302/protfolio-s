"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ProgramMonitor } from "@/components/lab/d1/program";
import { ReelDeck } from "@/components/lab/d2/deck";
import { NavA } from "@/components/lab/nav/nav-a";
import { NavB } from "@/components/lab/nav/nav-b";
import { FooterA } from "@/components/lab/footer/footer-a";
import { FooterB } from "@/components/lab/footer/footer-b";
import s from "./lab-shell.module.css";

// LAB ONLY. One page, each piece switchable A/B from the bar at bottom left (owner, 2026-12-15).
// URL keeps the choice: /lab?hero=a&nav=b&footer=a
type V = "a" | "b";
const pieces = {
  // hero: a = direction 1 (Program monitor), b = direction 2 (Reel deck)
  hero: { a: ProgramMonitor, b: ReelDeck },
  nav: { a: NavA, b: NavB },
  footer: { a: FooterA, b: FooterB },
} as const;
type Piece = keyof typeof pieces;

export function LabShell() {
  const q = useSearchParams();
  const router = useRouter();
  const path = usePathname();
  const pick = (k: Piece): V => (q.get(k) === "b" ? "b" : "a");
  const set = (k: Piece, v: V) => {
    const n = new URLSearchParams(q);
    n.set(k, v);
    router.replace(`${path}?${n}`, { scroll: false });
  };

  const Nav = pieces.nav[pick("nav")];
  const Hero = pieces.hero[pick("hero")];
  const Footer = pieces.footer[pick("footer")];

  return (
    <>
      <Nav />
      <main>
        <Hero />
      </main>
      <Footer />
      <nav className={s.bar} aria-label="Lab versions">
        {(Object.keys(pieces) as Piece[]).map((k) => (
          <div key={k} className={s.group} role="group" aria-label={k}>
            <span className={s.label}>{k}</span>
            {(["a", "b"] as V[]).map((v) => (
              <button key={v} type="button" className={s.opt} aria-pressed={pick(k) === v} onClick={() => set(k, v)}>
                {v.toUpperCase()}
              </button>
            ))}
          </div>
        ))}
      </nav>
    </>
  );
}
