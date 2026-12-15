# References: brand round (2026-12-14)

Captured with `magic/scripts/probe.cjs --action scroll` at 1440×900, one browser at a time. Sheets: `refs/brand/`, `refs/wide/`.
Tags: seen = read off a sheet; probe = measured; guess = not checked.

## Rendered and used
| Site | Group | What it gives us | Tag |
|---|---|---|---|
| wearecollins.com | Award studio | Light editorial pages, serif display, then a dark chapter for work; services as a list that highlights the hovered row | seen |
| locomotive.ca | Award studio | Cool-white editorial, huge condensed type list of clients, small custom glyphs set inside text (a drawn icon set as type) | seen; Lenis + GSAP + Barba in bundle (probe) |
| koto.studio | Brand studio | Each project gets a full-bleed chapter in that client's colours, text pinned beside it (pin 1.95 screens) | seen, probe |
| goldenwolf.tv | Motion studio | Loud dark grid of work, caption bars under each tile. The loud end: too much for us | seen |
| buck.co, mvsm.com, giantant.com | Motion studios | Work-first grids; video tiles lead | seen (partial render) |
| pentagram.com | Design studio | Very long light grid, sticky filter buttons (pin ~3 screens) | probe |
| awwwards.com Film & TV | Award gallery | Cool white ground + dark work frames is the norm for film/editor sites | seen |
| siteofsites.co, onepagelove portfolio | Galleries | Breadth of portfolio patterns; mostly grids | seen |
| sitebuilderreport video-editor portfolios | Category norms | Typical editor site: showreel up top, project grid, contact. Low finish | seen |

## Did not render headless (WebGL or loader-gated)
dennissnellenberg, exoape, obys, unseen, ordinaryfolk, aristidebenoist, mucho, partizan, artofthetitle (partial). Re-check with `--channel` when a section needs their motion.

## Findings for the brand
- Light editorial + dark work chapter (Collins, Awwwards Film/TV) matches the owner's "light editorial".
- A drawn glyph set used inline (Locomotive) answers the owner's "custom visual graphic or animated icons".
- Open ground: none of the editor/marketer portfolios seen has a mark that comes from editing craft itself.

# References: hero + Selected work round (2026-12-15)
Films: `refs/hero/` (`--action load`, 10 sites; GPU retries `*-gpu-scroll-sheet.jpg`). Stored survey reused: magic `lookups/surveys.md` §8 (29 Awwwards sites, 2026-11-03).

| Site | What its hero does | Tag |
|---|---|---|
| wearecollins.com | Small centred serif line fades in (~4s to settle); work video just below the fold; no loader | seen, probe (paint 3.8s) |
| locomotive.ca | Black preloader with wordmark ~2.2s, then hero | probe |
| elastic.tv | Title assembles from scattered letters; drawn arcs swing; motion-studio showpiece | seen |
| thelinestudio.com | Full-bleed red, huge wordmark; hero pinned 2 screens, featured work pinned 2 screens on tilted frames; "Reel" block | seen, probe |
| cuberto.com | Crown: centred two-line heading, big landscape video card below; services as stacked dark cards; work in a dark chapter with a rounded top | seen |
| basement, humaan, dogstudio, tendril, koto (load) | Did not paint headless (WebGL/video) | not checked |
| Stored survey | One subject; display median 81px; entrance by mask/shape wipe 5/15, fade-up 0/15; loaders 6/15 winners | probe (skill) |

Patterns: centred heading + media below (2: cuberto, collins); wordmark as hero (2: the line, locomotive loader); animated title (1).
**Open ground:** every hero media seen is landscape. Nobody puts vertical 9:16 work at the centre: Samra's work is vertical. Nobody uses the brand mark as a video window.
**Too close:** The Line's red + white + tilted frames: our directions avoid tilted cards and full-bleed red.
