---
description: UI/UX front door. Designs or reshapes a UI the right way — establishes a project DESIGN.md as the source of truth, grounds the look in references or a chosen aesthetic family, renders 2–3 directions so you pick with your eyes, iterates on screenshots so the result doesn't read as a generic AI default, routes to the right tool when generation helps (Google Stitch, Claude Design, Canva, OpenAI image), and verifies the built result (accessibility, states, looks). Proportional — a small styling tweak passes straight through. Loads the designing-uis and ui-design-tools skills.
argument-hint: "[what you want to design, in plain words]"
allowed-tools: Read, Glob, Grep, AskUserQuestion
---

# /design — design the UI, deliberately

This is the front door for UI/UX work. The pack's default output is functional but plain; `/design`
produces UI that is **intentional, consistent, accessible, and not recognizable as an AI default** — and
it brings in an external design tool only when that actually helps. It drives two skills so you don't
have to know them: **designing-uis** (the methodology) and **ui-design-tools** (which tool + how to wire it).

> Serves the project's reason to exist: anyone, regardless of design skill, ends up with a UI that looks
> and works like someone made a choice. `/go` calls this automatically when a request is UI-shaped.

## Usage
```
/design <what you want to design>
```
`$ARGUMENTS` is the request in plain words (e.g. "a settings page", "make the dashboard feel less generic").

**Load the `designing-uis` and `ui-design-tools` skills now** — they carry the rules, the anti-slop bans,
the DESIGN.md template, and the per-tool how-to this command relies on.

## Step 1 — Right-size (don't over-engineer a tweak)

Restate the request plainly, then classify:
- **Trivial styling** — a color, a spacing fix, one label, an obvious tweak that already fits the system.
  → Just make it — matching the `DESIGN.md` tokens when the file exists, the surrounding styles when it does
  not — give it the one look the skill's **Verify the result** asks of a small change, and stop. Say "small
  change — done", or what the look could not check; with no `DESIGN.md`, offer one in the same line.
- **Real UI work** — a new page/screen/component/flow, or "make X look good / less generic / less like AI
  made it." → Continue.

When unsure, lean to a quick pass; keep it proportional.

## Step 2 — Run the design method

For real UI work, follow the `designing-uis` skill as the authority, in order:

1. Read and follow **The spine: DESIGN.md is the source of truth**.
2. Run **The loop: references → diverge → critique → render & pick → build → iterate → verify**.
3. Apply its **Priority-tiered rules** and **Microcopy is design material** section while building.

Do not restate or alter those rules here. The skill owns the DESIGN.md contract, reference fallback,
variant count, anti-slop pass, build rules, screenshot cadence, real-state checks, and accessibility floor.

## Step 3 — Choose how to produce it (route to a tool only if it helps)

Use the `ui-design-tools` decision tree. Default is **hand-write against `DESIGN.md`** — often the best path.
Reach for a tool when it genuinely accelerates a step, and confirm the choice with the person if it adds a
dependency or an external account:
- **First-draft screens / multi-screen flow fast** → Google Stitch (`.claude/skills/ui-design-tools/resources/stitch.md`).
- **Visual prototype / round-trip with the team** → Claude Design (`.claude/skills/ui-design-tools/resources/claude-design.md`) — *detect
  it first; fall back if absent.*
- **Generated icons / illustrations / hero images** → OpenAI gpt-image (`.claude/skills/ui-design-tools/resources/openai-images.md`).
- **Marketing / brand-template assets** → Canva Connect (`.claude/skills/ui-design-tools/resources/canva.md`).

Whatever a tool emits is a **starting layout, not the finished UI**: re-normalize its tokens to `DESIGN.md`,
land assets in a versioned repo folder (never a temporary URL), keep API keys in env vars.

## Step 4 — Verify and report

Before returning, follow `designing-uis` → **Verify the result** in full; it owns the render loop and
the looks, access, and real-state checks. Lead with **Ready / Almost / Not yet**, earned by what you
found. A Tier-1 miss in what this work built or changed is always *Not yet*.
