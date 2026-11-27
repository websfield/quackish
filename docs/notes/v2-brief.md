# Build slice: Quackish v2 vocabulary (one PR to websfield/quackish)

Signed off by Fred ("Lock it") via the project lead. Work in a fresh branch off `main`, test-first, minimal code, ONE pull request to websfield/quackish. Do NOT merge. Do NOT push anything to upstream Animan-AI/DuckBuddy. Do not touch hardware/robot-body config beyond the approved synth change. Follow NORTH_STAR.md, CLAUDE.md, the .claude/ pack, and the honesty rules in final_duck_concept.md section 9. Stay inside buck/ except the approved robotd/sounds synth change and tools/duck-mcp/server.py.

Paths below are as the lead wrote them; if a path differs in the repo (e.g. the sounds crate may be `sounds/` not `crates/sounds/`, the word file may live under `buck/systems/`), use the real one and note it in the PR.

## Tasks
1. Write failing tests first (buck/systems/tests/cases.json and the test runners for quackish.py, quack.js, server.py; Rust unit tests for the synth). Then implement until they pass.
2. `buck/quackish.json` (or wherever the word file is) becomes version `quackish-v2` with EXACTLY the 80 words in the spec below (merged list, unique signatures). Add a `"note"` field for number words: do re mi fa so la = 1..6 pinned at C4..A4 (C4 261.63, D4 293.66, E4 329.63, F4 349.23, G4 392.00, A4 440.00 Hz), ti (B4, 493.88 Hz) = "lots", ti ti = "lots lots". Each note word uses its reserved neutral spelling exactly as the spec lists.
3. Pinned-pitch synthesis for note words in the sounds crate `speak.rs`: fixed Hz, level (amplitude) envelope only, no tone glide, no mood pitch shift, no vibrato. Keep the 3-syllable cap. Mirror it in `buck/web/assets/quack.js` Voice. Pass notes through `tools/duck-mcp/server.py` `say` and `robot.speak`.
4. Parity across `buck/systems/quackish.py`, `buck/web/assets/quack.js`, `tools/duck-mcp/server.py`. cases.json must cover: the new words, note Hz per note word, the laugh rule, and signature uniqueness across all 80.
5. Update docs and captions that list words. AEO, GEO, SEO, template, report and audit appear only as on-screen English captions, not as Quackish words.
6. Render two short wav files of the scale do re mi fa so la ti using the new synth path: one at C4 octave (as specified) and one at C5 octave (each frequency doubled), e.g. `scale_C4.wav`, `scale_C5.wav`. Save them under /opt/cursor/artifacts/ and reference them in your final report. Do not commit them unless the repo already keeps such samples.
7. Run all relevant tests (cargo test for the sounds crate, python and JS tests, cases.json parity). Report exact commands and results.

## Final report (short)
PR URL, what changed (bullets), tests run + results, wav artifact paths, open risks (e.g. C4 thin under a 300 Hz speaker rolloff, any path differences, anything you could not do).

## Spec (verbatim from the lead's notes)
# Quackish vocabulary proposal (draft)

**Date:** 26 November 2026 (Australia/Sydney, UTC+11)  
**Status:** Local notes only. Not committed. Not a change to `buck/quackish.json`.  
**Against:** `NORTH_STAR.draft.md` (Buck is a family quack, not a businessman: he works hard so he can raise his family, the AI does the build, and Fred checks. Templated landing pages / AEO / GEO / SEO / site audits, TikTok+Instagram @gitquack, wife and 11-duck family, story coins 6×6×6, idle-day cartoon, counts 1–6 then "lots lots", no real clients yet, Fred's hands only, public work at github.com/coding-quack).

## How the current language works

A word is one to three pinyin-like syllables (`ga1`, `he1_ma1`). Each syllable has a **tone** (1 flat ¯ "names it", 2 rising ↗ "asks", 3 dipping ∨ "trouble", 4 falling ↘ "does it"; 5/0 is a short neutral), a **vowel colour** (a o e i u, or m a hum), and a **hard or soft start** (hard = b p d t g k, a sharper quack). Only those three things are heard. Two spellings with the same *signature* (tone + vowel + hard/soft) would be the **same quack**. The 11 roots × 4 tones already use every tone-1–4 signature; new one-syllable words must use unused *neutral* signatures, or they will collide.

Captions are a **lookup on text**, never on sound (`python buck/buck.py caption`). A published meaning never changes: add a word or raise the version (`quackish-v1` → `v2`). The same rules live in three places that must stay in step: `buck/systems/quackish.py`, `buck/web/assets/quack.js`, `tools/duck-mcp/server.py`, locked by `buck/systems/tests/cases.json`.

**Published publicly?** Not that we can see. The repo is private; the public site has never been uploaded; the transcript is labelled examples; `github.com/coding-quack` is not a word-file host we could verify. So these edits can still be a pre-publication `quackish-v2`. After the first public clip or site upload, kept IDs are frozen.

## Proposed 80 words

Actions: **keep** the ID and meaning; **change** the English only (same sound); **replace** retire the old ID and spend the slot on a new word. Totals are at the end.

Fred (26 Nov 2026): Buck says **yes** and **no**; he does not need negotiation skills. **Keep** `ga4` (yes) and `hm3` (no). **Cut** bargaining words (pricing, deals, offers, hire-me pitches, "how much?").

Fred also asked whether numbers can be solfège notes: **do re mi fa so la** as 1–6, and maybe **ti** = lots.

The **replace** slots buy that scale (seven one-syllable number words), plus the **family group** below. Business leftover words go first: customer/client, hire-me and pick-me pitches, price, deals, shop, and the product-menu labels AEO, GEO, SEO, template, report and audit — those last six become on-screen English captions, because family words win. Neutral signatures stay reserved for the seven notes (pinyin `do`/`re`/`mi`… would collide with existing roots; see Counting scheme). Pay-what-you-want can still appear as numerals and a PayPal ledger; Buck just has no words to haggle with. The old starting four (`hello`, `yes`, `pay_me`, `rest`) become `hello`, `yes`, `no`, `rest`.

Fred (26 Nov 2026, later): with only 80 words, similar words should not use up the quota. Near-synonyms are **merged** into one broad word (context and captions carry the nuance). Freed slots go to distinct concepts Buck actually needs for family life, the idle-day cartoon, and talking to the coding agent. `me`, `you`, look/watch, and together were already in the list (together is `ga1_ma1`; look/watch is `ti2`). See the Merged list after the totals.

### Family group

Reuse where a current word already fits; new items are compounds with unique signatures (they do not spend a number-note syllable).

| English | Spelling | How |
|---|---|---|
| home | `bu1` | **change** from "company, the thing we build" |
| family | `bu2_bu1` | **change** from "start-up; my dream company" (dream + home) |
| day | `ni1_ni1` | **change** from "hurry, right now" |
| night | `ni2_wu4` | **new** compound (later + sleep) |
| sleep | `wu4` | **reuse** "rest, sleep" |
| kiss | `he1_ma4` | **new** compound (happy + partner) |
| hug | `ma4_ma4` | **new** compound (partner + partner) |
| love | `he1_he1` | **new** compound (happy + happy; two, not three, so not a laugh) |
| I miss you | `ma3` | **reuse** "I miss you — lonely" |
| sad / I am sad | `he3` / `ga1 he3` | **reuse** "sad, worried"; the phrase `ga1 he3` is "I am sad" |
| baby | `he2_lo1` | **new** compound (want + little thing), distinct from duckling `ma4_lo1` |
| wife | `bu2_ma4` | already in the table (dream + partner) |
| duckling | `ma4_lo1` | already in the table (friend + little thing) |
| help | `bu4_ma4` | **new** compound (build/fix + partner), kept as requested |



### People and self (roots)

| Current | Meaning now | Action | Proposed | Reason |
|---|---|---|---|---|
| `ga1` | I, me, my | keep | same | Still the first-person root. |
| `ga2` | pick me! may I? | replace | `bu4_ma4` — **help** | Offer/pitch language. Slot becomes help (build/fix with a partner).
| `ga3` | oops — my mistake, sorry | keep | same | Honesty and comedy when a showcase fails. |
| `ga4` | yes! I'm on it | keep | same | Starting phrase; job-accepted beat. |
| `ma1` | you | keep | same | Second-person root; used in thank you. |
| `ma2` | hello? anyone there? | change | `ma2` — **hello, welcome** | Absorbs welcome. Starting phrase; first-video hook candidate. |
| `ma3` | I miss you — lonely | keep | same | Required family word for I miss you. Kept distinct from sad (`he3`): this one is said to someone. |
| `ma4` | friend, partner | keep | same | Partners and, with a new wife word, not overloaded. |

### People (compounds)

| Current | Meaning now | Action | Proposed | Reason |
|---|---|---|---|---|
| `ga1_ma1` | we, us | change | `ga1_ma1` — **we, us, together** | I + you. Together uses this word, not a second slot. |
| `ga1_ma4` | my human, the boss | keep | same | Fred; only his hands on camera. |
| `ke1_ma1` | a customer | replace | `ni2_wu4` — **night** | Cut client/customer. Slot becomes night (later + sleep).
| `ke1_ma4` | workmate, team | replace | `he1_wu1` — **play** | Overlaps the AI partner word. Slot becomes play (happy + energy), for family life and idle days. |
| `ti4_ma4` | Codex, the coding partner | change | `ti4_ma4` — **the AI coding partner, the team** | Absorbs workmate/team. One generic partner word until Fred picks credit wording (Claude Code or Grok). |
| `ma1_ma1` | everybody; the internet | keep | same | Followers arriving from TikTok/Instagram (@gitquack). |
| `he1_ma1` | thank you | keep | same | Everyday phrase. |
| `he2_ma1` | please | keep | same | Everyday phrase. Also reads as want + you, once `he2` means want. |
| `ma2_ma2` | welcome! come in | change | `ma2_ma2` — **come** | Welcome merges into `ma2`. This spelling becomes come (from 'come in'). |
| `ma1_wu4` | goodbye, good night | change | `ma1_wu4` — **goodbye** | Night is already `ni2_wu4`. End of a clip. |
| `lo2` | I want that — buy | replace | `bu2_ma4` — **wife** | Season-one dream. A compound of existing roots ('the dream' + 'partner'), so it does not spend a rare neutral syllable. Sounds like those two words in a row, which is the point.

### Money, coins and counts

| Current | Meaning now | Action | Proposed | Reason |
|---|---|---|---|---|
| `ko1` | coin, money | keep | same | Story-coin prop and talk about pay. Meters still show true amounts. |
| `ko2` | pay me, please; how much? | replace | `he1_he1` — **love** | Bargaining ('how much?'). Slot becomes love. Two `he`, not three, so it is not a laugh. `pay_me` leaves the starting four. AEO becomes on-screen English.
| `ko3` | broke — no money, a loss | change | `ko3` — **small** | Broke merges into the phrase `lo3 ko1` (none + coin), and `lo3` can read as broke. Sound reused for small (a little). |
| `ko4` | paid! earned | change | `ko4` — **big** | Paid merges into the phrase `ke4 ko1` (done + coin). Sound reused for big (a lot). |
| `ko1_lo1` | price | replace | `he1_ma4` — **kiss** | Pricing talk. Slot becomes kiss (happy + partner). Amounts stay in numerals and the ledger. GEO becomes on-screen English.
| `ko1_wu4` | savings | replace | `wu1_lo1` — **water** | Family savings merges into `bu1_ko1` family fund. Slot becomes water (energy + thing). |
| `ko4_ko4` | profit; a great deal | replace | `ma4_ma4` — **hug** | Deal language. Slot becomes hug (partner + partner). SEO becomes on-screen English.
| `bu1_ko1` | start-up fund | change | `bu1_ko1` — **family fund** | Absorbs family savings. The fund is for a wife and eleven ducks, not a start-up. |
| `lo1_bu1` | shop, stall | replace | `do` — **one** (solfège do, note C4) | Counting word 1. Spoken as a reserved neutral syllable with a pinned note C4, not as pinyin `do` (that would sound like `ko1`, 'coin').
| `bu2_bu1` | start-up; my dream company | change | `bu2_bu1` — **family** | Dream + home. The family word, not a start-up brand. |
| `ke4_ko4` | payday | replace | `ga4_ni1` — **go, start** | Leftover money word. Slot becomes the command go / start (yes + now). Distinct from `ga4` yes.
| `lo4_ko4` | a sale! | replace | `re` — **two** (solfège re, note D4) | Counting word 2. A rising scale: do, re. 'A sale' can be `lo4` + `ko1`. |
| `ti1_ko1` | an opportunity | replace | `mi` — **three** (solfège mi, note E4) | Counting word 3.
| `ni1_ni2` | a habit; every day | replace | `fa` — **four** (solfège fa, note F4) | Counting word 4. One syllable; no need to raise the 3-syllable cap.
| `ke3_wu3` | worn out | replace | `so` — **five** (solfège so, note G4) | Counting word 5. 'Worn out' is already covered by `wu3`. |
| `wu1_lo1` | food, a snack | replace | `la` — **six / a pile** (solfège la, note A4) | Counting word 6, and the story-coin pile (6 coins). 'Snack' and hungry are `wu1`; the verb eat is `wu2`. The spelling `wu1_lo1` is reused later for water. |
| `bu3_bu4` | repair | replace | `ti` — **lots / a box** (solfège ti, note B4) | Above six is 'lots', one step past la on the scale (the leading tone: more to come). The phrase `ti ti` is 'lots lots'. 'Repair' is covered by `bu4` + `bu3`.

### Work and the product menu

| Current | Meaning now | Action | Proposed | Reason |
|---|---|---|---|---|
| `ke1` | work, a job | keep | same | Job-episode root. |
| `ke2` | any work? hire me | replace | `he2_lo1` — **baby** | A hire-me pitch. Slot becomes baby (want + little thing), distinct from duckling. Template becomes on-screen English. Buck says yes or no.
| `ke3` | too hard — a slog | change | `ke3` — **again** | Too hard merges into `wu3` (tired, too hard). Sound reused for again (coding agent: bad, fix, again). Turning down a big job is `hm3` or `wu3 ke1`. |
| `ke4` | job done, finished | keep | same | Also reads as ok / approve, once Fred has checked. One word for done, ok, and approve.
| `ma2_ke1` | a request, an order | replace | `ni2_ni1` — **so, then, next** | Leftover business word. Slot becomes so / then / next, for talking to the coding agent. Not the number word `so` (five).
| `ti1_bu4` | a plan | replace | `wu4_ni1` — **sit** | A plan merges into `ti1` (idea, a plan). Slot becomes sit (rest + now), for the idle-day cartoon. |
| `bu4_lo1` | a website; a product | change | `bu4_lo1` — **a landing page, a site** | The main coded offer; still a website word. |
| `ti2_lo1` | a video, a show | keep | same | TikTok/Instagram clips. |
| `ti4_ke1` | a skill | replace | `ti2_ma4` — **find** | A skill merges into `ti4`. Slot becomes find (look + partner), for the season-one wife search. |
| `ti2_ti4` | to learn | replace | `bu2_lo1` — **ball** | To learn merges into `ti4`. Slot becomes ball (dream + thing), the soccer-team prop. |
| `he1_ke1` | good job! | replace | `wu1_lo4` — **swim** | Good job is the phrase `he1 ke1` or `he1 ke4`. Slot becomes swim (energy + motion). Site audit stays on-screen English. |
| `ni1_ni1` | hurry, right now | change | `ni1_ni1` — **day** | A day (from the 'now / today' root, said twice). Hurry can be `ni1` alone.
| `ke4_wu4` | break time | replace | `ma4_lo1` — **duckling** | Idle-day cartoon and the family goal ('friend' + 'little thing'). A compound, so it leaves neutrals free for the scale. 'Break time' is already `wu4`.

### Build, dream, things

| Current | Meaning now | Action | Proposed | Reason |
|---|---|---|---|---|
| `bu1` | company, the thing we build | change | `bu1` — **home** | Cut 'company'. Home is the place he is building for his family. |
| `bu2` | the dream, the goal | keep | same | Wife and family; season one. |
| `bu3` | broken — it failed | keep | same | Also reads as bad, when Buck tells the coding agent something is wrong.
| `bu4` | build, make, fix | keep | same | Also the command word for fix (and build). The AI does the build; Fred checks. |
| `lo1` | a thing, goods | keep | same | Thing root. |
| `lo3` | lost — missing, none left | change | `lo3` — **lost, none left, broke** | Absorbs broke. Idle day, no jobs, no coins. |
| `lo4` | here you go — give, sell, deliver | change | `lo4` — **give, deliver** | Same sound; drop 'sell', and drop 'here you go' so it does not clash with here (`ni1_lo1`). |

### Feelings, life, body, time, mind (roots)

| Current | Meaning now | Action | Proposed | Reason |
|---|---|---|---|---|
| `he1` | happy, good | change | `he1` — **happy, good, hopeful, proud** | Absorbs hopeful/excited and proud/sure. Still the command word for good. |
| `he2` | hopeful, excited | change | `he2` — **want** | Hopeful/excited merges into `he1`. This sound becomes want (please is already `he2_ma1`, want + you). |
| `he3` | sad, worried | keep | same | The word for sad (and worried). The phrase `ga1 he3` is "I am sad". Idle-day cartoon too. Lonely stays `ma3` (I miss you), said to someone. |
| `he4` | proud, sure | change | `he4` — **pretty** | Proud/sure merges into `he1`. This sound becomes pretty, for the wife search. |
| `ni1` | now, today | keep | same | Time root. |
| `ni2` | soon, later, tomorrow | change | `ni2` — **later, soon, tomorrow, late** | Absorbs late / too slow. Time root. |
| `ni3` | late — too slow | change | `ni3` — **wait** | Late merges into `ni2`. This sound becomes wait. |
| `ni4` | before, already, yesterday | keep | same | Time root. Absorbs the particle `le5` already. |
| `wu1` | energy — battery, food | change | `wu1` — **energy, food, hungry** | Absorbs hungry. Body root; snack does not need its own word. |
| `wu2` | hungry — need a charge | change | `wu2` — **eat** | Hungry merges into `wu1`. This sound becomes the verb eat. |
| `wu3` | tired, too hot | change | `wu3` — **tired, too hard** | Absorbs too hard / a slog. Too hot stays a caption nuance of tired. |
| `wu4` | rest, sleep | keep | same | The word for sleep (and rest). Starting phrase. |
| `hm1` | hmm… let me think | keep | same | Everyday phrase. |
| `hm2` | really? huh? | keep | same | Mind root. |
| `hm3` | no — I don't want to | keep | same | Everyday phrase. |
| `hm4` | stop. enough. | keep | same | Mind root. |
| `ti1` | an idea | change | `ti1` — **an idea, a plan** | Absorbs a plan. Idea root. |
| `ti2` | look? show me, what is it? | change | `ti2` — **look, watch, show me** | Covers look / watch (idle-day cartoon, showcases). No extra slot. |
| `ti3` | confused — I don't get it | keep | same | Everyday phrase. |
| `ti4` | got it! learned | change | `ti4` — **got it, learned, a skill** | Absorbs a skill and to learn. |

### Life and particles

| Current | Meaning now | Action | Proposed | Reason |
|---|---|---|---|---|
| `ga1_ga1_ga1` | ha ha ha! (a laugh) | keep | same | Three `ga` in a row is the built-in laugh (do not use `ga` for counting). |
| `de5` | of, 's | keep | same | Grammar particle. |
| `le5` | already — it has happened | replace | `ni1_lo1` — **here** | Already merges into `ni4`. Slot becomes here (now + thing): this place, come here. |
| `ba5` | let's… shall we? | replace | `wu1_ni2` — **fly** | Let's is the phrase `ga4_ni1 ga1_ma1` (go, we). Slot becomes fly (energy + later/off), duck comedy. |

**Totals:** 80 words — 29 keep, 26 change, 25 replace.

**Phrase, not an 81st word:** `ti ti` = "lots lots" (anything above six: followers, dollars, eleven ducks, six boxes of coins).

## Merged overlapping words

Fred: with only 80 words, similar words should not use up the quota. Context and captions carry the nuance. Each cluster is now one broad word, or a short phrase of two existing words. `ma3` I miss you is not merged into sad: it is required, and it is said to someone.

| Cluster | Survivor | What happened to the extras |
|---|---|---|
| happy, good, hopeful, excited, proud, sure | `he1` happy, good, hopeful, proud | `he2` and `he4` sounds reused as want and pretty |
| sad, worried | `he3` (already one word) | — |
| I miss you, lonely | `ma3` (kept, required) | not merged into sad |
| tired, too hard, worn out, a slog | `wu3` tired, too hard | `ke3` sound reused as again |
| energy, food, hungry | `wu1` energy, food, hungry | `wu2` sound reused as eat |
| build, make, fix, repair | `bu4` (already) | `bu3_bu4` already retired |
| done, finished, ok, approve | `ke4` (already) | — |
| paid, earned | phrase `ke4 ko1` (done + coin) | `ko4` sound reused as big |
| broke, no money | phrase `lo3 ko1`; `lo3` also reads as broke | `ko3` sound reused as small |
| family savings, family fund | `bu1_ko1` family fund | `ko1_wu4` retired |
| hello, welcome | `ma2` hello, welcome | `ma2_ma2` sound reused as come |
| goodbye, good night | `ma1_wu4` goodbye | good-night reading dropped (`ni2_wu4` is night) |
| later, soon, tomorrow, late, too slow | `ni2` later, soon, late | `ni3` sound reused as wait |
| already, before, yesterday | `ni4` | `le5` retired |
| idea, a plan | `ti1` | `ti1_bu4` retired |
| got it, learned, a skill, to learn | `ti4` | `ti4_ke1` and `ti2_ti4` retired |
| good job | phrase `he1 ke1` or `he1 ke4` | `he1_ke1` retired |
| workmate, team, AI partner | `ti4_ma4` AI partner, the team | `ke1_ma4` retired |
| let's, shall we | phrase `ga4_ni1 ga1_ma1` (go, we) | `ba5` retired |
| we, us, together | `ga1_ma1` (broadened) | no extra word |
| look, watch, show me | `ti2` (broadened) | no extra word |
| I, me and you | `ga1`, `ma1` (already in the list) | no extra word |

### New words from the freed slots

| English | Spelling | How |
|---|---|---|
| want | `he2` | **change** from hopeful, excited |
| eat | `wu2` | **change** from hungry |
| wait | `ni3` | **change** from late |
| come | `ma2_ma2` | **change** from welcome |
| pretty | `he4` | **change** from proud |
| again | `ke3` | **change** from too hard |
| small | `ko3` | **change** from broke |
| big | `ko4` | **change** from paid |
| play | `he1_wu1` | **new** (happy + energy) |
| water | `wu1_lo1` | **new** (energy + thing) |
| sit | `wu4_ni1` | **new** (rest + now) |
| find | `ti2_ma4` | **new** (look + partner) |
| ball | `bu2_lo1` | **new** (dream + thing); the soccer-team prop |
| swim | `wu1_lo4` | **new** (energy + motion) |
| here | `ni1_lo1` | **new** (now + thing) |
| fly | `wu1_ni2` | **new** (energy + later/off) |

## Talking to the coding agent

Buck needs a small command set so he can talk to the coding agent (Claude Code or Grok). The number word `so` (five, note G4) is not the conjunction.

| English | Spelling | Source |
|---|---|---|
| so, then, next | `ni2_ni1` | **new** (later + now). Not the number `so`. |
| go, start | `ga4_ni1` | **new** (yes + now). Distinct from `ga4` yes. |
| good | `he1` | **reuse** "happy, good, hopeful, proud" |
| bad | `bu3` | **reuse** "broken — it failed" |
| fix | `bu4` | **reuse** "build, make, fix" |
| ok / approve | `ke4` | **reuse** "job done, finished" — one word, after Fred has checked |
| again | `ke3` | **change** from "too hard" (too hard now lives in `wu3`) |
| wait | `ni3` | **change** from "late" (late now lives in `ni2`) |

Example lines (captions are lookups of those IDs):

- `ga4_ni1 bu4 bu4_lo1` — Go. Build a site.
- `bu3 , bu4 , ke3` — Bad. Fix. Again.
- `he1 , ke4` — Good. Approved.
- `ni2_ni1 , ni3` — So, wait.

## Counting scheme — solfège (recommended)

Fred's idea: numbers are a scale, **do re mi fa so la** as 1–6, and **ti** as lots (then `ti ti` = lots lots). That is now the recommended scheme, in place of "repeat a short quack N times."

| Count | Word | Solfège | Pinned note | Also means |
|---|---|---|---|---|
| 1 | `do` | do | C4 (261.6 Hz) | |
| 2 | `re` | re | D4 (293.7 Hz) | |
| 3 | `mi` | mi | E4 (329.6 Hz) | |
| 4 | `fa` | fa | F4 (349.2 Hz) | |
| 5 | `so` | so | G4 (392.0 Hz) | |
| 6 | `la` | la | A4 (440.0 Hz) | a pile (6 story coins) |
| lots | `ti` | ti | B4 (493.9 Hz) | a box (6 piles) |

**How viewers learn it:** a rising scale. One clip can be the hook: Buck sings do–re–mi–fa–so–la, then ti ti for "lots lots," with the digits on screen. Six is also a pile of coins; ti is one step past the pile. Captions and meters still show the true number (1,000 followers, $7, 11 ducks).

**Spelling / signatures:** do *not* speak the pinyin syllables `do`, `re`, `mi`, `fa`, `so`, `la`, `ti`. Those collide with words we are keeping (`do1` would sound like `ko1` "coin", `re1` like `he1` "happy", `mi1` like `ni1` "now", `fa1`/`la1` like `ma1` "you", `so1` like `lo1` "thing", `ti1` is already "an idea"). Each number word is a reserved *neutral* syllable (unused signatures: 0a., 0o., 0o!, 0i., 0i!, 0u., 0u!, 0m. — seven of the eight, one spare) plus a `"note"` field. The ID the show uses is the solfège name; the hidden syllable is only for the parser.

### Feasibility verdict

**Not as the synth ships today. Feasible as a small, localized change.**

The oscillator already takes an absolute frequency (`stream.set(hz, …)`). Nothing currently lets you ask for "a quack on D4."

What the code does now (`sounds/src/speak.rs`, `personality.rs`, and the same curves in `quack.js` Voice):

- Each duck has its own **relative** centre: `pitch_center_hz` is derived from the hardware seed, uniformly about 160–380 Hz, then shifted a little by register, and clamped to 110–620 Hz. The same seed is stable; two ducks do not share a centre.
- Mood then shifts that centre in **semitones** (`pitch_st`: happy +2, sad −2, coy +3, …; neutral is 0).
- Each syllable adds a **tone curve** (tone 1 is a flat +2.5 st; tone 0/5 is a flat −1.5 st; 2 rises, 3 dips, 4 falls), plus phrase declination (−1.2 st/s), a short hard-onset blip, and optional question/exclaim lifts.
- Personality also adds vibrato (up to ~0.7 st) and jitter (up to ~0.35 st).
- The on-page preview is even looser: `CENTRE_HZ = 430`, not the robot's seed.
- The duck's speaker is rolled off around **300 Hz** (`set_speaker_rolloff(Some(300.0))`), so C4 (262 Hz) may sound thin on the real bird. C5–A5 (523–880 Hz) is safer for the driver but brighter. **Test on the robot and pick the octave.**

There is no `note` or `hz` parameter on `speak`, `robot.speak`, or the `say` tool. A flat tone-1 or tone-5 syllable is "flat relative to this duck and this mood," not a concert C.

**The change:** add an optional `"note": "C4"` (or a frequency) on number words. When a syllable has a note, the renderer pins `hz` to that equal-tempered value, uses a level envelope only (no tone glide, no declination, no mood-register shift, little or no vibrato/jitter), and still shapes the quack (vowel, hard/soft, beak). Wire it through:

- `sounds/src/speak.rs` (the one real change in the synth) and a CLI flag or annotation so `sounds -- speak` can demo a scale
- `buck/quackish.json` (`note` on those seven words) and a version bump
- `quack.js` Voice (the site preview must hit the *same* C4–B4, not 430 Hz plus a tone)
- `quackish.py` and `tools/duck-mcp/server.py` (`say` today sends a bare pinyin string; it must also pass the notes, or the pinyin can carry an annotation such as `do@C4`)
- `cases.json` parity tests that include the target Hz

That is a small patch, not a new engine. Tick-count (repeat one quack N times) remains a fallback if Fred would rather not touch the Rust.


## Sound design

Viewers can already learn the ordinary language from three simple cues, which we should keep and teach on screen (pitch line over each syllable, as `Quack.glyph()` already draws):

1. **How many quacks** — one syllable, or two glued into a compound.
2. **Pitch shape** — flat, rise, dip, fall (the four tones: names / asks / trouble / done).
3. **Colour and attack** — open `a` vs dark `u` vs hum `m`; a hard start (`ga`, `ko`, `ke`) is a sharper "k" quack, a soft start (`ma`, `lo`) is gentler.

**Numbers are the exception:** they are not tone-words. They are one short quack each, pinned to a note of a rising scale (do–re–mi–fa–so–la, ti for lots). See Counting scheme.

Length is not a separate meaning: neutrals are shorter, a last syllable before a pause is longer, a `?` lifts the end, a `!` is louder. Mood (`sad`, `happy`, …) colours a whole line (idle-day = `sad`). Three `ga` / `ha` / `he` in a row is a laugh — that is why numbers use `qi`, not `ga`.

## How to make the audio

**Recommend: use the existing duck-speak synthesizer. Do not record 80 samples for v1.** For the seven number words, use the same synth once the pinned-note path exists (verdict above); do not record piano samples or a second voice.

The robot already has two voice paths, and neither ships word recordings in the repo:

- **Bank (pre-rendered wavs).** Tags such as `greet`, `chirp`, `peck` — a personality derived from the board serial, 48 kHz 16-bit mono wavs, played with `aplay`. Built by `sounds ensure-bank`. These are pet noises, not vocabulary.
- **Duck-speak (live).** `cargo run -p sounds -- speak "ga4 !" --mood happy --out yes.wav` (or `robot.speak` / the `say` tool). Each syllable becomes one quack of the same voice: tone → pitch curve, vowel → formant and beak, hard start → sharper attack. Output is a one-shot wav, then `aplay`. Moods: neutral, happy, curious, coy, shy, sleepy, sad, surprised.

So a word *is* already a sound: its spelling is the score. Fred does not need to record to ship episode one. For clips, render each line to wav with the real robot's seed (so it matches the duck on camera), or play it live on the robot. Optionally later, record a few real quacks for texture — that would be a new sample layer `robotd` does not have today, and "recognise a recorded quack by ear" stays a non-goal.

## Parity, tests, and published meanings

A `quackish-v2` bump is required for every **change** and **replace**. Touched surfaces:

- `buck/quackish.json` and any copy in the Duck Manual / `tools/duck-mcp/quackish.json`.
- Add optional `"note"` on the seven number words. Do **not** raise `LONGEST_WORD` (all seven are one syllable). Do not use spoken pinyin `do`/`re`/`mi`/`fa`/`so`/`la`/`ti` (signature collisions).
- Teach `speak.rs` and `quack.js` Voice the pinned-note path; extend `say` / `robot.speak` so notes travel with the line; add Hz checks to `cases.json`.
- Rewrite phrases that used retired IDs (`start_up`, `snack`, `repair`, `break_time`, `a sale`, `good job`, `pay_me`, `price`, etc.) and the `cases.json` lines that caption `ko2`, `ko1 lo1`, `ko4 ko4`, and `ti4 ma4 , bu4 bu4 lo1 !` ("Codex, build a website!"). Starting phrases become `hello`, `yes`, `no`, `rest`.
- Re-run `python -m unittest discover -s buck/systems/tests`, `node buck/systems/tests/test_pages.cjs`, `python tools/duck-mcp/test_say.py`, plus a quackish-parity review.

**Meaning-freeze flags:** **change** rows alter a published English if these IDs ever went public, including the merge-pass root reuse (`he2` want, `he4` pretty, `wu2` eat, `ni3` wait, `ke3` again, `ko3` small, `ko4` big, `ma2` hello/welcome, and the broadened survivors). **replace** rows retire IDs entirely (also a break if already published), including the old bargaining and business set (`ko2`, `ko1_lo1`, `ko4_ko4`, `ke2`, `ga2`, `ke1_ma1`), the company root `bu1`, leftover money and overlap IDs (`ko1_wu4`, `le5`, `ba5`, `he1_ke1`, `ke1_ma4`, `ti1_bu4`, `ti4_ke1`, `ti2_ti4`), and the earlier cuts. If Fred treats the current file as unpublished, do this once now, then freeze. Do not silently retune a kept word after the first @gitquack clip.

## Decisions for Fred

1. **Counting scheme (solfège recommended).** Adopt do–re–mi–fa–so–la as 1–6 and ti as lots (ti ti = lots lots), with a small pinned-note change in the Rust synth and the JS preview? Confirm the octave after hearing C4–B4 on the real speaker (C4 may be thin under the 300 Hz rolloff; C5–B5 is the fallback). Tick-count remains the no-Rust-change backup.
2. **Pre-publication freeze.** Confirm the current 80 may be revised once as `v2` before the first public video or site upload. After that, no meaning changes.
3. **Synth vs recorded quacks.** Recommend synth for v1 (same voice as the robot, cheap, consistent). Record later only if the synth is not "duck enough" on camera.
4. **The retirees, and ti = lots.** Confirm dropping the bargaining and business leftovers (`pay me / how much`, `price`, `a great deal`, `hire me`, `pick me`, `customer`/`client`, and `company`), plus the earlier list (shop, opportunity, habit, worn-out, snack, repair, break-time, sale, "I want that"). Confirm that AEO, GEO, SEO, template, report and audit are on-screen English only, so those slots can go to the family group (home, family, day, night, sleep, kiss, hug, love, I miss you, sad / I am sad, baby), plus help. Confirm ti (B4) as lots, rather than a spoken `duo5 duo5`. Confirm cutting leftover `payday` and `a request, an order` so Buck can say so/then/next (`ni2_ni1`) and go/start (`ga4_ni1`) to the coding agent; good (`he1`), bad (`bu3`), fix (`bu4`), and ok/approve (`ke4`) are reused. Confirm the synonym merge (one broad word per cluster; freed slots: want, eat, wait, come, pretty, again, small, big, play, water, sit, find, ball, swim, here, fly).
