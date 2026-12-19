"use client";

// Home section "results", version A: "Instruments" (owner's pick, 2026-12-19; round 2).
// No images or video: numbers and drawings only. One lead figure (inquiries: the outcome a business owner
// hires for) on a white panel with a large drawing, then the other three in a ruled editorial band. Each
// number rolls and its drawing acts it out on one clock; a click, tap or Enter replays it with one extra beat.
// MOCK: every number comes from `results` in content/mock.ts, flagged `mock: true` (BRIEF.md D2). Per
// DESIGN-BAR, mock content reads as finished; the flag stays in code (`isMock`, `data-mock`).
import Link from "next/link";
import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import { results } from "@/content/mock";
import { Count, Words, kit, useCount, useReveal } from "@/components/home/services/kit";
import s from "./results.module.css";

const isMock: true = results.every((r) => r.mock) as true; // keep the flag in sight: these are mock

// what each figure means, in one plain line (copy only: no new numbers or claims)
const meaning: Record<string, string> = {
  "Average return on ad spend": "Each dollar spent on Meta ads came back as about 3.2 in sales.",
  "Inquiries brought in for clients": "Messages and leads that came from the ads and reels she ran for clients.",
  "Reels edited": "Short videos cut, captioned and delivered, ready to post.",
  "Average drop in cost per inquiry": "After weekly tuning, each new inquiry cost about a third less.",
};

/** a part's place on the clock: starts at `at` of the run, lasts `len` of it */
const t = (at: number, len = 0.4, more?: Record<string, number>) => ({ "--at": at, "--len": len, ...more }) as CSSProperties;
const L = { pathLength: 1 } as const;
const f9 = (x: number, y: number, w: number, r = 5) => {
  const h = (w * 16) / 9;
  return `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 -${r} ${r}h-${w - 2 * r}a${r} ${r} 0 0 1 -${r} -${r}v-${h - 2 * r}a${r} ${r} 0 0 1 ${r} -${r}Z`;
};

// the lead drawing: reels send messages into an inbox; the newest is cut red and gets a "+1"
const inbox = [
  { y: 52, w: 64 }, { y: 84, w: 82 }, { y: 116, w: 56 }, { y: 148, w: 88 }, { y: 180, w: 70 },
];
function Inquiries() {
  return (
    <svg viewBox="0 0 520 240" className={s.lead} aria-hidden>
      {[[24, 26], [92, 86], [24, 146]].map(([x, y], i) => (
        <g key={i} className={s.pp} style={t(0.04 * i, 0.3)}>
          <path className={s.ink} d={f9(x, y, 40)} />
          <path className={s.inkFill} d={`M${x + 16} ${y + 28}v15l12-7.5Z`} />
        </g>
      ))}
      {/* each reel's message travels to the inbox along the cut */}
      <path className={`${s.sx} ${s.dash}`} style={t(0.12, 0.34)} d="M70 62h120l18 32h68" />
      <path className={`${s.sx} ${s.dash}`} style={t(0.18, 0.34)} d="M138 122h138" />
      <path className={`${s.sx} ${s.dash}`} style={t(0.24, 0.34)} d="M70 182h120l18-32h68" />
      {/* the inbox: a 9:16 phone frame */}
      <path {...L} className={`${s.dr} ${s.ink}`} style={t(0, 0.3)} d={f9(290, 6, 128, 14)} />
      <path {...L} className={`${s.dr} ${s.soft}`} style={t(0.1, 0.24)} d="M300 36h108" />
      {inbox.map((b, i) => {
        const red = i === inbox.length - 1;
        return (
          <g key={i} className={`${s.pp} ${red ? s.bump : ""}`} style={t(0.36 + i * 0.1, 0.24)}>
            <path className={red ? s.red : s.ink} d={`M${306 + 8} ${b.y}h${b.w - 16}a8 8 0 0 1 8 8v6a8 8 0 0 1 -8 8h-${b.w - 20}l-6 8 1-8a8 8 0 0 1 -3-8v-6a8 8 0 0 1 8-8Z`} />
            <rect className={red ? s.onRed : s.bar} x={316} y={b.y + 8} width={b.w - 28} height="6" rx="3" />
          </g>
        );
      })}
      {/* the newest one counts */}
      <g className={`${s.pp} ${s.bump}`} style={t(0.86, 0.14)}>
        <rect className={s.red} x="436" y="164" width="56" height="34" rx="8" />
        <text className={s.chipText} x="464" y="186" textAnchor="middle">+1</text>
      </g>
      <path {...L} className={`${s.dr} ${s.redS}`} style={t(0.84, 0.12)} d="M420 190h16" />
    </svg>
  );
}

function Roas() {
  return (
    <svg viewBox="0 0 240 132" className={s.draw} aria-hidden>
      <path {...L} className={`${s.dr} ${s.soft}`} style={t(0, 0.2)} d="M16 118h208" />
      {/* 1 spent */}
      <rect className={`${s.sy} ${s.ink}`} style={t(0.08, 0.3)} x="44" y="90" width="40" height="28" rx="3" />
      <text className={s.tag} x="64" y="82" textAnchor="middle">1</text>
      {/* 3.2 back, in units of the first bar; its corner cut like the mark's slot */}
      <path className={`${s.sy} ${s.red} ${s.bump}`} style={t(0.22, 0.6)} d="M140 118V28.4h31.5l8.5 15.1V118Z" />
      {[90, 62, 34].map((y, i) => (
        <path key={y} {...L} className={`${s.dr} ${s.unit}`} style={t(0.34 + i * 0.14, 0.12)} d={`M140 ${y}h40`} />
      ))}
      <path className={`${s.sx} ${s.dash}`} style={t(0.3, 0.3)} d="M84 90h56" />
      <text className={`${s.tag} ${s.fd}`} style={t(0.8, 0.2)} x="160" y="20" textAnchor="middle">3.2</text>
    </svg>
  );
}

function Reels() {
  return (
    <svg viewBox="0 0 240 132" className={s.draw} aria-hidden>
      {Array.from({ length: 12 }, (_, i) => {
        const x = 26 + (i % 6) * 32, y = i < 6 ? 12 : 72, last = i === 11;
        return (
          <g key={i}>
            <path className={s.soft} d={f9(x, y, 24, 4)} />
            <path className={`${s.pp} ${last ? `${s.red} ${s.bump}` : s.inkFill}`} style={t(0.1 + i * 0.06, 0.12)} d={f9(x, y, 24, 4)} />
          </g>
        );
      })}
      {/* the playhead sweeps each row as it fills */}
      <g className={s.sweep} style={t(0.08, 0.84)}>
        <path className={s.redS} d="M20 4v124" />
        <path className={s.red} d="M14 0h12v5l-6 4-6-4Z" />
      </g>
    </svg>
  );
}

function Cost() {
  return (
    <svg viewBox="0 0 240 132" className={s.draw} aria-hidden>
      <text className={s.tag} x="16" y="20">before</text>
      <rect className={`${s.sx} ${s.inkFill}`} style={t(0, 0.3)} x="16" y="28" width="208" height="26" rx="3" />
      <text className={s.tag} x="16" y="82">after</text>
      {/* the same bar, cut on the brand angle: 35% falls away and leaves its outline */}
      <path className={s.dashBox} d="M151.2 90H224v26h-87.4Z" />
      <path className={`${s.sx} ${s.inkFill}`} style={t(0.16, 0.26)} d="M16 90h135.2l-14.6 26H16Z" />
      <path className={`${s.away}`} style={t(0.5, 0.4)} d="M151.2 90H224v26h-87.4Z" />
      <path {...L} className={`${s.dr} ${s.redS} ${s.bump}`} style={t(0.42, 0.14)} d="M157 80l-25.9 46" />
    </svg>
  );
}

const drawings: Record<string, () => ReactNode> = {
  "Average return on ad spend": Roas,
  "Inquiries brought in for clients": Inquiries,
  "Reels edited": Reels,
  "Average drop in cost per inquiry": Cost,
};

function Figure({ r, i, lead }: { r: (typeof results)[number]; i: number; lead?: boolean }) {
  const el = useRef<HTMLButtonElement>(null);
  const { phase, dur, go } = useCount(el);
  const [replay, setReplay] = useState(false);
  const seen = useRef(false);
  useReveal(el, () => window.setTimeout(() => { seen.current = true; go(); }, 120 + 60 * i), 0.4);
  // click, tap or Enter replays it, with one extra beat on its red part
  const again = () => {
    if (!seen.current) return;
    setReplay(true);
    go(true, "var(--dur-move)");
  };
  const Drawing = drawings[r.label];

  return (
    <button
      ref={el}
      type="button"
      className={`${lead ? s.leadFig : s.fig} ${kit.rise}`}
      style={{ "--r": i, "--rd": dur } as CSSProperties}
      data-phase={phase}
      data-replay={replay || undefined}
      onClick={again}
      aria-label={`${r.value} ${r.label}. ${meaning[r.label]} Replay the figure.`}
    >
      <span className={s.stage} aria-hidden><Drawing /></span>
      <span className={s.words} aria-hidden>
        <span className={lead ? s.numLead : s.num}><Count value={r.value} phase={phase} dur={dur} /></span>
        <span className={s.label}>{r.label}</span>
        <span className={s.mean}>{meaning[r.label]}</span>
      </span>
    </button>
  );
}

export function HomeResults() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);
  const leadIdx = results.findIndex((r) => r.label === "Inquiries brought in for clients");
  const rest = results.map((r, i) => ({ r, i })).filter(({ i }) => i !== leadIdx);

  return (
    <section ref={root} className={`${kit.section} ${s.sec}`} aria-labelledby="res-a-h" data-mock={isMock}>
      <div className={kit.wrap}>
        <header className={s.head}>
          <h2 id="res-a-h" className={kit.h2}><Words text="What the work brings in" /></h2>
          <div className={`${s.side} ${kit.rise}`} style={{ "--r": 2 } as CSSProperties}>
            <p className={s.intro}>Averages across client campaigns: Meta ads, reels and the content around them.</p>
            <Link href="/work" className={kit.link}>See the work behind them</Link>
          </div>
        </header>

        <Figure r={results[leadIdx]} i={0} lead />
        <div className={s.band}>
          {rest.map(({ r }, k) => <Figure key={r.label} r={r} i={k + 1} />)}
        </div>
      </div>
    </section>
  );
}
