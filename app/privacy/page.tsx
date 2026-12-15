import type { Metadata } from "next";
import { Placeholder } from "@/components/placeholder/placeholder";

export const metadata: Metadata = { title: "Privacy", robots: { index: false } };

export default function Page() {
  return <Placeholder title="Privacy" line="What the contact form keeps, and what it never does with your details." />;
}
