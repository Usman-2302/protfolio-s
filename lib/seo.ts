import type { Metadata } from "next";
import { site } from "@/content/site";

// A page's openGraph replaces the layout's whole, so the card and site name are repeated here.
const image = { url: "/og.png", width: 1200, height: 630, alt: `${site.name}: Meta ads, reels and content` };

/** One page's title, description and canonical path, with the share card. */
export function pageMeta(title: string, description: string, path: string): Metadata {
  const full = `${title} | ${site.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "en", siteName: site.name, title: full, description, url: path, images: [image] },
    twitter: { card: "summary_large_image", title: full, description, images: [image.url] },
  };
}
