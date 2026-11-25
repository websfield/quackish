# Shaping brief — visitor-ready-site

**Request (as stated):** "read doc in buck. let's get started with what we can show the potential visitors, get the public facing website ready"
**Real job:** A stranger who opens a shared link to Buck's site understands who Buck is, hears and reads a quack, knows what happens next, and the owner can put the folder online with confidence that nothing private or broken goes with it.
**Chosen scope:** Right-sized — "Visitor-ready", chosen by the owner on 2026-11-22: a share preview card and image, a clear "who is this / what happens next" path for a first-time visitor, phone tap-target and no-JavaScript fixes, fonts served from the site, and an upload-ready folder with a runnable publish check. Nothing goes online in this work.
**10-star sketch (aim, not commitment):**
- The log holds real conversations, and each one has its own shareable link and card.
- A visitor can leave a question that Buck answers in the next episode.
- The site is live on the owner's host with the first clip linked from it.
**North Star alignment:** advances the Current focus ("the public site ready for its first visitors: shareable, self-explanatory, upload-ready").
**Non-goals (now):** choosing a host or publishing; a request form, payments or analytics; recording the first real conversation (that is the owner's session, not a build); a 404 page, sitemap or dark mode; any change to the Quackish rules or to the upstream DuckBuddy site in `site/`.
**Size (rough):** ~17 files in two phases — the visitor path and fonts are usable without the share card and the publish check, and each half touches a different part of the build.
**How this fails (pre-mortem):**
- The new wording says more than is true (Buck "takes questions", "is updated weekly", "is a robot you can meet"): every sentence must be backed by `buck/character.md`, the data files, or the concept, and a rehearsal stays labelled a rehearsal.
- The publish check gives false comfort: it passes while a private file, a missing asset or a third-party request sits in `buck/web/`. Each of those must be a planted defect that makes it fail.
- The share card looks right locally and is broken once hosted, because a preview image needs an absolute address that does not exist until the owner picks a host. The card can only be finally proven after publishing; the plan must say who does that and when.
