# -*- coding: utf-8 -*-
"""Run with:  python -m unittest discover -s buck/systems/tests

The publish check (`python buck/buck.py preflight`): every rule against a planted defect, on a
throwaway copy of the public folder."""
import contextlib
import io
import json
import shutil
import unittest

from test_buck import WebCase, buck, frontdesk, meters, publish, sitegen, transcript

DATA = publish.DATA


class Publish(WebCase):
    """The publish check, each rule against a planted defect. The tests call the report directly:
    the command rebuilds data.js first, and would wipe a defect planted there."""

    def setUp(self):
        super().setUp()
        self.settings(url="", video_url="", contact_email="")
        sitegen.build(self.words)
        self.assertEqual(publish.problems(), [])

    def one_of(self, found):
        self.assertEqual(len(found), 1, found)
        return found[0]

    def one(self, name, content, add=False):
        with self.planted(name, content, add):
            found = publish.problems()
        self.assertEqual(len(found), 1, f"{content!r}: {found}")
        self.assertIn(name, found[0])
        return found[0]

    def test_a_stray_file_blocks(self):
        (self.web / "jobs.jsonl").write_text("", encoding="utf-8")           # a stand-in: the real list stays where it is
        self.assertEqual(len(publish.problems()), 1)
        self.assertIn("jobs.jsonl", publish.problems()[0])
        (self.web / "jobs.jsonl").unlink()
        # A text file the check cannot read is reported, not passed over: Windows tools write UTF-16.
        self.assertIn("not UTF-8", self.one("notes.txt", "a customer with a private name".encode("utf-16")))

    def test_private_text_blocks(self):
        request = 'Please film my "Zürich" prototype for the launch'       # a quote and a letter outside ASCII
        job = frontdesk.receive("a customer with a private name", request)["job"]
        frontdesk.accept(job, "one clip of the secret gadget", 250)
        frontdesk.check(job)
        frontdesk.paid(job, 250)
        meters.log("tried the hush-hush lesson plan", "the outcome nobody should read", True)
        other = frontdesk.receive("someone else entirely", "A greeting for a birthday party")["job"]
        frontdesk.decline(other, "they wanted a discount we refuse")
        sitegen.build(self.words)
        self.assertEqual(publish.problems(), [])                             # private, and not in the folder
        ledger = meters.ledger()[0]["what"]
        cases = [
            ("leak.html", request, "job J001 (text)"),                                             # as written
            ("assets/data.js", json.dumps(request, ensure_ascii=False), "job J001 (text)"),        # \" as JSON writes it
            ("assets/data.js", json.dumps(request), "job J001 (text)"),                            # and with a \u escape
            ("leak.html", "a customer with a private name", "job J001 (from)"),
            ("leak.html", "one clip of the secret gadget", "job J001 (scope)"),
            ("leak.html", "the outcome nobody should read", "session log line 1 (result)"),
            ("leak.html", ledger, "ledger line 1"),
            ("leak.html", "tried the hush-hush lesson plan", "session log line 1 (change)"),
            ("leak.html", "they wanted a discount we refuse", "job J002 (why)"),
        ]
        for name, content, where in cases:
            with self.planted(name, content, add=True):
                found = publish.problems()
            self.assertTrue(any(name in p and where in p for p in found), f"{where}: {found}")
            for p in found:                                                  # the report names the record, never the text
                for secret in (request, "Zürich", "private name", "secret gadget", "nobody should read", "hush-hush", "discount"):
                    self.assertNotIn(secret, p)

    def test_private_text_is_found_whatever_its_case_or_escaping(self):
        # The conversation tool lowercases a speaker's name before it is published, so the same
        # person is "Alexandra Whitfield" on the job list and "alexandra whitfield" on the page.
        request = 'A greeting for "Tom & Jerry" please'
        frontdesk.receive("Alexandra Whitfield", request)
        transcript.hear("Alexandra Whitfield", "Hello Buck")
        sitegen.build(self.words)
        found = publish.problems()
        self.assertEqual(len(found), 1, found)
        self.assertIn("assets/data.js", found[0])
        self.assertIn("job J001 (from)", found[0])
        self.assertNotIn("whitfield", found[0].casefold())
        for retyped in ('A GREETING   for "tom & jerry" PLEASE',                    # other capitals and spacing
                        "A greeting for &quot;Tom &amp; Jerry&quot; please"):       # as HTML writes it
            with self.planted("leak.html", retyped):
                self.assertTrue(any("leak.html" in p and "job J001 (text)" in p for p in publish.problems()), retyped)

    def test_the_public_data_keeps_its_shape(self):
        # public_data() publishes named keys. Anything more is something nobody decided to publish,
        # and the rate card's keyword lists share their key name with the public rehearsal rules.
        text = (self.web / DATA).read_text(encoding="utf-8")
        start, end = text.index("{"), text.rindex("}") + 1
        def changed(change):
            data = json.loads(text[start:end])
            change(data)
            return text[:start] + json.dumps(data, ensure_ascii=False) + text[end:]
        self.assertIn("jobs", self.one(DATA, changed(lambda d: d.update(jobs=[]))))
        self.assertIn("keywords", self.one(DATA, changed(lambda d: d["offers"]["list"][0].update(keywords=["birthday*"]))))
        self.assertIn("log", self.one(DATA, changed(lambda d: d["skills"].update(log=[]))))
        self.assertIn("cannot be read", self.one(DATA, "window.BUCK = ;"))

    def test_a_private_key_blocks(self):
        # The studio's data file holds the whole rate card. Uploading it by mistake is one copy away.
        shutil.copy(self.home / "studio/assets/data.js", self.web / "assets/copy.js")
        found = publish.problems()
        self.assertEqual(len(found), 1)
        self.assertIn("assets/copy.js", found[0])
        self.assertIn('"price_guess"', found[0])

    def test_broken_and_escaping_links_block(self):
        self.assertTrue((self.home / "site.json").is_file())                 # the target outside the folder is real
        self.assertTrue((self.web / "assets/share.png").is_file())
        self.assertIn("no such file", self.one("extra.html", '<link rel="stylesheet" href="assets/gone.css">'))
        self.assertIn("leaves the public folder", self.one("extra.html", '<a href="../site.json">settings</a>'))
        self.assertIn("starts with /", self.one("extra.html", '<link rel="stylesheet" href="/assets/buck.css">'))
        self.assertIn("no such file", self.one("assets/extra.css", '.x { background: url("fonts/gone.woff2"); }'))
        self.assertIn("letter case", self.one("extra.html", '<img src="assets/Share.png" alt="">'))
        self.assertIn("not a file in this folder", self.one("extra.html", '<img src="C:/Users/me/share.png" alt="">'))
        self.assertIn("not a file in this folder", self.one("extra.html", '<a href="javascript:alert(1)">x</a>'))
        # a page with a capital extension is still a page: its links are read, its plain link allowed
        self.assertIn("gone.html", self.one("Promo.HTML", '<a href="https://ok.example/">x</a> <a href="gone.html">y</a>'))
        with self.planted("extra.html", '<a href="#read">a</a> <a href="mailto:a@b.example">b</a> <a href="tel:+61000000000">t</a> <img src="data:image/png;base64,AAAA" alt="">'
                                        ' <a href="assets/buck.css?v=2#top">c</a> <a href="./">home</a>'):
            self.assertEqual(publish.problems(), [])

    def test_addresses_that_are_not_links_block(self):
        loads = [
            ("extra.html", '<script src="https://cdn.example/x.js"></script>'),
            ("extra.html", '<script src="//cdn.example/x.js"></script>'),
            ("extra.html", '<link rel="preload" href="https://cdn.example/f.woff2" as="font">'),
            ("extra.html", "<img src=https://cdn.example/p.png>"),
            ("extra.html", '<img srcset="https://cdn.example/p.png 2x" src="assets/favicon.svg" alt="">'),
            ("extra.html", '<p style="background:url(https://cdn.example/p.png)">x</p>'),
            ("assets/extra.css", '@import "https://cdn.example/x.css";'),
            ("assets/extra.css", ".x { background: url(HTTPS://cdn.example/p.png); }"),
            ("assets/extra.svg", '<svg xmlns="http://www.w3.org/2000/svg"><image href="https://cdn.example/p.png"/></svg>'),
            ("extra.html", r'<script src="https:\\cdn.example\x.js"></script>'),                     # a browser reads \ as /
            ("extra.html", '<meta http-equiv="refresh" content="0;url=https://elsewhere.example/">'),  # not a preview tag
            # a link that hides a load: only the href is a plain link, the style is a request
            ("extra.html", '<a href="https://ok.example/" style="background:url(https://evil.example/x.png)">x</a>'),
        ]
        for name, content in loads:
            self.assertIn("not a plain link", self.one(name, content))
        self.assertIn("evil.example", self.one(*loads[-1]))
        with self.planted("extra.html", '<a href="https://ok.example/">x</a> <meta property="og:image" content="https://ok.example/a.png">'
                                        ' <link rel="canonical" href="https://ok.example/"> <svg xmlns="http://www.w3.org/2000/svg"></svg>'):
            self.assertEqual(publish.problems(), [])

    def test_an_unpublished_folder_is_ready_with_warnings(self):
        self.assertEqual(publish.problems(), [])
        self.assertEqual(len(publish.warnings()), 3)

    def test_the_folder_with_an_address_is_ready(self):
        self.settings(url="https://buck.example/studio")
        sitegen.build(self.words)
        self.assertIn(b'rel="canonical"', self.page.read_bytes())
        self.assertEqual(publish.problems(), [])                             # its own address and image tags are not loads
        self.assertEqual(len(publish.warnings()), 2)
        transcript.hear("viewer", "Hello Buck")
        transcript.say(self.words, "ma2")
        self.settings(video_url="https://video.example/buck/1")
        self.assertEqual(publish.warnings(), [])
        share = self.web / "assets/share.png"
        header = share.read_bytes()[:16]
        with self.planted("assets/share.png", header + (1201).to_bytes(4, "big") + (630).to_bytes(4, "big")):
            self.assertIn("1200 by 630", self.one_of(publish.problems()))     # the size the head block promises
        share.rename(share.with_name("Share.png"))                           # a host tells the two names apart
        self.assertIn("is missing", self.one_of(publish.problems()))
        share.with_name("Share.png").unlink()
        self.assertIn("is missing", self.one_of(publish.problems()))

    def test_the_command_exits_one_on_a_problem(self):
        (self.web / "jobs.jsonl").write_text("", encoding="utf-8")           # survives the command's own rebuild
        out = io.StringIO()
        with contextlib.redirect_stdout(out), self.assertRaises(SystemExit) as stop:
            buck.main(["preflight"])
        self.assertEqual(stop.exception.code, 1)
        self.assertIn("Not ready: 1 problem(s).", out.getvalue())
        self.assertIn("Not checked:", out.getvalue())                        # what a clean report does not cover


if __name__ == "__main__":
    unittest.main()
