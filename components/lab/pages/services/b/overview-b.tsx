"use client";

// LAB ONLY. Services overview, direction B: "The channel".
// One screen, five channels. The five services are a list on the left (tabs); the right is a monitor showing the
// chosen service: its real work (the first reel playing muted), the one job, what's included, the starting price
// and the way into its page. Changing channel cuts the monitor on the brand angle. Desktop: pointing at a service
// switches after a short intent delay; click, tap and arrow keys switch too. Phone: the services are a swipe row of
// tabs over the monitor, and a sideways swipe on the monitor changes channel.
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { Media } from "../../work/shared/media";
import { overviewPicks, page, priceFor, services, short } from "../shared/data";
import { Close, Words, parts, useReveal } from "../shared/parts";
import s from "./b.module.css";

export function ServicesOverviewB() {
  const head = useRef<HTMLElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const timer = useRef<number | undefined>(undefined);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const [k, setK] = useState(0);
  const [hot, setHot] = useState(false);
  useReveal(head);

  const svc = services[k];
  const ex = overviewPicks[svc.slug];
  const price = priceFor(svc.slug);
  const live = ex.findIndex((x) => x.media.kind === "video");

  // keep the phone tab row's active tab in view
  useEffect(() => {
    const t = tabs.current[k];
    const row = t?.parentElement;
    if (t && row && row.scrollWidth > row.clientWidth) row.scrollTo({ left: t.offsetLeft - 20, behavior: "smooth" });
  }, [k]);

  const go = (n: number, focus = false) => {
    const i = (n + services.length) % services.length;
    setK(i);
    if (focus) tabs.current[i]?.focus();
  };
  const onKey = (e: KeyboardEvent) => {
    const map: Record<string, number> = { ArrowDown: k + 1, ArrowRight: k + 1, ArrowUp: k - 1, ArrowLeft: k - 1, Home: 0, End: services.length - 1 };
    if (e.key in map) { e.preventDefault(); go(map[e.key], true); }
  };
  const intent = (i: number) => (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setK(i), 140);
  };
  const down = (e: PointerEvent) => { if (e.pointerType !== "mouse") swipe.current = { x: e.clientX, y: e.clientY }; };
  const up = (e: PointerEvent) => {
    const st = swipe.current;
    swipe.current = null;
    if (!st) return;
    const dx = e.clientX - st.x, dy = e.clientY - st.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) go(k + (dx < 0 ? 1 : -1));
  };

  return (
    <>
      <header ref={head} className={s.head}>
        <div className={`${parts.wrap} ${s.headIn}`}>
          <h1 className={s.title}><Words text={page.title} /></h1>
          <p className={`${s.lead} ${parts.rise}`} style={{ "--r": 3 } as CSSProperties}>{page.lead}</p>
        </div>
      </header>

      <section className={`${parts.wrap} ${s.channel}`} aria-label="The five services">
        <div className={s.tabs} role="tablist" aria-orientation="vertical" aria-label="Services" onKeyDown={onKey} onPointerLeave={() => window.clearTimeout(timer.current)}>
          {services.map((x, i) => (
            <button
              key={x.slug}
              ref={(el) => { tabs.current[i] = el; }}
              type="button"
              role="tab"
              id={`svc-tab-${x.slug}`}
              aria-selected={k === i}
              aria-controls="svc-panel"
              tabIndex={k === i ? 0 : -1}
              className={s.tab}
              onClick={() => go(i)}
              onPointerEnter={intent(i)}
            >
              <span className={s.tabN}>{String(i + 1).padStart(2, "0")}</span>
              <span className={s.tabName}><span className={s.long}>{x.name}</span><span className={s.short}>{short[x.slug]}</span></span>
              {x.speciality && <span className={s.tabSpec}>Speciality</span>}
              <span className={s.tabBar} aria-hidden />
            </button>
          ))}
        </div>

        <div
          id="svc-panel"
          role="tabpanel"
          aria-labelledby={`svc-tab-${svc.slug}`}
          className={s.monitor}
          onPointerDown={down}
          onPointerUp={up}
          onPointerEnter={(e) => e.pointerType === "mouse" && setHot(true)}
          onPointerLeave={() => setHot(false)}
        >
          <div key={svc.slug} className={s.screen}>
            <ul className={s.reel} data-split={hot || undefined} aria-label={`Work for ${svc.name}`}>
              {ex.map((p, i) => (
                <li key={p.key} className={s.reelItem} style={{ "--i": i } as CSSProperties}>
                  <Media media={p.media} hover={i === live ? true : undefined} className={s.reelMedia} sizes="(max-width: 767px) 40vw, 220px" />
                </li>
              ))}
            </ul>
            <div className={s.copy}>
              <p className={s.promise}>{svc.promise}</p>
              <ul className={s.incs} aria-label="Included">
                {svc.includes.map((x) => <li key={x}>{x}</li>)}
              </ul>
              <div className={s.foot}>
                <p className={s.price} data-mock={price.mock}><span>From</span> {price.from} <span>{price.period}</span></p>
                <Link href={`/lab/services/${svc.slug}?v=b`} className={s.open} aria-label={`Open ${svc.name}`}>
                  <span className={s.openFill} aria-hidden />
                  <span className={s.openT}>Open the service page</span>
                </Link>
              </div>
            </div>
          </div>
          <p className={s.hint} aria-hidden>{k + 1} of {services.length}. Swipe for the next</p>
        </div>
      </section>
      <Close />
    </>
  );
}
