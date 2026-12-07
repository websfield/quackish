# Family-quack cleanup

Signed brief: family-quack cleanup, full lane. Base `a82b6d90c7593ac06330bb04b854b6b2d93a3d63`.

least-confident: greeting and clip offers stay so the shared triage cases do not move, so the public menu is wider than landing pages, AEO, GEO and site audits. The too-hard desk line still uses the published phrase "Too hard. Boss, over to you."

## Phase 1 — review

**Overall: Ready** — Buck-facing copy matches the family-quack voice and quackish-v2 lookups. The public page draws the job menu, the footer, and the example log. Nothing was released.

**Checked:** captions and presets match the word file; banned business terms are absent from the scanned Buck-facing copy; quackish.json version and sha256 are unchanged; the example narrator line stays marked as an example; the public page renders the menu, the footer, and a price question. **Not checked:** an upload to a host.

| Gate | Result | One line |
|------|--------|----------|
| Validation (typecheck/lint/test) | green | `python3 -m unittest discover -s buck/systems/tests` · exit 0 · 48 tests OK; `node buck/systems/tests/test_pages.cjs` · exit 0 · OK: 308 checks; `python3 tools/duck-mcp/test_say.py` · exit 0 · 14 tests OK; `python3 buck/buck.py check` · exit 0; `python3 buck/buck.py preflight` · exit 0 · Ready to upload buck/web/ |
| Public/private split | Ready A | PASS · keywords and price guesses stay out of buck/web/; 1 older note, not this diff |
| Honest record | Ready A | PASS · captions match the word file; the example note stays labelled; 1 older note, not this diff |
| Acceptance criteria | 6/6 | the brief's six scope items, evidenced below |
| Least-confident probe | probed | greeting and clip remain; Boss phrase remains on the too-hard line |
| Reachability | ran the public page | headless Chrome on http://127.0.0.1:8791/ · offers, footer, example log, and the ask box rendered · no script error |
| Fixed without re-review | 0 fixed · 0 refuted | notes only, both marked as predating this change |
| Gate ran | 2 runs · 0 re-runs | public-private-split own run; honest-record own run |
| Gate intensity | lean | public-private split has its own run |

**Top things to fix (in order):** none

### Evidence

- `python3 -m unittest buck.systems.tests.test_buck.FamilyQuack` · exit 1 on the base, then exit 0 after the copy change · MP1 and MB1 failed first, then passed
- `python3 -m unittest discover -s buck/systems/tests` · exit 0 · 48 tests OK
- `node buck/systems/tests/test_pages.cjs` · exit 0 · OK: 308 checks
- `python3 tools/duck-mcp/test_say.py` · exit 0 · 14 tests OK
- `python3 buck/buck.py check` · exit 0
- `python3 buck/buck.py preflight` · exit 0 · Ready to upload the contents of buck/web/
- quackish.json sha256 still `56f127e9cf9a445c18f7fb78ddf1c29c5c0880a366b38004bfca6e3f34757ca3`

### Review log

- public-private-split-reviewer: PASS
- honest-record-reviewer: PASS
