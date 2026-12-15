# DESIGN-BAR: the standard every screen is held to

Personal to this site. General bar: magic `references/design-bar.md`. Values marked (P) are Proposed starting points the first Round confirms; their source is given.

## Convictions (each one decides a choice)
1. **Professional never means generic, cheap or simple.** (Owner, 2026-12-14.) A section that could sit on any other freelancer's site has failed, however clean it is. Every section has one thing that is ours: the mark, the cut, her real work, or a drawn glyph.
2. **The work is the picture.** Samra is faceless, so her reels, ads and designs are the photography. No stock photos, no illustrated people, no device mock-ups. A section without real work in it needs a reason.
3. **One angle: 29.4°.** The 9:16 frame's diagonal is the only slant in the brand: the mark's cut, slot ends, link underlines, image cuts, the page transition. No other diagonal, skew or tilt.
4. **Cut red is an event.** The mark's second half, the main action, the playhead, the active state. Never a background wash, never a tinted pill behind red text, at most one red block per screen.
5. **Light editorial, dark where work plays.** Pages sit on cool paper (#F4F5F7). Ink (#0E0F12) chapters appear where reels and case media play, at most two per page.
6. **The phone is the same site.** Every moment desktop has, the phone has in a form made for the thumb.

## Measured floors
| Floor | Value | Basis |
|---|---|---|
| Display (h1) size | ≥ 88px at 1440, ≥ 44px at 390 | (P) skill survey: winners' median 81px at 1440, phone 0.41–0.72 × desktop |
| Section heading | 40–56px at 1440, 28–34px at 390 | (P) brand board |
| Body | 18px at 1440, 16px at 390; line length 60–72ch | (P) brand board |
| Section air | 112–128px at 1440, 72–80px at 390 between same-surface sections | (P) skill: references use 64–96px; we go larger for editorial calm |
| Corners | Moderate ladder: 6 (inputs, chips) · 10 (cards, frames, reels) · 14 (big panels). Buttons 8 | Owner: "Moderate" |
| Touch targets | ≥ 44 × 44px | WCAG 2.5.5 |
| Contrast | Body 4.5:1, large text and icons 3:1, over video measured at its busiest frame | WCAG |
| Navbar height | 64–72px, one line | taste skill |
| First paint | Headline readable ≤ 1.0s | Skill survey: product sites ~0.9s |

## Composition
- One focal object per section. Nothing said twice on a page.
- Content on the 12-column grid, equal edges; full-bleed only for reels and case media.
- A layout family once per page; at most two media-beside-text splits in a row.
- Depth: one soft shadow tier for things that float (menu, dropdown, sticky player). Cards are white surfaces on paper, no shadow at rest.
- No eyebrows, tracked-caps labels, accented heading words, middle-dot meta strings (slop-gate). Meta uses the mono face in sentence case.

## Material rules
- Reels: always a poster frame; 9:16 frames keep their ratio; never crop a caption out.
- Designs (posts, menus, carousels): shown whole at first, detail on open. Carousels show their slide count.
- Icons and small pictures: one drawn set built from the mark's geometry (29.4°, 2px stroke, 10px corners), animated on hover. Third-party icons only for tool logos (Meta, Adobe, CapCut, Canva, Figma), shown as their real marks.
- Mock content (results, testimonials, pricing) reads as finished but is flagged `mock: true` in its data file.

## Motion quality
Numbers live in `MOTION.md`. Rich, leaning cinematic: memorable moments in the hero, the work, the case pages and page changes; the rest calm and alive on touch. A big move that is instant reads as startling; a repeated control answers within 300ms.

## Instant rejects
A drawn line through the mark (owner, 2026-12-15: "not a line in it"). Owner's cheap list (2026-12-14): template look (generic hero, three service cards with icons), glow (neon gradients, blobs, glass orbs), static and dead (nothing reacts, fades only), over-animated (everything at once, slow intros, motion in the way). Plus: cream or warm grounds ("it is ai slop"), the old navy/Manrope look, stock photos, emoji icons, invented logos of clients, everything in slop-gate.

## Review ritual (every section, before showing)
1. Stills at 1440 and 390 beside Collins, Locomotive and Koto at the same width, and beside the old site. Written gap list with numbers; fix; reshoot once more.
2. Film each control's states and the section's big move (`magic/scripts/probe.cjs`).
3. Reduced motion, keyboard, 360px width.
4. `slop-gate` on changed files.
5. Fresh eye: one reviewer agent with the stills and this file, never our verdict (one agent at a time: low memory).
