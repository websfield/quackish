"""Say which questions already appear inside a page's headings.

A hit means the heading text contains the question text after case-folding.
It does not mean the page answers the question. Use the full question: a single
common word matches every heading that contains it.
"""

import argparse
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "lib"))

import html_facts  # noqa: E402


def load_questions(text):
    questions = []
    for line in text.splitlines():
        stripped = line.strip()
        if not stripped or stripped.startswith("#"):
            continue
        questions.append(stripped)
    return questions


def main(argv=None):
    parser = argparse.ArgumentParser(description="Match questions against headings in an HTML file.")
    parser.add_argument("questions", help="text file, one question per line")
    parser.add_argument("html", help="HTML file")
    args = parser.parse_args(argv)
    try:
        questions = load_questions(Path(args.questions).read_text(encoding="utf-8"))
        page = html_facts.parse_page(Path(args.html).read_text(encoding="utf-8"))
    except OSError as exc:
        print(str(exc), file=sys.stderr)
        return 2
    json.dump(
        {
            "matches": html_facts.questions_in_headings(questions, page["headings"]),
            "note": "A heading hit means the heading contains the question. It does not mean the page answers it.",
        },
        sys.stdout,
        ensure_ascii=False,
        indent=2,
    )
    sys.stdout.write("\n")
    return 0


if __name__ == "__main__":
    sys.exit(main())
