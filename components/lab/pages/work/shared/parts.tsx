"use client";

// LAB ONLY. Pieces both Work directions share: the entrance family (masked word rise, short content rise), the
// service filter (toggle buttons with counts; the active state slides on the cut), the layout change on filter
// (FLIP: kept items glide to their new place, new ones rise in), and the closing call to action.
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";
import { PrimaryCta, WhatsAppCta } from "@/components/lab/hero/cta";
import { site } from "@/content/site";
import { page, type Filter } from "./data";
import s from "./parts.module.css";

export { s as parts };

const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const ms = (name: string) => parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name)) || 0;
const curve = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim() || "ease";

/** Entrance once at 15% in view; hidden only after script arms it. */
export function useReveal(ref: RefObject<HTMLElement | null>, threshold = 0.15) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.dataset.in = ""; io.disconnect(); } }, { threshold });
    el.dataset.armed = "";
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold]);
}

export function Words({ text }: { text: string }) {
  return (
    <span aria-label={text} role="text">
      {text.split(" ").map((w, i) => (
        <span key={i}>
          <span className={s.wm} aria-hidden><span className={s.w} style={{ "--i": i } as CSSProperties}>{w}</span></span>{" "}
        </span>
      ))}
    </span>
  );
}

/**
 * FLIP on filter: call `capture()` before the state change; after render, items with [data-key] that stayed
 * glide from their old box (polite, out curve); items that are new rise 16px and fade in (enter, 30ms apart).
 */
export function useFlip(root: RefObject<HTMLElement | null>, dep: unknown) {
  const before = useRef<Map<string, DOMRect> | null>(null);
  const capture = () => {
    const m = new Map<string, DOMRect>();
    root.current?.querySelectorAll<HTMLElement>("[data-key]").forEach((el) => m.set(el.dataset.key!, el.getBoundingClientRect()));
    before.current = m;
  };
  useLayoutEffect(() => {
    const prev = before.current;
    before.current = null;
    if (!prev || !root.current || still()) return;
    const dur = ms("--dur-polite"), enter = ms("--dur-enter"), step = ms("--stagger-list");
    let n = 0;
    root.current.querySelectorAll<HTMLElement>("[data-key]").forEach((el) => {
      const was = prev.get(el.dataset.key!);
      const now = el.getBoundingClientRect();
      if (was) {
        const dx = was.left - now.left, dy = was.top - now.top;
        if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
        el.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }], { duration: dur, easing: curve("--ease-out") });
      } else {
        el.animate([{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }], { duration: enter, delay: Math.min(n++, 8) * step, easing: curve("--ease-out"), fill: "backwards" });
      }
    });
  }, [dep, root]);
  return capture;
}

/** The filter: one row of toggle buttons with counts. Phone: a swipe row the thumb reaches. */
export function FilterBar({ items, value, onChange, label = "Filter work by service" }: {
  items: { id: Filter; label: string; n: number }[];
  value: Filter;
  onChange: (f: Filter) => void;
  label?: string;
}) {
  return (
    <div className={s.filter} role="group" aria-label={label}>
      {items.map((it) => (
        <button key={it.id} type="button" className={s.chip} aria-pressed={value === it.id} disabled={it.n === 0} onClick={() => onChange(it.id)}>
          <span className={s.chipFill} aria-hidden />
          <span className={s.chipLabel}>{it.label}</span>
          <span className={s.chipN}>{it.n}</span>
        </button>
      ))}
    </div>
  );
}

/** A live line that says what the filter shows, for screen readers and as a quiet visible count. */
export function Showing({ text }: { text: string }) {
  return <p className={s.showing} aria-live="polite">{text}</p>;
}

export function Close() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);
  return (
    <section ref={root} className={s.close} aria-labelledby="work-close-h">
      <div className={s.wrap}>
        <h2 id="work-close-h" className={s.closeH}><Words text={page.closeTitle} /></h2>
        <div className={`${s.closeSide} ${s.rise}`}>
          <p className={s.closeLead}>{page.closeLead}</p>
          <div className={s.btns}>
            <PrimaryCta href="/contact">Start a project</PrimaryCta>
            <WhatsAppCta href={site.whatsapp.href}>WhatsApp me</WhatsAppCta>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Phone: once the filter has scrolled away and the work is on screen, the same filter floats at the bottom,
 * where the thumb is. Desktop: never shown (the filter sits under the title and the list is short to scan).
 */
export function useDock(head: RefObject<HTMLElement | null>, list: RefObject<HTMLElement | null>) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const h = head.current, l = list.current;
    if (!h || !l) return;
    let headGone = false, listIn = false;
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (e.target === h) headGone = !e.isIntersecting && e.boundingClientRect.top < 0;
        if (e.target === l) listIn = e.isIntersecting;
      });
      setShow(headGone && listIn);
    }, { rootMargin: "0px 0px -20% 0px" });
    io.observe(h);
    io.observe(l);
    return () => io.disconnect();
  }, [head, list]);
  return show;
}

export function Dock({ show, children }: { show: boolean; children: ReactNode }) {
  return (
    <div className={s.dock} data-show={show || undefined} inert={!show}>
      {children}
    </div>
  );
}
