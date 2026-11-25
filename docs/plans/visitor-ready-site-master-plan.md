# Master plan — visitor-ready-site

Contract: `docs/plans/visitor-ready-site-brief.md`. Review: `docs/progress/visitor-ready-site-codebase-review.md`.

## Objective
Make Buck's public site (`buck/web/`) ready for a first-time visitor and ready to upload: it explains who Buck is and what happens next, works on a phone with no third-party request, shows a proper card when its link is shared, and one command says whether the folder is safe to put online.

## Non-goals
- Choosing a host, uploading, or anything else that publishes. The owner does that, after this work.
- A request form, payments, analytics, a 404 page, a sitemap, dark mode.
- Recording a real conversation, marking a rung as working, or adding a fund entry. Those are things that happen, not things a build writes.
- Any change to the Quackish rules (`buck/web/assets/quack.js`, `buck/systems/quackish.py`, `tools/duck-mcp/server.py`) or to the upstream site in `site/`.
- Re-capturing the share image automatically. It is captured once from `buck/studio/share-card.html`; the page says how to capture it again.

## Critical Paths touched
| Path | Reviewer | Full gates? |
|---|---|---|
| Public/private split | `public-private-split-reviewer` | yes |
| Honest record & captions | `honest-record-reviewer` | no |

Quackish rule parity and Robot actions are not touched. Under `Gate intensity: lean`, each phase gets two runs: `public-private-split-reviewer` on its own, and one merged run carrying the `honest-record-reviewer` and general `code-reviewer` checklists.

## Phases
| N | Title | Depends on | Makes live | Status | File |
|---|---|---|---|---|---|
| 1 | The visitor's path, on a phone, with no third party | none | `buck/web/index.html` opened in a browser (served, or from disk) | Ready | `docs/plans/visitor-ready-site-phase-1.md` |
| 2 | The share card and the publish check | 1 | `python buck/buck.py preflight`; the head tags of `buck/web/index.html` | Ready | `docs/plans/visitor-ready-site-phase-2.md` |

## Risks and decisions
- **An untrue sentence** (brief pre-mortem 1). Every new claim about Buck comes from `buck/character.md`, a data file or `final_duck_concept.md`; the What's-next wording follows the rung's recorded state. Phase 1 AC-6, AC-7.
- **False comfort from the publish check** (pre-mortem 2). Each blocker has a planted-defect test: a private file, private text, a missing asset, a link out of the folder, a third-party load. Phase 2 AC-6 to AC-9.
- **The share card cannot be finally proven before hosting** (pre-mortem 3). With no `url` setting the build writes no image or address tag and the check warns. After the owner uploads and sets `url`, the owner checks one shared link in a messaging app or a card validator; no agent runs that step.
- **The font's width axis** (review risk 3): headings must render at their recorded widths. Phase 1 AC-4.
- **The head stamp** (review risks 4 and 5): byte-identical outside the markers, idempotent, CRLF preserved, values escaped, `url` validated. Phase 2 AC-1 to AC-5.
- Decision: the head tags are written by `build` from `buck/site.json` into a marked block of `index.html`, not hand-edited, so the title, description and share card cannot disagree with the settings. The alternative, static tags plus a manual edit at publish time, was rejected because the step is easy to forget and silent when wrong.
- Decision: the fonts are two Archivo variable files (upright and italic, Latin subset) served from the site under the SIL Open Font License, with the licence file beside them. No new dependency or service; no cost.
- Decision: `preflight` runs `check` and `build` first, so it always inspects a fresh build, and it only reads and reports. It makes no network call and uploads nothing.
- Open for the owner, not fixed here: the whole `buck/` folder is untracked in git and has no backup, and `buck/jobs.jsonl` and `buck/ledger.jsonl` are not in `.gitignore` while `origin` is the public upstream repository. Both files are empty today. Recommended: decide where Buck's data is backed up before the first real job is recorded.
- Known limit, not fixed here: the studio pages load the shared font from `../web/assets/fonts/`. Served over HTTP that works (phase 1 AC-12); opened from disk, a browser that treats a parent folder as another origin falls back to the system font, which is what those pages already do today without a network.
- Known limit, not fixed here: `preflight` reads HTML and CSS. A request that a script makes while it runs is not something it can see; it says so in its closing lines, and phase 1 AC-3 checks the real page in a browser.
- Known limit, not fixed here: private text shorter than 12 characters (most customer names) is not searched for, because short strings would match ordinary words. The check says so.
- No new external service or paid dependency.

## Plan Review Log
| Date | Round | Reviewer | Reviewed ref | Verdict | Notes |
|---|---|---|---|---|---|
| 2026-11-22 | 0 | plan-reviewer | sha256:1db87a34f32a6977 | NOT READY | Grade D; phase 2 AC-10: no proof for the address-set state and "another origin" undefined; phase 2 head block: no tag-to-source table, marker integrity only covers missing markers; phase 2 preflight: private-text rule narrower than CLAUDE.md rule 1 and matching undefined (JSON-escaped text); phase 2 scanner fails open on unusual load forms; phase 2 AC-3 can pass without exercising CRLF; phase 1: no sourcing rule or proof for the `#meet` copy and the no-JavaScript notice; phase 1 AC-14: `buck/guide.json` and `RUNBOOK.md` also state the font source; phase 1 AC-4: measurement method, baseline-first step and font source unstated |
| 2026-11-22 | 1 | plan-reviewer | sha256:c608366764348ec7 | NOT READY | Grade C; all eight round-0 findings closed in substance; three proof rows open: phase 2 AC-7: the JSON-escaped match is never exercised (plant the request with a quote and a non-ASCII letter into `data.js` through `json.dumps`, both `ensure_ascii` forms); phase 2 AC-9: no planted case for the Least confident failure (an `<a href>` that also carries an inline `style` with a remote `url()`); phase 1 AC-9: expected count of 1 cannot hold because "Listen first, then pick what he said." is already on the page (scope the count to the `#meet` and `<noscript>` blocks) |
| 2026-11-22 | – | – | – | STALE | The owner chose "fix and re-review". Amended acceptance rows: phase 1 AC-9 (count scoped to its block), AC-4, AC-13, AC-14 (a face must have status loaded); phase 2 AC-7 (request planted through `json.dumps` in both `ensure_ascii` forms, six cases), AC-9 (ninth planted load: a link tag hiding a remote `url()`), AC-10 (test pins its own empty settings), problem 4 (a root-relative path is a problem) |
| 2026-11-22 | 0 | plan-reviewer | sha256:0fcbf956055e3b00 | NOT READY | new gate: the amended acceptance rows. Grade C; the three earlier findings closed; phase 1 clean; phase 2 AC-8: no planted case for a root-relative path or for a CSS `url()` to a missing file; phase 2 `preflight` command: exit 1 through the real entry point unproven and the test seam unstated (the command rebuilds `data.js`, so the `Publish` tests must call `publish.py` directly); phase 2 problem 4: letter case of file names is not checked on a case-insensitive checkout |
| 2026-11-22 | 1 | plan-reviewer | sha256:190643be9cb8a5bd | NOT READY | Grade C; the three round-0 findings closed; phase 1 clean; two proof rows open in phase 2: AC-8: the `../studio/guide.html` case cannot fail on its defect because that file does not exist in the test home (create it there, or plant `../site.json`); AC-7: no planted case for the ledger entry's `what`, the log's `change`, or a declined job's `why` |
| 2026-11-22 | – | person | sha256:244410edeba0dd38 | READY | accepted open: the owner chose "fix and build now"; the two round-1 findings (phase 2 AC-8 escaping case, AC-7 ledger / log change / declined why) and the reviewer's notes were applied to the plan and are not re-reviewed |
