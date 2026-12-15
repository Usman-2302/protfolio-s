import type { Metadata } from "next";
import { Placeholder } from "@/components/placeholder/placeholder";

export const metadata: Metadata = { title: "Services", robots: { index: false } };

export default function Page() {
  return <Placeholder title="Services" line="Meta ads, reels and video, content writing, social media and graphic design." />;
}
