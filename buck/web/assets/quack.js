/* Quackish in the browser: reading a line, captioning it, drawing it, and speaking it.
 *
 * One file shared by the public site and the studio pages. The words themselves come from
 * buck/quackish.json (through assets/data.js); nothing here knows a single word.
 * The same rules live in buck/systems/quackish.py and frontdesk.py, and both are held to the
 * shared cases in buck/systems/tests/cases.json.
 */
(function (root) {
  "use strict";

  // ---- the robot's own reading of a line (sounds/src/speak.rs) -------------------------------
  // What survives of a syllable is its tone, its vowel class and whether it starts hard.
  const PAUSES = { ",": "comma", "，": "comma", "、": "comma", ";": "comma", "；": "comma", ":": "comma", "：": "comma",
    "…": "comma", "~": "comma", "～": "comma", "—": "comma", ".": "stop", "。": "stop", "?": "question", "？": "question",
    "!": "exclaim", "！": "exclaim" };
  const INITIALS = ["zh", "ch", "sh", "b", "p", "m", "f", "d", "t", "n", "l", "g", "k", "h", "j", "q", "x", "r", "z", "c", "s", "y", "w"];
  const LAUGHS = ["ha", "he", "hei", "hi", "xi", "ga", "gua"];
  const PUNCTUATION = [",", ".", "?", "!"];
  const LONGEST_WORD = 3;
  // Same pin as buck/systems/quackish.py and tools/duck-mcp/server.py. The say tool refuses any other file.
  const WORDS_VERSION = "quackish-v2";
  const WORDS_SHA256 = "56f127e9cf9a445c18f7fb78ddf1c29c5c0880a366b38004bfca6e3f34757ca3";
  // Pinned pitches. The word file's number words are C5–B5.
  const NOTES = { C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.00, A4: 440.00, B4: 493.88,
    C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.00, B5: 987.77 };

  function noteHz(ann) {
    if (Object.prototype.hasOwnProperty.call(NOTES, ann)) return NOTES[ann];
    const n = Number(ann);
    if (ann && Number.isFinite(n) && n > 0) return n;
    throw new Error(`not a note: ${ann}`);
  }

  function vowelOf(body) {
    const initial = INITIALS.find((i) => body.startsWith(i)) || "";
    const fin = body.slice(initial.length);
    if (!fin) return "m";
    if (fin.includes("ü") || fin.includes("v") || (initial && "jqxy".includes(initial) && fin.startsWith("u"))) return "i";
    if (fin.startsWith("ian") || fin === "yan") return "e";
    if (fin.includes("a")) return "a";
    if (fin.includes("ong")) return "u";
    if (fin.includes("o")) return "o";
    if (fin.includes("e")) return "e";
    if (fin.includes("i")) return "i";
    if (fin.includes("u")) return "u";
    return "m";
  }

  function syllable(text) {
    const at = text.indexOf("@");
    const ann = at >= 0 ? text.slice(at + 1) : "";
    const s = (at >= 0 ? text.slice(0, at) : text).toLowerCase();
    const last = s[s.length - 1];
    const hasTone = last >= "0" && last <= "5";
    const body = hasTone ? s.slice(0, -1) : s;
    if (!body || !/^[a-zü]+$/.test(body)) throw new Error(`not a syllable: ${text}`);
    const syl = { type: "syl", tone: hasTone ? Number(last) % 5 : 0, vowel: vowelOf(body), hard: "bpdtgk".includes(body[0]), bare: body };
    if (ann) syl.hz = noteHz(ann);
    return syl;
  }

  function parse(line) {
    const out = [];
    for (const word of line.split(/\s+/).filter(Boolean)) {
      let syl = "";
      for (let i = 0; i < word.length; i += 1) {
        const c = word[i];
        // `a5@523.25` keeps its decimal point. `a5@C5.` is a note and then a stop.
        if (syl.includes("@") && /[0-9a-zA-Z]/.test(c)) { syl += c; continue; }
        if (syl.includes("@") && c === "." && i + 1 < word.length && /[0-9]/.test(word[i + 1])) { syl += c; continue; }
        const pause = PAUSES[c];
        if (!pause) { syl += c; continue; }
        if (syl) { out.push(syllable(syl)); syl = ""; }
        const prev = out[out.length - 1];
        if (prev && prev.type === "pause") { if (pause !== "comma") prev.kind = pause; }
        else out.push({ type: "pause", kind: pause });
      }
      if (syl) out.push(syllable(syl));
    }
    const laughed = [];
    for (let i = 0; i < out.length;) {
      let j = i;
      while (j < out.length && out[j].type === "syl" && LAUGHS.includes(out[j].bare) && out[j].bare === out[i].bare) j += 1;
      if (j - i >= 3) { laughed.push({ type: "laugh", run: j - i }); i = j; }
      else { laughed.push(out[i]); i += 1; }
    }
    return laughed;
  }

  // One sound, one string: two words with the same signature would be the same quack.
  function signature(line) {
    return parse(line).map((t) => (t.type === "syl" ? `${t.tone}${t.vowel}${t.hard ? "!" : "."}` : t.type === "laugh" ? `L${t.run}` : t.kind)).join(" ");
  }

  const plainPiece = (p) => p.split("@")[0];
  const pieces = (line) => line.split(/\s+/).filter(Boolean).map(plainPiece);
  const tidy = (text) => text.replace(/ ([,.?!])/g, "$1");

  // ---- the word file ------------------------------------------------------------------------
  function words(data) {
    const byTokens = new Map(data.words.map((w) => [w.tokens, w]));
    const byId = new Map(data.words.map((w) => [w.id, w]));
    const phraseById = new Map(data.phrases.map((p) => [p.id, p]));
    const phraseByTokens = new Map(data.phrases.map((p) => [p.tokens, p]));
    const marks = Object.fromEntries(data.shapes.map((s) => [String(s.tone), s.mark]));
    marks["5"] = "·";

    // The line word by word, longest word first: "ko1 wu4" is savings, not coin and rest.
    function split(line) {
      const ps = pieces(line);
      const out = [];
      for (let i = 0; i < ps.length;) {
        let hit = null;
        for (let n = Math.min(LONGEST_WORD, ps.length - i); n >= 1 && !hit; n -= 1) {
          const w = byTokens.get(ps.slice(i, i + n).join(" "));
          if (w) hit = { w, n };
        }
        if (hit) { out.push(hit.w); i += hit.n; } else { out.push(ps[i]); i += 1; }
      }
      return out;
    }
    // What in the line is not Quackish: quacks that are not words, and any run the robot would turn
    // into a laugh that is not the laugh word itself ("ga4 ga4 ga4" would be laughed, not said).
    const laughWord = data.words.find((w) => w.kind === "laugh").tokens;
    function unknown(line) {
      const bad = split(line).filter((w) => typeof w === "string" && !PUNCTUATION.includes(w));
      const ps = pieces(line);
      const bare = (p) => (/^[a-zü]+[0-5]$/.test(p) ? p.slice(0, -1) : null);
      for (let i = 0; i < ps.length;) {
        let j = i;
        while (j < ps.length && LAUGHS.includes(bare(ps[j])) && bare(ps[j]) === bare(ps[i])) j += 1;
        if (j - i >= 3 && ps.slice(i, j).join(" ") !== laughWord) bad.push(`${ps.slice(i, j).join(" ")} (three of the same in a row is a laugh on the robot)`);
        i = Math.max(j, i + 1);
      }
      return bad;
    }
    const gloss = (line) => tidy(split(line).map((w) => (typeof w === "string" ? w : w.gloss)).join(" "));

    // A named phrase has a fixed caption; any other line is read word by word.
    function caption(line) {
      const clean = pieces(line).join(" ");
      const phrase = phraseByTokens.get(clean);
      if (phrase) return phrase.text;
      const bad = unknown(clean);
      if (bad.length) throw new Error(`not Quackish: ${bad.join(", ")}`);
      return gloss(clean);
    }

    // "ga2 ma1" as a person reads it: ga↗ ma¯
    const show = (line) => tidy(pieces(line).map((p) => p.replace(/^([a-z]+)([1-5])$/, (_, s, t) => s + marks[t])).join(" "));

    function compose(ids) {
      const parts = ids.map((id) => {
        if (PUNCTUATION.includes(id)) return id;
        const hit = phraseById.get(id) || byId.get(id);
        if (!hit) throw new Error(`'${id}' is not in the word file`);
        return hit.tokens;
      });
      return parts.join(" ").split(/\s+/).filter(Boolean).map((p) => {
        const w = byTokens.get(plainPiece(p));
        return w && w.note && !p.includes("@") ? `${plainPiece(p)}@${w.note}` : p;
      }).join(" ");
    }

    // The line Voice should play: number words carry @C5 so the preview hits the pinned pitch.
    function voice(line) {
      return pieces(line).map((p) => {
        const w = byTokens.get(p);
        return w && w.note ? `${p}@${w.note}` : p;
      }).join(" ");
    }

    // null if Buck may say this at his vocabulary level, else the reason he may not.
    function allowed(line, level, extra = []) {
      const clean = pieces(line).join(" ");
      const phrase = phraseByTokens.get(clean);
      if (phrase && (phrase.level <= level || extra.includes(phrase.id))) return null;
      const bad = unknown(clean);
      if (bad.length) return `not Quackish: ${bad.join(", ")}`;
      const late = split(clean).filter((w) => typeof w !== "string" && w.level > level).map((w) => w.id);
      if (phrase && late.length) return `the phrase '${phrase.id}' unlocks at level ${phrase.level}`;
      return late.length ? `not unlocked at level ${level}: ${late.join(", ")}` : null;
    }

    // `extra` is the phrase IDs taught one at a time, ahead of their level.
    const available = (level, extra = []) => ({
      phrases: data.phrases.filter((p) => p.level <= level || extra.includes(p.id)),
      words: data.words.filter((w) => w.level <= level),
    });

    return { data, version: data.version, byId, byTokens, phraseById, phraseByTokens, split, unknown, gloss, caption, show, compose, voice, allowed, available };
  }

  // ---- keyword rules: the front desk and the rehearsal brain ----------------------------------
  // A keyword matches a whole word or phrase; one ending in * matches any word that starts with it.
  function matches(text, pattern) {
    const stem = pattern.endsWith("*");
    const body = (stem ? pattern.slice(0, -1) : pattern).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`(^|[^a-z0-9])${body}${stem ? "" : "($|[^a-z0-9])"}`).test(text.toLowerCase());
  }

  // Standard, so Buck's; or forward to his human, with the reasons. The text is only ever matched.
  function triage(text, card) {
    const clean = text.split(/\s+/).filter(Boolean).join(" ");
    const reasons = card.forward_rules.filter((r) => r.patterns.some((p) => matches(clean, p))).map((r) => r.reason);
    const offers = card.offers.filter((o) => o.keywords.some((k) => matches(clean, k)));
    if (!reasons.length && clean.split(" ").filter(Boolean).length < card.unclear_under_words) reasons.push("It is too short to tell what is being asked");
    if (!reasons.length && !offers.length) reasons.push("It does not match anything on the rate card");
    if (!reasons.length && offers.length > 1) reasons.push(`It asks for more than one thing: ${offers.map((o) => o.name).join(", ")}`);
    return reasons.length ? { decision: "forward", reasons, offer: null } : { decision: "standard", reasons: [], offer: offers[0].id };
  }

  // The rehearsal brain: the first intent whose keyword matches, and the richest reply the level allows.
  // `taught` is the lines (tokens) of phrases he was taught ahead of their level.
  function think(text, brain, level, taught = []) {
    const intent = brain.intents.find((i) => i.match.some((p) => matches(text, p))) || brain.fallback;
    const reply = [...intent.replies].reverse().find((r) => r.level <= level || taught.includes(r.say)) || intent.replies[0];
    return { intent: intent.id, ...reply };
  }

  // ---- drawing a line: each quack with its pitch shape -----------------------------------------
  const CONTOUR = {
    0: "M9 9h6",
    1: "M3 4h18",
    2: "M3 11C10 11 16 8 21 2",
    3: "M3 4C7 13 13 13 21 6",
    4: "M3 2C9 3 16 7 21 11",
  };
  const START = { 0: [9, 9], 1: [3, 4], 2: [3, 11], 3: [3, 4], 4: [3, 2] };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function sylGlyph(piece) {
    const m = /^([a-zü]+)([0-5])$/.exec(piece);
    if (!m) return `<span class="q-mark">${esc(piece)}</span>`;
    const tone = Number(m[2]) % 5;
    const hard = "bpdtgk".includes(m[1][0]);
    const [x, y] = START[tone];
    const dot = hard ? `<circle cx="${x}" cy="${y}" r="2.6"/>` : "";
    return `<span class="q-syl"><svg viewBox="0 0 24 14" aria-hidden="true"><path d="${CONTOUR[tone]}"/>${dot}</svg>${esc(m[1])}</span>`;
  }

  // HTML for a line. With a word file, the syllables of one word are bound together.
  function glyph(line, wordFile) {
    const groups = wordFile
      ? wordFile.split(line).map((w) => (typeof w === "string" ? [w] : pieces(w.tokens)))
      : pieces(line).map((p) => [p]);
    const html = groups.map((g) => {
      const inner = g.map(sylGlyph).join("");
      return g.length > 1 ? `<span class="q-word">${inner}</span>` : inner;
    }).join("");
    return `<span class="q-line" role="img" aria-label="Quack: ${esc(line)}">${html}</span>`;
  }

  // ---- the duck -----------------------------------------------------------------------------
  // One drawing for every page. The jaw follows the voice; the head takes the gestures.
  const DUCK_SVG = `<svg class="duck" viewBox="0 0 240 230" role="img" aria-label="Buck, a small robot duck">
    <ellipse class="duck-shadow" cx="112" cy="214" rx="78" ry="9"/>
    <g class="duck-leg"><rect x="84" y="150" width="15" height="34" rx="5"/><rect x="118" y="150" width="15" height="34" rx="5"/>
      <path d="M70 206c0-12 10-20 24-20s22 6 26 20z"/><path d="M106 206c0-12 10-20 24-20s22 6 26 20z"/></g>
    <path class="duck-shell" d="M40 122c0-34 28-56 66-56s62 22 62 54c0 26-24 42-64 42s-64-12-64-40z"/>
    <path class="duck-seam" d="M58 132c26 12 70 12 94-2"/>
    <circle class="duck-screw" cx="62" cy="112" r="3"/><circle class="duck-screw" cx="150" cy="104" r="3"/>
    <path class="duck-tail" d="M44 108c-14-8-24-6-30 2 10 2 18 8 24 18z"/>
    <g class="duck-head">
      <rect class="duck-neck" x="118" y="58" width="24" height="26" rx="6"/>
      <circle class="duck-shell" cx="134" cy="48" r="38"/>
      <path class="duck-seam" d="M100 62c20 14 50 14 68-2"/>
      <path class="duck-beak" d="M162 40c22-8 48-6 64 6-16 8-42 10-64 6z"/>
      <path class="duck-beak duck-jaw" d="M162 54c22 2 42 2 58-4-12 14-38 20-58 14z"/>
      <circle class="duck-eye" cx="146" cy="36" r="7"/><circle class="duck-glint" cx="148.5" cy="33.5" r="2.4"/>
    </g>
  </svg>`;

  // Put the duck in `el`; returns the handles the voice and the brain use.
  function stage(el) {
    el.innerHTML = DUCK_SVG;
    const jaw = el.querySelector(".duck-jaw");
    const head = el.querySelector(".duck-head");
    return {
      open(amount) { jaw.style.transform = amount ? `rotate(${(amount * 24).toFixed(1)}deg)` : ""; },
      gesture(name) {
        head.classList.remove("nod", "shake", "tilt", "look");
        if (!name || name === "none") return;
        void head.getBoundingClientRect(); // restart the animation when the same gesture repeats
        head.classList.add(name);
      },
    };
  }

  // ---- the voice: the robot's duck-speak recipe, rebuilt for the browser --------------------------
  // A copy for rehearsal. The robot's own voice is the Rust program in sounds/.
  const Voice = (() => {
    // pitch (semitones), tempo, tone swing, loudness, drawl: Mood::named in sounds/src/speak.rs
    const MOODS = { neutral: [0, 1, 1, 0.9, 0], happy: [2, 1.12, 1.2, 1, 0], curious: [1, 1, 1.15, 0.9, 0.1],
      coy: [3, 0.85, 1.3, 0.85, 0.6], shy: [1, 0.9, 0.8, 0.65, 0.2], sleepy: [-3, 0.72, 0.6, 0.6, 0.4],
      sad: [-2, 0.8, 0.7, 0.7, 0.3], surprised: [4, 1.2, 1.5, 1, 0] };
    const FORMANT = { a: 1450, e: 1900, i: 2600, o: 1050, u: 760, m: 420 };
    const OPEN = { a: 0.9, e: 0.65, i: 0.45, o: 0.55, u: 0.35, m: 0.05 };
    const LEVEL = { a: 1, e: 0.95, i: 0.85, o: 0.95, u: 0.9, m: 0.55 };
    const PAUSE_S = { comma: 0.16, stop: 0.32, question: 0.32, exclaim: 0.28 };
    const CENTRE_HZ = 430, SYLLABLE_S = 0.17, DECLINE = 1.2, POINTS = 24;
    let ctx = null, master = null, playing = [], frame = 0;

    function toneSt(tone, u, final) {
      const smooth = u * u * (3 - 2 * u);
      if (tone === 1) return 2.5;
      if (tone === 2) return -1 + 4 * smooth;
      if (tone === 3 && final) return u < 0.6 ? -1 - 3.5 * (u / 0.6) : -4.5 + 3 * ((u - 0.6) / 0.4);
      if (tone === 3) return -1 - 3.5 * smooth;
      if (tone === 4) return 3.5 - 6.5 * u ** 0.8;
      return -1.5;
    }

    // The sentence laid out in time, as speak.rs lays it out.
    function layout(tokens, mood) {
      const [, tempo, , , drawl] = mood;
      const segs = [];
      let t = 0.08, phraseStart = t;
      tokens.forEach((tok, i) => {
        if (tok.type === "pause") { t += PAUSE_S[tok.kind] / Math.sqrt(tempo); phraseStart = t; return; }
        if (tok.type === "laugh") {
          const bursts = Math.min(12, Math.max(7, 2 * tok.run + 3));
          for (let b = 0; b < bursts; b += 1) {
            const last = b + 1 === bursts;
            const len = last ? 0.34 : 0.12 / Math.sqrt(tempo);
            segs.push({ start: t, len, laugh: b / (bursts - 1), tone: last ? 4 : 1, vowel: "a", hard: true, final: last, lift: 0, phraseStart, loud: 1 });
            t += len + (last ? 0 : 0.045);
          }
          phraseStart = t;
          return;
        }
        const next = tokens[i + 1];
        const final = !next || next.type === "pause";
        const pause = next && next.type === "pause" ? next.kind : null;
        let len = SYLLABLE_S / tempo;
        if (tok.tone === 0) len *= 0.65;
        if (final) len *= 1.35 + drawl;
        segs.push({ start: t, len, laugh: null, tone: tok.tone, vowel: tok.vowel, hard: tok.hard, final,
          lift: tok.hz ? 0 : (final && pause === "question" ? 4 : 0), phraseStart, loud: pause === "exclaim" ? 1 : 0.9,
          hz: tok.hz || null });
        t += len;
      });
      return { segs, total: t + 0.15 };
    }

    function envelope(seg, u) {
      const into = u * seg.len;
      const attack = seg.hard ? 0.010 : 0.022;
      const tail = u > 0.8 ? 1 - ((u - 0.8) / 0.2) * 0.75 : 1;
      return Math.min(1, into / attack) * (1 - 0.3 * u) * tail;
    }

    function ensure() {
      if (!ctx) {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        master = ctx.createGain();
        master.gain.value = 0.5;
        master.connect(ctx.destination);
      }
      if (ctx.state === "suspended") ctx.resume();
    }

    function stop() {
      for (const node of playing) { try { node.stop(); } catch { /* already ended */ } }
      playing = [];
      cancelAnimationFrame(frame);
    }

    // Speak a line. `on.open(0..1)` follows the beak, `on.end()` fires when the line is over.
    // Returns the length in seconds. If the browser has no sound, the beak still moves.
    function play(line, moodName, on = {}) {
      const mood = MOODS[moodName] || MOODS.neutral;
      const [pitchSt, , spread, level] = mood;
      const { segs, total } = layout(parse(line), mood);
      let sound = true;
      try { ensure(); } catch { sound = false; }
      stop();
      const clock = sound ? () => ctx.currentTime : () => performance.now() / 1000;
      const t0 = clock() + 0.06;
      if (sound) {
        const centre = CENTRE_HZ * 2 ** (pitchSt / 12);
        for (const seg of segs) {
          const hz = new Float32Array(POINTS), amp = new Float32Array(POINTS);
          for (let k = 0; k < POINTS; k += 1) {
            const u = k / (POINTS - 1);
            if (seg.hz) {
              hz[k] = seg.hz; // pinned note: level envelope only, no glide and no mood shift
            } else {
              const blip = (seg.hard ? 2.5 : 1.2) * Math.exp(-(u * seg.len) / 0.025);
              const st = seg.laugh != null
                ? 5 - 7 * seg.laugh + 2 * Math.sin(Math.PI * u) + blip
                : -DECLINE * (seg.start - seg.phraseStart) + spread * toneSt(seg.tone, u, seg.final) + seg.lift * u * u + blip + (seg.loud >= 1 ? 1.5 : 0);
              hz[k] = centre * 2 ** (st / 12);
            }
            amp[k] = k === POINTS - 1 ? 0 : level * seg.loud * LEVEL[seg.vowel] * envelope(seg, u);
          }
          const osc = ctx.createOscillator();
          osc.type = "sawtooth";
          osc.frequency.value = hz[0];
          osc.frequency.setValueCurveAtTime(hz, t0 + seg.start, seg.len);
          const mouth = ctx.createBiquadFilter();
          mouth.type = seg.vowel === "m" ? "lowpass" : "bandpass";
          mouth.frequency.value = FORMANT[seg.vowel];
          mouth.Q.value = seg.vowel === "m" ? 0.7 : 2.4;
          const nose = ctx.createBiquadFilter();
          nose.type = "peaking"; nose.frequency.value = 2900; nose.Q.value = 3; nose.gain.value = 7;
          // the quack's buzz: a fast flutter in loudness
          const buzz = ctx.createGain(); buzz.gain.value = 0.78;
          const lfo = ctx.createOscillator(); lfo.type = "square"; lfo.frequency.value = 38;
          const depth = ctx.createGain(); depth.gain.value = 0.22;
          lfo.connect(depth).connect(buzz.gain);
          const env = ctx.createGain(); env.gain.value = 0;
          env.gain.setValueCurveAtTime(amp, t0 + seg.start, seg.len);
          osc.connect(mouth).connect(nose).connect(buzz).connect(env).connect(master);
          for (const node of [osc, lfo]) { node.start(t0 + seg.start); node.stop(t0 + seg.start + seg.len + 0.02); playing.push(node); }
        }
      }
      const tick = () => {
        const now = clock() - t0;
        const seg = segs.find((s) => now >= s.start && now < s.start + s.len);
        if (on.open) on.open(seg ? 0.3 + (Math.max(OPEN[seg.vowel], 0.5) - 0.3) * envelope(seg, (now - seg.start) / seg.len) : 0);
        if (now < total) frame = requestAnimationFrame(tick);
        else { if (on.open) on.open(0); if (on.end) on.end(); }
      };
      frame = requestAnimationFrame(tick);
      return total;
    }

    // The pitch at the middle of each syllable, so a test can see a pinned note stay put.
    function frequencies(line, moodName) {
      const mood = MOODS[moodName] || MOODS.neutral;
      const [pitchSt, , spread] = mood;
      const { segs } = layout(parse(line), mood);
      const centre = CENTRE_HZ * 2 ** (pitchSt / 12);
      return segs.map((seg) => {
        if (seg.hz) return seg.hz;
        const u = 0.5;
        const blip = (seg.hard ? 2.5 : 1.2) * Math.exp(-(u * seg.len) / 0.025);
        const st = seg.laugh != null
          ? 5 - 7 * seg.laugh + 2 * Math.sin(Math.PI * u) + blip
          : -DECLINE * (seg.start - seg.phraseStart) + spread * toneSt(seg.tone, u, seg.final) + seg.lift * u * u + blip + (seg.loud >= 1 ? 1.5 : 0);
        return centre * 2 ** (st / 12);
      });
    }
    return { play, stop, moods: Object.keys(MOODS), frequencies };
  })();

  const Quack = { parse, signature, words, matches, triage, think, glyph, stage, Voice, esc, LONGEST_WORD, WORDS_VERSION, WORDS_SHA256 };
  root.Quack = Quack;
  if (typeof module !== "undefined" && module.exports) module.exports = Quack;
})(typeof window !== "undefined" ? window : globalThis);
