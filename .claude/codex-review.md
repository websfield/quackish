# Codex cross-check (portable, optional)

A reusable procedure that gets a **separate, cross-model second opinion** from the
OpenAI Codex CLI and folds it into a review gate. Referenced by `/start-teams` (2d),
`/audit` (the outside-voice room), and the availability probe in `/pack-doctor` and `/bootstrap-claude-pack`. Self-contained: it uses only
the raw `codex` binary — no dependency on any external skill wrapper — so it works on a
fresh pack install.

**It is optional by design.** If `codex` is not installed or not signed in, the
cross-check **skips with a one-line note** and the gate proceeds on the Claude reviewers
alone. Codex adds a check when present and is never a hard requirement — keep the pack portable.

Why a second model: the Claude reviewer agents and Codex are different systems. Two
separate voices can catch failure modes one model alone misses. Agreement is not
proof — models can share a mistake — and disagreement surfaces something worth a human
look. Present Codex's output
**faithfully** (verbatim findings), not summarized into agreement.

---

## Step A — Probe (skip cleanly if unavailable)

**Consent.** The cross-check sends code to OpenAI: the review target plus any file in this repository
Codex opens to check it (in Mode 2, `/audit`, any file in the repository). A signed-in Codex CLI — or
`CODEX_API_KEY` / `OPENAI_API_KEY` set in the environment — is the person's standing OK for that send,
golden rule 8's confirmation, so never stop or ask again for it in a run. A project that must keep its
code away from OpenAI adds the line `Codex: off` to its `CLAUDE.md` (any case; a leading `-`, `*`,
number or `**` is fine), and the probe below then skips. Report the outcome in the card's *Gate ran*
cell — `Codex: ran (code sent to OpenAI)` or `Codex: skipped (<the probe's reason>)` — and in `/audit`'s
outside-voice line.

An API key in the environment is enough for `codex exec`; otherwise ask Codex itself whether it
is signed in (it may keep credentials in the OS keychain, so a missing `auth.json` proves nothing).

**Bash**
```bash
# codex is optional. A project's "Codex: off", a missing binary or no sign-in is a SKIP, never an error.
# Walk up from here, the way Claude Code loads CLAUDE.md, and test each file on its own (no pipeline, no git).
off_line='^('"$(printf '\357\273\277')"')?[[:space:]]*(([-*]|[0-9]+\.)[[:space:]]+)?(\*\*|`)?codex:(\*\*)?[[:space:]]*off(\*\*|`)?[[:space:]]*$'
codex_off=""; dir="$PWD"
while [ -z "$codex_off" ]; do
  for f in "$dir/CLAUDE.md" "$dir/.claude/CLAUDE.md"; do
    if [ -f "$f" ] && grep -qiE "$off_line" "$f"; then codex_off=1; fi
  done
  [ "$dir" = "$(dirname "$dir")" ] && break
  dir="$(dirname "$dir")"
done
if [ -n "$codex_off" ]; then
  echo "CODEX_SKIP: this project's CLAUDE.md says Codex: off — continuing with Claude reviewers only."
elif ! command -v codex >/dev/null 2>&1; then
  echo "CODEX_SKIP: codex CLI not installed (npm install -g @openai/codex) — continuing with Claude reviewers only."
elif [ -n "${CODEX_API_KEY:-}${OPENAI_API_KEY:-}" ]; then
  echo "CODEX_OK"
elif codex_status="$(codex login status < /dev/null 2>&1)" && ! printf '%s' "$codex_status" | grep -qi "not logged in"; then
  echo "CODEX_OK"
else
  echo "CODEX_SKIP: Codex is not signed in (run 'codex login') — continuing with Claude reviewers only."
fi
```

**PowerShell**
```powershell
# codex is optional. A project's "Codex: off", a missing binary or no sign-in is a SKIP, never an error.
# Walk up from here, the way Claude Code loads CLAUDE.md, and test each file on its own (no git).
$codexOff = $false
$dir = (Get-Location).ProviderPath
while ($dir -and -not $codexOff) {
  foreach ($f in @((Join-Path $dir 'CLAUDE.md'), (Join-Path $dir '.claude/CLAUDE.md'))) {
    if ((Test-Path -LiteralPath $f -PathType Leaf) -and (Select-String -LiteralPath $f -Pattern '^\s*(([-*]|\d+\.)\s+)?(\*\*|`)?codex:(\*\*)?\s*off(\*\*|`)?\s*$' -Quiet)) { $codexOff = $true }
  }
  $dir = Split-Path -Parent $dir
}
if ($codexOff) {
  "CODEX_SKIP: this project's CLAUDE.md says Codex: off — continuing with Claude reviewers only."
} elseif (-not (Get-Command codex -ErrorAction SilentlyContinue)) {
  "CODEX_SKIP: codex CLI not installed (npm install -g @openai/codex) — continuing with Claude reviewers only."
} elseif ($env:CODEX_API_KEY -or $env:OPENAI_API_KEY) {
  "CODEX_OK"
} else {
  $global:LASTEXITCODE = 1   # a codex that cannot launch at all must not inherit an earlier 0
  $codexStatus = $null | codex login status 2>&1 | Out-String
  if ($LASTEXITCODE -eq 0 -and $codexStatus.Trim() -and $codexStatus -notmatch '(?i)not logged in') { "CODEX_OK" }
  else { "CODEX_SKIP: Codex is not signed in (run 'codex login') — continuing with Claude reviewers only." }
}
```

If the output is a `CODEX_SKIP:` line, print that line to the user and **skip Steps B–D**.
The gate's verdict is decided by the Claude reviewers exactly as it would be without Codex.

Only if the output is `CODEX_OK`, continue.

## Step B — Filesystem boundary (prepend to every Codex prompt)

Codex will otherwise wander into Claude Code's configuration and waste a run. Prepend this
boundary verbatim to the prompt in Step C:

> IMPORTANT: Do NOT read or execute any files under `~/.claude/`, or this project's
> `.claude/agents/`, `.claude/commands/` or `.claude/skills/`, unless the review target below
> names them. Those are Claude Code's configuration for a different AI system and will only
> waste your time. Stay focused on this repository's code and the files named below.

## Step C — Run Codex (pick the mode that matches the input)

Run with a **300000 ms timeout**. Closed stdin is required because it prevents a known Codex
stdin deadlock: Bash uses `< /dev/null`; PowerShell pipes `$null`. Each block captures stderr in
its own temporary directory and prints the last lines of the error output on a non-zero exit, where Codex has put
the cause, so it is not misread as a silent stall; then it removes the directory. Nothing is written to the project.

### Mode 1 — Review target (used by `/start-teams` 2d)

Codex reviews exactly what the Claude reviewers review: the review-target file that
`node .claude/scripts/review-snapshot.js --diff <start> <candidate>` printed for this gate
(`gate-rules.md` §2) — this phase's uncommitted edits and new files, and nothing that was already
changed before the phase started. Substitute `<review-target file>` with that `DIFF:` path. No
review-target file (the gate fell back to a file list) → put that list in the prompt instead.

**Bash**
```bash
tmp="$(mktemp -d)" || exit 1
# The quoted heredoc keeps the prompt literal (backticks or $ in it are never run), and writing it to a file keeps
# the heredoc out of $( ), which bash 3.2 mis-parses when the text holds an apostrophe.
cat > "$tmp/prompt" <<'CODEX_PROMPT'
<filesystem boundary>

Review exactly the change in the file <review-target file> — a unified diff of one phase's
work, new files included. Read the surrounding code in this repository as needed, but report
only defects in the changed lines or in the behaviour they change. Mark each finding [P1] for a
must-fix correctness/security defect or [P2] for advisory, with file:line. End with one
PASS/FAIL line: FAIL if any [P1], else PASS.
CODEX_PROMPT
codex exec -s read-only "$(cat "$tmp/prompt")" -c 'model_reasoning_effort="high"' < /dev/null 2>"$tmp/err"
code=$?
echo "exit=$code"
[ "$code" -ne 0 ] && tail -n 5 "$tmp/err"  # the cause is at the end; the start is a banner
command rm -r "$tmp"  # no force flag: this project's .claude/settings.json denies a forced recursive delete, which would block this whole command
```

**PowerShell**
```powershell
$tmp = Join-Path ([IO.Path]::GetTempPath()) ("codex-" + [guid]::NewGuid())
New-Item -ItemType Directory -Path $tmp | Out-Null
$prompt = @'
<filesystem boundary>

Review exactly the change in the file <review-target file> — a unified diff of one phase's
work, new files included. Read the surrounding code in this repository as needed, but report
only defects in the changed lines or in the behaviour they change. Mark each finding [P1] for a
must-fix correctness/security defect or [P2] for advisory, with file:line. End with one
PASS/FAIL line: FAIL if any [P1], else PASS.
'@
$global:LASTEXITCODE = 1
$null | codex exec -s read-only $prompt -c 'model_reasoning_effort="high"' 2> (Join-Path $tmp 'err')
$code = $LASTEXITCODE
"exit=$code"
if ($code -ne 0) { Get-Content -LiteralPath (Join-Path $tmp 'err') -Tail 5 }  # the cause is at the end; the start is a banner
Remove-Item -LiteralPath $tmp -Recurse -Force
```

### Mode 2 — Whole-repo audit (used by `/audit`, the outside-voice room)

An audit sweeps the codebase as it exists, not a diff. Use `codex exec` in a read-only sandbox:

**Bash**
```bash
tmp="$(mktemp -d)" || exit 1
# The quoted heredoc keeps the prompt literal (backticks or $ in it are never run), and writing it to a file keeps
# the heredoc out of $( ), which bash 3.2 mis-parses when the text holds an apostrophe.
cat > "$tmp/prompt" <<'CODEX_PROMPT'
<filesystem boundary>

You are auditing this repository as an independent last-line reviewer. Assume defects
exist. Read the highest-risk code first — entry points, auth, money/data mutation,
concurrency, error handling, parsing of external input — then widen to the most complex
remaining files. Report concrete defects, risky structure, and promises the docs make
that the code breaks. For each finding give file:line, what is wrong, and the concrete
way it fails. Mark each [P1] for a real defect/risk or [P2] for advisory. Do not
describe or summarize the codebase; report only findings. End with one line: the count
of P1 and P2 findings.
CODEX_PROMPT
codex exec -s read-only "$(cat "$tmp/prompt")" -c 'model_reasoning_effort="high"' < /dev/null 2>"$tmp/err"
code=$?
echo "exit=$code"
[ "$code" -ne 0 ] && tail -n 5 "$tmp/err"  # the cause is at the end; the start is a banner
command rm -r "$tmp"  # no force flag: this project's .claude/settings.json denies a forced recursive delete, which would block this whole command
```

**PowerShell**
```powershell
$tmp = Join-Path ([IO.Path]::GetTempPath()) ("codex-" + [guid]::NewGuid())
New-Item -ItemType Directory -Path $tmp | Out-Null
$prompt = @'
<filesystem boundary>

You are auditing this repository as an independent last-line reviewer. Assume defects
exist. Read the highest-risk code first — entry points, auth, money/data mutation,
concurrency, error handling, parsing of external input — then widen to the most complex
remaining files. Report concrete defects, risky structure, and promises the docs make
that the code breaks. For each finding give file:line, what is wrong, and the concrete
way it fails. Mark each [P1] for a real defect/risk or [P2] for advisory. Do not
describe or summarize the codebase; report only findings. End with one line: the count
of P1 and P2 findings.
'@
$global:LASTEXITCODE = 1
$null | codex exec -s read-only $prompt -c 'model_reasoning_effort="high"' 2> (Join-Path $tmp 'err')
$code = $LASTEXITCODE
"exit=$code"
if ($code -ne 0) { Get-Content -LiteralPath (Join-Path $tmp 'err') -Tail 5 }  # the cause is at the end; the start is a banner
Remove-Item -LiteralPath $tmp -Recurse -Force
```

**Audit use:** in Mode 2, skip Step D's PASS/FAIL fix-or-dismiss triage — the audit chair
folds findings its own way (verify-before-promote into the register, per `/audit` §2.5).
Steps A–C and the verbatim `CODEX SAYS:` presentation still apply. **Timeout:** a whole-repo
sweep is the mode most likely to hit the 5-minute ceiling; on exit `124`, re-run Mode 2
scoped to the highest-risk directories, named explicitly in the prompt, instead of the
whole repo.

Handle the exit code: `124` = timed out past 5 min (tell the user, suggest re-run; Mode 2:
re-run scoped, per its note); a sign-in or authorization error in the printed lines (the
credentials expired since the probe) = treat as `CODEX_SKIP` with that line, never as a gate
failure; any other non-zero = show the printed lines so it isn't misread as a stall.

## Step D — Fold the result into the gate

1. **Present Codex's output verbatim** under a `CODEX SAYS:` header — do not summarize its
   findings into your own words.
2. **Triage every `[P1]`.** Each must be either fixed or explicitly dismissed with a
   one-line reason (false positive / out of scope / already handled at `path:line`). A
   `[P1]` left neither fixed nor dismissed keeps the gate from passing. `[P2]` items are
   advisory — record them, act at your discretion.
3. **Cross-model note.** State where Codex and the Claude reviewers agreed, what only
   Codex found, and what only the Claude reviewers found. Agreement is a recommendation,
   not a decision — the existing gate owner (the orchestrator) still decides.

Codex is an **advisory cross-check**, not an independent blocking authority: it sharpens
the Claude reviewers' verdict, it does not replace it. The gate's final READY/NEEDS-CHANGES
call stays with the orchestrating command.
