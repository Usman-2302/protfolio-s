"use client";

// LAB ONLY. Contact, direction A: "The brief".
// One calm sheet: six questions a business owner can answer in a minute, each field answering the hand (focus
// draws the cut slot beside its label, a valid answer ticks, a missing one says what to do in plain words).
// Beside it, the two channels that send today (WhatsApp, which writes the brief out for you once you've started,
// and email with copy) and what happens next. Phone: WhatsApp first and obvious, then the sheet; fields keep
// clear of the keyboard and use the right keyboard. ?service= preselects, ?case= is mentioned; ?fail=1 shows
// the error state in the lab.
import { useSearchParams } from "next/navigation";
import { useId, useMemo, useRef, useState, type ChangeEvent, type CSSProperties, type FormEvent, type ReactNode } from "react";
import { budgets, budgetsMock, empty, fromQuery, sendBrief, serviceOptions, validate, type Brief, type Errors, type Field, type SendState } from "../shared/brief";
import { Channels, Next, SendButton, Sent, Words, parts, useReveal } from "../shared/parts";
import s from "./contact-a.module.css";

function Row({ id, label, hint, error, valid, optional, children }: { id: string; label: string; hint?: string; error?: string; valid?: boolean; optional?: boolean; children: ReactNode }) {
  return (
    <div className={s.row} data-invalid={error ? "" : undefined} data-valid={valid ? "" : undefined}>
      <label htmlFor={id} className={s.label}>
        <span className={s.lSlot} aria-hidden />
        {label}
        {optional && <span className={s.opt}>optional</span>}
        <span className={s.tick} aria-hidden />
      </label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className={s.hint}>{hint}</p>}
      <p id={`${id}-err`} className={s.err} aria-live="polite">{error ? <><span className={s.errMark} aria-hidden />{error}</> : null}</p>
    </div>
  );
}

export function ContactA() {
  const q = useSearchParams();
  const pre = useMemo(() => fromQuery(q), [q]);
  const fail = q.get("fail") === "1";
  const uid = useId();
  const id = (f: string) => `${uid}-${f}`;
  const head = useRef<HTMLElement>(null);
  const summary = useRef<HTMLDivElement>(null);
  const sentRef = useRef<HTMLDivElement>(null);
  const [b, setB] = useState<Brief>({ ...empty, service: pre.service });
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [tried, setTried] = useState(false);
  const [send, setSend] = useState<SendState>("idle");
  const [sendErr, setSendErr] = useState("");
  useReveal(head);

  const all = validate(b);
  const shown: Errors = Object.fromEntries(Object.entries(all).filter(([k]) => tried || touched[k as Field])) as Errors;
  const ok = (f: Field) => !all[f] && (touched[f] || tried) && Boolean(b[f].trim());
  const set = (f: Field) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setB((x) => ({ ...x, [f]: e.target.value }));
  const blur = (f: Field) => () => setTouched((t) => ({ ...t, [f]: true }));
  const aria = (f: Field, hint = false) => ({
    "aria-invalid": shown[f] ? true : undefined,
    "aria-describedby": [shown[f] ? `${id(f)}-err` : null, hint && !shown[f] ? `${id(f)}-hint` : null].filter(Boolean).join(" ") || undefined,
  });

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (send === "sending") return;
    setTried(true);
    if (Object.keys(all).length) {
      requestAnimationFrame(() => summary.current?.focus());
      return;
    }
    setSend("sending");
    setSendErr("");
    try {
      await sendBrief(b, { fail });
      setSend("sent");
      requestAnimationFrame(() => sentRef.current?.querySelector<HTMLElement>("[data-sent]")?.focus());
    } catch (err) {
      setSend("error");
      setSendErr((err as Error).message);
    }
  };

  const errList = Object.entries(all) as [Field, string][];
  return (
    <>
      <header ref={head} className={s.head}>
        <div className={`${parts.wrap} ${s.headIn}`}>
          <h1 className={s.title}><Words text="Start a project" /></h1>
          <p className={`${s.lead} ${parts.rise}`} style={{ "--r": 3 } as CSSProperties}>
            Three ways in, all answered by me. WhatsApp is the quickest; the brief below takes about a minute.
            {pre.caseTitle && <> You came from <strong>{pre.caseTitle}</strong>: I&apos;ll know which work you mean.</>}
          </p>
          <aside className={`${s.aside} ${parts.rise}`} style={{ "--r": 4 } as CSSProperties} aria-label="Other ways to reach me">
            <Channels brief={b} caseTitle={pre.caseTitle} />
          </aside>
        </div>
      </header>

      <div className={`${parts.wrap} ${s.grid}`}>

        <div ref={sentRef} className={s.main}>
          {send === "sent" ? (
            <Sent brief={b} caseTitle={pre.caseTitle} onEdit={() => setSend("idle")} />
          ) : (
            <form className={s.sheet} noValidate onSubmit={submit} aria-labelledby={`${uid}-h`}>
              <h2 id={`${uid}-h`} className={s.sheetH}>The brief</h2>

              {tried && errList.length > 0 && (
                <div ref={summary} className={s.summary} role="alert" tabIndex={-1}>
                  <p className={s.sumH}>{errList.length === 1 ? "One thing to fix" : `${errList.length} things to fix`} before it can go:</p>
                  <ul>
                    {errList.map(([f, m]) => <li key={f}><a href={`#${id(f)}`} onClick={(e) => { e.preventDefault(); document.getElementById(id(f))?.focus(); }}>{m}</a></li>)}
                  </ul>
                </div>
              )}

              <div className={s.pair}>
                <Row id={id("name")} label="Your name" error={shown.name} valid={ok("name")}>
                  <input id={id("name")} className={s.input} name="name" autoComplete="name" enterKeyHint="next" value={b.name} onChange={set("name")} onBlur={blur("name")} {...aria("name")} />
                </Row>
                <Row id={id("reach")} label="WhatsApp number or email" hint="Where I should reply. For a number, include the country code." error={shown.reach} valid={ok("reach")}>
                  <input id={id("reach")} className={s.input} name="reach" type="text" inputMode="email" autoComplete="email" autoCapitalize="none" autoCorrect="off" spellCheck={false} enterKeyHint="next" value={b.reach} onChange={set("reach")} onBlur={blur("reach")} {...aria("reach", true)} />
                </Row>
              </div>

              <Row id={id("business")} label="Business" error={shown.business} valid={ok("business")}>
                <input id={id("business")} className={s.input} name="organization" autoComplete="organization" enterKeyHint="next" value={b.business} onChange={set("business")} onBlur={blur("business")} {...aria("business")} />
              </Row>

              <Row id={id("link")} label="Link to your page" optional hint="Instagram, Facebook, website or your @handle." error={shown.link} valid={ok("link")}>
                <input id={id("link")} className={s.input} name="url" type="text" inputMode="url" autoComplete="url" autoCapitalize="none" autoCorrect="off" spellCheck={false} enterKeyHint="next" value={b.link} onChange={set("link")} onBlur={blur("link")} {...aria("link", true)} />
              </Row>

              <fieldset className={s.set}>
                <legend className={s.label}><span className={s.lSlot} aria-hidden />What do you need?</legend>
                <div className={s.chips}>
                  {serviceOptions.map((o) => (
                    <label key={o.id} className={s.chip}>
                      <input type="radio" name="service" value={o.id} checked={b.service === o.id} onChange={() => setB((x) => ({ ...x, service: o.id }))} />
                      <span className={s.chipFill} aria-hidden />
                      <span className={s.chipT}>{o.label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset className={s.set} data-mock={budgetsMock}>
                <legend className={s.label}><span className={s.lSlot} aria-hidden />Budget per month <span className={s.opt}>optional</span></legend>
                <div className={s.chips}>
                  {budgets.map((o) => (
                    <label key={o.id} className={s.chip}>
                      <input type="radio" name="budget" value={o.id} checked={b.budget === o.id} onChange={() => setB((x) => ({ ...x, budget: o.id }))} />
                      <span className={s.chipFill} aria-hidden />
                      <span className={s.chipT}>{o.label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <Row id={id("message")} label="What would a good month look like?" hint="What you sell, who buys it, and what you'd like more of. A line or two is enough." error={shown.message} valid={ok("message")}>
                <textarea id={id("message")} className={`${s.input} ${s.area}`} name="message" rows={4} value={b.message} onChange={set("message")} onBlur={blur("message")} {...aria("message", true)} />
              </Row>

              {send === "error" && (
                <p className={s.sendErr} role="alert"><span className={s.errMark} aria-hidden />{sendErr}</p>
              )}
              <p className={s.footNote}>Needed: your name, where to reply, the business or its link, and a line about what you need.</p>
              <div className={s.foot}>
                <SendButton state={send} />
              </div>
            </form>
          )}
        </div>
        <section className={`${s.nextBlock} ${parts.rise}`} style={{ "--r": 5 } as CSSProperties} aria-labelledby={`${uid}-next`}>
          <h2 id={`${uid}-next`} className={s.asideH}>What happens next</h2>
          <Next />
        </section>
      </div>
    </>
  );
}
