"""Check JSON-LD blocks inside an HTML file.

Errors are shape problems: the block is not JSON, or a top-level item has no
@type, or @context does not point at schema.org. A finding means a headline,
name, description, or answer is not in the visible text this extractor saw.
JavaScript-rendered text is invisible here, so a finding is a question for the
human, not proof of spam. Google's rule is that markup must describe the page:
https://developers.google.com/search/docs/appearance/structured-data/sd-policies
"""

import argparse
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "lib"))

import html_facts  # noqa: E402

_DATE = re.compile(r"^\d{4}-\d{2}-\d{2}")
_CHECKED = ("headline", "name", "description", "articleBody")


def context_ok(value):
    if isinstance(value, str):
        return value.startswith("https://schema.org") or value.startswith("http://schema.org")
    if isinstance(value, list):
        return any(context_ok(item) for item in value)
    if isinstance(value, dict):
        vocab = value.get("@vocab", "")
        return isinstance(vocab, str) and context_ok(vocab)
    return False


def _skip_value(value):
    stripped = value.strip()
    return stripped.startswith(("http://", "https://")) or bool(_DATE.match(stripped))


def _excerpt(value):
    excerpt = " ".join(value.split())
    if len(excerpt) > 60:
        return excerpt[:57] + "..."
    return excerpt


def _visible_findings(node, visible):
    findings = []
    if not isinstance(node, dict):
        return findings
    folded = html_facts.norm(visible)
    for key in _CHECKED:
        value = node.get(key)
        if isinstance(value, str) and value.strip() and not _skip_value(value):
            if html_facts.norm(value) not in folded:
                findings.append(f"{key} is not in the visible text this extractor saw: {_excerpt(value)}")
    answers = node.get("acceptedAnswer")
    if isinstance(answers, dict):
        answers = [answers]
    if isinstance(answers, list):
        for answer in answers:
            if not isinstance(answer, dict):
                continue
            text = answer.get("text")
            if isinstance(text, str) and text.strip() and html_facts.norm(text) not in folded:
                findings.append(
                    "acceptedAnswer.text is not in the visible text this extractor saw: " + _excerpt(text)
                )
    return findings


def _walk(node, inherited, require_type, errors, findings, visible):
    if isinstance(node, list):
        for item in node:
            _walk(item, inherited, require_type, errors, findings, visible)
        return
    if not isinstance(node, dict):
        # Lists of strings are normal (@type, image URLs). Only an item that
        # was required to be an object is an error.
        if require_type:
            errors.append("a structured-data item is not a JSON object")
        return
    context = node.get("@context", inherited)
    if require_type:
        if not node.get("@type"):
            errors.append("a structured-data item has no @type")
        if not context_ok(context):
            errors.append("@context does not point at schema.org")
    findings.extend(_visible_findings(node, visible))
    graph = node.get("@graph")
    if isinstance(graph, list):
        for item in graph:
            _walk(item, context, True, errors, findings, visible)
    for key, value in node.items():
        if key == "@graph":
            continue
        if isinstance(value, (dict, list)):
            _walk(value, context, False, errors, findings, visible)


def check_data(data, visible):
    errors = []
    findings = []
    if isinstance(data, dict) and isinstance(data.get("@graph"), list) and not data.get("@type"):
        if not context_ok(data.get("@context")):
            errors.append("the @graph block @context does not point at schema.org")
        for item in data["@graph"]:
            _walk(item, data.get("@context"), True, errors, findings, visible)
        return errors, findings
    _walk(data, None, True, errors, findings, visible)
    return errors, findings


def check_page(html):
    page = html_facts.parse_page(html)
    visible = html_facts.visible_text(page)
    blocks = []
    for index, block in enumerate(page["json_ld"]):
        if not block.get("ok"):
            blocks.append({"index": index, "ok": False, "errors": [block.get("error")], "findings": []})
            continue
        errors, findings = check_data(block["data"], visible)
        blocks.append({"index": index, "ok": not errors, "types": block.get("types"), "errors": errors, "findings": findings})
    return {
        "blocks": blocks,
        "ok": all(block["ok"] for block in blocks),
        "note": (
            "Visible text is taken from the HTML source, including the title and headings. "
            "Text added by JavaScript is missing, so a finding can be a false alarm."
        ),
    }


def main(argv=None):
    parser = argparse.ArgumentParser(description="Check JSON-LD in an HTML file against the visible text.")
    parser.add_argument("path")
    args = parser.parse_args(argv)
    try:
        html = open(args.path, encoding="utf-8").read()
    except OSError as exc:
        print(str(exc), file=sys.stderr)
        return 2
    report = check_page(html)
    json.dump(report, sys.stdout, ensure_ascii=False, indent=2)
    sys.stdout.write("\n")
    return 0 if report["ok"] else 1


if __name__ == "__main__":
    sys.exit(main())
