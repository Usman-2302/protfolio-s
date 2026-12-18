"use client";

// LAB ONLY: copy the email address with honest states. "Copied" only after the clipboard says yes; if it refuses,
// the address is selected and the message says how to copy it by hand.
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { Tick } from "@/components/lab/nav/shared";
import { reduced } from "@/components/lab/nav/shared";

type Classes = { root?: string; addr?: string; btn?: string; tick?: string; msg?: string };

/** The copy glyph: two frames, the front one with the brand's 10px-corner feel at icon size, 2px stroke. */
function CopyGlyph({ className }: { className?: string }) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <rect x="6" y="2.5" width="9.5" height="11" rx="2" />
      <path d="M12 15.5H4.5a2 2 0 0 1-2-2V6" />
    </svg>
  );
}

export function CopyEmail({ classes = {}, rest = "Copy", showAddress = true, iconOnly = false }: { classes?: Classes; rest?: string; showAddress?: boolean; iconOnly?: boolean }) {
  const [state, setState] = useState<"" | "copied" | "failed">("");
  const addr = useRef<HTMLAnchorElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const timer = useRef(0);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (!reduced()) label.current?.animate([{ transform: "translateY(60%)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 330, easing: "cubic-bezier(.16,1,.3,1)" });
  }, [state]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(site.email);
      setState("copied");
    } catch {
      setState("failed");
      if (addr.current) {
        const r = document.createRange();
        r.selectNodeContents(addr.current);
        const s = window.getSelection();
        s?.removeAllRanges();
        s?.addRange(r);
      }
    }
    timer.current = window.setTimeout(() => setState(""), 2600);
  };

  const msg = state === "copied" ? "Email address copied" : state === "failed" ? "Could not copy. The address is selected: press Ctrl+C or Cmd+C" : "";
  return (
    <div className={classes.root}>
      <a ref={addr} className={showAddress ? classes.addr : "sr-only"} href={`mailto:${site.email}`} data-tap>
        {site.email.split("@")[0]}
        <wbr />@{site.email.split("@")[1]}
      </a>
      <button type="button" className={classes.btn} data-state={state || undefined} data-icon={iconOnly || undefined} onClick={copy} aria-label="Copy email address" title={iconOnly ? "Copy email address" : undefined} data-tap>
        {state === "copied" ? <Tick className={classes.tick} /> : <CopyGlyph />}
        {!iconOnly && (
          <span ref={label} style={{ display: "inline-block" }}>
            {state === "copied" ? "Copied" : state === "failed" ? "Select it" : rest}
          </span>
        )}
      </button>
      <span className={classes.msg ?? "sr-only"} aria-live="polite">
        {msg}
      </span>
    </div>
  );
}
