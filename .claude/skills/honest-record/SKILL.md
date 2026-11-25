---
name: honest-record
description: "Use whenever a change touches captions, quackish.json meanings, transcript.jsonl, transcript.py, checks.py, meters.py, skills.json rungs, the fund, brain.json replies, chosen_by / played / example labels, the rehearsal notice, narration cards, or any wording visitors read on the Buck pages. The one hard rule: what visitors see is what happened - a caption is the looked-up meaning of the quack, a published meaning never changes, and every line says who chose it and how it was played. Mandatory before writing code, data or page copy on that path."
---

# Honest record and captions

## The rule

**What visitors see is what happened.** In full, from `final_duck_concept.md` §9 and `buck/character.md`:

1. The caption is the true meaning of the quack. A joke goes on a separate narration card.
2. A meaning that has been published stays fixed. Add a word, or raise the version; never change one.
3. A reply his human chose is shown as assisted. It is not Buck deciding for himself.
4. A rehearsal on a screen or a computer is labelled as one. It is not the robot.
5. A made-up exchange is marked as an example.
6. "Works" means repeatable in the stated conditions. A fund coin is real money set aside; story coins are kept separate.
7. Credit the human and each assistant for what they actually did. Paid or gifted work is labelled.

## Why a mistake here is expensive and silent

Nothing crashes when a caption is funnier than the quack, when a rehearsal line is tagged as Buck's own, or when a rung is marked `works` after one lucky try. The page looks better for it. But the show is a small duck people believe; one caught fib and the two meters, the conversation log and the paid offer are all worth less. A changed meaning also makes every older caption on the log untrue at once.

## What enforces it in this repo

| Rule | Mechanism |
|---|---|
| Caption = lookup | `Words.caption()` in `buck/systems/quackish.py` returns a named phrase's fixed `text`, or reads the line word by word, and raises on any quack not in the word file. `transcript.say()` writes `text` from it, never from an argument |
| A wrong caption cannot be published | `transcript.problems()` recomputes each Buck line's caption and reports a mismatch; `checks.problems()` includes it; `cmd_build` in `buck/buck.py` runs the check before it writes any page |
| Labels exist | `transcript.say()` refuses a `played` outside `PLAYED` or a `chosen_by` outside `CHOSEN_BY`; the defaults are `human` and `text_only` |
| The rehearsal brain cannot invent a caption | `_brain()` in `buck/systems/checks.py` requires every reply to be a named phrase whose caption equals the reply's `text`, at or below its level |
| Example exchanges are shown as such | `sessionEl()` in `buck/web/assets/site.js` tags a session whose lines carry `example: true` |
| Rehearsal is labelled | The `#rehearsal` paragraph in `buck/web/index.html`; the `CHOSEN` and `PLAYED` label maps in `site.js` |
| Meters count only real things | `meters.unlocked()` counts rungs in state `works`; `meters.balance()` sums `ledger.jsonl`; the prototype's fund lives in the browser and never touches the ledger |

Tests that guard it, in `buck/systems/tests/test_buck.py`: `test_a_wrong_caption_is_caught`, `test_nothing_is_captioned_by_guessing`, `test_every_line_the_brain_can_say_is_a_named_phrase`, `test_the_brain_only_uses_words_he_has`, `test_a_relayed_exchange`.

## What nothing enforces (so you must)

- **The labels' truth.** The check accepts any legal value. `--chosen-by buck` or `--played robot_heard` on a line no robot ever spoke passes. `buck/README.md` states that nothing has been run on a robot; until that changes, a line labelled `buck`, `robot_sent` or `robot_heard` is false.
- **The `example` flag.** No check requires it. A scripted exchange added without it is shown as a real conversation.
- **Immutability of meanings.** No check compares the word file with an earlier version. Editing an existing `text`, `en`, `gloss` or `tokens` in `buck/quackish.json` silently rewrites history.
- **Rungs and coins.** `python buck/buck.py skill 0 works` and `fund 20 "..."` record whatever they are told.
- **The robot's own captions.** `tools/duckbrain/server.py` returns the language model's own `say` and `meaning` unchecked. Until a reply is passed through `python buck/buck.py caption --from-model`, its "meaning" is the model's sentence, not a caption.
- **Page copy.** Any sentence in `buck/web/index.html`, `site.json`, `ratecard.json` (`name`, `what`, `public`) or `brain.json` cards is read by visitors as fact.

## Changing this area safely

1. Record conversations with the tools, not by typing JSON: `python buck/buck.py hear …`, `say …`, `card …`. Say what really happened with `--chosen-by` and `--played`.
2. A demonstration exchange gets `"example": true` on every line.
3. To add vocabulary, add a word or a phrase to `buck/quackish.json`. To change a meaning, stop: that needs a new `version` and the person's decision.
4. Put the joke in a narration card (`card`, or a brain reply's `card`), never in `text`.
5. Move a rung or the fund only for something that happened, with a session logged (`python buck/buck.py log …`).
6. Write page copy in the present tense of what is true today. "Buck is not taking paid work yet" is honest; "Buck has helped customers" is not.
7. Prove it:

```sh
python buck/buck.py check
python -m unittest discover -s buck/systems/tests
node buck/systems/tests/test_pages.cjs
```

## Common violations

- Tweaking a phrase's `text` to read better ("Hello?" → "Hello!") in place.
- Recording the hero's rehearsal replies into the transcript as `chosen_by: buck`.
- Removing or greying out the rehearsal notice because it "undersells" the page.
- Replacing the example conversation's tag with a date to make the log look lived-in.
- Showing a non-zero fund or an unlocked skill for the screenshot.
- A caption that explains the joke instead of the quack.

Paired gate: `.claude/agents/honest-record-reviewer.md`.
