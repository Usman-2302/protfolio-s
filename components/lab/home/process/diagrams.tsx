// LAB ONLY. Process A's four diagrams, scrubbed by the scroll. The parent writes --s (0 to 1: the step's way
// from the bottom of the screen to its middle); every part reads its own window [--a, --b] of it, so strokes
// draw, parts assemble, and each ends on one cut-red event as the step reaches the middle.
// Brand geometry only: 9:16 frames, the mark's slot (a corner chamfered on the 29.36deg cut: run 0.5625 per
// unit of rise), 2px strokes, 10px corners. Without script, or with reduced motion, --s is 1: all complete.
import type { CSSProperties } from "react";
import type { Step } from "@/content/process";
import s from "./diagrams.module.css";

const w = (a: number, b: number, more?: Record<string, number>) => ({ "--a": a, "--b": b, ...more }) as CSSProperties;
const L = { pathLength: 1 } as const;
const draw = `${s.k} ${s.draw}`;
const pop = `${s.k} ${s.pop}`;
const gx = `${s.k} ${s.gx}`;
const gy = `${s.k} ${s.gy}`;

/** A 9:16 frame, top-left at (x, y), w wide. */
const frame = (x: number, y: number, fw: number, r = 6) => {
  const h = (fw * 16) / 9;
  return `M${x + r} ${y}h${fw - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 -${r} ${r}h-${fw - 2 * r}a${r} ${r} 0 0 1 -${r} -${r}v-${h - 2 * r}a${r} ${r} 0 0 1 ${r} -${r}Z`;
};

function Brief() {
  return (
    <>
      {/* the client's message: outline draws, then its lines are written */}
      <path {...L} className={`${draw} ${s.ink}`} style={w(0, 0.3)} d="M46 28h168a10 10 0 0 1 10 10v66a10 10 0 0 1-10 10H70l-9 16 1-16H46a10 10 0 0 1-10-10V38a10 10 0 0 1 10-10Z" />
      <rect className={`${gx} ${s.bar}`} style={w(0.22, 0.36)} x="56" y="50" width="136" height="8" rx="4" />
      <rect className={`${gx} ${s.bar}`} style={w(0.3, 0.44)} x="56" y="68" width="112" height="8" rx="4" />
      <rect className={`${gx} ${s.bar} ${s.loopLine}`} style={w(0.38, 0.52)} x="56" y="86" width="72" height="8" rx="4" />
      {/* what they send: their clips, as 9:16 frames */}
      <g className={pop} style={w(0.44, 0.58)}>
        <path className={s.ink} d={frame(40, 142, 40)} />
        <path className={s.inkFill} d="M56 164v14l11-7Z" />
      </g>
      <g className={pop} style={w(0.5, 0.64)}>
        <path className={s.ink} d={frame(90, 142, 40)} />
        <path className={s.inkFill} d="M106 164v14l11-7Z" />
      </g>
      {/* the reply: a quote, in cut red, ticked */}
      <g className={pop} style={w(0.66, 0.8)}>
        <path className={s.red} d="M156 150h118a10 10 0 0 1 10 10v34a10 10 0 0 1-10 10h-8l1.5 14-9.5-14H156a10 10 0 0 1-10-10v-34a10 10 0 0 1 10-10Z" />
        <rect className={s.onRed} x="190" y="168" width="70" height="6" rx="3" />
        <rect className={s.onRed} x="190" y="182" width="44" height="6" rx="3" />
      </g>
      <path {...L} className={`${draw} ${s.tick} ${s.loopTick}`} style={w(0.8, 0.94)} d="M160 177l6 6 10.5-14" />
    </>
  );
}

const days = [0, 1, 2, 3, 4];
// slots scheduled on the board: [day, row, red?]
const slots: [number, number, boolean][] = [[0, 0, false], [2, 0, false], [4, 0, false], [1, 1, false], [3, 1, true], [0, 1, false]];
function Plan() {
  const x0 = 30, y0 = 64, cw = 52, rh = 70;
  return (
    <>
      <path {...L} className={`${draw} ${s.ink}`} style={w(0, 0.26)} d="M40 24h240a10 10 0 0 1 10 10v172a10 10 0 0 1-10 10H40a10 10 0 0 1-10-10V34a10 10 0 0 1 10-10Z" />
      <path {...L} className={`${draw} ${s.ink}`} style={w(0.08, 0.28)} d="M30 56h260" />
      {days.slice(1).map((d) => (
        <path key={d} {...L} className={`${draw} ${s.soft}`} style={w(0.12 + d * 0.03, 0.3 + d * 0.03)} d={`M${x0 + d * cw} 56v160`} />
      ))}
      {days.map((d) => (
        <rect key={d} className={`${gx} ${s.bar}`} style={w(0.2 + d * 0.02, 0.32 + d * 0.02)} x={x0 + d * cw + 12} y="37" width="22" height="6" rx="3" />
      ))}
      {slots.map(([d, r, red], i) => {
        const x = x0 + d * cw + 13, y = y0 + r * rh + 4;
        return (
          <g key={i} className={`${pop} ${red ? s.loopPulse : ""}`} style={w(0.34 + i * 0.07, 0.46 + i * 0.07)}>
            {red ? (
              // the ad goes live here: a red 9:16 slot with its corner cut like the mark's
              <path className={s.red} d={`M${x} ${y}h${26 - 7.3}l7.3 13v${46 - 13}H${x}Z`} />
            ) : (
              <path className={s.ink} d={frame(x, y, 26, 5)} />
            )}
          </g>
        );
      })}
      {/* agreed: a tick badge on the board */}
      <g className={pop} style={w(0.84, 0.96)}>
        <rect className={s.red} x="254" y="14" width="40" height="28" rx="8" />
        <path className={s.tickOnRed} d="M265 28.5l5 5 9-11" />
      </g>
    </>
  );
}

function Make() {
  return (
    <>
      {/* the reel being made */}
      <path {...L} className={`${draw} ${s.ink}`} style={w(0, 0.24)} d={frame(24, 22, 96, 10)} />
      <path {...L} className={`${draw} ${s.ink}`} style={w(0.12, 0.28)} d="M62 84v28l22-14Z" />
      <rect className={s.soft2} x="36" y="176" width="72" height="4" rx="2" />
      <rect className={`${gx} ${s.red} ${s.loopBar}`} style={w(0.3, 0.94)} x="36" y="176" width="72" height="4" rx="2" />
      {/* the timeline: video clips, captions, sound */}
      <path {...L} className={`${draw} ${s.soft}`} style={w(0.06, 0.26)} d="M142 34h154M142 90h154M142 130h154M142 186h154" />
      <rect className={`${gx} ${s.clip}`} style={w(0.2, 0.32)} x="144" y="44" width="42" height="36" rx="6" />
      <g className={s.slip}>
        <rect className={`${gx} ${s.clip}`} style={w(0.26, 0.38)} x="190" y="44" width="58" height="36" rx="6" />
      </g>
      <rect className={`${gx} ${s.clip}`} style={w(0.32, 0.44)} x="252" y="44" width="42" height="36" rx="6" />
      <rect className={`${gx} ${s.bar}`} style={w(0.3, 0.42)} x="150" y="104" width="54" height="12" rx="6" />
      <rect className={`${gx} ${s.bar}`} style={w(0.36, 0.48)} x="222" y="104" width="62" height="12" rx="6" />
      <path {...L} className={`${draw} ${s.ink}`} style={w(0.34, 0.6)} d="M144 158c6-14 10 14 16 0s10-18 16 0 10 10 16 0 10-16 16 0 10 12 16 0 10-14 16 0 10 10 16 0 10-12 16 0 8 6 12 0" />
      {/* the cut: a red slant through the middle clip, on the brand angle */}
      <path {...L} className={`${draw} ${s.redS}`} style={w(0.56, 0.66)} d="M226.6 38 l-10.1 18 l-10.1 18 l-3.4 6" />
      {/* the playhead runs the timeline */}
      <g className={`${s.k} ${s.move} ${s.loopHead}`} style={w(0.28, 0.94, { "--dx": 150 })}>
        <path className={s.redS} d="M144 28v164" />
        <path className={s.red} d="M138 22h12v6.8l-6 4.2-6-4.2Z" />
      </g>
    </>
  );
}

function Launch() {
  return (
    <>
      {/* the reel, published: live dot, then the chart and the inquiries */}
      <path {...L} className={`${draw} ${s.ink}`} style={w(0, 0.22)} d={frame(24, 22, 96, 10)} />
      <rect className={`${s.k} ${s.fade} ${s.paperDeep}`} style={w(0.1, 0.24)} x="32" y="30" width="80" height="154" rx="5" />
      <g className={pop} style={w(0.18, 0.3)}>
        <rect className={s.red} x="36" y="36" width="34" height="16" rx="5" />
        <rect className={s.onRed} x="42" y="42" width="22" height="4" rx="2" />
      </g>
      <path {...L} className={`${draw} ${s.ink}`} style={w(0.2, 0.34)} d="M64 92v28l22-14Z" />
      {/* the chart */}
      <path {...L} className={`${draw} ${s.ink}`} style={w(0.22, 0.36)} d="M146 214h150" />
      <rect className={`${gy} ${s.inkFill}`} style={w(0.3, 0.46)} x="154" y="178" width="24" height="36" rx="3" />
      <rect className={`${gy} ${s.inkFill}`} style={w(0.36, 0.52)} x="188" y="156" width="24" height="58" rx="3" />
      <rect className={`${gy} ${s.inkFill}`} style={w(0.42, 0.58)} x="222" y="132" width="24" height="82" rx="3" />
      <path className={`${gy} ${s.red}`} style={w(0.48, 0.66)} d="M256 214V100h16.7l7.3 13V214Z" />
      {/* inquiries arrive */}
      <g className={`${pop} ${s.loopPing}`} style={w(0.6, 0.72, { "--n": 0 })}>
        <path className={s.ink} d="M156 26h66a8 8 0 0 1 8 8v8a8 8 0 0 1-8 8h-58l-5.6 10V34a8 8 0 0 1 8-8Z" />
        <rect className={s.bar} x="166" y="35" width="44" height="6" rx="3" />
      </g>
      <g className={`${pop} ${s.loopPing}`} style={w(0.7, 0.82, { "--n": 1 })}>
        <path className={s.ink} d="M176 64h74a8 8 0 0 1 8 8v8a8 8 0 0 1-8 8h-66l-5.6 10V72a8 8 0 0 1 8-8Z" />
        <rect className={s.bar} x="186" y="73" width="54" height="6" rx="3" />
      </g>
      <g className={`${pop} ${s.loopPing}`} style={w(0.8, 0.94, { "--n": 2 })}>
        <path className={s.red} d="M230 20h58a8 8 0 0 1 8 8v8a8 8 0 0 1-8 8h-50l-5.6 10V28a8 8 0 0 1 8-8Z" />
        <rect className={s.onRed} x="240" y="29" width="36" height="6" rx="3" />
      </g>
    </>
  );
}

const scenes: Record<Step["key"], () => React.JSX.Element> = { brief: Brief, plan: Plan, make: Make, launch: Launch };
const labels: Record<Step["key"], string> = {
  brief: "Your message comes in with your clips; a quote goes back.",
  plan: "Posts and an ad are scheduled across the week; the plan is agreed.",
  make: "A reel is cut on the timeline while the playhead runs.",
  launch: "The reel goes live, results rise and inquiries arrive.",
};

export function Diagram({ k }: { k: Step["key"] }) {
  const Scene = scenes[k];
  return (
    <svg className={s.svg} viewBox="0 0 320 240" role="img" aria-label={labels[k]}>
      <Scene />
    </svg>
  );
}
