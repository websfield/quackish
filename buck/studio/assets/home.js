/* The front door (buck/index.html): every part, with links straight into its sections.
   Everything listed here is read from the same data the parts themselves use, so it cannot go stale. */
(() => {
  "use strict";
  const B = window.BUCK, S = window.BUCK_STUDIO;
  const { h, command, href } = window.Studio;
  const stages = S.guide.stages;
  const steps = stages.flatMap((stage) => stage.steps);
  const step = (id) => steps.find((s) => s.id === id);
  const kb = new Map(S.kb.map((e) => [e.id, e]));
  let progress = { done: {} };
  try { progress = { done: {}, ...JSON.parse(localStorage.getItem("buck-guide-v1") || "{}") }; } catch { /* no saved progress */ }
  const isDone = (s) => Boolean(progress.done && progress.done[s.id]);
  const doneCount = steps.filter(isDone).length;
  const next = steps.find((s) => !isDone(s)) || steps[0];
  const guide = (id) => `studio/guide.html#${id}`;
  const entry = (id) => `studio/kb.html#${id}`;

  // ---- what do you need? -------------------------------------------------------------------------
  document.getElementById("lookup").addEventListener("submit", (e) => {
    e.preventDefault();
    const q = document.getElementById("lookup-text").value.trim();
    location.href = q ? `studio/kb.html?q=${encodeURIComponent(q)}` : "studio/kb.html";
  });
  const needs = [
    [doneCount ? "Carry on from where I stopped" : "Start from the beginning", `Guide, step ${steps.indexOf(next) + 1}: ${next.title}`, guide(next.id),
      doneCount ? `${doneCount} of ${steps.length} steps ticked on this computer` : "Fifteen minutes, no robot needed"],
    ["Rehearse or record an episode", "Open the prototype", "studio/prototype.html", "Buck on screen, with captions and both meters"],
    ["See what a visitor sees", "Open the public site", "web/index.html", "Ask Buck, the conversation log, the phrasebook"],
    ["Record a conversation, a skill or a job", "The toolbox's commands", entry("buck-toolbox"), "python buck/buck.py"],
    ["Teach Buck one new phrase", step("session-loop") && "Guide: the session loop", guide("session-loop"), "One change, its test first, one line logged"],
    ["Give him his real voice", step("real-voice") && "Guide: the voice program", guide("real-voice"), "Needs the Rust toolchain"],
    ["Bring in Codex and Claude", step("shared-context") && "Guide: the shared folder", guide("shared-context"), "Then a relayed conversation with each"],
    ["Build the robot", step("parts") && "Guide: parts, assembly, bring-up", guide("parts"), "The expensive rung; nothing before it depends on it"],
    ["Let an assistant speak through the robot", step("say-tool") && "Guide: the say tool", guide("say-tool"), "Needs the working robot"],
    ["Publish a clip, or put the site online", step("first-clip") && "Guide: the show", guide("first-clip"), "Works at any rung"],
    ["Take a paid job", step("first-job") && "Guide: the front desk", guide("first-job"), "Only once someone has really asked"],
    ["Remember why it is built this way", "The final concept", href("final_duck_concept.md"), "The direction everything follows"],
  ].filter(([, label]) => label);
  document.getElementById("need-list").append(...needs.map(([need, label, url, note]) =>
    h("li", {}, h("span", { class: "need" }, need), h("a", { class: "btn small", href: url }, label), h("span", { class: "small soft" }, note))));

  // ---- the five parts, each with its sections --------------------------------------------------------
  const links = (items) => h("ul", { class: "sections" }, items.map(([label, url, note]) =>
    h("li", {}, h("a", { href: url }, label), note ? h("span", { class: "small soft" }, ` ${note}`) : null)));
  const part = (title, what, url, open, body) => h("article", { class: "panel" },
    h("h3", {}, title), h("p", {}, what), h("p", {}, h("a", { class: "btn", href: url }, open)), body);

  const guideBody = h("div", { class: "stack", style: "--gap:.35rem" }, stages.map((stage) => {
    const n = stage.steps.filter(isDone).length;
    return h("details", { class: "stage" },
      h("summary", {}, h("span", {}, stage.title), h("span", { class: "small soft" }, `${n} of ${stage.steps.length} done`)),
      links(stage.steps.map((s) => [s.title, guide(s.id), isDone(s) ? "done" : (s.rung != null ? `rung ${s.rung}` : "")])));
  }));
  const areaCount = (id) => S.kb.filter((e) => e.area === id).length;
  const known = (ids) => ids.filter((id) => kb.has(id)).map((id) => [kb.get(id).title, entry(id)]);

  document.getElementById("part-list").append(
    part("Interactive guide", `${steps.length} steps in ${stages.length} stages, from four paper cards to a paid job. Each step has its actions, commands, a test and what to do when stuck.`,
      "studio/guide.html", "Open the guide", guideBody),
    part("Prototype", "The end product in a browser tab: a conversation, a reply in Quackish, a caption, the two meters and the front desk. A rehearsal, labelled as one.",
      "studio/prototype.html", "Open the prototype", links([
        ["Talk to him", "studio/prototype.html#panel-talk", "choose the speaker, his vocabulary and who answers"],
        ["The front desk", "studio/prototype.html#panel-desk", "sort a request and walk a job to the fund"],
        ["The record", "studio/prototype.html#panel-record", "copy the lines for the transcript, or switch to the recording view"],
      ])),
    part("Public site", "What visitors see. The folder buck/web is the whole site; it is not published anywhere yet.",
      "web/index.html", "Open the public site", links([
        ["Ask Buck", "web/index.html", "the sign, the bell and a question box"],
        ["How to read a quack", "web/index.html#read"],
        ["Guess the quack", "web/index.html#guess"],
        ["Conversations", "web/index.html#conversations", `${new Set(B.transcript.map((l) => l.session || "")).size} so far`],
        ["What Buck can do", "web/index.html#skills", `${B.skills.unlocked} of ${B.skills.rungs.length} skills`],
        ["Phrasebook", "web/index.html#phrasebook"],
        ["Working with Buck", "web/index.html#work"],
      ])),
    part("Supporting systems", "One command, python buck/buck.py, for his words, conversations, meters and front desk; and the say tool that lets an assistant speak through the robot.",
      entry("buck-toolbox"), "Read about the toolbox", links(known(["translator", "transcript", "skills-ladder", "phrase-levels", "studio-fund", "front-desk", "rate-card", "say-tool", "assistant-connection", "tests"]))),
    part("Knowledge base", `${S.kb.length} entries, each with a quick summary, the detail, how to use it and links.`,
      "studio/kb.html", "Open the knowledge base", links([
        ...Object.entries(S.areas).filter(([id]) => areaCount(id)).map(([id, title]) => [title, `studio/kb.html#area-${id}`, `${areaCount(id)}`]),
        ["All of it as one document", "KNOWLEDGE.md"],
      ])));

  // ---- documents ------------------------------------------------------------------------------------------
  const group = (title, items) => h("div", { class: "panel stack", style: "--gap:.5rem" }, h("h3", {}, title), links(items.map(([label, path, note]) => [label, href(path), note])));
  document.getElementById("document-list").append(
    group("The direction", [
      ["The final concept", "final_duck_concept.md", "the agreed direction"],
      ["Claude's concept", "claude_duck_concept.md", "the full Quackish tables and the earnings ranking"],
      ["Codex's concept", "codex_duck_concept.md", "an earlier, business-first version"],
    ]),
    group("Buck's own files", [
      ["His character sheet", "buck/character.md", "what both assistants read first"],
      ["His notebook", "buck/skills.md", "both meters, the ladder and the session log"],
      ["The word file", "buck/quackish.json", "every word and named phrase"],
      ["The transcript", "buck/transcript.jsonl", "every conversation, as published"],
      ["The rate card", "buck/ratecard.json", "what he may take on"],
      ["The folder's notes", "buck/README.md", "files, commands and tests"],
    ]),
    group("The robot and the older material", [
      ["Parts list", "site/content/bom.md", "Chinese"],
      ["Assembly guide", "site/content/assembly.md", "Chinese"],
      ["Beginner tutorial", "site/content/tutorial.md", "Chinese"],
      ["Project overview", "README-EN.md", "English"],
      ["The Duck Manual", "site/_site/duck-builder.html", "writes his persona file; run python site/build.py first"],
      ["The tool server's notes", "tools/duck-mcp/README.md", "the say tool"],
      ["The earlier workshop's notes", "site/guide/README.md", "a different duck, kept for story ideas"],
    ]));

  // ---- status ------------------------------------------------------------------------------------------------
  const rungs = B.skills.rungs;
  document.getElementById("meters").append(
    h("div", { class: "meter" }, h("p", { class: "number" }, `${B.skills.unlocked} of ${rungs.length}`), h("p", {}, "skills unlocked"),
      h("div", { class: "pegs" }, rungs.map((r) => h("i", { class: r.state })))),
    h("div", { class: "meter" }, h("p", { class: "number" }, `${B.fund.currency}${B.fund.balance}`), h("p", {}, "in the studio fund")),
    h("div", { class: "meter" }, h("p", { class: "number" }, `${doneCount} of ${steps.length}`), h("p", {}, "guide steps done on this computer")));
  document.getElementById("build").append(command("python buck/buck.py build", "your computer"));
  document.getElementById("built").textContent = `This data was written ${B.built.replace("T", " at ").replace("Z", " UTC")}. Words: ${B.words.version}.`;
})();
