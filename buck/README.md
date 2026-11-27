# Buck & Co. Studio

Buck is a small robot duck and a family quack. He works hard so he can raise a family, one quack at a time. The AI does the build, and Fred checks. This folder is
everything about him that is not the robot itself: his character, his language, his conversations,
his two meters, a public site, a prototype, a guide to building it all, and a knowledge base.

It follows [the final concept](../final_duck_concept.md). The robot is DuckBuddy, the open-source
project the rest of this repository holds. **Nothing here has been run on a robot.**

## The five parts

| Part | Open | What it is |
|---|---|---|
| 1. Interactive guide | [`studio/guide.html`](studio/guide.html) | 24 steps in six stages, from four paper cards to a paid job. Each has its actions, commands, a test, and what to do when stuck |
| 2. Prototype | [`studio/prototype.html`](studio/prototype.html) | The end product in a browser tab: a conversation, a reply in Quackish, a caption, the meters, the front desk |
| 3. Public site | [`web/index.html`](web/index.html) | What visitors see. The folder `web` is the whole site and can be uploaded to any static host |
| 4. Supporting systems | [`buck.py`](buck.py), [`systems/`](systems), [`../tools/duck-mcp`](../tools/duck-mcp/README.md) | One command for his words, conversations, meters and front desk; and a `say` tool that lets an assistant speak through the robot |
| 5. Knowledge base | [`studio/kb.html`](studio/kb.html), [`KNOWLEDGE.md`](KNOWLEDGE.md) | One entry per part of the project: summary, detail, how to use it, links |

Start at [`index.html`](index.html): it lists every part, with links straight into each one's sections.

## First run

```sh
python buck/buck.py build      # check every data file, then write what the pages read
```

Then open `buck/index.html` in a browser. The pages are static and work straight from disk.
Python 3.10 or newer is the only requirement; Node.js is needed for one optional test.

## The files everything shares

| File | Holds | Changed by |
|---|---|---|
| [`character.md`](character.md) | Who Buck is, and the rules for an assistant | You |
| [`quackish.json`](quackish.json) | The one word file: 80 words, 36 named phrases, a version | You, rarely. A published meaning stays fixed |
| [`skills.json`](skills.json) | The skill ladder, taught phrases, the session log | `buck.py skill`, `teach`, `log` |
| [`transcript.jsonl`](transcript.jsonl) | Every turn of every conversation. Published as written | `buck.py hear`, `say`, `card` |
| [`ledger.jsonl`](ledger.jsonl) | The studio fund's entries. Private; only the balance is published | `buck.py fund`, `desk paid` |
| [`jobs.jsonl`](jobs.jsonl) | The job list, as an event log. Private | `buck.py desk` |
| [`ratecard.json`](ratecard.json) | What Buck may take on, and what goes to his human | You |
| [`brain.json`](brain.json) | The rehearsal brain's rules for the pages | You |
| [`site.json`](site.json) | The public site's settings | You |
| [`guide.json`](guide.json) | The guide's steps | You |
| [`kb/`](kb) | The knowledge base's entries | You |

Written by `build`, not by hand: `web/assets/data.js`, `studio/assets/data.js`, `skills.md`,
`KNOWLEDGE.md`, and the lines between the two `head` markers in `web/index.html`.

## The toolbox

```sh
python buck/buck.py words                      # what he may say today
python buck/buck.py caption "ke4 , ko4 !"      # Quackish to plain English
python buck/buck.py caption --from-model "嘎！" # caption what the robot's model wrote
python buck/buck.py hear claude "Ready?"       # someone speaks to him
python buck/buck.py say rest                   # he replies, by ID; the turn is recorded
python buck/buck.py teach thanks               # one more phrase, ahead of its level
python buck/buck.py skill 0 works              # a rung of the ladder
python buck/buck.py log "what changed" "what happened" --kept
python buck/buck.py desk add "Sam" "a request" # sorted: standard, or forward to his human
python buck/buck.py fund                       # the studio fund
python buck/buck.py preflight                  # build, then say whether buck/web/ is ready to upload
python buck/buck.py --help
```

## Tests

```sh
python -m unittest discover -s buck/systems/tests   # the tools
node buck/systems/tests/test_pages.cjs              # the pages' rules match the tools (needs Node.js)
python tools/duck-mcp/test_say.py                   # the say tool, with a stand-in for the robot
```

## What exists, and what is left to build

An estimate from a read-through of the documents and the code on 2026-11-22, weighted by effort. It
measures against the final concept: the eight rungs of the skill ladder, up to a first paid job. The
weekly show and the later items under "What is not here" are left out of the shares.

| Share | What | State |
|---|---|---|
| About 25% | Existing technology to adopt | Mostly the robot, which has to be bought, printed, assembled and calibrated |
| About 45 to 50% | Already written in this folder | Runs on a computer. Never used for a real conversation, a real job or a robot |
| About 25 to 30% | Still to build | Half is glue code, one to two weeks. Half is original work that nothing ready-made provides |

The written share is unproven: [`jobs.jsonl`](jobs.jsonl) and [`ledger.jsonl`](ledger.jsonl) are
empty, every line in [`transcript.jsonl`](transcript.jsonl) is a marked example, and every rung of
the ladder is still an idea. Expect some rework when it meets a real robot and a real episode. There are no real clients yet.

### Existing technology

| Need | Technology | State |
|---|---|---|
| Body and control | DuckBuddy, the rest of this repository: an Orange Pi Zero 3W, 15 Feetech servos, trained walking, `robotd` | In the repository. The guide puts building one at one to two weeks of deliveries and printing, then about a day and a half of hands-on work. Those steps were not run |
| Mind | A language model: a cloud provider from the r8 image's presets, or a model server reached through [`tools/duckbrain`](../tools/duckbrain/server.py) | Wired in. Needs an API key or a server. Nothing runs on the robot itself |
| Hearing | SenseVoice, offline speech recognition | In the repository |
| Sight | A multimodal model given a photo from the head camera | In the repository |
| Quack spelling | `pypinyin` turns the Chinese characters a model writes back into quacks | In use |
| The assistants' route to the robot | The Model Context Protocol | Used by the `say` tool. Never connected to a real client |
| His real voice | Rust and the repository's `sounds` crate | `buck.py say` prints the command and does not run it |
| Hosting and video | Any static host for [`web/`](web); any short-video platform | Not used yet. No clip exists. `python buck/buck.py preflight` says whether the folder is ready to upload; the share image exists, and its tag is written once `url` is set in [`site.json`](site.json) |
| Payments | A bank transfer or a payment link | Later, on purpose |

### Already written here

The Quackish engine and word file, `buck.py`, the transcript, the two meters, the front desk, the
checks, the public site, the prototype, the guide, the knowledge base, and the `say` and `phrasebook`
tools. All of it is real code. Two limits to know:

- The prototype is a rehearsal. Its brain is keyword matching over [`brain.json`](brain.json), not a
  language model, and its fund is kept in the browser.
- The transcript's marks for "sent to the robot" and "heard from the robot" are set by hand. Nothing
  sets them automatically.

### Still to build: glue

| Item | Effort |
|---|---|
| Keep the model's replies inside the word list, and replace its own "meaning" with the caption looked up in `quackish.json` | 1 to 3 days on the `duckbrain` path. Not sized on the r8 image's path, whose gateway is not in this checkout |
| Pull the robot's replies into `transcript.jsonl` with their captions | Half a day to a day |
| Have the `say` tool write the transcript, apply the vocabulary level, and tie "job done" and "paid" to `jobs.jsonl`. The tool runs on the robot and those files live on the computer | Half a day to a day |
| The first real MCP connection over ssh, and putting the site online | A few hours, once there is a robot and a host |
| Fix the persona loader, which splits each `name_aliases` entry into single characters ([`persona.py`](../tools/persona/persona.py), lines 89 to 90) | Under an hour |
| `CLAUDE.md` and `AGENTS.md` lines pointing at this folder | Minutes |

The Quackish rules exist three times, in Python, in the pages' JavaScript and in the `say` tool. Only
shared test cases keep them in step.

### Still to build: original work

- **A language model that holds a conversation in 80 invented words.** This is the largest risk.
  Today only the prompt asks for it. [`tools/duckbrain/server.py`](../tools/duckbrain/server.py)
  accepts whatever the model writes as `say`, cut at twelve characters, and a `meaning` the model
  writes itself. Neither is checked against `quackish.json`. So on the robot the translation is the
  model's own sentence, not the looked-up caption this folder promises. If the model will not stay
  inside the list, rungs 4 and above fall back to his human choosing the replies. Days to weeks, and
  open-ended.
- **The show and its audience.** No technology provides an audience. The guide budgets two to three
  hours a week.
- **The paid offer.** The prices are guesses and the front desk's sorting words have never seen a
  real request.

### Not checked

Whether a robot has been built, whether missions and spoken routes work on one (the project's README
lists them as being tested), and whether the model names in the r8 image's presets are current.

## What is not here

- A public request form, payments, or any automation that answers people who ask. The concept puts those
  after everything above, and the front desk is a job list his human runs.
- A real `.mcp.json`. [`systems/mcp.example.json`](systems/mcp.example.json) is the example to copy
  once there is a robot to connect to.
- `CLAUDE.md` and `AGENTS.md` lines pointing the assistants at this folder. The guide's step
  "Point both assistants at the buck folder" has the line to add.
- Anything proven on a robot. The say tool, the call-name 巴克, and a language model keeping to the
  word list are all untested there.
