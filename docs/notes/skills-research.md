# Quackish research: agent skills and token efficiency

**Date:** 25 November 2026 (Australia/Sydney, UTC+11)  
**Scope:** Public GitHub skill/rules repos, practical token-efficiency practices for agent-driven development, and a lean high-quality workflow.  
**Constraint:** No contact with other bots (including any sway+ bots). Quackish is treated as a separate project.

---

## 1. Quackish repo peek (access granted; repo empty)

Read-only access to https://github.com/websfield/quackish now works via **cursor-github** (Cursor's GitHub App). Confirmed 25 November 2026, afternoon Australia/Sydney (UTC+11):

- Private repo, owner `websfield`, default branch name `main`, no description, no license, no topics, no language, size 0, 0 issues
- Created 25 November 2026, 1:55 PM (Australia/Sydney, UTC+11) (`2026-11-25T02:55:50Z`)
- **No commits, no branches, no files.** `north_star.md` is not in the repo.
- Fallback `user-GitHub-xai` still returns 404 — that app has not been granted this private repo.
- GitHub CLI on this box is still unauthenticated.

Product vision, users, stack, and roadmap therefore still cannot be read from the repo. Workflow advice below is now tailored to an **empty founding repo** in §9, not to a north star that is not there yet.

---

## 2. Agent Skills format (reusable here)

The open standard is [agentskills.io/specification](https://agentskills.io/specification). Cursor, Claude Code, Codex, Gemini CLI, and others now load this format.

A skill is a folder with a required `SKILL.md`:

```
skill-name/
├── SKILL.md          # YAML frontmatter + Markdown instructions
├── scripts/          # optional executable code
├── references/       # optional docs loaded on demand
└── assets/           # optional templates
```

Frontmatter requires `name` (hyphen-case, must match the directory) and `description` (what + when to use, max 1024 chars). Optional: `license`, `compatibility`, `metadata`, `allowed-tools`.

**Progressive disclosure** (the token-efficiency reason to use skills instead of stuffing AGENTS.md):

1. **Metadata only at session start** — ~100 tokens per installed skill (`name` + `description`)
2. **Full `SKILL.md` body** — loaded only when the agent decides it is relevant (keep under ~5,000 tokens / ~500 lines)
3. **scripts/, references/, assets/** — loaded or executed only as needed. Running a script puts *output* in context, not the script source.

This format is directly reusable in Cursor (Skills in `SKILL.md`, plus lean `.cursor/rules` / `AGENTS.md` for always-on context). Do **not** install hundreds of skills: even metadata is ~100 tokens each, every session.

Security: community skills can run code. Install only from trusted sources; audit `SKILL.md` and any scripts first ([Anthropic, Equipping agents with Agent Skills](https://www.anthropic.com/research/equipping-agents-for-the-real-world-with-agent-skills)).

Installer: `npx skills add <owner/repo>` or `gh skill install` ([vercel-labs/skills](https://github.com/vercel-labs/skills)).

---

## 3. Survey of prominent public repos

Star counts and licenses verified via the GitHub API (or README where the API has no license file) on 25 Nov 2026. All URLs below returned successfully unless noted.

### 3.1 Skill libraries (copy or install)

#### [obra/superpowers](https://github.com/obra/superpowers) — ~325.9k stars, **MIT**

The most useful methodology repo for a software project. 15 composable skills, Cursor-compatible, designed as a mandatory workflow rather than a pile of tips:

| Skill | Role |
| --- | --- |
| brainstorming | Elicit intent, play it back, write a design before coding |
| writing-plans | Bite-sized tasks with paths, code, and verification |
| executing-plans | Implement the plan in-session; one review at the end (**cheapest**) |
| subagent-driven-development | Fresh subagent per task + review after each (**most thorough, more tokens**) |
| test-driven-development | RED-GREEN-REFACTOR; delete code written before tests |
| systematic-debugging | Evidence-first debugging |
| requesting-code-review / receiving-code-review | Review against the plan; severity; critical issues block |
| verification-before-completion | Do not declare done without running checks |
| using-git-worktrees | Isolated branch/workspace |
| finishing-a-development-branch | Tests, merge/PR options, cleanup |
| writing-skills / using-superpowers / diagnosing-superpowers | Meta: write, trigger, and debug the skill system |

Standout for quackish: the planning → TDD → review loop. Prefer `executing-plans` as the default to save tokens; reserve `subagent-driven-development` for high-risk work.

#### [anthropics/skills](https://github.com/anthropics/skills) — ~200.0k stars

Official examples + the Agent Skills spec and template. **No root LICENSE** on the GitHub API. README says many skills (including document skills `docx`, `pdf`, `pptx`, `xlsx`) are **Apache 2.0**; confirmed `skills/docx/LICENSE.txt` is Apache 2.0. Check each skill folder before copying.

Contents include: `skill-creator`, `webapp-testing`, `mcp-builder`, `frontend-design`, `doc-coauthoring`, `claude-api`, document skills, plus creative/enterprise examples (`canvas-design`, `brand-guidelines`, etc.).

Standout for a dev project: **skill-creator** (write lean project skills), **webapp-testing**, **frontend-design**, **mcp-builder**, **doc-coauthoring** (specs/docs). The document skills are high-quality references for how production skills split `SKILL.md` vs `references/`.

#### [wshobson/agents](https://github.com/wshobson/agents) — ~42.9k stars, **MIT**

Working catalog, not just a link list: ~93 plugins, ~185 skills, ~199 agents, ~103 commands, generated for Claude Code, Cursor, Codex, Copilot, OpenCode, etc. Skills follow the Agent Skills spec (progressive disclosure, “Use when” descriptions).

Covers Python/JS development, testing, code review, infra, security. Install **2–3 plugins for your stack**, or a single skill via `npx skills add wshobson/agents --skill <name>` — do not install the whole catalog (token and safety cost).

Useful later, once the stack is known: testing-pattern and code-review skills for that language.

#### [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) — ~34.9k stars, **MIT** (README; API has no license file)

Official Vercel skills in standard `SKILL.md` format: `react-best-practices`, `web-design-guidelines`, `writing-guidelines`, `composition-patterns`, `react-native-guidelines` / `react-view-transitions`, `vercel-optimize`, `deploy-to-vercel`. Adopt the frontend/docs ones only if the product is a web/React/Next app.

### 3.2 Curated lists (discovery, not install-all)

#### [ComposioHQ/awesome-claude-skills](https://github.com/ComposioHQ/awesome-claude-skills) — ~80.3k stars

Large curated list (1,000+ skills/plugins). README claims **Apache 2.0**; GitHub API shows **no license file**. Individual skills may differ. Last push observed 18 Sep 2026 (less recently maintained than others). Use as a catalog, not a dump into the repo.

#### [hesreallyhim/awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code) — ~58.7k stars, license **Other** (unclear SPDX)

Broad, actively updated list of skills, agents, plugins, hooks, status lines, and tooling. Best “what exists” index. License is not a clean MIT/Apache grant — follow links to each item’s license.

#### [VoltAgent/awesome-agent-skills](https://github.com/VoltAgent/awesome-agent-skills) — ~37.5k stars, **MIT**

Curated collection emphasizing official/team-written skills over mass-generated ones. Good second discovery list. (An older URL, `VoltAgent/awesome-claude-skills`, has been used in some write-ups; the live repo name is `awesome-agent-skills`.)

#### [travisvn/awesome-claude-skills](https://github.com/travisvn/awesome-claude-skills) — exists, ~15.9k stars in earlier comparisons

Early skills awesome-list; reported last push around Apr 2026, so treat as stale relative to the lists above. Mentions superpowers and official skills. Confirm before relying on links.

#### [PatrickJS/awesome-cursorrules](https://github.com/PatrickJS/awesome-cursorrules) — ~41.2k stars, **CC0-1.0**

Cursor **project rules** (`.mdc` in `.cursor/rules/`), not SKILL.md. Framework-specific coding standards (React, Next, Python, testing, security, etc.). Rules can be always-on, glob-scoped, or description-triggered. **Do not copy large always-apply rule packs** — they burn tokens every turn. Prefer a few glob-scoped rules, or convert needed guidance into on-demand skills.

### 3.3 Related tooling

- [vercel-labs/skills](https://github.com/vercel-labs/skills) — CLI to install skills into Cursor/Claude/etc.
- [agentskills.io](https://agentskills.io/specification) — the portable format quackish should write to.

---

## 4. Shortlist: 8 skills to adopt first

Prefer installing or vendoring these (audit, keep licenses) over browsing 1,000-skill lists. Write one thin **project skill** later from `north_star.md` (stack, architecture, “done” definition).

| # | Skill | Repo | Why |
| --- | --- | --- | --- |
| 1 | **brainstorming** | [obra/superpowers/skills/brainstorming](https://github.com/obra/superpowers/tree/main/skills/brainstorming) | Stops agents coding the wrong thing. Design sign-off is the cheapest quality gate. |
| 2 | **writing-plans** | [obra/superpowers/skills/writing-plans](https://github.com/obra/superpowers/tree/main/skills/writing-plans) | Turns a signed design into small, verifiable tasks a fresh agent can execute without the whole chat history. |
| 3 | **test-driven-development** | [obra/superpowers/skills/test-driven-development](https://github.com/obra/superpowers/tree/main/skills/test-driven-development) | Gives the builder a machine-checkable target; cuts wandering and “looks right” code. |
| 4 | **executing-plans** | [obra/superpowers/skills/executing-plans](https://github.com/obra/superpowers/tree/main/skills/executing-plans) | Default build path: follow the plan in a focused session. Cheaper than a subagent per task. |
| 5 | **systematic-debugging** | [obra/superpowers/skills/systematic-debugging](https://github.com/obra/superpowers/tree/main/skills/systematic-debugging) | Evidence-first fixes; avoids shotgun retries that burn tokens. |
| 6 | **requesting-code-review** | [obra/superpowers/skills/requesting-code-review](https://github.com/obra/superpowers/tree/main/skills/requesting-code-review) | Independent review against the plan; critical findings block merge. Pair with **verification-before-completion**. |
| 7 | **skill-creator** | [anthropics/skills/tree/main/skills/skill-creator](https://github.com/anthropics/skills/tree/main/skills/skill-creator) | Write *quackish-specific* skills (conventions, release, UX) in the standard format, kept lean with progressive disclosure. |
| 8 | **webapp-testing** and/or **web-design-guidelines** | [anthropics webapp-testing](https://github.com/anthropics/skills/tree/main/skills/webapp-testing), [vercel web-design-guidelines](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines) | Quality bar for UI if the product is a web app. Add [vercel react-best-practices](https://github.com/vercel-labs/agent-skills/tree/main/skills/react-best-practices) only if the stack is React/Next. |

Optional later: `subagent-driven-development` for risky changes; `frontend-design` / `doc-coauthoring` from anthropics/skills; one language testing skill from wshobson/agents.

**Do not** enable `subagent-driven-development` as the default — Superpowers itself calls `executing-plans` the cheaper path.

---

## 5. Token-efficiency practices (ranked by impact)

Sources are abbreviated: Cursor blog = [Best practices for coding with agents](https://cursor.com/blog/agent-best-practices) (Jan 2026); Anthropic CC = [Claude Code best practices](https://www.anthropic.com/research/claude-code-best-practices) (Apr 2025); Skills blog = [Equipping agents with Agent Skills](https://www.anthropic.com/research/equipping-agents-for-the-real-world-with-agent-skills) (Oct 2025); Cost doc = [Optimizing for cost and intelligence](https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence).

### 1. Plan, sign off, then build (highest leverage)

Cursor: “The most impactful change you can make is planning before coding.” Plan Mode researches, asks questions, and writes an editable plan; save it in the workspace (e.g. `.cursor/plans/`) so later agents resume from the doc, not a bloated chat. If the build is wrong, **revert and refine the plan** rather than patching through follow-ups (Cursor blog). Anthropic CC: explore → plan (no code yet) → implement → commit. Specific first prompts cut later course-correction.

### 2. Small tasks, fresh contexts, written handoffs

Start a new conversation (or `/clear`) when switching features, finishing a logical unit, or when the agent repeats mistakes. Continue only while iterating the same feature or debugging what it just built. Long threads accumulate noise after summarization (Cursor blog; Anthropic CC `/clear`).

Handoff = the plan + a short status (what landed, what’s left, how to verify), not a paste of the whole chat. In Cursor, `@Chats` lets the new agent pull only what it needs (Cursor blog). Superpowers’ bite-sized tasks exist so a **fresh** agent can work without prior context.

### 3. Keep always-on instructions lean; put depth in skills

Rules / `AGENTS.md` / `CLAUDE.md` are prepended every turn. Keep them short: commands, invariants, **pointers** to canonical files — not style guides or rare edge cases (Cursor blog, Cursor [Rules docs](https://cursor.com/docs/rules); Anthropic CC). Add a rule only after the same mistake repeats.

Skills load on demand (~100 tokens of metadata until triggered). This is how you get Jobs-level process without paying for it on every typo fix (Skills blog; agentskills.io).

Avoid installing large always-apply Cursor rule packs from awesome-cursorrules.

### 4. Route model and effort; measure cost per completed task

Cost doc: compare models on **cost per completed task**, not per token. For high-volume, checkable work, try a cheaper/faster model first and escalate only when quality fails. Sweep effort before adding a second model. On checkable tasks, Anthropic measured **low effort, re-run failures at high** at about 40% lower cost than everything at high, with a similar pass rate. Changing effort mid-session can break the prompt cache.

Use frontier models for design, hard architecture, and final review; cheaper models for mechanical implementation, lint, and boilerplate — if tests are the gate.

### 5. Don’t put large files or unused tools in context

- Let the agent grep/search; tag a file only when you know it. Irrelevant `@` files confuse and cost tokens (Cursor blog).
- Prefer scripts/code execution over pasting tables or huge files. Anthropic: a 1,862-row CSV pasted (~91k tokens/request) cost ~12× more and scored worse than upload + code execution (Cost doc).
- Skills should *run* helper scripts; only the output enters context (Skills blog).
- Every MCP/tool schema is input **on every turn**. A few MCP servers can add hundreds of tools. Keep 3–5 hot tools always loaded; defer or disable the rest. Unused GitHub MCP toolsets measurably raised cost at the same accuracy (Cost doc). Disable connectors this project does not need.

### 6. Cache the stable prefix; don’t churn it

In agent loops, each turn resends the growing conversation; without a cache, cost grows roughly with the square of turn count. Prompt caching was Anthropic’s largest “free” lever: well-built loops read a median ~84% of input from cache (Cost doc). What breaks the cache: changing tool definitions or order, rewriting earlier tool results, or changing top-level effort mid-session.

Practical implication: keep AGENTS.md, tool lists, and skill metadata stable during a run.

### 7. Cut back-and-forth; batch and don’t poll

Be specific up front; interrupt and redirect early rather than letting a bad approach run (Anthropic CC). Batch independent research/edits; use subagents for exploratory search so the parent context stays small (Anthropic CC). For waitable, unattended work, Anthropic’s Batch API is 50% off (Cost doc) — for Cursor/cloud agents, the analog is: don’t sit in a tight poll loop on CI/deploys; start the job, do other work, and check on completion (or use a notification). Polling burns tokens on repeated “is it done?” turns.

### 8. Verifiable “done” beats extra prompting

Types, linters, and tests give the agent a stop condition (Cursor blog; Anthropic TDD workflow). `verification-before-completion` and a second reviewer agent catch “looks right” failures cheaper than production rework. Independent review in a **fresh** context is a quality gate, not a nice-to-have (Anthropic CC: one Claude writes, another verifies).

---

## 6. Proposed lean workflow (cost × Jobs-level quality)

Jobs-level quality here means: taste and clarity up front, a small number of sharp constraints, ruthless scope control (YAGNI), and nothing ships without a real check. It does **not** mean more agents, more always-on rules, or longer sessions.

### Roles

| Role | Who | Model / effort | Job |
| --- | --- | --- | --- |
| Product / taste | Fred | — | Approves problem, design, and merge. One source of “is this good enough?” |
| Planner | Agent, Plan Mode + brainstorming + writing-plans | Strong model, higher effort | Research, questions, design doc, implementation plan. No production code. |
| Builder | Fresh agent + executing-plans + TDD | Default or cheaper model; escalate on failure | One task (or a tight slice). Tests first. Commit when green. |
| Reviewer | Fresh agent + requesting-code-review + verification-before-completion | Strong model | Review vs plan and north star. No implementing in the same pass. |
| Integrator | Builder or Fred | Cheap/default | Land PR, run full suite, cleanup. |

Cloud agents are good Builders once the plan is written; keep Planner and Reviewer as separate, shorter sessions.

### Loop

```
1. Brainstorm  →  short design Fred actually reads and signs
2. Write plan  →  tasks of ~one session each, each with files + tests + verify steps
3. Fresh builder per task (or per small batch)
      TDD: failing test → minimal code → pass → commit
4. Fresh reviewer vs plan; critical findings block
5. Fix in a new or tight follow-up; re-run tests
6. Merge only when gates are green
```

Use `subagent-driven-development` (subagent + review per task) only for security-sensitive, architectural, or hard-to-undo work.

If a build goes sideways: revert, tighten the plan, restart. Do not “just one more prompt” in a polluted context (Cursor blog).

### Quality gates (cheap to run, expensive to skip)

- **Design sign-off** before code
- **Tests exist and failed before the implementation** (TDD) for behavior changes
- **Automated:** unit/integration tests, typecheck, lint/format
- **Independent review** against the plan (fresh context)
- **Verification-before-completion:** the builder must run the checks, not just claim them
- **Human taste pass** on anything user-facing (UI, copy, API shape)

Encode the gates in a short `AGENTS.md` (commands + “do not merge if X”) and keep the procedure in skills.

### Repo hygiene to set up on day one (once quackish is readable)

- One lean `AGENTS.md` (or Cursor rules): how to test, branch, and what “done” means; link to `north_star.md` rather than pasting it.
- Skills directory in the standard format: start with the shortlist above, plus one **quackish** skill distilled from the north star.
- Plans and handoffs in-repo (e.g. `docs/plans/`), so cloud agents and chat bots share state without long threads.
- CI as the source of truth for tests/lint — agents should run the same commands locally.
- Connect only the MCP servers the project needs.

### What not to do (token traps from the last project, generalized)

- One mega-chat that plans, implements, debugs, and reviews
- Always-on novels in rules / AGENTS.md
- Installing “all the skills” or many MCP servers
- Re-reading whole files and logs every turn
- Frontier model + max effort for every typo
- Tight polling on long jobs
- Shipping without a separate review or a failing-then-passing test

---

## 7. Sources

- https://github.com/obra/superpowers (MIT; README workflow; skills listing)
- https://github.com/anthropics/skills (examples, template, spec pointer; Apache 2.0 on documented skills)
- https://agentskills.io/specification
- https://www.anthropic.com/research/equipping-agents-for-the-real-world-with-agent-skills
- https://www.anthropic.com/research/claude-code-best-practices
- https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence
- https://cursor.com/blog/agent-best-practices
- https://cursor.com/docs/rules
- https://github.com/wshobson/agents
- https://github.com/vercel-labs/agent-skills
- https://github.com/vercel-labs/skills
- https://github.com/ComposioHQ/awesome-claude-skills
- https://github.com/hesreallyhim/awesome-claude-code
- https://github.com/VoltAgent/awesome-agent-skills
- https://github.com/travisvn/awesome-claude-skills
- https://github.com/PatrickJS/awesome-cursorrules

---

## 8. Follow-ups for the parent / Fred

1. ~~Grant GitHub access~~ Cursor GitHub App access works. The repo is empty: write and push `north_star.md` (Fred's sign-off) before any feature work. Optionally grant `user-GitHub-xai` as well; it still 404s.
2. Decide: install Superpowers as a Cursor plugin vs vendoring only the shortlist into the repo (vendoring is more reproducible for cloud agents).
3. After the north star exists, add one thin `quackish` skill distilled from it, and land the lean `AGENTS.md` drafted in `AGENTS.draft.md` (local notes only; not committed).
4. Until a stack is chosen, do not install UI/framework skills or extra MCP servers.

## 9. Tailoring the workflow and shortlist to this repo

Quackish is a **brand-new, empty private repo**. There is no north star, stack, CI, or code. The main risk is spending tokens building a process or product for a vision that has not been written down.

**Sequence (do this first, in order):**

1. One planning session with Fred: write `north_star.md` (problem, who it is for, non-goals, quality bar). Sign off before tooling or code.
2. Land a lean always-on `AGENTS.md` (draft: `/workspace/quackish-notes/AGENTS.draft.md`) that *points at* the north star; keep plans in `docs/plans/`.
3. Vendor or install only the skills needed for this founding phase. Add a thin `quackish` skill later, distilled from the signed north star — not guessed.
4. Choose a stack in a signed plan, then add CI and the same test/lint commands to `AGENTS.md`.
5. Only then run the build loop (TDD → fresh review → merge).

**Shortlist, phased:**

- *Now (docs only):* `brainstorming`, `writing-plans`, `skill-creator`. Enough to get a signed design, a first plan, and later a project skill. Do not enable a large skill catalog.
- *When code exists:* `executing-plans` (default builder), `test-driven-development`, `systematic-debugging`, `requesting-code-review` + `verification-before-completion`.
- *Defer until the north star says so:* `webapp-testing`, `web-design-guidelines`, `react-best-practices`, language packs from wshobson/agents, `mcp-builder`, `subagent-driven-development`. These were listed as optional-if-web/if-risky; the repo does not yet justify them.

**Workflow tweaks:** Fred is the only taste/product owner. Planner and reviewer stay on a strong model; do not spin builder fleets or cloud implementers against an empty tree. One founding design chat, write files, stop. After the first code lands, use the §6 loop unchanged: signed plan → fresh builder + TDD → fresh review → merge. Keep MCP/tool surface tiny (GitHub read/write for this repo is enough to start).

**Still unknown, so do not invent:** product category, target users, architecture, language, or milestones. If Fred already has `north_star.md` locally or in another place, push it to `websfield/quackish` and revisit this section.
