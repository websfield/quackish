// Run with:  node buck/systems/tests/test_pages.cjs
// Holds the browser's copy of the rules (web/assets/quack.js) to the same cases as the Python tools,
// and checks that the manual's own word list still agrees with the one word file.
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const assert = require("assert");

const buck = path.resolve(__dirname, "..", "..");
const Quack = require(path.join(buck, "web", "assets", "quack.js"));
const read = (name) => JSON.parse(fs.readFileSync(path.join(buck, name), "utf8"));
const cases = read("systems/tests/cases.json");
const words = Quack.words(read("quackish.json"));
const card = read("ratecard.json");
const brain = read("brain.json");
let checked = 0;
const same = (got, want, what) => { assert.deepStrictEqual(got, want, what); checked += 1; };

for (const [line, text] of cases.caption) same(words.caption(line), text, `caption ${line}`);
for (const [line, sig] of cases.signature) same(Quack.signature(line), sig, `signature ${line}`);
for (const [line, shown] of cases.show) same(words.show(line), shown, `show ${line}`);
for (const line of cases.not_quackish) { assert.throws(() => words.caption(line), `caption should refuse ${line}`); checked += 1; }
for (const [line, level, ok] of cases.allowed) same(words.allowed(line, level) === null, ok, `${line} at level ${level}`);
for (const [text, pattern, hit] of cases.matches) same(Quack.matches(text, pattern), hit, `${pattern} in ${text}`);
for (const c of cases.triage) {
  const got = Quack.triage(c.text, card);
  same([got.decision, got.offer], [c.decision, c.offer], `triage ${c.text}`);
}
for (const c of cases.brain) {
  const got = Quack.think(c.text, brain, c.level, c.taught || []);
  same([got.intent, got.say], [c.intent, c.say], `brain "${c.text}" at level ${c.level}`);
}
same(words.allowed("he1 ma1", 0, ["thanks"]), null, "a taught phrase is allowed early");
same(words.available(0, ["thanks"]).phrases.length, 5, "a taught phrase is listed");
same(words.compose(["done", ",", "paid", ",", "wu1_lo1", "!"]), "ke4 , ke4 ko1 , wu1 lo1 !", "compose");
same(words.compose(["do", "re", "ti"]), "a5@C5 o5@D5 bu5@B5", "compose notes");
for (const [ids, line] of cases.compose) same(words.compose(ids), line, `compose ${ids}`);
same(Quack.LONGEST_WORD, cases.longest_word, "three-syllable cap");
const wordBytes = fs.readFileSync(path.join(buck, "quackish.json"));
same(Quack.WORDS_VERSION, words.data.version, "pinned word-file version");
same(Quack.WORDS_SHA256, crypto.createHash("sha256").update(wordBytes).digest("hex"), "pinned word-file hash");
for (const w of words.data.words) {
  assert.ok(w.tokens.split(/\s+/).length <= cases.longest_word, `${w.id} is longer than ${cases.longest_word}`);
  checked += 1;
}
same(new Set(words.data.words.map((w) => Quack.signature(w.tokens))).size, 80, "80 different sounds");
same(words.data.words.filter((w) => w.kind === "root").length, 40, "40 root words");
for (const [id, tokens, note, hz, sig] of cases.notes) {
  const w = words.byId.get(id);
  same([w.tokens, w.note, w.hz], [tokens, note, hz], `note ${id}`);
  same(Quack.signature(`${tokens}@${note}`), sig, `annotated ${id}`);
  same(Quack.Voice.frequencies(`${tokens}@${note}`, "happy")[0], hz, `happy pin ${id}`);
  same(Quack.Voice.frequencies(`${tokens}@${note}`, "sad")[0], hz, `sad pin ${id}`);
}
assert.ok(Quack.Voice.frequencies("ga1", "happy")[0] > Quack.Voice.frequencies("ga1", "sad")[0], "mood still moves an ordinary quack");
checked += 1;
assert.ok(Quack.glyph("ke4 , wu1 lo1 !", words).includes("q-word"), "a two-quack word is drawn as one");

// The manual keeps its own copy of the word list. It must say what the word file says.
const manual = path.resolve(buck, "..", "site", "content", "duck-builder.html");
if (fs.existsSync(manual)) {
  const html = fs.readFileSync(manual, "utf8");
  const block = html.slice(html.indexOf("/* LEXICON-BEGIN"), html.indexOf("/* LEXICON-END */"));
  const { WORDS: theirs, STARTING, EVERYDAY } = new Function(`${block}; return { WORDS, STARTING, EVERYDAY };`)();
  const level = (n) => words.data.phrases.filter((p) => p.level <= n).map((p) => p.tokens);
  same(STARTING, level(0), "the manual's four starting phrases");
  same(EVERYDAY, level(2), "the manual's thirteen everyday phrases");
  same(theirs.length, words.data.words.length, "the manual has the same number of words");
  for (const w of theirs) {
    const ours = words.byTokens.get(w.q);
    assert.ok(ours, `the manual's ${w.q} is missing from the word file`);
    same(ours.en, w.en, `meaning of ${w.q}`);
  }
  // Prose captions on the manual are lookups too, not a second word list.
  const marks = Object.fromEntries(words.data.shapes.map((s) => [s.mark, String(s.tone)]));
  marks["·"] = "5";
  const tokensFromShown = (shown) => shown.trim().split(/\s+/).map((p) => {
    if ([",", ".", "?", "!"].includes(p)) return p;
    const chars = [...p];
    const mark = chars[chars.length - 1];
    assert.ok(marks[mark], `manual quack ${p} has no tone mark`);
    return chars.slice(0, -1).join("") + marks[mark];
  }).join(" ");
  const prose = [...html.matchAll(/<span class="q">([^<]+)<\/span>[^<]{0,40}(?:is|means) “([^”]+)”/g)];
  same(prose.length, 6, "the manual's prose captions");
  for (const [, shown, meaning] of prose) same(words.caption(tokensFromShown(shown)), meaning, `manual caption ${shown}`);
  assert.ok(!html.includes("Pay me, please?"), "the manual does not invent a pay-me caption");
  checked += 1;
}
console.log(`OK: ${checked} checks`);
