"""Facts from HTML source. Not a browser: script-injected text is absent on purpose."""

import json
import re
from html.parser import HTMLParser

# noscript is kept. It is the fallback a crawler sees when it does not run JavaScript.
_SKIP = {"script", "style", "template", "svg"}
_HEADING = {f"h{n}" for n in range(1, 7)}
_QUESTION = re.compile(
    r"^(how|what|why|when|who|where|which|can|does|do|is|are|should|will)\b",
    re.IGNORECASE,
)
_TEXT_CAP = 100_000


def squash(parts):
    return re.sub(r"\s+", " ", "".join(parts)).strip()


def _push(parts, data):
    """Keep a space between adjacent text nodes. Newlines between elements are their own nodes, and dropping them would glue words together."""
    if parts and data and not parts[-1][-1:].isspace() and not data[:1].isspace():
        parts.append(" ")
    parts.append(data)


def norm(text):
    return re.sub(r"\s+", " ", text or "").casefold().strip()


def robots_tokens(value):
    if not value:
        return set()
    return {part.strip().lower() for part in value.replace(";", ",").split(",") if part.strip()}


class FactsParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.lang = None
        self.title_parts = []
        self.in_title = False
        self.skip_depth = 0
        self.meta_description = None
        self.meta_robots = None
        self.viewport = False
        self.canonical = None
        self.markdown_alternate = None
        self.described_by = None
        self.headings = []
        self._heading_level = None
        self._heading_parts = []
        self.sections = []
        self._section = None
        self.images_count = 0
        self.missing_alt = 0
        self.empty_alt = 0
        self.json_ld_raw = []
        self._json_capture = False
        self._json_parts = []
        self.text_parts = []

    def handle_starttag(self, tag, attrs):
        attr = {}
        for key, value in attrs:
            attr.setdefault(key.lower(), "" if value is None else value)
        tag = tag.lower()
        hidden = self.skip_depth or self._json_capture
        if tag == "html" and self.lang is None:
            lang = (attr.get("lang") or "").strip()
            self.lang = lang or None
        if tag == "title" and not hidden:
            self.in_title = True
        if tag == "meta" and not hidden:
            name = (attr.get("name") or "").lower()
            if name == "description" and self.meta_description is None:
                self.meta_description = attr.get("content") or ""
            elif name == "robots" and self.meta_robots is None:
                self.meta_robots = attr.get("content") or ""
            elif name == "viewport":
                self.viewport = True
        if tag == "link" and not hidden:
            rel = (attr.get("rel") or "").lower().split()
            if "canonical" in rel and not self.canonical:
                self.canonical = (attr.get("href") or "").strip() or None
            if (
                "alternate" in rel
                and (attr.get("type") or "").split(";")[0].strip().lower() == "text/markdown"
                and not self.markdown_alternate
            ):
                self.markdown_alternate = (attr.get("href") or "").strip() or None
            if "describedby" in rel and not self.described_by:
                self.described_by = (attr.get("href") or "").strip() or None
        if tag == "img" and not hidden:
            self.images_count += 1
            if "alt" not in attr:
                self.missing_alt += 1
            elif not attr.get("alt", "").strip():
                self.empty_alt += 1
        if tag in _HEADING and not hidden:
            self._close_section()
            self._heading_level = int(tag[1])
            self._heading_parts = []
        if tag == "script":
            kind = (attr.get("type") or "").split(";")[0].strip().lower()
            if kind == "application/ld+json" and not self.skip_depth:
                self._json_capture = True
                self._json_parts = []
            else:
                self.skip_depth += 1
        elif tag in _SKIP:
            self.skip_depth += 1

    def handle_endtag(self, tag):
        tag = tag.lower()
        if tag == "title":
            self.in_title = False
        if tag in _HEADING and self._heading_level is not None:
            text = squash(self._heading_parts)
            self.headings.append({"level": self._heading_level, "text": text})
            self._section = {"level": self._heading_level, "heading": text, "parts": []}
            self._heading_level = None
            self._heading_parts = []
        if tag == "script" and self._json_capture:
            self.json_ld_raw.append("".join(self._json_parts))
            self._json_capture = False
            self._json_parts = []
        elif tag == "script" or tag in _SKIP:
            if self.skip_depth:
                self.skip_depth -= 1

    def handle_data(self, data):
        if self._json_capture:
            self._json_parts.append(data)
            return
        if self.in_title:
            _push(self.title_parts, data)
            return
        if self._heading_level is not None:
            _push(self._heading_parts, data)
            return
        if self.skip_depth or not data.strip():
            return
        _push(self.text_parts, data)
        if self._section is not None:
            _push(self._section["parts"], data)

    def close(self):
        super().close()
        self._close_section()

    def _close_section(self):
        if self._section is None:
            return
        text = squash(self._section["parts"])
        if len(text) > 4000:
            text = text[:4000]
        self.sections.append(
            {"level": self._section["level"], "heading": self._section["heading"], "text": text}
        )
        self._section = None


def parse_json_ld(raw_blocks):
    blocks = []
    for raw in raw_blocks:
        raw = raw.strip()
        if not raw:
            continue
        try:
            data = json.loads(raw)
        except json.JSONDecodeError as exc:
            blocks.append({"ok": False, "error": f"invalid JSON ({exc.msg})"})
            continue
        blocks.append({"ok": True, "types": _types(data), "data": data})
    return blocks


def _types(data):
    found = []

    def walk(node):
        if isinstance(node, list):
            for item in node:
                walk(item)
            return
        if not isinstance(node, dict):
            return
        kind = node.get("@type")
        if isinstance(kind, str):
            found.append(kind)
        elif isinstance(kind, list):
            found.extend(str(item) for item in kind)
        graph = node.get("@graph")
        if isinstance(graph, list):
            walk(graph)

    walk(data)
    return found


def parse_page(html):
    parser = FactsParser()
    parser.feed(html)
    parser.close()
    text = squash(parser.text_parts)
    truncated = len(text) > _TEXT_CAP
    if truncated:
        text = text[:_TEXT_CAP]
    tokens = robots_tokens(parser.meta_robots)
    sections = parser.sections
    return {
        "title": squash(parser.title_parts) or None,
        "meta_description": parser.meta_description,
        "meta_robots": parser.meta_robots,
        "noindex": "noindex" in tokens,
        "nosnippet": "nosnippet" in tokens,
        "viewport": parser.viewport,
        "canonical": parser.canonical,
        "lang": parser.lang,
        "markdown_alternate": parser.markdown_alternate,
        "described_by": parser.described_by,
        "headings": parser.headings,
        "h1": [item["text"] for item in parser.headings if item["level"] == 1],
        "sections": sections,
        "question_headings": question_sections(sections),
        "images": {
            "count": parser.images_count,
            "missing_alt": parser.missing_alt,
            "empty_alt": parser.empty_alt,
        },
        "json_ld": parse_json_ld(parser.json_ld_raw),
        "words": len(text.split()) if text else 0,
        "text": text,
        "text_truncated": truncated,
    }


def question_sections(sections):
    """Headings that are already phrased as questions. A mechanical filter, not a query log."""
    found = []
    for section in sections:
        heading = section["heading"]
        if heading.endswith("?") or _QUESTION.match(heading):
            found.append(section)
    return found


def visible_text(page):
    parts = [page.get("title") or ""]
    parts.extend(item["text"] for item in page.get("headings") or [])
    parts.append(page.get("text") or "")
    return squash(parts)


def questions_in_headings(questions, headings):
    """A hit means the heading text contains the question text. It does not mean the page answers it."""
    results = []
    for question in questions:
        folded = norm(question)
        hits = [item["text"] for item in headings if folded and folded in norm(item["text"])]
        results.append({"question": question, "headings": hits})
    return results
