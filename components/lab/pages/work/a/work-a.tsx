"use client";

// LAB ONLY. Work index, direction A: "Case strips".
// The work reads as cases (GOAL #4): one ruled row per project, its name, client, what she did and a way into
// the case on the left, and every piece of it on the right in one strip at a common height, each at its real
// ratio (reels 9:16, designs whole). The strip runs to the edge of the screen like a film strip; on the phone it
// is a swipe row. Pointing at a piece splits it on the cut and plays its preview; the play chip plays it with sound.
// Filter by service: rows that do not match fold away and the rest glide up (FLIP).
import Link from "next/link";
import { useRef, useState, type CSSProperties } from "react";
import { projects } from "@/content/projects";
import type { Project } from "@/content/types";
import { filters, matches, page, pieces, serviceName, type Filter } from "../shared/data";
import { HeadStrip } from "../shared/head-strip";
import { Media } from "../shared/media";
import { Close, Dock, FilterBar, Showing, Words, parts, useDock, useFlip, useReveal } from "../shared/parts";
import s from "./work-a.module.css";

const kinds = (p: Project) => {
  const reels = p.media.filter((m) => m.kind === "video").length;
  const designs = p.media.length - reels;
  return [reels && `${reels} ${reels === 1 ? "reel" : "reels"}`, designs && `${designs} ${designs === 1 ? "design" : "designs"}`].filter(Boolean).join(" and ");
};

function Strip({ p }: { p: Project }) {
  const track = useRef<HTMLUListElement>(null);
  const [hot, setHot] = useState(-1);
  const [edge, setEdge] = useState<"start" | "mid" | "end">("start");
  const onScroll = () => {
    const t = track.current;
    if (!t) return;
    setEdge(t.scrollLeft < 8 ? "start" : t.scrollLeft + t.clientWidth > t.scrollWidth - 8 ? "end" : "mid");
  };
  const nudge = (dir: 1 | -1) => {
    const t = track.current;
    if (!t) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    t.scrollBy({ left: dir * t.clientWidth * 0.8, behavior: reduce ? "auto" : "smooth" });
  };
  const fits = p.media.length < 3;

  return (
    <div className={s.stripWrap} data-fits={fits || undefined}>
      <ul ref={track} className={s.strip} onScroll={onScroll} aria-label={`${p.title}: ${p.media.length} pieces`}>
        {p.media.map((m, i) => (
          <li
            key={i}
            className={s.piece}
            data-split={hot === i || undefined}
            onPointerEnter={(e) => e.pointerType === "mouse" && setHot(i)}
            onPointerLeave={() => setHot(-1)}
          >
            <Media media={m} hover={hot === i} className={s.media} sizes="(max-width: 767px) 60vw, 320px" />
            <p className={s.cap}>
              <span className={s.capTitle}>{m.title}</span>
              {m.note && <span className={s.capNote}>{m.note}</span>}
            </p>
          </li>
        ))}
      </ul>
      {!fits && (
        <div className={s.arrows}>
          <button type="button" className={s.arrow} onClick={() => nudge(-1)} disabled={edge === "start"} aria-label={`Earlier pieces from ${p.title}`}>
            <span className={s.chev} data-dir="prev" aria-hidden />
          </button>
          <button type="button" className={s.arrow} onClick={() => nudge(1)} disabled={edge === "end"} aria-label={`More pieces from ${p.title}`}>
            <span className={s.chev} aria-hidden />
          </button>
        </div>
      )}
    </div>
  );
}

export function WorkA() {
  const head = useRef<HTMLElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const [f, setF] = useState<Filter>("all");
  const capture = useFlip(list, f);
  const dock = useDock(head, list);
  useReveal(head);

  const count = (x: Filter) => projects.filter((p) => matches(p, x)).length;
  const items = filters(count);
  const shown = projects.filter((p) => matches(p, f));
  const pick = (x: Filter) => {
    if (x === f) return;
    capture();
    setF(x);
  };
  const showing = `${shown.length} of ${projects.length} projects${f === "all" ? "" : `, ${serviceName(f).toLowerCase()}`}`;

  return (
    <>
      <header ref={head} className={s.head}>
        <div className={parts.wrap}>
          <h1 className={s.title}><Words text={page.title} /><sup className={s.sup} aria-hidden>{String(projects.length).padStart(2, "0")}</sup></h1>
          <div className={s.headStrip}><HeadStrip items={pieces.filter((x) => matches(x.project, f))} href={(x) => `#case-${x.project.slug}`} label="Pieces from these cases" /></div>
          <p className={`${s.lead} ${parts.rise}`} style={{ "--r": 3 } as CSSProperties}>{page.lead}</p>
          <div className={`${s.intro} ${parts.rise}`} style={{ "--r": 5 } as CSSProperties}>
            <FilterBar items={items} value={f} onChange={pick} />
            <Showing text={showing} />
          </div>
        </div>
      </header>

      <ol ref={list} className={s.rows}>
        {shown.map((p) => {
          const n = projects.indexOf(p) + 1;
          return (
            <li key={p.slug} id={`case-${p.slug}`} data-key={p.slug} className={s.row}>
              <div className={`${parts.wrap} ${s.rowIn}`}>
                <div className={s.meta}>
                  <span className={s.num}>{String(n).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
                  <h2 className={s.name}>
                    <Link href={`/work/${p.slug}`} className={s.nameLink}>{p.title}</Link>
                  </h2>
                  <p className={s.client}>{p.client}</p>
                  <p className={s.summary}>{p.summary}</p>
                  <ul className={s.tags} aria-label="Services">
                    {p.services.map((x) => <li key={x} data-on={f === x || undefined}>{serviceName(x)}</li>)}
                  </ul>
                  <Link href={`/work/${p.slug}`} className={s.open}>
                    Open the case <span className={s.openMeta}>{kinds(p)}</span>
                  </Link>
                </div>
                <Strip p={p} />
              </div>
            </li>
          );
        })}
      </ol>

      <Dock show={dock}>
        <FilterBar items={items} value={f} onChange={pick} label="Filter work by service, quick access" />
      </Dock>
      <Close />
    </>
  );
}
