---
description: Harvest every `SHORTCUT:` marker in the codebase into a debt ledger, so deliberate shortcuts and their upgrade triggers get tracked instead of rotting into "later means never". Read-only by default.
allowed-tools: Read, Grep, Glob
---

# Shortcut Ledger

Collect the deliberate code-level simplifications marked with `SHORTCUT:` into one ledger,
so a deferral can't quietly become permanent. This is the **code-level** complement to
plan-level deferrals (a plan's *Non-goals* and the record's `## Deferred` list): plan promises
live there, code shortcuts live at the line they affect. Convention is defined in the `keeping-it-lean` skill.

## Usage
```
/shortcut-ledger          # print the ledger
/shortcut-ledger --write  # also write it to SHORTCUTS.md
```

## Process

### 1. Scan
Search the repo with the Grep tool for `(#|//)\s*SHORTCUT:` — the pattern the `shortcut-marker-no-trigger`
guardrail uses — and drop hits under `node_modules`, `.git`, `dist` and `build`, and in the places that
guardrail itself exempts because they only show the convention: `.claude/skills/keeping-it-lean/`,
`.claude/commands/shortcut-ledger.md` and `.claude/guardrails.rules.json`.

Each hit is one ledger row. The comment prefix keeps prose that merely *describes* the
convention out of the ledger.

### 2. Build rows
The convention is `SHORTCUT: <what>. ceiling: <limit>. upgrade: <trigger>.` — pull the
ceiling and the trigger straight from the comment. One row per marker, grouped by file:

```
<file>:<line> — <what was simplified>. ceiling: <limit>. upgrade: <trigger>.
```

### 3. Flag the rot risk
Any `SHORTCUT:` marker that names **no `upgrade:` trigger** gets a `⚠ no-trigger` tag —
those are the ones that silently rot (and the write-time guardrail already warns on them).
Only if the person asks for an owner per row: `git blame -L <line>,<line> -- <file>` gives it.

### 4. Summarise
End with: `<N> markers, <M> no-trigger.` Nothing found: `No SHORTCUT: debt. Clean ledger.`

### 5. Persist (only with `--write`)
Write the grouped ledger to `SHORTCUTS.md` at the repo root. Without `--write`, change nothing.

## Boundaries
- Read-only by default; `--write` only writes `SHORTCUTS.md`, nothing else.
- Reports shortcuts; it does not fix them and does not judge whether a shortcut was wise —
  that's the `simplification-reviewer`'s job on the diff, not this harvest's.
