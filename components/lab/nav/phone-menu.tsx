"use client";

// LAB ONLY: the phone bar's controls and its menu, shared by navbar A and B (owner 2026-12-15: "navbar
// b-playhead.html is good for mobile, make it more better and optimize it opening and closing; in mobile use
// whatsapp icon not text"). A thumb-first ink sheet rises from below on the surface curve; contents arrive 30ms
// apart; close is quicker; dragging the top of the sheet down closes it on touch. The playhead runs down its left
// edge and goes to the row under the finger.
import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import { Mark } from "@/components/mark";
import { WhatsAppGlyph } from "@/components/lab/hero/whatsapp-glyph";
import { site, nav } from "@/content/site";
import { services } from "@/content/services";
import { CopyEmail } from "@/components/lab/footer/copy-email";
import { servicePiece, reduced } from "./shared";
import { useMenu, useTapStates, type Tone } from "./use-nav";
import s from "./phone-menu.module.css";

export function PhoneMenu({ tone, isCurrent }: { tone: Tone; isCurrent: (href: string) => boolean }) {
  const { dialog, opener, state, openMenu, closeMenu } = useMenu(520, 380);
  const sheet = useRef<HTMLDivElement>(null);
  const scrim = useRef<HTMLDivElement>(null);
  const grip = useRef<HTMLDivElement>(null);
  const vph = useRef<HTMLSpanElement>(null);
  const vnav = useRef<HTMLElement>(null);
  useTapStates(sheet, s.tapped);

  // the playhead: rests at the current page (or the first row), goes to the row pressed or focused
  const moveV = (row: HTMLElement | null, instant = false) => {
    const p = vph.current;
    const box = vnav.current;
    if (!p || !box || !row) return;
    const a = row.getBoundingClientRect();
    const b = box.getBoundingClientRect();
    if (instant) p.style.transition = "none";
    p.style.transform = `translateY(${a.top - b.top + 14}px) scaleY(${a.height - 28})`;
    if (instant) requestAnimationFrame(() => (p.style.transition = ""));
  };
  useEffect(() => {
    if (state !== "in") return;
    const box = vnav.current;
    const row = box?.querySelector<HTMLElement>('[aria-current="page"]') ?? box?.querySelector<HTMLElement>("a");
    moveV(row ?? null, true);
  }, [state]);

  // drag down from the top of the sheet to close (touch only); rubber band upward
  useEffect(() => {
    const g = grip.current;
    const sh = sheet.current;
    const sc = scrim.current;
    if (!g || !sh || !sc) return;
    let y0 = 0;
    let dy = 0;
    let last: { y: number; t: number }[] = [];
    let active = false;
    const down = (e: PointerEvent) => {
      if (e.pointerType !== "touch" || reduced()) return;
      active = true;
      y0 = e.clientY;
      dy = 0;
      last = [{ y: e.clientY, t: e.timeStamp }];
      g.setPointerCapture(e.pointerId);
      sh.style.transition = "none";
      sc.style.transition = "none";
    };
    const move = (e: PointerEvent) => {
      if (!active) return;
      const raw = e.clientY - y0;
      dy = raw > 0 ? raw : raw * 0.15;
      sh.style.transform = `translateY(${dy}px)`;
      sc.style.opacity = String(Math.max(0, 1 - dy / sh.offsetHeight));
      last.push({ y: e.clientY, t: e.timeStamp });
      last = last.filter((p) => e.timeStamp - p.t < 80);
    };
    const up = () => {
      if (!active) return;
      active = false;
      const first = last[0];
      const end = last[last.length - 1];
      const v = first && end && end.t > first.t ? (end.y - first.y) / (end.t - first.t) : 0;
      sh.style.transition = "";
      sc.style.transition = "";
      if (dy > sh.offsetHeight * 0.22 || v > 0.5) {
        sh.style.transform = "translateY(100%)";
        sc.style.opacity = "0";
        closeMenu();
      } else {
        sh.style.transform = "";
        sc.style.opacity = "";
      }
    };
    g.addEventListener("pointerdown", down);
    g.addEventListener("pointermove", move);
    g.addEventListener("pointerup", up);
    g.addEventListener("pointercancel", up);
    return () => {
      g.removeEventListener("pointerdown", down);
      g.removeEventListener("pointermove", move);
      g.removeEventListener("pointerup", up);
      g.removeEventListener("pointercancel", up);
    };
  }, [closeMenu]);
  // inline drag styles are cleared once the menu has fully closed
  useEffect(() => {
    if (state !== "closed") return;
    if (sheet.current) sheet.current.style.transform = "";
    if (scrim.current) scrim.current.style.opacity = "";
  }, [state]);

  const close = () => closeMenu(false);
  // stagger order follows the rising sheet, bottom up: the actions, the words, then the clip row
  const at = (i: number) => ({ "--i": i }) as CSSProperties;

  return (
    <>
      <a href={site.whatsapp.href} className={s.wa} data-tone={tone} target="_blank" rel="noopener" aria-label="WhatsApp Samra" data-tap>
        <WhatsAppGlyph className={s.waGlyph} />
      </a>
      <button
        ref={opener}
        type="button"
        className={s.menuBtn}
        data-tone={tone}
        aria-haspopup="dialog"
        aria-expanded={state !== "closed"}
        onClick={openMenu}
      >
        <span className={s.tl} aria-hidden="true" />
        Menu
      </button>

      <dialog ref={dialog} className={s.pm} data-state={state} aria-label="Menu">
        <div ref={scrim} className={s.scrim} onClick={() => closeMenu()} aria-hidden="true" />
        <div ref={sheet} className={s.sheet}>
          <div ref={grip} className={s.grip}>
            <span className={s.handle} aria-hidden="true" />
            <div className={s.top}>
              <Link href="/" className={s.brand} aria-label={`${site.name}, home`} onClick={close}>
                <Mark className={s.mark} />
                <span className={s.word}>{site.name}</span>
              </Link>
              <button type="button" className={s.closeBtn} onClick={() => closeMenu()}>
                <span className={s.tl} aria-hidden="true" />
                Close
              </button>
            </div>
          </div>

          <div className={s.body}>
            <ul className={s.strip} aria-label="Services">
              {services.map((sv, n) => {
                const pc = servicePiece[sv.slug];
                return (
                  <li key={sv.slug} className={s.in} style={at(1 + nav.length + n)}>
                    <Link href={`/services/${sv.slug}`} className={s.clip} onClick={close} data-tap>
                      {/* eslint-disable-next-line @next/next/no-img-element -- lab: small posters */}
                      <img src={pc.src} alt="" className={s.poster} data-whole={pc.whole || undefined} loading="lazy" />
                      <span>{sv.name}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            <nav ref={vnav} className={s.nav} aria-label="Main">
              <span className={s.vtrack} aria-hidden="true">
                <span ref={vph} className={s.vph} />
              </span>
              <ul className={s.links}>
                {nav.map((item, n) => (
                  <li key={item.href} className={s.in} style={at(nav.length - n)}>
                    <Link
                      href={item.href}
                      className={s.row}
                      aria-current={isCurrent(item.href) ? "page" : undefined}
                      onClick={close}
                      onPointerDown={(e) => moveV(e.currentTarget)}
                      onFocus={(e) => moveV(e.currentTarget)}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className={`${s.foot} ${s.in}`} style={at(0)}>
              <Link href="/contact" className={s.cta} onClick={close} data-tap>
                Start a project
              </Link>
              <a href={site.whatsapp.href} className={s.line} target="_blank" rel="noopener" data-tap>
                <WhatsAppGlyph className={s.lineGlyph} />
                WhatsApp
              </a>
              <CopyEmail rest="Copy email" showAddress={false} classes={{ root: s.copy, btn: s.copyBtn, tick: s.tick }} />
              <p className={s.addr}>{site.email}</p>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
