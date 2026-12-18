// LAB ONLY. Testimonials, paired with Samra's real work for that kind of client.
// The quotes are MOCK (content/mock.ts `testimonials`, every entry `mock: true`, BRIEF.md D3): no invented names,
// photos, ratings or logos are added here. The pairing only points at real work in the same field
// (content/projects.ts); it does not claim that client said the words.
import { testimonials } from "@/content/mock";
import { projects } from "@/content/projects";

// which real project and which piece of it answers each quote's field (by the testimonial's `business`)
const pairs: Record<string, { project: string; media: string }> = {
  "Online Quran academy": { project: "time-for-quran", media: "Make Time for the Quran" },
  "Real estate": { project: "property-reels", media: "Dream Home" },
  "Food and beverage": { project: "product-design", media: "Brew Haven Cafe" },
};

export type Quote = {
  quote: string;
  name: string;
  business: string;
  mock: true;
  work: { href: string; project: string; title: string; poster: string; video?: string; ratio: string; kind: "reel" | "design" } | null;
};

export const quotes: Quote[] = testimonials.map((t) => {
  const pair = pairs[t.business];
  const p = pair && projects.find((x) => x.slug === pair.project);
  const m = p && p.media.find((x) => x.title === pair.media);
  let work: Quote["work"] = null;
  if (p && m && m.kind !== "carousel") {
    const poster = m.kind === "video" ? m.poster : m.src;
    if (poster) work = { href: `/work/${p.slug}`, project: p.title, title: m.title, poster, video: m.kind === "video" ? m.src : undefined, ratio: m.format.replace(":", " / "), kind: m.kind === "video" ? "reel" : "design" };
  }
  return { quote: t.quote, name: t.name, business: t.business, mock: t.mock, work };
});
