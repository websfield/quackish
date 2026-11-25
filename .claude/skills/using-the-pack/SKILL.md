---
name: using-the-pack
description: Use at the start of any session in a project that has claude-jig installed, or when the user asks how the pack / orchestration commands / guardrails / reviewer gates fit together, or "what do I do now?". Maps the /go front door and the workflow, the hooks, the records and the reviewer gates, and indexes the pack's conventions.
---

# Using claude-jig

This project has claude-jig installed: generic commands, hooks and reviewer agents, plus `/bootstrap-claude-pack`, which tailors them to this repo. Before non-trivial work, read `CLAUDE.md` and `.claude/project-context.md` — the project's rules, Lessons and Critical-Path → reviewer map override generic habits. The simplest way to use everything is **`/go`**: if `CLAUDE.md` is still the skeleton or `.claude/project-context.md` is missing, the project isn't set up — suggest `/go`; if the person seems unsure what to do, point them at `/go`.

## The pieces

| Piece | What it does | Where |
|---|---|---|
| `/go` | **Start here.** Say what you want; it runs the right next step (set up → plan → build → check) and pauses only for real decisions. | `.claude/commands/` |
| `/bootstrap-claude-pack` | Tailors the setup to this repo: CLAUDE.md, North Star draft, guardrail rules, reviewers, Critical-Path skills. Once per project. | `.claude/commands/` |
| `/shape` | Finds the real job in a request and writes a brief; small clear asks pass straight through. | `.claude/commands/` |
| `/create-plan` | Request → master plan + six-section phase plans (~10 files each), gated by `plan-reviewer`. | `.claude/commands/` |
| `/implement` | Builds a plan yourself (no team) — the default build lane. Its **fast lane** ships a small clear change with no plan documents, same gates. | `.claude/commands/` |
| `/start-teams` | Same gates, with specialist agents — when a phase plan's Files table names two or more specialist owners. | `.claude/commands/` |
| `/triage` | Bug report → reproduce → fast-lane fix → **drafted, never sent** reply. | `.claude/commands/` |
| `/incident` | Prod is down now: stabilize first (rollback), diagnose, fast-lane fix, postmortem. | `.claude/commands/` |
| `/review-phase` | Independent check of a built phase; writes the Ready / Almost / Not yet report card. | `.claude/commands/` |
| `/release` | The act of shipping: changelog, migration/env checklist, rollback named before deploy, smoke test. Never deploys on its own. | `.claude/commands/` |
| `/design` | UI/UX: `DESIGN.md`, directions you pick, tool routing, verification. | `.claude/commands/` |
| `/sync-docs` | Makes the docs match the shipped code; never invents capabilities. | `.claude/commands/` |
| `/user-docs` | Customer help under `docs/help/`, gated by `outbound-truth`; never publishes. | `.claude/commands/` |
| `/recap` | One page after time away: shipped / stuck / decided / heard / the one thing next. | `.claude/commands/` |
| `/pack-doctor` | **Health check.** Not Claude Code's own `/doctor`, which checks the Claude Code install. Read-only probes of Node, hook configuration and the engines; host dispatch stays unknown without host evidence. | `.claude/commands/` |
| `/sync-pack` | Brings a newer pack's improvements into your customized files. | `.claude/commands/` |
| `/bootstrap-critics` + `/audit` + `/interrogate` | Whole-codebase audit: a read-only critic panel → one ranked risk register; `/interrogate` deep-reads one file. See the `auditing-with-critics` skill. | `.claude/commands/` |
| `/shortcut-ledger` + `keeping-it-lean` | The economy-of-means ladder and `SHORTCUT:` markers, harvested into a ledger. Governs *how* you build, never *how much* you cover. | `.claude/commands/`, `.claude/skills/` |
| `proportionate-testing` skill | Which checks a change earns; zero new tests is valid when an existing check fails on the defect. | `.claude/skills/` |
| `outbound-truth` skill + critic | Every claim customers read, and every "X does Y" a command says about another, traces to shipped code. | `.claude/skills/`, `.claude/agents/` |
| Hooks | Guardrail (PreToolUse, `guardrails.rules.json`), post-edit checks (PostToolUse, `workspaces.json`), read-only session-start orientation. All fail open. | `.claude/hooks/` |
| Scripts | `plan-ready.js` (is the plan reviewed READY?), `review-snapshot.js` (the reviewed ref, the review target and the opt-in checkpoint), `field-metrics.js` (a phase's computed metrics). | `.claude/scripts/` |
| The record | `docs/progress/<feature>/progress-and-log.md` — one file per goal: phase lines, review card, `## Review log`, `## Deferred`, `## Field metrics`. | `docs/progress/` |
| Installation receipt | What the last install or `/sync-pack` observed, per file. Never proof that every file is current. | `.claude/pack-installation.json` |
| North Star · Runbook | `NORTH_STAR.md` (the one outcome; flags scope creep) · `RUNBOOK.md` (deploy, rollback, accounts, restore check). | repo root |
| Gate rules | `.claude/gate-rules.md` — the one-page canon every reviewer gate follows. | `.claude/` |
| Other skills | UI kit (`designing-uis`, `ui-design-tools`, `verifying-webapps`, via `/design`); `authoring-guardrail-rules`, `authoring-project-skills`, `discovering-project-skills` (used by bootstrap and `/sync-pack`); `build-disciplines` (for builder agents). | `.claude/skills/` |
| Reviewer agents | Read-only gates: `code-reviewer`, `security-reviewer`, advisory `simplification-reviewer`, on-demand `production-reviewer`, `plan-reviewer`, plus this project's own. | `.claude/agents/` |

## The workflow

```
the easy way:       /go <what you want>      (figures out the rest, from any starting point)

drive it yourself:
  new project:      /bootstrap-claude-pack   (once)
  update the pack:  /sync-pack [path-to-claude-pack-repo]  (merge newer improvements without replacing custom work)
  design the UI:    /design <screen or flow>          (choose a direction, build it, and verify the result)
  each feature:     /shape <feature>  →  /create-plan <feature>  →  /implement <feature>  (or /start-teams when a phase needs several specialists)
  small fix:        /shape <fix>  →  fast lane (/implement, no plan docs)  →  report card
  bug report:       /triage <paste the report>  →  reproduce  →  fast-lane fix  →  draft (never send) the reply
  prod is DOWN:     /incident <what's broken>   →  stabilize first (rollback)  →  diagnose  →  fast-lane fix  →  postmortem
  verify a phase:   /review-phase <feature> <N>
  ship a release:   /release            (changelog + migration/env checklist + rollback-before-deploy + smoke test — after the code is Ready)
  keep docs honest: /sync-docs
  docs users read:  /user-docs               (getting-started / how-tos / FAQ — can't overclaim)
  track shortcuts:  /shortcut-ledger [--write]        (show or save deliberate SHORTCUT: markers)
  audit the system: /bootstrap-critics  (once)  →  /audit  (periodically)  ·  /interrogate <file>  (grill one file)
  away for a while: /recap                  (one page: shipped / stuck / decided / heard / the one thing next)
  check the pack:   /pack-doctor             (Node + configured hooks + engine probes; dispatch evidence and model requests kept separate)
```

`/go` is a convenience over the same machinery, not a shortcut around it: it lowers the bar to *start*, never to *ship*.

## How to behave in this project

**Resume from the record.** A session that ends part-way leaves `progress-and-log.md` behind; the next `/go` (and the startup hook) continues from its last section and `## Review log` — nothing is redone, nothing half-done is called done. The installation receipt is separate: `/pack-doctor` reads it, `/sync-pack` refreshes it, never edit it by hand.

<!-- canon: .claude/gate-rules.md#1-8 -->
1. **Follow the gate canon.** Before any reviewer gate, read `.claude/gate-rules.md` and follow it. A change touching N Critical Paths receives N verdicts; reviewers judge code, not paperwork; confirmed Medium/Low findings are fixed in the same sitting without re-review; BLOCK/High gets one re-run, then the person decides.
2. **Respect the North Star, and shape before you plan.** A feature that hits a Non-goal in `NORTH_STAR.md`, or doesn't advance its Goal, is flagged before planning. Anything vague or ambitious goes through `/shape` first — but never inflate a small, clear ask; the person decides the scope.
3. **The guardrail hook is defense in depth.** If it blocks a write, fix the design — don't route around it. If a rule is wrong for this repo, edit `.claude/guardrails.rules.json`, don't disable the engine.
4. **A phase gates on proof, not on a table cell.** A phase starts only when every phase it *Depends on* shows `Overall: Ready` above its proof lines in the record; a `Ready` in a plan table is a claim, and missing proof means blocked. Planned work needs a READY Plan Review Log (`plan-ready.js`).
5. **Undo has two layers.** `/rewind` restores Claude's own edits but not what shell commands, codegen or migrations changed; for those, a `Checkpoints: on` line in `CLAUDE.md` makes the build commands take an announced git snapshot per phase (`implement.md` Step 2). Nothing is committed, stashed or dropped without a recorded ask.
6. **Spawned agents do not inherit context.** Never assume session-start orientation or `CLAUDE.md` reaches an agent you spawn; trusting it strips conventions silently. Pin every convention a specialist must honor **verbatim into its spawn prompt** (`/start-teams` 2b) — the build disciplines too, unless the builder's `skills:` preloads them. The pin is also the boundary: an implementer reads its own contract, its feature's codebase review and the source it needs — never another feature's `docs/plans/*` or `docs/progress/*` unless *Depends on* names them.
7. **Never request a reviewer below the session model.** That holds for a named gate, a lean merged run and a `general-purpose` fallback; never improvise a model downgrade (the dials: `.claude/skills/using-the-pack/resources/model-dials.md`).

## Conventions, loaded when needed

- **Decision journal and feedback ledger** (`DECISIONS.md`, `FEEDBACK.md`) — the canonical definitions: `.claude/skills/using-the-pack/resources/journals.md`.
- **Model and token-economy dials** — what the pack requests for reviewers, critics, sweeps and implementers on a weaker or a strong session model: `.claude/skills/using-the-pack/resources/model-dials.md`.
