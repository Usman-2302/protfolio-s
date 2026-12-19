"use client";

// Home section "process", version A: "Walk-through" (owner's pick, 2026-12-19; round 2).
// The sticky-steps form (diabrowser, granola): the heading and a four-step index hold still on the left while
// the steps scroll past on the right. Text holds still; only progress follows the wheel: the index's cut-red
// rail fills, the step at mid-screen is lit, and each step's diagram is scrubbed by that step's progress
// (owner: "reduce size of numbering but increase this icon or visual ... animated diagrams").
// Phone: no pin; a rail runs down the left of the steps and each diagram, full width, scrubs the same way.
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { process, type Step } from "@/content/process";
import { PrimaryCta } from "@/components/hero/cta";
import { Words, kit, reduced, useReveal } from "@/components/home/services/kit";
import { Diagram } from "./diagrams";
import s from "./process.module.css";

function StepBlock({ st, i, on }: { st: Step; i: number; on: boolean }) {
  return (
    <article id={`proc-a-${st.key}`} className={s.step} data-on={on || undefined} aria-labelledby={`proc-a-${st.key}-h`}>
      <div className={s.visual} data-visual>
        <Diagram k={st.key} />
      </div>
      <div className={s.copy}>
        <span className={`${kit.meta} ${s.idx}`}>Step {i + 1} of {process.length}</span>
        <h3 id={`proc-a-${st.key}-h`} className={s.title}>
          {st.title}
          <span className={s.line}>{st.line}</span>
        </h3>
        <p className={s.text}>{st.text}</p>
        <dl className={s.pair}>
          <div><dt className={kit.meta}>From you</dt><dd>{st.you}</dd></div>
          <div><dt className={kit.meta}>You get</dt><dd>{st.get}</dd></div>
        </dl>
      </div>
    </article>
  );
}

export function HomeProcess() {
  const root = useRef<HTMLElement>(null);
  const col = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(0);
  useReveal(root);

  // one frame function: rail progress over the column, the lit step, and each diagram's own progress
  // (0 when its top meets the bottom of the screen, 1 when its middle reaches the middle of the screen)
  useEffect(() => {
    const c = col.current;
    const r = root.current;
    if (!c || !r) return;
    const still = reduced();
    const visuals = [...c.querySelectorAll<HTMLElement>("[data-visual]")];
    let raf = 0;
    const frame = () => {
      raf = 0;
      const vh = window.innerHeight;
      const mid = vh / 2;
      const box = c.getBoundingClientRect();
      r.style.setProperty("--p", Math.min(1, Math.max(0, (mid - box.top) / box.height)).toFixed(4));
      let k = 0;
      [...c.children].forEach((el, i) => { if (el.getBoundingClientRect().top < mid) k = i; });
      setOn((o) => (o === k ? o : k));
      if (still) return;
      visuals.forEach((v, i) => {
        const b = v.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (vh - b.top) / (vh / 2 + b.height / 2)));
        v.style.setProperty("--s", p.toFixed(4));
        // one calm loop: the lit step, once its build is complete and it is on screen
        const loop = i === k && p >= 0.999 && b.bottom > 0 && b.top < vh;
        if (loop) v.dataset.loop = "";
        else delete v.dataset.loop;
      });
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(frame); };
    frame();
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    return () => { window.removeEventListener("scroll", ask); window.removeEventListener("resize", ask); cancelAnimationFrame(raf); };
  }, []);

  const jump = (key: string) => {
    document.getElementById(`proc-a-${key}`)?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "center" });
  };

  return (
    <section ref={root} className={`${kit.section} ${s.sec}`} aria-labelledby="proc-a-h" style={{ "--p": 0 } as CSSProperties}>
      <div className={`${kit.wrap} ${s.grid}`}>
        <div className={s.side}>
          <div className={s.sticky}>
            <h2 id="proc-a-h" className={kit.h2}><Words text="How a project runs" /></h2>
            <p className={`${s.lead} ${kit.rise}`} style={{ "--r": 2 } as CSSProperties}>
              Four steps from the first message to the monthly report. You always know what happens next and what I need from you.
            </p>
            <ol className={`${s.index} ${kit.rise}`} style={{ "--r": 3 } as CSSProperties} aria-label="Steps">
              <span className={s.rail} aria-hidden><span className={s.railFill} /></span>
              {process.map((st, i) => (
                <li key={st.key}>
                  <button type="button" className={s.jump} aria-current={on === i ? "step" : undefined} onClick={() => jump(st.key)}>
                    <span className={kit.meta}>{String(i + 1).padStart(2, "0")}</span>
                    {st.title}
                  </button>
                </li>
              ))}
            </ol>
            <div className={`${s.cta} ${kit.rise}`} style={{ "--r": 4 } as CSSProperties}>
              <PrimaryCta href="/contact">Start with a brief</PrimaryCta>
            </div>
          </div>
        </div>

        <div ref={col} className={s.steps}>
          {process.map((st, i) => <StepBlock key={st.key} st={st} i={i} on={on === i} />)}
        </div>

        <div className={s.ctaPhone}>
          <PrimaryCta href="/contact">Start with a brief</PrimaryCta>
        </div>
      </div>
    </section>
  );
}
