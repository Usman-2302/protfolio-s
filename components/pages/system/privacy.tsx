import { site } from "@/content/site";
import s from "./privacy.module.css";

// Privacy: one short, readable document (EXPERIENCE.md "Also: Privacy (short)"). Facts only from the repo:
// the contact form's fields (EXPERIENCE.md, Contact), WhatsApp and email links (content/site.ts), hosting
// on Vercel. Anything not yet decided is a marked slot to confirm with Samra, never assumed.
const updated = "19 December 2026";

export function Privacy() {
  return (
    <article className={s.page} aria-labelledby="privacy-title">
      <header className={s.head}>
        <h1 id="privacy-title" className={s.title}>Privacy</h1>
        <p className={s.meta}>Last updated {updated}</p>
        <p className={s.lead}>
          This site exists so businesses can see my work and get in touch. It collects only what you choose to send
          me, and I use it only to reply to you.
        </p>
      </header>

      <section className={s.block}>
        <h2 className={s.h}>What I collect</h2>
        <p>
          When you send the contact form, I receive what you type into it: your name, your business, a link to your
          page, the service you are interested in, a budget range and your message.
        </p>
        <p>
          When you message me on WhatsApp or by email, I receive your message and the details those apps share with
          me, such as your phone number or email address.
        </p>
      </section>

      <section className={s.block}>
        <h2 className={s.h}>How I use it</h2>
        <p>To reply to you, to prepare a quote, and to do the work we agree on. I do not sell it, rent it or add you to a mailing list.</p>
      </section>

      <section className={s.block}>
        <h2 className={s.h}>Who else handles it</h2>
        <ul className={s.list}>
          <li><strong>Vercel</strong> hosts this site and keeps standard server logs, such as IP addresses, to run it securely.</li>
          <li><strong>WhatsApp</strong> (Meta) and your email provider carry the messages you send me, under their own privacy policies.</li>
          <li className={s.slot}>Form delivery service and any site analytics: to confirm with Samra before launch.</li>
        </ul>
      </section>

      <section className={s.block}>
        <h2 className={s.h}>How long I keep it</h2>
        <p className={s.slot}>Retention period for messages and project files: to confirm with Samra.</p>
      </section>

      <section className={s.block}>
        <h2 className={s.h}>Your choices</h2>
        <p>
          You can ask me what I hold about you, or ask me to delete it, at any time. Write to{" "}
          <a className={s.link} href={`mailto:${site.email}`}>{site.email}</a> and I will reply within a few days.
        </p>
      </section>
    </article>
  );
}
