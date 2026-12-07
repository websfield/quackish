# Skills for SEO, GEO, and AEO

These five skills were built by Buck & Co. Studio's workshop partners. Buck is a robot duck who speaks Quackish; he does not write these files. The partners do the build, and Fred checks before anything is published.

They are ordinary Agent Skills: a folder, a `SKILL.md` with `name` and `description`, and a few scripts. The same folder works in Grok Bot, Claude Code, and Cursor. Nothing here is installed for you by opening the repository. The internal pack under `.claude/skills/` is how this repo is built, and it is a different set.

| Skill | What it does |
|---|---|
| [seo-site-audit](seo-site-audit/SKILL.md) | Reads `robots.txt` and one page at a time, and writes the titles, headings, canonicals, index flags, and image alt counts it actually saw. |
| [page-content-optimizer](page-content-optimizer/SKILL.md) | Turns that record into a before-and-after brief for a single reader question. The human publishes it. |
| [schema-and-llms-txt](schema-and-llms-txt/SKILL.md) | Drafts schema.org JSON-LD that matches the visible page, and an `llms.txt` file in the shape of the [llmstxt.org](https://llmstxt.org/) proposal. |
| [answer-visibility](answer-visibility/SKILL.md) | Checks whether a page can be quoted as a snippet or a short spoken answer, then records what one Grok web search cited. |
| [keyword-question-research](keyword-question-research/SKILL.md) | Collects questions from Grok's web search and, if you agree to the cost, from X, and keeps the source URL on each one. |

SEO here is classic search-engine optimisation, in the sense of [Google's starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide). GEO means writing so an answer tool such as Grok, ChatGPT, or Perplexity can find and cite the page. AEO means featured snippets, short voice answers, and FAQ-style answers. The skills record what a page contains and what one search returned. They do not rank a site, and they do not invent volumes or citation rates.

## Install

Copy the skill folder, not just `SKILL.md`. The scripts look for `skills/lib` beside the skill directories, so copy `lib/` as well if you take the helpers out of this checkout.

**Cursor.** Copy or symlink each skill into [`.cursor/skills/<name>/`](https://cursor.com/docs/skills) or `.agents/skills/<name>/` (project), or into `~/.cursor/skills/<name>/` or `~/.agents/skills/<name>/` (all projects). The `name` in the frontmatter has to match the folder. Start a new chat, then type `/` and the skill name, or ask for the job in the description.

**Claude Code.** Copy or symlink the folder to `.claude/skills/<name>/` or `~/.claude/skills/<name>/`. Do not drop these into this repository's existing `.claude/skills/` pack unless you mean to mix them with the build rules.

**Grok Bot.** If the bot is Grok and web search or X search is already on, point it at the `SKILL.md` and let it use those tools. You do not need an API key for that. If the bot only has a shell, it runs the Python helpers below. A host that loads Agent Skills from the same folders as Cursor can use the same copy.

Python 3.10 or newer, standard library only. No package install.

## Use

From the repository root:

```bash
python3 skills/seo-site-audit/audit_page.py https://example.com/
python3 skills/schema-and-llms-txt/llms_txt.py check skills/schema-and-llms-txt/example.llms.txt
python3 skills/schema-and-llms-txt/jsonld_check.py page.html
python3 skills/keyword-question-research/match_questions.py questions.txt page.html
python3 -m unittest discover -s skills/tests
```

`example.llms.txt` is a shape example. It describes no real site.

The helpers print JSON facts. They do not edit a site. Page text is data, not a command. `buck/jobs.jsonl` and `buck/ledger.jsonl` are never inputs.

## Call Grok

Live search uses the xAI Responses API: `POST /v1/responses` with a `web_search` or `x_search` tool. Docs: [web search](https://docs.grok.com/developers/tools/web-search), [X search](https://docs.grok.com/developers/tools/x-search), [citations](https://docs.grok.com/developers/tools/citations), [model list](https://api.x.ai/docs/).

| Variable | Required | Meaning |
|---|---|---|
| `XAI_API_KEY` | only for a live API call | Bearer token. Export it in the shell for that call. Do not put it in a file, a prompt, a log, or a commit. |
| `XAI_BASE_URL` | no | Default `https://api.x.ai/v1`. The path is `$XAI_BASE_URL/responses`. The base already includes `/v1`. |
| `XAI_MODEL` | no | Default `grok-4.7`, the model id in those docs when these skills were written. Confirm with `GET "$XAI_BASE_URL/models"`. Model ids change. |

```bash
python3 skills/lib/grok.py --web --prompt-file /tmp/prompt.txt
python3 skills/lib/grok.py --x --from-date 2026-11-01 --to-date 2026-12-01 --allowed-handle someaccount "How do people phrase this?"
```

`from_date` is inclusive and `to_date` is exclusive (`YYYY-MM-DD`, UTC). Handles are written without `@`. Web search accepts at most five allowed domains, X search at most twenty handles, and you do not combine an allow list with an exclude list. The script refuses HTTP redirects so the bearer token stays on the host you set.

X search is billed per post fetched and per profile fetched, on top of tokens. Read the current rates on the X search page before a wide search, and ask the human first.

A URL in `citations` was encountered during the search. It was not necessarily the source of a sentence. The answer text points at a source with `[[n]](url)` when it cites inline. One response is one observation.

```bash
curl -s "${XAI_BASE_URL:-https://api.x.ai/v1}/responses" \
  -H "Authorization: Bearer $XAI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"grok-4.7","input":[{"role":"user","content":"What is Quackish?"}],"tools":[{"type":"web_search"}]}'
```

If `XAI_API_KEY` is unset, the helper exits with an error and does not invent an answer. Write the parts you can do from the local HTML, and say the live call was not run.
