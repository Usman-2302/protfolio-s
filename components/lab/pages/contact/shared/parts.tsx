"use client";

// LAB ONLY. Contact shared parts: the two direct channels (WhatsApp, email with copy), what happens next, the
// send button with its four states, and the honest after-send panel.
import { WhatsAppCta } from "@/components/lab/hero/cta";
import { CopyEmail } from "@/components/lab/footer/copy-email";
import { Words, parts, useReveal } from "../../work/shared/parts";
import { SlotNote } from "../../about/shared/parts";
import { compose, deliveryWired, mailHref, next, site, waHref, type Brief, type SendState } from "./brief";
import s from "./parts.module.css";

export { Words, parts, useReveal, SlotNote, s as cp };

export function Channels({ className, brief, caseTitle }: { className?: string; brief?: Brief; caseTitle?: string }) {
  // with a brief started, WhatsApp opens with it written out; otherwise with the site's greeting
  const has = brief && (brief.name || brief.message);
  const href = has ? waHref(compose(brief, caseTitle)) : site.whatsapp.href;
  return (
    <div className={`${s.channels} ${className ?? ""}`}>
      <div className={s.ch}>
        <p className={s.chK}>Message</p>
        <WhatsAppCta href={href}>{has ? "Send this on WhatsApp" : "WhatsApp me"}</WhatsAppCta>
        <p className={s.chNum}>{site.whatsapp.number}</p>
      </div>
      <div className={s.ch}>
        <p className={s.chK}>Email</p>
        <CopyEmail classes={{ root: s.mail, addr: s.mailAddr, btn: s.mailBtn, tick: s.mailTick, msg: s.mailMsg }} iconOnly />
      </div>
    </div>
  );
}

export function Next({ className }: { className?: string }) {
  return (
    <ol className={`${s.next} ${className ?? ""}`}>
      {next.map((n, i) => (
        <li key={n.k} className={s.step}>
          <span className={s.stepN}>{String(i + 1).padStart(2, "0")}</span>
          <div className={s.stepBody}>
            <p className={s.stepK}>{n.k}</p>
            {n.t ? <p className={s.stepT}>{n.t}</p> : <SlotNote text={n.slot!} />}
          </div>
        </li>
      ))}
    </ol>
  );
}

const sendLabel: Record<SendState, string> = { idle: "Send the brief", sending: "Sending", sent: "Sent", error: "Try again" };

export function SendButton({ state, className }: { state: SendState; className?: string }) {
  return (
    <button type="submit" className={`${s.send} ${className ?? ""}`} data-state={state} aria-disabled={state === "sending" || undefined}>
      <span className={s.sendFill} aria-hidden />
      <span className={s.sendSlot} aria-hidden />
      <span className={s.sendT}>{sendLabel[state]}</span>
    </button>
  );
}

/** After the send. Honest: while delivery is not wired, it says nothing was sent and offers the two channels that work. */
export function Sent({ brief, caseTitle, onEdit }: { brief: Brief; caseTitle?: string; onEdit: () => void }) {
  const text = compose(brief, caseTitle);
  return (
    <div className={s.sent} role="status" tabIndex={-1} data-sent>
      <span className={s.sentMark} aria-hidden />
      <h2 className={s.sentH}>Thank you, {brief.name.trim().split(" ")[0]}.</h2>
      {deliveryWired ? (
        <p className={s.sentT}>Your brief is with me. I&apos;ll reply to you directly.</p>
      ) : (
        <p className={s.sentLab} data-lab>
          Lab preview: this form is not connected to an inbox yet, so nothing was sent. To reach Samra now, send the same brief on WhatsApp or by email.
        </p>
      )}
      <pre className={s.sentBrief}>{text}</pre>
      <div className={s.sentBtns}>
        <WhatsAppCta href={waHref(text)}>Send on WhatsApp</WhatsAppCta>
        <a className={s.sentMail} href={mailHref(text, brief)}>Send by email</a>
        <button type="button" className={s.sentEdit} onClick={onEdit}>Edit the brief</button>
      </div>
    </div>
  );
}
