---
name: public-private-split
description: "Use whenever a change touches buck/systems/sitegen.py, public_data, buck/web/, web/assets/data.js, site.json, brain.json, skills.json, ratecard.json, transcript.jsonl, jobs.jsonl, ledger.jsonl, or anything about publishing, uploading, hosting, deploying, packaging or committing the Buck site. The one hard rule: only buck/web/ is public, and only what public_data() returns goes into it; customers, job requests, fund entries, the session log, rate-card keywords and the studio pages never do. Mandatory before writing code or data on that path."
---

# Public/private split

## The rule

**The public site is the folder `buck/web/` and nothing else.** Its data is `buck/web/assets/data.js`, written by `python buck/buck.py build` from exactly what `public_data()` in `buck/systems/sitegen.py` returns. Everything else in `buck/` is private or for the studio.

| Public (in `data.js`) | Private (never in `buck/web/`) |
|---|---|
| `site.json`, whole | `jobs.jsonl`: customers' names and their requests |
| `quackish.json`, whole (`words`) | the entries of `ledger.jsonl` (only the balance is public) |
| `skills.json` → `rungs`, plus the counts `unlocked`, `level`, and taught `phrases` | `skills.json` → `log`, the session log |
| the fund's `balance` and the rate card's `currency` | `ratecard.json` → `keywords`, `patterns`, `reason`, `price_guess`, `unclear_under_words` |
| each offer's `id`, `name`, `what`, `paid`; `open`; each forward rule's `public` wording | `buck/studio/`, including `studio/assets/data.js`, which holds the whole rate card |
| `brain.json`, whole | `skills.md` (it lists the fund's entries and the session log) and `KNOWLEDGE.md` |
| `transcript.jsonl`, whole and as written | |

## Why a mistake here is expensive and silent

A leak breaks nothing. The page still renders, every test that existed still passes, and the customer's name is on a public host, in caches and in search results for good. Nobody is told. The project's promise to the people who ask Buck for something is that their business stays out of his show.

## What enforces it in this repo

- `public_data()` builds the public object by hand: it projects offers to four keys and takes only each forward rule's `public` string. It never reads `jobs.jsonl` or the ledger's entries.
- `test_private_things_stay_out_of_the_public_file` in `buck/systems/tests/test_buck.py` records a job with a private name and a private request, pays it, logs a session, builds, and asserts none of that text is in `web/assets/data.js`.
- `python buck/buck.py preflight` (`buck/systems/publish.py`, tests in `buck/systems/tests/test_publish.py`) builds, then reads `buck/web/` and reports: a file type that does not belong, or a text file that is not UTF-8; whole copies of job, ledger or session-log text of 12 or more characters, in any letter case and escaping; a private rate-card key; a key in `assets/data.js` outside the shape `public_data()` publishes (`PUBLIC_SHAPE` and `OFFER_KEYS` in `publish.py`: a new published key is added there in the same change); a reference that is missing, leaves the folder or differs in letter case; any address that is not a plain link; a share image that is missing or the wrong size. It reads only, and it prints what it cannot see (`SCOPE`): shorter text such as most names, a reworded or partial copy, images, personal details typed into a conversation, and a request a script makes while running.
- Nothing else. There is no scan of the transcript for personal details and no upload script: `preflight` is a report, and uploading is by hand.

## What nothing enforces (so you must)

1. **Four sources are published whole.** `site.json`, `brain.json`, `skills.json` → `rungs` and `transcript.jsonl` pass through unfiltered. Adding a field or a line to any of them publishes it with no code change. Treat an edit to those files as writing on the public page.
2. **The transcript carries real names and real words.** `python buck/buck.py hear <who> "<text>"` stores the speaker's name and text as given. Use the name the person shows in public, and keep emails, phone numbers, addresses and order details out. Read new lines as a stranger would before building.
3. **Neither private file is gitignored.** `buck/.gitignore` holds only `__pycache__/`. `buck/jobs.jsonl` and `buck/ledger.jsonl` would be committed with the folder, and `origin` is the upstream public DuckBuddy repository. Before any commit or push that includes `buck/`, the person decides where those two files go.
4. **The test covers three leaks, not all of them.** It does not assert that rate-card keywords, price guesses or the ledger's `what` text stay out. A new private source, or a new published key, needs its own assertion in the same change.
5. **Uploading is by hand.** "Upload the contents of `buck/web/`" is the whole procedure. A copy of `buck/`, or a deploy rooted above `buck/web/`, publishes the studio pages and both private files.

## Changing this area safely

1. Decide first: is the new thing for strangers? If unsure, it is private.
2. For a new published value, add it to `public_data()` as a named projection, never as a whole object.
3. Add an assertion to `test_private_things_stay_out_of_the_public_file` (or a sibling test) that would fail if the private neighbour of that value leaked.
4. Keep `buck/web/` self-contained: no `../` paths, nothing loaded from `studio/`.
5. In `buck/web/assets/site.js`, put text into the page as text. The `html` option of `h()` writes `innerHTML` and is for `Q.glyph()` output and static markup only.
6. A new third-party request from the public page (a font, an embed, analytics, a form) sends visitors' data somewhere: that is the person's decision, not a styling detail.
7. Prove it:

```sh
python -m unittest discover -s buck/systems/tests
python buck/buck.py build
```

Then read `buck/web/assets/data.js` itself: it is exactly what will be public.

## Common violations

- `"ratecard": store.read_json("ratecard.json")` in `public_data()` because the page "needs the offers". It needs four keys of each offer.
- Showing "recent jobs" or "latest fund entries" on the site by passing the job list or the ledger through.
- A helper comment or a "notes" field added to `site.json` or `brain.json`, forgetting the whole file is published.
- Linking the guide, the prototype or the knowledge base from the public page.
- A deploy command or workflow whose source folder is `buck/` or the repository root.
- `git add buck` with real customers in `jobs.jsonl`.

Paired gate: `.claude/agents/public-private-split-reviewer.md`.
