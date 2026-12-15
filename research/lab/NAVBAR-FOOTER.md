# Navbar + footer: Round 1 (2026-12-15)

Two magic Rounds, built as lab sketches. Board: `research/lab/navbar-footer-board.html`. Nothing written into `app/` or `components/`.

Lab files:
- `research/lab/navbar/a-two-halves.html`, `research/lab/navbar/b-playhead.html`
- `research/lab/footer/a-end-card.html`, `research/lab/footer/b-frame-reel.html`
- Shared: `research/lab/lab-base.css` (tokens mirrored from `app/globals.css`, fonts from `app/fonts/`), `research/lab/lab.js` (dropdown, menu dialog, hide on scroll, copy email, tap states)
- Stills and films: `research/lab/shots/`. Reference evidence: `research/refs/navfoot/`

## 1. Read-back

- **Navbar.** Its job: say who this is (mark + "Samra Arshad"), reach the five services in one move, keep "Start a project" in reach, and get out of the way while reading (hide on scroll down, back on scroll up). On the phone: the mark, WhatsApp one tap away, and a menu that has the same feel as the desktop, not a stripped list. The mark has `id="nav-mark"` so the lead's intro can land there.
- **Footer.** Its job: end every page with a way to talk (WhatsApp, form, email you can copy honestly, LinkedIn), the services and pages, and the mark as the closing object.
- **How the owner's vague words were read.** "Professional motion, hover, micro animation" means every control has a hover, a focus, a press and a tap state, all with values from MOTION.md. "Never generic, cheap or simple" means each piece has one thing only this brand has: the mark's two halves, the 29.36deg cut, her real work. "Phone has the same vibe" means the phone menu gets its own signature move, not a list on a sheet.
- **Locked:** the mark geometry (copied from `brand/mark.svg`, never redrawn), the one angle (tan 29.36deg = 9/16 = 0.5625), paper ground, cut red as the event, Melodrama 700 for the wordmark, the nav items and the order of the services (`content/site.ts`, `content/services.ts`).
- **Site needs kept in both directions** (EXPERIENCE.md): navbar mark + name, Work, Services dropdown (5), Pricing, About, "Start a project"; phone mark + WhatsApp + menu. Footer closing call to action, WhatsApp, email copy, LinkedIn, services, pages, (c).

## 2. Research (evidence tags: seen = read off a sheet, probe = measured, guess = not checked)

| Source | What it does | Tag | What we take |
|---|---|---|---|
| locomotive.ca, phone menu | Instant cut to a full-colour panel (no declared animation; colour fully there at 117ms). Big serif page list, small foot row (language, glyphs) | probe (film), seen | A full-screen surface with big display words; the foot row as the place for small actions. We add a real move instead of a cut |
| locomotive.ca, desktop | One slim line: wordmark left, links as one comma list, "Let's talk" right. Footer: light, small 4-column lists (Menu, Social, External), then a huge address set with drawn glyphs inside the text | seen (scroll sheet) | The calm one-line bar; the footer's credits-like columns. Lenis + GSAP + Barba in bundle (probe) |
| wearecollins.com, phone menu | Dark panel opens by `clip-path` inset from the button's corner in 300ms `cubic-bezier(.5,.3,0,1)`; the grid scales .9 to 1 over 800ms; burger bars rotate to a cross in 450ms. Serif list, one pill CTA, story cards with pictures in the menu | probe | Pictures of real work inside the menu (B's clip row); a CTA that sits in the menu |
| wearecollins.com, desktop | Light editorial pages; footer is a dark chapter that repeats the menu's big serif list centred, a CTA pill, small links | seen | A dark footer can be a chapter. Theirs repeats the menu; ours carries a reel |
| basicagency.com, desktop | Dark footer: one statement line + email link, small columns (with dotted tracked-caps labels: slop we avoid) | seen | Email as a large, plain line |
| koto.studio | Phone menu probe timed out (45s goto). From the brand round: full-bleed project chapters | seen (earlier sheet) | none new |
| cuberto.com | Phone menu button not found by the probe | none | none |
| studiofreight.com | Rendered only 900px (gated) | none | none |
| pentagram, goldenwolf, awwwards Film and TV (brand round, `research/REFERENCES.md`) | Cool white + dark work frames is the norm for film and editor sites | seen | The ink chapter only where work plays |
| magic `qaider/sections/navbar.md` | Shared indicator that rests on the current page and survives waiting; hide when moving down more than 4px; focus inside always shows the bar | sheet (shipped, approved) | B's playhead returns to the current page only after a 300ms pause; both: 4px threshold, focus shows the bar |
| magic `phone-menu.md` | Close control where the open one was; mark the current page with one brand shape that moves to the pressed word; keyboard rules; "nothing covers the page" idea | sheet (picked, not signed off) | Both: Close in the menu button's spot. B: the vertical playhead goes to the pressed row |
| magic `footer-logo.md`, `closing-card.md` | The signature gets its own stage; the entrance starts when seen, once per load; never show parts waiting | sheets (shipped, approved) | Both footers: the mark's halves are hidden until they arrive, arrive once at 15% in view |

Patterns (from the six rendered sites plus the sheets): 5 of 6 phone menus are full-screen dark or colour panels with big display words; 2 of 6 (Collins, the Qaider sheet) put a real move into the open; 0 of 6 tie the menu's move to the brand's mark. 3 of 4 rendered footers are a dark chapter; none puts real work inside the closing object. **Open ground:** a menu whose move is the mark's own construction, and a footer whose closing object holds her work.

Not probed (asked for, not done): Awwwards Elements menu/navigation/footer pages, more freelancer sites in the category. Two batches waited on the shared browser lock while the lead used it, and koto and cuberto failed; I stopped at the evidence above.

## 3. Candidates (written before reading the sheets' recipes)

Navbar (wow / obvious, out of 5):
1. Two halves menu: the phone panel arrives as the mark's two halves slipping along the cut, then locks. 5 / 1
2. Preview frame dropdown: a 9:16 frame beside the service list shows her real work for the hovered service, wiped in on the frame's own diagonal. 4 / 2
3. Playhead: a red playhead on the bar's bottom edge marks the current page and glides to what you point at (Qaider's shared pill, rebuilt as an edit tool). 3 / 3
4. Clip strip dropdown: Services as five 9:16 clips that split on the cut (DESIGN.md card hover). 4 / 2
5. Thumb sheet: the phone menu rises from below with the words at the bottom, near the thumb. 3 / 3
6. Mark slip as the logo's hover: halves slip 2.2 to 5.5 units (MOTION.md). 3 / 2 (taken into both)
7. Hide on scroll as a cut: the bar leaves along the diagonal instead of up. 2 / 2 (cut: a moving diagonal at every scroll is too much)
8. Menu glyph as two slipped bars (the halves as lines). 3 / 2 (A)
9. Menu glyph as a track with a playhead that runs on hover. 3 / 2 (B)
10. Page progress playhead tied to scroll on the bar's edge. 3 / 3 (cut: MOTION.md keeps scroll-driven for sequences only)

Footer:
1. End card: the closing line, the two ways to talk, credits, the mark set large as the closing object, also "back to top". 3 / 3
2. The frame holds the work: the mark as a window playing a real reel in its upper half. 5 / 1
3. Giant wordmark across the width. 2 / 5 (cut: the most-used footer of the category)
4. The mark's halves arrive on the cut once when the footer is seen. 4 / 2 (taken into both)
5. Copy email with an honest state: "Copied" only after the clipboard agrees; on failure the address is selected and the message says to press Ctrl+C. 3 / 2 (both)
6. A diagonal split footer, ink above the cut, paper below. 3 / 2 (cut: a cut across a whole surface fights the page transition, which owns that move)
7. End credits that roll (services, pages) like a film's end. 3 / 2 (cut: rolling text is motion in the way of reading)
8. A dark footer that repeats the menu as big serif words (Collins). 2 / 4 (cut: borrowed)

## 4. The two directions

**Navbar A, Two halves.** The mark's construction is the system: the dropdown's preview frame wipes in on its own 9:16 diagonal, and the phone menu is two ink halves that slip along the cut and lock. Taken: full-screen display-word menu (Locomotive), close in the button's spot and keyboard rules (phone-menu sheet). Changed: the open is the mark's own slip, not a cut or a corner reveal; the preview uses her real posters.

**Navbar B, Playhead.** The bar is an edit timeline: the bottom edge is the track, a red playhead rests on the current page and glides to what you point at; Services is a strip of five clips that split on the cut; the phone menu is a thumb-first sheet with the clips as a swipe row and the playhead down its left edge. Taken: the shared indicator that survives waiting (navbar sheet), the marker that goes to the pressed word (phone-menu sheet), pictures in the menu (Collins). Changed: the indicator is a playhead, the pictures are her clips, the sheet rises from the thumb.

**Footer A, End card.** Light editorial, like a film's last card; the mark set large as the closing object, arriving on the cut once, slipping on hover, and taking you back to the top. Taken: Locomotive's calm light credits columns, Basic's email as one plain large line, the sheets' "own stage, once, never show parts waiting". Changed: the mark replaces a giant wordmark, and it is a working control.

**Footer B, The frame holds the work.** An ink chapter; the mark, large, is a window: its upper half plays one of her real reels (Time For Quran, "Classes for Families Abroad"), the lower half stays cut red. Taken: Collins' dark footer chapter; DESIGN.md "the frame can hold video". Changed: the closing object is her work inside her mark, with a pause control, and it opens the case.

Both directions of each piece share one control family (primary button with the red fill on the cut, underline from the cut, press .97, copy button), so the fork is in the idea, not in the buttons.

## 5. Motion

All values from MOTION.md (curves out / cut / surface; durations from its table).

### Navbar A
| Layer | What |
|---|---|
| Ambient | none |
| Interaction | Links: underline arrives from the left on the cut curve, 220ms; current page holds it in cut red. Logo: halves slip 2.2 to 5.5 units, 380ms cut. "Start a project": red fill (parallelogram, leading edge at 29.36deg) 220ms cut, arrow nudge 4px. Press .97 / 150ms everywhere. Menu glyph bars slip 2px to 4px |
| Major move | Phone menu: two halves glide along the 29.36deg seam and lock, 520ms surface; close 380ms |
| Entrance | Dropdown rows rise 8px, 40ms apart, 300ms out; menu words rise from 105% in a clip, 40ms apart, 560ms out |
| Scroll-driven | none (hide on scroll is a state, 300ms in / 420ms out) |

| Move | From, to | Time, curve | Trigger |
|---|---|---|---|
| Dropdown open | opacity 0, -6px to rest | 380ms out (close 200ms) | hover after 90ms intent, click, Enter, Space, ArrowDown |
| Preview swap | new poster wipes in, edge on the frame's diagonal | 380ms cut | row hover or focus |
| Menu open | halves from (56.25dvh, -100dvh) and (-56.25dvh, 100dvh) to 0 | 520ms surface | tap Menu |
| Menu words | translateY 105% to 0, 240 to 360ms delays | 560ms out | menu open |
| Menu close | halves back out along the seam, words drop | 380ms surface, words 160ms in | Close, Escape, a link |
| Services in menu | rows grow 0fr to 1fr, plus becomes minus | 330ms out | tap |
| Bar hide / return | translateY -100% / 0 | 300ms in / 420ms out | scroll down > 4px past 120px / up |

### Navbar B
| Layer | What |
|---|---|
| Ambient | none |
| Interaction | Playhead glides to the pointed or focused link, 250ms out; returns to the current page 300ms after the pointer leaves the group. Clips split 6px on their diagonal, 220ms cut. Menu glyph: the head runs along the track, 220ms cut. Others as A |
| Major move | Phone sheet rises 520ms surface (close 380ms) |
| Entrance | Clips rise 16px, 40ms apart; menu words rise 24px from the bottom up, 40ms apart; clip row after them |
| Scroll-driven | none |

| Move | From, to | Time, curve | Trigger |
|---|---|---|---|
| Strip open | clip-path inset from the top | 380ms out (close 220ms in) | as A |
| Clip split | halves 3px apart along the cut | 220ms cut | hover, focus, touch press |
| Playhead | translateX + scaleX to the target link | 250ms out | hover, focus, press |
| Sheet | translateY 100% to 0 | 520ms surface / 380ms | tap Menu |
| Vertical playhead | to the pressed row | 250ms out | press, focus |

### Footer A and B
| Layer | A | B |
|---|---|---|
| Ambient | none | the reel in the mark: muted loop, plays only when 25% in view and the tab is visible; pause control |
| Interaction | links underline from the cut; buttons as navbar; copy: label rolls 330ms, tick draws 330ms; mark slips 5.5 units, 380ms cut | same; window slips 3% along the cut |
| Major move | none (the footer is calm; the mark's arrival is its moment) | none |
| Entrance | mark halves arrive along the cut, 900ms cut, once at 15% in view; hidden until then | same, on the window |
| Scroll-driven | none | none |

Reduced motion (all four): nothing travels. Menus fade 200ms, words and halves sit in place, the footer marks show finished, the reel does not autoplay (poster + play control), scroll to top is instant.

## 6. Self-check (design-bar section 7 and GOAL lines)

| Check | A nav | B nav | A foot | B foot | Evidence |
|---|---|---|---|---|---|
| One thing only this brand has | the halves menu, the diagonal wipe | the playhead, split clips | the mark as the end object | her reel inside her mark | stills |
| Real material only | her posters | her posters | her contact data | her reel | `_old-site/media` |
| Every control: hover, focus, press, tap | yes | yes | yes | yes | CSS read + stills (hover, keyboard, copied); tap = `.is-tapped` on touch press |
| Keyboard alone, incl. dropdown and menu | Tab order brand, Work, Services; ArrowDown opens and focuses first item; arrows move; Escape closes and returns focus; Enter toggles; menu: Tab stays inside, Escape closes, focus back on Menu | same (ArrowDown lands on "All services" first) | Tab reaches every link and Copy | same + pause | probe script log |
| Hides on scroll down, returns on up | yes | yes | n/a | n/a | script |
| Copy email honest | "Copied" only after `clipboard.writeText` resolves; on file:// it fails and says so, with the address selected | same | same | same | script (http and file) |
| No horizontal scroll 320 to 1920 | 0 at 320, 360, 390, 768, 1024, 1440, 1920, menu open too | 0 | 0 | 0 | script |
| Console errors | none | none | none | none | script |
| Reduced motion | still at 150ms after open shows the menu in place | same | CSS read | CSS read + JS | still `nav-*-390-menu-rm-150ms.png` |
| 64-72px, one line | 68 desktop / 64 phone | same | | | stills |
| Touch targets >= 44px | yes | yes | yes | yes | CSS |
| Only slant is 29.36deg; no line through the mark | yes (seam is hidden once the halves lock) | yes | yes | yes | stills, film |

Fixed during the check: A's dropdown list inherited the bar's flex row (layout bug); B's frames were inline and did not size; B's playhead head smeared when scaled (removed); a faint seam stayed between A's locked halves (now one ink layer after 520ms); ellipsised promises in A (shortened); footer B's first reel was too dark to read the S (swapped for a brighter real reel); under reduced motion the menus' top row and buttons still waited for their delays (now shown at once, checked: opacity 1 at 150ms).

## 7. slop-gate

`slop-gate: 9 fixed (34 overflow-x on html, 50 x5 bare 1fr image tracks, 62 x2 footer marks hidden without JS, 63 decorative status dot on WhatsApp), 0 set aside, 0 older not touched, advice: 48 / 7a (colour literals, mainly paper and ink at set opacities on the dark surfaces), 24b (off-4px steps of 6, 10, 14), 64 (mono captions), 26b, F23.` copy-lint: 0 FAIL, 0 WARN on all four. Five gate-62 hits remain and are a checker gap: they are items inside the dropdown and the menu dialog, layers that only exist when script opens them.

## 8. Not checked

- Real phone, real Safari, Firefox, a screen reader. Only headless Chromium.
- The open and close films were checked frame by frame only for the phone menus; the dropdown opening, the footer entrances and every hover were checked as stills, not films.
- Tap states were not filmed on a touch device (the test emulates touch for taps only).
- A 360px still was not looked at (overflow was measured at 320 and 360: none).
- Side-by-side stills with Collins, Locomotive and the old site at the same widths: not made.
- Frame rate of menu A's two full-screen layers on a slow phone; the reel's cost in footer B.
- JetBrains Mono is not in `app/fonts/`, so the lab falls back to the system mono.
- How the bar sits over the lead's hero, and whether the intro's mark lands cleanly on `#nav-mark` at 34px tall (desktop) and 32px (phone).
- Fresh-eye reviewer agent (DESIGN-BAR ritual step 5): not run, because this brief forbids subagents.

## 9. Recommendation

- **Navbar: A, Two halves.** Deciding reason: its phone menu is the mark's own move, so the intro, the menu and the page transition become one family nobody else has. B's playhead is a well-made indicator another site could own. Merge option: B's clip strip as A's Services list on the phone.
- **Footer: B, The frame holds the work.** Deciding reason: it is the only one where her real work is in the closing object ("the work is the picture"), and it shows the brand's idea that the frame holds video. Cost: it is one of a page's two allowed dark chapters, plus one more video. On a page that already has two ink chapters, use A.

## 10. Proposals for the foundation files (not edited)

- MOTION.md: add "dropdown open 380ms out, close 200ms; hover intent 90ms in, 240ms out" and "bar hide 300ms in, return 420ms out" (used here, not listed today).
- DESIGN-BAR.md: say whether the footer counts toward the "at most two ink chapters per page".
- DESIGN.md: add the JetBrains Mono file to `app/fonts/`, or note that it comes from next/font.
- Since `tan(29.36deg) = 9/16`, a cut edge leans 0.5625px per 1px of height. Worth one line in DESIGN.md: every cut can be computed exactly instead of eyeballed.
