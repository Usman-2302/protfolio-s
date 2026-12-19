import { Suspense } from "react";
import { LabShell } from "@/components/lab/lab-shell";
import { site } from "@/content/site";
import { services } from "@/content/services";

// Home, from the owner's picks (2026-12-19). Structured data says who she is and what she offers.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${site.url}/#samra`,
      name: site.name,
      url: site.url,
      jobTitle: "Freelance digital marketer, video editor and content writer",
      email: `mailto:${site.email}`,
      telephone: site.whatsapp.number.replace(/\s/g, ""),
      sameAs: [site.linkedin],
      knowsLanguage: ["en", "ur"],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${site.url}/#service`,
      name: site.name,
      url: site.url,
      image: `${site.url}/og.png`,
      founder: { "@id": `${site.url}/#samra` },
      areaServed: "Worldwide",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services",
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.name, description: s.promise, url: `${site.url}/services/${s.slug}` },
        })),
      },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Suspense>
        <LabShell />
      </Suspense>
    </>
  );
}
