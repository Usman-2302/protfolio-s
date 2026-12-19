// Case-page extras for each project in content/projects.ts (lab, 2026-12-19).
// `brief` is working copy drawn from each project's summary; final words come in the content round.
// `deep` / `accent` are the client's own colours, sampled from the case's posters (research/lab/pages/CASE.md).
// `results` are MOCK (owner, 2026-12-14: results are mock until Samra supplies real numbers). Each is flagged.
// Time For Quran keeps its results in projects.ts.

import type { ServiceSlug } from "./types";

export type CaseExtra = {
  /** What the client needed, in one or two sentences. */
  brief: string;
  /** Index into the project's media: the piece that opens the case. */
  hero: number;
  /** The client's dark colour (title plate, work chapter) and its accent (decoration only, never text). */
  deep: string;
  accent: string;
  results?: { label: string; value: string; mock: true }[];
  /** Each scope item (in project.scope order): the service page it belongs to, and the pieces (indexes into the
   *  project's media) it shows in. Read from each piece's own note; an item that runs behind the work lists none. */
  scope: { service: ServiceSlug; pieces: number[] }[];
};

export const cases: Record<string, CaseExtra> = {
  "time-for-quran": {
    // page setup, content strategy, social posts, reels, Meta ads
    scope: [
      { service: "social-media", pieces: [] },
      { service: "content-writing", pieces: [3, 4, 5, 6, 7, 8] },
      { service: "graphic-design", pieces: [3, 4, 5, 6, 7, 8] },
      { service: "video-editing", pieces: [0, 1, 2] },
      { service: "digital-marketing", pieces: [] },
    ],
    brief: "An online Quran academy needed families at home and abroad to find it, trust it and book a free demo class, with a page that stays active every week.",
    hero: 1,
    deep: "#1c1712",
    accent: "#ee871e",
  },
  "property-reels": {
    // editing from raw clips, captions and motion text, music and sound, call to action
    scope: [
      { service: "video-editing", pieces: [0, 1, 2] },
      { service: "video-editing", pieces: [0, 1, 2] },
      { service: "video-editing", pieces: [0, 1, 2] },
      { service: "content-writing", pieces: [0, 2, 3] },
    ],
    brief: "Property agents had phone clips of homes and no time to edit. They needed reels that build trust, sell the feeling of a home and book viewings.",
    hero: 1,
    deep: "#2a4b50",
    accent: "#ecb43b",
    results: [
      { label: "Viewing requests from reels", value: "40+", mock: true },
      { label: "Average watch time", value: "+52%", mock: true },
      { label: "Cost per inquiry", value: "−29%", mock: true },
    ],
  },
  "product-ads": {
    // ad scripting, motion design, editing, formats for feed and stories
    scope: [
      { service: "content-writing", pieces: [0, 1, 2, 3, 4] },
      { service: "video-editing", pieces: [0, 1, 3] },
      { service: "video-editing", pieces: [0, 1, 2, 3, 4] },
      { service: "digital-marketing", pieces: [0, 1, 2, 3, 4] },
    ],
    brief: "Retail, food and education brands needed short ads that sell in the first seconds: the product's details, the offer, and a clear way to order.",
    hero: 0,
    deep: "#121a36",
    accent: "#f0b60b",
    results: [
      { label: "Return on ad spend", value: "3.4x", mock: true },
      { label: "Click-through rate", value: "2.8%", mock: true },
      { label: "Cost per result", value: "−31%", mock: true },
    ],
  },
  "the-dopamine-trap": {
    // script to motion, motion text, icon animation, sound design
    scope: [
      { service: "content-writing", pieces: [0] },
      { service: "video-editing", pieces: [0] },
      { service: "video-editing", pieces: [0] },
      { service: "video-editing", pieces: [0] },
    ],
    brief: "An educational channel needed one idea, why the phone keeps pulling your attention, explained in under a minute with motion text and icons.",
    hero: 0,
    deep: "#251015",
    accent: "#efebe6",
    results: [
      { label: "Views", value: "210k", mock: true },
      { label: "Average watch through", value: "78%", mock: true },
      { label: "Shares", value: "3.1k", mock: true },
    ],
  },
  "product-design": {
    // menu design, product posts, offer posts, cover art
    scope: [
      { service: "graphic-design", pieces: [0] },
      { service: "graphic-design", pieces: [1, 5] },
      { service: "social-media", pieces: [3, 4] },
      { service: "graphic-design", pieces: [2] },
    ],
    brief: "Cafés, shops and media brands needed menus, launch posts and covers that look like their brand and read at a glance in a busy feed.",
    hero: 0,
    deep: "#3d1703",
    accent: "#c99052",
    results: [
      { label: "Saves per post", value: "2.3x", mock: true },
      { label: "Engagement on launch posts", value: "+64%", mock: true },
      { label: "Turnaround per post", value: "48h", mock: true },
    ],
  },
  "service-design": {
    // offer posts, carousels, service posts
    scope: [
      { service: "social-media", pieces: [2] },
      { service: "graphic-design", pieces: [0] },
      { service: "graphic-design", pieces: [1] },
    ],
    brief: "Interior, clinic and real estate businesses needed their service turned into one clear next step: a free consultation, a plan, a booking.",
    hero: 0,
    deep: "#14362a",
    accent: "#a95530",
    results: [
      { label: "Consultation bookings", value: "+45%", mock: true },
      { label: "Carousel saves", value: "1.2k", mock: true },
      { label: "Cost per booking", value: "−27%", mock: true },
    ],
  },
};
