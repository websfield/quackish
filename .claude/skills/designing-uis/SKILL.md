---
name: designing-uis
description: Use when building a new UI (page, screen, component, or whole app) or reshaping an existing one — whenever visual design, layout, typography, color, spacing, or "make it look good / less generic / less like AI made it" is in play. Establishes a project DESIGN.md as the design source of truth, grounds the look in references or a named aesthetic family, renders 2–3 divergent directions the person picks with their eyes, applies quantified anti-slop rules and a priority-tiered checklist (accessibility/touch first), and iterates on screenshots until the built result verifies. For which external tool to reach for (Stitch, Claude Design, Canva, OpenAI image), defer to the ui-design-tools skill.
---

# Designing UIs

The pack's default is functional but plain. This skill is how you produce UI that is **intentional**
— grounded in the product, consistent across screens, accessible, and not recognizable as a generic
AI default. It is tool-agnostic: the methodology here holds whether you hand-write the code, use
Google Stitch, Claude Design, or generate assets. For *which tool*, see the **ui-design-tools** skill.

## The spine: DESIGN.md is the source of truth

Adopt a **`DESIGN.md`** at the repo root as the one place the design system lives (atmosphere, color,
type, spacing, motion, components, anti-patterns) — Stitch and Claude Design both read one — so every
screen and every tool reads/writes the same tokens instead of drifting.

- **No `DESIGN.md` yet?** For real UI work — a new page, screen, component or flow, a new app, or a
  restyle — create one *before* building UI (skeleton: `resources/design-md-template.md`, filled from the
  product's real subject and the brand, not from defaults). For a small change to UI that already exists
  (a colour, a spacing fix, a label), match the styles the surrounding code uses (golden rule 5) and
  offer `DESIGN.md` once, in your report — do not stop the change for it.
- **Has one?** Read it first and build to it. If a screen needs a token the system lacks, add it to
  `DESIGN.md` first, then use it — never invent a one-off color/font/spacing inline.
- When work adds or changes a token, merge it into the existing `DESIGN.md` without clobbering the
  file, and show the person the change.
- It pairs with `NORTH_STAR.md` (what the product is for) — `DESIGN.md` is *how it looks and feels*.

## The loop: references → diverge → critique → render & pick → build → iterate → verify

Two cases skip steps 0–3 and start at step 4:

- **A small change to UI that already exists** (a colour, a spacing fix, a label): build it to `DESIGN.md`,
  or to the surrounding styles when there is none, then verify.
- **New UI in a system `DESIGN.md` already fixes** (one more component, or a whole new page, screen or flow
  in the chosen style): build it to `DESIGN.md` — a token it lacks goes into `DESIGN.md` first, as the
  spine says — then iterate and verify (steps 5–6). Steps 0–3 choose a system; they run again only for a
  restyle, or when the person asks for a new direction.

For everything else, do **not** start writing UI code from the prompt, and do **not** design in prose
alone — a model judges rendered UI far better than it imagines it. Run this loop (extends Anthropic's
frontend-design two-pass method with references, rendered variants, and screenshot iteration):

0. **Ground in references.** Ask for 1–3 references (screenshots, or named sites/apps to be in the
   family of) and extract the *actual* system from them — palette, type feel, density, shapes. No
   references? Use the aesthetic-families menu (`resources/aesthetic-families.md`): recommend the family
   that fits the product's subject, and take it and one or two others into Pass 1 as the directions — the
   person picks among them at step 3, with their eyes; you never pick for them. Taste transfers through
   examples, not adjectives.
1. **Pass 1 — diverge.** Sketch **2–3 genuinely different directions** (different families or different
   signature moves — not three tints of one idea). Each direction: the thesis (what is this product,
   who is it for), a small token set — 4–6 named hex colors, 2+ type roles, a spacing scale — and one
   *signature* element (a layout move, a motif, a motion idea) that makes it recognizable.
2. **Pass 2 — self-critique each.** Ask: *"Would I produce this exact design for any other product in
   this category?"* If yes, it's a default, not a choice — push it further. Run the anti-slop bans in
   `resources/anti-slop.md`. Then remove one thing from each survivor (the "take one accessory off
   before you leave" rule).
3. **Render the survivors and let the person pick.** Throwaway single-file HTML mockups of the most
   representative screen — real tokens, honest content, no build system — written to `docs/design/mockups/`,
   which you delete once `DESIGN.md` is locked, after one line telling the person (`DESIGN.md` is the record; the mockups are not). Screenshot them side by side
   (with no screenshot tool, name the mockup files for the person to open);
   the person chooses with their eyes, not from prose. The pick (plus anything they liked from the
   losers) becomes the locked `DESIGN.md`.
4. **Build** to the locked `DESIGN.md`. Tokens come from the system, never hardcoded per component.
5. **Iterate with eyes open** — build → render → screenshot → critique → fix, as "Verify the result"
   describes.
6. **Verify** before calling it done.

## Priority-tiered rules (fix in this order)

When time or attention is limited, resolve higher tiers first (lower number = first). A Tier-1 miss in
the UI this work adds or changes is always *Not yet*, however good the rest looks. One in older UI this
work does not add or change — an untouched element on a screen it edits included — is reported with its
location as an older gap, for a later fix, and does not hold this work back, unless this work makes it newly
reachable or worse (then it is *Not yet* too). (This is a build's own readiness; an `/audit` ranks existing code by its own severity rule.)

| Tier | Category | Non-negotiables |
|---|---|---|
| **1** | Accessibility | Text contrast ≥ 4.5:1 (3:1 for large/UI). Visible focus states. Labels on inputs. Respects `prefers-reduced-motion`. Keyboard-operable. |
| **1** | Touch / target | Primary actions ≥ 44×44px; every other interactive target ≥ 24×24px (WCAG 2.2 AA, SC 2.5.8, with its exceptions — spacing, inline text links); adequate spacing between them. |
| **2** | Layout & hierarchy | One clear primary action per view. Deliberate alignment and grouping. Meaningful empty/loading/error states (never a blank or a dead-end). |
| **3** | Style & identity | Adheres to `DESIGN.md`. Passes the anti-slop bans. Has the signature element. |
| **4** | Type & color | Type scale with real hierarchy; max ~1 accent color; restrained saturation. |
| **5** | Motion | Animate `transform`/`opacity` only; 150–300ms; purposeful, not decorative. |

Full bans, quantified dials, and the AI-fingerprint→fix table live in **`resources/anti-slop.md`** —
read it during Pass 2. The bans are subtractive; the *generative* counterpart — named aesthetic
directions with token starting points — lives in **`resources/aesthetic-families.md`**, read it at
step 0/1 when no references are given.

## Microcopy is design material

Labels, buttons, empty states, and errors are part of the design, not an afterthought. Use the
end-user's voice and active verbs; keep a label consistent with its toast/confirmation; make empty and
error states say *what to do next*. **Never fabricate data** — no fake metrics, uptime %, testimonials,
or logos to make a mockup look full.

## When to bring in a tool

Hand-writing components against `DESIGN.md` is the default and often the best path. Reach for an
external tool when it genuinely helps — first-draft exploration, multi-screen flows, or asset
generation — and let **ui-design-tools** route you to the right one (Stitch / Claude Design / Canva /
OpenAI image) and show how to bring its output back into the repo cleanly. Whatever a tool emits,
**re-normalize it to `DESIGN.md` and re-run Verify** — generated layout is a starting point, not the
finished, accessible, stateful UI.

## Verify the result

Verification is a **loop, not a single look**: with a screenshot tool available, run at least two
render → critique → fix rounds for new UI (a small change that renders clean in one round is done)
and stop when a round yields no fixes. No tool wired? Say so once in your report,
recommend one plainly (it is the single biggest lever on UI quality), and offer to work from screenshots the
person pastes; do not wait for an answer. Use any they paste; otherwise report the looks check — and any
Access or States item you could neither render nor settle from the source — as `unverified`, and say what that means: the work is built but
not looked at, and the headline is Almost at best, never Ready, until a tool or a pasted screenshot shows the
page. Never present prose-only judgment as a verified look.

Before "done":
- **Looks:** screenshot the built UI and compare against the `DESIGN.md` intent (the surrounding styles when there is none), the chosen
  reference/family, and the anti-slop bans; check 2–3 viewport widths. Browser checks follow the
  `verifying-webapps` skill (discover the project's harness, assert — never sleep, one evidence line per
  check).
- **Access:** contrast, focus, input labels, keyboard path, reduced-motion, target sizes (Tier 1). Write
  each check's result as one evidence line (the `verifying-webapps` shape: `<command> · exit <code> ·
  <assertion>`, or `unverified`) in the work's record when it has one (`docs/progress/<feature>/progress-and-log.md`
  — every build-lane goal does), otherwise in your report: a reviewer gate is briefed with these lines, so a
  value they show checked is not re-raised as uncertain.
- **States:** empty, loading, error, and long-content all render sensibly.
- Report readiness in plain words (Ready / Almost / Not yet) earned by what you found — a Tier-1 miss
  in what this work built or changed is always *Not yet*.

## Going deeper (optional external skills)

The pack carries the methodology embedded; for a larger knowledge base you can additionally install the
skills below (search them by name in your skills marketplace, or add the GitHub repo with your agent's
plugin/skill installer — in Claude Code, `/plugin`):
- **`anthropics/skills` → frontend-design** — the canonical taste methodology.
- **`nextlevelbuilder/ui-ux-pro-max`** — queryable palettes/fonts/rules + persisted design-system DB.
- **`rohitg00/awesome-claude-design`** — a reference library of DESIGN.md systems by aesthetic family.

These are complements, not requirements — this skill stands alone.
