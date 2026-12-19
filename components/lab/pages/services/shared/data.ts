// LAB ONLY. Services pages' data, derived from content/ only. FAQ answers are built from facts in the repo
// (content/services.ts, process.ts, mock.ts, site.ts, projects.ts, _old-site/CONTENT.md); where a fact is missing
// the answer is a marked slot (`slot`), shown as "to confirm" and never invented.
import { packages, pricingNote } from "@/content/mock";
import { process } from "@/content/process";
import { projects } from "@/content/projects";
import { services, type Service } from "@/content/services";
import { tools as allTools } from "@/content/tools";
import type { Media, Project, ServiceSlug } from "@/content/types";

export type Piece = { key: string; project: Project; media: Media; i: number };
export type Faq = { q: string; a: string } | { q: string; slot: string };

export { services };
export const bySlug = (slug: string) => services.find((s) => s.slug === slug);

/** Short names (the navbar's long names stay in content/services.ts). */
export const short: Record<ServiceSlug, string> = {
  "digital-marketing": "Meta ads",
  "video-editing": "Reels and video",
  "content-writing": "Content writing",
  "social-media": "Social media",
  "graphic-design": "Graphic design",
};

/** Which media kinds show a service best. */
const kinds: Record<ServiceSlug, Media["kind"][]> = {
  "digital-marketing": ["video", "image"],
  "video-editing": ["video"],
  "content-writing": ["video", "carousel", "image"],
  "social-media": ["carousel", "image", "video"],
  "graphic-design": ["image", "carousel"],
};

/** Her real work for a service: pieces from projects tagged with it, best kinds first, one project at a time. */
export function examples(slug: ServiceSlug, max = 8, exclude?: Set<string>): Piece[] {
  const pool = projects
    .filter((p) => p.services.includes(slug))
    .flatMap((project) => project.media.map((media, i) => ({ key: `${project.slug}:${i}`, project, media, i })))
    .filter((x) => kinds[slug].includes(x.media.kind) && !exclude?.has(x.key))
    .sort((a, b) => kinds[slug].indexOf(a.media.kind) - kinds[slug].indexOf(b.media.kind));
  // interleave projects so one case does not fill the row
  const groups = new Map<string, Piece[]>();
  pool.forEach((x) => groups.set(x.project.slug, [...(groups.get(x.project.slug) ?? []), x]));
  const out: Piece[] = [];
  while (out.length < max && [...groups.values()].some((g) => g.length)) groups.forEach((g) => { const x = g.shift(); if (x && out.length < max) out.push(x); });
  return out;
}

/** For the overview: three pieces per service, none shown twice on the page. */
export const overviewPicks: Record<ServiceSlug, Piece[]> = (() => {
  const used = new Set<string>();
  return Object.fromEntries(services.map((s) => {
    const ex = examples(s.slug, 3, used);
    ex.forEach((x) => used.add(x.key));
    return [s.slug, ex];
  })) as Record<ServiceSlug, Piece[]>;
})();

export const casesFor = (slug: ServiceSlug) => projects.filter((p) => p.services.includes(slug));
/** Who it's for, from the real clients of the cases tagged with the service. */
export const clientsFor = (slug: ServiceSlug) => casesFor(slug).map((p) => p.client);

export const toolsFor = (slug: ServiceSlug) => allTools.filter((t) => t.services.includes(slug));

/** Which packages carry the service (read from each package's includes in content/mock.ts). */
const inPackage: Record<ServiceSlug, string[]> = {
  "digital-marketing": ["Growth", "Full management"], // "Meta ads management"
  "video-editing": ["Starter", "Growth", "Full management"], // reels in every package
  "content-writing": ["Starter", "Full management"], // "Captions", "Content writing"
  "social-media": ["Starter", "Growth", "Full management"], // posts and plan in every package; page management in Full
  "graphic-design": ["Starter", "Growth", "Full management"], // posts in every package
};
const money = (p: string) => Number(p.replace(/[^0-9]/g, ""));
export function priceFor(slug: ServiceSlug) {
  const list = packages.filter((p) => inPackage[slug].includes(p.name));
  const from = list.reduce((m, p) => (money(p.price) < money(m.price) ? p : m), list[0]);
  return { from: from.price, period: from.period, packages: list, note: slug === "digital-marketing" ? pricingNote : null, mock: true as const };
}

const step = (k: string) => process.find((s) => s.key === k)!;
const common: Faq[] = [
  { q: "How do we start?", a: `${step("brief").text} You get ${step("brief").get.charAt(0).toLowerCase()}${step("brief").get.slice(1)}` },
  { q: "What do I need to send?", a: `${step("brief").you} Later, ${step("make").you.charAt(0).toLowerCase()}${step("make").you.slice(1)}` },
  { q: "How long does it take?", slot: "Turnaround per piece and per month: to confirm with Samra." },
];
const lang: Faq = { q: "Which languages do you work in?", a: "English first. Roman Urdu on request: one of the product ads in the work is in Roman Urdu." };

export const faqs: Record<ServiceSlug, Faq[]> = {
  "digital-marketing": [
    { q: "Is the ad spend included in the price?", a: pricingNote },
    { q: "What kind of ads do you run?", a: "Facebook and Instagram ads, mostly click-to-WhatsApp and lead ads, so people message you rather than just see you." },
    { q: "How often are the ads looked after?", a: "Every week. Ads are watched and adjusted weekly, and each month you get a report in plain words: what came in, what it cost, what changes next." },
    ...common,
  ],
  "video-editing": [
    { q: "Do you shoot the video?", slot: "Whether Samra films on site or edits from your clips only: to confirm. The work shown was edited from clients' phone clips." },
    { q: "Which formats do I get?", a: "Each reel is delivered in the right format for feed, stories and ads." },
    lang,
    ...common,
  ],
  "content-writing": [
    { q: "What do you write?", a: "Reel hooks and scripts, captions, ad copy and content calendars." },
    { q: "Will it sound like us?", a: "That is the job: copy that sounds like your business and gives people a reason to reply. Each piece comes to you for review first." },
    lang,
    ...common,
  ],
  "social-media": [
    { q: "Do you post for me?", a: "Yes. Posts and reels are planned for the month, designed, then scheduled on your page." },
    { q: "Which platforms?", a: "Facebook and Instagram, run through Meta Business Suite." },
    { q: "Can I approve posts before they go live?", a: "Yes. Each piece comes to you for review first." },
    ...common,
  ],
  "graphic-design": [
    { q: "What do you design?", a: "Social posts, carousels, ad creatives, menus and offer designs." },
    { q: "Which files do I get?", slot: "Delivered file types and whether source files are included: to confirm with Samra." },
    { q: "Can you match our brand?", a: "Yes: on-brand is the brief. Send your logo, colours and any posts you like, and every design comes to you for review first." },
    ...common,
  ],
};

/** The closing question on each service page. */
export const closeTitle: Record<ServiceSlug, string> = {
  "digital-marketing": "Want Meta ads like these for your business?",
  "video-editing": "Want reels like these for your business?",
  "content-writing": "Want words like these for your page?",
  "social-media": "Want your page run like this?",
  "graphic-design": "Want designs like these for your business?",
};

export const page = {
  title: "Services",
  lead: "Five things I do for businesses, three of them my specialities. Each one comes with real work you can see, the tools, and what it costs.",
  closeTitle: "Not sure which one you need?",
  closeLead: "Tell me what you sell and what a good month looks like. I'll tell you straight which service fits, or if none does.",
};

export type { Service };

/** The service after this one, for the "next" link at the foot of a service page. */
export const nextOf = (slug: ServiceSlug) => services[(services.findIndex((s) => s.slug === slug) + 1) % services.length];
