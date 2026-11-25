# Duck character workshop

> **Status: an earlier prototype.** The agreed direction is [the final concept](../../final_duck_concept.md):
> one public duck and one language, Buck and Quackish. Pip, Quackspark and Little Wing Web Studio
> belong to this prototype and are kept as a source of story ideas (the origin story, the brief
> generator). The current work is in [`buck/`](../../buck/README.md), and the character file for the
> robot comes from the Duck Manual, `site/content/duck-builder.html`. This page is no longer in the
> site's navigation; the Duck Manual links to it.

The English interactive manual lives at `site/content/duck-workshop.html` and builds to
`site/_site/duck-workshop.html`. It extends the existing static GitHub Pages site; it has no
backend, account, AI dependency, or new JavaScript packages.

Pip's proposed company, Little Wing Web Studio, helps people create websites for their hobbies
with Codex. The manual includes a customer brief generator and the implementation path for
public intake, a build queue, review, and delivery. It does **not** accept internet requests,
invoke Codex, charge customers, deploy websites, or operate a robot.

The low-setup launch path uses an existing inbox for requests, this brief generator, a manual
Codex build, and customer review. The default offer is a static hobby site with up to three pages
and one simple interaction. No always-on agent, API key, queue, database, paid form service or
physical robot is needed to use the workshop. A hosted intake service is a later extension.

## Run locally

From the repository root:

```sh
python -m pip install markdown==3.7 pymdown-extensions==10.16
python site/build.py
python -m http.server --bind 127.0.0.1 --directory site/_site 8000
```

Open `http://127.0.0.1:8000/duck-workshop.html`. The built HTML can also be opened directly;
assets are relative and no fetch calls or external fonts are needed.

## Using the workshop

1. Read the project map and choose the character-only or physical-robot path.
2. Pick Pip, Penny, or Moxie, then edit the name, dream, first step, personality, flaw, and energy.
3. Download a character guide, or create and download a schema-compatible `persona.json`.
4. Play Pip's five-chapter origin story. The savings and costs are fictional story units.
5. Describe a hobby site, generate a Markdown brief, and open it in Codex in a separate project.
6. Explore six meaningful quack patterns, build sentences, and search the 72-word dictionary.
7. Follow the physical-build checklist and persona installation instructions when ready.

Character settings, checklist progress, story choices and the customer brief save under
`duckbuddy-workshop-v2` in localStorage. The earlier `duckbuddy-build-progress-v1` checklist
is imported when no new checklist exists. Downloads are independent backups; browser data
does not sync across devices. Storage failures show a message without disabling the tools.
The story restart button resets only the story. Selecting a cast preset replaces character
fields; downloads always use the currently displayed form values.

## Files and data

- `logic.js`: pure persona, grammar and story functions shared by browser and Node tests.
- `workshop.js`: browser interactions, local persistence, downloads, and synthesized call sketches.
- `workshop.css`: workshop styles, scoped to the English page and its components.
- `pip.svg`: local duck illustration; no remote asset dependencies.
- The HTML dictionary is the vocabulary source. JSON downloads and persona prompts derive from
  those exact entries, so changing a meaning updates both exports.

The JSON persona uses only fields recognized by `tools/persona/persona.py`; unspecified TTS
settings inherit from `example.json`. `express_style` contains actual line breaks and all
72 word meanings. Full-sentence language is for character writing and chat: the current
`duckbrain` expression prompt expects very short duck utterances. Prompt exports do not
implement a deterministic speech parser, wake-word support, custom TTS voice, gesture binding,
or real job-state integration. Audio buttons play pitch/rhythm sketches, not spoken phonemes.

## Verification

```sh
node --test site/test_workshop.cjs
node --check site/guide/workshop.js
python site/build.py
python -m unittest discover -s tools/persona -p test_persona.py
```

Browser checks: character edits persist on reload; presets work; exported JSON loads with the
real persona loader; story choices affect savings and stop after chapter five; dictionary
search/category filters combine and show an empty state; tense/negation/question controls
produce the matching English; brief generation downloads a complete Markdown handoff; audio
previews run without errors; the layout remains usable on narrow screens and with keyboard focus.

The existing `.github/workflows/pages.yml` builds all assets in `site/` when published through
the repository's normal GitHub Pages workflow. No additional hosting service was registered.
