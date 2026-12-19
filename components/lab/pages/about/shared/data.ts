// LAB ONLY. About page data, built only from facts in the repo: content/site.ts, content/home.ts, content/process.ts,
// content/services.ts, content/projects.ts, content/tools.ts and _old-site/CONTENT.md (her old About and FAQ).
// Her story is not in the repo: those parts are marked slots ("to write with Samra"), never invented.
import { process } from "@/content/process";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { toolKinds, tools } from "@/content/tools";
import { services } from "@/content/services";
import type { Media } from "@/content/types";

export { site, tools, toolKinds, services };

export type Slot = { slot: string };
export const isSlot = (x: unknown): x is Slot => typeof x === "object" && x !== null && "slot" in x;

const all = projects.flatMap((p) => p.media.map((m, i) => ({ key: `${p.slug}:${i}`, project: p, media: m, i })));
const find = (title: string) => all.find((x) => x.media.title === title)!;
export const still = (m: Media) => (m.kind === "video" ? m.poster ?? "" : m.kind === "carousel" ? m.slides[0] : m.src);

/** The facts, each with its source. */
export const facts = {
  name: site.name,
  role: "freelance digital marketer", // home.ts hero lead
  years: site.experienceYears, // site.ts, owner D6
  where: ["Pakistan", "the Gulf", "the UK", "the US"], // home.ts fact, owner D7
  language: "English first, Urdu on request", // _old-site/CONTENT.md
  cases: projects.length,
  pieces: all.length,
  reels: all.filter((x) => x.media.kind === "video").length,
  designs: all.filter((x) => x.media.kind !== "video").length,
};

/**
 * The intro in her voice, written from home.ts ("I edit the reels, write the words and run the Meta ads for
 * businesses worldwide") and her old About ("helps businesses turn attention into inquiries on WhatsApp/DM";
 * "video, design and ads in one place"). Each `piece` is a real piece of her work shown inline, as a glyph in the text.
 */
export type Piece = (typeof all)[number];
export type Seg = { t: string } | { piece: Piece; label: string };
export const intro: Seg[] = [
  { t: "I edit the" },
  { piece: find("Dream Home"), label: "reels" },
  { t: ", write the" },
  { piece: find("A Child's Quran Journey"), label: "words" },
  { t: "and run the" },
  { piece: find("Blaze Burger Co."), label: "Meta ads" },
  { t: "that turn attention into messages for businesses worldwide." },
];

/** Her story: the parts the repo cannot tell. */
export const story: (string | Slot)[] = [
  "Video, design and ads in one place, so a business deals with one person from the first clip to the last report.",
  { slot: "How Samra started: the first client or the first reel she made, in her words. To write with Samra." },
  { slot: "Why this work: what she likes about turning a phone clip into a message from a customer. To write with Samra." },
  { slot: "Where she works from and how a working day looks (the desk, the hours, the clients' time zones). To write with Samra." },
];

/** How she works. Each line traces to content/process.ts, services.ts or her old site. */
export const principles = [
  { k: "Inquiries, not likes", t: "Ads are built to bring messages and inquiries, not just reach.", src: "services.ts, old tagline" },
  { k: "Your phone is enough", t: "Send clips from your phone. I turn them into reels with captions, motion text and sound.", src: "old FAQ, services.ts" },
  { k: "You see every piece first", t: "Each reel, post and line of copy comes to you for review before it goes out.", src: "process.ts" },
  { k: "A straight answer", t: "The first chat ends with a straight answer on whether I can help, and a quote.", src: "process.ts" },
  { k: "Reports in plain words", t: "Every month: what came in, what it cost, what changes next.", src: "process.ts" },
  { k: "It sounds like you", t: "Hooks, captions and ad copy written in your business's voice.", src: "services.ts" },
];

export const steps = process;

/** The experience block: only what the repo says. */
export const experience = {
  line: `${site.experienceYears} years of client work across Pakistan, the Gulf, the UK and the US.`, // home.ts fact
  clients: projects.map((p) => ({ slug: p.slug, client: p.client, title: p.title })),
  slot: { slot: "Earlier roles, courses or certifications (for example Meta Blueprint), if any. To confirm with Samra." } as Slot,
};

/** Pieces to show as the page's picture (she is faceless: the work is the portrait). */
export const wall = all;
