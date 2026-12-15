import type { Metadata } from "next";
import { Placeholder } from "@/components/placeholder/placeholder";

export const metadata: Metadata = { title: "Pricing", robots: { index: false } };

export default function Page() {
  return <Placeholder title="Pricing" line="Packages side by side, with what each one includes, before you get in touch." />;
}
