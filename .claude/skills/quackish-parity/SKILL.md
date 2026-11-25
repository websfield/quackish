---
name: quackish-parity
description: "Use whenever a change touches how a Quackish line is read, split, captioned, composed, refused or unlocked - buck/systems/quackish.py, buck/web/assets/quack.js, the say tool in tools/duck-mcp/server.py, frontdesk.matches or triage, the EARNED words, buck/quackish.json, buck/systems/tests/cases.json, or the LEXICON block in site/content/duck-builder.html. The one hard rule: the rules exist in three copies, so a change to one is made in all three in the same change, with a shared test case that would fail on the difference. Mandatory before writing code on that path."
---

# Quackish rule parity

## The rule

**A quack means the same sentence on the site, in the terminal and from the robot.** The rules that make that true are written three times, in three languages' worth of files, and only shared test cases hold them together. Change one copy and you change all three, in the same change, and you add a case to `buck/systems/tests/cases.json` that would fail if they disagreed.

## Why a mistake here is expensive and silent

Each copy has its own tests and each stays green on its own. The failure shows up as a visitor reading "savings" on the log while the terminal said "coin, rest", or the robot speaking a line the site would have refused. Nobody is comparing the three by eye.

## The copies

| Rule | Python — `buck/systems/` | Browser — `buck/web/assets/quack.js` | Robot — `tools/duck-mcp/server.py` |
|---|---|---|---|
| Reading a line as the voice does | `quackish.parse`, `_syllable`, `_vowel`, `signature` | `parse`, `syllable`, `vowelOf`, `signature` | none; the original is `sounds/src/speak.rs` |
| Longest word first | `Words.split` | `split` | `_split` |
| Not Quackish, and the laugh run | `Words.unknown` | `unknown` | in `_line` |
| Caption | `Words.caption`, `gloss` | `caption`, `gloss` | `_line` |
| IDs to a line | `Words.compose` | `compose` | `_line` |
| Vocabulary level | `Words.allowed`, `available` | `allowed`, `available` | not applied |
| Keyword rule, triage | `frontdesk.matches`, `triage` | `matches`, `triage` | none |
| Earned words `ke4`, `ko4` | `frontdesk.EARNED`, `may_say` | the `only_after` filter in `site.js` | `EARNED`, `confirmed_by_human` |

One copy by design: `Words.hanzi` and `from_model` (Python), `think` and `glyph` (browser).

The word list has copies too: `buck/quackish.json` is the source; the Duck Manual keeps its own between `/* LEXICON-BEGIN` and `/* LEXICON-END */` in `site/content/duck-builder.html`; the robot needs the file copied beside `server.py` by hand.

## What enforces it in this repo

`buck/systems/tests/cases.json`, read by three runners:

| Section | `test_buck.py` (Python) | `test_pages.cjs` (browser) | `test_say.py` (robot tool) |
|---|---|---|---|
| `caption` | yes | yes | yes |
| `signature`, `show`, `not_quackish`, `allowed` | yes | yes | no |
| `matches`, `triage` | yes | yes | no |
| `brain` | no | yes | no |

Also: `Words.problems()` refuses two words with the same sound signature; both `test_buck.py` and `test_pages.cjs` assert 80 distinct signatures; `test_pages.cjs` compares the manual's word list with the word file by count, English meaning, and the level-0 and level-2 phrase lists.

## What nothing enforces (so you must)

- **The say tool reads only `caption`.** A change to refusals, the laugh rule or composing must also get a test in `tools/duck-mcp/test_say.py`, or the robot copy is unguarded.
- **Constants are separate literals.** `PUNCTUATION`, `MOODS`, `LAUGHS`, the three-syllable longest word, the hard-start letters `bpdtgk`. Compare the values.
- **Two differences exist today.** The browser's `compose` accepts a line of punctuation only; Python's and the say tool's refuse it. The laugh-run check tests the tone digit differently in each copy (`isdigit()`, `[0-5]`, not at all). No shared case reaches either. If your change goes near them, close the gap and add the case.
- **`data.js` goes stale.** The pages read `buck/web/assets/data.js`, not `quackish.json`. After changing the word file, `brain.json` or `ratecard.json`, build.
- **The robot's copy.** Nothing tells you the file on the robot is old. Say so in the change: `scp buck/quackish.json orangepi@<robot-ip>:duck-mcp/`.

## Changing this area safely

1. Write the case first, in the `cases.json` section every affected runner reads. Run the tests and watch it fail in the copies you have not changed yet.
2. Make the same change in each copy the table lists for that rule.
3. If the say tool is affected and the section is not one it reads, add a test in `test_say.py`.
4. For a word-file change, update the manual's `LEXICON` block, then build.
5. Prove it, all four:

```sh
python buck/buck.py check
python -m unittest discover -s buck/systems/tests
node buck/systems/tests/test_pages.cjs
python tools/duck-mcp/test_say.py
```

## Common violations

- Fixing a caption bug in `quackish.py` and stopping because the Python tests pass.
- Adding a mood, a punctuation mark or a laughing syllable to one list.
- Adding a word to `quackish.json` and not to the manual, or not rebuilding.
- A new `cases.json` section that only one runner loops over.
- A case that passes before the change: it cannot fail on the defect it is there for.

Paired gate: `.claude/agents/quackish-parity-reviewer.md`.
