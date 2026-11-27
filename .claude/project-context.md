# Project context

The longer-form context the orchestration commands read. `CLAUDE.md` holds the rules; this holds the map. Written 2026-11-22 from a read of the repository. Where a fact was not found, it says "none found".

## What this repository is

Two projects in one checkout:

1. **DuckBuddy** (upstream, `https://github.com/Animan-AI/DuckBuddy`): an open-source robot duck. A Rust workspace of daemons that run on the robot, Python services under `tools/`, hardware, training, and a project website under `site/`. This checkout is not the place its releases are cut. This repository's `origin` is `websfield/quackish`. Never push to Animan-AI/DuckBuddy.
2. **Buck & Co. Studio** (`buck/` in this repository): one duck, Buck, a family quack. He works hard so he can raise a family; the AI does the build, and Fred checks. `NORTH_STAR.md`, agreed with Fred in chat on 2026-11-27 and pending his written sign-off, is the direction. `buck/README.md` is the front door. Nothing in it has been run on a robot.

Day-to-day work here is on `buck/`, with small touches to `tools/duck-mcp/` and `site/`.

## Stack

| Part | Stack | Notes |
|---|---|---|
| Robot daemons | Rust workspace, stable 1.89+ (`CONTRIBUTING.md`) | **`cargo` is not installed on this machine**: no Rust command can be run here |
| `buck/` tools | Python 3.11, standard library only (`buck/buck.py`, `buck/systems/*.py`) | Needs Python 3.10 or newer. No `requirements.txt`, no virtual environment |
| `buck/` pages | Static HTML, CSS and JavaScript. No bundler, no framework, no `package.json` | Pages open straight from disk; data arrives as `assets/data.js`, written by the build |
| Page-rule tests | Node.js 22, one file (`buck/systems/tests/test_pages.cjs`), no dependencies | Node is used for nothing else in `buck/` |
| Robot-side Python | `tools/duck-mcp/server.py` needs the `mcp` package, installed on the robot only | `test_say.py` uses a stand-in when `mcp` is missing |
| Project website | `site/build.py`, needs `markdown` and `pymdown-extensions` (`.github/workflows/pages.yml` pins `markdown==3.7`, `pymdown-extensions==10.16`) | Output in `site/_site` |

## Units

| Unit | Path | Owns |
|---|---|---|
| Toolbox | `buck/buck.py` | The one command: `words`, `caption`, `hear`, `say`, `card`, `skill`, `teach`, `log`, `fund`, `desk`, `triage`, `check`, `build` |
| Language | `buck/systems/quackish.py`, `buck/quackish.json` | Reading, captioning, composing and refusing a Quackish line; the word file |
| Record | `buck/systems/transcript.py`, `buck/transcript.jsonl` | Every turn of every conversation. Published as written |
| Meters | `buck/systems/meters.py`, `buck/skills.json`, `buck/ledger.jsonl` | The skill ladder, the session log, the studio fund |
| Front desk | `buck/systems/frontdesk.py`, `buck/ratecard.json`, `buck/jobs.jsonl` | Sorting a request, the job list, the earned words |
| Checks | `buck/systems/checks.py` | Everything checkable without a robot; `build` refuses while any fails |
| Site generator | `buck/systems/sitegen.py` | `public_data()` → `web/assets/data.js`; `studio_data()` → `studio/assets/data.js`; `skills.md`; `KNOWLEDGE.md` |
| Storage | `buck/systems/store.py` | Plain JSON and JSON Lines in `buck/`; `BUCK_HOME` points at another copy (the tests use it) |
| Public site | `buck/web/` (`index.html`, `assets/site.js`, `quack.js`, `buck.css`, `site.css`, `favicon.svg`, generated `data.js`) | What visitors see. The whole upload set |
| Studio pages | `buck/studio/`, `buck/index.html` | Guide, prototype, knowledge base. Private; never uploaded |
| Robot tools for assistants | `tools/duck-mcp/server.py` | Head, sounds, rest, and `say` by word ID, over robotd's socket |
| Project website | `site/` | The DuckBuddy project page, including the Duck Manual (`site/content/duck-builder.html`) with its own copy of the word list |
| Robot daemons | `robotd/`, `updater/`, `configd/`, `btd/`, `padd/`, `mediad/`, `tof/` and the libraries in `CONTRIBUTING.md` → *The layout* | Upstream. Not changed by Buck's work |

Generated, never edited by hand: `buck/web/assets/data.js`, `buck/studio/assets/data.js`, `buck/skills.md`, `buck/KNOWLEDGE.md`.

## Critical Paths

| Path | Rule in one line | Skill | Reviewer | Full gates? |
|---|---|---|---|---|
| Public/private split | Only `buck/web/` is public, and only what `public_data()` returns goes into it | `public-private-split` | `public-private-split-reviewer` | yes |
| Honest record & captions | A caption is the looked-up meaning; published meanings never change; every line says who chose it and how it was played | `honest-record` | `honest-record-reviewer` | no |
| Quackish rule parity | The rules exist in three copies; change all three, with a shared case | `quackish-parity` | `quackish-parity-reviewer` | no |
| Robot actions & earned words | Only gated tools act; audience text is never a command; `done` and `paid` wait for his human | `robot-actions` | `robot-actions-reviewer` | yes |

## Reviewer and skill inventory

**Project reviewers** (`.claude/agents/`, generated 2026-11-22): `public-private-split-reviewer`, `honest-record-reviewer`, `quackish-parity-reviewer`, `robot-actions-reviewer`. Each is `tools: Read, Grep, Glob`, `effort: max`, no model pin.

**Pack reviewers**: `code-reviewer`, `security-reviewer`, `production-reviewer` (on demand), `simplification-reviewer` (advisory), `plan-reviewer`.

**Pack critics** (for `/audit`): `accessibility-critic`, `architecture-critic`, `correctness-critic`, `operability-critic`, `outbound-truth-critic`, `supply-chain-critic`, and `_critic-template` (a template, not runnable).

**Project skills** (`.claude/skills/`): `public-private-split`, `honest-record`, `quackish-parity`, `robot-actions`.

**Pack skills**: `auditing-with-critics`, `authoring-guardrail-rules`, `authoring-project-skills`, `build-disciplines`, `designing-uis`, `discovering-project-skills`, `keeping-it-lean`, `outbound-truth`, `proportionate-testing`, `ui-design-tools`, `using-the-pack`, `verifying-webapps`.

No implementer agents were generated: one person, one small surface.

## Commands

```sh
# Buck: check, build, test
python buck/buck.py check                              # every data file
python buck/buck.py build                              # check, then write data.js (x2), skills.md, KNOWLEDGE.md
python -m unittest discover -s buck/systems/tests      # the tools
node buck/systems/tests/test_pages.cjs                 # the pages' rules match the tools
python tools/duck-mcp/test_say.py                      # the say tool, with a stand-in for the robot

# Buck: look at the public site as a host would serve it
python -m http.server 8000 --directory buck/web

# Project website
python site/build.py                                   # needs markdown, pymdown-extensions

# Other tests present
python tools/persona/test_persona.py
node site/test_workshop.cjs

# Upstream Rust (cannot run on this machine: no cargo)
cargo test --workspace
cargo fmt --all
```

There is no lint or typecheck command for `buck/`: none found.

## Production surfaces

| Surface | What exists | Evidence |
|---|---|---|
| Tests | The three Buck commands above. They copy the data files to a temporary folder, so the real transcript, fund and job list are untouched | `buck/systems/tests/test_buck.py` (`BuckCase.setUp`), `test_pages.cjs`, `tools/duck-mcp/test_say.py` |
| Coverage | **None found** for Python or JavaScript. Rust: `cargo llvm-cov` with a line floor (`COVERAGE_FLOOR`) | `.github/workflows/ci.yml`, job `coverage` |
| Browser checks | No committed browser harness for `buck/web/`. A Playwright MCP is available to the session for looking at the page | none found in the repository |
| CI | `ci.yml` runs Rust `fmt`, `clippy`, `test`, a shell lint, an `xtask` smoke test, a board test and coverage, and skips `docs/**` and `**/*.md`. **No CI job runs the Buck tests**: no workflow mentions `buck` | `.github/workflows/ci.yml`; a search of `.github/workflows/` for `buck` finds nothing |
| Deploy automation | `pages.yml` builds `site/` and deploys `site/_site` to the **upstream** project page. Nothing deploys `buck/web/` | `.github/workflows/pages.yml` |
| Logging and observability | **None found** for `buck/`: it is a command-line tool and a static site, with no logger, error tracker or analytics | — |
| Migrations and schema | **None.** Data is plain JSON and JSON Lines; no database | `buck/systems/store.py` |
| Performance, compliance, SLO budgets | **None found** in `buck/`, `NORTH_STAR.md` or the concept documents | — |
| Third-party requests from the public page | **None.** The Archivo font is served from `buck/web/assets/fonts/` | `buck/web/assets/buck.css` |
| Secrets | None used by `buck/`. The root `.gitignore` keeps `*.key`, `*.pem` and `secret*` out of git for the upstream signing material | `.gitignore` |

## Things to know before changing anything

- `buck/` is untracked in git, and `buck/.gitignore` ignores only `__pycache__/`. `buck/jobs.jsonl` and `buck/ledger.jsonl` are private and would be committed with the folder. `origin` is the upstream public repository.
- Port 8765 on this machine may already be serving another local site. Check before binding a port.
- The Quackish rules exist three times (Python, browser, robot tool) and the word list twice more (the Duck Manual, the robot's copy). Only `buck/systems/tests/cases.json` and `test_pages.cjs` hold them together.
- The say tool's "confirmed by human" is a flag the assistant sets; it is not tied to the job list. Its vocabulary level is not applied on the robot. Both are known and documented in `buck/README.md`.
- No session has been run: every rung is `idea`, the job list and ledger are empty, and every transcript line is a marked example.
