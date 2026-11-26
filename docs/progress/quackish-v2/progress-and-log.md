# Quackish v2

## Phase 1 — vocabulary and pinned notes

The word file is `quackish-v2`: 80 words, family meanings, seven solfège number words. Each number word's id is the solfège name; its tokens are a reserved neutral syllable (`a5 o5 bo5 i5 bi5 u5 bu5`, spare signature `0m.`), taken from that pool in order. They are pinned to C5–B5. `say` and `compose` send `syllable@C5`. The synth and the page voice pin that pitch (level envelope only). The say tool reads `buck/quackish.json` from the checkout and falls back to a copy beside `server.py`.

Paid is the phrase `ke4 ko1`. `ko4` means big and is not earned. `ke4` is still job done.

AEO, GEO, SEO, template, report and audit are not Quackish words.

least-confident: the hidden syllables are the reserved signatures in the order the notes listed them, with the hum left spare — the spec named the signature pool and not the spellings. C4 may be thin under the 300 Hz speaker rolloff; `scale_C5.wav` is the doubled-octave render.

### Evidence

- `python3 -m unittest discover -s buck/systems/tests` · exit 0 · 43 tests, word file sound, 80 unique signatures, note Hz, earned `ke4` / `ke4 ko1`
- `python3 tools/duck-mcp/test_say.py` · exit 0 · notes travel as `a5@C4` on `robot.speak`; `ko4` is sayable; done and paid wait for the human
- `node buck/systems/tests/test_pages.cjs` · exit 0 · 213 checks, manual lexicon matches, pinned Hz ignores mood
- `python3 buck/buck.py check` · exit 0 · 80 words, every word a different sound
- `python3 buck/buck.py preflight` · exit 0 · buck/web ready to upload, nothing uploaded
- `cargo +1.91 test -p sounds --lib` · exit 0 · 71 tests, pinned note stays on its pitch (Rust 1.83 cannot parse edition 2024)
- rendered `/opt/cursor/artifacts/scale_C4.wav` and `scale_C5.wav` · first syllable about 262 Hz and 522 Hz
