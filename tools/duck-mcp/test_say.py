# -*- coding: utf-8 -*-
"""python -m pytest tools/duck-mcp/test_say.py — the Quackish say tool, without a robot.

The `mcp` package is only installed on the robot, so a stand-in is used when it is missing, and
robotd is replaced by a function that records what it was asked to speak."""
import hashlib
import json
import os
import sys
import types
import unittest

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(os.path.dirname(HERE))
WORDS = os.path.join(REPO, "buck", "quackish.json")
CASES = os.path.join(REPO, "buck", "systems", "tests", "cases.json")

try:
    import mcp.server.fastmcp  # noqa: F401
except ImportError:
    class _FastMCP:
        def __init__(self, name):
            self.name = name

        def tool(self):
            return lambda fn: fn

    fake = types.ModuleType("mcp.server.fastmcp")
    fake.FastMCP = _FastMCP
    sys.modules.update({"mcp": types.ModuleType("mcp"), "mcp.server": types.ModuleType("mcp.server"),
                        "mcp.server.fastmcp": fake})

sys.path.insert(0, HERE)
import server  # noqa: E402


class SayTest(unittest.TestCase):
    def setUp(self):
        self.asked = []
        self.answer = {"result": {"accepted": True}}
        server.WORDS_FILE = WORDS
        server._request = lambda method, params=None, timeout=3.0: (self.asked.append((method, params)), self.answer)[1]
        with open(WORDS, encoding="utf-8") as f:
            self.words = json.load(f)

    def test_a_phrase_is_spoken_and_captioned(self):
        got = server.say(["rest"], mood="sleepy")
        self.assertEqual(got, {"sent": True, "line": "wu4", "caption": "Rest, sleep.", "mood": "sleepy"})
        self.assertEqual(self.asked, [("robot.speak", {"pinyin": "wu4", "mood": "sleepy"})])

    def test_ids_can_be_combined(self):
        got = server.say(["wu1_lo1", "!"])
        self.assertEqual((got["line"], got["caption"]), ("wu1 lo1 !", "water!"))

    def test_a_number_word_carries_its_note(self):
        got = server.say(["do", "re", "mi", "fa", "so", "la", "ti", "ti"])
        self.assertTrue(got["sent"])
        self.assertEqual(got["line"], "a5@C5 o5@D5 bo5@E5 i5@F5 bi5@G5 u5@A5 bu5@B5 bu5@B5")
        self.assertEqual(got["caption"], "one two three four five six lots lots")
        self.assertEqual(self.asked[-1], ("robot.speak", {"pinyin": got["line"], "mood": "neutral"}))
        one = server.say(["do"])
        self.assertEqual((one["line"], one["caption"]), ("a5@C5", "one"))

    def test_nothing_outside_the_word_file_is_spoken(self):
        for ids in (["quack"], ["hello", "ni3 hao3"], ["!"], []):
            got = server.say(ids)
            self.assertFalse(got["sent"], ids)
        self.assertFalse(server.say(["hello"], mood="furious")["sent"])
        self.assertEqual(self.asked, [])

    def test_done_and_paid_wait_for_the_human(self):
        for ids in (["done"], ["paid"], ["ke4"], ["hello", ",", "paid", "!"]):
            self.assertFalse(server.say(ids)["sent"], ids)
        self.assertEqual(self.asked, [])
        self.assertTrue(server.say(["done"], confirmed_by_human=True)["sent"])
        self.assertTrue(server.say(["paid"], confirmed_by_human=True)["sent"])
        self.assertEqual(server.say(["ko4"])["caption"], "big")     # big is not earned
        self.assertTrue(server.say(["ma4_lo1"])["sent"])            # duckling is another word

    def test_a_run_that_would_be_laughed_is_refused(self):
        for ids in (["ga4", "ga4", "ga4"], ["he1", "he2", "he3"], ["ga1", "ga1_ga1_ga1"]):
            got = server.say(ids)
            self.assertFalse(got["sent"], ids)
            self.assertIn("laugh", got["why"])
        self.assertEqual(server.say(["laugh"])["caption"], "Ha ha ha!")
        self.assertTrue(server.say(["ga4", ",", "ga4", ",", "ga4"])["sent"])

    def test_a_refusal_from_the_robot_is_passed_on(self):
        self.answer = {"result": {"accepted": False, "reason": "this robot has no voice to speak in"}}
        got = server.say(["hello"])
        self.assertEqual((got["sent"], got["why"], got["caption"]), (False, "this robot has no voice to speak in", "Hello, welcome."))
        self.answer = {"error": {"message": "unknown method"}}
        self.assertIn("unknown method", server.say(["hello"])["why"])

    def test_the_repo_word_file_wins_and_a_copy_beside_the_server_is_the_fallback(self):
        repo = os.path.join(REPO, "buck", "quackish.json")
        self.assertEqual(os.path.realpath(server._resolve_words_file()), os.path.realpath(repo))
        missing = os.path.join(HERE, "no-such-dir", "quackish.json")
        beside = os.path.join(HERE, "quackish.json")
        self.assertEqual(server._pick_words_file(missing, beside), beside)
        self.assertEqual(server._pick_words_file(repo, beside), repo)

    def test_a_missing_word_file_is_explained(self):
        server.WORDS_FILE = os.path.join(HERE, "no-such-file.json")
        self.assertIn("quackish.json", server.say(["hello"])["why"])
        self.assertIn("quackish.json", server.phrasebook()["error"])

    def test_compose_pins_notes_inside_phrases(self):
        with open(CASES, encoding="utf-8") as f:
            cases = json.load(f)
        for ids, line in cases["compose"]:
            spoken, _caption = server._line(ids, self.words)
            self.assertEqual(spoken, line, ids)
        self.assertEqual(server.LONGEST_WORD, 3)
        self.assertEqual(server.LONGEST_WORD, cases["longest_word"])
        for w in self.words["words"]:
            self.assertLessEqual(len(w["tokens"].split()), cases["longest_word"], w["id"])

    def test_the_pinned_word_file_matches_the_repo(self):
        repo = os.path.join(REPO, "buck", "quackish.json")
        with open(repo, "rb") as f:
            raw = f.read()
        self.assertEqual(server.WORDS_VERSION, json.loads(raw)["version"])
        self.assertEqual(server.WORDS_SHA256, hashlib.sha256(raw).hexdigest())

    def test_a_stale_beside_copy_is_refused_with_no_repo_file(self):
        repo = os.path.join(REPO, "buck", "quackish.json")
        with open(repo, encoding="utf-8") as f:
            stale = json.load(f)
        stale["version"] = "quackish-v1"
        beside = os.path.join(HERE, "quackish.json")
        with open(beside, "w", encoding="utf-8") as f:
            json.dump(stale, f)
        missing_repo = os.path.join(HERE, "no-repo", "quackish.json")
        try:
            chosen = server._pick_words_file(missing_repo, beside)
            self.assertEqual(os.path.realpath(chosen), os.path.realpath(beside))
            server.WORDS_FILE = chosen
            said = server.say(["hello"])
            self.assertFalse(said["sent"])
            self.assertIn("quackish-v1", said["why"])
            self.assertEqual(self.asked, [])
            book = server.phrasebook()
            self.assertIn("quackish-v1", book["error"])
        finally:
            os.remove(beside)

    def test_the_phrasebook_lists_every_id(self):
        book = server.phrasebook()
        self.assertEqual(book["phrases"]["yes"], "Yes! I'm on it.")
        self.assertNotIn("pay_me", book["phrases"])
        self.assertEqual(book["words"]["ko4"], "big")
        self.assertEqual(len(book["words"]), 80)

    def test_captions_agree_with_the_studio_tools(self):
        """The same lines, the same meanings, as buck/systems/quackish.py and the pages."""
        with open(CASES, encoding="utf-8") as f:
            cases = json.load(f)["caption"]
        ids_of = {w["tokens"]: w["id"] for w in self.words["words"]}

        def plain(line):
            return " ".join(p.split("@", 1)[0] for p in line.split())

        for line, text in cases:
            pieces, ids, i = plain(line).split(), [], 0
            while i < len(pieces):          # rebuild the ID list the way a caller would give it
                for n in (3, 2, 1):
                    chunk = " ".join(pieces[i:i + n])
                    if chunk in ids_of or (n == 1 and chunk in server.PUNCTUATION):
                        ids.append(ids_of.get(chunk, chunk))
                        i += n
                        break
                else:
                    self.fail(f"could not read {line!r} at {pieces[i]!r}")
            spoken, caption = server._line(ids, self.words)
            self.assertEqual(caption, text, line)
            self.assertEqual(plain(spoken), plain(line), line)


if __name__ == "__main__":
    unittest.main()
