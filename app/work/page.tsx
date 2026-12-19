import { redirect } from "next/navigation";

// Until the real pages are built, Work opens its lab page, the owner's pick (2026-12-19).
export default function Page() {
  redirect("/lab/work");
}
