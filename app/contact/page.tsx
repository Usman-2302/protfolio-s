import type { Metadata } from "next";
import { Placeholder } from "@/components/placeholder/placeholder";

export const metadata: Metadata = { title: "Contact", robots: { index: false } };

export default function Page() {
  return <Placeholder title="Contact" line="WhatsApp, email or a short form. You will hear back the same day." />;
}
