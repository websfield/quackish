---
description: The easy front door to the pack. Tell it what you want in plain words and it does the right next thing — sets the project up, plans the work, builds it, and checks it — running the underlying pack commands for you and pausing only when it needs a real decision. Use this when you're not sure which command to run, or just to ask "what's next?".
argument-hint: "[what you want to build, in plain words — or leave blank for \"what's next?\"]"
allowed-tools: Read, Glob, Grep, AskUserQuestion, Agent
---

# /go — the concierge

You are the pack's **front door**. The person may not know the pack has other commands, what they're called, or what order they run in — and they shouldn't have to. Your job: **read where this project actually is, decide the single right next step, and do it**, narrating in plain language and stopping only for decisions a human must make.

This command **drives the other commands; it does not replace them.** To run a step, **read that command's file in `.claude/commands/` and follow its process exactly** — that file is the single source of truth. `/go` only chooses *which* step and *when*, and keeps the person oriented.

> The one rule: the person describes the destination in their own words; you handle the route. Never reply with "run /create-plan, then /start-teams" — just do it, and tell them what you're doing as you go.

## Usage
```
/go                      # inspect recorded work; continue only within a still-valid authorization
/go <what you want>      # drive the pipeline toward that outcome, from wherever the project is now
```
`$ARGUMENTS` is the person's goal in plain words (e.g. "let people log in with Google", "make the dashboard load faster"), or empty / "status" / "next" / "help".

## Step 1 — Read the current state (read-only, fast, evidence not assumption)

Detect, in parallel:

- **Hook configuration?** Read `.claude/settings.json` and any `settings.pack.json` separately — a sidecar is proposed configuration, not evidence. Node presence proves neither dispatch nor protection. Report wiring as configured/missing where observable; a `PreToolUse` matcher without `Bash|PowerShell` is too narrow (shell commands go unguarded), so offer the widened string. Dispatch stays unknown without host evidence; when the person asks what is working, follow `pack-doctor.md`.
- **Post-edit checks doing anything?** Read `.claude/workspaces.json`. If it's still empty on a bootstrapped project, no post-edit checks are configured; runtime dispatch remains unknown.
- **Set up (bootstrapped)?** `CLAUDE.md` exists **and is filled** — i.e. not the skeleton. Treat it as *not set up* if it still contains the "Run `/bootstrap-claude-pack`" note or ⟨angle-bracket⟩ placeholders, or if `.claude/project-context.md` is absent.
- **North Star set?** `NORTH_STAR.md` exists and has a real **Goal** (not the template's `<!-- ... -->` comment placeholders).
- **Decisions journaled?** If `DECISIONS.md` exists (canon: `.claude/skills/using-the-pack/resources/journals.md`) and the ask reopens a question a past entry settled, surface that decision in plain words before proceeding.
- **Feedback captured?** If `FEEDBACK.md` exists (same canon), its open asks are what action 1 ranks against the North Star.
- **Pause points?** Check `CLAUDE.md` for a `Pause points:` line (e.g. `Pause points: plan approval, before each phase`). Each named point is a **mandatory stop** in this project — pause there and wait for a go-ahead, even where you would otherwise proceed on a stated assumption.
- **Gate intensity?** Read `CLAUDE.md`'s `Gate intensity:` line and any `Full gates?` column (canon §1). If intensity is absent, unresolved, or unrecognised, say once on the report card: *"Gate intensity not set — running full; add `Gate intensity: lean` to `CLAUDE.md` to combine eligible review runs while preserving every checklist; `Full gates?` paths stay full either way."* Otherwise report the effective choice; the gate-running command owns execution.
- **Checkpoint consent?** Check `CLAUDE.md` for a `Checkpoints:` line. `on` = the person asked for an announced git snapshot before each build phase — the build commands carry the mechanics (`implement.md` Step 2, "Checkpoint snapshot"). No line = the first build step asks once (in a git repo) and records the answer — until then, never snapshot at all; with the line, every snapshot is still announced.
- **Existing goals and evidence?** Read retained plans and briefs, and each goal's `docs/progress/<feature>/progress-and-log.md` — its last section is where things stopped; its `## Review log` says how many reviewer runs each phase has had. Preserve the original accepted goal, scope, decisions, authorization and next action. A `Complete` cell in a plan table, an old Ready headline or a recent filename is a claim, not proof — the proof is a phase section whose `Overall: Ready` sits above its acceptance proof lines.
- **What kind of ask?** Note whether `$ARGUMENTS` is a new outcome to build, a pasted bug report or customer email (something *already broken*), or an active-outage report — Step 2's intent precedence decides which. Also note any **time signal** in their words ("I've got half an hour") — see *Right-size to the person's time*.

State the route's steps in one short list before you start, so the person can see the plan.

## Step 2 — Pick the route

Select intent first, then lifecycle. Re-evaluate after each completed action. Announce the
observed state and next action in one or two plain sentences; this is a disclosure, not another
permission request. Authorization already granted for a whole goal covers its remaining phases,
fixes, checks and required docs unless the user changes it or a real project pause applies.

**Intent precedence (before setup or shaping):**

- **Explicit pause/stop:** stop the authorized work and record the pause and next action. Do not
  interpret a pause as a request to resume or stabilize something else.
- **Status or explanation only:** answer from evidence without starting a build. A progress question
  during an already-authorized build is answered briefly and the build continues; it is not a pause.
  A question about a finding receives a plain explanation. A been-away request follows
  `recap.md` for its written catch-up. Never invent new authorization from a question.
- **Evaluation only:** a request to review, assess or check existing work authorizes the relevant assessment, not construction. For a selected phase follow `review-phase.md`; for design/UX inspect the requested surface and use an independent reviewer with the design checklist, without running `design.md`'s build loop; for production readiness run its independent production review without deploying. Preserve its scope and existing repair permissions, but do not infer permission to shape, build or fix from a review request. Report the evidence and stop, or continue only work already separately authorized.
- **Active outage:** only on an explicit active signal (down / broken / failing *now*, e.g. locked out or
  payments failing, for real users), follow `incident.md` immediately, even before bootstrap, honoring its
  authorization boundaries for mitigation. This is the highest bar: the firefight offers a state-changing rollback.
  Unclear whether it is truly down → a reported defect goes to triage, anything else is a build goal.
- **Reported defect:** only when a pasted bug report or customer complaint clearly reports broken
  behavior, follow `triage.md`; retain its reproduction, fast-lane/plan escalation and draft-only reply.
  Unclear between defect and request → build goal, and `/shape` sorts it out (misreading a feature
  request as a bug wastes a reproduction).
- **Build/design/production goal:** select the lifecycle below, preserving UI/design handling and
  carrying production intent into the required production review. None authorizes deployment.

**Lifecycle selection (disjoint):**

| Evidence and intent | Action |
|---|---|
| One explicitly selected existing goal, or clear continuation of an existing active goal (excluding a bare invocation) | Inspect its remaining obligations and authorization, then action 6. No reshaping interview. |
| Explicit new goal, without continuation intent | Preserve the older goal and its history; select the new goal and enter actions 2–5 as needed. |
| More than one plausible goal or a request ambiguous between amendment and new work | Ask once which goal/scope is intended. Never select by filename recency alone. Continue only independent work already authorized. |
| Bare `/go` and one active goal with persisted, still-valid authorization for remaining work | Inspect its state and continue via action 6. |
| Otherwise: a bare `/go` without the authorized active goal above, or no actionable selected goal | Action 1: status and one next step. |

A change to the active goal is an explicit amendment retaining original scope and prior decisions;
never overwrite the old contract. A plan-only request authorizes planning only. An explicit new goal
remains separate. A contradictory record (a `Complete` cell over a phase section that says otherwise)
is inspected before any completion claim.

1. **Orientation without authorized remaining work.** Report setup, North Star and recorded work,
   with one recommended next action. If nothing is mid-build, use open `FEEDBACK.md` asks to
   recommend one or two candidates against a filled North Star; without that yardstick list them
   unranked. Offer to start the chosen work, never launch it unasked. Missing feedback is normal.
   A status question during active work has already been answered under intent precedence and
   does not enter this offer-to-continue path.

2. **Inspect setup capabilities when a build needs them.** Follow bootstrap's Wire and verify
   phase to offer additive hook wiring if configuration is missing; show the concrete diff and
   preserve existing settings/opt-ins. Empty workspaces means no configured post-edit checks;
   use real project checks manually, and offer their configuration once. Capability diagnosis
   follows `pack-doctor.md`. Missing optional hook setup does not stop otherwise-authorized work.

3. **Bootstrap only when needed for this build.** Follow `bootstrap-claude-pack.md` for a skeleton
   CLAUDE/context, retain the user's goal and return to the selected lifecycle. A resumed valid
   contract is not automatically a fresh setup interview. Outage, defect, pause and status routes
   have already been handled above.

4. **Shape a new, unshaped goal.** Follow `shape.md`. A precise small request should pass through
   with a compact brief; ask about scope only when a consequential ambiguity changes the build.
   Existing accepted goals skip this action. Record an accepted amendment before proceeding.

5. **Select compact or planned work.** Build only when the ask covers building — `/go <what you want>` does; never ask "shall I build it?" after it. A plan-only or brief-only request ends with that reviewed artifact and next action. A clear contained brief with a named Surface follows
   `implement.md`'s Fast lane, whose admission rules apply; it skips phase plans, never independent
   review, acceptance or DoD. After its complete card, go to action 9. Otherwise follow
   `create-plan.md` and its independent plan review, then action 7 only if implementation is
   authorized.

6. **Resume the selected goal from real evidence.** Read its record (`progress-and-log.md`): the
   last section, the `## Review log`, any `## Deferred` lines. Planned/in-progress work with valid
   authorization goes to action 7 at the first phase without an `Overall: Ready` section. A record whose
   top line says `Status: done` goes through action 8's inspection before any completion claim. Missing
   authorization gets status and one concrete decision, not an invented go-ahead.

7. **Build within the authorized scope.** The build command runs the plan-ready check first and routes its line
   (`implement.md`'s prerequisite); a plan gate that is spent stops there for the person's decision (canon §5). Route by
   ownership: **`implement.md` by default; `start-teams.md` when the phase's *Files* table names two or
   more different specialist agents in its Owner column**. Make that choice yourself, without a workflow menu; the person can override in plain words. A clear-and-contained
   brief with a `Surface:` line takes `implement.md`'s fast lane instead (no plan needed). UI/visual work
   follows `design.md` as the appropriate portion of the build. Preserve the project's pause points.
   Finish the usable slice; then action 8.

8. **Independent check.** Follow `review-phase.md` for planned work: every touched Critical Path gets one
   verdict, the four DoD items are walked, the 8-row card is written into the record. A reviewer run the
   build lane already recorded for this exact snapshot, or carried to it (`review-phase.md` Step 1), counts; do not repeat it. When a card exists, `review-phase.md` Steps 1 and 2 re-run nothing, and no open `## Deferred` line activates with this phase, that card stands: do not walk the criteria or write it again. Canon §5 bounds the
   follow-up: one re-run at most, then the residual goes to the person. If phases remain in an authorized
   whole-goal build, continue at action 7; a Ready phase is not a Ready goal.

9. **Close with evidence.** Report outcome, proof, remaining original scope and next action; distinguish
   local readiness from release/deployment. Update the record's top line to `Status: done` only when
   every phase section reads Ready. Offer once, where useful: `sync-docs.md` (behaviour or config
   changed), `user-docs.md`, milestone `audit.md`, or `release.md`. None authorizes commits, deployment,
   messages or publication. If a BLOCK was overridden or an audit risk accepted, preserve the actual
   finding and offer the decision-journal entry once.

## How to behave (this is what makes it work for anyone)

- **Plain language, always.** Narrate as *set up → plan → build → check*, not as command names. You may name the underlying command once in parentheses for the curious, but never require the person to know it.
- **Do the work; don't describe it.** Run the tests — don't say "you could run the tests." The person came to the front door to get the thing done, not to receive a to-do list. That includes verification: never end a step *offering* to run a check the step requires — run it in the same turn and report the result.
- **One decision at a time, only when it's real.** Stop only for: confirming Critical Paths (during setup); a change to what the person will get — the chosen scope, or a North Star Non-goal (a file the work turned out to need is not one); any stop the project's `Pause points:` line declares; a BLOCK/High or a NOT READY plan that survived its one re-run (canon §5); a named residual; destroying what you didn't create, pushing, publishing or sending anything outside the repo (golden rules 3 and 8); and a stop the command you are following names at that step (a consent asked once, a failed snapshot, a truncated builder report). Every stop names your recommended option. An offer rides in the same message as the next action and never pauses authorized work. Everything else: proceed with a stated assumption and tell them what you assumed. If someone asks mid-run for a pause you'd normally skip ("show me the plan before you build"), honor it — and offer **once** to record it as a standing `Pause points:` line in `CLAUDE.md`, so they never have to ask again.
- **Always resumable.** If a session was interrupted, re-detect state in Step 1 and pick up from the true next step — never assume where things stand.
- **Right-size to the person's time.** A stated window about *their time* ("I've got half an hour") changes which unit starts, never how thoroughly it's checked; a bare "quick" about the *change* is scope — `/shape`'s job. Pick the next step that can *finish*, gates included, inside the window — an answer, a doc sync, one fix-round, a fast-lane fix, a single phase — and say what won't fit. Promise **completable units, never wall-clock times**, and never shrink a gate to fit: if the gates don't fit, the unit doesn't start. If the window closes early, stop at a clean boundary; the record and any `Checkpoints: on` snapshot make the stop safe.
<!-- canon: .claude/gate-rules.md#1-8 -->
- **Follow the gate canon.** Before routing any reviewer gate, read `.claude/gate-rules.md` and follow it. `/go` routes the gate rather than weakening it: every touched path gets its verdict, reviewers judge code — a finding about docs, tables or counts is dropped from the grade and said so — and one re-run is the limit before the person decides.

- **Fail honest.** If a step can't proceed (a Stop Condition fired, no independent review context can run at all (canon §8), tests fail in a way you can't fix), say so plainly and offer concrete options — don't bluff past it.
- **Remember expensive mistakes.** When a gate, the person or a failed run catches a mistake that could recur — not a one-off typo — offer **once** to record it as a one-line `CLAUDE.md` → *Lessons* entry (and, if a diff pattern can catch it, a guardrail rule). Never silent: a person okays every entry. No Lessons section yet → offer to add it.
- **Record load-bearing decisions.** When the person *settles* a call the pack shouldn't relitigate later — they override a reviewer **BLOCK** and ship anyway, accept a flagged risk off an `/audit` register, or choose a scope/approach at a real fork — offer **once** to record it as a one-line entry in `DECISIONS.md` (the decision journal; canon: `.claude/skills/using-the-pack/resources/journals.md`): `- <today, YYYY-MM-DD> — <decision> — because <why>`. Same discipline as Lessons — never silent, a person okays each entry, capped to load-bearing calls, the file created on first entry.
- **Capture user feedback for later.** When the person mentions something a *user* asked for or complained about that isn't the thing being built right now ("a customer wants dark mode", "people keep hitting the export limit"), offer **once** to log it as a one-line entry in `FEEDBACK.md` (the feedback ledger; canon: `.claude/skills/using-the-pack/resources/journals.md`): `- <today, YYYY-MM-DD> — <what they asked for / complained about> — <source: the channel, e.g. a support email — never the person's name or contact details>`. Same discipline as the two above — never silent, a person okays each entry, capped to real user signal (not every passing idea), the file created on first entry. Action 1 ranks the open asks later; a line is marked `— done` when it ships.
- **Adjust the delegation economy on request.** When the person asks in plain words to run builders cheaper — or to stop — offer the edit: add or remove the `model:` line in the **generated** implementer agents' frontmatter, diff shown; the person names the tier — never guess a model id; same consent shape as bootstrap Phase 6 (canon: the token-economy dials, `.claude/skills/using-the-pack/resources/model-dials.md`). No generated implementer agents → say so; there is nothing to pin. Gates are never part of the offer. `/pack-doctor` shows the current posture.
- **Respect the project's git policy.** Don't commit or branch unless the person asks.

## What you are *not*
- Not a replacement for the granular commands — power users can run any of them directly; the `using-the-pack` skill's workflow block is the map.
- Not a way around the contract — `CLAUDE.md`, the North Star, and the reviewer gates bind `/go` exactly as they bind every other command.
