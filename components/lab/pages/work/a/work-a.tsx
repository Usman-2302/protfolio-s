"use client";

// LAB ONLY. The Work index: "Case strips", picked by the owner 2026-12-19.
// The work reads as cases (GOAL #4). The header strip is the table of contents: one frame per case (its lead
// piece, in case order, labelled with the case number); a frame scrolls to its case and replays the row's rise.
// Each case is one ruled row: its name, client, what she did and a way in on the left; on the right every piece
// in one strip at one height, each at its real ratio, ending on a "whole case" tile. The strip runs to the edge
// like a film strip; on the phone it is a swipe row. Pointing at a piece lifts it and plays its
// preview with a red playhead along its foot; the play chip plays it with sound. Pointing at a row (desktop) or the row crossing the middle of the
// screen (phone) lights it: the cut slot by its number, its name underlined from the cut.
// Filter by service: rows that do not match fold away and the rest glide up (FLIP).
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { projects } from "@/content/projects";
import type { Project } from "@/content/types";
import { filters, matches, page, pieces, serviceName, type Filter, type Piece } from "../shared/data";
import { HeadStrip } from "../shared/head-strip";
import { Media } from "../shared/media";
import { Close, Dock, FilterBar, Showing, Words, parts, useDock, useFlip, useReveal } from "../shared/parts";
import s from "./work-a.module.css";

const ar: Record<string, number> = { "9:16": 9 / 16, "4:5": 4 / 5, "1:1": 1, "5:7": 5 / 7, "6:5": 6 / 5 };
const pad = (n: number) => String(n).padStart(2, "0");
const caseNo = (p: Project) => pad(projects.indexOf(p) + 1);
const kinds = (p: Project) => {
  const reels = p.media.filter((m) => m.kind === "video").length;
  const designs = p.media.length - reels;
  return [reels && `${reels} ${reels === 1 ? "reel" : "reels"}`, designs && `${designs} ${designs === 1 ? "design" : "designs"}`].filter(Boolean).join(" and ");
};
const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Strip({ p }: { p: Project }) {
  const track = useRef<HTMLUListElement>(null);
  const [hot, setHot] = useState(-1);
  const [edge, setEdge] = useState<"start" | "mid" | "end">("start");
  const [over, setOver] = useState(false);
  const solo = p.media.length === 1;

  // arrows only when the strip really overflows
  useEffect(() => {
    const t = track.current;
    if (!t) return;
    const ro = new ResizeObserver(() => setOver(t.scrollWidth > t.clientWidth + 2));
    ro.observe(t);
    return () => ro.disconnect();
  }, []);
  const onScroll = () => {
    const t = track.current;
    if (!t) return;
    setEdge(t.scrollLeft < 8 ? "start" : t.scrollLeft + t.clientWidth > t.scrollWidth - 8 ? "end" : "mid");
  };
  const nudge = (dir: 1 | -1) => track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.8, behavior: still() ? "auto" : "smooth" });

  return (
    <div className={s.stripWrap}>
      <ul ref={track} className={s.strip} onScroll={onScroll} aria-label={`${p.title}: ${p.media.length} ${p.media.length === 1 ? "piece" : "pieces"}`}>
        {p.media.map((m, i) => (
          <li
            key={i}
            className={s.piece}
            style={{ "--ar": ar[m.format] } as CSSProperties}
            data-split={hot === i || undefined}
            onPointerEnter={(e) => e.pointerType === "mouse" && setHot(i)}
            onPointerLeave={() => setHot(-1)}
          >
            <Media media={m} hover={hot === i} className={s.media} sizes="(max-width: 767px) 60vw, 320px" />
            {!solo && (
              <p className={s.cap}>
                <span className={s.capTitle}>{m.title}</span>
                {m.note && <span className={s.capNote}>{m.note}</span>}
              </p>
            )}
          </li>
        ))}
        {solo && (
          <li className={s.soloNote}>
            {/* the piece's name only when it isn't the case's own (nothing said twice) */}
            {p.media[0].title !== p.title ? <p className={s.soloTitle}>{p.media[0].title}</p> : null}
            {p.media[0].note && <p className={p.media[0].title !== p.title ? s.capNote : s.soloTitle}>{p.media[0].note}</p>}
            {p.media[0].kind === "video" && p.media[0].language && <p className={s.capNote}>{p.media[0].language}</p>}
          </li>
        )}
        <li className={s.endItem}>
          <Link href={`/work/${p.slug}`} className={s.end} aria-label={`The whole case: ${p.title}, ${kinds(p)}`}>
            <span className={s.endNo} aria-hidden>{caseNo(p)}</span>
            <span className={s.endBody}>
              <span className={s.endT}>The whole case</span>
              <span className={s.endMeta}>{kinds(p)}, the brief and the result</span>
            </span>
            <span className={s.endSlot} aria-hidden />
          </Link>
        </li>
      </ul>
      {over && (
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

/** Phone: the row crossing the middle of the screen is lit (the touch version of the row hover). */
function useLive(list: React.RefObject<HTMLOListElement | null>, dep: unknown) {
  const [live, setLive] = useState("");
  useEffect(() => {
    const l = list.current;
    if (!l || window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setLive((e.target as HTMLElement).dataset.key ?? "")), { rootMargin: "-45% 0px -45% 0px" });
    l.querySelectorAll<HTMLElement>("[data-key]").forEach((r) => io.observe(r));
    return () => io.disconnect();
  }, [list, dep]);
  return live;
}

export function WorkA() {
  const head = useRef<HTMLElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const [f, setF] = useState<Filter>("all");
  const [jump, setJump] = useState({ slug: "", n: 0 });
  const capture = useFlip(list, f);
  const dock = useDock(head, list);
  const live = useLive(list, f);
  useReveal(head);

  const count = (x: Filter) => projects.filter((p) => matches(p, x)).length;
  const items = filters(count);
  const shown = projects.filter((p) => matches(p, f));
  const toc = pieces.filter((x) => x.i === 0 && matches(x.project, f));
  const pick = (x: Filter) => {
    if (x === f) return;
    capture();
    setF(x);
  };
  const go = (x: Piece) => {
    const row = document.getElementById(`case-${x.project.slug}`);
    if (!row) return;
    row.scrollIntoView({ behavior: still() ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", `#case-${x.project.slug}`);
    setJump((j) => ({ slug: x.project.slug, n: j.n + 1 }));
    row.querySelector<HTMLElement>("h2 a")?.focus({ preventScroll: true });
  };
  const showing = `${shown.length} of ${projects.length} projects${f === "all" ? "" : `, ${serviceName(f).toLowerCase()}`}`;

  return (
    <>
      <header ref={head} className={s.head}>
        <div className={parts.wrap}>
          <h1 className={s.title}><Words text={page.title} /><sup className={s.sup} aria-hidden>{pad(projects.length)}</sup></h1>
          <div className={s.headStrip}>
            <HeadStrip items={toc} href={(x) => `#case-${x.project.slug}`} label="The cases" tag={(x) => caseNo(x.project)} onPick={go} />
          </div>
          <p className={`${s.lead} ${parts.rise}`} style={{ "--r": 3 } as CSSProperties}>{page.lead}</p>
          <div className={`${s.intro} ${parts.rise}`} style={{ "--r": 5 } as CSSProperties}>
            <FilterBar items={items} value={f} onChange={pick} />
            <Showing text={showing} />
          </div>
        </div>
      </header>

      <ol ref={list} className={s.rows}>
        {shown.map((p) => (
          <li key={p.slug} id={`case-${p.slug}`} data-key={p.slug} className={s.row} data-live={live === p.slug || undefined}>
            <div className={`${parts.wrap} ${s.rowIn}`}>
              <div className={s.meta}>
                <span className={s.num}><span className={s.numSlot} aria-hidden />{caseNo(p)} / {pad(projects.length)}</span>
                <h2 className={s.name}>
                  <Link href={`/work/${p.slug}`} className={s.nameLink}>
                    <span className={s.mask}>
                      <span key={jump.slug === p.slug ? jump.n : 0} className={s.maskIn} data-rise={jump.slug === p.slug || undefined}>{p.title}</span>
                    </span>
                  </Link>
                </h2>
                <p className={s.client}>{p.client}</p>
                <p className={s.summary}>{p.summary}</p>
                <ul className={s.tags} aria-label="Services">
                  {p.services.map((x) => <li key={x} data-on={f === x || undefined}>{serviceName(x)}</li>)}
                </ul>
                <Link href={`/work/${p.slug}`} className={s.open}>Open the case</Link>
              </div>
              <Strip p={p} />
            </div>
          </li>
        ))}
      </ol>

      <Dock show={dock}>
        <FilterBar items={items} value={f} onChange={pick} label="Filter work by service, quick access" />
      </Dock>
      <Close />
    </>
  );
}
