---
description: Measure where a repo's Claude Code sessions spend time and tokens, then apply the efficiency makeover proven on contentapproval (2026-10-21) — LSP instead of per-edit typecheck, scoped commit gate, test-run gate, one full validation gate per phase, single-context build lane, read discipline, dedicated test DB — measuring before and after. Stops for the owner after the measurement and before each tier.
argument-hint: [measure | tier1 | tier2 | tier3 | all]  (default: measure, then ask)
allowed-tools: Read, Write, Edit, Glob, Grep, Bash, AskUserQuestion, Agent
---

# Efficiency makeover

**Reference implementation and source of the scripts:** `C:\projects\claude.dev\contentapproval.prod` (branch `live-prod`,
commits 221913da → df4b2670). Read that repo's `.claude/HOOKS.md`, `.claude/hooks/{test-command,pre-commit-gate,session-start}.js`,
`.claude/scripts/{session-metrics,check-test-command-hook}.js`, `apps/api/scripts/prepare-test-db.ts`,
`apps/api/tests/vitest-setup.ts` and `docs/plans/gate-economy-stage-1.md` before adapting anything. Copy and adapt; never
paste a path-specific script unchanged.

**What it bought there (four real phases measured):** 6–15M cost units per phase against 42M before (3–7×), one full
test gate per phase instead of three, repeat test runs 15% → 0–2%, reviewer gates untouched and still catching defects.
**What the evidence said:** session-start context size was NOT the driver; fan-out (implementer subagents, 52% of cost),
repeated validation, a per-edit typecheck hook and a pre-commit hook that re-ran everything were. Measure this repo
before assuming the same.

Golden rules apply throughout: read before you write; every claim recorded is verified in the same action; report
honestly; commit through a temporary index if the index holds other work; never push to `main` without asking.

---

## Step 0 — Orient (10 min, read-only)

Collect, in parallel:
- `.claude/settings.json` hooks (every PreToolUse/PostToolUse/Stop entry, its matcher, what it runs, timeout) and
  `.claude/settings.local.json`; `~/.claude/settings.json` hooks too (global Stop hooks count).
- Package manager and test runner: root and workspace `package.json` scripts (`test`, `typecheck`, `lint`), test
  configs (`vitest.config.*`, `jest.config.*`, `playwright.config.*`, `pytest.ini`), pool/worker caps, setup files,
  how tests get a database.
- `CLAUDE.md` size and sections; `.claude/commands|skills|agents` counts and sizes; any "map first" or "read X in full"
  rules in the commands.
- Git: `git log --since=<6 weeks> --format='%h %ad %s' --date=short | head -60`; which commits were phases.
- Language(s) → LSP plugin: TypeScript/JS `typescript-lsp` (`typescript-language-server`), Python `pyright-lsp`,
  Go `gopls-lsp`, Rust `rust-analyzer-lsp`, C# `csharp-lsp`, Java `jdtls-lsp`, Ruby `ruby-lsp`, PHP `php-lsp`
  (install: binary first, then `claude plugin install <name>@claude-plugins-official`).

## Step 1 — Measure (the part that decides everything)

1. Copy `session-metrics.js` from the reference repo into `.claude/scripts/` (it is path-agnostic: it finds the
   transcript directory from `cwd`). Run it with no argument to list sessions, then on the 6–10 most recent
   substantial sessions (≥ 1 MB). Record per session: cost units, subagent spawns and types, test / typecheck / lint
   minutes, exact-repeat test runs, re-read share, peak context, wall hours.
2. If the transcripts are large (> 100 MB total), delegate the sweep to a Sonnet `Explore` subagent with the
   transcript format notes from the reference session (assistant lines carry `message.usage`, tool_use blocks carry
   `name`/`input`, user lines carry `tool_result`, `attachment` lines carry hook events) and ask for: tool
   aggregate, Read re-reads, Bash command classes with durations, hook failures/timeouts, Agent spawns by type,
   first-turn context load, trend across two periods, top-10 hotspots with the number behind each.
3. Measure the hooks directly: time each command hook on a stub payload; count how many Edit/Write calls per
   session would trigger each; look for `hook_non_blocking_error` attachments (a hook can be silently broken for
   weeks — it was, for 23 days).
4. Measure the suites once: full test run wall time per package (`CI=true` or `--run`), typecheck and lint time,
   whether two consecutive runs give the same failing set.
5. Write the findings as one table (metric · value · what it costs per task) plus a ranked top-10, into
   `docs/plans/efficiency-baseline.md` (or the repo's plans dir). **Stop and show the owner.** Ask which tiers to
   apply; recommend all three only if the evidence supports each.

## Step 2 — Tier 1: mechanical, zero quality loss

Apply only what the measurement justified:

- **LSP plugin replaces any per-edit full-project typecheck/lint hook.** Install binary + plugin; confirm the
  `Found N new diagnostic issues` line appears after an edit (needs a session restart first). Then remove the
  per-edit hook from `settings.json` with the **Edit tool** (the auto-mode classifier blocks shell edits to
  settings.json as self-modification). Keep any note-only reminders by moving them to `workspaces.json` /
  `post-edit-check` note entries if the pack has them. Keep a `.bak` of the old settings.
- **Scoped commit gate.** Replace a commit hook that typechecks/lints every package with `pre-commit-gate.js`
  (adapt the `PACKAGES` table and dependents to this workspace): maps `git status --porcelain` paths to packages,
  runs only those checks, skips doc-only commits, **says so** when it skipped or could not inspect (never silent),
  matches `git -c alias.x=commit` too.
- **Test-run gate.** Adapt `test-command.js` to the runner. It is a GATE, not a rewriter: the harness (measured on
  2.1.301) **ignores a PreToolUse `updatedInput`**, with or without `permissionDecision: allow`. Block (exit 2)
  any test command that would park in watch mode and print the exact corrected command. Never emit
  `permissionDecision: allow` from a hook (security review: it widened permissions for chained and env-prefixed
  commands). Do not require a reporter flag: `--reporter=dot` printed the same per-file lines as the default in a
  non-TTY run, and pnpm/npm swallow `--reporter` on a script run unless it follows ` -- `. Ship the table check
  (`check-test-command-hook.js`) with the repo's own command shapes and run it after every change.
- **Hook health at session start.** Add the probe block from `session-start.js`: run each command hook once on a
  stub payload within a 6 s budget (1.5 s each), name any that cannot start; a Bash stub for Bash-only matchers;
  platform-aware metacharacter check (Windows paths contain backslashes). Negative-test it with a deliberately
  broken hook in a temp dir.
- **Timeouts under fan-out.** Guardrail-style hooks at 10 s time out when many subagents spawn node processes at
  once (639 timeouts in one three-day storm); 30 s is enough. Cap live subagents at four in the orchestration
  commands.
- **Suite config quick wins.** Vitest `maxForks` measured at 4 / 8 / 12 on the actual machine (keep the comment
  with the numbers and the date); `userEvent.setup({ delay: null })` in interaction-heavy files, A/B tested per
  file, excluding React Hook Form `mode: 'onChange'` forms that need the pause.

Verify each item live (not only by unit table): an edit shows LSP diagnostics; a bare test command is blocked
with the corrected form; a doc-only commit passes the gate in under 2 s; `session-start` lists 0 broken hooks.
Hook config edits are not active in the session that made them — restart before the live checks.

## Step 3 — Tier 2: workflow (cut repeated work and process reads)

- **One full validation gate per phase.** Targeted checks while building (LSP diagnostics, `vitest related
  <changed files> --run` or the runner's equivalent, the touched package's typecheck); the single full gate after
  reviewer fixes, recorded with a snapshot hash; the review command reuses it when the snapshot is unchanged; the
  cross-model check (Codex or similar) runs once per snapshot. Fixes after the full run get targeted checks and a
  `validation (targeted):` line, never a second full run.
- **Single-context build lane by default.** Multi-agent orchestration only for genuinely independent owners;
  one bounded task per implementer spawn; briefs carry excerpts, never "re-read the plan"; implementers run
  targeted tests only; mechanical tasks at a cheaper model.
- **Read discipline block in CLAUDE.md** (copy the reference repo's "Finding and reading code" section and adapt):
  locate by symbol (LSP) or Grep; ranged Reads over whole files; never `cat`/`sed -n` source through the shell
  (add the `bash-as-file-reader` warn guardrail if the pack has guardrails); don't re-read unchanged files; at most
  four subagents live; verify small and local between edits; one phase per session with a compaction instruction.
- **Status block.** Every progress record opens with a ≤ 30-line `## Status` block that is rewritten at each phase
  boundary; the front-door command reads only that, never whole records. Big "read in full" instructions
  (North Star, decision journals, plan indexes, map prefaces) become "grep for the ask's nouns / read by heading".
- **Process-text diet.** Centralise the reviewer brief in one file; keep build disciplines in one skill, not
  pasted into commands; retire superseded pre-reset commands and skills (move, don't delete — and fix every
  reference: grep for the names across `.claude/`, `CLAUDE.md`, engineering rules); trim CLAUDE.md to what every
  session needs. If a rule is demoted in CLAUDE.md, amend the long-form rules document in the same change or the
  two will contradict.
- **Test budget** in the QA agent: zero new tests is a valid answer; one contract test per behaviour; extend the
  file at the seam; new test file > 500 lines needs a reason line; e2e additions tagged for CI or justified.

## Step 4 — Tier 3: structural (only if measured as a cost)

- **Dedicated test database** when the suite shares a dev DB (symptom: non-deterministic failing sets, a "baseline"
  ritual). Pattern: `.env.test` (gitignored, `*.example` tracked) whose DSN must be loopback, named `*_test`, with
  **no query string** (Prisma honours `?host=` which `URL.hostname` does not see); a `test:db:prepare` script that
  creates the DB through a maintenance connection, runs migrations and the seed CI uses (mirror CI's substrate
  exactly; a second seed that conflicts with it stays opt-in); the test setup file loads `.env.test` with
  `override: true` (Prisma's client loads `.env` at import, before any setup code) and **fails closed** unless the
  guards hold; skip the override when a harness sets its own DSN (an env marker like `THEME_TEST_RUN_ID`).
  Then run the suite twice; identical failing sets are the new baseline. A first run after preparation may hang in
  one file for a long time — discard it and run again.
- **Suite profiling.** `--reporter=json` once (to scratch, never under `docs/`), top files by test-body time, fix by
  cause (fake timers, `delay: null`, one render per describe where state is not shared). Keep the failing set
  identical before and after.
- **Typecheck scope.** Do not exclude tests from the main tsconfig to speed per-edit checks: the LSP then treats
  test files as an unconfigured project and reports false path-alias errors. Leave the program whole; the per-edit
  tsc is gone anyway.

## Step 5 — Gate, commit, record

- Run the repo's own reviewer gates on the diff: at minimum a security review of anything that executes shell
  commands or touches a database, and a general code review. Expect findings on the hook scripts; fix them in the
  same sitting and re-run once (gate rules). Ship the hook table check as the test that fails on the defect.
- Commit by path through a temporary index (`GIT_INDEX_FILE=$(mktemp); git read-tree HEAD; git add -- <paths>;
  git commit`), then `git reset -q HEAD -- <paths>` on the main index so it does not show staged deletions of the
  new files. Push to the current branch only.
- Write the baseline and the targets into the efficiency doc (cost units per session, spawns, full gates per phase,
  repeat test share, test minutes, re-read share, peak context) and record the next three phases built afterwards
  with `node .claude/scripts/session-metrics.js <session-id>` (a session's id is its transcript filename; the script
  lists recent ones with no argument; measure a finished session, not the running one).
- Save a memory note: what was measured, what changed, the targets, the residuals, and the environment facts below.

## Environment facts that cost us hours (do not relearn)

- A PreToolUse hook's `updatedInput` is ignored by the harness; hooks can only block (exit 2) or add context.
- Hook config changes in `settings.json` are not live in the session that made them; the hook *script* body is
  read at fire time, so script edits are live.
- `settings.json` must be edited with the Edit tool; shell edits are blocked as self-modification.
- Bash heredocs and `node -e` strings lose backslashes and expand backticks: write scripts with the Write tool and
  run them by path; avoid backtick characters in `-e` strings.
- Markdown files may be CRLF; a multi-line string replace must normalise line endings first.
- pnpm and npm parse `--reporter` as their own option on a script run; vitest flags need ` -- ` in script form.
- `vitest --reporter=dot` in a non-TTY tool call prints one line per file, same as the default.
- lint-staged runs prettier/eslint on commit and reformats what you staged; a commit during a full suite run can be
  killed by CPU starvation — never overlap them.
- `@prisma/client` loads `.env` at import time; any env override for tests must use `override: true` and run before
  the first Prisma import.
- The read-deny rule `Read(**/.env.*)` also blocks writing `.env.test.example` with the Write tool; use the shell for
  that one file.

## Report shape

End with: the measured baseline, each change with its live verification line (`<check> · exit <code> · <assertion>`),
the commits, what did not move yet and why, and the three owner actions (restart, one-phase-per-session, record the
next three phases).
