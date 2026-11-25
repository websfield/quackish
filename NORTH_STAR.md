# North Star

> The single outcome this project exists to achieve. Every plan and every change is judged against it.
> `/create-plan` and `/go` read this file: a feature that hits a **Non-goal** or doesn't advance the
> **Goal** / **Current focus** gets flagged before any code is written.
>
> Drafted on 2026-11-22 from `final_duck_concept.md` and `buck/README.md`. Correct anything that is wrong.

## Goal
Buck & Co. Studio is a show people can follow: a small robot duck learning to run a business, in an
invented language anyone can learn to read. It succeeds when a stranger can meet Buck, understand a
quack without help, and want to come back to see what he tries next.

## Why it matters
The entertainment is the progress itself, so it only works if the audience can read it and trust it.
A visitor who understands one quack has a reason to ask a question; a visitor who can see what is
real and what is rehearsal has a reason to believe the next unlock. The studio fund and any paid
work follow from that audience, never the other way round.

## Success looks like
- A first-time visitor reads or guesses a quack correctly without anyone explaining it (the test for rung 0 of the skill ladder).
- The public site is online on the owner's own host, and its conversation log holds real exchanges, not only the labelled example.
- The skills meter moves one rung at a time, and every rung marked "works" can be repeated in its stated conditions.
- Everything a visitor sees is true: captions are lookups in the word file, rehearsals and assisted replies are labelled, and the fund counts real money set aside.
- Later: one bounded job is delivered and checked by Buck's human (rung 7).

## Constraints (must hold)
- The honesty rules in `final_duck_concept.md` section 9 apply to every page, clip and record.
- Cheap to start: no new paid service, account, database or always-on agent is required for the first three rungs.
- The tools are Python standard library only; the pages are static files that work from disk and from any static host.
- One duck, one language: Buck and Quackish. A published meaning never changes.
- Buck's human decides scope, price, payment, anything public, and anything the robot does with its body.
- `origin` is the upstream DuckBuddy repository. Buck's site and data are never pushed or published there.

## Non-goals (out of scope)
- A public request form, payments, or any automation that answers customers. The concept puts these after everything else.
- Recognising a recorded quack by ear, and long-term memory.
- Changing the upstream robot's firmware, daemons or training. This project adopts them.
- A second character or language (the earlier Pip and Quackspark workshop is a source of ideas only).
- Presenting a rehearsal, an example or a guess as the real robot, a real exchange or a real price.

## Current focus
The public site (`buck/web/`) ready for its first visitors: shareable, self-explanatory to someone
who has never heard of Buck, and upload-ready for the owner's own host. After that, the first real
conversation in the log.
