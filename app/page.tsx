import { redirect } from "next/navigation";

// Until Home is built, the root opens the review lab (owner, 2026-12-16).
export default function Home() {
  redirect("/lab");
}
