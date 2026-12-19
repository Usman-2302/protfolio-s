# DESIGN: brand and system values

Status on every value: **Locked** (owner approved) · **Set** (ours, in use) · **Proposed** (first Round confirms) · **Open** (waiting, listed in `BRIEF.md`).
Brand board: `research/brand-lab/brand-kit.html`. Code mirror: `app/globals.css` (`@theme` tokens, Tailwind v4). Fonts self-hosted in `app/fonts/`: Melodrama and Switzer from Fontshare (ITF Free Font License, commercial use allowed), JetBrains Mono (SIL OFL). This file and the code must agree value for value.

## Token block
```
color   paper #F4F5F7 · white #FFFFFF · ink #0E0F12 · graphite #2A2D33 · muted #5D626C · line #E2E4E8
        cut-red #D9381E · cut-red-on-ink #FF5A3C · cut-tint #FFE9E4
type    display Melodrama 600 (wordmark 700) · heading Melodrama 600 · body Switzer 400/500/600
        mono JetBrains Mono 400/500
size    display 104/1440 · 48/390 | h2 48/1440 · 32/390 | h3 28/1440 · 22/390 | body 18/1440 · 16/390 | small 15 | mono 13
track   display −0.015em · heading −0.01em · wordmark −0.01em · body 0
radius  6 inputs, chips · 8 buttons · 10 cards, frames, reels · 14 big panels · 999 avatars only
space   4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 80 · 96 · 128
depth   one tier: 0 1px 2px rgb(14 15 18/.06), 0 12px 32px rgb(14 15 18/.08) for floating things only
angle   29.36deg (9:16 diagonal, from vertical)
```

## Brand
| Part | Value | Status |
|---|---|---|
| Name | "Samra Arshad" (studio name Zaviya dropped 2026-12-14) | Locked |
| Mark | 9:16 frame cut into an S; two halves (ink, cut red) split through the middle bar at 29.4° and slipped 2.2 along the cut. `brand/mark.svg`, `mark-on-ink.svg`, `mark-on-red.svg`; below 24px `mark-small.svg` (halves locked). No line drawn through it | Locked (owner: variants 1/2, 2026-12-15) |
| Mark rules | Never redrawn by eye, never mirrored, never recoloured beyond the pairs in `brand/` (ink + cut red; paper + #FF5A3C on ink; white + ink on red). Clear space 30 units. Minimum 12px tall | Set |
| Mark as material | Halves (`.ul`, `.lr`) arrive along the cut and slip; the frame can hold video | Set |
| Line | "Digital marketing, reels and content" | Proposed |
| Wordmark | "Samra Arshad" in Melodrama 700, −0.01em | Set |

## Colour roles
| Role | Value | Pair | Status |
|---|---|---|---|
| Page ground | paper #F4F5F7 | ink 17.6:1 · muted 5.6:1 | Locked (owner: no cream/warm) |
| Surface (cards, panels) | white | ink, muted 6.1:1 | Set |
| Text | ink | on paper/white | Set |
| Secondary text | muted #5D626C | 5.6:1 on paper | Set |
| Dark chapter (work, reels) | ink, text paper | 17.6:1 | Set |
| Event (CTA, mark's second half, playhead, active) | cut-red #D9381E; white text on it 4.6:1 | on ink use #FF5A3C (6.2:1) | Proposed |
| Selected row / chip | cut-tint #FFE9E4 with ink text | never red text on tint | Proposed |
| Focus ring | 2px cut-red, 2px offset (on ink: #FF5A3C) | — | Proposed |

## Type roles
| Role | 1440 | 390 | Notes | Status |
|---|---|---|---|---|
| Display | 104 / .98 | 48 / 1.0 | Melodrama 600. Hero and page titles only | Set |
| H2 | 48 / 1.05 | 32 / 1.1 | Melodrama 600 | Set |
| H3 | 28 / 1.15 | 22 / 1.2 | Switzer 600 (Melodrama thins out below ~28px) | Proposed |
| Body | 18 / 1.55 | 16 / 1.55 | Switzer 400; 60–72ch | Set |
| UI (nav, buttons) | 15 / 1 | 15 / 1 | Switzer 600 | Set |
| Mono (timecodes, specs, formats) | 13 | 13 | JetBrains Mono; sentence case, no tracking | Proposed |
Global finish: antialiased, `text-wrap: balance` on headings, `pretty` on paragraphs, `::selection` cut-red/white, no tap highlight, `accent-color` cut-red, proportional digits for prices.

## Components (each state animated; values in `MOTION.md`)
| Component | Rest | Hover / focus / press / tap | Status |
|---|---|---|---|
| Primary button | ink fill, paper text, r8, h48 (44 on phone) | Hover: red fill arrives on the 29.4° cut · press .97 · focus ring | Proposed |
| Secondary button | 1px ink line | Hover: ink fill on the cut | Proposed |
| Text link | ink, no underline | Underline arrives slanted from the cut | Proposed |
| Work card | white surface r10, media + title + mono meta | Frame lifts 4px with the raise shadow, reel plays muted (desktop) with a red playhead line along its foot; no diagonal over media (owner, 2026-12-19); tap = open | Owner rule |
| Reel frame | 9:16 r10, poster | Hover-play desktop; phone: swipe row + tap-play with sound; scrubber in cut red | Proposed |
| Filter chips | line border r6 | Selected: cut-tint + ink; count updates | Proposed |
| Navbar | paper, 64–72px, mark + wordmark, links, Services dropdown, CTA | Hides on scroll down, returns on up; dropdown panel with one shadow tier | Proposed |
| Phone menu | Full-screen ink panel | Opens on the cut; links stagger | Proposed |
| Form fields | white, 1px line, r6, h48 | Focus: ink border + red ring; error/success states real | Proposed |
| Icon set | Drawn from the mark: 2px stroke, 29.4° slants, 10px corners | Hover acts out its meaning | Proposed |

## Open
- Real results, testimonials and prices (mock until then).

## Token set (2026-12-19, owner: "design token are not good we need best")
Mirror of `app/globals.css`. Names never change; values change only here and there together.

| Group | Tokens |
|---|---|
| Surfaces | `paper` #F4F5F7 ground · `paper-deep` #ECEEF1 wells and empty media · `white` cards · `ink` #0A0A0A (Jet Black, client) dark chapters · `ink-raise` #17181C surfaces on ink |
| Lines | `line` #E2E4E8 hairline · `line-strong` #C9CCD2 inputs and dividers that must read · `ink-line` on ink |
| Text | `ink` headings · `graphite` #2A2D33 body · `muted` #5D626C support (≥ 4.5:1 on paper) · `subtle` #8A8F98 placeholders and decoration only |
| Red | `cut` #D9381E · `cut-hover` #C22F16 · `cut-press` #A9280F · `cut-on-ink` #FF5A3C · `cut-tint` #FFE9E4 (thin strips only, never behind red text) · `ok` #1F7A4D done states |
| Type | display 48→104 · h2 32→48 · h3 22→28 (Melodrama) · h4 18→20 · lead 18→23 · body 16→18 · small 14 · ui 15 (Switzer) · meta 13 · xs 12 (mono) |
| Depth | `shadow-ring` cards at rest · `shadow-raise` hover lift · `shadow-float` menus, panels, sticky players |
| Layout | `section-y` 72→128 · `section-y-tight` 56→96 · `gutter` 20→40 · `grid-gap` 16→24 · `container` 1312 · `measure` 66ch |
| Motion | durations and curves as MOTION.md · `stagger-words` 45 · `stagger-list` 30 · `stagger-cards` 60 |
| Layers | `z-nav` 50 · `z-menu` 60 · `z-intro` 900 · `z-lab` 1000 |
