import type { Metadata } from "next";
import { Placeholder } from "@/components/placeholder/placeholder";

export const metadata: Metadata = { title: "About", robots: { index: false } };

export default function Page() {
  return <Placeholder title="About" line="Who makes the reels, writes the words and runs the ads, and how she works with you." />;
}
