# -*- coding: utf-8 -*-
"""python -m pytest tools/duck-mcp/test_say.py — the Quackish say tool, without a robot.

The `mcp` package is only installed on the robot, so a stand-in is used when it is missing, and
robotd is replaced by a function that records what it was asked to speak."""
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
        self.assertEqual(got, {"sent": True, "line": "wu3", "caption": "I need a break.", "mood": "sleepy"})
        self.assertEqual(self.asked, [("robot.speak", {"pinyin": "wu3", "mood": "sleepy"})])

    def test_ids_can_be_combined(self):
        got = server.say(["ko1_wu4", "!"])
        self.assertEqual((got["line"], got["caption"]), ("ko1 wu4 !", "savings!"))

    def test_nothing_outside_the_word_file_is_spoken(self):
        for ids in (["quack"], ["hello", "ni3 hao3"], ["!"], []):
            got = server.say(ids)
            self.assertFalse(got["sent"], ids)
        self.assertFalse(server.say(["hello"], mood="furious")["sent"])
        self.assertEqual(self.asked, [])

    def test_done_and_paid_wait_for_the_human(self):
        for ids in (["done"], ["paid"], ["ke4"], ["hello", ",", "ko4", "!"]):
            self.assertFalse(server.say(ids)["sent"], ids)
        self.assertEqual(self.asked, [])
        self.assertTrue(server.say(["done"], confirmed_by_human=True)["sent"])
        self.assertTrue(server.say(["ke4_wu4"])["sent"])            # break time is another word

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
        self.assertEqual((got["sent"], got["why"], got["caption"]), (False, "this robot has no voice to speak in", "Hello?"))
        self.answer = {"error": {"message": "unknown method"}}
        self.assertIn("unknown method", server.say(["hello"])["why"])

    def test_a_missing_word_file_is_explained(self):
        server.WORDS_FILE = os.path.join(HERE, "no-such-file.json")
        self.assertIn("quackish.json", server.say(["hello"])["why"])
        self.assertIn("quackish.json", server.phrasebook()["error"])

    def test_the_phrasebook_lists_every_id(self):
        book = server.phrasebook()
        self.assertEqual(book["phrases"]["pay_me"], "Pay me, please?")
        self.assertEqual(len(book["words"]), 80)

    def test_captions_agree_with_the_studio_tools(self):
        """The same lines, the same meanings, as buck/systems/quackish.py and the pages."""
        with open(CASES, encoding="utf-8") as f:
            cases = json.load(f)["caption"]
        ids_of = {w["tokens"]: w["id"] for w in self.words["words"]}
        for line, text in cases:
            pieces, ids, i = line.split(), [], 0
            while i < len(pieces):          # rebuild the ID list the way a caller would give it
                for n in (3, 2, 1):
                    chunk = " ".join(pieces[i:i + n])
                    if chunk in ids_of or (n == 1 and chunk in server.PUNCTUATION):
                        ids.append(ids_of.get(chunk, chunk))
                        i += n
                        break
            self.assertEqual(server._line(ids, self.words), (line, text))


if __name__ == "__main__":
    unittest.main()
