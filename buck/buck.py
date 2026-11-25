#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Buck's toolbox: one command for his words, his conversations, his two meters and his front desk.

    python buck/buck.py words --level 0        what he may say right now
    python buck/buck.py caption "ko1 wu4 !"    Quackish to plain English
    python buck/buck.py hear claude "Ready?"   someone speaks to him
    python buck/buck.py say rest               he replies; the turn is recorded
    python buck/buck.py build                  check everything, then refresh the pages
    python buck/buck.py preflight              is buck/web/ ready to upload? (it uploads nothing)

Run `python buck/buck.py <command> --help` for the options of each. Needs Python 3.10 or newer and
nothing else. Nothing here touches the robot: speaking on the robot goes through tools/duck-mcp.
"""
import argparse
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent / "systems"))

import checks  # noqa: E402
import frontdesk  # noqa: E402
import meters  # noqa: E402
import publish  # noqa: E402
import quackish  # noqa: E402
import sitegen  # noqa: E402
import transcript  # noqa: E402


def cmd_words(a, words):
    level = meters.level() if a.level is None else a.level
    have = words.available(level, meters.taught() if a.level is None else ())
    print(f"Vocabulary level {level}: {words.data['levels'].get(str(level), '')} ({words.version})\n")
    print("Phrases (say these by ID):")
    for p in have["phrases"]:
        note = f"   only after {p['only_after']}" if p.get("only_after") else ""
        print(f"  {p['id']:<12} {words.show(p['tokens']):<22} {p['text']}{note}")
    if have["words"]:
        print("\nWords (combine these by ID, with , . ? ! between them):")
        for w in have["words"]:
            print(f"  {w['id']:<12} {words.show(w['tokens']):<12} {w['en']}")


def cmd_caption(a, words):
    line = " ".join(a.line)
    if a.from_model:
        line = words.from_model(line)
    print(f"{words.show(line)}   {words.caption(line)}")
    if a.detail:
        for w in words.split(line):
            if not isinstance(w, str):
                print(f"  {words.show(w['tokens']):<10} {w['en']}")
        print(f"  sound signature: {quackish.signature(line)}")
        print(f"  spelling for a language model: {words.hanzi(line)}")


def cmd_hear(a, words):
    line = transcript.hear(a.who, " ".join(a.text), session=a.session)
    print(f"turn {line['turn']}  {line['from']}: {line['text']}")


def cmd_say(a, words):
    tokens = words.compose(a.ids)
    level = meters.level()
    why = words.allowed(tokens, level, meters.taught())
    if why and not a.rehearse:
        raise ValueError(f"{why}. He is at level {level}; add --rehearse to try a line he has not unlocked.")
    said = [w["id"] for w in words.split(tokens) if not isinstance(w, str)]
    why = frontdesk.may_say(said, a.job)
    if why:
        raise ValueError(why)
    phrase_id = a.ids[0] if len(a.ids) == 1 and a.ids[0] in words.phrase_by_id else ""
    line = transcript.say(words, tokens, to=a.to, chosen_by=a.chosen_by, played=a.played, mood=a.mood,
                          suggested_by=a.suggested_by, phrase_id=phrase_id, session=a.session)
    print(f"turn {line['turn']}  buck: {words.show(tokens)}   {line['text']}")
    print(f"  recorded as chosen by {line['chosen_by']}, played: {line['played']}")
    mood = a.mood or "neutral"
    print(f"  to hear it in his real voice:  cargo run -p sounds -- speak \"{tokens}\" --mood {mood} --seed 1 --out line.wav")


def cmd_card(a, words):
    line = transcript.card(" ".join(a.text), session=a.session)
    print(f"turn {line['turn']}  card: {line['text']}")


def cmd_skill(a, words):
    if a.rung is None:
        data = meters.skills()
        print(f"Skills unlocked: {meters.unlocked(data)} of {len(data['rungs'])}   vocabulary level {meters.level(data)}\n")
        for r in data["rungs"]:
            robot = "robot" if r["needs_robot"] else "no robot"
            print(f"  {r['rung']}  {r['state']:<7} {r['gain']}  ({robot})\n       test: {r['test']}")
        return
    if not a.state:
        raise ValueError("give the new state: idea, trying or works")
    entry = meters.set_rung(a.rung, a.state, a.test)
    print(f"rung {entry['rung']} is now '{entry['state']}': {entry['gain']}\n  test: {entry['test']}")


def cmd_teach(a, words):
    taught = meters.teach(words, a.phrase)
    p = words.phrase_by_id[a.phrase]
    print(f"Buck now has '{p['id']}': {words.show(p['tokens'])}   {p['text']}")
    print(f"Taught one at a time so far: {', '.join(taught)}")


def cmd_log(a, words):
    entry = meters.log(a.change, a.result, a.kept, a.test)
    print(f"logged: {entry['change']} -> {entry['result']} ({'kept' if entry['kept'] else 'went back'})")


def cmd_fund(a, words):
    if a.amount is not None:
        entry = meters.fund_add(a.amount, " ".join(a.what))
        print(f"{entry['amount']:+.2f}  {entry['what']}")
    print(f"Studio fund: {meters.balance():.2f}")


def cmd_desk(a, words):
    if a.action == "add":
        r = frontdesk.receive(a.who, " ".join(a.text))
        if r["decision"] == "standard":
            print(f"{r['job']}: standard, on the rate card as '{r['offer']}'.")
            print("  Nothing is promised yet. Agree scope and price, then: python buck/buck.py desk accept "
                  f"{r['job']} --scope \"...\" --price N")
        else:
            print(f"{r['job']}: forward to his human before any work starts.")
            for reason in r["reasons"]:
                print(f"  - {reason}")
    elif a.action == "list":
        for job in frontdesk.jobs().values():
            what = job.get("scope") or job.get("text", "")
            print(f"{job['job']}  {job['state']:<9} {job.get('decision', ''):<9} {job.get('from', ''):<12} {what[:70]}")
    elif a.action == "accept":
        frontdesk.accept(a.job, a.scope, a.price)
        print(f"{a.job}: accepted. Scope: {a.scope}. Price: {a.price:.2f}")
    elif a.action == "decline":
        frontdesk.decline(a.job, a.why)
        print(f"{a.job}: declined")
    elif a.action == "check":
        frontdesk.check(a.job)
        print(f"{a.job}: checked. Buck may now say it:  python buck/buck.py say done --job {a.job}")
    elif a.action == "paid":
        e = frontdesk.paid(a.job, a.amount, a.costs)
        print(f"{a.job}: paid {e['amount']:.2f}, costs {e['costs']:.2f}, {e['kept']:.2f} into the fund "
              f"(now {meters.balance():.2f}).\n  Buck may now say it:  python buck/buck.py say paid --job {a.job}")


def cmd_triage(a, words):
    r = frontdesk.triage(" ".join(a.text))
    print(r["decision"] + (f": {r['offer']}" if r["offer"] else ""))
    for reason in r["reasons"]:
        print(f"  - {reason}")


def cmd_check(a, words):
    found = checks.problems(words)
    for p in found:
        print("PROBLEM", p)
    if found:
        raise SystemExit(1)
    kb = sitegen.knowledge()
    print(f"OK: {len(words.words)} words, {len(words.phrases)} phrases, {len(transcript.read())} transcript lines, "
          f"{len(kb)} knowledge-base entries. Every word is a different sound.")


def cmd_build(a, words):
    cmd_check(a, words)
    for name in sitegen.build(words):
        print("wrote", f"buck/{name}")
    print("Open buck/index.html: every part is one click from there.")


def cmd_preflight(a, words):
    """Says whether web/ is ready to upload. It builds first, so it never judges a stale page, and
    it uploads nothing: putting the site online stays his human's step."""
    cmd_build(a, words)
    listing = publish.files()
    print(f"\nWhat would go online: the contents of buck/web/ ({len(listing)} files, {sum(size for _, size in listing):,} bytes)")
    for name, size in listing:
        print(f"  {size:>9,}  {name}")
    found = publish.problems()
    for p in found:
        print("PROBLEM", p)
    for w in publish.warnings():
        print("WARNING", w)
    print(publish.SCOPE)   # every time: a clean report covers what it lists and nothing more
    if found:
        print(f"Not ready: {len(found)} problem(s).")
        raise SystemExit(1)
    print("Ready to upload the contents of buck/web/.")


def parser():
    p = argparse.ArgumentParser(prog="buck.py", description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = p.add_subparsers(dest="command", required=True)

    s = sub.add_parser("words", help="list the phrase and word IDs he may use")
    s.add_argument("--level", type=int, choices=(0, 2, 4, 6), help="a vocabulary level; default is his current one")
    s.set_defaults(run=cmd_words)

    s = sub.add_parser("caption", help="translate a Quackish line into plain English")
    s.add_argument("line", nargs="+", help='the quack tokens, e.g. "ke4 , ko4 !"')
    s.add_argument("--from-model", action="store_true",
                   help="the line is the characters a language model wrote, as shown on the robot's phone page")
    s.add_argument("--detail", action="store_true", help="also word by word, the sound signature and the model spelling")
    s.set_defaults(run=cmd_caption)

    s = sub.add_parser("hear", help="record what someone says to Buck (opens a new turn)")
    s.add_argument("who", help="the speaker: human, claude, codex, or a viewer's public name")
    s.add_argument("text", nargs="+")
    s.add_argument("--session", default="", help="a short label for this sitting")
    s.set_defaults(run=cmd_hear)

    s = sub.add_parser("say", help="Buck replies, by phrase or word ID; the turn is recorded")
    s.add_argument("ids", nargs="+", help="phrase IDs, word IDs and , . ? !")
    s.add_argument("--to", default="", help="who he is answering; default is whoever spoke last")
    s.add_argument("--chosen-by", default="human", choices=transcript.CHOSEN_BY, help="who decided the reply")
    s.add_argument("--suggested-by", default="", help="an assistant that proposed the line, if one did")
    s.add_argument("--played", default="text_only", choices=transcript.PLAYED, help="what actually happened")
    s.add_argument("--mood", default="", choices=("",) + quackish.MOODS)
    s.add_argument("--job", default="", help="the job this line is about; needed for done and paid")
    s.add_argument("--rehearse", action="store_true", help="allow a line above his current level")
    s.add_argument("--session", default="")
    s.set_defaults(run=cmd_say)

    s = sub.add_parser("card", help="add a narration card to the current turn")
    s.add_argument("text", nargs="+")
    s.add_argument("--session", default="")
    s.set_defaults(run=cmd_card)

    s = sub.add_parser("skill", help="show the skill ladder, or move a rung")
    s.add_argument("rung", nargs="?", type=int)
    s.add_argument("state", nargs="?", choices=meters.STATES)
    s.add_argument("--test", default="", help="how you will know it works, written before trying")
    s.set_defaults(run=cmd_skill)

    s = sub.add_parser("teach", help="teach Buck one named phrase ahead of its level")
    s.add_argument("phrase", help="a phrase ID, e.g. thanks")
    s.set_defaults(run=cmd_teach)

    s = sub.add_parser("log", help="one line per session: what changed, what happened, kept or not")
    s.add_argument("change")
    s.add_argument("result")
    s.add_argument("--test", default="")
    kept = s.add_mutually_exclusive_group(required=True)
    kept.add_argument("--kept", dest="kept", action="store_true")
    kept.add_argument("--went-back", dest="kept", action="store_false")
    s.set_defaults(run=cmd_log)

    s = sub.add_parser("fund", help="show the studio fund, or add an entry (negative for a purchase)")
    s.add_argument("amount", nargs="?", type=float)
    s.add_argument("what", nargs="*")
    s.set_defaults(run=cmd_fund)

    s = sub.add_parser("triage", help="sort a request without listing it: standard or forward")
    s.add_argument("text", nargs="+")
    s.set_defaults(run=cmd_triage)

    s = sub.add_parser("desk", help="the job list")
    desk = s.add_subparsers(dest="action", required=True)
    d = desk.add_parser("add", help="list a request that arrived; it is sorted, nothing is promised")
    d.add_argument("who")
    d.add_argument("text", nargs="+")
    desk.add_parser("list", help="every job and where it stands")
    d = desk.add_parser("accept", help="scope and price are agreed with the customer")
    d.add_argument("job")
    d.add_argument("--scope", required=True)
    d.add_argument("--price", required=True, type=float)
    d = desk.add_parser("decline")
    d.add_argument("job")
    d.add_argument("--why", required=True)
    d = desk.add_parser("check", help="you have looked at the finished work")
    d.add_argument("job")
    d = desk.add_parser("paid", help="the money has arrived; the rest after costs goes to the fund")
    d.add_argument("job")
    d.add_argument("--amount", required=True, type=float)
    d.add_argument("--costs", type=float, default=0.0)
    s.set_defaults(run=cmd_desk)

    sub.add_parser("check", help="check every data file").set_defaults(run=cmd_check)
    sub.add_parser("build", help="check, then write the pages' data, skills.md and KNOWLEDGE.md").set_defaults(run=cmd_build)
    sub.add_parser("preflight", help="build, then say whether buck/web/ is ready to upload; it uploads nothing").set_defaults(run=cmd_preflight)
    return p


def main(argv=None):
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")  # the pitch marks, on a Windows console
    args = parser().parse_args(argv)
    try:
        args.run(args, quackish.Words())
    except ValueError as e:
        raise SystemExit(f"buck: {e}")


if __name__ == "__main__":
    main()
