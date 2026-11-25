const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { makePersona, phrase, advanceStory, startingStory, chapters } = require('./guide/logic.js');
const html = fs.readFileSync(__dirname + '/content/duck-workshop.html', 'utf8');
const words = [...html.matchAll(/<div class="word-card"><dt>(.*?)<\/dt><dd>(.*?)<\/dd><\/div>/g)].map((m) => ({ word: m[1], meaning: m[2] }));

test('the language has 72 unique entries and includes all grammar markers', () => {
  assert.equal(words.length, 72);
  assert.equal(new Set(words.map(w => w.word)).size, 72);
  for (const marker of ['quarck', 'wika', 'nenu', 'ka', 'pa', 'va', 'lili']) {
    assert.ok(words.some(w => w.word === marker), marker);
  }
});
test('persona uses supported fields and includes the complete lexicon with real newlines', () => {
  const persona = makePersona({name: 'Pip', dream: 'a repair shop', firstStep: 'fix a lamp', temperament: 'patient', flaw: 'takes on too much', pronunciation: 'pip', lively: 0.6, talkative: 0.4}, words);
  const supported = JSON.parse(fs.readFileSync(__dirname + '/../tools/persona/example.json', 'utf8'));
  for (const key of Object.keys(persona)) assert.ok(key in supported, key);
  assert.ok(persona.character.includes('takes on too much'));
  assert.ok(persona.express_style.includes('\n'));
  assert.ok(!persona.express_style.includes('\\n'));
  for (const {word} of words) assert.ok(persona.express_style.includes(word + ' = '));
  assert.deepEqual(JSON.parse(JSON.stringify(persona) + '\n'), persona);
});
test('phrases preserve tense, negation and question meaning', () => {
  assert.deepEqual(phrase('kwak', 'savi', 'paku', 'present', false, false), {duck:'Kwak savi paku.', english:'I save coins.'});
  assert.deepEqual(phrase('wika', 'beka', 'kavo', 'future', true, true), {duck:'Wika va nenu beka kavo ka?', english:'Will we not build a company?'});
  assert.equal(phrase('pip', 'hama', 'ruru', 'past', false, false).english, 'You helped a friend.');
});
test('story choices apply once per chapter and stop at the ending', () => {
  let state = startingStory();
  for (const chapter of chapters) state = advanceStory(state, 0);
  assert.equal(state.chapter, chapters.length);
  assert.ok(state.coins >= 30);
  assert.equal(state.history.length, chapters.length);
  assert.deepEqual(advanceStory(state, 0), state);
  assert.deepEqual(advanceStory(startingStory(), 99), startingStory());
});
