import Link from "next/link";
import { Mark } from "@/components/mark";
import { site } from "@/content/site";
import { PrimaryCta, WhatsAppCta } from "@/components/lab/hero/cta";
import s from "./placeholder.module.css";

// Stand-in for a page not designed yet (owner, 2026-12-16: deploy the lab for Samra's review).
export function Placeholder({ title, line }: { title: string; line: string }) {
  return (
    <main className={s.page}>
      <Link href="/lab" className={s.mark} aria-label={`${site.name}, back to the lab`}>
        <Mark className={s.markSvg} />
      </Link>
      <h1 className={`${s.title} font-display font-semibold`}>{title}</h1>
      <p className={s.line}>{line}</p>
      <p className={s.note}>This page is being designed. The first sections are ready to review in the lab.</p>
      <div className={s.ctas}>
        <PrimaryCta href="/lab">See the lab</PrimaryCta>
        <WhatsAppCta href={site.whatsapp.href}>WhatsApp me</WhatsAppCta>
      </div>
      <a href={`mailto:${site.email}`} className={s.mail}>{site.email}</a>
    </main>
  );
}
