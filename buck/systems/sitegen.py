# -*- coding: utf-8 -*-
"""Turns Buck's data files into what the pages read.

The pages are static and open straight from disk, so they cannot fetch JSON. `build` writes the
data as two small scripts instead: one for the public site, one for the private studio pages. It
also writes the two documents meant for reading: `skills.md` and `KNOWLEDGE.md`.

Only public things go into the public file: the job list and the fund's entries stay out of it.

One hand-written file is touched: the public page's title, description and share card are written
into a marked block of `web/index.html`, so they cannot disagree with `site.json`.
"""
import html
import json

import meters
import store
import transcript

AREAS = {
    "start-here": "Start here",
    "character": "Character",
    "voice-language": "Voice and language",
    "show": "The show and the public site",
    "assistants": "Codex and Claude",
    "jobs": "Jobs and the family fund",
    "robot-body": "Robot: body",
    "robot-software": "Robot: software",
    "build-tools": "Build and bring-up tools",
    "docs": "Documents",
    "external": "Outside this repository",
}
KINDS = ("service", "tool", "doc", "hardware", "data", "concept", "external", "page")
WHERE = ("computer", "robot", "browser", "phone", "desk")


def knowledge() -> list:
    """Every knowledge-base entry: the files in `kb/`, in name order."""
    entries = []
    for path in sorted((store.home() / "kb").glob("*.json")):
        entries += json.loads(path.read_text(encoding="utf-8"))
    return entries


def public_data(words) -> dict:
    skills = meters.skills()
    card = store.read_json("ratecard.json")
    return {
        "built": store.now(),
        "site": store.read_json("site.json"),
        "words": words.data,
        "skills": {"rungs": skills["rungs"], "unlocked": meters.unlocked(skills), "level": meters.level(skills),
                   "phrases": meters.taught(skills), "next": meters.next_rung(skills)},
        "fund": {"balance": meters.balance(), "currency": card["currency"]},
        "offers": {"open": card["open"], "list": [{k: o[k] for k in ("id", "name", "what", "paid")} for o in card["offers"]],
                   "forwarded": [r["public"] for r in card["forward_rules"] if r.get("public")]},
        "brain": store.read_json("brain.json"),
        "transcript": transcript.read(),
    }


PAGE = "web/index.html"
HEAD_START, HEAD_END = b"<!-- head:start -->", b"<!-- head:end -->"
THEME = "#1f5d50"   # the --mat token of web/assets/buck.css; a test holds the two together
SHARE_IMAGE = "assets/share.png"   # 1200 x 630, captured from studio/share-card.html


def head(site: dict) -> list:
    """The tags between the page's markers, one per line. The share image and the page's address
    are only written once there is an address: a link preview ignores a relative image, so a tag
    without one would look finished and do nothing."""
    def esc(value) -> str:
        return html.escape(str(value), quote=False).replace('"', "&quot;")

    name, hook = site["name"], site["hook"]
    description = site.get("description") or hook
    lines = [f"<title>{esc(name)}</title>",
             f'<meta name="description" content="{esc(description)}">',
             f'<meta name="theme-color" content="{THEME}">',
             '<meta property="og:type" content="website">',
             f'<meta property="og:site_name" content="{esc(name)}">',
             f'<meta property="og:title" content="{esc(name)}">',
             f'<meta property="og:description" content="{esc(description)}">']
    url = site.get("url", "")
    if url:
        url = url if url.endswith("/") else url + "/"
        lines += [f'<link rel="canonical" href="{esc(url)}">',
                  f'<meta property="og:url" content="{esc(url)}">',
                  f'<meta property="og:image" content="{esc(url + SHARE_IMAGE)}">',
                  '<meta property="og:image:width" content="1200">',
                  '<meta property="og:image:height" content="630">',
                  f'<meta property="og:image:alt" content="{esc(f"{name}. {hook}")}">',
                  '<meta name="twitter:card" content="summary_large_image">']
    return lines


def stamped(page: bytes, site: dict) -> bytes:
    """`page` with the block between its markers replaced. Everything outside the markers comes
    back byte for byte, line endings included: the page is hand-written and has no other copy."""
    start, end = HEAD_START.decode(), HEAD_END.decode()
    for marker, raw in ((start, HEAD_START), (end, HEAD_END)):
        if page.count(raw) != 1:
            raise ValueError(f"buck/{PAGE} needs exactly one {marker} marker; found {page.count(raw)}. "
                             f"The build writes the title and the share card between {start} and {end}")
    a, b, close = page.index(HEAD_START), page.index(HEAD_END), page.find(b"</head>")
    if not a < b:
        raise ValueError(f"buck/{PAGE}: the {start} marker must come before the {end} marker")
    if close == -1 or close < b:
        raise ValueError(f"buck/{PAGE}: the {end} marker must sit inside <head>, before </head>")
    newline = b"\r\n" if b"\r\n" in page else b"\n"
    block = newline.join([HEAD_START] + [line.encode("utf-8") for line in head(site)] + [HEAD_END])
    return page[:a] + block + page[b + len(HEAD_END):]


def _page() -> bytes:
    path = store.home() / PAGE
    if not path.is_file():
        raise ValueError(f"buck/{PAGE} is missing; the build writes the page's title and share card into it")
    return path.read_bytes()


def stamp_head() -> bool:
    """Write the head block into the public page. Returns whether the file changed; an ordinary
    build finds nothing to change and leaves the hand-written page alone."""
    page = _page()
    new = stamped(page, store.read_json("site.json"))
    if new == page:
        return False
    path = store.home() / PAGE
    spare = path.with_name(path.name + ".tmp")   # written whole, then swapped in: never a torn page
    spare.write_bytes(new)
    spare.replace(path)
    return True


def studio_data() -> dict:
    return {"guide": store.read_json("guide.json"), "kb": knowledge(), "areas": AREAS,
            "ratecard": store.read_json("ratecard.json")}


def _script(name: str, data: dict) -> str:
    return (f"// Written by `python buck/buck.py build`. Do not edit: change the files in buck/ and build again.\n"
            f"window.{name} = {json.dumps(data, ensure_ascii=False, indent=1)};\n")


def knowledge_md(entries: list) -> str:
    out = ["# Buck & Co. knowledge base", "",
           "Written by `python buck/buck.py build` from the files in `buck/kb/`. The searchable version is",
           "`buck/studio/kb.html`. Links are relative to the repository root.", ""]
    for area, title in AREAS.items():
        group = [e for e in entries if e["area"] == area]
        if not group:
            continue
        out += [f"## {title}", ""]
        for e in group:
            out += [f"### {e['title']}", "", f"`{e['id']}` · {e['kind']} · {e['status']}", "", e["summary"], ""]
            out += [f"- {d}" for d in e["details"]] + [""]
            if e["use"]:
                out.append("**How to use it**")
                out.append("")
                for u in e["use"]:
                    cmd = f": `{u['cmd']}`" if u.get("cmd") else ""
                    out.append(f"- {u['do']} ({u['where']}){cmd}")
                out.append("")
            if e["links"]:
                out.append("**Links**")
                out.append("")
                for link in e["links"]:
                    href = link["href"] if link["href"].startswith("http") else "../" + link["href"]
                    out.append(f"- [{link['label']}]({href})")
                out.append("")
            out += [f"**Checked:** {e['tested']}", "", f"**For Buck:** {e['for_buck']}", ""]
    return "\n".join(out)


def build(words) -> list:
    """Write every generated file; returns the names of the files written."""
    entries = knowledge()
    stamped(_page(), store.read_json("site.json"))   # a page it cannot stamp stops the build before anything is written
    files = {
        "web/assets/data.js": _script("BUCK", public_data(words)),
        "studio/assets/data.js": _script("BUCK_STUDIO", studio_data()),
        "skills.md": meters.skills_md(words.version),
        "KNOWLEDGE.md": knowledge_md(entries),
    }
    for name, text in files.items():
        store.write_text(name, text)
    return list(files) + ([PAGE] if stamp_head() else [])
