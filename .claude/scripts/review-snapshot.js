'use strict';
// Record the working tree as a review snapshot, list what changed since one, or write the review target
// between two (canon §2, and review-phase.md Step 1's carry-over check). It never touches your files,
// index, stash or refs: it writes git objects, through a temporary index seeded from yours, and --diff
// writes one file under .claude/review-target/, a folder whose own .gitignore hides it from git (so from
// git status and from every later snapshot) and that a reviewer with only Read can open. Files there older
// than two weeks are removed when a new one is written. Not
// recorded: ignored files, and edits git is told not to look at (assume-unchanged / skip-worktree).
// Submodule and nested-repository changes are reported whole. Paths are relative to where you run it (the
// project root). Unreferenced snapshots survive git's gc grace period (two weeks by default).
//   node .claude/scripts/review-snapshot.js                          SNAPSHOT: <hash>   (the Reviewed ref)
//   node .claude/scripts/review-snapshot.js --since <hash>           CHANGED: … then one line per path, or UNCHANGED: …
//   node .claude/scripts/review-snapshot.js --diff <start> <end>     DIFF: <file> · FILES: <n>   (the review target)
//   node .claude/scripts/review-snapshot.js --checkpoint "<name>"    SAVED: <hash> · CLEAN: <short> · UNSAVED: <why>
// --since also takes <start>..<end> and uses <end>. First word is the contract. UNCHECKED: <why> when git,
// the repository or a snapshot is unavailable (a text ref, a moving name such as HEAD, or a snapshot git has
// since pruned) — then nothing carries over and no review target exists. Always exits 0.
// The one exception to "never touches your stash or refs": --checkpoint (implement.md Step 2, run only under
// the person's recorded `Checkpoints: on`) stores one named `git stash list` entry, built like
// `git stash push --include-untracked` but without touching a file or your index, so
// `git stash apply --index <hash>` restores it. Like git stash it skips ignored files, nested repositories
// and a submodule's own edits (it names the ones it sees as NOT CAPTURED, relative to the repository top); a
// submodule moved to another commit but not staged is not detected, and an intent-to-add file (`git add -N`)
// comes back fully staged on restore.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const out = (line) => process.stdout.write(line + '\n');
const IDENTITY = { GIT_AUTHOR_NAME: 'claude-jig', GIT_AUTHOR_EMAIL: 'claude-jig@localhost', GIT_COMMITTER_NAME: 'claude-jig', GIT_COMMITTER_EMAIL: 'claude-jig@localhost' };
// A split index would make the temporary index write (and expire) shared-index files next to yours.
const git = (args, env = {}, cwd = process.cwd(), encoding = 'utf8', input) => execFileSync('git', ['--no-optional-locks', '-c', 'core.quotePath=false', '-c', 'core.splitIndex=false', ...args],
  { cwd, encoding, input, env: { ...process.env, ...env }, stdio: [input === undefined ? 'ignore' : 'pipe', 'pipe', 'pipe'], maxBuffer: 256 * 1024 * 1024 });

// A temporary copy of your index (git's same-second change detection kept honest); removed after use.
function withIndexCopy(work) {
  const index = path.resolve(git(['rev-parse', '--git-path', 'index']).trim());
  const temp = path.join(os.tmpdir(), `claude-jig-snapshot-${process.pid}-${Date.now()}.index`);
  try {
    if (fs.existsSync(index)) {
      fs.copyFileSync(index, temp);
      const stat = fs.statSync(index);
      fs.utimesSync(temp, stat.atime, stat.mtime);
    }
    return work({ GIT_INDEX_FILE: temp });
  } finally {
    try { fs.unlinkSync(temp); } catch (_) { /* already gone */ }
  }
}

function snapshot() {
  return withIndexCopy((env) => {
    git(['add', '-A', '--', ':/'], env);
    const tree = git(['write-tree'], env).trim();
    let parent = [];
    try { parent = ['-p', git(['rev-parse', '--verify', '-q', 'HEAD^{commit}']).trim()]; } catch (_) { /* no commits yet */ }
    return git(['commit-tree', tree, ...parent, '-m', 'claude-jig review snapshot'], IDENTITY).trim();
  });
}

// The opt-in phase checkpoint: parents HEAD, the index, the untracked files — `git stash push -u`'s layout.
function checkpoint(name) {
  let top;
  try { top = git(['rev-parse', '--show-toplevel']).trim(); } catch (error) {
    if (error.code === 'ENOENT') throw error; // git itself is missing: the caller says so
    return out('UNSAVED: this folder is not inside a git work tree.');
  }
  const at = (args, env = {}, input) => git(args, { ...IDENTITY, ...env }, top, 'utf8', input);
  let head;
  try { head = at(['rev-parse', '--verify', '-q', 'HEAD^{commit}']).trim(); } catch (_) { return out('UNSAVED: this repository has no commit yet, so there is nothing to anchor a checkpoint to.'); }
  const unmerged = [...new Set(at(['ls-files', '-u', '-z']).split('\0').filter(Boolean).map((e) => e.slice(e.indexOf('\t') + 1)))];
  if (unmerged.length) return out(`UNSAVED: unresolved merge conflicts in ${unmerged.join(', ')}.`);
  const others = at(['ls-files', '--others', '--exclude-standard', '-z']).split('\0').filter(Boolean);
  const untracked = others.filter((f) => !f.endsWith('/'));
  const skipped = [...others.filter((f) => f.endsWith('/')), ...dirtyGitlinks('HEAD')];
  const note = skipped.length ? ` · NOT CAPTURED: ${skipped.join(', ')} (nested repository or submodule)` : '';
  // Both trees come from a copy of your index, so the index file itself is never rewritten.
  const [indexTree, worktreeTree] = withIndexCopy((env) => {
    const staged = at(['write-tree'], env).trim();
    at(['add', '-u', '--', ':/'], env);
    return [staged, at(['write-tree'], env).trim()];
  });
  const headTree = at(['rev-parse', 'HEAD^{tree}']).trim();
  if (indexTree === headTree && worktreeTree === headTree && !untracked.length) return out(`CLEAN: ${head.slice(0, 7)}${note}`);
  const parents = ['-p', head, '-p', at(['commit-tree', indexTree, '-p', head, '-m', `index on ${name}`]).trim()];
  if (untracked.length) {
    const temp = path.join(os.tmpdir(), `claude-jig-checkpoint-${process.pid}-${Date.now()}.index`);
    try {
      at(['update-index', '--add', '-z', '--stdin'], { GIT_INDEX_FILE: temp }, untracked.join('\0') + '\0');
      parents.push('-p', at(['commit-tree', at(['write-tree'], { GIT_INDEX_FILE: temp }).trim(), '-m', `untracked files on ${name}`]).trim());
    } finally {
      try { fs.unlinkSync(temp); } catch (_) { /* already gone */ }
    }
  }
  const entry = at(['commit-tree', worktreeTree, ...parents, '-m', name]).trim();
  at(['stash', 'store', '-m', name, entry]);
  out(`SAVED: ${entry}${note}`);
}

// New-side line ranges of each -U0 hunk; a pure deletion (+s,0) sits between lines s and s+1.
function ranges(diff) {
  return [...diff.matchAll(/^@@ -\d+(?:,\d+)? \+(\d+)(?:,(\d+))? @@/gm)].map(([, start, count]) => {
    const s = Number(start), c = count === undefined ? 1 : Number(count);
    if (c === 0) return s === 0 ? '1' : `${s}-${s + 1}`;
    return c === 1 ? `${s}` : `${s}-${s + c - 1}`;
  });
}

// Gitlinks (submodules, nested repositories) record only a commit, so their working trees are checked apart.
function dirtyGitlinks(now) {
  const top = git(['rev-parse', '--show-toplevel']).trim();
  return git(['ls-tree', '-r', '-z', '--full-tree', now]).split('\0').filter((e) => e.startsWith('160000 '))
    .map((e) => e.slice(e.indexOf('\t') + 1)).filter((link) => {
      if (!fs.existsSync(path.join(top, link, '.git'))) return false; // not checked out: git status there would report this repository
      try { return git(['status', '--porcelain', '--untracked-files=all'], {}, path.join(top, link)).trim() !== ''; } catch (_) { return true; }
    });
}

const FLAGS = ['--no-renames', '--no-ext-diff', '--no-textconv', '--no-color', '--relative'];

// A snapshot hash resolved to its commit, or null with the UNCHECKED reason already printed.
function resolve(ref, consequence) {
  if (!/^[0-9a-f]{7,64}$/i.test(ref)) { out(`UNCHECKED: "${ref}" is not a snapshot hash (a text ref or a moving name such as HEAD); ${consequence}.`); return null; }
  try { return git(['rev-parse', '--verify', '-q', `${ref}^{commit}`]).trim(); } catch (_) {
    out(`UNCHECKED: snapshot "${ref}" does not resolve to a commit (pruned, or from another repository); ${consequence}.`);
    return null;
  }
}

// The review target: everything between the phase's start snapshot and the frozen one, new files included.
function diff(start, end) {
  const from = resolve(start, 'no review target');
  const to = from && resolve(end, 'no review target');
  if (!to) return;
  const files = git(['diff', ...FLAGS, '--name-status', from, to]).trim();
  const count = files ? files.split('\n').length : 0;
  // Inside the project (the folder you run this from), never in .git: a monorepo package or a linked
  // worktree keeps its git directory outside the project, where a Read-only reviewer may not be let in.
  const dir = path.join(process.cwd(), '.claude', 'review-target');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, '.gitignore'), '*\n');
  const stale = Date.now() - 14 * 24 * 60 * 60 * 1000;
  for (const name of fs.readdirSync(dir)) {
    if (/^review-.*\.diff$/.test(name) && fs.statSync(path.join(dir, name)).mtimeMs < stale) fs.unlinkSync(path.join(dir, name));
  }
  const file = path.join(dir, `review-${from.slice(0, 12)}-${to.slice(0, 12)}.diff`);
  const header = `# claude-jig review target ${from}..${to}\n# ${count} path(s); new files appear whole. Read to the end.\n`
    + `${files.split('\n').filter(Boolean).map((line) => `#   ${line}`).join('\n')}\n\n`;
  // The patch is written as git's own bytes, so a file in another encoding reaches the reviewer unchanged.
  fs.writeFileSync(file, Buffer.concat([Buffer.from(header, 'utf8'), git(['diff', ...FLAGS, from, to], {}, process.cwd(), 'buffer')]));
  out(`DIFF: ${file} · FILES: ${count}`);
}

function since(range) {
  const ref = range.includes('..') ? range.slice(range.lastIndexOf('..') + 2) : range;
  const base = resolve(ref, 'nothing carries over');
  if (!base) return;
  const now = snapshot();
  const parts = git(['diff', ...FLAGS, '--name-status', '-z', base, now]).split('\0').filter(Boolean);
  // One diff for every path; its sections come in the same order as --name-status.
  const sections = git(['diff', ...FLAGS, '-U0', base, now]).split(/^(?=diff --git )/m).filter((s) => s.startsWith('diff --git '));
  const prefix = git(['rev-parse', '--show-prefix']).trim();
  const lines = [];
  const links = new Set(dirtyGitlinks(now).filter((l) => l.startsWith(prefix)).map((l) => l.slice(prefix.length)));
  for (let i = 0, k = 0; i + 1 < parts.length; i += 2, k += 1) {
    const [status, file] = [parts[i], parts[i + 1]];
    const diff = sections[k] || '';
    links.delete(file);
    if (/^[-+]Subproject commit /m.test(diff)) { lines.push(`${file}: submodule or nested repository changed (whole file)`); continue; }
    if (status === 'A' || status === 'D' || status === 'T') { lines.push(`${file}: ${{ A: 'new file', D: 'deleted', T: 'type changed' }[status]} (whole file)`); continue; }
    const found = /^Binary files /m.test(diff) ? [] : ranges(diff);
    const mode = /^old mode /m.test(diff) ? ', mode changed' : '';
    lines.push(found.length ? `${file}: lines ${found.join(', ')}${mode}` : `${file}: binary or mode change (whole file)`);
  }
  for (const link of links) lines.push(`${link}: submodule or nested repository has uncommitted changes (whole file)`);
  if (!lines.length) return out(`UNCHANGED: nothing changed since ${ref}.`);
  out(`CHANGED: ${lines.length} path(s) since ${ref} (new snapshot ${now})`);
  for (const line of lines) out(`  ${line}`);
}

if (require.main === module) {
  const save = process.argv.indexOf('--checkpoint');
  try {
    const at = process.argv.indexOf('--since');
    const range = process.argv.indexOf('--diff');
    if (save >= 0) {
      if (!process.argv[save + 1]) out('UNSAVED: --checkpoint needs a name.');
      else checkpoint(process.argv[save + 1]);
    } else if (range >= 0) {
      if (!process.argv[range + 2]) out('UNCHECKED: --diff needs a start and an end snapshot hash.');
      else diff(process.argv[range + 1], process.argv[range + 2]);
    } else if (at < 0) out(`SNAPSHOT: ${snapshot()}`);
    else if (!process.argv[at + 1]) out('UNCHECKED: --since needs a snapshot hash.');
    else since(process.argv[at + 1]);
  } catch (error) {
    // git's own "error:"/"fatal:" line says why; otherwise its last line.
    const lines = (error.stderr || '').toString().trim().split('\n');
    const why = error.code === 'ENOENT' ? 'git is not available' : (lines.find((l) => /^(error|fatal):/.test(l)) || lines.pop() || error.message);
    out(`${save >= 0 ? 'UNSAVED' : 'UNCHECKED'}: ${String(why).replace(/\.$/, '')}.`);
  }
}
