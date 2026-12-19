"use client";

// LAB ONLY. About, direction B: "The letter".
// A faceless About told as a letter from Samra, in her own words, with her work as the pictures. As you read, a
// frame beside the letter shows the piece each paragraph is about, wiping in straight from the left; on the phone the
// frame becomes a small picture-in-picture at the top corner while you read. Then what you can expect (her
// principles as large lines), the tools as a film's end credits (what for, who did it), two years of experience
// in one line with the businesses behind it, and the call to action.
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { playOnly } from "../../work/shared/media";
import { preview } from "../../work/shared/data";
import { experience, facts, isSlot, principles, story, still, toolKinds, tools, wall } from "../shared/data";
import { Close, Mark, SlotNote, Words, parts, useReveal } from "../shared/parts";
import s from "./about-b.module.css";

const pick = (title: string) => wall.find((x) => x.media.title === title)!;
// the letter's beats: each paragraph and the piece it shows
const beats = [
  { body: "I'm a freelance digital marketer. I edit the reels, write the words and run the Meta ads for businesses worldwide.", piece: pick("Dream Home") },
  { body: story[0] as string, piece: pick("Blaze Burger Co.") },
  { body: story[1], piece: pick("Why Tajweed Matters") },
  { body: story[2], piece: pick("Nilam Handbag") },
  { body: story[3], piece: pick("3 Steps to a New Room") },
];

function Frame({ at }: { at: number }) {
  const vids = useRef<(HTMLVideoElement | null)[]>([]);
  const bar = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const v = vids.current[at];
    vids.current.forEach((x, i) => { if (x && i !== at) x.pause(); });
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // start once the shot has wiped in: while its clip is closed the browser counts it as off screen
    const ms = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--dur-state")) || 0;
    const t = window.setTimeout(() => playOnly(v).catch(() => {}), ms + 30);
    // the playhead follows the playing reel
    const b = bar.current;
    let id = 0;
    const tick = () => { b?.style.setProperty("--p", v.duration ? String(v.currentTime / v.duration) : "0"); id = requestAnimationFrame(tick); };
    id = requestAnimationFrame(tick);
    return () => { window.clearTimeout(t); cancelAnimationFrame(id); b?.style.setProperty("--p", "0"); };
  }, [at]);
  return (
    <div className={s.frame} aria-hidden>
      <span ref={bar} className={s.bar} />
      {beats.map((b, i) => {
        const m = b.piece.media;
        return (
          <div key={i} className={s.shot} data-on={i === at || undefined}>
            {m.kind === "video" ? (
              <video ref={(el) => { vids.current[i] = el; }} src={preview(m.src)} poster={m.poster} muted loop playsInline preload="none" tabIndex={-1} />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={still(m)} alt="" loading="lazy" />
            )}
          </div>
        );
      })}
    </div>
  );
}

function Section({ id, title, children, className }: { id: string; title: string; children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  return (
    <section ref={ref} className={`${s.sec} ${className ?? ""}`} aria-labelledby={id}>
      <div className={parts.wrap}>
        <h2 id={id} className={s.secH}><Words text={title} /></h2>
        {children}
      </div>
    </section>
  );
}

export function AboutB() {
  const head = useRef<HTMLElement>(null);
  const [at, setAt] = useState(0);
  useReveal(head);

  // the beat under the reading line drives the frame
  useEffect(() => {
    const els = [...(head.current?.querySelectorAll<HTMLElement>("[data-beat]") ?? [])];
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) setAt(Number((e.target as HTMLElement).dataset.beat)); });
    }, { rootMargin: "-40% 0px -55% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const cur = beats[at].piece;
  return (
    <>
      <header ref={head} className={s.letter}>
        <div className={`${parts.wrap} ${s.letterIn}`}>
          <div className={s.frameCol}>
            <Frame at={at} />
            <p className={s.frameCap} aria-live="polite">
              <Link href={`/work/${cur.project.slug}`} className={s.frameLink}>{cur.media.title}</Link>
              <span className={s.frameCase}>{cur.project.title}</span>
            </p>
          </div>
          <div className={s.text}>
            <h1 className={s.hi}><Words text={`Hi, I'm ${facts.name}.`} /></h1>
            {beats.map((b, i) => (
              <div key={i} data-beat={i} className={`${s.beat} ${parts.rise}`} style={{ "--r": 3 + Math.min(i, 2) } as CSSProperties}>
                {isSlot(b.body) ? <SlotNote text={b.body.slot} /> : <p className={i === 0 ? s.first : s.p}>{b.body}</p>}
              </div>
            ))}
            <div className={`${s.sign} ${parts.rise}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/mark-small.svg" alt="" className={s.signMark} />
              <span className={s.signName}>Samra</span>
            </div>
          </div>
        </div>
      </header>

      <Section id="expect" title="What you can expect">
        <ol className={s.promises}>
          {principles.map((r, i) => (
            <li key={r.k} className={`${s.promise} ${parts.rise}`} style={{ "--r": i } as CSSProperties}>
              <h3 className={s.pK}>{r.k}</h3>
              <p className={s.pT}>{r.t}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="credits" title="The credits" className={s.credSec}>
        <p className={`${s.credLead} ${parts.rise}`}>Every piece on this site was made with these.</p>
        <div className={s.credits}>
          {toolKinds.map((k, g) => (
            <div key={k.kind} className={`${s.group} ${parts.rise}`} style={{ "--r": g } as CSSProperties}>
              <h3 className={s.groupH}>{k.name}</h3>
              <ul className={s.lines}>
                {tools.filter((t) => t.kind === k.kind).map((t) => (
                  <li key={t.name} className={s.line}>
                    <span className={s.role}>{t.use}</span>
                    <span className={s.who}><Mark t={t} size={18} />{t.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="exp" title="Experience">
        <p className={`${s.expBig} ${parts.rise}`}>
          {facts.years} years. {facts.where.length} markets. {facts.cases} cases, {facts.pieces} pieces.
        </p>
        <p className={`${s.expLine} ${parts.rise}`} style={{ "--r": 1 } as CSSProperties}>{experience.line}</p>
        <ul className={`${s.clients} ${parts.rise}`} style={{ "--r": 2 } as CSSProperties} aria-label="Businesses in the work">
          {experience.clients.map((c) => (
            <li key={c.slug}><Link href={`/work/${c.slug}`} className={s.inline}>{c.client}</Link></li>
          ))}
        </ul>
        <SlotNote text={experience.slot.slot} className={`${s.expSlot} ${parts.rise}`} style={{ "--r": 2 } as CSSProperties} />
      </Section>

      <Close title="Write back." lead="Tell me what you sell, who buys it and what a good month looks like. I'll give you a straight answer on whether I can help." />
    </>
  );
}
