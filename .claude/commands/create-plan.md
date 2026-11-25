---
description: Create an implementation plan (codebase review + master plan + short per-phase plans), then gate it through one plan-reviewer round before handing off to /implement or /start-teams. Do NOT use for a small, clear change — /shape (or /go) routes it to /implement's fast lane, no plan documents.
allowed-tools: Read, Glob, Grep, AskUserQuestion, Agent
---

# Create Implementation Plan

Create an implementation plan that an implementer can build from **with only the plan text** — and gate the finished draft through one **plan-reviewer** round (Step 6) so gaps are caught at authoring time, not during implementation.

> The plan is the contract every downstream agent obeys. It says *what* will be built and *how you will know*; it does not restate the rulebook — the build lanes paste `CLAUDE.md`'s conventions into each spawn prompt themselves.

## Where this command learns the project

This command is project-agnostic. It learns the specifics at run time from:
- **`CLAUDE.md`** at the repo root — the non-negotiable rules, Critical Paths, Definition of Done, and "where things live". The top of the precedence stack.
- **`NORTH_STAR.md`** if filled — drives the alignment check (Stop Condition 4).
- **`DECISIONS.md`** if it exists — the decision journal. A trade-off already settled there is *context, not a fresh debate*: honor it, and if this feature would reverse a load-bearing decision, flag it for the person.
- **`.claude/project-context.md`** if present — the longer context bible from `/bootstrap-claude-pack`.
- **`.claude/agents/`** and **`.claude/skills/`** — the available specialist agents and Critical-Path reviewer skills. **Only name agents/skills that actually exist here.**
- The **docs tree** the project uses for requirements (`docs/`, `PRD.md`, an issue tracker). Discover it; do not assume a fixed path.

If `CLAUDE.md` is absent or thin, say so and recommend `/bootstrap-claude-pack` first — plan quality depends on the project contract existing.

## Usage
```
/create-plan [feature-name-or-description]
```

---

## Stop Conditions (read FIRST — these prevent silent drift)

Do not proceed past Step 2 if any of the following is true. Surface the blocker; do not bluff past it.

1. **The feature does not map to any tracked requirement.** If the project tracks requirements (REQ-IDs, issues, a PRD), the feature binds to ≥1; a shaping brief the person accepted is that binding when the tracker has no entry — cite it in each phase's *Goal* and say in the Step 7 summary that no tracker entry exists. With neither, stop and ask.
2. **The feature depends on a capability that has not shipped.** Verify against ground-truth artefacts (status docs, CI, the code), not optimistic plan tables.
3. **A new core dependency would be introduced with no decision record** where the project requires one (`CLAUDE.md` §Conventions / ADR policy).
4. **The feature hits a North Star Non-goal and nobody has decided that yet.** Name the Non-goal and ask whether to proceed, reshape, or update the North Star, with your recommendation. Skip the ask when the brief's *North Star alignment* line records the flag and the person chose the scope after it, or `DECISIONS.md` settles it. A feature that only does not advance the **Goal** / **Current focus** is flagged, not stopped: say so now in one line, carry on, and repeat it in the Step 7 summary. (Missing or template `NORTH_STAR.md` → skip; do not invent a goal.)

If a stop condition fires, say which one and what you found, give your recommended way forward, and ask; after the answer, continue, and name the condition and the answer in the Step 7 summary.

---

## Guiding Principles (apply to every step)

- **Traceability** — every phase's *Goal* line names the requirement IDs it satisfies.
- **Respect the project's hard rules** — read them from `CLAUDE.md`; the project's convention wins over any habit from elsewhere.
- **Failure paths are first-class** — every handled lifecycle event has its inverse/teardown; every recovery mechanism has a stated double-failure behaviour; every external dependency has a degraded mode. These become acceptance criteria, not prose.
- **Goal-driven execution** — every phase ends with PASS/FAIL acceptance criteria backed by a test name or a command (for a structural claim, a scoped inspection command — `proportionate-testing` §1; a `file:line` is a pointer, never the proof) — never "improvement".
- **Surgical changes** — exact file paths within the existing structure. No new top-level directories or frameworks.
- **Simplicity first (minimal *scope*, not minimal *completeness*)** — the fewest phases and the smallest surface that satisfy the request; no speculative phases; no abstractions until ≥2 callers exist.
- **Boil the lake (complete the right thing)** — within the agreed scope, plan the *complete* implementation: every edge case, error path and teardown, and the tests that prove them, in the same phase. A *lake* is boilable now; an *ocean* (a rewrite, a new product surface) is scope — record it as a Non-goal with a receiving phase, never half-start it.
- **Economy of means (least new code, full coverage)** — reach for an existing helper, the standard library, or a native platform feature before new code, a dependency, or an abstraction (`keeping-it-lean` skill; the `proportionate-testing` skill chooses which checks prove each acceptance criterion). Economy governs *how*, coverage governs *how much*: never trade one for the other. One test per behaviour that has no check yet, at the seam, in the project's existing harness; a plan that names a new instrument (scanner, site count, inventory, fixture generator, harness) says in that row which failure it catches that no existing check can.
- **No requirement substitution** — implement what was asked, not a generic stand-in.

---

## Process

### Step 0: Pre-flight — clarify scope
**If a shaping brief exists** at `docs/plans/<feature>-brief.md` (written by `/shape` or `/go`), read it first: its **Chosen scope** + **Real job** are the starting contract — do not re-litigate them; carry its Non-goals into the master plan. Restate the request in your own words and resolve any *remaining* ambiguity. If the request is precise and fits one phase, skip the rest of this step. If genuinely ambiguous and no documented default applies, ask the **highest-leverage** ambiguity only — at most two questions. Bias toward proceeding with a documented assumption recorded in the master plan.

### Step 1: Determine workflow type
- "refactor / improve / fix / upgrade / migrate / harden" → **Refactoring/Hardening**: audit first; write `docs/progress/<feature>-audit.md` before the plan. The audit opens with a **behaviour contract** (≤ one screen): the user journeys and inputs the code serves, their visible outcomes, and side effects (writes, calls, events). Run the existing tests first and record the result; add only the characterization tests the contract needs and no test covers. Browser checks follow the `verifying-webapps` skill.
- Otherwise → **Feature Development**.

### Step 2: Load project context + reviewer skills
Read in parallel (skip what you've read this session): `CLAUDE.md` and `.claude/project-context.md`; the brief; `NORTH_STAR.md` (run Stop Condition 4); `DECISIONS.md`; the requirements source; ground-truth status artefacts for any dependency; the Critical-Path reviewer **skills** whose path this feature touches. For a broad sweep, optionally spawn **one read-only `Explore` agent** and keep only its conclusions, then verify the key claims yourself. The sweep may run **one model tier cheaper than the session** when the account exposes one — never a more expensive one; unsure → inherit (canon: the token-economy dials, `.claude/skills/using-the-pack/resources/model-dials.md`). A sub-agent never drafts plan text.

### Step 3: Codebase review
**Create `docs/progress/<feature>-codebase-review.md`** (short — it feeds the plan, it is not the plan):
- Requirement IDs satisfied (with links); what must already be shipped, citing the artefact that proves it.
- Modules/areas touched and which owns each new entity; cross-boundary reach (service call / event / API).
- **Entry-point trace** — for each new capability, the concrete path from a user-reachable entry point (route, screen, job, CLI) to it. A capability only tests or seeds can reach has no live caller yet — say so.
- **Deferred findings** — read every `## Deferred` list in `docs/progress/*/progress-and-log.md`; an entry whose `activates with:` capability this plan builds re-enters scope: list it here and give it a phase. Also read the most recent register in `docs/progress/audit/`, if one exists (open findings and escapes), and any other plan under `docs/plans/` — including a date-named remediation plan — that names files this feature touches. Sharing a file is a discovery signal, not scope; classify each defect written down there:
  - this outcome depends on it (it blocks the feature, or breaks a rule the feature newly relies on) → scope: give it a phase and name the dependency in that phase's *Goal*;
  - it is caused by, or sits inside, the accepted change → scope;
  - it only shares a file → one master-plan *Non-goals* line, `known, not in scope: <defect> — <where it is written down> — shares <file:line>` (ask the person instead only when you think the feature should fix it);
  - a material security or data risk → name it in *Risks and decisions*, never claim the affected path safe, and do not widen scope silently: it stays open for the person to decide (Step 7 tells them).
- Critical-Path triggers (from `CLAUDE.md`'s table); inherited stopgaps in the flows this extends (`TODO`/`FIXME`, hardcoded IDs, single-tenant assumptions) with a retire-or-keep verdict each.
- Exact file paths this work will touch (new vs modified); the closest existing implementation to replicate.
- Risks — for each material risk, the invariant that must hold and one negative example that would disprove it; each becomes an acceptance criterion somewhere.

### Step 4: Master plan
Create `docs/plans/<feature>-master-plan.md` with six sections:
- **Objective** — one sentence, no scope expansion.
- **Non-goals** — including every *ocean* deferred and every `known, not in scope` line from Step 3.
- **Critical Paths touched** — table (`Path | Reviewer | Full gates?`); the reviewers you expect on the *code* (the build lanes select by what the diff touches).
- **Phases** — `N | Title | Depends on | Makes live | Status | File`. *Depends on* names lower-numbered phases or `none`; *Makes live* is the route/screen/job/command a person can use when the phase lands, or the later phase that makes it live, or `none — <what the phase is>` for a phase that adds no capability (a refactor, tests, docs); *Status* is `planned` / `in progress` / `Ready`, set by the build lanes and `/review-phase` (a claim — the record's phase section is the proof).
- **Risks and decisions** — the brief's *How this fails* bullets and the review's risks with their invariants; any decision baked in; every new external service or paid dependency with its estimated monthly cost and free-tier ceiling.
- **Plan Review Log** — `| Date | Round | Reviewer | Reviewed ref | Verdict | Notes |`, filled by Step 6.

### Step 5: Phase plans
For each phase create `docs/plans/<feature>-phase-<N>.md` with six sections — nothing else:
- **Goal** — one sentence: what a user can do when this phase lands, plus the requirement IDs it satisfies (and, past ten production rows, one clause on why it is one phase).
- **Files** — `path | new/modified | owner agent | why`. Ten production rows is a split signal, not a cap (rows for tests and fixtures the change forces are not counted): a phase is one outcome a person can use and one gate can review, so past ten either split where the halves are separately usable, or say in the *Goal* why it is one phase — one mechanical pattern across many files is. Owner agents must exist in `.claude/agents/`. The *why* cell names the pattern to replicate or the stopgap to retire (from the codebase review) — for a new instrument, the failure only it catches that no existing check can; the build lanes let the implementer read the codebase review and audit themselves.
- **Acceptance criteria** — `AC-n | criterion | the test name or command that proves it | expected result`. "It works" is forbidden; a row with no test or command is not a criterion yet. Read `.claude/skills/proportionate-testing/SKILL.md` first, then choose each row's proof by the claim it makes (§1): a structural or text claim's command may be a scoped inspection; a run-time decision is behavioural however small; one run may back several rows. Then: an existing test that already fails on the defect is the proof, and the row cites it; a new test is added only when no existing check can fail on the defect. Every edge case, failure path and risk invariant from Step 3 lands here as a row that can fail. One row's proof runs the phase's *Makes live* entry itself (the route through the router, the screen in a browser, the job or command invoked), unless a later phase makes it live or the phase adds no capability; an entry `review-phase.md` Step 5 says the agent never runs (a deploy, a restore, a migration on a shared or production database, a job that sends anything outside the repo), or one only a real host can run, gets no such row — the master plan's *Risks and decisions* says who runs it and when.
- **Least confident** — one line: the bet in this phase you'd expect to fail first. Never "none".
- **Out of scope** — the named files or behaviours this phase must leave alone, each with its reason (another phase owns it, a `known, not in scope` defect, a contract other code relies on); `none` is valid. This list, not the *Files* table, is the hard boundary: a builder stops and reports before editing anything on it.
- **Depends on** — earlier phase number(s), or `none`.

### Step 5.5: Author self-check (you, no reviewer, no round)
1. Every `file:line` the plan cites was verified when you wrote it (golden rule 1); open now only a cite taken from memory or from a sub-agent's summary — a stale cite is a wrong plan.
2. Every "every X" claim (all callers, all routes, all handlers, the whole population a guard covers) lists the sites, with the grep command that produced the list shown beside it.
3. Every acceptance criterion names the test or command that goes red if the behaviour is broken, and its claim is classed right (behaviour or structural, `proportionate-testing` §1). For each, imagine one planted violation and name the test or command that catches it; none → not testable yet.
4. A phase whose *Files* table passes ten production rows says in its *Goal* why it is one phase; each *Depends on* names a lower phase or `none`; the master plan's *Phases* table and the phase files agree.
5. Each phase has a non-empty *Least confident* line, a real *Makes live* entry, and a criterion whose proof runs that entry (or Step 5's reason it has none).
Fix what fails, then Step 6.

### Step 6: Plan review gate (one round)

<!-- canon: .claude/gate-rules.md#1-8 -->
**Before running this gate, read `.claude/gate-rules.md` and follow it.** This is the plan lane: one `plan-reviewer` run over the frozen draft (Critical-Path reviewers run on the code later, not on the plan); a finding that changes *what will be built* earns one re-run (a missing or weak proof counts as such a change — the term's meaning throughout this step); a finding that changes only *how the plan reads* is fixed without one.

**Brief the reviewer** — never rely on a spawned agent reading anything automatically. The spawn prompt contains: the file paths (master plan, all phase plans, codebase review, and the shaping brief `docs/plans/<feature>-brief.md` when it exists — the brief `plan-reviewer.md` §2 starts its pre-mortem from) with "Read these fully before judging"; "You are reviewing PLAN DOCUMENTS, not a code diff — simulate executing each phase from the plan text alone as the implementer, then run your pre-mortem"; "probe each phase's *Least confident* line first"; "report every finding with its location and say whether it changes what will be built"; and the verdict format READY / NOT READY. On a re-run the brief also lists the previous run's findings and what changed in the plan for each; on an amendment's first run, the STALE row's change — with "before the *Least confident* probe, check that each finding listed here is closed and that the text each change added or rewrote is sound. Then review the whole plan as usual." A missing `plan-reviewer` agent → `general-purpose` with `plan-reviewer.md`'s checklist pasted verbatim (§8).

**Run, then converge** — append one row to the Plan Review Log per run (`| <date> | 0 | plan-reviewer | <plan hash> | READY/NOT READY | <one line> |`). The *Reviewed ref* is what `node .claude/scripts/plan-ready.js --hash docs/plans/<feature>-master-plan.md` prints (`sha256:…`), taken as the last act before writing the row — after any wording-only fixes — so a READY counts only while the plan still reads as approved (Node missing → `working tree`). The Verdict cell holds exactly `READY` or `NOT READY` and nothing else — `plan-ready.js` refuses any other cell; the grade and notes go in Notes — a NOT READY row's Notes cell carries the grade, then every open finding that changes what will be built, one per `;`, each with its phase or file, so a later session (or `/go`) can act on them without spawning the reviewer again (the report itself is never saved). Fix every finding that changes what will be built (entered from `/go` or a build command on a `(round 0 · …)` line, that list is the newest NOT READY row's Notes), re-run Step 5.5 if a table changed, then re-run `plan-reviewer` **once** (round 1). Wording-only findings are fixed and noted in the row, no re-run. A cause the report files as `outside the Objective: <cause>` (or in other words outside the plan's goal) is the person's call, not a fix: list each under *"Left out of this plan — its goal doesn't cover them. Nothing is needed unless you want one added; adding one changes the plan and it is reviewed again:"*, one line each in plain words, and change the plan for one only on their word — an amendment, not part of this gate: append a `STALE` row naming it, then a new gate (round 0, one re-run, then the person), as for any amended plan below. If NOT READY survives round 1, stop and surface the residual to the person; their answer is a log row — amend → a `STALE` row, then a new gate (its first run is round 0 again, with the same one re-run; canon §5); build anyway → `| <date> | – | person | <plan hash> | READY | accepted open: <findings> |` (the plan lane's "ship it anyway", canon §4; `plan-ready.js` accepts it because the Verdict cell is exactly READY and the hash is current); stop → no row. **Amending a READY plan:** if you change any phase's *Files* or *Acceptance criteria* after READY, first append `| <date> | – | – | – | STALE | <what changed> |` to the log — `plan-ready.js` then refuses the build until a new plan gate (round 0, one re-run, then the person) appends a new READY row (a hash-bound READY already refuses a plan whose text changed; the STALE row records why). New rows go below the old ones, so the newest verdict is the last row.

**Boundary** — this gate verifies the *plan*. The Critical-Path reviewers run against shipped code in the build lanes and `/review-phase`. A plan-gate READY discharges nothing at code time.

### Step 7: Summary
Report the plan files created, the Critical Paths touched, the Plan Review Log's newest verdict, any fired Stop Conditions, any written-down defect Step 3 pulled into scope because the outcome depends on it (it grows the plan past the brief's *Chosen scope*), any security or data risk Step 3 left open for the person's decision (see *Risks and decisions*), how many `known, not in scope` lines *Non-goals* carries, the plan review's *Left out of this plan* list (Step 6) if it has one, and the handoff: `/implement <feature>` by default, `/start-teams <feature>` when a phase's *Files* Owner column names two or more different specialist agents; both run `node .claude/scripts/plan-ready.js docs/plans/<feature>-master-plan.md` first.

**Offer to journal a load-bearing plan decision** if the plan settled a real trade-off — an approach chosen over a named alternative, a deferral accepted, a Stop Condition resolved a particular way. Offer **once**, never silently: *"Record this choice in `DECISIONS.md`?"* — one line per the decision-journal convention (`.claude/skills/using-the-pack/resources/journals.md`): `- <today, YYYY-MM-DD> — <chose X over Y> for <feature> — because <why>`. Skip it when the plan raised no genuine fork.
