# Phase 1 — The visitor's path, on a phone, with no third party

## Goal
A first-time visitor on a phone learns who Buck is, sees three things to try, and finds out what happens next, on a page that loads everything from its own folder (brief: "who is this / what happens next" path, tap targets, no-JavaScript notice, fonts served from the site).

## Files
| Path | New/modified | Owner | Why |
|---|---|---|---|
| `DESIGN.md` | new | session | Records the existing look from `buck/web/assets/buck.css` (tokens, type, the workbench motif) so the new parts are built to it; adds no new token unless a new part needs one |
| `buck/web/index.html` | modified | session | A skip link; a `<noscript>` notice at the top replacing the one at the bottom; a static `#meet` band after the hero; a `#next` band before the footer; a "What's next" nav link; `id="main"` and `tabindex="-1"` on `<main>`. Pattern: the `#work` band. The copy is pinned below |
| `buck/web/assets/site.css` | modified | session | Styles for `#meet`, `#next`, the skip link and the notice; nav links at least 44px tall. No new animation or transition |
| `buck/web/assets/buck.css` | modified | session | Two `@font-face` rules replace the Google Fonts `@import` (retires that stopgap). Shared with the studio pages |
| `buck/web/assets/fonts/archivo-latin.woff2`, `archivo-latin-italic.woff2`, `OFL.txt` | new | session | The two files the page loads today, and their licence. Sources below |
| `buck/web/assets/site.js` | modified | session | Fills `#next` from `BUCK.skills.next`, `BUCK.skills.rungs`, `BUCK.site.video_url` / `video_label` and `BUCK.built`. Pattern: the "working with Buck" block. Text goes in as text, never through the `html` option |
| `buck/systems/meters.py` | modified | session | `next_rung()`: the lowest rung that does not work yet, or `None` |
| `buck/systems/sitegen.py` | modified | session | `public_data()` adds `skills.next` (a rung number or `null`) |
| `buck/kb/buck.json` | modified | session | The `publishing` and `public-site` entries state the font and the page's sections as they now are |
| `buck/guide.json` | modified | session | The publishing step's "stuck" answer says the fonts come from Google Fonts; state where they come from now |
| `RUNBOOK.md` | modified | session | The "One outside request" line says the page loads its font from Google Fonts; state that the page makes no outside request |
| `.claude/project-context.md` | modified | session | The "Third-party requests from the public page" row states the same thing |
| `buck/systems/tests/test_buck.py` | modified (test) | session | One test for `next_rung()` and `skills.next` |

Eleven production rows are one phase because eight of them are one visitor outcome on one page and three are the one-line statements of the font's source that the change makes untrue.

## The fonts
- Sources: `https://fonts.gstatic.com/s/archivo/v25/k3kQo8UDI-1M0wlSfdnoLg.woff2` (upright) and `https://fonts.gstatic.com/s/archivo/v25/k3kSo8UDI-1M0wlSfdzYLGHE.woff2` (italic). These are the two addresses in the page's own resource list today, and the Latin `@font-face` blocks of the stylesheet the `@import` fetches. `OFL.txt` is `ofl/archivo/OFL.txt` from the `google/fonts` repository.
- Each `@font-face`: `font-family: "Archivo"`, `font-weight: 100 900`, `font-stretch: 62% 125%`, `font-display: swap`, `src: url("fonts/<file>") format("woff2")`, with `font-style: normal` or `italic`. The path is relative to `buck.css`, so it resolves for the studio pages too.

## The copy (pinned; every sentence has its source)

> The character sentences below are what this phase shipped. Agreed with Fred in chat on 2026-11-27; pending his written sign-off: Buck is a family quack, not a businessman. The live page follows the North Star.
`#meet`, static HTML:
- Heading: "Meet Buck"
- "Buck is a small robot duck with a big plan: to open his own studio." (`buck/character.md`, *Who he is*: "a small robot duck with an oversized ambition: to open his own studio")
- "He thinks being professional means having a reception bell and a very large sign." (same paragraph, verbatim)
- "He speaks only Quackish, a small language made of sounds a robot duck can make." (`character.md`: "Quackish only. He never speaks a human language"; `buck/KNOWLEDGE.md`, entry `quackish`: "made only of sounds the robot can already produce")
- "He says yes before he understands the job. He is learning to ask a better question first." (`character.md`, *Flaw* and *Growth*)
- Sub-heading: "Three things to try", then three links: "Ring the bell" with "Hear one of the phrases he knows." (to `#ask`); "Read a quack" with "Learn the three things you can hear in each one." (to `#read`); "Guess the quack" with "Listen first, then pick what he said." (to `#guess`). Each describes what that part of the page already does.

The notice, inside `<noscript>`: "This page needs JavaScript. A script plays Buck's quacks and draws his conversations, so without it most of the page is empty."

`#next`, filled by `site.js`:
- Heading "What happens next"; lead "Buck learns one new thing at a time. This is where he is today."
- The rung card: label "Next on the ladder" when the rung's state is `idea`, "He is trying this now" when it is `trying`; then the rung's `gain` and "It counts when: " followed by its `test`. When `skills.next` is `null`: "Every rung on the ladder works." and no card.
- The follow line: with `video_url` set, "Watch " followed by a link whose text is `video_label` (or "his latest clip" when the label is empty). Otherwise "There is nowhere to follow him yet." A `contact_email` does not change this line; it belongs to "Working with Buck".
- "This page's data was written on " followed by the date part of `BUCK.built`.

The new copy must not say or imply any of these, none of which is true today: that visitors can send Buck a question or a job; that the page or the show updates on a schedule; that there is a robot a visitor can see, meet or talk to; that a skill works, a job was done or money was earned.

## Acceptance criteria
Browser checks run through the Playwright tool against `python -m http.server 8791 --directory buck/web`, at 390x844 unless a row says otherwise. "Variant" means a throwaway copy of `buck/web/` whose `assets/data.js` was built from a temporary `BUCK_HOME` with the named change; the real data files are not edited. "Archivo is loaded" means `document.fonts.check(...)` is true and a face in `document.fonts` whose family is Archivo has `status === "loaded"`; `check()` alone is also true when no face matches the family at all. A text width is measured with a `Range` over the element's contents (`range.selectNodeContents(el)`, then `range.getBoundingClientRect().width`) after `document.fonts.ready`; an element's own box is the column width whatever the font and proves nothing.

| AC | Criterion | Proof | Expected |
|---|---|---|---|
| AC-1 | `meters.next_rung()` is the lowest-numbered rung whose state is not `works`, whatever the list order, and `None` when every rung works; `public_data()["skills"]["next"]` carries it | `python -m unittest discover -s buck/systems/tests -k next_rung` (new test `Meters.test_next_rung_is_the_lowest_that_does_not_work`) | OK. Fails if it returns the first `idea` rung by position, or a rung number when all work |
| AC-2 | The session log and every other private thing still stay out of the public file | `python -m unittest discover -s buck/systems/tests -k private_things` (existing) | OK |
| AC-3 | Loading the page requests nothing from another origin | Browser: after `document.fonts.ready`, every `performance.getEntriesByType("resource")` URL starts with the page's origin | Zero foreign URLs. Fails today (fonts.googleapis.com, fonts.gstatic.com) |
| AC-4 | Archivo renders from the site with its weight and width axes intact | First, before `buck.css` is edited: re-measure the four text widths at 1280x900 with the Google font still loaded and confirm 415.2 (`.sign h1`), 361.5 (`#hook`), 157.9 (`.sign-note`) and 81.6 (`#hero-quack .q-line`); a different number replaces the recorded one. After the change, same viewport: the same four widths; Archivo is loaded for `800 16px Archivo` and `italic 400 16px Archivo`, upright and italic faces both `loaded` | Each width within 1px of its baseline; both loaded |
| AC-5 | `#meet` is the first band inside `<main>`, is static HTML, and its three links reach the ask box, `#read` and `#guess` | `grep -c 'id="meet"' buck/web/index.html`; browser: `document.querySelector("main").firstElementChild.id`; click each link, the target is in the viewport | 1; `meet`; three targets reached |
| AC-6 | With today's data, `#next` names rung 0 ("Shows a phrase with its meaning") with its test, labelled "Next on the ladder", says "There is nowhere to follow him yet.", and shows the date part of `BUCK.built` | Browser: text assertions on `#next` against `BUCK.skills.rungs[0]` and `BUCK.built` | All hold. Fails if rung 0 is treated as "no rung" because its number is zero |
| AC-7 | `#next` follows the record in three other states: rung 0 `trying` ("He is trying this now"); every rung `works` ("Every rung on the ladder works.", no card); `video_url` and `video_label` set (a link with that label and address, and no "nowhere to follow" sentence) | Browser, three variants | Each variant shows its wording and never another state's |
| AC-8 | A visitor without JavaScript is told what the page is and why it looks empty, before any content | `grep -c "<noscript>" buck/web/index.html`; `grep -n -B2 -A4 "<noscript>" buck/web/index.html` | 1; the block sits between `<body>` and `<header` |
| AC-9 | The `#meet` copy and the notice are the pinned sentences, and nothing in them or in the `#next` wording makes a forbidden claim | Scoped to the block, because one description is already elsewhere on the page: `sed -n '/id="meet"/,/<\/section>/p' buck/web/index.html \| grep -cF "<sentence>"` for each of the four paragraph sentences and the three link descriptions (the three link labels are not counted), and `sed -n '/<noscript>/,/<\/noscript>/p' buck/web/index.html \| grep -cF "<sentence>"` for the two sentences of the notice; `grep -niE "every week\|weekly\|each week\|send (him\|buck)\|ask him a job\|meet him\|in person\|visit the" buck/web/index.html buck/web/assets/site.js` | 1 for each sentence; no match that is not text already on the page before this phase (the rate card's "in person" rule is rendered from data, not from these two files) |
| AC-10 | Access floor on what this phase adds or changes: nav links and the three `#meet` links are at least 44px tall; the skip link is the first Tab stop, visible when focused, and activating it moves focus to `#main`; new links show the focus outline; every new text and background pair has contrast of at least 4.5:1; no horizontal scroll | Browser: bounding boxes, `document.activeElement` after Tab and Enter, computed outline, contrast computed from computed colours, `scrollWidth === clientWidth` | All hold |
| AC-11 | The phase adds no motion, so reduced-motion behaviour is unchanged | `grep -cE "animation\|transition\|@keyframes" buck/web/assets/buck.css buck/web/assets/site.css buck/web/index.html` | 11, 0, 0, as before the phase |
| AC-12 | The new parts read as the same workbench at three widths | Browser screenshots at 390, 768 and 1280 wide, two render rounds, judged against `DESIGN.md` | A round with no fixes |
| AC-13 | The studio pages, which share `buck.css`, still load the font and run clean | Browser: `http.server` on `buck/`, open `studio/prototype.html`; console errors; Archivo is loaded for `800 16px Archivo` | No error; loaded |
| AC-14 | The page still works opened from disk | Browser: open `file:///…/buck/web/index.html`; console errors; `#next` filled; Archivo is loaded for `800 16px Archivo` | No error; filled; loaded. If the tool refuses `file:` addresses: `unverified`, said on the card |
| AC-15 | Nothing the project states about itself still says the fonts come from Google | `python buck/buck.py build`, then `grep -rlE "Google Fonts\|fonts\.googleapis\|gstatic" buck RUNBOOK.md .claude/project-context.md` | Build exit 0; no file listed |
| AC-16 | Validation gate | `python buck/buck.py build`; `python -m unittest discover -s buck/systems/tests`; `node buck/systems/tests/test_pages.cjs`; `python tools/duck-mcp/test_say.py` | All exit 0 |

## Least confident
The downloaded Archivo files: if the Latin subset file does not carry the width axis the way the hosted stylesheet used it, every heading silently narrows (AC-4 is the tripwire, and its baseline must be confirmed before the `@import` goes).

## Out of scope
- `buck/web/assets/quack.js`: one of the three Quackish rule copies; this phase only calls it.
- `buck/site.json`, the `<head>` tags, `buck/systems/checks.py`, `buck/buck.py`: phase 2 owns them.
- `buck/quackish.json`, `buck/transcript.jsonl`, `buck/skills.json`, `buck/ledger.jsonl`, `buck/jobs.jsonl`, `buck/brain.json`, `buck/ratecard.json`: the record. No rung, line, phrase or coin is added by this build.
- `buck/studio/**` and `buck/index.html`: verified (AC-13), not edited by hand. `buck/studio/assets/data.js` is regenerated by the build.
- `site/**`: the upstream project's site.

## Depends on
none
