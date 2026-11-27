# Quackish harness research (round 2)

**Date:** 26 November 2026 (Australia/Sydney, UTC+11)  
**Scope:** Reduce drift from Fred’s idea to a loved, recommendable product; keep token cost down; fit the existing pack and team.  
**Constraints followed:** Read-only on `websfield/quackish`; no commits; no contact with other bots (including sway+).  
**Prior notes:** `skills-research.md` (25 Nov). This file does not replace it.

Screenshots Fred shared pointed at Anthropic’s long-running-apps harness, the Managed Agents workshop, model routing, and a list of skill repos. The attachment files were not present on this box; the sources below were fetched from the official pages.

---

## 1. What already exists in quackish (do not invent a parallel pack)

Private repo `websfield/quackish` (Apache-2.0, default branch `main`) is Buck & Co. Studio on upstream Animan-AI/DuckBuddy (Rust workspace). Buck’s own work lives in `buck/` (Python 3.10+ stdlib toolbox, static HTML/CSS/JS, no bundler). Current focus in `NORTH_STAR.md`: a visitor-ready public site (`buck/web/`), then the first real conversation in the log.

The goal: a stranger can meet Buck, understand a quack without help, and want to come back.

The `.claude/` pack is already strong and should remain the spine:

- Always-on contract: lean `CLAUDE.md` (honesty, public/private split, Quackish parity, human decides body/price/publish).
- Commands: `/shape` (founder-mode brief), `/create-plan`, `/go` (runs shape then plan), `/implement` (fast lane for contained changes), `/review-phase`, `/interrogate` (hostile deep-read of an *artifact*, not of Fred), plus audit/sync/release.
- Skills already in-repo: `public-private-split`, `honest-record`, `quackish-parity`, `robot-actions`, `designing-uis`, `verifying-webapps`, `keeping-it-lean`, `proportionate-testing`, and pack-authoring skills.
- Artifacts already in use: `docs/plans/<feature>-brief.md`, master + phase plans, `docs/progress/<feature>/progress-and-log.md`. Example: visitor-ready-site brief, master plan, phases 1–2.
- Definition of Done already requires: tests/build green, each acceptance criterion named with a proof command, one reviewer verdict per touched Critical Path, a real user path exercised.
- Team (as given, not necessarily encoded in the pack): **duckChat** = Fred’s only contact and planner; **quackbuilder** = Cursor cloud agents, one slice per PR, TDD; **quackreviewer** = read-only PR review; **quackhardware** = physical robot debug partner.

**The gap is not “no process.”** It is: (a) agents still start from an incomplete picture of Fred’s intent; (b) “done” is not always negotiated as testable behaviour *before* code; (c) reviewers can grade diffs without clicking a running site the way a stranger would; (d) builders can self-congratulate; (e) there is no post-ship loop with real visitors against the North Star (“understand a quack unaided, want to return”).

---

## 2. Official source: Anthropic harness for long-running apps

**Canonical article (verified):** [Harness design for long-running application development](https://www.anthropic.com/research/harness-design-long-running-apps) — 24 March 2026, Anthropic research.

### Failure modes they measured

1. **Context rot / “context anxiety.”** Long tasks lose coherence; some models wrap up early as they think they are near the context limit. A **context reset + structured handoff file** is cleaner than in-place compaction (compaction keeps residual anxiety). Later models (Opus 4.5+) needed this less; they eventually dropped mid-build resets and used compaction. For quackish, still prefer **fresh builder/reviewer sessions per slice**, with the contract + progress file as the handoff — Cursor cloud agents already work this way if we insist on it.
2. **Self-evaluation.** Agents praise their own work, especially on taste. Even with verifiable tests they can talk themselves into approving bugs. **Separating generator from evaluator** is the lever. The evaluator is still an LLM and still lenient; it must be *tuned to be skeptical* (few-shot failures, hard thresholds). Out of the box, “Claude is a poor QA agent”: it finds issues, then decides they are not a big deal.

### Frontend experiment (taste made gradable)

They refused the question “is it beautiful?” and used four criteria, weighting the first two more heavily (models already pass craft/function by default, and fail originality):

- **Design quality** — coherent whole, mood, identity (not a pile of parts).
- **Originality** — deliberate choices; stock/AI-slop patterns fail (e.g. purple gradients on white cards).
- **Craft** — type hierarchy, spacing, contrast (competence check).
- **Functionality** — can a user complete the task without guessing?

The evaluator used **Playwright MCP on the live page** (navigate, screenshot, interact), not a static screenshot. 5–15 iteration loops. Generator could refine or pivot after each score.

For Buck, these four should be **rewritten against `DESIGN.md`** (workbench, cutting mat, no gradients, no second typeface, no dark mode, no generated robot photos, honesty of captions). Do not import Anthropic’s generic “be distinctive” in a way that violates the design system.

### Full-stack three-agent architecture (first version)

- **Planner** — turns a 1–4 sentence prompt into a high-level product spec (ambitious on scope, *not* granular implementation, so a wrong technical guess does not cascade). In their demo, the planner also read the **frontend-design skill** to set a visual language.
- **Generator** — one feature per sprint; may self-check, then hands to QA. Git for version control.
- **Evaluator** — clicks the running app (UI, APIs, data). Grades **product depth, functionality, visual design, code quality**. Each criterion has a **hard threshold**; any miss fails the sprint and returns detailed feedback.

**Sprint contract (the drift killer):** before any code, generator and evaluator negotiate what “done” means and how it will be tested. They iterate until they agree. Communication is **via files**, not a shared chat. Then the generator builds against the contract. Example: one sprint had 27 testable criteria; evaluator findings named the broken function and the fix.

They later **removed the sprint construct** when a stronger model could hold a whole build. Planner and evaluator still added value: without a planner, the generator under-scoped; the evaluator was worth the cost only when the task sat *beyond* what the model did reliably solo. Principle, also in [Building Effective Agents](https://www.anthropic.com/research/building-effective-agents): start simple; add harness complexity only when the model cannot do it alone.

Cost honesty: a solo run was ~20 min / $9; the full harness ~6 hr / $200, with clearly better, actually-working software. Use the expensive loop on **visitor-facing or honesty-critical** work, not on typo fixes (the pack already has a fast lane).

**progress.md:** the article emphasises structured handoff artifacts and logs the evaluator walks; it does not mandate that exact filename. Quackish should keep `docs/progress/<feature>/progress-and-log.md` and put evaluator findings there.

---

## 3. “Ship your first Managed Agent” (YouTube, ~37–45 min workshop)

**Verified pages:**

- Video: [Ship your first Managed Agent](https://www.youtube.com/watch?v=19HDQ9HppOA) (Isabella He, Anthropic Applied AI; Code w/ Claude 2026).
- Session page: [claude.com/code-with-claude/session/ldn-ext-ship-your-first-managed-agent](https://claude.com/code-with-claude/session/ldn-ext-ship-your-first-managed-agent) (London, 20 May 2026, 11:00–11:45).
- Webinar recap: [How to ship and scale agents with Claude Managed Agents](https://claude.com/resources/webinars/ship-your-first-claude-managed-agent).
- Workshop repo: [anthropics/cwc-workshops](https://github.com/anthropics/cwc-workshops) → `ship-your-first-managed-agent/`.

**What it teaches (mental model, not a migration):**

Claude Managed Agents is a *hosted* harness: the agent loop runs **server-side**, so closing the laptop does not kill work (durability). Three primitives:

1. **Agent** — “brain”: system prompt, model, MCP servers, skills (persona and capabilities).
2. **Environment** — “hands”: the container where tools actually run (files, logs, code).
3. **Session** — ties one agent instance to one environment; streams events to the user.

The workshop builds an incident-investigator in six functions (environment, upload logs, define agent, start session, stream, custom local tools). Later sessions add subagents, vaults, and memory (“dreaming”).

**For quackish:** do **not** move the studio onto Anthropic Managed Agents. Take the ideas: durable state lives in **repo files** (brief, contract, progress), not in a chat; skills are capabilities loaded on demand; a session is one slice; custom tools should be scripts (`buck.py`, tests) rather than a new MCP zoo. Builders are Cursor cloud agents and Grok Bot chat bots — the same file-mediated loop works across those harnesses.

---

## 4. Mode engineering / model routing

Do not pay a frontier model for every step. Official and practical sources:

- Anthropic [Optimizing for cost and intelligence](https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence): prompt caching first; trim unused tools; **scripts/code execution over pasting data**; compare **cost per completed task**; cheaper model first on checkable work; **low effort, re-run failures at high** (~40% cheaper in their coding tests); Batch API for waitable work; changing effort mid-session can break the cache.
- Cursor [Best practices for coding with agents](https://cursor.com/blog/agent-best-practices): plan first; fresh chat at task boundaries; lean always-on rules; skills on demand.
- Routing pattern (cheap model for empty polling is wasteful — **a script should gate the agent**): only start an agent when a file, CI run, or inbox actually changed.

See §7 for the quackish routing table.

---

## 5. Spec-driven development, interviews, and “loved by users”

Steal practices; **do not install a second methodology pack** on top of `.claude/`.

| Method | Source | What to steal | What not to do |
| --- | --- | --- | --- |
| GitHub Spec Kit | [github/spec-kit](https://github.com/github/spec-kit) (MIT; constitution → specify → plan → tasks → implement → converge) | Written spec before code; human reviews each step; converge until checks pass | Do not add `/speckit-*` beside `/shape` `/create-plan` `/go` |
| Kiro Feature Specs | [kiro.dev/docs/specs](https://kiro.dev/docs/specs/) — `requirements.md`, `design.md`, `tasks.md`; Requirements-First vs Design-First | User stories + testable acceptance criteria (EARS-style); keep design separate from tasks | Do not create a parallel `specs/` tree; map onto existing brief / phase plan / contract |
| BMAD Method | [bmad-code-org/BMAD-METHOD](https://github.com/bmad-code-org/BMAD-METHOD) | Role separation (spec vs build); size the ceremony to the change | Do not install the full multi-agent method; the team already has roles |
| Interview-first / “grill me” | [Interview to a Spec](https://ramparte.github.io/agent-building-playbook/patterns/interview-to-a-spec.html); Claude “let the agent interview you” then write a spec and **implement in a fresh session** | Skeptical questions *before* `/create-plan`; reflect the job back; refuse to code until Fred can reject a short written brief | `/interrogate` is the wrong tool — it deep-reads *files*, it does not grill Fred. Extend `/shape` (it already has `AskUserQuestion`) so visitor-facing work cannot skip the interview |
| Acceptance criteria / story mapping | Standard agile + the Anthropic sprint contract | Every criterion names a user-visible behaviour and a proof (test, command, or Playwright path). The pack already requires this in DoD — enforce it in the **contract**, not only after the fact | Vague “make it nicer” criteria |
| Design review with screenshots | Anthropic evaluator + `DESIGN.md` | Reviewer walks the running site, attaches screenshots to the progress log, scores against Buck’s design dials | Reviewing only the HTML diff |
| Usability + recommend loop | North Star itself; NPS as a *question*, not a vanity dashboard | After a shareable build: a few real strangers, unaided, “what did that quack mean?” and “would you come back / tell a friend?” Log in `FEEDBACK.md` (the pack already describes this ledger) | Paying for analytics or a request form now (those are Non-goals) |
| Quackish language evals | Existing `buck/systems/tests/cases.json` is already the parity source for `quackish.py`, `quack.js`, and `tools/duck-mcp/server.py` | Keep language rules in **scripts/tests**, not an LLM judge. Add fixtures for: published meanings never change; captions are lookups; rehearsals labelled; any length/vocabulary cap Fred confirms (an “80-word” rule was requested; it is **not** stated in `NORTH_STAR.md`, `CLAUDE.md`, or `DESIGN.md` on this pass — confirm before encoding). Human eval for unaided comprehension (rung 0) | Letting a model “grade” whether a caption feels right |

---

## 6. Skill / repo survey (verified 26 Nov 2026)

Judged against: static site + Python toolbox + Rust robot + a character that needs voice and delight. Default: **keep the existing pack; no catalog bloat.**

| Repo | Exists? | License (API/README) | Verdict for quackish |
| --- | --- | --- | --- |
| [anthropics/skills](https://github.com/anthropics/skills) `frontend-design` | Yes | Many skills Apache-2.0; no root license — check the folder | **Add (narrow):** use as a reference to tighten `designing-uis` and the evaluator rubric. Bind it to `DESIGN.md` so it cannot invent a new look. |
| [anthropics/skills](https://github.com/anthropics/skills) (whole catalog) | Yes | same | **Skip** installing the catalog. `webapp-testing` may inform `verifying-webapps` the same way — copy patterns, don’t add a second skill with a different stack. |
| [obra/superpowers](https://github.com/obra/superpowers) | Yes | MIT | **Don’t install the plugin.** The pack already covers plan / TDD / review. Borrow interview + “fresh context per task” habits only (see prior `skills-research.md`). |
| [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | Yes | Apache-2.0 | **Park.** Excellent later for show clips (HTML → MP4). Not in current focus (visitor-ready static site). Would add tooling weight. |
| `coleam00/ai-second-brain` | **No** (404) | — | Closest live repos: [coleam00/second-brain-starter](https://github.com/coleam00/second-brain-starter), [coleam00/second-brain-skills](https://github.com/coleam00/second-brain-skills). **Skip.** A persistent always-on assistant conflicts with North Star “cheap to start / no always-on agent” for the first rungs. |
| `notebooklm-skill` | Several | [PleasePrompto/notebooklm-skill](https://github.com/PleasePrompto/notebooklm-skill) **archived** Sep 2026; [claude-world/notebooklm-skill](https://github.com/claude-world/notebooklm-skill) is a different unofficial integration | **Skip** as a project skill. Optional personal research tool for duckChat later; not product code. |
| [blader/humanizer](https://github.com/blader/humanizer) | Yes | MIT | **Optional, copy only.** Useful as a *reviewer* checklist against AI-slop microcopy. Must not rewrite captions or invent friendlier-but-untrue claims. `DESIGN.md` voice already says: plain, present tense, dry, jokes only in notes. |
| [AgriciDaniel/claude-seo](https://github.com/AgriciDaniel/claude-seo) | Yes (this is the live “claude-seo”) | MIT | **Skip now.** 26 sub-skills is catalog bloat; sitemap/analytics were explicitly out of the visitor-ready brief. Revisit after the site is live if search matters. |
| [antfu/skills](https://github.com/antfu/skills) | Yes | MIT | **Skip.** Vue/Vite/docs-oriented; pages must work from disk with no bundler. |
| [JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman) | Yes | Apache-2.0 | **Trial only on quackbuilder.** It shortens agent *output* and tool traces (“few token do trick”). Do **not** apply to visitor copy, briefs, or contracts Fred has to read. |
| [garrytan/gstack](https://github.com/garrytan/gstack) | Yes | MIT | **Skip.** 23 opinionated roles overlap `/shape`, reviewers, and release commands. High token and process cost. |
| [openai/codex-plugin-cc](https://github.com/openai/codex-plugin-cc) | Yes | Apache-2.0 | **Skip.** It runs Codex *inside Claude Code*. This team uses Cursor cloud agents and Grok Bot. |
| [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) | Yes | MIT | **Skip now.** CRO/email/growth pack fights Non-goals (no request form, payments, or customer automation yet). |

**Recommended adds (3, maybe 5 later):**

1. **frontend-design** (single skill from anthropics/skills) — taste evaluator, constrained by `DESIGN.md`.
2. **Playwright visitor-path eval** — not a third-party skill: a small script + `verifying-webapps` update so quackreviewer *must* click the running `python -m http.server` site. This is the Anthropic evaluator, fitted to Buck.
3. **caveman** (optional trial) on builders only, for token hygiene.
4. Later: **hyperframes** when episodes/clips start.
5. Later: a thin **humanizer-inspired** checklist inside honest-record / designing-uis, not the full skill if it fights honesty.

---

## 7. Proposed quackish harness (idea → shipped feature)

Map Anthropic’s planner / contract / generator / evaluator onto **people and files this repo already has**. Add only the missing gates.

### Roles

| Role | Who | Must not do |
| --- | --- | --- |
| Taste / merge / publish / robot body | **Fred** | Nothing ships, is priced, or moves the robot without him |
| Planner (single contact) | **duckChat** | Must not write production code in the same session as the plan; must not grade the PR it planned as if it were independent QA |
| Generator | **quackbuilder** (Cursor cloud agent, one slice / one PR, TDD) | Must not mark Ready; must not review its own PR |
| Evaluator | **quackreviewer** (fresh, read-only) + existing Critical Path skills | Must not implement the fix in the review session |
| Hardware partner | **quackhardware** | Audience text is never a robot command |

### Files (reuse names; add only `*-contract.md`)

```
docs/plans/<feature>-brief.md              # /shape — already exists
docs/plans/<feature>-master-plan.md        # /create-plan — already exists
docs/plans/<feature>-phase-N.md            # already exists
docs/plans/<feature>-phase-N-contract.md   # NEW: testable “done” agreed before code
docs/progress/<feature>/progress-and-log.md
```

A `contract.md` is short: scope for *this* slice, user-visible acceptance criteria (each with a proof: unittest name, `buck.py` command, or a Playwright path), explicit non-goals, honesty/public-data checks if relevant, and the evaluator’s hard thresholds (function, design-vs-DESIGN.md, code, and — for the site — “stranger can play a quack and know what it means without a guide”).

### Flow

1. **Fred states an idea** to duckChat only.
2. **Interview (`/shape`, strengthened).** For anything visitor-facing or underspecified, duckChat *grills* until it can restate the job, the first-visit path, what would make someone recommend it, and how this fails (pre-mortem). Small, named-surface fixes still take the fast lane (existing rule). Output: `*-brief.md`.
3. **Fred signs the brief.** No plan, no code, until he chooses As-asked / Right-sized / 10-star. This is the first drift gate.
4. **Plan (`/create-plan`).** High-level phases and risks; implementation detail stays light (Anthropic planner lesson). Flag North Star / Non-goals.
5. **Sprint contract (new gate).** duckChat drafts `*-phase-N-contract.md`. quackreviewer (or duckChat in a *separate* “evaluator” pass — never the upcoming builder) challenges criteria that are untestable or off-brief. **Fred signs.** No cloud agent is launched before this file exists.
6. **Build.** Fresh quackbuilder session: contract + only the files it needs. TDD. One slice, one PR. Record evidence lines in `progress-and-log.md` (`<command> · exit <code> · <assertion>` — already required by CLAUDE.md).
7. **Script gates (no LLM):** `python buck/buck.py build` + unittest + `test_pages.cjs` + `test_say.py` + `buck.py check`. Language parity via `cases.json`. Public/private leak tests. Word/meaning invariants once confirmed.
8. **Independent evaluate.** Fresh quackreviewer: Critical Path skills (public-private, honest-record, parity, robot-actions) **and**, for site changes, Playwright on the running site with screenshots and hard thresholds. Fail → comments on the contract/progress file, builder retries in a **new** session. The reviewer does not “decide it’s fine.”
9. **Fred’s taste pass** on anything user-facing. Then merge. Publish still waits for him (`preflight` uploads nothing).
10. **After it can be shared:** a few real people, unaided. Log whether they understood a quack and whether they would return or recommend. That is the North Star metric — not the builder’s or reviewer’s score.

Hardware work uses the same contract idea (safe actions, human confirmation) with quackhardware; it never bypasses “audience text is data, not a command.”

### Where drift is caught early

| Drift type | Gate that catches it |
| --- | --- |
| Communication / incomplete picture | Interview + signed brief, before a plan |
| Building the wrong thing | Contract negotiated against the brief; reviewer challenges criteria |
| Agent starts coding immediately | No builder session without a signed contract (fast lane only for named-surface fixes) |
| Self-grading | Different bot/session evaluates; hard thresholds; scripts for objective checks |
| Pretty but unusable / untrue | Playwright + honesty skills + Fred’s taste + later real visitors |
| Scope creep vs Non-goals | `/shape` North Star check; contract non-goals |

### Do not restructure the repo into `agent/ tools/ prompts/ tests/ data/ logs/`

That layout is for *shipping an agent product*. Quackish is a show + toolbox + adopted robot. Keep `buck/`, `tools/`, `.claude/`, `docs/plans`, `docs/progress`, and `buck/systems/tests/`. A small `buck/systems/tests/playwright/` (or similar) is enough for the visitor-path eval.

---

## 8. Token-saving routing rules

1. **Scripts first.** Tests, `buck.py check/build/preflight`, parity, leak checks, “did CI finish?” — no model. Do not poll CI or deploys with an agent; wait for completion or a hook.
2. **Cheap / fast model:** classify a request, summarize a log, draft a checklist, mechanical refactors behind a green test. Escalate if the contract is ambiguous.
3. **Default builder model:** implement one contracted slice with TDD. Retry failures at higher effort rather than starting at max (Anthropic cost doc).
4. **Strong model, higher effort:** `/shape` interview, planning, contract negotiation, taste/UX evaluation, honesty and parity reviews, anything that can leak private data or move the robot.
5. **Lean context:** CLAUDE.md stays short; skills load on demand; builders get the contract + relevant paths, not the whole chat that produced the plan; no unused MCP servers (Playwright only for evaluator sessions).
6. **Fresh sessions** at brief | plan | build | review boundaries. Handoff is files, not pasted transcripts.
7. **Evaluator is not always-on.** Use the full Playwright + rubric loop when the slice is visitor-facing, design-sensitive, or beyond what tests already lock. Skip it for a contained data typo if scripts and the Critical Path table already cover it.
8. **Caveman / terse output** only in builder traces, never in artifacts Fred or visitors read.
9. **Keep the always-on prefix stable** during a run (caching). Don’t churn rules mid-slice.

---

## 9. Challenge questions for Fred (reduce drift)

These are the questions `/shape` should actually ask for visitor-facing work — not generic “any constraints?”

1. **Who is the first visitor, really?** A friend you can text, a stranger from DuckBuddy, a child, a journalist? Where do they land from (a link, a video, standing in front of the robot)?
2. **Walk the first 30 seconds.** What must they see, hear, and be able to do *alone* before they bounce? What is the single quack they should understand?
3. **What would make them recommend Buck** to a friend — a feeling, a specific moment, a clip, a word they learned? If that moment is not on the v1 site, should v1 even ship?
4. **How will we know rung 0 is true?** How many strangers, what counts as “guessed correctly without help,” and who records the result?
5. **Honesty edge:** where is the line between a charming show and a lie? Which sentences on the site would embarrass you if a visitor later met the real duck and felt misled?
6. **Voice:** when the page speaks English, should it sound like `DESIGN.md` (plain, dry, present tense) or warmer? Which AI-slop phrases are banned in your ear?
7. **Scope after “upload-ready”:** is the next unlock a real logged conversation, a clip, or the robot in the room? What stays a Non-goal even if it would be impressive (comments, payments, livestream, a second character)?
8. **The “80-word” rule:** what exactly is it (vocabulary size, max utterance, something else)? Should a failing automated check block a PR, or is the only real test a human reading a quack unaided?

---

## 10. Sources (verified URLs)

- https://www.anthropic.com/research/harness-design-long-running-apps
- https://www.anthropic.com/research/building-effective-agents
- https://www.youtube.com/watch?v=19HDQ9HppOA
- https://claude.com/code-with-claude/session/ldn-ext-ship-your-first-managed-agent
- https://claude.com/resources/webinars/ship-your-first-claude-managed-agent
- https://github.com/anthropics/cwc-workshops
- https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence
- https://cursor.com/blog/agent-best-practices
- https://github.com/github/spec-kit
- https://kiro.dev/docs/specs/
- https://github.com/bmad-code-org/BMAD-METHOD
- https://ramparte.github.io/agent-building-playbook/patterns/interview-to-a-spec.html
- Skill repos listed in §6 (API-verified except the 404 and the archived NotebookLM fork)
- In-repo (private, read-only): `NORTH_STAR.md`, `CLAUDE.md`, `DESIGN.md`, `.claude/commands/shape.md`, `.claude/commands/interrogate.md`, `docs/plans/visitor-ready-site-brief.md`, pack skills and progress layout

## 11. Suggested next step (for duckChat / Fred)

Do not start a builder. Walk the eight questions, then add `*-contract.md` to the visitor-ready-site *current* phase before more implementation, and give quackreviewer a Playwright first-visit path bound to `DESIGN.md`.
