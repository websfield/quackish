"""Call the xAI Responses API. The key stays in the environment and is never printed.

Live web and X search are tools on POST /v1/responses, as documented at
https://docs.grok.com/developers/tools/web-search and
https://docs.grok.com/developers/tools/x-search. This client refuses redirects so
the bearer token cannot be sent on to another host.
"""

import argparse
import json
import os
import re
import sys
import urllib.error
import urllib.parse
import urllib.request

DEFAULT_BASE = "https://api.x.ai/v1"
DEFAULT_MODEL = "grok-4.7"
_DATE = re.compile(r"^\d{4}-\d{2}-\d{2}$")


class GrokError(RuntimeError):
    pass


class _NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        raise GrokError(
            "refusing to follow an HTTP redirect from the API. "
            "Set XAI_BASE_URL to the exact origin, normally https://api.x.ai/v1."
        )


def redact(text, key):
    if key and text and key in text:
        return text.replace(key, "[redacted]")
    return text


def config():
    key = os.environ.get("XAI_API_KEY", "").strip()
    base = os.environ.get("XAI_BASE_URL", DEFAULT_BASE).strip() or DEFAULT_BASE
    model = os.environ.get("XAI_MODEL", DEFAULT_MODEL).strip() or DEFAULT_MODEL
    return key, base, model


def build_body(
    prompt,
    *,
    model,
    web=False,
    x=False,
    allowed_domains=None,
    allowed_handles=None,
    from_date=None,
    to_date=None,
):
    if not str(prompt or "").strip():
        raise GrokError("prompt is empty")
    domains = [item.strip() for item in (allowed_domains or []) if item and item.strip()]
    handles = [item.strip() for item in (allowed_handles or []) if item and item.strip()]
    if len(domains) > 5:
        raise GrokError("web_search allows at most 5 allowed_domains")
    if len(handles) > 20:
        raise GrokError("x_search allows at most 20 allowed_x_handles")
    if domains and not web:
        raise GrokError("allowed_domains applies to web_search; add --web")
    if (handles or from_date or to_date) and not x:
        raise GrokError("handle and date filters apply to x_search; add --x")
    for handle in handles:
        if handle.startswith("@") or any(char.isspace() for char in handle):
            raise GrokError("write X handles without @ and without spaces")
    for label, value in (("from_date", from_date), ("to_date", to_date)):
        if value and not _DATE.match(value):
            raise GrokError(f"{label} must be YYYY-MM-DD")
    if from_date and to_date and not from_date < to_date:
        raise GrokError("to_date is exclusive and must be after from_date")
    tools = []
    if web:
        tool = {"type": "web_search"}
        if domains:
            # Responses API shape: filters.allowed_domains, not a top-level list.
            tool["filters"] = {"allowed_domains": domains}
        tools.append(tool)
    if x:
        tool = {"type": "x_search"}
        if handles:
            tool["allowed_x_handles"] = handles
        if from_date:
            tool["from_date"] = from_date
        if to_date:
            tool["to_date"] = to_date
        tools.append(tool)
    body = {"model": model, "input": [{"role": "user", "content": prompt}]}
    if tools:
        body["tools"] = tools
    return body


def post(body, *, timeout):
    key, base, _model = config()
    if not key:
        raise GrokError(
            "XAI_API_KEY is not set. Export it in the environment for this call. "
            "Do not write it into a file in the repo."
        )
    parsed = urllib.parse.urlparse(base)
    if parsed.scheme not in ("http", "https") or not parsed.netloc:
        raise GrokError("XAI_BASE_URL must be an http(s) origin")
    url = base.rstrip("/") + "/responses"
    data = json.dumps(body).encode("utf-8")
    req = urllib.request.Request(
        url,
        data=data,
        headers={
            "Authorization": "Bearer " + key,
            "Content-Type": "application/json",
            "Accept": "application/json",
        },
        method="POST",
    )
    opener = urllib.request.build_opener(_NoRedirect)
    try:
        with opener.open(req, timeout=timeout) as resp:
            raw = resp.read().decode("utf-8")
    except GrokError:
        raise
    except urllib.error.HTTPError as exc:
        detail = exc.read().decode("utf-8", errors="replace")
        raise GrokError(f"xAI API HTTP {exc.code}: {redact(detail, key)}") from None
    except urllib.error.URLError as exc:
        raise GrokError(f"xAI API request failed: {redact(str(exc.reason), key)}") from None
    try:
        return json.loads(raw)
    except json.JSONDecodeError as exc:
        raise GrokError(f"xAI API returned non-JSON ({exc.msg})") from None


def output_text(response):
    parts = []
    for item in response.get("output") or []:
        if not isinstance(item, dict) or item.get("type") != "message":
            continue
        for content in item.get("content") or []:
            if isinstance(content, dict) and content.get("type") == "output_text" and content.get("text"):
                parts.append(content["text"])
    return "\n".join(parts)


def _url_of(item):
    if isinstance(item, str):
        return item
    if isinstance(item, dict):
        for key in ("url", "uri"):
            value = item.get(key)
            if isinstance(value, str) and value:
                return value
    return None


def citation_urls(response):
    """URLs the response lists. Encountered is not the same as quoted in the answer."""
    found = []
    seen = set()

    def add(value):
        url = _url_of(value)
        if url and url not in seen:
            seen.add(url)
            found.append(url)

    for item in response.get("citations") or []:
        add(item)
    for item in response.get("output") or []:
        if not isinstance(item, dict) or item.get("type") != "message":
            continue
        for content in item.get("content") or []:
            if not isinstance(content, dict):
                continue
            for annotation in content.get("annotations") or []:
                add(annotation)
    return found


def _read_prompt(args):
    if args.prompt and args.prompt_file:
        raise GrokError("pass the prompt as an argument or as --prompt-file, not both")
    if args.prompt_file:
        with open(args.prompt_file, encoding="utf-8") as handle:
            return handle.read()
    if args.prompt:
        return args.prompt
    raise GrokError("pass a prompt, or --prompt-file")


def main(argv=None):
    parser = argparse.ArgumentParser(
        description="Call the xAI Responses API. Reads XAI_API_KEY from the environment and never prints it."
    )
    parser.add_argument("prompt", nargs="?", help="user message. Prefer --prompt-file for a long page.")
    parser.add_argument("--prompt-file", help="read the user message from this file")
    parser.add_argument("--web", action="store_true", help="enable the web_search tool")
    parser.add_argument("--x", action="store_true", help="enable the x_search tool")
    parser.add_argument("--allowed-domain", action="append", default=[], help="web_search domain filter, repeatable, max 5")
    parser.add_argument("--allowed-handle", action="append", default=[], help="x_search handle, no @, repeatable, max 20")
    parser.add_argument("--from-date", help="x_search start date, YYYY-MM-DD, inclusive")
    parser.add_argument("--to-date", help="x_search end date, YYYY-MM-DD, exclusive")
    parser.add_argument("--timeout", type=float, default=120)
    args = parser.parse_args(argv)
    try:
        _key, _base, model = config()
        body = build_body(
            _read_prompt(args),
            model=model,
            web=args.web,
            x=args.x,
            allowed_domains=args.allowed_domain,
            allowed_handles=args.allowed_handle,
            from_date=args.from_date,
            to_date=args.to_date,
        )
        response = post(body, timeout=args.timeout)
    except (GrokError, OSError) as exc:
        print(redact(str(exc), os.environ.get("XAI_API_KEY", "").strip()), file=sys.stderr)
        return 2
    json.dump(
        {"model": body["model"], "text": output_text(response), "citations": citation_urls(response)},
        sys.stdout,
        ensure_ascii=False,
        indent=2,
    )
    sys.stdout.write("\n")
    return 0


if __name__ == "__main__":
    sys.exit(main())
