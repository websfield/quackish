/* The guide: every step comes from buck/guide.json. Progress and notes stay in this browser. */
(() => {
  "use strict";
  const S = window.BUCK_STUDIO;
  const { h, fill, saved, command, href } = window.Studio;
  const stages = S.guide.stages;
  const steps = stages.flatMap((stage) => stage.steps.map((step) => ({ ...step, stage })));
  const kb = new Map(S.kb.map((e) => [e.id, e]));
  const store = saved("buck-guide-v1", { done: {}, notes: {}, at: steps[0].id });
  const state = store.state;
  const WHERE = { computer: "your computer", robot: "the robot", browser: "a browser", phone: "a phone", desk: "" };
  const isAddress = (cmd) => /^(https?:|buck\/|site\/|tools\/|docs\/|hardware\/|sounds\/|final_|claude_|codex_)/.test(cmd) && !/[ <]/.test(cmd);

  const toc = document.getElementById("toc");
  const main = document.getElementById("step");

  function drawToc() {
    const count = steps.filter((s) => state.done[s.id]).length;
    fill(toc,
      h("div", { class: "progress" },
        h("strong", {}, `${count} of ${steps.length} steps done`),
        h("div", { class: "track", role: "img", "aria-label": `${count} of ${steps.length} steps done` }, h("i", { style: `width:${(100 * count) / steps.length}%` }))),
      stages.map((stage) => h("section", {},
        h("h2", {}, stage.title),
        h("ol", {}, stage.steps.map((step) => h("li", { class: state.done[step.id] ? "done" : "" },
          h("button", { type: "button", "aria-current": step.id === state.at ? "step" : null, onclick: () => go(step.id) },
            h("span", { class: "box", "aria-hidden": "true" }), h("span", {}, step.title, state.done[step.id] ? h("span", { class: "sr" }, " (done)") : null))))))));
  }

  // A thing to open is shown as a link; a thing to type is shown as a command with a copy button.
  function action(d) {
    const where = WHERE[d.where];
    let extra = null;
    if (d.cmd && isAddress(d.cmd)) extra = h("p", {}, h("a", { href: href(d.cmd), target: "_blank", rel: "noopener" }, d.cmd));
    else if (d.cmd) extra = command(d.cmd, where);
    return h("li", {}, d.text, extra);
  }

  function drawStep() {
    const i = steps.findIndex((s) => s.id === state.at);
    const step = steps[i] || steps[0];
    const prev = steps[i - 1], next = steps[i + 1];
    const note = h("textarea", { class: "field", id: "note", placeholder: "What happened, what you would change next time", oninput: (e) => { state.notes[step.id] = e.target.value; store.save(); } });
    note.value = state.notes[step.id] || "";
    const tick = h("input", { type: "checkbox", id: "done", onchange: (e) => { state.done[step.id] = e.target.checked; store.save(); drawToc(); } });
    tick.checked = !!state.done[step.id];

    fill(main,
      h("p", { class: "soft" }, `${step.stage.title}. Step ${i + 1} of ${steps.length}.`),
      h("h2", {}, step.title),
      step === step.stage.steps[0] ? h("p", { class: "measure soft" }, step.stage.intro) : null,
      h("p", { class: "goal" }, step.goal),
      h("div", { class: "facts" },
        h("div", {}, h("b", {}, "Time"), step.time),
        h("div", {}, h("b", {}, "Cost"), step.cost),
        step.rung != null ? h("div", {}, h("b", {}, "Skill ladder"), `Rung ${step.rung}`) : null,
        step.needs && step.needs.length ? h("div", {}, h("b", {}, "You need"), step.needs.join("; ")) : null),
      h("section", { class: "panel stack" }, h("h3", {}, "Why this step"), h("p", { class: "measure" }, step.why)),
      h("section", { class: "stack" }, h("h3", {}, "What to do"), h("ol", { class: "do" }, step.do.map(action))),
      h("section", { class: "panel check stack" },
        h("h3", {}, "How you know it worked"),
        h("p", { class: "goal" }, step.check),
        h("label", {}, tick, " This test passed"),
        h("label", { for: "note" }, "Your notes for this step"), note),
      h("section", { class: "stack" }, h("h3", {}, "If you get stuck"),
        h("dl", { class: "stuck" }, step.stuck.map((s) => [h("dt", {}, s.if), h("dd", {}, s.then)]))),
      h("section", { class: "stack" }, h("h3", {}, "Look it up"),
        h("ul", { class: "linklist" },
          (step.kb || []).map((id) => h("li", {}, h("a", { href: `kb.html#${id}` }, kb.get(id) ? kb.get(id).title : id))),
          (step.links || []).map((l) => h("li", {}, h("a", { href: href(l.href), target: "_blank", rel: "noopener" }, l.label))))),
      h("div", { class: "nav" },
        prev ? h("button", { class: "btn", type: "button", onclick: () => go(prev.id) }, `Back: ${prev.title}`) : h("span"),
        next ? h("button", { class: "btn main", type: "button", onclick: () => go(next.id) }, `Next: ${next.title}`) : h("span")));
  }

  function go(id, fromAddress) {
    if (!steps.some((s) => s.id === id)) return;
    state.at = id;
    store.save();
    if (!fromAddress) history.replaceState(null, "", `#${id}`);
    drawToc();
    drawStep();
    if (!fromAddress) main.scrollIntoView({ block: "start" });
  }

  window.addEventListener("hashchange", () => go(location.hash.slice(1), true));
  const known = (id) => steps.some((s) => s.id === id);
  go(known(location.hash.slice(1)) ? location.hash.slice(1) : known(state.at) ? state.at : steps[0].id, true);
})();
