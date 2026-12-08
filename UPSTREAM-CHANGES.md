# Changes to Microduck

This project starts from Pollen Robotics' Microduck at commit `590b986bd8c0` (2026-08-27), Apache License 2.0. Every file below is a Microduck file this project has modified or removed; 724 files are new. The git history of the changes is kept by the maintainer.

## Modified (37)

- `.github/workflows/dev.yml`
- `.github/workflows/prune-dev-releases.yml`
- `btd/src/route.rs`
- `configd/src/net.rs`
- `configd/src/pad.rs`
- `deploy/audio/aic3104-init.sh`
- `deploy/robotd.toml`
- `docs/robot/cheatsheet.md`
- `duck-control/src/bus.rs`
- `duck-control/src/imu.rs`
- `duck-control/src/io.rs`
- `duck-control/src/lib.rs`
- `duck-control/src/model.rs`
- `duck-control/src/policy.rs`
- `duck-control/src/safety.rs`
- `duck-ipc-proto/src/lib.rs`
- `mediad/src/pipeline.rs`
- `mediad/src/route.rs`
- `padd/src/main.rs`
- `pet-detect/Cargo.toml`
- `pet-detect/src/lib.rs`
- `pet-detect/src/worker.rs`
- `robotctl/src/configure.rs`
- `robotctl/src/main.rs`
- `robotctl/src/monitor.rs`
- `robotd-params/src/lib.rs`
- `robotd-params/src/registry.rs`
- `robotd/src/control.rs`
- `robotd/src/intents.rs`
- `robotd/src/main.rs`
- `robotd/src/sound.rs`
- `sounds/src/lib.rs`
- `sounds/src/main.rs`
- `sounds/src/stream.rs`
- `updater/src/ipc.rs`
- `updater/src/robot.rs`
- `updater/src/source/mod.rs`

## Removed (0)

# Changes to DuckBuddy

Quackish starts from [DuckBuddy](https://github.com/Animan-AI/DuckBuddy) at commit `3698efc46fb8` (2026-11-21), Apache License 2.0. Everything above this heading is DuckBuddy's own record of what it changed in Microduck, kept as it was. Below is what this repository changed in DuckBuddy. The current list is whatever `git diff --name-status 3698efc46fb8` prints.

## Modified

- `NOTICE`: the acknowledgement of DuckBuddy, placed above DuckBuddy's own notice
- `.gitignore`: Buck's private job list and ledger, Python caches and local tool state are kept out of git
- `UPSTREAM-CHANGES.md`: this section
- `README-EN.md`: the acknowledgement line, a link to the Duck Manual, a section pointing at the duck character built here, and the Chinese link pointed at `README-CN.md`
- `README.md`: replaced as the repository front page with the Quackish showcase. The DuckBuddy Chinese guide that was here is now `README-CN.md`
- `README-CN.md`: the DuckBuddy Chinese guide, moved from `README.md`, with one sentence pointing at the new front page
- `CONTRIBUTING.md`: a short "Ask Buck for a job" note at the top; the daemon guide below it is unchanged in substance
- `site/build.py`, `site/template.html`, `site/style.css`, `site/content/index.html`: the project site builds two more pages (the Duck Manual and an earlier character workshop)
- `tools/duck-mcp/server.py`, `tools/duck-mcp/README.md`: a `say` tool that speaks Quackish word IDs, and a `phrasebook` tool
- `sounds/src/speak.rs`: pinned pitch for Quackish number words (C5–B5, level envelope only)
- `sounds/src/stream.rs`: `set_pinned` so a pinned note skips vibrato, jitter and pitch glide
- `sounds/src/main.rs`: the `speak` help text shows the `@C5` annotation

## Added

- `buck/`: Buck & Co. Studio, a duck character with his own language, tools, public site, guide and knowledge base
- `final_duck_concept.md`, `claude_duck_concept.md`, `codex_duck_concept.md`: the concept documents behind it
- `site/content/duck-builder.html`, `site/content/duck-workshop.html`, `site/guide/`, `site/test_workshop.cjs`: the Duck Manual and the earlier workshop
- `tools/duck-mcp/test_say.py`: tests for the `say` tool
- `CLAUDE.md`, `NORTH_STAR.md`, `DESIGN.md`, `RUNBOOK.md`, `docs/plans/`, `docs/progress/`, `.claude/`: how this repository is worked on

## Removed

Nothing was dropped. The DuckBuddy Chinese guide moved from `README.md` to `README-CN.md`.

