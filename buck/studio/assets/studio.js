/* Shared by the studio pages: the top bar, a small element builder, saved state, and copy buttons. */
(() => {
  "use strict";
  // Paths from the buck folder. A page says how to get back there with data-root on its bar:
  // "../" for the pages in studio/ (the default), "" for buck/index.html itself.
  const PAGES = [["index", "Start", "index.html"], ["guide", "Guide", "studio/guide.html"], ["prototype", "Prototype", "studio/prototype.html"],
    ["kb", "Knowledge base", "studio/kb.html"], ["site", "Public site", "web/index.html"]];
  const bar = document.getElementById("bar");
  const root = bar && bar.dataset.root != null ? bar.dataset.root : "../";

  function h(tag, attrs = {}, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") el.className = v;
      else if (k === "html") el.innerHTML = v;
      else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else if (v !== false && v != null) el.setAttribute(k, v === true ? "" : v);
    }
    for (const kid of kids.flat(Infinity)) if (kid != null && kid !== false) el.append(kid);
    return el;
  }

  // State that survives a reload. A browser without storage still works; it just forgets.
  function saved(key, fallback) {
    let state = fallback;
    try { state = { ...fallback, ...JSON.parse(localStorage.getItem(key) || "{}") }; } catch { /* use the fallback */ }
    return { state, save() { try { localStorage.setItem(key, JSON.stringify(state)); } catch { /* shown, not saved */ } } };
  }

  // Replace an element's children. Lists are flattened and empty values dropped, which the DOM's own
  // replaceChildren does not do: it would print "null".
  function fill(el, ...kids) {
    el.replaceChildren(...kids.flat(Infinity).filter((k) => k != null && k !== false));
  }

  async function copy(text, btn) {
    const label = btn.textContent;
    try { await navigator.clipboard.writeText(text); btn.textContent = "Copied"; }
    catch { btn.textContent = "Select and copy by hand"; }
    setTimeout(() => { btn.textContent = label; }, 1500);
  }

  // A command with where to run it and a copy button.
  function command(cmd, where) {
    const btn = h("button", { class: "btn small", type: "button", onclick: () => copy(cmd, btn) }, "Copy");
    return h("div", {}, where ? h("span", { class: "where" }, `Run on: ${where}`) : null, h("div", { class: "cmd-row" }, h("pre", { class: "cmd" }, cmd), btn));
  }

  // Links in the data files are relative to the repository root, one folder above buck.
  const href = (link) => (/^https?:/.test(link) ? link : `${root}../${link}`);

  if (bar) {
    const here = bar.dataset.page;
    bar.append(h("div", { class: "wrap" },
      h("a", { class: "name", href: `${root}index.html` }, "Buck & Co. studio"),
      h("nav", { "aria-label": "Studio pages" }, PAGES.map(([id, label, url]) => h("a", { href: root + url, "aria-current": id === here ? "page" : null }, label)))));
  }

  window.Studio = { h, fill, saved, copy, command, href };
})();
