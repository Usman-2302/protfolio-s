import { Navbar } from "@/components/nav/navbar";
import { Footer } from "@/components/footer/footer";
import { Privacy } from "@/components/pages/system/privacy";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Privacy", "What the contact form keeps, who sees it, and what is never done with your details.", "/privacy");

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main>
        <Privacy />
      </main>
      <Footer />
    </>
  );
}
