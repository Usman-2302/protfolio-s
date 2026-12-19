# GOAL: the finished site, as its visitor lives it

Status: **Approved by the owner, 2026-12-15** ("approved and must also enforce it"). Changes only by the owner's word (`BRIEF.md` logs it).

## The goal in one sentence
A business owner anywhere in the world (a clinic in Dubai, a property agent in Lahore, a café in London) lands on Samra Arshad's site, sees within two seconds that she makes reels, runs Meta ads and writes content that bring real inquiries, feels the craft in every frame and every touch, and sends a WhatsApp message or the form within one visit.

## The experiences (numbered; plans cite them)
1. **The first screen tells and shows.** In two seconds the visitor knows who this is (Samra Arshad), what she does (digital marketing, reels, content) and sees her real work moving, not a stock picture. The main action is on screen at every width.
2. **The mark comes alive once.** On first visit the mark is drawn on a clean screen with a short line (4–5 words) under it; the line fades, and the mark travels to its place in the hero as the hero's title and flanks reveal (owner, 2026-12-15). It plays once, is short, can be skipped by scrolling, and never returns as a waiting screen.
3. **Reels feel like reels.** On desktop a reel plays muted on hover and stops when the pointer leaves. On a phone the visitor swipes through reels sideways and taps one to play with sound. Every reel has a poster, so nothing is ever a black box.
4. **Work reads as cases, not a gallery.** Each project opens to a case page: the client, the brief, what she did, the pieces, and the result (marked mock until real). The visitor can filter work by the service they need.
5. **Services answer "can she do this for me".** Each service has its own page: what is included, the tools, real examples from her work, and the price range. Reached from the navbar dropdown in one move.
6. **Prices are clear before contact.** A pricing page (and a pricing section on Home) shows packages side by side, comparable without clicking, with what each includes. Marked mock until Samra confirms.
7. **Every touch answers.** Links, buttons, cards, filters, the menu, the form: each has hover, focus and press states, and each hover has a tap version. Nothing is dead to the hand.
8. **Pages change like an edit.** Moving between pages is a cut on the brand's 29.4° diagonal, never a blank flash, and never slower than the visitor.
9. **Phone is the same site.** The same vibe, the same moments, designed for the thumb: not a shrunk desktop and not a stripped version.
10. **Contact takes one tap.** WhatsApp, email and the form are one tap from every page. The form says honestly what happens next.

## The bar (where "done" is measured)
Floors live in `DESIGN-BAR.md`; this table names the measure and the target.

| Measure | Today (old site) | Reference | Finished |
|---|---|---|---|
| Pages | 1 long page | Collins, Locomotive, Koto: 5+ pages with case pages | Home, Work, case pages, Services + 5 service pages, Pricing, About, Contact, 404 |
| Brand | Navy + Manrope, no mark | Each reference has its own mark and type | The S-frame mark, cut red, Melodrama + Switzer (`DESIGN.md`) |
| Work shown | Grid of cards in one section | Koto: one chapter per project | Filterable Work page + one case page per project or project group |
| Motion | Basic fades | Lenis + GSAP on Locomotive (probe) | Every layer in the contract below |
| Phone | Stacked desktop | — | Designed per section at 390 and 360 |
| First paint | — | Product sites ~0.7s (skill survey) | Headline readable ≤ 1.0s on a fast connection |

## Motion is part of the contract
Level: **rich, leaning cinematic** (owner: "i wan rich and cnematic , but rick must look good in thsi portfolio"). Numbers live only in `MOTION.md`. A layer promised here and missing on a page is a defect.

| Layer | What this site does |
|---|---|
| Smooth scroll | Lenis on desktop; native scroll on touch |
| First load | Mark intro once per session, ≤ 1.6s, ends with the mark in its place in the hero (owner, 2026-12-15) |
| Page transitions | The 29.4° cut wipe between pages |
| Scroll-driven | Only where a section is a sequence (the process, a case's before → after, the reel strip) |
| Entrance | One family site-wide: masked rise for headings, short rise for content |
| Hover + tap | Every control; work media lifts and plays with a red playhead along its foot (owner, 2026-12-19: no diagonal line over video, use the diagonal least); links underline from the cut |
| Micro | Buttons, filters, toggles, form fields, menu, copy-to-clipboard: each state animated |
| Effects / visual elements | The cut (29.4°) and a drawn glyph set (custom animated icons), no glows or blobs |

## Beat each benchmark on its own ground
| Benchmark | What it does well | Ours wins when |
|---|---|---|
| wearecollins.com | Calm light editorial, serif type, a dark chapter for work | Our light pages are as calm, and our work chapter moves (reels play) where theirs is still |
| locomotive.ca | Editorial type lists, drawn glyphs inside text, smooth page changes | Our glyph set is drawn from our own mark, and the cut transition is ours |
| koto.studio | Each project as a full chapter in its client's colours | Our case pages carry the client's look and the real reels, on phone too |
| The old site | — | Every page beats it side by side at 1440 and 390 |

## Arrival checklist (each line proven with a still, a film or a number)
- [ ] Two-second test: a stranger shown the first screen names who, what she sells and the action (390 and 1440 stills).
- [ ] Side by side with each benchmark and the old site at 1440 and 390: written gap list, all closed.
- [ ] Every control on every page: hover, focus, press and tap state filmed.
- [ ] Every layer of the motion contract present (film per layer).
- [ ] Reels: hover-play on desktop, swipe + tap-play on phone, poster before play (film).
- [ ] Reduced motion: nothing travels, meaning kept (film).
- [ ] Keyboard alone: whole site, menu and dropdown, form (film).
- [ ] No horizontal scroll from 320 to 1920; no console errors on any page.
- [ ] Lighthouse on Home, Work and a case page: Performance ≥ 90 mobile, Accessibility ≥ 95.
- [ ] Every mock (results, testimonials, pricing) is flagged in code and listed in `BRIEF.md`.
- [ ] Share card designed and checked at ~400px wide.

## How this file is used
Read it before every section. Every plan names the experiences and checklist lines it advances. Nothing is called done while a checklist line it touches is unproven. Fixes and the owner's direct requests go ahead without it.
