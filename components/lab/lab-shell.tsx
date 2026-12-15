"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ProgramMonitor } from "@/components/lab/d1/program";
import { ReelDeck } from "@/components/lab/d2/deck";
import { NavA } from "@/components/lab/nav/nav-a";
import { NavB } from "@/components/lab/nav/nav-b";
import { FooterA } from "@/components/lab/footer/footer-a";
import { FooterB } from "@/components/lab/footer/footer-b";
import s from "./lab-shell.module.css";

// LAB ONLY. One page, each piece switchable A/B from a tab on the left edge that opens a small panel
// (owner, 2026-12-15; made compact 2026-12-16).
// URL keeps the choice: /lab?hero=a&nav=b&footer=a
type V = "a" | "b";
const pieces = {
  // hero: a = direction 1 (Program monitor), b = direction 2 (Reel deck)
  hero: { a: ProgramMonitor, b: ReelDeck },
  nav: { a: NavA, b: NavB },
  footer: { a: FooterA, b: FooterB },
} as const;
type Piece = keyof typeof pieces;
const names: Record<Piece, { label: string; a: string; b: string }> = {
  hero: { label: "Hero", a: "Program monitor", b: "Reel deck" },
  nav: { label: "Navbar", a: "Contact sheet", b: "Index" },
  footer: { label: "Footer", a: "End card, polished", b: "End card, original" },
};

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

  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    const out = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    window.addEventListener("keydown", key);
    window.addEventListener("pointerdown", out);
    return () => { window.removeEventListener("keydown", key); window.removeEventListener("pointerdown", out); };
  }, [open]);
  const keys = Object.keys(pieces) as Piece[];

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
      <div ref={box} className={s.dock} data-open={open || undefined}>
        <div id="lab-panel" className={s.panel} role="region" aria-label="Lab versions" inert={!open}>
          <p className={s.head}>Versions to review</p>
          {keys.map((k) => (
            <div key={k} className={s.group} role="group" aria-label={names[k].label}>
              <span className={s.label}>{names[k].label}</span>
              {(["a", "b"] as V[]).map((v) => (
                <button key={v} type="button" className={s.opt} aria-pressed={pick(k) === v} onClick={() => set(k, v)}>
                  <span className={s.letter}>{v.toUpperCase()}</span>
                  <span className={s.name}>{names[k][v]}</span>
                </button>
              ))}
            </div>
          ))}
        </div>
        <button type="button" className={s.tab} aria-expanded={open} aria-controls="lab-panel" onClick={() => setOpen((o) => !o)} aria-label={open ? "Close versions" : "Open versions"}>
          <span className={s.tabWord} aria-hidden>Versions</span>
          <span className={s.picks} aria-hidden>{keys.map((k) => <span key={k}>{pick(k).toUpperCase()}</span>)}</span>
        </button>
      </div>
    </>
  );
}
