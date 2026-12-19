import { Suspense } from "react";
import { Navbar } from "@/components/nav/navbar";
import { Footer } from "@/components/footer/footer";
import { ContactPage } from "@/components/pages/contact/contact";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Contact", "WhatsApp, email or a short brief: start a project with Samra Arshad.", "/contact");

// The Contact page, "The brief" (owner's pick, 2026-12-19). Suspense: the form reads ?case= and ?service= to prefill
// (case pages link here with ?case=<slug>, service pages with ?service=<slug>).
export default function Contact() {
  return (
    <>
      <Navbar />
      <main>
        <Suspense>
          <ContactPage />
        </Suspense>
      </main>
      <Footer quiet />
    </>
  );
}
