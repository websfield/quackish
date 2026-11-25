#!/usr/bin/env node
/*
 * Config-driven post-write check (PostToolUse: Edit | Write | NotebookEdit).
 *
 * Portable engine. After a file changes, it runs the project's own verification
 * command for the matching path (typecheck, lint, build, whatever the repo uses).
 * Exit 2 surfaces the command's stderr so Claude fixes the breakage before moving
 * on (the write has already happened — this is a fast feedback loop, not a veto).
 *
 * It reads its check table from `.claude/workspaces.json` next to the hooks dir.
 * If that file is missing or empty, the hook is a no-op (exit 0) — so a fresh
 * install never breaks edits until you opt in by configuring checks.
 *
 * workspaces.json schema:
 *   {
 *     "checks": [
 *       {
 *         "match":   "regex tested against the changed file path",
 *         "command": "shell command to run on match",
 *         "cwd":     ".",                 // optional, relative to project root; default "."
 *         "label":   "typecheck @app/api",// optional, for the failure message
 *         "timeoutMs": 150000,            // optional; positive integer, max 165000
 *         "note":    "non-blocking reminder printed on match (no command run if command omitted)"
 *       }
 *     ]
 *   }
 *
 * Evaluation: the FIRST check whose `match` hits the path wins (order matters — put
 * specific patterns before broad ones). A check with `note` but no `command` only
 * prints a reminder (exit 0; it reaches Claude as JSON additionalContext on stdout, since
 * Claude never sees exit-0 stderr). Multiple notes can stack before the command check by
 * listing note-only entries first; they print and the loop continues until a
 * command-bearing match runs.
 */

const fs = require("fs");
const path = require("path");

// Claude Code never shows the model a hook's stderr when the hook exits 0, so every line written there
// is also echoed once, at exit 0, as JSON on stdout: additionalContext reaches Claude; systemMessage
// (diagnostics only — a configured check skipped) reaches the person. The exit-2 paths are unchanged.
const context = [];
const userNotes = [];
let eventName = "PostToolUse";
let echoed = false;
const cap = s => (s.length > 9500 ? s.slice(0, 9500) + "… (truncated; full text on stderr)" : s);
function allow() {
  if (context.length && !echoed) {
    echoed = true;
    try {
      const out = { hookSpecificOutput: { hookEventName: eventName, additionalContext: cap(context.join("").trimEnd()) } };
      if (userNotes.length) out.systemMessage = cap(userNotes.join("").trimEnd());
      fs.writeSync(1, JSON.stringify(out) + "\n");
    } catch (e) { /* the stderr copy stands */ }
  }
  process.exit(0);
}
function writeErr(text, user) {
  context.push(text);
  if (user) userNotes.push(text);
  try { fs.writeSync(2, text); } catch (e) { try { process.stderr.write(text); } catch (e2) { /* ignore */ } }
}
const diag = text => writeErr(text, true);

// Keep every fallible operation below one ultimate fail-open boundary. Individual
// diagnostics stay narrow; an unexpected engine error exits silently.
function main() {
let input;
try {
  input = JSON.parse(fs.readFileSync(0, "utf8")) || {};
} catch (e) {
  allow();
}
if (typeof input.hook_event_name === "string" && input.hook_event_name) eventName = input.hook_event_name;

const ti = input.tool_input || {};
// NotebookEdit shares the Edit matcher but names its file notebook_path.
const rawPath = ti.file_path || ti.path || ti.notebook_path || "";
if (typeof rawPath !== "string" || !rawPath) allow();
const p = rawPath.replace(/\\/g, "/");

const projectDir = process.env.CLAUDE_PROJECT_DIR || process.cwd();
// Resolve the config like guardrails.js does: prefer the project dir, but fall back to
// a path relative to this script so checks still run when invoked from a subdirectory
// without CLAUDE_PROJECT_DIR set (otherwise the engine would silently skip every check).
const candidates = [
  path.join(projectDir, ".claude", "workspaces.json"),
  path.join(__dirname, "..", "workspaces.json"),
];

let config = null;
let cfgDir = projectDir;
for (const c of candidates) {
  try {
    if (fs.existsSync(c)) {
      config = JSON.parse(fs.readFileSync(c, "utf8"));
      cfgDir = path.dirname(path.dirname(c)); // <project>/.claude/x.json -> <project>
      break;
    }
  } catch (e) {
    diag(
      `post-edit-check: SKIPPED configured checks from ${c}: could not parse the file (${e.message}). ` +
        `Your edit continued, but those checks did not run. Fix this file, then retry; ` +
        `run /pack-doctor if this repeats.\n`
    );
    allow();
  }
}
if (!config || !Array.isArray(config.checks) || !config.checks.length) allow();

function safeRegex(src) {
  if (typeof src !== "string") return null;
  try {
    return new RegExp(src);
  } catch (e) {
    return null;
  }
}

// Parse only commands whose executable and argv can be preserved without a shell.
// Anything with expansion, redirection, chaining, or an environment prefix stays on
// the shell path below; a nonzero shell result is a real started failure.
function parseSimpleCommand(command) {
  const args = [];
  let token = "";
  let tokenStarted = false;
  let quote = null;
  let restAt = command.length; // where the executable token ends, so its arguments keep their raw text
  for (let i = 0; i < command.length; i += 1) {
    const ch = command[i];
    if (quote) {
      if (ch === quote) {
        quote = null;
      } else if (
        quote === '"' &&
        (process.platform === "win32" ? /[%!]/.test(ch) : /[$`]/.test(ch))
      ) {
        return null;
      } else if (quote === '"' && ch === "\\" && process.platform !== "win32") {
        // POSIX shells interpret backslashes inside double quotes contextually.
        // Let the shell preserve those rules rather than approximating them here.
        return null;
      } else if (quote === '"' && ch === "\\" && command[i + 1] === quote) {
        token += quote;
        tokenStarted = true;
        i += 1;
      } else {
        token += ch;
        tokenStarted = true;
      }
      continue;
    }
    if (ch === '"' || (ch === "'" && process.platform !== "win32")) {
      quote = ch;
      tokenStarted = true;
      continue;
    }
    if (/\s/.test(ch)) {
      if (tokenStarted) {
        if (!args.length) restAt = i;
        args.push(token);
        token = "";
        tokenStarted = false;
      }
      continue;
    }
    if (/[;&|<>()`$%!*?^~\r\n]/.test(ch)) return null;
    // POSIX comments and bracket globs change what argv the shell produces.
    // Route them through the shell; direct launch is only for exact argv.
    if (process.platform !== "win32" && /[#\[\]]/.test(ch)) return null;
    // POSIX backslash escaping changes tokenization; leave it to the shell. On
    // Windows, backslash is an ordinary path separator and remains safe here.
    if (ch === "\\" && process.platform !== "win32") return null;
    token += ch;
    tokenStarted = true;
  }
  if (quote) return null;
  if (tokenStarted) args.push(token);
  if (!args.length || /^[A-Za-z_][A-Za-z0-9_]*=/.test(args[0])) return null;
  return { executable: args[0], args: args.slice(1), rest: command.slice(restAt) };
}

function isShellBuiltin(executable) {
  const name = executable.toLowerCase();
  const windowsBuiltins = new Set([
    "assoc", "break", "call", "cd", "chdir", "cls", "color", "copy", "date", "del",
    "dir", "echo", "endlocal", "erase", "exit", "for", "ftype", "goto", "if", "md",
    "mkdir", "mklink", "move", "path", "pause", "popd", "prompt", "pushd", "rd", "rem",
    "ren", "rename", "rmdir", "set", "setlocal", "shift", "start", "time", "title", "type",
    "ver", "verify", "vol",
  ]);
  const posixBuiltins = new Set([
    ".", ":", "[", "alias", "bg", "break", "cd", "command", "continue", "echo", "eval",
    "exec", "exit", "export", "false", "fg", "getopts", "hash", "jobs", "kill", "printf",
    "pwd", "read", "readonly", "return", "set", "shift", "test", "times", "trap", "true",
    "type", "ulimit", "umask", "unalias", "unset", "wait",
  ]);
  return (process.platform === "win32" ? windowsBuiltins : posixBuiltins).has(name);
}

// `cwdOnly` asks only whether the name exists in cwd, for the not-found diagnostic.
function resolveExecutable(executable, cwd, { cwdOnly = false } = {}) {
  const windows = process.platform === "win32";
  const hasSeparator = /[\\/]/.test(executable);
  // POSIX treats an empty PATH entry as the cwd. cmd.exe does not: it finds cwd only through
  // its own cwd search below, or an explicit "." entry.
  const pathDirs = cwdOnly ? [] : (process.env.PATH || "").split(path.delimiter).flatMap((dir) => {
    const clean = dir.replace(/^"|"$/g, "");
    if (!clean) return windows ? [] : [cwd];
    return [path.isAbsolute(clean) ? clean : path.resolve(cwd, clean)];
  });
  // cmd.exe checks its working directory before PATH, unless NoDefaultCurrentDirectoryInExePath
  // is set (any value). POSIX searches only PATH, but relative PATH entries are still relative
  // to the child's cwd.
  const searchDirs = cwdOnly || (windows && process.env.NoDefaultCurrentDirectoryInExePath === undefined)
    ? [cwd, ...pathDirs]
    : pathDirs;
  const bases = hasSeparator
    ? [path.isAbsolute(executable) ? executable : path.resolve(cwd, executable)]
    : searchDirs.map((dir) => path.join(dir, executable));
  const hasExtension = windows && /\.[^\\/.]+$/.test(executable);
  const extensions = windows
    ? hasExtension
      ? [""]
      : (process.env.PATHEXT || ".COM;.EXE;.BAT;.CMD").split(";")
    : [""];
  for (const base of bases) {
    for (const extension of extensions) {
      const candidate = base + extension;
      try {
        if (!fs.statSync(candidate).isFile()) continue;
        fs.accessSync(candidate, windows ? fs.constants.F_OK : fs.constants.X_OK);
        return candidate;
      } catch (e) {
        /* keep searching */
      }
    }
  }
  return null;
}

const { execSync, spawnSync } = require("child_process");
const DEFAULT_TIMEOUT_MS = 150000;
// settings.json gives the hook 180 seconds; retain 15 seconds for process cleanup and diagnostics.
const MAX_TIMEOUT_MS = 165000;

// Defensive: any unanticipated error while evaluating checks must fail open, never
// surface as a failed edit (invariant #1) — the risky ops below are individually
// guarded, but this makes the guarantee hold even if a future edit adds one that isn't.
// Intentional exits (0 on pass/skip, 2 on check failure) terminate before the catch.
try {
for (const [checkIndex, check] of config.checks.entries()) {
  if (!check || typeof check !== "object") {
    diag(
      `post-edit-check SKIPPED: entry ${checkIndex + 1} in .claude/workspaces.json is not an object. ` +
        `Fix or remove the entry before retrying.\n`
    );
    continue;
  }
  if (typeof check.match !== "string" || check.match.length === 0) {
    const invalidLabel = check.label || check.command || `entry ${checkIndex + 1}`;
    diag(
      `post-edit-check SKIPPED: invalid match for "${invalidLabel}" in ` +
        `.claude/workspaces.json. Set a non-empty regex string before retrying.\n`
    );
    continue;
  }
  const re = safeRegex(check.match);
  if (!re) {
    const invalidLabel = check.label || check.command || check.match;
    diag(
      `post-edit-check SKIPPED: invalid match pattern /${check.match}/ for "${invalidLabel}" in ` +
        `.claude/workspaces.json; this check did not run. Fix the pattern before retrying.\n`
    );
    continue;
  }
  if (!re.test(p)) continue;

  // Note-only entry: print the reminder and keep scanning for a command check.
  if (check.note) writeErr(`post-edit note: ${check.note}\n`);
  if (check.command === undefined || check.command === null || check.command === "") continue;
  if (
    typeof check.command !== "string" ||
    check.command.trim() === "" ||
    check.command.includes("\0")
  ) {
    const invalidLabel = check.label || check.match;
    diag(
      `post-edit-check SKIPPED: invalid command for "${invalidLabel}" in ` +
        `.claude/workspaces.json. Fix the command before retrying.\n`
    );
    continue;
  }

  const configuredCwd = check.cwd === undefined || check.cwd === null ? "." : check.cwd;
  if (typeof configuredCwd !== "string" || configuredCwd.includes("\0")) {
    const invalidLabel = check.label || check.command;
    diag(
      `post-edit-check SKIPPED: invalid cwd for "${invalidLabel}" in ` +
        `.claude/workspaces.json. Fix the cwd before retrying.\n`
    );
    continue;
  }
  const cwd = path.join(cfgDir, configuredCwd);
  const label = check.label || check.command;
  const timeoutMs = Object.prototype.hasOwnProperty.call(check, "timeoutMs")
    ? check.timeoutMs
    : DEFAULT_TIMEOUT_MS;
  if (
    typeof timeoutMs !== "number" ||
    !Number.isInteger(timeoutMs) ||
    timeoutMs <= 0 ||
    timeoutMs > MAX_TIMEOUT_MS
  ) {
    diag(
      `post-edit-check SKIPPED: invalid timeoutMs for "${label}" in ` +
        `.claude/workspaces.json. Set a whole number from 1 to ${MAX_TIMEOUT_MS} before retrying.\n`
    );
    continue;
  }

  const simple = parseSimpleCommand(check.command);
  let resolvedSimple = null;
  let runDirect = false;
  if (simple && !isShellBuiltin(simple.executable)) {
    resolvedSimple = resolveExecutable(simple.executable, cwd);
    if (resolvedSimple === null) {
      // Windows set not to run programs from the working directory: say so when that is why.
      const skippedLocal =
        process.platform === "win32" &&
        process.env.NoDefaultCurrentDirectoryInExePath !== undefined &&
        !/[\\/]/.test(simple.executable) &&
        resolveExecutable(simple.executable, cwd, { cwdOnly: true }) !== null;
      diag(
        `post-edit-check SKIPPED: command "${check.command}" for "${label}" was not found ` +
          (skippedLocal
            ? `on PATH. It is in the working directory, but Windows is set not to run programs from ` +
              `there (NoDefaultCurrentDirectoryInExePath); write it as ./${simple.executable} in ` +
              `.claude/workspaces.json, then retry.\n`
            : `from its configured cwd or on PATH. Install it, correct command/cwd in ` +
              `.claude/workspaces.json, then retry.\n`)
      );
      allow();
    }
    // Windows command scripts require cmd.exe. Their existence has been established, and
    // cmd.exe is handed that exact file (below), but a nonzero shell result is still a
    // started check failure.
    runDirect = !(
      process.platform === "win32" && /\.(?:cmd|bat)$/i.test(resolvedSimple)
    );
  }

  try {
    // Direct simple commands make ENOENT authoritative. Commands that need shell
    // syntax still run through the platform shell, but every nonzero shell result is
    // treated as a real check failure—the child's output is never launch evidence.
    if (runDirect) {
      const result = spawnSync(resolvedSimple, simple.args, {
        cwd,
        stdio: ["ignore", "pipe", "pipe"],
        timeout: timeoutMs,
        maxBuffer: 16 * 1024 * 1024,
        encoding: "utf8",
      });
      if (result.error) {
        result.error.stdout = result.stdout;
        result.error.stderr = result.stderr;
        throw result.error;
      }
      if (result.status !== 0) {
        const failure = new Error(`command exited ${result.status}`);
        failure.status = result.status;
        failure.signal = result.signal;
        failure.stdout = result.stdout;
        failure.stderr = result.stderr;
        throw failure;
      }
    } else {
      // A resolved .cmd/.bat runs as the quoted file the preflight found: cmd.exe would read
      // "./x.cmd" as "." plus a switch and searches its cwd by its own rules, so the raw
      // command could fail to launch after the preflight said it exists. cmd.exe expands
      // %NAME% even inside quotes, so prefer the path relative to cwd (no project directory
      // name in it), then the absolute path, then the command as written.
      let launch = null;
      if (resolvedSimple) {
        const rel = path.relative(cwd, resolvedSimple);
        launch = [/^\.\.[\\/]/.test(rel) || path.isAbsolute(rel) ? rel : `.\\${rel}`, resolvedSimple]
          .find((candidate) => !candidate.includes("%"));
      }
      execSync(launch ? `"${launch}"${simple.rest}` : check.command, {
        cwd,
        stdio: ["ignore", "pipe", "pipe"],
        timeout: timeoutMs,
        maxBuffer: 16 * 1024 * 1024,
        encoding: "utf8",
      });
    }
  } catch (e) {
    const out = ((e && e.stdout) || "") + ((e && e.stderr) || "");
    const code = e && e.code;
    const status = e && typeof e.status === "number" ? e.status : null;
    if (code === "ETIMEDOUT") {
      if (out.trim()) process.stderr.write(out.endsWith("\n") ? out : out + "\n");
      const timeoutFix =
        timeoutMs < MAX_TIMEOUT_MS
          ? `increase timeoutMs (up to ${MAX_TIMEOUT_MS}) in .claude/workspaces.json`
          : "use a faster check command or make the current command finish sooner";
      process.stderr.write(
        `post-edit-check FAILED: "${label}" timed out after ${timeoutMs} ms while checking ${p}. ` +
          `Run the command manually to diagnose it; if this duration is expected, ${timeoutFix}, then retry.\n`
      );
      process.exit(2);
    }
    if (code === "ENOENT") {
      diag(
        `post-edit-check SKIPPED: "${label}" could not start because its working directory or ` +
          `system shell is unavailable. Correct cwd in .claude/workspaces.json or restore the shell, then retry.\n`
      );
      allow();
    }
    // Only launch evidence decides "never started": a string error code with no exit status,
    // no signal and no captured output. A numeric status means the child (or the shell) ran,
    // so a nonzero exit is a real failure whatever it printed — output text is never launch
    // evidence, and in a compound shell command earlier parts may already have run. A simple
    // command's missing executable was caught by the preflight above. ENOBUFS is excluded:
    // the command ran and exceeded maxBuffer, so it remains a real failure.
    const didNotStart =
      typeof code === "string" &&
      code !== "ENOBUFS" &&
      status === null &&
      !(e && e.signal) &&
      !out.trim();
    if (didNotStart) {
      diag(
        `post-edit-check SKIPPED: "${label}" could not start (${code}). Check the command's ` +
          `permissions and system resources, correct command/cwd in .claude/workspaces.json if needed, then retry.\n`
      );
      allow();
    }
    // Surface the real errors, then the actionable line. A tool missing inside a shell
    // command or a script also lands here, so the line says what to do in that case.
    if (out.trim()) process.stderr.write(out.endsWith("\n") ? out : out + "\n");
    process.stderr.write(
      `post-edit-check FAILED: "${label}" failed after editing ${p}. Fix the errors before continuing; ` +
        `if the output says a command was not found or is not recognized, install it or correct the ` +
        `command in .claude/workspaces.json.\n`
    );
    process.exit(2);
  }
  // First command-bearing match wins.
  allow();
}
} catch (e) {
  diag(
    `post-edit-check: SKIPPED remaining checks after an evaluation error ` +
      `(${(e && e.message) || String(e)}). Your edit continued, but post-edit checks did not finish. ` +
      `Run /pack-doctor, then run the configured check manually before continuing.\n`
  );
  allow();
}

allow();
}

try {
  main();
} catch (e) {
  allow();
}
