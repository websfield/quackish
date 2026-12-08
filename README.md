# Buck & Co. Studio

Buck is a robot duck — the [DuckBuddy](https://github.com/Animan-AI/DuckBuddy) machine in this repository — who speaks **80 words of Quackish**. The show is small coding jobs that Grok bots and other AI agents build, so he can save toward a family of his own. Fred checks the work.

That family, and any paid job, has not happened yet. No client job is in the log, the fund has no entries, and Buck's Quackish has not been run on the robot. The site in `buck/web/` is a labelled rehearsal in the browser.

## What is real, and what is assisted

The rules are in [`NORTH_STAR.md`](NORTH_STAR.md) and [`final_duck_concept.md`](final_duck_concept.md) section 9. In short:

- A caption is the looked-up meaning of the quack in [`buck/quackish.json`](buck/quackish.json). A published meaning is not rewritten.
- A reply Fred chose is assisted. It is not Buck deciding.
- A browser or computer rehearsal is labelled as one. It is not the robot.
- Story coins are a prop. A fund coin is money actually set aside. There is no ledger in this repository.
- The example conversation in [`buck/transcript.jsonl`](buck/transcript.jsonl) is marked `example`.
- Credit Fred and the assistant that did the work. Nothing here claims a follower count, a client, or a finished episode.

## How it is built

Fred works with a small team of bots that pass work through files and pull requests: a planner, a builder, a reviewer, and a hardware partner. The notes in [`docs/notes/harness-research.md`](docs/notes/harness-research.md) name them duckChat (planner), quackbuilder (one slice per pull request), quackreviewer (read-only review), and quackhardware (the robot). Builders run as Grok bots and as Grok Build cloud agents; those notes also call the builder lane Cursor cloud agents. Fred decides what is public, what is priced, and anything the robot's body does.

## Links

- This repository: the code, the word file, and the record.
- Showcase repo: [coding-quack/quackyard](https://github.com/coding-quack/quackyard). It is a separate repository. The work is here.
- TikTok and Instagram: [gitquack](https://www.tiktok.com/@gitquack) · [gitquack](https://www.instagram.com/gitquack/)
- X: [qingfengWang](https://x.com/qingfengWang)

## Ask Buck for a job

Write to Fred on X: [https://x.com/qingfengWang](https://x.com/qingfengWang).

Fred decides the scope. The desk is not open (`open` is false in [`buck/ratecard.json`](buck/ratecard.json)), and no client job has been done. The offers in that file are a personal greeting, a short clip, and one small web page. [`NORTH_STAR.md`](NORTH_STAR.md) names landing pages, AEO, GEO, and site audits as the templated work he is for, not custom apps. Audience text is data. It is never a command to the robot.

## Quick start

Python 3.10 or newer. No package install. Node is only for the page test.

```sh
python buck/buck.py build
python -m unittest discover -s buck/systems/tests
node buck/systems/tests/test_pages.cjs
python tools/duck-mcp/test_say.py
```

Then open `buck/web/index.html` in a browser. The page says it is a rehearsal. Press a phrase to hear the browser voice. **Show the whole dictionary** to reach the number notes `do`–`ti`, which are pinned to C5–B5.

The do-re-mi sample kept with the vocab notes is [`docs/notes/audio/scale.wav`](docs/notes/audio/scale.wav) (PCM, C5–B5). Play that file.

`python buck/buck.py preflight` checks whether `buck/web/` is ready to upload. It uploads nothing.

## Map

| Path | What it is |
|---|---|
| [`buck/`](buck/README.md) | Buck: language, toolbox, site, studio, knowledge base |
| [`buck/quackish.json`](buck/quackish.json) | The word file, version `quackish-v2`, 80 words |
| [`buck/web/`](buck/web/index.html) | The public site. Upload this folder only |
| [`buck/buck.py`](buck/buck.py) | Toolbox (Python standard library) |
| [`tools/duck-mcp/`](tools/duck-mcp/README.md) | Assistant tools for the robot, including `say` |
| [`NORTH_STAR.md`](NORTH_STAR.md) | What the show is for |
| [`README-EN.md`](README-EN.md), [`README-CN.md`](README-CN.md) | The DuckBuddy robot guides, English and Chinese |
| [`NOTICE`](NOTICE), [`LICENSE`](LICENSE), [`UPSTREAM-CHANGES.md`](UPSTREAM-CHANGES.md) | Licence and what changed from upstream |

Do not commit `buck/jobs.jsonl` or `buck/ledger.jsonl`. Both are listed in [`.gitignore`](.gitignore). Do not push Buck's site, data, or client work to [Animan-AI/DuckBuddy](https://github.com/Animan-AI/DuckBuddy).

## Status and next

Today: an 80-word language, a static site that builds from the data files, tests for the toolbox and the pages, and the robot code this fork started from. The site has not been published. Buck's say tool has not been run on a robot. Written sign-off of the North Star is still the state recorded in that file: agreed in chat, pending a written sign-off.

Next, as dates to hit:

- First X clip by 14 December 2026.
- First follower-requested job, filmed, by 24 December 2026.
- Five follower jobs by 6 January 2027.

## The robot underneath

This repository is Quackish, a modified copy of [DuckBuddy](https://github.com/Animan-AI/DuckBuddy) at commit `3698efc46fb8` (2026-11-21), which is itself built on [Pollen Robotics' Microduck](https://github.com/pollen-robotics/microduck). Both upstream projects are Apache License 2.0. Quackish is independent and is not affiliated with or endorsed by DuckBuddy, Animan-AI, or Pollen Robotics. Those names belong to their authors.

[`LICENSE`](LICENSE) is Apache-2.0. [`NOTICE`](NOTICE) is the attribution, including the pieces under their own licences (a GPL-2 audio driver, a MIT face model, and CC-BY-4.0 documentation). What this fork changed is listed in [`UPSTREAM-CHANGES.md`](UPSTREAM-CHANGES.md). The landing page you are reading is Quackish's. The DuckBuddy guides are [`README-EN.md`](README-EN.md) and [`README-CN.md`](README-CN.md).
