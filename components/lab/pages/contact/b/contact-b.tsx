"use client";

// LAB ONLY. Contact, direction B: "The chat".
// Her clients already talk to her on WhatsApp, so the brief is a conversation in that shape: one question at a
// time, in her words, answered at a composer that sits at the thumb (and above the phone's keyboard). Your answers
// stack as your messages; tap one to change it. Choices are quick replies. At the end the brief is shown whole,
// ready to send here, or on WhatsApp where it arrives already written. ?service= preselects, ?case= is mentioned;
// ?fail=1 shows the error state in the lab.
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type CSSProperties, type FormEvent, type KeyboardEvent } from "react";
import { budgets, budgetsMock, compose, empty, fromQuery, sendBrief, serviceOptions, waHref, type Brief, type Field, type SendState } from "../shared/brief";
import { Channels, Next, SendButton, Sent, Words, parts, useReveal } from "../shared/parts";
import { WhatsAppCta } from "@/components/lab/hero/cta";
import s from "./contact-b.module.css";

type Step = { f: Field; ask: (b: Brief) => string; kind: "text" | "url" | "area" | "choice"; optional?: boolean; check?: (v: string) => string | null; auto?: string };
const steps: Step[] = [
  { f: "name", kind: "text", auto: "name", ask: () => "Hi, I'm Samra. What's your name?", check: (v) => (v.trim() ? null : "Your name, so I know who I'm talking to.") },
  { f: "business", kind: "text", auto: "organization", ask: (b) => `Nice to meet you, ${b.name.trim().split(" ")[0]}. What's the business called?`, check: (v) => (v.trim() ? null : "The business name. If it has none yet, your own name is fine.") },
  { f: "link", kind: "url", auto: "url", optional: true, ask: () => "Do you have a page I can look at? Instagram, Facebook, a website or your @handle.", check: (v) => (!v.trim() || /^(https?:\/\/)?[\w-]+(\.[\w-]+)+(\/\S*)?$/i.test(v.trim()) || /^@[\w.]+$/.test(v.trim()) ? null : "That doesn't look like a link. Paste the page address, or your @handle.") },
  { f: "service", kind: "choice", ask: () => "What do you need help with?" },
  { f: "budget", kind: "choice", optional: true, ask: () => "Roughly what budget do you have in mind each month?" },
  { f: "message", kind: "area", ask: () => "Last one: what would a good month look like? What you sell, who buys it, what you'd like more of.", check: (v) => (v.trim().length >= 10 ? null : "A line or two is enough.") },
];
const choices: Partial<Record<Field, { id: string; label: string }[]>> = { service: serviceOptions, budget: budgets };
const answerLabel = (f: Field, v: string) => choices[f]?.find((c) => c.id === v)?.label ?? v;

/** Keeps the composer above the phone's on-screen keyboard. */
function useKeyboardInset() {
  const [inset, setInset] = useState(0);
  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;
    const on = () => setInset(Math.max(0, window.innerHeight - vv.height - vv.offsetTop));
    vv.addEventListener("resize", on);
    vv.addEventListener("scroll", on);
    return () => { vv.removeEventListener("resize", on); vv.removeEventListener("scroll", on); };
  }, []);
  return inset;
}

export function ContactB() {
  const q = useSearchParams();
  const pre = useMemo(() => fromQuery(q), [q]);
  const fail = q.get("fail") === "1";
  const head = useRef<HTMLElement>(null);
  const field = useRef<HTMLInputElement & HTMLTextAreaElement>(null);
  const chipsRef = useRef<HTMLDivElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const [b, setB] = useState<Brief>({ ...empty, service: pre.service });
  const [at, setAt] = useState(0); // the step being asked; steps.length = the review
  const [maxAt, setMaxAt] = useState(0);
  const [draft, setDraft] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [send, setSend] = useState<SendState>("idle");
  const [sendErr, setSendErr] = useState("");
  const [started, setStarted] = useState(false);
  const kb = useKeyboardInset();
  useReveal(head);

  const step = steps[at];
  const review = at >= steps.length;

  // each new question: focus its answer and keep the end of the thread in view (only once the visitor has begun)
  useEffect(() => {
    if (!started) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    endRef.current?.scrollIntoView({ block: "nearest", behavior: still ? "auto" : "smooth" });
    if (review) return;
    if (step.kind === "choice") chipsRef.current?.querySelector<HTMLInputElement>("input:checked, input")?.focus({ preventScroll: true });
    else field.current?.focus({ preventScroll: true });
  }, [at, started, review, step]);

  const go = (n: number) => {
    const s2 = steps[n];
    setAt(n);
    setMaxAt((m) => Math.max(m, n));
    setDraft(s2 ? b[s2.f] : "");
    setErr(null);
    setStarted(true);
  };
  const answer = (v: string) => {
    const e = step.check?.(v) ?? (step.kind === "choice" && !step.optional && !v ? "Pick one: “Not sure yet” is fine." : null);
    if (e) { setErr(e); return; }
    setB((x) => ({ ...x, [step.f]: v }));
    // after an edit, go back to where the visitor had got to
    go(at < maxAt ? maxAt : at + 1);
  };
  const submitStep = (e: FormEvent) => { e.preventDefault(); answer(step.kind === "choice" ? b[step.f] : draft); };
  const areaKey = (e: KeyboardEvent<HTMLTextAreaElement>) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); answer(draft); } };

  const sendIt = async (e: FormEvent) => {
    e.preventDefault();
    if (send === "sending") return;
    setSend("sending");
    setSendErr("");
    try {
      await sendBrief(b, { fail });
      setSend("sent");
      requestAnimationFrame(() => document.querySelector<HTMLElement>("[data-sent]")?.focus());
    } catch (x) {
      setSend("error");
      setSendErr((x as Error).message);
    }
  };

  const shownSteps = steps.slice(0, review ? steps.length : at + 1);
  return (
    <>
      <header ref={head} className={s.head}>
        <div className={`${parts.wrap} ${s.headIn}`}>
          <h1 className={s.title}><Words text="Start a project" /></h1>
          <p className={`${s.lead} ${parts.rise}`} style={{ "--r": 3 } as CSSProperties}>
            Six short questions, one at a time. Or skip them and message me on WhatsApp: same person, same answer.
          </p>
          <aside className={`${s.aside} ${parts.rise}`} style={{ "--r": 4 } as CSSProperties} aria-label="Other ways to reach me">
            <Channels brief={b} caseTitle={pre.caseTitle} />
          </aside>
        </div>
      </header>

      <div className={`${parts.wrap} ${s.grid}`}>

        <section className={s.chat} aria-label="The brief, as a conversation" style={{ "--kb": `${kb}px` } as CSSProperties}>
          {send === "sent" ? (
            <Sent brief={b} caseTitle={pre.caseTitle} onEdit={() => { setSend("idle"); go(0); }} />
          ) : (
            <>
              <div className={s.thread} role="log" aria-live="polite" aria-relevant="additions">
                {shownSteps.map((st, i) => {
                  const v = b[st.f];
                  const answered = i < at || (review && i < steps.length);
                  return (
                    <div key={st.f} className={s.pair}>
                      <p className={`${s.msg} ${s.her}`}>
                        {i === 0 && <span className={s.avatar} aria-hidden />}
                        {i === 0 && pre.caseTitle ? `Hi, I'm Samra. You came from ${pre.caseTitle}, so I'll know which work you mean. What's your name?` : st.ask(b)}
                        {st.f === "service" && pre.service && i === at && <span className={s.aside2}> I&apos;ve picked the one you came from; change it if you like.</span>}
                      </p>
                      {answered && (
                        <button type="button" className={`${s.msg} ${s.you}`} onClick={() => go(i)} aria-label={`Your answer: ${v ? answerLabel(st.f, v) : "skipped"}. Change it`}>
                          <span>{v ? answerLabel(st.f, v) : <em className={s.skipped}>Skipped</em>}</span>
                          <span className={s.edit} aria-hidden>Change</span>
                        </button>
                      )}
                    </div>
                  );
                })}
                {review && (
                  <div className={s.pair}>
                    <p className={`${s.msg} ${s.her}`}>Here&apos;s your brief. Send it from here, or on WhatsApp if you&apos;d rather we chat there.</p>
                    <pre className={s.brief}>{compose(b, pre.caseTitle)}</pre>
                  </div>
                )}
                <div ref={endRef} className={s.end} />
              </div>

              {!review ? (
                <form className={s.composer} onSubmit={submitStep} noValidate>
                  <div className={s.progress} aria-hidden><span style={{ "--p": at / steps.length } as CSSProperties} /></div>
                  <p className={s.count}>{at + 1} of {steps.length}{step.optional ? ", optional" : ""}</p>
                  {step.kind === "choice" ? (
                    <div ref={chipsRef} className={s.chips} role="radiogroup" aria-label={step.ask(b)} data-mock={step.f === "budget" ? budgetsMock : undefined}>
                      {choices[step.f]!.map((c) => (
                        <label key={c.id} className={s.chip}>
                          <input type="radio" name={step.f} value={c.id} checked={b[step.f] === c.id} onChange={() => { setB((x) => ({ ...x, [step.f]: c.id })); setErr(null); }} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); answer(c.id); } }} />
                          <span className={s.chipFill} aria-hidden />
                          <span className={s.chipT}>{c.label}</span>
                        </label>
                      ))}
                    </div>
                  ) : step.kind === "area" ? (
                    <textarea ref={field} className={`${s.input} ${s.area}`} rows={3} value={draft} onChange={(e) => { setDraft(e.target.value); setErr(null); }} onKeyDown={areaKey} aria-label={step.ask(b)} aria-invalid={err ? true : undefined} aria-describedby={err ? "chat-err" : undefined} />
                  ) : (
                    <input
                      ref={field}
                      className={s.input}
                      value={draft}
                      onChange={(e) => { setDraft(e.target.value); setErr(null); }}
                      aria-label={step.ask(b)}
                      aria-invalid={err ? true : undefined}
                      aria-describedby={err ? "chat-err" : undefined}
                      autoComplete={step.auto}
                      enterKeyHint="next"
                      {...(step.kind === "url" ? { inputMode: "url" as const, autoCapitalize: "none", autoCorrect: "off", spellCheck: false } : {})}
                    />
                  )}
                  <p id="chat-err" className={s.err} aria-live="assertive">{err}</p>
                  <div className={s.row}>
                    {at > 0 && <button type="button" className={s.back} onClick={() => go(at - 1)}>Back</button>}
                    {step.optional && <button type="button" className={s.skip} onClick={() => { setB((x) => ({ ...x, [step.f]: "" })); go(at < maxAt ? maxAt : at + 1); }}>Skip</button>}
                    <button type="submit" className={s.next}>
                      <span className={s.nextSlot} aria-hidden />
                      {at === steps.length - 1 ? "See the brief" : "Next"}
                    </button>
                  </div>
                </form>
              ) : (
                <form className={`${s.composer} ${s.final}`} onSubmit={sendIt}>
                  {send === "error" && <p className={s.sendErr} role="alert">{sendErr}</p>}
                  <div className={s.row}>
                    <SendButton state={send} />
                    <WhatsAppCta href={waHref(compose(b, pre.caseTitle))}>Send on WhatsApp</WhatsAppCta>
                  </div>
                </form>
              )}
            </>
          )}
        </section>

        <section className={`${s.nextBlock} ${parts.rise}`} style={{ "--r": 5 } as CSSProperties} aria-labelledby="chat-next">
          <h2 id="chat-next" className={s.asideH}>What happens next</h2>
          <Next />
        </section>
      </div>
    </>
  );
}
