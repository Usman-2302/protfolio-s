import type { Project } from "./types";

// Real client work, carried over from the old site (_old-site/CONTENT.md).
// Summaries are working copy; final copy comes in the content round.
// `results` are mock (owner, 2026-12-14) and flagged.

const m = (file: string) => `/media/${file}`;

export const projects: Project[] = [
  {
    slug: "time-for-quran",
    title: "Time For Quran",
    client: "Time For Quran, online Quran academy",
    services: ["digital-marketing", "social-media", "video-editing", "content-writing", "graphic-design"],
    summary: "Page setup, content strategy, posts, reels and Meta ads for an online Quran academy serving families at home and abroad.",
    scope: ["Page setup", "Content strategy", "Social posts", "Reels", "Meta ads"],
    media: [
      { kind: "video", src: m("tfq-tajweed.mp4"), poster: m("tfq-tajweed.jpg"), format: "9:16", title: "Why Tajweed Matters", note: "Educational reel", language: "English" },
      { kind: "video", src: m("tfq-make-time.mp4"), poster: m("tfq-make-time.jpg"), format: "9:16", title: "Make Time for the Quran", note: "Promo reel", language: "English" },
      { kind: "video", src: m("tfq-teach.mp4"), poster: m("tfq-teach.jpg"), format: "9:16", title: "Classes for Families Abroad", note: "Service reel", language: "English" },
      { kind: "image", src: m("tfq-journey.jpg"), format: "4:5", title: "A Child's Quran Journey", note: "Course overview post" },
      { kind: "image", src: m("tfq-speeds.jpg"), format: "4:5", title: "Why Children Learn at Different Speeds", note: "Parent education post" },
      { kind: "image", src: m("tfq-parents.jpg"), format: "4:5", title: "A Reward for Parents", note: "Hadith post with free demo offer" },
      { kind: "image", src: m("tfq-routine.jpg"), format: "4:5", title: "Quran Routine for Busy Families", note: "Daily routine post" },
      { kind: "image", src: m("tfq-friday.jpg"), format: "4:5", title: "Friday Al-Kahf Reminder", note: "Jumu'ah post" },
      { kind: "image", src: m("tfq-hadith.jpg"), format: "4:5", title: "Hadith Series 01", note: "Typography post" },
    ],
    results: [
      { label: "Inquiries from ads", value: "120+", mock: true },
      { label: "Cost per inquiry", value: "−38%", mock: true },
      { label: "Page reach, 90 days", value: "85k", mock: true },
    ],
  },
  {
    slug: "property-reels",
    title: "Property reels",
    client: "Real estate clients",
    services: ["video-editing", "digital-marketing"],
    summary: "Reels edited from phone clips for property agents: education that builds trust, lifestyle that sells the feeling, teasers that book viewings.",
    scope: ["Editing from raw phone clips", "Captions and motion text", "Music and sound", "Call to action"],
    media: [
      { kind: "video", src: m("re-3-mistakes.mp4"), poster: m("re-3-mistakes.jpg"), format: "9:16", title: "3 Mistakes Before Buying a Home", note: "Educational reel, ends with a DM prompt", language: "English" },
      { kind: "video", src: m("re-dream-home.mp4"), poster: m("re-dream-home.jpg"), format: "9:16", title: "Dream Home", note: "Lifestyle reel", language: "English" },
      { kind: "video", src: m("re-next-home.mp4"), poster: m("re-next-home.jpg"), format: "9:16", title: "Your Next Home in 15 Seconds", note: "Listing teaser with booking call to action", language: "English" },
      { kind: "image", src: m("realestate-consult.jpg"), format: "4:5", title: "Free Consultation", note: "Offer post" },
    ],
  },
  {
    slug: "product-ads",
    title: "Product and food ads",
    client: "Retail, food and education brands",
    services: ["video-editing", "digital-marketing"],
    summary: "Short ads built to sell: a product's details called out, a burger built layer by layer, a sale revealed at speed, local-language copy where it lands better.",
    scope: ["Ad scripting", "Motion design", "Editing", "Formats for feed and stories"],
    media: [
      { kind: "video", src: m("nilam.mp4"), poster: m("nilam.jpg"), format: "9:16", title: "Nilam Handbag", note: "Product ad, navy and gold, feature callouts", language: "English" },
      { kind: "video", src: m("burger.mp4"), poster: m("burger.jpg"), format: "4:5", title: "Blaze Burger Co.", note: "Food ad, ends on the offer and Order Now", language: "English" },
      { kind: "video", src: m("quran.mp4"), poster: m("quran.jpg"), format: "9:16", title: "Online Quran Academy", note: "Service ad, trust-first message for parents", language: "English" },
      { kind: "video", src: m("sale.mp4"), poster: m("sale.jpg"), format: "9:16", title: "11.11 Mega Offer", note: "Sale promo, fast discount reveal", language: "English" },
      { kind: "video", src: m("headphones.mp4"), poster: m("headphones.jpg"), format: "9:16", title: "Headphones", note: "Story-led product ad", language: "Roman Urdu" },
    ],
  },
  {
    slug: "the-dopamine-trap",
    title: "The Dopamine Trap",
    client: "Educational channel",
    services: ["video-editing"],
    summary: "A motion graphics reel: motion text and icons explain why the phone keeps pulling your attention.",
    scope: ["Script to motion", "Motion text", "Icon animation", "Sound design"],
    media: [
      { kind: "video", src: m("dopamine-trap.mp4"), poster: m("dopamine-trap.jpg"), format: "9:16", title: "The Dopamine Trap", note: "Educational motion reel", language: "English" },
    ],
  },
  {
    slug: "product-design",
    title: "Product design",
    client: "Cafés, retail and media brands",
    services: ["graphic-design", "social-media"],
    summary: "Menus, launch posts, sale posts and covers that look on-brand and read at a glance.",
    scope: ["Menu design", "Product posts", "Offer posts", "Cover art"],
    media: [
      { kind: "image", src: m("menu.jpg"), format: "5:7", title: "Brew Haven Cafe", note: "Menu design" },
      { kind: "image", src: m("sneaker.jpg"), format: "1:1", title: "Kickvale", note: "New arrival post" },
      { kind: "image", src: m("podcast.jpg"), format: "1:1", title: "Bold Voices", note: "Podcast cover" },
      { kind: "image", src: m("urban.jpg"), format: "1:1", title: "Urban Brew Café", note: "Winter sale post" },
      { kind: "image", src: m("pastry.jpg"), format: "6:5", title: "Chocolate Pastry", note: "Offer post" },
      { kind: "image", src: m("headphones-post.jpg"), format: "1:1", title: "Unleash the Vibes", note: "Headphones product post" },
    ],
  },
  {
    slug: "service-design",
    title: "Service design",
    client: "Real estate, interior and clinic businesses",
    services: ["graphic-design", "social-media"],
    summary: "Posts that turn a service into a clear next step: a free consultation, a four-slide plan, a booking.",
    scope: ["Offer posts", "Carousels", "Service posts"],
    media: [
      { kind: "carousel", slides: [m("interior-steps-cover.jpg"), m("interior-02-consultation.jpg"), m("interior-03-design-plan.jpg"), m("interior-04-install.jpg")], format: "4:5", title: "3 Steps to a New Room", note: "Interior design carousel, 4 slides" },
      { kind: "image", src: m("clinic-booking.jpg"), format: "4:5", title: "Appointment Booking", note: "Clinic service post" },
      { kind: "image", src: m("realestate-consult.jpg"), format: "4:5", title: "Free Consultation", note: "Real estate offer post" },
    ],
  },
];
