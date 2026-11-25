# -*- coding: utf-8 -*-
"""Everything that can be checked without a robot: the word file, the rehearsal brain, the
transcript, the rate card, the guide and the knowledge base. `build` refuses to write the pages
while any of these fail."""
from urllib.parse import urlsplit

import quackish
import sitegen
import store
import transcript

GESTURES = ("none", "nod", "shake", "tilt", "look")


def _brain(words) -> list:
    out = []
    brain = store.read_json("brain.json")
    for intent in brain["intents"] + [brain["fallback"]] + brain["desk"]:
        where = f"brain.json {intent['id']}"
        levels = [r["level"] for r in intent["replies"]]
        if levels != sorted(levels) or levels[0] != 0:
            out.append(f"{where}: replies must start at level 0 and rise")
        for r in intent["replies"]:
            why = words.allowed(r["say"], r["level"])
            if why:
                out.append(f"{where} level {r['level']} '{r['say']}': {why}")
                continue
            # Every line he can say here is a named phrase, so its caption is fixed in the word file
            # and a rehearsal's record passes the transcript's caption check.
            phrase = words.phrase_by_tokens.get(r["say"])
            if not phrase:
                out.append(f"{where}: '{r['say']}' is not a named phrase; add it to quackish.json with its caption")
            elif phrase["text"] != r["text"]:
                out.append(f"{where}: '{r['say']}' is the phrase '{phrase['id']}', captioned \"{phrase['text']}\"")
            elif phrase["level"] > r["level"]:
                out.append(f"{where}: the phrase '{phrase['id']}' unlocks at level {phrase['level']}, above this reply's level")
            if r["mood"] not in quackish.MOODS:
                out.append(f"{where}: unknown mood {r['mood']}")
            if r["gesture"] not in GESTURES:
                out.append(f"{where}: unknown gesture {r['gesture']}")
    return out


def _links(where: str, links: list) -> list:
    repo = store.repo()
    out = []
    for link in links:
        href = link.get("href", "")
        if not link.get("label") or not href:
            out.append(f"{where}: a link needs a label and an href")
        elif not href.startswith(("http://", "https://")) and not (repo / href.split("#")[0]).exists():
            out.append(f"{where}: no such file: {href}")
    return out


def _knowledge() -> list:
    out, entries = [], sitegen.knowledge()
    ids = [e.get("id") for e in entries]
    for e in entries:
        where = f"kb {e.get('id')}"
        missing = [k for k in ("id", "title", "area", "kind", "summary", "details", "use", "links", "status",
                               "tested", "for_buck", "related") if k not in e]
        if missing:
            out.append(f"{where}: missing {', '.join(missing)}")
            continue
        if ids.count(e["id"]) > 1:
            out.append(f"{where}: id used twice")
        if e["area"] not in sitegen.AREAS:
            out.append(f"{where}: unknown area {e['area']}")
        if e["kind"] not in sitegen.KINDS:
            out.append(f"{where}: unknown kind {e['kind']}")
        out += [f"{where}: related id does not exist: {r}" for r in e["related"] if r not in ids]
        out += [f"{where}: 'where' must be one of {sitegen.WHERE}" for u in e["use"] if u.get("where") not in sitegen.WHERE]
        out += _links(where, e["links"])
    return out


def _guide() -> list:
    out, seen = [], set()
    kb_ids = {e.get("id") for e in sitegen.knowledge()}
    for stage in store.read_json("guide.json")["stages"]:
        for step in stage["steps"]:
            where = f"guide {step.get('id')}"
            missing = [k for k in ("id", "title", "goal", "time", "cost", "why", "do", "check", "stuck") if k not in step]
            if missing:
                out.append(f"{where}: missing {', '.join(missing)}")
                continue
            if step["id"] in seen:
                out.append(f"{where}: id used twice")
            seen.add(step["id"])
            out += [f"{where}: no such knowledge-base entry: {k}" for k in step.get("kb", []) if k not in kb_ids]
            out += [f"{where}: 'where' must be one of {sitegen.WHERE}" for d in step["do"] if d.get("where") not in sitegen.WHERE]
            out += _links(where, step.get("links", []))
    return out


def _ratecard() -> list:
    card = store.read_json("ratecard.json")
    ids = [o["id"] for o in card["offers"]] + [r["id"] for r in card["forward_rules"]]
    return [f"ratecard.json: id used twice: {i}" for i in set(ids) if ids.count(i) > 1]


def _site() -> list:
    """`site.json` is typed by hand and published whole. Its name and hook become the page's title
    and share card, and its two addresses become links, so each is checked before a build."""
    site = store.read_json("site.json")
    out = [f"site.json: '{key}' is empty; the page's title and share card are written from it"
           for key in ("name", "hook") if not str(site.get(key, "")).strip()]
    for key in ("url", "video_url"):
        value = site.get(key, "")
        if not value:
            continue
        try:
            parts = urlsplit(value)
        except ValueError:   # a half-typed address; say which setting, not what the parser choked on
            parts = None
        if parts is None or parts.scheme not in ("http", "https") or not parts.netloc or any(c.isspace() for c in value):
            out.append(f"site.json: '{key}' must be empty or a web address starting with http:// or https://")
        elif key == "url" and ("?" in value or "#" in value):
            out.append("site.json: 'url' is the folder the site is in; it cannot carry a ? or # part")
        elif key == "url" and "." in parts.path.rsplit("/", 1)[-1]:
            out.append("site.json: 'url' must be a folder, not a file such as index.html: the share image's "
                       "address is built by adding to it. If the folder's own name has a dot, end the address with /")
    return out


def problems(words) -> list:
    return (words.problems() + _brain(words) + transcript.problems(words) + _ratecard() + _site()
            + _knowledge() + _guide())
