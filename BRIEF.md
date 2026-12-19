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

| Mock | File |
|---|---|
| Home results figures, testimonials, pricing packages | `content/mock.ts` |
| Time For Quran case results | `content/projects.ts` |
| Case results for Property reels, Product and food ads, The Dopamine Trap, Product design, Service design | `content/cases.ts` (`mock: true` each, 2026-12-19) |
| Service page starting prices (matched from the mock packages) | `components/lab/pages/services/shared/data.ts` (`data-mock`) |
| Pricing page comparison values and six add-ons with prices | `content/pricing.ts` (`mock: true` each, 2026-12-19) |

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
| 2026-12-19 | Pace + Home plan (after hero round 2, nav dock, lab deploy) | "ok so we went little too deep in find unique design , so i suggest we keep hero an secnd sectin as itis both versions for next pages or sections , we have to be little fast , i suggest we use our recepies and use case here o build quickly , bt we are also gonna have to refrence from best ortfooio of this filds to get inspiration use a paralle agent , or max 2 at a time, they start reseach and building next section of this homepage, 2 version each and then start next pages , but stop when home is complete ,, i would like tos ee few thingsi wan to point is that still design token are not good we need best , and 2.button which have arrow are very bad 3. onward secton can be made with maick skill with usual styles, not very odd so nw i want a quick planning and fast build of homepage , must not degarde quality" | Hero + Selected work kept as they are, both versions, for Samra's verdict. Remaining Home sections built fast from the proven recipes (magic qaider sheets) plus references from the best portfolios in the field; two versions each; up to two agents in parallel. Stop when Home is complete and show. Tokens reworked to a full set. The arrow-tab button redesigned. Sections from here use usual, well-made forms, not odd ones | — |
| 2026-12-19 | Hero, footer, copy button, client colours | "also remove B hero as A is approved same for footer A si approved remove B and jus need a minimal fix of email copy button need icon not text oen more question shoudl we use this colors Jet Black - #0A0A0A Deep Navy Blue - #05376A Pure White - #FEFEFE. ??? would that be good, if yes then apply as this is suggested by clinet an if not good we can skip it , th i is professional decesion so take it" | Hero A (Program monitor) and footer A (End card) approved; both B versions removed from the lab and the code. Footer email copy is now an icon button (copy glyph, tick when copied). Colours, decided: Jet Black #0A0A0A adopted as ink (replaces #0E0F12, same role). Deep Navy #05376A not used: navy was the old site's colour (CLAUDE.md fail list) and a second accent would compete with cut red. Pure White #FEFEFE not used as the ground: the light editorial paper #F4F5F7 is what lets white cards and media read as surfaces; white stays the card colour | — |
| 2026-12-19 | Testimonials (A vs B), lab board, deploy | "ok testimonial A is better, but it need alot more work when done then approved is A soem emove it from board and commit it for things i approved muts not go to clinet in deploymnet , not push yet , we push once so it get deploy as we push" | Testimonials A picked, B dropped; A gets a full refinement pass. Once refined, A is fixed in the page and taken off the switcher; approved pieces never appear as choices on the client's board. Commit locally; no push until one single push for the deploy | — |
| 2026-12-19 | Tools (A vs B) | "for tools B is beter, need drop A and then we need alot of work here as it dont have good hover or if not cickable still this crd are not good, need more premium and better design cards and thsi secton can be way better" | Tools B picked, A dropped. B gets a full rework: more premium cards, real hover (and a tap version) even where a card is not a link, a much stronger section overall. Then fixed in the page and off the switcher | — |
| 2026-12-19 | Pricing preview (A vs B) | "Pricing A is better dropB and A need alot of work yet , stillneed improvemet amke it beter and teh commit it" | Pricing A picked, B dropped. A gets a full refinement pass, then fixed in the page, off the switcher, committed (not pushed) | — |
| 2026-12-19 | Navbar (A "Contact sheet" vs B "Index") | "navbar B is better in desktop and mobile , but for mobile we cna brng godo things fromA , also same for desktop and remoit also from baord" | Navbar B picked for desktop and phone; A's strong parts merged into B; navbar taken off the switcher and A removed | — |
| 2026-12-19 | Hero + Selected work polish | "i suggest as we did improvement in thse sections and approved them i need sme fixes in hero and especially second sections of framing type section it can be better, keep its current logic of scrolldriven , but kae it ui better also also hero hae soem thinsg very generic , i mean styling and design canbe bbetter , bring moe preimum and few key improvement ,keesame logic and hero concept" | Same concept and scroll logic. Hero: service rows carry real posters and fill white on the cut; the slate becomes a "now playing" card; the strip reads as a timeline. Selected work becomes the page's dark chapter as the S docks: a dark editor panel with a toolbar, single-poster clips, hooks set as type | — |
| 2026-12-19 | Process (A vs B), phone | "Process A is better but need better visual and disgram animation with scroll like reduce size of numbering but increase this icon or visual but replace visual or diagrams with beter icon or animated disgrams or visual arrt for all section make sue we have same experiance for mobile , mobile is most imprtanta s most of customer will be using mobile, so make sure no mistake ad best experiance" | Process A picked, B dropped. Numbers smaller; each step's visual much larger and replaced by better animated diagrams driven by the scroll. Every section gets the same experience on the phone; the phone is the most important screen (most customers), checked with no mistakes | — |
| 2026-12-19 | Motion, dark chapter, hero video weight, process | "i need bit more motion and animations , like process diagrams can have animation for both mobile and dsktop secons sectiona s dark is not ood fix it aslo hero become very loaded with videos, and it can effect perfromacen, so fx this things also as we hae video in other sections also, so we can show just very little clips here , so find some solition also process diagrams need betterment , look like it being cropped from left side" | Selected work returns to the light ground (dark chapter rejected). Hero video weight cut: short silent preview clips in the hero and timeline; full reels with sound only where they play properly; one video at a time, posters first, nothing loads off screen. Process diagrams animate on phone and desktop; the left-side cropping fixed | — |
| 2026-12-19 | Services (A vs B) | "Service A is better , need more improvement and bettermet and then commit it aso , remove from baord also" | Services A picked, B dropped; A gets a refinement pass, then committed (not pushed); off the switcher | — |
| 2026-12-19 | Results (A vs B) | "results A is better , without imaeg r video , it also need big improvemet ,consider it is 60 percent done, bring more betterment and tehn commit it also" | Results A picked (numbers and drawn diagrams, no image or video), B dropped; a big improvement pass, then committed (not pushed). The lab board is now empty: every Home piece has a verdict | — |
| 2026-12-19 | Next pages, overnight run, push | "as homepage si almost done, i suggest strat planning next pages, f plan is already done use agenst to satrt working on them, make sure thsi time again 2 version , but this time ,i must not say to improve them, but i want best later we cna do mre update if needed ... i want thsi be cintinuous 2 agenst and you on work until all pages are done, when i wake up morning i will choose one of them of version WHEN ALL home is done commt and push it so it canbe deployed auto" | Home is committed and pushed (auto-deploy) once its last refinements land. Pages are built from `research/lab/pages/PLAN.md`: two finished directions each, two agents continuously, the lab switcher per page (`components/lab/page-lab.tsx`). A wakeup is set for after the limit reset | — |
| 2026-12-19 | Pages bar, second wakeup | "saem for next limit reset at 10:40 morning , wake again and resume your work ... home page is beter now, but fr next pages iw ant then evern beter then homeoeg, we might have a round 2 of improvement a homepage, but nextpages must be perfect" | A second wakeup at 10:42. Pages are held above Home: research first, two shippable directions, the lead sends gaps back before a page is shown (`research/lab/pages/PLAN.md`). Home may get a round 2 later | — |
| 2026-12-19 | Work page (A vs B) | "Work A is better , implement it , do more improvement or polishing if e can , then commit it" | Work A (Case strips) is the Work page; B deleted; /work leads to it. Polish: header strip one frame per case (no repeat), rows with few pieces end on an "Open the case" tile, even strip rhythm, contrast | — |
| 2026-12-19 | Case page (A vs B) | "lab/case/time-for-quran A is better, do few improvement and imlement it , use parallel aent to do this" | Case A (Chapters) is the case page; B deleted; /work/[slug] leads to it. Improvements: a real next-case chapter, one closing call to action (no repeat of the footer), scope items linked to services and their pieces, a balanced hero | — |
| 2026-12-19 | Services (A vs B), media hover | "Services A is better but on hover video diagnl line is not good ,find any other hover effect , and least use hislike diagnol , it is not a good sign to use ," | Services A is the services pages; B deleted. Rule, site-wide: no diagonal line or split over video or media on hover; the diagonal is used least. New media hover: lift 4px + raise shadow, preview plays, red playhead along the foot. GOAL.md hover row, DESIGN.md work card and MOTION.md card hover changed in the same edit | — |
| 2026-12-19 | Pricing page (A vs B) | "Pricing veruion A is betterm but it have alot of issue, i want all eb fixed first and then a improvement round here , like hero and pricng tables need improvements and ater sections also, so log thsi and a bit major upate or improvement round and later commit it" | Pricing A (the table) is the pricing page; B deleted. Two passes: first every issue fixed, then a major improvement round on the hero, the package heads and table, and the later sections; committed after | — |
| 2026-12-19 | About page (A vs B) | "about A is better ,use it and improve it more and hen commit it" | About A (the sentence) is the about page; B deleted; /about leads to it. An improvement round, then committed | — |
| 2026-12-19 | Contact page (A vs B) | "contact A is better , improve it more and hen commit it ," | Contact A (the brief) is the contact page; B deleted; /contact leads to it. An improvement round, then committed | — |
| 2026-12-19 | Remaining picks, SEO, real URLs | "choose other pages yourself  ,privacy and others then do seo work remove lab from url then commit and push ," | 404: B "Missing clip" chosen (real reels, the editor's timeline; A split the mark on its diagonal), hatch made straight. Privacy: its one version. Every page now lives at its real address; /lab/* redirects (308). SEO: per-page title, description and canonical, Open Graph and Twitter card with a designed share card (public/og.png, source /lab/share-card), sitemap.xml, robots.txt, Person + ProfessionalService structured data on Home. Site URL set to protfolio-s.vercel.app until a domain exists | — |
| 2026-12-19 | Phone menu | "mobile menu have some isue ican sue it once and later inner pages don repons to menu button in navbar also it reveal tranistion is very snappy ,ease and asmooth it" / "it work once after reload" / "in fact not only menu b also footer also or maybe allbutton" | Bug: leaving a page from the menu cancelled its close, so the modal stayed open behind the next page and made every control inert; it now closes when the page is left. Reveal: 640ms open on the iOS sheet curve (was 520 on surface), 440 close, contents rise 40ms apart after 200. MOTION.md and globals.css changed in the same edit | — |
