"use client";

// LAB ONLY. Case page, direction B: "The edit". The case reads like one of her edits (film-title craft; Locomotive's
// numbered slider; Instrument's impact numbers).
// 1. Title card on paper: client, title, the spec line; the hero piece cuts in out of the mark's slot (the big move).
// 2. The brief and what she did, side by side, like a cue sheet.
// 3. The pieces on a timeline in the client's deep colour (the page's one dark chapter): desktop pins it and the
//    scroll runs the strip sideways under a red playhead, with a ruler and a live "03 / 09" counter (scroll-driven:
//    the case is a sequence). Phone: the same strip as a swipe row; the ruler and counter follow the thumb.
//    Reduced motion: no pin, the swipe row everywhere.
// 4. End card: the numbers (mock, flagged in data) and the credits. 5. Next clip, and start a project.
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { site } from "@/content/site";
import { PrimaryCta, WhatsAppCta } from "@/components/lab/hero/cta";
import { useTapStates } from "@/components/lab/nav/use-nav";
import { Count, reduced, useCount } from "@/components/lab/home/services/kit";
import type { Media } from "@/content/types";
import { HeroPiece, Piece, Words, getCase, kindLabel, pieceLine, poster, rise, step, tone, useEntrance } from "../shared";
import s from "./case-b.module.css";

const num = (m: Media) => {
  const [w, h] = m.format.split(":").map(Number);
  return w / h;
};
const pad = (n: number) => String(n).padStart(2, "0");

export function CaseB({ slug }: { slug: string }) {
  const c = getCase(slug);
  const { project: p, extra, next, nextExtra } = c;
  const v = useSearchParams().get("v");
  const root = useRef<HTMLElement>(null);
  const endRef = useRef<HTMLElement>(null);
  const sec = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const [at, setAt] = useState(0);
  const [pinned, setPinned] = useState(false);
  const counts = useCount(endRef);
  useEntrance(root, (id) => id === "b-end" && counts.go());
  useTapStates(root, s.tapped);

  // the timeline: pinned and scroll-run on a wide fine-pointer screen, a swipe row otherwise
  useEffect(() => {
    const el = sec.current;
    const tr = track.current;
    if (!el || !tr) return;
    const mq = window.matchMedia("(min-width: 960px) and (hover: hover) and (pointer: fine)");
    let dist = 0;
    let raf = 0;
    let pin = false;
    const items = () => [...tr.querySelectorAll<HTMLElement>("[data-piece]")];
    // the piece under the playhead (the strip's left padding line) is the current one
    const padL = () => parseFloat(getComputedStyle(tr).paddingLeft);
    const pick = () => {
      const head = el.getBoundingClientRect().left + padL() + 1;
      let k = 0;
      items().forEach((it, i) => {
        if (it.getBoundingClientRect().left <= head + it.offsetWidth * 0.5) k = i;
      });
      setAt(k);
    };
    const tick = () => {
      raf = 0;
      if (pin) {
        const r = el.getBoundingClientRect();
        const prog = Math.min(1, Math.max(0, -r.top / Math.max(1, dist)));
        tr.style.transform = `translate3d(${(-prog * dist).toFixed(1)}px, 0, 0)`;
        el.style.setProperty("--x", `${(-prog * dist).toFixed(1)}px`);
        pick();
      } else {
        el.style.setProperty("--x", `${-tr.scrollLeft}px`);
        pick();
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const layout = () => {
      pin = mq.matches && !reduced();
      tr.style.transform = "";
      const last = items().at(-1);
      // room after the last piece, so every piece can reach the playhead (an edit's timeline runs past its last clip)
      if (last) tr.style.paddingRight = `${Math.max(padL(), tr.clientWidth - last.offsetWidth - padL())}px`;
      dist = pin && last ? Math.max(0, last.offsetLeft - padL()) : 0;
      if (pin && dist < 8) pin = false;
      setPinned(pin);
      el.style.setProperty("--dist", `${dist}px`);
      tick();
    };
    layout();
    window.addEventListener("scroll", onScroll, { passive: true });
    tr.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", layout);
    mq.addEventListener("change", layout);
    // keyboard on the pinned strip: bring the focused piece under the playhead by scrolling the page
    const focus = (e: FocusEvent) => {
      if (!pin) return;
      const it = (e.target as HTMLElement).closest<HTMLElement>("[data-piece]");
      if (!it) return;
      // after the browser's own focus scroll has run
      requestAnimationFrame(() => {
        tr.scrollLeft = 0;
        const top = el.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: top + Math.min(dist, it.offsetLeft - padL()) + 1, behavior: "auto" });
      });
    };
    tr.addEventListener("focusin", focus);
    return () => {
      window.removeEventListener("scroll", onScroll);
      tr.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", layout);
      mq.removeEventListener("change", layout);
      tr.removeEventListener("focusin", focus);
      cancelAnimationFrame(raf);
    };
  }, []);

  const hero = p.media[extra.hero];
  const cur = p.media[at];
  const formats = [...new Set(p.media.map((m) => m.format))].join(", ");
  const langs = [...new Set(p.media.map((m) => (m.kind === "video" ? m.language : undefined)).filter(Boolean))].join(", ");
  const ask = `${site.whatsapp.href.split("?")[0]}?text=${encodeURIComponent(`Hi Samra, I saw your ${p.title} work and I'd like something like it for my business.`)}`;
  const nextHref = `/lab/case/${next.slug}${v ? `?v=${v}` : ""}`;
  const go = (k: number) => {
    const tr = track.current;
    const it = tr?.querySelectorAll<HTMLElement>("[data-piece]")[k];
    if (!tr || !it) return;
    const x = it.offsetLeft - parseFloat(getComputedStyle(tr).paddingLeft);
    if (pinned && sec.current) {
      const r = sec.current.getBoundingClientRect();
      const dist = parseFloat(getComputedStyle(sec.current).getPropertyValue("--dist")) || 0;
      window.scrollTo({ top: r.top + window.scrollY + Math.min(dist, x) + 1, behavior: reduced() ? "auto" : "smooth" });
      return;
    }
    tr.scrollTo({ left: it.offsetLeft - parseFloat(getComputedStyle(tr).paddingLeft), behavior: reduced() ? "auto" : "smooth" });
  };

  return (
    <article ref={root} className={s.page} style={tone(extra)}>
      {/* 1. title card */}
      <header className={s.title} data-rv>
        <div className={s.titleText}>
          <p className={`${s.meta} ${rise}`} style={step(0)}>
            <span>Case {pad(c.index + 1)} of {pad(c.total)}</span> {p.client}
          </p>
          <Words as="h1" text={p.title} className={s.h1} />
          <p className={`${s.lead} ${rise}`} style={step(3)}>{p.summary}</p>
        </div>
        <div className={s.heroWrap}>
          <HeroPiece m={hero} className={s.hero} tone={hero.kind === "video" ? "ink" : "paper"} />
        </div>
        <dl className={`${s.spec} ${rise}`} style={step(5)}>
          <div><dt>Services</dt><dd>{c.serviceNames.join(", ")}</dd></div>
          <div><dt>Delivered</dt><dd>{pieceLine(c)}</dd></div>
          <div><dt>Formats</dt><dd>{formats}</dd></div>
          {langs && <div><dt>Language</dt><dd>{langs}</dd></div>}
        </dl>
      </header>

      {/* 2. the cue sheet */}
      <section className={s.cue} data-rv aria-label="Brief and scope">
        <div>
          <Words text="The brief" className={s.h2} />
          <p className={`${s.brief} ${rise}`} style={step(1)}>{extra.brief}</p>
        </div>
        <div>
          <Words text="What she did" className={s.h2} />
          <ol className={s.scope}>
            {p.scope.map((x, i) => (
              <li key={x} className={rise} style={step(i + 1)}>
                <span className={s.no}>{pad(i + 1)}</span>
                {x}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 3. the timeline */}
      <section ref={sec} className={s.reel} data-pinned={pinned || undefined} aria-labelledby="b-pieces-h">
        <div className={s.stick}>
          <div className={s.reelHead} data-rv>
            <Words text="The pieces" id="b-pieces-h" className={s.h2} />
            <div className={s.now} aria-live="polite">
              <span className={s.counter}><b>{pad(at + 1)}</b> / {pad(p.media.length)}</span>
              <span className={s.nowTitle}>{cur.title}</span>
              <span className={s.nowKind}>{kindLabel(cur)}</span>
            </div>
            <div className={s.steps}>
              <button type="button" className={s.step} onClick={() => go(at - 1)} disabled={at === 0} aria-label="Previous piece" data-tap>
                <svg viewBox="0 0 12 12" aria-hidden><path d="M7.5 2 3.5 6l4 4" /></svg>
              </button>
              <button type="button" className={s.step} onClick={() => go(at + 1)} disabled={at === p.media.length - 1} aria-label="Next piece" data-tap>
                <svg viewBox="0 0 12 12" aria-hidden><path d="M4.5 2 8.5 6l-4 4" /></svg>
              </button>
            </div>
          </div>
          <div className={s.ruler} aria-hidden><span className={s.head} /></div>
          <ol ref={track} className={s.track} aria-label={`${p.title}: ${pieceLine(c)}`}>
            {p.media.map((m, i) => (
              <li key={m.title} data-piece className={s.item} data-on={i === at || undefined} style={{ "--ar": num(m) } as CSSProperties}>
                <div className={s.frame}><Piece m={m} sizes="(max-width: 959px) 60vw, 340px" /></div>
                <p className={s.cap}><span>{m.title}</span> {m.note}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. end card: numbers and credits */}
      <section id="b-end" ref={endRef} className={s.end} data-rv aria-labelledby="b-end-h">
        <Words text="The result" id="b-end-h" className={s.h2} />
        <ul className={s.results}>
          {c.results.map((r, i) => (
            <li key={r.label} className={rise} style={step(i + 1)} data-mock={r.mock || undefined}>
              <Count value={r.value} phase={counts.phase} dur={counts.dur} className={s.value} />
              <span className={s.label}>{r.label}</span>
            </li>
          ))}
        </ul>
        <dl className={`${s.credits} ${rise}`} style={step(4)}>
          <div><dt>Client</dt><dd>{p.client}</dd></div>
          <div><dt>Services</dt><dd>{c.serviceNames.join(", ")}</dd></div>
          <div><dt>Made by</dt><dd>{site.name}</dd></div>
        </dl>
      </section>

      {/* 5. close + next clip */}
      <section className={s.close} data-rv aria-labelledby="b-close-h">
        <div className={s.closeText}>
          <Words text="Want work like this for your business?" id="b-close-h" className={s.closeH} />
          <div className={`${s.closeCtas} ${rise}`} style={step(2)}>
            <PrimaryCta href={`/contact?case=${p.slug}`}>Start a project</PrimaryCta>
            <WhatsAppCta href={ask}>Message on WhatsApp</WhatsAppCta>
          </div>
        </div>
        <Link href={nextHref} className={`${s.next} ${rise}`} style={{ ...step(3), ...tone(nextExtra) }} data-tap aria-label={`Next case: ${next.title}`}>
          <span className={s.nextPic} aria-hidden>
            {/* the poster in two halves on the cut; they part on hover */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={s.halfA} src={poster(next.media[nextExtra.hero])} alt="" loading="lazy" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={s.halfB} src={poster(next.media[nextExtra.hero])} alt="" loading="lazy" />
          </span>
          <span className={s.nextText}>
            <span className={s.nextKicker}>Next case, {pad(((c.index + 1) % c.total) + 1)} of {pad(c.total)}</span>
            <span className={s.nextTitle}><span>{next.title}</span></span>
            <span className={s.nextClient}>{next.client}</span>
          </span>
        </Link>
      </section>
    </article>
  );
}
