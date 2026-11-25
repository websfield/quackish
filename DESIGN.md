# Design System — Buck & Co. Studio

> The look and feel of Buck's pages. Pairs with `NORTH_STAR.md` (what it is for).
> The tokens live in `buck/web/assets/buck.css` (`:root`), which the public site and the studio pages
> both load. This file records that system as it was built; it does not introduce a new one. Add a
> token there and here before using it in a component.

## Thesis
A small robot duck has borrowed a corner of a workbench and made a very large sign. The pages are that
workbench: a green cutting mat, paper cards, sticky notes and a yellow printed duck. A visitor should
feel they are looking over the shoulder of someone earnest who takes a small thing seriously.

## Dials
- Density: 4 · Motion: 2 · Variance: 6
- Accent colours: one (the beak orange), with the duck yellow as the action colour · both kept flat, no gradients

## Colour
| Token | Hex | Use |
|---|---|---|
| `--mat` | #1f5d50 | the cutting mat: hero and alternate bands; also the browser theme colour |
| `--mat-deep` | #163f36 | the sign's hard shadow |
| `--card` | #fffdf5 | paper: page background and cards |
| `--card-edge` | #d9d3bd | card borders, quiet numerals |
| `--ink` | #14211d | text, borders of buttons and fields |
| `--ink-soft` | #4a5a54 | secondary text on paper (7:1 on `--card`) |
| `--duck` | #ffcf33 | Buck, primary buttons, a rung that works |
| `--duck-shade` | #e2ac12 | seams on the duck, the border of a "trying" tag |
| `--beak` | #f47a20 | the single accent: pitch lines, the ampersand, bullets, focus rings. Never body text on paper (under 3:1) |
| `--note` | #fff1a8 | sticky notes: narration cards and notices |
| `--good` / `--warn` | #1d6b4f / #9a3a12 | a right answer; an "example" or wrong-answer label |

Text on the mat is #f4f8f4, and secondary text there is #c4d8d0 (5:1). The tinted band is #f3efdd.

## Typography
- One family, Archivo, served from `buck/web/assets/fonts/` as two variable files (upright and italic). Its width axis does the work a second typeface would: wide and heavy for the sign and headings (`font-stretch` 105% to 125%, weight 800 to 900), normal for reading, condensed (80%) for a line of Quackish.
- Scale: `--step--1` 0.84rem · `--step-0` 1rem · `--step-1` 1.25rem · `--step-2` 1.6rem · `--step-3` 2.2rem · `--step-4` 3.4rem. Body line-height 1.55; headings 1.08.
- Italic is for sticky notes only.

## Spacing & layout
- Bands: `.band` with `clamp(2.6rem, 6vw, 4.6rem)` of vertical padding, alternating mat, paper and tint so two neighbours never share a ground. Content sits in `.wrap` (max 70rem) and reading text in `.measure` (66ch).
- Grids are `repeat(auto-fit, minmax(17rem, 1fr))`, so they fold to one column on a phone without a breakpoint. The one breakpoint is 760px.
- Radius: 5px for cards and buttons, 2px for notes. Depth is a single soft `--lift` shadow under paper; the sign alone has a hard offset shadow.
- Checked at 390, 768 and 1280 wide.

## Motion
- Only the duck moves: his jaw follows the sound and his head nods, shakes, tilts or looks. `prefers-reduced-motion` turns the head off and makes the jaw instant. Nothing else animates, and new parts add no motion.

## Components
- **The sign**: paper, 5px ink border, rotated 1.4 degrees, hard shadow. One per page.
- **Card** (`.card`): paper with a hairline edge and the lift. Everything Buck says sits on one. Cards do not nest.
- **Note** (`.note`): a yellow sticky note in italic, for narration and for jokes. Never for a caption.
- **Quack** (`.q-line`): each syllable under its pitch line, drawn by `Quack.glyph()`; a word's quacks share a yellow underline.
- **Buttons** (`.btn`): ink border, paper fill; `.btn.main` is duck yellow and there is one per view. `.play` is the round yellow button that speaks a line.
- **Tag** (`.tag`): a small outlined pill for a state: not yet, trying, works, example.
- **Numbered lists** (the ladder, the three things to try): a heavy wide numeral from a CSS counter, then the line.
- Icons are inline SVG strokes in `currentColor`; there is no icon family.

## Signature element
A quack you can read: the syllable in heavy condensed type with its pitch drawn above it in beak orange, sitting on a paper card on a green cutting mat.

## Voice (microcopy)
- Plain, present tense, a little dry. Buck is "he". The jokes are in the notes, never in the captions.
- Say what is true today: a rehearsal is called a rehearsal, an example an example, zero is shown as zero. Never invent a count, a customer, a schedule or a way to reach him.
- Buttons are verbs ("Ask him", "Ring the bell", "Play a quack"). An empty state says what will appear there.

## Anti-patterns for THIS project
- No second typeface, no gradient, no glass, no dark mode, no emoji as icons, no centred hero.
- No mascot illustration other than the drawn duck from `Quack.stage()`; no stock photo; no generated image of a robot that does not exist.
- No metric, testimonial or logo that is not in the data files.
- Deliberate exception to "cards in a three-column row": the phrasebook and the read-a-quack chips are small paper chips in a wrapping row, because a visitor presses each one to hear it.
