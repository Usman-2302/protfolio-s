# Next pages: the plan and the queue (owner, 2026-12-19)

Owner: "strat planning next pages ... use agenst to satrt working on them, make sure thsi time again 2 version , but this time ,i must not say to improve them, but i want best ... continuous 2 agenst and you on work until all pages are done, when i wake up morning i will choose one of them of version".

## The bar for pages (owner, 2026-12-19)
"fr next pages iw ant then evern beter then homeoeg, we might have a round 2 of improvement a homepage, but nextpages must be perfect". Each page is finished at first showing: research first (the best portfolios and studios for that page type, measured in a browser), then two directions that are each shippable. The lead sends gaps back before marking a page ready.

## How every page is built
- Sections and jobs: `EXPERIENCE.md` "Pages and sections". Contract: `GOAL.md`. Bar: `DESIGN-BAR.md`. Motion numbers: `MOTION.md`.
- Two directions per page (magic: exactly two, different in idea, both finished to ship quality: no "improve later" pass).
- Lab route `app/lab/<page>/page.tsx` renders `<Suspense><PageLab label a={{name,page}} b={{name,page}} /></Suspense>` (`components/lab/page-lab.tsx`: shared NavB + FooterA + the left-edge A/B tab, `?v=a|b`).
- Components in `components/lab/pages/<page>/a/` and `.../b/`; shared content only from `content/` (add files there if needed, never invent: mock data flagged `mock: true`).
- Reuse the approved Home pieces' language: buttons `components/lab/hero/cta.tsx`, tokens in `app/globals.css`, reel playback rules (posters, preload="none", one at a time, preview clips `/media/preview/<file>` for muted loops, full reel only for sound).
- Phone first (most customers): 390 and 360 checked with touch emulation, same experience as desktop.
- Done per page: stills 1440/390/360 of both, controls' states, reduced motion, keyboard, no console errors, no sideways scroll, slop-gate, tsc + eslint. Not committed by agents.
- Machine: one Playwright browser at a time, flock `/tmp/claude-1000/s/510616852952/scratchpad/browser.lock`; dev server on 3100 (the lead runs it).

## Queue (two agents; the lead reviews, integrates, commits)
| # | Page | Lab route | Agent | Status |
|---|---|---|---|---|
| 1 | Work index (filter + grid) | /work | agent W | done: A (case strips), owner 2026-12-19 |
| 2 | Case page (6 cases, one template, client look) | /work/[slug] | agent C | done: A (chapters), owner 2026-12-19 |
| 3 | Services overview + service page (5) | /services, /services/[slug] | agent W | done: A (index + spec), owner 2026-12-19 |
| 4 | Pricing page | /pricing | agent C | done: A (the table), fix pass + major round, owner 2026-12-19 |
| 5 | About | /about | lead | done: A (the sentence) + improvement round, owner 2026-12-19 |
| 6 | Contact (form, honest success state) | /contact | agent W | done: A (the brief) + improvement round, owner 2026-12-19. Delivery not wired: sendBrief() seam |
| 7 | 404, Privacy, share card | 404, /privacy, public/og.png | lead | done: 404 B (missing clip, chosen by us at the owner's word), Privacy (two slots to confirm), share card from /lab/share-card |

The lead updates Status here as each page lands, so a wakeup resumes from this table.
