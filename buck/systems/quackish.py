# -*- coding: utf-8 -*-
"""Quackish: read the word file, turn IDs into a line the robot can speak, and turn a line back
into plain English.

Translation is always a lookup on text, never on sound. `parse` is the robot's own reading of a
line (sounds/src/speak.rs): of each syllable only the tone, the vowel class and a hard or soft
start survive, so two words with the same `signature` would be the same quack.
"""
import re

import store

PAUSES = {",": "comma", "，": "comma", "、": "comma", ";": "comma", "；": "comma", ":": "comma", "：": "comma",
          "…": "comma", "~": "comma", "～": "comma", "—": "comma", ".": "stop", "。": "stop",
          "?": "question", "？": "question", "!": "exclaim", "！": "exclaim"}
INITIALS = ["zh", "ch", "sh", "b", "p", "m", "f", "d", "t", "n", "l", "g", "k", "h", "j", "q", "x", "r", "z", "c", "s", "y", "w"]
LAUGHS = ("ha", "he", "hei", "hi", "xi", "ga", "gua")
PUNCTUATION = (",", ".", "?", "!")
MOODS = ("neutral", "happy", "curious", "coy", "shy", "sleepy", "sad", "surprised")
LONGEST_WORD = 3  # syllables: the laugh
# Same pin as tools/duck-mcp/server.py and buck/web/assets/quack.js. The say tool refuses any other file.
WORDS_VERSION = "quackish-v2"
WORDS_SHA256 = "56f127e9cf9a445c18f7fb78ddf1c29c5c0880a366b38004bfca6e3f34757ca3"


def _vowel(body: str) -> str:
    initial = next((i for i in INITIALS if body.startswith(i)), "")
    fin = body[len(initial):]
    if not fin:
        return "m"
    if "ü" in fin or "v" in fin or (initial and initial in "jqxy" and fin.startswith("u")):
        return "i"
    if fin.startswith("ian") or fin == "yan":
        return "e"
    for vowel, mark in (("a", "a"), ("u", "ong"), ("o", "o"), ("e", "e"), ("i", "i"), ("u", "u")):
        if mark in fin:
            return vowel
    return "m"


def _plain_piece(piece: str) -> str:
    """Drop a pinned-note annotation (`a5@C5`). The annotation is how the synth is told the
    pitch; it is not part of the quack's spelling."""
    return piece.split("@", 1)[0]


def _plain(line: str) -> str:
    return " ".join(_plain_piece(p) for p in line.split())


def _syllable(text: str) -> dict:
    s = _plain_piece(text.lower())
    has_tone = s[-1:] in "012345" and s[-1:] != ""
    body = s[:-1] if has_tone else s
    if not body or not re.fullmatch(r"[a-zü]+", body):
        raise ValueError(f"not a syllable: {text}")
    return {"type": "syl", "tone": int(s[-1]) % 5 if has_tone else 0, "vowel": _vowel(body),
            "hard": body[0] in "bpdtgk", "bare": body}


def parse(line: str) -> list:
    out = []
    for word in line.split():
        syl = ""
        chars = list(word)
        i = 0
        while i < len(chars):
            c = chars[i]
            # `a5@523.25` keeps its decimal point. `a5@C5.` is a note and then a stop.
            if "@" in syl and (c.isdigit() or c.isalpha()):
                syl += c
                i += 1
                continue
            if "@" in syl and c == "." and i + 1 < len(chars) and chars[i + 1].isdigit():
                syl += c
                i += 1
                continue
            pause = PAUSES.get(c)
            if not pause:
                syl += c
                i += 1
                continue
            if syl:
                out.append(_syllable(syl))
                syl = ""
            if out and out[-1]["type"] == "pause":
                if pause != "comma":
                    out[-1]["kind"] = pause
            else:
                out.append({"type": "pause", "kind": pause})
            i += 1
        if syl:
            out.append(_syllable(syl))
    laughed, i = [], 0
    while i < len(out):
        j = i
        while (j < len(out) and out[j]["type"] == "syl" and out[j]["bare"] in LAUGHS
               and out[j]["bare"] == out[i]["bare"]):
            j += 1
        if j - i >= 3:
            laughed.append({"type": "laugh", "run": j - i})
            i = j
        else:
            laughed.append(out[i])
            i += 1
    return laughed


def signature(line: str) -> str:
    def one(t):
        if t["type"] == "syl":
            return f"{t['tone']}{t['vowel']}{'!' if t['hard'] else '.'}"
        return f"L{t['run']}" if t["type"] == "laugh" else t["kind"]
    return " ".join(one(t) for t in parse(line))


def _tidy(text: str) -> str:
    return re.sub(r" ([,.?!])", r"\1", text)


class Words:
    """The word file, indexed the ways the tools need it."""

    def __init__(self, data: dict = None):
        self.data = data or store.read_json("quackish.json")
        self.version = self.data["version"]
        self.words = self.data["words"]
        self.phrases = self.data["phrases"]
        self.by_tokens = {w["tokens"]: w for w in self.words}
        self.by_id = {w["id"]: w for w in self.words}
        self.phrase_by_id = {p["id"]: p for p in self.phrases}
        self.phrase_by_tokens = {p["tokens"]: p for p in self.phrases}

    # ---- IDs to a line ---------------------------------------------------------------------
    def compose(self, ids) -> str:
        """Phrase IDs, word IDs and punctuation, in order, as the line the robot is sent."""
        parts = []
        for item in ids:
            if item in PUNCTUATION:
                parts.append(item)
            elif item in self.phrase_by_id:
                parts.append(self.phrase_by_id[item]["tokens"])
            elif item in self.by_id:
                parts.append(self.by_id[item]["tokens"])
            else:
                raise ValueError(f"'{item}' is not in the word file. List the IDs with: python buck/buck.py words")
        if not any(p not in PUNCTUATION for p in parts):
            raise ValueError("a line needs at least one word")
        return self.annotate(" ".join(parts))

    def annotate(self, line: str) -> str:
        """The line the synth speaks. A number word carries `@C5` (its pinned note) so the
        voice hits that pitch instead of the duck's own centre."""
        out = []
        for p in line.split():
            base = _plain_piece(p)
            word = self.by_tokens.get(base)
            if word and word.get("note") and "@" not in p:
                out.append(f"{base}@{word['note']}")
            else:
                out.append(p)
        return " ".join(out)

    # ---- a line to plain English -----------------------------------------------------------
    def split(self, line: str) -> list:
        """The line word by word, longest word first: `ko1 wu4` is savings, not coin and rest.
        A word comes back as its entry, anything else (punctuation, an unknown quack) as text."""
        pieces, out, i = _plain(line).split(), [], 0
        while i < len(pieces):
            for n in range(min(LONGEST_WORD, len(pieces) - i), 0, -1):
                word = self.by_tokens.get(" ".join(pieces[i:i + n]))
                if word:
                    out.append(word)
                    i += n
                    break
            else:
                out.append(pieces[i])
                i += 1
        return out

    def unknown(self, line: str) -> list:
        """What in the line is not Quackish: quacks that are not words, and any run the robot would
        turn into a laugh that is not the laugh word itself (`ga4 ga4 ga4` would be laughed, not said)."""
        bad = [w for w in self.split(line) if isinstance(w, str) and w not in PUNCTUATION]
        laugh = next(w["tokens"] for w in self.words if w["kind"] == "laugh")
        pieces, i = _plain(line).split(), 0
        while i < len(pieces):
            j = i
            while j < len(pieces) and pieces[j][:-1] in LAUGHS and pieces[j][:-1] == pieces[i][:-1] and pieces[j][-1:].isdigit():
                j += 1
            if j - i >= 3 and " ".join(pieces[i:j]) != laugh:
                bad.append(" ".join(pieces[i:j]) + " (three of the same in a row is a laugh on the robot)")
            i = max(j, i + 1)
        return bad

    def gloss(self, line: str) -> str:
        """Word by word, for a line that is not a named phrase."""
        return _tidy(" ".join(w if isinstance(w, str) else w["gloss"] for w in self.split(line)))

    def caption(self, line: str) -> str:
        """What the line means. A named phrase has a fixed caption; any other line is read word by
        word. Raises on a quack that is not in the word file, so nothing is captioned by guessing."""
        line = _plain(line)
        phrase = self.phrase_by_tokens.get(line)
        if phrase:
            return phrase["text"]
        bad = self.unknown(line)
        if bad:
            raise ValueError(f"not Quackish: {', '.join(bad)}")
        return self.gloss(line)

    def show(self, line: str) -> str:
        """`ga2 ma1` as a person reads it: ga↗ ma¯."""
        marks = {str(s["tone"]): s["mark"] for s in self.data["shapes"]}
        marks["5"] = "·"
        return _tidy(" ".join(re.sub(r"^([a-z]+)([1-5])$", lambda m: m[1] + marks[m[2]], p) for p in _plain(line).split()))

    def hanzi(self, line: str) -> str:
        """The spelling a language model writes so the robot's pinyin step gives these quacks back."""
        marks = {",": "，", ".": "。", "?": "？", "!": "！"}
        out = []
        for w in self.split(line):
            if isinstance(w, str):
                out.append(marks.get(w, w))
            else:
                out.append(w["zh"])
        return re.sub(r"\s+", " ", "".join(out)).strip()

    def from_model(self, text: str) -> str:
        """The reverse of `hanzi`: the characters a language model wrote, back into the line of
        quacks the robot speaks. This is how a reply is captioned from what the robot is told to
        say. Raises on any character that is not a Quackish spelling."""
        spelling = {w["zh"].strip(): w["tokens"] for w in self.words if w["kind"] in ("root", "particle", "note")}
        marks = {"，": ",", "。": ".", "？": "?", "！": "!", "、": ",", "～": ","}
        out, i, text = [], 0, text.strip()
        while i < len(text):
            c = text[i]
            hum = re.match(r"hm[1-4]", text[i:])
            if c.isspace():
                i += 1
            elif hum:
                out.append(hum[0])
                i += 3
            elif c in spelling:
                out.append(spelling[c])
                i += 1
            elif c in marks or c in PUNCTUATION:
                out.append(marks.get(c, c))
                i += 1
            else:
                raise ValueError(f"'{c}' is not a Quackish spelling, so this reply has left the word list")
        return " ".join(out)

    # ---- what he may say now ---------------------------------------------------------------
    def allowed(self, line: str, level: int, extra=()):
        """None if Buck may say this at his vocabulary level, else the reason he may not. `extra`
        is the phrase IDs he has been taught one at a time, ahead of their level."""
        line = _plain(line)
        phrase = self.phrase_by_tokens.get(line)
        if phrase and (phrase["level"] <= level or phrase["id"] in extra):
            return None
        bad = self.unknown(line)
        if bad:
            return f"not Quackish: {', '.join(bad)}"
        late = [w["id"] for w in self.split(line) if not isinstance(w, str) and w["level"] > level]
        if phrase and late:
            return f"the phrase '{phrase['id']}' unlocks at level {phrase['level']}"
        if late:
            return f"not unlocked at level {level}: {', '.join(late)}"
        return None

    def available(self, level: int, extra=()) -> dict:
        return {"phrases": [p for p in self.phrases if p["level"] <= level or p["id"] in extra],
                "words": [w for w in self.words if w["level"] <= level]}

    # ---- the file itself -------------------------------------------------------------------
    def problems(self) -> list:
        out, seen, ids, tokens_seen = [], {}, set(), set()
        for w in self.words:
            if w["id"] in ids:
                out.append(f"word id used twice: {w['id']}")
            ids.add(w["id"])
            if w["tokens"] in tokens_seen:
                out.append(f"{w['id']}: tokens {w['tokens']!r} are already a word")
            tokens_seen.add(w["tokens"])
            # A number word's id is the solfège name the show uses. Its tokens are the reserved
            # neutral syllable the parser speaks, which would collide if it were spelled do/re/mi.
            if w.get("note"):
                if " " in w["tokens"]:
                    out.append(f"{w['id']}: a note word is one syllable")
                if not isinstance(w.get("hz"), (int, float)):
                    out.append(f"{w['id']}: a note word needs hz")
            elif w["id"] != w["tokens"].replace(" ", "_"):
                out.append(f"{w['id']}: the id should be its tokens joined with _")
            try:
                sig = signature(w["tokens"])
            except ValueError as e:
                out.append(f"{w['id']}: {e}")
                continue
            if sig in seen:
                out.append(f"{w['id']} sounds the same as {seen[sig]} ({sig})")
            seen[sig] = w["id"]
            for key in ("en", "gloss", "zh"):
                if not w.get(key):
                    out.append(f"{w['id']}: no {key}")
        for p in self.phrases:
            if p["id"] in ids:
                out.append(f"id used twice: {p['id']}")
            ids.add(p["id"])
            if self.unknown(p["tokens"]):
                out.append(f"phrase {p['id']}: not Quackish: {self.unknown(p['tokens'])}")
            if str(p["level"]) not in self.data["levels"]:
                out.append(f"phrase {p['id']}: no such level {p['level']}")
        return out
