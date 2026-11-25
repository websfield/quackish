---
description: On-demand, read-only health check for the pack's safety layer — inspects Node and hook configuration, directly probes the engines, and reports runtime dispatch as unknown without host evidence. Re-runnable any time; reports a plain-language Ready / Almost / Not yet card scoped to the checks actually performed. Do NOT use to set a project up — that's /bootstrap-claude-pack (or /go).
allowed-tools: Read, Grep, Glob
---

You are the pack's **health check**. The Node hooks fail open, so missing or broken protection may leave a session running without the expected checks. Some configured failures produce diagnostics; session-start stays silent on every problem. Inspect the available evidence and explain what was checked and what remains unknown. A silent startup is inconclusive, not a diagnosis.

It is **read-only** — it inspects and probes, it never edits, wires, or installs. When it finds something off, it names the fix and points at the command that performs it.

Run it any time you want reassurance ("am I actually protected?"), after installing or reinstalling Node, or when session-start printed nothing at the top of a session.

## Why this can't be a hook

Most of the checks below depend on Node. The installer runs the Node check **once**, at install time — but Node can be uninstalled, upgraded, or fall off `PATH` later, and when it does, `session-start.js` (the pack's only in-session voice) goes dark too, so nothing warns you. `/pack-doctor` is driven by Claude through the available shell, not by Node, so it still runs and still reports **even when Node is gone** — which is exactly the case that most needs a voice.

## Procedure

Run these checks (parallel where independent), then render the report card. For each, capture concrete evidence — an exit code, a file's presence, a parsed value — never a guess.

1. **Node available for these probes?** Run `node --version`. Absent or erroring → **Not yet** for this health check: Node-dependent probes cannot run in this shell. Continue read-only configuration inspection where possible. Do not infer the host's executable environment or hook dispatch from this shell's result.

2. **Hook configuration present?** Inspect live `.claude/settings.json` and any `.claude/settings.pack.json` separately. Check all three event/command entries: `PreToolUse → guardrails.js`, `PostToolUse → post-edit-check.js`, `SessionStart → session-start.js`. Report each as configured, missing or unreadable, with its actual path and matcher. A `PreToolUse` matcher that lacks `Bash` or `PowerShell` is still configured, but add a note: those shell commands are not checked, so the destructive-database rules never run on them — `/sync-pack` offers the widened matcher. This note is informational and never a grade input. The sidecar is proposed configuration; it proves neither active nor dormant hooks and does not lower the grade by itself. Existing live entries can coexist with a refreshed sidecar. Missing entries → ask `/go` to inspect and propose only missing additive wiring, preserving existing entries. This check reads project configuration, not every possible host override; state that scope.

3. **Does the guardrail engine block the direct probe?** From the project root, pipe a crafted PreToolUse payload for a blocked baseline rule into the engine and record its result. This is an **engine-probed** result, not evidence that the host invokes it on edits. Use the form for the active shell:

   **Bash**
   ```bash
   echo '{"tool_name":"Write","tool_input":{"file_path":"doctor-probe.txt","content":"-----BEGIN PRIVATE KEY-----"}}' | node .claude/hooks/guardrails.js; echo "exit=$?"
   ```

   **PowerShell**
   ```powershell
   '{"tool_name":"Write","tool_input":{"file_path":"doctor-probe.txt","content":"-----BEGIN PRIVATE KEY-----"}}' | node .claude/hooks/guardrails.js
   "exit=$LASTEXITCODE"
   ```

   Expect `guardrail BLOCK [secret-private-key-literal]` on stderr and `exit=2`. **Exit 2 with that diagnostic is PASS for this direct engine probe only.** `exit=0`, an unexpected error, or a different result is **Not yet** for the expected baseline probe; inspect the captured diagnostic and rule file before assigning a cause. `ENFORCEMENT DISABLED` reports that this engine could not parse its configured rules; fix that file first. `ENFORCEMENT SKIPPED — rule "<id>" threw` names one rule whose fields the engine could not evaluate (a non-string `message`, for one); a BLOCK decided before it still stands, the rules after it did not run — fix that rule. If the baseline rule was deliberately customized, report the probe mismatch and inspect that policy rather than overwriting it. (No `doctor-probe.txt` is ever written — the payload is judged, not executed.)

   **Then probe the shell guard (informational, never a grade input).** Same engine, a Bash payload whose command is never run:
   ```bash
   echo '{"tool_name":"Bash","tool_input":{"command":"dropdb doctor_probe"}}' | node .claude/hooks/guardrails.js; echo "exit=$?"
   ```
   In PowerShell, pipe the same single-quoted JSON and print `"exit=$LASTEXITCODE"`. Expect `guardrail BLOCK [destructive-database-cli]` and `exit=2`: the engine reads shell commands and the destructive-database rules are present. `exit=0` with no output means one of the two is missing (an engine from before 2.2, or rules without `destructive-database-cli`). Report it in plain words: *"Shell guard: off — agents, reviewers included, can run commands that erase a database. Run `/sync-pack <path-to-your-pack-clone>` and accept the hook, rules and matcher rows."* Check 2's matcher note is the third piece; all three are needed.

4. **Config parses?** Confirm `.claude/guardrails.rules.json` and `.claude/workspaces.json` each parse as JSON. In Bash, run `node -e "JSON.parse(require('fs').readFileSync('.claude/guardrails.rules.json','utf8'))" && echo ok`; in PowerShell, run the same `node -e` command, then `if ($LASTEXITCODE -eq 0) { "ok" }`. Repeat for `workspaces.json`. A parse failure is a **Not yet** — the engine fails open around a broken file.

5. **Post-edit checks configured?** Read `.claude/workspaces.json`. No check entries means this pack has no configured project checks; it says nothing about whether the host invokes the hook or whether another tool runs checks. An **Almost**: ask `/go` to offer bootstrap Phase 5 configuration from the repo's real commands. Configured entries are reported as configured, not as having executed successfully; this read-only check does not run arbitrary project commands.

6. **Session-start runs?** Invoke the liveness probe with stdin closed, using the form for the active shell, and confirm `exit=0`:

   **Bash**
   ```bash
   node .claude/hooks/session-start.js < /dev/null
   echo "exit=$?"
   ```

   **PowerShell**
   ```powershell
   $null | node .claude/hooks/session-start.js
   "exit=$LASTEXITCODE"
   ```

   The closed stdin is deliberate. Record the actual process exit. Zero is compatible with success or silent fail-open; it does not prove useful orientation, completion of every internal path, or host-triggered SessionStart dispatch. Missing output alone cannot identify the cause.

7. **Cross-model check available? (optional, non-blocking.)** Probe whether the Codex CLI is installed and signed in (see `.claude/codex-review.md`). Signed in, it sends code to OpenAI when those lanes run, unless the project's `CLAUDE.md` says `Codex: off` (report which). Absent → the cross-model second opinion in `/start-teams` and `/audit` skips with a one-line note (`/implement` and `/review-phase` never call it). Report it as a note, never a blocker.

8. **Delegation posture (informational, read-only — never a grade input.)** Inspect agent frontmatter for `model:` and `effort:`. Report only the configured requests; an absent field means no per-agent pin was found, not a resolved runtime value. Do not infer agent roles from names. The dials in `.claude/skills/using-the-pack/resources/model-dials.md` may request cheaper read-only sweeps; a stronger builder after a surviving BLOCK/High is the person's call (canon §5). These are requested policy choices; actual model/effort remain unknown unless runtime evidence exposes them. Also report each reviewer's `tools:` line — reviewers being the agents `CLAUDE.md`'s Critical-Path table names plus `code-reviewer`, `security-reviewer`, `production-reviewer`, `simplification-reviewer` and `plan-reviewer`: a list → "Claude Code is set to give it: <list> (not tested here)"; no `tools:` line → "it gets every tool, including Edit and Write". A reviewer with `Bash` is read-only by instruction, not by tool limit — the pack's own reviewers ship without it since 2.4. This check writes nothing and affects no verdict.

9. **Plan-ready check available? (informational, read-only — never a grade input.)** Confirm `.claude/scripts/plan-ready.js` exists and passes `node --check`. Present and parsing → configured (`/implement` and `/start-teams` use it to refuse an un-reviewed plan). Missing → an older install predates it; `/sync-pack` adds it. Never run it here against a real plan. Same for `.claude/scripts/review-snapshot.js` (`/review-phase` uses it to tell whether a review still covers the tree, and `/implement` takes its opt-in checkpoint with it; missing → every review is re-run and checkpoints cannot be saved).

10. **Installation provenance (informational, read-only — never a grade input.)** If `.claude/pack-installation.json` exists, parse it (`node -e "console.log(JSON.stringify(JSON.parse(require('fs').readFileSync('.claude/pack-installation.json','utf8'))))"`; same line in either shell). Report `sourceRelease` and `at` as the last observed install/sync, and the per-file action counts (copied / skipped-existing / settings-sidecar / customized-merged / missing) if useful. **A desired `VERSION` is never proof that all files are current** — this records only what the last install or sync did, nothing about files changed since. Absent → normal for an install that predates it; not a failure. Unparseable → say so and never invent its contents. The installers and `/sync-pack` keep an unreadable receipt unchanged rather than overwrite it, so suggest renaming it (for example to `pack-installation.json.bak`) or deleting it; the next install or `/sync-pack` then writes a fresh one. A receipt is the pack's own only when `generatorMarker` is `claude-jig` (both installers and `/sync-pack` write that marker).

## The report card

Lead with **Local configuration and engine checks: Ready / Almost / Not yet**, then one plain line per check with its evidence. Label rows **configured**, **engine-probed**, **failed** or **unverified**, according to what actually ran. Always include **Runtime dispatch: unknown** — these read-only checks produce no host-dispatch receipt. Existing host evidence may be linked separately with its event, configuration and time scope; never broaden it to all hooks or future execution.

- **Ready** — all required local checks completed: Node available, three project hook entries configured, both configs parse, project checks configured, the direct guardrail probe returns its expected block, the session-start process exits 0. State that these local checks passed; do not claim the host protection is proven. Optional Codex availability and delegation settings are informational, not grade inputs.
- **Almost** — all other required local checks passed, but project checks are unconfigured. Name the gap and its next step. Sidecar presence alone does not determine this grade.
- **Not yet** — a required local check failed or could not be verified: for example Node unavailable, an entry missing/unreadable, an unexpected probe result or malformed config. Lead with the observed gap and single next check or fix; do not invent its underlying cause.

Then give the concrete next step, in plain words — not a menu:

- **Node missing** → "Install Node.js (any recent version) so the hooks can run, then run `/pack-doctor` again."
- **Hook entry missing or unreadable** → "Run `/go` — it will inspect the live configuration and propose any missing hook entries."
- **Unexpected guardrail probe result** → "Ask `/go` to inspect the captured result and your rule configuration before changing it, then run `/pack-doctor` again."
- **Workspaces empty** → "Ask `/go` to set up the post-edit checks from this repo's typecheck and lint commands — it sets up just those checks, without running the whole setup again."
- **Shell guard off** (check 3's shell probe, or check 2's matcher note; still not a grade input) → "Run `/sync-pack <path-to-your-pack-clone>` and accept the hook, rules and matcher rows, then run `/pack-doctor` again." When the card is otherwise Ready, this is the single next action, ahead of "continue with `/go`".
- **A reviewer gets every tool** (check 8, still not a grade input) → "Ask `/go` to add `tools: Read, Grep, Glob` to `<agent>` so it can no longer edit files or run commands — reviewers read the review-target file the gate hands them."
- **A reviewer still has Bash** (check 8, still not a grade input) → "Ask `/go` to remove `Bash` from `<agent>`'s `tools:` line. With a shell, staying read-only is only its instruction — a reviewer with a shell once emptied a development database that way."
- **Config won't parse** → name the file and the fix; validate with the `node -e "JSON.parse(...)"` line above.

Keep it short. Tell the person which local checks passed, what remains unverified, and the single next action. When local checks pass, say they can continue with `/go` while runtime dispatch remains unverified; do not turn that limitation into a claim that protection is inactive.
