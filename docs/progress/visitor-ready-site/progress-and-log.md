Status: done

# visitor-ready-site — progress and log

Plan: `docs/plans/visitor-ready-site-master-plan.md` · Brief: `docs/plans/visitor-ready-site-brief.md`
Authorization: the owner asked `/go` on 2026-11-22 to get the public site ready and chose the "Visitor-ready" scope. Building both phases is authorized; publishing, committing and pushing are not.
Checkpoints: not asked for and not taken (no `Checkpoints:` line in `CLAUDE.md`).

## Phase 1
- started 2026-11-22 23:30
- start: 2e9e416a82b7dce32a0c803952eceba2c230bee7
- plan gate: `node .claude/scripts/plan-ready.js docs/plans/visitor-ready-site-master-plan.md` · exit 0 · READY (person, accepted open; see the plan's review log)
- least-confident: `#next` in `buck/web/assets/site.js` puts `site.json`'s `video_url` into a link's `href` as it is; nothing checks it is a web address until phase 2 adds `_site()` to `checks.py`
- validation: `python buck/buck.py build` + `python -m unittest discover -s buck/systems/tests` + `node buck/systems/tests/test_pages.cjs` + `python tools/duck-mcp/test_say.py` · exit 0 (all four) · at 760eacbbd054cdacfa008b4a177af24e21e4595c
- frozen for review at 8d5d82d43129189709c9e4bb3218c463aec5a90e; review target `.claude/review-target/review-2e9e416a82b7-8d5d82d43129.diff`
- deviation from the plan's wording: the nav link reads "Next", not "What's next", so the seven links fit two rows on a 360px phone. `.playwright-mcp/` holds this session's verification screenshots; they are not part of the change.

Browser evidence (Playwright tool, cache disabled, `http://127.0.0.1:8791/` = `python -m http.server 8791 --directory buck/web`):
- AC-3: `performance.getEntriesByType("resource")` after `document.fonts.ready` · exit 0 · zero URLs outside the page's origin (before the change: three, fonts.googleapis.com and fonts.gstatic.com)
- AC-4: Range text widths at 1280x900 · exit 0 · baseline re-measured before the edit 415.2 / 361.5 / 157.9 / 81.6; after 415.2 / 361.5 / 157.9 / 81.6; `fonts.check` true for `800 16px Archivo` and `italic 400 16px Archivo`; upright and italic faces `loaded`; both loaded from `/assets/fonts/`
- AC-5: `document.querySelector("main").firstElementChild.id` · exit 0 · `meet`; clicking the three links brings `#ask`, `#read`, `#guess` into the viewport (390x844)
- AC-6: `#next` text with today's data · exit 0 · "Next on the ladder", "Shows a phrase with its meaning", "It counts when: a friend reads the caption and answers him without your help.", "There is nowhere to follow him yet.", "This page's data was written on 2026-11-22." (= `BUCK.built` date)
- AC-7: three variants served from a scratch copy (`BUCK_HOME` temp homes; real data untouched) · exit 0 · rung 0 `trying`: "He is trying this now", tag class `trying`; all rungs `works`: "Every rung on the ladder works.", no card, no tag; `video_url` set: "Watch Episode one." linking to the address, no "nowhere to follow" sentence
- AC-10: 390x844 · exit 0 · nav links 44px tall (two rows at 360 and 390 wide, one at 768 and 1280); `#meet` links 83 to 104px tall; first Tab stop is "Skip to the page", in the viewport, 44px, outline solid 3px; Enter moves `document.activeElement` to `#main`; next Tab lands on the first `#meet` link with outline solid 3px rgb(244, 122, 32); contrast of every new text pair between 6.32 and 16.3 to 1; `scrollWidth === clientWidth` at 360, 390, 768, 1280
- AC-12: screenshots at 390, 768 and 1280 · exit 0 · round 1 fixes: follow line promoted to `.lede`, nav gap and label so the phone nav is two rows not three, skip link 44px; round 2: no fixes
- AC-13: `http.server` on `buck/` · exit 0 · `studio/prototype.html`, `studio/guide.html`, `studio/kb.html`, `index.html`: no console error, Archivo loaded, no foreign request
- AC-14: `file:///c:/projects/ai.playground/duck/buck/web/index.html` · exit 0 · no console error, `#next` filled, Archivo loaded
- no-JavaScript look (extra): a context with JavaScript disabled, 390 wide · exit 0 · the notice is the first thing on the page; "Meet Buck" is readable below the hero

- reviewer public-private-split-reviewer: NEEDS CHANGES (1 Medium, 1 Low)
- reviewer honest-record-reviewer (merged run: honest record + general code review): PASS / PASS (3 Low)
- fixed: buck/web/assets/site.js:15-18, 216, 236 — closes public-private-split-reviewer buck/web/assets/site.js:229 (Medium; the same unchecked address at the older site.js:212 is closed with it) and honest-record-reviewer's general-review Low at the same line
- fixed: buck/web/assets/site.js:230-233 — closes honest-record-reviewer buck/web/assets/site.js:218 (Low: "Every rung works" was the fallback for page data with no `next`)
- fixed: buck/web/index.html:74-76 — closes honest-record-reviewer (general review) buck/web/index.html:74 (Low: no space between a link's two spans)
- advisory, taken: buck/web/index.html:25 (`aria-label` on the "Next" link); buck/web/assets/site.js:1-2 (header comment no longer says everything comes from data.js)
- recorded, not fixed yet: `.playwright-mcp/` verification files (public-private-split-reviewer, Low): they are this session's screenshots, outside `buck/web/`; removed when the session's browser checks are finished
- validation: `node --check buck/web/assets/site.js` + `node buck/systems/tests/test_pages.cjs` · exit 0 · at 9da7f22fa10b09c1f60660f32b6b4151cb65e959 · targeted
- browser after the fixes: six variants (`trying`, `allworks`, `video`, and `video_url` set to `javascript:alert(1)`, `youtube.com/@buck`, `../studio/kb.html`) · exit 0 · a web address gives "Watch Episode one." and the comment line; each of the three bad addresses gives "There is nowhere to follow him yet." and no link in `#next` or `#contact`; page data with `next` removed leaves the rung space empty, no "works" sentence; a `#meet` link's text reads "Ring the bell Hear one of the phrases he knows."
- complete 2026-11-22 23:44

## Phase 1 — review

**Overall: Ready** — the visitor's path, the phone fixes and the self-hosted fonts are built, every acceptance criterion has its proof, and the one Medium review finding is fixed. Next: phase 2 (the share card and the publish check). Ready means locally ready; nothing was released (`/release` is a separate, asked-for step).

**Checked:** who-is-Buck copy against its sources; the "what happens next" band in today's state and in six other data states; no request leaves the site; fonts and heading widths unchanged; tap targets, skip link, focus and contrast on a phone; the page from disk; the studio pages; no JavaScript. **Not checked:** a real phone or any browser other than Chromium; a screen reader; the page on a real host (after the owner uploads it).

| Gate | Result | One line |
|------|--------|----------|
| Validation (typecheck/lint/test) | green | `python buck/buck.py build` + `python -m unittest discover -s buck/systems/tests` + `node buck/systems/tests/test_pages.cjs` + `python tools/duck-mcp/test_say.py` · exit 0 |
| Public/private split (`public-private-split-reviewer`) | Ready A (first pass: Almost B) | report below · `1 fixed · 0 refuted · 0 open · 1 recorded (Low)` |
| Honest record & captions (`honest-record-reviewer`) | Ready A | report below · `1 fixed · 0 refuted · 0 open` |
| General code review (merged into the run above) | Ready A | report below · `2 fixed · 0 refuted · 0 open` |
| Acceptance criteria | 16/16 | AC-1: `python -m unittest discover -s buck/systems/tests -k next_rung` · OK, and it fails on a planted "first by position" defect; AC-2: `-k private_things` · OK (inside the full run); AC-3, 4, 5, 6, 7, 10, 12, 13, 14: the browser evidence lines in the Phase 1 section; AC-5: `grep -c 'id="meet"' buck/web/index.html` · 1; AC-8: `grep -c "<noscript>" buck/web/index.html` · 1, between `<body>` and `<header`; AC-9: scoped `sed … \| grep -cF` · 1 for each of the nine sentences, forbidden-claim grep no match; AC-11: motion-rule counts · 11, 0, 0; AC-15: build exit 0, `grep -rlE "Google Fonts\|fonts\.googleapis\|gstatic" buck RUNBOOK.md .claude/project-context.md` · no file; AC-16: all four exit 0 |
| Least-confident probe | broke, then fixed | "`video_url` goes into an `href` unchecked": both reviewers probed it; one rated it Medium, one Low. Fixed in `site.js`; phase 2's settings check is the second layer. The plan's own bet (the font's width axis) held: widths identical |
| Reachability | ran `buck/web/index.html` in a browser | served by `python -m http.server 8791 --directory buck/web` and opened from `file://`: the new bands render, links work, no console message; deferred findings parked: 0 |
| Fixed without re-review | 3 fixed · 0 refuted | `fixed: buck/web/assets/site.js:15-18, 216, 236 — closes public-private-split-reviewer site.js:229`; `fixed: buck/web/assets/site.js:230-233 — closes honest-record-reviewer site.js:218`; `fixed: buck/web/index.html:74-76 — closes honest-record-reviewer index.html:74` |
| Gate ran | 2 runs · 0 re-runs | Gate: 2 reviewers — public-private-split-reviewer (own run), honest-record-reviewer (honest record + general code review, merged) |
| Gate intensity | lean | Public/private split ran on its own (`Full gates? yes`) |

**Top things to fix (in order):** none.

**Outside the plan's Files table:** `buck/web/assets/data.js`, `buck/studio/assets/data.js`, `buck/KNOWLEDGE.md` — regenerated by the build; `docs/progress/visitor-ready-site/progress-and-log.md` — this record; `.playwright-mcp/*` — the session's verification screenshots, not needed by the change, to be removed.
*These files changed beyond the plan's list. Reviewers were asked whether each was needed; any that was not is under Top things to fix.* (The reviewers judged the generated files needed and the screenshots not needed; removing them is recorded above.)

**Older gaps found (not caused by this change):** `buck/web/assets/site.js:216` — once a clip address is set, the page says "One comment is answered in each episode.", a promise nobody has made yet (honest-record-reviewer); `buck/skills.json:11` — rung 0's test says "without your help", written to the owner and now also shown to visitors in the next band (honest-record-reviewer); `buck/systems/store.py:23` — the "data was written on" date is the UTC date, so a morning build in Australia shows yesterday (honest-record-reviewer); `buck/systems/tests/test_buck.py:253` — the private-data test does not assert that rate-card keywords and price guesses stay out (public-private-split-reviewer); `.git/refs` — the pack's review snapshots are git objects that include the untracked `buck/` folder, so a `git push --mirror` would send them (public-private-split-reviewer, uncertain) — *real, left for a later fix and not tracked anywhere else (ask `/go` to fix one now); they do not change this card's headline.*

*Ask `/go` to explain any finding in plain words — or to just fix them.*

### public-private-split-reviewer report
Readiness: Almost · Grade: B · Nothing private reaches the public folder, but the new "Watch" link puts a settings value straight into a link address with no check that it is a web address; 1 must-fix (Medium), 1 optional (Low), 1 older test gap noted. Reviewed ref 2e9e416a82b7..8d5d82d43129. Verdict: NEEDS CHANGES. (Findings and verdict as reported; the reviewer's ten-check walk is summarised in one line.)
- CHANGE (Medium) `buck/web/assets/site.js:229` — `h("a", { href: B.site.video_url }, ...)` sets the address exactly as `site.json` gives it; nothing checks it (`checks.py:101-102` has no rule for `site.json`). A `javascript:` value becomes a live link; a relative value links out of the folder; a bare host becomes a broken same-site link. Medium, not High: only the owner writes the value and it is empty today. The same unguarded `href` predates this change at `site.js:212`. Fix: one helper used at both sites so a non-web value falls through to the "nowhere to follow" branch.
- CHANGE (Low) `.playwright-mcp/` (14 files) — session artefacts the change did not need; nothing private in them and not in the upload set. Delete before any commit.
- NOTE `buck/systems/tests/test_buck.py:253-265` — predates this change: the guarding test does not assert that rate-card `keywords`, `patterns`, `reason`, `price_guess` or the ledger's `what` stay out of `data.js`. A test gap, not a leak.
- NOTE `.git/refs/…` — uncertain: snapshot commits carry the `buck/` tree; a `git push --mirror` to `origin` would send tool refs. Nothing private is in any snapshot today.
- Checks 1 to 8 and 10 PASS (key set, private sources, pass-throughs, transcript, self-contained folder, packaging, git exposure, outbound requests, the guarding test); check 9 (published data rendered as HTML) FAIL on the `href` only, text parts pass.

### honest-record-reviewer report (merged run: honest record + general code review)
Honest record: Readiness: Ready · Grade: A · Every new sentence a visitor reads traces to a source or to the recorded data; 0 must-fix, 1 optional, 3 older defects noted. Verdict: PASS.
General code review: Readiness: Ready · Grade: A · The change does what the plan says and its one new test can fail on the defects it names; 0 must-fix, 3 optional, 1 older defect noted. Verdict: PASS. Reviewed ref 2e9e416a82b7..8d5d82d43129. (Findings and verdicts as reported; the eleven-check walk and the convention walk, all OK, are summarised.)
- CHANGE (Low) `buck/web/assets/site.js:218` and `:226` — "Every rung on the ladder works." is the fallback branch, so page data without the `next` key would tell visitors the ladder is finished. Fix: show it only when every rung's state is `works`.
- CHANGE (Low) `buck/web/assets/site.js:229` (same pattern predates at `:212`) — `video_url` goes into `href` unchecked and the branch tests only truthiness; a bare host or a relative path gives "Watch his latest clip." with a link inside the site. "If phase 2 slips or the folder is uploaded first, treat this as Medium."
- CHANGE (Low) `buck/web/index.html:74-76` — the two spans in each `#meet` link have no whitespace between them, so text read without the layout runs together.
- NOTE `buck/web/index.html:25` — the "Next" label is acceptable; optional `aria-label`.
- NOTE (predates) `buck/web/assets/site.js:212` — "One comment is answered in each episode." is a schedule and a way to reach Buck, shown once `video_url` is set.
- NOTE (predates) `buck/skills.json:11` — rung 0's test says "without your help", written to the owner.
- NOTE (predates) `buck/systems/store.py:23` — the written-on date is the UTC date.
- NOTE (predates) `buck/web/assets/site.js:1-2` — the header comment said everything is drawn from `data.js`.
- AC-1, AC-5, AC-8, AC-9, AC-11 and AC-15 confirmed by reading; no Out-of-scope file touched.

## Phase 2
- started 2026-11-22 23:45
- start: de6b7a984e89d87608f82b9dafdee74a52859202
- dependency: phase 1's review section above reads `Overall: Ready` with its proof lines
- least-confident: the private-text search in `buck/systems/publish.py` matches a string as written and as JSON writes it, but not as HTML writes it: a private request containing `&` or `"` that reached an `.html` file escaped (`&amp;`, `&quot;`) would not be found
- validation: `python buck/buck.py build` + `python -m unittest discover -s buck/systems/tests` (40 tests) + `node buck/systems/tests/test_pages.cjs` + `python tools/duck-mcp/test_say.py` · exit 0 (all four) · at 848786fd2d2693ba26b13b85a36009a095d4c91e
- frozen for review at 91f81a3dfa5b8e41406c19d92b8a17db0ff1f00f; review target `.claude/review-target/review-de6b7a984e89-91f81a3dfa5b.diff`
- outside the plan's Files table: `buck/systems/tests/test_publish.py` (new: the publish tests were moved out of `test_buck.py` when it passed the 500-line split signal); `.claude/skills/public-private-split/SKILL.md` and `CLAUDE.md` (one line each: they state what enforces the split and list the commands, and `preflight` now exists); `buck/web/assets/data.js`, `buck/studio/assets/data.js`, `buck/KNOWLEDGE.md` (regenerated)
- beyond the plan: `.svg` files are also scanned for addresses (one planted case added); a first capture of the share image was 1201 pixels wide because the card sat on a half pixel, so the card page is now left-aligned at a whole pixel and the image was captured again

Evidence:
- AC-1 to AC-5: `python -m unittest discover -s buck/systems/tests -k Site` · exit 0 · head from settings and escaping; no address tags without `url`; stamping keeps every byte outside the markers for a CRLF page and an LF page, and a second stamp writes nothing; five bad-marker cases stop the build with the page and `data.js` untouched; eleven bad settings each give one problem
- AC-6 to AC-10, AC-8b: `python -m unittest discover -s buck/systems/tests -k Publish` · exit 0 · stray file; nine private-text cases incl. both JSON forms, ledger, log and a declined job; a copied studio data file; five broken references and five accepted forms; ten planted loads and four allowed forms; unpublished and published folders; the command exits 1
- planted defects: a throwaway script replaced one function or rule at a time with a wrong one (raw-only private search; ledger never read; whole `<a>` tag set aside; reference only has to exist; CSS `url()` unread; private-key rule off; any file type allowed; command does not fail; missing share image ignored; LF block in a CRLF page; unescaped values; data written before the marker check; no settings check) · exit 0 · 13 of 13 made their named test fail
- AC-10 live entry: `python buck/buck.py preflight` · exit 0 · 11 files listed, no problem, three warnings, the "Not checked" line, "Ready to upload the contents of buck/web/."
- AC-11: `grep -nE "^\s*(import|from) " buck/systems/publish.py` · exit 0 · `json`, `re`, `store` only
- AC-12: the PNG-header one-liner · exit 0 · `True (1200, 630)`; looked at: the sign, the duck, "ma" with its pitch line and "Hello?", and the hook, all inside the frame
- AC-13: `curl -s http://127.0.0.1:8791/ | grep -c 'property="og:title"'` · exit 0 · 1; browser (390 wide, cache disabled): no console message, no foreign request, `#next` filled, Archivo loaded, no `og:image` or canonical while `url` is empty; `studio/share-card.html` loads with no console message
- AC-14: `python -m unittest discover -s buck/systems/tests -k private_things` · exit 0 · OK
- AC-15: the four validation commands · exit 0

- reviewer public-private-split-reviewer: NEEDS CHANGES (1 Medium, 6 Low)
- reviewer honest-record-reviewer (merged run: honest record + general code review): NEEDS CHANGES (1 Medium, 2 Low) / PASS (9 Low)
- fixed: buck/systems/publish.py:81-97, 205-207 — closes public-private-split-reviewer buck/systems/publish.py:132 (Medium: private text was matched case-sensitively, while `transcript.hear()` lowercases a speaker's name) and its Low at publish.py:60-63 (no HTML-escaped form; the author's weakest bet) + test buck/systems/tests/test_publish.py (`test_private_text_is_found_whatever_its_case_or_escaping`)
- fixed: buck/systems/publish.py:22-27, buck/buck.py:187 — closes honest-record-reviewer buck/buck.py:187 (Medium: the closing line read as a complete list of two blind spots) and public-private-split-reviewer buck/buck.py:187 (Low); the report now prints what was checked and what was not
- fixed: buck/systems/publish.py:31-41, 158-175, 213-214 — closes public-private-split-reviewer buck/systems/publish.py:21 (Low: `reason` and the keyword lists; class fix: the public data file's keys are checked against the shape `public_data()` publishes) + test buck/systems/tests/test_publish.py (`test_the_public_data_keeps_its_shape`)
- fixed: buck/systems/publish.py:199-204 — closes public-private-split-reviewer and honest-record-reviewer (general) buck/systems/publish.py:130 (Low: a text file that is not UTF-8 was passed over) + test buck/systems/tests/test_publish.py (`test_a_stray_file_blocks`)
- fixed: buck/systems/publish.py:46, 124-156 — closes public-private-split-reviewer buck/systems/publish.py:97 and honest-record-reviewer (general) publish.py:97, :92, :112 (Low: any scheme was skipped, so `javascript:` and `C:/…` passed; `\` not read as `/`; `http-equiv` refresh set aside; capital file extensions) + tests buck/systems/tests/test_publish.py (`test_broken_and_escaping_links_block`, `test_addresses_that_are_not_links_block`)
- fixed: buck/systems/publish.py:177-185, 215-216 — closes honest-record-reviewer (general) buck/systems/publish.py:141 and buck/systems/sitegen.py:90-91 (Low: the share image was found by `is_file()`, which ignores case here, and its size was never compared with the tags) + test buck/systems/tests/test_publish.py (`test_the_folder_with_an_address_is_ready`)
- fixed: buck/systems/checks.py:113-123 — closes honest-record-reviewer (general) buck/systems/checks.py:113 and the note at :118 (Low: a half-typed address raised from the parser without naming the setting; a folder with a dot in its name)
- fixed: buck/systems/tests/test_publish.py:38-44 — closes public-private-split-reviewer and honest-record-reviewer (general) buck/systems/tests/test_publish.py:33 (Low: the test copied the real job list)
- fixed: buck/systems/tests/test_buck.py:308-310, 323, 329, 340, 346 — closes honest-record-reviewer (general) buck/systems/tests/test_buck.py:301-316 (Low: `og:title`, `og:type` and the theme tag unasserted; two tests tied to the live studio name)
- fixed: buck/studio/share-card.html:47, buck/systems/publish.py:226 — closes honest-record-reviewer buck/studio/share-card.html:34 (Low: the sign's wording is typed, the alt text is built; the page now says so) and its note on the empty-log warning
- recorded, not fixed: an entity-encoded address (`https:&#47;&#47;…`) or a tag with confused quotes can still pass the address rule (public-private-split-reviewer, Low: obfuscated forms nobody writes by accident); a CSS `data:` URL that carries an SVG namespace, and the files `CNAME` and `.nojekyll`, are reported although harmless (fails closed; `ALLOWED` in `publish.py` is where a host's own files would be added); `share-card.html` is not linked from the studio's start page; the share caption is read from the phrase's text, the same way `site.js` does it
- deviation from the plan's wording: the closing lines are now "Checked for private text: … Not checked: …" (longer than the sentence the plan pinned), and the publish check has four rules the plan did not name (the data file's shape, non-UTF-8 text, unknown schemes, the share image's size); each came from a reviewer finding and has a planted test
- validation: `python buck/buck.py build` + `python -m unittest discover -s buck/systems/tests` (42 tests) + `node buck/systems/tests/test_pages.cjs` + `python tools/duck-mcp/test_say.py` · exit 0 (all four) · at e2a4281c98e0575b4dcd9c3abac2550b9ceefb96 (run in full after the fixes, though only a targeted run was owed)
- after the fixes: the planted-defect script · exit 0 · 20 of 20 wrong implementations made their named test fail; `python buck/buck.py preflight` · exit 0 · "Ready to upload the contents of buck/web/." with three warnings and the checked / not-checked lines; share image `(1200, 630)`
- `.playwright-mcp/` (phase 1's recorded Low): removed, 21 files, all from this session
- complete 2026-11-23 00:08

## Phase 2 — review

**Overall: Ready** — the share card and the publish check are built, every acceptance criterion has its proof, and both Medium review findings are fixed. The whole goal is locally ready. Next: the owner chooses a host and uploads `buck/web/`. Ready means locally ready; nothing was released (`/release` is a separate, asked-for step).

**Checked:** the page's title, description and share tags come from the settings and cannot break a tag; the hand-written page is untouched outside its two markers, line endings included; bad settings and bad markers stop the build; the publish check against 20 planted wrong implementations and some 45 planted defects (stray files, private text in every form, leaked keys, broken and escaping references, loads from other sites, a missing or wrong-sized share image); the command's exit code; the real folder. **Not checked:** the card in a real link preview and the site on a real host (the owner, after the first upload: `RUNBOOK.md`, Deploy steps 3 and 4); the fixes made after review were verified by tests and planted defects, not read by a reviewer again (the gate rules give Medium and Low fixes no re-review).

| Gate | Result | One line |
|------|--------|----------|
| Validation (typecheck/lint/test) | green | `python buck/buck.py build` + `python -m unittest discover -s buck/systems/tests` + `node buck/systems/tests/test_pages.cjs` + `python tools/duck-mcp/test_say.py` · exit 0 |
| Public/private split (`public-private-split-reviewer`) | Ready A (first pass: Almost B) | report below · `7 fixed · 0 refuted · 0 open · 1 recorded (Low, obfuscated address forms)` |
| Honest record & captions (`honest-record-reviewer`) | Ready A (first pass: Almost B) | report below · `2 fixed · 0 refuted · 0 open · 1 older gap` |
| General code review (merged into the run above) | Ready A | report below · `8 fixed · 0 refuted · 0 open · 1 recorded (documented in the runbook)` |
| Acceptance criteria | 16/16 | AC-1 to AC-5: `python -m unittest discover -s buck/systems/tests -k Site` · OK; AC-6 to AC-10 and AC-8b: `… -k Publish` · OK; AC-10 live: `python buck/buck.py preflight` · exit 0, three warnings; AC-11: `grep -nE "^\s*(import\|from) " buck/systems/publish.py` · `json`, `re`, `store`; AC-12: PNG header · `(1200, 630)`, looked at; AC-13: `curl … \| grep -c 'property="og:title"'` · 1, browser clean; AC-14: `… -k private_things` · OK; AC-15: all four exit 0 |
| Least-confident probe | broke, then fixed | "private text is not matched as HTML writes it": both reviewers confirmed it (Low: no generated route produces it); the HTML forms are now searched. The plan's own bet (setting aside too much of an `<a>` tag) held |
| Reachability | ran `python buck/buck.py preflight` | exit 0: 11 files listed, no problem, three warnings, "Ready to upload the contents of buck/web/."; the stamped tags are in the served page; deferred findings parked: 0 |
| Fixed without re-review | 17 fixed · 0 refuted | the ten `fixed:` lines in the Phase 2 section above, each naming the finding it closes and its test |
| Gate ran | 2 runs · 0 re-runs | Gate: 2 reviewers — public-private-split-reviewer (own run), honest-record-reviewer (honest record + general code review, merged) |
| Gate intensity | lean | Public/private split ran on its own (`Full gates? yes`) |

**Top things to fix (in order):** none.

**Outside the plan's Files table:** `buck/systems/tests/test_publish.py` — the publish tests, split out when `test_buck.py` passed the 500-line signal; `.claude/skills/public-private-split/SKILL.md`, `CLAUDE.md` — they state what enforces the split and list the commands, and `preflight` now exists; `buck/web/assets/data.js`, `buck/studio/assets/data.js`, `buck/KNOWLEDGE.md` — regenerated by the build; `docs/progress/visitor-ready-site/progress-and-log.md` — this record.
*These files changed beyond the plan's list. Reviewers were asked whether each was needed; any that was not is under Top things to fix.* (Both reviewers judged each one needed or justified.)

**Older gaps found (not caused by this change):** `buck/site.json:5` — the description ends "and follow his conversations"; it now also travels as the share text, where nobody sees the "example, not a real exchange" label, while the log holds only the example (honest-record-reviewer, uncertain; the owner's wording to keep or change before `url` is set) — *real, left for a later fix and not tracked anywhere else (ask `/go` to fix one now); they do not change this card's headline.*

*Ask `/go` to explain any finding in plain words — or to just fix them.*

### public-private-split-reviewer report
Readiness: Almost · Grade: B · Nothing private is in `buck/web/` today, but the new check can say "Ready to upload" while a customer's full name sits in the published conversation log; 1 must-fix (Medium), 6 optional (Low), 0 older defects noted. Reviewed ref de6b7a984e89..91f81a3dfa5b. Verdict: NEEDS CHANGES. (Findings and verdict as reported; the ten-check walk, all PASS, and the answers to the brief's five questions are summarised in the last two lines.)
- CHANGE (Medium) `buck/systems/publish.py:132` — the private-text search is an exact, case-sensitive match, but `transcript.hear()` lowercases the speaker (`transcript.py:25`) while `frontdesk.receive()` stores the job's `from` as typed. A customer listed as "Alexandra Whitfield" and recorded with `hear` lands in `data.js` as "alexandra whitfield" and nothing is reported. The test's name fixture is all lowercase and never sent through `hear`. Fix: compare casefolded, whitespace-collapsed text, with a case that goes through `hear`.
- CHANGE (Low) `buck/systems/publish.py:60-63` — no HTML form in `_forms()`; needs hand-written HTML to bite.
- CHANGE (Low) `buck/systems/publish.py:21` — the private-key rule misses `reason` and, on purpose, `keywords`; the class fix is an allow-list on the parsed `data.js`.
- CHANGE (Low) `buck/systems/publish.py:130` — `errors="replace"` fails open on a text file that is not UTF-8.
- CHANGE (Low) `buck/systems/publish.py:97` (with `:35`, `:30`, `:29`) — corners where the address rule fails open: any scheme is skipped (`javascript:`), `\` for `/`, entity-encoded addresses, a meta refresh, a quote-confused tag. Every realistic load tried is reported.
- CHANGE (Low) `buck/buck.py:187` — the "Not checked" line names two limits and the check has more.
- CHANGE (Low) `buck/systems/tests/test_publish.py:33` — the test copies the real `buck/jobs.jsonl`.
- The stamp cannot damage or leak into `index.html`; nothing in `buck/web/` references the studio folder; `preflight` contacts nothing and writes only through the build it runs first; its messages never print private text.
- Checks 1 to 10 PASS; no Out-of-scope file touched; `url` stays empty.

### honest-record-reviewer report (merged run: honest record + general code review)
Honest record: Readiness: Almost · Grade: B · The share image and head tags are true, but `preflight` prints a closed list of two things it cannot see when there are at least five; 1 must-fix (Medium), 2 optional (Low). Verdict: NEEDS CHANGES.
General code review: Readiness: Ready · Grade: A · The change does what the plan says and every named test exists and can fail on its defect; 0 must-fix, 9 optional (Low). Verdict: PASS. Reviewed ref de6b7a984e89..91f81a3dfa5b. (Findings and verdicts as reported; the eleven-check walk, ten OK and one FAIL on the report's wording, is summarised.)
- CHANGE (Medium) `buck/buck.py:187` — "Not checked: requests a script makes while it runs; private text shorter than 12 characters." reads as the complete list. Also unseen: private text as HTML writes it; any copy that is not whole and character for character; a text file that is not UTF-8; images and fonts; the rate card's keyword lists. Fix: say what is checked, and add the HTML forms.
- CHANGE (Low) `buck/studio/share-card.html:34` with `buck/systems/sitegen.py:92` — the alt text is built from `name` and `hook`, the card's sign is typed and the image is a frozen capture.
- CHANGE (Low, predates, uncertain) `buck/site.json:5` — "…and follow his conversations" now also travels as `og:description`.
- General, Low: `publish.py:141` (`is_file()` ignores case for the share image); `publish.py:92`, `:112` (capital extensions); `publish.py:130` (UTF-16); `publish.py:97` (`C:/…` counts as a scheme); `sitegen.py:90-91` (image size never compared with the file); `publish.py:132` with `RUNBOOK.md:23` (a request also said in public is reported forever, with no exit); `test_publish.py:33` (copies the real job list); `test_buck.py:301-316` (`og:title`, `og:type`, theme unasserted; two tests tied to the live name); `checks.py:113` (`urlsplit` can raise without naming the setting).
- Notes: a CSS `data:` URL with an SVG namespace, `CNAME` and `.nojekyll` are reported (fails closed); a folder with a dot in its name; contrived forms only for the address rule; `share-card.html` is linked from nowhere.
- All 13 named tests present and able to fail; no Out-of-scope file in the diff; `publish.py` imports `json`, `re`, `store` only.

## Review log
| Date | Phase | Round | Reviewer | Reviewed ref | Verdict | Notes |
|---|---|---|---|---|---|---|
| 2026-11-22 | 1 | 1 | public-private-split-reviewer | 2e9e416a82b7..8d5d82d43129 | NEEDS CHANGES | new gate: phase 1 build; 1 Medium (unchecked clip address in an href), 1 Low (verification screenshots in the tree); own run (Full gates) |
| 2026-11-22 | 1 | 1 | honest-record-reviewer | 2e9e416a82b7..8d5d82d43129 | PASS | new gate: phase 1 build; merged lean run, two verdicts: Honest record PASS, General code review PASS (the code-reviewer checklist was read from `.claude/agents/code-reviewer.md`); 3 Low |
| 2026-11-23 | 2 | 1 | public-private-split-reviewer | de6b7a984e89..91f81a3dfa5b | NEEDS CHANGES | new gate: phase 2 build; 1 Medium (private text matched case-sensitively), 6 Low; own run (Full gates) |
| 2026-11-23 | 2 | 1 | honest-record-reviewer | de6b7a984e89..91f81a3dfa5b | NEEDS CHANGES | new gate: phase 2 build; merged lean run, two verdicts: Honest record NEEDS CHANGES (1 Medium: the report's "Not checked" line, 2 Low), General code review PASS (9 Low) |

## Deferred

## Field metrics
| Metric | Phase 1 | Phase 2 |
|---|---|---|
| Docs per phase | 0 | 0 |
| Reviewer runs | 2 · 0 extra | 2 · 0 extra |
| First-pass headline | Almost (public/private split); Ready (honest record, general) | Almost (public/private split, honest record); Ready (general) |
| Wall-clock | 23:30 to 23:44, one session | 23:45 to 00:08, same session |
