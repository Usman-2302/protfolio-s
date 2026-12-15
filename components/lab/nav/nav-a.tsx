"use client";

// Navbar direction A, "Contact sheet" (Round 2, research/lab/NAVBAR-FOOTER.md). Pictures lead: Services opens as
// a sheet of five 9:16 frames, one per service, and the one you point at plays her real reel with a cut-red
// playhead. The active page carries a cut tab; on scroll the wordmark folds into the mark and unfolds on hover.
// Over ink chapters the bar turns ink. Phone: the shared bottom-sheet menu.
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Mark } from "@/components/mark";
import { site, nav } from "@/content/site";
import { services } from "@/content/services";
import { packages } from "@/content/mock";
import { Chevron, serviceLine, serviceReel } from "./shared";
import { useBar, useCurrent, useDropdown, useTapStates } from "./use-nav";
import { NavCta } from "./nav-cta";
import { HoverReel } from "./reel";
import { PhoneMenu } from "./phone-menu";
import s from "./nav-a.module.css";

export function NavA() {
  const bar = useRef<HTMLElement>(null);
  const keep = useRef(false);
  const { open, close, li, btn, panel, liProps, btnProps, panelProps } = useDropdown();
  useEffect(() => {
    keep.current = open;
  }, [open]);
  const { hidden, scrolled, deep, tone } = useBar(bar, keep);
  const isCurrent = useCurrent();
  const [on, setOn] = useState(-1);
  useTapStates(bar, s.tapped);
  const from = packages[0]; // mock: true (content/mock.ts)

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
          <ul className={s.list}>
            {nav.map((item) =>
              "children" in item ? (
                <li key={item.href} ref={li} className={s.dd} data-open={open || undefined} {...liProps}>
                  <button ref={btn} className={s.nl} {...btnProps}>
                    <span className={s.t}>{item.label}</span>
                    <Chevron className={s.chev} />
                  </button>
                  <div ref={panel} className={s.sheet} data-open={open || undefined} {...panelProps} onPointerLeave={() => setOn(-1)}>
                    <div className={s.sheetIn}>
                      <ul className={s.cols}>
                        {services.map((sv, i) => (
                          <li key={sv.slug} className={s.col} data-on={on === i || undefined} style={{ "--i": i } as CSSProperties}>
                            <Link
                              href={`/services/${sv.slug}`}
                              className={s.card}
                              onPointerEnter={() => setOn(i)}
                              onFocus={() => setOn(i)}
                              onBlur={() => setOn(-1)}
                              onClick={close}
                              data-tap
                            >
                              <HoverReel reel={serviceReel[sv.slug]} playing={open && on === i} />
                              <span className={s.name}>{sv.name}</span>
                            </Link>
                            <p className={s.promise}>{serviceLine[sv.slug]}</p>
                          </li>
                        ))}
                      </ul>
                      <div className={s.lead}>
                        <p className={s.leadLine}>Point at a service to see her work for it.</p>
                        <p className={s.price}>
                          Packages from <strong>{from.price}</strong> {from.period}
                        </p>
                        <Link href="/pricing" className={s.ul} onClick={close} data-tap>
                          See pricing
                        </Link>
                        <Link href="/services" className={s.ul} onClick={close} data-tap>
                          All services
                        </Link>
                      </div>
                    </div>
                  </div>
                </li>
              ) : (
                <li key={item.href}>
                  <Link href={item.href} className={s.nl} aria-current={isCurrent(item.href) ? "page" : undefined} data-tap>
                    <span className={s.t}>{item.label}</span>
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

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
