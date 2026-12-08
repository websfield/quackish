# Runbook

How to run, publish and recover Buck & Co. Studio, for someone who has never seen it — or for you, six months from now. It covers the `buck/` folder. The robot's own operations belong to the upstream DuckBuddy project and are pointed to at the end.

**Last reviewed:** 2026-11-22. The git facts below were corrected on 2026-12-07, when this repository was prepared to be read in public. Where something does not exist yet, this says so and names the gap.

## State today

- The public site has **never been published**. No host has been chosen.
- Nothing of Buck's has been run on a robot.
- The `buck/` folder is in git, except `buck/jobs.jsonl` and `buck/ledger.jsonl`. Those two are listed in the repository `.gitignore` and are not in the tree. They still need a backup that is not this repository.

## Deploy

How a change goes live. There is no deploy script and no automation; the upload is done by hand.

1. Build and check the folder. This checks every data file, writes the pages, lists every file that would go online, and reports anything that should stop an upload. It uploads nothing.

   ```sh
   python buck/buck.py preflight
   ```

   Upload only when it ends with "Ready to upload". Its warnings are true statements, not blockers. Its last lines say what it checked and what it cannot see; a clean report covers that and nothing more.

   One problem can be there on purpose: if a request on the job list was also made in public and you published it in the conversation log, the check reports it for as long as the job is listed. Read every other line, and upload knowing why that one is there.

2. Upload **the contents of `buck/web/`** to a static host. That folder is the whole site: `index.html` and `assets/`. Any static host works; it needs no server-side code.

3. The first time the site is online: put its address in `url` in `buck/site.json` (the folder's address, `https://…/`), run `preflight` again, and upload again. Only then does a shared link carry Buck's card.

4. Check the card once: paste the site's address into a message to yourself in the app your audience uses, and look at the preview. Nothing on this computer can prove that step.

Before uploading:

- Read `buck/web/assets/data.js`. It is exactly what becomes public, including every line of `buck/transcript.jsonl` with the speakers' names. The check cannot see private text shorter than 12 characters, which is most names, or a reworded copy.
- Upload `buck/web/` only. Never the `buck/` folder, never `buck/studio/`, `buck/jobs.jsonl`, `buck/ledger.jsonl`, `buck/skills.md` or `buck/KNOWLEDGE.md`.
- To preview it as a host would serve it: `python -m http.server 8000 --directory buck/web`

The site is a snapshot. After each new conversation, or a change to a skill or the fund, build and upload again.

**Gap to close:** choose a host and record it under *Accounts*. This repository is `websfield/quackish`. Do not push Buck's site or client work to `Animan-AI/DuckBuddy`. `.github/workflows/pages.yml` publishes `site/`, the DuckBuddy project pages, not `buck/web/`.

## Rollback

How to undo a bad publish: upload the previous copy of `buck/web/` again.

**No published copy has been kept.** `buck/` is in git, so a later build can be regenerated from an earlier commit with `python buck/buck.py build`. A file that was uploaded and then changed is not stored as its own snapshot.

**Gap to close:** before each upload, keep a dated copy of the `buck/web/` folder you are replacing.

A wrong line in the conversation log is fixed at the source, not on the host: correct `buck/transcript.jsonl`, build, upload. A published word meaning is never changed (add a word or raise the version in `buck/quackish.json`).

## Configuration

`buck/` uses **no environment variables and no secrets** in normal use. Its settings are plain files:

| Setting | Lives in | Effect |
|---|---|---|
| `name`, `hook`, `made_by` | `buck/site.json` | The sign, the one-line description, the footer credit |
| `description`, `url` | `buck/site.json` | The sentence under the name in a search result or shared link; the site's address once it is online. The build writes both into the page's head. An empty `url` means no share image |
| `video_url`, `video_label` | `buck/site.json` | Where visitors are sent to reach Buck. Empty hides it |
| `contact_email` | `buck/site.json` | **Published on the page** when set. Only set it to an address you want public |
| `open` | `buck/ratecard.json` | Whether the site says Buck takes paid work. `false` today |
| `offers`, `forward_rules`, `currency` | `buck/ratecard.json` | What he may take on and what goes to his human. Keywords and price guesses stay private |
| The skill ladder, taught phrases | `buck/skills.json` | Changed with `python buck/buck.py skill`, `teach`, `log` |
| `BUCK_HOME`, `BUCK_REPO` | Environment, optional | Point the tools at another copy of the data. Only the tests set them |

After any change: `python buck/buck.py build`.

## Observability

**None.** The site is static files with no analytics, no error reporting and no logs of its own; the tools print to the terminal and keep no log file. The only way to know the site is up is to open it. Visitor numbers, if wanted, come from whatever the chosen host provides.

What can be checked at any time:

```sh
python buck/buck.py check                              # every data file
python -m unittest discover -s buck/systems/tests      # the tools
node buck/systems/tests/test_pages.cjs                 # the pages' rules match the tools
python tools/duck-mcp/test_say.py                      # the say tool
```

No CI runs these. They run when someone runs them.

**No outside request:** the public page loads its font from its own folder (`buck/web/assets/fonts/`), so a visit asks no other site for anything. If that folder is not uploaded, the page falls back to a system font.

## Accounts

The outside accounts Buck depends on. **None are recorded**, because none has been chosen. Fill each row in when it exists: what it is, where its login is kept (a password-manager entry — never the password itself), and any renewal date.

| Account | For | Where the login lives | Renews | Last reviewed |
|---|---|---|---|---|
| Static host | Serving `buck/web/` | not chosen — the person fills this in | — | 2026-11-22 |
| Domain and DNS | A name for the site, if wanted | not chosen — the person fills this in | — | 2026-11-22 |
| Video platform | Buck's clips, and the comments he answers | not chosen — the person fills this in | — | 2026-11-22 |
| Contact inbox | Job requests, if `contact_email` is set | not chosen — the person fills this in | — | 2026-11-22 |
| Payments | Later, on purpose (`buck/README.md`) | not chosen | — | 2026-11-22 |
| Language model provider | Buck's mind on the robot; needs an API key kept on the robot or the model server, never in this repository | not chosen | — | 2026-11-22 |

Not yours: the GitHub repository `Animan-AI/DuckBuddy` and its project page belong to the upstream project. Do not push Buck's site, data, or client work there.

## Backup & restore

Where the durable data lives: plain text files in `buck/`.

| File | Holds | Can it be rebuilt? |
|---|---|---|
| `buck/transcript.jsonl` | Every conversation | No |
| `buck/ledger.jsonl` | The studio fund's entries: real money | No |
| `buck/jobs.jsonl` | Customers and their requests | No |
| `buck/skills.json` | The ladder, taught phrases, the session log | No |
| `buck/quackish.json`, `brain.json`, `ratecard.json`, `site.json`, `guide.json`, `character.md`, `kb/` | The language and the settings | No |
| `buck/web/assets/data.js`, `buck/studio/assets/data.js`, `buck/skills.md`, `buck/KNOWLEDGE.md` | Generated | Yes: `python buck/buck.py build` |

**Backup:** the tracked `buck/` files are in git. `buck/jobs.jsonl` and `buck/ledger.jsonl` are not, and neither file is in the tree today. A lost disk loses any copy of those two that exists only on one computer.

**Restore: never tested.** There is no separate backup to restore from.

**Gap to close:** copy `jobs.jsonl` and `ledger.jsonl`, once they exist, somewhere that is not a public repository. The root `.gitignore` already excludes both paths. `buck/.gitignore` ignores only `__pycache__/`, which is not enough on its own. After the first backup, restore it to a spare folder once, run `python buck/buck.py check` there, and write the date here.

## The robot, and the upstream project

Buck's body and its software are DuckBuddy. Operating a robot is covered by the upstream documents, not restated here:

- Building, testing and the layout of the daemons: `CONTRIBUTING.md`
- Releases, which are signed in CI and never locally: `CONTRIBUTING.md` → *Releasing*
- Signing keys, secrets and rotation: `docs/project/ci-setup.md`
- Running a change on a real robot: `docs/robot/dev-push.md`
- What works today: `docs/project/roadmap.md`

Putting Buck's tools on a robot, once there is one (from `tools/duck-mcp/README.md`; not run):

- The say tool needs `buck/quackish.json` copied beside `server.py` on the robot. After any change to the word file, copy it again.
- An assistant connects over ssh; `buck/systems/mcp.example.json` is the example to copy. It holds a placeholder address and no secret.
- His persona file is written by the Duck Manual (`site/content/duck-builder.html`) and copied to `~/.config/duck/persona.json` on the robot.
