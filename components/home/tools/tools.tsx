"use client";

// Home section 8, Tools, version B: "By service" (owner picked B, 2026-12-19: "need alot of work here ...
// need more premium and better design cards and this section can be way better"; rework).
// The tools grouped by what they do (ads and pages, editing, writing, design), each group headed in the display
// face, like a studio's capability list. Every tool is a card with its real mark at a confident size, what Samra
// uses it for and the services it serves; each card is a link to the service page that lists it, so it answers
// the hand honestly: it lifts, an ink flood arrives in the mark's tile along the cut, and its foot turns from
// the services it serves into "Open the service". Above, service filters keep the tools a service runs on lit.
// Data: content/tools.ts (real tools from content/services.ts; marks from simple-icons, CC0).
import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { toolKinds, tools } from "@/content/tools";
import { services } from "@/content/services";
import type { ServiceSlug } from "@/content/types";
import { Words, rise, riseStyle, useReveal } from "@/components/home/pricing/reveal";
import f from "@/components/home/pricing/section.module.css";
import { useTapStates } from "@/components/nav/use-nav";
import { Logo, short } from "./shared";
import s from "./tools.module.css";

const serviceName = (slug: ServiceSlug) => services.find((x) => x.slug === slug)?.name ?? slug;

export function HomeTools() {
  const root = useReveal<HTMLElement>();
  useTapStates(root, s.tapped); // a touch press shows at once, before the page moves on
  const [pick, setPick] = useState<ServiceSlug | null>(null);
  const svc = pick && services.find((x) => x.slug === pick);
  const uses = (t: (typeof tools)[number]) => !pick || t.services.includes(pick);
  const count = tools.filter(uses).length;
  let n = 0;

  return (
    <section ref={root} className={f.sec} aria-labelledby="tb-h">
      <div className={f.wrap}>
        <header className={f.head}>
          <Words text="The tools behind the work." className={f.h2} id="tb-h" />
          <p className={`${f.lead} ${rise}`} style={riseStyle(1)}>
            Industry-standard software, each one doing one job well. Pick a service to see what it runs on.
          </p>
        </header>

        <div className={`${s.bar} ${rise}`} style={riseStyle(2)}>
          <div className={s.chips} role="group" aria-label="Show the tools a service uses">
            <button type="button" data-tap className={s.chip} aria-pressed={pick === null} onClick={() => setPick(null)}>
              All <span className={s.n}>{tools.length}</span>
            </button>
            {services.map((x) => (
              <button key={x.slug} type="button" data-tap className={s.chip} aria-pressed={pick === x.slug} onClick={() => setPick(pick === x.slug ? null : x.slug)}>
                {short[x.slug]} <span className={s.n}>{tools.filter((t) => t.services.includes(x.slug)).length}</span>
              </button>
            ))}
          </div>
          <p className={s.status} aria-live="polite">
            <span>{svc ? `${count} tools for ${svc.name.toLowerCase()}` : `${count} tools across five services`}</span>
            {svc && (
              <Link href={`/services/${svc.slug}`} className={`${f.link} ${s.go}`}>
                See the service
              </Link>
            )}
          </p>
        </div>

        <div className={s.groups}>
          {toolKinds.map((g, gi) => {
            const list = tools.filter((t) => t.kind === g.kind);
            const lit = list.some(uses);
            return (
              <section key={g.kind} className={`${s.group} ${rise}`} style={riseStyle(3 + gi * 0.5)} data-off={!lit || undefined} aria-labelledby={`tb-g-${g.kind}`}>
                <div className={s.gHead}>
                  <h3 id={`tb-g-${g.kind}`} className={s.gName}>{g.name}</h3>
                  <p className={s.gLine}>{g.line}</p>
                </div>
                <ul className={s.cards}>
                  {list.map((t) => {
                    const on = uses(t);
                    const k = n++;
                    return (
                      <li key={t.name} className={s.cell}>
                        <Link
                          href={`/services/${t.services[0]}`}
                          data-tap
                          className={s.card}
                          data-off={!on || undefined}
                          data-hit={(pick && on) || undefined}
                          style={{ "--k": k } as CSSProperties}
                          aria-label={`${t.name}: ${t.use}. Open ${serviceName(t.services[0])}`}
                        >
                          <span className={s.top}>
                            <span className={s.tile} aria-hidden>
                              <span className={s.flood} />
                              <span className={s.logo} data-word={!t.logo || undefined}>
                                <Logo tool={t} />
                              </span>
                            </span>
                            <span className={s.slot} aria-hidden />
                          </span>
                          <span className={s.name}>{t.name}</span>
                          <span className={s.use}>{t.use}</span>
                          <span className={s.foot} aria-hidden>
                            <span className={s.roll}>
                              <span className={s.footA}>{t.services.map((x) => short[x]).join(" and ")}</span>
                              <span className={s.footB}>Open the service</span>
                            </span>
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
    </section>
  );
}
