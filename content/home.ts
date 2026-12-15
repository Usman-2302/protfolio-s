import { projects } from "./projects";
import type { Media, Project, ServiceSlug } from "./types";

// Working copy for the Home hero; final wording comes in the content round (taste skill rules).
export const hero = {
  title: "Reels and Meta ads that bring you customers",
  lead: "I'm Samra Arshad, a freelance digital marketer. I edit the reels, write the words and run the Meta ads for businesses worldwide.",
  who: "I'm Samra Arshad, a freelance digital marketer.",
  shortLead: "I'm Samra Arshad, a freelance digital marketer working with businesses worldwide.",
  fact: "Two years of client work across Pakistan, the Gulf, the UK and the US.",
  primary: { label: "Start a project", href: "/contact" },
  secondary: { label: "WhatsApp me" },
};

export type Pick = { project: Project; media: Media };
export type VideoPick = { project: Project; media: Extract<Media, { kind: "video" }> };

function pick(slug: string, src: string): Pick {
  const project = projects.find((p) => p.slug === slug);
  const media = project?.media.find((m) => (m.kind === "carousel" ? m.slides[0] : m.src) === src);
  if (!project || !media) throw new Error(`Missing selected work: ${slug} ${src}`);
  return { project, media };
}
function video(slug: string, src: string): VideoPick {
  const p = pick(slug, src);
  if (p.media.kind !== "video") throw new Error(`Not a video: ${src}`);
  return p as VideoPick;
}

/** Reels that play in the hero, in order. */
export const heroReels: VideoPick[] = [
  video("property-reels", "/media/re-dream-home.mp4"),
  video("time-for-quran", "/media/tfq-make-time.mp4"),
  video("product-ads", "/media/nilam.mp4"),
];

/** The hero's three specialities, each with the 9:16 reels that show it (real pieces only). */
export const heroServices: { slug: ServiceSlug; label: string; line: string; reels: VideoPick[] }[] = [
  {
    slug: "digital-marketing",
    label: "Meta ads",
    line: "Ads built to bring messages and inquiries, not just reach.",
    reels: [video("product-ads", "/media/nilam.mp4"), video("product-ads", "/media/quran.mp4")],
  },
  {
    slug: "video-editing",
    label: "Reels and video",
    line: "Raw phone clips in, finished reels out.",
    reels: [video("property-reels", "/media/re-dream-home.mp4"), video("the-dopamine-trap", "/media/dopamine-trap.mp4")],
  },
  {
    slug: "content-writing",
    label: "Content writing",
    line: "Hooks, scripts and captions that give people a reason to reply.",
    reels: [video("property-reels", "/media/re-3-mistakes.mp4"), video("time-for-quran", "/media/tfq-make-time.mp4")],
  },
];

/** Selected work on Home: best pieces across services. */
export const selectedWork: Pick[] = [
  pick("time-for-quran", "/media/tfq-tajweed.mp4"),
  pick("product-ads", "/media/burger.mp4"),
  pick("property-reels", "/media/re-3-mistakes.mp4"),
  pick("service-design", "/media/interior-steps-cover.jpg"),
  pick("the-dopamine-trap", "/media/dopamine-trap.mp4"),
  pick("product-design", "/media/menu.jpg"),
];

/** Client chapters on Home (direction 2). The first lead is the reel the hero hands over. */
export const chapters: { project: Project; lead: Pick; pieces: Pick[] }[] = [
  {
    project: projects.find((p) => p.slug === "time-for-quran")!,
    lead: pick("time-for-quran", "/media/tfq-tajweed.mp4"),
    pieces: [pick("time-for-quran", "/media/tfq-journey.jpg"), pick("time-for-quran", "/media/tfq-teach.mp4"), pick("time-for-quran", "/media/tfq-parents.jpg")],
  },
  {
    project: projects.find((p) => p.slug === "property-reels")!,
    lead: pick("property-reels", "/media/re-3-mistakes.mp4"),
    pieces: [pick("property-reels", "/media/re-next-home.mp4"), pick("property-reels", "/media/realestate-consult.jpg")],
  },
  {
    project: projects.find((p) => p.slug === "product-ads")!,
    lead: pick("product-ads", "/media/nilam.mp4"),
    pieces: [pick("product-ads", "/media/burger.mp4"), pick("product-ads", "/media/quran.mp4")],
  },
  {
    project: projects.find((p) => p.slug === "product-design")!,
    lead: pick("product-design", "/media/menu.jpg"),
    pieces: [pick("product-design", "/media/sneaker.jpg"), pick("product-design", "/media/podcast.jpg"), pick("product-design", "/media/pastry.jpg")],
  },
];

/** Direction 1 timeline. Reels track: every 9:16 reel. Designs track: her posts and menus.
 *  Hooks track: the title line each reel opens on, aligned under its reel (her writing). */
export const timelineReels: VideoPick[] = projects.flatMap((p) =>
  p.media.filter((m): m is VideoPick["media"] => m.kind === "video" && m.format === "9:16" && !!m.poster).map((media) => ({ project: p, media })),
);
export const timelineDesigns: Pick[] = projects.flatMap((p) =>
  p.media.filter((m) => m.kind !== "video").map((media) => ({ project: p, media })),
);

/** The line each reel opens on, read from its first frame (her writing). */
export const hooks: Record<string, string> = {
  "/media/tfq-tajweed.mp4": "Two children. Same Quran.",
  "/media/tfq-make-time.mp4": "Time for everything…",
  "/media/tfq-teach.mp4": "Living in the USA, UK, and Canada?",
  "/media/re-3-mistakes.mp4": "Buying a home? Avoid these 3 mistakes.",
  "/media/re-dream-home.mp4": "Remember the home you always pictured?",
  "/media/re-next-home.mp4": "3 bed, 2 bath, 1,800 sq ft",
  "/media/nilam.mp4": "Silk-touch twilly scarf",
  "/media/quran.mp4": "Looking for an online…",
  "/media/dopamine-trap.mp4": "Ever wondered why your brain…",
};
