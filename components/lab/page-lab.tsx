"use client";

// LAB ONLY. One page lab: the shared navbar and footer around a page, with its two directions switchable from
// a tab on the left edge (owner, 2026-12-16: compact, click to open). The URL keeps the pick: ?v=a or ?v=b.
// Used by every page under app/lab/<page>/. Wrap the page in <Suspense> (useSearchParams).
import { useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { NavB } from "@/components/lab/nav/nav-b";
import { FooterA } from "@/components/lab/footer/footer-a";
import s from "./page-lab.module.css";

type V = "a" | "b";
type Props = { label: string; a: { name: string; page: ReactNode }; b: { name: string; page: ReactNode } };

export function PageLab({ label, a, b }: Props) {
  const q = useSearchParams();
  const router = useRouter();
  const path = usePathname();
  const v: V = q.get("v") === "b" ? "b" : "a";
  const set = (n: V) => {
    const p = new URLSearchParams(q);
    p.set("v", n);
    router.replace(`${path}?${p}`, { scroll: false });
    window.scrollTo(0, 0);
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

  const opts = { a, b };
  return (
    <>
      <NavB />
      <main key={v}>{opts[v].page}</main>
      <FooterA />
      <div ref={box} className={s.dock} data-open={open || undefined}>
        <div id="lab-panel" className={s.panel} role="region" aria-label="Lab versions" inert={!open}>
          <p className={s.head}>Versions to review</p>
          <div className={s.group} role="group" aria-label={label}>
            <span className={s.label}>{label}</span>
            {(["a", "b"] as V[]).map((k) => (
              <button key={k} type="button" className={s.opt} aria-pressed={v === k} onClick={() => set(k)}>
                <span className={s.letter}>{k.toUpperCase()}</span>
                <span className={s.name}>{opts[k].name}</span>
              </button>
            ))}
          </div>
        </div>
        <button type="button" className={s.tab} aria-expanded={open} aria-controls="lab-panel" onClick={() => setOpen((o) => !o)} aria-label={open ? "Close versions" : "Open versions"}>
          <span className={s.tabWord} aria-hidden>Versions</span>
          <span className={s.picks} aria-hidden><span>{v.toUpperCase()}</span></span>
        </button>
      </div>
    </>
  );
}
