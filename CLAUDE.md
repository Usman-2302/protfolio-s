# Samra Arshad portfolio

A multi-page portfolio for Samra Arshad, a freelance digital marketer (Meta ads), video editor (reels) and content writer, hired by businesses worldwide. It replaces a cheap AI-made one-pager (`_old-site/`) with an editorial, cinematic site where her real work leads and every touch answers.

@GOAL.md
@DESIGN-BAR.md

## The contract
- **Treat `GOAL.md` as a contract.** Read it before every section. Every plan names the experiences and checklist lines it advances. Nothing is called done while a checklist line it touches is unproven. A conflict with it is raised, never decided quietly. Fixes and the owner's direct requests go ahead without it.
- **Professional never means generic, cheap or simple.** (Owner.) Clean and plain is a failure here, not a safe choice.
- **The `magic` skill leads all design and motion work.** Load it first for any section, page, component, hover, transition or animation; follow its sizing (Fix / Addition / Round), its order of work, and its rule of exactly two directions per Round. Other design skills only when magic calls them.
- **References first, in a real browser.** Use Playwright (magic `scripts/probe.cjs`) for references, lookups and checking our own pages. Look beyond Awwwards: the category, studios, galleries, film-title craft.

## It has failed, and must be raised, if
- it could sit on any other freelancer's or agency's site;
- it resembles the old site (navy, Manrope, one long page, stacked cards);
- it uses a stock effect or a template section (three service cards with icons, generic hero);
- a control is dead to hover, focus, press or tap, or a motion layer promised in `GOAL.md` is missing;
- the phone is a shrunk or stripped desktop;
- it hides or slows the way to WhatsApp, the form or email;
- its one job can't be said in a sentence;
- a mock is shown without its `mock: true` flag in data.

## Read order
| When | Read |
|---|---|
| Every session | This file, `GOAL.md`, `DESIGN-BAR.md` (imported), the verdict log in `BRIEF.md` |
| Designing or styling | `DESIGN.md` |
| Planning a page or section | `EXPERIENCE.md` |
| Anything that moves | `MOTION.md` (the only home of motion numbers) |
| Evidence | `research/REFERENCES.md`, `_old-site/CONTENT.md`, `research/brand-lab/` |
When files disagree: the owner's words and verdicts (`BRIEF.md`) → `GOAL.md` → `DESIGN-BAR.md` → `DESIGN.md` → the rest → skills. Raise the conflict.

## Non-negotiables
- English only. No RTL or Arabic tooling.
- Brand: the S-frame mark from `brand/` only, never redrawn; Melodrama (display) + Switzer (text) + JetBrains Mono; cut red as an event; one angle, 29.4°.
- Light editorial ground (#F4F5F7), no cream or warm tones; dark chapters only where work plays.
- Real work only. Results, testimonials and pricing are mock by owner's choice: each in one data file with `mock: true`, listed in `BRIEF.md`.
- Reels: hover-play on desktop; swipe row + tap-play on phone; always a poster.
- Reduced motion, keyboard and 360px width work on every page.

## Stack and where things live
Next.js (App Router, TypeScript) · Tailwind CSS v4 (`@theme` tokens in `app/globals.css`) · Lenis · GSAP + ScrollTrigger · npm · Vercel. Latest stable versions at install. Motion: CSS first; GSAP only where CSS can't (`MOTION.md`).
- Site components (moved out of the lab, 2026-12-19): `components/nav`, `components/footer`, `components/hero`, `components/home/<section>`, `components/pages/<page>`. Every page is at its real route in `app/`; `/lab/*` redirects. `components/lab` and `app/lab` hold only sketches (and `/lab/share-card`, the source of `public/og.png`).
- Content: local TypeScript files in `content/` (projects, services, pricing, testimonials, results). No CMS.
- Media: `public/media/` (from `_old-site/media/`, optimised). Brand files: `brand/` → `public/brand/`.
- Lab sketches: **inside the Next app only** (owner, 2026-12-15: "never ever creata html always do at next app"): routes under `app/lab/`, components under `components/lab/`, with the A/B switcher at bottom left. No standalone HTML labs. `research/brand-lab/` is the brand round's archive. **The lab is a sketchbook: picks are rewritten by hand into the real pages, never generated from lab files.**

## Working rules
- **Low-memory machine (~4.8 GB).** One Playwright browser at a time (two only after `free -h` shows room). At most one subagent for building or Playwright; up to two only for light research.
- Ask when unclear: the owner prefers questions to guesses.
- A verdict goes into `BRIEF.md` the day it is given, verbatim, and the owning file changes in the same edit.
- Commit only when asked. Branch first if on `main`.

## Done means
Stills at 1440 and 390 looked at beside the benchmarks; every control's states filmed; reduced motion, keyboard and 360px checked; no console errors; `slop-gate` run on changed files; the GOAL checklist lines touched are proven; what was not checked is said.

## The goal block (paste, filled in, into every brief to an agent)
```
Read GOAL.md first: it is the contract.
Advances: experiences #_, motion layers _, checklist lines _.
Motion this piece owes: _ (values from MOTION.md only).
Benchmark to beat: _ , on _ .
Hold to DESIGN-BAR.md; real material only; report what was not checked.
```
