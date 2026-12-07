/* The public site: everything on it that changes is drawn from assets/data.js, which
   `python buck/buck.py build` writes from the files in buck/. The fixed wording is in index.html. */
(() => {
  "use strict";
  const B = window.BUCK;
  const Q = window.Quack;
  const words = Q.words(B.words);
  const level = B.skills.level;
  const taught = B.skills.phrases || [];
  const taughtLines = taught.map((id) => words.phraseById.get(id).tokens);
  const known = words.available(level, taught);
  // "Job done" and "Paid" are in the phrasebook, but he only says them when they are true.
  const sayable = known.phrases.filter((p) => !p.only_after);
  const $ = (sel) => document.querySelector(sel);
  // site.json is typed by hand. A clip address becomes a link only if it is a web address: a bare
  // host or a path would turn into a link inside this folder, and anything else has no business in
  // an href. Otherwise the page says, truthfully, that there is no clip yet.
  const clip = /^https?:\/\/[^/\s]/i.test(B.site.video_url || "") ? B.site.video_url : "";

  function h(tag, attrs = {}, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") el.className = v;
      else if (k === "html") el.innerHTML = v;
      else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else if (v !== false && v != null) el.setAttribute(k, v === true ? "" : v);
    }
    for (const kid of kids.flat()) if (kid != null) el.append(kid);
    return el;
  }
  const quackCard = (line, text) => [h("div", { html: Q.glyph(line, words) }), h("p", { class: "means" }, text)];

  // ---- hero ------------------------------------------------------------------------------------
  const duck = Q.stage($("#duck"));
  const heroQuack = $("#hero-quack");
  const heroNote = $("#hero-note");
  function speak(line, mood, gesture) {
    Q.Voice.play(words.voice(line), mood || "happy", { open: duck.open });
    duck.gesture(gesture);
  }
  function heroSay(line, text, mood, gesture, note) {
    heroQuack.replaceChildren(...quackCard(line, text));
    heroNote.hidden = !note;
    heroNote.textContent = note || "";
    speak(line, mood, gesture);
  }
  $("#hook").textContent = B.site.hook;
  const first = known.phrases[0];
  heroQuack.replaceChildren(...quackCard(first.tokens, first.text));

  let bell = 0;
  $("#bell").addEventListener("click", () => {
    const p = sayable[bell % sayable.length];
    bell += 1;
    heroSay(p.tokens, p.text, "happy", "nod", "");
  });
  $("#ask").addEventListener("submit", (e) => {
    e.preventDefault();
    const text = $("#ask-text").value.trim();
    if (!text) { $("#ask-text").focus(); return; }
    const r = Q.think(text, B.brain, level, taughtLines);
    heroSay(r.say, r.text, r.mood, r.gesture, r.card);
  });

  // ---- the two meters ------------------------------------------------------------------------------
  const rungs = B.skills.rungs;
  const money = `${B.fund.currency}${B.fund.balance.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
  $("#meters").append(
    h("div", { class: "meter" },
      h("p", { class: "number" }, `${B.skills.unlocked} of ${rungs.length}`),
      h("p", {}, "skills unlocked"),
      h("div", { class: "pegs", role: "img", "aria-label": `${B.skills.unlocked} of ${rungs.length} skills work` }, rungs.map((r) => h("i", { class: r.state })))),
    h("div", { class: "meter" },
      h("p", { class: "number" }, money),
      h("p", {}, "in the studio fund"),
      h("p", { class: "small soft" }, B.fund.balance > 0 ? "Real money set aside, after costs." : "It starts at zero and is shown at zero.")),
  );

  // ---- how to read a quack ---------------------------------------------------------------------------
  const chip = (line, text, mood, wide) => h("button", { class: `chip${wide ? " wide" : ""}`, type: "button",
    onclick: () => speak(line, mood || "happy") }, h("span", { html: Q.glyph(line, words) }), h("span", { class: "means" }, text));
  const word = (id) => words.byId.get(id);
  // A root such as ga has no rising tone in quackish-v2. Asking for that missing word
  // threw and stopped the rest of the page, including the job menu and the footer.
  const shapeRoot = B.words.roots.find((r) => B.words.shapes.every((s) => words.byId.has(`${r.id}${s.tone}`)));
  $("#shapes").append(...B.words.shapes.map((s) => {
    const w = word(`${shapeRoot.id}${s.tone}`);
    return chip(w.tokens, `${s.name}: ${w.gloss}`);
  }));
  $("#roots").append(...B.words.roots.map((r) => chip(`${r.id}1`, r.idea)));
  $("#sums").append(...["bu2_bu1", "he1_he1", "ma4_lo1"].map((id) => {
    const w = word(id);
    return chip(w.tokens, `${w.built_from} = ${w.gloss}`, "happy", true);
  }));

  // ---- guess the quack -----------------------------------------------------------------------------------
  const guess = { answer: null, right: 0, played: 0, last: null };
  const guessCard = $("#guess-card");
  function shuffle(list) {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i -= 1) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  function newRound() {
    const pool = sayable.filter((p) => p !== guess.last);
    guess.answer = pool[Math.floor(Math.random() * pool.length)];
    guess.last = guess.answer;
    const others = shuffle(sayable.filter((p) => p !== guess.answer)).slice(0, 3);
    const options = shuffle([guess.answer, ...others]);
    const again = h("button", { class: "btn small", type: "button", onclick: () => speak(guess.answer.tokens, "happy") }, "Hear it again");
    const list = h("div", { class: "choices" }, options.map((p) => h("button", { class: "btn", type: "button", onclick: (e) => choose(p, e.currentTarget, list) }, p.text)));
    guessCard.replaceChildren(h("p", { class: "soft" }, "What did Buck say?"), list, h("p", {}, again), h("div", { id: "guess-reveal", "aria-live": "polite" }));
    speak(guess.answer.tokens, "happy");
  }
  function choose(p, btn, list) {
    if (list.dataset.done) return;
    list.dataset.done = "1";
    guess.played += 1;
    const right = p === guess.answer;
    if (right) guess.right += 1;
    btn.classList.add(right ? "right" : "wrong");
    for (const b of list.children) { if (b.textContent === guess.answer.text) b.classList.add("right"); b.disabled = true; }
    document.getElementById("guess-reveal").append(
      h("p", { class: "soft" }, right ? "Yes. He said:" : "Not quite. He said:"),
      h("div", { class: "quack" }, quackCard(guess.answer.tokens, guess.answer.text)));
    $("#guess-score").textContent = `${guess.right} right out of ${guess.played}.`;
    $("#guess-play").textContent = "Play another";
  }
  $("#guess-play").addEventListener("click", newRound);

  // ---- conversations -----------------------------------------------------------------------------------
  const PLAYED = { text_only: "shown as text", browser: "on-screen voice", computer_voice: "his real voice, from a computer",
    robot_sent: "sent to the robot", robot_heard: "spoken by the robot" };
  const CHOSEN = { human: "assisted: his human chose this reply", rehearsal_brain: "rehearsal: a rule list chose this reply", buck: "Buck's own reply" };
  const name = (who) => who.charAt(0).toUpperCase() + who.slice(1);
  const playIcon = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1l9 5-9 5z"/></svg>';

  function lineEl(l) {
    if (l.from === "narrator") return h("div", { class: "line card-line" }, h("span", { class: "who soft" }), h("p", { class: "note" }, l.text));
    if (l.from !== "buck") return h("div", { class: "line them" }, h("span", { class: "who" }, name(l.from)), h("p", { class: "said" }, `“${l.text}”`));
    return h("div", { class: "line buck" }, h("span", { class: "who" }, "Buck"),
      h("div", { class: "card" },
        h("button", { class: "play", type: "button", "aria-label": `Hear Buck say: ${l.text}`, html: playIcon, onclick: () => speak(l.tokens, l.mood) }),
        h("div", { class: "quack" }, quackCard(l.tokens, l.text)),
        h("div", { class: "tags small" }, h("span", {}, CHOSEN[l.chosen_by] || l.chosen_by), h("span", {}, PLAYED[l.played] || l.played))));
  }

  // sessions, newest first; inside a session the turns run in order
  const sessions = [];
  for (const l of B.transcript) {
    const key = `${l.session || ""}|${(l.at || "").slice(0, 10)}`;
    let s = sessions.find((x) => x.key === key);
    if (!s) { s = { key, label: l.session, date: (l.at || "").slice(0, 10), example: !!l.example, turns: new Map() }; sessions.push(s); }
    if (!s.turns.has(l.turn)) s.turns.set(l.turn, []);
    s.turns.get(l.turn).push(l);
  }
  sessions.reverse();
  const logEl = $("#log");
  const FIRST = 3;
  function sessionEl(s) {
    const title = s.example ? "An example conversation" : (s.label ? name(s.label.replace(/[-_]/g, " ")) : "Conversation");
    return h("article", { class: "session" },
      h("header", {}, h("h3", {}, title),
        s.example ? h("span", { class: "tag warn" }, "Example, not a real exchange") : h("span", { class: "soft small" }, s.date)),
      [...s.turns.values()].map((lines) => h("div", { class: "turn" }, lines.map(lineEl))));
  }
  if (!sessions.length) logEl.append(h("p", { class: "soft" }, "No conversations yet. The first one will appear here."));
  sessions.slice(0, FIRST).forEach((s) => logEl.append(sessionEl(s)));
  const more = $("#log-more");
  more.hidden = sessions.length <= FIRST;
  more.addEventListener("click", () => { sessions.slice(FIRST).forEach((s) => logEl.append(sessionEl(s))); more.hidden = true; });

  // ---- skills ----------------------------------------------------------------------------------------------
  const STATE = { idea: "not yet", trying: "trying", works: "works" };
  const countsWhen = (r) => `It counts when: ${r.test.charAt(0).toLowerCase()}${r.test.slice(1)}.`;
  $("#ladder").append(...rungs.map((r) => h("li", { class: r.state },
    h("span", { class: "gain" }, r.gain),
    h("span", { class: `tag ${r.state}` }, STATE[r.state]),
    h("span", { class: "more" }, [r.words ? `Unlocks: ${r.words.toLowerCase()}. ` : "", countsWhen(r)].join("")))));

  // ---- phrasebook --------------------------------------------------------------------------------------------
  const bookEl = $("#book");
  const find = $("#book-find");
  const allBtn = $("#book-all");
  let showAll = false;
  function drawBook() {
    const have = showAll ? words.available(6) : known;
    const q = find.value.trim().toLowerCase();
    const hit = (...texts) => !q || texts.some((t) => t && t.toLowerCase().includes(q));
    const groups = [
      ["Phrases he says", have.phrases.filter((p) => hit(p.text, p.tokens, p.id)).map((p) => chip(p.tokens, p.text, "happy", true))],
      ["Root words", have.words.filter((w) => w.kind === "root" && hit(w.en, w.tokens)).map((w) => chip(w.tokens, w.en))],
      ["Two-quack words", have.words.filter((w) => w.kind !== "root" && hit(w.en, w.tokens, w.built_from)).map((w) => chip(w.tokens, w.en))],
    ].filter(([, chips]) => chips.length);
    bookEl.replaceChildren(...groups.map(([title, chips]) => h("section", {}, h("h3", {}, title), h("div", { class: "chips" }, chips))));
    $("#book-empty").hidden = groups.length > 0;
    $("#book-lead").textContent = showAll
      ? `The whole of Quackish: ${B.words.words.length} words and ${B.words.phrases.length} named phrases. Buck is still growing into most of it.`
      : `Buck knows ${known.phrases.length} phrases${known.words.length ? ` and ${known.words.length} words` : ""} today. Press one to hear it.`;
  }
  find.addEventListener("input", drawBook);
  allBtn.addEventListener("click", () => {
    showAll = !showAll;
    allBtn.setAttribute("aria-pressed", String(showAll));
    allBtn.textContent = showAll ? "Show only what he knows today" : "Show the whole dictionary";
    drawBook();
  });
  drawBook();

  // ---- working with Buck ----------------------------------------------------------------------------------------
  $("#work-status").textContent = B.offers.open
    ? "Buck takes templated jobs for the family fund: landing pages, AEO, GEO and site audits. Pay what you want, $1 to $6 or lots lots. Fred checks everything before it leaves."
    : "Buck is not taking paid work yet. He is practising, and a week with a new skill and no income is still a good week.";
  $("#offers").append(...B.offers.list.map((o) => h("div", { class: "card stack", style: "--gap:.3rem" },
    h("h4", {}, o.name), h("p", {}, `${o.what}.`), o.paid ? null : h("p", { class: "small soft" }, "Not for sale."))));
  $("#forwarded").append(...B.offers.forwarded.map((r) => h("li", {}, r)));
  const contact = $("#contact");
  if (B.site.contact_email) contact.append("To ask about a job, write to ", h("a", { href: `mailto:${B.site.contact_email}` }, B.site.contact_email), ". A person reads every message.");
  else if (clip) contact.append("The best way to reach him is a comment on ", h("a", { href: clip }, B.site.video_label || "his latest clip"), ". One comment is answered in each episode.");
  else contact.append(h("span", { class: "soft" }, "There is no request form yet. When Buck is ready for visitors' jobs, the way to ask will be here."));

  // ---- what happens next ---------------------------------------------------------------------------------------------
  // skills.next is a rung number, or null once every rung works. Rung 0 is a rung, so compare with
  // null: a truth test would tell a first-day visitor the ladder is finished.
  const upcoming = B.skills.next == null ? null : rungs.find((r) => r.rung === B.skills.next);
  const nextRung = $("#next-rung");
  if (upcoming) {
    nextRung.classList.add("card");
    nextRung.append(
      h("span", { class: `tag ${upcoming.state}` }, upcoming.state === "trying" ? "He is trying this now" : "Next on the ladder"),
      h("h3", {}, upcoming.gain),
      h("p", { class: "soft" }, countsWhen(upcoming)));
  } else if (rungs.every((r) => r.state === "works")) {
    // Said only when it is true. Page data with no `next` in it leaves this space empty.
    nextRung.append(h("p", { class: "lede" }, "Every rung on the ladder works."));
  }
  // Following him means a clip to watch. A contact address is for jobs and belongs to the section above.
  const follow = $("#next-follow");
  if (clip) follow.append("Watch ", h("a", { href: clip }, B.site.video_label || "his latest clip"), ".");
  else follow.textContent = "There is nowhere to follow him yet.";
  $("#next-date").textContent = `This page's data was written on ${B.built.slice(0, 10)}.`;

  // ---- footer ------------------------------------------------------------------------------------------------------
  $("#made-by").textContent = `${B.site.name} is made by ${B.site.made_by}. His human operates the robot and decides what is published.`;
  $("#built").textContent = `Words: ${B.words.version}. Page data written ${B.built.slice(0, 10)}.`;
})();
