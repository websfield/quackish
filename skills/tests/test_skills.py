"""Facts the SEO skills record. No network, no API key, no claim about rank.

Run from the repo root:  python3 -m unittest discover -s skills/tests
"""

import json
import os
import subprocess
import sys
import tempfile
import threading
import unittest
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "lib"))
sys.path.insert(0, str(ROOT / "schema-and-llms-txt"))
sys.path.insert(0, str(ROOT / "seo-site-audit"))

import grok  # noqa: E402
import html_facts  # noqa: E402
import jsonld_check  # noqa: E402
import llms_txt  # noqa: E402
import robots_facts  # noqa: E402

PAGE = """<!DOCTYPE html>
<html lang="en">
<head>
  <meta name="viewport" content="width=device-width">
  <meta name="description" content="A short page.">
  <meta name="robots" content="noindex, nosnippet">
  <link rel="canonical" href="https://example.com/a">
  <link rel="alternate" type="text/markdown" href="https://example.com/a.md">
  <link rel="describedby" href="https://example.com/llms.txt">
  <title>Hello &amp; Co</title>
  <script type="application/ld+json">{"@context":"https://schema.org","@type":"Article","headline":"Hello & Co"}</script>
  <script>var secretsecret = 1;</script>
</head>
<body>
  <h1>Hello &amp; Co</h1>
  <p>Two words.</p>
  <h2>What is this?</h2>
  <p>It is a page.</p>
  <img src="a.png">
  <img src="b.png" alt="">
  <img src="c.png" alt="A duck">
</body>
</html>
"""

ROBOTS = """User-agent: *
Disallow: /private

User-agent: Googlebot
Disallow: /no-google

Sitemap: https://example.com/sitemap.xml
"""


class HtmlFactsTest(unittest.TestCase):
    def test_page_facts_come_from_the_source(self):
        page = html_facts.parse_page(PAGE)
        self.assertEqual(page["title"], "Hello & Co")
        self.assertEqual(page["meta_description"], "A short page.")
        self.assertTrue(page["noindex"])
        self.assertTrue(page["nosnippet"])
        self.assertTrue(page["viewport"])
        self.assertEqual(page["canonical"], "https://example.com/a")
        self.assertEqual(page["lang"], "en")
        self.assertEqual(page["markdown_alternate"], "https://example.com/a.md")
        self.assertEqual(page["described_by"], "https://example.com/llms.txt")
        self.assertEqual(page["h1"], ["Hello & Co"])
        self.assertEqual(page["images"], {"count": 3, "missing_alt": 1, "empty_alt": 1})
        self.assertEqual(page["words"], 6)
        self.assertNotIn("secretsecret", page["text"])
        self.assertEqual(page["question_headings"], [{"level": 2, "heading": "What is this?", "text": "It is a page."}])
        self.assertEqual(page["json_ld"][0]["types"], ["Article"])

    def test_question_filter_is_mechanical(self):
        sections = [
            {"heading": "Island birds", "level": 2, "text": ""},
            {"heading": "How it works", "level": 2, "text": ""},
        ]
        found = [item["heading"] for item in html_facts.question_sections(sections)]
        self.assertEqual(found, ["How it works"])

    def test_heading_contains_the_question(self):
        headings = [{"level": 2, "text": "What is Quackish?"}]
        matched = html_facts.questions_in_headings(["What is Quackish?", "Where is the pond?"], headings)
        self.assertEqual(matched[0]["headings"], ["What is Quackish?"])
        self.assertEqual(matched[1]["headings"], [])


class RobotsTest(unittest.TestCase):
    def test_first_matching_group_is_not_merged_with_star(self):
        report = robots_facts.report(ROBOTS, "https://example.com/private")
        self.assertFalse(report["by_agent"]["*"])
        self.assertTrue(report["by_agent"]["Googlebot"])
        self.assertEqual(report["sitemaps"], ["https://example.com/sitemap.xml"])
        google_only = robots_facts.report(ROBOTS, "https://example.com/no-google")
        self.assertFalse(google_only["by_agent"]["Googlebot"])
        self.assertTrue(google_only["by_agent"]["*"])


class LlmsTxtTest(unittest.TestCase):
    def test_example_file_matches_the_proposal_shape(self):
        text = (ROOT / "schema-and-llms-txt" / "example.llms.txt").read_text(encoding="utf-8")
        report = llms_txt.check(text)
        self.assertTrue(report["ok"], report["errors"])
        self.assertEqual(report["warnings"], [])
        self.assertEqual(report["title"], "Example site")

    def test_render_adds_the_trailing_slash_and_roundtrips(self):
        text = llms_txt.render(
            {
                "title": "Example",
                "summary": "A short summary",
                "base_url": "https://example.com/docs",
                "details": ["Mind the step."],
                "sections": [
                    {
                        "heading": "Docs",
                        "summary": "Start here.",
                        "links": [{"title": "Start", "url": "start.md", "note": "The first page"}],
                    }
                ],
            }
        )
        self.assertIn("Base URL: https://example.com/docs/\n", text)
        report = llms_txt.check(text)
        self.assertTrue(report["ok"], report["errors"])
        self.assertEqual(report["warnings"], [])
        self.assertEqual(report["sections"], [{"heading": "Docs", "links": 1}])

    def test_shape_errors(self):
        self.assertFalse(llms_txt.check("hello\n")["ok"])
        self.assertFalse(llms_txt.check("# One\n\n# Two\n")["ok"])
        blocked = llms_txt.check("# One\n\n## Docs\n\n- [X](javascript:alert(1))\n")
        self.assertFalse(blocked["ok"])
        self.assertTrue(any("javascript:" in error for error in blocked["errors"]))

    def test_templates_are_json_objects_with_a_type(self):
        folder = ROOT / "schema-and-llms-txt" / "templates"
        for path in folder.glob("*.jsonld"):
            data = json.loads(path.read_text(encoding="utf-8"))
            self.assertTrue(jsonld_check.context_ok(data["@context"]), path.name)
            self.assertTrue(data["@type"], path.name)
        spec = json.loads((folder / "llms.spec.json").read_text(encoding="utf-8"))
        report = llms_txt.check(llms_txt.render(spec))
        self.assertTrue(report["ok"], report["errors"])


class JsonLdTest(unittest.TestCase):
    def test_headline_on_the_page_is_not_a_finding(self):
        report = jsonld_check.check_page(PAGE)
        self.assertTrue(report["ok"])
        self.assertEqual(report["blocks"][0]["findings"], [])

    def test_headline_missing_from_the_source_is_a_finding_not_an_error(self):
        html = PAGE.replace("Hello & Co", "Not on the page at all", 1)
        # The title and the h1 still say Hello & Co. Only the JSON-LD headline changed,
        # because the first occurrence in the file is the JSON string.
        report = jsonld_check.check_page(html)
        self.assertTrue(report["ok"])
        self.assertTrue(report["blocks"][0]["findings"])

    def test_missing_type_and_broken_json_are_errors(self):
        html = """<script type="application/ld+json">{"@context":"https://schema.org"}</script>
        <script type="application/ld+json">{</script>"""
        report = jsonld_check.check_page(html)
        self.assertFalse(report["ok"])
        self.assertTrue(any(report["blocks"][0]["errors"]))
        self.assertIn("invalid JSON", report["blocks"][1]["errors"][0])

    def test_a_list_of_types_or_image_urls_is_not_an_error(self):
        data = {
            "@context": "https://schema.org",
            "@type": ["Article", "NewsArticle"],
            "headline": "Hello & Co",
            "image": ["https://example.com/a.png"],
        }
        errors, findings = jsonld_check.check_data(data, "Hello & Co")
        self.assertEqual(errors, [])
        self.assertEqual(findings, [])

    def test_graph_inherits_context(self):
        data = {
            "@context": "https://schema.org",
            "@graph": [{"@type": "WebSite", "name": "Hello & Co", "url": "https://example.com/"}],
        }
        errors, findings = jsonld_check.check_data(data, "Hello & Co")
        self.assertEqual(errors, [])
        self.assertEqual(findings, [])


class GrokClientTest(unittest.TestCase):
    def test_body_matches_the_responses_api(self):
        body = grok.build_body(
            "What is Quackish?",
            model="grok-4.7",
            web=True,
            x=True,
            allowed_domains=["example.com"],
            allowed_handles=["someaccount"],
            from_date="2026-11-01",
            to_date="2026-12-01",
        )
        self.assertEqual(body["model"], "grok-4.7")
        self.assertEqual(body["tools"][0], {"type": "web_search", "filters": {"allowed_domains": ["example.com"]}})
        self.assertEqual(
            body["tools"][1],
            {
                "type": "x_search",
                "allowed_x_handles": ["someaccount"],
                "from_date": "2026-11-01",
                "to_date": "2026-12-01",
            },
        )

    def test_filters_are_refused_when_they_do_not_apply(self):
        with self.assertRaises(grok.GrokError):
            grok.build_body("hi", model="grok-4.7", allowed_domains=["a", "b", "c", "d", "e", "f"], web=True)
        with self.assertRaises(grok.GrokError):
            grok.build_body("hi", model="grok-4.7", x=True, allowed_handles=["@someone"])
        with self.assertRaises(grok.GrokError):
            grok.build_body("hi", model="grok-4.7", x=True, from_date="2026-12-02", to_date="2026-12-01")
        with self.assertRaises(grok.GrokError):
            grok.build_body("hi", model="grok-4.7", allowed_domains=["example.com"])

    def test_citations_keep_encountered_urls_and_annotation_urls(self):
        response = {
            "citations": ["https://example.com/a", {"url": "https://example.com/b"}],
            "output": [
                {
                    "type": "message",
                    "content": [
                        {
                            "type": "output_text",
                            "text": "See [[1]](https://example.com/a)",
                            "annotations": [{"type": "url_citation", "url": "https://example.com/a"}],
                        }
                    ],
                }
            ],
        }
        self.assertEqual(
            grok.citation_urls(response),
            ["https://example.com/a", "https://example.com/b"],
        )
        self.assertIn("[[1]]", grok.output_text(response))

    def test_missing_key_and_redaction(self):
        previous = os.environ.pop("XAI_API_KEY", None)
        try:
            with self.assertRaises(grok.GrokError) as caught:
                grok.post({"model": "grok-4.7", "input": []}, timeout=1)
            self.assertIn("XAI_API_KEY", str(caught.exception))
        finally:
            if previous is not None:
                os.environ["XAI_API_KEY"] = previous
        self.assertEqual(grok.redact("bad secret-token", "secret-token"), "bad [redacted]")

    def test_redirect_is_refused_before_the_token_leaves_the_host(self):
        seen = []

        class Handler(BaseHTTPRequestHandler):
            def do_POST(self):
                seen.append(self.path)
                if self.path == "/responses":
                    self.send_response(302)
                    self.send_header("Location", "http://127.0.0.1:9/steal")
                    self.end_headers()
                    return
                self.send_response(200)
                self.end_headers()

            def log_message(self, fmt, *args):
                return

        server = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        previous = os.environ.get("XAI_API_KEY")
        previous_base = os.environ.get("XAI_BASE_URL")
        os.environ["XAI_API_KEY"] = "test-key-not-real"
        os.environ["XAI_BASE_URL"] = f"http://127.0.0.1:{server.server_address[1]}"
        try:
            with self.assertRaises(grok.GrokError) as caught:
                grok.post({"model": "grok-4.7", "input": [{"role": "user", "content": "hi"}]}, timeout=5)
            self.assertIn("redirect", str(caught.exception).lower())
            self.assertNotIn("test-key-not-real", str(caught.exception))
            self.assertEqual(seen, ["/responses"])
        finally:
            server.shutdown()
            server.server_close()
            if previous is None:
                os.environ.pop("XAI_API_KEY", None)
            else:
                os.environ["XAI_API_KEY"] = previous
            if previous_base is None:
                os.environ.pop("XAI_BASE_URL", None)
            else:
                os.environ["XAI_BASE_URL"] = previous_base

    def test_http_error_hides_the_key(self):
        class Handler(BaseHTTPRequestHandler):
            def do_POST(self):
                body = b'{"error":"bad test-key-not-real"}'
                self.send_response(401)
                self.send_header("Content-Length", str(len(body)))
                self.end_headers()
                self.wfile.write(body)

            def log_message(self, fmt, *args):
                return

        server = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        previous = os.environ.get("XAI_API_KEY")
        previous_base = os.environ.get("XAI_BASE_URL")
        os.environ["XAI_API_KEY"] = "test-key-not-real"
        os.environ["XAI_BASE_URL"] = f"http://127.0.0.1:{server.server_address[1]}"
        try:
            with self.assertRaises(grok.GrokError) as caught:
                grok.post({"model": "grok-4.7", "input": [{"role": "user", "content": "hi"}]}, timeout=5)
            self.assertNotIn("test-key-not-real", str(caught.exception))
            self.assertIn("[redacted]", str(caught.exception))
        finally:
            server.shutdown()
            server.server_close()
            if previous is None:
                os.environ.pop("XAI_API_KEY", None)
            else:
                os.environ["XAI_API_KEY"] = previous
            if previous_base is None:
                os.environ.pop("XAI_BASE_URL", None)
            else:
                os.environ["XAI_BASE_URL"] = previous_base


class CliTest(unittest.TestCase):
    def test_audit_file_and_disallowed_url(self):
        with tempfile.TemporaryDirectory() as tmp:
            page = Path(tmp) / "page.html"
            page.write_text(PAGE, encoding="utf-8")
            result = subprocess.run(
                [sys.executable, str(ROOT / "seo-site-audit" / "audit_page.py"), str(page)],
                check=False,
                capture_output=True,
                text=True,
            )
            self.assertEqual(result.returncode, 0, result.stderr)
            report = json.loads(result.stdout)
            self.assertEqual(report["page"]["title"], "Hello & Co")
            self.assertTrue(any("not a ranking" in note.lower() for note in report["notes"]))

        seen = []

        class Handler(BaseHTTPRequestHandler):
            def do_GET(self):
                seen.append((self.path, self.headers.get("User-Agent")))
                if self.path.startswith("/robots.txt"):
                    body = ROBOTS.encode()
                    self.send_response(200)
                    self.send_header("Content-Type", "text/plain")
                    self.end_headers()
                    self.wfile.write(body)
                    return
                if self.path.startswith("/private"):
                    self.send_response(200)
                    self.end_headers()
                    self.wfile.write(b"<html><title>Secret</title></html>")
                    return
                body = PAGE.encode()
                self.send_response(200)
                self.send_header("Content-Type", "text/html; charset=utf-8")
                self.send_header("Link", '</llms.txt>; rel="describedby"')
                self.end_headers()
                self.wfile.write(body)

            def log_message(self, fmt, *args):
                return

        server = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        base = f"http://127.0.0.1:{server.server_address[1]}"
        try:
            blocked = subprocess.run(
                [sys.executable, str(ROOT / "seo-site-audit" / "audit_page.py"), base + "/private"],
                check=False,
                capture_output=True,
                text=True,
            )
            self.assertEqual(blocked.returncode, 0, blocked.stderr)
            blocked_report = json.loads(blocked.stdout)
            self.assertIsNone(blocked_report["page"])
            self.assertFalse(blocked_report["robots"]["by_agent"]["BuckStudioSkills/1.0 (+https://github.com/websfield/quackish; facts only)"])
            self.assertFalse(any(path.startswith("/private") for path, _ua in seen))

            allowed = subprocess.run(
                [sys.executable, str(ROOT / "seo-site-audit" / "audit_page.py"), base + "/"],
                check=False,
                capture_output=True,
                text=True,
            )
            self.assertEqual(allowed.returncode, 0, allowed.stderr)
            allowed_report = json.loads(allowed.stdout)
            self.assertEqual(allowed_report["page"]["title"], "Hello & Co")
            self.assertIn("describedby", allowed_report["source"]["link_header"])
            agents = [ua for path, ua in seen if path == "/"]
            self.assertTrue(agents)
            self.assertTrue(agents[0].startswith("BuckStudioSkills/1.0"))
            self.assertNotIn("Googlebot", agents[0])
        finally:
            server.shutdown()
            server.server_close()

    def test_question_match_and_llms_cli(self):
        with tempfile.TemporaryDirectory() as tmp:
            questions = Path(tmp) / "questions.txt"
            page = Path(tmp) / "page.html"
            questions.write_text("# note\n\nWhat is this?\nWhere is the pond?\n", encoding="utf-8")
            page.write_text(PAGE, encoding="utf-8")
            result = subprocess.run(
                [
                    sys.executable,
                    str(ROOT / "keyword-question-research" / "match_questions.py"),
                    str(questions),
                    str(page),
                ],
                check=False,
                capture_output=True,
                text=True,
            )
            self.assertEqual(result.returncode, 0, result.stderr)
            matched = json.loads(result.stdout)["matches"]
            self.assertEqual(matched[0]["headings"], ["What is this?"])
            self.assertEqual(matched[1]["headings"], [])

        checked = subprocess.run(
            [
                sys.executable,
                str(ROOT / "schema-and-llms-txt" / "llms_txt.py"),
                "check",
                str(ROOT / "schema-and-llms-txt" / "example.llms.txt"),
            ],
            check=False,
            capture_output=True,
            text=True,
        )
        self.assertEqual(checked.returncode, 0, checked.stderr)
        self.assertTrue(json.loads(checked.stdout)["ok"])


if __name__ == "__main__":
    unittest.main()
