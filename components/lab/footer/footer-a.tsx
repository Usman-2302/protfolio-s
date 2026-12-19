"use client";

// Footer A: "End card", polished (owner 2026-12-15: "a-end-card.html is better, polish it more"). Light editorial,
// like a film's last card: the closing line rises in, the hero's own buttons, three contact rows that answer the
// hand (an ink flood arrives along the cut), the credits with Samra's local time, and the page ends on the mark and
// the wordmark set as one closing lockup on the last line of paper. Footer B is the original, for before and after.
import Link from "next/link";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { Mark } from "@/components/mark";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { PrimaryCta, WhatsAppCta } from "@/components/lab/hero/cta";
import { WhatsAppGlyph } from "@/components/lab/hero/whatsapp-glyph";
import { External, UpArrow, pages, reduced } from "@/components/lab/nav/shared";
import { useTapStates } from "@/components/lab/nav/use-nav";
import { CopyEmail } from "./copy-email";
import s from "./footer-a.module.css";

// Samra's local time (her WhatsApp number is in Pakistan), for visitors in other time zones. Client only.
const fmt = () => new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Karachi" }).format(new Date());
const subscribe = (cb: () => void) => {
  const t = window.setInterval(cb, 15000);
  return () => window.clearInterval(t);
};
function useHerTime() {
  return useSyncExternalStore(subscribe, fmt, () => "");
}

const headline = "Tell me what your page needs.";

/** `quiet`: no closing card and no contact rows, for the Contact page, which is itself that card. */
export function FooterA({ quiet = false }: { quiet?: boolean } = {}) {
  const root = useRef<HTMLElement>(null);
  const close = useRef<HTMLElement>(null);
  const end = useRef<HTMLDivElement>(null);
  const time = useHerTime();
  useTapStates(root, s.tapped);

  // entrances, once each, when 15% in view: the closing line's words rise; the mark's halves arrive on the cut,
  // then the wordmark rises beside it. Hidden only after script has armed them, so nothing waits without JS.
  useEffect(() => {
    const els = [close.current, end.current].filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          el.dataset.in = "";
          window.setTimeout(() => (el.dataset.done = ""), reduced() ? 0 : 1400);
          io.unobserve(el);
        }),
      { threshold: 0.15 },
    );
    els.forEach((el) => {
      el.dataset.armed = "";
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  const toTop = () => window.scrollTo({ top: 0, behavior: reduced() ? "auto" : "smooth" });
  const handle = site.linkedin.replace(/^https?:\/\/(www\.)?/, "");

  return (
    <footer ref={root} className={s.ft}>
      <div className={s.wrap}>
        {!quiet && (<>
        <section ref={close} className={s.close} aria-labelledby="fta-h">
          <h2 id="fta-h" className={s.h} aria-label={headline}>
            {headline.split(" ").map((w, i) => (
              <span key={i}>
                <span className={s.wm} aria-hidden>
                  <span className={s.w} style={{ transitionDelay: `${i * 45}ms` }}>
                    {w}
                  </span>
                </span>{" "}
              </span>
            ))}
          </h2>
          <div className={s.act}>
            <p className={s.lede}>WhatsApp is the quickest way to reach me. The project form takes two minutes.</p>
            <div className={s.btns}>
              <PrimaryCta href="/contact">Start a project</PrimaryCta>
              <WhatsAppCta href={site.whatsapp.href}>WhatsApp me</WhatsAppCta>
            </div>
          </div>
        </section>

        <ul className={s.rows} aria-label="Contact">
          <li className={s.row}>
            <span className={s.flood} aria-hidden />
            <span className={s.label}>WhatsApp</span>
            <a className={s.value} href={site.whatsapp.href} target="_blank" rel="noopener" data-tap>
              {site.whatsapp.number}
            </a>
            <span className={s.meta}>Opens a chat with a first message ready</span>
            <span className={s.go} aria-hidden>
              <WhatsAppGlyph className={s.goGlyph} />
            </span>
          </li>
          <li className={s.row}>
            <span className={s.flood} aria-hidden />
            <span className={s.label}>Email</span>
            <CopyEmail iconOnly classes={{ root: s.copy, addr: s.value, btn: s.copyBtn, tick: s.tick, msg: s.meta }} />
          </li>
          <li className={s.row}>
            <span className={s.flood} aria-hidden />
            <span className={s.label}>LinkedIn</span>
            <a className={s.value} href={site.linkedin} target="_blank" rel="noopener" data-tap>
              {site.name}
              <span className="sr-only"> on LinkedIn (opens in a new tab)</span>
            </a>
            <span className={s.meta}>{handle}</span>
            <span className={s.go} aria-hidden>
              <External className={s.goGlyph} />
            </span>
          </li>
        </ul>
        </>)}

        <div className={s.credits}>
          <nav aria-label="Services">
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
          <nav aria-label="Pages">
            <h3>Pages</h3>
            <ul>
              {pages.map((p) => (
                <li key={p.href}>
                  <Link className={s.ul} href={p.href} data-tap>
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className={s.time}>
            <h3>Her time</h3>
            <p className={s.clock}>
              <span className={s.digits}>{time || "--:--"}</span> in Pakistan
            </p>
            <p className={s.note}>She works with businesses in every time zone.</p>
          </div>
        </div>

        <div ref={end} className={s.end}>
          <button type="button" className={s.markBtn} aria-label="Back to top" onClick={toTop} data-tap>
            <Mark className={s.mark} />
          </button>
          <p className={s.wordWrap} aria-hidden>
            <span className={s.word}>{site.name}</span>
          </p>
        </div>
        <div className={s.small}>
          <span>&copy; 2026 {site.name}. {site.line}.</span>
          <span className={s.smallLinks}>
            <Link className={s.ul} href="/privacy" data-tap>
              Privacy
            </Link>
            <button type="button" className={`${s.ul} ${s.top}`} onClick={toTop} data-tap>
              Back to top <UpArrow className={s.up} />
            </button>
          </span>
        </div>
      </div>
    </footer>
  );
}
