import { Suspense } from "react";
import type { Metadata } from "next";
import { PageLab } from "@/components/lab/page-lab";
import { ContactA } from "@/components/lab/pages/contact/a/contact-a";
import { ContactB } from "@/components/lab/pages/contact/b/contact-b";

export const metadata: Metadata = { title: "Contact (lab)", robots: { index: false } };

// LAB ONLY: Contact, two directions for the owner's pick.
export default function LabContact() {
  return (
    <Suspense>
      <PageLab label="Contact" a={{ name: "The brief", page: <ContactA /> }} b={{ name: "The chat", page: <ContactB /> }} />
    </Suspense>
  );
}
