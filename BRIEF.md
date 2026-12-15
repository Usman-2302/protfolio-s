# BRIEF: Samra Arshad portfolio

The record: the owner's words (verbatim, dated), scope, decisions, material needed, verdict log.
Owner = the user (Usman), deciding for Samra Arshad.

## 1. Owner's words, 2026-12-14

> "this si landing page https://samra-arshad.netlify.app/ and created by a very cehap ai so we need to redesign it compltely as it is just a page , we will do maek it a ste, with multiple pages with lates stack of next js, tailwind, lenis, gsap etc all wth latest versions we are gonna se soem libraries for animatin but i will encourage use of css for animation or motions"

> "it was a first attempt and not went well, so we are alloed t use any data, content , but we ned to add his projects in it"

> "remember iy we wll make a brad kit first and then start it (i mena a prfessioanl brand kit , and w ar allowed to sue any color or font (free) and not use his old profile branding or any thing )"

> "lgo is a main part and i want acreative logo, as amrk,not as a word or simpel carftig , i sugest you do reasoning and then craft a logo for it , acording to her portfolio and hsi work"

> "as itis digital marketing and svdeo editing and also reels, itis leaning to art s we ned to be editorial and cnematic also with motion a nimations , trasntions, effect, hovers, micro animation, visualelements etc"

> "o sigets we do have more then calm, bit artistic and modern design keeping same vbe ,and professional motion , prfesisonal never mean we kept egencri or cheap (enforce this si calude md that profeesional never mean geenci or cheap or simple, )"

> "always i suggest use playwrht for refrecneic and looksps, to create ideas and making a secton"

> "so it is not jus for a desktop, i want to efnorce samevibe and site experience in mobile view als"

> "i want professionalsiet and thinsg we can add, must be very orgnized , site must be professioanl but too much age need a drop donw then, we ned to adust in navbar also"

> "use only one sugagent for building or use of laywrihght if needed , not mroe then this, of sugagnts are for general pursoe reseacrhand not sue memeory much we can sue 2 … so main issue is memeory here"

> "i willgive verdicts again when we start thsi , about gaol dm andcalude md , regarding how i want thsi site"

## 2. Decisions (2026-12-14)

| # | Topic | Decision |
|---|---|---|
| D1 | Clients | Every project on the old site is a real client |
| D2 | Results / metrics | None yet. Build a results section with **mock** figures, clearly marked mock in code, replaced later |
| D3 | Testimonials | **Mock** for now, marked mock in code |
| D4 | Face | Faceless. No photo of Samra |
| D5 | Brand | Brand-new professional brand kit first: logo **mark** (not a wordmark, not a simple monogram), colours, free fonts. Nothing from the old navy/Manrope look |
| D6 | Experience | "2 years" for now. Tools shown with their professional logos and what each is used for |
| D7 | Market | Worldwide (Pakistan, Gulf, UK, US, everywhere) |
| D8 | Niche | Broader than real estate / interior / clinics |
| D9 | Positioning | Digital marketer, with Meta ads as a speciality; video editing and reels as the second speciality. Content writing is a third speciality with its own section/page |
| D10 | Pricing | A pricing page plus a pricing section on Home. Packages and what they include are **mock**, kept or removed later |
| D11 | Pages | Claude decides. Professional and very organised; if there are many pages, the navbar gets a dropdown |
| D12 | Contact | Form (submission wired later) + WhatsApp + email. Nothing else for now |
| D13 | Hosting | Vercel, no domain yet |
| D14 | Content source | Local TypeScript files, no CMS |
| D15 | Language | English only. No Arabic/RTL tooling |
| D16 | Look | Completely fresh. Editorial and cinematic. More than calm: artistic, modern, professional motion |
| D17 | Motion | Motion, transitions, effects, hovers, micro-animations and visual elements everywhere they earn it. CSS first; GSAP/Lenis where CSS can't |
| D18 | Video | Desktop: play on hover. Phone: swipe to scroll, tap to play |
| D19 | Phone | Same vibe and experience on phone as desktop, not a reduced version |
| D20 | References | Playwright for references and lookups; Awwwards-level professional portfolios with motion |
| D21 | Tooling | git, npm. One Playwright browser at a time; at most one subagent for build/Playwright, two for light research |
| D22 | Stack | Next.js, Tailwind, Lenis, GSAP, latest versions |

### Direction check, 2026-12-14 (owner's answers)

| Question | Answer (verbatim where typed) |
|---|---|
| Brand name | Studio name + her name (a studio name to be created, "by Samra Arshad") |
| Name style | "Mix, show me all": craft word, coined word, meaningful Urdu/Arabic/Persian word |
| Theme | Light editorial |
| Corners | Moderate (6–12px) |
| Motion level | "i wan rich and cnematic , but rick must look good in thsi portfolio" |
| Temperature | "no cream ro warm color ,it is ai slop , sue sem prfessional bg of body" |
| Cheap | Template look, too much glow, static and dead, over-animated. "icons we can use bu i mean here is we can sue custom of visual graphic type or animated icons, , we can donwlaod icons and the aniate tehn , or create visua libray" |
| Logo idea | Editing craft + frames & screens. "i suggest you deicde or give 2 options ,before we havemo work on that logo draw or branding" |

### Studio name, 2026-12-14
Owner: "i cant deicde, is uggest you decide form me , and let me see when it is done, mustnot sue any famus of cpy right , we must be abel to sue it or if nt the we can use name of clinet"
- **Dropped 2026-12-14 by owner (domain risk).** Was: chosen by Claude: **Zaviya** (Urdu زاویہ, "angle": camera angle, marketing angle, point of view). Fallback: **Cutline**; last resort: her name alone.
- Web check 2026-12-14: no exact "Zaviya" company or trademark found. Near names in the field: Zavyans (Islamabad/US growth agency), Zawia Designuz (design agency), Zaavian Marketing House (PK). Owner to confirm on USPTO TSDR and IPO Pakistan before print or registration. Not a legal clearance.
- Lockup: "Zaviya" + "by Samra Arshad".

### Mocks on purpose (slop-gate 46a set aside by owner, D2/D3/D10)
Results figures, testimonials, pricing packages. Each lives in one data file flagged `mock: true` and is listed here until replaced.

## 3. Material

| Item | Status | Blocks |
|---|---|---|
| Old site content and 41 media files | Have: `_old-site/` (`CONTENT.md` lists them) | — |
| 2 new videos in Downloads | **Missing**: not found in `C:\Users\usman\Downloads` on 2026-12-14. Need the path | Their project entries |
| Results, testimonials, pricing | Mock (D2, D3, D10) | Real versions later |
| Samra's photo | Not used (D4) | — |
| Motion reels 02–04 | Old site said "coming soon"; not carried over unless real | — |

## 4. Open questions
- Path of the 2 new videos.

## 5. Verdict log

| Date | Piece | Owner's words | Done | Commit |
|---|---|---|---|---|
| 2026-12-14 | Brand round 1 (A Frame S vs B Keyframe S) | "a-frame-s.html is better , but need sme mor creativityhere, i want better versin of ths logo , so some reasoning and t then let me se it do it quikcly and then start work on project foundations md files" | A chosen; refining the mark | — |
| 2026-12-14 | Brand name + mark | "i suggest we drop zaviya text fo rnow, we may not be able to get a domain, kep this mark of a-frame-s.html maek this mark better and work in brand kit and also bring mor ecreativity , amke logo makr ore creative" | Zaviya dropped; wordmark is "Samra Arshad". Frame S kept, being made more creative | — |
| 2026-12-15 | Mark (blade vs variants) | "for logo mark 1 and 2 were better /brand-kit.html have construction like it not a dianol line not a line in it , so when foundation done, makeit final and can also improve it or its creativity" | Blade line removed. Two-tone halves with angled slots (variants 1/2); cut kept inside the middle bar so no corner slivers. Construction drawn without the diagonal | — |
| 2026-12-15 | Font | "choose a beter free font , some artistic and not casual or office font ," | Archivo replaced: Melodrama (display, Fontshare) + Switzer (text, Fontshare) + JetBrains Mono. Compared Boska, Melodrama, Panchang, Syne in `research/brand-lab/fonts.html` | — |
| 2026-12-15 | GOAL.md + CLAUDE.md | "approved andmust also enforce it , i want a professional motion, animain, trasntion ,e ffetc , hover micro aniatin etc site , and must haev a good exoericne fro user" | GOAL.md status set to Approved; enforced in every plan | — |
| 2026-12-15 | Work plan | Home first: hero + second section (me); navbar + footer by one subagent, staggered so only one Playwright browser runs at a time | Started | — |
| 2026-12-15 | Hero + Selected work, round 1 (A "The S plays" vs B "The title card") | "ok so i suggest we can kep A hero but it still need aot of improveent , so i sugggest we stay at hero and secnd section for few improvements rounds never ever creata html always do at next app and can add a bard at left bottomwhich can swithc a or b version to see, first of all buttons are good, but i need better hver and buttons styling so need work on it also A dont hvae visual balance need to fix this first i suggest a good first relaod, we do create or draw this logo at site start with mark and also a minimal 4 or 5 work undr it a tag or desription whihc will fade when firt load moev to hero and then that mark went on to land at its palce it hero and we reveael otehr comonet like hero tile and ist let adn right flanks component but concpt of taking aobject from hero to next section is i suggest we can impleme it currently A had ist left and right t logo video us very weka nned alot of imporvemet and visual balance is very imprtant ,current it had a description and riht as button only we can induce more cntent and ver moe better heor vsualelemet to it , fi we can , so work on it and also secnd section i did not liked bot f then so we need a better deisgn after looking aat refrecnees so more polish thssi hero and i will reveiw on A , fromB cncet of object to next section is copied , nt how its doing come ti navba and footer , i need to see that html , icant judege from html, and can givese" | Hero A kept, to be refined over several rounds. First load: the mark is drawn with a 4–5 word line under it; the line fades and the mark lands in its place in the hero, then title and flanks reveal (GOAL exp. 2 changed). Flanks rebuilt for balance, with more content and a stronger hero visual. Buttons: better styling and hover. B's idea kept: a hero object carries into section 2 (not B's execution). Both section 2 designs rejected: new design from references. Labs only inside the Next app, with an A/B switcher at bottom left; no standalone HTML (CLAUDE.md changed). Navbar + footer to be moved into the Next app for judging | — |
| 2026-12-15 | Navbar + footer, round 1 (nav A "Two halves" vs B "Playhead"; footer A "End card" vs B "Frame holds the work") | "navbar ab/navbar/b-playhead.html is good for mobile , make it mor ebetetr and optimize it openingand closing in mobile use whatsapp cuosn not text desktop nvabar bitha re rejcetd these are very simle, so need work on them , so do work on then so work on it a-end-card.html is beter polish it more , i suggest to make site over all more premum and polised, premium is the one missing , not very generci premium slop so polish footer more, also and when done i will se them" | Phone: B's menu kept, to be improved, with smoother open/close; the phone bar shows WhatsApp as its real icon, not text. Desktop: both rejected as too simple, new round. Footer: A kept, polish further. Site-wide: more premium and polished, never generic "premium slop" | — |
