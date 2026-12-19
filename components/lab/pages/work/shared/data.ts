// LAB ONLY. The Work index's data, derived from content/ only (no new copy beyond the page's own lines).
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import type { Media, Project, ServiceSlug } from "@/content/types";

export type Filter = "all" | ServiceSlug;
export type Piece = { key: string; project: Project; media: Media; i: number };

export const src = (m: Media) => (m.kind === "carousel" ? m.slides[0] : m.src);

/** Every piece, in project order. Keys are stable across filters (FLIP). */
export const pieces: Piece[] = projects.flatMap((project) =>
  project.media.map((media, i) => ({ key: `${project.slug}:${i}`, project, media, i })),
);

/** Short filter labels (the navbar's long names stay in content/services.ts). */
const short: Record<ServiceSlug, string> = {
  "digital-marketing": "Meta ads",
  "video-editing": "Reels and video",
  "content-writing": "Content writing",
  "social-media": "Social media",
  "graphic-design": "Graphic design",
};

export const filters = (count: (f: Filter) => number) => [
  { id: "all" as Filter, label: "All work", n: count("all") },
  ...services.map((s) => ({ id: s.slug as Filter, label: short[s.slug], n: count(s.slug) })),
];

export const serviceName = (slug: ServiceSlug) => short[slug];
export const matches = (p: Project, f: Filter) => f === "all" || p.services.includes(f);

/** The page's own words. */
export const page = {
  title: "Work",
  lead: "Reels, Meta ads, posts and pages made for businesses in Pakistan, the Gulf, the UK and the US. Filter by what you need.",
  closeTitle: "Want work like this for your business?",
  closeLead: "Tell me about your page and what a good month looks like. WhatsApp is the quickest way to reach me.",
};

export const counts = {
  reels: pieces.filter((p) => p.media.kind === "video").length,
  designs: pieces.filter((p) => p.media.kind !== "video").length,
};

/** Preview clips for muted hover loops (public/media/preview); the full file plays with sound. */
export const preview = (file: string) => file.replace("/media/", "/media/preview/");
