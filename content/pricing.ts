// Pricing page data (lab, 2026-12-19). Packages and the ad-spend note live in content/mock.ts.
// MOCK (owner D10: pricing is mock until Samra confirms): the comparison values beyond each package's own
// includes, every add-on and its price. Each is flagged `mock: true`.
// Facts nobody has confirmed (terms, payment, turnaround) are `slot`s: shown as "to confirm with Samra".
// Real lines are drawn from content/process.ts (how a project runs) and content/mock.ts's pricingNote.

export type Cell = boolean | string;

/** `hint`: the "what this means" line under a row that needs one. */
export type CompareRow = { label: string; hint?: string; values: [Cell, Cell, Cell]; mock: true };
export type CompareGroup = { name: string; rows: CompareRow[] };

/** The full comparison, in the order of mock.ts packages: Starter, Growth, Full management. */
export const compare: CompareGroup[] = [
  {
    name: "Content",
    rows: [
      { label: "Posts per month", values: ["8", "12", "20"], mock: true },
      { label: "Reels per month", values: ["4", "8", "12"], mock: true },
      { label: "Captions", hint: "Written for every post and reel, in your voice", values: [true, true, true], mock: true },
      { label: "Monthly content plan", hint: "The month's posts and reels on one page before anything is made", values: [true, true, true], mock: true },
      { label: "Content writing", hint: "Hooks, scripts and ad copy", values: [false, false, true], mock: true },
    ],
  },
  {
    name: "Meta ads",
    rows: [
      { label: "Ads management", hint: "Facebook and Instagram, click-to-WhatsApp and lead ads", values: [false, true, true], mock: true },
      { label: "Weekly optimisation", hint: "Budget and ads moved every week toward what brings messages", values: [false, true, true], mock: true },
      { label: "Monthly report", hint: "What came in, what it cost, what changes next", values: [false, true, true], mock: true },
    ],
  },
  {
    name: "Your page",
    rows: [
      { label: "Page management", hint: "Posting, scheduling and upkeep", values: [false, false, true], mock: true },
      { label: "Calls with Samra", hint: "A short video call to review the numbers and plan what is next", values: [false, false, "Every two weeks"], mock: true },
    ],
  },
];

/** Comes with every package. From how a project runs (content/process.ts), so these are not mock. */
export const everyPackage = [
  { title: "A plan before anything is made", line: "A one-page plan and a content calendar for the month." },
  { title: "You review every piece first", line: "Nothing goes live until you have seen it and said yes." },
  { title: "The right format everywhere", line: "Each piece delivered for feed, stories and ads." },
  { title: "A straight answer first", line: "Before you pay anything: whether I can help, and a quote." },
] as const;

/** One-off work, outside a package or on top of one. All mock (names, lines, prices).
 *  `example` is a real piece of hers of that kind (a file in public/media), so each row shows what it buys. */
export type AddOn = { name: string; line: string; price: string; unit: string; example: { src: string; ratio: string; title: string }; mock: true };
export const addOns: AddOn[] = [
  { name: "Extra reel", line: "Edited from your clips, captions and music included", price: "$40", unit: "per reel", example: { src: "/media/re-3-mistakes.jpg", ratio: "9 / 16", title: "3 Mistakes Before Buying a Home" }, mock: true },
  { name: "Extra post", line: "A designed post or ad creative", price: "$20", unit: "per post", example: { src: "/media/sneaker.jpg", ratio: "1 / 1", title: "Kickvale" }, mock: true },
  { name: "Carousel", line: "Up to six slides, written and designed", price: "$45", unit: "per carousel", example: { src: "/media/interior-steps-cover.jpg", ratio: "4 / 5", title: "3 Steps to a New Room" }, mock: true },
  { name: "Product ad", line: "A short motion ad with feature callouts", price: "$90", unit: "per ad", example: { src: "/media/nilam.jpg", ratio: "9 / 16", title: "Nilam Handbag" }, mock: true },
  { name: "Ad campaign setup", line: "Audience, offer, creatives and tracking, ready to run", price: "$150", unit: "one-off", example: { src: "/media/burger.jpg", ratio: "4 / 5", title: "Blaze Burger Co." }, mock: true },
  { name: "Page setup", line: "Profile, highlights, bio and first posts made ready", price: "$120", unit: "one-off", example: { src: "/media/tfq-journey.jpg", ratio: "4 / 5", title: "A Child's Quran Journey" }, mock: true },
];

/** Pricing questions. `a` is an answer from repo facts; `slot` marks what Samra must still confirm. */
export type PriceFaq = { q: string; a?: string; slot?: string };
export const priceFaqs: PriceFaq[] = [
  { q: "Is the ad spend included in the price?", a: "No. Ad spend is paid directly to Meta and is separate from the fee. You set the budget; it goes from your card to Meta, and the fee covers the work." },
  { q: "Can I just order one reel or one design?", a: "Yes. Single pieces and one-off jobs are listed under add-ons, and they can also sit on top of any package." },
  { q: "What happens after I message you?", a: "A short call or a WhatsApp chat about what you sell, who buys it and what a good month looks like. You get a straight answer on whether I can help, and a quote." },
  { q: "Is there a minimum term or contract?", slot: "Minimum term, notice period and how to stop: to confirm with Samra." },
  { q: "How and when do I pay?", slot: "Payment method, currency options and whether it is paid in advance: to confirm with Samra." },
  { q: "Can I change package later?", slot: "Moving up or down between packages, and from when: to confirm with Samra." },
  { q: "How fast is the work delivered?", slot: "Turnaround per piece and per month: to confirm with Samra." },
];
