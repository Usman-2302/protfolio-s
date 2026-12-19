# Contact: research, ideas, two directions (lab, 2026-12-19)

Probe sheets: `contact-refs/*-scroll-sheet.jpg` (1440). Our stills: `shots/contact-*.png`.

## What the references do
| Reference | What it does | Take |
|---|---|---|
| basement.studio/contact | Huge title, five borderless underline fields (Name, Company, Email, Budget optional, Message), email big at bottom left, "Submit message" in the type | Few fields, budget marked optional, the address set large. Their placeholders-as-labels: not copied |
| koto.studio/contact | No form: "Work with us, wherever you are" and a list of offices and people with emails | Name a person: every channel here is Samra herself |
| thelinestudio.com/contact | "Let's talk", email and phone in the first screen, a warm paragraph, photos, an FAQ | Channels in the first screen; human copy |
| locomotive.ca/en/contact | A playful interactive (TV-head "click to start") then the details | A contact page may carry a moment; ours is the chat (B) |

Form craft rules applied (web-platform, WCAG, ux-psychology):
- Visible labels, never placeholder-as-label; `autocomplete` (name, organization, url); `inputMode="url"` with no autocapitalise or autocorrect for the link; `enterKeyHint`.
- Validate on blur and on submit, never while typing; errors in plain words that say what to do, tied by `aria-describedby`, announced politely; on submit with errors, a focused summary whose items jump to the fields.
- Few required fields (name, business or link, a line about the need); budget and link optional and marked so.
- Honest expectations: say what happens next; while delivery is unwired, the success state says nothing was sent and offers the two channels that work (WhatsApp with the brief written out, email with it in the body).
- Phone: 16px text in fields (no zoom), fields keep clear of the keyboard (scroll margins; B's composer rides above the keyboard using visualViewport), WhatsApp is the first thing under the title.

## Ideas (8)
1. The brief: one calm sheet, six questions, channels and next steps beside it. **Kept (A).**
2. The chat: the brief as a WhatsApp-shaped conversation, one question at a time, composer at the thumb, answers editable by tapping them. **Kept (B).**
3. WhatsApp-only page (one giant button): fastest, but loses the form the brief asks for; folded into both as "send this on WhatsApp", which writes the brief out.
4. Calendar booking: no booking tool or hours in the repo; cut.
5. Typeform-style full-screen steps: hides context and the other channels; B keeps them beside the chat.
6. Mad-libs sentence form ("I'm __ from __ and I need __"): charming, weak on phones and screen readers; cut.
7. Pricing picker that leads into the form: Pricing is its own page; the budget chips link the two instead.
8. A map or office: she works remotely; cut.

## The two
- **A, the brief:** fastest for someone who knows what they want; every field state designed; the classic form, done carefully.
- **B, the chat:** feels like talking to her (her clients already do, on WhatsApp); one thing at a time on a phone; ends on the brief, ready to send here or there.

Facts used: the process lines (process.ts), the WhatsApp number and email (site.ts), the services (services.ts), the package prices for the budget ranges (mock.ts, flagged), "send your page link" (old FAQ). Slot: the reply time.
