"use client";

// LAB ONLY. Work index, direction B: "Contact sheet".
// The work first: every piece she made, on one wall, each at its real ratio (reels 9:16, designs whole), like an
// editor's contact sheet. Each piece carries its case's name; pointing at a piece splits it on the cut, plays its
// preview and lights every other piece of the same case while the rest of the wall steps back. Above the wall,
// the cases as an index: pointing at a case lights its pieces; each opens the case page.
// Filter by service: pieces that do not match leave, the rest glide to their new places (FLIP).
import Link from "next/link";
import { useRef, useState, type CSSProperties } from "react";
import { projects } from "@/content/projects";
import { counts, filters, matches, page, pieces, serviceName, type Filter } from "../shared/data";
import { HeadStrip } from "../shared/head-strip";
import { Media } from "../shared/media";
import { Close, Dock, FilterBar, Showing, Words, parts, useDock, useFlip, useReveal } from "../shared/parts";
import s from "./work-b.module.css";

export function WorkB() {
  const head = useRef<HTMLElement>(null);
  const wall = useRef<HTMLUListElement>(null);
  const [f, setF] = useState<Filter>("all");
  const [hot, setHot] = useState<string | null>(null); // the piece under the pointer
  const [lit, setLit] = useState<string | null>(null); // the case whose pieces are lit
  const capture = useFlip(wall, f);
  const dock = useDock(head, wall);
  useReveal(head);

  const count = (x: Filter) => pieces.filter((p) => matches(p.project, x)).length;
  const items = filters(count);
  const shown = pieces.filter((p) => matches(p.project, f));
  const cases = projects.filter((p) => matches(p, f));
  const pick = (x: Filter) => {
    if (x === f) return;
    capture();
    setF(x);
  };
  const showing = `${shown.length} pieces from ${cases.length} ${cases.length === 1 ? "case" : "cases"}${f === "all" ? `: ${counts.reels} reels and ${counts.designs} designs` : `, ${serviceName(f).toLowerCase()}`}`;

  return (
    <>
      <header ref={head} className={s.head}>
        <div className={parts.wrap}>
          <h1 className={s.title}><Words text={page.title} /><sup className={s.sup} aria-hidden>{pieces.length}</sup></h1>
          <div className={s.headStrip}><HeadStrip items={shown} href={(x) => `#piece-${x.key.replace(":", "-")}`} label="Every piece, jump to it" /></div>
          <p className={`${s.lead} ${parts.rise}`} style={{ "--r": 3 } as CSSProperties}>{page.lead}</p>
          <div className={`${s.intro} ${parts.rise}`} style={{ "--r": 5 } as CSSProperties}>
            <FilterBar items={items} value={f} onChange={pick} />
          </div>
        </div>
      </header>

      <section className={parts.wrap} aria-label="Cases">
        <div className={s.index}>
          <Showing text={showing} />
          <ul className={s.cases}>
            {cases.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/work/${p.slug}`}
                  className={s.case}
                  data-lit={lit === p.slug || undefined}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setLit(p.slug)}
                  onPointerLeave={() => setLit(null)}
                  onFocus={() => setLit(p.slug)}
                  onBlur={() => setLit(null)}
                >
                  <span className={s.caseSlot} aria-hidden />
                  {p.title}
                  <span className={s.caseN}>{p.media.length}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <ul ref={wall} className={s.wall} data-lit={lit ?? undefined} aria-label="Every piece">
          {shown.map((p) => {
            const on = lit === p.project.slug;
            return (
              <li
                key={p.key}
                id={`piece-${p.key.replace(":", "-")}`}
                data-key={p.key}
                className={s.tile}
                data-on={on || undefined}
                data-dim={(lit && !on) || undefined}
                data-split={hot === p.key || undefined}
                onPointerEnter={(e) => { if (e.pointerType === "mouse") { setHot(p.key); setLit(p.project.slug); } }}
                onPointerLeave={() => { setHot(null); setLit(null); }}
              >
                <Media media={p.media} hover={hot === p.key} className={s.media} sizes="(max-width: 767px) 50vw, 25vw" />
                <div className={s.cap}>
                  <Link href={`/work/${p.project.slug}`} className={s.capLink} onFocus={() => setLit(p.project.slug)} onBlur={() => setLit(null)}>
                    {p.media.title}
                  </Link>
                  <span className={s.capCase}>{p.project.title}</span>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <Dock show={dock}>
        <FilterBar items={items} value={f} onChange={pick} label="Filter work by service, quick access" />
      </Dock>
      <Close />
    </>
  );
}
