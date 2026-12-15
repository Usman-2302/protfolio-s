import type { Metadata } from "next";
import { Placeholder } from "@/components/placeholder/placeholder";

export const metadata: Metadata = { title: "Work", robots: { index: false } };

export default function Page() {
  return <Placeholder title="Work" line="Every project as a case: the client, the brief, the reels, ads and designs, and the result." />;
}
