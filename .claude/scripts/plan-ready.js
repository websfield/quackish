'use strict';
// Is this master plan reviewed and READY to build? Reads the plan's "Plan Review Log" table and
// judges its NEWEST verdict row (the last row, or the first in a newest-first table). A READY row whose
// Reviewed ref holds `sha256:<hex>` is bound to the plan's content: it counts only while the master plan
// (its Plan Review Log and any table column headed Status left out) and every <feature>-phase-*.md beside
// it still hash to that value. Read-only; fs, path and crypto only; never runs anything.
//   node .claude/scripts/plan-ready.js docs/plans/<feature>-master-plan.md
//   node .claude/scripts/plan-ready.js --hash docs/plans/<feature>-master-plan.md   sha256:<16 hex> (the READY row's Reviewed ref)
// Prints one line whose first word is the contract:
//   READY: ...        exit 0   newest verdict cell is exactly READY (emphasis and case aside)
//   NOT READY: ...    exit 1   newest verdict cell is anything else (NOT READY, STALE, BLOCK, "ready after fixes", a missing cell), no log, no Verdict column, empty table
//   UNCHECKED: ...    exit 0   no argument, file missing or unreadable (fail-open: read the log yourself)
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const out = (line, code) => { process.stdout.write(line + '\n'); process.exitCode = code; };
const cells = (row) => row.replace(/^\s*\|/, '').replace(/\|\s*$/, '').split('|').map((c) => c.replace(/[*_`]/g, '').trim());
// Bookkeeping, not a decision: an empty or dash cell, or a "→ fixes applied" note that names no verdict.
// An allow-list: any other arrow note ("→ Not yet", "→ Almost") is a decision, so it is NOT READY.
const BOOKKEEPING = /^(?:[-–—]*|(?:→|->)\s*fix(?:es|ed)?\b(?!.*\b(?:READY|STALE|PENDING|BLOCK|NEEDS\s+CHANGES|PASS|NOT\s+YET|ALMOST|FAIL\w*|REJECT\w*)\b).*)$/i;

// Examples never count: HTML comments, backtick or tilde fences (closed only by the same character, at
// least as long; an unclosed fence hides the rest), block quotes and indented code — session-start.js's rule.
function liveText(text) {
  let fence = null;
  return text.replace(/\r\n/g, '\n').replace(/<!--[\s\S]*?(?:-->|$)/g, '').split('\n').map((line) => {
    const marker = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
    if (marker) {
      if (!fence) fence = marker[1];
      else if (fence[0] === marker[1][0] && marker[1].length >= fence.length && !marker[2].trim()) fence = null;
      return '';
    }
    return fence || /^(?:\s*>| {4}|\t)/.test(line) ? '' : line;
  }).join('\n');
}

const LOG_HEADING = /^#{1,6}\s*[*_]*Plan[ -]?review[ -]?log\b.*$/im;

// What the plan review approved: the master plan without its review log (to the next heading of the same or a
// higher level), plus each phase plan beside it. Table rows are hashed cell by cell — padding and outer pipes
// ignored, so a formatter re-aligning a table changes nothing — with any column headed Status left out (the
// build lanes flip Status cells as phases land). Only a cell's outer emphasis is markup (user_id stays content).
function planHash(file) {
  const normalise = (text) => {
    const lines = text.split('\n'), separator = /^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)+\|?\s*$/;
    const row = (line) => line.replace(/^\s*\|/, '').replace(/\|\s*$/, '').split('|').map((c) => c.trim());
    let at = null; // null: outside a table; -1: this table has no Status column
    return lines.map((line, i) => {
      if (!line.includes('|') || (at === null && !/^\s*\|/.test(line) && !separator.test(lines[i + 1] || ''))) { at = null; return line; }
      const cellsOf = row(line);
      if (at === null) at = cellsOf.findIndex((cell) => /^status$/i.test(cell.replace(/^[*_`]+|[*_`]+$/g, '')));
      return cellsOf.filter((_, k) => k !== at).map((cell) => (/^:?-+:?$/.test(cell) ? '-' : cell)).join('|');
    }).join('\n');
  };
  let master = fs.readFileSync(path.resolve(file), 'utf8').replace(/\r\n/g, '\n');
  const heading = LOG_HEADING.exec(master);
  if (heading) {
    const level = /^#+/.exec(heading[0])[0].length;
    const rest = master.slice(heading.index + heading[0].length);
    const next = new RegExp(`^#{1,${level}}\\s`, 'm').exec(rest);
    master = master.slice(0, heading.index) + (next ? rest.slice(next.index) : '');
  }
  const dir = path.dirname(path.resolve(file));
  const feature = path.basename(file).replace(/-master-plan\.md$/i, '');
  const hash = crypto.createHash('sha256').update(normalise(master));
  for (const name of fs.readdirSync(dir).filter((n) => n.startsWith(`${feature}-phase-`) && n.endsWith('.md')).sort()) {
    hash.update(`\n# ${name}\n`).update(fs.readFileSync(path.join(dir, name), 'utf8').replace(/\r\n/g, '\n'));
  }
  return `sha256:${hash.digest('hex').slice(0, 16)}`;
}

function check(file) {
  if (!file) return out('UNCHECKED: no plan path given.', 0);
  let text;
  try { text = fs.readFileSync(path.resolve(file), 'utf8'); } catch (error) { return out(`UNCHECKED: cannot read ${file} (${error.code || error.message}).`, 0); }
  text = liveText(text);
  const heading = /^#{1,6}\s*[*_]*Plan[ -]?review[ -]?log\b.*$/im.exec(text);
  if (!heading) return out(`NOT READY: no Plan Review Log in ${file}.`, 1);
  const rest = text.slice(heading.index + heading[0].length);
  const next = /^#{1,6}\s/m.exec(rest);
  const rows = rest.slice(0, next ? next.index : undefined).split('\n').filter((line) => /^\s*\|/.test(line));
  if (!rows.length) return out('NOT READY: Plan Review Log has no table.', 1);
  const header = cells(rows[0]);
  const verdictAt = header.findIndex((cell) => /^verdict/i.test(cell));
  if (verdictAt < 0) return out('NOT READY: Plan Review Log has no Verdict column.', 1);
  const col = (name) => header.findIndex((cell) => new RegExp('^' + name, 'i').test(cell));
  const roundAt = col('round'), reviewerAt = col('reviewer'), dateAt = col('date'), refAt = col('reviewed');
  const verdicts = rows.slice(1).map(cells)
    .filter((row) => !row.every((cell) => /^:?-+:?$/.test(cell)))
    .map((row, index) => ({ row, index, verdict: row.length > verdictAt ? row[verdictAt] : null }))
    .filter(({ verdict }) => verdict === null || !BOOKKEEPING.test(verdict));
  if (!verdicts.length) return out('NOT READY: no plan-review run recorded.', 1);
  // Newest-first table — every row's Date never rises down the table and falls at least once, or, with
  // one date or none, every row's Round does: judge the first row; otherwise the last. Direction only,
  // never round ranking; a row with no date or no round (a STALE marker) keeps append order.
  const falls = (vals) => vals.length > 1 && !vals.some((v) => v === '' || Number.isNaN(v))
    && vals.every((v, i) => i === 0 || v <= vals[i - 1]) && vals[0] > vals[vals.length - 1];
  // Dates compare only as zero-padded YYYY-MM-DD (date part); any other shape keeps append order.
  const day = (cell) => { const m = /^(\d{4})-(\d{1,2})-(\d{1,2})\b/.exec(cell || ''); return m ? `${m[1]}-${m[2].padStart(2, '0')}-${m[3].padStart(2, '0')}` : ''; };
  const dates = verdicts.map(({ row }) => (dateAt >= 0 ? day(row[dateAt]) : ''));
  const rounds = verdicts.map(({ row }) => (roundAt >= 0 && /^\d/.test(row[roundAt] || '') ? parseFloat(row[roundAt]) : NaN));
  const newestFirst = falls(dates) || (new Set(dates).size === 1 && falls(rounds));
  // Append order was chosen, yet the rows that do carry a date (or, on one date, a round) fall from top to
  // bottom: some row without one broke the newest-first test, so which row is newest cannot be told.
  const known = (vals) => vals.filter((v) => v !== '' && !Number.isNaN(v));
  const fallsEnds = (vals) => vals.length > 1 && vals[0] > vals[vals.length - 1];
  const unclear = !newestFirst && (fallsEnds(known(dates)) || (new Set(known(dates)).size <= 1 && fallsEnds(known(rounds))));
  const last = verdicts[newestFirst ? 0 : verdicts.length - 1];
  const where = `round ${roundAt >= 0 && last.row[roundAt] ? last.row[roundAt] : last.index + 1}`
    + (reviewerAt >= 0 && last.row[reviewerAt] ? ` · ${last.row[reviewerAt]}` : '')
    + (dateAt >= 0 && last.row[dateAt] ? ` · ${last.row[dateAt]}` : '');
  if (unclear) return out(`NOT READY: cannot tell which review row is newest (dates or rounds run newest-first, but some row lacks one, or a date is out of order); keep rows newest last, then re-run.`, 1);
  if (last.verdict === null) return out(`NOT READY: the newest review row has no Verdict cell; check its | separators (${where}).`, 1);
  if (!/^READY$/i.test(last.verdict)) return out(`NOT READY: newest verdict "${last.verdict}" (${where}); only a Verdict cell that says exactly READY counts.`, 1);
  const bound = refAt >= 0 && /sha256:([0-9a-f]{16,64})/i.exec(last.row[refAt] || '');
  if (bound && !planHash(file).slice(7).startsWith(bound[1].toLowerCase().slice(0, 16)))
    return out(`NOT READY: the plan changed since its READY review (${where}); append a STALE row and re-run the plan review.`, 1);
  return out(`READY: ${where}`, 0);
}

if (require.main === module) {
  try {
    if (process.argv[2] === '--hash') {
      try { out(planHash(process.argv[3] || ''), 0); } catch (error) { out(`UNCHECKED: cannot read ${process.argv[3] || '(no plan path given)'} (${error.code || error.message}).`, 0); }
    } else check(process.argv[2]);
  } catch (error) { out(`UNCHECKED: ${error.message}`, 0); }
}
module.exports = { check, planHash };
