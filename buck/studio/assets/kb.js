/* The knowledge base: entries from buck/kb/*.json, filtered by area and by search. */
(() => {
  "use strict";
  const S = window.BUCK_STUDIO;
  const { h, command, href } = window.Studio;
  const entries = S.kb;
  const byId = new Map(entries.map((e) => [e.id, e]));
  const STATUS = { exists: "already in the repository", "built-here": "built for Buck", proposed: "proposed, not built" };
  const WHERE = { computer: "your computer", robot: "the robot", browser: "a browser", phone: "a phone", desk: "" };
  const find = document.getElementById("find");
  const list = document.getElementById("list");
  const areasEl = document.getElementById("areas");
  let area = "all";

  const text = (e) => [e.title, e.id, e.summary, ...e.details, ...e.use.map((u) => `${u.do} ${u.cmd || ""}`), e.for_buck].join(" ").toLowerCase();
  const haystack = new Map(entries.map((e) => [e.id, text(e)]));
  const isAddress = (cmd) => /^(https?:|buck\/|site\/|tools\/|docs\/|hardware\/|sounds\/|deploy\/|final_|claude_|codex_)/.test(cmd) && !/[ <]/.test(cmd);

  function use(u) {
    let extra = null;
    if (u.cmd && isAddress(u.cmd)) extra = h("p", {}, h("a", { href: href(u.cmd), target: "_blank", rel: "noopener" }, u.cmd));
    else if (u.cmd) extra = command(u.cmd, WHERE[u.where]);
    return h("div", {}, h("p", {}, u.do), extra);
  }

  function entryEl(e) {
    return h("details", { class: "panel entry", id: e.id },
      h("summary", {}, h("h2", {}, e.title), h("span", { class: "tag" }, STATUS[e.status] || e.status), h("p", {}, e.summary)),
      h("div", { class: "body" },
        h("section", {}, h("h3", {}, "In depth"), h("ul", {}, e.details.map((d) => h("li", {}, d)))),
        e.use.length ? h("section", {}, h("h3", {}, "How to use it"), h("div", { class: "uses" }, e.use.map(use))) : null,
        e.links.length ? h("section", {}, h("h3", {}, "Links"),
          h("ul", { class: "linklist" }, e.links.map((l) => h("li", {}, h("a", { href: href(l.href), target: "_blank", rel: "noopener" }, l.label))))) : null,
        h("section", { class: "meta" },
          h("p", {}, h("strong", {}, "What was checked: "), e.tested),
          h("p", {}, h("strong", {}, "For Buck: "), e.for_buck)),
        e.related.length ? h("section", {}, h("h3", {}, "Related"),
          h("div", { class: "related" }, e.related.map((id) => h("a", { class: "btn small", href: `#${id}` }, byId.get(id).title)))) : null));
  }

  function draw() {
    const q = find.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const hit = (e) => q.every((word) => haystack.get(e.id).includes(word));
    const found = entries.filter(hit);
    const shown = found.filter((e) => area === "all" || e.area === area);
    areasEl.replaceChildren(...[["all", "Everything"], ...Object.entries(S.areas)].map(([id, title]) => {
      const n = id === "all" ? found.length : found.filter((e) => e.area === id).length;
      return h("li", {}, h("button", { type: "button", "aria-pressed": String(area === id), onclick: () => { area = id; draw(); } }, h("span", {}, title), h("span", {}, String(n))));
    }));
    document.getElementById("count").textContent = `${shown.length} of ${entries.length} entries shown.`;
    if (!shown.length) { list.replaceChildren(h("p", { class: "soft" }, "Nothing matches that. Try one shorter word, or choose Everything.")); return; }
    if (q.length) {
      // a search lists the best matches first: words found in the title or the id count most
      const score = (e) => q.reduce((n, word) => n + (`${e.title} ${e.id}`.toLowerCase().includes(word) ? 2 : 0), 0);
      list.replaceChildren(...[...shown].sort((a, b) => score(b) - score(a)).map(entryEl));
      return;
    }
    const groups = Object.entries(S.areas).map(([id, title]) => [title, shown.filter((e) => e.area === id)]).filter(([, items]) => items.length);
    list.replaceChildren(...groups.flatMap(([title, items]) => [h("h2", { class: "soft", style: "font-size:var(--step-1);margin-top:.6rem" }, title), ...items.map(entryEl)]));
  }

  // An address such as kb.html#say-tool opens that entry; kb.html#area-robot-body shows one area.
  function openFromAddress() {
    const id = location.hash.slice(1);
    if (id.startsWith("area-") && S.areas[id.slice(5)]) {
      area = id.slice(5);
      find.value = "";
      draw();
      window.scrollTo(0, 0);
      return;
    }
    if (!byId.has(id)) return;
    if (area !== "all" && byId.get(id).area !== area) area = "all";
    find.value = "";
    draw();
    const el = document.getElementById(id);
    el.open = true;
    el.scrollIntoView({ block: "start" });
  }

  find.value = new URLSearchParams(location.search).get("q") || "";   // kb.html?q=battery, from the front door
  find.addEventListener("input", draw);
  window.addEventListener("hashchange", openFromAddress);
  draw();
  openFromAddress();
})();
