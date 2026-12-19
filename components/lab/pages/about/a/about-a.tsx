"use client";

// LAB ONLY. About, direction A: "The sentence".
// Samra is faceless, so her work is her portrait: the page opens on her name and one sentence in her voice where
// the nouns are her real pieces, set into the line as small frames (glyphs inside text).
// Pointing at one, focusing it or tapping it opens it above the line, playing; it links to its case. Then her story
// (with marked slots where it is still to be written), how she works, the tools as a ruled spec table, two years of
// experience with the businesses behind them, and the call to action.
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import type { Format } from "@/content/types";
import { Media } from "../../work/shared/media";
import { experience, facts, intro, isSlot, type Piece, principles, services, still, story, tools } from "../shared/data";
import { Mark, SlotNote, Words, parts, useReveal } from "../shared/parts";
import s from "./about-a.module.css";

const ratio: Record<Format, number> = { "9:16": 9 / 16, "4:5": 4 / 5, "1:1": 1, "5:7": 5 / 7, "6:5": 6 / 5 };

function Glyph({ p, label, open, onOpen, onClose, i }: { p: Piece; label: string; open: boolean; onOpen: () => void; onClose: () => void; i: number }) {
  const box = useRef<HTMLSpanElement>(null);
  const [shift, setShift] = useState(0);
  const [below, setBelow] = useState(false);
  // keep the opened card on screen
  useEffect(() => {
    if (!open || !box.current) return;
    const card = box.current.querySelector<HTMLElement>("[data-card]");
    if (!card) return;
    const r = card.getBoundingClientRect(), pad = 16;
    setShift(r.left < pad ? pad - r.left : r.right > innerWidth - pad ? innerWidth - pad - r.right : 0);
    // open below the line when there is no room above it (under the navbar)
    setBelow(box.current.getBoundingClientRect().top - r.height < 96);
    return () => { setShift(0); setBelow(false); };
  }, [open]);
  const key = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
  // the preview starts once the card has opened: while its clip is closed the browser counts it as off screen
  const [live, setLive] = useState(false);
  useEffect(() => {
    if (!open) return;
    const ms = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--dur-state")) || 0;
    const t = window.setTimeout(() => setLive(true), ms + 30);
    return () => { window.clearTimeout(t); setLive(false); };
  }, [open]);

  return (
    <span
      ref={box}
      className={s.glyph}
      data-open={open || undefined}
      data-below={below || undefined}
      data-split={open || undefined}
      style={{ "--ar": ratio[p.media.format], "--i": i } as CSSProperties}
      onPointerEnter={(e) => e.pointerType === "mouse" && onOpen()}
      onPointerLeave={(e) => e.pointerType === "mouse" && onClose()}
      onKeyDown={key}
    >
      <button type="button" className={s.gBtn} aria-expanded={open} aria-label={`${label}: ${p.media.title}, open`} onClick={() => (open ? onClose() : onOpen())}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={still(p.media)} alt="" className={s.gImg} />
      </button>
      <span className={s.word}>{label}</span>
      <span className={s.card} data-card style={{ "--shift": `${shift}px` } as CSSProperties} role="group" aria-label={p.media.title} inert={!open}>
        <Media media={p.media} hover={open && live} className={s.cardMedia} sizes="200px" />
        <span className={s.cardCap}>
          <span className={s.cardT}>{p.media.title}</span>
          <Link href={`/work/${p.project.slug}`} className={s.cardLink} onBlur={(e) => { if (!box.current?.contains(e.relatedTarget as Node)) onClose(); }}>Open {p.project.title}</Link>
        </span>
      </span>
    </span>
  );
}

function Section({ id, title, children, className, stack }: { id: string; title: string; children: React.ReactNode; className?: string; stack?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  return (
    <section ref={ref} className={`${s.sec} ${className ?? ""}`} data-stack={stack || undefined} aria-labelledby={id}>
      <div className={`${parts.wrap} ${s.secIn}`}>
        <h2 id={id} className={s.secH}><Words text={title} /></h2>
        <div className={s.secBody}>{children}</div>
      </div>
    </section>
  );
}

export function AboutA() {
  const head = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(-1);
  useReveal(head);
  const svcName = (slug: string) => services.find((x) => x.slug === slug)!;

  // close an open glyph on a tap elsewhere
  useEffect(() => {
    if (open < 0) return;
    const off = (e: PointerEvent) => { if (!(e.target as Element).closest(`.${s.glyph}`)) setOpen(-1); };
    document.addEventListener("pointerdown", off);
    return () => document.removeEventListener("pointerdown", off);
  }, [open]);

  let w = 0;
  return (
    <>
      <header ref={head} className={s.head}>
        <div className={`${parts.wrap} ${s.headIn}`}>
          <h1 className={s.name}><Words text={facts.name} /></h1>
          <div className={s.sentence}>
            {intro.map((seg, i) =>
              "piece" in seg ? (
                <span key={i}>
                  {" "}
                  <span className={s.gRise} style={{ "--i": w++ + 2 } as CSSProperties}>
                    <Glyph p={seg.piece} label={seg.label} i={i} open={open === i} onOpen={() => setOpen(i)} onClose={() => setOpen((o) => (o === i ? -1 : o))} />
                  </span>
                </span>
              ) : (
                seg.t.split(" ").filter(Boolean).map((word, k) => (
                  <span key={`${i}-${k}`}>
                    {word.startsWith(",") ? null : " "}
                    <span className={parts.wm}><span className={parts.w} style={{ "--i": w++ + 2 } as CSSProperties}>{word}</span></span>
                  </span>
                ))
              ),
            )}
          </div>
          <dl className={`${s.facts} ${parts.rise}`} style={{ "--r": 8 } as CSSProperties}>
            <div><dt>Services</dt><dd><Link href="/services" className={s.factLink}>Five, three of them specialities</Link></dd></div>
            <div><dt>Languages</dt><dd>{facts.language}</dd></div>
            <div><dt>Work here</dt><dd><Link href="/work" className={s.factLink}>{facts.pieces} pieces from {facts.cases} cases</Link></dd></div>
          </dl>
        </div>
      </header>

      <Section id="story" title="My story">
        <div className={s.story}>
          {story.filter((x): x is string => !isSlot(x)).map((x, i) => (
            <p key={i} className={`${s.storyP} ${parts.rise}`} style={{ "--r": i } as CSSProperties}>{x}</p>
          ))}
          <SlotNote items={story.filter(isSlot).map((x) => x.slot)} className={parts.rise} style={{ "--r": 1 } as CSSProperties} />
        </div>
      </Section>

      <Section id="how" title="How I work" stack>
        <ol className={s.rules}>
          {principles.map((r, i) => (
            <li key={r.k} className={`${s.rule} ${parts.rise}`} style={{ "--r": i } as CSSProperties}>
              <span className={s.ruleSlot} aria-hidden />
              <span className={s.ruleN} aria-hidden>{String(i + 1).padStart(2, "0")}</span>
              <h3 className={s.ruleK}>{r.k}</h3>
              <p className={s.ruleT}>{r.t}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="tools" title="The tools">
        <table className={`${s.table} ${parts.rise}`}>
          <thead>
            <tr><th scope="col">Tool</th><th scope="col">What I use it for</th><th scope="col">For</th></tr>
          </thead>
          <tbody>
            {tools.map((t) => (
              <tr key={t.name}>
                <th scope="row"><span className={s.tool}><span className={s.toolMark}><Mark t={t} size={20} /></span>{t.name}</span></th>
                <td className={s.use}>{t.use}</td>
                <td className={s.for}>
                  {t.services.map((x) => (
                    <Link key={x} href={`/services/${x}`} className={s.forLink}>{svcName(x).name.split(" &")[0]}</Link>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      <Section id="exp" title="Experience" className={s.expSec}>
        <div className={s.exp}>
          <p className={`${s.years} ${parts.rise}`}><span className={s.yN}>{facts.years}</span><span className={s.yW}>years</span></p>
          <div className={s.expSide}>
            <p className={`${s.expLine} ${parts.rise}`} style={{ "--r": 1 } as CSSProperties}>{experience.line}</p>
            <ul className={s.clients}>
              {experience.clients.map((c, i) => (
                <li key={c.slug} className={parts.rise} style={{ "--r": 2 + i } as CSSProperties}>
                  <Link href={`/work/${c.slug}`} className={s.client}>
                    <span className={s.clientThumb} aria-hidden>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={still(c.media)} alt="" loading="lazy" />
                    </span>
                    <span className={s.clientName}>{c.client}</span>
                    <span className={s.clientCase}>{c.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <SlotNote text={experience.slot.slot} className={parts.rise} style={{ "--r": 9 } as CSSProperties} />
          </div>
        </div>
      </Section>
    </>
  );
}
