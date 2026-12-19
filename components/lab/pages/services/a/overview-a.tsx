"use client";

// LAB ONLY. Services overview: "The index", picked by the owner 2026-12-19.
// The five services as an editorial index, specialities first. Each row says the one job, shows three pieces of her
// real work for it, the starting price and the tools, and opens the service page. Pointing at a row lifts its
// pieces and plays the first reel's preview; on the phone each row's pieces are a swipe row.
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, type CSSProperties } from "react";
import { HeadStrip } from "../../work/shared/head-strip";
import { pieces as allPieces } from "../../work/shared/data";
import { Media } from "../../work/shared/media";
import { overviewPicks, page, priceFor, services, toolsFor } from "../shared/data";
import { Close, Words, parts, useReveal } from "../shared/parts";
import s from "./a.module.css";

function Row({ i, slug }: { i: number; slug: (typeof services)[number]["slug"] }) {
  const svc = services[i];
  const ref = useRef<HTMLLIElement>(null);
  const [hot, setHot] = useState(false);
  useReveal(ref, 0.2);
  const ex = overviewPicks[slug];
  const price = priceFor(slug);
  const tools = toolsFor(slug);
  const router = useRouter();
  const href = `/lab/services/${slug}`;
  // phone: the pieces are a swipe row above the row link, so a tap on a piece (not its play chip) opens the service
  const open = (e: React.MouseEvent) => { if (!(e.target as Element).closest("button")) router.push(href); };

  return (
    <li
      ref={ref}
      className={s.row}
      data-hot={hot || undefined}
      data-split={hot || undefined}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHot(true)}
      onPointerLeave={() => setHot(false)}
    >
      <div className={`${parts.wrap} ${s.rowIn}`}>
        <span className={`${s.idx} ${parts.rise}`} style={{ "--r": 0 } as CSSProperties}>{String(i + 1).padStart(2, "0")}</span>
        <div className={s.what}>
          <h2 className={s.name}>
            {svc.speciality && <span className={s.slot} aria-hidden />}
            <Link href={href} className={s.nameLink} onFocus={() => setHot(true)} onBlur={() => setHot(false)}>
              {svc.name}
            </Link>
          </h2>
          <p className={`${s.promise} ${parts.rise}`} style={{ "--r": 1 } as CSSProperties}>{svc.promise}</p>
          <dl className={`${s.facts} ${parts.rise}`} style={{ "--r": 2 } as CSSProperties}>
            <div><dt>From</dt><dd data-mock>{price.from} {price.period}</dd></div>
            <div><dt>Includes</dt><dd>{svc.includes.length} things</dd></div>
            <div><dt>Tools</dt><dd>{tools.map((t) => t.name.replace("Adobe ", "")).join(", ")}</dd></div>
          </dl>
          {svc.speciality && <p className={s.spec}>One of my specialities</p>}
        </div>
        <ul className={s.pieces} aria-label={`Work for ${svc.name}`} onClick={open}>
          {ex.map((p, k) => (
            <li key={p.key} className={`${s.piece} ${parts.rise}`} style={{ "--r": 2 + k } as CSSProperties}>
              <Media media={p.media} hover={hot && k === ex.findIndex((x) => x.media.kind === "video")} className={s.media} sizes="(max-width: 767px) 40vw, 180px" />
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

// the header strip: every piece the rows below do not show, so nothing appears twice
const rowKeys = new Set(Object.values(overviewPicks).flat().map((x) => x.key));
const rest = allPieces.filter((x) => !rowKeys.has(x.key));

export function ServicesOverviewA() {
  const head = useRef<HTMLElement>(null);
  useReveal(head);
  return (
    <>
      <header ref={head} className={s.head}>
        <div className={`${parts.wrap} ${s.headIn}`}>
          <h1 className={s.title}><Words text={page.title} /></h1>
          <p className={`${s.lead} ${parts.rise}`} style={{ "--r": 3 } as CSSProperties}>{page.lead}</p>
          <div className={s.headStrip}>
            <HeadStrip items={rest} href={(x) => `/work/${x.project.slug}`} label="More of her work" />
          </div>
        </div>
      </header>
      <ol className={s.rows}>
        {services.map((svc, i) => <Row key={svc.slug} i={i} slug={svc.slug} />)}
      </ol>
      <Close />
    </>
  );
}
