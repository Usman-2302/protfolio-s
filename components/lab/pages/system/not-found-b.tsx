"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { site } from "@/content/site";
import { projects } from "@/content/projects";
import { PrimaryCta, WhatsAppCta } from "@/components/lab/hero/cta";
import s from "./not-found-b.module.css";

// 404, direction B "Missing clip": the site as a timeline of her real clips, with one empty slot where this
// page should be. The red playhead is parked in the gap; pointing at (or focusing) a clip glides it there.
const posters = projects.flatMap((p) => p.media).flatMap((m) => ("poster" in m && m.poster ? [m.poster] : []));
const clips = [
  { href: "/lab", label: "Home", poster: posters[1] },
  { href: "/lab/work", label: "Work", poster: posters[3] },
  null, // the missing clip
  { href: "/lab/services", label: "Services", poster: posters[6] },
  { href: "/lab/pricing", label: "Pricing", poster: posters[4] },
  { href: "/lab/about", label: "About", poster: posters[0] },
];

export function NotFoundB() {
  const track = useRef<HTMLOListElement>(null);
  const gap = useRef<HTMLLIElement>(null);
  const [x, setX] = useState<number | null>(null);
  const aim = (el: HTMLElement | null) => {
    if (!el || !track.current) return;
    setX(el.offsetLeft + el.offsetWidth / 2);
  };

  return (
    <section className={s.page} aria-labelledby="nf-b">
      <div className={s.head}>
        <p className={s.tc} aria-hidden>
          <span>00:04:04</span> no clip at this point
        </p>
        <h1 id="nf-b" className={s.title}>Nothing at this point in the timeline</h1>
        <p className={s.lead}>The link may be old, or the page has moved. Pick a clip on either side of the gap.</p>
      </div>

      <div className={s.timeline}>
        <div className={s.ruler} aria-hidden>{Array.from({ length: 48 }, (_, i) => <span key={i} />)}</div>
        <ol ref={track} className={s.track} onPointerLeave={() => setX(null)}>
          {clips.map((c, i) =>
            c ? (
              <li key={c.href} className={s.slot}>
                <Link
                  href={c.href}
                  className={s.clip}
                  onPointerEnter={(e) => aim(e.currentTarget.parentElement)}
                  onFocus={(e) => aim(e.currentTarget.parentElement)}
                  onBlur={() => setX(null)}
                >
                  <span className={s.film} style={{ backgroundImage: `url(${c.poster})` }} aria-hidden />
                  <span className={s.name}>{c.label}</span>
                </Link>
              </li>
            ) : (
              <li key={`gap-${i}`} ref={gap} className={`${s.slot} ${s.gap}`} aria-label="Missing page">
                <span className={s.gapCode} aria-hidden>404</span>
              </li>
            ),
          )}
          <span
            className={s.playhead}
            data-moved={x !== null || undefined}
            style={x !== null ? { left: x } : undefined}
            aria-hidden
          />
        </ol>
      </div>

      <div className={s.ctas}>
        <PrimaryCta href="/contact">Start a project</PrimaryCta>
        <WhatsAppCta href={site.whatsapp.href}>WhatsApp me</WhatsAppCta>
      </div>
    </section>
  );
}
