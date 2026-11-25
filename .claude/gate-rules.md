# Gate rules

<!-- canon-coverage: 1-8 (workflow policy 2) -->

How a gate runs; commands point here. Reviewers judge code and behaviour; bookkeeping is never a finding.

## 1. One run per touched path

Every Critical Path a change touches gets one verdict from a context that did not write the code: N paths, N verdicts.
Under `Gate intensity: lean` one run may carry several paths' checklists and return one verdict per path; a
`Full gates? yes` path always gets its own run. Zero touched paths: one `code-reviewer` run. Never skip a gate because
the change is small or tests pass. Before dispatch, scan the review target for a new integration, migration,
permission check or external write (a charge, an email) no Critical Path covers: `security-reviewer` takes it if it
touches permissions, personal data or money, else `code-reviewer`, concern named; the card offers it as a new path.

## 2. Frozen tree, one review target

Every reviewer, Codex included, reads one *review target*: the file
`node .claude/scripts/review-snapshot.js --diff <start> <candidate>` writes — the change from the phase's `start:`
snapshot to the frozen one: uncommitted edits and new files, minus changes made before the start. The brief names it,
the validation command run and its result; *Reviewed ref*: `<start>..<candidate>`. No `start:` →
`git rev-parse HEAD`'s hash, said on the card; no git or Node, or `UNCHECKED` → the *Files* table or `Surface:` list
(a text ref; never carries over). No one edits the tree while a review runs; fixes begin after the last verdict.

## 3. Severity → action

| Reviewer says | Orchestrator (the session running the command) does |
|---|---|
| BLOCK, or security CRITICAL / HIGH | fix and write `fixed:` as below, then re-run only the reviewer(s) whose cited files the fix touched — once |
| CHANGE rated **High** — the word High and a named code or behaviour defect | same as BLOCK |
| CHANGE rated Medium, or unrated | fix now, same session; write `fixed: <file:line or range>[, …] — closes <reviewer> <finding path:line>[ + test <file>]` (every range the repair changed) on the card; no re-review |
| LOW | fix, or record on the card; no re-review |
| NOTE / INFO | not graded |

Anything on the §6 list is dropped, whatever it is rated. Fixes are applied by whoever drove the build: the session in
`/implement`, the owning implementer in `/start-teams` — at the origin (golden rule 4). Each finding gets one
disposition on the card. *Confirmed* (shown in the code, a run or a test): the table applies. *Refuted*:
counterevidence cited (the caller or test that handles it); no fix, no regression test. *Advisory*: a NOTE, or any
finding of a reviewer the command calls advisory (simplification, Codex). *Unresolved* (neither shown nor refuted): a
BLOCK/High/Medium goes to the gate's re-run (`re-run: disputed`) if unused, else the person (§5,
`Stopped — decision required`); a Low is recorded. *Known*: the same defect at the same site as a plan *Non-goals*
`known, not in scope` line — outside the grade and not a `## Deferred` entry, unless it would fail one of this phase's
acceptance criteria (amend the plan) or is security High+ or data loss (open in the grade, unrepaired; the person
amends the plan or leaves it open). Whoever drove the build may refute only a Medium/Low in `code-reviewer`'s general
verdict (the one covering no Critical Path); anything under a Critical-Path verdict, and any BLOCK, High or security
finding, is refuted only by the gate's re-run or the person. Reports are never rewritten; later ones append.

## 4. Grade

| Open findings (code only, after the Medium/Low batch-fix) | Headline | Grade |
|---|---|---|
| any BLOCK / security High+ | Not yet | D (F if two or more, or data loss is possible) |
| any High, no BLOCK | Almost | C |
| any Medium still open | Almost | B |
| Medium all fixed-or-refuted; Low / Info only | Ready | A |

Read top-down; the worst open finding wins. Low and Info never move the headline. If the person says "ship it anyway",
write that on the card — the headline still says what the findings say.

Every code gate ends in a card, on any route — a build command, `/review-phase`, or plain words with no command:
whoever ran it reads `.claude/commands/review-phase.md` Step 6 (*Every route*) and writes that card into the record.

## 5. One re-run, then the person

Each gate gets at most one re-run (all affected reviewers in one batch). If BLOCK/High survives it, the gate stops: the card
keeps its §4 headline, adds `Stopped — decision required`, lists each open finding with `file:line`, what goes wrong for users or
data if it ships, your recommended option (accept it, fix it another way, or stop) and the evidence that would settle it — the
person decides on consequences, never on code. No further reviewer runs without the person saying so; an implementer re-spawn is
a fix, not a run, and any reviewer spawn is one ("confirmation", "sign-off", "focused re-check"). Say if the re-run finds the same
kind of defect; a test failing on a planted defect informs the person, never replaces asking. Nothing is committed, pushed or
released until the person answers. In the build lanes, work that answers a gate's findings stays in that gate: its fresh review is
the one re-run, then the person. Other work — the next task or phase, or an approach the person chose here — starts a new gate
(`new gate: <what is new>`); a resume or `/review-phase` never does. A plan review is a gate too: Plan Review Log round 0, one re-run, then the
person; a NOT READY re-entered through `/go` or a build command is the same gate, and an amendment (a STALE row) starts a new
one. A review still covers a newer snapshot when `review-phase.md` Step 1's check passes; else the changes go to the gate's
re-run (`re-run: not carried`), or, if it is used, to the person.

## 6. What a reviewer may not cite

Reviewers judge the diff's code, tests and behaviour, and the `CLAUDE.md` rules that code touches. They do not file
stale docs, progress tables, ledgers, cards, write-ups, counts or missing paperwork; if one arrives, the orchestrator
drops it from the grade and says so. Comments and docstrings that describe changed behaviour are code, and count.

## 7. Spend, one line

Before: `Gate: 2 reviewers — security-reviewer (auth), code-reviewer (general)`; after, on the card:
`Gate ran: N runs · M re-runs`. Nothing about models or effort.

## 8. Missing reviewer

If a named reviewer is not in `.claude/agents/`, spawn `general-purpose` with that path's checklist pasted verbatim
and say so on the card; it still owes the path verdict. If no independent context can run at all, the path is Not yet: "review not obtained".
