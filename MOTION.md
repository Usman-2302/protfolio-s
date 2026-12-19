# MOTION: the only home of motion numbers

**Motion level: rich, leaning cinematic.** Owner: "i wan rich and cnematic , but rick must look good in thsi portfolio" (2026-12-14).
**The idea:** the site moves like an edit. Things arrive on a cut, slip into place, and rest; nothing floats or drifts without a reason.
Every value is **Proposed** (source: magic `qaider/guide/motion-system.md`, shipped values) until a verdict sets it. Code mirror: `app/globals.css` custom properties + `lib/motion.ts`.

## Tools
CSS first: transitions, keyframes, `clip-path`, scroll-driven animations where supported. GSAP (+ ScrollTrigger) only for pinned sequences, flights and timelines CSS can't do. Lenis for smooth scroll on desktop, off on touch. No other animation library without the owner's yes.

## Curves
| Name | Value | Use |
|---|---|---|
| out | `cubic-bezier(.16,1,.3,1)` | Arrivals, hover replies, most things |
| in-out | `cubic-bezier(.65,0,.35,1)` | A thing moving from A to B |
| in | `cubic-bezier(.7,0,.84,0)` | Leaving |
| cut | `cubic-bezier(.7,0,.2,1)` | Brand moves: the mark's halves arriving and slipping, page wipe, button fill on the cut |
| surface | `cubic-bezier(.7,0,.3,1)` | Full-screen panels (phone menu, intro) |

## Durations by size (ms)
| Thing | Time |
|---|---|
| Press | 150 |
| Hover / control reply | 200–250 |
| Polite reply (rim, label slide) | 300–450 |
| Small state change (toggle, chip, tick) | 300–360 |
| Content entering | 600 |
| Heading words | 800 |
| Count | 1200 first, 300 on replay |
| A section's big move | 1100–1300 |
| Carousel step (hover only, slide rhythm) | 1100 |
| Page transition (cut wipe) | 700 out-and-in total; content readable by 450 |
| Phone menu | 640 open on the sheet curve `cubic-bezier(.32,.72,0,1)`, 440 close on surface (owner, 2026-12-19: "very snappy, ease and smooth it"; was 520 and 380, both on surface). Contents rise 40 apart after 200 |
| Mark intro (first visit) | ≤ 1600 total: mark drawn + line in 700, hold 300, line fades + mark travels to its hero place 600, title and flanks reveal as it lands (P, owner 2026-12-15) |
Rules: anything the visitor repeats finishes within ~300ms; close is shorter than open.

## Distances and scales
Content rises 16px. Heading words rise from 105% inside a clip. Press .97 (cards .985). Small object hover 1.05 or 2–3px. Card hover (owner, 2026-12-19, replaces the split on the cut): media lifts 4px with the raise shadow, the preview plays, a 2px red playhead runs along its foot with the clip's time. No diagonal line or split over media; the diagonal is used least (mark, button slot, link underline). Arrow nudge 4px. Halves slip 2.2 units at rest, 5.5 on hover.

## Staggers
Words 45 · cards entering 60 · menu links 40 · list items 60. Never more than 60 between things entering once.

## Triggers
Section entrance at 15% in view, once. A card's own scene at 50%. Pointer replies only on `(hover:hover) and (pointer:fine)`. Touch: a hover scene plays once when the card is 40% in view, 900ms later. Reel hover-play after 120ms intent delay.

## The five layers
| Layer | This site |
|---|---|
| Ambient | At most one loop per screen: the hero reel playing muted. Pauses off screen and when the tab is hidden; pause control |
| Interaction | Every control, 150–300ms, with a tap version |
| Major move | Hero, Selected work, Results, case hero, page change. Others calm |
| Entrance | One family: masked word rise for headings, 16px rise + fade for content |
| Scroll-driven | Only sequences: Process, case before → after, phone reel strip. Never hijacks scroll |

## Reduced motion
Nothing travels. Entrances become a 200ms fade or nothing; page change is an instant swap; counts show final values; reels don't autoplay; the intro shows the finished mark.

## Phone
Same moments, thumb-first: reels in a swipe row (scroll-snap), tap to play with sound; hover scenes play once on view; no Lenis; pins only where they read on a phone.
