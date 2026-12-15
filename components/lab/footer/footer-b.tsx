"use client";

// Footer B: the ORIGINAL "End card" (research/lab/footer/a-end-card.html), ported as it was, so the owner can see
// the polished version (Footer A) beside it. Light editorial: the closing line, WhatsApp and the form, email with
// copy, the credits, and the mark set large as the closing object (halves arrive on the cut once; back to top).
import Link from "next/link";
import { useEffect, useRef } from "react";
import { Mark } from "@/components/mark";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { Arrow, External, UpArrow, pages, reduced } from "@/components/lab/nav/shared";
import { useTapStates } from "@/components/lab/nav/use-nav";
import { CopyEmail } from "./copy-email";
import s from "./footer-b.module.css";

export function FooterB() {
  const root = useRef<HTMLElement>(null);
  const end = useRef<HTMLDivElement>(null);
  useTapStates(root, s.tapped);
  useEffect(() => {
    const el = end.current;
    if (!el) return;
    el.dataset.armed = "";
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.dataset.in = "";
        window.setTimeout(() => (el.dataset.done = ""), reduced() ? 0 : 950);
        io.disconnect();
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const toTop = () => window.scrollTo({ top: 0, behavior: reduced() ? "auto" : "smooth" });

  return (
    <footer ref={root} className={s.ft}>
      <div className={s.wrap}>
        <section className={s.close} aria-labelledby="ftb-h">
          <h2 id="ftb-h" className={s.h}>Tell me what your page needs.</h2>
          <div className={s.act}>
            <p>WhatsApp is the quickest way to reach me. The project form takes two minutes.</p>
            <div className={s.btns}>
              <a className={s.btn} href={site.whatsapp.href} target="_blank" rel="noopener" data-tap>
                Message on WhatsApp <Arrow className={s.arr} />
              </a>
              <Link className={`${s.btn} ${s.line}`} href="/contact" data-tap>
                Start a project
              </Link>
            </div>
          </div>
        </section>

        <div className={s.cols}>
          <div className={s.cMail}>
            <h3>Email</h3>
            <CopyEmail classes={{ root: s.copy, addr: `${s.addr} ${s.ul}`, btn: s.copyBtn, tick: s.tick, msg: s.msg }} />
          </div>
          <nav className={s.cSvc} aria-label="Services">
            <h3>Services</h3>
            <ul>
              {services.map((sv) => (
                <li key={sv.slug}>
                  <Link className={s.ul} href={`/services/${sv.slug}`} data-tap>
                    {sv.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav className={s.cPages} aria-label="Pages">
            <h3>Pages</h3>
            <ul>
              {pages.filter((p) => p.href !== "/services").map((p) => (
                <li key={p.href}>
                  <Link className={s.ul} href={p.href} data-tap>
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className={s.cElse}>
            <h3>Elsewhere</h3>
            <ul>
              <li>
                <a className={s.ul} href={site.linkedin} target="_blank" rel="noopener" data-tap>
                  LinkedIn
                  <External className={s.ext} />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a className={s.ul} href={site.whatsapp.href} target="_blank" rel="noopener" data-tap>
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div ref={end} className={s.end}>
          <button type="button" className={s.markBtn} aria-label="Back to top" onClick={toTop} data-tap>
            <Mark className={s.mark} />
          </button>
          <div className={s.base}>
            <div>
              <span className={s.word}>{site.name}</span>
              <span>{site.line}. &copy; 2026 {site.name}</span>
            </div>
            <nav className={s.legal} aria-label="Legal">
              <Link className={s.ul} href="/privacy" data-tap>
                Privacy
              </Link>
              <button type="button" className={`${s.ul} ${s.top}`} onClick={toTop} data-tap>
                Back to top <UpArrow className={s.up} />
              </button>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
