# -*- coding: utf-8 -*-
"""What would go online, and whether it is safe and complete to put there.

The public site is the folder `web/` and nothing else, uploaded by hand as it is. This module reads
that folder and reports what a person should know before uploading it: a file that does not belong,
private text that reached it, a reference that will break on a host, a request to another site.

It only reads. It uploads nothing and asks no network for anything; `preflight` in `buck.py` prints
what it finds. Where it is not sure a thing is harmless, it reports it. What it cannot see at all is
said in `SCOPE`, which `preflight` prints every time: a clean report is not a promise.
"""
import json
import re

import store

TEXT = (".html", ".css", ".js", ".svg", ".txt")
ALLOWED = TEXT + (".png", ".woff2")
FLOOR = 12   # shorter private strings, such as most names, would match ordinary words
SHARE = "assets/share.png"
SHARE_SIZE = (1200, 630)   # what the head block tells a link preview the image is
SCOPE = ("Checked for private text: whole copies, in any letter case, of job, ledger and session-log text "
         "of 12 or more characters, in the folder's text files.\n"
         "Not checked: shorter text, such as most names; a reworded or partial copy; anything inside an image; "
         "personal details typed into a conversation; requests a script makes while it runs. "
         "Reading buck/web/assets/data.js yourself is still part of publishing.")

# Keys only the private rate card has. The studio's data file holds them, so a copy of that file
# dropped into web/ shows up here. "keywords" is not listed because the rehearsal brain's public
# rules use that key too: the shape check on the public data file is what catches a leaked list.
PRIVATE_KEYS = ('"price_guess"', '"forward_rules"', '"patterns"', '"unclear_under_words"', '"reason"')
# What public_data() publishes, key by key. A key outside this is something nobody decided to
# publish: a rate-card field passed through with an offer, the session log beside the ladder.
PUBLIC_SHAPE = {
    None: {"built", "site", "words", "skills", "fund", "offers", "brain", "transcript"},
    "skills": {"rungs", "unlocked", "level", "phrases", "next"},
    "fund": {"balance", "currency"},
    "offers": {"open", "list", "forwarded"},
}
OFFER_KEYS = {"id", "name", "what", "paid"}
DATA = "assets/data.js"

_ATTR = re.compile(r"""\b(?:src|href)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))""", re.I)
_CSS_URL = re.compile(r"""url\(\s*(?:"([^"]*)"|'([^']*)'|([^)\s]*))\s*\)""", re.I)
_SCHEME = re.compile(r"([a-z][a-z0-9+.-]*):", re.I)
_NO_FILE = ("mailto", "tel", "data")   # these ask no file and no other site for anything
# The four forms an address may take without being a request to another site. Only the address is
# set aside, never the tag around it: a link can still hide a load in its own style attribute.
_LINK_HREF = re.compile(r"""(<a\b[^>]*?\bhref\s*=\s*)("[^"]*"|'[^']*'|[^\s>]+)""", re.I)
_META_TAG = re.compile(r"<meta\b[^>]*>", re.I)
_CONTENT = re.compile(r"""(\bcontent\s*=\s*)("[^"]*"|'[^']*')""", re.I)
_LINK_TAG = re.compile(r"<link\b[^>]*>", re.I)
_CANONICAL = re.compile(r"""\brel\s*=\s*(?:"canonical"|'canonical'|canonical(?=[\s>/]))""", re.I)
_HREF = re.compile(r"""(\bhref\s*=\s*)("[^"]*"|'[^']*'|[^\s>]+)""", re.I)
_NAMESPACE = re.compile(r"""(\bxmlns(?::\w+)?\s*=\s*)("http://www\.w3\.org/[^"]*"|'http://www\.w3\.org/[^']*')""", re.I)
_ADDRESS = re.compile(r"(?:https?:)?//[\w\[][^\s\"'<>)]*", re.I)


def _web():
    return store.home() / "web"


def files() -> list:
    """Every file that would be uploaded: (name inside web/, size in bytes), in name order."""
    web = _web()
    return sorted((p.relative_to(web).as_posix(), p.stat().st_size) for p in web.rglob("*") if p.is_file())


def _private() -> list:
    """(where it is recorded, the text) for every private string long enough to search for."""
    out = []
    for e in store.read_lines("jobs.jsonl"):
        out += [(f"job {e.get('job', '?')} ({key})", e.get(key)) for key in ("from", "text", "scope", "why")]
    out += [(f"ledger line {n}", e.get("what")) for n, e in enumerate(store.read_lines("ledger.jsonl"), 1)]
    for n, e in enumerate(store.read_json("skills.json").get("log", []), 1):
        # the log's `test` is left out: it can be the same sentence as a rung's public test
        out += [(f"session log line {n} ({key})", e.get(key)) for key in ("change", "result")]
    return [(where, text) for where, text in out if isinstance(text, str) and len(text) >= FLOOR]


def _flat(text: str) -> str:
    """Letter case and spacing removed from the comparison. The conversation tool lowercases a
    speaker's name and joins a line's spaces before it publishes them, so a customer typed as
    "Alexandra Whitfield" on the job list is "alexandra whitfield" on the page."""
    return " ".join(text.casefold().split())


def _forms(text: str) -> set:
    """Every way the text can be sitting in a file: as written; as JSON writes it, where a quote is
    \\" and, in one of the two encodings, a letter outside ASCII is a \\u escape; and as HTML
    writes it, where & < > and the quotes are entities."""
    out = set()
    for t in (text, text.casefold()):
        escaped = t.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
        out |= {t, json.dumps(t, ensure_ascii=False)[1:-1], json.dumps(t)[1:-1], escaped,
                escaped.replace('"', "&quot;"), escaped.replace('"', "&quot;").replace("'", "&#x27;")}
    return {_flat(form) for form in out}


def _lookup(web, folder: list, ref: str) -> str:
    """Why a relative reference will not work on a host; empty when it will. Names are matched
    against each folder's listing exactly, because this checkout ignores letter case and most
    hosts do not."""
    parts = list(folder)
    for seg in ref.split("/"):
        if seg in ("", "."):
            continue
        if seg == "..":
            if not parts:
                return "leaves the public folder"
            parts.pop()
        else:
            parts.append(seg)
    here = web
    for seg in parts:
        if not here.is_dir() or seg not in [p.name for p in here.iterdir()]:
            return "no such file (names are matched exactly, letter case included)"
        here = here / seg
    if here.is_file() or (here / "index.html").is_file():
        return ""
    return "no such file (names are matched exactly, letter case included)"


def _references(web, name: str, text: str, markup: bool) -> list:
    out = []
    for groups in _CSS_URL.findall(text) + (_ATTR.findall(text) if markup else []):
        ref = next((g for g in groups if g), "").strip().replace("\\", "/")   # a browser reads \ as /
        scheme = _SCHEME.match(ref)
        # a fragment asks for nothing; a web address, or one starting with //, is the address rule's
        if not ref or ref.startswith(("#", "//")) or (scheme and scheme.group(1).lower() in _NO_FILE + ("http", "https")):
            continue
        if scheme:
            out.append(f"{name}: '{ref[:80]}' is not a file in this folder or a web address (a script, or a path on this computer)")
        elif ref.startswith("/"):
            out.append(f"{name}: '{ref}' starts with /, which breaks from disk and under any address that is not the root of a host")
        else:
            why = _lookup(web, name.split("/")[:-1], re.split(r"[?#]", ref, maxsplit=1)[0])
            if why:
                out.append(f"{name}: '{ref}': {why}")
    return out


def _addresses(name: str, text: str, markup: bool) -> list:
    """Any address left after the four allowed forms are set aside is reported, whatever attribute
    or rule it sits in. The page's own files are always loaded by relative path, so there is no
    address of its own to make an exception for."""
    text = text.replace("\\", "/")
    if markup:
        text = _LINK_HREF.sub(r"\1''", text)
        # a meta tag's content is text for a preview to read, unless the tag is an instruction to
        # the browser (http-equiv), which can send the visitor elsewhere
        text = _META_TAG.sub(lambda m: m.group(0) if "http-equiv" in m.group(0).lower() else _CONTENT.sub(r"\1''", m.group(0)), text)
        text = _LINK_TAG.sub(lambda m: _HREF.sub(r"\1''", m.group(0)) if _CANONICAL.search(m.group(0)) else m.group(0), text)
        text = _NAMESPACE.sub(r"\1''", text)
    return [f"{name}: an address that is not a plain link: {m.group(0)[:80]}" for m in _ADDRESS.finditer(text)]


def _shape(text: str) -> list:
    """The public data file, key by key, against what public_data() is meant to publish."""
    try:
        data = json.loads(text[text.index("{"):text.rindex("}") + 1])
    except ValueError:
        return [f"{DATA}: cannot be read as the page's data; run the build again"]
    out = []
    for part, allowed in PUBLIC_SHAPE.items():
        value = data if part is None else data.get(part, {})
        extra = sorted(set(value) - allowed) if isinstance(value, dict) else ["(not a set of keys)"]
        if extra:
            out.append(f"{DATA}: publishes {', '.join(extra)}{' under ' + part if part else ''}, which public_data() is not meant to")
    offers = data.get("offers", {}).get("list", []) if isinstance(data.get("offers"), dict) else []
    extra = sorted({key for offer in offers if isinstance(offer, dict) for key in offer} - OFFER_KEYS)
    if extra:
        out.append(f"{DATA}: an offer publishes {', '.join(extra)}; only {', '.join(sorted(OFFER_KEYS))} are public")
    return out


def _share(web, names: list) -> list:
    """The image a shared link shows: there, named exactly, and the size the head block says."""
    if SHARE not in names:   # the listing, not is_file(): a host tells Share.png from share.png
        return [f"{SHARE} is missing, and 'url' is set: the share card would point at an image that is not there"]
    head = (web / SHARE).read_bytes()[:24]
    size = (int.from_bytes(head[16:20], "big"), int.from_bytes(head[20:24], "big"))
    if head[:8] != b"\x89PNG\r\n\x1a\n" or size != SHARE_SIZE:
        return [f"{SHARE} is not a {SHARE_SIZE[0]} by {SHARE_SIZE[1]} PNG; capture it again from studio/share-card.html"]
    return []


def problems() -> list:
    """Reasons not to upload web/ as it stands."""
    web, out = _web(), []
    private = [(where, _forms(text)) for where, text in _private()]
    names = [name for name, _size in files()]
    for name in names:
        kind = name.lower()
        if not kind.endswith(ALLOWED):
            out.append(f"{name}: not a kind of file the site uses; only {' '.join(ALLOWED)} belong in web/")
            continue
        if not kind.endswith(TEXT):
            continue
        try:
            text = (web / name).read_bytes().decode("utf-8")
        except UnicodeDecodeError:
            out.append(f"{name}: is not UTF-8 text, so it could not be read for private text; save it as UTF-8 or remove it")
            continue
        flat = _flat(text)
        # the message names the record, never the text: this report is read in terminals and logs
        out += [f"{name}: holds private text recorded in {where}" for where, forms in private if any(f in flat for f in forms)]
        keys = [key for key in PRIVATE_KEYS if key in text]
        if keys:
            out.append(f"{name}: holds private rate-card keys ({', '.join(keys)}); only what public_data() returns belongs here")
        if name == DATA:
            out += _shape(text)
        if kind.endswith((".html", ".css")):
            out += _references(web, name, text, markup=kind.endswith(".html"))
        if kind.endswith((".html", ".css", ".svg")):   # a picture can load another picture
            out += _addresses(name, text, markup=not kind.endswith(".css"))
    if store.read_json("site.json").get("url"):
        out += _share(web, names)
    return out


def warnings() -> list:
    """Things that are true and worth knowing, and no reason to stop."""
    site, out = store.read_json("site.json"), []
    if not site.get("url"):
        out.append("site.json has no 'url', so no share image or address tag is written. Set it once the site is online, then build and upload again")
    if not any(not line.get("example") for line in store.read_lines("transcript.jsonl")):
        out.append("the conversation log holds no real exchange yet: it is empty, or everything in it is marked as an example")
    if not site.get("video_url") and not site.get("contact_email"):
        out.append("visitors have no way to follow or reach him: 'video_url' and 'contact_email' are both empty")
    return out
