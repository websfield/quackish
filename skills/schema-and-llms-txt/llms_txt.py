"""Check and render an llms.txt file against the v2.1 proposal at https://llmstxt.org/.

The proposal asks for one leading H1, an optional blockquote, an optional
`Base URL:` line, then H2 sections whose list items are markdown links.
This is a shape check, not a claim that any model will read the file.
"""

import argparse
import json
import re
import sys

_H1 = re.compile(r"^# (.+?)\s*$")
_H2 = re.compile(r"^## (.+?)\s*$")
_BASE = re.compile(r"^Base URL:\s+(\S+)\s*$")
_ITEM = re.compile(r"^[-*+]\s+\[([^\]]+)\]\(([^)\s]+)\)\s*(?::\s*(.*))?$")
_LIST = re.compile(r"^[-*+]\s+")


def check(text):
    if text.startswith("\ufeff"):
        text = text[1:]
    lines = text.splitlines()
    errors = []
    warnings = []
    index = 0
    while index < len(lines) and not lines[index].strip():
        index += 1
    if index >= len(lines) or not _H1.match(lines[index].strip()):
        errors.append("the file must open with an H1, the site or project name. That is the only required part.")
        return _result(errors, warnings, None, None, [])
    title = _H1.match(lines[index].strip()).group(1).strip()
    base_url = None
    sections = []
    current = None
    seen_h2 = False

    def finish():
        nonlocal current
        if current is None:
            return
        if not current["links"]:
            warnings.append(f"section {current['heading']!r} has no links")
        sections.append(current)
        current = None

    for number, line in enumerate(lines[index + 1 :], start=index + 2):
        stripped = line.strip()
        if not stripped:
            continue
        if _H1.match(stripped):
            errors.append(f"line {number}: a second H1. The proposal allows one, and it comes first.")
            continue
        h2 = _H2.match(stripped)
        if h2:
            seen_h2 = True
            finish()
            current = {"heading": h2.group(1).strip(), "links": []}
            continue
        if not seen_h2:
            base = _BASE.match(stripped)
            if base:
                if base_url:
                    errors.append(f"line {number}: a second Base URL line")
                else:
                    base_url = base.group(1)
                    if not base_url.startswith(("http://", "https://")):
                        errors.append(f"line {number}: Base URL must be an http(s) URL")
            continue
        if _BASE.match(stripped):
            errors.append(f"line {number}: Base URL belongs in the top section, before the first H2")
            continue
        if _LIST.match(stripped):
            rough = re.match(r"^[-*+]\s+\[[^\]]*\]\(([^)\s]*)", stripped)
            if rough and rough.group(1).lower().startswith(("javascript:", "data:")):
                scheme = rough.group(1).split(":", 1)[0]
                errors.append(
                    f"line {number}: refusing a {scheme}: URL. Links must be http(s) or a relative path."
                )
                continue
            item = _ITEM.match(stripped)
            if not item:
                errors.append(
                    f"line {number}: a list item in a section must be a markdown link "
                    "[name](url), optionally followed by ': notes'"
                )
                continue
            name, url, note = item.group(1).strip(), item.group(2), (item.group(3) or "").strip()
            if url.lower().startswith(("javascript:", "data:")):
                errors.append(f"line {number}: link URL must be http(s) or a relative path")
            current["links"].append({"title": name, "url": url, "note": note})
    finish()
    if not any(line.strip().startswith(">") for line in lines):
        warnings.append("no blockquote summary. The proposal recommends one, immediately after the H1.")
    if not sections:
        warnings.append("no H2 sections. A title alone is valid, and an agent has no links to follow.")
    if base_url is None:
        for section in sections:
            if any(not link["url"].startswith(("http://", "https://")) for link in section["links"]):
                warnings.append(
                    "a relative link has no Base URL line. Readers then resolve it against the "
                    "llms.txt URL. Add Base URL if this file is also read from disk."
                )
                break
    return _result(errors, warnings, title, base_url, sections)


def _result(errors, warnings, title, base_url, sections):
    return {
        "ok": not errors,
        "errors": errors,
        "warnings": warnings,
        "title": title,
        "base_url": base_url,
        "sections": [{"heading": section["heading"], "links": len(section["links"])} for section in sections],
    }


def render(spec):
    title = str(spec.get("title") or "").strip()
    if not title or any(char in title for char in "\r\n"):
        raise ValueError("title must be one non-empty line")
    lines = [f"# {title}", ""]
    summary = spec.get("summary")
    if summary:
        for line in str(summary).splitlines():
            lines.append(line if line.startswith(">") else f"> {line}")
        lines.append("")
    base = spec.get("base_url")
    if base:
        base = str(base).strip()
        if not base.startswith(("http://", "https://")):
            raise ValueError("base_url must be an http(s) URL")
        if not base.endswith("/"):
            base += "/"
        lines += [f"Base URL: {base}", ""]
    details = spec.get("details") or []
    if details:
        lines.extend(str(item) for item in details)
        lines.append("")
    for section in spec.get("sections") or []:
        heading = str(section.get("heading") or "").strip()
        if not heading:
            raise ValueError("a section heading is empty")
        lines += [f"## {heading}", ""]
        if section.get("summary"):
            lines += [str(section["summary"]).strip(), ""]
        for link in section.get("links") or []:
            name = str(link.get("title") or "").strip()
            url = str(link.get("url") or "").strip()
            if not name or "]" in name or "\n" in name:
                raise ValueError("a link title must be one line and must not contain ]")
            if not url or any(char in url for char in " \n)"):
                raise ValueError("a link URL must be one token, without spaces or )")
            if url.lower().startswith(("javascript:", "data:")):
                raise ValueError("a link URL must be http(s) or a relative path")
            item = f"- [{name}]({url})"
            note = str(link.get("note") or "").strip()
            if note:
                if "\n" in note:
                    raise ValueError("a link note must be one line")
                item += f": {note}"
            lines.append(item)
        lines.append("")
    return "\n".join(lines).rstrip() + "\n"


def main(argv=None):
    parser = argparse.ArgumentParser(description="Check or render an llms.txt file (llmstxt.org v2.1).")
    sub = parser.add_subparsers(dest="command", required=True)
    check_cmd = sub.add_parser("check", help="read a file and report shape errors")
    check_cmd.add_argument("path")
    render_cmd = sub.add_parser("render", help="write markdown from a JSON spec")
    render_cmd.add_argument("path")
    args = parser.parse_args(argv)
    try:
        raw = open(args.path, encoding="utf-8").read()
    except OSError as exc:
        print(str(exc), file=sys.stderr)
        return 2
    if args.command == "check":
        report = check(raw)
        json.dump(report, sys.stdout, ensure_ascii=False, indent=2)
        sys.stdout.write("\n")
        return 0 if report["ok"] else 1
    try:
        spec = json.loads(raw)
        sys.stdout.write(render(spec))
    except (json.JSONDecodeError, ValueError) as exc:
        print(str(exc), file=sys.stderr)
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())
