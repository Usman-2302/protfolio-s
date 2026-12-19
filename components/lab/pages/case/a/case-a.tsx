"use client";

// LAB ONLY. Case page, direction A: "Chapters". An editorial case book in the client's own colours (Koto's rail,
// Instrument's client plate and impact numbers, Mother's next-case plate, Locomotive's scroll hand-off).
// 1. Title plate in the client's deep colour: client, title, what she did, the hero piece playing (the big move:
//    the plate opens on the 29.4° cut, the words rise, the piece rises).
// 2. A sticky rail (case, chapter index that follows the scroll, WhatsApp) beside the brief, what she did, the
//    pieces (reels and designs at their real ratios, playable, opened large) and the result (mock, flagged in data).
//    Phone: the rail becomes a chapter bar held at the foot of the screen (Koto's phone bar), thumb height.
// 3. The close: start a project, then the next client's plate filling the screen as you scroll into it.
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { site } from "@/content/site";
import { PrimaryCta, WhatsAppCta } from "@/components/lab/hero/cta";
import { useTapStates } from "@/components/lab/nav/use-nav";
import { Count, reduced, useCount } from "@/components/lab/home/services/kit";
import { HeroPiece, Piece, Words, getCase, kindLabel, pieceLine, poster, rise, step, tone, useEntrance } from "../shared";
import s from "./case-a.module.css";

const chapters = [
  { id: "brief", label: "The brief", short: "Brief" },
  { id: "scope", label: "What she did", short: "Scope" },
  { id: "pieces", label: "The pieces", short: "Pieces" },
  { id: "result", label: "The result", short: "Result" },
] as const;

export function CaseA({ slug }: { slug: string }) {
  const c = getCase(slug);
  const v = useSearchParams().get("v");
  const { project: p, extra, next, nextExtra } = c;
  const root = useRef<HTMLElement>(null);
  const resultRef = useRef<HTMLElement>(null);
  const nextRef = useRef<HTMLAnchorElement>(null);
  const [on, setOn] = useState<string>("brief");
  const counts = useCount(resultRef);
  useEntrance(root, (id) => id === "a-result" && counts.go());
  useTapStates(root, s.tapped);

  // the chapter index follows the reading line (40% down the screen)
  useEffect(() => {
    const els = chapters.map((x) => document.getElementById(`a-${x.id}`)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setOn(e.target.id.slice(2))), { rootMargin: "-40% 0px -59% 0px" });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  // the hand-off: the next client's plate fills on the cut as it scrolls in (scroll-tied, never hijacked)
  useEffect(() => {
    const el = nextRef.current;
    if (!el) return;
    if (reduced()) {
      el.style.setProperty("--p", "1");
      return;
    }
    let raf = 0;
    const tick = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const v = Math.min(1, Math.max(0, (window.innerHeight - r.top) / (window.innerHeight * 0.75)));
      el.style.setProperty("--p", v.toFixed(3));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick); };
    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const hero = p.media[extra.hero];
  const reels = p.media.filter((m) => m.kind === "video");
  const designs = p.media.filter((m) => m.kind !== "video");
  const ask = `${site.whatsapp.href.split("?")[0]}?text=${encodeURIComponent(`Hi Samra, I saw your ${p.title} work and I'd like something like it for my business.`)}`;
  const jump = (id: string) => {
    document.getElementById(`a-${id}`)?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" });
  };

  return (
    <article ref={root} className={s.page} style={tone(extra)}>
      {/* 1. the title plate */}
      <header className={s.plate} data-rv>
        <div className={s.plateIn}>
          <div className={s.titleCol}>
            <p className={`${s.client} ${rise}`} style={step(0)}>{p.client}</p>
            <Words as="h1" text={p.title} className={s.h1} />
            <p className={`${s.lead} ${rise}`} style={step(3)}>{p.summary}</p>
            <dl className={`${s.facts} ${rise}`} style={step(4)}>
              <div><dt>Services</dt><dd>{c.serviceNames.join(", ")}</dd></div>
              <div><dt>Delivered</dt><dd>{pieceLine(c)}</dd></div>
            </dl>
          </div>
          <div className={`${s.heroCol} ${rise}`} style={step(2)}>
            <HeroPiece m={hero} className={s.hero} />
            <p className={s.heroCap}><span>{hero.title}</span> {kindLabel(hero)}</p>
          </div>
        </div>
      </header>

      {/* 2. the case: rail + chapters */}
      <div className={s.body}>
        <nav className={s.rail} aria-label={`${p.title}, chapters`}>
          <p className={s.railName}>{p.title}</p>
          <ol className={s.index}>
            {chapters.map((x) => (
              <li key={x.id}>
                <a href={`#a-${x.id}`} className={s.indexLink} aria-current={on === x.id ? "location" : undefined} data-tap
                  onClick={(e) => { e.preventDefault(); jump(x.id); }}>
                  <span className={s.mark} aria-hidden />
                  <span className={s.long}>{x.label}</span>
                  <span className={s.short} aria-hidden>{x.short}</span>
                </a>
              </li>
            ))}
          </ol>
          <div className={s.railCta}><WhatsAppCta href={ask}>Ask about this</WhatsAppCta></div>
        </nav>

        <div className={s.main}>
          <section id="a-brief" className={s.chapter} data-rv aria-labelledby="a-brief-h">
            <Words text="The brief" id="a-brief-h" className={s.h2} />
            <p className={`${s.brief} ${rise}`} style={step(1)}>{extra.brief}</p>
          </section>

          <section id="a-scope" className={s.chapter} data-rv aria-labelledby="a-scope-h">
            <Words text="What she did" id="a-scope-h" className={s.h2} />
            <ol className={s.scope}>
              {p.scope.map((x, i) => (
                <li key={x} className={rise} style={step(i + 1)}>
                  <span className={s.no}>{String(i + 1).padStart(2, "0")}</span>
                  <span className={s.bar} aria-hidden />
                  {x}
                </li>
              ))}
            </ol>
          </section>

          <section id="a-pieces" className={s.chapter} data-rv aria-labelledby="a-pieces-h">
            <div className={s.piecesHead}>
              <Words text="The pieces" id="a-pieces-h" className={s.h2} />
              <p className={`${s.note} ${rise}`} style={step(1)}>
                {pieceLine(c)}. {reels.length ? "Point at a reel to preview it; click or tap to play it with sound." : "Click or tap a design to open it large."}
              </p>
            </div>
            {reels.length > 0 && (
              <ul className={s.reels} data-one={reels.length === 1 || undefined}>
                {reels.map((m, i) => (
                  <li key={m.title} className={`${s.cell} ${rise}`} style={step(i + 2)}>
                    <Piece m={m} sizes="(max-width: 959px) 64vw, 300px" />
                    <p className={s.cap}><span>{m.title}</span> {m.note}</p>
                  </li>
                ))}
              </ul>
            )}
            {designs.length > 0 && (
              <ul className={s.designs} data-few={designs.length < 3 || undefined}>
                {designs.map((m, i) => (
                  <li key={m.title} className={`${s.dcell} ${rise}`} style={step(i + 2)}>
                    <Piece m={m} sizes="(max-width: 959px) 46vw, 300px" />
                    <p className={s.cap}><span>{m.title}</span> {m.note}</p>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section id="a-result" ref={resultRef} className={s.chapter} data-rv aria-labelledby="a-result-h">
            <Words text="The result" id="a-result-h" className={s.h2} />
            <ul className={s.results}>
              {c.results.map((r, i) => (
                <li key={r.label} className={rise} style={step(i + 1)} data-mock={r.mock || undefined}>
                  <Count value={r.value} phase={counts.phase} dur={counts.dur} className={s.value} />
                  <span className={s.label}>{r.label}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      {/* 3. the close and the hand-off */}
      <section className={s.close} data-rv aria-labelledby="a-close-h">
        <Words text="Want work like this for your business?" id="a-close-h" className={s.closeH} />
        <div className={`${s.closeCtas} ${rise}`} style={step(2)}>
          <PrimaryCta href={`/contact?case=${p.slug}`}>Start a project</PrimaryCta>
          <WhatsAppCta href={ask}>Message on WhatsApp</WhatsAppCta>
        </div>
      </section>

      <Link ref={nextRef} href={`/lab/case/${next.slug}${v ? `?v=${v}` : ""}`} className={s.next} style={tone(nextExtra) as CSSProperties} data-tap aria-label={`Next case: ${next.title}`}>
        <span className={s.nextFill} aria-hidden />
        <span className={s.nextIn}>
          <span className={s.nextKicker}>Next case</span>
          <span className={s.nextTitle}><span>{next.title}</span></span>
          <span className={s.nextClient}>{next.client}</span>
        </span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={s.nextImg} src={poster(next.media[nextExtra.hero])} alt="" loading="lazy" />
      </Link>
    </article>
  );
}
