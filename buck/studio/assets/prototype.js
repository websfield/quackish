/* The prototype: one rehearsal session of the whole loop.
   conversation -> reply in Quackish -> caption -> record; request -> front desk -> job -> fund. */
(() => {
  "use strict";
  const B = window.BUCK, S = window.BUCK_STUDIO, Q = window.Quack;
  const { h, saved, copy } = window.Studio;
  const words = Q.words(B.words);
  const $ = (sel) => document.querySelector(sel);
  const taught = B.skills.phrases || [];
  const taughtLines = taught.map((id) => words.phraseById.get(id).tokens);
  const today = new Date().toISOString().slice(0, 10);
  const fresh = () => ({ level: B.skills.level, lines: [], coins: 0, job: null });
  const store = saved("buck-prototype-v1", fresh());
  const state = store.state;

  const duck = Q.stage($("#duck"));
  const name = (who) => ({ viewer: "A viewer", human: "His human", codex: "Codex", claude: "Claude" }[who] || who);

  // ---- the frame ---------------------------------------------------------------------------------
  function drawMeters() {
    const rungs = B.skills.rungs;
    // In a rehearsal the vocabulary level stands in for the ladder: a level's rung and those below it light up.
    const lit = (r) => (r.rung <= state.level && state.level > 0) || r.state === "works";
    $("#frame-meters").replaceChildren(
      h("div", {}, h("b", {}, `${rungs.filter(lit).length} of ${rungs.length}`), "skills unlocked",
        h("div", { class: "pegs" }, rungs.map((r) => h("i", { class: lit(r) ? "works" : "" })))),
      h("div", {}, h("b", {}, `${state.coins} coins`), "rehearsal fund"));
    $("#frame-label").textContent = "Rehearsal on a screen. The voice is a browser copy and the coins are story coins.";
  }

  function show(line, text, mood, gesture, card) {
    $("#said").replaceChildren(h("div", { html: Q.glyph(line, words) }), h("p", { class: "means" }, text));
    const note = $("#frame-note");
    note.hidden = !card;
    note.textContent = card || "";
    Q.Voice.play(words.voice(line), mood || "happy", { open: duck.open });
    duck.gesture(gesture);
  }

  // ---- the record ----------------------------------------------------------------------------------
  const turn = () => String(state.lines.reduce((n, l) => Math.max(n, Number(l.turn) || 0), 0)).padStart(3, "0");
  const nextTurn = () => String(Number(turn()) + 1).padStart(3, "0");
  const stamp = () => `${new Date().toISOString().slice(0, 19)}Z`;
  const session = `rehearsal-${today}`;

  function heard(who, text) {
    state.lines.push({ turn: nextTurn(), at: stamp(), from: who, to: "buck", text, session });
    $("#asked-who").textContent = name(who);
    $("#asked-text").textContent = text;
  }
  function said(reply, chosenBy, to) {
    const phrase = words.phraseByTokens.get(reply.say);
    const line = { turn: turn(), at: stamp(), from: "buck", to: to || "everyone" };
    if (phrase) line.phrase_id = phrase.id;
    Object.assign(line, { tokens: reply.say, text: reply.text, chosen_by: chosenBy, played: "browser", words: words.version, mood: reply.mood || "happy", session });
    state.lines.push(line);
    if (reply.card) state.lines.push({ turn: turn(), at: stamp(), from: "narrator", text: reply.card, session });
    show(reply.say, reply.text, reply.mood, reply.gesture, reply.card);
    store.save();
    drawRecord();
  }
  function drawRecord() {
    const el = $("#record");
    el.replaceChildren(...state.lines.map((l) => h("div", {},
      h("b", {}, l.from === "narrator" ? "card" : l.from),
      h("span", {}, l.from === "buck" ? `${words.show(l.tokens)}  ${l.text}  (${l.chosen_by === "human" ? "assisted" : "rehearsal brain"})` : l.text))));
    if (!state.lines.length) el.append(h("p", { class: "soft" }, "Nothing said yet."));
    el.scrollTop = el.scrollHeight;
  }

  // ---- talking --------------------------------------------------------------------------------------
  const levelSel = $("#level");
  for (const [n, label] of Object.entries(B.words.levels)) levelSel.append(h("option", { value: n }, `Level ${n}: ${label.toLowerCase()}`));
  levelSel.value = String(state.level);
  levelSel.addEventListener("change", () => { state.level = Number(levelSel.value); store.save(); drawMeters(); drawPicker(); });

  const mode = () => document.querySelector('input[name="mode"]:checked').value;
  let waiting = null; // who Buck is answering when the human chooses
  function drawPicker() {
    const have = words.available(state.level, taught);
    const items = [...have.phrases.map((p) => ({ say: p.tokens, text: p.text })), ...have.words.map((w) => ({ say: w.tokens, text: w.gloss }))];
    const seen = new Set();
    $("#picker").replaceChildren(...items.filter((i) => !seen.has(i.say) && seen.add(i.say)).map((i) =>
      h("button", { class: "chip", type: "button", onclick: () => choose(i) }, h("span", { html: Q.glyph(i.say, words) }), h("span", { class: "means" }, i.text))));
  }
  function choose(item) {
    const earned = item.say === "ke4 ko1" ? "paid" : item.say === "ke4" ? "checked" : null;
    const reached = { checked: ["checked", "delivered", "paid"], paid: ["paid"] }[earned] || [];
    if (earned && !(state.job && reached.includes(state.job.stage))) {
      $("#why").textContent = earned === "checked"
        ? "He says “job done” only after his human has checked a job. Use the front desk below."
        : "He says “paid” only after a payment is confirmed. Use the front desk below.";
      return;
    }
    $("#why").textContent = "You chose this reply, so it is recorded as assisted.";
    said({ say: item.say, text: words.caption(item.say), mood: "happy", gesture: "nod" }, "human", waiting);
  }
  document.querySelectorAll('input[name="mode"]').forEach((r) => r.addEventListener("change", () => { $("#chooser").hidden = mode() !== "human"; }));

  $("#talk").addEventListener("submit", (e) => {
    e.preventDefault();
    const text = $("#text").value.trim();
    if (!text) { $("#text").focus(); return; }
    const who = $("#who").value;
    heard(who, text);
    $("#text").value = "";
    waiting = who;
    if (mode() === "human") {
      $("#why").textContent = "Now pick Buck's reply below.";
      store.save();
      drawRecord();
      return;
    }
    const r = Q.think(text, B.brain, state.level, taughtLines);
    $("#why").textContent = `The rehearsal brain read this as “${r.intent.replace(/_/g, " ")}” and used the richest reply level ${state.level} allows.`;
    said(r, "rehearsal_brain", who);
  });

  // ---- the front desk --------------------------------------------------------------------------------
  const deskLine = (id) => {
    const set = B.brain.desk.find((d) => d.id === id);
    return [...set.replies].reverse().find((r) => r.level <= state.level) || set.replies[0];
  };
  const offer = (id) => S.ratecard.offers.find((o) => o.id === id);

  function drawDesk() {
    const el = $("#desk-result");
    const job = state.job;
    if (!job) { el.replaceChildren(); return; }
    if (job.decision === "forward") {
      el.replaceChildren(h("p", {}, h("span", { class: "tag warn" }, "Forward to his human"), " No work starts and nothing is promised."),
        h("ul", {}, job.reasons.map((r) => h("li", {}, r))));
      return;
    }
    const o = offer(job.offer);
    const step = (label, stage, next, run) => h("button", { class: `btn small${job.stage === stage ? " main" : ""}`, type: "button", disabled: job.stage !== stage, onclick: () => { run(); job.stage = next; store.save(); drawDesk(); drawMeters(); } }, label);
    const price = o.paid ? o.price_guess : 0;
    el.replaceChildren(
      h("p", {}, h("span", { class: "tag works" }, "Standard"), ` On the rate card as “${o.name}”: ${o.what.charAt(0).toLowerCase()}${o.what.slice(1)}.`),
      h("div", { class: "steps-desk" },
        step("His human agrees scope and price", "received", "accepted", () => said(Q.think("can you make this", B.brain, state.level, taughtLines), "rehearsal_brain", "viewer")),
        step("His human checks the finished work", "accepted", "checked", () => said(deskLine("desk_checked"), "rehearsal_brain", "human")),
        step(o.paid ? `Payment confirmed (${price} story coins)` : "Delivered (a learning project, no payment)", "checked", o.paid ? "paid" : "delivered", () => {
          if (o.paid) { state.coins += price; said(deskLine("desk_paid"), "rehearsal_brain", "human"); }
        })),
      h("p", { class: "small soft" }, job.stage === "delivered" ? "Delivered. Nothing was paid, so the fund does not move and he has no payment to announce."
        : job.stage === "paid" ? "Done. On the real desk the amount left after costs goes into the fund: python buck/buck.py desk paid J001 --amount N --costs N"
        : "Each step is his human's. The prices here are guesses and the coins are story coins."));
  }
  $("#desk").addEventListener("submit", (e) => {
    e.preventDefault();
    const text = $("#request").value.trim();
    if (!text) { $("#request").focus(); return; }
    const result = Q.triage(text, S.ratecard);
    heard("viewer", text);
    state.job = { ...result, stage: "received" };
    if (result.decision === "forward") said(deskLine("desk_forwarded"), "rehearsal_brain", "viewer");
    else { store.save(); drawRecord(); }
    drawDesk();
  });
  document.querySelectorAll("[data-fill]").forEach((b) => b.addEventListener("click", () => { $("#request").value = b.dataset.fill; $("#request").focus(); }));

  // ---- the record's buttons ---------------------------------------------------------------------------
  $("#copy-record").addEventListener("click", (e) => copy(state.lines.map((l) => JSON.stringify(l)).join("\n"), e.currentTarget));
  $("#recording").addEventListener("click", (e) => {
    const on = document.body.classList.toggle("recording");
    e.currentTarget.textContent = on ? "Show the controls" : "Recording view";
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") document.body.classList.remove("recording"); });
  $("#reset").addEventListener("click", () => {
    Object.assign(state, fresh());
    store.save();
    levelSel.value = String(state.level);
    $("#asked-who").textContent = "Waiting";
    $("#asked-text").textContent = "Say something to Buck.";
    start();
  });

  function start() {
    const first = words.available(0).phrases[0];
    $("#said").replaceChildren(h("div", { html: Q.glyph(first.tokens, words) }), h("p", { class: "means" }, first.text));
    $("#frame-note").hidden = true;
    $("#why").textContent = "";
    drawMeters(); drawPicker(); drawRecord(); drawDesk();
  }
  start();
})();
