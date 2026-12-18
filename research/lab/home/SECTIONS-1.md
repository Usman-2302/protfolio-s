# Home sections 3–5 (Services, Results, Process): research and round, 2026-12-19

Owner's direction (BRIEF.md, 2026-12-19): fast, from the proven recipes plus the best portfolios in the field; usual, well-made forms, not odd ones; quality must not drop.
Advances GOAL experiences #5, #7, #9; layers Entrance, Hover + tap, Micro, Scroll-driven (Process A only).
Tags: seen = read off a sheet or still; probe = measured by `probe.cjs`; stored = magic lookup surveys.

## Sources (one compact pass)
Sheets: `refs/collins-scroll-sheet.jpg`, `refs/locomotive-scroll-sheet.jpg`, `refs/obviously-scroll-sheet.jpg` (`probe.cjs --action scroll`, 1440×900). Stored: magic `lookups/surveys.md` §4 (15 step sections), qaider sheets `stats.md`, `how-it-works.md`, `problem-cards.md`, `features-stage.md`, `features-compare.md`. Project: `research/REFERENCES.md`.

| Source | What I measured / saw | What I took | What I changed |
|---|---|---|---|
| wearecollins.com (probe, seen) | Programs list: a heading block left ("Eleven ways we help…"), rows as plain text with a short line right; the hovered row fills dark with an arrow. No pin (0 pinned elements) | Services A: the list as the object, the hovered row fills | Fill is white and arrives along the 29.36° cut; the mark's slot marks the row, no arrow (owner: arrows are bad); a 9:16 frame beside the list cuts to her real piece |
| locomotive.ca (probe, seen) | Editorial type lists with hairlines; an image appears inside the hovered client row | Hairline rows, type-led list; media answering the row | Media sits in a sticky frame, not inside the row, so the list never jumps |
| obvious.ly, creator-marketing agency (probe, seen) | Plain stat row: three big numerals, one-line labels, no drawing, on a light ground | The baseline to beat: four numbers in one row | Results A acts each number out with a drawing; Results B puts each number under a real reel |
| qaider `stats.md` (shipped, approved) | Four cards, each number acted out by a drawing; odometer from digit slots; count + drawing share one clock; hover replays (mouse only) | Results A's whole mechanism: slots with a hidden final digit, final values in server HTML, zero/go, per-card observer at 0.5, card start 120 + 60 × i | Durations from MOTION.md (count 1200 first, replay = state 330 rather than the sheet's 800); no cursor rim, no ghost mark; drawings from our mark's geometry (slot-chamfered corners, cut-angle line) |
| surveys §4 + qaider `how-it-works.md` | diabrowser / granola: sticky numbered list, visuals scroll past, the active step lit; 4 of 5 drop the pin on phones; every pin is `position: sticky`; "only progress follows the wheel", "text holds still" | Process A: sticky index + rail that fills with scroll, lit step at mid-screen, no pin on phone | No phone mockup, no beats engine: steps are words + a drawn glyph; one sticky column, about two screens of travel |
| qaider `problem-cards.md`, `features-stage.md` | Tabs/stage navigator; acting scenes on hover | Services B: the familiar tabs-and-stage (one service open at a time) | Real pieces instead of scenes; native tab semantics with arrow keys; phone tabs become a chip swipe row |
| `features-compare.md` | Needs data with one clean boundary | Not used | Services data has no such boundary |

Pattern counts: hovered-row list 2 of 3 probed (Collins, Locomotive); plain stat row 1 of 1 agency probed; sticky step lists 2 of 15 (stored), pin dropped on phones 4 of 5 (stored).
Open ground: none of the three uses vertical 9:16 work beside the list or the numbers; none ties a step to a drawn glyph from its own mark.

## The six versions
| Section | A | B |
|---|---|---|
| Services | **Index**: editorial list; row fills white on the cut, a 9:16 frame cuts to her piece and plays it (desktop); phone rows carry their own poster | **Service desk**: tabs + stage; one service open with three real pieces (hover-play / tap-play with sound), what's included, tools, a link |
| Results (mock) | **Instruments**: four white cards, each number counted and acted out by a drawing (ratio bars, incoming messages, twelve 9:16 frames, a bar cut down on the angle) | **Numbers under the reels**: an ink chapter; four real reels, each with one number under it; swipe row + tap-play on phone |
| Process | **Walk-through**: sticky heading + four-step index whose rail fills with scroll; the step at mid-screen is lit; glyphs draw on arrival | **Four steps**: all four in a row on a track; a playhead runs the track once on entrance, each step lands (dot, glyph draws, words rise) as it passes |

## Not checked
Real phones (only emulated 390/360), Safari/Firefox (CSS `d` path transition in Results A is Chromium-only; elsewhere the finished drawing shows), screen readers, Lighthouse, frame rate under CPU throttle.
