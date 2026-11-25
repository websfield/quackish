'use strict';
// Field metrics for one phase, computed from the record and git — never counted by hand.
// Read-only: reads the record, runs `git log` / `git status` / `git rev-parse` with --no-optional-locks.
//   node .claude/scripts/field-metrics.js docs/progress/<feature>/progress-and-log.md <phase>
// Prints two lines; paste each value into that phase's column of the record's `## Field metrics`:
//   Docs per phase: <n>[ · <paths>]                             or  Docs per phase: unknown (<why>)
//   Reviewer runs: <runs> · <extra> extra[ · extra: <who (round r)>]  or  Reviewer runs: unknown (<why>)
// Always exits 0: a value it cannot compute is written as `unknown`, never estimated.
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

// Markdown emphasis is stripped at a cell's edges only: a path such as docs/progress/f/design_notes.md keeps its `_`.
const cells = (row) => row.replace(/^\s*\|/, '').replace(/\|\s*$/, '').split('|').map((c) => c.trim().replace(/^[*_`]+|[*_`]+$/g, '').trim());
const phaseOf = (cell) => ((cell || '').match(/\d+(?:\.\d+)?/) || (cell || '').match(/[a-z][\w.-]*/i) || [''])[0].toLowerCase();

// The rows of the markdown table under the first heading matching `title`, header first.
function table(text, title) {
  const heading = new RegExp('^#{1,6}\\s*' + title + '\\b.*$', 'im').exec(text);
  if (!heading) return null;
  const rest = text.slice(heading.index + heading[0].length);
  const next = /^#{1,6}\s/m.exec(rest);
  return rest.slice(0, next ? next.index : undefined).split('\n').filter((l) => /^\s*\|/.test(l)).map(cells)
    .filter((row) => !row.every((c) => /^:?-{2,}:?$/.test(c)));
}

// Reviewer runs — review-phase.md Step 6. Identity is the full Reviewer cell (two paths reviewed by the
// same agent are two runs). Required: a reviewer's first run in the phase; the first run of a later gate,
// which the writer marks with Notes starting `new gate` (canon §5: only work answering none of the earlier
// gate's findings starts one — a newer snapshot, a resume or /review-phase never does by itself); the one
// `re-run: BLOCK open` / `High open` / `disputed` / `not carried` per gate; anything the person asked
// for. Everything else is extra. The stated reason is trusted as written.
function reviewerRuns(text, phase) {
  const rows = table(text, 'Review log');
  if (!rows || !rows.length) return 'unknown (no `## Review log` table)';
  const col = (name) => rows[0].findIndex((c) => new RegExp('^' + name, 'i').test(c));
  const [phaseAt, roundAt, whoAt, verdictAt, notesAt] = ['phase', 'round', 'reviewer', 'verdict', 'notes'].map(col);
  if (phaseAt < 0 || whoAt < 0) return 'unknown (the Review log has no Phase or Reviewer column)';
  const count = new Map(), gates = new Map(), place = new Map(), reran = new Set(), extras = [];
  let runs = 0;
  for (const row of rows.slice(1)) {
    const cell = row[whoAt] || '';
    // Not a run: another phase, a `–` / `—` marker in Reviewer, a prose row with no verdict, or the advisory Codex
    // cross-check (its FAIL / skipped rows belong to the card's Gate-ran cell, review-phase.md Step 6).
    if (phaseOf(row[phaseAt]) !== phase || !/[a-z]/i.test(cell) || /codex/i.test(cell)
      || (verdictAt >= 0 && !/\b(pass|needs changes|block|ready|almost|not yet|approved?)\b/i.test(row[verdictAt] || ''))) continue;
    const who = cell.toLowerCase();
    const notes = (notesAt >= 0 ? row[notesAt] || '' : '').toLowerCase();
    const n = (count.get(who) || 0) + 1;
    const stated = parseInt(roundAt >= 0 ? row[roundAt] : '', 10);
    count.set(who, n); runs++;
    // A marked new gate counts unless its Round says 2 or later; with no Round (no column, or `–`), a run's
    // round is its place in its own gate, so a new gate's re-run is round 2 again.
    const newGate = n === 1 || (/^new gate\b/.test(notes) && !(stated > 1));
    if (newGate) gates.set(who, (gates.get(who) || 0) + 1);
    place.set(who, newGate ? 1 : (place.get(who) || 0) + 1);
    const round = stated || place.get(who);
    const gate = who + '#' + (gates.get(who) || 1);
    let required = notes.startsWith('person asked') || n === 1 || newGate;
    if (!required && round === 2 && /^re-run: (block open|high open|disputed|not carried)/.test(notes) && !reran.has(gate)) required = reran.add(gate);
    if (!required) extras.push(`${cell} (round ${round})`);
  }
  return `${runs} · ${extras.length} extra` + (extras.length ? ` · extra: ${extras.join(', ')}` : '');
}

// Docs per phase — new files under this feature's docs/progress/<feature>/ folder since the phase's `started`
// line, minus the record itself and any path an earlier phase's column already names. Uncommitted files count
// (the pack does not commit unless asked); `--ignored` because some projects gitignore docs/. The walk is scoped to
// the feature folder (2.8.0): one field target's docs/ held 32,822 files and the all-of-docs/ walk printed 424
// unrelated paths for every phase.
function docsPerPhase(text, record, phase) {
  const heading = new RegExp('^##\\s*Phase\\s+' + phase.replace('.', '\\.') + '\\b(?![^\\n]*[—-]\\s*review\\s*$)[^\\n]*$', 'im').exec(text);
  if (!heading) return `unknown (no \`## Phase ${phase}\` section)`;
  const body = text.slice(heading.index + heading[0].length).split(/^##\s/m)[0];
  const stamp = /started\s*`?(\d{4}-\d{2}-\d{2})(?:[ T](\d{2}:\d{2}))?/.exec(body);
  if (!stamp) return `unknown (no \`started <YYYY-MM-DD HH:MM>\` line in Phase ${phase})`;
  const started = `${stamp[1]} ${stamp[2] || '00:00'}`;  // local time, for git and for file times alike
  const since = new Date(started.replace(' ', 'T'));
  const git = (args, cwd) => execFileSync('git', ['--no-optional-locks', '-c', 'core.quotepath=off', ...args], { cwd, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] });
  // The project root is the folder holding the record's docs/ (a pack installed in a monorepo subfolder
  // has its own docs/); git prints paths from the repository top, so strip the project's prefix.
  const resolved = path.resolve(record), at = resolved.split(path.sep).lastIndexOf('docs');
  const root = at > 0 ? resolved.split(path.sep).slice(0, at).join(path.sep) || path.sep : path.dirname(resolved);
  let top, prefix;
  try { top = git(['rev-parse', '--show-toplevel'], root).trim(); prefix = git(['rev-parse', '--show-prefix'], root).trim(); } catch (error) { return 'unknown (not a git repository, or git is unavailable)'; }
  const mine = (file) => (file.startsWith(prefix) ? file.slice(prefix.length) : null);
  // Only this feature's folder is walked: the record's own directory, relative to the project root.
  const folder = path.relative(root, path.dirname(resolved)).split(path.sep).join('/') || '.';
  const found = new Set(git(['log', `--since=${started}`, '--diff-filter=A', '--name-only', '--format=', '--', folder], root).split('\n').map(mine).filter(Boolean));
  const status = git(['status', '--porcelain', '-z', '--untracked-files=all', '--ignored', '--', folder], root).split('\0');
  for (let i = 0; i < status.length; i++) {
    const [code, file] = [status[i].slice(0, 2), mine(status[i].slice(3))];
    if (code[0] === 'R' || code[0] === 'C') i++;  // -z puts a rename's source path in the next field
    if (!file || !(code === '??' || code === '!!' || code[0] === 'A')) continue;
    try { if (fs.statSync(path.join(root, file)).mtime >= since) found.add(file); } catch (error) { /* vanished: not counted */ }
  }
  const metrics = table(text, 'Field metrics') || [];
  // Every path an earlier phase's column lists (its `N · a, b` cell split into paths); a bare count lists none.
  const earlier = new Set(metrics.length ? (metrics.find((r) => /^docs per phase/i.test(r[0] || '')) || [])
    .filter((c, i) => i > 0 && phaseOf(metrics[0][i]) !== phase)
    .flatMap((c) => c.replace(/^\s*\d+\s*·\s*/, '').split(/,\s*/).map((p) => p.trim()).filter((p) => p && !/^\d+$/.test(p) && !/^unknown\b/i.test(p))) : []);
  const paths = [...found].sort().filter((f) => !/^docs\/(plans|progress\/audit)\//.test(f)
    && !/progress-and-log\.md$/.test(f) && !/^docs\/progress\/[^/]*-(codebase-review|audit)\.md$/.test(f)
    && f !== 'docs/progress/entry-baseline.md' && !earlier.has(f));
  return String(paths.length) + (paths.length ? ` · ${paths.join(', ')}` : '');
}

function main(record, phaseArg) {
  if (!record || !phaseArg) return console.log('Docs per phase: unknown (usage: field-metrics.js <record> <phase>)\nReviewer runs: unknown (usage: field-metrics.js <record> <phase>)');
  let text;
  try { text = fs.readFileSync(path.resolve(record), 'utf8').replace(/\r\n/g, '\n').replace(/```[\s\S]*?(?:```|$)/g, ''); } catch (error) {
    return console.log(`Docs per phase: unknown (cannot read ${record})\nReviewer runs: unknown (cannot read ${record})`);
  }
  const phase = phaseOf(phaseArg);
  const safe = (fn) => { try { return fn(); } catch (error) { return `unknown (${error.message.split('\n')[0]})`; } };
  console.log(`Docs per phase: ${safe(() => docsPerPhase(text, record, phase))}`);
  console.log(`Reviewer runs: ${safe(() => reviewerRuns(text, phase))}`);
}

if (require.main === module) main(process.argv[2], process.argv[3]);
module.exports = { reviewerRuns, docsPerPhase };
