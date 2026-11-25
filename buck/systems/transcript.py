# -*- coding: utf-8 -*-
"""The conversation record: every turn, one line each, in `transcript.jsonl`.

A line records who spoke and, for Buck, the quack, its meaning, who chose it and what actually
happened. The public conversation log is built from this file, so nothing private goes in it.
"""
import store

FILE = "transcript.jsonl"
PLAYED = ("text_only", "browser", "computer_voice", "robot_sent", "robot_heard")
CHOSEN_BY = ("human", "buck", "rehearsal_brain")


def read() -> list:
    return store.read_lines(FILE)


def _turn(lines: list, new: bool) -> str:
    last = max((int(line["turn"]) for line in lines if str(line.get("turn", "")).isdigit()), default=0)
    return f"{last + 1 if new or last == 0 else last:03d}"


def hear(who: str, text: str, session: str = "") -> dict:
    """Someone says something to Buck. This opens a new turn."""
    who, text = " ".join(who.split()).lower(), " ".join(text.split())
    if not who or not text:
        raise ValueError("a turn needs a speaker and some text")
    if who in ("buck", "narrator"):
        raise ValueError(f"'{who}' is not someone speaking to Buck; use say for his reply and card for a narration card")
    line = {"turn": _turn(read(), new=True), "at": store.now(), "from": who, "to": "buck", "text": text}
    if session:
        line["session"] = session
    return store.append_line(FILE, line)


def say(words, tokens: str, to: str = "", chosen_by: str = "human", played: str = "text_only", mood: str = "",
        suggested_by: str = "", phrase_id: str = "", session: str = "") -> dict:
    """Buck replies. `played` is what really happened: a line sent to the robot is `robot_sent`
    until someone has heard it."""
    if played not in PLAYED:
        raise ValueError(f"played must be one of: {', '.join(PLAYED)}")
    if chosen_by not in CHOSEN_BY:
        raise ValueError(f"chosen-by must be one of: {', '.join(CHOSEN_BY)}")
    lines = read()
    if not to:
        to = next((line["from"] for line in reversed(lines) if line.get("to") == "buck"), "everyone")
    line = {"turn": _turn(lines, new=False), "at": store.now(), "from": "buck", "to": to.lower()}
    if phrase_id:
        line["phrase_id"] = phrase_id
    line.update({"tokens": tokens, "text": words.caption(tokens), "chosen_by": chosen_by, "played": played,
                 "words": words.version})
    if mood:
        line["mood"] = mood
    if suggested_by:
        line["suggested_by"] = suggested_by.lower()
    if session:
        line["session"] = session
    return store.append_line(FILE, line)


def card(text: str, session: str = "") -> dict:
    """A narration card: the joke or the stage direction, kept apart from the caption."""
    lines = read()
    line = {"turn": _turn(lines, new=False), "at": store.now(), "from": "narrator", "text": " ".join(text.split())}
    if session:
        line["session"] = session
    return store.append_line(FILE, line)


def problems(words) -> list:
    out = []
    for n, line in enumerate(read(), 1):
        where = f"{FILE} line {n}"
        if not line.get("from") or not line.get("text"):
            out.append(f"{where}: needs 'from' and 'text'")
            continue
        if line["from"] != "buck":
            continue
        tokens = line.get("tokens")
        if not tokens:
            out.append(f"{where}: Buck's line has no tokens")
            continue
        try:
            if words.caption(tokens) != line["text"]:
                out.append(f"{where}: the caption is not the meaning of '{tokens}' ({words.caption(tokens)})")
        except ValueError as e:
            out.append(f"{where}: {e}")
        if line.get("played") not in PLAYED:
            out.append(f"{where}: played must be one of {PLAYED}")
        if line.get("chosen_by") not in CHOSEN_BY:
            out.append(f"{where}: chosen_by must be one of {CHOSEN_BY}")
    return out
