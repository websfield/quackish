# Quackish v2

## Phase 1 — vocabulary and pinned notes

The word file is `quackish-v2`: 80 words. Number words are solfège ids spoken as hidden neutral syllables taken from the reserved pool in order (spare `0m.`): `do=a5`, `re=o5`, `mi=bo5`, `fa=i5`, `so=bi5`, `la=u5`, `ti=bu5`, pinned to C5–B5. `say` and `compose` send `syllable@C5`. The synth and the page voice pin that pitch with a level envelope only. No word is longer than three syllables.

The say tool loads the checkout's `buck/quackish.json` when that path exists, otherwise the file beside `server.py`. Either way it refuses the file unless the version and sha256 match the pin in `server.py`, `quackish.py` and `quack.js`. A stale v1 copy is refused even when the repo file is absent.

Paid is the phrase `ke4 ko1`. `ko4` means big and is not earned. `ke4` is still job done.

AEO, GEO, SEO, template, report and audit are not Quackish words.

least-confident: the hidden syllables were chosen from the reserved pool in order; the spec named the pool and not the spellings.

### Review

quackreviewer (duckChat), on the C5–B5 revision: four findings and two nits. Fixed in the follow-up commit. quackreviewer APPROVED PR #1 at b8e9ad9, merged 27 Nov 2026 as 672944e.

- compose pins notes inside a phrase, not only a single word (`lots_lots`, `paid_saved` in cases.json, checked by the Python, page and say tests)
- the server refuses a words file whose version or sha256 is not the pin, including a stale beside-copy with no repo file
- every word is at most three syllables; `LONGEST_WORD` is the integer 3 in Python, JavaScript and the server
- `a5@C5.` is a note plus a stop in Python, JavaScript and Rust; `a5@523.25` keeps the decimal
- `sounds/src/speak.rs`, `stream.rs` and `main.rs` are listed in `UPSTREAM-CHANGES.md`

### Evidence

- `python3 -m unittest discover -s buck/systems/tests` · exit 0
- `python3 tools/duck-mcp/test_say.py` · exit 0
- `node buck/systems/tests/test_pages.cjs` · exit 0
- `python3 buck/buck.py check` · exit 0
- `python3 buck/buck.py preflight` · exit 0
- `cargo +1.91 test -p sounds --lib` · exit 0
- `cargo +1.91 fmt --all --check` · exit 0
