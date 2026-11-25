# Phase 2 — The share card and the publish check

## Goal
A link to Buck's site shows his card when shared, and the owner can run one command that says whether `buck/web/` is safe and complete to upload (brief: share preview card and image, upload-ready folder with a runnable publish check).

## Files
| Path | New/modified | Owner | Why |
|---|---|---|---|
| `buck/site.json` | modified | session | Two settings: `url` (the public address, empty until there is one) and `description` (the sentence now hand-written in `index.html`) |
| `buck/web/index.html` | modified | session | `<!-- head:start -->` and `<!-- head:end -->` markers around the title and description; the build owns what is between them (retires the hand-written title stopgap) |
| `buck/systems/sitegen.py` | modified | session | `head(site)` returns the tag block; `stamp_head()` replaces the marked block in `web/index.html`, preserving the file's line endings; `build()` calls it and lists the file |
| `buck/systems/checks.py` | modified | session | `_site()`: the rules under "Settings" below. Pattern: `_ratecard()` |
| `buck/systems/publish.py` | new | session | What would be uploaded, the problems that block it and the warnings. One responsibility: inspect `web/`; it reads only |
| `buck/buck.py` | modified | session | `preflight` command: check, build, then print the report; exit 1 on a problem. Pattern: `cmd_build` |
| `buck/studio/share-card.html` | new | session | The source of the share image: a fixed 1200x630 frame drawn with the site's own CSS and duck, showing the sign, the hook and Buck's first starting phrase with its caption from the word file; plus how to capture it again |
| `buck/web/assets/share.png` | new | session | The captured card, 1200x630 |
| `buck/kb/buck.json` | modified | session | `site-settings`, `publishing` and `buck-toolbox` entries state the new settings, the command and the share image |
| `buck/README.md` | modified | session | The toolbox list gains `preflight`; "What is not here" and the hosting row say what now exists |
| `RUNBOOK.md` | modified | session | Deploy: run `python buck/buck.py preflight`, upload the contents of `buck/web/`, then set `url`, build, upload again and check one shared link |
| `buck/systems/tests/test_buck.py` | modified (test) | session | A `WebCase(BuckCase)` whose `setUp` also copies the `web/` tree; the `Site` build tests move onto it; tests for the head, the settings check and each preflight rule |

Eleven production rows are one phase because the share card and the publish check are one outcome, "ready to upload": the check's rule about a missing share image only makes sense once the card exists.

## Settings (`_site()` in `checks.py`)
- `name` and `hook`: not empty.
- `description`: may be empty; the head then uses `hook`.
- `url`: empty, or `http://` or `https://` with a host, and no query string and no fragment. A folder path is allowed; a path whose last part is a file name (`…/index.html`) is a problem, because the image address is built by adding to it. Anything else (a relative path, `javascript:`, a bare host) is a problem.
- `video_url`: empty, or `http://` or `https://` with a host. Phase 1 turns it into a link, so the same rule applies.

## What the build writes between the markers
| Tag | Value |
|---|---|
| `<title>` | `name` |
| `<meta name="description">` | `description`, or `hook` when `description` is empty |
| `<meta name="theme-color">` | `#1f5d50`, the `--mat` token of `buck.css`; a test reads `buck.css` and fails if the two differ |
| `og:type` | `website` |
| `og:site_name`, `og:title` | `name` |
| `og:description` | the same value as the description tag |
| Only when `url` is set: `<link rel="canonical">`, `og:url` | `url`, with a trailing slash added when it has none |
| Only when `url` is set: `og:image` | that address + `assets/share.png` |
| Only when `url` is set: `og:image:width`, `og:image:height` | `1200`, `630` |
| Only when `url` is set: `og:image:alt` | `name`, a full stop, a space, then `hook`. Both are settings; no new claim |
| Only when `url` is set: `twitter:card` | `summary_large_image` |

Every value is HTML-escaped (`&`, `<`, `>`, `"`). The stamp requires exactly one start marker and one end marker, in that order, both before `</head>`; a missing, repeated or reversed marker stops the build with a message naming the file and the marker, and the file is not written. A home with no `web/index.html` stops the build the same way, naming the file. The file is read and written as bytes so its line endings are kept; the block is written with the line ending the file already uses; and when the stamped bytes equal the bytes on disk the file is not written at all, so an ordinary build does not touch the hand-written page. `build()` checks the markers before it writes any generated file, so a refused build leaves nothing half-written, and it lists `web/index.html` only when it wrote it.

## What `preflight` reports
It runs `check` and `build` first, then reads every file under `web/`.

Problems (exit 1):
1. **An unexpected file.** A file whose type is not `.html`, `.css`, `.js`, `.svg`, `.png`, `.woff2` or `.txt`.
2. **Private text.** A text file under `web/` (`.html`, `.css`, `.js`, `.svg`, `.txt`) that contains a private string of 12 or more characters. It fails closed: a request that was also said in public, and so is in the transcript, is still reported, and the owner decides. The private strings are: in `jobs.jsonl`, each event's `from`, `text`, `scope` and `why`; in `ledger.jsonl`, each entry's `what`; in `skills.json`, each `log` entry's `change` and `result`. Each string is searched for as written and as JSON writes it (`json.dumps`, with and without `ensure_ascii`, quotes removed), so a request containing a quote or a non-ASCII letter is found inside `data.js` too. The message names the file and the record (a job number, a ledger line, a log line), never the text. The log's `test` field is left out on purpose: it can be the same sentence as a rung's public test.
3. **A private key.** Any text file under `web/` containing `"price_guess"`, `"forward_rules"`, `"patterns"` or `"unclear_under_words"` as a quoted key. `public_data()` writes none of them; the studio's `data.js` holds all four, so a copy of it dropped into `web/` is caught. (`"keywords"` is not on the list: the rehearsal brain's public rules use that key.)
4. **A broken or escaping reference.** In `.html` files every `src` and `href` value, quoted or not, and in `.css` files every `url()`, that is not a fragment (`#…`), `mailto:`, `data:` or an absolute address, must resolve to a file inside `web/`. A protocol-relative `//host` counts as an absolute address here and belongs to problem 5. A `?query` or `#fragment` after a relative path is dropped before the file is looked up. Names are matched exactly, letter case included: each segment of the path must be in its folder's listing as written, because this checkout ignores case and most hosts do not. A missing file is a problem; a name that differs only in case (`assets/Share.png` for `share.png`) is a problem; a path that leaves the folder (`../studio/guide.html`) is a problem; a path that starts with `/` (`/assets/x.css`) is a problem, because it breaks from disk and under any address that is not the root of a host.
5. **An address that is not a plain link.** Fail closed: in every `.html` and `.css` file, after setting aside the four allowed forms, any remaining `http://`, `https://` or `//host` is a problem, whatever attribute or rule it sits in. Matching ignores letter case (`HTTPS://`, `SRC=`). The allowed forms are the `href` of an `<a>` tag; the `content` of a `<meta>` tag; the `href` of `<link rel="canonical">`; and the `http://www.w3.org/` namespace addresses of inline SVG. This holds whether or not `url` is set: the page's own files are always loaded by relative path, so there is no "own origin" to exempt.
6. **A share card with no image.** `url` is set and `assets/share.png` does not exist.

Warnings (exit 0): `url` is empty (no address or image tag is written); the transcript has no line that is not an example; neither `video_url` nor `contact_email` is set.

It prints every file with its size and the total, then the problems, then the warnings, then "Not checked: requests a script makes while it runs; private text shorter than 12 characters." and one closing line: "Ready to upload the contents of buck/web/." or "Not ready: N problem(s)." It imports only the standard library's `json` and `re` and the project's `store`; it makes no network call and writes nothing.

## Acceptance criteria
The `Publish` tests run on `WebCase`: a temporary home holding a copy of the real `web/` tree, built once in the test before a defect is planted. They call the report in `publish.py` directly (`publish.problems()` and `publish.warnings()`), not the command: the command rebuilds `web/assets/data.js` first and would erase a defect planted there. AC-8b is the one case that goes through the command.

| AC | Criterion | Proof | Expected |
|---|---|---|---|
| AC-1 | The head block follows the table above: `name` fills the title, `og:site_name` and `og:title`; `description` fills both description tags and falls back to `hook` when empty; a value containing `&`, `<` or `"` cannot break a tag; the theme colour equals `--mat` in `buck.css` | New `Site.test_the_head_is_written_from_the_settings` | OK. Fails if a raw `"` reaches a `content` attribute, or the fallback is missing |
| AC-2 | With `url` empty there is no canonical, `og:url`, `og:image`, `og:image:alt` or `twitter:card`; with `url` set, with or without a trailing slash and with a path, they are present, absolute, and the alt text is `name`, full stop, space, `hook` | New `Site.test_the_share_card_needs_an_address` | OK |
| AC-3 | Stamping leaves every byte outside the markers unchanged and a second build changes nothing, for a page with CRLF endings and for one with LF endings | New `Site.test_stamping_the_head_keeps_the_rest_of_the_page`: the test writes its own two pages (one `\r\n`, one `\n`), asserts each fixture really contains its ending, stamps twice, compares bytes outside the markers, asserts the stamped CRLF page holds no bare `\n`, and checks the second stamp does not write the file (`stamp_head()` returns whether it wrote; the second call returns false) | OK. Fails if endings flip, the second stamp differs, or an unchanged page is rewritten |
| AC-4 | A page whose markers are missing, repeated, reversed or placed after `</head>` stops the build, names the file and the marker, and is left untouched; so does a home with no `web/index.html` | New `Site.test_a_page_with_bad_markers_stops_the_build` (five cases; bytes compared before and after) | OK |
| AC-5 | `check` reports an empty `name` or `hook`; a `url` that is relative, `javascript:`, a bare host, or carries a query or fragment; and a `video_url` that is not `http(s)`. So `build` refuses each | New `Site.test_the_settings_are_checked` | A problem for each case; none for today's file |
| AC-6 | `preflight` fails on an unexpected file in `web/` | New `Publish.test_a_stray_file_blocks` (a `jobs.jsonl` copied into `web/`) | One problem naming the file |
| AC-7 | `preflight` fails when private text is under `web/`, including through JSON: a job is received from "a customer with a private name" with a request containing a `"` and a non-ASCII letter, accepted with a scope, checked, paid, and a session is logged; then, one at a time: (a) the request written by hand, as it is, into a `web/` HTML file; (b) the same request written into `data.js` with `json.dumps(..., ensure_ascii=False)`, so its quote is `\"`; (c) the same with `ensure_ascii=True`, so its letter is a `\u` escape; (d) the customer's name; (e) the scope; (f) the log's result; (g) the `what` of the ledger entry the payment wrote; (h) the log's change; (i) the `why` of a second job that was declined. Separately, a copy of `studio/assets/data.js` placed in `web/assets/` | New `Publish.test_private_text_blocks` and `Publish.test_a_private_key_blocks` | A problem for each of the nine, naming the job number, the ledger line or the log line; all seven private fields are covered; naming the file and the record and not containing the private text; (b) and (c) fail a search that only looks for the text as written; a problem for the copied studio file |
| AC-8 | `preflight` fails on five planted references, one at a time: an HTML `href` to a missing file; one that leaves the folder for a file that exists (`../site.json`, which the test home holds), so a rule that only checks the target exists reports nothing; a root-relative `href="/assets/buck.css"` whose file exists; a CSS `url("fonts/gone.woff2")`; and `src="assets/Share.png"` where the file is `share.png`. It accepts `#fragment`, `mailto:` and `data:` | New `Publish.test_broken_and_escaping_links_block` | Five problems, each naming the file and the reference; none for the three accepted forms. The root-relative case fails a rule that strips the slash; the CSS case fails a rule that reads only HTML; the case one fails a plain `exists()` on this checkout |
| AC-8b | The command itself fails: with a stray file in `web/`, which survives the rebuild, `preflight` exits 1 and prints its closing line | New `Publish.test_the_command_exits_one_on_a_problem`: `buck.main(["preflight"])` raises `SystemExit` with code 1 and the output contains "Not ready: 1 problem(s)." | OK. Fails if the command prints the report and exits 0 |
| AC-9 | `preflight` fails closed on every non-link address: `<script src="https://…">`, a protocol-relative `<script src="//…">`, `<link rel="preload" href="https://…">`, an unquoted `src=https://…`, `srcset="https://… 2x"`, an inline `style="background:url(https://…)"`, in CSS `@import "https://…"` and `url(https://…)`, and a link that hides a load: `<a href="https://ok.example/" style="background:url(https://evil.example/x.png)">`; and passes `<a href="https://…">`, a `<meta content="https://…">` and `<link rel="canonical" href="https://…">` | New `Publish.test_addresses_that_are_not_links_block` (nine planted loads, three allowed forms) | Nine problems, the mixed tag included (it fails a rule that sets aside the whole `<a>` tag); none for the three |
| AC-10 | An unpublished folder is ready with three warnings (no address, only the example conversation, no way to reach him); the test sets `url`, `video_url` and `contact_email` empty itself, so it does not turn red the day the owner fills them in. With `url` set and `share.png` present, after a build: no problem and exactly two warnings. With a transcript line that is not an example and `video_url` set as well: no warning. With `url` set and `share.png` removed: one problem | New `Publish.test_an_unpublished_folder_is_ready_with_warnings` and `Publish.test_the_folder_with_an_address_is_ready`; and the live entry: `python buck/buck.py preflight` | OK; exit 0 with the three warnings and the "Not checked" line printed |
| AC-11 | `preflight` cannot publish or phone home | `grep -nE "^\s*(import\|from) " buck/systems/publish.py` | Only `json`, `re` and `store`, at any indentation |
| AC-12 | The share image is a 1200x630 PNG and reads as Buck's card | `python -c "import struct;d=open('buck/web/assets/share.png','rb').read(24);print(d[:8]==b'\x89PNG\r\n\x1a\n',struct.unpack('>II',d[16:24]))"`; one look at the image | `True (1200, 630)`; the sign, the duck and one caption from the word file are legible |
| AC-13 | The served page carries the stamped tags, and what phase 1 proved in the browser still holds | `curl -s http://127.0.0.1:8791/ \| grep -c 'property="og:title"'`; browser: no console message, no foreign request, `#next` filled | 1; clean |
| AC-14 | Private things still stay out of the public file | `python -m unittest discover -s buck/systems/tests -k private_things` (existing) | OK |
| AC-15 | Validation gate | `python buck/buck.py build`; `python -m unittest discover -s buck/systems/tests`; `node buck/systems/tests/test_pages.cjs`; `python tools/duck-mcp/test_say.py` | All exit 0 |

No row proves the card inside a real messaging app: that needs a public address. The master plan's *Risks and decisions* says the owner checks it after the first upload, and the `RUNBOOK.md` Deploy text carries the step.

## Least confident
The fail-closed address rule (problem 5): setting aside the allowed forms with regular expressions could set aside too much, for example an `<a>` tag that also carries an inline `style` with a remote `url()`, and report "no problem" (AC-9 pins the forms; the rule sets aside only the `href` value of an `<a>`, never the whole tag).

## Out of scope
- Uploading, choosing a host, or setting a real `url`: the owner's decision. `url` stays empty in `site.json`.
- `buck/web/assets/quack.js`, `buck/web/assets/site.js`, `buck/web/assets/site.css`: phase 1's, or a Quackish rule copy.
- `buck/jobs.jsonl`, `buck/ledger.jsonl`, `buck/transcript.jsonl`, `buck/skills.json`: read by the check, never written.
- `.gitignore` files and any git operation: the backup question is the owner's (master plan).
- `site/**` and `.github/**`: upstream.

## Depends on
1
