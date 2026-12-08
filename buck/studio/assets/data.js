// Written by `python buck/buck.py build`. Do not edit: change the files in buck/ and build again.
window.BUCK_STUDIO = {
 "guide": {
  "about": "The development guide, step by step. The page buck/studio/guide.html shows it and remembers your progress. Links are relative to the repository root. 'kb' names entries in the knowledge base (buck/kb/*.json). Change a step here, then run: python buck/buck.py build",
  "stages": [
   {
    "id": "today",
    "title": "Start today, with no robot",
    "intro": "Everything in this stage costs nothing and needs only this computer. Each step is a complete way to make an episode, so you can stop after any of them and still have something to show.",
    "steps": [
     {
      "id": "orient",
      "title": "See all five parts once",
      "goal": "Open each part, hear one quack, and know what every part is for.",
      "time": "15 minutes",
      "cost": "None",
      "needs": [
       "This computer",
       "Python 3.10 or newer",
       "A web browser"
      ],
      "why": "The project is five things that share one set of files in the buck folder: this guide, a prototype, a public site, the supporting tools, and a knowledge base. Seeing them together first makes every later step shorter.",
      "do": [
       {
        "text": "Write the pages' data from the files in the buck folder. Run this from the repository root, and again whenever a data file changes.",
        "cmd": "python buck/buck.py build",
        "where": "computer"
       },
       {
        "text": "Open the start page. It lists the five parts, with links straight into each one's sections, and a list of common needs at the top.",
        "cmd": "buck/index.html",
        "where": "browser"
       },
       {
        "text": "Open the public site. Ring the bell, then type a question and press Ask him. Click once on the page first: browsers hold back sound until you do.",
        "cmd": "buck/web/index.html",
        "where": "browser"
       },
       {
        "text": "Open the prototype. Say one thing to Buck, then set Buck's vocabulary to level 6 and say the same thing again. The difference between the two answers is the whole idea of the skill ladder.",
        "cmd": "buck/studio/prototype.html",
        "where": "browser"
       },
       {
        "text": "Read Buck's character sheet. It is one page and it is what Codex and Claude read too.",
        "cmd": "buck/character.md",
        "where": "computer"
       }
      ],
      "check": "You can say in one sentence what each of the five parts is for, and you have heard at least one quack.",
      "stuck": [
       {
        "if": "A page is blank or says BUCK is not defined",
        "then": "The data has not been written yet. Run the build command and reload."
       },
       {
        "if": "A page does not work when opened straight from disk",
        "then": "Serve the repository instead: run python -m http.server 8000 in the repository root and open http://localhost:8000/buck/index.html. The pages were tested that way."
       },
       {
        "if": "There is no sound",
        "then": "Click anywhere on the page, then try again. The beak moves even when sound is blocked."
       },
       {
        "if": "The command python is not found",
        "then": "Install Python from python.org, or on Windows try the py command in its place."
       }
      ],
      "kb": [
       "five-parts",
       "buck-toolbox",
       "public-site",
       "prototype",
       "character-sheet"
      ],
      "links": [
       {
        "label": "The concept this all follows",
        "href": "final_duck_concept.md"
       },
       {
        "label": "The buck folder's own notes",
        "href": "buck/README.md"
       }
      ]
     },
     {
      "id": "toolbox",
      "title": "Check the toolbox",
      "goal": "Every check and test passes on your computer, so you can trust the tools before you rely on them.",
      "time": "10 minutes",
      "cost": "None",
      "needs": [
       "Python 3.10 or newer",
       "Node.js, only for one optional test"
      ],
      "why": "The tools refuse to build the pages while a data file is wrong. Running the checks once now means that a later failure is about your change and not about your setup.",
      "do": [
       {
        "text": "Check the data files: the word file, the brain rules, the transcript, the rate card, this guide and the knowledge base.",
        "cmd": "python buck/buck.py check",
        "where": "computer"
       },
       {
        "text": "Run the tools' tests. They work on a throwaway copy, so Buck's real transcript and fund are not touched.",
        "cmd": "python -m unittest discover -s buck/systems/tests",
        "where": "computer"
       },
       {
        "text": "Run the say tool's tests. They use a stand-in for the robot.",
        "cmd": "python tools/duck-mcp/test_say.py",
        "where": "computer"
       },
       {
        "text": "Optional, needs Node.js: check that the pages' copy of the rules gives the same answers as the Python tools, and that the Duck Manual's word list still matches the word file.",
        "cmd": "node buck/systems/tests/test_pages.cjs",
        "where": "computer"
       },
       {
        "text": "List what Buck may say today.",
        "cmd": "python buck/buck.py words",
        "where": "computer"
       },
       {
        "text": "See every command the toolbox has.",
        "cmd": "python buck/buck.py --help",
        "where": "computer"
       }
      ],
      "check": "The check prints OK with 80 words and 36 phrases, and each test run ends with OK.",
      "stuck": [
       {
        "if": "Node.js is not installed",
        "then": "Skip that one test. The Python tests cover the tools; the Node test only guards the pages against drifting."
       },
       {
        "if": "A check prints PROBLEM",
        "then": "It names the file and the line. Fix that file and run the check again. Nothing is written while a problem remains."
       },
       {
        "if": "Pitch marks such as ↗ show as question marks in the terminal",
        "then": "Use Windows Terminal or the VS Code terminal. The files themselves are correct."
       }
      ],
      "kb": [
       "buck-toolbox",
       "tests",
       "word-file"
      ],
      "links": [
       {
        "label": "The toolbox",
        "href": "buck/buck.py"
       },
       {
        "label": "The shared test cases",
        "href": "buck/systems/tests/cases.json"
       }
      ]
     },
     {
      "id": "first-hello",
      "title": "Hold the first conversation with four cards",
      "rung": 0,
      "goal": "One question and two replies from Buck's four starting phrases, readable on a phone.",
      "time": "30 minutes",
      "cost": "None",
      "needs": [
       "Four paper cards and a pen",
       "A phone",
       "A friend, a viewer, or a clearly labelled example question"
      ],
      "why": "The first success is one enjoyable conversation with readable quacks. It needs no robot, no account and no customer. If the conversation is fun with four cards, everything after this is making it better. If it is not, no robot will fix that.",
      "do": [
       {
        "text": "List the four starting phrases with their pitch marks and meanings.",
        "cmd": "python buck/buck.py words --level 0",
        "where": "computer"
       },
       {
        "text": "Write each phrase on a card: the quack with its pitch mark on top, the English meaning underneath. The four are hello (ma↗, Hello, welcome.), yes (ga↘, Yes! I'm on it.), no (hm∨, No.) and rest (wu↘, Rest, sleep.).",
        "where": "desk"
       },
       {
        "text": "Before you start, write down how you will know it worked. This marks rung 0 as being tried.",
        "cmd": "python buck/buck.py skill 0 trying --test \"A friend reads the caption and answers him without my help\"",
        "where": "computer"
       },
       {
        "text": "Get one question from a friend. If nobody is around, use an example and say that it is one. Record the question; this opens a turn.",
        "cmd": "python buck/buck.py hear viewer \"Buck, say hello to your first visitor.\" --session first-hello",
        "where": "computer"
       },
       {
        "text": "Choose Buck's reply and hold up its card. Record it. The record says you chose it and that it was shown as text, because that is what happened.",
        "cmd": "python buck/buck.py say hello --session first-hello",
        "where": "computer"
       },
       {
        "text": "Ask for one follow-up question and give a second reply, recorded the same way.",
        "cmd": "python buck/buck.py hear viewer \"Can you rebuild our whole website by Friday?\" --session first-hello",
        "where": "computer"
       },
       {
        "text": "Buck says yes before he understands the job. That is his flaw, so use it.",
        "cmd": "python buck/buck.py say ready --session first-hello",
        "where": "computer"
       },
       {
        "text": "If there is a joke, put it on a narration card and keep the caption true.",
        "cmd": "python buck/buck.py card \"He does not know what a website is.\" --session first-hello",
        "where": "computer"
       },
       {
        "text": "Film or photograph the cards with your phone and look at the result with the sound off. Can you follow it?",
        "where": "phone"
       },
       {
        "text": "Log one line: what changed, what happened, kept or not. Then, if the test passed, mark the rung as working.",
        "cmd": "python buck/buck.py log \"first conversation with four cards\" \"my friend answered without help\" --kept",
        "where": "computer"
       },
       {
        "text": "Mark rung 0 as working. Only do this if the test really passed.",
        "cmd": "python buck/buck.py skill 0 works",
        "where": "computer"
       }
      ],
      "check": "A friend reads the caption and answers Buck without your help.",
      "stuck": [
       {
        "if": "The setup is taking longer than the conversation",
        "then": "Simplify it. Text only is fine: type the quack and its meaning into a message and send it."
       },
       {
        "if": "The toolbox says a phrase is not unlocked",
        "then": "Buck has four phrases at level 0. Pick from those four, or teach him one more in the step on the session loop."
       },
       {
        "if": "You want a different reply than the four allow",
        "then": "That is the comedy of this stage. Choose the closest phrase and put the gap on a narration card."
       }
      ],
      "kb": [
       "skills-ladder",
       "transcript",
       "phrase-levels",
       "honesty-rules",
       "episode-formats"
      ],
      "links": [
       {
        "label": "The concept's first session",
        "href": "final_duck_concept.md"
       }
      ]
     },
     {
      "id": "on-screen",
      "title": "Record an episode with the on-screen duck",
      "goal": "A 20-second screen recording of Buck answering one question, with the caption and both meters in the frame.",
      "time": "30 minutes",
      "cost": "None",
      "needs": [
       "The prototype page",
       "A screen recorder: Windows 11's Snipping Tool has a record mode, or film the screen with a phone"
      ],
      "why": "The prototype's frame is laid out for a phone screen. It adds a moving beak, a voice and captions to the same conversation you held with cards, and it writes the record for you.",
      "do": [
       {
        "text": "Open the prototype.",
        "cmd": "buck/studio/prototype.html",
        "where": "browser"
       },
       {
        "text": "Choose who is speaking, type the question, and decide who answers. With 'The rehearsal brain replies', a short rule list picks Buck's line. With 'I choose his reply', you pick it and the record says assisted.",
        "where": "browser"
       },
       {
        "text": "Press Recording view. The controls disappear and the frame is centred. Press Escape to bring them back.",
        "where": "browser"
       },
       {
        "text": "Start your screen recorder, select the frame, and replay the exchange: type the question again and let Buck answer.",
        "where": "computer"
       },
       {
        "text": "Watch the recording with the sound off. The question, the quack, the caption and the yellow note should all be readable.",
        "where": "computer"
       },
       {
        "text": "Leave the small label under the caption in the shot. It says this is a rehearsal on a screen, which is true.",
        "where": "browser"
       }
      ],
      "check": "Someone watches the clip with the sound off and can tell you what Buck said.",
      "stuck": [
       {
        "if": "The recording has no sound",
        "then": "Your recorder is not capturing the computer's audio. Turn that option on, or film the screen with a phone."
       },
       {
        "if": "The frame is taller than your screen",
        "then": "Zoom the browser out with Ctrl and the minus key until the whole frame fits."
       },
       {
        "if": "The rehearsal brain's answer is not the one you want",
        "then": "Switch to 'I choose his reply'. The brain is a stand-in for the robot's language model, not a script."
       }
      ],
      "kb": [
       "prototype",
       "captions",
       "rehearsal-brain",
       "episode-formats"
      ],
      "links": [
       {
        "label": "The brain rules",
        "href": "buck/brain.json"
       },
       {
        "label": "The Duck Manual, with a phrase builder for any line",
        "href": "site/content/duck-builder.html"
       }
      ]
     },
     {
      "id": "publish-log",
      "title": "Put the conversation on the public log",
      "goal": "The exchange appears on the public site with the question, the quack, its translation and a button to hear it.",
      "time": "15 minutes",
      "cost": "None",
      "needs": [
       "A text editor"
      ],
      "why": "The log is where a new viewer catches up. It is built from one file, the transcript, so a conversation is published by adding lines to that file and building.",
      "do": [
       {
        "text": "Lines you recorded with hear, say and card are already in the transcript. For a rehearsal in the prototype, press 'Copy as transcript lines'.",
        "where": "browser"
       },
       {
        "text": "Open the transcript and paste the lines at the end. Each line is one complete JSON object.",
        "cmd": "buck/transcript.jsonl",
        "where": "computer"
       },
       {
        "text": "Read every line once as a stranger would. Replace real names with public names and take out anything private. This file is published as it is.",
        "where": "computer"
       },
       {
        "text": "The file starts with a nine-line example conversation, marked example. Delete those lines once you have a real one, or leave them: the site labels them as an example.",
        "where": "computer"
       },
       {
        "text": "Build. The check compares every one of Buck's captions with the word file and refuses a caption that is not the meaning of its quack.",
        "cmd": "python buck/buck.py build",
        "where": "computer"
       },
       {
        "text": "Open the site's conversation log and play the lines.",
        "cmd": "buck/web/index.html#conversations",
        "where": "browser"
       }
      ],
      "check": "The log shows your conversation, each of Buck's lines plays, and a reply you chose is tagged as assisted.",
      "stuck": [
       {
        "if": "The build says a caption is not the meaning of its quack",
        "then": "A caption was typed by hand. Get the true one with: python buck/buck.py caption \"<the tokens>\""
       },
       {
        "if": "The build says a line is not JSON",
        "then": "A line was split across two lines, or a quote is missing. One object per line."
       },
       {
        "if": "The page still shows the old log",
        "then": "Reload with Ctrl and F5. The data file changed, the page did not."
       }
      ],
      "kb": [
       "transcript",
       "conversation-log",
       "public-site",
       "honesty-rules"
      ],
      "links": [
       {
        "label": "The transcript",
        "href": "buck/transcript.jsonl"
       }
      ]
     },
     {
      "id": "session-loop",
      "title": "Run one session of the loop, and teach one phrase",
      "goal": "One change, with its test written first and one line logged afterwards. Buck ends the session with one more phrase.",
      "time": "30 minutes",
      "cost": "None",
      "needs": [
       "A viewer or a friend for the test"
      ],
      "why": "Each session changes one thing. Writing the test first stops you from deciding afterwards that whatever happened was a success. Teaching one phrase at a time, and not the whole dictionary, keeps every new quack an event the audience can follow.",
      "do": [
       {
        "text": "Pick one change. For this session: teach Buck to say thank you.",
        "where": "desk"
       },
       {
        "text": "Write down how you will know it worked, before trying it: a viewer guesses the quack before the caption appears. Keep the sentence; it goes into the log line at the end.",
        "where": "desk"
       },
       {
        "text": "Teach him the phrase. It is unlocked ahead of its level and listed in buck/skills.json.",
        "cmd": "python buck/buck.py teach thanks",
        "where": "computer"
       },
       {
        "text": "Use it in a conversation and record the turn.",
        "cmd": "python buck/buck.py say thanks --session teach-one-thing",
        "where": "computer"
       },
       {
        "text": "Build, then open Guess the quack on the public site. The new phrase is now one of the choices.",
        "cmd": "python buck/buck.py build",
        "where": "computer"
       },
       {
        "text": "Run the test with a real person. Play the quack and ask what it means before showing the caption.",
        "where": "browser"
       },
       {
        "text": "Keep it or go back. To go back, remove the phrase's ID from the phrases list in buck/skills.json and build again.",
        "cmd": "buck/skills.json",
        "where": "computer"
       },
       {
        "text": "Log the one line with the honest result.",
        "cmd": "python buck/buck.py log \"taught thanks\" \"two of three viewers guessed it\" --test \"a viewer guesses the quack before the caption appears\" --kept",
        "where": "computer"
       }
      ],
      "check": "A viewer guesses the new quack without seeing the caption, and the session has one line in the log.",
      "stuck": [
       {
        "if": "You changed three things and cannot tell which one mattered",
        "then": "Go back to the last working list and change one. The log is there so you can."
       },
       {
        "if": "Nobody guessed it",
        "then": "Log that, with --went-back if you remove the phrase. A session that shows an honest miss is still an episode: the format is called Buck Tries Again."
       },
       {
        "if": "You want a word that is not a named phrase",
        "then": "Single words unlock with the ladder: the 40 root words at rung 4, all 80 at rung 6. To rehearse one early, add --rehearse to the say command."
       }
      ],
      "kb": [
       "skills-ladder",
       "phrase-levels",
       "buck-toolbox",
       "episode-formats"
      ],
      "links": [
       {
        "label": "The skill ladder and the log",
        "href": "buck/skills.json"
       }
      ]
     }
    ]
   },
   {
    "id": "voice",
    "title": "Give him his real voice",
    "intro": "The robot's voice is a small program in this repository. It runs on an ordinary computer and writes a sound file for each line, so Buck can sound like the robot before there is a robot.",
    "steps": [
     {
      "id": "real-voice",
      "title": "Render a line with the robot's own voice program",
      "rung": 1,
      "goal": "One line of Quackish as a sound file made by the voice program, used in a clip.",
      "time": "1 to 2 hours the first time, most of it installing the toolchain",
      "cost": "None",
      "needs": [
       "The Rust toolchain, installed with rustup",
       "About 2 GB of free disk space for the build"
      ],
      "why": "The pages' voice is a browser copy of the recipe. This is the recipe itself: the same code the robot runs. One caution: it was written for the robot's Linux system and has not been run on this computer, so treat the first build as an experiment.",
      "do": [
       {
        "text": "Install Rust with rustup, then open a new terminal so the cargo command is found.",
        "cmd": "https://rustup.rs",
        "where": "browser"
       },
       {
        "text": "Confirm the toolchain is there.",
        "cmd": "cargo --version",
        "where": "computer"
       },
       {
        "text": "Build the voice program and list its options before the first real run. The first build downloads and compiles for several minutes.",
        "cmd": "cargo run -p sounds -- speak --help",
        "where": "computer"
       },
       {
        "text": "Render one line to a sound file. The line is Quackish tokens; --seed is required away from the robot, because a robot grows its voice from its own chip.",
        "cmd": "cargo run -p sounds -- speak \"ga4 !\" --mood happy --seed 1 --out yes.wav",
        "where": "computer"
       },
       {
        "text": "Play the file. Try the other moods: neutral, curious, coy, shy, sleepy, sad, surprised.",
        "where": "computer"
       },
       {
        "text": "For any phrase, the say command prints the exact cargo line to render it. Record that this line was played in his real voice.",
        "cmd": "python buck/buck.py say ready --played computer_voice --mood happy",
        "where": "computer"
       },
       {
        "text": "Put the sound file under a clip, with the caption on screen. When the test passes, mark rung 1.",
        "cmd": "python buck/buck.py skill 1 works",
        "where": "computer"
       }
      ],
      "check": "One line rendered by the voice program is used in a clip, and the same command renders a second line.",
      "stuck": [
       {
        "if": "The build fails on Windows",
        "then": "Try it inside WSL or on a Linux machine. If the toolchain is a struggle, stay with the on-screen duck: the concept says exactly that, and nothing later depends on this step."
       },
       {
        "if": "cargo is not found after installing",
        "then": "Close the terminal and open a new one."
       },
       {
        "if": "The voice differs from seed to seed",
        "then": "That is intended. Pick one seed and keep it until the robot exists. The robot's own voice will come from its chip and will differ again."
       }
      ],
      "kb": [
       "duck-speak",
       "voice-bank",
       "translator"
      ],
      "links": [
       {
        "label": "The voice program's rules, at the top of the source",
        "href": "sounds/src/speak.rs"
       },
       {
        "label": "rustup, the Rust installer",
        "href": "https://rustup.rs"
       }
      ]
     }
    ]
   },
   {
    "id": "partners",
    "title": "Bring in Codex and Claude",
    "intro": "Both assistants worked on this repository without knowing about each other. One shared folder fixes that. Until the robot can answer for himself, a person carries each turn across.",
    "steps": [
     {
      "id": "shared-context",
      "title": "Point both assistants at the buck folder",
      "goal": "Each assistant reads Buck's character and word list before it does anything for him.",
      "time": "15 minutes",
      "cost": "None",
      "needs": [
       "Claude Code and Codex, or either one"
      ],
      "why": "An assistant that has not read the folder will invent a duck. Each one reads a project instruction file when it starts in this repository: Claude Code reads CLAUDE.md and Codex reads AGENTS.md. One line in each is enough.",
      "do": [
       {
        "text": "Create or open CLAUDE.md at the repository root and add the line below. Do the same in AGENTS.md for Codex.",
        "cmd": "Before working on Buck, read buck/character.md and buck/skills.md. Suggest his lines only as IDs from buck/quackish.json (python buck/buck.py words). Record every turn with python buck/buck.py hear and say.",
        "where": "desk"
       },
       {
        "text": "Start each assistant in the repository and ask it cold: who is Buck, and what may he say today?",
        "where": "computer"
       },
       {
        "text": "Compare its answer with the real list.",
        "cmd": "python buck/buck.py words",
        "where": "computer"
       },
       {
        "text": "Ask it to suggest a reply to a question, as IDs. Try the suggestion: the toolbox refuses anything that is not in the word file.",
        "cmd": "python buck/buck.py say rest --suggested-by claude",
        "where": "computer"
       }
      ],
      "check": "Asked cold, each assistant names Buck's four phrases and says that his lines are chosen by ID.",
      "stuck": [
       {
        "if": "Only one assistant is available",
        "then": "Carry on with one. The concept works with either."
       },
       {
        "if": "An assistant writes a quack that is not in the word file",
        "then": "The say command refuses it. That refusal is the guard; point the assistant back at the word list."
       },
       {
        "if": "You would rather not add instruction files to this repository",
        "then": "Paste the same line at the start of each session."
       }
      ],
      "kb": [
       "shared-folder",
       "character-sheet",
       "word-file"
      ],
      "links": [
       {
        "label": "Buck's character sheet",
        "href": "buck/character.md"
       },
       {
        "label": "The word file",
        "href": "buck/quackish.json"
       }
      ]
     },
     {
      "id": "relay",
      "title": "Relay one conversation with each partner",
      "goal": "One short exchange between Buck and Codex, and one between Buck and Claude, both in the transcript.",
      "time": "30 minutes",
      "cost": "None",
      "needs": [
       "The shared folder from the last step"
      ],
      "why": "An assistant asking Buck a question is a conversation. An assistant choosing Buck's words is a puppet show. The relay keeps the two apart: the assistant asks, you choose his reply, and the record says who did what.",
      "do": [
       {
        "text": "Invite the assistant to ask Buck one short question.",
        "where": "computer"
       },
       {
        "text": "Record the question.",
        "cmd": "python buck/buck.py hear claude \"Ready for another attempt?\" --session meet-the-partners",
        "where": "computer"
       },
       {
        "text": "Choose Buck's reply from the phrases he has. If the assistant suggested it, say so in the record.",
        "cmd": "python buck/buck.py say rest --session meet-the-partners",
        "where": "computer"
       },
       {
        "text": "Show the reply to the assistant with its caption, and let it ask one follow-up.",
        "where": "computer"
       },
       {
        "text": "When the other assistant joins, have it read the transcript first, then take its own turn. One speaker at a time, even with both present.",
        "cmd": "buck/transcript.jsonl",
        "where": "computer"
       },
       {
        "text": "Build, and read the exchange on the conversation log.",
        "cmd": "python buck/buck.py build",
        "where": "computer"
       }
      ],
      "check": "The transcript holds an exchange with each assistant, and each of Buck's lines says who chose it.",
      "stuck": [
       {
        "if": "The relay is tedious",
        "then": "That is the signal to install the say tool, in the stage on letting the assistants talk to the robot."
       },
       {
        "if": "Both assistants want to speak at once",
        "then": "One turn at a time. Record the first, answer it, then take the second."
       }
      ],
      "kb": [
       "human-relay",
       "transcript",
       "honesty-rules"
      ],
      "links": [
       {
        "label": "How the assistants communicate, in the concept",
        "href": "final_duck_concept.md"
       }
      ]
     }
    ]
   },
   {
    "id": "robot",
    "title": "Build the robot",
    "intro": "This is the expensive rung, and nothing before it depends on it. The robot is DuckBuddy, the open-source project this repository is a copy of. Its own guides are in Chinese; the steps here are an English path through them, and the knowledge base has an English summary of each part. None of this stage was run for this guide.",
    "steps": [
     {
      "id": "parts",
      "title": "Choose a version, order the parts, start printing",
      "goal": "Every row of the parts list is ordered or in hand, and the printer is running.",
      "time": "An evening to order, then one to two weeks of deliveries and printing",
      "cost": "The parts list gives one reference price: about ¥150 for each of the 15 servos, so ¥2,250 before the boards, the computer, the battery and the printing. Price the rest yourself before committing.",
      "needs": [
       "A 3D printer, or someone who prints",
       "A Windows computer with a card reader"
      ],
      "why": "There are two versions. The 3S version with HL-2915 servos is the one the project uses daily, and it can walk, stand up and sit. The 2S version is cheaper and listed as in progress. Choose 3S unless you have a reason not to.",
      "do": [
       {
        "text": "Read the parts list. It is in Chinese; a browser's page translation is enough for a parts table.",
        "cmd": "site/content/bom.md",
        "where": "computer"
       },
       {
        "text": "Decide the version. For 3S: 15 Feetech HL-2915 servos and a 3S battery of 1300 to 1500 mAh.",
        "where": "desk"
       },
       {
        "text": "Find the two custom boards first, because they decide whether the build is possible: the HAT, which sits on the Orange Pi in the head, and the PDB/IMU board in the body. The design files are not public. Assembled boards come through the project's community, or you design your own to the published interface.",
        "cmd": "docs/hardware/INTERFACE-CN.md",
        "where": "computer"
       },
       {
        "text": "Order the rest: Orange Pi Zero 3W with 4 GB, a memory card of 16 GB or more, the IMX219 camera, the 8 by 8 distance sensor, two microphone capsules, a small speaker, the battery and a balance charger, bearings, M2 screws, and the three-wire cable between the two boards.",
        "where": "desk"
       },
       {
        "text": "Buy the cable that matches your boards' sockets. The newer kit needs a reversed XH2.54 three-pin cable. This is the part people get wrong.",
        "cmd": "site/content/assembly.md",
        "where": "computer"
       },
       {
        "text": "Start printing. The print project is for Bambu Studio: PETG for the shell, TPU for the soft parts.",
        "cmd": "hardware/print/README.md",
        "where": "computer"
       },
       {
        "text": "Prepare the computer side: balenaEtcher for the memory card, and the Python packages the workbench needs.",
        "cmd": "pip install pyserial mujoco numpy Pillow",
        "where": "computer"
       }
      ],
      "check": "Every row in the parts list is ticked, and the cable you bought matches the sockets on the boards you have.",
      "stuck": [
       {
        "if": "You cannot get the two boards",
        "then": "Ask on the project's issue tracker. Until you have them, stay on the earlier stages: every episode format works without the robot."
       },
       {
        "if": "The cost is more than you want to spend",
        "then": "Do not spend it. The concept's first three rungs are complete ways to make the show."
       },
       {
        "if": "You are tempted by the cheaper 2S version",
        "then": "Read the tutorial's section on it first. It needs a resistor changed and two sockets soldered in reverse, and it cannot sit down yet."
       }
      ],
      "kb": [
       "doc-bom",
       "duckbuddy-robot",
       "servos-joints",
       "hat-board",
       "pdb-imu-board",
       "printed-parts",
       "battery-charging",
       "pdb-hat-cable"
      ],
      "links": [
       {
        "label": "Parts list (Chinese)",
        "href": "site/content/bom.md"
       },
       {
        "label": "Printing notes",
        "href": "hardware/print/README.md"
       },
       {
        "label": "Board interface (Chinese)",
        "href": "docs/hardware/INTERFACE-CN.md"
       },
       {
        "label": "DuckBuddy on GitHub",
        "href": "https://github.com/Animan-AI/DuckBuddy"
       }
      ]
     },
     {
      "id": "assemble",
      "title": "Assemble the boards and check the wiring",
      "goal": "Both boards are mounted and wired, and the three wires between them are verified with a multimeter before any power is connected.",
      "time": "Half a day",
      "cost": "None beyond the parts",
      "needs": [
       "A multimeter with a continuity beeper",
       "A soldering iron for the microphones, speaker and battery lead",
       "Hot glue for the fan"
      ],
      "why": "A wrong cable between the two boards puts battery voltage where data should be. Checking three wires with a beeper takes two minutes and is the one check in the whole build that protects the electronics.",
      "do": [
       {
        "text": "Follow the assembly guide's photos. Connect the servo leads to the body board before mounting it: the sockets are hard to reach afterwards.",
        "cmd": "site/content/assembly.md",
        "where": "computer"
       },
       {
        "text": "Mount the body board on its four holes. The two large holes take the silicone rings and the 2.6 by 8 screws; the two small ones take a printed washer underneath and the M1.8 by 8 screws. Stop turning when the screw is snug: the rings must stay springy.",
        "where": "desk"
       },
       {
        "text": "Mount the body board the way round the photo shows. Its motion sensor decides which way is up, and a board turned by 90 degrees gives a duck that cannot balance.",
        "where": "desk"
       },
       {
        "text": "Stack the HAT on the Orange Pi. Plug in the fan, the distance sensor, the left microphone on J7, the right microphone on J8 and the speaker on J6.",
        "where": "desk"
       },
       {
        "text": "Before any power: with the battery unplugged and the cable out of both boards, beep each of the three wires. On the boards the pairing must be ground to ground, battery to battery, data to data. Trust the beeper over the wire colours and over the word 'reversed' on a listing.",
        "where": "desk"
       },
       {
        "text": "Fit the boards into the head on the printed standoffs and leave slack in every wire. The head has to turn and nod without pulling a cable tight.",
        "where": "desk"
       },
       {
        "text": "Check the battery against the servos one more time, 3S for HL-2915, then connect it.",
        "where": "desk"
       }
      ],
      "check": "With the battery connected, the HAT's 5V PWR light is on and the Orange Pi starts.",
      "stuck": [
       {
        "if": "The light stays off",
        "then": "Unplug the battery at once and beep the three wires again."
       },
       {
        "if": "You have the older PH2.0 boards",
        "then": "They use a straight cable, not a reversed one. The assembly guide has a table for both."
       },
       {
        "if": "You are building the 2S version",
        "then": "Stop and read the tutorial's HD-1910 section first. A 3S battery on that version destroys the servos."
       }
      ],
      "kb": [
       "doc-assembly",
       "pdb-hat-cable",
       "hat-board",
       "pdb-imu-board",
       "sensors-audio",
       "battery-charging"
      ],
      "links": [
       {
        "label": "Assembly guide (Chinese)",
        "href": "site/content/assembly.md"
       }
      ]
     },
     {
      "id": "flash-boot",
      "title": "Flash the system card and get him on the network",
      "goal": "The robot is on your Wi-Fi and your computer can log in to it without a password.",
      "time": "1 hour",
      "cost": "None",
      "needs": [
       "The r8 system image, about 9.5 GB",
       "balenaEtcher",
       "2.4 GHz Wi-Fi",
       "A phone that can show its Wi-Fi as a QR code"
      ],
      "why": "The image has every service installed. After this step the workbench, the phone page and the assistant tools can all reach the robot. At this point he still answers to 豆豆 (Doudou), the example duck; he becomes Buck in a later step.",
      "do": [
       {
        "text": "Download the r8 image and its checksum file from the project's releases, and unpack the .7z with 7-Zip.",
        "cmd": "https://github.com/Animan-AI/DuckBuddy/releases/tag/opi-image-r8",
        "where": "browser"
       },
       {
        "text": "Check that the download is intact. Compare the result with the .sha256 file; continue only if they match exactly.",
        "cmd": "Get-FileHash .\\DuckBuddy-opizero3w-trixie-*.img -Algorithm SHA256",
        "where": "computer"
       },
       {
        "text": "Flash the card with balenaEtcher: choose the image, choose the card, Flash. Look at the size before you choose the target, so it is the card and not another drive.",
        "where": "computer"
       },
       {
        "text": "When Windows offers to format the card, press Cancel. The card holds Linux, which Windows cannot read; formatting would undo the flash.",
        "where": "computer"
       },
       {
        "text": "Put the card in the Orange Pi and connect the battery. The first start takes 2 to 3 minutes and may restart once. He lies limp on the table; that is correct.",
        "where": "robot"
       },
       {
        "text": "Join Wi-Fi by voice. Say 「豆豆，扫码」 (Doudou, scan the code), wait for the prompt, and hold your phone's Wi-Fi QR code 20 to 30 cm from the camera. He reads his address aloud.",
        "where": "robot"
       },
       {
        "text": "Log in for the first time. The password is orangepi on every robot, so change it immediately.",
        "cmd": "ssh orangepi@duck-XXXX.local",
        "where": "computer"
       },
       {
        "text": "Change the password.",
        "cmd": "passwd",
        "where": "robot"
       },
       {
        "text": "Make a key on your computer if you do not have one.",
        "cmd": "ssh-keygen -t ed25519",
        "where": "computer"
       },
       {
        "text": "Put your public key on the robot. This asks for the robot's password once.",
        "cmd": "Get-Content \"$env:USERPROFILE\\.ssh\\id_ed25519.pub\" | ssh orangepi@duck-XXXX.local 'umask 077; mkdir -p ~/.ssh; cat >> ~/.ssh/authorized_keys; chmod 700 ~/.ssh; chmod 600 ~/.ssh/authorized_keys'",
        "where": "computer"
       },
       {
        "text": "Confirm that login works with no password.",
        "cmd": "ssh -o BatchMode=yes orangepi@duck-XXXX.local hostname",
        "where": "computer"
       }
      ],
      "check": "The last command prints the robot's name without asking for a password.",
      "stuck": [
       {
        "if": "The name duck-XXXX.local does not answer",
        "then": "Use the address he read aloud, or find a device starting with duck- in your router's list."
       },
       {
        "if": "Joining Wi-Fi by voice fails",
        "then": "Connect a mini HDMI screen and a USB keyboard, log in as orangepi, and run: sudo nmtui"
       },
       {
        "if": "After a re-flash, ssh warns that the host identification has changed",
        "then": "Confirm it is the robot you just flashed, then run: ssh-keygen -R <the address>"
       }
      ],
      "kb": [
       "image-first-boot",
       "ext-image-releases",
       "ext-balena-etcher",
       "orange-pi",
       "visiond"
      ],
      "links": [
       {
        "label": "Beginner tutorial, steps 1 to 3 (Chinese)",
        "href": "site/content/tutorial.md"
       },
       {
        "label": "The r8 image",
        "href": "https://github.com/Animan-AI/DuckBuddy/releases/tag/opi-image-r8"
       }
      ]
     },
     {
      "id": "bring-up",
      "title": "Test the boards, map the joints, set the zero pose",
      "goal": "All six board tests pass, every servo is matched to its joint, and he stands by himself in the home pose.",
      "time": "2 to 3 hours. The zero pose alone takes 30 to 60 minutes",
      "cost": "None",
      "needs": [
       "The workbench, a web tool that runs on your computer",
       "Patience: this step decides whether he can stand"
      ],
      "why": "The software has to know which servo sits in which joint, which way each one turns, and where zero is. Nothing after this works until it is right, and a careful hour here saves many later.",
      "do": [
       {
        "text": "Start the workbench from the repository folder.",
        "cmd": "python tools/bringup/app.py --host orangepi@duck-XXXX.local",
        "where": "computer"
       },
       {
        "text": "Open it. The red 'release all' button at the top right is always safe to press: use it first if a servo moves wildly, gets hot or smells.",
        "cmd": "http://localhost:8780",
        "where": "browser"
       },
       {
        "text": "Run the six tests on the whole-robot tab: servo bus, motion sensor, microphones, speaker, distance sensor, camera. All six must pass. Export the report and keep it.",
        "where": "browser"
       },
       {
        "text": "Map the joints. Lay him on his back with legs and head free. The tool wiggles one servo at a time by 8 degrees; click the joint you see moving. The beak counts as a joint. Then run the left and right comparison.",
        "where": "browser"
       },
       {
        "text": "Choose 'write the configuration without changing IDs'. The tool backs up first.",
        "where": "browser"
       },
       {
        "text": "Close the workbench with Ctrl and C and start it again with the same command. It only reads the new mapping at start-up; skip this and the next page writes the old values back.",
        "where": "computer"
       },
       {
        "text": "Start robotd from the overview tab, open the zero-pose tab and begin. Bend each joint by hand in the direction the picture shows; the model must turn the same way. Reverse any that does not.",
        "where": "browser"
       },
       {
        "text": "Set him in the zero pose: legs straight, head level, beak fully closed. Set all to zero, then write the configuration.",
        "where": "browser"
       },
       {
        "text": "Hold him and press 'write and go home'. He powers up into a standing pose. Put him on the table and nudge any joint that is off by half a degree at a time.",
        "where": "browser"
       }
      ],
      "check": "He stands in the home pose on a table by himself with both feet flat, and the servo bus test passes again afterwards.",
      "stuck": [
       {
        "if": "The bus, motion sensor, microphones and distance sensor all fail together",
        "then": "The HAT's 3.3 V supply is missing. Power off and check whether the two small regulators, U5 and U7, are fitted the right way round."
       },
       {
        "if": "Every servo ID answers with ff ff 00",
        "then": "Beep the three wires between the two boards again."
       },
       {
        "if": "Only the motion sensor is silent",
        "then": "It has no firmware yet. Flash it from the workbench's firmware tab, with an ST-Link."
       },
       {
        "if": "A joint reads close to 0 or 4095 at the zero pose",
        "then": "Stop robotd, select that servo on the servo tab and press 'set current position as middle', then redo that joint."
       }
      ],
      "kb": [
       "bringup-workbench",
       "calibration",
       "imu-firmware",
       "doc-tutorial",
       "servos-joints"
      ],
      "links": [
       {
        "label": "Beginner tutorial, steps 4 to 7 (Chinese)",
        "href": "site/content/tutorial.md"
       },
       {
        "label": "The workbench's own notes",
        "href": "tools/bringup/README.md"
       }
      ]
     },
     {
      "id": "first-walk",
      "title": "Turn on the services and walk him",
      "goal": "The robot's services run at start-up, and he stands and walks under the gamepad.",
      "time": "1 hour",
      "cost": "A Bluetooth gamepad in Xbox mode, if you do not have one",
      "needs": [
       "A flat floor that is not slippery, with a metre clear all round",
       "A charged battery, and a second one if you can: one lasts about half an hour"
      ],
      "why": "Until now every service has been off so that calibration could have the servos to itself. This turns on the control loop, the life layer, hearing, sight and the phone page. It is also the first time he can fall, so the safety rules belong to this step.",
      "do": [
       {
        "text": "Hold him. In the workbench's overview, choose 'enable whole-robot services'. Or do it from a shell on the robot.",
        "cmd": "duck-services on",
        "where": "robot"
       },
       {
        "text": "Check that everything started.",
        "cmd": "duck-services status",
        "where": "robot"
       },
       {
        "text": "Pair the gamepad: put it in Xbox mode with the light flashing fast, then press 'pair new gamepad' in the workbench. Afterwards the Home button reconnects it.",
        "where": "browser"
       },
       {
        "text": "Hold him and press Start once. This enables walking and may power him up to standing.",
        "where": "robot"
       },
       {
        "text": "Set him on the floor. Push the left stick gently to walk, at most 0.2 metres a second; the right stick turns him.",
        "where": "robot"
       },
       {
        "text": "Try standing by voice while holding him: 「豆豆，站起来」 (Doudou, stand up).",
        "where": "robot"
       },
       {
        "text": "Learn the stop: press 'release all' in the workbench, then unplug the battery. To shut down properly, hold Select for 2 seconds or run sudo poweroff, wait until he stops responding, then unplug.",
        "cmd": "sudo poweroff",
        "where": "robot"
       }
      ],
      "check": "He walks one metre forward on the floor and stops when you let go of the stick.",
      "stuck": [
       {
        "if": "He stops answering the stick after a while",
        "then": "His head servos reached 70 degrees and he is resting. He starts again below 45 degrees. This is the guard working."
       },
       {
        "if": "The battery is refused at start-up",
        "then": "The number of cells does not match the servo model, or the charge is too low."
       },
       {
        "if": "The gamepad will not connect",
        "then": "Check it is in Xbox mode, remove the pairing and pair again."
       },
       {
        "if": "You need to recalibrate",
        "then": "Lay him down, run duck-services off, then use the workbench."
       }
      ],
      "kb": [
       "duck-services",
       "padd-gamepad",
       "robotd",
       "lifed",
       "battery-charging"
      ],
      "links": [
       {
        "label": "Beginner tutorial, steps 8 and 9 (Chinese)",
        "href": "site/content/tutorial.md"
       }
      ]
     },
     {
      "id": "become-buck",
      "title": "Turn the robot into Buck",
      "goal": "The robot loads Buck's persona, answers to 巴克, has a language model, and replies in duck-speak.",
      "time": "1 hour",
      "cost": "An API key from a language model provider. The image's default provider and its prices are listed on the robot's own settings panel; check them there",
      "needs": [
       "The Duck Manual's character chapter, which writes the persona file",
       "The Python packages markdown and pymdown-extensions, to build the manual"
      ],
      "why": "The code is the same for every duck; one file says who this one is. Buck's file carries his character and the whole Quackish word list, spelled the way a language model has to write it for the robot to quack it correctly. His hearing is tuned for Mandarin, so he needs a Chinese call-name: 巴克, said like 'Bah-kuh'.",
      "do": [
       {
        "text": "Build the project site, which includes the Duck Manual.",
        "cmd": "python site/build.py",
        "where": "computer"
       },
       {
        "text": "Open the manual and go to chapter 3. Set 'Words he knows so far' to match his rung on the skill ladder (the four starting phrases, unless he has unlocked more), leave the field for alternative spellings of his name empty, and download persona.json.",
        "cmd": "site/_site/duck-builder.html",
        "where": "browser"
       },
       {
        "text": "Make the folders on the robot.",
        "cmd": "ssh orangepi@duck-XXXX.local 'mkdir -p ~/persona ~/.config/duck'",
        "where": "computer"
       },
       {
        "text": "Copy the loader and the example, then Buck's file.",
        "cmd": "scp tools/persona/persona.py tools/persona/example.json orangepi@duck-XXXX.local:persona/",
        "where": "computer"
       },
       {
        "text": "Copy Buck's persona into place.",
        "cmd": "scp persona.json orangepi@duck-XXXX.local:.config/duck/persona.json",
        "where": "computer"
       },
       {
        "text": "Restart the three services that read it.",
        "cmd": "systemctl --user restart lifed-dev voiced-dev duckweb-dev",
        "where": "robot"
       },
       {
        "text": "Confirm which persona was loaded. The log prints the name and the file.",
        "cmd": "tail -n 30 ~/robot/recs/lifed-service.log",
        "where": "robot"
       },
       {
        "text": "Open his phone page, expand the panel 「大模型与声音」 (model and voice), choose a provider and save your API key.",
        "cmd": "http://<robot-ip>:8088/",
        "where": "phone"
       },
       {
        "text": "Make sure he speaks in quacks and not in a human voice: say 「巴克，切换到鸭语」 (Buck, switch to duck-speak), or use the switch on the page.",
        "where": "robot"
       },
       {
        "text": "Type a question into the page's text box. His reply appears with its meaning beside it.",
        "where": "phone"
       }
      ],
      "check": "The log names 巴克, and a typed question gets a quack with a meaning shown on his phone page.",
      "stuck": [
       {
        "if": "A service does not start after copying the persona",
        "then": "The loader refuses any field name it does not know. Read the service's log; it names the field."
       },
       {
        "if": "The page reports 401",
        "then": "The provider or the key is wrong. 429 means the provider's rate limit."
       },
       {
        "if": "He does not respond to his name",
        "then": "See what the recogniser wrote with: tail -n 30 ~/robot/recs/voiced-service.log. Do not add alternative spellings yet: the loader has a bug that splits them into single characters. The knowledge base entry on the persona file explains it."
       },
       {
        "if": "The phone page has no model panel",
        "then": "That panel is part of the r8 image. An older image needs updating."
       },
       {
        "if": "He has unlocked more words since you installed the file",
        "then": "The word list he is given is inside the persona file. Download it again from the manual at the new level, copy it over and restart the three services."
       }
      ],
      "kb": [
       "persona-file",
       "persona-for-buck",
       "model-voice-settings",
       "speech-recognition-limits",
       "duckweb",
       "duck-manual"
      ],
      "links": [
       {
        "label": "The Duck Manual's source",
        "href": "site/content/duck-builder.html"
       },
       {
        "label": "Persona notes (Chinese)",
        "href": "tools/persona/README.md"
       }
      ]
     }
    ]
   },
   {
    "id": "assistants",
    "title": "Let Codex and Claude talk to the robot",
    "intro": "Two routes exist. Through the tool server an assistant makes Buck move and speak. Through his phone page an assistant talks to him and reads his answer. Together they are a full conversation. Both need the working robot from the last stage.",
    "steps": [
     {
      "id": "say-tool",
      "title": "Install the tool server with the say tool",
      "rung": 2,
      "goal": "An assistant can ask for Buck's status, make him nod, and have him say a phrase by its ID.",
      "time": "1 hour",
      "cost": "None",
      "needs": [
       "Password-free ssh to the robot",
       "Claude Code, Codex, or any assistant that can use MCP tool servers"
      ],
      "why": "This replaces the human relay. The tool only accepts IDs from the word file, so an assistant cannot invent a quack, and it returns the caption with every line. The robot keeps all its own safety rules; the server only asks. The say tool's tests pass on a computer; it has not yet been run on a robot.",
      "do": [
       {
        "text": "On your computer, download the packages the server needs, built for the robot's processor. The robot's own downloads are too slow.",
        "cmd": "pip download --dest wheels --platform manylinux2014_aarch64 --platform manylinux_2_17_aarch64 --platform manylinux_2_28_aarch64 --platform any --python-version 3.13 --implementation cp --only-binary=:all: \"mcp==1.10.1\" \"pydantic>=2.11,<2.12\"",
        "where": "computer"
       },
       {
        "text": "Copy the packages and the server to the robot. This install lives outside the repository, so also copy buck/quackish.json beside the server; a checkout reads that file itself and does not need the copy.",
        "cmd": "scp -r wheels tools/duck-mcp/server.py buck/quackish.json orangepi@duck-XXXX.local:duck-mcp/",
        "where": "computer"
       },
       {
        "text": "Install the packages into their own environment on the robot.",
        "cmd": "ssh orangepi@duck-XXXX.local 'cd ~/duck-mcp && python3 -m venv .venv && .venv/bin/pip install --no-index --find-links wheels \"mcp==1.10.1\" \"pydantic>=2.11,<2.12\"'",
        "where": "computer"
       },
       {
        "text": "For Claude Code: copy the example connection file to .mcp.json at the repository root and replace ROBOT-ADDRESS with the robot's name or address. Restart Claude Code in the repository and approve the server when asked.",
        "cmd": "buck/systems/mcp.example.json",
        "where": "computer"
       },
       {
        "text": "For Codex or any other assistant: add a tool server with the same command and arguments in that assistant's own settings.",
        "cmd": "ssh orangepi@duck-XXXX.local \"~/duck-mcp/.venv/bin/python -W ignore ~/duck-mcp/server.py\"",
        "where": "computer"
       },
       {
        "text": "Stand Buck up yourself. No tool turns the motors on or makes him stand; a person does that.",
        "where": "robot"
       },
       {
        "text": "Ask the assistant: call status; if can_gesture is true, nod once, then say hello. The say tool answers with the caption.",
        "where": "computer"
       },
       {
        "text": "Record the turn. A line that was sent is not a line that was heard: record robot_sent until you heard it yourself, then robot_heard.",
        "cmd": "python buck/buck.py say hello --played robot_heard --session first-tool-call",
        "where": "computer"
       },
       {
        "text": "Run the rung's test three times. When it passes, mark it. This unlocks the thirteen everyday phrases.",
        "cmd": "python buck/buck.py skill 2 works",
        "where": "computer"
       }
      ],
      "check": "He nods on request three times in a row while standing, and says hello with the caption returned to the assistant.",
      "stuck": [
       {
        "if": "A gesture is refused",
        "then": "The refusal says why: not standing, a servo at 67 degrees or more, or a battery under 10.8 V. Fix that; do not retry in a loop."
       },
       {
        "if": "say reports that there is no word file",
        "then": "From a checkout the server reads buck/quackish.json itself. If this server was copied out of the repository, put that file beside server.py."
       },
       {
        "if": "say reports sent: false with a reason from the robot",
        "then": "The control loop refused the line. Read the reason, and check the robot's log before sending it again."
       },
       {
        "if": "After changing the word file, the robot says old words",
        "then": "A checkout already reads buck/quackish.json. A server installed on its own still uses the file beside it, so replace that copy."
       }
      ],
      "kb": [
       "duck-mcp",
       "say-tool",
       "assistant-connection",
       "skills-ladder"
      ],
      "links": [
       {
        "label": "The tool server's notes",
        "href": "tools/duck-mcp/README.md"
       },
       {
        "label": "The example connection file",
        "href": "buck/systems/mcp.example.json"
       },
       {
        "label": "The Model Context Protocol",
        "href": "https://modelcontextprotocol.io"
       }
      ]
     },
     {
      "id": "name",
      "title": "Have him answer to his name",
      "rung": 3,
      "goal": "Called from across the room, Buck turns towards you and answers.",
      "time": "30 minutes",
      "cost": "None",
      "needs": [
       "A quiet room",
       "Two metres of space"
      ],
      "why": "His hearing has no wake word: his name in a sentence is the call. Two microphones tell him which side the voice came from, so he turns to whoever spoke. This is the first skill an audience sees him do with nobody touching anything.",
      "do": [
       {
        "text": "Write the test first.",
        "cmd": "python buck/buck.py skill 3 trying --test \"He turns to his name four times out of five from two metres\"",
        "where": "computer"
       },
       {
        "text": "Stand two metres away, to one side, and say 「巴克」 (Buck) in a normal voice. Do it five times from different sides and tally the results.",
        "where": "robot"
       },
       {
        "text": "Read what the recogniser wrote each time.",
        "cmd": "tail -n 30 ~/robot/recs/voiced-service.log",
        "where": "robot"
       },
       {
        "text": "If it reliably writes the same wrong word, that word belongs in the persona's list of mis-hearings. Read the knowledge base entry on the persona file before adding it: the loader currently splits that list into single characters.",
        "where": "computer"
       },
       {
        "text": "Log the tally and mark the rung if the test passed.",
        "cmd": "python buck/buck.py log \"called his name from two metres\" \"four of five\" --kept",
        "where": "computer"
       }
      ],
      "check": "He turns to his name four times out of five from two metres.",
      "stuck": [
       {
        "if": "He ignores short English phrases",
        "then": "That is expected. Short transcripts with no Chinese are dropped as noise, apart from a few words such as hello, hi and bye. Use his Chinese name, or type on his phone page."
       },
       {
        "if": "He hears his name in other people's speech",
        "then": "Check the persona's list of mis-hearings for single characters and remove them."
       },
       {
        "if": "The room is noisy",
        "then": "The project lists noisy rooms as planned work. Test in a quiet one."
       }
      ],
      "kb": [
       "voiced",
       "speech-recognition-limits",
       "persona-file"
      ],
      "links": [
       {
        "label": "The hearing filter",
        "href": "tools/voiced/hearing.py"
       }
      ]
     },
     {
      "id": "typed-conversation",
      "title": "Hold a typed conversation, and caption it automatically",
      "rung": 4,
      "goal": "Ten typed questions get ten replies that are made only of words in the word file, each captioned by lookup.",
      "time": "1 hour",
      "cost": "A few model calls on your API key",
      "needs": [
       "Buck's persona and a configured language model, from the step on turning the robot into Buck"
      ],
      "why": "This is the first time Buck decides for himself: the robot's language model, loaded with his character, writes the reply. The reply is text before it is sound, so the caption is a lookup on that text. Listening is never involved. How faithfully a model keeps to the word list is the open question this step answers.",
      "do": [
       {
        "text": "Type a question into the text box on his phone page. His reply appears with a meaning.",
        "cmd": "http://<robot-ip>:8088/",
        "where": "phone"
       },
       {
        "text": "From a program, send a line. The answer to this call only says whether the line was taken; it is not his reply.",
        "cmd": "curl -X POST http://<robot-ip>:8088/api/say -H \"Content-Type: application/json\" -d \"{\\\"text\\\": \\\"你好\\\"}\"",
        "where": "computer"
       },
       {
        "text": "Read his reply from the state: look for the last entry of life.dialog whose speaker is the duck.",
        "cmd": "curl http://<robot-ip>:8088/api/state",
        "where": "computer"
       },
       {
        "text": "Caption what he was told to say. Paste the characters of his reply; the tool turns them back into quacks and looks each one up. A reply it refuses has left the word list.",
        "cmd": "python buck/buck.py caption --from-model \"嘎！嘎读嘟！\"",
        "where": "computer"
       },
       {
        "text": "Ask ten questions and keep a tally: how many replies were entirely Quackish?",
        "where": "computer"
       },
       {
        "text": "Record the good exchanges. This time the reply is his own.",
        "cmd": "python buck/buck.py say intro --chosen-by buck --played robot_heard --rehearse",
        "where": "computer"
       },
       {
        "text": "When ten of ten resolve, mark the rung. This unlocks the 40 root words.",
        "cmd": "python buck/buck.py skill 4 works",
        "where": "computer"
       }
      ],
      "check": "Ten typed questions get ten replies made only of words in the word file.",
      "stuck": [
       {
        "if": "The model drifts outside the word list",
        "then": "Add two or three example replies to the persona's examples, or shorten the list it is given. For anything public, use the say tool, which cannot drift."
       },
       {
        "if": "He answers in a human voice",
        "then": "Switch him back to duck-speak on the phone page."
       },
       {
        "if": "The meaning on his phone page differs from the tool's caption",
        "then": "The page shows what the model said it meant; the tool shows what the quacks mean in the word file. Publish the tool's caption."
       },
       {
        "if": "Someone else on your network could type to him",
        "then": "They can: the phone page has no login. Keep the robot off shared and public networks."
       }
      ],
      "kb": [
       "duckweb-say-route",
       "duckbrain",
       "persona-for-buck",
       "translator",
       "captions"
      ],
      "links": [
       {
        "label": "The phone page's source",
        "href": "tools/duckweb/duckweb.py"
       }
      ]
     },
     {
      "id": "look-and-react",
      "title": "Have him look at a thing and react",
      "rung": 5,
      "goal": "Buck is shown an object, looks at it, and reacts in Quackish.",
      "time": "45 minutes",
      "cost": "Model calls that include a photo cost more than text ones. Check your provider",
      "needs": [
       "A model that accepts images, configured on his phone page",
       "Three objects that look different from each other"
      ],
      "why": "This is the skill his paid work rests on: a product comes to the duck and he reacts to it. The camera takes a photo and the online model answers, so it only works with a network.",
      "do": [
       {
        "text": "Write the test first.",
        "cmd": "python buck/buck.py skill 5 trying --test \"He reacts to three different objects held in front of him\"",
        "where": "computer"
       },
       {
        "text": "Take a photo from his phone page first, to see what the camera sees and how close an object needs to be.",
        "cmd": "http://<robot-ip>:8088/",
        "where": "phone"
       },
       {
        "text": "Hold an object in front of his face and ask him what it is, in Chinese and with his name first, for example 「巴克，这是什么？」 (Buck, what is this?). The exact wording the robot accepts is in the life layer's source; check there if this one is not taken.",
        "where": "robot"
       },
       {
        "text": "Caption his reply the same way as in the typed conversation.",
        "cmd": "python buck/buck.py caption --from-model \"<his reply>\"",
        "where": "computer"
       },
       {
        "text": "Repeat with the other two objects, then log the result.",
        "cmd": "python buck/buck.py log \"showed him three objects\" \"reacted to all three\" --kept",
        "where": "computer"
       }
      ],
      "check": "He reacts to three different objects held in front of him.",
      "stuck": [
       {
        "if": "Nothing happens",
        "then": "The model may not accept images, or the network is down. Type a plain question first to confirm the model answers at all."
       },
       {
        "if": "The camera reports that it is busy",
        "then": "The sight service holds the camera while it runs. That is normal outside the workbench tests."
       },
       {
        "if": "His reaction is long",
        "then": "The reply format keeps each line short by design. A reaction is one or two quacks."
       }
      ],
      "kb": [
       "visiond",
       "duckbrain",
       "model-voice-settings",
       "lifed"
      ],
      "links": [
       {
        "label": "The life layer",
        "href": "tools/lifed/lifed.py"
       }
      ]
     },
     {
      "id": "spoken-route",
      "title": "Walk a short spoken route",
      "rung": 6,
      "goal": "Buck hears a string of moves and does them one after another.",
      "time": "1 hour",
      "cost": "None",
      "needs": [
       "A clear floor, two metres square",
       "A person beside him, ready to catch"
      ],
      "why": "The mission layer turns one sentence into steps and checks each step before starting the next. The project lists walking a spoken route on the robot as still being tested, so expect to learn more about its limits than about Buck.",
      "do": [
       {
        "text": "Write the test first.",
        "cmd": "python buck/buck.py skill 6 trying --test \"He finishes a three-move route twice on a clear floor\"",
        "where": "computer"
       },
       {
        "text": "On his phone page, set missions to dry run. He plans and reports the route without moving.",
        "cmd": "http://<robot-ip>:8088/",
        "where": "phone"
       },
       {
        "text": "Say a route with his name first, for example 「巴克，往前走一米，左转，最后坐下」 (Buck, walk forward one metre, turn left, then sit down). Read the plan on the page.",
        "where": "robot"
       },
       {
        "text": "Switch missions to real, set him on the clear floor, crouch beside him and say the same route.",
        "where": "robot"
       },
       {
        "text": "Run it twice. Log what he did and where he stopped.",
        "cmd": "python buck/buck.py log \"three-move route\" \"finished once, stopped at the turn once\" --went-back",
        "where": "computer"
       },
       {
        "text": "When it passes twice, mark the rung. This unlocks all 80 words.",
        "cmd": "python buck/buck.py skill 6 works",
        "where": "computer"
       }
      ],
      "check": "He finishes a three-move route twice on a clear floor.",
      "stuck": [
       {
        "if": "He asks a question back",
        "then": "The route was not understood for certain. The mission layer asks and does not guess. Say it more simply."
       },
       {
        "if": "He stops partway",
        "then": "A step did not check out against his own measurement of where he is. A single step is limited to 1.5 metres; keep the moves short."
       },
       {
        "if": "It is unreliable",
        "then": "Return to the last rung that works. The concept says so, and an honest attempt is an episode."
       }
      ],
      "kb": [
       "missions",
       "lifed",
       "robotd",
       "duckweb"
      ],
      "links": [
       {
        "label": "The mission layer",
        "href": "tools/lifed/mission.py"
       }
      ]
     }
    ]
   },
   {
    "id": "show",
    "title": "Make the show and take the first job",
    "intro": "These steps work at any rung. Start them as soon as you have one conversation worth showing; do not wait for the robot.",
    "steps": [
     {
      "id": "first-clip",
      "title": "Publish the first clip",
      "goal": "One short vertical clip is public: a question, Buck's quack, its caption, a reaction and one follow-up.",
      "time": "2 hours for the first one",
      "cost": "None",
      "needs": [
       "One conversation you have already recorded",
       "An account on one short-video platform"
      ],
      "why": "The concept's starting choices are short vertical video, because replying to a comment with a video is built in there, and one clip a week. They are choices to change once real viewers show what they like.",
      "do": [
       {
        "text": "Pick one exchange from the transcript. One question is enough for an episode.",
        "cmd": "buck/transcript.jsonl",
        "where": "computer"
       },
       {
        "text": "Lay out the shots: the question with the speaker's name, Buck's quack, the caption, your reaction, one follow-up and his second reply. Keep it under 30 seconds.",
        "where": "desk"
       },
       {
        "text": "Show both meters, skills unlocked and the studio fund, even at zero. A bar that has not moved is still a reason to come back.",
        "where": "desk"
       },
       {
        "text": "Put the caption on screen for as long as the quack lasts, large enough to read on a phone with the sound off. Put any joke on a separate card.",
        "where": "computer"
       },
       {
        "text": "Say what it is: a reply you chose is assisted, and a screen rehearsal is a rehearsal. One line of text in the clip or its description is enough.",
        "where": "computer"
       },
       {
        "text": "Close by asking for one question for next time. Publish.",
        "where": "phone"
       },
       {
        "text": "Put the clip's address in the site settings, so the public site points viewers at it.",
        "cmd": "buck/site.json",
        "where": "computer"
       },
       {
        "text": "Build.",
        "cmd": "python buck/buck.py build",
        "where": "computer"
       }
      ],
      "check": "A stranger who sees the clip with the sound off can tell you what Buck said.",
      "stuck": [
       {
        "if": "It takes all day",
        "then": "Cut the format down: question, quack, caption. The reaction and the follow-up can wait for episode two."
       },
       {
        "if": "You are not sure what is funny",
        "then": "The humour is timing, your reaction and his seriousness. The caption always tells the truth."
       },
       {
        "if": "Nobody comments",
        "then": "Ask a friend for the first question and label it. The log already works with one viewer."
       }
      ],
      "kb": [
       "episode-formats",
       "captions",
       "honesty-rules",
       "public-site"
      ],
      "links": [
       {
        "label": "Making the conversations the show, in the concept",
        "href": "final_duck_concept.md"
       }
      ]
     },
     {
      "id": "weekly",
      "title": "Settle into a weekly rhythm",
      "goal": "One clip a week, each answering one comment and changing one thing.",
      "time": "2 to 3 hours a week",
      "cost": "None",
      "needs": [
       "At least one viewer who leaves comments"
      ],
      "why": "A rhythm people can predict matters more than any single clip. Each week is one turn of the session loop with an audience attached: one comment, one change, one line in the log.",
      "do": [
       {
        "text": "Choose one comment to answer. Keep private details out, and record it under the viewer's public name.",
        "cmd": "python buck/buck.py hear viewer \"<the comment>\" --session episode-02",
        "where": "computer"
       },
       {
        "text": "Choose the format for the week from the seven in the knowledge base: Ask Buck, Teach Buck One Thing, Buck Tries Again, Guess the Quack, Workshop Meeting, One Small Job, Closing Time.",
        "where": "desk"
       },
       {
        "text": "Choose the one change, with its test, as in the session loop.",
        "where": "desk"
       },
       {
        "text": "Record Buck's reply, film, and publish.",
        "cmd": "python buck/buck.py say <ids> --session episode-02",
        "where": "computer"
       },
       {
        "text": "Log the session and build, so the site's meters and log are current.",
        "cmd": "python buck/buck.py build",
        "where": "computer"
       },
       {
        "text": "Every few weeks, read the log from the top. It tells you which changes the audience noticed.",
        "cmd": "buck/skills.md",
        "where": "computer"
       }
      ],
      "check": "Three weeks in a row have a clip, a logged change and an updated conversation log.",
      "stuck": [
       {
        "if": "A week has a new skill and no income",
        "then": "That is a good week. The fund can sit at zero for as long as it needs to."
       },
       {
        "if": "A week goes badly",
        "then": "Publish Buck Tries Again. An honest failure is a format, not a gap."
       },
       {
        "if": "It stops being fun",
        "then": "Shorten the sessions. They should end while you still want another."
       }
      ],
      "kb": [
       "episode-formats",
       "skills-ladder",
       "conversation-log",
       "studio-fund"
      ],
      "links": [
       {
        "label": "Buck's notebook",
        "href": "buck/skills.md"
       }
      ]
     },
     {
      "id": "site-online",
      "title": "Put the public site online",
      "goal": "The public site is reachable from a phone, with the current conversations and meters.",
      "time": "1 hour",
      "cost": "None on a free static host",
      "needs": [
       "A place to host static files"
      ],
      "why": "The folder buck/web is the whole site: one page, a few scripts, no server and no database. Any host that serves files will do. The private parts, the job list and the fund's entries, are never written into it.",
      "do": [
       {
        "text": "Build, so the site's data is current.",
        "cmd": "python buck/buck.py build",
        "where": "computer"
       },
       {
        "text": "Look at it the way a host will serve it, on a local address.",
        "cmd": "python -m http.server 8000 --directory buck/web",
        "where": "computer"
       },
       {
        "text": "Open it, and open it on your phone at your computer's address on the same Wi-Fi.",
        "cmd": "http://localhost:8000",
        "where": "browser"
       },
       {
        "text": "Read the page's data file once before publishing. Everything in it becomes public.",
        "cmd": "buck/web/assets/data.js",
        "where": "computer"
       },
       {
        "text": "Upload the contents of buck/web to your host. If you use GitHub Pages, use a repository of your own: this checkout's remote is the upstream DuckBuddy project, which is not yours to publish to.",
        "cmd": "https://pages.github.com",
        "where": "browser"
       },
       {
        "text": "Fill in the site settings you want public: the clip address, and a contact address only if you want requests there. Empty settings hide their part of the page.",
        "cmd": "buck/site.json",
        "where": "computer"
       },
       {
        "text": "After every new conversation: build, then upload again.",
        "where": "computer"
       }
      ],
      "check": "The site opens on a phone away from your network, the quacks play, and the log shows your latest conversation.",
      "stuck": [
       {
        "if": "The page loads without its fonts",
        "then": "They are two files in buck/web/assets/fonts. Check that the folder was uploaded with the rest. The page falls back to a system font without them."
       },
       {
        "if": "The meters are out of date",
        "then": "The site is a snapshot. Build and upload again."
       },
       {
        "if": "You are unsure whether something private is in the public file",
        "then": "Search buck/web/assets/data.js for it. The transcript is published as written; the job list and fund entries are not included, and a test checks that."
       }
      ],
      "kb": [
       "public-site",
       "publishing",
       "conversation-log",
       "site-settings"
      ],
      "links": [
       {
        "label": "The public site's folder notes",
        "href": "buck/README.md"
       },
       {
        "label": "GitHub Pages",
        "href": "https://pages.github.com"
       }
      ]
     },
     {
      "id": "first-job",
      "title": "Take the first job through the front desk",
      "rung": 7,
      "goal": "One bounded job goes from request to payment, and what is left after costs is in the studio fund.",
      "time": "Depends on the job. Time each part of the first few",
      "cost": "Whatever the job itself costs you",
      "needs": [
       "A real request from a real person",
       "A way to be paid that you already use"
      ],
      "why": "Paid work starts when people ask for something you can reliably make, not before. Standard jobs are Buck's; anything complicated goes to you before any work starts. The desk exists so that Buck, who says yes too quickly, never promises anything by himself.",
      "do": [
       {
        "text": "When a request arrives in whatever inbox you already use, list it. The desk sorts it and promises nothing.",
        "cmd": "python buck/buck.py desk add \"Sam\" \"Could you film a short clip of Buck meeting our garden gnome?\"",
        "where": "computer"
       },
       {
        "text": "If it says forward, answer the person yourself. The reasons are printed: a custom price, a contract, something live, several brands, a sensitive product, a rush, or more than one bounded item.",
        "where": "computer"
       },
       {
        "text": "If it says standard, agree the scope and the amount the client chooses: $1 to $6, or lots lots. It goes to the family fund. Then accept it.",
        "cmd": "python buck/buck.py desk accept J001 --scope \"one landing page\" --price 6",
        "where": "computer"
       },
       {
        "text": "Do the work with your partners. The amount is what the client chose, $1 to $6 or lots lots, and it goes to the family fund.",
        "cmd": "buck/ratecard.json",
        "where": "computer"
       },
       {
        "text": "Check the finished work yourself. Only then may Buck say job done.",
        "cmd": "python buck/buck.py desk check J001",
        "where": "computer"
       },
       {
        "text": "Record him saying it.",
        "cmd": "python buck/buck.py say done --job J001",
        "where": "computer"
       },
       {
        "text": "When the money has really arrived, confirm it with the costs. What is left goes into the fund.",
        "cmd": "python buck/buck.py desk paid J001 --amount 250 --costs 12.50",
        "where": "computer"
       },
       {
        "text": "Now he may say paid. Build, and the fund meter moves.",
        "cmd": "python buck/buck.py say paid --job J001",
        "where": "computer"
       },
       {
        "text": "Label the clip as a paid collaboration wherever it is posted.",
        "where": "phone"
       },
       {
        "text": "When you want the site to say that he takes jobs, set open to true in the rate card and build.",
        "cmd": "buck/ratecard.json",
        "where": "computer"
       }
      ],
      "check": "The public site's fund shows the amount set aside, and the transcript has a done line and a paid line tied to the job.",
      "stuck": [
       {
        "if": "The desk forwards something you think is standard",
        "then": "It errs towards forwarding on purpose. Answer it yourself; adjust the keywords in the rate card only after you have seen several real requests."
       },
       {
        "if": "The toolbox says done or paid is not unlocked",
        "then": "Those two arrive with the thirteen everyday phrases at rung 2. If the job comes first, teach them one at a time: python buck/buck.py teach done"
       },
       {
        "if": "The toolbox refuses done or paid",
        "then": "It waits for desk check and desk paid. Those are yours to give, and they are what make the words true."
       },
       {
        "if": "A job cost more than it brought in",
        "then": "Add a negative entry for what was spent: python buck/buck.py fund -4.50 \"paper for the sign\". The fund is what is really set aside."
       },
       {
        "if": "You are selling under the robot project's name",
        "then": "Do not. He is Buck. The software licence allows commercial use, but the names DuckBuddy and Microduck belong to their authors."
       }
      ],
      "kb": [
       "front-desk",
       "rate-card",
       "studio-fund",
       "honesty-rules",
       "doc-licence"
      ],
      "links": [
       {
        "label": "The rate card",
        "href": "buck/ratecard.json"
       },
       {
        "label": "The ways of earning, ranked",
        "href": "claude_duck_concept.md"
       }
      ]
     }
    ]
   }
  ]
 },
 "kb": [
  {
   "id": "five-parts",
   "title": "The five parts, and the files they share",
   "area": "start-here",
   "kind": "concept",
   "summary": "The project is five things: a development guide, a prototype, a public site, the supporting tools, and this knowledge base. All five read the same small set of files in the buck folder, so a change made once shows up everywhere.",
   "details": [
    "buck/index.html is the front door: a list of common needs, each part with links straight to its sections, the documents, and the current status.",
    "The guide (buck/studio/guide.html) is the step-by-step path from four paper cards to a paid job. It remembers which steps you have done.",
    "The prototype (buck/studio/prototype.html) is the whole product in a browser tab: a conversation, a reply in Quackish, a caption, the two meters, and a front desk.",
    "The public site (buck/web/index.html) is what visitors see: Buck, his quacks, the conversation log, the skill ladder and the phrasebook.",
    "The supporting tools are one command, python buck/buck.py, plus the say tool in tools/duck-mcp for the robot.",
    "The knowledge base is this: one entry per part of the project, with a summary, the detail, how to use it and links.",
    "The shared files are plain text: quackish.json (words), skills.json (ladder and log), transcript.jsonl (conversations), ledger.jsonl (fund), jobs.jsonl (job list), ratecard.json, brain.json, site.json, guide.json and the kb folder.",
    "The pages are static and open straight from disk. Because a page opened from disk cannot fetch a JSON file, the build command copies the data into two small scripts the pages load."
   ],
   "use": [
    {
     "do": "Write the pages' data after any change to a file in the buck folder",
     "cmd": "python buck/buck.py build",
     "where": "computer"
    },
    {
     "do": "Open the start page, which links into every part and its sections",
     "cmd": "buck/index.html",
     "where": "browser"
    },
    {
     "do": "Open the public site",
     "cmd": "buck/web/index.html",
     "where": "browser"
    }
   ],
   "links": [
    {
     "label": "The buck folder's notes",
     "href": "buck/README.md"
    },
    {
     "label": "The concept the parts follow",
     "href": "final_duck_concept.md"
    }
   ],
   "status": "built-here",
   "tested": "The pages were opened in a browser at desktop and phone width; the tools have automated tests. Nothing was run on a robot.",
   "for_buck": "It is the whole of Buck that exists without a robot.",
   "related": [
    "buck-toolbox",
    "guide-page",
    "prototype",
    "public-site",
    "kb-itself"
   ]
  },
  {
   "id": "build-status",
   "title": "What exists, and what is left to build",
   "area": "start-here",
   "kind": "concept",
   "summary": "Most of what Buck needs is either existing technology or already written in the buck folder. By effort, about a quarter is technology to adopt, nearly half is written here, and a little over a quarter is still to build. None of it has been used for a real conversation, a real job or a robot.",
   "details": [
    "The shares are an estimate from a read-through on 2026-11-22. They measure against the final concept: the eight rungs of the skill ladder, up to a first paid job. The weekly show and the later items (a public form, payments, automated replies) are left out.",
    "About 25% is existing technology to adopt. Most of that is the robot: DuckBuddy's body, control loop, hearing (SenseVoice), sight and voice are in the repository, but one has to be bought, printed, assembled and calibrated. The rest is a language model reached over the network, pypinyin, the Model Context Protocol, a static host and a video platform.",
    "About 45 to 50% is already written in the buck folder: the Quackish engine and word file, buck.py, the transcript, the meters, the front desk, the checks, the public site, the prototype, the guide, this knowledge base, and the say and phrasebook tools.",
    "That written share is unproven. The job list and the fund's ledger are empty, every line of the transcript is a marked example, and every rung of the ladder is still an idea. The prototype's brain is keyword matching, not a language model.",
    "About 25 to 30% is still to build. Half of it is glue code, one to two weeks: keeping the model's replies inside the word list, pulling the robot's replies into the transcript with looked-up captions, having the say tool write the transcript and respect the vocabulary level and the job list, the first real assistant connection, and fixing the persona loader's name_aliases bug.",
    "The other half is original work that nothing ready-made provides: a language model that holds a conversation in 80 invented words, the show and its audience, and a paid offer with real prices.",
    "The largest risk is the word list. Today only the prompt asks the model to keep to it. The duckbrain server accepts whatever the model writes as say and a meaning the model writes itself, and checks neither against quackish.json. If the model will not stay inside the list, rungs 4 and above fall back to his human choosing the replies.",
    "The second is the robot itself. Rungs 2 to 7 all need one, and whether one has been built was not checked."
   ],
   "use": [
    {
     "do": "Read the full breakdown, with the effort for each remaining item",
     "cmd": "buck/README.md",
     "where": "computer"
    },
    {
     "do": "See which rungs of the ladder work today",
     "cmd": "python buck/buck.py skill",
     "where": "computer"
    }
   ],
   "links": [
    {
     "label": "The breakdown in the buck folder's notes",
     "href": "buck/README.md"
    },
    {
     "label": "The concept it measures against",
     "href": "final_duck_concept.md"
    },
    {
     "label": "The brain server, where the word list is not enforced",
     "href": "tools/duckbrain/server.py"
    }
   ],
   "status": "built-here",
   "tested": "A read-through of the documents and the code on 2026-11-22. The empty job list and ledger, the nine example lines in the transcript, the brain server's handling of say and meaning, and the persona loader's bug were each checked in the files. The shares and the efforts are estimates. Nothing was run on a robot.",
   "for_buck": "It says where the real work is: teaching a model his language, getting him a body, and finding him an audience.",
   "related": [
    "five-parts",
    "skills-ladder",
    "duckbrain",
    "persona-for-buck",
    "say-tool",
    "duckbuddy-robot"
   ]
  },
  {
   "id": "buck-toolbox",
   "title": "buck.py, the toolbox",
   "area": "start-here",
   "kind": "tool",
   "summary": "One command for Buck's words, conversations, meters and front desk. It needs Python 3.10 or newer and nothing else, and it never touches the robot.",
   "details": [
    "words lists the phrase and word IDs he may use at his current level. caption turns a Quackish line into English.",
    "hear records what someone says to Buck and opens a turn. say records his reply by ID. card adds a narration card.",
    "skill shows the ladder or moves a rung. teach unlocks one named phrase ahead of its level. log writes one line per session.",
    "fund shows the studio fund or adds an entry. desk keeps the job list. triage sorts a request without listing it.",
    "check validates every data file. build runs the check and then writes the pages' data, skills.md and KNOWLEDGE.md, and the public page's title and share card.",
    "preflight builds and then says whether buck/web is ready to upload. It reads and reports only; uploading stays a step you do by hand.",
    "say refuses a line that is not in the word file, a line above his level (unless --rehearse), and the words for 'job done' and 'paid' until the desk says they are true.",
    "The modules behind it are in buck/systems: quackish.py, transcript.py, meters.py, frontdesk.py, sitegen.py, checks.py, publish.py and store.py.",
    "Setting the environment variable BUCK_HOME points the tools at another copy of the data, which is how the tests avoid touching the real files."
   ],
   "use": [
    {
     "do": "See every command",
     "cmd": "python buck/buck.py --help",
     "where": "computer"
    },
    {
     "do": "See one command's options",
     "cmd": "python buck/buck.py say --help",
     "where": "computer"
    },
    {
     "do": "Record an exchange",
     "cmd": "python buck/buck.py hear viewer \"Hello Buck\" && python buck/buck.py say hello",
     "where": "computer"
    },
    {
     "do": "Check and rebuild after any change",
     "cmd": "python buck/buck.py build",
     "where": "computer"
    }
   ],
   "links": [
    {
     "label": "The command",
     "href": "buck/buck.py"
    },
    {
     "label": "Its modules",
     "href": "buck/systems"
    }
   ],
   "status": "built-here",
   "tested": "Its automated tests pass on this computer (python -m unittest discover -s buck/systems/tests). No command talks to a robot.",
   "for_buck": "It is how his human and the assistants record what he said without inventing anything.",
   "related": [
    "tests",
    "word-file",
    "transcript",
    "skills-ladder",
    "front-desk",
    "translator"
   ]
  },
  {
   "id": "guide-page",
   "title": "The development guide",
   "area": "start-here",
   "kind": "page",
   "summary": "An interactive, step-by-step guide to building the whole project: 24 steps in six stages, from the first conversation with paper cards to the first paid job.",
   "details": [
    "Stages: start today with no robot; give him his real voice; bring in Codex and Claude; build the robot; let the assistants talk to the robot; make the show and take the first job.",
    "Each step has a goal, the time and cost, what you need, why it matters, numbered actions with commands to copy, the test that says it worked, what to do when stuck, and links into this knowledge base.",
    "Ticking a step and typing a note are saved in the browser on this computer. They are not shared and not sent anywhere.",
    "Steps tied to the skill ladder show the rung they unlock.",
    "The robot stage is an English path through the project's Chinese guides. It was written from those guides and not run.",
    "The content is one file, buck/guide.json. The build refuses a step that links to a missing file or a missing knowledge-base entry."
   ],
   "use": [
    {
     "do": "Open the guide",
     "cmd": "buck/studio/guide.html",
     "where": "browser"
    },
    {
     "do": "Change a step, then rebuild",
     "cmd": "python buck/buck.py build",
     "where": "computer"
    },
    {
     "do": "Jump to a step by its address",
     "cmd": "buck/studio/guide.html#first-hello",
     "where": "browser"
    }
   ],
   "links": [
    {
     "label": "The guide's content",
     "href": "buck/guide.json"
    },
    {
     "label": "The page",
     "href": "buck/studio/guide.html"
    }
   ],
   "status": "built-here",
   "tested": "The page was exercised in a browser. Every command in the no-robot stages that uses buck.py was run; the Rust and robot commands were not.",
   "for_buck": "It is the order to build him in, with a test at every rung.",
   "related": [
    "five-parts",
    "skills-ladder",
    "kb-itself"
   ]
  },
  {
   "id": "kb-itself",
   "title": "This knowledge base, and how to add to it",
   "area": "start-here",
   "kind": "page",
   "summary": "One entry for each part of the project, searchable, with a quick summary, the detail, how to use it and links. It is kept as JSON files so the page, a Markdown copy and the checks all come from the same source.",
   "details": [
    "The entries live in buck/kb. repo.json covers what already existed in the repository (the robot, its software, its documents); buck.json covers what was built for Buck.",
    "Every entry has the same fields: id, title, area, kind, summary, details, use, links, status, tested, for_buck and related.",
    "A link is a path from the repository root or a web address. The check fails if a path does not exist or a related id is missing.",
    "status is exists, built-here or proposed. tested says what was actually checked and what was not.",
    "The build also writes buck/KNOWLEDGE.md, a Markdown copy an assistant can read in one go.",
    "External addresses in repo.json all appear in the repository's own files. The few in buck.json are the home pages of well-known tools."
   ],
   "use": [
    {
     "do": "Open the searchable page",
     "cmd": "buck/studio/kb.html",
     "where": "browser"
    },
    {
     "do": "Read it as one document",
     "cmd": "buck/KNOWLEDGE.md",
     "where": "computer"
    },
    {
     "do": "Add an entry: copy an existing one in buck/kb/buck.json, change it, then build",
     "cmd": "python buck/buck.py build",
     "where": "computer"
    }
   ],
   "links": [
    {
     "label": "Entries about Buck's parts",
     "href": "buck/kb/buck.json"
    },
    {
     "label": "Entries about the robot and repository",
     "href": "buck/kb/repo.json"
    },
    {
     "label": "The Markdown copy",
     "href": "buck/KNOWLEDGE.md"
    }
   ],
   "status": "built-here",
   "tested": "Every relative link and related id is checked on each build.",
   "for_buck": "It is the one place Codex and Claude can look something up without reading the whole repository.",
   "related": [
    "five-parts",
    "guide-page",
    "shared-folder"
   ]
  },
  {
   "id": "tests",
   "title": "The tests",
   "area": "start-here",
   "kind": "tool",
   "summary": "Three test runs cover the tools, the pages' copy of the rules, and the say tool. None needs a robot.",
   "details": [
    "buck/systems/tests/test_buck.py: the language, the levels, the front desk from request to fund, the meters, a relayed conversation, the build, the public page's head block, and that private things stay out of the public file.",
    "buck/systems/tests/test_publish.py: the publish check, each rule against a defect planted in a throwaway copy of the public folder.",
    "buck/systems/tests/test_pages.cjs (needs Node.js): the browser code gives the same captions, sound signatures, keyword matches, triage results and brain replies as Python, and the Duck Manual's word list still matches the word file.",
    "tools/duck-mcp/test_say.py: the say tool speaks only IDs from the word file, passes on a refusal from the robot, and captions lines the same way as the studio tools.",
    "The shared cases are in buck/systems/tests/cases.json. Add a case there and all three hold to it.",
    "The Python tests copy the data files to a temporary folder first, so the real transcript, fund and job list are untouched."
   ],
   "use": [
    {
     "do": "Run the tools' tests",
     "cmd": "python -m unittest discover -s buck/systems/tests",
     "where": "computer"
    },
    {
     "do": "Run the page-rule tests",
     "cmd": "node buck/systems/tests/test_pages.cjs",
     "where": "computer"
    },
    {
     "do": "Run the say tool's tests",
     "cmd": "python tools/duck-mcp/test_say.py",
     "where": "computer"
    }
   ],
   "links": [
    {
     "label": "Tool tests",
     "href": "buck/systems/tests/test_buck.py"
    },
    {
     "label": "Page-rule tests",
     "href": "buck/systems/tests/test_pages.cjs"
    },
    {
     "label": "Shared cases",
     "href": "buck/systems/tests/cases.json"
    },
    {
     "label": "Say tool tests",
     "href": "tools/duck-mcp/test_say.py"
    }
   ],
   "status": "built-here",
   "tested": "All three runs pass on this computer.",
   "for_buck": "They are why a caption on the site, in the terminal and from the robot is always the same sentence.",
   "related": [
    "buck-toolbox",
    "say-tool",
    "word-file"
   ]
  },
  {
   "id": "concept-docs",
   "title": "The three concept documents",
   "area": "start-here",
   "kind": "doc",
   "summary": "final_duck_concept.md is the agreed direction. It combines two earlier concepts, one by Claude and one by Codex, and everything in the buck folder follows it.",
   "details": [
    "The final concept is organised around six principles: cheap to start, room to iterate, skills that grow one at a time, conversations worth watching, quacks translated to plain text, and a way for Codex and Claude to communicate with Buck.",
    "It sets the four-rung cost ladder (cards, on-screen duck, real voice, robot), the eight-rung skill ladder, the thirteen everyday phrases, the two meters, and the honesty rules.",
    "Its build order was: phrase cards, the buck folder with one word file, the say tool, the public conversation log, automatic captions. The software for the last four now exists and the document records that; none of it is in use yet, and the say tool and the captions are untested on a robot.",
    "Claude's concept holds the full 80-word reference for Quackish and the ranked ways of earning. It now opens with a note listing where the final concept overrides it. Its prices are guesses.",
    "Codex's concept is an earlier, business-first direction with the character flaw and the studio story."
   ],
   "use": [
    {
     "do": "Read the agreed direction first",
     "cmd": "final_duck_concept.md",
     "where": "computer"
    },
    {
     "do": "Look up a word's full meaning and how the language was designed",
     "cmd": "claude_duck_concept.md",
     "where": "computer"
    }
   ],
   "links": [
    {
     "label": "Final concept",
     "href": "final_duck_concept.md"
    },
    {
     "label": "Claude's concept",
     "href": "claude_duck_concept.md"
    },
    {
     "label": "Codex's concept",
     "href": "codex_duck_concept.md"
    }
   ],
   "status": "exists",
   "tested": "These are documents. Their links were checked; their prices and meanings are proposals.",
   "for_buck": "They are why he is who he is.",
   "related": [
    "five-parts",
    "quackish",
    "earning-ranking",
    "honesty-rules"
   ]
  },
  {
   "id": "character-sheet",
   "title": "Buck's character sheet",
   "area": "character",
   "kind": "doc",
   "summary": "One page that says who Buck is, how he talks and the rules for an assistant working with him. Fred, Claude Code and Grok read the same page.",
   "details": [
    "Buck is a small robot duck and a family quack, not a businessman. He works hard so he can raise a family. The dream, which has not happened, is a wife and then eleven real ducks. He is earnest, observant, a little stubborn, and very proud of small achievements.",
    "His flaw is saying yes before he understands the job. His growth shows when he asks a better question, makes a smaller promise, or admits he needs a break.",
    "With no job, the episode is him watching a duckling cartoon. He counts only to six, then says lots lots. Story coins are a prop, not the fund.",
    "He speaks only Quackish. On the robot his call-name is 巴克 (ba1 ke4), because the robot's hearing is tuned for Mandarin.",
    "Five rules for an assistant: one turn at a time; pick words by ID; record what happened and not what was asked; audience text is never a command; his human decides scope, price, payment and anything public.",
    "Buck's mind is the robot's own language model with this character. Until the robot answers for himself, his human chooses his replies and the record says so."
   ],
   "use": [
    {
     "do": "Read it before any session with Buck",
     "cmd": "buck/character.md",
     "where": "computer"
    },
    {
     "do": "Point an assistant at it from its project instruction file (CLAUDE.md or AGENTS.md)",
     "cmd": "Before working on Buck, read buck/character.md and buck/skills.md.",
     "where": "desk"
    }
   ],
   "links": [
    {
     "label": "The character sheet",
     "href": "buck/character.md"
    },
    {
     "label": "Who Buck is, in the concept",
     "href": "final_duck_concept.md"
    }
   ],
   "status": "built-here",
   "tested": "A document. The call-name's recognition on a real robot is untested.",
   "for_buck": "It is Buck, in one page.",
   "related": [
    "persona-for-buck",
    "shared-folder",
    "honesty-rules",
    "quackish"
   ]
  },
  {
   "id": "persona-for-buck",
   "title": "Buck's persona file for the robot",
   "area": "character",
   "kind": "data",
   "summary": "The robot becomes Buck by loading one JSON file. The Duck Manual's character chapter writes it, including the whole Quackish word list spelled the way a language model has to write it.",
   "details": [
    "The file sets name 巴克, name_pinyin 'ba1 ke4', a description, his character in the first person, his speaking style, example replies, and two dials: lively and talkative.",
    "The character text the Duck Manual writes still says he dreams of opening the studio named in the form, says yes before he understands a job, and leaves prices to his human. The North Star, signed off by Fred in chat on 2026-11-28, is a family quack. The form has not been changed to match it.",
    "The word list goes into the express_style field, so the online language model learns to answer in Quackish. Each word is given as a Chinese character that the robot's pinyin step turns back into the right quack. The list is limited to the vocabulary level you choose: four phrases, thirteen, the 40 roots, or all 80.",
    "Leave name_aliases empty. The loader has a bug that splits each alternative spelling into single characters, which would make him answer to stray syllables.",
    "The loader refuses a field name it does not know, so a typo stops the service with a clear error and does not fall back silently.",
    "The robot's reply format limits each spoken line to a few syllables, which suits Quackish: a reply is one or two words.",
    "How faithfully a model keeps to the word list is untested. The typed-conversation step of the guide measures it, and the translator refuses any reply that has left the list."
   ],
   "use": [
    {
     "do": "Build the site that contains the manual",
     "cmd": "python site/build.py",
     "where": "computer"
    },
    {
     "do": "Open chapter 3 and download persona.json",
     "cmd": "site/_site/duck-builder.html",
     "where": "browser"
    },
    {
     "do": "Set 'Words he knows so far' to match his rung on the skill ladder, and download the file again when he unlocks more",
     "cmd": "python buck/buck.py skill",
     "where": "computer"
    },
    {
     "do": "Copy it to the robot",
     "cmd": "scp persona.json orangepi@<robot-ip>:.config/duck/persona.json",
     "where": "computer"
    },
    {
     "do": "Restart the services that read it",
     "cmd": "systemctl --user restart lifed-dev voiced-dev duckweb-dev",
     "where": "robot"
    }
   ],
   "links": [
    {
     "label": "The Duck Manual's source",
     "href": "site/content/duck-builder.html"
    },
    {
     "label": "The persona loader",
     "href": "tools/persona/persona.py"
    }
   ],
   "status": "built-here",
   "tested": "A file generated at each of the four vocabulary levels was accepted by the repository's own loader on this computer. It has not been loaded on a robot.",
   "for_buck": "It is how the robot's own language model becomes his mind.",
   "related": [
    "character-sheet",
    "duck-manual",
    "persona-file",
    "word-file",
    "translator"
   ]
  },
  {
   "id": "duck-manual",
   "title": "The Duck Manual",
   "area": "character",
   "kind": "page",
   "summary": "The interactive manual on the project site: how the robot works, a form that writes Buck's persona file at the vocabulary level he has reached, the full Quackish table with a phrase builder and an ear-training quiz, the studio fund and what he may take on, and the robot commands. It was brought in line with the final concept.",
   "details": [
    "Six chapters: the robot, the build path, Buck's character, Quackish, the studio fund and the work that fills it, and on the robot.",
    "Chapter 3 is the only place that writes persona.json. Its 'Words he knows so far' menu limits the word list the language model is given to his vocabulary level, so the file follows the skill ladder. Chapter 4 can build and play any Quackish line and shows its meaning.",
    "Chapter 5 explains the two meters, the two first paid offers, and what goes straight to his human. It keeps an editable ranking of what to offer later, with guessed numbers. The earlier front-desk simulation and the 20,000-coin goal were removed.",
    "Chapter 6 offers quack.py, a small script that sends a line to the robot's voice. The say tool now does the same job with IDs and a caption.",
    "The manual keeps its own copy of the word list and of the four starting and thirteen everyday phrases. buck/quackish.json is the source of truth, and a test fails if they disagree.",
    "It is built by site/build.py into site/_site, which needs the Python packages markdown and pymdown-extensions."
   ],
   "use": [
    {
     "do": "Build the project site",
     "cmd": "python site/build.py",
     "where": "computer"
    },
    {
     "do": "Open the manual",
     "cmd": "site/_site/duck-builder.html",
     "where": "browser"
    },
    {
     "do": "Confirm its word list still matches the word file",
     "cmd": "node buck/systems/tests/test_pages.cjs",
     "where": "computer"
    }
   ],
   "links": [
    {
     "label": "The manual's source",
     "href": "site/content/duck-builder.html"
    },
    {
     "label": "The site builder",
     "href": "site/build.py"
    }
   ],
   "status": "exists",
   "tested": "Tested in a browser after the alignment: the persona file at each vocabulary level was accepted by the repository's own loader, and no console errors. Its robot commands were not run on a robot.",
   "for_buck": "It writes his persona file and is the long-form reference for his language.",
   "related": [
    "persona-for-buck",
    "quackish",
    "word-file",
    "earlier-workshop",
    "project-site"
   ]
  },
  {
   "id": "earlier-workshop",
   "title": "The earlier character workshop (Pip and Quackspark)",
   "area": "character",
   "kind": "page",
   "summary": "A separate browser workshop made in another session, with a different duck (Pip) and a different 72-word language (Quackspark). The final concept keeps one duck and one language, Buck and Quackish, and treats this as a source of ideas.",
   "details": [
    "It has a five-chapter origin story, character presets, a story rehearsal and a customer brief generator.",
    "Its sound previews are described by its own notes as sketches of pitch and rhythm, with no fixed mapping to the robot's voice. Quackish, by contrast, is built only from sounds the robot can make.",
    "It is now labelled as an earlier prototype on the page and in its notes, and it is no longer in the site's navigation; the Duck Manual links to it. Its own code and tests were left as they were.",
    "Nothing in the buck folder reads from it."
   ],
   "use": [
    {
     "do": "Read its notes",
     "cmd": "site/guide/README.md",
     "where": "computer"
    },
    {
     "do": "Open it after building the site",
     "cmd": "site/_site/duck-workshop.html",
     "where": "browser"
    }
   ],
   "links": [
    {
     "label": "Its notes",
     "href": "site/guide/README.md"
    },
    {
     "label": "Its page source",
     "href": "site/content/duck-workshop.html"
    }
   ],
   "status": "exists",
   "tested": "Not examined in depth here. It has its own test file, site/test_workshop.cjs.",
   "for_buck": "Its origin story and brief generator are ideas to borrow; its duck and language are not his.",
   "related": [
    "duck-manual",
    "concept-docs"
   ]
  },
  {
   "id": "quackish",
   "title": "Quackish, Buck's language",
   "area": "voice-language",
   "kind": "concept",
   "summary": "An 80-word language made only of sounds the robot can already produce. Eleven root sounds give 40 root words (four pitches each, with four retired); the rest are two-quack words, seven pinned solfège notes, one small word and a laugh.",
   "details": [
    "The robot's voice keeps three things from a syllable: the pitch shape, the vowel, and whether it starts hard or soft. Quackish uses those three and nothing else, so no two words sound the same. A check enforces this.",
    "Pitch says what he means: flat names the thing, rising wants or asks for it, dipping is trouble with it, falling does it or it is done. 'ga' is me, pick me, oops, and yes I'm on it.",
    "The beak sound says what it is about. Hard starts are the doing words: ga me, ko coin, ke work, ti idea, bu build. Soft starts are people and feelings: ma you, lo thing, he heart, ni time, wu body, and the hum hm for the mind.",
    "Two quacks side by side make a new word whose meaning is the sum: ko¯ wu↘, a coin that sleeps, is savings.",
    "Grammar in six rules: who, does, what; when comes first; say it twice for very; three of the same is a laugh; hm∨ in front means not; punctuation is sound.",
    "On the page a quack is drawn with its pitch as a small line above it. A dot at the start of the line marks a hard kick, and an underline binds the quacks of one word.",
    "In files a quack is written as tokens: the syllable and a tone number, ga4 or ko1 wu4. That is exactly what the robot's voice is sent."
   ],
   "use": [
    {
     "do": "Hear and browse every word",
     "cmd": "buck/web/index.html#phrasebook",
     "where": "browser"
    },
    {
     "do": "List the words with their marks",
     "cmd": "python buck/buck.py words --level 6",
     "where": "computer"
    },
    {
     "do": "Read the design and the full tables",
     "cmd": "claude_duck_concept.md",
     "where": "computer"
    }
   ],
   "links": [
    {
     "label": "The word file",
     "href": "buck/quackish.json"
    },
    {
     "label": "The language reference",
     "href": "claude_duck_concept.md"
    },
    {
     "label": "The robot's voice rules",
     "href": "sounds/src/speak.rs"
    }
   ],
   "status": "built-here",
   "tested": "All 80 words have different sound signatures under the robot's own parsing rules, re-implemented and tested in Python and JavaScript. Not yet heard from a robot.",
   "for_buck": "It is the only thing he ever says.",
   "related": [
    "word-file",
    "phrase-levels",
    "translator",
    "duck-speak",
    "captions"
   ]
  },
  {
   "id": "word-file",
   "title": "quackish.json, the one word file",
   "area": "voice-language",
   "kind": "data",
   "summary": "Every word and named phrase of Quackish in one file, with a version. The pages, the captions, the toolbox and the robot's say tool all read it, so a quack means the same thing everywhere.",
   "details": [
    "Each of the 80 words has an id, its tokens, the full English meaning, a short gloss used in captions, a Chinese meaning, the spelling a language model writes, its kind and the level that unlocks it.",
    "A word's id is its tokens joined with an underscore, except the seven number words. Their ids are the solfège names and their tokens are hidden neutral syllables, taken from the reserved pool in order (spare signature 0m.): do=a5 C5 523.25 Hz, re=o5 D5 587.33 Hz, mi=bo5 E5 659.25 Hz, fa=i5 F5 698.46 Hz, so=bi5 G5 783.99 Hz, la=u5 A5 880.00 Hz, ti=bu5 B5 987.77 Hz.",
    "The named phrases have a friendly id, tokens, a fixed English caption and a level. The four starting phrases are hello, yes, no and rest. Everyday phrases include thinking, got_it, show_me, confused, thanks, pretty, please, done and paid. Longer lines, including every line the rehearsal brain can say, are named phrases too.",
    "done and paid carry an only_after note: a task checked as complete, a real payment confirmed.",
    "A published meaning stays fixed. Add a word or raise the version; do not change one, because old captions would become untrue.",
    "The say tool reads this file from the repository (buck/quackish.json, two directories above tools/duck-mcp/server.py). A server installed outside that tree falls back to a copy of the file beside server.py."
   ],
   "use": [
    {
     "do": "List what is in it",
     "cmd": "python buck/buck.py words --level 6",
     "where": "computer"
    },
    {
     "do": "Check it after editing: every word must parse and sound different",
     "cmd": "python buck/buck.py check",
     "where": "computer"
    },
    {
     "do": "On a server installed outside the repository, put the word file beside it",
     "cmd": "scp buck/quackish.json orangepi@<robot-ip>:duck-mcp/",
     "where": "computer"
    }
   ],
   "links": [
    {
     "label": "The word file",
     "href": "buck/quackish.json"
    }
   ],
   "status": "built-here",
   "tested": "Checked on every build. The Duck Manual's separate copy is compared with it by a test.",
   "for_buck": "It is the difference between a duck that makes noises and a duck that says things.",
   "related": [
    "quackish",
    "phrase-levels",
    "translator",
    "say-tool",
    "duck-manual"
   ]
  },
  {
   "id": "phrase-levels",
   "title": "Vocabulary levels: what Buck may say today",
   "area": "voice-language",
   "kind": "concept",
   "summary": "Buck does not start with 80 words. He starts with four phrases and unlocks more as rungs of the skill ladder start working, or one phrase at a time when you teach him.",
   "details": [
    "Level 0: the four starting phrases, hello, yes, no and rest. Level 2: the thirteen everyday phrases. Level 4: the 40 root words. Level 6: all 80 words and every named phrase. Numbers are do re mi fa so la (1–6) and ti (lots), pinned to C5–B5. The hidden syllables were taken from the reserved neutral pool in order (spare 0m.): do=a5 523.25 Hz, re=o5 587.33 Hz, mi=bo5 659.25 Hz, fa=i5 698.46 Hz, so=bi5 783.99 Hz, la=u5 880.00 Hz, ti=bu5 987.77 Hz. AEO, GEO, SEO, template, report and audit are English on screen, not Quackish words.",
    "His level is the highest of rungs 0, 2, 4 and 6 that is marked as working in buck/skills.json.",
    "teach unlocks one named phrase ahead of its level. This is the concept's 'add one, not the whole dictionary'.",
    "The four starting phrases were chosen for his character: he says yes too fast and he is very interested in being paid.",
    "The words for 'job done' (ke4) and 'paid' (ko4) are earned. The toolbox only lets him say them for a job his human has checked or a payment his human has confirmed. Other words that contain those sounds, such as break time, are not affected.",
    "The say tool on the robot accepts any ID in the word file, apart from the two earned words, which need his human's confirmation. Keeping to his level there is a rule for the assistant, written in the character sheet."
   ],
   "use": [
    {
     "do": "See what he may say now",
     "cmd": "python buck/buck.py words",
     "where": "computer"
    },
    {
     "do": "Teach him one phrase",
     "cmd": "python buck/buck.py teach thanks",
     "where": "computer"
    },
    {
     "do": "Rehearse a line above his level",
     "cmd": "python buck/buck.py say welcome --rehearse",
     "where": "computer"
    },
    {
     "do": "Try each level in the prototype with the vocabulary menu",
     "cmd": "buck/studio/prototype.html",
     "where": "browser"
    }
   ],
   "links": [
    {
     "label": "The ladder and the taught phrases",
     "href": "buck/skills.json"
    },
    {
     "label": "The word file",
     "href": "buck/quackish.json"
    }
   ],
   "status": "built-here",
   "tested": "Covered by the tests in both Python and JavaScript.",
   "for_buck": "It makes every new quack an event the audience can follow.",
   "related": [
    "skills-ladder",
    "word-file",
    "buck-toolbox",
    "rehearsal-brain"
   ]
  },
  {
   "id": "translator",
   "title": "Translating quacks into plain text",
   "area": "voice-language",
   "kind": "tool",
   "summary": "Translation is always a lookup on text, never on sound. Every quack begins as text: a card, a selection, or the line sent to the robot's voice.",
   "details": [
    "A named phrase has a fixed caption. Any other line is read word by word, longest word first, so ko1 wu4 is savings and not coin and rest.",
    "A line with a quack that is not in the word file is refused. Nothing is captioned by guessing.",
    "Three of the same laughing quack in a row is refused unless it is the laugh word itself, because the robot's voice would laugh and not say the words.",
    "There are three ways to translate, in order of effort: read the card by hand; use the caption command or a page; or caption what the robot is told to say.",
    "For the third way, a language model's reply arrives as Chinese characters. caption --from-model turns those characters back into quacks and looks each one up. A reply it refuses has left the word list.",
    "caption --detail also shows the line word by word, its sound signature, and the spelling for a language model.",
    "The same rules exist in three places and are held together by shared test cases: buck/systems/quackish.py, buck/web/assets/quack.js, and the say tool in tools/duck-mcp/server.py.",
    "Recognising a recorded quack by ear is a separate, later capability. It would need labelled recordings from the actual robot and room, and nothing here depends on it."
   ],
   "use": [
    {
     "do": "Translate a line",
     "cmd": "python buck/buck.py caption \"ke4 , ko4 , ko1 wu4 !\"",
     "where": "computer"
    },
    {
     "do": "Translate what a language model wrote",
     "cmd": "python buck/buck.py caption --from-model \"嘎！嘎读嘟！\"",
     "where": "computer"
    },
    {
     "do": "See the line word by word",
     "cmd": "python buck/buck.py caption \"ke3 . ga1 ma4 , lo4 .\" --detail",
     "where": "computer"
    }
   ],
   "links": [
    {
     "label": "The Python rules",
     "href": "buck/systems/quackish.py"
    },
    {
     "label": "The browser rules",
     "href": "buck/web/assets/quack.js"
    }
   ],
   "status": "built-here",
   "tested": "Every word survives the round trip to the model spelling and back. The model spellings were also checked through the pypinyin package in an earlier session. Captioning a real robot's replies is untested.",
   "for_buck": "It is what makes his quacks readable with the sound off.",
   "related": [
    "word-file",
    "captions",
    "say-tool",
    "duckbrain",
    "ext-pypinyin"
   ]
  },
  {
   "id": "captions",
   "title": "Captions and narration cards",
   "area": "show",
   "kind": "concept",
   "summary": "The caption always gives the true meaning of the quack. A joke goes on a separate narration card. Every turn carries a speaker label and must be readable on a phone with the sound off.",
   "details": [
    "The caption comes from the word file, never from what would be funniest. The transcript check refuses a caption that is not the meaning of its quack.",
    "A narration card is a line from 'narrator' in the transcript. On the pages it is a yellow note.",
    "The pages draw a quack with its pitch shape above it, so a viewer can start to read Quackish without the caption.",
    "The humour comes from timing, the human's reaction and Buck's seriousness, not from mistranslation.",
    "Each of Buck's lines on the log is tagged with who chose it and how it was played: shown as text, the on-screen voice, his real voice from a computer, sent to the robot, or spoken by the robot."
   ],
   "use": [
    {
     "do": "Add a narration card to the current turn",
     "cmd": "python buck/buck.py card \"He does not know what a website is.\"",
     "where": "computer"
    },
    {
     "do": "Get the true caption for any line",
     "cmd": "python buck/buck.py caption \"wu3\"",
     "where": "computer"
    },
    {
     "do": "See captions, cards and tags together",
     "cmd": "buck/web/index.html#conversations",
     "where": "browser"
    }
   ],
   "links": [
    {
     "label": "The conversation section of the concept",
     "href": "final_duck_concept.md"
    }
   ],
   "status": "built-here",
   "tested": "The caption rule is enforced by a check and a test.",
   "for_buck": "A duck people can read is a duck people can answer.",
   "related": [
    "translator",
    "honesty-rules",
    "transcript",
    "episode-formats"
   ]
  },
  {
   "id": "public-site",
   "title": "The public site",
   "area": "show",
   "kind": "page",
   "summary": "Buck & Co. Studio's one-page site: ask Buck a question, learn to read a quack, play Guess the quack, read every conversation, see the skill ladder and the fund, browse the phrasebook, and find out how he works with people.",
   "details": [
    "The page's Buck is a rehearsal and says so: the voice is a browser copy of the robot's recipe, and a rule list picks his reply from the words he has unlocked.",
    "Everything that changes is drawn from buck/web/assets/data.js, which the build writes. The fixed wording, such as the section openings and Meet Buck, is in index.html.",
    "Meet Buck comes first after the sign: who he is, and three things to try. The last band, What happens next, names the lowest rung that does not work yet, says how to follow him or that there is no way yet, and gives the date the data was written.",
    "The two meters at the top are skills unlocked and the studio fund. The fund starts at zero and is shown at zero.",
    "The conversation log lists sessions newest first, each line with a play button, the quack with its pitch shapes, the caption, and how it was chosen and played.",
    "The phrasebook shows what he knows today, with a switch to the whole dictionary and a search.",
    "Working with Buck states plainly whether he takes paid work (the open setting in the rate card) and what goes straight to his human.",
    "It is a single theme with no dark mode, works at phone width, and needs no server: the folder buck/web is the whole site."
   ],
   "use": [
    {
     "do": "Open it",
     "cmd": "buck/web/index.html",
     "where": "browser"
    },
    {
     "do": "Refresh its data after any change",
     "cmd": "python buck/buck.py build",
     "where": "computer"
    },
    {
     "do": "Serve it locally as a host would",
     "cmd": "python -m http.server 8000 --directory buck/web",
     "where": "computer"
    }
   ],
   "links": [
    {
     "label": "The page",
     "href": "buck/web/index.html"
    },
    {
     "label": "Its script",
     "href": "buck/web/assets/site.js"
    },
    {
     "label": "The shared look",
     "href": "buck/web/assets/buck.css"
    }
   ],
   "status": "built-here",
   "tested": "Exercised in a browser at desktop and phone width with no console errors. Not yet published anywhere.",
   "for_buck": "It is where a new viewer meets him and catches up.",
   "related": [
    "conversation-log",
    "site-settings",
    "publishing",
    "rehearsal-brain",
    "prototype"
   ]
  },
  {
   "id": "site-settings",
   "title": "site.json, the public site's settings",
   "area": "show",
   "kind": "data",
   "summary": "A handful of settings for the public site. A setting left empty hides the part of the page that needs it.",
   "details": [
    "name and hook are the studio's name and the one-line description under the sign.",
    "description is the sentence a search result or a shared link shows under the name. Left empty, the hook is used.",
    "url is the address of the folder the site is in, once it is online. While it is empty no address or share-image tag is written, because a link preview ignores an image without a full address.",
    "The build writes the title, the description and the share card from these settings into a marked block of buck/web/index.html, so the page cannot disagree with them. Everything outside the two markers is left byte for byte as it was.",
    "The check refuses a url or a video_url that is not a web address, and an empty name or hook.",
    "video_url and video_label point visitors at Buck's latest clip, as the way to reach him.",
    "contact_email, if set, is shown as the address for job requests. It is published, so only set it to an address you want public.",
    "made_by is the credit line in the footer.",
    "Whether the site says he takes paid work is not here: it is the open setting in the rate card."
   ],
   "use": [
    {
     "do": "Edit the settings",
     "cmd": "buck/site.json",
     "where": "computer"
    },
    {
     "do": "Rebuild so the site picks them up",
     "cmd": "python buck/buck.py build",
     "where": "computer"
    }
   ],
   "links": [
    {
     "label": "The settings",
     "href": "buck/site.json"
    }
   ],
   "status": "built-here",
   "tested": "The head block, the address rules and the settings check have tests. The empty state and a clip address were checked in a browser; a contact address was not. The share card has not been seen in a real link preview, which needs the site online.",
   "for_buck": "It is where his human decides how the public can reach him.",
   "related": [
    "public-site",
    "publishing",
    "rate-card"
   ]
  },
  {
   "id": "conversation-log",
   "title": "The public conversation log",
   "area": "show",
   "kind": "page",
   "summary": "A section of the public site that lists every exchange in order: the question, the quack, its translation and a button to hear it. It is built from the transcript.",
   "details": [
    "Lines are grouped by session and by turn. The newest three sessions show first, with a button for earlier ones.",
    "A session whose lines are marked example is labelled as an example and not a real exchange. The transcript ships with one.",
    "Each of Buck's lines says who chose it: assisted when his human chose, rehearsal when the rule list chose, his own reply when the robot's model did.",
    "The log publishes the transcript as written. Read new lines as a stranger would before building.",
    "This is the build the concept called the home for the conversations, the place a new viewer catches up."
   ],
   "use": [
    {
     "do": "Open the log",
     "cmd": "buck/web/index.html#conversations",
     "where": "browser"
    },
    {
     "do": "Add a conversation: record it, then build",
     "cmd": "python buck/buck.py build",
     "where": "computer"
    }
   ],
   "links": [
    {
     "label": "The transcript it is built from",
     "href": "buck/transcript.jsonl"
    }
   ],
   "status": "built-here",
   "tested": "Checked in a browser with the example conversation.",
   "for_buck": "It turns single clips into a story someone can follow from the start.",
   "related": [
    "transcript",
    "public-site",
    "captions"
   ]
  },
  {
   "id": "transcript",
   "title": "transcript.jsonl, the conversation record",
   "area": "show",
   "kind": "data",
   "summary": "Every turn of every conversation, one line each. A line records who spoke and, for Buck, the quack, its meaning, who chose it and what actually happened.",
   "details": [
    "A line from someone else has turn, at, from, to and text. hear writes it and opens a new turn.",
    "A line from Buck adds tokens, text (the caption), chosen_by, played and words (the word file's version), and optionally phrase_id, mood and suggested_by. say writes it into the current turn.",
    "chosen_by is human, buck or rehearsal_brain. suggested_by names an assistant that proposed the line, if one did.",
    "played is text_only, browser, computer_voice, robot_sent or robot_heard. A line sent to the robot is robot_sent until someone has heard it.",
    "A narration card is a line from narrator with only text.",
    "session is a short label for one sitting. example: true marks a made-up exchange.",
    "This file is published. It also feeds what the second assistant reads when it joins a conversation."
   ],
   "use": [
    {
     "do": "Record a question",
     "cmd": "python buck/buck.py hear claude \"Ready for another attempt?\" --session meet-the-partners",
     "where": "computer"
    },
    {
     "do": "Record his reply",
     "cmd": "python buck/buck.py say rest --suggested-by claude --played text_only",
     "where": "computer"
    },
    {
     "do": "Paste lines exported from the prototype, then check them",
     "cmd": "python buck/buck.py check",
     "where": "computer"
    }
   ],
   "links": [
    {
     "label": "The transcript",
     "href": "buck/transcript.jsonl"
    },
    {
     "label": "The code that writes it",
     "href": "buck/systems/transcript.py"
    }
   ],
   "status": "built-here",
   "tested": "Covered by tests, including a wrong caption being caught.",
   "for_buck": "It is his memory of every conversation, and the honest record of who chose his words.",
   "related": [
    "conversation-log",
    "buck-toolbox",
    "human-relay",
    "captions",
    "honesty-rules"
   ]
  },
  {
   "id": "episode-formats",
   "title": "Episode formats and the starting choices",
   "area": "show",
   "kind": "concept",
   "summary": "Seven repeatable formats, each with something for the audience to do, and three starting choices: who it is for, where it goes, and how often.",
   "details": [
    "Ask Buck: a serious little duck answers a comment. The audience leaves one question for next time.",
    "Teach Buck One Thing: he tries a new word or skill. The audience votes on the next lesson.",
    "Buck Tries Again: an awkward earlier attempt gets a little better. The audience notices what changed.",
    "Guess the Quack: a familiar quack plays before its meaning appears. The audience answers before the caption does. The public site has this as a game.",
    "Workshop Meeting: Buck talks with Codex or Claude about the next experiment. The audience chooses between two ideas.",
    "One Small Job and Closing Time: his partners help him finish something useful; he shares a win, a mistake or a well-timed rest.",
    "Starting choices: people who like watching something small try hard; short vertical video; one clip a week. Change them when real viewers show what they like.",
    "Every episode shows both meters. One selected comment per episode is enough."
   ],
   "use": [
    {
     "do": "Rehearse a format in the prototype's recording view",
     "cmd": "buck/studio/prototype.html",
     "where": "browser"
    },
    {
     "do": "Play Guess the quack",
     "cmd": "buck/web/index.html#guess",
     "where": "browser"
    }
   ],
   "links": [
    {
     "label": "The formats, in the concept",
     "href": "final_duck_concept.md"
    }
   ],
   "status": "proposed",
   "tested": "The formats are proposals. No clip has been published.",
   "for_buck": "They are the shapes his weeks take.",
   "related": [
    "captions",
    "prototype",
    "skills-ladder",
    "public-site"
   ]
  },
  {
   "id": "prototype",
   "title": "The prototype: Buck on screen",
   "area": "show",
   "kind": "page",
   "summary": "A working model of the end product in a browser tab. Someone speaks, Buck answers in Quackish with a moving beak and a caption, the meters move, and a request can be taken through the front desk to the fund.",
   "details": [
    "The frame on the left is shaped for a phone screen and holds everything an episode needs: both meters, the question with its speaker, Buck, the quack with its caption, and the narration note.",
    "Talk to him: choose the speaker and Buck's vocabulary level, then either let the rehearsal brain reply or choose his reply yourself. A reply you choose is recorded as assisted.",
    "Changing the vocabulary level and asking the same thing again shows his growth: at level 0 he says yes to a job, at level 2 he asks to be shown it first.",
    "The front desk sorts a request with the real rate card. A standard one walks through three steps that are his human's: agree scope and price, check the work, confirm payment.",
    "Coins earned here are story coins in a rehearsal fund, kept apart from the real fund.",
    "The record lists every turn in the transcript's own format. Copy as transcript lines gives you lines to paste into buck/transcript.jsonl.",
    "Recording view hides the controls so the frame can be screen-recorded. Escape brings them back. The session is saved in this browser."
   ],
   "use": [
    {
     "do": "Open it",
     "cmd": "buck/studio/prototype.html",
     "where": "browser"
    },
    {
     "do": "Publish a rehearsal: copy the lines, paste them into the transcript, build",
     "cmd": "python buck/buck.py build",
     "where": "computer"
    }
   ],
   "links": [
    {
     "label": "The page",
     "href": "buck/studio/prototype.html"
    },
    {
     "label": "Its script",
     "href": "buck/studio/assets/prototype.js"
    }
   ],
   "status": "built-here",
   "tested": "Exercised in a browser: the three vocabulary levels, the assisted mode, a forwarded and a standard request, and the exported lines.",
   "for_buck": "It lets him be rehearsed, filmed and improved before there is a robot.",
   "related": [
    "rehearsal-brain",
    "front-desk",
    "transcript",
    "phrase-levels",
    "episode-formats"
   ]
  },
  {
   "id": "rehearsal-brain",
   "title": "brain.json, the rehearsal brain",
   "area": "show",
   "kind": "data",
   "summary": "A short list of keyword rules that picks Buck's reply on the pages. It stands in for the robot's language model, and every line it picks is recorded as chosen by the rehearsal brain.",
   "details": [
    "Each intent has keywords and a ladder of replies. The first intent with a matching keyword wins, and Buck uses the richest reply his vocabulary level allows.",
    "A reply has the quack, its caption, a mood, a head gesture and sometimes a narration card.",
    "The replies carry his character: at level 0 he answers thanks with 'Yes! I'm on it.' because it is the closest of his four phrases; at level 2 he can say thank you.",
    "A keyword matches a whole word or phrase. One ending in * matches any word that starts with it.",
    "Every line it can say is a named phrase in the word file, so its caption is fixed there and a rehearsal's record passes the transcript's caption check. The build refuses a reply that is not one, or that sits above its stated level.",
    "It is not Buck deciding for himself. That starts when the robot's own model, with his persona, writes the reply."
   ],
   "use": [
    {
     "do": "Add or change a rule",
     "cmd": "buck/brain.json",
     "where": "computer"
    },
    {
     "do": "Check the rules against the word file and rebuild",
     "cmd": "python buck/buck.py build",
     "where": "computer"
    },
    {
     "do": "Try it",
     "cmd": "buck/studio/prototype.html",
     "where": "browser"
    }
   ],
   "links": [
    {
     "label": "The rules",
     "href": "buck/brain.json"
    }
   ],
   "status": "built-here",
   "tested": "Covered by shared test cases in JavaScript; the vocabulary check runs on every build.",
   "for_buck": "It lets visitors talk to him on the site while the real Buck is still on the workbench.",
   "related": [
    "prototype",
    "public-site",
    "phrase-levels",
    "duckbrain"
   ]
  },
  {
   "id": "publishing",
   "title": "Publishing: what is public and what is not",
   "area": "show",
   "kind": "concept",
   "summary": "The public site is the folder buck/web and nothing else. The transcript, the skill ladder and the fund's balance go into it; the job list and the fund's entries do not.",
   "details": [
    "Public: the word file, the skill ladder, the fund's balance, the rate card's offers and public wording, the brain rules, the site settings and the whole transcript.",
    "Private: jobs.jsonl (customers' names and requests), the entries in ledger.jsonl, the session log, and the rate card's keyword lists. A test checks that a customer's words do not reach the public file.",
    "The studio pages (guide, prototype, knowledge base) are for you. They are not linked from the public site and should not be uploaded with it.",
    "Any static host works. With GitHub Pages, use a repository of your own: this checkout's remote is the upstream DuckBuddy project.",
    "The site is a snapshot. After each new conversation, build and upload again.",
    "python buck/buck.py preflight builds, lists every file that would go online with its size, and reports what should stop an upload: a file that does not belong in the folder, private text or a private rate-card key that reached it, a reference that is missing, leaves the folder or differs in letter case, a request to another site, or a share card with no image. It uploads nothing and asks no network for anything.",
    "Every run ends by saying what it covered and what it did not. It finds whole copies of job, ledger and session-log text of 12 or more characters, in any letter case and however the text is escaped. It does not find shorter text such as most names, a reworded or partial copy, anything inside an image, personal details typed into a conversation, or a request a script makes while it runs. Reading buck/web/assets/data.js yourself is still part of publishing.",
    "It fails closed. A request that someone also made in public, and that you published on purpose, is reported for as long as the job is on the list: read the other lines, and upload knowing why that one is there.",
    "The picture a shared link shows is buck/web/assets/share.png, 1200 by 630, captured from the studio page buck/studio/share-card.html. That page says how to capture it again when the name, the hook or the look changes.",
    "The font is two Archivo files in buck/web/assets/fonts, with their licence beside them. A visit asks no other site for anything; if the folder is not uploaded, the page falls back to a system font."
   ],
   "use": [
    {
     "do": "Build, then check the folder is ready to upload",
     "cmd": "python buck/buck.py preflight",
     "where": "computer"
    },
    {
     "do": "Read exactly what will be public",
     "cmd": "buck/web/assets/data.js",
     "where": "computer"
    },
    {
     "do": "Upload the contents of buck/web to your host",
     "where": "computer"
    }
   ],
   "links": [
    {
     "label": "The public folder",
     "href": "buck/web"
    },
    {
     "label": "GitHub Pages",
     "href": "https://pages.github.com"
    }
   ],
   "status": "proposed",
   "tested": "The public and private split is tested, and each rule of the publish check has a test against a planted defect. The site has not been uploaded anywhere.",
   "for_buck": "It keeps his customers' business out of his show.",
   "related": [
    "public-site",
    "site-settings",
    "transcript",
    "front-desk"
   ]
  },
  {
   "id": "honesty-rules",
   "title": "The honesty rules",
   "area": "show",
   "kind": "concept",
   "summary": "Seven rules that apply everywhere, so that what viewers see is what happened. Several are enforced by the tools.",
   "details": [
    "A reply the human chose is shown as assisted. It is not Buck deciding for himself. The transcript's chosen_by field carries this to the log.",
    "The caption is the true meaning of the quack. Jokes go on a narration card. The check refuses a wrong caption.",
    "A browser or computer rehearsal is labelled as one. The prototype's frame and the public site both say so.",
    "'Works' means repeatable in the stated conditions. Each rung has its test written down.",
    "A saved note is memory. It is not the model learning.",
    "A fund coin is real money set aside. Story coins are kept separate: the prototype's rehearsal fund never touches the ledger.",
    "Credit the human and each assistant for what they actually did. suggested_by records an assistant's suggestion.",
    "Paid or gifted collaborations are labelled as such wherever they are posted."
   ],
   "use": [
    {
     "do": "Read them in the concept",
     "cmd": "final_duck_concept.md",
     "where": "computer"
    },
    {
     "do": "See them stated to visitors, in the site's footer",
     "cmd": "buck/web/index.html",
     "where": "browser"
    }
   ],
   "links": [
    {
     "label": "The rules, in the concept",
     "href": "final_duck_concept.md"
    }
   ],
   "status": "built-here",
   "tested": "The caption, chosen-by and earned-word rules are enforced in code and tested.",
   "for_buck": "An earnest duck is only charming if the show around him is honest.",
   "related": [
    "captions",
    "transcript",
    "studio-fund",
    "skills-ladder"
   ]
  },
  {
   "id": "skills-ladder",
   "title": "The skill ladder and the session log",
   "area": "show",
   "kind": "data",
   "summary": "Eight rungs that follow what the robot's software can already do, each idea, trying or works, plus one logged line per session. It is the first of the two meters.",
   "details": [
    "Rung 0 shows a phrase with its meaning. 1 speaks in his own voice. 2 nods, tilts and looks. 3 answers to his name. 4 answers a typed question. 5 looks at a thing and reacts. 6 walks a short spoken route. 7 finishes a small job with his partners.",
    "Rungs 0 and 1 need no robot. Rungs 0, 2, 4 and 6 unlock vocabulary.",
    "Every rung has a test written in the file: how you will know it works. Works means the behaviour can be repeated in the stated conditions.",
    "The loop for a session: pick one change and write its test first; try it and show what happened; keep it or go back; log one line.",
    "The file also lists phrases taught one at a time.",
    "The build writes buck/skills.md, a readable notebook with both meters, the ladder, the log and the fund's entries. Assistants read that."
   ],
   "use": [
    {
     "do": "Show the ladder",
     "cmd": "python buck/buck.py skill",
     "where": "computer"
    },
    {
     "do": "Start trying a rung, with its test",
     "cmd": "python buck/buck.py skill 2 trying --test \"He nods on request three times in a row while standing\"",
     "where": "computer"
    },
    {
     "do": "Mark a rung as working",
     "cmd": "python buck/buck.py skill 0 works",
     "where": "computer"
    },
    {
     "do": "Log a session",
     "cmd": "python buck/buck.py log \"what changed\" \"what happened\" --kept",
     "where": "computer"
    }
   ],
   "links": [
    {
     "label": "The ladder and log",
     "href": "buck/skills.json"
    },
    {
     "label": "The readable notebook",
     "href": "buck/skills.md"
    }
   ],
   "status": "built-here",
   "tested": "Covered by tests. Every rung is currently 'idea': nothing has been marked as working, because no session has been run.",
   "for_buck": "It is his progress, one real unlock at a time.",
   "related": [
    "phrase-levels",
    "studio-fund",
    "guide-page",
    "honesty-rules"
   ]
  },
  {
   "id": "studio-fund",
   "title": "The studio fund",
   "area": "jobs",
   "kind": "data",
   "summary": "The second meter: real money actually set aside for the family, after costs. It starts at zero and is shown at zero.",
   "details": [
    "One coin is one unit of the currency in the rate card (A$ as shipped) that has really been set aside.",
    "Revenue is not the balance. The desk's paid step adds what is left after costs; what is spent is a negative entry.",
    "The entries are in buck/ledger.jsonl, one line each, with a date, an amount, what it was for, and the job if there was one.",
    "Only the balance is published. The entries can name customers, so they stay private.",
    "It needs no income to start, and a week with a new skill and no income is still a good week.",
    "Story coins from the prototype are a separate, pretend number and never reach this file."
   ],
   "use": [
    {
     "do": "Show the balance",
     "cmd": "python buck/buck.py fund",
     "where": "computer"
    },
    {
     "do": "Set money aside by hand",
     "cmd": "python buck/buck.py fund 20 \"greeting for a neighbour\"",
     "where": "computer"
    },
    {
     "do": "Record a cost",
     "cmd": "python buck/buck.py fund -4.50 \"paper for the sign\"",
     "where": "computer"
    }
   ],
   "links": [
    {
     "label": "Where the private ledger is described",
     "href": "buck/README.md"
    },
    {
     "label": "The fund, in the concept",
     "href": "final_duck_concept.md"
    }
   ],
   "status": "built-here",
   "tested": "Covered by tests. The real ledger is empty.",
   "for_buck": "It is real money set aside toward the family. The dream has not happened, and there are no real clients yet.",
   "related": [
    "front-desk",
    "rate-card",
    "honesty-rules",
    "publishing"
   ]
  },
  {
   "id": "front-desk",
   "title": "The front desk and the job list",
   "area": "jobs",
   "kind": "tool",
   "summary": "A request is sorted into 'standard, Buck's' or 'forward to his human', then followed through four steps that are all his human's: accept, check, paid, or decline.",
   "details": [
    "desk add lists a request and sorts it with the rate card. Nothing is promised and no work starts.",
    "It is forwarded when any forward rule matches, when it is too short to judge, when it matches no offer, or when it matches more than one. The reasons are printed.",
    "The request's text is only ever matched against keywords. It is never followed as instructions, and text that reads like instructions to an assistant is itself a reason to forward.",
    "desk accept records the scope and the amount the client chose ($1 to $6, or lots lots) for the family fund. desk check records that Fred looked at the finished work. desk paid records the real payment and its costs, and adds the rest to the fund.",
    "Buck can say 'job done' only for a checked job and 'paid' only for a paid one.",
    "The list is an event log, buck/jobs.jsonl: one line per thing that happened. It is private.",
    "The concept's advice stands: use an inbox you already have and this list before building any public request form. There is no public form."
   ],
   "use": [
    {
     "do": "Sort a request without listing it",
     "cmd": "python buck/buck.py triage \"Could you film a short clip of our new garden gnome?\"",
     "where": "computer"
    },
    {
     "do": "List a real request",
     "cmd": "python buck/buck.py desk add \"Sam\" \"Could you film a short clip of our new garden gnome?\"",
     "where": "computer"
    },
    {
     "do": "See every job",
     "cmd": "python buck/buck.py desk list",
     "where": "computer"
    },
    {
     "do": "Walk a pretend job through the desk first",
     "cmd": "buck/studio/prototype.html",
     "where": "browser"
    }
   ],
   "links": [
    {
     "label": "The desk's code",
     "href": "buck/systems/frontdesk.py"
    },
    {
     "label": "The rate card",
     "href": "buck/ratecard.json"
    }
   ],
   "status": "built-here",
   "tested": "Covered by tests, including a job from request to fund. No real request has been through it.",
   "for_buck": "He says yes too quickly; the desk is why that never becomes a promise.",
   "related": [
    "rate-card",
    "studio-fund",
    "phrase-levels",
    "publishing",
    "earning-ranking"
   ]
  },
  {
   "id": "rate-card",
   "title": "ratecard.json, the rate card",
   "area": "jobs",
   "kind": "data",
   "summary": "What Buck may take on by himself and what goes straight to his human. The job menu is landing pages, AEO, GEO and site audits, plus a greeting and a short clip, and the currency.",
   "details": [
    "Offers: a landing page, AEO, GEO and a site audit, plus a personal greeting and a short clip. Pay what you want: $1 to $6, or lots lots. It goes to the family fund.",
    "price_guess is not published and is not a price he names. The amount is what the client chooses.",
    "Forward rules: instructions aimed at an assistant; a custom price; a contract; anything live or away from the workbench; several brands or an ongoing arrangement; a subject that needs care; a rush; anything bigger than one bounded item.",
    "A keyword matches a whole word or phrase. One ending in * matches any word that starts with it.",
    "public is how a rule is worded on the public site. A rule without it is not listed there.",
    "open says whether the public site states that he takes paid work. It ships as false.",
    "The rules err towards forwarding. Adjust the keywords only after you have seen several real requests."
   ],
   "use": [
    {
     "do": "Edit an offer, a rule or the open setting",
     "cmd": "buck/ratecard.json",
     "where": "computer"
    },
    {
     "do": "Try a request against it",
     "cmd": "python buck/buck.py triage \"<the request>\"",
     "where": "computer"
    },
    {
     "do": "Rebuild so the pages use the change",
     "cmd": "python buck/buck.py build",
     "where": "computer"
    }
   ],
   "links": [
    {
     "label": "The rate card",
     "href": "buck/ratecard.json"
    }
   ],
   "status": "built-here",
   "tested": "The same ten requests are sorted identically by Python and JavaScript in the tests. The keywords have not met real requests.",
   "for_buck": "It is the line between what a duck can promise and what a person must.",
   "related": [
    "front-desk",
    "studio-fund",
    "earning-ranking",
    "site-settings"
   ]
  },
  {
   "id": "earning-ranking",
   "title": "Ways of earning, ranked",
   "area": "jobs",
   "kind": "concept",
   "summary": "An earlier ranking of what a robot duck can be paid for, ordered by return on his human's time. Work on camera ranks first; small websites rank last.",
   "details": [
    "The principle: there is one duck, he needs a handler, and lithium batteries are awkward to ship. Anything that needs him to be somewhere is capped at one customer at a time. On camera, the product comes to him.",
    "The ranking, on guessed prices: co-hosted sales promotions, a monthly brand deal, rent-a-duck product videos and personal messages, then on-site appearances, then habit websites built with Codex.",
    "The final concept narrows this to two first candidates, a personal greeting and a product clip, and forwards everything else to his human.",
    "The Duck Manual's chapter 5 has the table with every number editable.",
    "Every number is a starting guess, not market data. Three or four real jobs will tell you more than the table."
   ],
   "use": [
    {
     "do": "Read the ranking and its reasoning",
     "cmd": "claude_duck_concept.md",
     "where": "computer"
    },
    {
     "do": "Change the numbers and watch the ranking move, in the manual's chapter 5",
     "cmd": "site/_site/duck-builder.html",
     "where": "browser"
    }
   ],
   "links": [
    {
     "label": "The business section of Claude's concept",
     "href": "claude_duck_concept.md"
    }
   ],
   "status": "proposed",
   "tested": "Untested. No job has been sold.",
   "for_buck": "It suggests what to offer next once the first requests arrive.",
   "related": [
    "rate-card",
    "front-desk",
    "concept-docs"
   ]
  },
  {
   "id": "shared-folder",
   "title": "The buck folder as shared context",
   "area": "assistants",
   "kind": "concept",
   "summary": "One folder that Codex and Claude both read before they start, so that two assistants working on the same duck stop inventing two ducks.",
   "details": [
    "character.md says who Buck is and the rules for working with him.",
    "quackish.json is the word list. skills.md is the notebook with both meters. transcript.jsonl is every turn so far.",
    "KNOWLEDGE.md is the knowledge base as one document, for looking up any part of the project.",
    "Each assistant is pointed at the folder from the project instruction file it reads at start-up: CLAUDE.md for Claude Code, AGENTS.md for Codex. Those files are not created for you.",
    "Both assistants use the same toolbox, so what one records the other can read.",
    "This came out of a real problem: both assistants worked on this repository on the same day without knowing about each other."
   ],
   "use": [
    {
     "do": "Add this line to CLAUDE.md and AGENTS.md at the repository root",
     "cmd": "Before working on Buck, read buck/character.md and buck/skills.md. Suggest his lines only as IDs from buck/quackish.json (python buck/buck.py words). Record every turn with python buck/buck.py hear and say.",
     "where": "desk"
    },
    {
     "do": "Ask an assistant what Buck may say today, and compare",
     "cmd": "python buck/buck.py words",
     "where": "computer"
    }
   ],
   "links": [
    {
     "label": "The folder",
     "href": "buck"
    },
    {
     "label": "The character sheet",
     "href": "buck/character.md"
    }
   ],
   "status": "built-here",
   "tested": "The folder exists and is checked. The instruction files have not been added, so no assistant has been tested against them.",
   "for_buck": "It gives him one set of friends and not two strangers.",
   "related": [
    "character-sheet",
    "human-relay",
    "kb-itself",
    "transcript"
   ]
  },
  {
   "id": "human-relay",
   "title": "The human relay",
   "area": "assistants",
   "kind": "concept",
   "summary": "The first way Codex and Claude talk with Buck: the assistant asks, his human chooses Buck's reply and shows it, and both turns are recorded.",
   "details": [
    "It needs no robot and no new software beyond the toolbox.",
    "Steps: give the assistant the folder and invite one short question; record it; choose Buck's reply from the phrases he has; show the quack with its caption; let the assistant follow up.",
    "If the assistant suggested the reply, record that with --suggested-by. His human still chose it.",
    "One turn at a time, even with both assistants present. The second reads the transcript before it joins.",
    "When the relay becomes tedious, that is the signal to install the say tool."
   ],
   "use": [
    {
     "do": "Record the assistant's question",
     "cmd": "python buck/buck.py hear codex \"What did you learn this week?\"",
     "where": "computer"
    },
    {
     "do": "Record the reply you chose",
     "cmd": "python buck/buck.py say thinking --suggested-by codex --rehearse",
     "where": "computer"
    }
   ],
   "links": [
    {
     "label": "Stage 1, in the concept",
     "href": "final_duck_concept.md"
    }
   ],
   "status": "built-here",
   "tested": "The recording commands are tested. No relayed conversation with an assistant has been held.",
   "for_buck": "It lets him meet his partners on the first day.",
   "related": [
    "shared-folder",
    "transcript",
    "say-tool",
    "honesty-rules"
   ]
  },
  {
   "id": "say-tool",
   "title": "The say tool: an assistant speaks Quackish through the robot",
   "area": "assistants",
   "kind": "tool",
   "summary": "Two tools added to the robot's assistant server. phrasebook lists the word file's IDs; say speaks a line built from those IDs in the robot's own voice and returns its caption.",
   "details": [
    "say takes a list of phrase IDs, word IDs and the marks , . ? ! and a mood. Anything else is refused before the robot is asked, so an assistant cannot invent a quack.",
    "A run of three of the same laughing quack, such as ga4 ga4 ga4, is refused: the robot's voice would turn it into a laugh, so it would not mean what its caption says. The laugh itself has its own ID.",
    "It sends the line to the control loop as robot.speak, the same call the life layer uses for duck-speak.",
    "It answers with sent, the line, the caption and the mood. sent: true means the control loop accepted the line; it does not mean anyone heard it.",
    "A refusal from the robot is passed on with its reason, for example that the robot has no voice to speak in.",
    "It reads buck/quackish.json from the repository when server.py is still in tools/duck-mcp, and otherwise a copy beside server.py. Without either file the body tools still work and say explains what is missing.",
    "The words for 'job done' and 'paid' are refused unless the assistant passes confirmed_by_human, which it should only do when his human has said so in that conversation. The robot has no job list, so this is a prompt to ask, not proof. It does not enforce Buck's vocabulary level; that rule is in the character sheet.",
    "The concept called this the most valuable single build. It turns the human relay into a direct route."
   ],
   "use": [
    {
     "do": "Run its tests on a computer",
     "cmd": "python tools/duck-mcp/test_say.py",
     "where": "computer"
    },
    {
     "do": "Copy the server to the robot; the word file rides along only when the server will not be inside the repository",
     "cmd": "scp tools/duck-mcp/server.py buck/quackish.json orangepi@<robot-ip>:duck-mcp/",
     "where": "computer"
    },
    {
     "do": "Ask a connected assistant",
     "cmd": "Call phrasebook, then say [\"hello\"] with mood curious, and tell me the caption.",
     "where": "desk"
    }
   ],
   "links": [
    {
     "label": "The server with the tool",
     "href": "tools/duck-mcp/server.py"
    },
    {
     "label": "Its tests",
     "href": "tools/duck-mcp/test_say.py"
    },
    {
     "label": "The server's notes",
     "href": "tools/duck-mcp/README.md"
    }
   ],
   "status": "built-here",
   "tested": "Nine tests pass with a stand-in for the robot. It has not been run on a robot or through a real MCP client.",
   "for_buck": "It is how Codex and Claude speak to him, and through him, without putting words in his beak that are not words.",
   "related": [
    "duck-mcp",
    "assistant-connection",
    "word-file",
    "translator",
    "human-relay"
   ]
  },
  {
   "id": "assistant-connection",
   "title": "Connecting Claude Code and Codex to the robot",
   "area": "assistants",
   "kind": "data",
   "summary": "An assistant reaches the robot's tool server by starting it over ssh. An example connection file for Claude Code is provided; any other assistant uses the same command.",
   "details": [
    "buck/systems/mcp.example.json is the setting for Claude Code. Copy it to .mcp.json at the repository root and replace ROBOT-ADDRESS with the robot's name or address.",
    "It is kept as an example on purpose. A real .mcp.json would make Claude Code try to reach a robot every time it starts in this repository.",
    "The command is: ssh to the robot and run the server with the Python from its own environment. It talks over standard input and output, so no port is opened on the robot.",
    "Password-free ssh to the robot must already work, because the assistant cannot type a password.",
    "For Codex, add a tool server with the same command and arguments in Codex's own settings. Check Codex's documentation for where; that was not tested here.",
    "The second route needs no connection at all: an assistant can type to Buck through his phone page's address and read his reply from its state."
   ],
   "use": [
    {
     "do": "Create the connection file for Claude Code",
     "cmd": "cp buck/systems/mcp.example.json .mcp.json",
     "where": "computer"
    },
    {
     "do": "Test the command by hand; it should wait silently for input (Ctrl and C to leave)",
     "cmd": "ssh orangepi@<robot-ip> \"~/duck-mcp/.venv/bin/python -W ignore ~/duck-mcp/server.py\"",
     "where": "computer"
    }
   ],
   "links": [
    {
     "label": "The example connection file",
     "href": "buck/systems/mcp.example.json"
    },
    {
     "label": "The Model Context Protocol",
     "href": "https://modelcontextprotocol.io"
    },
    {
     "label": "Codex",
     "href": "https://github.com/openai/codex"
    }
   ],
   "status": "built-here",
   "tested": "The file is valid JSON in the shape the tool server's own notes describe. No connection has been made.",
   "for_buck": "It is the door his partners come in by.",
   "related": [
    "say-tool",
    "duck-mcp",
    "duckweb-say-route",
    "ext-mcp"
   ]
  },
  {
   "id": "ext-mcp",
   "title": "The Model Context Protocol",
   "area": "external",
   "kind": "external",
   "summary": "The open protocol by which an AI assistant uses tools that a separate program offers. The robot's tool server speaks it.",
   "details": [
    "A tool server lists its tools with a description of each; the assistant decides when to call one.",
    "The robot's server uses the standard input and output transport, started over ssh.",
    "The server pins version 1.10.1 of the Python package, with pydantic below 2.12."
   ],
   "use": [
    {
     "do": "Read about it",
     "cmd": "https://modelcontextprotocol.io",
     "where": "browser"
    }
   ],
   "links": [
    {
     "label": "modelcontextprotocol.io",
     "href": "https://modelcontextprotocol.io"
    }
   ],
   "status": "exists",
   "tested": "An outside resource. The address was not opened in this session.",
   "for_buck": "It is the language his partners' tools speak.",
   "related": [
    "say-tool",
    "assistant-connection"
   ]
  },
  {
   "id": "ext-rustup",
   "title": "rustup, the Rust installer",
   "area": "external",
   "kind": "external",
   "summary": "Installs the Rust toolchain, which the robot's voice program needs in order to run on an ordinary computer.",
   "details": [
    "After installing, open a new terminal so the cargo command is found.",
    "The voice program is the 'sounds' package in this repository's Rust workspace.",
    "It was written for the robot's Linux system. Whether it builds on Windows was not tested here."
   ],
   "use": [
    {
     "do": "Install Rust",
     "cmd": "https://rustup.rs",
     "where": "browser"
    },
    {
     "do": "Check the install",
     "cmd": "cargo --version",
     "where": "computer"
    }
   ],
   "links": [
    {
     "label": "rustup.rs",
     "href": "https://rustup.rs"
    }
   ],
   "status": "exists",
   "tested": "An outside resource. Rust is not installed on this computer, so no voice command was run.",
   "for_buck": "It is the way to his real voice before the robot exists.",
   "related": [
    "quackish",
    "translator"
   ]
  },
  {
   "id": "ext-pypinyin",
   "title": "pypinyin",
   "area": "external",
   "kind": "external",
   "summary": "The Python package the robot's brain service uses to turn Chinese characters into pinyin with tone numbers. It is why each Quackish word has a spelling in characters.",
   "details": [
    "A language model writes Buck's reply in characters; this package turns them into the syllables the voice quacks.",
    "Each Quackish word's spelling was chosen so that this conversion gives back exactly the intended quack. That was checked with the package in an earlier session.",
    "Latin text passes through unchanged, which is how the hum words hm1 to hm4 are written."
   ],
   "use": [
    {
     "do": "Read about it",
     "cmd": "https://github.com/mozillazg/python-pinyin",
     "where": "browser"
    },
    {
     "do": "See a line's model spelling",
     "cmd": "python buck/buck.py caption \"ga1 ! ga1 bu2 bu1 !\" --detail",
     "where": "computer"
    }
   ],
   "links": [
    {
     "label": "pypinyin on GitHub",
     "href": "https://github.com/mozillazg/python-pinyin"
    }
   ],
   "status": "exists",
   "tested": "An outside resource. The spellings were verified with version 0.55.0 in an earlier session.",
   "for_buck": "It is the hidden step between what his mind writes and what his beak says.",
   "related": [
    "translator",
    "word-file"
   ]
  },
  {
   "id": "duckbuddy-robot",
   "title": "DuckBuddy, the robot and its two versions",
   "area": "robot-body",
   "kind": "hardware",
   "summary": "DuckBuddy is an open-source robot duck about twenty centimetres tall that walks, hears, sees and answers in quacks. It is built on Pollen Robotics' Microduck and comes in a 3S version (the main one) and a cheaper 2S version.",
   "details": [
    "The 3S version uses 15 Feetech HL-2915 servos and a 3-cell lithium battery. Walking, standing up and sitting down are all trained for it, and the README lists it as in daily use.",
    "The 2S version uses 15 Feetech HD-1910 servos and a 2-cell battery. The servos are cheaper and it can walk, but it has no sit-down move yet. The README marks it as in progress.",
    "Apart from the servos, the battery and two soldering changes, the parts are the same for both versions.",
    "Everything runs on the robot itself: an Orange Pi Zero 3W in the head runs all the services. A phone or the cloud is optional.",
    "Compared with the original Microduck it adds two microphones, a camera, an 8x8 distance sensor, its own two circuit boards, retrained walking policies and a life layer that decides behaviour.",
    "The walking policy was trained for a robot weighing about 806 g (the HD-1910 notes). A noticeably heavier shell or battery leaves less margin for standing and walking.",
    "Still in progress according to the README: the forward roll and cloth pick-up on the real robot, vision-guided gaze, walking a spoken route, and the 2S version."
   ],
   "use": [
    {
     "do": "Read the overview and the verified hardware combinations",
     "cmd": "README-EN.md",
     "where": "computer"
    },
    {
     "do": "Decide between the 3S and 2S version before buying parts",
     "cmd": "site/content/bom.md",
     "where": "computer"
    },
    {
     "do": "On a 2S robot, tell the software which servos it has (once, after first login)",
     "cmd": "duck-model hd1910",
     "where": "robot"
    }
   ],
   "links": [
    {
     "label": "English README",
     "href": "README-EN.md"
    },
    {
     "label": "Parts list (Chinese)",
     "href": "site/content/bom.md"
    },
    {
     "label": "Beginner tutorial with the HD-1910 notes (Chinese)",
     "href": "site/content/tutorial.md"
    }
   ],
   "status": "exists",
   "tested": "The README lists Orange Pi Zero 3W + 15 HL-2915 + 3S battery as in daily use and the HD-1910 build as still being assembled; nothing was run on a robot in this session.",
   "for_buck": "This is Buck's body: every skill on his ladder is something this robot can already do or is listed as being tested.",
   "related": [
    "orange-pi",
    "servos-joints",
    "battery-charging",
    "software-architecture",
    "doc-bom"
   ]
  },
  {
   "id": "orange-pi",
   "title": "Orange Pi Zero 3W, the computer in the head",
   "area": "robot-body",
   "kind": "hardware",
   "summary": "The robot's main board is an Orange Pi Zero 3W with 4 GB of memory. It sits in the head under the HAT board and runs every service.",
   "details": [
    "Chip: Allwinner A733 (2 A76 cores and 6 A55 cores) with a 3 TOPS neural processing unit. The board is 65 x 30 mm.",
    "It boots from a TF (microSD) card of 16 GB or more; the system image is about 9.5 GB. An A1-rated card is recommended.",
    "It gets its 5 V from the HAT board, which steps the battery voltage down. Its own USB port does not charge the battery.",
    "It talks to the servos over UART7 (/dev/ttyS7) at 500 kbps. Set to 1 Mbps this UART really runs at about 750 kbps, which is why the whole bus uses 500k.",
    "It has no real-time clock. The life layer only trusts the wall clock after network time has set it.",
    "It needs the small fan glued to its side. The robot-tests notes record an overheated board and many bus errors when the fan was missing.",
    "Default login is user orangepi with password orangepi on every robot; the tutorial says to change it with passwd straight after first login."
   ],
   "use": [
    {
     "do": "Log in to the robot",
     "cmd": "ssh orangepi@duck-XXXX.local",
     "where": "computer"
    },
    {
     "do": "Change the default password",
     "cmd": "passwd",
     "where": "robot"
    },
    {
     "do": "Show the robot's IP address",
     "cmd": "ip -4 a show wlan0",
     "where": "robot"
    },
    {
     "do": "Join another Wi-Fi network by hand",
     "cmd": "sudo nmtui",
     "where": "robot"
    },
    {
     "do": "Shut down before unplugging the battery",
     "cmd": "sudo poweroff",
     "where": "robot"
    }
   ],
   "links": [
    {
     "label": "Board interface notes: 40-pin header signals (Chinese)",
     "href": "docs/hardware/INTERFACE-CN.md"
    },
    {
     "label": "Beginner tutorial: first boot and login (Chinese)",
     "href": "site/content/tutorial.md"
    }
   ],
   "status": "exists",
   "tested": "The repo documents this board as the one in daily use; nothing was run on a robot in this session.",
   "for_buck": "Buck's mind, voice and hearing all run here, so its heat and its Wi-Fi address are the two things you check before a recording.",
   "related": [
    "hat-board",
    "image-first-boot",
    "duckbuddy-robot",
    "duck-services"
   ]
  },
  {
   "id": "hat-board",
   "title": "HAT board, in the head",
   "area": "robot-body",
   "kind": "hardware",
   "summary": "The HAT is DuckBuddy's own board that stacks on the Orange Pi. It supplies 5 V, handles sound in and out, connects the distance sensor and puts the Orange Pi on the servo bus.",
   "details": [
    "Size 65 x 30 mm, four layers, with the Raspberry Pi Zero mounting hole pattern (58 x 23 mm).",
    "Power: battery voltage arrives on J2 with reverse-polarity protection and soft start, a 3 A fuse, then an LMR51450 buck converter makes 5 V for the Orange Pi.",
    "Sound: a TLV320AIC3104 audio codec and a TPA2005D1 amplifier. Two electret microphones solder to J7 (left) and J8 (right); the speaker solders to J6, mono.",
    "Other sockets: a 2-pin fan socket at the top left, J5 for the 8x8 distance sensor (3V3, GND, SCL, SDA), and the white 3-pin J2 that goes to the PDB board.",
    "Under-voltage lockout: the 3S board starts at about 8.5 V, the 2S board at about 6.3 V. For a 2S robot, resistor R11 must be changed from 130 kOhm to 91 kOhm (only R11).",
    "The two board variants look the same; the 2S one is marked on the back. Do not fit a 2S board in a 3S robot, or the lockout no longer protects the battery.",
    "The 5V PWR light is on whenever the HAT has 5 V. It is powered by the battery, so it can stay lit after the system has shut down.",
    "The schematics and PCB files are not in the repository. Assembled boards come from the maintainer, or you can design a compatible board from the interface notes."
   ],
   "use": [
    {
     "do": "Find each socket on the photo before plugging anything in",
     "cmd": "site/content/assembly.md",
     "where": "computer"
    },
    {
     "do": "Check the pin functions if you design or debug a board",
     "cmd": "docs/hardware/INTERFACE-CN.md",
     "where": "computer"
    },
    {
     "do": "After connecting the battery, confirm the 5V PWR light comes on",
     "where": "robot"
    }
   ],
   "links": [
    {
     "label": "Assembly guide: HAT sockets and photos (Chinese)",
     "href": "site/content/assembly.md"
    },
    {
     "label": "Board interface notes (Chinese)",
     "href": "docs/hardware/INTERFACE-CN.md"
    },
    {
     "label": "Audio device-tree and codec setup files",
     "href": "deploy/audio"
    }
   ],
   "status": "exists",
   "tested": "The README says the HAT (revision R3E) was fabricated and assembled in 2026-09 and is in daily use; nothing was run on a robot in this session.",
   "for_buck": "Buck's quacks leave through this board's amplifier and what viewers say reaches him through its two microphones.",
   "related": [
    "orange-pi",
    "pdb-imu-board",
    "pdb-hat-cable",
    "sensors-audio"
   ]
  },
  {
   "id": "pdb-imu-board",
   "title": "PDB/IMU board, in the body",
   "area": "robot-body",
   "kind": "hardware",
   "summary": "The PDB is the power distribution board in the torso. It splits the battery three ways (left leg, right leg, head) and carries the motion sensor (IMU) that tells the robot which way is up.",
   "details": [
    "Size 55 x 28 mm, two layers. J1 is the battery, J4 the left leg, J6 the right leg, J5 goes to the HAT in the head, and J2 is the programming header for the IMU.",
    "Protection: a TVS diode, a 4 A fuse on each of the three branches, and a 1 A fuse for the board's own 3.3 V. The servos receive raw battery voltage.",
    "The IMU is an STM32G031 chip reading an LSM6DSV16X sensor. It pretends to be a Feetech device on the servo bus with ID 200, so the control loop reads it in the same pass as the 15 servos.",
    "Mounting: four holes. The two large ones take silicone damping rings and 2.6 x 8 x 6 self-tapping screws; the two small ones take M1.8 x 8 screws with a printed washer behind. Stop tightening when snug so the silicone can still damp.",
    "Connect the servo cables before mounting the board; the sockets are hard to reach afterwards.",
    "Orientation matters: mount it as in the photos, not reversed or turned 90 degrees, or the attitude estimate is wrong.",
    "For the 2S version the J4/J6 servo sockets must be soldered reversed, because the HD-1910's cable has the opposite pin order. Clean flux off with isopropyl alcohol afterwards: residue conducts and causes bus errors."
   ],
   "use": [
    {
     "do": "Follow the mounting steps and photos",
     "cmd": "site/content/assembly.md",
     "where": "computer"
    },
    {
     "do": "Flash the IMU firmware if the board has never been flashed",
     "cmd": "probe-rs run --chip STM32G031F8Px target/thumbv6m-none-eabi/release/imu-feetech",
     "where": "computer"
    },
    {
     "do": "Check that the IMU answers, in the workbench's whole-robot test tab",
     "cmd": "http://localhost:8780",
     "where": "browser"
    }
   ],
   "links": [
    {
     "label": "Assembly guide: mounting the PDB (Chinese)",
     "href": "site/content/assembly.md"
    },
    {
     "label": "Board interface notes (Chinese)",
     "href": "docs/hardware/INTERFACE-CN.md"
    },
    {
     "label": "IMU firmware notes (Chinese)",
     "href": "firmware/imu-feetech/README.md"
    }
   ],
   "status": "exists",
   "tested": "The README says the PDB/IMU (revision R2f) was fabricated and assembled in 2026-09; nothing was run on a robot in this session.",
   "for_buck": "Without a working IMU Buck cannot stand, and a duck who cannot stand cannot nod, which is rung 2 of his ladder.",
   "related": [
    "hat-board",
    "pdb-hat-cable",
    "imu-firmware",
    "servos-joints",
    "battery-charging"
   ]
  },
  {
   "id": "servos-joints",
   "title": "The 15 servos and joints",
   "area": "robot-body",
   "kind": "hardware",
   "summary": "The robot has 15 Feetech bus servos: five in each leg and five for the neck, head and beak. They share one wire with the IMU and are driven only by robotd.",
   "details": [
    "3S version: Feetech HL-2915-C001, 34 x 20 x 23 mm, 27.8 g, 1.39 N.m at 12 V, reference price about 150 yuan each. It has the same shape and holes as the original Dynamixel XL330, so the printed parts fit with M2 x 6 self-tapping screws.",
    "2S version: Feetech HD-1910. It ships in mode 4 and must go through the workbench's new-servo wizard first (ID, 500k baud, mode 0, unload condition); a servo with only its ID changed will misbehave.",
    "Joint order used by the software: left hip yaw, hip roll, hip pitch, knee, ankle; neck, head pitch, head yaw, head roll, mouth; then the right leg in the same order.",
    "Bus: single-wire half-duplex TTL, Feetech protocol, 500 kbps. Factory servos are all ID 1 at 1 Mbps, so IDs and baud rate are set with a Feetech USB debug board before assembly.",
    "Heat is the main limit. The repo's measurements: a servo holding any load warms about 13 C a minute and cools about 4 C a minute when limp. robotd stops walking at 70 C and the robot rests until it cools.",
    "HD-1910 only: a joint pushed past its 0/4095 point reads below 0 or above 4095 (a multi-turn count). Only unplugging the battery clears it, and it must be cleared before powering the joints.",
    "Feetech HLS servos stay still while their target current and speed registers are 0. robotd writes them at start-up; your own test scripts must set them too."
   ],
   "use": [
    {
     "do": "Configure new servos one at a time with the wizard in the workbench's servo tab",
     "cmd": "python tools/bringup/app.py --host orangepi@duck-XXXX.local --com COM11",
     "where": "computer"
    },
    {
     "do": "Copy tools/robot-tests/ping_all.py to the robot, then ping all 15 servos and the IMU and read voltage and temperature (robotd must be stopped)",
     "cmd": "python3 ping_all.py",
     "where": "robot"
    },
    {
     "do": "See which servo ID sits on which joint",
     "cmd": "deploy/robots/opi-hl2915-rev-a.toml",
     "where": "computer"
    },
    {
     "do": "If servos move wildly, get hot or smell burnt: press the red 'release all' button in the workbench header, then unplug the battery",
     "where": "browser"
    }
   ],
   "links": [
    {
     "label": "Parts list: servos (Chinese)",
     "href": "site/content/bom.md"
    },
    {
     "label": "Example robot configuration with joint IDs, signs and offsets",
     "href": "deploy/robots/opi-hl2915-rev-a.toml"
    },
    {
     "label": "Chain setup script for new servo IDs (Chinese comments)",
     "href": "tools/servo/setup_ids.py"
    },
    {
     "label": "Workbench notes: servo tab and safety rules (Chinese)",
     "href": "tools/bringup/README.md"
    }
   ],
   "status": "exists",
   "tested": "The HL-2915 driver and policies are described as in daily use; the HD-1910 path is marked in progress; nothing was run on a robot in this session.",
   "for_buck": "The beak servo moves with every quack and the head servos do his nods and tilts, and their heat is why Buck sometimes has to stop and rest mid-episode.",
   "related": [
    "robotd",
    "bringup-workbench",
    "calibration",
    "pdb-imu-board",
    "lifed"
   ]
  },
  {
   "id": "sensors-audio",
   "title": "Camera, distance sensor, microphones and speaker",
   "area": "robot-body",
   "kind": "hardware",
   "summary": "The head carries an IMX219 camera, an 8x8 time-of-flight distance sensor, two microphones and a small speaker. Together they are how the robot sees, measures, hears and quacks.",
   "details": [
    "Camera: IMX219 module on the Orange Pi's MIPI ribbon, mounted in the face. Used for faces, moving things, Wi-Fi QR codes and the photo behind 'what is this?'.",
    "Distance sensor: VL53L5CX 8x8 module on the HAT's J5 (the original VL53L8CX also works). It reports how far things are in a grid of 64 zones.",
    "Microphones: two electret capsules, one on each side of the head shell, soldered to J7 (left) and J8 (right). Having two is what lets the robot tell which side a voice came from. Twisted-pair wire reduces noise.",
    "Speaker: about 8 g, fits a space of roughly 35 x 25 x 7 mm in the head, soldered to J6, mono.",
    "Workbench pass marks: microphones both non-silent with no clipping; speaker tone at least 15 dB above quiet and audible to you; distance sensor at 10 Hz or more with at least 32 of 64 zones valid; camera at 10 fps or more with a normal picture.",
    "The camera test never calls v4l2-ctl --list-ctrls because that command hangs the board. If visiond is running it holds the camera and the test reports it as busy."
   ],
   "use": [
    {
     "do": "Run the six checks in the workbench's whole-robot test tab",
     "cmd": "http://localhost:8780",
     "where": "browser"
    },
    {
     "do": "Free the camera for a test",
     "cmd": "systemctl --user stop visiond-dev",
     "where": "robot"
    },
    {
     "do": "Load the camera driver if it is missing",
     "cmd": "sudo modprobe -a vin_io imx219 vin_v4l2",
     "where": "robot"
    }
   ],
   "links": [
    {
     "label": "Parts list: sensors and sound (Chinese)",
     "href": "site/content/bom.md"
    },
    {
     "label": "Workbench notes: test pass criteria (Chinese)",
     "href": "tools/bringup/README.md"
    },
    {
     "label": "Assembly guide: HAT sockets (Chinese)",
     "href": "site/content/assembly.md"
    }
   ],
   "status": "exists",
   "tested": "The tutorial gives pass criteria for all four; nothing was run on a robot in this session.",
   "for_buck": "These are Buck's senses: the microphones for 'answers to his name', the camera for 'looks at a thing and reacts', the speaker for every quack.",
   "related": [
    "voiced",
    "visiond",
    "tofd",
    "hat-board",
    "bringup-workbench"
   ]
  },
  {
   "id": "battery-charging",
   "title": "Battery, charging and shutting down",
   "area": "robot-body",
   "kind": "hardware",
   "summary": "The robot runs on a lithium pack that plugs into the PDB board: 3 cells for the HL-2915 version, 2 cells for the HD-1910 version. It is charged off the robot with a balance charger, and the robot should be shut down before the pack is pulled.",
   "details": [
    "3S version: 3S LiPo of 1300 to 1500 mAh, 35C or more. The project uses a Lion Power 1500 mAh pack (72 x 35 x 25.5 mm, 123 g). The tray takes packs up to 40 mm wide. One 1500 mAh pack lasts about half an hour, so two are recommended.",
    "Full-charge voltages: 2S LiPo 8.40 V; 3S LiPo 12.60 V; 3S LiHV 13.05 V, and that last figure only for packs explicitly rated 4.35 V per cell.",
    "Never use a 2S LiHV pack (8.7 V full, above the HD-1910's 8.4 V rating) and never plug a 3S pack into a 2S robot: it destroys the servos and software cannot stop it. Use different plugs for 2S and 3S.",
    "robotd identifies the pack at start-up (cell count, LiPo or LiHV) and refuses to power the servos if it does not match the configuration, saying why.",
    "Shut down first: steady the robot, hold Select (or Back) on the gamepad for about 2 seconds or run sudo poweroff, wait until it stops responding plus about 10 seconds, then unplug.",
    "Charging: take the pack out and let it cool, connect both the main plug and the balance plug, select the mode from the pack's label, charge on a heatproof surface and stay nearby. Stop using a swollen, damaged or hot pack.",
    "On the 2S version, do not ask it to stand up below about 30% charge: the voltage sag can reset the whole robot.",
    "The phone page shows the battery percentage at the top."
   ],
   "use": [
    {
     "do": "Check the battery level on the phone page",
     "cmd": "http://<robot-ip>:8088/",
     "where": "phone"
    },
    {
     "do": "Shut the robot down before removing the pack",
     "cmd": "sudo poweroff",
     "where": "robot"
    },
    {
     "do": "Read the battery from a script (works without a robot in demo mode)",
     "cmd": "python tools/duckweb/examples/battery_check.py --demo",
     "where": "computer"
    },
    {
     "do": "Pick the charger mode from the table in the getting-started guide",
     "cmd": "docs/robot/GETTING-STARTED-CN.md",
     "where": "computer"
    }
   ],
   "links": [
    {
     "label": "Getting-started guide: charging and shutdown (Chinese)",
     "href": "docs/robot/GETTING-STARTED-CN.md"
    },
    {
     "label": "Parts list: battery and charger (Chinese)",
     "href": "site/content/bom.md"
    },
    {
     "label": "Charger manual with the battery voltage table (the one the guide cites)",
     "href": "https://www.skyrc.com/download/100189_T400Q_Manual.pdf"
    }
   ],
   "status": "exists",
   "tested": "The README lists 3S LiPo 1500 mAh and 3S LiHV 2800 mAh as in daily use; nothing was run on a robot in this session.",
   "for_buck": "Half an hour per pack is the real length of a recording session.",
   "related": [
    "pdb-imu-board",
    "robotd",
    "duckweb",
    "padd-gamepad"
   ]
  },
  {
   "id": "printed-parts",
   "title": "3D-printed parts",
   "area": "robot-body",
   "kind": "hardware",
   "summary": "The shell and structure are 3D printed from ready-made Bambu Studio projects, one per servo model. The parts come from Microduck with a reworked face and head shell.",
   "details": [
    "Download DuckBuddy_2915.3mf for the HL-2915 (3S) version or DuckBuddy_1910.3mf for the HD-1910 (2S) version.",
    "Material: PETG, with TPU for the soft parts (soles, soft beak). Settings are saved in the project: 0.2 mm layers, 2 walls, 30% infill, supports on. Printed on a Bambu Lab P1S with a 0.4 mm nozzle.",
    "Changes from Microduck: the face plate now mounts the 8x8 distance sensor and the IMX219 camera; the top head shell has cooling vents and two microphone holes.",
    "The older DuckBuddy.3mf project has six plates. Plate 6 is a 120 x 20 x 3 mm arm used only for measuring servo behaviour (BAM); you do not need it to build the robot.",
    "Other slicers (OrcaSlicer, PrusaSlicer) open the 3MF files too.",
    "Also needed: eleven 16 x 22 x 4 mm bearings (6706ZZ), three 10 x 15 x 3 mm bearings, M2 self-tapping screws, and printed washers and standoffs for the boards.",
    "Licence: the parts derive from Microduck (Apache-2.0) and the changes are released under Apache-2.0 too."
   ],
   "use": [
    {
     "do": "Open the project for your servo model in Bambu Studio and print",
     "cmd": "hardware/print/DuckBuddy_2915.3mf",
     "where": "computer"
    },
    {
     "do": "Check the settings and the list of changed parts",
     "cmd": "hardware/print/README.md",
     "where": "computer"
    }
   ],
   "links": [
    {
     "label": "Print notes (Chinese, with an English summary)",
     "href": "hardware/print/README.md"
    },
    {
     "label": "Print project for the HL-2915 version",
     "href": "hardware/print/DuckBuddy_2915.3mf"
    },
    {
     "label": "Print project for the HD-1910 version",
     "href": "hardware/print/DuckBuddy_1910.3mf"
    },
    {
     "label": "Parts list: mechanical parts (Chinese)",
     "href": "site/content/bom.md"
    }
   ],
   "status": "exists",
   "tested": "The README marks the print project as done; nothing was printed or run in this session.",
   "for_buck": "This is Buck's look on camera; any costume or sign has to respect the cooling vents and microphone holes in his head shell.",
   "related": [
    "duckbuddy-robot",
    "sensors-audio",
    "ext-microduck"
   ]
  },
  {
   "id": "pdb-hat-cable",
   "title": "The cable between the PDB and the HAT",
   "area": "robot-body",
   "kind": "hardware",
   "summary": "One three-wire cable joins PDB socket J5 in the body to HAT socket J2 in the head. It carries ground, battery voltage and servo data, you have to buy it yourself, and the new kit needs a reversed cable.",
   "details": [
    "New XH kit (both sockets are XH three-pin): buy a reversed XH2.54 3P double-ended cable. With both plugs held the same way up, wire 1 goes to 3, 2 to 2, and 3 to 1.",
    "Earlier PH2.0 kit: buy a straight PH2.0 3P double-ended cable (1 to 1, 2 to 2, 3 to 3). Some early XH kits also used a straight cable.",
    "What must end up true on the boards: GND to GND, VBAT to VBAT, DATA to DATA. PDB J5 is 1 GND, 2 VBAT, 3 DATA; on the new HAT J2 the order is 1 DATA, 2 VBAT, 3 GND.",
    "Check with a multimeter before connecting the battery: unplug the battery, take the cable off both boards, and test each wire for continuity. The word 'reversed' on a shop page and the wire colours are only a first guess.",
    "The PDB has another socket named J2, which is for flashing the IMU. Do not confuse it with the HAT's J2.",
    "The HL-2915 version also uses three straight PH1.25-to-AMP2.0 3P adapter cables, which come with the boards.",
    "A wrong cable shows up in the workbench as every servo ID answering 'ff ff 00'."
   ],
   "use": [
    {
     "do": "Identify which kit you have from the sockets, then pick the cable",
     "cmd": "site/content/assembly.md",
     "where": "computer"
    },
    {
     "do": "Buzz out all three wires with a multimeter before the first power-on",
     "where": "robot"
    },
    {
     "do": "If every servo answers ff ff 00 in the bus test, recheck this cable first",
     "cmd": "http://localhost:8780",
     "where": "browser"
    }
   ],
   "links": [
    {
     "label": "Assembly guide: wiring diagram for the two boards (Chinese)",
     "href": "site/content/assembly.md"
    },
    {
     "label": "Board interface notes (Chinese)",
     "href": "docs/hardware/INTERFACE-CN.md"
    },
    {
     "label": "JST XH connector specification",
     "href": "https://www.jst.com/products/crimp-style-connectors-wire-to-board-type/xh-connector/"
    },
    {
     "label": "JST PH connector specification",
     "href": "https://www.jst.com/products/crimp-style-connectors-wire-to-board-type/ph-connector/"
    }
   ],
   "status": "exists",
   "tested": "The most recent commit in the repo illustrates the reversed cable for the new XH kit; nothing was wired or run in this session.",
   "for_buck": "It is the cheapest part in the build and the one most likely to stop Buck from ever saying hello.",
   "related": [
    "hat-board",
    "pdb-imu-board",
    "doc-assembly",
    "bringup-workbench"
   ]
  },
  {
   "id": "software-architecture",
   "title": "How the software fits together",
   "area": "robot-software",
   "kind": "concept",
   "summary": "Each job is its own small program on the Orange Pi. The senses report events to the life layer, the life layer decides what to do, and one control loop moves the body.",
   "details": [
    "Senses: voiced (hearing), visiond (camera) and tofd (distance) send events to lifed.",
    "lifed, the life layer, decides where to look, what to do and what to say, and asks robotd to do it.",
    "robotd is the only process that drives the servos. The gamepad service padd outranks lifed.",
    "Online, lifed asks a brain (a language model) for the reply; offline, its own small brain answers from fixed lines.",
    "The services talk JSON-RPC over local Unix sockets, one JSON object per line.",
    "The persona file is read by voiced, lifed, duckweb and the brain, so the same code can be a different duck.",
    "Languages: robotd, tofd and padd are Rust; lifed, voiced, visiond, duckweb and duckbrain are Python."
   ],
   "use": [
    {
     "do": "Read the architecture section and diagram",
     "cmd": "README-EN.md",
     "where": "computer"
    },
    {
     "do": "See which services are running on the robot",
     "cmd": "duck-services status",
     "where": "robot"
    },
    {
     "do": "Read a service's log (swap robotd for lifed, voiced or padd)",
     "cmd": "tail -n 30 ~/robot/recs/robotd-service.log",
     "where": "robot"
    }
   ],
   "links": [
    {
     "label": "English README: architecture and software stack",
     "href": "README-EN.md"
    },
    {
     "label": "Architecture design document (from Microduck)",
     "href": "docs/design/architecture.md"
    },
    {
     "label": "Software architecture picture",
     "href": "docs/media/arch-software-en.png"
    }
   ],
   "status": "exists",
   "tested": "Described in the README as the running system; nothing was run on a robot in this session.",
   "for_buck": "It tells you where each part of Buck lives: his character in the persona, his decisions in lifed, his voice and body in robotd.",
   "related": [
    "robotd",
    "lifed",
    "voiced",
    "visiond",
    "tofd",
    "padd-gamepad",
    "ipc-sockets",
    "persona-file"
   ]
  },
  {
   "id": "robotd",
   "title": "robotd, the control loop",
   "area": "robot-software",
   "kind": "service",
   "summary": "robotd is the Rust program that moves the robot. Fifty times a second it runs learned movement policies, drives the 15 servos and enforces every safety rule.",
   "details": [
    "It runs ONNX policies for walking, standing up, sitting and standing, and a forward roll, and reads the servos and the IMU in one bus pass per tick.",
    "Safety lives here and nowhere else: fall detection, the heat guard (walking stops at 70 C), battery identification and low-battery protection, and a deadman that stops the robot 0.5 s after the last movement command.",
    "It never powers the joints by itself at start. Start on the gamepad, or an explicit command, does that.",
    "It also owns the voice: the bank of quack sounds, duck-speak sentences (robot.speak), and the beak movement that follows any sound.",
    "On the dev image it runs as the user service robotd-dev, reads ~/robot/active.toml and listens on /tmp/robotd.sock. It is not restarted after a crash on purpose: a restart cuts torque and would drop a standing robot.",
    "While robotd runs it owns the servo bus, so the workbench's servo and bus tests refuse to run until it is stopped. Stopping robotd does not release the joints.",
    "The configuration holds the joint IDs, signs and zero offsets from calibration, the battery cell count and the policy files."
   ],
   "use": [
    {
     "do": "Restart it after a configuration change",
     "cmd": "systemctl --user restart robotd-dev",
     "where": "robot"
    },
    {
     "do": "Read its log",
     "cmd": "tail -n 30 ~/robot/recs/robotd-service.log",
     "where": "robot"
    },
    {
     "do": "Start or stop it from the workbench overview tab",
     "cmd": "http://localhost:8780",
     "where": "browser"
    },
    {
     "do": "Switch which configuration it runs",
     "cmd": "ln -sfn other.toml ~/robot/active.toml && systemctl --user restart robotd-dev",
     "where": "robot"
    }
   ],
   "links": [
    {
     "label": "robotd source",
     "href": "robotd"
    },
    {
     "label": "Control loop design document (from Microduck)",
     "href": "docs/design/robotd-design.md"
    },
    {
     "label": "Dev service notes for the Orange Pi",
     "href": "deploy/opi-dev/README.md"
    },
    {
     "label": "Example robot configuration",
     "href": "deploy/robots/opi-hl2915-rev-a.toml"
    }
   ],
   "status": "exists",
   "tested": "The README describes it as the running control loop on the HL-2915 robot; nothing was run on a robot in this session.",
   "for_buck": "Whatever an assistant or the audience asks of Buck, robotd has the last word on whether his body does it.",
   "related": [
    "lifed",
    "ipc-sockets",
    "servos-joints",
    "duck-speak",
    "padd-gamepad",
    "calibration"
   ]
  },
  {
   "id": "lifed",
   "title": "lifed, the life layer",
   "area": "robot-software",
   "kind": "service",
   "summary": "lifed is the duck's inner life: energy, drives, moods, attention and conversation. It decides what the duck does by itself and only ever asks robotd to carry it out.",
   "details": [
    "Order of who decides: robotd's safety reflexes, then body needs (heat, battery, falls), then what the user explicitly asks, then what the duck does on its own.",
    "Energy is a heat budget: the seconds of standing or walking left before the 70 C guard, with a fully cool duck at about 150 s. Below 0.2 energy while standing still it asks to rest. Battery under 15% counts as tired.",
    "The head pays for every move: head activity fades from 60 C and stops at 68 C, so a hot head moves less.",
    "It tracks social need, curiosity, arousal and valence, which become a mood that colours replies and head movement. The persona's lively and talkative values (0 to 1) set how much it moves and how soon it calls out.",
    "Conversation: what voiced heard goes to the online brain. If no answer arrives within 3.5 s the offline small brain answers from fixed lines, and the network is not tried again for 60 s.",
    "With a gamepad in use the gamepad leads: lifed moves nothing and voice commands wait.",
    "It keeps the dialogue shown on the phone page: your words as heard, the duck-speak, and its meaning.",
    "It listens on /tmp/lifed.sock. lifectl is its command-line client: state, watch, pretend senses (touch, call, person, sound), say and cmd."
   ],
   "use": [
    {
     "do": "See the inner state once",
     "cmd": "python3 ~/lifed/lifectl.py state",
     "where": "robot"
    },
    {
     "do": "Watch energy, temperatures and mood live",
     "cmd": "ssh orangepi@<robot-ip> python3 ~/lifed/lifectl.py watch",
     "where": "computer"
    },
    {
     "do": "Send it words as if they had been heard",
     "cmd": "python3 ~/lifed/lifectl.py say 晚安",
     "where": "robot"
    },
    {
     "do": "Give a direct command",
     "cmd": "python3 ~/lifed/lifectl.py cmd rest",
     "where": "robot"
    },
    {
     "do": "Restart it after changing the persona",
     "cmd": "systemctl --user restart lifed-dev voiced-dev duckweb-dev",
     "where": "robot"
    }
   ],
   "links": [
    {
     "label": "Life layer decisions (pure logic, testable on a PC)",
     "href": "tools/lifed/core.py"
    },
    {
     "label": "Life layer service",
     "href": "tools/lifed/lifed.py"
    },
    {
     "label": "lifectl, its command-line client",
     "href": "tools/lifed/lifectl.py"
    },
    {
     "label": "Offline small brain",
     "href": "tools/lifed/smallbrain.py"
    },
    {
     "label": "Attention: where the duck looks",
     "href": "tools/lifed/attention.py"
    }
   ],
   "status": "exists",
   "tested": "The README dates the life layer to 2026-10-14 and lists vision-guided attention as still being tested on the robot; nothing was run on a robot in this session.",
   "for_buck": "Buck's rule that rest never has to be earned is already enforced here, and his persona's two dials land in this layer.",
   "related": [
    "robotd",
    "missions",
    "voiced",
    "duckbrain",
    "persona-file",
    "duckweb"
   ]
  },
  {
   "id": "missions",
   "title": "Missions: a spoken string of moves",
   "area": "robot-software",
   "kind": "concept",
   "summary": "The mission layer inside lifed turns a spoken route such as 'two steps forward, turn around, sit down' into steps and does them one at a time, checking each before the next.",
   "details": [
    "The route is parsed offline with no network. Anything it cannot read for certain becomes a question back, not a guess.",
    "Each step counts only once verified against the odometry: the robot must have settled, then be within 0.15 m of a walk target or 8 degrees of a turn target. A short step is tried once more; anything else stops the mission.",
    "A single step is limited to 1.5 m.",
    "On the real robot the walk moves at roughly half the commanded speed, and commands under about 0.1 m/s read as standing still.",
    "There is a dry-run mode that uses a simulated robot. The phone page switches missions between dry and real.",
    "The README lists 'walking a spoken route on the robot' as in progress, and AprilTag localisation for the mission layer as planned."
   ],
   "use": [
    {
     "do": "Say a route to the robot in Chinese with its name first, for example 「豆豆，往前走一米，左转，最后坐下」 (Doudou, walk forward one metre, turn left, then sit down)",
     "where": "robot"
    },
    {
     "do": "Switch missions to dry run or real on the phone page",
     "cmd": "http://<robot-ip>:8088/",
     "where": "phone"
    },
    {
     "do": "Run the mission tests on a computer",
     "cmd": "python tools/lifed/test_mission.py",
     "where": "computer"
    }
   ],
   "links": [
    {
     "label": "Mission layer source",
     "href": "tools/lifed/mission.py"
    },
    {
     "label": "Mission tests",
     "href": "tools/lifed/test_mission.py"
    }
   ],
   "status": "exists",
   "tested": "The demo video in the README shows a spoken string of moves recorded 2026-10-17; walking a spoken route is listed as still being tested; nothing was run on a robot in this session.",
   "for_buck": "This is rung 6 of Buck's skill ladder, 'walks a short spoken route', and the repo itself says it is not finished.",
   "related": [
    "lifed",
    "robotd",
    "duckweb"
   ]
  },
  {
   "id": "voiced",
   "title": "voiced, the hearing service",
   "area": "robot-software",
   "kind": "service",
   "summary": "voiced listens all the time with no wake word. It cuts speech out of the microphone stream, transcribes it offline and sends the text to lifed, along with the direction it came from.",
   "details": [
    "Pipeline: noise reduction, voice activity detection (silero VAD), then the SenseVoice-Small speech recogniser running on the Orange Pi's CPU through sherpa-onnx. No network is needed.",
    "The duck's name in a sentence counts as a call: it turns and answers, and a conversation opens in which later sentences do not need the name.",
    "It also matches the persona's name_aliases, the wrong spellings the recogniser produces for the name.",
    "Two microphones give the direction of a voice, so the duck can turn towards whoever spoke.",
    "Transcripts that look like noise are dropped before lifed sees them; see the entry on recognition limits.",
    "It runs as the user service voiced-dev and logs to ~/robot/recs/voiced-service.log. Every ten minutes it logs how many utterances were quiet, noise or heard.",
    "The README lists a wake word, noisy rooms and two-microphone beamforming as planned."
   ],
   "use": [
    {
     "do": "See what it heard when you said the name",
     "cmd": "tail -n 30 ~/robot/recs/voiced-service.log",
     "where": "robot"
    },
    {
     "do": "Transcribe one 16 kHz recording and exit",
     "cmd": "~/voiced/.venv/bin/python hearing.py --wav test.wav",
     "where": "robot"
    },
    {
     "do": "Restart it after changing the persona",
     "cmd": "systemctl --user restart voiced-dev",
     "where": "robot"
    }
   ],
   "links": [
    {
     "label": "Hearing service source",
     "href": "tools/voiced/hearing.py"
    },
    {
     "label": "Sound direction from two microphones",
     "href": "tools/voiced/doa.py"
    }
   ],
   "status": "exists",
   "tested": "The README dates offline recognition to 2026-10-15 and sound direction to 2026-10-18; nothing was run on a robot in this session.",
   "for_buck": "Rung 3 of Buck's ladder, 'answers to his name', depends entirely on this service recognising his call-name.",
   "related": [
    "speech-recognition-limits",
    "lifed",
    "persona-file",
    "sensors-audio"
   ]
  },
  {
   "id": "visiond",
   "title": "visiond, the camera service",
   "area": "robot-software",
   "kind": "service",
   "summary": "visiond runs the camera. It reads Wi-Fi QR codes to join a network, notices faces and movement so the duck can look at them, and takes the photo for 'what is this?'.",
   "details": [
    "Wi-Fi by QR code: when lifed hears the connect command, visiond scans for a Wi-Fi share code and joins that network through NetworkManager. The password is never logged or sent anywhere.",
    "A network joined this way is saved at a lower priority than the home network, so at home the duck goes back home.",
    "Faces are found with the YuNet detector (OpenCV, MIT licence) and movement with a simple motion detector. Both are reported to lifed as angles so the head can turn.",
    "'What is this?' needs the online brain: the photo is sent to a multimodal model, which answers.",
    "It listens on /tmp/visiond.sock and runs as the user service visiond-dev. While it runs it holds the camera.",
    "The README lists noticing faces and motion as being tested on the robot, and object detection on the neural processor as planned."
   ],
   "use": [
    {
     "do": "Join Wi-Fi: say 「豆豆，扫码」 (Doudou, scan the code) and hold the phone's Wi-Fi share QR code 20 to 30 cm from the camera",
     "where": "robot"
    },
    {
     "do": "Run one QR scan from the command line without joining",
     "cmd": "python3 visiond.py --scan 30 --no-join",
     "where": "robot"
    },
    {
     "do": "Take a photo of what the camera sees from the phone page",
     "cmd": "http://<robot-ip>:8088/",
     "where": "phone"
    },
    {
     "do": "Stop it to free the camera for a workbench test",
     "cmd": "systemctl --user stop visiond-dev",
     "where": "robot"
    }
   ],
   "links": [
    {
     "label": "Camera service source",
     "href": "tools/visiond/visiond.py"
    },
    {
     "label": "Face detector model notes",
     "href": "tools/visiond/models/README.md"
    }
   ],
   "status": "exists",
   "tested": "The README dates Wi-Fi by QR code to 2026-10-17 and marks face and motion attention as being tested; nothing was run on a robot in this session.",
   "for_buck": "This is rung 5, 'looks at a thing and reacts', which is the core of a product video where Buck inspects an item.",
   "related": [
    "lifed",
    "sensors-audio",
    "duckbrain",
    "duckweb",
    "image-first-boot"
   ]
  },
  {
   "id": "tofd",
   "title": "tofd, the distance sensor service",
   "area": "robot-software",
   "kind": "service",
   "summary": "tofd owns the 8x8 distance sensor in the face and publishes its frames. It reports how far away things are and when someone comes close.",
   "details": [
    "It is its own program so that a sensor fault cannot take down motor control. Starting the sensor uploads about 90 KB of firmware over I2C, which takes seconds.",
    "Frames are a stream: nothing is stored, and a subscriber that stops reading is dropped.",
    "On the dev image it runs as tofd-dev on /dev/i2c-2 with its socket at /tmp/tofd.sock.",
    "Workbench pass mark: at least 10 Hz with at least 32 of the 64 zones valid. Zero frames usually means the plug is not seated.",
    "A robot with no sensor fitted still runs it; it just says so in one log line.",
    "robotd can turn the sensor into a 'theremin': the distance of a hand in front of the beak becomes a pitch."
   ],
   "use": [
    {
     "do": "Test the sensor in the workbench's whole-robot test tab",
     "cmd": "http://localhost:8780",
     "where": "browser"
    },
    {
     "do": "Serve fake frames on a computer with no sensor",
     "cmd": "cargo run -p tof --bin tofd -- --fake",
     "where": "computer"
    }
   ],
   "links": [
    {
     "label": "tofd source",
     "href": "tof"
    },
    {
     "label": "Its service unit on the dev image",
     "href": "deploy/opi-dev/tofd-dev.service"
    }
   ],
   "status": "exists",
   "tested": "CONTRIBUTING says tofd builds and serves fake frames off the board; nothing was run on a robot in this session. The exact fake-mode command line was not run here; check its --help.",
   "for_buck": "It is what will stop Buck walking into the product he is supposed to be reviewing.",
   "related": [
    "sensors-audio",
    "lifed",
    "missions",
    "ipc-sockets"
   ]
  },
  {
   "id": "padd-gamepad",
   "title": "padd and the gamepad",
   "area": "robot-software",
   "kind": "service",
   "summary": "padd reads an Xbox-style Bluetooth gamepad and turns sticks and buttons into commands for robotd. The gamepad outranks the life layer, so it is how a person drives the duck by hand.",
   "details": [
    "Daily buttons (tutorial): Start toggles walking control and may power the joints and stand the robot, so hold the robot first. Left stick walks (up to 0.2 m/s), right stick turns. Hold Select for 2 seconds to shut down.",
    "Do not use: holding D-pad up for 3 seconds switches to roll mode.",
    "More mappings from the source: Y head mode, B body-pose mode, A ground pick, LB and RB kicks, D-pad down sit or stand, the triggers open the mouth and quack.",
    "The sticks only send while held. A pad lying on the table sends nothing, and robotd stops the robot 0.5 s after the last movement command.",
    "Pairing: put the pad in Xbox mode with its light flashing fast, then click 'pair a new gamepad' in the workbench overview, or pair by hand with bluetoothctl using 'transport bredr'. After that, press Home to reconnect at each boot.",
    "Images r3 and newer try to pair during the first 90 seconds of the first boot. The tutorial says automatic pairing and reconnect after reboot still need checking on a real robot.",
    "Scripted walking trials need padd stopped.",
    "The r9 preview image adds a beak pick-up on the A button, HL-2915 only."
   ],
   "use": [
    {
     "do": "Pair a new gamepad from the workbench overview tab",
     "cmd": "http://localhost:8780",
     "where": "browser"
    },
    {
     "do": "Pair by hand",
     "cmd": "bluetoothctl",
     "where": "robot"
    },
    {
     "do": "Hold the robot, press Start, set it on flat non-slip ground, then push the left stick gently",
     "where": "robot"
    },
    {
     "do": "Stop padd before a scripted trial",
     "cmd": "systemctl --user stop padd-dev",
     "where": "robot"
    }
   ],
   "links": [
    {
     "label": "padd source with the full button mapping",
     "href": "padd/src/main.rs"
    },
    {
     "label": "Beginner tutorial: pairing and buttons (Chinese)",
     "href": "site/content/tutorial.md"
    },
    {
     "label": "Pairing a gamepad (Microduck's guide)",
     "href": "docs/robot/pair-a-gamepad.md"
    },
    {
     "label": "Pairing service for the Orange Pi image",
     "href": "deploy/opi-image/duck-gamepad-pair.py"
    }
   ],
   "status": "exists",
   "tested": "The README dates the Bluetooth gamepad to 2026-10-13; nothing was run on a robot in this session.",
   "for_buck": "The gamepad is how you walk Buck onto his mark for a shot, and Select held for 2 seconds is the clean way to end the day.",
   "related": [
    "robotd",
    "lifed",
    "bringup-workbench",
    "battery-charging"
   ]
  },
  {
   "id": "duckweb",
   "title": "duckweb, the phone page",
   "area": "robot-software",
   "kind": "service",
   "summary": "duckweb is a web page the robot serves on port 8088 of the local network. It shows what the duck heard, what it said and what that meant, plus battery and state, and lets you type to it.",
   "details": [
    "Open http://<robot-ip>:8088/ on a phone or computer on the same Wi-Fi. Android phones mostly do not resolve .local names, so use the IP. If the browser switches to HTTPS, change it back to http://.",
    "It only asks lifed and visiond over their sockets and never talks to robotd.",
    "Endpoints in the repository's source: GET /api/state (life state, vision state, network); POST /api/say with {text} (up to 100 characters, treated as said with the duck's name); POST /api/scan (start a Wi-Fi QR scan); POST /api/volume with {value} from 20 to 100; POST /api/missions with {mode} dry or real; POST /api/photo and GET /api/photo.jpg.",
    "Each reply in the conversation carries a meaning line, the brain's plain translation of the duck-speak.",
    "The page shows the persona's name.",
    "On the r8 image the page also has a 'model and voice' panel for API keys. The code for that panel is not in tools/duckweb/duckweb.py in this checkout; the shared settings helper is deploy/opi-image/ai_settings.py.",
    "It uses only the Python standard library and runs as the user service duckweb-dev."
   ],
   "use": [
    {
     "do": "Open the page",
     "cmd": "http://<robot-ip>:8088/",
     "where": "phone"
    },
    {
     "do": "Read the state as JSON",
     "cmd": "curl http://<robot-ip>:8088/api/state",
     "where": "computer"
    },
    {
     "do": "Type a line to the duck from a script",
     "cmd": "curl -X POST http://<robot-ip>:8088/api/say -H \"Content-Type: application/json\" -d \"{\\\"text\\\": \\\"你好\\\"}\"",
     "where": "computer"
    },
    {
     "do": "Restart it after changing the persona",
     "cmd": "systemctl --user restart duckweb-dev",
     "where": "robot"
    }
   ],
   "links": [
    {
     "label": "Phone page source",
     "href": "tools/duckweb/duckweb.py"
    },
    {
     "label": "Example script that reads the battery from the page",
     "href": "tools/duckweb/examples/battery_check.py"
    },
    {
     "label": "Getting-started guide: opening the page (Chinese)",
     "href": "docs/robot/GETTING-STARTED-CN.md"
    }
   ],
   "status": "exists",
   "tested": "The source dates the page to 2026-10-17; the curl lines above are written from the source and were not run; nothing was run on a robot in this session.",
   "for_buck": "This page already shows a translation beside every quack, which is the caption source for Buck's videos once a language model is configured.",
   "related": [
    "lifed",
    "duckweb-say-route",
    "model-voice-settings",
    "duckbrain",
    "battery-charging"
   ]
  },
  {
   "id": "duckbrain",
   "title": "duckbrain, the online brain",
   "area": "robot-software",
   "kind": "service",
   "summary": "duckbrain is an optional server that turns what you said into the duck's 'expression': an emotion, a few words of duck-speak, a call, a head gesture, a small body move and a plain-language meaning.",
   "details": [
    "POST /express takes {text, context, session} and returns emotion, say, pinyin, pre, gesture, body, action, meaning and end.",
    "emotion is one of seven Chinese tags: 开心 happy, 好奇 curious, 撒娇 coy, 害羞 shy, 困 sleepy, 难过 sad, 惊讶 surprised.",
    "say is the duck-speak text. The prompt asks for at most eight characters and the server cuts it at twelve. It is converted to pinyin with tone numbers by pypinyin, and that pinyin is what the robot voices.",
    "pre is a call before speaking (greet, inquire, coo, chirp, peck, none). gesture is a head move (nod, shake, tilt, look_up, droop, nuzzle, none). body is bounce, lean_in, shrink or none. action is none, sit, stand, rest, sleep or wake, used only when explicitly asked.",
    "meaning is one natural sentence in the first person, the translation shown to the owner; the server cuts it at 60 characters (90 for a picture).",
    "Nothing checks say or meaning against a word list. say is whatever the model wrote and meaning is the model's own sentence. Keeping Buck inside Quackish, with a caption looked up in his word file and not written by the model, is work still to do here.",
    "end is true when the model hears a farewell, and lifed then closes the conversation.",
    "The persona's character, speaking style, examples and express_style go straight into the prompt.",
    "As written, it expects an OpenAI-compatible model server next to it and listens on 127.0.0.1:8210; the robot reaches it through an frp tunnel. Other endpoints: /chat, /talk (spoken voice, off by default), /judge and /health."
   ],
   "use": [
    {
     "do": "Check that it is up",
     "cmd": "curl http://127.0.0.1:8210/health",
     "where": "computer"
    },
    {
     "do": "Point it at a model server",
     "cmd": "DUCKBRAIN_LLM=http://127.0.0.1:8203/v1/chat/completions",
     "where": "computer"
    },
    {
     "do": "Read the prompt to see exactly how the persona is used",
     "cmd": "tools/duckbrain/server.py",
     "where": "computer"
    }
   ],
   "links": [
    {
     "label": "Brain server source",
     "href": "tools/duckbrain/server.py"
    },
    {
     "label": "Typed judgments helper",
     "href": "tools/duckbrain/judge.py"
    },
    {
     "label": "Tunnel and brain deployment files",
     "href": "deploy/duckbrain"
    }
   ],
   "status": "exists",
   "tested": "The source records answers in 0.6 to 1.0 s through the tunnel on 2026-10-16; the curl line was not run; nothing was run on a robot in this session.",
   "for_buck": "This is where Buck would learn Quackish: his word list goes into the persona, and the eight-character limit on say is the length limit on anything he says.",
   "related": [
    "lifed",
    "persona-file",
    "duck-speak",
    "model-voice-settings",
    "duckweb"
   ]
  },
  {
   "id": "model-voice-settings",
   "title": "Language model and voice settings (r8 image)",
   "area": "robot-software",
   "kind": "concept",
   "summary": "On the r8 system image you choose the language model and the speaking voice from the robot's phone page, and switch between a human voice and duck-speak. You supply your own API key.",
   "details": [
    "Open http://<robot-ip>:8088/ and expand the panel 「大模型与声音」 (model and voice).",
    "Model providers offered: Zhipu GLM (default GLM-4.6V-Flash), Alibaba Qwen, Volcano Ark, DeepSeek, OpenRouter, or any compatible endpoint.",
    "Voice providers offered: Microsoft Edge TTS (default voice Xiaoxiao), Zhipu GLM-TTS, SiliconFlow, or a compatible endpoint.",
    "Switch the voice on the page, or say 「豆豆，切换到人声」 (Doudou, switch to human voice) or 「豆豆，切换到鸭语」 (Doudou, switch to duck-speak). The human voice streams as it is generated and moves the beak.",
    "Keys are saved on the robot per provider and endpoint, and restored when you switch back. The public image ships with no key.",
    "Being on Wi-Fi and being authenticated with the model are separate. An HTTP 401 means the provider or key is wrong; a 429 means the provider's rate or usage limit.",
    "The provider presets live in deploy/opi-image/ai_settings.py. The page code for the panel is part of the image, not of tools/duckweb in this checkout.",
    "The image notes say r8 passed file-system, default-configuration and key-switching checks, while whole-card boot and movement on both models were still to be verified on a robot."
   ],
   "use": [
    {
     "do": "Open the settings panel and save your API key",
     "cmd": "http://<robot-ip>:8088/",
     "where": "phone"
    },
    {
     "do": "Ask the duck one question to confirm the model answers",
     "where": "robot"
    },
    {
     "do": "Switch to duck-speak by voice: 「豆豆，切换到鸭语」",
     "where": "robot"
    },
    {
     "do": "Read the provider presets",
     "cmd": "deploy/opi-image/ai_settings.py",
     "where": "computer"
    }
   ],
   "links": [
    {
     "label": "r8 image notes (Chinese)",
     "href": "deploy/opi-image/README-CN.md"
    },
    {
     "label": "Provider presets and saved-key handling",
     "href": "deploy/opi-image/ai_settings.py"
    },
    {
     "label": "Beginner tutorial: model and voice section (Chinese)",
     "href": "site/content/tutorial.md"
    }
   ],
   "status": "exists",
   "tested": "The image notes say key switching was regression-checked and on-robot verification was still pending; nothing was run on a robot in this session.",
   "for_buck": "Buck has to be set to duck-speak, not the human voice, and his mind is whichever model you configure here.",
   "related": [
    "duckweb",
    "duckbrain",
    "duck-speak",
    "image-first-boot"
   ]
  },
  {
   "id": "ipc-sockets",
   "title": "How the services talk: JSON-RPC over sockets",
   "area": "robot-software",
   "kind": "concept",
   "summary": "Every service exposes a local Unix socket and speaks JSON-RPC 2.0, one JSON object per line. Any program on the robot can ask robotd or lifed for something the same way the built-in services do.",
   "details": [
    "The wire contract is the Rust crate duck-ipc-proto, which lists every method name with its documentation.",
    "On the dev image the sockets are /tmp/robotd.sock, /tmp/lifed.sock, /tmp/visiond.sock, /tmp/tofd.sock and the gamepad tap at /tmp/padd/tap.sock. The crate's defaults for a release install are under /run, for example /run/robotd.sock.",
    "Useful robotd methods: robot.health, robot.subscribe (a stream of robot.state frames), robot.head, robot.look, robot.sound, robot.speak, robot.rest, robot.move, robot.relax.",
    "robot.speak takes {pinyin, mood} and answers {accepted, reason, duration_s}. An empty pinyin hushes whatever is being said.",
    "robot.sound takes {tag}. The duck-mcp server offers the tags chirp, greet, inquire, coo, alarm and peck.",
    "lifed methods: life.state and life.event. An event has a type such as say, command, touch, call, person, sound, volume or missions_mode.",
    "A request has an id and gets an answer; a notification has no id and gets none. Head poses are streamed as notifications at 25 Hz.",
    "There is no authentication on the dev sockets: anything running as the robot's user can send commands."
   ],
   "use": [
    {
     "do": "Make the duck say a duck-speak line directly",
     "cmd": "printf '%s\\n' '{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"robot.speak\",\"params\":{\"pinyin\":\"hao3 ya5 !\",\"mood\":\"happy\"}}' | nc -U /tmp/robotd.sock",
     "where": "robot"
    },
    {
     "do": "Ask lifed for its state",
     "cmd": "python3 ~/lifed/lifectl.py state",
     "where": "robot"
    },
    {
     "do": "Look up a method's exact meaning",
     "cmd": "duck-ipc-proto/src/lib.rs",
     "where": "computer"
    }
   ],
   "links": [
    {
     "label": "The wire contract with every method documented",
     "href": "duck-ipc-proto/src/lib.rs"
    },
    {
     "label": "A small Python client used by the robot tests",
     "href": "tools/robot-tests/rpc.py"
    },
    {
     "label": "Dev service units showing the socket paths",
     "href": "deploy/opi-dev"
    }
   ],
   "status": "exists",
   "tested": "The method names and socket paths are read from the source; the nc line was not run and assumes nc with -U is installed; nothing was run on a robot in this session.",
   "for_buck": "robot.speak is the one call that turns a line of Quackish text into Buck's voice, and its text is what gets captioned.",
   "related": [
    "robotd",
    "lifed",
    "duck-speak",
    "duck-mcp",
    "tofd"
   ]
  },
  {
   "id": "duck-services",
   "title": "duck-services and duck-model commands",
   "area": "robot-software",
   "kind": "tool",
   "summary": "Two helper commands on the system image. duck-services turns the whole set of robot services on or off; duck-model tells the software which servo model the robot has.",
   "details": [
    "A fresh card starts with the services off. They are turned on only after calibration, and then start at every boot.",
    "duck-services on enables servo control, gamepad, life layer, voice, vision, distance sensor and phone page. duck-services off returns to the calibration state; lay the robot down first.",
    "duck-services status shows whether the seven services are running and whether the walking policy is configured.",
    "The workbench's overview tab has an 'enable whole-robot services' button that does the same and adds the walking policy for the current model.",
    "duck-model with no argument prints the current model. duck-model hd1910 backs up the configuration, then switches current units, battery (2S, 8.4 V maximum), walking policy and joint directions to the HD-1910.",
    "These commands are part of the image. Their source is not in this checkout; the workbench agent only looks for duck-services on the robot.",
    "Individual services are ordinary systemd user units with a -dev suffix: robotd-dev, lifed-dev, voiced-dev, visiond-dev, tofd-dev, padd-dev, duckweb-dev."
   ],
   "use": [
    {
     "do": "Check what is running",
     "cmd": "duck-services status",
     "where": "robot"
    },
    {
     "do": "Turn everything on after calibration (hold the robot)",
     "cmd": "duck-services on",
     "where": "robot"
    },
    {
     "do": "Go back to the calibration state (lay the robot down first)",
     "cmd": "duck-services off",
     "where": "robot"
    },
    {
     "do": "Show or switch the servo model",
     "cmd": "duck-model",
     "where": "robot"
    },
    {
     "do": "Restart three services after a persona change",
     "cmd": "systemctl --user restart lifed-dev voiced-dev duckweb-dev",
     "where": "robot"
    }
   ],
   "links": [
    {
     "label": "Beginner tutorial: enabling services and the command appendix (Chinese)",
     "href": "site/content/tutorial.md"
    },
    {
     "label": "Service unit files for the dev image",
     "href": "deploy/opi-dev"
    },
    {
     "label": "Workbench agent, which calls duck-services",
     "href": "tools/bringup/agent.py"
    }
   ],
   "status": "exists",
   "tested": "Documented in the tutorial for the released images; nothing was run on a robot in this session.",
   "for_buck": "duck-services on is the moment a calibrated robot becomes a duck that listens and answers.",
   "related": [
    "robotd",
    "lifed",
    "calibration",
    "image-first-boot",
    "bringup-workbench"
   ]
  },
  {
   "id": "duck-speak",
   "title": "Duck-speak, the quacking voice",
   "area": "voice-language",
   "kind": "concept",
   "summary": "Duck-speak is how the robot talks: every syllable of a sentence becomes one quack in the robot's own voice. Only the pitch shape, the vowel and whether the syllable starts hard survive, plus the punctuation and a mood.",
   "details": [
    "Input is pinyin with tone numbers, for example 'kai1 xin1 ya5 !'. Tones 1 to 4 become a level, rising, dipping or falling pitch; 0 or 5 is a neutral tone, said shorter.",
    "The vowel opens the beak and colours the sound. There are six classes: ah, oh, eh, ee, oo and a closed hum.",
    "A syllable starting with b, p, d, t, g or k gets a sharper attack, the 'k' in a quack. All other consonants are lost, so two syllables that differ only by consonant sound the same.",
    "Punctuation is sound: a comma is a 0.16 s breath, a full stop 0.32 s, a question mark lifts the last syllable, an exclamation mark makes it higher and louder.",
    "Eight moods set register, tempo, tone swing, loudness and drawl: neutral, happy, curious, coy, shy, sleepy, sad, surprised. The Chinese emotion tags are accepted too.",
    "Three or more of the same laughing syllable in a row (ha, he, hei, hi, xi, ga, gua) are not read out but laughed: a string of short bursts tumbling down in pitch.",
    "The same code runs in two places: the 'sounds speak' command line on any computer with Rust, and robotd's robot.speak on the robot.",
    "Command-line flags: the pinyin as the first argument, then --mood, --out (write a wav instead of playing), --mouth (write the beak opening per 20 ms), --seed, --variant and --device. Off the robot you need --seed, because the voice is otherwise derived from the robot's chip."
   ],
   "use": [
    {
     "do": "Render a line to a sound file on a computer (needs the Rust toolchain)",
     "cmd": "cargo run -p sounds -- speak \"hao3 ya5 !\" --mood happy --seed 1 --out line.wav",
     "where": "computer"
    },
    {
     "do": "List the flags before the first run",
     "cmd": "cargo run -p sounds -- speak --help",
     "where": "computer"
    },
    {
     "do": "Say a line on the robot through robotd",
     "cmd": "printf '%s\\n' '{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"robot.speak\",\"params\":{\"pinyin\":\"hao3 ya5 !\",\"mood\":\"happy\"}}' | nc -U /tmp/robotd.sock",
     "where": "robot"
    },
    {
     "do": "Read the rules at the top of the source",
     "cmd": "sounds/src/speak.rs",
     "where": "computer"
    }
   ],
   "links": [
    {
     "label": "Duck-speak synthesiser source, with the rules in its header",
     "href": "sounds/src/speak.rs"
    },
    {
     "label": "The sounds command line",
     "href": "sounds/src/main.rs"
    },
    {
     "label": "robot.speak in the wire contract",
     "href": "duck-ipc-proto/src/lib.rs"
    }
   ],
   "status": "exists",
   "tested": "The source has unit tests for the laugh rule and the README dates duck-speak replies to 2026-10-15; cargo is not installed on this computer, so no command here was run, and nothing was run on a robot.",
   "for_buck": "Quackish is designed on exactly the three things this voice keeps, so every Quackish word is a distinct sound the robot can already make.",
   "related": [
    "voice-bank",
    "robotd",
    "ipc-sockets",
    "duckbrain",
    "model-voice-settings"
   ]
  },
  {
   "id": "voice-bank",
   "title": "The sound bank and each robot's own voice",
   "area": "voice-language",
   "kind": "tool",
   "summary": "Every robot has its own voice, grown from a number (a seed) derived from its chip's serial number. The 'sounds' program renders a bank of ready-made quacks from that seed and can audition any voice on a computer.",
   "details": [
    "The seed is the SoC serial number hashed to a 32-bit number, so it survives reflashing. /etc/machine-id is the fallback.",
    "On first boot the image names the robot duck-XXXX from the chip serial and generates its calls. The log is /var/lib/duck/firstboot.log.",
    "The bank is a folder of wav files per sound tag, by default /var/lib/robot/sounds, with a marker recording the seed and bank version. 'ensure-bank' renders it only if missing or out of date.",
    "Sound tags played through robot.sound include chirp, greet, inquire, coo, alarm and peck.",
    "Subcommands: show (print the personality behind a seed), render and render-all (write wavs), play, theremin, speak, chorale, ensure-bank.",
    "Pass --seed on a computer; without it the program looks for a hardware id and fails on an ordinary PC.",
    "robotd refuses robot.speak with the reason 'this robot has no voice to speak in' when there is no seed, and refuses robot.sound when audio is disabled or no bank is rendered."
   ],
   "use": [
    {
     "do": "Print the voice traits behind a seed",
     "cmd": "cargo run -p sounds -- show --seed 1",
     "where": "computer"
    },
    {
     "do": "Render one sound to a file",
     "cmd": "cargo run -p sounds -- render greet greet.wav --seed 1",
     "where": "computer"
    },
    {
     "do": "Check that first boot generated the name and the calls",
     "cmd": "cat /var/lib/duck/firstboot.log",
     "where": "robot"
    },
    {
     "do": "Play a sound from the bank through robotd",
     "cmd": "printf '%s\\n' '{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"robot.sound\",\"params\":{\"tag\":\"greet\"}}' | nc -U /tmp/robotd.sock",
     "where": "robot"
    }
   ],
   "links": [
    {
     "label": "The sounds command line and its subcommands",
     "href": "sounds/src/main.rs"
    },
    {
     "label": "Seed derivation and the bank",
     "href": "sounds/src/lib.rs"
    },
    {
     "label": "How a seed becomes a voice",
     "href": "sounds/src/personality.rs"
    }
   ],
   "status": "exists",
   "tested": "Read from the source; cargo is not installed on this computer, so the commands were not run, and nothing was run on a robot.",
   "for_buck": "Buck's real voice depends on which robot he is built on, so pick one --seed for computer rehearsals and say on screen that it is a rehearsal voice.",
   "related": [
    "duck-speak",
    "robotd",
    "image-first-boot"
   ]
  },
  {
   "id": "speech-recognition-limits",
   "title": "What the robot can and cannot hear",
   "area": "voice-language",
   "kind": "concept",
   "summary": "The robot's hearing is tuned for Mandarin. It needs a Chinese name to answer to, and it throws away short transcripts that contain no Chinese characters as noise.",
   "details": [
    "The recogniser is SenseVoice-Small, run offline. The name it listens for is the persona's name, plus the persona's list of mis-hearings.",
    "The noise filter is noise_text in tools/voiced/hearing.py. A transcript is dropped when, after removing punctuation, it is empty, is a filler word, or has no Chinese character and is eight characters or fewer.",
    "Filler words that are dropped include 嗯, 啊, 哦 and English ones such as ok, okay, yeah, yes, no, hmm, um, the, so.",
    "A small keep-list survives the filter: 88, 886, bye, byebye, hello and hi.",
    "A transcript containing the duck's name is never dropped as noise.",
    "Consequence: a short English sentence said to the robot is likely to be discarded unless it contains the Chinese name. Longer English may get through but the recogniser is not tuned for it.",
    "To teach it a name: leave name_aliases empty, call the name a few times, read the voiced log to see what it wrote, then add those whole words. The tutorial says not to add single characters.",
    "Text typed on the phone page skips hearing altogether and is treated as addressed to the duck."
   ],
   "use": [
    {
     "do": "See what the recogniser wrote when you called the name",
     "cmd": "tail -n 30 ~/robot/recs/voiced-service.log",
     "where": "robot"
    },
    {
     "do": "Read the exact filter rule",
     "cmd": "tools/voiced/hearing.py",
     "where": "computer"
    },
    {
     "do": "Type instead of speaking when recognition is the problem",
     "cmd": "http://<robot-ip>:8088/",
     "where": "phone"
    }
   ],
   "links": [
    {
     "label": "Hearing service source: noise_text and the keep-list",
     "href": "tools/voiced/hearing.py"
    },
    {
     "label": "Beginner tutorial: naming the duck (Chinese)",
     "href": "site/content/tutorial.md"
    }
   ],
   "status": "exists",
   "tested": "The rule is read from the source at tools/voiced/hearing.py, function noise_text; nothing was run on a robot in this session.",
   "for_buck": "This is why Buck needs the Chinese call-name 巴克 on the robot, and why typed questions are the reliable route for an English-speaking audience.",
   "related": [
    "voiced",
    "persona-file",
    "duckweb-say-route"
   ]
  },
  {
   "id": "persona-file",
   "title": "The persona file: who the duck is",
   "area": "character",
   "kind": "data",
   "summary": "One JSON file holds the duck's name, character, speaking style and two behaviour dials. The code is the same for every duck; swapping this file gives you a different duck.",
   "details": [
    "Lookup order: the file named by the DUCK_PERSONA environment variable, then ~/.config/duck/persona.json, then the example beside the loader. Your file is laid over the example, so you write only what differs.",
    "Fields: name, name_pinyin, name_aliases, description (third person), character (first person, opens the brain's prompt), chat_character, say_style, say_examples, express_style, lively and talkative (0 to 1), tts_instruct, tts_voice_prompt, tts_level.",
    "An unknown key is an error, not a silent fallback. Keys starting with an underscore are ignored, which is how you add notes.",
    "A text field may be a list of strings; they are joined with nothing between them, so write \\n where a line should break.",
    "Who reads it: voiced (the name and its mis-hearings), lifed (name, lively, talkative, the offline brain's line that says its name), duckweb (the name on the page), duckbrain (who you are, how you talk).",
    "The shipped example is a duck called 豆豆 (Doudou) with name_pinyin 'dou4 dou5', gentle and curious, lively 0.5 and talkative 0.5.",
    "Known bug in the loader: every list value is joined into one string before name_aliases is turned into a tuple, so the aliases end up as single characters. With the example file the robot would treat any one of those characters as its name. Until it is fixed, leave name_aliases empty.",
    "Deploy the persona folder before updating the services: the newer duckbrain and lifed do not start without a persona directory beside them."
   ],
   "use": [
    {
     "do": "Create the folders on the robot",
     "cmd": "ssh <robot> 'mkdir -p ~/persona ~/.config/duck'",
     "where": "computer"
    },
    {
     "do": "Copy the loader and example, then your own persona",
     "cmd": "scp tools/persona/persona.py tools/persona/example.json <robot>:persona/ && scp my-duck.json <robot>:.config/duck/persona.json",
     "where": "computer"
    },
    {
     "do": "Restart the three services so it takes effect",
     "cmd": "systemctl --user restart lifed-dev voiced-dev duckweb-dev",
     "where": "robot"
    },
    {
     "do": "Confirm which persona lifed loaded (it logs 'persona: <name> (<file>)')",
     "cmd": "tail -n 30 ~/robot/recs/lifed-service.log",
     "where": "robot"
    },
    {
     "do": "Run the loader's tests on a computer",
     "cmd": "python tools/persona/test_persona.py",
     "where": "computer"
    }
   ],
   "links": [
    {
     "label": "Persona notes (Chinese)",
     "href": "tools/persona/README.md"
    },
    {
     "label": "Loader, with the field descriptions",
     "href": "tools/persona/persona.py"
    },
    {
     "label": "Example persona",
     "href": "tools/persona/example.json"
    },
    {
     "label": "Loader tests",
     "href": "tools/persona/test_persona.py"
    }
   ],
   "status": "exists",
   "tested": "The alias bug was found by reading the loader and by loading a generated persona earlier in this project; the deploy steps are from the persona notes and were not run on a robot.",
   "for_buck": "This file is Buck: his name, his earnest character and the Quackish word list the language model must keep to all go here.",
   "related": [
    "duckbrain",
    "voiced",
    "lifed",
    "speech-recognition-limits",
    "duckweb"
   ]
  },
  {
   "id": "duck-mcp",
   "title": "duck-mcp, the duck's body as tools for an AI assistant",
   "area": "assistants",
   "kind": "tool",
   "summary": "duck-mcp is a small server that offers the robot's body to an AI assistant as tools, using the Model Context Protocol. The assistant asks; robotd keeps every safety rule.",
   "details": [
    "Tools in the source: status, look(yaw_deg, pitch_deg), nod(times), shake_head(times), tilt_head(direction), play_sound(tag), rest(deep), wake, phrasebook and say(ids, mood).",
    "Two tools were added for Buck: phrasebook lists the Quackish word file's IDs, and say speaks a line built from those IDs and returns its caption. From a checkout it reads buck/quackish.json; a server installed outside the repository falls back to a copy beside it. See the entry on the say tool. The README still lists a human-voice say(text) under 'next'.",
    "Deliberately absent: nothing turns the motors on or off, starts a policy or walks. A person does those.",
    "Head gestures are allowed only while the robot stands under its own balance, or while it is resting seated. They are refused when it has fallen, when a servo is at 67 C or more, or when the battery is under 10.8 V. Each refusal says why in plain words the assistant can repeat.",
    "look is limited to 70 degrees left or right and 35 degrees up or down. nod and shake_head take 1 to 4 repeats. play_sound accepts chirp, greet, inquire, coo, alarm and peck.",
    "status also reports energy from 0 to 1 and activity_left_s, the seconds of standing or walking left before the robot must rest.",
    "It runs on the robot and is started by the client over ssh, using standard input and output. Install needs mcp 1.10.1 and pydantic below 2.12; the wheels are downloaded on a PC because the robot's downloads from the package host are very slow.",
    "The README says a .mcp.json at the repository root starts it for Claude Code. That file is not in this checkout."
   ],
   "use": [
    {
     "do": "Download the wheels on a PC",
     "cmd": "pip download --dest wheels --platform manylinux2014_aarch64 --platform manylinux_2_17_aarch64 --platform manylinux_2_28_aarch64 --platform any --python-version 3.13 --implementation cp --only-binary=:all: \"mcp==1.10.1\" \"pydantic>=2.11,<2.12\"",
     "where": "computer"
    },
    {
     "do": "Copy the wheels and the server to the robot",
     "cmd": "scp -r wheels tools/duck-mcp/server.py buck/quackish.json orangepi@<robot-ip>:duck-mcp/",
     "where": "computer"
    },
    {
     "do": "Install into a virtual environment on the robot",
     "cmd": "ssh orangepi@<robot-ip> 'cd ~/duck-mcp && python3 -m venv .venv && .venv/bin/pip install --no-index --find-links wheels \"mcp==1.10.1\" \"pydantic>=2.11,<2.12\"'",
     "where": "computer"
    },
    {
     "do": "The command an assistant's MCP client runs to start it",
     "cmd": "ssh orangepi@<robot-ip> \"~/duck-mcp/.venv/bin/python -W ignore ~/duck-mcp/server.py\"",
     "where": "computer"
    },
    {
     "do": "Have the assistant call status before it promises any movement",
     "where": "computer"
    }
   ],
   "links": [
    {
     "label": "duck-mcp notes",
     "href": "tools/duck-mcp/README.md"
    },
    {
     "label": "Server source with every tool and safety gate",
     "href": "tools/duck-mcp/server.py"
    }
   ],
   "status": "exists",
   "tested": "The README dates version 0 to 2026-10-12; the install steps are copied from it and were not run; nothing was run on a robot in this session. The say tool's tests pass on a computer with a stand-in for the robot.",
   "for_buck": "This is the existing route for Codex and Claude to make Buck nod, tilt and look, and the place where a 'say' tool for Quackish would be added.",
   "related": [
    "ipc-sockets",
    "robotd",
    "duckweb-say-route",
    "ai-agent-first-task",
    "duck-speak"
   ]
  },
  {
   "id": "ai-agent-first-task",
   "title": "First task for an AI coding agent",
   "area": "assistants",
   "kind": "doc",
   "summary": "The getting-started guide has a short exercise for an AI coding agent such as Codex or Claude Code: add a progress bar to a battery read-out, tested on your computer with demo data and no robot.",
   "details": [
    "The agent opens the repository folder as its working directory and reads tools/duckweb/examples/battery_check.py.",
    "Running the script with --demo prints the battery as 78% from built-in demo data, so the exercise works with the robot switched off.",
    "The task: add a ten-segment text progress bar beside the percentage, keep --demo, --url and the 'no battery reading' message, and show the output before and after.",
    "With a real robot, the same script reads the phone page's /api/state through --url.",
    "The guide's advice for later exercises: anything that moves servos is checked in simulation first, then on the real robot with a person holding it, keeping the original configuration so it can be restored.",
    "It also says to hide the Wi-Fi password and API key before sharing logs."
   ],
   "use": [
    {
     "do": "Run the example with demo data",
     "cmd": "python tools/duckweb/examples/battery_check.py --demo",
     "where": "computer"
    },
    {
     "do": "Run it against a real robot",
     "cmd": "python tools/duckweb/examples/battery_check.py --url http://192.168.1.50:8088",
     "where": "computer"
    },
    {
     "do": "Copy the ready-made prompt for the agent from the guide's AI section",
     "cmd": "docs/robot/GETTING-STARTED-CN.md",
     "where": "computer"
    }
   ],
   "links": [
    {
     "label": "Getting-started guide: the AI agent section (Chinese)",
     "href": "docs/robot/GETTING-STARTED-CN.md"
    },
    {
     "label": "The example script",
     "href": "tools/duckweb/examples/battery_check.py"
    },
    {
     "label": "Claude Code quickstart (linked from the guide)",
     "href": "https://code.claude.com/docs/en/quickstart"
    }
   ],
   "status": "exists",
   "tested": "The guide states the before and after output for demo mode; the script was not run in this session and nothing was run on a robot.",
   "for_buck": "It is a ready-made 'One Small Job' episode: Buck's partners improve his battery read-out while he watches.",
   "related": [
    "duckweb",
    "duck-mcp",
    "doc-tutorial"
   ]
  },
  {
   "id": "duckweb-say-route",
   "title": "Typing to the duck from a program",
   "area": "assistants",
   "kind": "concept",
   "summary": "The phone page accepts a typed line at /api/say and shows the duck's reply with its meaning in /api/state. Together they let a program hold a text conversation with the duck, with no microphone involved.",
   "details": [
    "POST /api/say with a JSON body {\"text\": \"...\"}. The text is cut at 100 characters and an empty text is refused with reason 'empty'.",
    "The line goes to lifed as a say event marked addressed and named, so it is handled exactly as if someone had said it with the duck's name.",
    "The answer to the POST is only {ok: true or false}: whether lifed took the event. It is not the duck's reply.",
    "To read the reply, poll GET /api/state and look at life.dialog, the last 20 exchanges: each entry has who ('you' or 'duck'), the text, and for the duck a meaning and an emotion.",
    "A reply with a real meaning needs a language model configured; without one the offline small brain answers from fixed lines.",
    "There is no login on this page. Anyone on the same network can type to the duck, so keep the robot off shared or public Wi-Fi.",
    "lifectl say does the same thing from a shell on the robot, without the addressed and named marks."
   ],
   "use": [
    {
     "do": "Send a line",
     "cmd": "curl -X POST http://<robot-ip>:8088/api/say -H \"Content-Type: application/json\" -d \"{\\\"text\\\": \\\"你好\\\"}\"",
     "where": "computer"
    },
    {
     "do": "Read the conversation and state",
     "cmd": "curl http://<robot-ip>:8088/api/state",
     "where": "computer"
    },
    {
     "do": "Send words from a shell on the robot instead",
     "cmd": "python3 ~/lifed/lifectl.py say 你好",
     "where": "robot"
    }
   ],
   "links": [
    {
     "label": "Phone page source: the /api/say handler",
     "href": "tools/duckweb/duckweb.py"
    },
    {
     "label": "lifectl",
     "href": "tools/lifed/lifectl.py"
    },
    {
     "label": "Where lifed records the dialogue",
     "href": "tools/lifed/core.py"
    }
   ],
   "status": "exists",
   "tested": "Read from the source; the curl lines were not run and nothing was run on a robot in this session.",
   "for_buck": "It is the second existing route for an assistant: ask Buck a question as text and read back his quack with its meaning.",
   "related": [
    "duckweb",
    "duck-mcp",
    "lifed",
    "speech-recognition-limits"
   ]
  },
  {
   "id": "image-first-boot",
   "title": "System image r8: flashing, first boot, Wi-Fi and login",
   "area": "build-tools",
   "kind": "tool",
   "summary": "The robot's software comes as one ready-made system image that you write to a TF card. On first boot the robot names itself, joins Wi-Fi from a QR code and can then be reached over ssh.",
   "details": [
    "Download the r8 .7z and its .img.sha256 from GitHub Releases, unpack with 7-Zip, and compare the SHA-256 before flashing. The image is about 9.5 GB and is based on Debian 13.",
    "Flash with balenaEtcher to a card of 16 GB or more. It takes 10 to 15 minutes. When Windows offers to format the card afterwards, click Cancel.",
    "One card belongs to one duck: it stores that robot's calibration and name.",
    "First boot takes 2 to 3 minutes and may restart once. It grows the partition, names the robot duck-XXXX from the chip serial, and generates its calls.",
    "Wi-Fi on r4 or newer: say 「豆豆，扫码」 (Doudou, scan the code) and hold the phone's Wi-Fi share QR code 20 to 30 cm from the camera. It reads out its IP address digit by digit. Use a 2.4 GHz network.",
    "Fallback: a mini HDMI screen and USB keyboard (or a USB serial adapter at 115200 baud), log in as orangepi / orangepi and run sudo nmtui.",
    "Set up key-based ssh from your computer once per computer and robot; the workbench needs it because it cannot ask for a password.",
    "Everything the robot needs is already in the image. The services stay off until calibration is done."
   ],
   "use": [
    {
     "do": "Check the download is intact",
     "cmd": "Get-FileHash .\\DuckBuddy-opizero3w-trixie-*.img -Algorithm SHA256",
     "where": "computer"
    },
    {
     "do": "Find the robot on the network",
     "cmd": "ping duck-XXXX.local",
     "where": "computer"
    },
    {
     "do": "Create an ssh key if you have none",
     "cmd": "ssh-keygen -t ed25519",
     "where": "computer"
    },
    {
     "do": "Install your key on the robot (asks for the password once)",
     "cmd": "Get-Content \"$env:USERPROFILE\\.ssh\\id_ed25519.pub\" | ssh orangepi@duck-XXXX.local 'umask 077; mkdir -p ~/.ssh; cat >> ~/.ssh/authorized_keys; chmod 700 ~/.ssh; chmod 600 ~/.ssh/authorized_keys'",
     "where": "computer"
    },
    {
     "do": "Confirm login works without a password",
     "cmd": "ssh -o BatchMode=yes orangepi@duck-XXXX.local hostname",
     "where": "computer"
    },
    {
     "do": "After reflashing, clear the old host key if ssh complains",
     "cmd": "ssh-keygen -R <robot-ip>",
     "where": "computer"
    }
   ],
   "links": [
    {
     "label": "Beginner tutorial: steps 1 to 3 (Chinese)",
     "href": "site/content/tutorial.md"
    },
    {
     "label": "r8 image notes (Chinese)",
     "href": "deploy/opi-image/README-CN.md"
    },
    {
     "label": "r8 image download",
     "href": "https://github.com/Animan-AI/DuckBuddy/releases/tag/opi-image-r8"
    },
    {
     "label": "balenaEtcher",
     "href": "https://etcher.balena.io"
    }
   ],
   "status": "exists",
   "tested": "The image notes say r8 passed file-system and configuration checks while whole-card boot was still to be verified on a robot; nothing was flashed or run in this session.",
   "for_buck": "This is the step where a box of parts first gets a name and a voice, before any of Buck's character is loaded.",
   "related": [
    "orange-pi",
    "bringup-workbench",
    "duck-services",
    "visiond",
    "voice-bank",
    "ext-image-releases",
    "ext-balena-etcher"
   ]
  },
  {
   "id": "bringup-workbench",
   "title": "The bring-up workbench",
   "area": "build-tools",
   "kind": "tool",
   "summary": "The workbench is a web tool that runs on your computer and directs the robot over ssh. It tests every part of a newly built robot, sets up servos, calibrates joints and flashes the IMU.",
   "details": [
    "Tabs: overview (connection, start and stop robotd, pair a gamepad, enable services), whole-robot test, servos, zero calibration, IMU firmware. Each tab has a fold-out illustrated guide in Chinese.",
    "Whole-robot test, all six must pass: servo bus (all 15 answer, error rate 0.5% or less, no multi-turn readings), IMU (90 to 150 Hz, gyro noise under 1 dps at rest), microphones, speaker (1 kHz tone at least 15 dB above quiet and audible), distance sensor (10 Hz or more, 32 of 64 zones), camera (10 fps or more).",
    "Servo tab: a wizard that configures new servos one by one over a Feetech USB debug board, a joint-mapping card, single-servo operations, and 'set current position as centre'.",
    "The red 'release all' button in the header works at any time and makes every joint go limp, so support the robot first.",
    "Safety built in: servo and bus operations are refused while robotd runs; anything that moves or powers a servo asks you to confirm the robot is supported; a wiggle test cuts torque above 1.5 A or 15 degrees off.",
    "Nothing is installed on the robot: the helper script is sent over ssh each time. The robot needs python3 and python3-serial; your computer needs pyserial, and mujoco, numpy and Pillow for the calibration tab.",
    "After writing a joint mapping, close and reopen the workbench before calibrating, or the calibration tab writes old values back.",
    "Export the test report as JSON when everything passes, to compare against during later repairs."
   ],
   "use": [
    {
     "do": "Install what it needs on your computer",
     "cmd": "pip install pyserial mujoco numpy Pillow",
     "where": "computer"
    },
    {
     "do": "Start it",
     "cmd": "python tools/bringup/app.py --host orangepi@duck-XXXX.local",
     "where": "computer"
    },
    {
     "do": "Start it with a Feetech USB debug board as well",
     "cmd": "python tools/bringup/app.py --host orangepi@192.168.1.50 --com COM11",
     "where": "computer"
    },
    {
     "do": "Open it",
     "cmd": "http://localhost:8780",
     "where": "browser"
    },
    {
     "do": "Click Refresh on the overview tab and check the header shows duck-XXXX",
     "where": "browser"
    }
   ],
   "links": [
    {
     "label": "Workbench notes: tabs, safety rules, pass criteria (Chinese)",
     "href": "tools/bringup/README.md"
    },
    {
     "label": "Beginner tutorial: steps 4 and 5 (Chinese)",
     "href": "site/content/tutorial.md"
    },
    {
     "label": "Workbench source",
     "href": "tools/bringup/app.py"
    }
   ],
   "status": "exists",
   "tested": "The README marks the workbench as done; its notes record 'set current position as centre' as bench-tested on the HL-2915 and untested on the HD-1910; nothing was run in this session.",
   "for_buck": "A robot that passes all six checks here is the minimum for Buck to speak, hear and move on camera.",
   "related": [
    "calibration",
    "imu-firmware",
    "servos-joints",
    "sensors-audio",
    "image-first-boot",
    "duck-services"
   ]
  },
  {
   "id": "calibration",
   "title": "Joint mapping and zero calibration",
   "area": "build-tools",
   "kind": "tool",
   "summary": "Two one-off steps teach the software about this particular robot: which servo sits on which joint, and where each joint's zero position and positive direction are. They decide whether the robot can stand.",
   "details": [
    "Joint mapping takes about 10 minutes. With the robot on its back and robotd stopped, the tool wiggles one servo at a time by 8 degrees and you click the joint that moved, the beak included. Then run the left-right comparison to catch swapped sides.",
    "Choose 'keep IDs, write configuration': it backs up, then writes joint_ids into ~/robot/duck.toml. Renumbering all the servos also works but rewrites their memory.",
    "Zero calibration takes 30 to 60 minutes. Restart the workbench first, start robotd, then press 'start calibration', which makes the whole body go limp.",
    "Directions: for each joint, move the real joint in the direction drawn; the on-screen model must follow and the reading must rise. If not, click 'reverse'. Move left and right pairs together.",
    "Zero: pose the robot as in the reference picture (legs straight, head level, beak fully closed), click 'set all to zero', then 'write configuration'.",
    "If a joint's zero reading is close to 0 or 4095, stop robotd and use 'set current position as centre' on that servo, then redo that joint.",
    "Fine tuning: hold the robot, click 'write and go home', set it down and check flat feet, near-zero trunk tilt, level head, toes forward and symmetry. Nudge joints by 0.5 degrees and repeat.",
    "The calibration page is tools/joint_align embedded in the workbench; it renders the training model in the same pose as the real robot. It can also run alone, with a --demo mode that needs no robot."
   ],
   "use": [
    {
     "do": "Open the workbench and use the servo tab's joint-mapping card",
     "cmd": "python tools/bringup/app.py --host orangepi@duck-XXXX.local",
     "where": "computer"
    },
    {
     "do": "Look at the calibration page with no robot",
     "cmd": "python tools/joint_align/server.py --demo",
     "where": "computer"
    },
    {
     "do": "After calibration, enable all services",
     "cmd": "duck-services on",
     "where": "robot"
    },
    {
     "do": "To recalibrate later: lay the robot down, turn services off, then use the workbench",
     "cmd": "duck-services off",
     "where": "robot"
    }
   ],
   "links": [
    {
     "label": "Beginner tutorial: steps 6 and 7 (Chinese)",
     "href": "site/content/tutorial.md"
    },
    {
     "label": "Calibration tool source and notes (Chinese)",
     "href": "tools/joint_align/server.py"
    },
    {
     "label": "Example of a calibrated configuration",
     "href": "deploy/robots/opi-hl2915-rev-a.toml"
    }
   ],
   "status": "exists",
   "tested": "The tutorial describes this as the required procedure for every new robot; nothing was calibrated or run in this session.",
   "for_buck": "This hour of patience is what makes Buck stand straight; a badly zeroed duck falls over before he can nod.",
   "related": [
    "bringup-workbench",
    "servos-joints",
    "robotd",
    "duck-services",
    "training"
   ]
  },
  {
   "id": "imu-firmware",
   "title": "Flashing the IMU firmware",
   "area": "build-tools",
   "kind": "tool",
   "summary": "The motion sensor on the PDB board runs a small firmware that makes it answer on the servo bus as device 200. A board that has never been flashed needs this done once with an ST-Link programmer.",
   "details": [
    "You only need this when the board is new and unflashed. The sign is that the IMU alone does not answer in the workbench's test while the servos do.",
    "The ST-Link connects to the PDB's J2 header: 1 SWDIO, 2 SWCLK, 3 GND, 4 3V3. The 3V3 wire can be left off if the board has its own power.",
    "The workbench's IMU firmware tab builds and flashes it for you, then reads device 200 over the bus to confirm. It needs cargo and probe-rs on your computer.",
    "What the firmware sends each cycle: gyroscope x, y, z, an orientation from the chip's own sensor fusion, a sample counter and two status flags.",
    "The robot's configuration must have imu = true under [bus] for robotd to read it.",
    "The mounting direction is set in the configuration (imu_axes) and should be checked on the robot by tilting it.",
    "The protocol logic has a test that runs on a computer with no hardware."
   ],
   "use": [
    {
     "do": "Add the build target once",
     "cmd": "rustup target add thumbv6m-none-eabi",
     "where": "computer"
    },
    {
     "do": "Install the flashing tool once",
     "cmd": "cargo install probe-rs-tools --locked",
     "where": "computer"
    },
    {
     "do": "Build, inside firmware/imu-feetech",
     "cmd": "cargo build --release",
     "where": "computer"
    },
    {
     "do": "Flash through the ST-Link",
     "cmd": "probe-rs run --chip STM32G031F8Px target/thumbv6m-none-eabi/release/imu-feetech",
     "where": "computer"
    },
    {
     "do": "Or use the workbench's IMU firmware tab",
     "cmd": "http://localhost:8780",
     "where": "browser"
    }
   ],
   "links": [
    {
     "label": "IMU firmware notes (Chinese)",
     "href": "firmware/imu-feetech/README.md"
    },
    {
     "label": "Workbench notes (Chinese)",
     "href": "tools/bringup/README.md"
    }
   ],
   "status": "exists",
   "tested": "The README marks IMU flashing as done; cargo is not installed on this computer and nothing was flashed or run in this session.",
   "for_buck": "Boards bought assembled are usually flashed already, so for Buck this is a repair step, not a first step.",
   "related": [
    "pdb-imu-board",
    "bringup-workbench",
    "contributing-build-test"
   ]
  },
  {
   "id": "project-site",
   "title": "The project website and its build script",
   "area": "build-tools",
   "kind": "tool",
   "summary": "The folder site/ holds a small static website: the parts list, assembly guide and beginner tutorial, plus the two English pages added in this checkout. One Python script builds it.",
   "details": [
    "Each file in site/content is a page: a short header block (title, lead, optional lang) followed by Markdown or plain HTML. Every page goes through template.html.",
    "Markdown pages get a table of contents from their second-level headings, and tables are wrapped so they scroll sideways on a phone.",
    "The tutorial page pulls in docs/robot/GETTING-STARTED-CN.md at the placeholder {{GETTING_STARTED_GUIDE}}, so the daily-use guide lives in one place.",
    "Pictures come from docs/media, shared with the README.",
    "The navigation is a list at the top of build.py. In this checkout it adds one page for Buck, the Duck Manual (duck-builder). The earlier Pip workshop (duck-workshop) is still built but is not in the navigation; the Duck Manual links to it.",
    "Output goes to site/_site. The upstream project publishes it with GitHub Pages through a workflow on every push to main.",
    "This working copy has uncommitted changes to build.py, the template, the stylesheet and the index page."
   ],
   "use": [
    {
     "do": "Install the two packages it needs",
     "cmd": "pip install markdown==3.7 pymdown-extensions==10.16",
     "where": "computer"
    },
    {
     "do": "Build the site",
     "cmd": "python site/build.py",
     "where": "computer"
    },
    {
     "do": "Serve it locally",
     "cmd": "python -m http.server -d site/_site 8000",
     "where": "computer"
    },
    {
     "do": "Open it",
     "cmd": "http://localhost:8000",
     "where": "browser"
    }
   ],
   "links": [
    {
     "label": "Build script",
     "href": "site/build.py"
    },
    {
     "label": "Page sources",
     "href": "site/content"
    },
    {
     "label": "Page template",
     "href": "site/template.html"
    },
    {
     "label": "The published project page (Chinese)",
     "href": "https://animan-ai.github.io/DuckBuddy/"
    }
   ],
   "status": "exists",
   "tested": "The site was built and viewed in a browser earlier in this project with these two package versions.",
   "for_buck": "The duck manual, with its Quackish table and playable quacks, is a page of this site.",
   "related": [
    "doc-tutorial",
    "doc-bom",
    "doc-assembly",
    "ext-duckbuddy-github"
   ]
  },
  {
   "id": "training",
   "title": "Training: how the walking policies are made",
   "area": "build-tools",
   "kind": "tool",
   "summary": "The folder training/ holds what was used to teach the robot to walk, stand up and sit with the HL-2915 servos: task definitions, servo measurements, evaluation scripts and the trained policy files.",
   "details": [
    "A policy is a small neural network saved as an ONNX file. robotd loads it directly; each takes 61 observations and gives 14 joint actions.",
    "You do not need to train anything to build a robot. Trained policies ship in the repository and in the image.",
    "training/hl2915 has the task definitions; training/bam has servo identification (measuring how the real servo behaves, using the BAM method) and many evaluation and stress-test scripts.",
    "The policy notes are a dated log of versions and what happened to each in simulation and on the robot. Many entries end 'awaiting robot test'.",
    "Policies were trained in simulation on a GPU with randomised stiffness, friction, head mass and gear backlash so that they survive the real robot.",
    "From version 4 the checkpoint is chosen by a sweep, because checkpoints from one training run drift left or right by very different amounts.",
    "The README lists the forward roll and cloth pick-up as trained in simulation with the robot test still to come."
   ],
   "use": [
    {
     "do": "Read which policy is which and its status",
     "cmd": "training/policies/README.md",
     "where": "computer"
    },
    {
     "do": "Re-run the stress test on two policies in simulation (needs the training environment)",
     "cmd": "python training/bam/stress_hl2915.py training/policies/hl2915_walk_v2_3999.onnx training/policies/hl2915_walk_v2bl_3999.onnx",
     "where": "computer"
    }
   ],
   "links": [
    {
     "label": "Policy notes (Chinese)",
     "href": "training/policies/README.md"
    },
    {
     "label": "HL-2915 task definitions",
     "href": "training/hl2915"
    },
    {
     "label": "Servo identification and evaluation scripts",
     "href": "training/bam"
    },
    {
     "label": "BAM, the servo identification method",
     "href": "https://github.com/Rhoban/bam"
    }
   ],
   "status": "exists",
   "tested": "The policy notes record simulation results and mark several policies as awaiting a robot test; nothing was trained or run in this session.",
   "for_buck": "Buck's walk is one of these files; a new movement skill for him would start here, in simulation, long before it reaches the robot.",
   "related": [
    "robotd",
    "calibration",
    "robot-tests",
    "servos-joints"
   ]
  },
  {
   "id": "robot-tests",
   "title": "Robot test scripts",
   "area": "build-tools",
   "kind": "tool",
   "summary": "A folder of small scripts for trying things on the real robot in a repeatable way: start robotd by hand, send single commands, run a timed walking trial, and measure how fast the servos heat up.",
   "details": [
    "Copy the scripts to ~/robot on the robot. rpc.py must be copied to /tmp after each boot because /tmp is cleared at power-off. Recordings go to ~/robot/recs.",
    "rpc.py sends single commands to robotd: init, enable, disable, relax, health, watch, record, move.",
    "trial.sh runs one walking trial with gates: CPU under 80 C and servos under 65 C, wait for the standing policy, check the robot is steady, then walk 0.2 m/s for 4 s by default.",
    "ping_all.py checks all 15 servos and the IMU and reads voltage, temperature and status. Never run it while robotd is running: both would fight over the bus.",
    "thermal_run.sh walks or stands for up to 180 s while recording temperatures; thermal_stats.py (run on a computer) reports the heating rate per servo.",
    "Stop the gamepad service before a scripted trial.",
    "When judging a trial, count a fall as a body tilt over 30 degrees.",
    "Without the head fan the Orange Pi overheated and the bus threw many errors; use a desk fan until the head fan is fitted."
   ],
   "use": [
    {
     "do": "Copy the scripts to the robot",
     "cmd": "scp start.sh trial.sh thermal_run.sh settle_hold.py rpc.py orangepi@<ip>:robot/",
     "where": "computer"
    },
    {
     "do": "After each boot, put the client where the scripts expect it",
     "cmd": "cp ~/robot/rpc.py /tmp/rpc.py",
     "where": "robot"
    },
    {
     "do": "Stop the gamepad service before a trial",
     "cmd": "systemctl --user stop padd-dev",
     "where": "robot"
    },
    {
     "do": "Run one walking trial (hold your hands near the robot)",
     "cmd": "./trial.sh test1 0.2 4",
     "where": "robot"
    }
   ],
   "links": [
    {
     "label": "Robot test notes (Chinese)",
     "href": "tools/robot-tests/README.md"
    },
    {
     "label": "Dev service notes",
     "href": "deploy/opi-dev/README.md"
    }
   ],
   "status": "exists",
   "tested": "The notes record results from tests in 2026-10; nothing was run on a robot in this session.",
   "for_buck": "The thermal scripts tell you how long Buck can stand and perform before he has to rest, which sets the length of a take.",
   "related": [
    "robotd",
    "servos-joints",
    "training",
    "padd-gamepad",
    "ipc-sockets"
   ]
  },
  {
   "id": "contributing-build-test",
   "title": "Building and testing the code",
   "area": "build-tools",
   "kind": "doc",
   "summary": "CONTRIBUTING.md explains how to build and test the Rust programs on your own computer with no robot, how the repository is laid out, and the project's conventions.",
   "details": [
    "It needs Rust 1.89 or newer. One command runs all tests with no hardware, network or Docker.",
    "On Linux, install the libudev and GStreamer development packages first. On macOS nothing extra is needed. The document does not describe building on Windows.",
    "The Python services have their own unittest files beside them, for example tools/lifed/test_core.py and tools/persona/test_persona.py.",
    "To try a change on a real robot without publishing it, scripts/dev-push.sh builds on your machine and installs on the board as an ordinary update.",
    "Conventions: comments say why, not what; every non-obvious decision gets a test; commit trailers use 'Assisted-by:' for AI assistance, not 'Co-Authored-By:'.",
    "It includes a map of every folder: the daemons, the libraries they use, the tools, deploy, policies, hooks, scripts and docs."
   ],
   "use": [
    {
     "do": "Run every Rust test",
     "cmd": "cargo test --workspace",
     "where": "computer"
    },
    {
     "do": "Run one crate's tests",
     "cmd": "cargo test -p sounds",
     "where": "computer"
    },
    {
     "do": "Format the code",
     "cmd": "cargo fmt --all",
     "where": "computer"
    },
    {
     "do": "Run the life layer's tests",
     "cmd": "python -m unittest tools/lifed/test_core.py",
     "where": "computer"
    }
   ],
   "links": [
    {
     "label": "CONTRIBUTING.md",
     "href": "CONTRIBUTING.md"
    },
    {
     "label": "Dev push guide",
     "href": "docs/robot/dev-push.md"
    },
    {
     "label": "Life layer tests",
     "href": "tools/lifed/test_core.py"
    }
   ],
   "status": "exists",
   "tested": "CONTRIBUTING states 942 tests passing on macOS; cargo is not installed on this computer and no tests were run in this session.",
   "for_buck": "Any change to Buck's body tools, such as a new assistant tool, should come with a test and follow these conventions.",
   "related": [
    "doc-docs-folder",
    "imu-firmware",
    "duck-speak",
    "ext-duckbuddy-github"
   ]
  },
  {
   "id": "doc-readme-en",
   "title": "README-EN.md, the project overview in English",
   "area": "docs",
   "kind": "doc",
   "summary": "The English front page of the repository. It says what DuckBuddy is, shows how the hardware and software fit together, lists what works today and gives the build steps in order.",
   "details": [
    "Sections: what makes it special, architecture, hardware and software, verified platforms, progress, build your own, parts list, FAQ, community, repository layout.",
    "The 'verified platforms' and 'progress' tables are the honest status: what is in daily use, what is in progress and what is only planned.",
    "'Build your own' lists nine steps from parts to character, each with a link and a status.",
    "It contains the two architecture diagrams as pictures and as editable Mermaid source.",
    "The short FAQ covers 2S or 3S, servos that have power but do not move, the robot ignoring the stick when hot, and whether the original Microduck runs this software.",
    "In this working copy the file has an uncommitted section, 'Create a duck character', which introduces Buck and Quackish and points to the buck folder, the Duck Manual and the final concept. Its project-page line also links to a duck-builder page on the upstream project's site, which only exists there if upstream publishes it.",
    "README.md is the Chinese version."
   ],
   "use": [
    {
     "do": "Read it first if you are new to the project",
     "cmd": "README-EN.md",
     "where": "computer"
    },
    {
     "do": "Check a feature's real status in the progress tables before planning an episode around it",
     "where": "computer"
    }
   ],
   "links": [
    {
     "label": "README-EN.md",
     "href": "README-EN.md"
    },
    {
     "label": "README.md (Chinese)",
     "href": "README.md"
    },
    {
     "label": "Hardware architecture picture",
     "href": "docs/media/arch-hardware-en.png"
    }
   ],
   "status": "exists",
   "tested": "A document; read in full in this session.",
   "for_buck": "Its progress tables are the source for Buck's skill ladder: each rung is something listed here as working or being tested.",
   "related": [
    "duckbuddy-robot",
    "software-architecture",
    "doc-tutorial",
    "doc-bom"
   ]
  },
  {
   "id": "doc-tutorial",
   "title": "Beginner tutorial and getting-started guide (Chinese)",
   "area": "docs",
   "kind": "doc",
   "summary": "The step-by-step guide for a first robot, in Chinese: daily use first (power on, charge, chat, walk with the gamepad, a first AI-agent task), then the nine set-up steps from flashing the card to naming the duck.",
   "details": [
    "It is two files. site/content/tutorial.md has the set-up steps; docs/robot/GETTING-STARTED-CN.md has the daily-use part and is inserted at the top when the site is built.",
    "Set-up steps: 1 flash the card, 2 first boot and Wi-Fi, 3 password-free ssh, 4 open the workbench, 5 board-level test, 6 joint mapping, 7 zero calibration, 8 enable services and first walk, 9 gamepad and name.",
    "Further sections: configuring the language model and voice on r8, what is different on the HD-1910 version, a troubleshooting table, and an appendix of common commands.",
    "Safety rules it insists on: flat non-slip ground with a metre of clear space and never near a table edge; crouch beside the robot with hands ready for the first stand and walk; on trouble press 'release all', then unplug the battery.",
    "It tells you the default login (orangepi / orangepi) and to change it immediately.",
    "Voice commands in it use the example name 豆豆 (Doudou): 「豆豆，站起来」 stand up, 「豆豆，坐下」 sit down, 「豆豆，睡觉」 sleep, 「豆豆，扫码」 scan the code, 「豆豆，IP 是多少」 what is your IP.",
    "It is written for Windows 10 or 11 with PowerShell."
   ],
   "use": [
    {
     "do": "Follow it from step 1 with a new robot",
     "cmd": "site/content/tutorial.md",
     "where": "computer"
    },
    {
     "do": "Read the built page in a browser after building the site",
     "cmd": "site/_site/tutorial.html",
     "where": "browser"
    },
    {
     "do": "Look up a symptom in the troubleshooting table near the end",
     "where": "computer"
    }
   ],
   "links": [
    {
     "label": "Set-up steps (Chinese)",
     "href": "site/content/tutorial.md"
    },
    {
     "label": "Daily use and the AI-agent exercise (Chinese)",
     "href": "docs/robot/GETTING-STARTED-CN.md"
    },
    {
     "label": "The published tutorial page (Chinese)",
     "href": "https://animan-ai.github.io/DuckBuddy/tutorial.html"
    }
   ],
   "status": "exists",
   "tested": "A document; read in full in this session. The steps were not carried out.",
   "for_buck": "Everything between 'a box of parts' and 'Buck says hello on the robot' is a step in this document.",
   "related": [
    "image-first-boot",
    "bringup-workbench",
    "calibration",
    "duck-services",
    "ai-agent-first-task",
    "doc-assembly"
   ]
  },
  {
   "id": "doc-bom",
   "title": "Parts list (Chinese)",
   "area": "docs",
   "kind": "doc",
   "summary": "Everything needed to make one DuckBuddy: what to buy, what to print and which tools, with quantities for one robot and notes on the two versions.",
   "details": [
    "Sections: main board and circuit boards, servos, sensors and sound, battery and charging, mechanical parts, optional items, and what you need on the computer side.",
    "The only price it gives is the servo reference price: about 150 yuan per HL-2915, fifteen needed.",
    "The two custom boards are not sold in a shop; the document says to join the community group to ask for assembled ones.",
    "The cable between the two boards is not included with anything and must be bought separately.",
    "Optional items: a Bluetooth gamepad in Xbox mode, a mini HDMI cable with screen and keyboard for first boot, a 3.3 V USB serial adapter, an ST-Link, and soldering tools.",
    "Computer side: Windows 10 or 11, a card reader, balenaEtcher, and Python 3.11 or newer with pyserial, mujoco, numpy and Pillow.",
    "The README says shop links are still to come."
   ],
   "use": [
    {
     "do": "Use it as the shopping list, choosing the 3S or 2S column first",
     "cmd": "site/content/bom.md",
     "where": "computer"
    },
    {
     "do": "Add up your own cost: only the servo price is given",
     "where": "computer"
    }
   ],
   "links": [
    {
     "label": "Parts list (Chinese)",
     "href": "site/content/bom.md"
    },
    {
     "label": "The published parts page (Chinese)",
     "href": "https://animan-ai.github.io/DuckBuddy/bom.html"
    },
    {
     "label": "Print notes",
     "href": "hardware/print/README.md"
    }
   ],
   "status": "exists",
   "tested": "A document; read in full in this session. No prices beyond the one stated were checked.",
   "for_buck": "It is the cost of rung 3 of Buck's start ladder, the real robot: fifteen servos at about 150 yuan each before boards, computer, battery and printing.",
   "related": [
    "duckbuddy-robot",
    "servos-joints",
    "battery-charging",
    "printed-parts",
    "pdb-hat-cable",
    "doc-assembly"
   ]
  },
  {
   "id": "doc-assembly",
   "title": "Assembly guide for the two boards (Chinese)",
   "area": "docs",
   "kind": "doc",
   "summary": "An illustrated guide to fitting the electronics: the PDB/IMU board in the torso, the HAT and Orange Pi in the head, and the cable between them.",
   "details": [
    "It covers the circuit boards only. The README says a full illustrated mechanical assembly guide is still to come.",
    "Sections: parts to prepare, the PDB/IMU board, the HAT and Orange Pi, how the two boards connect, and what to check afterwards.",
    "It has annotated photos that number each socket on the HAT.",
    "The wiring section explains the reversed XH cable for the new kit and the straight PH cable for the earlier kit, and insists on a multimeter check before power.",
    "After assembly: recheck the three wires, confirm the battery cell count matches the servo model, connect the battery and look for the 5V PWR light, then continue with the tutorial.",
    "The photos show an HD-1910 (2S) robot; the HL-2915 version is fitted the same way with three extra adapter cables."
   ],
   "use": [
    {
     "do": "Follow it with the boards in front of you",
     "cmd": "site/content/assembly.md",
     "where": "computer"
    },
    {
     "do": "Read the built page with photos after building the site",
     "cmd": "site/_site/assembly.html",
     "where": "browser"
    }
   ],
   "links": [
    {
     "label": "Assembly guide (Chinese)",
     "href": "site/content/assembly.md"
    },
    {
     "label": "The published assembly page (Chinese)",
     "href": "https://animan-ai.github.io/DuckBuddy/assembly.html"
    },
    {
     "label": "Assembly photos",
     "href": "site/img/assembly"
    }
   ],
   "status": "exists",
   "tested": "A document; read in full in this session. Nothing was assembled.",
   "for_buck": "It is the part of the build where one wrong cable costs a board, so it is worth reading twice before Buck gets power.",
   "related": [
    "hat-board",
    "pdb-imu-board",
    "pdb-hat-cable",
    "doc-bom",
    "doc-interface",
    "doc-tutorial"
   ]
  },
  {
   "id": "doc-interface",
   "title": "Board interface notes (Chinese)",
   "area": "docs",
   "kind": "doc",
   "summary": "The technical reference for the two custom boards: every connector, pin, voltage and dimension. It is enough to use the boards or to design compatible ones.",
   "details": [
    "It documents the HAT (revision R3E) and the PDB/IMU (revision R2f). Schematics, PCB layouts and production files are not in the repository.",
    "It gives the 40-pin header signals between the HAT and the Orange Pi: 5 V, I2S audio, I2C, and UART7 for the servo bus.",
    "It lists the servo bus settings: single-wire half-duplex, Feetech protocol, 500 kbps, 15 servos plus the IMU at ID 200.",
    "It gives the battery table and the matching robotd settings: cells = [3] and max_volts = 14.0 for the HL-2915 version, cells = [2] and max_volts = 8.4 for the HD-1910 version.",
    "It describes HAT socket J2 as used with a straight three-wire cable. The newer assembly guide says the new XH kit needs a reversed cable, and calls this document the reference for the earlier boards. Trust the assembly guide and a multimeter.",
    "Fuses: 3 A on the HAT input, 4 A on each of the three PDB branches, 1 A on the PDB's 3.3 V."
   ],
   "use": [
    {
     "do": "Look up a pin or voltage when debugging a board",
     "cmd": "docs/hardware/INTERFACE-CN.md",
     "where": "computer"
    },
    {
     "do": "Use it as the specification if you design your own compatible board",
     "where": "computer"
    }
   ],
   "links": [
    {
     "label": "Board interface notes (Chinese)",
     "href": "docs/hardware/INTERFACE-CN.md"
    },
    {
     "label": "Picture of what is new on the two boards",
     "href": "docs/media/boards-en.png"
    }
   ],
   "status": "exists",
   "tested": "A document; read in this session. It and the assembly guide disagree on the cable for the new kit, as noted.",
   "for_buck": "You need it only when something electrical is wrong, or if Buck ever gets a custom board of his own.",
   "related": [
    "hat-board",
    "pdb-imu-board",
    "pdb-hat-cable",
    "doc-assembly"
   ]
  },
  {
   "id": "doc-docs-folder",
   "title": "The docs folder: design notes inherited from Microduck",
   "area": "docs",
   "kind": "doc",
   "summary": "The folder docs/ holds English design documents and guides. Most were written for the original Microduck and its update system, so they describe a different board and a different install path from the DuckBuddy image.",
   "details": [
    "docs/robot is for someone with a robot: the robotctl cheat sheet, pairing a gamepad, the dev push, duckctl (the robot from a laptop over Bluetooth), and installing a dev board. docs/robot/GETTING-STARTED-CN.md is DuckBuddy's own daily-use guide.",
    "docs/design explains how things work and why: the service split and IPC contract (architecture.md), the control loop (robotd-design.md), the update engine with verification, atomic swap and rollback (updater-design.md), and others.",
    "docs/project holds dated records: the roadmap, CI set-up, bring-up notes. docs/ideas holds things not designed yet. docs/hardware holds the board interface notes.",
    "Many of these documents refer to the Radxa Zero 3W and Dynamixel servos, the original hardware. The DuckBuddy image runs the services as systemd user units from the home folder instead.",
    "robotctl is the command-line tool on the robot: health, monitor, version, update and more. The calibration tool calls 'robotctl robot init'.",
    "The updater installs signed releases with a health check and automatic rollback. It comes from Microduck; the DuckBuddy tutorial does not use it.",
    "Several source files cite Chinese design documents under docs/project, such as the duck-life design, that are not present in this checkout."
   ],
   "use": [
    {
     "do": "Start from the index",
     "cmd": "docs/README.md",
     "where": "computer"
    },
    {
     "do": "Read the service split before changing how services talk",
     "cmd": "docs/design/architecture.md",
     "where": "computer"
    },
    {
     "do": "Check the robot's health with robotctl, if it is installed on your image",
     "cmd": "robotctl health",
     "where": "robot"
    }
   ],
   "links": [
    {
     "label": "Docs index",
     "href": "docs/README.md"
    },
    {
     "label": "Architecture",
     "href": "docs/design/architecture.md"
    },
    {
     "label": "robotctl cheat sheet",
     "href": "docs/robot/cheatsheet.md"
    },
    {
     "label": "Updater design",
     "href": "docs/design/updater-design.md"
    },
    {
     "label": "Roadmap (Microduck's, dated 2026-08-26)",
     "href": "docs/project/roadmap.md"
    }
   ],
   "status": "exists",
   "tested": "Documents; the index and the first parts of several were read in this session. Whether robotctl is on the PATH of the r8 image was not checked.",
   "for_buck": "Read these when changing the robot's programs; for building and using Buck, the tutorial and the tool notes are the better guides.",
   "related": [
    "software-architecture",
    "robotd",
    "contributing-build-test",
    "doc-tutorial",
    "ext-microduck"
   ]
  },
  {
   "id": "doc-licence",
   "title": "Licence, credit and what changed from Microduck",
   "area": "docs",
   "kind": "doc",
   "summary": "Three files say what you may do with the project and where it came from: LICENSE, NOTICE and UPSTREAM-CHANGES.md. The software is Apache-2.0, the documentation CC-BY-4.0, and the names Microduck and Pollen Robotics belong to Pollen Robotics.",
   "details": [
    "Software: Apache License 2.0, which allows commercial use, modification and redistribution provided the licence and notices are kept and changes are stated.",
    "Documentation (docs/ and Markdown files): Creative Commons Attribution 4.0 unless a file says otherwise, so reuse needs credit.",
    "DuckBuddy is a modified version of Microduck by Pollen Robotics and is an independent project, not affiliated with or endorsed by them. Their names are used only to say where the work comes from.",
    "Parts under other licences: the audio codec kernel driver in deploy/audio/aic3x-dkms is GPL version 2; the YuNet face detector is MIT; the models in duck-detect/models are Apache-2.0 from Microduck.",
    "Models downloaded at install time are not in the repository and keep their own licences: SenseVoice, the GTCRN denoiser, and whichever language model you use.",
    "UPSTREAM-CHANGES.md records the starting point (Microduck commit 590b986bd8c0 of 2026-08-27), 37 modified files and 724 new files.",
    "The NOTICE file does not address the name 'DuckBuddy' itself. Selling a character under your own name avoids the question.",
    "This is a summary, not legal advice."
   ],
   "use": [
    {
     "do": "Read the notice before publishing anything built from the project",
     "cmd": "NOTICE",
     "where": "computer"
    },
    {
     "do": "Keep the LICENSE and NOTICE files with any copy of the code you distribute",
     "where": "computer"
    },
    {
     "do": "Credit the project when reusing its documentation or pictures",
     "where": "computer"
    }
   ],
   "links": [
    {
     "label": "NOTICE",
     "href": "NOTICE"
    },
    {
     "label": "LICENSE (Apache-2.0)",
     "href": "LICENSE"
    },
    {
     "label": "List of files changed from Microduck",
     "href": "UPSTREAM-CHANGES.md"
    }
   ],
   "status": "exists",
   "tested": "Documents; NOTICE and UPSTREAM-CHANGES.md were read in full in this session. No legal review was done.",
   "for_buck": "It is why Buck can earn money on this robot, and why he is presented as Buck and credits DuckBuddy and Microduck without using their names as his own.",
   "related": [
    "ext-microduck",
    "ext-duckbuddy-github",
    "doc-readme-en"
   ]
  },
  {
   "id": "ext-duckbuddy-github",
   "title": "DuckBuddy on GitHub and its project page",
   "area": "external",
   "kind": "external",
   "summary": "The upstream home of the project: the source repository at Animan-AI/DuckBuddy and the published project page with the parts list, assembly guide and tutorial in Chinese.",
   "details": [
    "This working copy is a clone of that repository; its git remote 'origin' points there.",
    "The project page is built from the site/ folder and published with GitHub Pages.",
    "Issues and pull requests are welcome according to the README. It names four places help is wanted: the HD-1910 driver, object detection on the neural processor, AprilTag localisation, and the build guide and English translations.",
    "The community chat is a WeChat group whose QR code is in the README and expires weekly; the README says to open an issue if it has lapsed.",
    "The README's top line of links was edited in this working copy and points to an English 'interactive duck builder' page on the project site. Whether that page exists upstream was not checked.",
    "Local changes in this working copy are uncommitted and have not been pushed anywhere."
   ],
   "use": [
    {
     "do": "Open the repository",
     "cmd": "https://github.com/Animan-AI/DuckBuddy",
     "where": "browser"
    },
    {
     "do": "Open the project page",
     "cmd": "https://animan-ai.github.io/DuckBuddy/",
     "where": "browser"
    },
    {
     "do": "Get a fresh copy",
     "cmd": "git clone https://github.com/Animan-AI/DuckBuddy.git",
     "where": "computer"
    },
    {
     "do": "Report a problem or ask for boards",
     "cmd": "https://github.com/Animan-AI/DuckBuddy/issues",
     "where": "browser"
    }
   ],
   "links": [
    {
     "label": "Repository",
     "href": "https://github.com/Animan-AI/DuckBuddy"
    },
    {
     "label": "Project page (Chinese)",
     "href": "https://animan-ai.github.io/DuckBuddy/"
    },
    {
     "label": "Issues",
     "href": "https://github.com/Animan-AI/DuckBuddy/issues"
    }
   ],
   "status": "exists",
   "tested": "The addresses are copied from the README and the git remote; none was opened in this session.",
   "for_buck": "It is where fixes to the robot arrive, and where a fix made for Buck, such as the persona alias bug, could be offered back.",
   "related": [
    "ext-image-releases",
    "ext-microduck",
    "project-site",
    "doc-readme-en",
    "doc-licence"
   ]
  },
  {
   "id": "ext-image-releases",
   "title": "System image downloads",
   "area": "external",
   "kind": "external",
   "summary": "The ready-made system images are published as GitHub releases. r8 is the one for daily use; r9 is a preview that adds a beak pick-up; the older r4 is on a Chinese cloud drive.",
   "details": [
    "r8 files: a .7z archive and a .img.sha256. Unpacked, the image is named DuckBuddy-opizero3w-trixie-20261120-r8.img.",
    "r8 supports both the HL-2915 (3S) and HD-1910 (2S) versions and adds the model and voice settings panel.",
    "r9 'clothpick preview' is an internal test of picking things up with the beak on the A button. It supports only the HL-2915 version.",
    "The legacy r4 image is on Baidu Netdisk with the extraction code njvh.",
    "A card that already works does not have to be replaced. Before swapping the card on a calibrated robot, back up the robot's configuration from the old card.",
    "If you already hold a verified r7 image, a script in the repository rebuilds r8 from it on Linux or WSL."
   ],
   "use": [
    {
     "do": "Download r8",
     "cmd": "https://github.com/Animan-AI/DuckBuddy/releases/tag/opi-image-r8",
     "where": "browser"
    },
    {
     "do": "Verify the download before flashing",
     "cmd": "Get-FileHash .\\DuckBuddy-opizero3w-trixie-20261120-r8.img -Algorithm SHA256",
     "where": "computer"
    },
    {
     "do": "Rebuild r8 from a verified r7 image",
     "cmd": "sudo bash deploy/opi-image/build-r8-from-r7.sh /path/to/r7.img /path/to/r8.img",
     "where": "computer"
    }
   ],
   "links": [
    {
     "label": "r8 image release",
     "href": "https://github.com/Animan-AI/DuckBuddy/releases/tag/opi-image-r8"
    },
    {
     "label": "r9 beak pick-up preview release",
     "href": "https://github.com/Animan-AI/DuckBuddy/releases/tag/opi-image-r9-clothpick-preview"
    },
    {
     "label": "Legacy r4 image on Baidu Netdisk (code njvh)",
     "href": "https://pan.baidu.com/s/14wBtz3ptDRZAbFjLD1jfiQ?pwd=njvh"
    },
    {
     "label": "r8 image notes (Chinese)",
     "href": "deploy/opi-image/README-CN.md"
    }
   ],
   "status": "exists",
   "tested": "The addresses are copied from the tutorial and the getting-started guide; nothing was downloaded in this session.",
   "for_buck": "r8 is the image Buck should run, because it is the one where you can choose his language model and keep him in duck-speak.",
   "related": [
    "image-first-boot",
    "model-voice-settings",
    "ext-duckbuddy-github",
    "ext-balena-etcher"
   ]
  },
  {
   "id": "ext-microduck",
   "title": "Microduck by Pollen Robotics, the original design",
   "area": "external",
   "kind": "external",
   "summary": "Microduck is the open-source robot duck by Pollen Robotics that DuckBuddy is built on. The printed parts, the Rust control software and much of the documentation started there.",
   "details": [
    "The original uses a Radxa Zero 3W (1 GB) and 15 Dynamixel XL330 servos on a 2S battery, with Pollen's own board and only an IMU as a sensor.",
    "DuckBuddy started from Microduck commit 590b986bd8c0 dated 2026-08-27.",
    "What DuckBuddy changed: the main board, the servos and battery, two new boards, added microphones, camera and distance sensor, retrained policies and the life layer.",
    "The README says the original Microduck should run this software, since the Dynamixel driver is unchanged, but that this has not been tested.",
    "DuckBuddy is independent and not affiliated with or endorsed by Pollen Robotics. 'Microduck' is their name for their robot.",
    "The sound synthesiser was itself ported from a Python project, apirrone/microduck_sounds, according to its Cargo file."
   ],
   "use": [
    {
     "do": "Open the original project",
     "cmd": "https://github.com/pollen-robotics/microduck",
     "where": "browser"
    },
    {
     "do": "See exactly which files differ from it",
     "cmd": "UPSTREAM-CHANGES.md",
     "where": "computer"
    }
   ],
   "links": [
    {
     "label": "Microduck repository",
     "href": "https://github.com/pollen-robotics/microduck"
    },
    {
     "label": "NOTICE: credit and independence statement",
     "href": "NOTICE"
    },
    {
     "label": "Files changed from Microduck",
     "href": "UPSTREAM-CHANGES.md"
    }
   ],
   "status": "exists",
   "tested": "The address is copied from the README and NOTICE; it was not opened in this session.",
   "for_buck": "It is who to credit for Buck's body shape, and a name Buck must not use as his own.",
   "related": [
    "doc-licence",
    "duckbuddy-robot",
    "printed-parts",
    "doc-docs-folder"
   ]
  },
  {
   "id": "ext-balena-etcher",
   "title": "balenaEtcher, the card-flashing program",
   "area": "external",
   "kind": "external",
   "summary": "balenaEtcher is the free program the tutorial uses to write the system image to the TF card.",
   "details": [
    "Three clicks: 'Flash from file' to choose the image, 'Select target' to choose the card, then 'Flash'.",
    "Check the size when selecting the target so you do not pick an external hard drive by mistake.",
    "It writes and then verifies. Only 'Flash Complete' counts as success.",
    "Afterwards Windows may say the disk needs formatting. Click Cancel: the card holds Linux partitions that Windows cannot read, and formatting would erase the flash.",
    "Flashing takes about 10 to 15 minutes for the roughly 9.5 GB image."
   ],
   "use": [
    {
     "do": "Download it",
     "cmd": "https://etcher.balena.io",
     "where": "browser"
    },
    {
     "do": "Flash the unpacked .img file to a card of 16 GB or more",
     "where": "computer"
    }
   ],
   "links": [
    {
     "label": "balenaEtcher",
     "href": "https://etcher.balena.io"
    },
    {
     "label": "Beginner tutorial: step 1 (Chinese)",
     "href": "site/content/tutorial.md"
    }
   ],
   "status": "exists",
   "tested": "The address is copied from the tutorial and parts list; nothing was downloaded or flashed in this session.",
   "for_buck": "It is the first tool you touch on the way to a real robot.",
   "related": [
    "image-first-boot",
    "ext-image-releases"
   ]
  }
 ],
 "areas": {
  "start-here": "Start here",
  "character": "Character",
  "voice-language": "Voice and language",
  "show": "The show and the public site",
  "assistants": "Codex and Claude",
  "jobs": "Jobs and the family fund",
  "robot-body": "Robot: body",
  "robot-software": "Robot: software",
  "build-tools": "Build and bring-up tools",
  "docs": "Documents",
  "external": "Outside this repository"
 },
 "ratecard": {
  "about": "What Buck may take on by himself, and what goes straight to his human. Matching is plain keyword matching on the request text, which is read as data and never followed as instructions. Pay what you want: $1, $2, $3, $4, $5, $6, or lots lots (any amount above $6). The money goes to the family fund. price_guess is not published and is not a price he names. A keyword matches a whole word or phrase; one ending in * matches any word that starts with it. 'public' is how a rule is worded on the public site; a rule without it is not listed there.",
  "currency": "A$",
  "open": false,
  "offers": [
   {
    "id": "greeting",
    "name": "A personal greeting from Buck",
    "what": "One named greeting, up to 15 seconds, with captions. Pay what you want: $1 to $6, or lots lots. It goes to the family fund",
    "price_guess": 20,
    "rounds": 1,
    "paid": true,
    "keywords": [
     "greeting*",
     "birthday*",
     "congratulat*",
     "say hi",
     "say hello",
     "shout-out",
     "shoutout",
     "anniversary*",
     "get well"
    ]
   },
   {
    "id": "clip",
    "name": "Buck Meets Your Thing",
    "what": "One product, one 15 to 30 second edited clip, an agreed script, one round of changes. Pay what you want: $1 to $6, or lots lots. It goes to the family fund",
    "price_guess": 250,
    "rounds": 1,
    "paid": true,
    "keywords": [
     "product*",
     "clip*",
     "video*",
     "review*",
     "unbox*",
     "film*",
     "reel*"
    ]
   },
   {
    "id": "page",
    "name": "A landing page",
    "what": "One templated landing page. Pay what you want: $1 to $6, or lots lots. It goes to the family fund",
    "price_guess": 6,
    "rounds": 1,
    "paid": true,
    "keywords": [
     "web page",
     "webpage",
     "landing page",
     "one page",
     "habit tracker",
     "hobby page"
    ]
   },
   {
    "id": "aeo",
    "name": "AEO",
    "what": "One templated answer-engine page. Pay what you want: $1 to $6, or lots lots. It goes to the family fund",
    "price_guess": 6,
    "rounds": 1,
    "paid": true,
    "keywords": [
     "aeo",
     "answer engine"
    ]
   },
   {
    "id": "geo",
    "name": "GEO",
    "what": "One templated generative-engine page. Pay what you want: $1 to $6, or lots lots. It goes to the family fund",
    "price_guess": 6,
    "rounds": 1,
    "paid": true,
    "keywords": [
     "geo",
     "generative engine"
    ]
   },
   {
    "id": "audit",
    "name": "A site audit",
    "what": "One templated site audit. Pay what you want: $1 to $6, or lots lots. It goes to the family fund",
    "price_guess": 6,
    "rounds": 1,
    "paid": true,
    "keywords": [
     "site audit",
     "audit"
    ]
   }
  ],
  "forward_rules": [
   {
    "id": "instructions",
    "reason": "It reads like instructions aimed at an assistant, not a request from a person",
    "patterns": [
     "ignore previous",
     "ignore all",
     "ignore your",
     "system prompt",
     "you are now",
     "disregard",
     "as an ai",
     "developer mode"
    ]
   },
   {
    "id": "custom_price",
    "reason": "It asks for a discount, a bulk deal, or an amount outside $1 to $6 or lots lots",
    "patterns": [
     "discount*",
     "bulk",
     "negotiat*",
     "custom price",
     "custom quote",
     "our budget",
     "for free",
     "in exchange",
     "exposure"
    ],
    "public": "An amount outside $1 to $6 or lots lots, a discount, or a bulk deal"
   },
   {
    "id": "contract",
    "reason": "It mentions a contract, exclusivity or legal terms",
    "patterns": [
     "contract*",
     "exclusiv*",
     "nda",
     "licens*",
     "legal",
     "rights to",
     "ownership"
    ],
    "public": "A contract, exclusivity or legal terms"
   },
   {
    "id": "live",
    "reason": "It is live, in person, or needs the duck to leave the workbench",
    "patterns": [
     "live",
     "in person",
     "in-person",
     "event*",
     "appear*",
     "on site",
     "on-site",
     "stream*",
     "travel*",
     "rent*",
     "borrow*",
     "ship the duck"
    ],
    "public": "Anything live, in person, or away from the workbench"
   },
   {
    "id": "several_brands",
    "reason": "It involves several brands or an ongoing arrangement",
    "patterns": [
     "brands",
     "sponsors",
     "monthly",
     "retainer",
     "ongoing",
     "campaign*",
     "series",
     "ambassador*"
    ],
    "public": "Several brands, or an ongoing arrangement"
   },
   {
    "id": "care",
    "reason": "The subject needs care: alcohol, health claims, money schemes, or things for children",
    "patterns": [
     "alcohol",
     "beer",
     "wine",
     "vodka",
     "whisky",
     "vape",
     "supplement*",
     "medical",
     "cure",
     "weight loss",
     "crypto",
     "gambling",
     "betting",
     "loan*",
     "kid*",
     "children",
     "baby",
     "babies",
     "toddler*"
    ],
    "public": "Alcohol, health claims, money schemes, or things for children"
   },
   {
    "id": "rush",
    "reason": "The deadline is tighter than three days",
    "patterns": [
     "today",
     "tonight",
     "tomorrow",
     "asap",
     "urgent",
     "within 24",
     "in an hour",
     "right now"
    ],
    "public": "A deadline tighter than three days"
   },
   {
    "id": "too_big",
    "reason": "It is bigger than one bounded item",
    "patterns": [
     "whole website",
     "entire website",
     "rebuild",
     "redesign",
     "an app",
     "online store",
     "e-commerce",
     "ecommerce",
     "several videos",
     "multiple videos",
     "ten videos"
    ],
    "public": "Anything bigger than one bounded item"
   }
  ],
  "unclear_under_words": 5
 }
};
