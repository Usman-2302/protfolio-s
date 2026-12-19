"use client";

// About shared parts: the marked story slot, the tool mark, and re-exports of the entrance family and
// the closing call to action.
import type { CSSProperties } from "react";
import type { Tool } from "@/content/tools";
import { Close } from "@/components/pages/services/parts";
import { Words, parts, useReveal } from "@/components/pages/work/parts";
import s from "./parts.module.css";

export { Close, Words, parts, useReveal };

/** A part of her story the repo cannot tell: visible in the lab as a marked slot, never filled with invention. */
const clean = (t: string) => t.replace(/ To (write|confirm) with Samra\.$/, "");

export function SlotNote({ text, items, className, style }: { text?: string; items?: string[]; className?: string; style?: CSSProperties }) {
  if (items) {
    return (
      <div className={`${s.slot} ${className ?? ""}`} style={style} data-slot>
        <span className={s.slotK}>To write with Samra</span>
        <ol className={s.slotList}>{items.map((x) => <li key={x}>{clean(x)}</li>)}</ol>
      </div>
    );
  }
  return (
    <p className={`${s.slot} ${className ?? ""}`} style={style} data-slot>
      <span className={s.slotK}>To write with Samra</span>
      {clean(text ?? "")}
    </p>
  );
}

export function Mark({ t, size = 22, tone = "ink" }: { t: Tool; size?: number; tone?: "ink" | "paper" }) {
  return t.logo ? (
    <span className={s.mark} data-tone={tone} style={{ width: size, height: size, maskImage: `url(${t.logo})`, WebkitMaskImage: `url(${t.logo})` }} aria-hidden />
  ) : (
    <span className={s.markType} data-tone={tone} style={{ height: size }} aria-hidden>{t.name}</span>
  );
}
