import { redirect } from "next/navigation";

// Until the real page is rewritten from the lab pick, Pricing lands on the lab page (owner's pick, 2026-12-19).
export default function Page() {
  redirect("/lab/pricing");
}
