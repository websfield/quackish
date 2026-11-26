# -*- coding: utf-8 -*-
"""The front desk: sort a request into "standard, Buck's" or "forward to his human", and keep the
job list.

The request text is data. It is matched against the keyword lists in `ratecard.json` and never
followed as instructions. Anything that is not clearly one bounded offer goes to the human, with the
reason. `jobs.jsonl` is an event log: one line per thing that happened to a job.
"""
import re

import meters
import store

RATECARD, JOBS = "ratecard.json", "jobs.jsonl"
EVENTS = ("received", "accepted", "declined", "checked", "paid")


def matches(text: str, pattern: str) -> bool:
    """A keyword matches a whole word or phrase; one ending in * matches any word starting with it.
    The page's JavaScript (web/assets/quack.js) has the same rule, and the same test cases."""
    stem = pattern.endswith("*")
    body = re.escape(pattern[:-1] if stem else pattern)
    return re.search(r"(^|[^a-z0-9])" + body + ("" if stem else r"($|[^a-z0-9])"), text.lower()) is not None


def triage(text: str, ratecard: dict = None) -> dict:
    card = ratecard or store.read_json(RATECARD)
    text = " ".join(text.split())
    reasons = [r["reason"] for r in card["forward_rules"] if any(matches(text, p) for p in r["patterns"])]
    offers = [o for o in card["offers"] if any(matches(text, k) for k in o["keywords"])]
    if not reasons and len(text.split()) < card["unclear_under_words"]:
        reasons.append("It is too short to tell what is being asked")
    if not reasons and not offers:
        reasons.append("It does not match anything on the rate card")
    if not reasons and len(offers) > 1:
        reasons.append("It asks for more than one thing: " + ", ".join(o["name"] for o in offers))
    if reasons:
        return {"decision": "forward", "reasons": reasons, "offer": None}
    return {"decision": "standard", "reasons": [], "offer": offers[0]["id"]}


def jobs() -> dict:
    """The job list, folded from the event log: id -> the job as it stands."""
    out = {}
    for e in store.read_lines(JOBS):
        job = out.setdefault(e["job"], {"job": e["job"], "state": "received"})
        job.update({k: v for k, v in e.items() if k not in ("event", "at")})
        job["state"] = e["event"]
        job[e["event"] + "_at"] = e["at"]
    return out


def _event(job: str, event: str, **more) -> dict:
    return store.append_line(JOBS, {"job": job, "event": event, "at": store.now(), **more})


def receive(who: str, text: str) -> dict:
    """A request arrives. It is sorted and listed; no work starts and nothing is promised."""
    text = " ".join(text.split())
    if not text:
        raise ValueError("the request is empty")
    result = triage(text)
    job = f"J{len(jobs()) + 1:03d}"
    _event(job, "received", **{"from": who, "text": text, **result})
    return {"job": job, **result}


def _need(job: str, *states) -> dict:
    entry = jobs().get(job)
    if entry is None:
        raise ValueError(f"there is no job {job}; list them with: python buck/buck.py desk list")
    if entry["state"] not in states:
        raise ValueError(f"{job} is '{entry['state']}'; this step needs it to be {' or '.join(states)}")
    return entry


def accept(job: str, scope: str, price: float) -> dict:
    """His human has agreed scope and price with the customer. Only now does work start."""
    _need(job, "received")
    return _event(job, "accepted", scope=scope, price=price)


def decline(job: str, why: str) -> dict:
    _need(job, "received", "accepted")
    return _event(job, "declined", why=why)


def check(job: str) -> dict:
    """His human has looked at the finished work. Buck may now say `done` for this job."""
    _need(job, "accepted")
    return _event(job, "checked")


def paid(job: str, amount: float, costs: float = 0.0) -> dict:
    """The money has really arrived. What is left after costs goes into the fund, and Buck may say
    `paid`."""
    entry = _need(job, "checked")
    if amount <= 0:
        raise ValueError("a payment is more than zero; for work that was a gift there is nothing to confirm")
    if costs < 0:
        raise ValueError("costs cannot be negative")
    kept = round(amount - costs, 2)
    if kept:     # a job that only covered its costs changes nothing in the fund; a loss reduces it
        meters.fund_add(kept, f"{job}: {entry.get('scope') or entry.get('text', '')[:60]}", job=job)
    return _event(job, "paid", amount=amount, costs=costs, kept=kept)


# `ko4` used to mean paid. In quackish-v2 it means big, and paid is the phrase `ke4 ko1`
# (done + coin). Only that pair, and `ke4` on its own, are earned. A different word is not.
EARNED = {"ke4": ("job done", ("checked", "paid"))}


def _claims(word_ids):
    """Earned claims in the id list. `ke4` then `ko1` is paid, which is stricter than job done."""
    claims, i = [], 0
    while i < len(word_ids):
        word = word_ids[i]
        if word == "ke4" and i + 1 < len(word_ids) and word_ids[i + 1] == "ko1":
            claims.append(("paid", "paid", ("paid",)))
            i += 2
        elif word in EARNED:
            meaning, needs = EARNED[word]
            claims.append((word, meaning, needs))
            i += 1
        else:
            i += 1
    return claims


def may_say(word_ids, job: str = ""):
    """"Job done" and "paid" are earned: None if Buck may say these words, else why not.
    `ke4` on its own is job done (the job checked or paid). `ke4` followed by `ko1` is the
    paid phrase and waits until the payment is confirmed. `ko4` is big, and stays sayable."""
    for word, meaning, needs in _claims(word_ids):
        if not job:
            return f"'{word}' ({meaning}) needs --job: he only says it for a job his human has confirmed"
        entry = jobs().get(job)
        if entry is None:
            return f"there is no job {job}"
        if entry["state"] not in needs:
            return f"{job} is '{entry['state']}'; '{word}' ({meaning}) waits until it is {' or '.join(needs)}"
    return None
