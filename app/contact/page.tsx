import { Suspense } from "react";
import { NavB } from "@/components/lab/nav/nav-b";
import { FooterA } from "@/components/lab/footer/footer-a";
import { ContactA } from "@/components/lab/pages/contact/a/contact-a";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Contact", "WhatsApp, email or a short brief: start a project with Samra Arshad.", "/contact");

// The Contact page, "The brief" (owner's pick, 2026-12-19). Suspense: the form reads ?case= and ?service= to prefill
// (case pages link here with ?case=<slug>, service pages with ?service=<slug>).
export default function Contact() {
  return (
    <>
      <NavB />
      <main>
        <Suspense>
          <ContactA />
        </Suspense>
      </main>
      <FooterA quiet />
    </>
  );
}
