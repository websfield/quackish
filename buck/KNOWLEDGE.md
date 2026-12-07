# Buck & Co. knowledge base

Written by `python buck/buck.py build` from the files in `buck/kb/`. The searchable version is
`buck/studio/kb.html`. Links are relative to the repository root.

## Start here

### The five parts, and the files they share

`five-parts` · concept · built-here

The project is five things: a development guide, a prototype, a public site, the supporting tools, and this knowledge base. All five read the same small set of files in the buck folder, so a change made once shows up everywhere.

- buck/index.html is the front door: a list of common needs, each part with links straight to its sections, the documents, and the current status.
- The guide (buck/studio/guide.html) is the step-by-step path from four paper cards to a paid job. It remembers which steps you have done.
- The prototype (buck/studio/prototype.html) is the whole product in a browser tab: a conversation, a reply in Quackish, a caption, the two meters, and a front desk.
- The public site (buck/web/index.html) is what visitors see: Buck, his quacks, the conversation log, the skill ladder and the phrasebook.
- The supporting tools are one command, python buck/buck.py, plus the say tool in tools/duck-mcp for the robot.
- The knowledge base is this: one entry per part of the project, with a summary, the detail, how to use it and links.
- The shared files are plain text: quackish.json (words), skills.json (ladder and log), transcript.jsonl (conversations), ledger.jsonl (fund), jobs.jsonl (job list), ratecard.json, brain.json, site.json, guide.json and the kb folder.
- The pages are static and open straight from disk. Because a page opened from disk cannot fetch a JSON file, the build command copies the data into two small scripts the pages load.

**How to use it**

- Write the pages' data after any change to a file in the buck folder (computer): `python buck/buck.py build`
- Open the start page, which links into every part and its sections (browser): `buck/index.html`
- Open the public site (browser): `buck/web/index.html`

**Links**

- [The buck folder's notes](../buck/README.md)
- [The concept the parts follow](../final_duck_concept.md)

**Checked:** The pages were opened in a browser at desktop and phone width; the tools have automated tests. Nothing was run on a robot.

**For Buck:** It is the whole of Buck that exists without a robot.

### What exists, and what is left to build

`build-status` · concept · built-here

Most of what Buck needs is either existing technology or already written in the buck folder. By effort, about a quarter is technology to adopt, nearly half is written here, and a little over a quarter is still to build. None of it has been used for a real conversation, a real job or a robot.

- The shares are an estimate from a read-through on 2026-11-22. They measure against the final concept: the eight rungs of the skill ladder, up to a first paid job. The weekly show and the later items (a public form, payments, automated replies) are left out.
- About 25% is existing technology to adopt. Most of that is the robot: DuckBuddy's body, control loop, hearing (SenseVoice), sight and voice are in the repository, but one has to be bought, printed, assembled and calibrated. The rest is a language model reached over the network, pypinyin, the Model Context Protocol, a static host and a video platform.
- About 45 to 50% is already written in the buck folder: the Quackish engine and word file, buck.py, the transcript, the meters, the front desk, the checks, the public site, the prototype, the guide, this knowledge base, and the say and phrasebook tools.
- That written share is unproven. The job list and the fund's ledger are empty, every line of the transcript is a marked example, and every rung of the ladder is still an idea. The prototype's brain is keyword matching, not a language model.
- About 25 to 30% is still to build. Half of it is glue code, one to two weeks: keeping the model's replies inside the word list, pulling the robot's replies into the transcript with looked-up captions, having the say tool write the transcript and respect the vocabulary level and the job list, the first real assistant connection, and fixing the persona loader's name_aliases bug.
- The other half is original work that nothing ready-made provides: a language model that holds a conversation in 80 invented words, the show and its audience, and a paid offer with real prices.
- The largest risk is the word list. Today only the prompt asks the model to keep to it. The duckbrain server accepts whatever the model writes as say and a meaning the model writes itself, and checks neither against quackish.json. If the model will not stay inside the list, rungs 4 and above fall back to his human choosing the replies.
- The second is the robot itself. Rungs 2 to 7 all need one, and whether one has been built was not checked.

**How to use it**

- Read the full breakdown, with the effort for each remaining item (computer): `buck/README.md`
- See which rungs of the ladder work today (computer): `python buck/buck.py skill`

**Links**

- [The breakdown in the buck folder's notes](../buck/README.md)
- [The concept it measures against](../final_duck_concept.md)
- [The brain server, where the word list is not enforced](../tools/duckbrain/server.py)

**Checked:** A read-through of the documents and the code on 2026-11-22. The empty job list and ledger, the nine example lines in the transcript, the brain server's handling of say and meaning, and the persona loader's bug were each checked in the files. The shares and the efforts are estimates. Nothing was run on a robot.

**For Buck:** It says where the real work is: teaching a model his language, getting him a body, and finding him an audience.

### buck.py, the toolbox

`buck-toolbox` · tool · built-here

One command for Buck's words, conversations, meters and front desk. It needs Python 3.10 or newer and nothing else, and it never touches the robot.

- words lists the phrase and word IDs he may use at his current level. caption turns a Quackish line into English.
- hear records what someone says to Buck and opens a turn. say records his reply by ID. card adds a narration card.
- skill shows the ladder or moves a rung. teach unlocks one named phrase ahead of its level. log writes one line per session.
- fund shows the studio fund or adds an entry. desk keeps the job list. triage sorts a request without listing it.
- check validates every data file. build runs the check and then writes the pages' data, skills.md and KNOWLEDGE.md, and the public page's title and share card.
- preflight builds and then says whether buck/web is ready to upload. It reads and reports only; uploading stays a step you do by hand.
- say refuses a line that is not in the word file, a line above his level (unless --rehearse), and the words for 'job done' and 'paid' until the desk says they are true.
- The modules behind it are in buck/systems: quackish.py, transcript.py, meters.py, frontdesk.py, sitegen.py, checks.py, publish.py and store.py.
- Setting the environment variable BUCK_HOME points the tools at another copy of the data, which is how the tests avoid touching the real files.

**How to use it**

- See every command (computer): `python buck/buck.py --help`
- See one command's options (computer): `python buck/buck.py say --help`
- Record an exchange (computer): `python buck/buck.py hear viewer "Hello Buck" && python buck/buck.py say hello`
- Check and rebuild after any change (computer): `python buck/buck.py build`

**Links**

- [The command](../buck/buck.py)
- [Its modules](../buck/systems)

**Checked:** Its automated tests pass on this computer (python -m unittest discover -s buck/systems/tests). No command talks to a robot.

**For Buck:** It is how his human and the assistants record what he said without inventing anything.

### The development guide

`guide-page` · page · built-here

An interactive, step-by-step guide to building the whole project: 24 steps in six stages, from the first conversation with paper cards to the first paid job.

- Stages: start today with no robot; give him his real voice; bring in Codex and Claude; build the robot; let the assistants talk to the robot; make the show and take the first job.
- Each step has a goal, the time and cost, what you need, why it matters, numbered actions with commands to copy, the test that says it worked, what to do when stuck, and links into this knowledge base.
- Ticking a step and typing a note are saved in the browser on this computer. They are not shared and not sent anywhere.
- Steps tied to the skill ladder show the rung they unlock.
- The robot stage is an English path through the project's Chinese guides. It was written from those guides and not run.
- The content is one file, buck/guide.json. The build refuses a step that links to a missing file or a missing knowledge-base entry.

**How to use it**

- Open the guide (browser): `buck/studio/guide.html`
- Change a step, then rebuild (computer): `python buck/buck.py build`
- Jump to a step by its address (browser): `buck/studio/guide.html#first-hello`

**Links**

- [The guide's content](../buck/guide.json)
- [The page](../buck/studio/guide.html)

**Checked:** The page was exercised in a browser. Every command in the no-robot stages that uses buck.py was run; the Rust and robot commands were not.

**For Buck:** It is the order to build him in, with a test at every rung.

### This knowledge base, and how to add to it

`kb-itself` · page · built-here

One entry for each part of the project, searchable, with a quick summary, the detail, how to use it and links. It is kept as JSON files so the page, a Markdown copy and the checks all come from the same source.

- The entries live in buck/kb. repo.json covers what already existed in the repository (the robot, its software, its documents); buck.json covers what was built for Buck.
- Every entry has the same fields: id, title, area, kind, summary, details, use, links, status, tested, for_buck and related.
- A link is a path from the repository root or a web address. The check fails if a path does not exist or a related id is missing.
- status is exists, built-here or proposed. tested says what was actually checked and what was not.
- The build also writes buck/KNOWLEDGE.md, a Markdown copy an assistant can read in one go.
- External addresses in repo.json all appear in the repository's own files. The few in buck.json are the home pages of well-known tools.

**How to use it**

- Open the searchable page (browser): `buck/studio/kb.html`
- Read it as one document (computer): `buck/KNOWLEDGE.md`
- Add an entry: copy an existing one in buck/kb/buck.json, change it, then build (computer): `python buck/buck.py build`

**Links**

- [Entries about Buck's parts](../buck/kb/buck.json)
- [Entries about the robot and repository](../buck/kb/repo.json)
- [The Markdown copy](../buck/KNOWLEDGE.md)

**Checked:** Every relative link and related id is checked on each build.

**For Buck:** It is the one place Codex and Claude can look something up without reading the whole repository.

### The tests

`tests` · tool · built-here

Three test runs cover the tools, the pages' copy of the rules, and the say tool. None needs a robot.

- buck/systems/tests/test_buck.py: the language, the levels, the front desk from request to fund, the meters, a relayed conversation, the build, the public page's head block, and that private things stay out of the public file.
- buck/systems/tests/test_publish.py: the publish check, each rule against a defect planted in a throwaway copy of the public folder.
- buck/systems/tests/test_pages.cjs (needs Node.js): the browser code gives the same captions, sound signatures, keyword matches, triage results and brain replies as Python, and the Duck Manual's word list still matches the word file.
- tools/duck-mcp/test_say.py: the say tool speaks only IDs from the word file, passes on a refusal from the robot, and captions lines the same way as the studio tools.
- The shared cases are in buck/systems/tests/cases.json. Add a case there and all three hold to it.
- The Python tests copy the data files to a temporary folder first, so the real transcript, fund and job list are untouched.

**How to use it**

- Run the tools' tests (computer): `python -m unittest discover -s buck/systems/tests`
- Run the page-rule tests (computer): `node buck/systems/tests/test_pages.cjs`
- Run the say tool's tests (computer): `python tools/duck-mcp/test_say.py`

**Links**

- [Tool tests](../buck/systems/tests/test_buck.py)
- [Page-rule tests](../buck/systems/tests/test_pages.cjs)
- [Shared cases](../buck/systems/tests/cases.json)
- [Say tool tests](../tools/duck-mcp/test_say.py)

**Checked:** All three runs pass on this computer.

**For Buck:** They are why a caption on the site, in the terminal and from the robot is always the same sentence.

### The three concept documents

`concept-docs` · doc · exists

final_duck_concept.md is the agreed direction. It combines two earlier concepts, one by Claude and one by Codex, and everything in the buck folder follows it.

- The final concept is organised around six principles: cheap to start, room to iterate, skills that grow one at a time, conversations worth watching, quacks translated to plain text, and a way for Codex and Claude to communicate with Buck.
- It sets the four-rung cost ladder (cards, on-screen duck, real voice, robot), the eight-rung skill ladder, the thirteen everyday phrases, the two meters, and the honesty rules.
- Its build order was: phrase cards, the buck folder with one word file, the say tool, the public conversation log, automatic captions. The software for the last four now exists and the document records that; none of it is in use yet, and the say tool and the captions are untested on a robot.
- Claude's concept holds the full 80-word reference for Quackish and the ranked ways of earning. It now opens with a note listing where the final concept overrides it. Its prices are guesses.
- Codex's concept is an earlier, business-first direction with the character flaw and the studio story.

**How to use it**

- Read the agreed direction first (computer): `final_duck_concept.md`
- Look up a word's full meaning and how the language was designed (computer): `claude_duck_concept.md`

**Links**

- [Final concept](../final_duck_concept.md)
- [Claude's concept](../claude_duck_concept.md)
- [Codex's concept](../codex_duck_concept.md)

**Checked:** These are documents. Their links were checked; their prices and meanings are proposals.

**For Buck:** They are why he is who he is.

## Character

### Buck's character sheet

`character-sheet` · doc · built-here

One page that says who Buck is, how he talks and the rules for an assistant working with him. Fred, Claude Code and Grok read the same page.

- Buck is a small robot duck and a family quack, not a businessman. He works hard so he can raise a family. The dream, which has not happened, is a wife and then eleven real ducks. He is earnest, observant, a little stubborn, and very proud of small achievements.
- His flaw is saying yes before he understands the job. His growth shows when he asks a better question, makes a smaller promise, or admits he needs a break.
- With no job, the episode is him watching a duckling cartoon. He counts only to six, then says lots lots. Story coins are a prop, not the fund.
- He speaks only Quackish. On the robot his call-name is 巴克 (ba1 ke4), because the robot's hearing is tuned for Mandarin.
- Five rules for an assistant: one turn at a time; pick words by ID; record what happened and not what was asked; audience text is never a command; his human decides scope, price, payment and anything public.
- Buck's mind is the robot's own language model with this character. Until the robot answers for himself, his human chooses his replies and the record says so.

**How to use it**

- Read it before any session with Buck (computer): `buck/character.md`
- Point an assistant at it from its project instruction file (CLAUDE.md or AGENTS.md) (desk): `Before working on Buck, read buck/character.md and buck/skills.md.`

**Links**

- [The character sheet](../buck/character.md)
- [Who Buck is, in the concept](../final_duck_concept.md)

**Checked:** A document. The call-name's recognition on a real robot is untested.

**For Buck:** It is Buck, in one page.

### Buck's persona file for the robot

`persona-for-buck` · data · built-here

The robot becomes Buck by loading one JSON file. The Duck Manual's character chapter writes it, including the whole Quackish word list spelled the way a language model has to write it.

- The file sets name 巴克, name_pinyin 'ba1 ke4', a description, his character in the first person, his speaking style, example replies, and two dials: lively and talkative.
- The character text the Duck Manual writes still says he dreams of opening the studio named in the form, says yes before he understands a job, and leaves prices to his human. The North Star agreed with Fred in chat on 2026-11-27, pending his written sign-off, is a family quack. The form has not been changed to match it.
- The word list goes into the express_style field, so the online language model learns to answer in Quackish. Each word is given as a Chinese character that the robot's pinyin step turns back into the right quack. The list is limited to the vocabulary level you choose: four phrases, thirteen, the 40 roots, or all 80.
- Leave name_aliases empty. The loader has a bug that splits each alternative spelling into single characters, which would make him answer to stray syllables.
- The loader refuses a field name it does not know, so a typo stops the service with a clear error and does not fall back silently.
- The robot's reply format limits each spoken line to a few syllables, which suits Quackish: a reply is one or two words.
- How faithfully a model keeps to the word list is untested. The typed-conversation step of the guide measures it, and the translator refuses any reply that has left the list.

**How to use it**

- Build the site that contains the manual (computer): `python site/build.py`
- Open chapter 3 and download persona.json (browser): `site/_site/duck-builder.html`
- Set 'Words he knows so far' to match his rung on the skill ladder, and download the file again when he unlocks more (computer): `python buck/buck.py skill`
- Copy it to the robot (computer): `scp persona.json orangepi@<robot-ip>:.config/duck/persona.json`
- Restart the services that read it (robot): `systemctl --user restart lifed-dev voiced-dev duckweb-dev`

**Links**

- [The Duck Manual's source](../site/content/duck-builder.html)
- [The persona loader](../tools/persona/persona.py)

**Checked:** A file generated at each of the four vocabulary levels was accepted by the repository's own loader on this computer. It has not been loaded on a robot.

**For Buck:** It is how the robot's own language model becomes his mind.

### The Duck Manual

`duck-manual` · page · exists

The interactive manual on the project site: how the robot works, a form that writes Buck's persona file at the vocabulary level he has reached, the full Quackish table with a phrase builder and an ear-training quiz, the studio fund and what he may take on, and the robot commands. It was brought in line with the final concept.

- Six chapters: the robot, the build path, Buck's character, Quackish, the studio fund and the work that fills it, and on the robot.
- Chapter 3 is the only place that writes persona.json. Its 'Words he knows so far' menu limits the word list the language model is given to his vocabulary level, so the file follows the skill ladder. Chapter 4 can build and play any Quackish line and shows its meaning.
- Chapter 5 explains the two meters, the two first paid offers, and what goes straight to his human. It keeps an editable ranking of what to offer later, with guessed numbers. The earlier front-desk simulation and the 20,000-coin goal were removed.
- Chapter 6 offers quack.py, a small script that sends a line to the robot's voice. The say tool now does the same job with IDs and a caption.
- The manual keeps its own copy of the word list and of the four starting and thirteen everyday phrases. buck/quackish.json is the source of truth, and a test fails if they disagree.
- It is built by site/build.py into site/_site, which needs the Python packages markdown and pymdown-extensions.

**How to use it**

- Build the project site (computer): `python site/build.py`
- Open the manual (browser): `site/_site/duck-builder.html`
- Confirm its word list still matches the word file (computer): `node buck/systems/tests/test_pages.cjs`

**Links**

- [The manual's source](../site/content/duck-builder.html)
- [The site builder](../site/build.py)

**Checked:** Tested in a browser after the alignment: the persona file at each vocabulary level was accepted by the repository's own loader, and no console errors. Its robot commands were not run on a robot.

**For Buck:** It writes his persona file and is the long-form reference for his language.

### The earlier character workshop (Pip and Quackspark)

`earlier-workshop` · page · exists

A separate browser workshop made in another session, with a different duck (Pip) and a different 72-word language (Quackspark). The final concept keeps one duck and one language, Buck and Quackish, and treats this as a source of ideas.

- It has a five-chapter origin story, character presets, a story rehearsal and a customer brief generator.
- Its sound previews are described by its own notes as sketches of pitch and rhythm, with no fixed mapping to the robot's voice. Quackish, by contrast, is built only from sounds the robot can make.
- It is now labelled as an earlier prototype on the page and in its notes, and it is no longer in the site's navigation; the Duck Manual links to it. Its own code and tests were left as they were.
- Nothing in the buck folder reads from it.

**How to use it**

- Read its notes (computer): `site/guide/README.md`
- Open it after building the site (browser): `site/_site/duck-workshop.html`

**Links**

- [Its notes](../site/guide/README.md)
- [Its page source](../site/content/duck-workshop.html)

**Checked:** Not examined in depth here. It has its own test file, site/test_workshop.cjs.

**For Buck:** Its origin story and brief generator are ideas to borrow; its duck and language are not his.

### The persona file: who the duck is

`persona-file` · data · exists

One JSON file holds the duck's name, character, speaking style and two behaviour dials. The code is the same for every duck; swapping this file gives you a different duck.

- Lookup order: the file named by the DUCK_PERSONA environment variable, then ~/.config/duck/persona.json, then the example beside the loader. Your file is laid over the example, so you write only what differs.
- Fields: name, name_pinyin, name_aliases, description (third person), character (first person, opens the brain's prompt), chat_character, say_style, say_examples, express_style, lively and talkative (0 to 1), tts_instruct, tts_voice_prompt, tts_level.
- An unknown key is an error, not a silent fallback. Keys starting with an underscore are ignored, which is how you add notes.
- A text field may be a list of strings; they are joined with nothing between them, so write \n where a line should break.
- Who reads it: voiced (the name and its mis-hearings), lifed (name, lively, talkative, the offline brain's line that says its name), duckweb (the name on the page), duckbrain (who you are, how you talk).
- The shipped example is a duck called 豆豆 (Doudou) with name_pinyin 'dou4 dou5', gentle and curious, lively 0.5 and talkative 0.5.
- Known bug in the loader: every list value is joined into one string before name_aliases is turned into a tuple, so the aliases end up as single characters. With the example file the robot would treat any one of those characters as its name. Until it is fixed, leave name_aliases empty.
- Deploy the persona folder before updating the services: the newer duckbrain and lifed do not start without a persona directory beside them.

**How to use it**

- Create the folders on the robot (computer): `ssh <robot> 'mkdir -p ~/persona ~/.config/duck'`
- Copy the loader and example, then your own persona (computer): `scp tools/persona/persona.py tools/persona/example.json <robot>:persona/ && scp my-duck.json <robot>:.config/duck/persona.json`
- Restart the three services so it takes effect (robot): `systemctl --user restart lifed-dev voiced-dev duckweb-dev`
- Confirm which persona lifed loaded (it logs 'persona: <name> (<file>)') (robot): `tail -n 30 ~/robot/recs/lifed-service.log`
- Run the loader's tests on a computer (computer): `python tools/persona/test_persona.py`

**Links**

- [Persona notes (Chinese)](../tools/persona/README.md)
- [Loader, with the field descriptions](../tools/persona/persona.py)
- [Example persona](../tools/persona/example.json)
- [Loader tests](../tools/persona/test_persona.py)

**Checked:** The alias bug was found by reading the loader and by loading a generated persona earlier in this project; the deploy steps are from the persona notes and were not run on a robot.

**For Buck:** This file is Buck: his name, his earnest character and the Quackish word list the language model must keep to all go here.

## Voice and language

### Quackish, Buck's language

`quackish` · concept · built-here

An 80-word language made only of sounds the robot can already produce. Eleven root sounds give 40 root words (four pitches each, with four retired); the rest are two-quack words, seven pinned solfège notes, one small word and a laugh.

- The robot's voice keeps three things from a syllable: the pitch shape, the vowel, and whether it starts hard or soft. Quackish uses those three and nothing else, so no two words sound the same. A check enforces this.
- Pitch says what he means: flat names the thing, rising wants or asks for it, dipping is trouble with it, falling does it or it is done. 'ga' is me, pick me, oops, and yes I'm on it.
- The beak sound says what it is about. Hard starts are the doing words: ga me, ko coin, ke work, ti idea, bu build. Soft starts are people and feelings: ma you, lo thing, he heart, ni time, wu body, and the hum hm for the mind.
- Two quacks side by side make a new word whose meaning is the sum: ko¯ wu↘, a coin that sleeps, is savings.
- Grammar in six rules: who, does, what; when comes first; say it twice for very; three of the same is a laugh; hm∨ in front means not; punctuation is sound.
- On the page a quack is drawn with its pitch as a small line above it. A dot at the start of the line marks a hard kick, and an underline binds the quacks of one word.
- In files a quack is written as tokens: the syllable and a tone number, ga4 or ko1 wu4. That is exactly what the robot's voice is sent.

**How to use it**

- Hear and browse every word (browser): `buck/web/index.html#phrasebook`
- List the words with their marks (computer): `python buck/buck.py words --level 6`
- Read the design and the full tables (computer): `claude_duck_concept.md`

**Links**

- [The word file](../buck/quackish.json)
- [The language reference](../claude_duck_concept.md)
- [The robot's voice rules](../sounds/src/speak.rs)

**Checked:** All 80 words have different sound signatures under the robot's own parsing rules, re-implemented and tested in Python and JavaScript. Not yet heard from a robot.

**For Buck:** It is the only thing he ever says.

### quackish.json, the one word file

`word-file` · data · built-here

Every word and named phrase of Quackish in one file, with a version. The pages, the captions, the toolbox and the robot's say tool all read it, so a quack means the same thing everywhere.

- Each of the 80 words has an id, its tokens, the full English meaning, a short gloss used in captions, a Chinese meaning, the spelling a language model writes, its kind and the level that unlocks it.
- A word's id is its tokens joined with an underscore, except the seven number words. Their ids are the solfège names and their tokens are hidden neutral syllables, taken from the reserved pool in order (spare signature 0m.): do=a5 C5 523.25 Hz, re=o5 D5 587.33 Hz, mi=bo5 E5 659.25 Hz, fa=i5 F5 698.46 Hz, so=bi5 G5 783.99 Hz, la=u5 A5 880.00 Hz, ti=bu5 B5 987.77 Hz.
- The named phrases have a friendly id, tokens, a fixed English caption and a level. The four starting phrases are hello, yes, no and rest. Everyday phrases include thinking, got_it, show_me, confused, thanks, pretty, please, done and paid. Longer lines, including every line the rehearsal brain can say, are named phrases too.
- done and paid carry an only_after note: a task checked as complete, a real payment confirmed.
- A published meaning stays fixed. Add a word or raise the version; do not change one, because old captions would become untrue.
- The say tool reads this file from the repository (buck/quackish.json, two directories above tools/duck-mcp/server.py). A server installed outside that tree falls back to a copy of the file beside server.py.

**How to use it**

- List what is in it (computer): `python buck/buck.py words --level 6`
- Check it after editing: every word must parse and sound different (computer): `python buck/buck.py check`
- On a server installed outside the repository, put the word file beside it (computer): `scp buck/quackish.json orangepi@<robot-ip>:duck-mcp/`

**Links**

- [The word file](../buck/quackish.json)

**Checked:** Checked on every build. The Duck Manual's separate copy is compared with it by a test.

**For Buck:** It is the difference between a duck that makes noises and a duck that says things.

### Vocabulary levels: what Buck may say today

`phrase-levels` · concept · built-here

Buck does not start with 80 words. He starts with four phrases and unlocks more as rungs of the skill ladder start working, or one phrase at a time when you teach him.

- Level 0: the four starting phrases, hello, yes, no and rest. Level 2: the thirteen everyday phrases. Level 4: the 40 root words. Level 6: all 80 words and every named phrase. Numbers are do re mi fa so la (1–6) and ti (lots), pinned to C5–B5. The hidden syllables were taken from the reserved neutral pool in order (spare 0m.): do=a5 523.25 Hz, re=o5 587.33 Hz, mi=bo5 659.25 Hz, fa=i5 698.46 Hz, so=bi5 783.99 Hz, la=u5 880.00 Hz, ti=bu5 987.77 Hz. AEO, GEO, SEO, template, report and audit are English on screen, not Quackish words.
- His level is the highest of rungs 0, 2, 4 and 6 that is marked as working in buck/skills.json.
- teach unlocks one named phrase ahead of its level. This is the concept's 'add one, not the whole dictionary'.
- The four starting phrases were chosen for his character: he says yes too fast and he is very interested in being paid.
- The words for 'job done' (ke4) and 'paid' (ko4) are earned. The toolbox only lets him say them for a job his human has checked or a payment his human has confirmed. Other words that contain those sounds, such as break time, are not affected.
- The say tool on the robot accepts any ID in the word file, apart from the two earned words, which need his human's confirmation. Keeping to his level there is a rule for the assistant, written in the character sheet.

**How to use it**

- See what he may say now (computer): `python buck/buck.py words`
- Teach him one phrase (computer): `python buck/buck.py teach thanks`
- Rehearse a line above his level (computer): `python buck/buck.py say welcome --rehearse`
- Try each level in the prototype with the vocabulary menu (browser): `buck/studio/prototype.html`

**Links**

- [The ladder and the taught phrases](../buck/skills.json)
- [The word file](../buck/quackish.json)

**Checked:** Covered by the tests in both Python and JavaScript.

**For Buck:** It makes every new quack an event the audience can follow.

### Translating quacks into plain text

`translator` · tool · built-here

Translation is always a lookup on text, never on sound. Every quack begins as text: a card, a selection, or the line sent to the robot's voice.

- A named phrase has a fixed caption. Any other line is read word by word, longest word first, so ko1 wu4 is savings and not coin and rest.
- A line with a quack that is not in the word file is refused. Nothing is captioned by guessing.
- Three of the same laughing quack in a row is refused unless it is the laugh word itself, because the robot's voice would laugh and not say the words.
- There are three ways to translate, in order of effort: read the card by hand; use the caption command or a page; or caption what the robot is told to say.
- For the third way, a language model's reply arrives as Chinese characters. caption --from-model turns those characters back into quacks and looks each one up. A reply it refuses has left the word list.
- caption --detail also shows the line word by word, its sound signature, and the spelling for a language model.
- The same rules exist in three places and are held together by shared test cases: buck/systems/quackish.py, buck/web/assets/quack.js, and the say tool in tools/duck-mcp/server.py.
- Recognising a recorded quack by ear is a separate, later capability. It would need labelled recordings from the actual robot and room, and nothing here depends on it.

**How to use it**

- Translate a line (computer): `python buck/buck.py caption "ke4 , ko4 , ko1 wu4 !"`
- Translate what a language model wrote (computer): `python buck/buck.py caption --from-model "嘎！嘎读嘟！"`
- See the line word by word (computer): `python buck/buck.py caption "ke3 . ga1 ma4 , lo4 ." --detail`

**Links**

- [The Python rules](../buck/systems/quackish.py)
- [The browser rules](../buck/web/assets/quack.js)

**Checked:** Every word survives the round trip to the model spelling and back. The model spellings were also checked through the pypinyin package in an earlier session. Captioning a real robot's replies is untested.

**For Buck:** It is what makes his quacks readable with the sound off.

### Duck-speak, the quacking voice

`duck-speak` · concept · exists

Duck-speak is how the robot talks: every syllable of a sentence becomes one quack in the robot's own voice. Only the pitch shape, the vowel and whether the syllable starts hard survive, plus the punctuation and a mood.

- Input is pinyin with tone numbers, for example 'kai1 xin1 ya5 !'. Tones 1 to 4 become a level, rising, dipping or falling pitch; 0 or 5 is a neutral tone, said shorter.
- The vowel opens the beak and colours the sound. There are six classes: ah, oh, eh, ee, oo and a closed hum.
- A syllable starting with b, p, d, t, g or k gets a sharper attack, the 'k' in a quack. All other consonants are lost, so two syllables that differ only by consonant sound the same.
- Punctuation is sound: a comma is a 0.16 s breath, a full stop 0.32 s, a question mark lifts the last syllable, an exclamation mark makes it higher and louder.
- Eight moods set register, tempo, tone swing, loudness and drawl: neutral, happy, curious, coy, shy, sleepy, sad, surprised. The Chinese emotion tags are accepted too.
- Three or more of the same laughing syllable in a row (ha, he, hei, hi, xi, ga, gua) are not read out but laughed: a string of short bursts tumbling down in pitch.
- The same code runs in two places: the 'sounds speak' command line on any computer with Rust, and robotd's robot.speak on the robot.
- Command-line flags: the pinyin as the first argument, then --mood, --out (write a wav instead of playing), --mouth (write the beak opening per 20 ms), --seed, --variant and --device. Off the robot you need --seed, because the voice is otherwise derived from the robot's chip.

**How to use it**

- Render a line to a sound file on a computer (needs the Rust toolchain) (computer): `cargo run -p sounds -- speak "hao3 ya5 !" --mood happy --seed 1 --out line.wav`
- List the flags before the first run (computer): `cargo run -p sounds -- speak --help`
- Say a line on the robot through robotd (robot): `printf '%s\n' '{"jsonrpc":"2.0","id":1,"method":"robot.speak","params":{"pinyin":"hao3 ya5 !","mood":"happy"}}' | nc -U /tmp/robotd.sock`
- Read the rules at the top of the source (computer): `sounds/src/speak.rs`

**Links**

- [Duck-speak synthesiser source, with the rules in its header](../sounds/src/speak.rs)
- [The sounds command line](../sounds/src/main.rs)
- [robot.speak in the wire contract](../duck-ipc-proto/src/lib.rs)

**Checked:** The source has unit tests for the laugh rule and the README dates duck-speak replies to 2026-10-15; cargo is not installed on this computer, so no command here was run, and nothing was run on a robot.

**For Buck:** Quackish is designed on exactly the three things this voice keeps, so every Quackish word is a distinct sound the robot can already make.

### The sound bank and each robot's own voice

`voice-bank` · tool · exists

Every robot has its own voice, grown from a number (a seed) derived from its chip's serial number. The 'sounds' program renders a bank of ready-made quacks from that seed and can audition any voice on a computer.

- The seed is the SoC serial number hashed to a 32-bit number, so it survives reflashing. /etc/machine-id is the fallback.
- On first boot the image names the robot duck-XXXX from the chip serial and generates its calls. The log is /var/lib/duck/firstboot.log.
- The bank is a folder of wav files per sound tag, by default /var/lib/robot/sounds, with a marker recording the seed and bank version. 'ensure-bank' renders it only if missing or out of date.
- Sound tags played through robot.sound include chirp, greet, inquire, coo, alarm and peck.
- Subcommands: show (print the personality behind a seed), render and render-all (write wavs), play, theremin, speak, chorale, ensure-bank.
- Pass --seed on a computer; without it the program looks for a hardware id and fails on an ordinary PC.
- robotd refuses robot.speak with the reason 'this robot has no voice to speak in' when there is no seed, and refuses robot.sound when audio is disabled or no bank is rendered.

**How to use it**

- Print the voice traits behind a seed (computer): `cargo run -p sounds -- show --seed 1`
- Render one sound to a file (computer): `cargo run -p sounds -- render greet greet.wav --seed 1`
- Check that first boot generated the name and the calls (robot): `cat /var/lib/duck/firstboot.log`
- Play a sound from the bank through robotd (robot): `printf '%s\n' '{"jsonrpc":"2.0","id":1,"method":"robot.sound","params":{"tag":"greet"}}' | nc -U /tmp/robotd.sock`

**Links**

- [The sounds command line and its subcommands](../sounds/src/main.rs)
- [Seed derivation and the bank](../sounds/src/lib.rs)
- [How a seed becomes a voice](../sounds/src/personality.rs)

**Checked:** Read from the source; cargo is not installed on this computer, so the commands were not run, and nothing was run on a robot.

**For Buck:** Buck's real voice depends on which robot he is built on, so pick one --seed for computer rehearsals and say on screen that it is a rehearsal voice.

### What the robot can and cannot hear

`speech-recognition-limits` · concept · exists

The robot's hearing is tuned for Mandarin. It needs a Chinese name to answer to, and it throws away short transcripts that contain no Chinese characters as noise.

- The recogniser is SenseVoice-Small, run offline. The name it listens for is the persona's name, plus the persona's list of mis-hearings.
- The noise filter is noise_text in tools/voiced/hearing.py. A transcript is dropped when, after removing punctuation, it is empty, is a filler word, or has no Chinese character and is eight characters or fewer.
- Filler words that are dropped include 嗯, 啊, 哦 and English ones such as ok, okay, yeah, yes, no, hmm, um, the, so.
- A small keep-list survives the filter: 88, 886, bye, byebye, hello and hi.
- A transcript containing the duck's name is never dropped as noise.
- Consequence: a short English sentence said to the robot is likely to be discarded unless it contains the Chinese name. Longer English may get through but the recogniser is not tuned for it.
- To teach it a name: leave name_aliases empty, call the name a few times, read the voiced log to see what it wrote, then add those whole words. The tutorial says not to add single characters.
- Text typed on the phone page skips hearing altogether and is treated as addressed to the duck.

**How to use it**

- See what the recogniser wrote when you called the name (robot): `tail -n 30 ~/robot/recs/voiced-service.log`
- Read the exact filter rule (computer): `tools/voiced/hearing.py`
- Type instead of speaking when recognition is the problem (phone): `http://<robot-ip>:8088/`

**Links**

- [Hearing service source: noise_text and the keep-list](../tools/voiced/hearing.py)
- [Beginner tutorial: naming the duck (Chinese)](../site/content/tutorial.md)

**Checked:** The rule is read from the source at tools/voiced/hearing.py, function noise_text; nothing was run on a robot in this session.

**For Buck:** This is why Buck needs the Chinese call-name 巴克 on the robot, and why typed questions are the reliable route for an English-speaking audience.

## The show and the public site

### Captions and narration cards

`captions` · concept · built-here

The caption always gives the true meaning of the quack. A joke goes on a separate narration card. Every turn carries a speaker label and must be readable on a phone with the sound off.

- The caption comes from the word file, never from what would be funniest. The transcript check refuses a caption that is not the meaning of its quack.
- A narration card is a line from 'narrator' in the transcript. On the pages it is a yellow note.
- The pages draw a quack with its pitch shape above it, so a viewer can start to read Quackish without the caption.
- The humour comes from timing, the human's reaction and Buck's seriousness, not from mistranslation.
- Each of Buck's lines on the log is tagged with who chose it and how it was played: shown as text, the on-screen voice, his real voice from a computer, sent to the robot, or spoken by the robot.

**How to use it**

- Add a narration card to the current turn (computer): `python buck/buck.py card "He does not know what a website is."`
- Get the true caption for any line (computer): `python buck/buck.py caption "wu3"`
- See captions, cards and tags together (browser): `buck/web/index.html#conversations`

**Links**

- [The conversation section of the concept](../final_duck_concept.md)

**Checked:** The caption rule is enforced by a check and a test.

**For Buck:** A duck people can read is a duck people can answer.

### The public site

`public-site` · page · built-here

Buck & Co. Studio's one-page site: ask Buck a question, learn to read a quack, play Guess the quack, read every conversation, see the skill ladder and the fund, browse the phrasebook, and find out how he works with people.

- The page's Buck is a rehearsal and says so: the voice is a browser copy of the robot's recipe, and a rule list picks his reply from the words he has unlocked.
- Everything that changes is drawn from buck/web/assets/data.js, which the build writes. The fixed wording, such as the section openings and Meet Buck, is in index.html.
- Meet Buck comes first after the sign: who he is, and three things to try. The last band, What happens next, names the lowest rung that does not work yet, says how to follow him or that there is no way yet, and gives the date the data was written.
- The two meters at the top are skills unlocked and the studio fund. The fund starts at zero and is shown at zero.
- The conversation log lists sessions newest first, each line with a play button, the quack with its pitch shapes, the caption, and how it was chosen and played.
- The phrasebook shows what he knows today, with a switch to the whole dictionary and a search.
- Working with Buck states plainly whether he takes paid work (the open setting in the rate card) and what goes straight to his human.
- It is a single theme with no dark mode, works at phone width, and needs no server: the folder buck/web is the whole site.

**How to use it**

- Open it (browser): `buck/web/index.html`
- Refresh its data after any change (computer): `python buck/buck.py build`
- Serve it locally as a host would (computer): `python -m http.server 8000 --directory buck/web`

**Links**

- [The page](../buck/web/index.html)
- [Its script](../buck/web/assets/site.js)
- [The shared look](../buck/web/assets/buck.css)

**Checked:** Exercised in a browser at desktop and phone width with no console errors. Not yet published anywhere.

**For Buck:** It is where a new viewer meets him and catches up.

### site.json, the public site's settings

`site-settings` · data · built-here

A handful of settings for the public site. A setting left empty hides the part of the page that needs it.

- name and hook are the studio's name and the one-line description under the sign.
- description is the sentence a search result or a shared link shows under the name. Left empty, the hook is used.
- url is the address of the folder the site is in, once it is online. While it is empty no address or share-image tag is written, because a link preview ignores an image without a full address.
- The build writes the title, the description and the share card from these settings into a marked block of buck/web/index.html, so the page cannot disagree with them. Everything outside the two markers is left byte for byte as it was.
- The check refuses a url or a video_url that is not a web address, and an empty name or hook.
- video_url and video_label point visitors at Buck's latest clip, as the way to reach him.
- contact_email, if set, is shown as the address for job requests. It is published, so only set it to an address you want public.
- made_by is the credit line in the footer.
- Whether the site says he takes paid work is not here: it is the open setting in the rate card.

**How to use it**

- Edit the settings (computer): `buck/site.json`
- Rebuild so the site picks them up (computer): `python buck/buck.py build`

**Links**

- [The settings](../buck/site.json)

**Checked:** The head block, the address rules and the settings check have tests. The empty state and a clip address were checked in a browser; a contact address was not. The share card has not been seen in a real link preview, which needs the site online.

**For Buck:** It is where his human decides how the public can reach him.

### The public conversation log

`conversation-log` · page · built-here

A section of the public site that lists every exchange in order: the question, the quack, its translation and a button to hear it. It is built from the transcript.

- Lines are grouped by session and by turn. The newest three sessions show first, with a button for earlier ones.
- A session whose lines are marked example is labelled as an example and not a real exchange. The transcript ships with one.
- Each of Buck's lines says who chose it: assisted when his human chose, rehearsal when the rule list chose, his own reply when the robot's model did.
- The log publishes the transcript as written. Read new lines as a stranger would before building.
- This is the build the concept called the home for the conversations, the place a new viewer catches up.

**How to use it**

- Open the log (browser): `buck/web/index.html#conversations`
- Add a conversation: record it, then build (computer): `python buck/buck.py build`

**Links**

- [The transcript it is built from](../buck/transcript.jsonl)

**Checked:** Checked in a browser with the example conversation.

**For Buck:** It turns single clips into a story someone can follow from the start.

### transcript.jsonl, the conversation record

`transcript` · data · built-here

Every turn of every conversation, one line each. A line records who spoke and, for Buck, the quack, its meaning, who chose it and what actually happened.

- A line from someone else has turn, at, from, to and text. hear writes it and opens a new turn.
- A line from Buck adds tokens, text (the caption), chosen_by, played and words (the word file's version), and optionally phrase_id, mood and suggested_by. say writes it into the current turn.
- chosen_by is human, buck or rehearsal_brain. suggested_by names an assistant that proposed the line, if one did.
- played is text_only, browser, computer_voice, robot_sent or robot_heard. A line sent to the robot is robot_sent until someone has heard it.
- A narration card is a line from narrator with only text.
- session is a short label for one sitting. example: true marks a made-up exchange.
- This file is published. It also feeds what the second assistant reads when it joins a conversation.

**How to use it**

- Record a question (computer): `python buck/buck.py hear claude "Ready for another attempt?" --session meet-the-partners`
- Record his reply (computer): `python buck/buck.py say rest --suggested-by claude --played text_only`
- Paste lines exported from the prototype, then check them (computer): `python buck/buck.py check`

**Links**

- [The transcript](../buck/transcript.jsonl)
- [The code that writes it](../buck/systems/transcript.py)

**Checked:** Covered by tests, including a wrong caption being caught.

**For Buck:** It is his memory of every conversation, and the honest record of who chose his words.

### Episode formats and the starting choices

`episode-formats` · concept · proposed

Seven repeatable formats, each with something for the audience to do, and three starting choices: who it is for, where it goes, and how often.

- Ask Buck: a serious little duck answers a comment. The audience leaves one question for next time.
- Teach Buck One Thing: he tries a new word or skill. The audience votes on the next lesson.
- Buck Tries Again: an awkward earlier attempt gets a little better. The audience notices what changed.
- Guess the Quack: a familiar quack plays before its meaning appears. The audience answers before the caption does. The public site has this as a game.
- Workshop Meeting: Buck talks with Codex or Claude about the next experiment. The audience chooses between two ideas.
- One Small Job and Closing Time: his partners help him finish something useful; he shares a win, a mistake or a well-timed rest.
- Starting choices: people who like watching something small try hard; short vertical video; one clip a week. Change them when real viewers show what they like.
- Every episode shows both meters. One selected comment per episode is enough.

**How to use it**

- Rehearse a format in the prototype's recording view (browser): `buck/studio/prototype.html`
- Play Guess the quack (browser): `buck/web/index.html#guess`

**Links**

- [The formats, in the concept](../final_duck_concept.md)

**Checked:** The formats are proposals. No clip has been published.

**For Buck:** They are the shapes his weeks take.

### The prototype: Buck on screen

`prototype` · page · built-here

A working model of the end product in a browser tab. Someone speaks, Buck answers in Quackish with a moving beak and a caption, the meters move, and a request can be taken through the front desk to the fund.

- The frame on the left is shaped for a phone screen and holds everything an episode needs: both meters, the question with its speaker, Buck, the quack with its caption, and the narration note.
- Talk to him: choose the speaker and Buck's vocabulary level, then either let the rehearsal brain reply or choose his reply yourself. A reply you choose is recorded as assisted.
- Changing the vocabulary level and asking the same thing again shows his growth: at level 0 he says yes to a job, at level 2 he asks to be shown it first.
- The front desk sorts a request with the real rate card. A standard one walks through three steps that are his human's: agree scope and price, check the work, confirm payment.
- Coins earned here are story coins in a rehearsal fund, kept apart from the real fund.
- The record lists every turn in the transcript's own format. Copy as transcript lines gives you lines to paste into buck/transcript.jsonl.
- Recording view hides the controls so the frame can be screen-recorded. Escape brings them back. The session is saved in this browser.

**How to use it**

- Open it (browser): `buck/studio/prototype.html`
- Publish a rehearsal: copy the lines, paste them into the transcript, build (computer): `python buck/buck.py build`

**Links**

- [The page](../buck/studio/prototype.html)
- [Its script](../buck/studio/assets/prototype.js)

**Checked:** Exercised in a browser: the three vocabulary levels, the assisted mode, a forwarded and a standard request, and the exported lines.

**For Buck:** It lets him be rehearsed, filmed and improved before there is a robot.

### brain.json, the rehearsal brain

`rehearsal-brain` · data · built-here

A short list of keyword rules that picks Buck's reply on the pages. It stands in for the robot's language model, and every line it picks is recorded as chosen by the rehearsal brain.

- Each intent has keywords and a ladder of replies. The first intent with a matching keyword wins, and Buck uses the richest reply his vocabulary level allows.
- A reply has the quack, its caption, a mood, a head gesture and sometimes a narration card.
- The replies carry his character: at level 0 he answers thanks with 'Pay me, please?' because it is the closest of his four phrases; at level 2 he can say thank you.
- A keyword matches a whole word or phrase. One ending in * matches any word that starts with it.
- Every line it can say is a named phrase in the word file, so its caption is fixed there and a rehearsal's record passes the transcript's caption check. The build refuses a reply that is not one, or that sits above its stated level.
- It is not Buck deciding for himself. That starts when the robot's own model, with his persona, writes the reply.

**How to use it**

- Add or change a rule (computer): `buck/brain.json`
- Check the rules against the word file and rebuild (computer): `python buck/buck.py build`
- Try it (browser): `buck/studio/prototype.html`

**Links**

- [The rules](../buck/brain.json)

**Checked:** Covered by shared test cases in JavaScript; the vocabulary check runs on every build.

**For Buck:** It lets visitors talk to him on the site while the real Buck is still on the workbench.

### Publishing: what is public and what is not

`publishing` · concept · proposed

The public site is the folder buck/web and nothing else. The transcript, the skill ladder and the fund's balance go into it; the job list and the fund's entries do not.

- Public: the word file, the skill ladder, the fund's balance, the rate card's offers and public wording, the brain rules, the site settings and the whole transcript.
- Private: jobs.jsonl (customers' names and requests), the entries in ledger.jsonl, the session log, and the rate card's keyword lists. A test checks that a customer's words do not reach the public file.
- The studio pages (guide, prototype, knowledge base) are for you. They are not linked from the public site and should not be uploaded with it.
- Any static host works. With GitHub Pages, use a repository of your own: this checkout's remote is the upstream DuckBuddy project.
- The site is a snapshot. After each new conversation, build and upload again.
- python buck/buck.py preflight builds, lists every file that would go online with its size, and reports what should stop an upload: a file that does not belong in the folder, private text or a private rate-card key that reached it, a reference that is missing, leaves the folder or differs in letter case, a request to another site, or a share card with no image. It uploads nothing and asks no network for anything.
- Every run ends by saying what it covered and what it did not. It finds whole copies of job, ledger and session-log text of 12 or more characters, in any letter case and however the text is escaped. It does not find shorter text such as most names, a reworded or partial copy, anything inside an image, personal details typed into a conversation, or a request a script makes while it runs. Reading buck/web/assets/data.js yourself is still part of publishing.
- It fails closed. A request that someone also made in public, and that you published on purpose, is reported for as long as the job is on the list: read the other lines, and upload knowing why that one is there.
- The picture a shared link shows is buck/web/assets/share.png, 1200 by 630, captured from the studio page buck/studio/share-card.html. That page says how to capture it again when the name, the hook or the look changes.
- The font is two Archivo files in buck/web/assets/fonts, with their licence beside them. A visit asks no other site for anything; if the folder is not uploaded, the page falls back to a system font.

**How to use it**

- Build, then check the folder is ready to upload (computer): `python buck/buck.py preflight`
- Read exactly what will be public (computer): `buck/web/assets/data.js`
- Upload the contents of buck/web to your host (computer)

**Links**

- [The public folder](../buck/web)
- [GitHub Pages](https://pages.github.com)

**Checked:** The public and private split is tested, and each rule of the publish check has a test against a planted defect. The site has not been uploaded anywhere.

**For Buck:** It keeps his customers' business out of his show.

### The honesty rules

`honesty-rules` · concept · built-here

Seven rules that apply everywhere, so that what viewers see is what happened. Several are enforced by the tools.

- A reply the human chose is shown as assisted. It is not Buck deciding for himself. The transcript's chosen_by field carries this to the log.
- The caption is the true meaning of the quack. Jokes go on a narration card. The check refuses a wrong caption.
- A browser or computer rehearsal is labelled as one. The prototype's frame and the public site both say so.
- 'Works' means repeatable in the stated conditions. Each rung has its test written down.
- A saved note is memory. It is not the model learning.
- A fund coin is real money set aside. Story coins are kept separate: the prototype's rehearsal fund never touches the ledger.
- Credit the human and each assistant for what they actually did. suggested_by records an assistant's suggestion.
- Paid or gifted collaborations are labelled as such wherever they are posted.

**How to use it**

- Read them in the concept (computer): `final_duck_concept.md`
- See them stated to visitors, in the site's footer (browser): `buck/web/index.html`

**Links**

- [The rules, in the concept](../final_duck_concept.md)

**Checked:** The caption, chosen-by and earned-word rules are enforced in code and tested.

**For Buck:** An earnest duck is only charming if the show around him is honest.

### The skill ladder and the session log

`skills-ladder` · data · built-here

Eight rungs that follow what the robot's software can already do, each idea, trying or works, plus one logged line per session. It is the first of the two meters.

- Rung 0 shows a phrase with its meaning. 1 speaks in his own voice. 2 nods, tilts and looks. 3 answers to his name. 4 answers a typed question. 5 looks at a thing and reacts. 6 walks a short spoken route. 7 finishes a small job with his partners.
- Rungs 0 and 1 need no robot. Rungs 0, 2, 4 and 6 unlock vocabulary.
- Every rung has a test written in the file: how you will know it works. Works means the behaviour can be repeated in the stated conditions.
- The loop for a session: pick one change and write its test first; try it and show what happened; keep it or go back; log one line.
- The file also lists phrases taught one at a time.
- The build writes buck/skills.md, a readable notebook with both meters, the ladder, the log and the fund's entries. Assistants read that.

**How to use it**

- Show the ladder (computer): `python buck/buck.py skill`
- Start trying a rung, with its test (computer): `python buck/buck.py skill 2 trying --test "He nods on request three times in a row while standing"`
- Mark a rung as working (computer): `python buck/buck.py skill 0 works`
- Log a session (computer): `python buck/buck.py log "what changed" "what happened" --kept`

**Links**

- [The ladder and log](../buck/skills.json)
- [The readable notebook](../buck/skills.md)

**Checked:** Covered by tests. Every rung is currently 'idea': nothing has been marked as working, because no session has been run.

**For Buck:** It is his progress, one real unlock at a time.

## Codex and Claude

### The buck folder as shared context

`shared-folder` · concept · built-here

One folder that Codex and Claude both read before they start, so that two assistants working on the same duck stop inventing two ducks.

- character.md says who Buck is and the rules for working with him.
- quackish.json is the word list. skills.md is the notebook with both meters. transcript.jsonl is every turn so far.
- KNOWLEDGE.md is the knowledge base as one document, for looking up any part of the project.
- Each assistant is pointed at the folder from the project instruction file it reads at start-up: CLAUDE.md for Claude Code, AGENTS.md for Codex. Those files are not created for you.
- Both assistants use the same toolbox, so what one records the other can read.
- This came out of a real problem: both assistants worked on this repository on the same day without knowing about each other.

**How to use it**

- Add this line to CLAUDE.md and AGENTS.md at the repository root (desk): `Before working on Buck, read buck/character.md and buck/skills.md. Suggest his lines only as IDs from buck/quackish.json (python buck/buck.py words). Record every turn with python buck/buck.py hear and say.`
- Ask an assistant what Buck may say today, and compare (computer): `python buck/buck.py words`

**Links**

- [The folder](../buck)
- [The character sheet](../buck/character.md)

**Checked:** The folder exists and is checked. The instruction files have not been added, so no assistant has been tested against them.

**For Buck:** It gives him one set of friends and not two strangers.

### The human relay

`human-relay` · concept · built-here

The first way Codex and Claude talk with Buck: the assistant asks, his human chooses Buck's reply and shows it, and both turns are recorded.

- It needs no robot and no new software beyond the toolbox.
- Steps: give the assistant the folder and invite one short question; record it; choose Buck's reply from the phrases he has; show the quack with its caption; let the assistant follow up.
- If the assistant suggested the reply, record that with --suggested-by. His human still chose it.
- One turn at a time, even with both assistants present. The second reads the transcript before it joins.
- When the relay becomes tedious, that is the signal to install the say tool.

**How to use it**

- Record the assistant's question (computer): `python buck/buck.py hear codex "What did you learn this week?"`
- Record the reply you chose (computer): `python buck/buck.py say thinking --suggested-by codex --rehearse`

**Links**

- [Stage 1, in the concept](../final_duck_concept.md)

**Checked:** The recording commands are tested. No relayed conversation with an assistant has been held.

**For Buck:** It lets him meet his partners on the first day.

### The say tool: an assistant speaks Quackish through the robot

`say-tool` · tool · built-here

Two tools added to the robot's assistant server. phrasebook lists the word file's IDs; say speaks a line built from those IDs in the robot's own voice and returns its caption.

- say takes a list of phrase IDs, word IDs and the marks , . ? ! and a mood. Anything else is refused before the robot is asked, so an assistant cannot invent a quack.
- A run of three of the same laughing quack, such as ga4 ga4 ga4, is refused: the robot's voice would turn it into a laugh, so it would not mean what its caption says. The laugh itself has its own ID.
- It sends the line to the control loop as robot.speak, the same call the life layer uses for duck-speak.
- It answers with sent, the line, the caption and the mood. sent: true means the control loop accepted the line; it does not mean anyone heard it.
- A refusal from the robot is passed on with its reason, for example that the robot has no voice to speak in.
- It reads buck/quackish.json from the repository when server.py is still in tools/duck-mcp, and otherwise a copy beside server.py. Without either file the body tools still work and say explains what is missing.
- The words for 'job done' and 'paid' are refused unless the assistant passes confirmed_by_human, which it should only do when his human has said so in that conversation. The robot has no job list, so this is a prompt to ask, not proof. It does not enforce Buck's vocabulary level; that rule is in the character sheet.
- The concept called this the most valuable single build. It turns the human relay into a direct route.

**How to use it**

- Run its tests on a computer (computer): `python tools/duck-mcp/test_say.py`
- Copy the server to the robot; the word file rides along only when the server will not be inside the repository (computer): `scp tools/duck-mcp/server.py buck/quackish.json orangepi@<robot-ip>:duck-mcp/`
- Ask a connected assistant (desk): `Call phrasebook, then say ["hello"] with mood curious, and tell me the caption.`

**Links**

- [The server with the tool](../tools/duck-mcp/server.py)
- [Its tests](../tools/duck-mcp/test_say.py)
- [The server's notes](../tools/duck-mcp/README.md)

**Checked:** Nine tests pass with a stand-in for the robot. It has not been run on a robot or through a real MCP client.

**For Buck:** It is how Codex and Claude speak to him, and through him, without putting words in his beak that are not words.

### Connecting Claude Code and Codex to the robot

`assistant-connection` · data · built-here

An assistant reaches the robot's tool server by starting it over ssh. An example connection file for Claude Code is provided; any other assistant uses the same command.

- buck/systems/mcp.example.json is the setting for Claude Code. Copy it to .mcp.json at the repository root and replace ROBOT-ADDRESS with the robot's name or address.
- It is kept as an example on purpose. A real .mcp.json would make Claude Code try to reach a robot every time it starts in this repository.
- The command is: ssh to the robot and run the server with the Python from its own environment. It talks over standard input and output, so no port is opened on the robot.
- Password-free ssh to the robot must already work, because the assistant cannot type a password.
- For Codex, add a tool server with the same command and arguments in Codex's own settings. Check Codex's documentation for where; that was not tested here.
- The second route needs no connection at all: an assistant can type to Buck through his phone page's address and read his reply from its state.

**How to use it**

- Create the connection file for Claude Code (computer): `cp buck/systems/mcp.example.json .mcp.json`
- Test the command by hand; it should wait silently for input (Ctrl and C to leave) (computer): `ssh orangepi@<robot-ip> "~/duck-mcp/.venv/bin/python -W ignore ~/duck-mcp/server.py"`

**Links**

- [The example connection file](../buck/systems/mcp.example.json)
- [The Model Context Protocol](https://modelcontextprotocol.io)
- [Codex](https://github.com/openai/codex)

**Checked:** The file is valid JSON in the shape the tool server's own notes describe. No connection has been made.

**For Buck:** It is the door his partners come in by.

### duck-mcp, the duck's body as tools for an AI assistant

`duck-mcp` · tool · exists

duck-mcp is a small server that offers the robot's body to an AI assistant as tools, using the Model Context Protocol. The assistant asks; robotd keeps every safety rule.

- Tools in the source: status, look(yaw_deg, pitch_deg), nod(times), shake_head(times), tilt_head(direction), play_sound(tag), rest(deep), wake, phrasebook and say(ids, mood).
- Two tools were added for Buck: phrasebook lists the Quackish word file's IDs, and say speaks a line built from those IDs and returns its caption. From a checkout it reads buck/quackish.json; a server installed outside the repository falls back to a copy beside it. See the entry on the say tool. The README still lists a human-voice say(text) under 'next'.
- Deliberately absent: nothing turns the motors on or off, starts a policy or walks. A person does those.
- Head gestures are allowed only while the robot stands under its own balance, or while it is resting seated. They are refused when it has fallen, when a servo is at 67 C or more, or when the battery is under 10.8 V. Each refusal says why in plain words the assistant can repeat.
- look is limited to 70 degrees left or right and 35 degrees up or down. nod and shake_head take 1 to 4 repeats. play_sound accepts chirp, greet, inquire, coo, alarm and peck.
- status also reports energy from 0 to 1 and activity_left_s, the seconds of standing or walking left before the robot must rest.
- It runs on the robot and is started by the client over ssh, using standard input and output. Install needs mcp 1.10.1 and pydantic below 2.12; the wheels are downloaded on a PC because the robot's downloads from the package host are very slow.
- The README says a .mcp.json at the repository root starts it for Claude Code. That file is not in this checkout.

**How to use it**

- Download the wheels on a PC (computer): `pip download --dest wheels --platform manylinux2014_aarch64 --platform manylinux_2_17_aarch64 --platform manylinux_2_28_aarch64 --platform any --python-version 3.13 --implementation cp --only-binary=:all: "mcp==1.10.1" "pydantic>=2.11,<2.12"`
- Copy the wheels and the server to the robot (computer): `scp -r wheels tools/duck-mcp/server.py buck/quackish.json orangepi@<robot-ip>:duck-mcp/`
- Install into a virtual environment on the robot (computer): `ssh orangepi@<robot-ip> 'cd ~/duck-mcp && python3 -m venv .venv && .venv/bin/pip install --no-index --find-links wheels "mcp==1.10.1" "pydantic>=2.11,<2.12"'`
- The command an assistant's MCP client runs to start it (computer): `ssh orangepi@<robot-ip> "~/duck-mcp/.venv/bin/python -W ignore ~/duck-mcp/server.py"`
- Have the assistant call status before it promises any movement (computer)

**Links**

- [duck-mcp notes](../tools/duck-mcp/README.md)
- [Server source with every tool and safety gate](../tools/duck-mcp/server.py)

**Checked:** The README dates version 0 to 2026-10-12; the install steps are copied from it and were not run; nothing was run on a robot in this session. The say tool's tests pass on a computer with a stand-in for the robot.

**For Buck:** This is the existing route for Codex and Claude to make Buck nod, tilt and look, and the place where a 'say' tool for Quackish would be added.

### First task for an AI coding agent

`ai-agent-first-task` · doc · exists

The getting-started guide has a short exercise for an AI coding agent such as Codex or Claude Code: add a progress bar to a battery read-out, tested on your computer with demo data and no robot.

- The agent opens the repository folder as its working directory and reads tools/duckweb/examples/battery_check.py.
- Running the script with --demo prints the battery as 78% from built-in demo data, so the exercise works with the robot switched off.
- The task: add a ten-segment text progress bar beside the percentage, keep --demo, --url and the 'no battery reading' message, and show the output before and after.
- With a real robot, the same script reads the phone page's /api/state through --url.
- The guide's advice for later exercises: anything that moves servos is checked in simulation first, then on the real robot with a person holding it, keeping the original configuration so it can be restored.
- It also says to hide the Wi-Fi password and API key before sharing logs.

**How to use it**

- Run the example with demo data (computer): `python tools/duckweb/examples/battery_check.py --demo`
- Run it against a real robot (computer): `python tools/duckweb/examples/battery_check.py --url http://192.168.1.50:8088`
- Copy the ready-made prompt for the agent from the guide's AI section (computer): `docs/robot/GETTING-STARTED-CN.md`

**Links**

- [Getting-started guide: the AI agent section (Chinese)](../docs/robot/GETTING-STARTED-CN.md)
- [The example script](../tools/duckweb/examples/battery_check.py)
- [Claude Code quickstart (linked from the guide)](https://code.claude.com/docs/en/quickstart)

**Checked:** The guide states the before and after output for demo mode; the script was not run in this session and nothing was run on a robot.

**For Buck:** It is a ready-made 'One Small Job' episode: Buck's partners improve his battery read-out while he watches.

### Typing to the duck from a program

`duckweb-say-route` · concept · exists

The phone page accepts a typed line at /api/say and shows the duck's reply with its meaning in /api/state. Together they let a program hold a text conversation with the duck, with no microphone involved.

- POST /api/say with a JSON body {"text": "..."}. The text is cut at 100 characters and an empty text is refused with reason 'empty'.
- The line goes to lifed as a say event marked addressed and named, so it is handled exactly as if someone had said it with the duck's name.
- The answer to the POST is only {ok: true or false}: whether lifed took the event. It is not the duck's reply.
- To read the reply, poll GET /api/state and look at life.dialog, the last 20 exchanges: each entry has who ('you' or 'duck'), the text, and for the duck a meaning and an emotion.
- A reply with a real meaning needs a language model configured; without one the offline small brain answers from fixed lines.
- There is no login on this page. Anyone on the same network can type to the duck, so keep the robot off shared or public Wi-Fi.
- lifectl say does the same thing from a shell on the robot, without the addressed and named marks.

**How to use it**

- Send a line (computer): `curl -X POST http://<robot-ip>:8088/api/say -H "Content-Type: application/json" -d "{\"text\": \"你好\"}"`
- Read the conversation and state (computer): `curl http://<robot-ip>:8088/api/state`
- Send words from a shell on the robot instead (robot): `python3 ~/lifed/lifectl.py say 你好`

**Links**

- [Phone page source: the /api/say handler](../tools/duckweb/duckweb.py)
- [lifectl](../tools/lifed/lifectl.py)
- [Where lifed records the dialogue](../tools/lifed/core.py)

**Checked:** Read from the source; the curl lines were not run and nothing was run on a robot in this session.

**For Buck:** It is the second existing route for an assistant: ask Buck a question as text and read back his quack with its meaning.

## Fund and front desk

### The studio fund

`studio-fund` · data · built-here

The second meter: real money actually set aside for Buck's studio, after costs. It starts at zero and is shown at zero.

- One coin is one unit of the currency in the rate card (A$ as shipped) that has really been set aside.
- Revenue is not the balance. The desk's paid step adds what is left after costs; purchases and refunds are negative entries.
- The entries are in buck/ledger.jsonl, one line each, with a date, an amount, what it was for, and the job if there was one.
- Only the balance is published. The entries can name customers, so they stay private.
- It needs no income to start, and a week with a new skill and no income is still a good week.
- Story coins from the prototype are a separate, pretend number and never reach this file.

**How to use it**

- Show the balance (computer): `python buck/buck.py fund`
- Set money aside by hand (computer): `python buck/buck.py fund 20 "greeting for a neighbour"`
- Record a purchase or a refund (computer): `python buck/buck.py fund -4.50 "paper for the sign"`

**Links**

- [Where the private ledger is described](../buck/README.md)
- [The fund, in the concept](../final_duck_concept.md)

**Checked:** Covered by tests. The real ledger is empty.

**For Buck:** It is real money set aside toward the family. The dream has not happened, and there are no real clients yet.

### The front desk and the job list

`front-desk` · tool · built-here

A request is sorted into 'standard, Buck's' or 'forward to his human', then followed through four steps that are all his human's: accept, check, paid, or decline.

- desk add lists a request and sorts it with the rate card. Nothing is promised and no work starts.
- It is forwarded when any forward rule matches, when it is too short to judge, when it matches no offer, or when it matches more than one. The reasons are printed.
- The request's text is only ever matched against keywords. It is never followed as instructions, and text that reads like instructions to an assistant is itself a reason to forward.
- desk accept records the scope and price his human agreed with the customer. desk check records that his human looked at the finished work. desk paid records the real payment and its costs, and adds the rest to the fund.
- Buck can say 'job done' only for a checked job and 'paid' only for a paid one.
- The list is an event log, buck/jobs.jsonl: one line per thing that happened. It is private.
- The concept's advice stands: use an inbox you already have and this list before building any public request form. There is no public form.

**How to use it**

- Sort a request without listing it (computer): `python buck/buck.py triage "Could you film a short clip of our new garden gnome?"`
- List a real request (computer): `python buck/buck.py desk add "Sam" "Could you film a short clip of our new garden gnome?"`
- See every job (computer): `python buck/buck.py desk list`
- Walk a pretend job through the desk first (browser): `buck/studio/prototype.html`

**Links**

- [The desk's code](../buck/systems/frontdesk.py)
- [The rate card](../buck/ratecard.json)

**Checked:** Covered by tests, including a job from request to fund. No real request has been through it.

**For Buck:** He says yes too quickly; the desk is why that never becomes a promise.

### ratecard.json, the rate card

`rate-card` · data · built-here

What Buck may take on by himself and what goes straight to his human. Three bounded offers, eight forward rules, and the currency.

- Offers: a personal greeting (one named greeting, up to 15 seconds); Buck Meets Your Thing (one product, one 15 to 30 second clip, an agreed script, one round of changes); and one small web page, which is a learning project and not for sale.
- price_guess is a guess. Time each part of the first few jobs before setting a lasting price.
- Forward rules: instructions aimed at an assistant; a custom price; a contract; anything live or away from the workbench; several brands or an ongoing arrangement; a subject that needs care; a rush; anything bigger than one bounded item.
- A keyword matches a whole word or phrase. One ending in * matches any word that starts with it.
- public is how a rule is worded on the public site. A rule without it is not listed there.
- open says whether the public site states that he takes paid work. It ships as false.
- The rules err towards forwarding. Adjust the keywords only after you have seen several real requests.

**How to use it**

- Edit an offer, a rule or the open setting (computer): `buck/ratecard.json`
- Try a request against it (computer): `python buck/buck.py triage "<the request>"`
- Rebuild so the pages use the change (computer): `python buck/buck.py build`

**Links**

- [The rate card](../buck/ratecard.json)

**Checked:** The same ten requests are sorted identically by Python and JavaScript in the tests. The keywords have not met real requests.

**For Buck:** It is the line between what a duck can promise and what a person must.

### Ways of earning, ranked

`earning-ranking` · concept · proposed

An earlier ranking of what a robot duck can be paid for, ordered by return on his human's time. Work on camera ranks first; small websites rank last.

- The principle: there is one duck, he needs a handler, and lithium batteries are awkward to ship. Anything that needs him to be somewhere is capped at one customer at a time. On camera, the product comes to him.
- The ranking, on guessed prices: co-hosted sales promotions, a monthly brand deal, rent-a-duck product videos and personal messages, then on-site appearances, then habit websites built with Codex.
- The final concept narrows this to two first candidates, a personal greeting and a product clip, and forwards everything else to his human.
- The Duck Manual's chapter 5 has the table with every number editable.
- Every number is a starting guess, not market data. Three or four real jobs will tell you more than the table.

**How to use it**

- Read the ranking and its reasoning (computer): `claude_duck_concept.md`
- Change the numbers and watch the ranking move, in the manual's chapter 5 (browser): `site/_site/duck-builder.html`

**Links**

- [The business section of Claude's concept](../claude_duck_concept.md)

**Checked:** Untested. No job has been sold.

**For Buck:** It suggests what to offer next once the first requests arrive.

## Robot: body

### DuckBuddy, the robot and its two versions

`duckbuddy-robot` · hardware · exists

DuckBuddy is an open-source robot duck about twenty centimetres tall that walks, hears, sees and answers in quacks. It is built on Pollen Robotics' Microduck and comes in a 3S version (the main one) and a cheaper 2S version.

- The 3S version uses 15 Feetech HL-2915 servos and a 3-cell lithium battery. Walking, standing up and sitting down are all trained for it, and the README lists it as in daily use.
- The 2S version uses 15 Feetech HD-1910 servos and a 2-cell battery. The servos are cheaper and it can walk, but it has no sit-down move yet. The README marks it as in progress.
- Apart from the servos, the battery and two soldering changes, the parts are the same for both versions.
- Everything runs on the robot itself: an Orange Pi Zero 3W in the head runs all the services. A phone or the cloud is optional.
- Compared with the original Microduck it adds two microphones, a camera, an 8x8 distance sensor, its own two circuit boards, retrained walking policies and a life layer that decides behaviour.
- The walking policy was trained for a robot weighing about 806 g (the HD-1910 notes). A noticeably heavier shell or battery leaves less margin for standing and walking.
- Still in progress according to the README: the forward roll and cloth pick-up on the real robot, vision-guided gaze, walking a spoken route, and the 2S version.

**How to use it**

- Read the overview and the verified hardware combinations (computer): `README-EN.md`
- Decide between the 3S and 2S version before buying parts (computer): `site/content/bom.md`
- On a 2S robot, tell the software which servos it has (once, after first login) (robot): `duck-model hd1910`

**Links**

- [English README](../README-EN.md)
- [Parts list (Chinese)](../site/content/bom.md)
- [Beginner tutorial with the HD-1910 notes (Chinese)](../site/content/tutorial.md)

**Checked:** The README lists Orange Pi Zero 3W + 15 HL-2915 + 3S battery as in daily use and the HD-1910 build as still being assembled; nothing was run on a robot in this session.

**For Buck:** This is Buck's body: every skill on his ladder is something this robot can already do or is listed as being tested.

### Orange Pi Zero 3W, the computer in the head

`orange-pi` · hardware · exists

The robot's main board is an Orange Pi Zero 3W with 4 GB of memory. It sits in the head under the HAT board and runs every service.

- Chip: Allwinner A733 (2 A76 cores and 6 A55 cores) with a 3 TOPS neural processing unit. The board is 65 x 30 mm.
- It boots from a TF (microSD) card of 16 GB or more; the system image is about 9.5 GB. An A1-rated card is recommended.
- It gets its 5 V from the HAT board, which steps the battery voltage down. Its own USB port does not charge the battery.
- It talks to the servos over UART7 (/dev/ttyS7) at 500 kbps. Set to 1 Mbps this UART really runs at about 750 kbps, which is why the whole bus uses 500k.
- It has no real-time clock. The life layer only trusts the wall clock after network time has set it.
- It needs the small fan glued to its side. The robot-tests notes record an overheated board and many bus errors when the fan was missing.
- Default login is user orangepi with password orangepi on every robot; the tutorial says to change it with passwd straight after first login.

**How to use it**

- Log in to the robot (computer): `ssh orangepi@duck-XXXX.local`
- Change the default password (robot): `passwd`
- Show the robot's IP address (robot): `ip -4 a show wlan0`
- Join another Wi-Fi network by hand (robot): `sudo nmtui`
- Shut down before unplugging the battery (robot): `sudo poweroff`

**Links**

- [Board interface notes: 40-pin header signals (Chinese)](../docs/hardware/INTERFACE-CN.md)
- [Beginner tutorial: first boot and login (Chinese)](../site/content/tutorial.md)

**Checked:** The repo documents this board as the one in daily use; nothing was run on a robot in this session.

**For Buck:** Buck's mind, voice and hearing all run here, so its heat and its Wi-Fi address are the two things you check before a recording.

### HAT board, in the head

`hat-board` · hardware · exists

The HAT is DuckBuddy's own board that stacks on the Orange Pi. It supplies 5 V, handles sound in and out, connects the distance sensor and puts the Orange Pi on the servo bus.

- Size 65 x 30 mm, four layers, with the Raspberry Pi Zero mounting hole pattern (58 x 23 mm).
- Power: battery voltage arrives on J2 with reverse-polarity protection and soft start, a 3 A fuse, then an LMR51450 buck converter makes 5 V for the Orange Pi.
- Sound: a TLV320AIC3104 audio codec and a TPA2005D1 amplifier. Two electret microphones solder to J7 (left) and J8 (right); the speaker solders to J6, mono.
- Other sockets: a 2-pin fan socket at the top left, J5 for the 8x8 distance sensor (3V3, GND, SCL, SDA), and the white 3-pin J2 that goes to the PDB board.
- Under-voltage lockout: the 3S board starts at about 8.5 V, the 2S board at about 6.3 V. For a 2S robot, resistor R11 must be changed from 130 kOhm to 91 kOhm (only R11).
- The two board variants look the same; the 2S one is marked on the back. Do not fit a 2S board in a 3S robot, or the lockout no longer protects the battery.
- The 5V PWR light is on whenever the HAT has 5 V. It is powered by the battery, so it can stay lit after the system has shut down.
- The schematics and PCB files are not in the repository. Assembled boards come from the maintainer, or you can design a compatible board from the interface notes.

**How to use it**

- Find each socket on the photo before plugging anything in (computer): `site/content/assembly.md`
- Check the pin functions if you design or debug a board (computer): `docs/hardware/INTERFACE-CN.md`
- After connecting the battery, confirm the 5V PWR light comes on (robot)

**Links**

- [Assembly guide: HAT sockets and photos (Chinese)](../site/content/assembly.md)
- [Board interface notes (Chinese)](../docs/hardware/INTERFACE-CN.md)
- [Audio device-tree and codec setup files](../deploy/audio)

**Checked:** The README says the HAT (revision R3E) was fabricated and assembled in 2026-09 and is in daily use; nothing was run on a robot in this session.

**For Buck:** Buck's quacks leave through this board's amplifier and what viewers say reaches him through its two microphones.

### PDB/IMU board, in the body

`pdb-imu-board` · hardware · exists

The PDB is the power distribution board in the torso. It splits the battery three ways (left leg, right leg, head) and carries the motion sensor (IMU) that tells the robot which way is up.

- Size 55 x 28 mm, two layers. J1 is the battery, J4 the left leg, J6 the right leg, J5 goes to the HAT in the head, and J2 is the programming header for the IMU.
- Protection: a TVS diode, a 4 A fuse on each of the three branches, and a 1 A fuse for the board's own 3.3 V. The servos receive raw battery voltage.
- The IMU is an STM32G031 chip reading an LSM6DSV16X sensor. It pretends to be a Feetech device on the servo bus with ID 200, so the control loop reads it in the same pass as the 15 servos.
- Mounting: four holes. The two large ones take silicone damping rings and 2.6 x 8 x 6 self-tapping screws; the two small ones take M1.8 x 8 screws with a printed washer behind. Stop tightening when snug so the silicone can still damp.
- Connect the servo cables before mounting the board; the sockets are hard to reach afterwards.
- Orientation matters: mount it as in the photos, not reversed or turned 90 degrees, or the attitude estimate is wrong.
- For the 2S version the J4/J6 servo sockets must be soldered reversed, because the HD-1910's cable has the opposite pin order. Clean flux off with isopropyl alcohol afterwards: residue conducts and causes bus errors.

**How to use it**

- Follow the mounting steps and photos (computer): `site/content/assembly.md`
- Flash the IMU firmware if the board has never been flashed (computer): `probe-rs run --chip STM32G031F8Px target/thumbv6m-none-eabi/release/imu-feetech`
- Check that the IMU answers, in the workbench's whole-robot test tab (browser): `http://localhost:8780`

**Links**

- [Assembly guide: mounting the PDB (Chinese)](../site/content/assembly.md)
- [Board interface notes (Chinese)](../docs/hardware/INTERFACE-CN.md)
- [IMU firmware notes (Chinese)](../firmware/imu-feetech/README.md)

**Checked:** The README says the PDB/IMU (revision R2f) was fabricated and assembled in 2026-09; nothing was run on a robot in this session.

**For Buck:** Without a working IMU Buck cannot stand, and a duck who cannot stand cannot nod, which is rung 2 of his ladder.

### The 15 servos and joints

`servos-joints` · hardware · exists

The robot has 15 Feetech bus servos: five in each leg and five for the neck, head and beak. They share one wire with the IMU and are driven only by robotd.

- 3S version: Feetech HL-2915-C001, 34 x 20 x 23 mm, 27.8 g, 1.39 N.m at 12 V, reference price about 150 yuan each. It has the same shape and holes as the original Dynamixel XL330, so the printed parts fit with M2 x 6 self-tapping screws.
- 2S version: Feetech HD-1910. It ships in mode 4 and must go through the workbench's new-servo wizard first (ID, 500k baud, mode 0, unload condition); a servo with only its ID changed will misbehave.
- Joint order used by the software: left hip yaw, hip roll, hip pitch, knee, ankle; neck, head pitch, head yaw, head roll, mouth; then the right leg in the same order.
- Bus: single-wire half-duplex TTL, Feetech protocol, 500 kbps. Factory servos are all ID 1 at 1 Mbps, so IDs and baud rate are set with a Feetech USB debug board before assembly.
- Heat is the main limit. The repo's measurements: a servo holding any load warms about 13 C a minute and cools about 4 C a minute when limp. robotd stops walking at 70 C and the robot rests until it cools.
- HD-1910 only: a joint pushed past its 0/4095 point reads below 0 or above 4095 (a multi-turn count). Only unplugging the battery clears it, and it must be cleared before powering the joints.
- Feetech HLS servos stay still while their target current and speed registers are 0. robotd writes them at start-up; your own test scripts must set them too.

**How to use it**

- Configure new servos one at a time with the wizard in the workbench's servo tab (computer): `python tools/bringup/app.py --host orangepi@duck-XXXX.local --com COM11`
- Copy tools/robot-tests/ping_all.py to the robot, then ping all 15 servos and the IMU and read voltage and temperature (robotd must be stopped) (robot): `python3 ping_all.py`
- See which servo ID sits on which joint (computer): `deploy/robots/opi-hl2915-rev-a.toml`
- If servos move wildly, get hot or smell burnt: press the red 'release all' button in the workbench header, then unplug the battery (browser)

**Links**

- [Parts list: servos (Chinese)](../site/content/bom.md)
- [Example robot configuration with joint IDs, signs and offsets](../deploy/robots/opi-hl2915-rev-a.toml)
- [Chain setup script for new servo IDs (Chinese comments)](../tools/servo/setup_ids.py)
- [Workbench notes: servo tab and safety rules (Chinese)](../tools/bringup/README.md)

**Checked:** The HL-2915 driver and policies are described as in daily use; the HD-1910 path is marked in progress; nothing was run on a robot in this session.

**For Buck:** The beak servo moves with every quack and the head servos do his nods and tilts, and their heat is why Buck sometimes has to stop and rest mid-episode.

### Camera, distance sensor, microphones and speaker

`sensors-audio` · hardware · exists

The head carries an IMX219 camera, an 8x8 time-of-flight distance sensor, two microphones and a small speaker. Together they are how the robot sees, measures, hears and quacks.

- Camera: IMX219 module on the Orange Pi's MIPI ribbon, mounted in the face. Used for faces, moving things, Wi-Fi QR codes and the photo behind 'what is this?'.
- Distance sensor: VL53L5CX 8x8 module on the HAT's J5 (the original VL53L8CX also works). It reports how far things are in a grid of 64 zones.
- Microphones: two electret capsules, one on each side of the head shell, soldered to J7 (left) and J8 (right). Having two is what lets the robot tell which side a voice came from. Twisted-pair wire reduces noise.
- Speaker: about 8 g, fits a space of roughly 35 x 25 x 7 mm in the head, soldered to J6, mono.
- Workbench pass marks: microphones both non-silent with no clipping; speaker tone at least 15 dB above quiet and audible to you; distance sensor at 10 Hz or more with at least 32 of 64 zones valid; camera at 10 fps or more with a normal picture.
- The camera test never calls v4l2-ctl --list-ctrls because that command hangs the board. If visiond is running it holds the camera and the test reports it as busy.

**How to use it**

- Run the six checks in the workbench's whole-robot test tab (browser): `http://localhost:8780`
- Free the camera for a test (robot): `systemctl --user stop visiond-dev`
- Load the camera driver if it is missing (robot): `sudo modprobe -a vin_io imx219 vin_v4l2`

**Links**

- [Parts list: sensors and sound (Chinese)](../site/content/bom.md)
- [Workbench notes: test pass criteria (Chinese)](../tools/bringup/README.md)
- [Assembly guide: HAT sockets (Chinese)](../site/content/assembly.md)

**Checked:** The tutorial gives pass criteria for all four; nothing was run on a robot in this session.

**For Buck:** These are Buck's senses: the microphones for 'answers to his name', the camera for 'looks at a thing and reacts', the speaker for every quack.

### Battery, charging and shutting down

`battery-charging` · hardware · exists

The robot runs on a lithium pack that plugs into the PDB board: 3 cells for the HL-2915 version, 2 cells for the HD-1910 version. It is charged off the robot with a balance charger, and the robot should be shut down before the pack is pulled.

- 3S version: 3S LiPo of 1300 to 1500 mAh, 35C or more. The project uses a Lion Power 1500 mAh pack (72 x 35 x 25.5 mm, 123 g). The tray takes packs up to 40 mm wide. One 1500 mAh pack lasts about half an hour, so two are recommended.
- Full-charge voltages: 2S LiPo 8.40 V; 3S LiPo 12.60 V; 3S LiHV 13.05 V, and that last figure only for packs explicitly rated 4.35 V per cell.
- Never use a 2S LiHV pack (8.7 V full, above the HD-1910's 8.4 V rating) and never plug a 3S pack into a 2S robot: it destroys the servos and software cannot stop it. Use different plugs for 2S and 3S.
- robotd identifies the pack at start-up (cell count, LiPo or LiHV) and refuses to power the servos if it does not match the configuration, saying why.
- Shut down first: steady the robot, hold Select (or Back) on the gamepad for about 2 seconds or run sudo poweroff, wait until it stops responding plus about 10 seconds, then unplug.
- Charging: take the pack out and let it cool, connect both the main plug and the balance plug, select the mode from the pack's label, charge on a heatproof surface and stay nearby. Stop using a swollen, damaged or hot pack.
- On the 2S version, do not ask it to stand up below about 30% charge: the voltage sag can reset the whole robot.
- The phone page shows the battery percentage at the top.

**How to use it**

- Check the battery level on the phone page (phone): `http://<robot-ip>:8088/`
- Shut the robot down before removing the pack (robot): `sudo poweroff`
- Read the battery from a script (works without a robot in demo mode) (computer): `python tools/duckweb/examples/battery_check.py --demo`
- Pick the charger mode from the table in the getting-started guide (computer): `docs/robot/GETTING-STARTED-CN.md`

**Links**

- [Getting-started guide: charging and shutdown (Chinese)](../docs/robot/GETTING-STARTED-CN.md)
- [Parts list: battery and charger (Chinese)](../site/content/bom.md)
- [Charger manual with the battery voltage table (the one the guide cites)](https://www.skyrc.com/download/100189_T400Q_Manual.pdf)

**Checked:** The README lists 3S LiPo 1500 mAh and 3S LiHV 2800 mAh as in daily use; nothing was run on a robot in this session.

**For Buck:** Half an hour per pack is the real length of a recording session.

### 3D-printed parts

`printed-parts` · hardware · exists

The shell and structure are 3D printed from ready-made Bambu Studio projects, one per servo model. The parts come from Microduck with a reworked face and head shell.

- Download DuckBuddy_2915.3mf for the HL-2915 (3S) version or DuckBuddy_1910.3mf for the HD-1910 (2S) version.
- Material: PETG, with TPU for the soft parts (soles, soft beak). Settings are saved in the project: 0.2 mm layers, 2 walls, 30% infill, supports on. Printed on a Bambu Lab P1S with a 0.4 mm nozzle.
- Changes from Microduck: the face plate now mounts the 8x8 distance sensor and the IMX219 camera; the top head shell has cooling vents and two microphone holes.
- The older DuckBuddy.3mf project has six plates. Plate 6 is a 120 x 20 x 3 mm arm used only for measuring servo behaviour (BAM); you do not need it to build the robot.
- Other slicers (OrcaSlicer, PrusaSlicer) open the 3MF files too.
- Also needed: eleven 16 x 22 x 4 mm bearings (6706ZZ), three 10 x 15 x 3 mm bearings, M2 self-tapping screws, and printed washers and standoffs for the boards.
- Licence: the parts derive from Microduck (Apache-2.0) and the changes are released under Apache-2.0 too.

**How to use it**

- Open the project for your servo model in Bambu Studio and print (computer): `hardware/print/DuckBuddy_2915.3mf`
- Check the settings and the list of changed parts (computer): `hardware/print/README.md`

**Links**

- [Print notes (Chinese, with an English summary)](../hardware/print/README.md)
- [Print project for the HL-2915 version](../hardware/print/DuckBuddy_2915.3mf)
- [Print project for the HD-1910 version](../hardware/print/DuckBuddy_1910.3mf)
- [Parts list: mechanical parts (Chinese)](../site/content/bom.md)

**Checked:** The README marks the print project as done; nothing was printed or run in this session.

**For Buck:** This is Buck's look on camera; any costume or sign has to respect the cooling vents and microphone holes in his head shell.

### The cable between the PDB and the HAT

`pdb-hat-cable` · hardware · exists

One three-wire cable joins PDB socket J5 in the body to HAT socket J2 in the head. It carries ground, battery voltage and servo data, you have to buy it yourself, and the new kit needs a reversed cable.

- New XH kit (both sockets are XH three-pin): buy a reversed XH2.54 3P double-ended cable. With both plugs held the same way up, wire 1 goes to 3, 2 to 2, and 3 to 1.
- Earlier PH2.0 kit: buy a straight PH2.0 3P double-ended cable (1 to 1, 2 to 2, 3 to 3). Some early XH kits also used a straight cable.
- What must end up true on the boards: GND to GND, VBAT to VBAT, DATA to DATA. PDB J5 is 1 GND, 2 VBAT, 3 DATA; on the new HAT J2 the order is 1 DATA, 2 VBAT, 3 GND.
- Check with a multimeter before connecting the battery: unplug the battery, take the cable off both boards, and test each wire for continuity. The word 'reversed' on a shop page and the wire colours are only a first guess.
- The PDB has another socket named J2, which is for flashing the IMU. Do not confuse it with the HAT's J2.
- The HL-2915 version also uses three straight PH1.25-to-AMP2.0 3P adapter cables, which come with the boards.
- A wrong cable shows up in the workbench as every servo ID answering 'ff ff 00'.

**How to use it**

- Identify which kit you have from the sockets, then pick the cable (computer): `site/content/assembly.md`
- Buzz out all three wires with a multimeter before the first power-on (robot)
- If every servo answers ff ff 00 in the bus test, recheck this cable first (browser): `http://localhost:8780`

**Links**

- [Assembly guide: wiring diagram for the two boards (Chinese)](../site/content/assembly.md)
- [Board interface notes (Chinese)](../docs/hardware/INTERFACE-CN.md)
- [JST XH connector specification](https://www.jst.com/products/crimp-style-connectors-wire-to-board-type/xh-connector/)
- [JST PH connector specification](https://www.jst.com/products/crimp-style-connectors-wire-to-board-type/ph-connector/)

**Checked:** The most recent commit in the repo illustrates the reversed cable for the new XH kit; nothing was wired or run in this session.

**For Buck:** It is the cheapest part in the build and the one most likely to stop Buck from ever saying hello.

## Robot: software

### How the software fits together

`software-architecture` · concept · exists

Each job is its own small program on the Orange Pi. The senses report events to the life layer, the life layer decides what to do, and one control loop moves the body.

- Senses: voiced (hearing), visiond (camera) and tofd (distance) send events to lifed.
- lifed, the life layer, decides where to look, what to do and what to say, and asks robotd to do it.
- robotd is the only process that drives the servos. The gamepad service padd outranks lifed.
- Online, lifed asks a brain (a language model) for the reply; offline, its own small brain answers from fixed lines.
- The services talk JSON-RPC over local Unix sockets, one JSON object per line.
- The persona file is read by voiced, lifed, duckweb and the brain, so the same code can be a different duck.
- Languages: robotd, tofd and padd are Rust; lifed, voiced, visiond, duckweb and duckbrain are Python.

**How to use it**

- Read the architecture section and diagram (computer): `README-EN.md`
- See which services are running on the robot (robot): `duck-services status`
- Read a service's log (swap robotd for lifed, voiced or padd) (robot): `tail -n 30 ~/robot/recs/robotd-service.log`

**Links**

- [English README: architecture and software stack](../README-EN.md)
- [Architecture design document (from Microduck)](../docs/design/architecture.md)
- [Software architecture picture](../docs/media/arch-software-en.png)

**Checked:** Described in the README as the running system; nothing was run on a robot in this session.

**For Buck:** It tells you where each part of Buck lives: his character in the persona, his decisions in lifed, his voice and body in robotd.

### robotd, the control loop

`robotd` · service · exists

robotd is the Rust program that moves the robot. Fifty times a second it runs learned movement policies, drives the 15 servos and enforces every safety rule.

- It runs ONNX policies for walking, standing up, sitting and standing, and a forward roll, and reads the servos and the IMU in one bus pass per tick.
- Safety lives here and nowhere else: fall detection, the heat guard (walking stops at 70 C), battery identification and low-battery protection, and a deadman that stops the robot 0.5 s after the last movement command.
- It never powers the joints by itself at start. Start on the gamepad, or an explicit command, does that.
- It also owns the voice: the bank of quack sounds, duck-speak sentences (robot.speak), and the beak movement that follows any sound.
- On the dev image it runs as the user service robotd-dev, reads ~/robot/active.toml and listens on /tmp/robotd.sock. It is not restarted after a crash on purpose: a restart cuts torque and would drop a standing robot.
- While robotd runs it owns the servo bus, so the workbench's servo and bus tests refuse to run until it is stopped. Stopping robotd does not release the joints.
- The configuration holds the joint IDs, signs and zero offsets from calibration, the battery cell count and the policy files.

**How to use it**

- Restart it after a configuration change (robot): `systemctl --user restart robotd-dev`
- Read its log (robot): `tail -n 30 ~/robot/recs/robotd-service.log`
- Start or stop it from the workbench overview tab (browser): `http://localhost:8780`
- Switch which configuration it runs (robot): `ln -sfn other.toml ~/robot/active.toml && systemctl --user restart robotd-dev`

**Links**

- [robotd source](../robotd)
- [Control loop design document (from Microduck)](../docs/design/robotd-design.md)
- [Dev service notes for the Orange Pi](../deploy/opi-dev/README.md)
- [Example robot configuration](../deploy/robots/opi-hl2915-rev-a.toml)

**Checked:** The README describes it as the running control loop on the HL-2915 robot; nothing was run on a robot in this session.

**For Buck:** Whatever an assistant or the audience asks of Buck, robotd has the last word on whether his body does it.

### lifed, the life layer

`lifed` · service · exists

lifed is the duck's inner life: energy, drives, moods, attention and conversation. It decides what the duck does by itself and only ever asks robotd to carry it out.

- Order of who decides: robotd's safety reflexes, then body needs (heat, battery, falls), then what the user explicitly asks, then what the duck does on its own.
- Energy is a heat budget: the seconds of standing or walking left before the 70 C guard, with a fully cool duck at about 150 s. Below 0.2 energy while standing still it asks to rest. Battery under 15% counts as tired.
- The head pays for every move: head activity fades from 60 C and stops at 68 C, so a hot head moves less.
- It tracks social need, curiosity, arousal and valence, which become a mood that colours replies and head movement. The persona's lively and talkative values (0 to 1) set how much it moves and how soon it calls out.
- Conversation: what voiced heard goes to the online brain. If no answer arrives within 3.5 s the offline small brain answers from fixed lines, and the network is not tried again for 60 s.
- With a gamepad in use the gamepad leads: lifed moves nothing and voice commands wait.
- It keeps the dialogue shown on the phone page: your words as heard, the duck-speak, and its meaning.
- It listens on /tmp/lifed.sock. lifectl is its command-line client: state, watch, pretend senses (touch, call, person, sound), say and cmd.

**How to use it**

- See the inner state once (robot): `python3 ~/lifed/lifectl.py state`
- Watch energy, temperatures and mood live (computer): `ssh orangepi@<robot-ip> python3 ~/lifed/lifectl.py watch`
- Send it words as if they had been heard (robot): `python3 ~/lifed/lifectl.py say 晚安`
- Give a direct command (robot): `python3 ~/lifed/lifectl.py cmd rest`
- Restart it after changing the persona (robot): `systemctl --user restart lifed-dev voiced-dev duckweb-dev`

**Links**

- [Life layer decisions (pure logic, testable on a PC)](../tools/lifed/core.py)
- [Life layer service](../tools/lifed/lifed.py)
- [lifectl, its command-line client](../tools/lifed/lifectl.py)
- [Offline small brain](../tools/lifed/smallbrain.py)
- [Attention: where the duck looks](../tools/lifed/attention.py)

**Checked:** The README dates the life layer to 2026-10-14 and lists vision-guided attention as still being tested on the robot; nothing was run on a robot in this session.

**For Buck:** Buck's rule that rest never has to be earned is already enforced here, and his persona's two dials land in this layer.

### Missions: a spoken string of moves

`missions` · concept · exists

The mission layer inside lifed turns a spoken route such as 'two steps forward, turn around, sit down' into steps and does them one at a time, checking each before the next.

- The route is parsed offline with no network. Anything it cannot read for certain becomes a question back, not a guess.
- Each step counts only once verified against the odometry: the robot must have settled, then be within 0.15 m of a walk target or 8 degrees of a turn target. A short step is tried once more; anything else stops the mission.
- A single step is limited to 1.5 m.
- On the real robot the walk moves at roughly half the commanded speed, and commands under about 0.1 m/s read as standing still.
- There is a dry-run mode that uses a simulated robot. The phone page switches missions between dry and real.
- The README lists 'walking a spoken route on the robot' as in progress, and AprilTag localisation for the mission layer as planned.

**How to use it**

- Say a route to the robot in Chinese with its name first, for example 「豆豆，往前走一米，左转，最后坐下」 (Doudou, walk forward one metre, turn left, then sit down) (robot)
- Switch missions to dry run or real on the phone page (phone): `http://<robot-ip>:8088/`
- Run the mission tests on a computer (computer): `python tools/lifed/test_mission.py`

**Links**

- [Mission layer source](../tools/lifed/mission.py)
- [Mission tests](../tools/lifed/test_mission.py)

**Checked:** The demo video in the README shows a spoken string of moves recorded 2026-10-17; walking a spoken route is listed as still being tested; nothing was run on a robot in this session.

**For Buck:** This is rung 6 of Buck's skill ladder, 'walks a short spoken route', and the repo itself says it is not finished.

### voiced, the hearing service

`voiced` · service · exists

voiced listens all the time with no wake word. It cuts speech out of the microphone stream, transcribes it offline and sends the text to lifed, along with the direction it came from.

- Pipeline: noise reduction, voice activity detection (silero VAD), then the SenseVoice-Small speech recogniser running on the Orange Pi's CPU through sherpa-onnx. No network is needed.
- The duck's name in a sentence counts as a call: it turns and answers, and a conversation opens in which later sentences do not need the name.
- It also matches the persona's name_aliases, the wrong spellings the recogniser produces for the name.
- Two microphones give the direction of a voice, so the duck can turn towards whoever spoke.
- Transcripts that look like noise are dropped before lifed sees them; see the entry on recognition limits.
- It runs as the user service voiced-dev and logs to ~/robot/recs/voiced-service.log. Every ten minutes it logs how many utterances were quiet, noise or heard.
- The README lists a wake word, noisy rooms and two-microphone beamforming as planned.

**How to use it**

- See what it heard when you said the name (robot): `tail -n 30 ~/robot/recs/voiced-service.log`
- Transcribe one 16 kHz recording and exit (robot): `~/voiced/.venv/bin/python hearing.py --wav test.wav`
- Restart it after changing the persona (robot): `systemctl --user restart voiced-dev`

**Links**

- [Hearing service source](../tools/voiced/hearing.py)
- [Sound direction from two microphones](../tools/voiced/doa.py)

**Checked:** The README dates offline recognition to 2026-10-15 and sound direction to 2026-10-18; nothing was run on a robot in this session.

**For Buck:** Rung 3 of Buck's ladder, 'answers to his name', depends entirely on this service recognising his call-name.

### visiond, the camera service

`visiond` · service · exists

visiond runs the camera. It reads Wi-Fi QR codes to join a network, notices faces and movement so the duck can look at them, and takes the photo for 'what is this?'.

- Wi-Fi by QR code: when lifed hears the connect command, visiond scans for a Wi-Fi share code and joins that network through NetworkManager. The password is never logged or sent anywhere.
- A network joined this way is saved at a lower priority than the home network, so at home the duck goes back home.
- Faces are found with the YuNet detector (OpenCV, MIT licence) and movement with a simple motion detector. Both are reported to lifed as angles so the head can turn.
- 'What is this?' needs the online brain: the photo is sent to a multimodal model, which answers.
- It listens on /tmp/visiond.sock and runs as the user service visiond-dev. While it runs it holds the camera.
- The README lists noticing faces and motion as being tested on the robot, and object detection on the neural processor as planned.

**How to use it**

- Join Wi-Fi: say 「豆豆，扫码」 (Doudou, scan the code) and hold the phone's Wi-Fi share QR code 20 to 30 cm from the camera (robot)
- Run one QR scan from the command line without joining (robot): `python3 visiond.py --scan 30 --no-join`
- Take a photo of what the camera sees from the phone page (phone): `http://<robot-ip>:8088/`
- Stop it to free the camera for a workbench test (robot): `systemctl --user stop visiond-dev`

**Links**

- [Camera service source](../tools/visiond/visiond.py)
- [Face detector model notes](../tools/visiond/models/README.md)

**Checked:** The README dates Wi-Fi by QR code to 2026-10-17 and marks face and motion attention as being tested; nothing was run on a robot in this session.

**For Buck:** This is rung 5, 'looks at a thing and reacts', which is the core of a product video where Buck inspects an item.

### tofd, the distance sensor service

`tofd` · service · exists

tofd owns the 8x8 distance sensor in the face and publishes its frames. It reports how far away things are and when someone comes close.

- It is its own program so that a sensor fault cannot take down motor control. Starting the sensor uploads about 90 KB of firmware over I2C, which takes seconds.
- Frames are a stream: nothing is stored, and a subscriber that stops reading is dropped.
- On the dev image it runs as tofd-dev on /dev/i2c-2 with its socket at /tmp/tofd.sock.
- Workbench pass mark: at least 10 Hz with at least 32 of the 64 zones valid. Zero frames usually means the plug is not seated.
- A robot with no sensor fitted still runs it; it just says so in one log line.
- robotd can turn the sensor into a 'theremin': the distance of a hand in front of the beak becomes a pitch.

**How to use it**

- Test the sensor in the workbench's whole-robot test tab (browser): `http://localhost:8780`
- Serve fake frames on a computer with no sensor (computer): `cargo run -p tof --bin tofd -- --fake`

**Links**

- [tofd source](../tof)
- [Its service unit on the dev image](../deploy/opi-dev/tofd-dev.service)

**Checked:** CONTRIBUTING says tofd builds and serves fake frames off the board; nothing was run on a robot in this session. The exact fake-mode command line was not run here; check its --help.

**For Buck:** It is what will stop Buck walking into the product he is supposed to be reviewing.

### padd and the gamepad

`padd-gamepad` · service · exists

padd reads an Xbox-style Bluetooth gamepad and turns sticks and buttons into commands for robotd. The gamepad outranks the life layer, so it is how a person drives the duck by hand.

- Daily buttons (tutorial): Start toggles walking control and may power the joints and stand the robot, so hold the robot first. Left stick walks (up to 0.2 m/s), right stick turns. Hold Select for 2 seconds to shut down.
- Do not use: holding D-pad up for 3 seconds switches to roll mode.
- More mappings from the source: Y head mode, B body-pose mode, A ground pick, LB and RB kicks, D-pad down sit or stand, the triggers open the mouth and quack.
- The sticks only send while held. A pad lying on the table sends nothing, and robotd stops the robot 0.5 s after the last movement command.
- Pairing: put the pad in Xbox mode with its light flashing fast, then click 'pair a new gamepad' in the workbench overview, or pair by hand with bluetoothctl using 'transport bredr'. After that, press Home to reconnect at each boot.
- Images r3 and newer try to pair during the first 90 seconds of the first boot. The tutorial says automatic pairing and reconnect after reboot still need checking on a real robot.
- Scripted walking trials need padd stopped.
- The r9 preview image adds a beak pick-up on the A button, HL-2915 only.

**How to use it**

- Pair a new gamepad from the workbench overview tab (browser): `http://localhost:8780`
- Pair by hand (robot): `bluetoothctl`
- Hold the robot, press Start, set it on flat non-slip ground, then push the left stick gently (robot)
- Stop padd before a scripted trial (robot): `systemctl --user stop padd-dev`

**Links**

- [padd source with the full button mapping](../padd/src/main.rs)
- [Beginner tutorial: pairing and buttons (Chinese)](../site/content/tutorial.md)
- [Pairing a gamepad (Microduck's guide)](../docs/robot/pair-a-gamepad.md)
- [Pairing service for the Orange Pi image](../deploy/opi-image/duck-gamepad-pair.py)

**Checked:** The README dates the Bluetooth gamepad to 2026-10-13; nothing was run on a robot in this session.

**For Buck:** The gamepad is how you walk Buck onto his mark for a shot, and Select held for 2 seconds is the clean way to end the day.

### duckweb, the phone page

`duckweb` · service · exists

duckweb is a web page the robot serves on port 8088 of the local network. It shows what the duck heard, what it said and what that meant, plus battery and state, and lets you type to it.

- Open http://<robot-ip>:8088/ on a phone or computer on the same Wi-Fi. Android phones mostly do not resolve .local names, so use the IP. If the browser switches to HTTPS, change it back to http://.
- It only asks lifed and visiond over their sockets and never talks to robotd.
- Endpoints in the repository's source: GET /api/state (life state, vision state, network); POST /api/say with {text} (up to 100 characters, treated as said with the duck's name); POST /api/scan (start a Wi-Fi QR scan); POST /api/volume with {value} from 20 to 100; POST /api/missions with {mode} dry or real; POST /api/photo and GET /api/photo.jpg.
- Each reply in the conversation carries a meaning line, the brain's plain translation of the duck-speak.
- The page shows the persona's name.
- On the r8 image the page also has a 'model and voice' panel for API keys. The code for that panel is not in tools/duckweb/duckweb.py in this checkout; the shared settings helper is deploy/opi-image/ai_settings.py.
- It uses only the Python standard library and runs as the user service duckweb-dev.

**How to use it**

- Open the page (phone): `http://<robot-ip>:8088/`
- Read the state as JSON (computer): `curl http://<robot-ip>:8088/api/state`
- Type a line to the duck from a script (computer): `curl -X POST http://<robot-ip>:8088/api/say -H "Content-Type: application/json" -d "{\"text\": \"你好\"}"`
- Restart it after changing the persona (robot): `systemctl --user restart duckweb-dev`

**Links**

- [Phone page source](../tools/duckweb/duckweb.py)
- [Example script that reads the battery from the page](../tools/duckweb/examples/battery_check.py)
- [Getting-started guide: opening the page (Chinese)](../docs/robot/GETTING-STARTED-CN.md)

**Checked:** The source dates the page to 2026-10-17; the curl lines above are written from the source and were not run; nothing was run on a robot in this session.

**For Buck:** This page already shows a translation beside every quack, which is the caption source for Buck's videos once a language model is configured.

### duckbrain, the online brain

`duckbrain` · service · exists

duckbrain is an optional server that turns what you said into the duck's 'expression': an emotion, a few words of duck-speak, a call, a head gesture, a small body move and a plain-language meaning.

- POST /express takes {text, context, session} and returns emotion, say, pinyin, pre, gesture, body, action, meaning and end.
- emotion is one of seven Chinese tags: 开心 happy, 好奇 curious, 撒娇 coy, 害羞 shy, 困 sleepy, 难过 sad, 惊讶 surprised.
- say is the duck-speak text. The prompt asks for at most eight characters and the server cuts it at twelve. It is converted to pinyin with tone numbers by pypinyin, and that pinyin is what the robot voices.
- pre is a call before speaking (greet, inquire, coo, chirp, peck, none). gesture is a head move (nod, shake, tilt, look_up, droop, nuzzle, none). body is bounce, lean_in, shrink or none. action is none, sit, stand, rest, sleep or wake, used only when explicitly asked.
- meaning is one natural sentence in the first person, the translation shown to the owner; the server cuts it at 60 characters (90 for a picture).
- Nothing checks say or meaning against a word list. say is whatever the model wrote and meaning is the model's own sentence. Keeping Buck inside Quackish, with a caption looked up in his word file and not written by the model, is work still to do here.
- end is true when the model hears a farewell, and lifed then closes the conversation.
- The persona's character, speaking style, examples and express_style go straight into the prompt.
- As written, it expects an OpenAI-compatible model server next to it and listens on 127.0.0.1:8210; the robot reaches it through an frp tunnel. Other endpoints: /chat, /talk (spoken voice, off by default), /judge and /health.

**How to use it**

- Check that it is up (computer): `curl http://127.0.0.1:8210/health`
- Point it at a model server (computer): `DUCKBRAIN_LLM=http://127.0.0.1:8203/v1/chat/completions`
- Read the prompt to see exactly how the persona is used (computer): `tools/duckbrain/server.py`

**Links**

- [Brain server source](../tools/duckbrain/server.py)
- [Typed judgments helper](../tools/duckbrain/judge.py)
- [Tunnel and brain deployment files](../deploy/duckbrain)

**Checked:** The source records answers in 0.6 to 1.0 s through the tunnel on 2026-10-16; the curl line was not run; nothing was run on a robot in this session.

**For Buck:** This is where Buck would learn Quackish: his word list goes into the persona, and the eight-character limit on say is the length limit on anything he says.

### Language model and voice settings (r8 image)

`model-voice-settings` · concept · exists

On the r8 system image you choose the language model and the speaking voice from the robot's phone page, and switch between a human voice and duck-speak. You supply your own API key.

- Open http://<robot-ip>:8088/ and expand the panel 「大模型与声音」 (model and voice).
- Model providers offered: Zhipu GLM (default GLM-4.6V-Flash), Alibaba Qwen, Volcano Ark, DeepSeek, OpenRouter, or any compatible endpoint.
- Voice providers offered: Microsoft Edge TTS (default voice Xiaoxiao), Zhipu GLM-TTS, SiliconFlow, or a compatible endpoint.
- Switch the voice on the page, or say 「豆豆，切换到人声」 (Doudou, switch to human voice) or 「豆豆，切换到鸭语」 (Doudou, switch to duck-speak). The human voice streams as it is generated and moves the beak.
- Keys are saved on the robot per provider and endpoint, and restored when you switch back. The public image ships with no key.
- Being on Wi-Fi and being authenticated with the model are separate. An HTTP 401 means the provider or key is wrong; a 429 means the provider's rate or usage limit.
- The provider presets live in deploy/opi-image/ai_settings.py. The page code for the panel is part of the image, not of tools/duckweb in this checkout.
- The image notes say r8 passed file-system, default-configuration and key-switching checks, while whole-card boot and movement on both models were still to be verified on a robot.

**How to use it**

- Open the settings panel and save your API key (phone): `http://<robot-ip>:8088/`
- Ask the duck one question to confirm the model answers (robot)
- Switch to duck-speak by voice: 「豆豆，切换到鸭语」 (robot)
- Read the provider presets (computer): `deploy/opi-image/ai_settings.py`

**Links**

- [r8 image notes (Chinese)](../deploy/opi-image/README-CN.md)
- [Provider presets and saved-key handling](../deploy/opi-image/ai_settings.py)
- [Beginner tutorial: model and voice section (Chinese)](../site/content/tutorial.md)

**Checked:** The image notes say key switching was regression-checked and on-robot verification was still pending; nothing was run on a robot in this session.

**For Buck:** Buck has to be set to duck-speak, not the human voice, and his mind is whichever model you configure here.

### How the services talk: JSON-RPC over sockets

`ipc-sockets` · concept · exists

Every service exposes a local Unix socket and speaks JSON-RPC 2.0, one JSON object per line. Any program on the robot can ask robotd or lifed for something the same way the built-in services do.

- The wire contract is the Rust crate duck-ipc-proto, which lists every method name with its documentation.
- On the dev image the sockets are /tmp/robotd.sock, /tmp/lifed.sock, /tmp/visiond.sock, /tmp/tofd.sock and the gamepad tap at /tmp/padd/tap.sock. The crate's defaults for a release install are under /run, for example /run/robotd.sock.
- Useful robotd methods: robot.health, robot.subscribe (a stream of robot.state frames), robot.head, robot.look, robot.sound, robot.speak, robot.rest, robot.move, robot.relax.
- robot.speak takes {pinyin, mood} and answers {accepted, reason, duration_s}. An empty pinyin hushes whatever is being said.
- robot.sound takes {tag}. The duck-mcp server offers the tags chirp, greet, inquire, coo, alarm and peck.
- lifed methods: life.state and life.event. An event has a type such as say, command, touch, call, person, sound, volume or missions_mode.
- A request has an id and gets an answer; a notification has no id and gets none. Head poses are streamed as notifications at 25 Hz.
- There is no authentication on the dev sockets: anything running as the robot's user can send commands.

**How to use it**

- Make the duck say a duck-speak line directly (robot): `printf '%s\n' '{"jsonrpc":"2.0","id":1,"method":"robot.speak","params":{"pinyin":"hao3 ya5 !","mood":"happy"}}' | nc -U /tmp/robotd.sock`
- Ask lifed for its state (robot): `python3 ~/lifed/lifectl.py state`
- Look up a method's exact meaning (computer): `duck-ipc-proto/src/lib.rs`

**Links**

- [The wire contract with every method documented](../duck-ipc-proto/src/lib.rs)
- [A small Python client used by the robot tests](../tools/robot-tests/rpc.py)
- [Dev service units showing the socket paths](../deploy/opi-dev)

**Checked:** The method names and socket paths are read from the source; the nc line was not run and assumes nc with -U is installed; nothing was run on a robot in this session.

**For Buck:** robot.speak is the one call that turns a line of Quackish text into Buck's voice, and its text is what gets captioned.

### duck-services and duck-model commands

`duck-services` · tool · exists

Two helper commands on the system image. duck-services turns the whole set of robot services on or off; duck-model tells the software which servo model the robot has.

- A fresh card starts with the services off. They are turned on only after calibration, and then start at every boot.
- duck-services on enables servo control, gamepad, life layer, voice, vision, distance sensor and phone page. duck-services off returns to the calibration state; lay the robot down first.
- duck-services status shows whether the seven services are running and whether the walking policy is configured.
- The workbench's overview tab has an 'enable whole-robot services' button that does the same and adds the walking policy for the current model.
- duck-model with no argument prints the current model. duck-model hd1910 backs up the configuration, then switches current units, battery (2S, 8.4 V maximum), walking policy and joint directions to the HD-1910.
- These commands are part of the image. Their source is not in this checkout; the workbench agent only looks for duck-services on the robot.
- Individual services are ordinary systemd user units with a -dev suffix: robotd-dev, lifed-dev, voiced-dev, visiond-dev, tofd-dev, padd-dev, duckweb-dev.

**How to use it**

- Check what is running (robot): `duck-services status`
- Turn everything on after calibration (hold the robot) (robot): `duck-services on`
- Go back to the calibration state (lay the robot down first) (robot): `duck-services off`
- Show or switch the servo model (robot): `duck-model`
- Restart three services after a persona change (robot): `systemctl --user restart lifed-dev voiced-dev duckweb-dev`

**Links**

- [Beginner tutorial: enabling services and the command appendix (Chinese)](../site/content/tutorial.md)
- [Service unit files for the dev image](../deploy/opi-dev)
- [Workbench agent, which calls duck-services](../tools/bringup/agent.py)

**Checked:** Documented in the tutorial for the released images; nothing was run on a robot in this session.

**For Buck:** duck-services on is the moment a calibrated robot becomes a duck that listens and answers.

## Build and bring-up tools

### System image r8: flashing, first boot, Wi-Fi and login

`image-first-boot` · tool · exists

The robot's software comes as one ready-made system image that you write to a TF card. On first boot the robot names itself, joins Wi-Fi from a QR code and can then be reached over ssh.

- Download the r8 .7z and its .img.sha256 from GitHub Releases, unpack with 7-Zip, and compare the SHA-256 before flashing. The image is about 9.5 GB and is based on Debian 13.
- Flash with balenaEtcher to a card of 16 GB or more. It takes 10 to 15 minutes. When Windows offers to format the card afterwards, click Cancel.
- One card belongs to one duck: it stores that robot's calibration and name.
- First boot takes 2 to 3 minutes and may restart once. It grows the partition, names the robot duck-XXXX from the chip serial, and generates its calls.
- Wi-Fi on r4 or newer: say 「豆豆，扫码」 (Doudou, scan the code) and hold the phone's Wi-Fi share QR code 20 to 30 cm from the camera. It reads out its IP address digit by digit. Use a 2.4 GHz network.
- Fallback: a mini HDMI screen and USB keyboard (or a USB serial adapter at 115200 baud), log in as orangepi / orangepi and run sudo nmtui.
- Set up key-based ssh from your computer once per computer and robot; the workbench needs it because it cannot ask for a password.
- Everything the robot needs is already in the image. The services stay off until calibration is done.

**How to use it**

- Check the download is intact (computer): `Get-FileHash .\DuckBuddy-opizero3w-trixie-*.img -Algorithm SHA256`
- Find the robot on the network (computer): `ping duck-XXXX.local`
- Create an ssh key if you have none (computer): `ssh-keygen -t ed25519`
- Install your key on the robot (asks for the password once) (computer): `Get-Content "$env:USERPROFILE\.ssh\id_ed25519.pub" | ssh orangepi@duck-XXXX.local 'umask 077; mkdir -p ~/.ssh; cat >> ~/.ssh/authorized_keys; chmod 700 ~/.ssh; chmod 600 ~/.ssh/authorized_keys'`
- Confirm login works without a password (computer): `ssh -o BatchMode=yes orangepi@duck-XXXX.local hostname`
- After reflashing, clear the old host key if ssh complains (computer): `ssh-keygen -R <robot-ip>`

**Links**

- [Beginner tutorial: steps 1 to 3 (Chinese)](../site/content/tutorial.md)
- [r8 image notes (Chinese)](../deploy/opi-image/README-CN.md)
- [r8 image download](https://github.com/Animan-AI/DuckBuddy/releases/tag/opi-image-r8)
- [balenaEtcher](https://etcher.balena.io)

**Checked:** The image notes say r8 passed file-system and configuration checks while whole-card boot was still to be verified on a robot; nothing was flashed or run in this session.

**For Buck:** This is the step where a box of parts first gets a name and a voice, before any of Buck's character is loaded.

### The bring-up workbench

`bringup-workbench` · tool · exists

The workbench is a web tool that runs on your computer and directs the robot over ssh. It tests every part of a newly built robot, sets up servos, calibrates joints and flashes the IMU.

- Tabs: overview (connection, start and stop robotd, pair a gamepad, enable services), whole-robot test, servos, zero calibration, IMU firmware. Each tab has a fold-out illustrated guide in Chinese.
- Whole-robot test, all six must pass: servo bus (all 15 answer, error rate 0.5% or less, no multi-turn readings), IMU (90 to 150 Hz, gyro noise under 1 dps at rest), microphones, speaker (1 kHz tone at least 15 dB above quiet and audible), distance sensor (10 Hz or more, 32 of 64 zones), camera (10 fps or more).
- Servo tab: a wizard that configures new servos one by one over a Feetech USB debug board, a joint-mapping card, single-servo operations, and 'set current position as centre'.
- The red 'release all' button in the header works at any time and makes every joint go limp, so support the robot first.
- Safety built in: servo and bus operations are refused while robotd runs; anything that moves or powers a servo asks you to confirm the robot is supported; a wiggle test cuts torque above 1.5 A or 15 degrees off.
- Nothing is installed on the robot: the helper script is sent over ssh each time. The robot needs python3 and python3-serial; your computer needs pyserial, and mujoco, numpy and Pillow for the calibration tab.
- After writing a joint mapping, close and reopen the workbench before calibrating, or the calibration tab writes old values back.
- Export the test report as JSON when everything passes, to compare against during later repairs.

**How to use it**

- Install what it needs on your computer (computer): `pip install pyserial mujoco numpy Pillow`
- Start it (computer): `python tools/bringup/app.py --host orangepi@duck-XXXX.local`
- Start it with a Feetech USB debug board as well (computer): `python tools/bringup/app.py --host orangepi@192.168.1.50 --com COM11`
- Open it (browser): `http://localhost:8780`
- Click Refresh on the overview tab and check the header shows duck-XXXX (browser)

**Links**

- [Workbench notes: tabs, safety rules, pass criteria (Chinese)](../tools/bringup/README.md)
- [Beginner tutorial: steps 4 and 5 (Chinese)](../site/content/tutorial.md)
- [Workbench source](../tools/bringup/app.py)

**Checked:** The README marks the workbench as done; its notes record 'set current position as centre' as bench-tested on the HL-2915 and untested on the HD-1910; nothing was run in this session.

**For Buck:** A robot that passes all six checks here is the minimum for Buck to speak, hear and move on camera.

### Joint mapping and zero calibration

`calibration` · tool · exists

Two one-off steps teach the software about this particular robot: which servo sits on which joint, and where each joint's zero position and positive direction are. They decide whether the robot can stand.

- Joint mapping takes about 10 minutes. With the robot on its back and robotd stopped, the tool wiggles one servo at a time by 8 degrees and you click the joint that moved, the beak included. Then run the left-right comparison to catch swapped sides.
- Choose 'keep IDs, write configuration': it backs up, then writes joint_ids into ~/robot/duck.toml. Renumbering all the servos also works but rewrites their memory.
- Zero calibration takes 30 to 60 minutes. Restart the workbench first, start robotd, then press 'start calibration', which makes the whole body go limp.
- Directions: for each joint, move the real joint in the direction drawn; the on-screen model must follow and the reading must rise. If not, click 'reverse'. Move left and right pairs together.
- Zero: pose the robot as in the reference picture (legs straight, head level, beak fully closed), click 'set all to zero', then 'write configuration'.
- If a joint's zero reading is close to 0 or 4095, stop robotd and use 'set current position as centre' on that servo, then redo that joint.
- Fine tuning: hold the robot, click 'write and go home', set it down and check flat feet, near-zero trunk tilt, level head, toes forward and symmetry. Nudge joints by 0.5 degrees and repeat.
- The calibration page is tools/joint_align embedded in the workbench; it renders the training model in the same pose as the real robot. It can also run alone, with a --demo mode that needs no robot.

**How to use it**

- Open the workbench and use the servo tab's joint-mapping card (computer): `python tools/bringup/app.py --host orangepi@duck-XXXX.local`
- Look at the calibration page with no robot (computer): `python tools/joint_align/server.py --demo`
- After calibration, enable all services (robot): `duck-services on`
- To recalibrate later: lay the robot down, turn services off, then use the workbench (robot): `duck-services off`

**Links**

- [Beginner tutorial: steps 6 and 7 (Chinese)](../site/content/tutorial.md)
- [Calibration tool source and notes (Chinese)](../tools/joint_align/server.py)
- [Example of a calibrated configuration](../deploy/robots/opi-hl2915-rev-a.toml)

**Checked:** The tutorial describes this as the required procedure for every new robot; nothing was calibrated or run in this session.

**For Buck:** This hour of patience is what makes Buck stand straight; a badly zeroed duck falls over before he can nod.

### Flashing the IMU firmware

`imu-firmware` · tool · exists

The motion sensor on the PDB board runs a small firmware that makes it answer on the servo bus as device 200. A board that has never been flashed needs this done once with an ST-Link programmer.

- You only need this when the board is new and unflashed. The sign is that the IMU alone does not answer in the workbench's test while the servos do.
- The ST-Link connects to the PDB's J2 header: 1 SWDIO, 2 SWCLK, 3 GND, 4 3V3. The 3V3 wire can be left off if the board has its own power.
- The workbench's IMU firmware tab builds and flashes it for you, then reads device 200 over the bus to confirm. It needs cargo and probe-rs on your computer.
- What the firmware sends each cycle: gyroscope x, y, z, an orientation from the chip's own sensor fusion, a sample counter and two status flags.
- The robot's configuration must have imu = true under [bus] for robotd to read it.
- The mounting direction is set in the configuration (imu_axes) and should be checked on the robot by tilting it.
- The protocol logic has a test that runs on a computer with no hardware.

**How to use it**

- Add the build target once (computer): `rustup target add thumbv6m-none-eabi`
- Install the flashing tool once (computer): `cargo install probe-rs-tools --locked`
- Build, inside firmware/imu-feetech (computer): `cargo build --release`
- Flash through the ST-Link (computer): `probe-rs run --chip STM32G031F8Px target/thumbv6m-none-eabi/release/imu-feetech`
- Or use the workbench's IMU firmware tab (browser): `http://localhost:8780`

**Links**

- [IMU firmware notes (Chinese)](../firmware/imu-feetech/README.md)
- [Workbench notes (Chinese)](../tools/bringup/README.md)

**Checked:** The README marks IMU flashing as done; cargo is not installed on this computer and nothing was flashed or run in this session.

**For Buck:** Boards bought assembled are usually flashed already, so for Buck this is a repair step, not a first step.

### The project website and its build script

`project-site` · tool · exists

The folder site/ holds a small static website: the parts list, assembly guide and beginner tutorial, plus the two English pages added in this checkout. One Python script builds it.

- Each file in site/content is a page: a short header block (title, lead, optional lang) followed by Markdown or plain HTML. Every page goes through template.html.
- Markdown pages get a table of contents from their second-level headings, and tables are wrapped so they scroll sideways on a phone.
- The tutorial page pulls in docs/robot/GETTING-STARTED-CN.md at the placeholder {{GETTING_STARTED_GUIDE}}, so the daily-use guide lives in one place.
- Pictures come from docs/media, shared with the README.
- The navigation is a list at the top of build.py. In this checkout it adds one page for Buck, the Duck Manual (duck-builder). The earlier Pip workshop (duck-workshop) is still built but is not in the navigation; the Duck Manual links to it.
- Output goes to site/_site. The upstream project publishes it with GitHub Pages through a workflow on every push to main.
- This working copy has uncommitted changes to build.py, the template, the stylesheet and the index page.

**How to use it**

- Install the two packages it needs (computer): `pip install markdown==3.7 pymdown-extensions==10.16`
- Build the site (computer): `python site/build.py`
- Serve it locally (computer): `python -m http.server -d site/_site 8000`
- Open it (browser): `http://localhost:8000`

**Links**

- [Build script](../site/build.py)
- [Page sources](../site/content)
- [Page template](../site/template.html)
- [The published project page (Chinese)](https://animan-ai.github.io/DuckBuddy/)

**Checked:** The site was built and viewed in a browser earlier in this project with these two package versions.

**For Buck:** The duck manual, with its Quackish table and playable quacks, is a page of this site.

### Training: how the walking policies are made

`training` · tool · exists

The folder training/ holds what was used to teach the robot to walk, stand up and sit with the HL-2915 servos: task definitions, servo measurements, evaluation scripts and the trained policy files.

- A policy is a small neural network saved as an ONNX file. robotd loads it directly; each takes 61 observations and gives 14 joint actions.
- You do not need to train anything to build a robot. Trained policies ship in the repository and in the image.
- training/hl2915 has the task definitions; training/bam has servo identification (measuring how the real servo behaves, using the BAM method) and many evaluation and stress-test scripts.
- The policy notes are a dated log of versions and what happened to each in simulation and on the robot. Many entries end 'awaiting robot test'.
- Policies were trained in simulation on a GPU with randomised stiffness, friction, head mass and gear backlash so that they survive the real robot.
- From version 4 the checkpoint is chosen by a sweep, because checkpoints from one training run drift left or right by very different amounts.
- The README lists the forward roll and cloth pick-up as trained in simulation with the robot test still to come.

**How to use it**

- Read which policy is which and its status (computer): `training/policies/README.md`
- Re-run the stress test on two policies in simulation (needs the training environment) (computer): `python training/bam/stress_hl2915.py training/policies/hl2915_walk_v2_3999.onnx training/policies/hl2915_walk_v2bl_3999.onnx`

**Links**

- [Policy notes (Chinese)](../training/policies/README.md)
- [HL-2915 task definitions](../training/hl2915)
- [Servo identification and evaluation scripts](../training/bam)
- [BAM, the servo identification method](https://github.com/Rhoban/bam)

**Checked:** The policy notes record simulation results and mark several policies as awaiting a robot test; nothing was trained or run in this session.

**For Buck:** Buck's walk is one of these files; a new movement skill for him would start here, in simulation, long before it reaches the robot.

### Robot test scripts

`robot-tests` · tool · exists

A folder of small scripts for trying things on the real robot in a repeatable way: start robotd by hand, send single commands, run a timed walking trial, and measure how fast the servos heat up.

- Copy the scripts to ~/robot on the robot. rpc.py must be copied to /tmp after each boot because /tmp is cleared at power-off. Recordings go to ~/robot/recs.
- rpc.py sends single commands to robotd: init, enable, disable, relax, health, watch, record, move.
- trial.sh runs one walking trial with gates: CPU under 80 C and servos under 65 C, wait for the standing policy, check the robot is steady, then walk 0.2 m/s for 4 s by default.
- ping_all.py checks all 15 servos and the IMU and reads voltage, temperature and status. Never run it while robotd is running: both would fight over the bus.
- thermal_run.sh walks or stands for up to 180 s while recording temperatures; thermal_stats.py (run on a computer) reports the heating rate per servo.
- Stop the gamepad service before a scripted trial.
- When judging a trial, count a fall as a body tilt over 30 degrees.
- Without the head fan the Orange Pi overheated and the bus threw many errors; use a desk fan until the head fan is fitted.

**How to use it**

- Copy the scripts to the robot (computer): `scp start.sh trial.sh thermal_run.sh settle_hold.py rpc.py orangepi@<ip>:robot/`
- After each boot, put the client where the scripts expect it (robot): `cp ~/robot/rpc.py /tmp/rpc.py`
- Stop the gamepad service before a trial (robot): `systemctl --user stop padd-dev`
- Run one walking trial (hold your hands near the robot) (robot): `./trial.sh test1 0.2 4`

**Links**

- [Robot test notes (Chinese)](../tools/robot-tests/README.md)
- [Dev service notes](../deploy/opi-dev/README.md)

**Checked:** The notes record results from tests in 2026-10; nothing was run on a robot in this session.

**For Buck:** The thermal scripts tell you how long Buck can stand and perform before he has to rest, which sets the length of a take.

### Building and testing the code

`contributing-build-test` · doc · exists

CONTRIBUTING.md explains how to build and test the Rust programs on your own computer with no robot, how the repository is laid out, and the project's conventions.

- It needs Rust 1.89 or newer. One command runs all tests with no hardware, network or Docker.
- On Linux, install the libudev and GStreamer development packages first. On macOS nothing extra is needed. The document does not describe building on Windows.
- The Python services have their own unittest files beside them, for example tools/lifed/test_core.py and tools/persona/test_persona.py.
- To try a change on a real robot without publishing it, scripts/dev-push.sh builds on your machine and installs on the board as an ordinary update.
- Conventions: comments say why, not what; every non-obvious decision gets a test; commit trailers use 'Assisted-by:' for AI assistance, not 'Co-Authored-By:'.
- It includes a map of every folder: the daemons, the libraries they use, the tools, deploy, policies, hooks, scripts and docs.

**How to use it**

- Run every Rust test (computer): `cargo test --workspace`
- Run one crate's tests (computer): `cargo test -p sounds`
- Format the code (computer): `cargo fmt --all`
- Run the life layer's tests (computer): `python -m unittest tools/lifed/test_core.py`

**Links**

- [CONTRIBUTING.md](../CONTRIBUTING.md)
- [Dev push guide](../docs/robot/dev-push.md)
- [Life layer tests](../tools/lifed/test_core.py)

**Checked:** CONTRIBUTING states 942 tests passing on macOS; cargo is not installed on this computer and no tests were run in this session.

**For Buck:** Any change to Buck's body tools, such as a new assistant tool, should come with a test and follow these conventions.

## Documents

### README-EN.md, the project overview in English

`doc-readme-en` · doc · exists

The English front page of the repository. It says what DuckBuddy is, shows how the hardware and software fit together, lists what works today and gives the build steps in order.

- Sections: what makes it special, architecture, hardware and software, verified platforms, progress, build your own, parts list, FAQ, community, repository layout.
- The 'verified platforms' and 'progress' tables are the honest status: what is in daily use, what is in progress and what is only planned.
- 'Build your own' lists nine steps from parts to character, each with a link and a status.
- It contains the two architecture diagrams as pictures and as editable Mermaid source.
- The short FAQ covers 2S or 3S, servos that have power but do not move, the robot ignoring the stick when hot, and whether the original Microduck runs this software.
- In this working copy the file has an uncommitted section, 'Create a duck character', which introduces Buck and Quackish and points to the buck folder, the Duck Manual and the final concept. Its project-page line also links to a duck-builder page on the upstream project's site, which only exists there if upstream publishes it.
- README.md is the Chinese version.

**How to use it**

- Read it first if you are new to the project (computer): `README-EN.md`
- Check a feature's real status in the progress tables before planning an episode around it (computer)

**Links**

- [README-EN.md](../README-EN.md)
- [README.md (Chinese)](../README.md)
- [Hardware architecture picture](../docs/media/arch-hardware-en.png)

**Checked:** A document; read in full in this session.

**For Buck:** Its progress tables are the source for Buck's skill ladder: each rung is something listed here as working or being tested.

### Beginner tutorial and getting-started guide (Chinese)

`doc-tutorial` · doc · exists

The step-by-step guide for a first robot, in Chinese: daily use first (power on, charge, chat, walk with the gamepad, a first AI-agent task), then the nine set-up steps from flashing the card to naming the duck.

- It is two files. site/content/tutorial.md has the set-up steps; docs/robot/GETTING-STARTED-CN.md has the daily-use part and is inserted at the top when the site is built.
- Set-up steps: 1 flash the card, 2 first boot and Wi-Fi, 3 password-free ssh, 4 open the workbench, 5 board-level test, 6 joint mapping, 7 zero calibration, 8 enable services and first walk, 9 gamepad and name.
- Further sections: configuring the language model and voice on r8, what is different on the HD-1910 version, a troubleshooting table, and an appendix of common commands.
- Safety rules it insists on: flat non-slip ground with a metre of clear space and never near a table edge; crouch beside the robot with hands ready for the first stand and walk; on trouble press 'release all', then unplug the battery.
- It tells you the default login (orangepi / orangepi) and to change it immediately.
- Voice commands in it use the example name 豆豆 (Doudou): 「豆豆，站起来」 stand up, 「豆豆，坐下」 sit down, 「豆豆，睡觉」 sleep, 「豆豆，扫码」 scan the code, 「豆豆，IP 是多少」 what is your IP.
- It is written for Windows 10 or 11 with PowerShell.

**How to use it**

- Follow it from step 1 with a new robot (computer): `site/content/tutorial.md`
- Read the built page in a browser after building the site (browser): `site/_site/tutorial.html`
- Look up a symptom in the troubleshooting table near the end (computer)

**Links**

- [Set-up steps (Chinese)](../site/content/tutorial.md)
- [Daily use and the AI-agent exercise (Chinese)](../docs/robot/GETTING-STARTED-CN.md)
- [The published tutorial page (Chinese)](https://animan-ai.github.io/DuckBuddy/tutorial.html)

**Checked:** A document; read in full in this session. The steps were not carried out.

**For Buck:** Everything between 'a box of parts' and 'Buck says hello on the robot' is a step in this document.

### Parts list (Chinese)

`doc-bom` · doc · exists

Everything needed to make one DuckBuddy: what to buy, what to print and which tools, with quantities for one robot and notes on the two versions.

- Sections: main board and circuit boards, servos, sensors and sound, battery and charging, mechanical parts, optional items, and what you need on the computer side.
- The only price it gives is the servo reference price: about 150 yuan per HL-2915, fifteen needed.
- The two custom boards are not sold in a shop; the document says to join the community group to ask for assembled ones.
- The cable between the two boards is not included with anything and must be bought separately.
- Optional items: a Bluetooth gamepad in Xbox mode, a mini HDMI cable with screen and keyboard for first boot, a 3.3 V USB serial adapter, an ST-Link, and soldering tools.
- Computer side: Windows 10 or 11, a card reader, balenaEtcher, and Python 3.11 or newer with pyserial, mujoco, numpy and Pillow.
- The README says shop links are still to come.

**How to use it**

- Use it as the shopping list, choosing the 3S or 2S column first (computer): `site/content/bom.md`
- Add up your own cost: only the servo price is given (computer)

**Links**

- [Parts list (Chinese)](../site/content/bom.md)
- [The published parts page (Chinese)](https://animan-ai.github.io/DuckBuddy/bom.html)
- [Print notes](../hardware/print/README.md)

**Checked:** A document; read in full in this session. No prices beyond the one stated were checked.

**For Buck:** It is the cost of rung 3 of Buck's start ladder, the real robot: fifteen servos at about 150 yuan each before boards, computer, battery and printing.

### Assembly guide for the two boards (Chinese)

`doc-assembly` · doc · exists

An illustrated guide to fitting the electronics: the PDB/IMU board in the torso, the HAT and Orange Pi in the head, and the cable between them.

- It covers the circuit boards only. The README says a full illustrated mechanical assembly guide is still to come.
- Sections: parts to prepare, the PDB/IMU board, the HAT and Orange Pi, how the two boards connect, and what to check afterwards.
- It has annotated photos that number each socket on the HAT.
- The wiring section explains the reversed XH cable for the new kit and the straight PH cable for the earlier kit, and insists on a multimeter check before power.
- After assembly: recheck the three wires, confirm the battery cell count matches the servo model, connect the battery and look for the 5V PWR light, then continue with the tutorial.
- The photos show an HD-1910 (2S) robot; the HL-2915 version is fitted the same way with three extra adapter cables.

**How to use it**

- Follow it with the boards in front of you (computer): `site/content/assembly.md`
- Read the built page with photos after building the site (browser): `site/_site/assembly.html`

**Links**

- [Assembly guide (Chinese)](../site/content/assembly.md)
- [The published assembly page (Chinese)](https://animan-ai.github.io/DuckBuddy/assembly.html)
- [Assembly photos](../site/img/assembly)

**Checked:** A document; read in full in this session. Nothing was assembled.

**For Buck:** It is the part of the build where one wrong cable costs a board, so it is worth reading twice before Buck gets power.

### Board interface notes (Chinese)

`doc-interface` · doc · exists

The technical reference for the two custom boards: every connector, pin, voltage and dimension. It is enough to use the boards or to design compatible ones.

- It documents the HAT (revision R3E) and the PDB/IMU (revision R2f). Schematics, PCB layouts and production files are not in the repository.
- It gives the 40-pin header signals between the HAT and the Orange Pi: 5 V, I2S audio, I2C, and UART7 for the servo bus.
- It lists the servo bus settings: single-wire half-duplex, Feetech protocol, 500 kbps, 15 servos plus the IMU at ID 200.
- It gives the battery table and the matching robotd settings: cells = [3] and max_volts = 14.0 for the HL-2915 version, cells = [2] and max_volts = 8.4 for the HD-1910 version.
- It describes HAT socket J2 as used with a straight three-wire cable. The newer assembly guide says the new XH kit needs a reversed cable, and calls this document the reference for the earlier boards. Trust the assembly guide and a multimeter.
- Fuses: 3 A on the HAT input, 4 A on each of the three PDB branches, 1 A on the PDB's 3.3 V.

**How to use it**

- Look up a pin or voltage when debugging a board (computer): `docs/hardware/INTERFACE-CN.md`
- Use it as the specification if you design your own compatible board (computer)

**Links**

- [Board interface notes (Chinese)](../docs/hardware/INTERFACE-CN.md)
- [Picture of what is new on the two boards](../docs/media/boards-en.png)

**Checked:** A document; read in this session. It and the assembly guide disagree on the cable for the new kit, as noted.

**For Buck:** You need it only when something electrical is wrong, or if Buck ever gets a custom board of his own.

### The docs folder: design notes inherited from Microduck

`doc-docs-folder` · doc · exists

The folder docs/ holds English design documents and guides. Most were written for the original Microduck and its update system, so they describe a different board and a different install path from the DuckBuddy image.

- docs/robot is for someone with a robot: the robotctl cheat sheet, pairing a gamepad, the dev push, duckctl (the robot from a laptop over Bluetooth), and installing a dev board. docs/robot/GETTING-STARTED-CN.md is DuckBuddy's own daily-use guide.
- docs/design explains how things work and why: the service split and IPC contract (architecture.md), the control loop (robotd-design.md), the update engine with verification, atomic swap and rollback (updater-design.md), and others.
- docs/project holds dated records: the roadmap, CI set-up, bring-up notes. docs/ideas holds things not designed yet. docs/hardware holds the board interface notes.
- Many of these documents refer to the Radxa Zero 3W and Dynamixel servos, the original hardware. The DuckBuddy image runs the services as systemd user units from the home folder instead.
- robotctl is the command-line tool on the robot: health, monitor, version, update and more. The calibration tool calls 'robotctl robot init'.
- The updater installs signed releases with a health check and automatic rollback. It comes from Microduck; the DuckBuddy tutorial does not use it.
- Several source files cite Chinese design documents under docs/project, such as the duck-life design, that are not present in this checkout.

**How to use it**

- Start from the index (computer): `docs/README.md`
- Read the service split before changing how services talk (computer): `docs/design/architecture.md`
- Check the robot's health with robotctl, if it is installed on your image (robot): `robotctl health`

**Links**

- [Docs index](../docs/README.md)
- [Architecture](../docs/design/architecture.md)
- [robotctl cheat sheet](../docs/robot/cheatsheet.md)
- [Updater design](../docs/design/updater-design.md)
- [Roadmap (Microduck's, dated 2026-08-26)](../docs/project/roadmap.md)

**Checked:** Documents; the index and the first parts of several were read in this session. Whether robotctl is on the PATH of the r8 image was not checked.

**For Buck:** Read these when changing the robot's programs; for building and using Buck, the tutorial and the tool notes are the better guides.

### Licence, credit and what changed from Microduck

`doc-licence` · doc · exists

Three files say what you may do with the project and where it came from: LICENSE, NOTICE and UPSTREAM-CHANGES.md. The software is Apache-2.0, the documentation CC-BY-4.0, and the names Microduck and Pollen Robotics belong to Pollen Robotics.

- Software: Apache License 2.0, which allows commercial use, modification and redistribution provided the licence and notices are kept and changes are stated.
- Documentation (docs/ and Markdown files): Creative Commons Attribution 4.0 unless a file says otherwise, so reuse needs credit.
- DuckBuddy is a modified version of Microduck by Pollen Robotics and is an independent project, not affiliated with or endorsed by them. Their names are used only to say where the work comes from.
- Parts under other licences: the audio codec kernel driver in deploy/audio/aic3x-dkms is GPL version 2; the YuNet face detector is MIT; the models in duck-detect/models are Apache-2.0 from Microduck.
- Models downloaded at install time are not in the repository and keep their own licences: SenseVoice, the GTCRN denoiser, and whichever language model you use.
- UPSTREAM-CHANGES.md records the starting point (Microduck commit 590b986bd8c0 of 2026-08-27), 37 modified files and 724 new files.
- The NOTICE file does not address the name 'DuckBuddy' itself. Selling a character under your own name avoids the question.
- This is a summary, not legal advice.

**How to use it**

- Read the notice before publishing anything built from the project (computer): `NOTICE`
- Keep the LICENSE and NOTICE files with any copy of the code you distribute (computer)
- Credit the project when reusing its documentation or pictures (computer)

**Links**

- [NOTICE](../NOTICE)
- [LICENSE (Apache-2.0)](../LICENSE)
- [List of files changed from Microduck](../UPSTREAM-CHANGES.md)

**Checked:** Documents; NOTICE and UPSTREAM-CHANGES.md were read in full in this session. No legal review was done.

**For Buck:** It is why Buck can earn money on this robot, and why he is presented as Buck and credits DuckBuddy and Microduck without using their names as his own.

## Outside this repository

### The Model Context Protocol

`ext-mcp` · external · exists

The open protocol by which an AI assistant uses tools that a separate program offers. The robot's tool server speaks it.

- A tool server lists its tools with a description of each; the assistant decides when to call one.
- The robot's server uses the standard input and output transport, started over ssh.
- The server pins version 1.10.1 of the Python package, with pydantic below 2.12.

**How to use it**

- Read about it (browser): `https://modelcontextprotocol.io`

**Links**

- [modelcontextprotocol.io](https://modelcontextprotocol.io)

**Checked:** An outside resource. The address was not opened in this session.

**For Buck:** It is the language his partners' tools speak.

### rustup, the Rust installer

`ext-rustup` · external · exists

Installs the Rust toolchain, which the robot's voice program needs in order to run on an ordinary computer.

- After installing, open a new terminal so the cargo command is found.
- The voice program is the 'sounds' package in this repository's Rust workspace.
- It was written for the robot's Linux system. Whether it builds on Windows was not tested here.

**How to use it**

- Install Rust (browser): `https://rustup.rs`
- Check the install (computer): `cargo --version`

**Links**

- [rustup.rs](https://rustup.rs)

**Checked:** An outside resource. Rust is not installed on this computer, so no voice command was run.

**For Buck:** It is the way to his real voice before the robot exists.

### pypinyin

`ext-pypinyin` · external · exists

The Python package the robot's brain service uses to turn Chinese characters into pinyin with tone numbers. It is why each Quackish word has a spelling in characters.

- A language model writes Buck's reply in characters; this package turns them into the syllables the voice quacks.
- Each Quackish word's spelling was chosen so that this conversion gives back exactly the intended quack. That was checked with the package in an earlier session.
- Latin text passes through unchanged, which is how the hum words hm1 to hm4 are written.

**How to use it**

- Read about it (browser): `https://github.com/mozillazg/python-pinyin`
- See a line's model spelling (computer): `python buck/buck.py caption "ga1 ! ga1 bu2 bu1 !" --detail`

**Links**

- [pypinyin on GitHub](https://github.com/mozillazg/python-pinyin)

**Checked:** An outside resource. The spellings were verified with version 0.55.0 in an earlier session.

**For Buck:** It is the hidden step between what his mind writes and what his beak says.

### DuckBuddy on GitHub and its project page

`ext-duckbuddy-github` · external · exists

The upstream home of the project: the source repository at Animan-AI/DuckBuddy and the published project page with the parts list, assembly guide and tutorial in Chinese.

- This working copy is a clone of that repository; its git remote 'origin' points there.
- The project page is built from the site/ folder and published with GitHub Pages.
- Issues and pull requests are welcome according to the README. It names four places help is wanted: the HD-1910 driver, object detection on the neural processor, AprilTag localisation, and the build guide and English translations.
- The community chat is a WeChat group whose QR code is in the README and expires weekly; the README says to open an issue if it has lapsed.
- The README's top line of links was edited in this working copy and points to an English 'interactive duck builder' page on the project site. Whether that page exists upstream was not checked.
- Local changes in this working copy are uncommitted and have not been pushed anywhere.

**How to use it**

- Open the repository (browser): `https://github.com/Animan-AI/DuckBuddy`
- Open the project page (browser): `https://animan-ai.github.io/DuckBuddy/`
- Get a fresh copy (computer): `git clone https://github.com/Animan-AI/DuckBuddy.git`
- Report a problem or ask for boards (browser): `https://github.com/Animan-AI/DuckBuddy/issues`

**Links**

- [Repository](https://github.com/Animan-AI/DuckBuddy)
- [Project page (Chinese)](https://animan-ai.github.io/DuckBuddy/)
- [Issues](https://github.com/Animan-AI/DuckBuddy/issues)

**Checked:** The addresses are copied from the README and the git remote; none was opened in this session.

**For Buck:** It is where fixes to the robot arrive, and where a fix made for Buck, such as the persona alias bug, could be offered back.

### System image downloads

`ext-image-releases` · external · exists

The ready-made system images are published as GitHub releases. r8 is the one for daily use; r9 is a preview that adds a beak pick-up; the older r4 is on a Chinese cloud drive.

- r8 files: a .7z archive and a .img.sha256. Unpacked, the image is named DuckBuddy-opizero3w-trixie-20261120-r8.img.
- r8 supports both the HL-2915 (3S) and HD-1910 (2S) versions and adds the model and voice settings panel.
- r9 'clothpick preview' is an internal test of picking things up with the beak on the A button. It supports only the HL-2915 version.
- The legacy r4 image is on Baidu Netdisk with the extraction code njvh.
- A card that already works does not have to be replaced. Before swapping the card on a calibrated robot, back up the robot's configuration from the old card.
- If you already hold a verified r7 image, a script in the repository rebuilds r8 from it on Linux or WSL.

**How to use it**

- Download r8 (browser): `https://github.com/Animan-AI/DuckBuddy/releases/tag/opi-image-r8`
- Verify the download before flashing (computer): `Get-FileHash .\DuckBuddy-opizero3w-trixie-20261120-r8.img -Algorithm SHA256`
- Rebuild r8 from a verified r7 image (computer): `sudo bash deploy/opi-image/build-r8-from-r7.sh /path/to/r7.img /path/to/r8.img`

**Links**

- [r8 image release](https://github.com/Animan-AI/DuckBuddy/releases/tag/opi-image-r8)
- [r9 beak pick-up preview release](https://github.com/Animan-AI/DuckBuddy/releases/tag/opi-image-r9-clothpick-preview)
- [Legacy r4 image on Baidu Netdisk (code njvh)](https://pan.baidu.com/s/14wBtz3ptDRZAbFjLD1jfiQ?pwd=njvh)
- [r8 image notes (Chinese)](../deploy/opi-image/README-CN.md)

**Checked:** The addresses are copied from the tutorial and the getting-started guide; nothing was downloaded in this session.

**For Buck:** r8 is the image Buck should run, because it is the one where you can choose his language model and keep him in duck-speak.

### Microduck by Pollen Robotics, the original design

`ext-microduck` · external · exists

Microduck is the open-source robot duck by Pollen Robotics that DuckBuddy is built on. The printed parts, the Rust control software and much of the documentation started there.

- The original uses a Radxa Zero 3W (1 GB) and 15 Dynamixel XL330 servos on a 2S battery, with Pollen's own board and only an IMU as a sensor.
- DuckBuddy started from Microduck commit 590b986bd8c0 dated 2026-08-27.
- What DuckBuddy changed: the main board, the servos and battery, two new boards, added microphones, camera and distance sensor, retrained policies and the life layer.
- The README says the original Microduck should run this software, since the Dynamixel driver is unchanged, but that this has not been tested.
- DuckBuddy is independent and not affiliated with or endorsed by Pollen Robotics. 'Microduck' is their name for their robot.
- The sound synthesiser was itself ported from a Python project, apirrone/microduck_sounds, according to its Cargo file.

**How to use it**

- Open the original project (browser): `https://github.com/pollen-robotics/microduck`
- See exactly which files differ from it (computer): `UPSTREAM-CHANGES.md`

**Links**

- [Microduck repository](https://github.com/pollen-robotics/microduck)
- [NOTICE: credit and independence statement](../NOTICE)
- [Files changed from Microduck](../UPSTREAM-CHANGES.md)

**Checked:** The address is copied from the README and NOTICE; it was not opened in this session.

**For Buck:** It is who to credit for Buck's body shape, and a name Buck must not use as his own.

### balenaEtcher, the card-flashing program

`ext-balena-etcher` · external · exists

balenaEtcher is the free program the tutorial uses to write the system image to the TF card.

- Three clicks: 'Flash from file' to choose the image, 'Select target' to choose the card, then 'Flash'.
- Check the size when selecting the target so you do not pick an external hard drive by mistake.
- It writes and then verifies. Only 'Flash Complete' counts as success.
- Afterwards Windows may say the disk needs formatting. Click Cancel: the card holds Linux partitions that Windows cannot read, and formatting would erase the flash.
- Flashing takes about 10 to 15 minutes for the roughly 9.5 GB image.

**How to use it**

- Download it (browser): `https://etcher.balena.io`
- Flash the unpacked .img file to a card of 16 GB or more (computer)

**Links**

- [balenaEtcher](https://etcher.balena.io)
- [Beginner tutorial: step 1 (Chinese)](../site/content/tutorial.md)

**Checked:** The address is copied from the tutorial and parts list; nothing was downloaded or flashed in this session.

**For Buck:** It is the first tool you touch on the way to a real robot.
