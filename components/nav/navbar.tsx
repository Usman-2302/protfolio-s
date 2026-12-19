"use client";

// Navbar direction B, "Index" (Round 2, research/lab/NAVBAR-FOOTER.md). Words lead, the work answers: Services opens
// as an editorial index of the five services set large; the one you point at gets a cut-red tab and its promise,
// and its real reel plays through the S frame itself (the mark's two halves as a window). In the bar a red
// playhead on the bottom track marks the active page and glides to what you point at. Over ink chapters the bar
// turns ink. Phone: the shared bottom-sheet menu.
// 2026-12-19 owner picked B and asked for A's good parts: from A, the wordmark folds into the mark once you are
// deep in a page (unfolds on hover or focus), and each index row carries its real poster, as A's contact sheet did.
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Mark } from "@/components/mark";
import { site, nav } from "@/content/site";
import { services } from "@/content/services";
import { packages } from "@/content/mock";
import { Chevron, serviceLine, serviceReel } from "./shared";
import { useBar, useCurrent, useDropdown, useTapStates } from "./use-nav";
import { NavCta } from "./nav-cta";
import { HoverReel } from "./reel";
import { PhoneMenu } from "./phone-menu";
import s from "./navbar.module.css";

// the S window: the mark's halves (brand/mark.svg geometry, slipped 2.2 units) as one clip path at width W
const UPPER = [[0, 0], [90, 0], [90, 40], [41.25, 40], [30, 60], [54.05, 60], [31.55, 100], [0, 100]];
const LOWER = [[90, 160], [0, 160], [0, 120], [48.75, 120], [60, 100], [35.95, 100], [58.45, 60], [90, 60]];
const W = 204;
const k = W / 90;
const poly = (pts: number[][], dx: number, dy: number) => "M" + pts.map(([x, y]) => `${((x + dx) * k).toFixed(2)},${((y + dy) * k).toFixed(2)}`).join("L") + "Z";
const S_PATH = `path("${poly(UPPER, -1.08, 1.92)}${poly(LOWER, 1.08, -1.92)}")`;

function placeHead(p: HTMLElement | null, box: Element | null, el: Element | null, instant = false) {
  if (!p || !box) return;
  if (!el) {
    p.style.opacity = "0";
    return;
  }
  const a = el.getBoundingClientRect();
  const b = box.getBoundingClientRect();
  const pad = 14;
  if (instant) p.style.transition = "none";
  p.style.opacity = "1";
  p.style.transform = `translateX(${a.left - b.left + pad}px) scaleX(${a.width - pad * 2})`;
  if (instant) requestAnimationFrame(() => (p.style.transition = ""));
}

export function Navbar() {
  const bar = useRef<HTMLElement>(null);
  const keep = useRef(false);
  const { open, close, li, btn, panel, liProps, btnProps, panelProps } = useDropdown();
  useEffect(() => {
    keep.current = open;
  }, [open]);
  const { hidden, scrolled, deep, tone } = useBar(bar, keep);
  const isCurrent = useCurrent();
  const [on, setOn] = useState(0);
  useTapStates(bar, s.tapped);
  const from = packages[0]; // mock: true (content/mock.ts)

  // the playhead: rests under the active page, glides to the link pointed at or focused, returns after a pause
  const links = useRef<HTMLUListElement>(null);
  const ph = useRef<HTMLSpanElement>(null);
  const back = useRef(0);
  const box = () => bar.current?.querySelector(`.${s.inner}`) ?? null;
  const home = () => links.current?.querySelector('[aria-current="page"]') ?? null;
  const place = (el: Element | null) => placeHead(ph.current, box(), el);
  useEffect(() => {
    const go = () => placeHead(ph.current, bar.current?.querySelector(`.${s.inner}`) ?? null, links.current?.querySelector('[aria-current="page"]') ?? null, true);
    document.fonts.ready.then(go);
    window.addEventListener("resize", go);
    const t = back;
    return () => {
      window.removeEventListener("resize", go);
      clearTimeout(t.current);
    };
  }, []);
  const aim = (e: { currentTarget: Element }) => {
    clearTimeout(back.current);
    place(e.currentTarget);
  };

  return (
    <header ref={bar} className={s.bar} data-hidden={hidden || undefined} data-scrolled={scrolled || undefined} data-deep={deep || undefined} data-tone={tone}>
      <div className={s.inner}>
        <Link href="/" className={s.brand} aria-label={`${site.name}, home`} data-tap>
          <span id="nav-mark" className={s.markBox}>
            <Mark className={s.mark} />
          </span>
          <span className={s.word} aria-hidden>
            {site.name}
          </span>
        </Link>

        <nav className={s.links} aria-label="Main">
          <ul
            ref={links}
            className={s.list}
            onPointerLeave={() => {
              back.current = window.setTimeout(() => !keep.current && place(home()), 300);
            }}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) place(home());
            }}
          >
            {nav.map((item) =>
              "children" in item ? (
                <li key={item.href} ref={li} className={s.dd} data-open={open || undefined} {...liProps}>
                  <button ref={btn} className={s.nl} {...btnProps} aria-current={isCurrent(item.href) ? "page" : undefined} onPointerEnter={aim} onFocus={aim}>
                    {item.label}
                    <Chevron className={s.chev} />
                  </button>
                  <div ref={panel} className={s.panel} data-open={open || undefined} {...panelProps}>
                    <ul className={s.index}>
                      {services.map((sv, i) => (
                        <li key={sv.slug} className={s.item} data-on={on === i || undefined}>
                          <Link href={`/services/${sv.slug}`} className={s.row} onPointerEnter={() => setOn(i)} onFocus={() => setOn(i)} onClick={close} data-tap>
                            <span className={s.tab} aria-hidden />
                            <span className={s.n}>{sv.name}</span>
                            <span className={s.p}>{serviceLine[sv.slug]}</span>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img className={s.thumb} src={serviceReel[sv.slug].poster} alt="" loading="lazy" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <div className={s.side}>
                      <span className={s.win} style={{ width: W, clipPath: S_PATH }} aria-hidden>
                        {services.map((sv, i) => (
                          <HoverReel key={sv.slug} reel={serviceReel[sv.slug]} playing={open && on === i} className={on === i ? s.shown : s.gone} />
                        ))}
                      </span>
                      <p className={s.cap}>{serviceReel[services[on].slug].title}</p>
                    </div>
                    <div className={s.foot}>
                      <p className={s.price}>
                        Packages from <strong>{from.price}</strong> {from.period}
                      </p>
                      <span className={s.footLinks}>
                        <Link href="/pricing" className={s.ul} onClick={close} data-tap>
                          See pricing
                        </Link>
                        <Link href="/services" className={s.ul} onClick={close} data-tap>
                          All services
                        </Link>
                      </span>
                    </div>
                  </div>
                </li>
              ) : (
                <li key={item.href}>
                  <Link href={item.href} className={s.nl} aria-current={isCurrent(item.href) ? "page" : undefined} onPointerEnter={aim} onFocus={aim} data-tap>
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>
        <span ref={ph} className={s.ph} aria-hidden />

        <span className={s.cta}>
          <NavCta href="/contact" tone={tone}>
            Start a project
          </NavCta>
        </span>
        <PhoneMenu tone={tone} isCurrent={isCurrent} />
      </div>
    </header>
  );
}
