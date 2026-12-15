# Hero A + section 2, round 2 (2026-12-16)

Owner's verdict (BRIEF.md, 2026-12-15): keep hero A and refine it. Better buttons and hovers. Visual balance. A first load that draws the mark with a 4–5 word line, then lands it in the hero. Carry a hero object into section 2. New section 2 from references. Owner, later: "we had not done any referencing from magic skill libraries … generic", so this round starts from the libraries.

## Research (sources and what each gave)
| Source | What it does (values) | Taken | Changed |
|---|---|---|---|
| Survey: 31 first loads (magic `surveys.md` §2) | Exits: panel up, **mark becomes a window** (obys, lusion), loader is the hero, fade. 0 of 8 skippable, 0 react, 0 reduced motion | Mark → window; skip on any input; reduced-motion version | The window stays the size of the hero frame (theirs go full screen); halves land separately along the cut |
| obys.agency (survey, seen) | Logo outline draws, then fills; mark becomes a window onto projects. Over 12.5s | Draw, then fill | Fill floods **parallel to the cut**, not opacity; whole intro ≤ 1.6s |
| React Bits StrokeText (catalog, source) | dasharray draw 1.6s; fill = max(.4, draw×.5) after .2s; wipe mask ease inOut | Draw-then-fill order and ratio | 600ms draw, fill as a cut-angled wipe |
| Hero survey §8 (29 Awwwards sites) | Hover: label rolls out, copy rolls in, **12ms per letter**, 408ms, `cubic-bezier(.215,.61,.355,1)` (4 of 8 winners); fade-up as main entrance 0/15 | Per-letter roll on every button | Our curve (`--ease-cut`); the flood enters on the 29.4° edge |
| React Bits ScrollExpand (catalog, source) | Sticky stage, progress smoothed `1-exp(-1/(60×0.1))`, frame width/radius from a progress variable, 1.2 screens + 0.35 hold | Sticky stage, smoothed progress, hold at the end | The frame does not grow: it **docks** beside the work and becomes its monitor |
| React Bits DepthCarousel (catalog, source) | One fractional position; each card's z, brightness from d = i − pos; 700ms power3.out; keys, drag, pause | One position value driving every clip | Clips sit on a timeline track, not in depth |
| React Bits DriftWall (catalog, source) | dt-based column velocity eased to 0 on hover | dt-based smoothing of the scrub | No endless drift (one loop per view: the reel) |
| The Social Shepherd (probe) | Numbered service rows with a picture inline | Service rows that carry a real piece | The row drives the S window, no thumbnail |
| Locomotive work (probe) | Index list, hover preview | — (edit bay was rejected) | — |
| Billion Dollar Boy (probe) | Strip of tall frames with client labels | Tall frames in a strip, client named | The strip is an edit timeline with tracks |
Not reached: reactbits.dev demos (network), Koto, Obys and Snellenberg films (blank in headless).

## Ideas (wow / obvious, 1–5)
1. Mark drawn along its outline, fill floods along the cut, halves land in the hero window (4/2)
2. Services drive the S window; red playhead under the active row (4/2)
3. A thin edit timeline under the hero; clicking a clip cuts the S to it (4/2)
4. **Section 2 as an edit timeline**: tracks of her real clips (reels, designs, the hook lines she wrote) scroll under a fixed playhead; the S window docks beside them as the program monitor and plays what the playhead is over (5/1)
5. Deck of reels in depth on both flanks, the front card is the S (3/3)
6. Client chapters stacking on scroll (3/3)
7. Opposite-direction columns (2/4)
8. Masonry grid (2/5, rejected round 1)
9. Index list + preview (2/4, rejected round 1)
10. Hero object grows full screen (B, rejected execution)

Most literal: 2 (services → reels). Obvious: 7, 8, 9.

## Two directions
**1. Program monitor** (recommended): hero = S window with services left (they drive it) and the slate plus buttons right, and a thin timeline of clips under it. On scroll the S docks left as the monitor and the timeline opens into section 2: three tracks of her real work, scrubbed by the scroll under a cut-red playhead. Why best: an editing timeline is the true object of her craft; the work is the picture; the hand-over is literal (the hero's own monitor and timeline become the section).
**2. Reel deck**: hero = the S as the front card of a deck of her reels receding on both flanks; drag, keys or click step the deck, and the front card takes the S shape. On scroll the deck fans out into client chapters (each card flies to its place). Section 2 = client chapters on paper.
A third (stacking chapter cards) named, not built.

## Board (2026-12-16)

View: `localhost:3100/lab?hero=a` (Program monitor) · `?hero=b` (Reel deck). Nav and footer switch in the same bar.

| | D1 Program monitor | D2 Reel deck |
|---|---|---|
| Hero | Services left (hover plays that service's reels in the S), S window centre, slate (project, piece, service, timecode) + CTAs right | Heading left, lead + CTAs right; the S is the front card of a deck of all 9 reels; click, drag, arrows or keys step it |
| Hand-over | Pinned: the S docks left as the monitor, the hero's strip grows into an edit timeline (reels, her real opening hooks, designs); scrolling scrubs the red playhead and the monitor cuts to the clip under it | Not pinned: the S leaves the deck, drops its slots and lands as chapter one's lead reel |
| Section 2 | The timeline itself, with the slate as a row under it and "Open case" | Client chapters: name, client, services, her hook as a quote, "Open the case", the pieces (hover-play / tap-play) |
| Phone | No pin: S window + stacked buttons, then a swipe row of reels with tap-to-play | Same deck (swipe), stacked buttons, chapters with snap rows |
| Took | React Bits ScrollExpand (sticky stage, smoothed progress), surveys §8 (letter roll), qaider hero-handoff (traveller is the only copy) | React Bits DepthCarousel (one position, each card from d = i − pos), Koto (one chapter per client), qaider hero-handoff |
| Changed | No zoom to full screen: the S stays the mark and becomes an edit monitor; the timeline is her real work | No blur and no tilt; the front card is the mark; chapters are light, not client colours (yet) |
| Weak side | Long pin (≈4.9 screens); heavy for a first visit; a lot to read in the panel | Hero is closer to a familiar carousel; chapter rows can feel like a list after two clients |

Recommendation: **D1**. It is the one only this site could have (her reels cut on a timeline under the brand's red playhead, the hooks she wrote), and it says "video editor" without a word. D2 is the safer, lighter read; its chapters would be the better Work page.

Not checked: real phones and Safari; frame rate during the scrub; screen reader on the deck; Lighthouse; side-by-side with Collins, Locomotive, Koto and the old site; fresh-eye reviewer.
