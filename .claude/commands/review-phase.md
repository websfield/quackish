---
description: Mandatory phase review — walk a phase plan's Acceptance criteria row-by-row, run the Critical-Path reviewer gates, audit the Definition of Done, and write the review into the feature's progress-and-log.md. Do NOT use to audit the whole codebase — that's /audit.
allowed-tools: Read, Glob, Grep, Agent
---

# Review Phase

Independently verify that a shipped phase actually satisfies its plan — separate from the agent that built it. This is the gate that converts "the code compiles" into "the phase is done".

## Usage
```
/review-phase [feature-name] [phase-number]
```

## How it learns the project
- The **phase plan** at `docs/plans/<feature>-phase-<N>.md` — its *Acceptance criteria* are the rubric.
- **`CLAUDE.md`** — the Critical-Path → reviewer mapping and the Definition of Done.
- **`.claude/agents/`** — the reviewer agents to spawn.
- **`docs/progress/<feature>/progress-and-log.md`** — the build record (its shape: `implement.md`, *The one record*). Read the phase's section: `least-confident:` lines, `validation:` lines, `reviewer` lines and the `## Review log` rows already run.

## Process

### Step 1: Establish the diff scope
Determine what this phase changed: the review target from the phase section's `start:` snapshot to a fresh one (canon §2 — `review-snapshot.js --diff <start> <candidate>`; no `start:` on record → the hash `git rev-parse HEAD` prints as the start; `start: none` or `UNCHECKED` → the phase plan's *Files* table, plus any file an existing card's *Outside the plan's Files table* line names; either said on the card). List the files in scope. Read the phase plan and the phase's section of the record. A build-lane reviewer run already recorded in `## Review log` for this exact snapshot counts as coverage for that path — do not re-run it; count it on the card. For a newer snapshot, run the carry-over check below; a run it does not carry is not coverage.

**Carry-over check (canon §5).** For each reviewer the phase needs, take its latest run in this gate:
1. Run `node .claude/scripts/review-snapshot.js --since <its Reviewed ref>`. `UNCHANGED` → the run covers this snapshot. `UNCHECKED` (a text ref such as `working tree`, a pruned snapshot, no git), or no first word at all (the script or Node is missing) → it does not carry. `CHANGED` lists every changed path — tracked or untracked, deleted included, ignored files excepted — with its changed line ranges, or `(whole file)`.
2. Every listed range lies within a range a `fixed:` line names in that file (`fixed: src/a.js:40-47`; a deletion is listed as the two lines around it), or the path is a test that `fixed:` line names (`+ test <file>`), or is bookkeeping: under `docs/progress/` or `docs/plans/`, `DECISIONS.md`, `FEEDBACK.md`, `SHORTCUTS.md`, or lines inside `CLAUDE.md`'s Lessons section (anything else under `docs/` — a runbook, a migration guide — is not bookkeeping). A `(whole file)` path passes only as such a test or as bookkeeping.
3. Each of those `fixed:` lines closes a Medium/Low finding of this gate, or a BLOCK/High whose fix §3 did not re-run this reviewer for.
4. A `validation:` line follows the last `fixed:` line (true when there are none), and if it carries `at <hash>`, `review-snapshot.js --since <hash>` prints `UNCHANGED` or lists only step 2's bookkeeping paths — the checks ran on the code under review (a line with no `at` is judged by its order alone).
5. No new Critical Path is touched and no accepted behaviour changed.

All five hold → the run covers this snapshot; count it on the card. Otherwise the changed paths go to this gate's re-run (Notes `re-run: not carried`), or, if the re-run is used, to the person: the card adds `Stopped — decision required` and asks "These files changed after their review in ways I can't match to a recorded fix: <paths>. Unreviewed, a defect in them would ship unseen. I recommend one more reviewer run; a reviewer's pass on them would settle it. Review again, or accept them as they are?" — a yes is logged `person asked`.

### Step 2: Validation gate
Reuse the phase's latest full `validation:` line (never a `· targeted` one) when it carries `at <hash>` and `node .claude/scripts/review-snapshot.js --since <hash>` prints `UNCHANGED` or lists only Step 1 item 2's bookkeeping paths; any other first word, a line with no `at`, or no line → run once. Confirm `typecheck` + `lint` + `test` are **clean** on the current tree (run the project's real scripts): green, or — when a brownfield baseline exists (`docs/progress/entry-baseline.md`) — no new failures vs it, with the ratchet movement noted for the card (e.g. `baseline 12 → 9`; an improving run rewrites the baseline down, an all-green run retires it). If not clean, the phase is Not yet — report the new failures and end this review: they go back to the build lane (`/implement` or `/start-teams`) to fix, and there is nothing to gate yet. (Red with no baseline? The build lane's validation gate decides where the failures came from — `implement.md` Step 3 — never the person; say so and route back to it.)

### Step 3: Acceptance criteria walk (row by row)
For **each** criterion in the phase plan, render PASS or FAIL with concrete evidence — the test name + result, or the command + exit code (for a structural claim, a scoped inspection command; a `file:line` is its pointer, never the proof). One proof line per criterion: `AC-n: <test or command> · <result>`. A criterion you cannot evidence is a FAIL, not a pass-by-default; so is a behavioural criterion — authorization, money, persistence, routing, migrated data included — that carries only structural evidence (`proportionate-testing` §1). UI phases: browser evidence follows the `verifying-webapps` skill and the same one-line shape; a missing browser or fixture is `unverified`, never Ready.

### Step 4: Critical-Path reviewer gates

<!-- canon: .claude/gate-rules.md#1-8 -->
**Before running this gate, read `.claude/gate-rules.md` and follow it.** This is the independent-review lane: verify and route, never fix — findings go back to the build lane (`/implement` or `/start-teams`), which applies §3 and returns.

Freeze the tree (§2), name the snapshot, and write the review target. From `CLAUDE.md`'s Critical-Path table, spawn **every** reviewer whose path this phase touched and is not already covered per Step 1, plus any reviewer §1's risk scan adds (N paths → N verdicts; lean = one merged run with every checklist pasted verbatim, one verdict per path; `Full gates? yes` paths get their own run; zero touched paths → the generic `code-reviewer`). Brief each, read-only, with: the snapshot, the review-target file (reviewers have no shell — it is how they see the change), the phase plan's path, named not pasted (`docs/plans/<feature>-phase-<N>.md` — "its *Acceptance criteria* are what this change was meant to do and its *Out of scope* list is what it must not touch: a criterion the code does not meet, a named test that is missing or could not fail on it, or an edit to an *Out of scope* file is a finding; the plan's wording and tables are not"), any failures the build lane recorded as outside this change ("decide whether this diff causes any of them"), the declared *least-confident* line(s) from the phase plan and the record ("probe the declared weakest bet first"; none anywhere → say so on the card, never manufacture one), every path the review target lists that is not a row of the phase's *Files* table ("outside the plan's Files table — say for each whether the change needed it; an edit the phase did not need is a finding"), the exact validation command and result, for a change to user-facing UI its browser evidence lines from Step 3 and the record (`command · exit · assertion`, or `unverified`, per the `verifying-webapps` skill — the design verify's *Access* lines included; "a value these lines show passing is settled; one they show failing is a miss shown"), and the PASS / NEEDS CHANGES / BLOCK format. Run the generalist reviewer **last** to consolidate. Announce the spend in one line before dispatch (§7). Append one `reviewer <name>: <verdict>` line and one `## Review log` row per run. A missing reviewer → `general-purpose` with that path's checklist pasted verbatim (§8). Anything on the §6 list (docs, tables, counts, paperwork) is dropped from the grade and said so on the card.

**Order findings by reachability.** A finding against code that **no user path reaches yet** is recorded as a deferred item against the phase that will make it live — not as a blocker on this phase. Unreachable means the master plan's *Phases* table says this code goes live in a later phase — a reviewer's own guess is not enough. Two exceptions never defer: anything a security reviewer rates **High or above**, and anything that can **lose or corrupt data**. The gate still runs and every finding is still written down; what reachability changes is the blocking status, never whether the path was looked at. Write a deferred finding as one line under `## Deferred` in the record: `- <YYYY-MM-DD> — <finding, one sentence> — <file:line> — activates with: <capability> (<feature> phase <N>)`. Two readers bring it back: `/create-plan` Step 3 reads every feature's `## Deferred` list and picks up entries whose capability a new plan builds; this step re-briefs every entry whose activating phase is the one under review — those re-enter as ordinary findings at their original severity (mark the line `— re-entered <date>`, then `— done` when closed). A deferred finding with no activating phase named is not deferrable: it blocks.

**Simplification gate (advisory).** Unless `Gate intensity: lean`, also spawn the `simplification-reviewer` (read-only, same diff) — an additive voice that hunts over-engineering only. It judges **means, never coverage**: apply a cut only if coverage stays identical; it never flags a test, guard or edge case for removal, never reduces the Definition of Done, and cannot block. Its absence is never a gate failure.

**Production-readiness gate (on demand).** *Additionally* spawn the `production-reviewer` when production quality is in scope — the person asked for it ("make this production-ready", "ship to prod", "go live"), or `CLAUDE.md` / `NORTH_STAR.md` declares a production target. Not run on every phase by default. When it runs, it is a gate like any other.

### Step 5: Definition of Done
Walk `CLAUDE.md`'s four DoD items against this phase: validation gate (Step 2), every criterion has its proof (Step 3), one verdict per touched path (Step 4), a user path reaches it (below). A reviewer finding about docs, tables or counts is bookkeeping — drop it from the grade and say so.

**Reachability is shown by a run.** Item 4 is met when what the *Phases* table's *Makes live* cell names has been run through its real entry point: the route requested through the router, the job or command invoked, the screen opened in a browser. Cite the criterion's proof line that is such a run, or run it now and write `reached: <command or steps> · <what was observed>` beside the proof lines; a run that fails is a failed criterion. Besides a run, three outcomes meet item 4 and do not lower the headline:
- `lands in phase <N>` — the plan names the phase that makes it live.
- `no user path — <what the phase is>` — a phase that adds no capability (a refactor, tests, docs); its *Makes live* cell reads `none — …`.
- `not run here — <where it runs>` — a run the rule below forbids, one the plan's *Risks and decisions* gives to the person, or a route or job (never a screen) that cannot be started here; name what is missing.

Two outcomes do not meet it: a screen that cannot be opened and checked in a browser here — no browser, fixture, sign-in, seed data or server — stays `unverified`, never Ready (Step 3, `verifying-webapps`); and a capability nothing calls, with no later phase named to make it live, is `not reached`: inventory, not done.

Never run a deploy, a restore, a migration against a shared or production database, or anything else that is destructive or sends anything outside the repo, to fill this row: that run is the person's (golden rules 3 and 8). Every `not run here` goes on the card's *Not checked* line with where it gets run. These outcomes settle item 4 only: an acceptance criterion whose proof is that run is still judged by Step 3.

### Step 6: Write the review
Write `## Phase <N> — review` into `docs/progress/<feature>/progress-and-log.md` (no separate review file). **Lead with a plain-language report card** anyone can read, then the evidence below it. The template is an output shape, not observed results — fill every cell only from evidence actually obtained; a pending gate keeps **Overall: Not yet**.

```markdown
## Phase <N> — review

**Overall: <Ready / Almost / Not yet>**[ · Stopped — decision required, only while canon §5 has stopped the gate; replace it with the person's answer] — <what is done, what remains, one next action>. Ready means locally ready; nothing was released (`/release` is a separate, asked-for step).

**Checked:** <the behaviours proven, in plain words — e.g. valid request, expired link, reused link>. **Not checked:** <what no evidence covers yet and where it gets checked — e.g. delivery through the real email provider, in staging — or "nothing">.

| Gate | Result | One line |
|------|--------|----------|
| Validation (typecheck/lint/test) | green / `baseline 12 → 9` / `4 failing outside this change` / red | <command · exit> |
| <Critical-Path reviewer> (one row per touched path) | Ready A / Almost B–C / Not yet D–F | <link to verdict · `2 fixed · 1 refuted · 1 open · 1 known (plan Non-goals)`> |
| Acceptance criteria | <proven>/<total> | <each `AC-n: <test or command> · <result>`; list failed or unverified ones> |
| Least-confident probe | held / broke | <the declared line and what the reviewer found — or "no declaration"> |
| Reachability | ran <route/screen/job/command> / lands in phase <N> / no user path / not run here / unverified / not reached | <the run: command or steps · what was observed; or what the phase is; or where it runs>; deferred findings parked: <count> |
| Fixed without re-review | <n fixed · m refuted> | <`fixed: <file:line or range>[, …] — closes <reviewer> <finding path:line>[ + test <file>]` per fixed item; then `refuted: <finding> — <evidence>` per refuted one> |
| Gate ran | <N> runs · <M> re-runs | <as announced before dispatch>; where the lane runs Codex: `Codex: ran (code sent to OpenAI)` or `Codex: skipped (<reason>)` |
| Gate intensity | lean / full | <paths escalated to their own run, or "none"> |

**Top things to fix (in order):** <1–3 plain-language items with file:line, or "none">

[**Outside the plan's Files table:** <path> — <why the criterion needed it, or "no reason given">; …]
[*These files changed beyond the plan's list. Reviewers were asked whether each was needed; any that was not is under Top things to fix.*]

[**Older gaps found (not caused by this change):** <path:line> — <the gap, in plain words> (<reviewer>); … — *real, left for a later fix and not tracked anywhere else (ask `/go` to fix one now); they do not change this card's headline.*]

[**New risk:** <what this change starts doing, in plain words — e.g. "it now charges cards"> — I recommend <reviewer> on every future change like this. Add it to your Critical Paths? (recommended: yes)]

*Ask `/go` to explain any finding in plain words — or to just fix them.*
```

The *New risk* line appears only when canon §1's risk scan added a reviewer; on the person's yes, add the row to `CLAUDE.md`'s Critical-Path table naming that reviewer, edit shown — every route that writes this card does the same. The *Outside the plan's Files table* line, with the plain sentence under it, appears only when the review target lists a path that is not a row of the phase's *Files* table — or, with no review-target file, when a builder named such a file: set the two side by side when you write the card and give each such path the reason its builder reported, or `no reason given` — path first, ` — `, `;` between. The fast lane calls the line *Outside the brief's surface* and compares with the `Surface:` set. The *Older gaps found* line appears only when a reviewer filed a note marked as predating the change ("predates this change", or `security-reviewer`'s "predates the diff"); copy each one, path first.

**Every route.** This card closes every code gate — the reviewers canon §1 selects for a change before it is called done — whatever started the work. With no plan or brief, `<feature>` is a short slug for the change, the phase is 1, the acceptance rubric is the request as the person stated it, the Reachability row's path is the one the request names (Step 5 says what is run and what never is), and a row with no source says so; there is no table or surface to compare with, so the card carries no *Outside…* line; that one-phase record is created as `implement.md`'s *The one record* describes, and its top line becomes `Status: done` when the card reads Ready. Not this card: a plan review (one Plan Review Log row), `/release`'s Step 7 release card (the code gate its Step 1 runs itself does end in this card), `/audit`'s seats, or a review the person asked for with nothing to call done.

Before writing the card, self-check it: the **Overall** line is the first thing a reader sees; every *Top things to fix* item says where (file:line); and a person reading *only* the card knows exactly what to do next (the standing footer closes that loop — a card missing it fails this check). If any of the three fails, fix the card, not the standard.

A card that passes that self-check, and one that fails it — same review, opposite outcome for the person reading it:

*Good* — showing just the three self-check points (verdict leads, each fix names where, the footer gives a next move):
```markdown
**Overall: Not yet** — tests pass, but the login review found an account-lockout bypass that must be fixed before shipping.

**Top things to fix (in order):**
1. `auth/login.ts:42` — the password check runs before the rate limiter, so account lockout can be bypassed.

*Ask `/go` to explain any finding in plain words — or to just fix them.*
```
*Why it works:* a non-expert reads the tier first, sees exactly which line to fix, and knows their next move.

*Bad* — same findings, unreadable to the person who needs them:
```markdown
## Report card
code-reviewer: NEEDS CHANGES (auth path); security-reviewer: PASS; DoD nominal.
Recommend hardening middleware ordering and revisiting the token TTL invariant.
```
*Why it fails:* the tier a person acts on is missing entirely — replaced by reviewer jargon; no fix cites a file:line, and there's no next step.

Aggregate the card per canon §4 from the findings still open after the Medium/Low batch-fix, §6 items dropped: the worst open finding wins. Preserve each original report and verdict in linked detail; never rewrite a reviewer's verdict; an unrated CHANGE is Medium (once confirmed: fix, note on the card, no re-review), never High; each finding carries its canon §3 disposition. On a re-review after fixes, show the movement ("Not yet → Ready"). Put each reviewer's full report under the card as `### <reviewer> report` (that is the "link to verdict" the card rows point at). Then add this phase's column to the `## Field metrics` table at the end of the record — four rows:

| Metric | How to get it | 2.0 target |
|---|---|---|
| Docs per phase | the script below | ≤ 1 |
| Reviewer runs | the script below | 0 extra |
| First-pass headline | the Readiness tier in this phase's first reviewer report, before any fix | Almost or better |
| Wall-clock | `started` timestamp → Ready review timestamp | one session |

**The two computed rows come from a script, never from counting by hand.** Run `node .claude/scripts/field-metrics.js docs/progress/<feature>/progress-and-log.md <N>` when you write this review, and paste its two values as they are. *Docs per phase* counts new files under this feature's `docs/progress/<feature>/` folder since this phase's `started` line, committed or not, minus the record itself and any path an earlier column already names (stray files elsewhere under `docs/` are the person's folder-size check, not this metric). *Reviewer runs* reads the `## Review log`: a reviewer's first run in a gate is required, and so is the one re-run whose *Notes* starts `re-run: BLOCK open`, `re-run: High open`, `re-run: disputed` (a contested or unresolved finding) or `re-run: not carried`, and any run the person asked for. A later gate's first run counts as required only when its *Notes* starts `new gate: <what is new>` (canon §5). Every other run is counted as extra and named. A Codex cross-check is reported in the card's Gate-ran cell and never written as a Review log row; the script skips a row whose Reviewer cell names Codex. If the script is missing, Node is unavailable, or it prints `unknown (<why>)`, write `unknown (<why>)` in the cell. Never estimate the value.

Set the phase's *Status* cell in the master plan's *Phases* table to `Ready` only on Ready. This Ready section is the **proof of completion** a dependent phase gates on.

## Hard rules
- A gate's verdict exists only if the reviewer actually ran in a separate independent context (including a declared `general-purpose` fallback). Reporting a gate as passed without the run is fabricating the verdict, not reviewing.
- Ready requires: a clean validation gate **and** every acceptance criterion proven **and** one verdict per touched path with no open BLOCK, High or Medium **and** the Definition of Done met. Anything less is Almost or Not yet, per canon §4.
