---
name: authoring-guardrail-rules
description: Use when adding or editing rules in .claude/guardrails.rules.json, when the guardrail hook is firing incorrectly (false positive/negative), or when /bootstrap-claude-pack is generating project-specific write-time guards. Explains the rule schema consumed by .claude/hooks/guardrails.js and how to write block vs warn rules that catch real violations without noise.
---

# Authoring Guardrail Rules

`.claude/hooks/guardrails.js` is a generic, config-driven PreToolUse engine. It contains no rules of its own — it evaluates the rules in `.claude/guardrails.rules.json` against every Edit/Write/NotebookEdit before the write lands, and against every Bash/PowerShell command before it runs (only the rules whose `tools` names those shells — see *Shell rules* below).

## Rule schema

```jsonc
{
  "id": "kebab-case-id",            // required — shown in the hook message, for diagnostics
  "severity": "block" | "warn",     // required — block exits 2 (Claude must change course); warn exits 0 + message
  "tools": ["Edit","Write"], // optional — defaults to those two plus NotebookEdit; name "Bash","PowerShell" for a shell rule
  "filePattern": "regex",           // optional — path (forward-slash normalized) must match for the rule to fire
  "notFilePattern": "regex",        // optional — a path matching this is exempt (use for .env.example, tests, fixtures)
  "bodyPattern": "regex",           // optional — the written content must match
  "absentPattern": "regex",         // optional — rule fires ONLY when this is NOT in the body
  "maxLines": 800,                  // optional — fires when the RESULTING file exceeds N lines and grew; "{lines}" in message = the count
  "flags": "i",                     // optional — regex flags applied to file/body patterns
  "message": "guidance shown to Claude" // required — say what's wrong AND what to do instead
}
```

A rule fires when **all present conditions** hold: tool matches AND `filePattern` matches AND `notFilePattern` does not match AND `bodyPattern` matches AND (`absentPattern` is absent from the body). A rule with no `bodyPattern`/`absentPattern`/`maxLines` is a **pure path rule** — fires on any write to a matching path (e.g. "never edit this generated directory"). **Size rules stay `warn`:** `maxLines` is a split signal for the person, never a reason to block a write or a reviewer must-fix; the shipped `max-source-file-lines` (800) and `max-test-file-lines` (500) are the baseline — change the threshold and the matching line in `CLAUDE.md`'s coding standards together.

## Patterns by intent

- **Forbid a literal** (secret, regulated data) → `severity: block`, `bodyPattern` for the literal shape, `notFilePattern` to exempt `.env.example`/samples. Example: a Stripe `sk_live_…` key.
- **Forbid a place** (don't edit vendored core) → pure path rule, `severity: warn` or `block`, `filePattern` for the directory.
- **Require something is present** (a mutation must carry an idempotency key) → `severity: warn`, `filePattern` scoping to the mutation files, `bodyPattern` matching the mutation call, `absentPattern` matching the required token. Fires only when the call is made without the token.
- **Forbid a client-trust pattern** (tenant id from request body on a privileged route) → `severity: block`, `filePattern` for the route dir, `bodyPattern` for `req.body.tenant_id`.
- **Heuristic smell** (float math near money, provider type leaking past an adapter) → `severity: warn` — accept false positives because the cost of missing it is high and a warning doesn't block.

## Shell rules

A rule with `"tools": ["Bash", "PowerShell"]` judges the command about to run instead of a file. `bodyPattern` and `absentPattern` read the command; there is no path, so a rule with a `filePattern` never fires on a shell call and `notFilePattern` is ignored; `maxLines` does not apply. The shipped `destructive-database-cli` and `destructive-sql-via-client` rules are the model:

- **Anchor to the command position:** `(^|[;&|\n]\s*|\$\(\s*)` before the tool name, then optional wrappers and a runner (`sudo`, `env`, `npx`, `pnpm exec`, `python`…). A `grep`, an `echo` or a one-line commit message that only *mentions* the phrase then does not match, while `git log && npx prisma migrate reset` still does. The engine blanks `;`, `&`, `|` and new lines inside a `git commit -m` or `gh … --body/--title` message before your rule runs, so a line of a multi-line commit or PR message that starts with the command does not match either. Every other quoted text is judged as written.
- **Tie SQL keywords to a client** (`psql`, `mysql`, `sqlcmd`…) invoked in the same command — a bare `DROP TABLE` pattern would block every migration file written through the shell and every search for one.
- **Flags `i` only**, never `m`: the anchor already names `\n` where a new line may start a command, and `m` would also let `$` and every `^` elsewhere in a pattern match mid-command.
- **Bound every gap** (`{0,1000}`, not `*`) and **consume a run of separators whole** (`[;&|\n]+(?![;&|\n]…)`, as `destructive-sql-via-client` does), so the engine cannot try every split of a long run; the hook has a 10-second budget. Time-test a new rule on a long command *and* on a long run of separators.
- **Wrapped commands are unwrapped for you.** A quoted string another program runs (`bash -c "…"`, `pwsh -Command "…"`, `cmd /c "…"`, `ssh host '…'`, `su -c`, `eval`, `iex`, `watch`) and a package script the command runs (`npm run db:reset`, `npm test`, `pnpm db:reset`, also behind `VAR=x` or `dotenv --`, with its `pre`/`post` scripts, read from `package.json` in the call's directory) are each judged as a command of their own, in addition to the command as written — so one rule covers them.
- **Known limits:** a script file (`bash reset.sh`, `make db-reset`), `pwsh -EncodedCommand`, a runner not in that list, a command in backticks or a bare `( … )` subshell, and a package script nested more than three deep or run from another directory (`cd api && npm run db:reset`) are not seen; a heredoc line, or a line of a quoted message other than a commit or PR message, that itself starts with the command is. Add a project rule for your own script or make-target names if they wrap a destructive command.

## Choosing block vs warn

- **block** only when the violation is unambiguous and expensive to land: secret leakage, regulated-data storage, a clear isolation/PCI breach. A false-positive block wedges the agent — reserve it for patterns that are almost never legitimate.
- **warn** for everything heuristic. The agent sees the message and proceeds; a reviewer agent catches what the warning missed. Most project rules should start as `warn` and graduate to `block` only after they prove low-noise.

## Testing a rule

```bash
echo '{"tool_name":"Write","tool_input":{"file_path":"src/x.ts","content":"const k = \"sk_live_abc...\""}}' \
  | node .claude/hooks/guardrails.js ; echo "exit=$?"
```
Exit 2 = blocked, exit 0 = allowed (warnings print to stderr and, as one JSON object on stdout, reach Claude as hook context). To test a **shell** rule, write the payload to a file first (with the Write tool) and feed that file in — a multi-line inline script whose line starts with the destructive command can itself be stopped by the live hook:
```bash
node .claude/hooks/guardrails.js < payload.json ; echo "exit=$?"   # payload.json: {"tool_name":"Bash","tool_input":{"command":"…"}}
```
Always confirm the JSON parses after editing:
```bash
node -e "JSON.parse(require('fs').readFileSync('.claude/guardrails.rules.json','utf8')); console.log('ok')"
```

## Absolute paths — anchor with `(^|/)`, never bare `^`

Claude Code passes an **absolute** `file_path` to the hook (e.g. `C:/projects/app/src/x.ts` or `/home/me/app/src/x.ts`), back-slashes normalized to `/`. A `filePattern` of `^src/` therefore **never matches** — there is always a prefix before `src/`. Use `(^|/)src/` instead. Likewise, unanchored `notFilePattern` substrings over-exempt: `test` matches `.../latest-app/...` and `.../greatest/...`. Anchor exemptions to a path segment (`(^|/)tests?/`) or basename (`(^|/)[^/]*\.test\.`). Trailing `$` (e.g. `\.lock$`) is fine.

## Discipline

- Keep `filePattern`/`bodyPattern` specific — a broad `bodyPattern` produces noise that trains the agent to ignore the hook.
- One rule = one violation class. Don't OR unrelated concerns into one regex.
- The engine **fails open** on a broken rule file: an unparseable file prints one `ENFORCEMENT DISABLED` line and turns every rule off; an invalid pattern prints `… this rule did not run` and skips that rule. Both are easy to miss in a busy session — validate after every edit.
- Never disable the engine to get past a rule; fix the rule.
