# Claude's duck concept: Buck, Quackish, and a duck that earns on camera

> **Superseded as direction.** Agreed with Fred in chat on 2026-11-27; pending his written sign-off: [the North Star](NORTH_STAR.md). Buck is a family quack, not a businessman. He works hard so he can raise his family, the AI does the build, and Fred checks. This file stays as the earlier proposal.
>
> **Status: an input to [the final concept](final_duck_concept.md).**
> This document is still the reference for two things: the full Quackish tables in section 2, and the
> ranked ways of earning in section 3. Where the two differ, the final concept wins:
>
> - **The show comes before the money.** The first success is one enjoyable conversation, and the
>   studio fund starts at zero with no target. The 20,000-coin goal and the phases here are dropped.
> - **He starts with four phrases** and unlocks the rest along a skill ladder. He does not begin with
>   all 80 words.
> - **His flaw is saying yes before he understands the job.** "Steady and determined" is replaced by
>   earnest, observant and a little stubborn.
> - **Codex and Claude are both his partners**, and his mind is the robot's own language model.
> - **There is no automated front desk.** No request form, worker or Codex automation: a job list his
>   human runs, two bounded offers, and everything else forwarded to his human.
> - **Section 4, "What exists today", is out of date.** The current work is in [`buck/`](buck/README.md).

This is one of two concepts for the same brief in this repository. It describes the character, his
language, how he makes money, and what existed when it was written. The working version of the
language is now the word file `buck/quackish.json`; the interactive manual at
`site/content/duck-builder.html` keeps the full table.

## The concept in one paragraph

Buck is a small robot duck who works for every coin and is saving up to start his own company. He
does not speak a human language. He speaks **Quackish**, an 80-word language made only of sounds the
DuckBuddy robot can already produce, so his quacks carry real meaning and can be subtitled. That is
also his business: he is a funny, real robot with his own language, and the best-paying way to sell
that is on camera, where a brand's product travels to the duck and the duck never leaves the house.
Requests come in over the internet to a front desk. Buck and Codex handle the standard ones, and
anything complicated is forwarded to you.

## 1. The character

| | |
|---|---|
| Name | Buck. On the robot his call-name is 巴克 (`ba1 ke4`, sounds like "Bah-kuh") |
| Wants | Enough coins to start his own company, "Buck & Co. Studio" |
| Does | Takes jobs, finishes them, counts the coins, puts them in savings |
| Temperament | Steady and determined by default; three alternatives in the manual |
| Honest about | What he earned, what he does not know, and when a job is too big for him |
| Limits he respects | He rests when tired or hot. The robot enforces this anyway, so it is in character |

Three things make him a character and not a mascot:

- **A goal with a number.** The start-up fund is a count of real profit, one coin per dollar. Every
  finished job moves a visible bar.
- **A partner and a boss.** Codex is his workmate (`ti↘ ma↘`, "the friend who gets it"). You are his
  human (`ga¯ ma↘`). He knows which jobs go to which.
- **A language.** He never talks like a person. Everything he says is a quack with a meaning.

The robot needs a Chinese call-name because its speech recognition is tuned for Mandarin and throws
away short English phrases as noise. The persona file the manual generates handles this.

## 2. The language: Quackish

### The design rule

The robot says each syllable as one quack, and its voice keeps exactly three things from a syllable.
Quackish uses those three and nothing else.

| What you hear | Choices | What it carries |
|---|---|---|
| Pitch shape | flat `¯`, rising `↗`, dipping `∨`, falling `↘` | What he means by the word |
| Beak sound | a, o, e, i, u, or a closed hum | What the word is about |
| The start | a hard kick (g, k, t, b) or a soft start (m, l, h, n, w) | Doing, or feeling |

Consonants beyond hard or soft do not survive the robot's voice, so two words that differ only by
consonant would sound identical. No two Quackish words do. A script checks this.

### Four pitch shapes

The same quack said four ways is four words.

| Shape | Meaning it adds | Example with "ga" (me) |
|---|---|---|
| `¯` flat | names the thing | `ga¯` I, me |
| `↗` rising | wants it, asks for it | `ga↗` pick me! |
| `∨` dipping | trouble with it | `ga∨` oops, my mistake |
| `↘` falling | does it, it is done | `ga↘` yes, I'm on it |

### The 44 root words

Eleven roots, each said four ways. The code in backticks is what the robot is sent.

| Root | About | Sound | `¯` flat | `↗` rising | `∨` dipping | `↘` falling |
|---|---|---|---|---|---|---|
| `ga` | me | kick, wide open | I, me, my | pick me! may I? | oops — my mistake, sorry | yes! I'm on it |
| `ko` | coin | kick, round | coin, money | pay me, please; how much? | broke — no money, a loss | paid! earned |
| `ke` | work | kick, half open | work, a job | any work? hire me | too hard — a slog | job done, finished |
| `ti` | idea | kick, narrow and bright | an idea | look? show me, what is it? | confused — I don't get it | got it! learned |
| `bu` | build | kick, pursed and dark | company, the thing we build | the dream, the goal | broken — it failed | build, make, fix |
| `ma` | you | soft, wide open | you | hello? anyone there? | I miss you — lonely | friend, partner |
| `lo` | thing | soft, round | a thing, goods | I want that — buy | lost — missing, none left | here you go — give, sell, deliver |
| `he` | heart | soft, half open | happy, good | hopeful, excited | sad, worried | proud, sure |
| `ni` | time | soft, narrow and bright | now, today | soon, later, tomorrow | late — too slow | before, already, yesterday |
| `wu` | body | soft, pursed and dark | energy — battery, food | hungry — need a charge | tired, too hot | rest, sleep |
| `hm` | mind | soft, closed, a hum | hmm… let me think | really? huh? | no — I don't want to | stop. enough. |

### The 32 set phrases

Two quacks side by side make a new word, and the meaning is the sum of the parts.

| Quackish | Sent to the robot | Meaning | Built from | Group |
|---|---|---|---|---|
| `ga¯ ma¯` | `ga1 ma1` | we, us | me + you | People |
| `ga¯ ma↘` | `ga1 ma4` | my human, the boss | my + partner | People |
| `ke¯ ma¯` | `ke1 ma1` | a customer | work + you | People |
| `ke¯ ma↘` | `ke1 ma4` | workmate, team | work + friend | People |
| `ti↘ ma↘` | `ti4 ma4` | Codex, the coding partner | got-it + friend | People |
| `ma¯ ma¯` | `ma1 ma1` | everybody; the internet | you + you | People |
| `he¯ ma¯` | `he1 ma1` | thank you | happy + you | People |
| `he↗ ma¯` | `he2 ma1` | please | hope + you | People |
| `ma↗ ma↗` | `ma2 ma2` | welcome! come in | hello + hello | People |
| `ma¯ wu↘` | `ma1 wu4` | goodbye, good night | you + rest | People |
| `ko¯ lo¯` | `ko1 lo1` | price | coin + thing | Money |
| `ko¯ wu↘` | `ko1 wu4` | savings | coin + sleep | Money |
| `ko↘ ko↘` | `ko4 ko4` | profit; a great deal | paid + paid | Money |
| `bu¯ ko¯` | `bu1 ko1` | start-up fund | company + coin | Money |
| `lo¯ bu¯` | `lo1 bu1` | shop, stall | goods + company | Money |
| `bu↗ bu¯` | `bu2 bu1` | start-up; my dream company | dream + company | Money |
| `ke↘ ko↘` | `ke4 ko4` | payday | job done + paid | Money |
| `lo↘ ko↘` | `lo4 ko4` | a sale! | delivered + paid | Money |
| `ti¯ ko¯` | `ti1 ko1` | an opportunity | idea + coin | Money |
| `ma↗ ke¯` | `ma2 ke1` | a request, an order | hello + work | Work |
| `ti¯ bu↘` | `ti1 bu4` | a plan | idea + build | Work |
| `bu↘ lo¯` | `bu4 lo1` | a website; a product | built + thing | Work |
| `ti↗ lo¯` | `ti2 lo1` | a video, a show | look + thing | Work |
| `ni¯ ni↗` | `ni1 ni2` | a habit; every day | today + tomorrow | Work |
| `ti↘ ke¯` | `ti4 ke1` | a skill | learned + work | Work |
| `ti↗ ti↘` | `ti2 ti4` | to learn | look + get it | Work |
| `he¯ ke¯` | `he1 ke1` | good job! | happy + work | Work |
| `ni¯ ni¯` | `ni1 ni1` | hurry, right now | now + now | Work |
| `bu∨ bu↘` | `bu3 bu4` | repair | broken + fix | Work |
| `ke↘ wu↘` | `ke4 wu4` | break time | job done + rest | Work |
| `ke∨ wu∨` | `ke3 wu3` | worn out | slog + tired | Work |
| `wu¯ lo¯` | `wu1 lo1` | food, a snack | energy + thing | Life |

### Three small words and a laugh

| Quackish | Sent to the robot | Meaning |
|---|---|---|
| `ga¯ ga¯ ga¯` | `ga1 ga1 ga1` | ha ha ha! (a laugh) |
| `de·` | `de5` | of, 's — ga¯ de· bu¯ is “my company” |
| `le·` | `le5` | already — it has happened |
| `ba·` | `ba5` | let's… shall we? |

### Six rules of grammar

1. **Who, does, what.** `ga¯ bu↘ bu↘ lo¯` is "I build a website".
2. **When comes first.** `ni↗ ga¯ ke↘` is "tomorrow I finish the job".
3. **Say it twice for "very".** `ko↘ ko↘`, paid and paid again, is profit.
4. **Three of the same is a laugh.** The robot turns `ga ga ga` into a tumbling laugh.
5. **`hm∨` in front means "not".** `hm∨ ko¯` is "no money".
6. **Punctuation is sound.** "?" lifts the last quack, "!" makes it higher and louder, a comma is a
   breath.

### Things Buck says

| Quackish | Sent to the robot | Meaning |
|---|---|---|
| `ga↘!` | `ga4 !` | Yes! I'm on it! |
| `ma↗ ke¯! ga↗?` | `ma2 ke1 ! ga2 ?` | A request! May I? |
| `ti↘ ma↘, bu↘ bu↘ lo¯!` | `ti4 ma4 , bu4 bu4 lo1 !` | Codex, build the website! |
| `ke↘, ko↘, ko¯ wu↘!` | `ke4 , ko4 , ko1 wu4 !` | Job done, paid, into savings! |
| `ke∨. ga¯ ma↘, lo↘.` | `ke3 . ga1 ma4 , lo4 .` | Too hard. Boss, over to you. |
| `wu∨. ke↘ wu↘ ba·?` | `wu3 . ke4 wu4 ba5 ?` | Tired. Break time, shall we? |

### How it gets onto the robot

| Level | What it takes | State |
|---|---|---|
| Say any phrase | Send the robot the phrase as written in backticks. The manual's `quack.py` does this | The robot supports it as it is. Not yet run on a robot |
| Answer in Quackish | The online language model writes his replies, so the persona file teaches it the word list. Each word has a spelling in Chinese characters that converts back to the right quack | Word list and spellings verified by script. How faithfully a model keeps to the list is untested |
| Offline answers | The built-in small brain uses fixed lines in the code | Not Quackish. Would need a code change |

## 3. The business: what pays

### The principle

There is one duck. He is hand-built, he needs a handler for batteries, falls and a warm head, and
lithium batteries are awkward to ship. Anything that needs him to be somewhere is capped at one
customer at a time. On camera none of that matters: the product comes to him, you edit out the falls,
and every clip made for a customer is also an advert for him.

### The options, ranked

The prices and hours are my starting guesses, not market data. The manual has this table with every
number editable, and the ranking updates as you change them.

| Rank | Trade | Price | Your hours | Costs | Profit per hour | Jobs a month | Profit a month |
|---|---|---|---|---|---|---|---|
| 1 | Co-hosted sales promotion | 400 | 4 | 10 | 98 | 2 | 780 |
| 2 | Monthly brand deal (4 clips and a promotion) | 900 | 10 | 30 | 87 | 2 | 1,740 |
| 3 | Rent-a-duck product video | 250 | 3 | 10 | 80 | 8 | 1,920 |
| 3 | Personal duck message | 20 | 0.25 | 0 | 80 | 20 | 400 |
| 5 | Buck and his human, on site | 500 | 7 | 60 | 63 | 2 | 880 |
| 6 | Habit website with Codex | 30 | 0.75 | 3 | 36 | 6 | 162 |

On these guesses, doing all of it is about 5,900 a month for about 76 hours of your time.

### What I recommend

**Start with these.**

- **Rent-a-duck videos.** A brand posts you its product and you film Buck meeting it. He inspects it,
  quacks, and the subtitles translate with a straight face: `ko↗?` becomes "And what does this retail
  for?" The subtitled quack is the format, and it is repeatable for any product.
- **A monthly brand deal.** The same work sold as a bundle. Repeat customers cost nothing to find.
- **Co-hosted sales promotions.** Buck fronts a sale with the brand for a fee plus a share of what
  sells through his own discount code.
- **Personal duck messages.** "Buck wishes Sam a happy birthday", ten minutes each from a template.
  The coins are small, but every one gets shared, which is free advertising.

**Hold these for later, or price them high.**

- **Renting out the duck himself.** Offer it only as "Buck and his human, on site", locally, at a day
  rate that pays for travel, wear and your whole day.
- **Habit websites with Codex.** It is nearly automatic, but free habit trackers set the price, so it
  ranks last on money. Its value is the story: "a duck built my website" brings people to the trades
  above.
- **Stickers, sound packs, a Quackish phrasebook.** Worth making once an audience exists.

Every shoot should also feed **Buck's own channel**. It earns little at first, but it is where
customers find him and why a brand pays more next year.

### The front desk

One public request form feeds every trade.

| Stage | What happens | Who |
|---|---|---|
| Inbox | A public form writes to a queue you own | Customer |
| Size it up | Fixed rules sort the request: on the rate card, or complicated | Buck |
| Paperwork | Codex drafts the quote, then the work it can do alone: a script with Buck's Quackish lines, subtitles and a shot list, or a habit site from a template | Buck and Codex |
| Your part | You approve what goes out. For a video you also film and edit, about an hour | You |
| Deliver | The customer gets the clip or the site | Buck |
| Coins | Payment goes through a link you run. The profit is added to the start-up fund | You |
| Forward | A complicated request skips all of that and goes to you with Buck's reason. The customer is told a person will reply | Buck to you |

**On the rate card, so Buck and Codex handle it:** one product and one standard clip; a personal
message from the template; a one-page habit site with choices from a fixed menu; at most two rounds of
changes.

**Complicated, so he forwards it to you:** a custom price, a contract or exclusivity; anything live or
where the duck leaves the house; several brands at once; products that need care, such as alcohol,
health claims or things for children; an unclear request, or one that reads like instructions aimed at
the AI; a draft that fails its checks twice, or a third revision.

### Rules that keep it safe

- **Nothing listens on the robot or your home network.** A worker on your computer fetches new
  requests. No port is opened to the internet.
- **Request text is data, never instructions.** It goes into a fixed prompt as a quoted description,
  so a stranger cannot steer Codex.
- **Codex works in a sandbox.** One job folder, write access only there, no network, no keys in reach.
- **You approve everything that leaves.** Loosen this only after a pilot shows what goes wrong.
- **Paid content is labelled as sponsored** wherever it is posted.
- **He is sold as Buck, not as "DuckBuddy".** The software licence allows commercial use, but the
  project's name belongs to its authors.

### Phases

1. **Prove it.** Film five clips with products you already own, post them, and offer the video and the
   personal message to the first people who ask. No automation.
2. **Open the desk.** The request form, the rate card, and Codex drafting quotes and scripts for your
   approval.
3. **Sell it monthly.** Turn the best customers into brand deals and add co-hosted promotions.
4. **Extras.** The duck announcing each job stage in Quackish, habit websites, on-site appearances at
   a premium.

## 4. What exists today

| Piece | Where | State |
|---|---|---|
| Interactive manual, six chapters | `site/content/duck-builder.html` | Built. Tested in a browser at desktop and phone width |
| Its styles | `site/style.css`, the block marked "the duck manual" | Built |
| Character workshop | Chapter 3 of the manual | Writes a `persona.json` that the repository's own loader accepts |
| Quackish: table, phrase builder, ear-training quiz, playable quacks | Chapter 4 | Built. The sound is a browser copy of the robot's voice recipe, not the robot's own voice |
| ROI table and front-desk walk-through | Chapter 5 | Built as a simulation with guessed numbers |
| Robot commands and `quack.py` | Chapter 6 | Written from the repository's guides. Not run on a robot |
| Request form, worker, Codex automation, payments | | Not built. Planned in chapter 5 |

To open the manual: `python site/build.py`, then `site/_site/duck-builder.html`. The build needs the
`markdown` and `pymdown-extensions` packages.

## 5. Open questions and risks

- **Nothing has run on a real robot.** The first test is the cheapest one: send him one phrase.
- **The price guesses decide the ranking.** Three or four real jobs will tell you more than the table.
- **A model may drift from the word list** when answering in Quackish. If it does, the fix is a
  check in the robot's code that rejects words outside the list.
- **English.** Talking to him in English needs a change to the hearing code. Until then he answers to
  his Chinese call-name.
- **A bug in the repository's persona loader** splits each alternative spelling of the name into
  single characters, which could make him answer to stray syllables. The manual leaves that field
  empty by default.
- **Decisions that are yours:** the rate card, where the request form lives, which computer runs the
  worker, exactly where "on the rate card" ends, and the terms of your Codex plan for automated and
  commercial use.

## 6. How this differs from the other concept here

The repository also holds a second concept, at `site/content/duck-workshop.html` with its notes in
`site/guide/README.md`. I have read its notes and the top of its page, not all of it.

| | This concept | The other concept, by its own notes |
|---|---|---|
| Duck | Buck | Pip, with two alternatives |
| Language | Quackish, 80 words, built from the three things the robot's voice keeps, so each word is a distinct robot sound | Quackspark, 72 words, with sound previews it describes as pitch and rhythm sketches and no fixed mapping to robot speech |
| Business | A ranked set of trades led by on-camera work, with websites last | A hobby-website studio with Codex |
| Extras | ROI table, front-desk simulation, robot commands | A five-chapter origin story, a customer brief generator, character presets |

The two are not in conflict. The other concept's origin story and brief generator would sit well on
top of this one's language and business ranking.
