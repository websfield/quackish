# Codebase review — visitor-ready-site

Feeds `docs/plans/visitor-ready-site-master-plan.md`. Verified against the files on 2026-11-22.

## Requirement and dependencies
- Requirement: the accepted brief, `docs/plans/visitor-ready-site-brief.md`. The project has no tracker, so the brief is the binding.
- Already shipped and relied on: the public site and its data build. Proof: `python buck/buck.py check`, `python -m unittest discover -s buck/systems/tests`, `node buck/systems/tests/test_pages.cjs` and `python tools/duck-mcp/test_say.py` all exit 0; the page loads at 1280 and 390 px with no console message and no horizontal scroll (Playwright, this session).
- Not shipped and not depended on: a host, a public address, a real conversation, a robot.

## Areas touched and who owns what
- `buck/web/` (public site): `index.html` holds all section copy as static HTML; `assets/site.js` fills the data-driven parts from `window.BUCK`; `assets/site.css` styles the page; `assets/buck.css` is the shared look and is also loaded by `buck/index.html` and `buck/studio/{guide,kb,prototype}.html` (`grep -n "web/assets" buck/index.html buck/studio/*.html`).
- `buck/systems/sitegen.py`: `public_data()` is the only writer of what the public page reads; `build()` writes the four generated files through `store.write_text`, which forces `\n` line endings.
- `buck/systems/meters.py`: owns the ladder (`skills()`, `unlocked()`, `level()`); `skills.json` also holds the private session `log`, which `public_data()` does not pass on (it copies `rungs` only).
- `buck/systems/checks.py`: `problems()` gathers every check `build` runs first. There is no check on `site.json` and none on the contents of `buck/web/`.
- `buck/buck.py`: one `cmd_*` function and one sub-parser per command; a new command follows that shape.
- `buck/kb/buck.json`: the knowledge base states facts about the site (entries `public-site`, `site-settings`, `publishing`, `buck-toolbox`); `build` regenerates `KNOWLEDGE.md` and `studio/assets/data.js` from it.

## Entry-point trace
- Meet Buck section, What's-next band, skip link, self-hosted fonts → a visitor opening `buck/web/index.html` (from disk, or `python -m http.server 8791 --directory buck/web`).
- Head block (title, description, share card) → written into `buck/web/index.html` by `python buck/buck.py build`, read by browsers and link-preview crawlers.
- Publish check → `python buck/buck.py preflight`, a new command.
- `skills.next` → `public_data()` → `web/assets/data.js` → `site.js`.

## Deferred findings and other plans
- No `docs/progress/*/progress-and-log.md`, no audit register and no other plan exists (`ls docs/plans docs/progress` on 2026-11-22 showed neither folder).

## Critical-Path triggers (`CLAUDE.md` table)
- Public/private split: `sitegen.py` changes, files added to `buck/web/` (fonts, share image), `site.json` gains settings, a new module decides what is safe to upload. Full gates: yes.
- Honest record & captions: `meters.py` changes; new visitor-facing wording about Buck.
- Quackish rule parity: not touched. `quack.js` is read (`Quack.stage`, `Quack.glyph`) and not edited.
- Robot actions & earned words: not touched.

## Inherited stopgaps in these flows
- `buck.css` line 4 loads Archivo from Google Fonts by `@import`: a third-party request on every visit and a render-blocking chain. Retire (phase 1).
- `index.html` title and description are hand-written and can disagree with `site.json` `name` and `hook`. Retire (phase 2: written by the build).
- `index.html` ends with a single `<noscript>` line at the bottom of the page. Replace with a notice at the top (phase 1).
- All six edited text files use CRLF line endings (`grep -c $'\r' <file>`), while `store.write_text` writes `\n`. Keep: a build step that rewrites part of `index.html` must preserve the file's endings.
- `buck/systems/tests/test_buck.py` `BuckCase.setUp` copies six data files and `kb/` to a temporary home, not `web/index.html`. A build that stamps `index.html` needs it there.

## Files this work touches
New: `DESIGN.md`, `buck/web/assets/fonts/archivo-latin.woff2`, `buck/web/assets/fonts/archivo-latin-italic.woff2`, `buck/web/assets/fonts/OFL.txt`, `buck/systems/publish.py`, `buck/studio/share-card.html`, `buck/web/assets/share.png`.
Modified: `buck/web/index.html`, `buck/web/assets/site.css`, `buck/web/assets/buck.css`, `buck/web/assets/site.js`, `buck/systems/meters.py`, `buck/systems/sitegen.py`, `buck/systems/checks.py`, `buck/buck.py`, `buck/site.json`, `buck/kb/buck.json`, `buck/README.md`, `RUNBOOK.md`, `buck/systems/tests/test_buck.py`.
Closest patterns to replicate: a data-driven band is `#work` in `index.html` plus its block in `site.js`; a check is `_ratecard()` in `checks.py`; a command is `cmd_build` in `buck.py`; a generated file is an entry in `sitegen.build()`.

## Risks, each with the invariant and a counter-example
1. Private data reaches the public folder. Invariant: nothing but `public_data()` output, static page files and static assets is in `buck/web/`. Counter-example: a copy of `jobs.jsonl` in `buck/web/` passes the publish check.
2. A new sentence is untrue. Invariant: every claim about Buck traces to `character.md`, a data file or the concept, and the page never implies a live robot, a real exchange or an open request channel that does not exist. Counter-example: the What's-next band says "Buck is trying" a rung whose state is `idea`.
3. The self-hosted font drops the width axis. Invariant: headings render at the same width as before the change. Counter-example: `.sign h1` is narrower than its recorded 415.2 px at a 1280 px viewport.
4. The head stamp damages the page. Invariant: outside the two markers `index.html` is byte-identical after a build, and a second build changes nothing. Counter-example: every line ending in the file flips from CRLF to LF.
5. A hostile or mistyped setting reaches a tag. Invariant: `site.json` values are HTML-escaped and `url` is empty or an absolute `http(s)` address. Counter-example: a name containing `"` closes the `content` attribute.
6. The share card cannot be proven locally. Invariant: with no `url`, the build writes no image or address tag, and the publish check says so. Counter-example: a relative `og:image` is written and silently ignored by every platform.
