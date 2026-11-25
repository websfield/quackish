---
name: proportionate-testing
description: "Use when choosing which tests or checks a change earns — writing a phase's acceptance criteria, \"should I write a test for this\", \"do we need a new test file\", \"tests pass, are we done\", \"zero new tests\", \"is this covered\". The rule: this skill decides which checks prove the behaviour, never how much behaviour is covered; an existing passing test counts only if it would fail on the defect it guards. Mandatory when writing a phase's acceptance criteria and its tests."
---

# Proportionate testing

Which checks a change earns, chosen from its risk and the coverage that already exists. Coverage itself is governed by `CLAUDE.md`'s coding standards and guarded from leanness cuts by the `keeping-it-lean` skill: this skill decides *which* checks prove the behaviour, never *how much* behaviour is covered. Zero new tests is a valid answer when an existing check already fails on the defect. An existing passing test is coverage only if it would fail on the defect it guards; one that needs a false claim to pass is a defect to fix, not coverage to count. An existing test that *fails* is a defect to investigate, never one to remove.

## 1. Start from the risk, not the file list

| The change is | Start here |
|---|---|
| Behaviour-preserving and bounded, with an existing check at the seam | Run the affected checks. No new test unless one of them cannot fail on the defect. |
| New behaviour or a bug fix | One test at the changed contract, at the lowest layer that faithfully exposes the defect, in the project's existing harness. For a bug, the test fails before the fix. |
| Shared configuration, theme tokens, persistence or integration wiring | The consumers are the boundary: a small diff can have a wide boundary. Include them; a unit test does not prove a cascade or a write. |
| Authorization, money, data loss, concurrency, database migrations, or uncertain impact | Wider assurance and the named specialist reviewer. A short diff earns no shortcut here. |

Name the risk, the existing check or gap, and the checks chosen, in the phase plan's acceptance rows or the fast-lane brief. A few lines. Never a per-assertion justification table.

Then match the proof to the claim — what the row says will hold, not which file it touches.

| The claim is | Adequate proof | Not proof |
|---|---|---|
| Behaviour a user, caller or job observes | A test or command that runs it | Reading the code |
| A run-time decision — authorization, money, persistence, routing, migrated data — however small the diff | Behavioural: authorization needs its denied case; persistence needs a reload, re-query or read of the store | A changed role string; a screenshot that says "saved" |
| Pure computation | A unit or contract check | A browser suite by default |
| Visual layout | The rendered states and viewports the change touches (`verifying-webapps`) | A class name in the DOM |
| Structural or text — only when the text itself is the contract (§3) | A scoped inspection: a re-runnable command (`grep -n`, `git diff --name-only <base>`) or an existing structural test; a `file:line` is only the pointer its output names | A whole-file checksum |
| A population — "every site", "the diff stays inside its files" | A command run over the whole population — sites taken from intent (§3), or every changed file from git checked against the allowed set | Pointers to the sites that changed |

A behavioural claim whose test cannot run is **unverified**, never relabelled structural. One run may prove several criteria — cite it in each; a distinct boundary (an omitted site, a write, an authorization decision) gets its own proof.

## 2. Before adding a check, answer three questions

1. Which realistic wrong implementation does it expose that no existing check does? To know, plant that defect (or run the pre-change build) and watch the check fail — §4 shows the shape. Once is enough: a check already shown to fail on this defect (cite where) is not re-proved unless the guarded code or the check changed in this diff, or a reviewer questions it.
2. Can an existing check be extended instead of adding a file?
3. Which facts will a future legitimate change force someone to update in it?

A plan that names a new instrument — a scanner, site count, inventory, fixture generator or harness — says in that row which failure it catches that no existing check can. Being listed in Files is not a reason by itself.

A finding refuted under `.claude/gate-rules.md` §3 gets no regression test; an existing test that fails is a defect to investigate, never a test to remove. A flaky check is one that cannot fail on the defect reliably: fix what it waits for (`verifying-webapps`) or replace it with one that fails on the same defect, never retry it. Overlap between a fast unit check and an integration check is fine when they fail at different boundaries. Consolidating checks names each removed guarantee and where it survives; the gate's `code-reviewer` decides it (its checklist owns whether a test can fail on the defect), never the `simplification-reviewer`.

## 3. Three facts a bulk change needs (a rename, a token swap, a route move)

- The population of required sites comes from intent (the spec, the token list, the route table), never from the diff: an omitted site has no diff.
- Expected values are never derived from the implementation under test. A shared inventory that omits a site makes every consumer agree wrongly.
- Asserting on the source text is legitimate when the text is the contract (a semantic token name, a forbidden API): inspect the element, never a whole-file checksum.

## 4. Worked case: a theme-token swap across thirteen files

A design system renames its colour tokens; thirteen files reference them (each reference is a site); a small dependency map records which token derives from which. The project already has a token guard (a test asserting each site's token), a test that the map matches the real CSS, a browser check, and scoped component assertions.

| Obligation | Proof |
|---|---|
| Every required site uses its semantic role (the token meant for that surface), even where two aliases render alike, including sites with no diff | Extend the existing token guard with the site list taken from the design spec |
| The dependency map matches the real CSS dependency | The existing map-fidelity test; repair it if it derives expected from actual |
| Rendered cascade holds for the states this change touches | The existing browser check, those states only (`verifying-webapps`) |
| Preserved components stay unchanged | The existing scoped assertions, not a broad snapshot |

Probe: revert one swap and point one map entry at the wrong token; each must fail the intended assertion, not fail to start. No separate site list and no count in a comment: the guard's site list is the inventory.
