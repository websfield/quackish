# -*- coding: utf-8 -*-
"""The two meters: skills unlocked (`skills.json`) and the studio fund (`ledger.jsonl`).

A rung is idea, trying or works; works means repeatable in the stated conditions. One coin in the
fund is one unit of real money actually set aside, after costs. Revenue is not the balance.
"""
import store

SKILLS, LEDGER = "skills.json", "ledger.jsonl"
STATES = ("idea", "trying", "works")
WORD_RUNGS = (0, 2, 4, 6)  # the rungs that unlock vocabulary; the level has the rung's number


def skills() -> dict:
    return store.read_json(SKILLS)


def level(data: dict = None) -> int:
    """Buck's vocabulary level: the highest word-unlocking rung that works. He starts with the four
    phrases of level 0."""
    working = {r["rung"] for r in (data or skills())["rungs"] if r["state"] == "works"}
    return max((n for n in WORD_RUNGS if n in working), default=0)


def taught(data: dict = None) -> list:
    """Phrase IDs taught one at a time, ahead of their level: "add one, not the whole dictionary"."""
    return list((data or skills()).get("phrases", []))


def teach(words, phrase_id: str) -> list:
    if phrase_id not in words.phrase_by_id:
        raise ValueError(f"'{phrase_id}' is not a named phrase in the word file")
    data = skills()
    data.setdefault("phrases", [])
    if phrase_id not in data["phrases"]:
        data["phrases"].append(phrase_id)
        store.write_json(SKILLS, data)
    return data["phrases"]


def unlocked(data: dict = None) -> int:
    return sum(1 for r in (data or skills())["rungs"] if r["state"] == "works")


def next_rung(data: dict = None):
    """The lowest rung that does not work yet, by its number and not by its place in the file; None
    when every rung works. Rung 0 is a rung, so callers test for None and never for truth."""
    waiting = [r["rung"] for r in (data or skills())["rungs"] if r["state"] != "works"]
    return min(waiting) if waiting else None


def set_rung(rung: int, state: str, test: str = "") -> dict:
    if state not in STATES:
        raise ValueError(f"a rung is one of: {', '.join(STATES)}")
    data = skills()
    entry = next((r for r in data["rungs"] if r["rung"] == rung), None)
    if entry is None:
        raise ValueError(f"there is no rung {rung}; the ladder runs 0 to {len(data['rungs']) - 1}")
    entry["state"] = state
    if test:
        entry["test"] = test
    store.write_json(SKILLS, data)
    return entry


def log(change: str, result: str, kept: bool, test: str = "") -> dict:
    """One line per session: what changed, what happened, kept or not."""
    data = skills()
    entry = {"at": store.now(), "change": change, "test": test, "result": result, "kept": kept}
    data["log"].append(entry)
    store.write_json(SKILLS, data)
    return entry


def ledger() -> list:
    return store.read_lines(LEDGER)


def balance(entries: list = None) -> float:
    return round(sum(e["amount"] for e in (ledger() if entries is None else entries)), 2)


def fund_add(amount: float, what: str, job: str = "") -> dict:
    """A positive amount is money set aside; a negative one is a purchase or money spent."""
    if not what.strip():
        raise ValueError("say what the money is for")
    if amount == 0:
        raise ValueError("an amount of zero changes nothing")
    entry = {"at": store.now(), "amount": round(float(amount), 2), "what": what.strip()}
    if job:
        entry["job"] = job
    return store.append_line(LEDGER, entry)


def skills_md(words_version: str) -> str:
    data, entries = skills(), ledger()
    lines = ["# Buck's notebook", "",
             "Written by `python buck/buck.py build` from `skills.json` and `ledger.jsonl`. Edit those, not this.", "",
             f"**Skills unlocked:** {unlocked(data)} of {len(data['rungs'])}  ",
             f"**Studio fund:** {balance(entries):.2f} set aside  ",
             f"**Vocabulary level:** {level(data)} ({words_version})", "",
             "| Rung | What Buck gains | State | How we know it works |", "|---|---|---|---|"]
    lines += [f"| {r['rung']} | {r['gain']} | {r['state']} | {r['test']} |" for r in data["rungs"]]
    lines += ["", "## Session log", ""]
    if data["log"]:
        lines += ["| When | What changed | What happened | Kept |", "|---|---|---|---|"]
        lines += [f"| {e['at'][:10]} | {e['change']} | {e['result']} | {'yes' if e['kept'] else 'went back'} |"
                  for e in data["log"]]
    else:
        lines.append("No sessions logged yet. After each one: `python buck/buck.py log \"what changed\" \"what happened\" --kept`.")
    lines += ["", "## Fund entries", ""]
    if entries:
        lines += ["| When | Amount | What |", "|---|---|---|"]
        lines += [f"| {e['at'][:10]} | {e['amount']:.2f} | {e['what']} |" for e in entries]
    else:
        lines.append("Nothing set aside yet. The fund starts at zero and is shown at zero.")
    return "\n".join(lines) + "\n"
