# -*- coding: utf-8 -*-
"""Run with:  python -m unittest discover -s buck/systems/tests

Every test works on a throwaway copy of the data files, so Buck's real transcript, fund and job
list are never touched."""
import contextlib
import hashlib
import json
import os
import re
import shutil
import sys
import tempfile
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parent
BUCK = HERE.parent.parent
sys.path.insert(0, str(HERE.parent))
sys.path.insert(0, str(BUCK))

import buck  # noqa: E402
import checks  # noqa: E402
import frontdesk  # noqa: E402
import meters  # noqa: E402
import publish  # noqa: E402
import quackish  # noqa: E402
import sitegen  # noqa: E402
import store  # noqa: E402
import transcript  # noqa: E402

CASES = json.loads((HERE / "cases.json").read_text(encoding="utf-8"))
DATA = ("quackish.json", "skills.json", "ratecard.json", "brain.json", "site.json", "guide.json")


class BuckCase(unittest.TestCase):
    def setUp(self):
        self.home = Path(tempfile.mkdtemp(prefix="buck-test-"))
        for name in DATA:
            shutil.copy(BUCK / name, self.home / name)
        shutil.copytree(BUCK / "kb", self.home / "kb")
        os.environ["BUCK_HOME"] = str(self.home)
        os.environ["BUCK_REPO"] = str(BUCK.parent)
        self.words = quackish.Words()

    def tearDown(self):
        os.environ.pop("BUCK_HOME", None)
        os.environ.pop("BUCK_REPO", None)
        shutil.rmtree(self.home, ignore_errors=True)


class Language(BuckCase):
    def test_the_word_file_is_sound(self):
        self.assertEqual(self.words.problems(), [])
        self.assertEqual(len(self.words.words), 80)
        self.assertEqual(len({quackish.signature(w["tokens"]) for w in self.words.words}), 80)
        self.assertEqual(self.words.version, "quackish-v2")
        raw = (BUCK / "quackish.json").read_bytes()
        self.assertEqual(quackish.WORDS_VERSION, json.loads(raw)["version"])
        self.assertEqual(quackish.WORDS_SHA256, hashlib.sha256(raw).hexdigest())

    def test_note_words_are_pinned_and_unique(self):
        notes = [w for w in self.words.words if w.get("note")]
        self.assertEqual([w["id"] for w in notes], [row[0] for row in CASES["notes"]])
        for wid, tokens, note, hz, sig in CASES["notes"]:
            word = self.words.by_id[wid]
            self.assertEqual((word["tokens"], word["note"], word["hz"]), (tokens, note, hz), wid)
            self.assertEqual(quackish.signature(tokens), sig, wid)
            self.assertEqual(quackish.signature(f"{tokens}@{note}"), sig, wid)
            self.assertEqual(self.words.caption(tokens), word["gloss"], wid)
        self.assertEqual(self.words.compose(["do", "re", "mi", "fa", "so", "la", "ti"]),
                         "a5@C5 o5@D5 bo5@E5 i5@F5 bi5@G5 u5@A5 bu5@B5")
        self.assertEqual(self.words.caption("bu5 bu5"), "lots lots")
        # two he is love; three he is a laugh, and the laugh word itself is still three ga
        self.assertEqual(self.words.caption("he1 he1"), "love")
        with self.assertRaises(ValueError):
            self.words.caption("he1 he1 he1")

    def test_compose_pins_every_note_in_a_phrase(self):
        for ids, line in CASES["compose"]:
            self.assertEqual(self.words.compose(ids), line, ids)

    def test_no_word_is_longer_than_three_syllables(self):
        cap = CASES["longest_word"]
        self.assertEqual(quackish.LONGEST_WORD, cap)
        for w in self.words.words:
            self.assertLessEqual(len(w["tokens"].split()), cap, w["id"])

    def test_captions(self):
        for line, text in CASES["caption"]:
            self.assertEqual(self.words.caption(line), text, line)

    def test_signatures_and_marks(self):
        for line, sig in CASES["signature"]:
            self.assertEqual(quackish.signature(line), sig, line)
        for line, shown in CASES["show"]:
            self.assertEqual(self.words.show(line), shown, line)

    def test_nothing_is_captioned_by_guessing(self):
        for line in CASES["not_quackish"]:
            with self.assertRaises(ValueError, msg=line):
                self.words.caption(line)

    def test_vocabulary_levels(self):
        for line, level, ok in CASES["allowed"]:
            self.assertEqual(self.words.allowed(line, level) is None, ok, f"{line} at level {level}")
        self.assertEqual([p["id"] for p in self.words.available(0)["phrases"]], ["hello", "yes", "no", "rest"])
        self.assertEqual(len(self.words.available(2)["phrases"]), 13)
        self.assertEqual(len(self.words.available(4)["words"]), 40)
        self.assertEqual(len(self.words.available(6)["words"]), 80)

    def test_compose_takes_ids_only(self):
        self.assertEqual(self.words.compose(["done", ",", "paid", ",", "wu1_lo1", "!"]), "ke4 , ke4 ko1 , wu1 lo1 !")
        with self.assertRaises(ValueError):
            self.words.compose(["quack"])
        with self.assertRaises(ValueError):
            self.words.compose(["!"])

    def test_model_spelling(self):
        self.assertEqual(self.words.hanzi("ke3 . ga1 ma4 , lo4 ."), "可。嘎纳，洛。")

    def test_a_reply_is_captioned_from_what_the_model_wrote(self):
        self.assertEqual(self.words.from_model("可。嘎纳，洛。"), "ke3 . ga1 ma4 , lo4 .")
        self.assertEqual(self.words.caption(self.words.from_model("嘎！嘎读嘟！")), "Me! Family!")
        self.assertEqual(self.words.from_model("hm1 ， 踢？"), "hm1 , ti2 ?".replace("ti2", self.words.from_model("踢")))
        for w in self.words.words:                      # every word survives the round trip
            self.assertEqual(self.words.from_model(self.words.hanzi(w["tokens"])), w["tokens"], w["id"])
        with self.assertRaises(ValueError):
            self.words.from_model("你好，我是巴克")       # ordinary Chinese is not Quackish


class FrontDesk(BuckCase):
    def test_keyword_rule(self):
        for text, pattern, hit in CASES["matches"]:
            self.assertEqual(frontdesk.matches(text, pattern), hit, f"{pattern} in {text}")

    def test_triage(self):
        for case in CASES["triage"]:
            got = frontdesk.triage(case["text"])
            self.assertEqual((got["decision"], got["offer"]), (case["decision"], case["offer"]), case["text"])
            self.assertEqual(bool(got["reasons"]), case["decision"] == "forward")

    def test_a_job_from_request_to_fund(self):
        job = frontdesk.receive("sam", "A short review clip of my handmade mug, no rush at all")["job"]
        self.assertEqual(job, "J001")
        self.assertIsNotNone(frontdesk.may_say(["ke4"], job))       # nothing is done yet
        with self.assertRaises(ValueError):
            frontdesk.check(job)                                     # not accepted yet
        frontdesk.accept(job, "one 20 second clip of the mug", 250)
        frontdesk.check(job)
        self.assertIsNone(frontdesk.may_say(["ke4"], job))
        self.assertIsNotNone(frontdesk.may_say(["ke4", "ko1"], job))  # checked is not paid
        self.assertIsNone(frontdesk.may_say(["ko4"], job))            # big is not earned
        frontdesk.paid(job, 250, costs=12.5)
        self.assertIsNone(frontdesk.may_say(["ke4", "ko1"], job))
        self.assertEqual(meters.balance(), 237.5)
        self.assertEqual(frontdesk.jobs()[job]["state"], "paid")

    def test_a_payment_is_more_than_zero(self):
        job = frontdesk.receive("sam", "A short review clip of my handmade mug, no rush at all")["job"]
        frontdesk.accept(job, "one clip", 250)
        frontdesk.check(job)
        with self.assertRaises(ValueError):
            frontdesk.paid(job, 0)
        with self.assertRaises(ValueError):
            frontdesk.paid(job, 50, costs=-5)
        frontdesk.paid(job, 50, costs=50)                       # it only covered its costs
        self.assertEqual((meters.balance(), frontdesk.jobs()[job]["state"]), (0, "paid"))

    def test_done_and_paid_need_a_job(self):
        self.assertIn("--job", frontdesk.may_say(["ke4"]))
        self.assertIn("--job", frontdesk.may_say(["ke4", "ko1"]))
        self.assertIsNone(frontdesk.may_say(["ko4"]))                 # big
        self.assertIsNone(frontdesk.may_say(["ma4_lo1"]))             # duckling is another word


class Meters(BuckCase):
    def test_level_follows_the_ladder(self):
        self.assertEqual((meters.level(), meters.unlocked()), (0, 0))
        meters.set_rung(0, "works")
        meters.set_rung(1, "works")
        self.assertEqual((meters.level(), meters.unlocked()), (0, 2))
        meters.set_rung(2, "works")
        self.assertEqual(meters.level(), 2)
        meters.set_rung(2, "trying")
        self.assertEqual(meters.level(), 0)
        with self.assertRaises(ValueError):
            meters.set_rung(9, "works")

    def test_next_rung_is_the_lowest_that_does_not_work(self):
        # The site's "what happens next" names this rung. Rung 0 is a real answer, and None means
        # the ladder is finished: a page that confused the two would say he is done on day one.
        self.assertEqual(meters.next_rung(), 0)
        self.assertEqual(sitegen.public_data(self.words)["skills"]["next"], 0)
        meters.set_rung(0, "works")
        meters.set_rung(1, "trying")
        self.assertEqual(meters.next_rung(), 1)
        meters.set_rung(1, "works")
        meters.set_rung(3, "works")              # a later rung working does not skip rung 2
        self.assertEqual(meters.next_rung(), 2)
        data = meters.skills()
        data["rungs"].reverse()                  # by number, not by place in the file
        store.write_json(meters.SKILLS, data)
        self.assertEqual(meters.next_rung(), 2)
        for rung in data["rungs"]:
            meters.set_rung(rung["rung"], "works")
        self.assertIsNone(meters.next_rung())
        self.assertIsNone(sitegen.public_data(self.words)["skills"]["next"])

    def test_fund_counts_what_is_set_aside(self):
        self.assertEqual(meters.balance(), 0)
        meters.fund_add(20, "greeting for Sam")
        meters.fund_add(-4.5, "paper for the sign")
        self.assertEqual(meters.balance(), 15.5)
        with self.assertRaises(ValueError):
            meters.fund_add(0, "nothing")

    def test_session_log(self):
        meters.log("added the word for thanks", "a viewer guessed it without the caption", True, test="guess without caption")
        self.assertEqual(len(meters.skills()["log"]), 1)
        self.assertIn("added the word for thanks", meters.skills_md("quackish-v1"))


class Conversation(BuckCase):
    def test_a_relayed_exchange(self):
        buck.main(["hear", "claude", "Ready", "for", "another", "attempt?"])
        buck.main(["say", "rest", "--played", "text_only"])
        buck.main(["card", "The nest is open."])
        ask, reply, card = transcript.read()
        self.assertEqual((ask["turn"], reply["turn"], card["turn"]), ("001", "001", "001"))
        self.assertEqual((reply["to"], reply["phrase_id"], reply["tokens"], reply["text"]),
                         ("claude", "rest", "wu4", "Rest, sleep."))
        self.assertEqual((reply["chosen_by"], reply["played"], reply["words"]), ("human", "text_only", "quackish-v2"))
        buck.main(["hear", "codex", "What", "did", "you", "learn?"])
        self.assertEqual(transcript.read()[-1]["turn"], "002")
        self.assertEqual(transcript.problems(self.words), [])

    def test_he_cannot_say_what_he_has_not_unlocked(self):
        with self.assertRaises(SystemExit):
            buck.main(["say", "got_it"])
        buck.main(["say", "got_it", "--rehearse"])
        meters.set_rung(2, "works")
        buck.main(["say", "thanks"])
        self.assertEqual(len(transcript.read()), 2)

    def test_one_phrase_can_be_taught_ahead_of_its_level(self):
        buck.main(["teach", "thanks"])
        buck.main(["say", "thanks"])
        self.assertEqual(transcript.read()[-1]["text"], "Thank you.")
        self.assertEqual(len(self.words.available(0, meters.taught())["phrases"]), 5)
        with self.assertRaises(SystemExit):
            buck.main(["say", "got_it"])            # the others stay locked
        with self.assertRaises(SystemExit):
            buck.main(["teach", "quack"])

    def test_he_cannot_claim_a_job_or_a_payment(self):
        meters.set_rung(2, "works")
        with self.assertRaises(SystemExit):
            buck.main(["say", "paid"])
        self.assertEqual(transcript.read(), [])

    def test_names_and_odd_characters_cannot_break_the_record(self):
        for who in ("Buck", "narrator"):
            with self.assertRaises(SystemExit):
                buck.main(["hear", who, "hi"])
        buck.main(["hear", "Sam\u2028Lee", "line one\u2028line two"])
        self.assertEqual(len(transcript.read()), 1)             # still one record, still readable
        self.assertEqual(transcript.problems(self.words), [])

    def test_every_line_the_brain_can_say_is_a_named_phrase(self):
        brain = store.read_json("brain.json")
        for intent in brain["intents"] + [brain["fallback"]] + brain["desk"]:
            for r in intent["replies"]:
                self.assertEqual(self.words.caption(r["say"]), r["text"], r["say"])

    def test_a_wrong_caption_is_caught(self):
        store.append_line(transcript.FILE, {"turn": "001", "from": "buck", "to": "viewer", "tokens": "ma2",
                                            "text": "Goodbye.", "chosen_by": "human", "played": "text_only"})
        self.assertEqual(len(transcript.problems(self.words)), 1)


class WebCase(BuckCase):
    """A home that also holds a copy of the public folder: a build stamps the page's head, and the
    publish check reads the folder."""

    def setUp(self):
        super().setUp()
        shutil.copytree(BUCK / "web", self.home / "web")
        self.web = self.home / "web"
        self.page = self.web / "index.html"

    def settings(self, **changes):
        store.write_json("site.json", {**store.read_json("site.json"), **changes})

    @contextlib.contextmanager
    def planted(self, name: str, content, add: bool = False):
        """One defect in the public folder, taken out again afterwards."""
        path = self.web / name
        before = path.read_bytes() if path.exists() else None
        data = content if isinstance(content, bytes) else content.encode("utf-8")
        path.write_bytes((before or b"") + data if add else data)
        try:
            yield
        finally:
            path.write_bytes(before) if before is not None else path.unlink()


class Site(WebCase):
    def test_everything_checks_and_builds(self):
        self.assertEqual(checks.problems(self.words), [])
        written = sitegen.build(self.words)
        self.assertIn("web/assets/data.js", written)
        public = (self.home / "web/assets/data.js").read_text(encoding="utf-8")
        self.assertTrue(public.startswith("//"))
        self.assertIn("window.BUCK = {", public)

    def test_private_things_stay_out_of_the_public_file(self):
        job = frontdesk.receive("a customer with a private name", "A short review clip of my secret prototype gadget")["job"]
        frontdesk.accept(job, "one clip", 250)
        frontdesk.check(job)
        frontdesk.paid(job, 250)
        sitegen.build(self.words)
        public = (self.home / "web/assets/data.js").read_text(encoding="utf-8")
        self.assertNotIn("secret prototype", public)
        self.assertNotIn("private name", public)
        meters.log("tried a new phrase", "a note that is only for the notebook", True)
        sitegen.build(self.words)
        self.assertNotIn("only for the notebook", (self.home / "web/assets/data.js").read_text(encoding="utf-8"))
        self.assertIn('"balance": 250.0', public)

    def test_the_brain_only_uses_words_he_has(self):
        brain = store.read_json("brain.json")
        brain["intents"][0]["replies"][0]["say"] = "ko1 wu4"   # savings, at level 0
        store.write_json("brain.json", brain)
        self.assertTrue(any("brain.json" in p for p in checks.problems(self.words)))

    def test_the_head_is_written_from_the_settings(self):
        # The title and the share card come from site.json, so a hand-typed quote must not be able
        # to close a tag: the name itself has an ampersand in it.
        site = {**store.read_json("site.json"), "name": 'Buck & "Co" <Studio>', "hook": "A hook.", "description": ""}
        tags = "\n".join(sitegen.head(site))
        self.assertIn("<title>Buck &amp; &quot;Co&quot; &lt;Studio&gt;</title>", tags)
        self.assertIn('<meta property="og:site_name" content="Buck &amp; &quot;Co&quot; &lt;Studio&gt;">', tags)
        self.assertIn('<meta property="og:title" content="Buck &amp; &quot;Co&quot; &lt;Studio&gt;">', tags)
        self.assertIn('<meta property="og:type" content="website">', tags)
        self.assertIn(f'<meta name="theme-color" content="{sitegen.THEME}">', tags)
        self.assertNotIn('"Co"', tags)
        self.assertIn('<meta name="description" content="A hook.">', tags)          # no description: the hook
        tags = "\n".join(sitegen.head({**site, "description": "What it is."}))
        self.assertIn('<meta name="description" content="What it is.">', tags)
        self.assertIn('<meta property="og:description" content="What it is.">', tags)
        self.assertIn(f"--mat: {sitegen.THEME};", (BUCK / "web/assets/buck.css").read_text(encoding="utf-8"))
        self.settings(name="Another Studio")
        self.assertIn("web/index.html", sitegen.build(self.words))
        self.assertIn("<title>Another Studio</title>", self.page.read_text(encoding="utf-8"))

    def test_the_share_card_needs_an_address(self):
        # A link preview ignores a relative image, so without an address no image tag is written.
        site = {**store.read_json("site.json"), "name": "Test & Studio", "hook": "A hook."}
        bare = "\n".join(sitegen.head({**site, "url": ""}))
        for tag in ("canonical", "og:url", "og:image", "twitter:card"):
            self.assertNotIn(tag, bare)
        for url in ("https://buck.example/studio", "https://buck.example/studio/"):
            tags = "\n".join(sitegen.head({**site, "url": url}))
            self.assertIn('<link rel="canonical" href="https://buck.example/studio/">', tags)
            self.assertIn('<meta property="og:url" content="https://buck.example/studio/">', tags)
            self.assertIn('<meta property="og:image" content="https://buck.example/studio/assets/share.png">', tags)
            self.assertIn('<meta property="og:image:alt" content="Test &amp; Studio. A hook.">', tags)
            self.assertIn('<meta name="twitter:card" content="summary_large_image">', tags)

    def test_stamping_the_head_keeps_the_rest_of_the_page(self):
        # The page is hand-written and has no other copy. On this checkout it has CRLF endings,
        # which a text-mode write would silently turn into LF throughout.
        lf = ('<!doctype html>\n<html><head>\n<meta charset="utf-8">\n<!-- head:start -->\n<title>old</title>\n'
              '<!-- head:end -->\n</head>\n<body>keep “this” &amp; that</body></html>\n').encode("utf-8")
        self.settings(name="Test & Studio")
        for page, ending, other in ((lf.replace(b"\n", b"\r\n"), b"\r\n", None), (lf, b"\n", b"\r")):
            self.assertIn(ending, page)
            self.page.write_bytes(page)
            self.assertTrue(sitegen.stamp_head())
            after = self.page.read_bytes()
            self.assertEqual(after[:after.index(sitegen.HEAD_START)], page[:page.index(sitegen.HEAD_START)])
            self.assertEqual(after[after.index(sitegen.HEAD_END):], page[page.index(sitegen.HEAD_END):])
            self.assertIn(b"<title>Test &amp; Studio</title>", after)
            if other is None:
                self.assertNotIn(b"\n", after.replace(b"\r\n", b""))      # no bare LF inside the new block
            else:
                self.assertNotIn(other, after)
            self.assertFalse(sitegen.stamp_head())                        # nothing to change: not written
            self.assertEqual(self.page.read_bytes(), after)

    def test_a_page_with_bad_markers_stops_the_build(self):
        good = self.page.read_bytes()
        start, end = sitegen.HEAD_START, sitegen.HEAD_END
        between = good[good.index(start):good.index(end) + len(end)]
        data = self.web / "assets/data.js"
        bad = {
            "missing": good.replace(start, b""),
            "repeated": good.replace(start, start + start),
            "reversed": good.replace(start, b"@@").replace(end, start).replace(b"@@", end),
            "after the head": good.replace(between, b"").replace(b"</head>", b"</head>" + between),
        }
        for what, page in bad.items():
            self.page.write_bytes(page)
            written = data.read_bytes()
            with self.assertRaises(ValueError, msg=what) as stop:
                sitegen.build(self.words)
            self.assertIn("buck/web/index.html", str(stop.exception))
            self.assertIn("head:", str(stop.exception))
            self.assertEqual(self.page.read_bytes(), page, what)          # the page is left as it was
            self.assertEqual(data.read_bytes(), written, what)            # and nothing else was half-written
        self.page.unlink()
        with self.assertRaises(ValueError) as stop:
            sitegen.build(self.words)
        self.assertIn("buck/web/index.html is missing", str(stop.exception))

    def test_the_settings_are_checked(self):
        site_problems = lambda: [p for p in checks.problems(self.words) if p.startswith("site.json")]
        self.assertEqual(site_problems(), [])
        bad = [{"name": " "}, {"hook": ""}, {"url": "studio/"}, {"url": "javascript:alert(1)"}, {"url": "buck.example"},
               {"url": "https://buck.example/?page=1"}, {"url": "https://buck.example/#top"},
               {"url": "https://buck.example/index.html"}, {"video_url": "youtube.com/@buck"},
               {"video_url": "javascript:alert(1)"}, {"video_url": "../studio/kb.html"}, {"url": "https://[::1"}]
        original = store.read_json("site.json")
        for change in bad:
            store.write_json("site.json", {**original, **change})
            self.assertEqual(len(site_problems()), 1, change)
        for change in ({"url": "https://buck.example"}, {"url": "https://buck.example/studio/"}, {"url": "https://x.example/buck.co/"},
                       {"video_url": "https://video.example/@buck/1?t=3"}):
            store.write_json("site.json", {**original, **change})
            self.assertEqual(site_problems(), [], change)


# Buck-facing copy: what a visitor, the manual, the knowledge base or the front desk says.
# Matcher patterns (ratecard keywords and forward-rule patterns) are not copy. Superseded
# proposal documents are not this voice. quackish.json is the vocabulary and is not scanned.
BANNED_BUSINESS = ("refund", "negotiat", "haggl", "executive", "lounge", "invoice", "pay me")
FACING_FILES = (
    "brain.json", "site.json", "guide.json", "character.md", "transcript.jsonl",
    "KNOWLEDGE.md", "kb/buck.json", "web/index.html", "web/assets/site.js", "web/assets/data.js",
)


def _shown_tokens(words, shown: str):
    marks = {s["mark"]: str(s["tone"]) for s in words.data["shapes"]}
    marks["·"] = "5"
    out = []
    for piece in shown.strip().split():
        if piece in {",", ".", "?", "!"}:
            out.append(piece)
            continue
        mark = piece[-1]
        if mark not in marks:
            raise ValueError(f"no tone mark on {piece}")
        out.append(piece[:-1] + marks[mark])
    return " ".join(out)


class FamilyQuack(BuckCase):
    """MP1 and MB1 for the family-quack cleanup. Both fail while the site still teaches a
    meaning the word file does not have, or still speaks in the old business voice."""

    def test_mp1_captions_and_phrases_stay_inside_v2(self):
        problems = []
        brain = json.loads((BUCK / "brain.json").read_text(encoding="utf-8"))
        for intent in brain["intents"] + [brain["fallback"]] + brain["desk"]:
            for reply in intent["replies"]:
                try:
                    caption = self.words.caption(reply["say"])
                except ValueError as error:
                    problems.append(f"brain {intent['id']} {reply['say']}: {error}")
                    continue
                if caption != reply["text"]:
                    problems.append(f"brain {intent['id']} {reply['say']}: {caption!r} != {reply['text']!r}")
        transcript = (BUCK / "transcript.jsonl").read_text(encoding="utf-8")
        for raw in transcript.split("\n"):
            if not raw.strip():
                continue
            line = json.loads(raw)
            if line.get("from") == "buck" and line.get("tokens"):
                try:
                    caption = self.words.caption(line["tokens"])
                except ValueError as error:
                    problems.append(f"transcript {line.get('turn')}: {error}")
                    continue
                if caption != line.get("text"):
                    problems.append(f"transcript {line.get('turn')}: {caption!r} != {line.get('text')!r}")
        manual = (BUCK.parent / "site/content/duck-builder.html").read_text(encoding="utf-8")
        pairings = re.findall(
            r'<span class="q">([^<]+)</span>[^<]{0,80}(?:is|means) “([^”]+)”', manual)
        pairings += [(shown, meaning) for meaning, shown in re.findall(
            r'“([^”]+)”\s*\(<span class="q">([^<]+)</span>\)', manual)]
        presets = json.loads(re.search(r"const PRESETS = (\[.*?\]);", manual, re.S).group(1))
        for shown, meaning in pairings:
            try:
                caption = self.words.caption(_shown_tokens(self.words, shown))
            except ValueError as error:
                problems.append(f"manual {shown}: {error}")
                continue
            if caption != meaning:
                problems.append(f"manual {shown}: {caption!r} != {meaning!r}")
        for line, meaning in presets:
            try:
                caption = self.words.caption(line)
            except ValueError as error:
                problems.append(f"preset {line}: {error}")
                continue
            if caption != meaning:
                problems.append(f"preset {line}: {caption!r} != {meaning!r}")
        concept = (BUCK.parent / "final_duck_concept.md").read_text(encoding="utf-8")
        rows = re.findall(r"^\| `([^`]+)` \| `([^`]+)` \| ([^|]+?) \|", concept, re.M)
        everyday = {p["id"]: p for p in self.words.phrases if p["level"] <= 2}
        if {row[0] for row in rows} != set(everyday):
            problems.append("concept phrase table is not the v2 phrases of level 0 and 2")
        for phrase_id, tokens, english in rows:
            phrase = self.words.phrase_by_id.get(phrase_id)
            if phrase is None:
                problems.append(f"concept {phrase_id}: not a phrase in quackish.json")
                continue
            if phrase["tokens"] != tokens or phrase["text"] != english.strip():
                problems.append(f"concept {phrase_id}: table {tokens!r} {english.strip()!r} "
                                f"!= {phrase['tokens']!r} {phrase['text']!r}")
        self.assertEqual(problems, [])

    def test_the_pitch_row_uses_a_root_that_has_every_tone(self):
        # ga has no rising tone. The old pitch row asked for it and the thrown error
        # stopped the job menu, the conversation log and the footer from being drawn.
        site = (BUCK / "web/assets/site.js").read_text(encoding="utf-8")
        self.assertNotIn("ga${s.tone}", site)
        tones = [s["tone"] for s in self.words.data["shapes"]]
        complete = [r["id"] for r in self.words.data["roots"]
                    if all(f"{r['id']}{tone}" in self.words.by_id for tone in tones)]
        self.assertTrue(complete)
        self.assertIn("shapes.every", site)

    def test_mb1_buck_facing_copy_blocks_business_terms(self):
        problems = []
        for name in FACING_FILES:
            text = (BUCK / name).read_text(encoding="utf-8")
            problems += _banned_hits(name, text)
        concept = BUCK.parent / "final_duck_concept.md"
        problems += _banned_hits(concept.name, concept.read_text(encoding="utf-8"))
        manual = BUCK.parent / "site/content/duck-builder.html"
        problems += _banned_hits(manual.name, manual.read_text(encoding="utf-8"))
        card = json.loads((BUCK / "ratecard.json").read_text(encoding="utf-8"))
        facing = [card.get("about", "")]
        facing += [o["name"] + "\n" + o["what"] for o in card["offers"]]
        facing += [r["public"] for r in card["forward_rules"] if r.get("public")]
        problems += _banned_hits("ratecard.json public copy", "\n".join(facing))
        self.assertEqual(problems, [])


def _banned_hits(name: str, text: str) -> list:
    low = text.lower()
    hits = []
    for term in BANNED_BUSINESS:
        start = 0
        while True:
            found = low.find(term, start)
            if found < 0:
                break
            hits.append(f"{name}:{text.count(chr(10), 0, found) + 1}: {term}")
            start = found + len(term)
    return hits


if __name__ == "__main__":
    unittest.main()
