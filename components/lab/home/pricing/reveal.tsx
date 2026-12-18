"use client";

// LAB ONLY. The site's one entrance family for the pricing, testimonials and tools sections (MOTION.md):
// heading words rise from 105% inside a clip (800ms, 45ms apart); content rises 16px and fades (600ms).
// Once, at 15% in view. Hidden only after script arms the section, so nothing waits without JS.
import { useEffect, useRef, type CSSProperties } from "react";
import s from "./reveal.module.css";

export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.dataset.in = "";
        io.disconnect();
      },
      { threshold: 0.15 },
    );
    el.dataset.armed = "";
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

/** A heading whose words rise in a clip. The heading keeps its full text as its accessible name. */
export function Words({ text, as: Tag = "h2", className, id }: { text: string; as?: "h2" | "h3" | "p"; className?: string; id?: string }) {
  return (
    <Tag className={className} id={id} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={i}>
          <span className={s.clip} aria-hidden>
            <span className={s.word} style={{ "--i": i } as CSSProperties}>
              {w}
            </span>
          </span>{" "}
        </span>
      ))}
    </Tag>
  );
}

/** Content that rises 16px and fades in; `step` orders it after the heading. */
export const rise = s.rise;
export const riseStyle = (step: number) => ({ "--step": step }) as CSSProperties;
