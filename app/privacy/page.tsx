import { NavB } from "@/components/lab/nav/nav-b";
import { FooterA } from "@/components/lab/footer/footer-a";
import { Privacy } from "@/components/lab/pages/system/privacy";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Privacy", "What the contact form keeps, who sees it, and what is never done with your details.", "/privacy");

export default function PrivacyPage() {
  return (
    <>
      <NavB />
      <main>
        <Privacy />
      </main>
      <FooterA />
    </>
  );
}
