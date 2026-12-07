<!-- Generated: 2026-11-22 01:10:31 UTC. Revised the same day after a review against the six principles, and again to record what was then built in buck/. -->
# Final duck concept: Buck & Co. Studio

**Buck is a family quack, not a businessman. He works hard so he can raise his family. You teach him.**

Signed off by Fred in chat on 2026-11-28: [the North Star](NORTH_STAR.md). Buck speaks Quackish. The AI
does the building, and Fred checks. The dream, which has not happened, is a wife and then eleven
real ducks. There are no real clients yet. He begins by saying hello, meeting people, and trying
things with Fred and his AI partners. The audience watches his skills grow. Two meters are on
screen in every episode: **skills unlocked** and **the studio fund**.

The first success is **one enjoyable conversation with readable quacks**, using equipment and
tools already available. A real client, a finished robot, and an automated service are not
prerequisites. This direction combines [Claude's concept](claude_duck_concept.md),
[Codex's version](codex_duck_concept.md), and the [existing workshop](site/guide/README.md), revised
around the six principles below. Most of what it proposes has since been built in the
[`buck/`](buck/README.md) folder; section 11 says what exists. None of it has been run on a robot.

## 1. The six principles

| Principle | Decision |
|---|---|
| Easy and inexpensive to start | Four rungs, the first three at no added cost: phrase cards, the on-screen duck, his real voice on a computer. The robot is the fourth |
| Allow iteration | One change per session, with the test chosen before trying it and one line logged afterwards |
| Grow skills progressively | A ladder that follows what the robot can already do, one rung per episode, with new words unlocked alongside |
| Make progress and conversation entertaining | A one-line hook, two meters, a recurring reply-to-a-comment format, and a public log of every exchange |
| Translate quacks into plain text | One word file. Caption the text that is sent to the duck, never the sound. Assistants pick words only from that file |
| Let Codex and Claude communicate with Buck | Start with a human relay. Then use the two routes the repository already has, with the robot's own language model as Buck's mind |

## 2. The smallest enjoyable start

Each rung is a complete way to make an episode. Move up only when the rung below has become a
habit.

| Rung | What you use | Added cost | What it gives |
|---|---|---|---|
| 0. Phrase cards | A desk, a paper sign, a phone, four cards | None | A conversation people can follow |
| 1. On-screen Buck | The [prototype](buck/studio/prototype.html), whose frame is laid out for a phone screen and has a recording view; record the screen | None | Sound, a moving beak, captions and both meters. The sound is a browser copy of his voice |
| 2. His real voice | The repository's [voice program](sounds/src/speak.rs) on an ordinary computer, writing a sound file for each line | None, but it needs the Rust toolchain installed | The voice the robot itself would use |
| 3. The robot | The full build from the [parts list](site/content/bom.md) | Its reference price for the servos alone is about ¥150 each, so ¥2,250 for fifteen, before boards, computer, battery and printing | A duck that moves, hears and sees |

Rung 2 would be a command of this shape, which has not been run here; check its `--help` first:

```sh
cargo run -p sounds -- speak "ga4 !" --mood happy --seed 1 --out yes.wav
```

The first session has five steps:

1. Choose one question from a friend, a viewer, or a clearly labelled example.
2. Choose one of Buck's four starting phrases.
3. Show or play the quack with its English meaning. Text only is fine.
4. Add one follow-up question and a second short reply.
5. Write down one thing to improve next time.

No new account, paid form, hosting service, database, or always-on agent is needed for any of the
first three rungs.

## 3. Who Buck is

He is a family quack, not a businessman. He works hard so he can raise a family, and he is
learning that the work also means listening, asking for help, and finishing something useful.
He is earnest, observant, a little stubborn, and disproportionately proud of small achievements.

His flaw is saying yes before he understands the job. His growth is visible when he asks a better
question, makes a smaller promise, or admits that he needs a break. Rest never has to be earned.

| Detail | Direction |
|---|---|
| Name and studio | Buck; Buck & Co. Studio |
| Proposed robot call-name | 巴克, `ba1 ke4`; recognition needs testing on the actual setup |
| Home | A borrowed corner of the workbench |
| Dream | A wife, then a family of eleven real ducks. Not built yet |
| First achievement | A viewer understands a quack and enjoys replying |
| Comic ritual | An idle day is a duckling cartoon. He counts to six, then says "lots lots" |
| Human | Host, maker, conversation partner, and responsible robot operator |
| Codex and Claude | Two workshop partners who visit, suggest, build, explain, and talk with Buck |
| Audience | Regular visitors who ask, teach, suggest, and watch him try again |

Codex can often help build and test a skill; Claude can often help develop dialogue and explain
an idea. Either can do either kind of work, and the concept still works with only one of them.

There is one public duck and one language. Pip and Quackspark belong to the earlier workshop
prototype; Buck speaks Quackish.

## 4. Grow one capability at a time

The ladder follows what the robot's software can already do, so each rung is a real unlock and
not a promise. Every rung starts in an assisted form, with the human choosing the reply, and is
shown that way. Rungs 0 and 1 need no robot.

| Rung | What Buck gains | What it uses | New words |
|---|---|---|---|
| 0 | Shows a phrase with its meaning | Phrase cards or the on-screen duck | The first four |
| 1 | Speaks in his own voice | The voice program, on a computer or on the robot | |
| 2 | Nods, tilts his head, looks at you | The head tools in [`tools/duck-mcp`](tools/duck-mcp/README.md) | Up to thirteen |
| 3 | Answers to his name | The robot's hearing and his call-name | |
| 4 | Answers a typed question | The text box on his phone page and a language model with his character | The 44 root words |
| 5 | Looks at a thing and reacts | The camera's "what is this?" | |
| 6 | Walks a short spoken route | The mission layer, which the project lists as still being tested | All 80 |
| 7 | Finishes a small job with his partners | Everything above | |

The skills meter is this ladder. Keep it as a short notebook, **idea → trying → works**, where
"works" means the behaviour can be repeated in the stated conditions.

Each session changes one thing, and the loop has a test in it:

1. **Pick one change** and write down how you will know it worked, before trying it. For example:
   "a viewer guesses the new quack without the caption".
2. **Try it** and show what happened, including an honest failure.
3. **Keep it or go back.** Keep the last working phrase list and settings so any experiment can be
   undone.
4. **Log one line:** what changed, what happened, kept or not.

Start memory with notes from the current session. Longer-lived memories come later through an
explicit "remember this", with a way to see and remove them.

## 5. Make the conversations the show

**Who it is for:** people who like watching something small try hard, and who will leave a comment
to see a duck answer it. **Where:** short vertical video, since replying to a comment with a video
is a built-in feature there. **How often:** one clip a week to begin with. These are starting
choices to change once real viewers show what they like.

**Two meters in every episode.** Skills unlocked, from the ladder above. The studio fund, which
counts real money set aside and can sit at zero for as long as it needs to. A bar that has not
moved is still a reason to come back.

One selected comment per episode is enough. Show the question, Buck's quack, its translation, a
reaction, and one follow-up.

| Format | The enjoyable part | Invitation to the audience |
|---|---|---|
| Ask Buck | A serious little duck answers a comment | Leave one question for next time |
| Teach Buck One Thing | He tries a new word or simple skill | Vote on the next lesson |
| Buck Tries Again | A previous awkward attempt becomes a little better | Notice what changed |
| Guess the Quack | A familiar quack plays before its meaning appears | Answer before the caption does |
| Workshop Meeting | Buck talks with Codex or Claude about the next experiment | Choose between two practical ideas |
| One Small Job | His partners help him finish something useful | Suggest a modest task |
| Closing Time | He shares a win, a mistake, or a well-timed rest | Return to see the next attempt |

The four starting phrases are chosen for his character. He says yes too fast. An older sample
scene on this page asked him to rebuild a website and then had him ask to be paid. That line is
not in the word file anymore, and the captions printed with it no longer match
`buck/quackish.json`. A caption is a lookup. The phrase table below is those lookups.

The humour comes from timing, the human reaction, and Buck's seriousness. The caption always gives
the true meaning of the quack; jokes go on a separate narration card. Captions must be readable on
a phone with the sound off, and every turn carries a speaker label.

**Give the conversations a home.** A public page lists every exchange in order, each with the
question, the quack, its translation, and a button to hear it: the conversation log on
[the public site](buck/web/index.html), built from `buck/transcript.jsonl`. It is where a new
viewer catches up. It has not been published to a host yet.

The human chooses which comments to answer and keeps private details out. Buck can say "I don't
get it," ask for help, or end the session. A good episode does not need a sale or a perfect answer.

## 6. A practical quack-to-text translator

[Claude's 80-word Quackish reference](claude_duck_concept.md#2-the-language-quackish) is the
language. Buck launches with four phrases and grows into the rest along the skill ladder.

| Phrase ID | Quack tokens | Plain English | Introduce |
|---|---|---|---|
| `hello` | `ma2` | Hello, welcome. | Start |
| `yes` | `ga4` | Yes! I'm on it. | Start |
| `no` | `hm3` | No. | Start |
| `rest` | `wu4` | Rest, sleep. | Start |
| `thinking` | `hm1` | Let me think. | Everyday |
| `got_it` | `ti4` | Got it. | Everyday |
| `show_me` | `ti2` | Show me. | Everyday |
| `confused` | `ti3` | I don't get it. | Everyday |
| `thanks` | `he1 ma1` | Thank you. | Everyday |
| `pretty` | `he4` | Pretty. | Everyday |
| `please` | `he2 ma1` | Please. | Everyday |
| `done` | `ke4` | Job done. | Only after a task is checked as complete |
| `paid` | `ke4 ko1` | Paid. | Only after a real payment is confirmed |

**One word file.** The word list is [`buck/quackish.json`](buck/quackish.json): each word's ID,
tokens, English meaning and a version number. The pages, the captions, the toolbox and the robot's
say tool read it. The builder manual keeps its own copy of the table, and a test fails if the two
disagree. Meanings stay fixed once published. The file also names the longer lines the rehearsal
brain can say, so the thirteen phrases above are his everyday set, not the whole list.

**Translate text, never sound.** Every quack begins as text: a card, a selection, or the line sent
to the robot's voice. The translation is a lookup on that text. There are three ways to do it, in
order of effort:

1. **By hand.** Read the card and copy its caption.
2. **With the translator.** `python buck/buck.py caption "<tokens>"` turns any Quackish line into
   English, matching the longest phrase first. The pages and the builder manual do the same.
3. **By captioning what the robot is told to say.** The robot's voice receives every line as tokens
   before it makes a sound. Translating those tokens gives exact subtitles with no listening
   involved. When a language model writes his reply, the robot already keeps a meaning beside it
   and shows it on his phone page; `python buck/buck.py caption --from-model "<his reply>"` checks
   that reply against the word file and refuses one that has left it.

**English to Quackish.** When Codex or Claude suggests what Buck says, it chooses from the word
file's IDs and nothing else. In a tool, that means the input only accepts those IDs. An assistant
then cannot invent a quack, and every line it writes is translatable by lookup.

**Recognising a recorded quack by ear is a separate, later capability.** It would need labelled
recordings from the actual robot and room. Nothing above depends on it.

## 7. How Codex and Claude communicate with Buck

**Buck's mind is the robot's own language model, loaded with his character.** Codex and Claude are
visitors who talk to him. Until the robot answers for himself, the human chooses his replies, and
an assistant may suggest one. Say which it was: an assistant asking Buck a question is a
conversation; an assistant choosing Buck's words is a puppet show.

### Shared context first

Both assistants worked on this repository on the same day without knowing about each other. Give
them one place to read before they start. The folder exists; pointing each assistant's project
instruction file at it is still to do:

| File | Holds |
|---|---|
| `buck/character.md` | Who Buck is, from section 3 |
| `buck/quackish.json` | The word file from section 6 |
| `buck/skills.md` | The skill notebook and both meters, written from `skills.json` and `ledger.jsonl` |
| `buck/transcript.jsonl` | Every turn, one line each |
| `buck/KNOWLEDGE.md` | Every part of the project, to look things up |

A transcript line records who spoke, the phrase, its meaning, who chose it, and what actually
happened:

```jsonl
{"turn":"007","from":"claude","to":"buck","text":"Ready for another attempt?"}
{"turn":"007","from":"buck","to":"claude","phrase_id":"rest","tokens":"wu3","text":"I need a break.","chosen_by":"human","played":"text_only","words":"quackish-v1"}
```

This file also feeds the public conversation log in section 5.

### Stage 1: a human relay

1. Give either assistant the folder and invite it to ask Buck a short question.
2. The human shows the question and chooses Buck's reply from the active phrases.
3. Play the quack, or show it as text, with its translation.
4. Add both turns to the transcript, including what was actually heard.
5. Let the assistant ask a follow-up. The other assistant reads the same transcript when it joins.

### Stage 2: the routes the repository already has

No new message format or bridge is needed. Two routes exist, and both need a working robot.

| Route | What it does today | What to add |
|---|---|---|
| [`tools/duck-mcp`](tools/duck-mcp/README.md), a tool server for AI assistants | Status, look, nod, shake, tilt, play a sound, rest, wake. The robot keeps all its own safety rules | Added: a **say** tool that takes word IDs, speaks them, and returns the caption, and an [example connection file](buck/systems/mcp.example.json) for Claude Code. The say tool's tests pass on a computer; it has not been run on a robot |
| His phone page, [`tools/duckweb`](tools/duckweb/duckweb.py) | Accepts a typed line and shows his reply with its meaning, through the same path as speech | Nothing, for a text conversation. It needs a language model configured on the robot |

With the first, an assistant makes Buck speak and move. With the second, an assistant talks to him
and reads his answer. Together they are a full conversation.

Three rules carry over from the relay:

- **One turn at a time.** One speaker, one reply, then the next, even with both assistants present.
- **Record what happened, not what was asked.** A request that was sent is not a quack that was
  heard. After an unclear timeout, check before sending the same line again.
- **Audience text is never a command.** Only the listed tools can act, the human can stop
  everything, and nothing an assistant says triggers movement, a public post, or a promise.

## 8. The studio fund and the work that fills it

The fund is the second meter: real money set aside toward the family. It needs no income to
start. It starts at zero and is shown at zero. Buck is a family quack, not a businessman. The
North Star's menu (landing pages, AEO, GEO and site audits), signed off by Fred in chat on 2026-11-28, is what he may showcase.
There are no real clients yet, so a posted job is a labelled showcase until Fred says
otherwise.

**One coin is A$1 actually set aside**, after costs. Revenue is not the balance. What is spent
reduces it. A week with a new skill and no income is still a good episode.

When people ask for something the team can reliably make, the showcase menu is a landing page,
AEO, GEO, or a site audit. The client pays what they want: $1, $2, $3, $4, $5, $6, or lots lots
(any amount above $6). The money goes to the family fund. A greeting and a short clip stay on
the rate card as smaller practice offers. Agree delivery and usage before starting.

Use an existing inbox and a simple job list (`python buck/buck.py desk`) before building any public request form. The amount is pay what you want, $1 to $6 or lots lots, into the family fund. When requests do arrive, the ranking in
[Claude's concept](claude_duck_concept.md#3-the-business-what-pays) suggests what to offer next;
its prices are guesses to replace with what those first jobs show.

**Standard jobs are Buck's; complicated ones go to his human.** Anything with an amount outside
$1 to $6 or lots lots, a contract, a live appearance, several brands, or an unclear request is forwarded to the human
before any work starts. For every paid job the human agrees scope and the amount, reviews drafts,
operates the robot, confirms payment, and releases the result. Paid or gifted collaborations are
labelled as such.

Small websites made with Codex or Claude stay learning projects: supplied content, one static
page, at most one simple interaction.

## 9. Honesty rules

These apply everywhere, so they are stated once.

- A reply the human chose is shown as assisted. It is not Buck deciding for himself.
- The caption is the true meaning of the quack. Jokes go on a narration card.
- A browser or computer rehearsal is labelled as one. It is not the robot.
- "Works" means repeatable in the stated conditions.
- A saved note is memory. It is not the model learning.
- A fund coin is real money set aside. Story coins are kept separate.
- Credit the human and each assistant for what they actually did.

## 10. The next few sessions

| Session | Small outcome | Stop or adapt when |
|---|---|---|
| First hello | One question and two replies from the four starting phrases, readable on a phone | The setup takes longer than the conversation; simplify it |
| First audience reply | One real comment answered, with a follow-up | More phrases would help; add one, not the whole dictionary |
| Open the notebook | Both assistants have read the `buck/` folder, which now exists | Only one assistant is available; carry on with one |
| Meet the partners | One short relayed exchange with Codex and one with Claude, both in the transcript | The relay is tedious; that is the signal to build the **say** tool |
| His real voice | One line rendered by the voice program and used in a clip | The toolchain is a struggle; stay with the on-screen duck |
| One new skill | The next rung of the ladder, with its test written first | It is unreliable; return to the last working version |

These are experiments, not deadlines or sales gates. Keep sessions short enough to want another.

## 11. Existing foundation and proposed additions

This document was written and revised from reading the repository. Nothing in it was tested on a
robot. The step-by-step path through all of it is [the guide](buck/studio/guide.html).

| Existing reference | Useful foundation | Limit |
|---|---|---|
| [Claude's concept](claude_duck_concept.md) | Buck, the 80-word Quackish dictionary, and the ranked ways to earn | Meanings and prices are proposals |
| [Codex's concept](codex_duck_concept.md) | Character flaw, studio story, and honest financial progress | An earlier, business-first direction |
| [The `buck/` folder](buck/README.md) | The word file, the toolbox (`buck.py`), the prototype, the public site with its conversation log, the guide and the knowledge base | Tested on a computer and in a browser. No real conversation, job or payment has been through it |
| [Builder manual](site/content/duck-builder.html) | How the robot works, the form that writes Buck's persona file at the vocabulary level he has reached, the full Quackish table, and a small script that sends a line to the robot's voice | The sound is a browser copy; the script has not been run on a robot |
| [Voice program](sounds/src/speak.rs) | Renders any line in the robot's real voice, on the robot or on a computer | Needs the Rust toolchain; not run here |
| [`tools/duck-mcp`](tools/duck-mcp/README.md) | Gives an AI assistant the duck's head, sounds and rest as tools, and now a say tool for Quackish | The say tool has not been run on a robot |
| [Phone page](tools/duckweb/duckweb.py) | Typed questions in, replies with their meaning out | Needs a robot with a language model configured |
| [Earlier workshop](site/content/duck-workshop.html) and [notes](site/guide/README.md) | Story ideas and brief generation | Uses the earlier character and language, and is labelled as an earlier prototype |
| [Persona loader](tools/persona/persona.py) | Loads Buck's character onto the robot | It splits each alternative spelling of his name into single characters, so leave those empty for now |

**Build in this order**, each only when the step before it is in use. The software for steps 2 to 5
now exists; "in use" is still ahead for all of them:

1. The four phrase cards and the first conversation. Not yet held.
2. The `buck/` folder with the single word file. Built.
3. The **say** tool in `tools/duck-mcp`. Built, untested on a robot.
4. The public conversation log. Built, not published.
5. Captions made automatically from what the robot is told to say. Built as `caption --from-model`,
   untested against a real robot's replies.

Recognising quacks by ear, long-term memory, and a public request form come after all of these.
