"""Write facts about one HTML page. A URL is fetched as BuckStudioSkills, never as Googlebot.

One page per run. When the input is a URL, /robots.txt is read first. If it
disallows this user agent, the page is not fetched. The JSON is a record of
what this program saw, not a score.
"""

import argparse
import json
import sys
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "lib"))

import html_facts  # noqa: E402
import robots_facts  # noqa: E402

# Identifies this tool. Spoofing Googlebot is not a check this skill does.
UA = "BuckStudioSkills/1.0 (+https://github.com/websfield/quackish; facts only)"
MAX_BYTES = 2_000_000
AGENTS = ("*", "Googlebot", UA)
NOTES = [
    "Facts from the HTML source, not a browser render. Text added by JavaScript is missing.",
    "Not a ranking, a score, or a guarantee of a rich result or an AI citation.",
    "The user agent is BuckStudioSkills/1.0. This tool does not pretend to be Googlebot.",
]


def fetch(url, timeout=20):
    parsed = urllib.parse.urlparse(url)
    if parsed.scheme not in ("http", "https"):
        raise ValueError("only http(s) URLs can be fetched")
    request = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(request, timeout=timeout) as response:
        raw = response.read(MAX_BYTES + 1)
        return {
            "final_url": response.geturl(),
            "status": getattr(response, "status", None),
            "content_type": response.headers.get("Content-Type"),
            "link_header": response.headers.get("Link"),
            "body": raw[:MAX_BYTES].decode("utf-8", errors="replace"),
            "truncated": len(raw) > MAX_BYTES,
        }


def _robots_url(page_url):
    parts = urllib.parse.urlsplit(page_url)
    return urllib.parse.urlunsplit((parts.scheme, parts.netloc, "/robots.txt", "", ""))


def _load_robots(page_url, robots_file, skip, timeout):
    """Return (text or None, source dict). A missing file is a fact, not a failure."""
    if skip:
        return None, {"skipped": True}
    if robots_file:
        return Path(robots_file).read_text(encoding="utf-8"), {"source": robots_file, "found": True}
    robots_url = _robots_url(page_url)
    try:
        got = fetch(robots_url, timeout=timeout)
    except urllib.error.HTTPError as exc:
        return None, {"source": robots_url, "found": False, "status": exc.code}
    except urllib.error.URLError as exc:
        return None, {"source": robots_url, "found": False, "error": str(exc.reason)}
    return got["body"], {"source": robots_url, "found": True, "status": got["status"]}


def _robots_block(text, page_url, source):
    if text is None:
        return source
    block = robots_facts.report(text, page_url, agents=AGENTS)
    block.update(source)
    return block


def _emit(report):
    json.dump(report, sys.stdout, ensure_ascii=False, indent=2)
    sys.stdout.write("\n")


def main(argv=None):
    parser = argparse.ArgumentParser(description="Extract SEO facts from one HTML page or http(s) URL.")
    parser.add_argument("target", help="an http(s) URL, or a path to an HTML file")
    parser.add_argument("--page-url", help="URL to test against robots.txt when the target is a file")
    parser.add_argument("--robots-file", help="read robots.txt from this path instead of fetching it")
    parser.add_argument("--no-robots", action="store_true", help="do not read robots.txt")
    parser.add_argument("--timeout", type=float, default=20)
    args = parser.parse_args(argv)
    try:
        if args.target.startswith(("http://", "https://")):
            robots_text, robots_source = _load_robots(
                args.target, args.robots_file, args.no_robots, args.timeout
            )
            robots = _robots_block(robots_text, args.target, robots_source)
            allowed = True
            if robots_text is not None:
                allowed = robots["by_agent"].get(UA, True)
            if not allowed:
                _emit(
                    {
                        "source": {"kind": "url", "input": args.target, "fetched": False},
                        "robots": robots,
                        "page": None,
                        "notes": NOTES
                        + ["This user agent is disallowed by robots.txt, so the page was not fetched."],
                    }
                )
                return 0
            got = fetch(args.target, timeout=args.timeout)
            page_url = args.page_url or got["final_url"]
            notes = list(NOTES)
            if page_url != args.target and robots_text is not None:
                robots = _robots_block(robots_text, page_url, robots_source)
                if not robots["by_agent"].get(UA, True):
                    notes.append(
                        "The URL after redirects is disallowed for this user agent. "
                        "The body was already fetched because the URL you passed was allowed."
                    )
            _emit(
                {
                    "source": {
                        "kind": "url",
                        "input": args.target,
                        "fetched": True,
                        "final_url": got["final_url"],
                        "status": got["status"],
                        "content_type": got["content_type"],
                        "link_header": got["link_header"],
                        "truncated": got["truncated"],
                    },
                    "robots": robots,
                    "page": html_facts.parse_page(got["body"]),
                    "notes": notes,
                }
            )
            return 0
        html = Path(args.target).read_text(encoding="utf-8")
        robots = None
        if args.robots_file or args.page_url:
            text = Path(args.robots_file).read_text(encoding="utf-8") if args.robots_file else None
            source = {"source": args.robots_file, "found": True} if args.robots_file else {"skipped": True}
            if text is None:
                robots = source
            elif args.page_url:
                robots = _robots_block(text, args.page_url, source)
            else:
                listed = robots_facts.report(text, "https://example.invalid/")
                robots = {"source": args.robots_file, "found": True, "sitemaps": listed["sitemaps"], "by_agent": None,
                          "note": "Pass --page-url to test these rules against a real URL."}
        _emit(
            {
                "source": {"kind": "file", "input": args.target, "page_url": args.page_url},
                "robots": robots,
                "page": html_facts.parse_page(html),
                "notes": list(NOTES),
            }
        )
    except (OSError, urllib.error.URLError, ValueError) as exc:
        print(str(exc), file=sys.stderr)
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())
