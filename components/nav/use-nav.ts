"use client";

// behaviour shared by navbar A and B (web-platform layer rules L1, L5, L6; V3).
import { useCallback, useEffect, useId, useRef, useState, type FocusEvent, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent, type RefObject } from "react";
import { usePathname } from "next/navigation";
import { finePointer, reduced } from "./shared";

export type Tone = "paper" | "ink";

/** Reads the colour of whatever sits under the bar, so the bar can turn ink over dark chapters. */
function toneUnder(bar: HTMLElement): Tone {
  const h = bar.offsetHeight;
  for (const x of [innerWidth * 0.25, innerWidth * 0.75]) {
    const stack = document.elementsFromPoint(x, h / 2);
    for (const el of stack) {
      if (bar.contains(el) || el.closest("dialog")) continue;
      let n: Element | null = el;
      while (n) {
        const m = getComputedStyle(n).backgroundColor.match(/rgba?\(([\d.]+),?\s*([\d.]+),?\s*([\d.]+)(?:,?\s*\/?\s*([\d.]+))?/);
        if (m && (m[4] === undefined || +m[4] >= 0.5)) {
          const [r, g, b] = [+m[1], +m[2], +m[3]];
          if (0.2126 * r + 0.7152 * g + 0.0722 * b < 110) return "ink";
          break;
        }
        n = n.parentElement;
      }
      break;
    }
  }
  return "paper";
}

/** Hides on scroll down, returns on scroll up (never while focus or an open panel is inside), and tracks the tone below. */
export function useBar(bar: RefObject<HTMLElement | null>, keep: RefObject<boolean>) {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [deep, setDeep] = useState(false);
  const [tone, setTone] = useState<Tone>("paper");
  useEffect(() => {
    let last = window.scrollY;
    let raf = 0;
    const read = () => {
      raf = 0;
      const el = bar.current;
      if (!el) return;
      const y = window.scrollY;
      const d = y - last;
      setScrolled(y > 8);
      setDeep(y > 240);
      if (keep.current || el.contains(document.activeElement)) setHidden(false);
      else if (y > 120 && d > 4) setHidden(true);
      else if (d < -4 || y <= 120) setHidden(false);
      if (Math.abs(d) > 4) last = y;
      setTone(toneUnder(el));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    on();
    // keyboard focus arriving in a hidden bar (Tab wrapping from the page end) brings it back
    const el = bar.current;
    el?.addEventListener("focusin", on);
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      el?.removeEventListener("focusin", on);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [bar, keep]);
  return { hidden, scrolled, deep, tone };
}

/** Disclosure dropdown: click / Enter / Space toggle; hover opens after 90ms on fine pointers, closes 240ms after
 *  leaving; ArrowDown opens and focuses the first link; arrows move; Escape closes and returns focus; an outside press
 *  or focus leaving closes. */
export function useDropdown() {
  const id = useId();
  const [open, setOpen] = useState(false);
  const li = useRef<HTMLLIElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const tIn = useRef(0);
  const tOut = useRef(0);
  const links = () => Array.from(panel.current?.querySelectorAll<HTMLAnchorElement>("a") ?? []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || e.isComposing) return;
      e.preventDefault();
      const had = li.current?.contains(document.activeElement);
      setOpen(false);
      if (had) btn.current?.focus();
    };
    const onDown = (e: PointerEvent) => {
      if (!li.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);
  useEffect(() => () => {
    clearTimeout(tIn.current);
    clearTimeout(tOut.current);
  }, []);

  const liProps = {
    onPointerEnter: (e: RPointerEvent) => {
      if (e.pointerType !== "mouse" || !finePointer()) return;
      clearTimeout(tOut.current);
      tIn.current = window.setTimeout(() => setOpen(true), 90);
    },
    onPointerLeave: (e: RPointerEvent) => {
      if (e.pointerType !== "mouse") return;
      clearTimeout(tIn.current);
      tOut.current = window.setTimeout(() => setOpen(false), 240);
    },
    onBlur: (e: FocusEvent) => {
      if (!li.current?.contains(e.relatedTarget as Node | null)) setOpen(false);
    },
  };
  const btnProps = {
    type: "button" as const,
    "aria-expanded": open,
    "aria-controls": id,
    onClick: () => setOpen((o) => !o),
    onKeyDown: (e: RKeyboardEvent) => {
      if (e.key !== "ArrowDown") return;
      e.preventDefault();
      setOpen(true);
      requestAnimationFrame(() => requestAnimationFrame(() => links()[0]?.focus()));
    },
  };
  const panelProps = {
    id,
    onKeyDown: (e: RKeyboardEvent) => {
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      e.preventDefault();
      const list = links();
      const i = list.indexOf(document.activeElement as HTMLAnchorElement);
      const n = e.key === "ArrowDown" ? (i + 1) % list.length : (i - 1 + list.length) % list.length;
      list[n]?.focus();
    },
  };
  return { open, close: () => setOpen(false), li, btn, panel, liProps, btnProps, panelProps };
}

export type MenuState = "closed" | "in" | "out";

/** Full-screen phone menu on <dialog>: showModal gives the inert page and Escape; open and close are animated. */
export function useMenu(openMs = 520, closeMs = 380) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const [state, setState] = useState<MenuState>("closed");
  const busy = useRef(false);
  const timer = useRef(0);

  const lock = (v: boolean) => {
    document.documentElement.style.overflow = v ? "hidden" : "";
  };
  const openMenu = useCallback(() => {
    const d = dialog.current;
    if (!d || d.open || busy.current) return;
    busy.current = true;
    d.showModal();
    lock(true);
    requestAnimationFrame(() => requestAnimationFrame(() => setState("in")));
    timer.current = window.setTimeout(() => (busy.current = false), reduced() ? 0 : openMs);
  }, [openMs]);
  const closeMenu = useCallback(
    (returnFocus = true) => {
      const d = dialog.current;
      if (!d || !d.open) return;
      clearTimeout(timer.current);
      busy.current = true;
      setState("out");
      timer.current = window.setTimeout(
        () => {
          d.close();
          lock(false);
          setState("closed");
          busy.current = false;
          if (returnFocus) opener.current?.focus({ preventScroll: true });
        },
        reduced() ? 0 : closeMs,
      );
    },
    [closeMs],
  );

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    const onCancel = (e: Event) => {
      e.preventDefault();
      closeMenu();
    };
    d.addEventListener("cancel", onCancel);
    const wide = window.matchMedia("(min-width: 961px)");
    const onWide = () => {
      if (wide.matches && d.open) {
        d.close();
        lock(false);
        setState("closed");
        busy.current = false;
      }
    };
    wide.addEventListener("change", onWide);
    return () => {
      d.removeEventListener("cancel", onCancel);
      wide.removeEventListener("change", onWide);
      clearTimeout(timer.current);
      // leaving the page (a menu link) cancels the close timer above: close now, or the modal dialog stays in the
      // top layer and the next page is inert to every tap (bug, 2026-12-19)
      if (d.open) d.close();
      busy.current = false;
      lock(false);
    };
  }, [closeMenu]);

  return { dialog, opener, state, openMenu, closeMenu };
}

/** Tap version of every hover: a touch press shows the hover state while the finger is down, plus a short hold. */
export function useTapStates(root: RefObject<HTMLElement | null>, cls: string) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const on = (e: PointerEvent) => {
      if (e.pointerType !== "touch") return;
      const t = (e.target as Element).closest<HTMLElement>("[data-tap]");
      if (!t) return;
      t.classList.add(cls);
      const off = () => window.setTimeout(() => t.classList.remove(cls), 260);
      t.addEventListener("pointerup", off, { once: true });
      t.addEventListener("pointercancel", off, { once: true });
    };
    el.addEventListener("pointerdown", on);
    return () => el.removeEventListener("pointerdown", on);
  }, [root, cls]);
}

/** Which nav item is the current page: a case (/work/...) counts as Work, a service page as Services; Home marks none. */
export function useCurrent() {
  const path = usePathname() ?? "/";
  return (href: string) => href !== "/" && (path === href || path.startsWith(href + "/"));
}
