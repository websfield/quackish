# OpenAI gpt-image — generated icons, illustrations, hero images

Use for **raster assets generated from a prompt**: icons, illustrations, hero/marketing images,
textures, mockups. Not for app UI layout (that's code / Stitch / Claude Design) and not for vector/SVG
(raster only — trace downstream if you need scalable). Docs: https://developers.openai.com/api/docs/guides/image-generation

> ⏱ **Time-sensitive (checked 2026-11-14).** OpenAI retires image models on a schedule: `gpt-image-1` shut
> down on 2026-10-23; `gpt-image-1.5`, `gpt-image-1-mini` and `chatgpt-image-latest` shut down on 2026-12-01;
> `gpt-image-2` on 2027-02-10. Check https://developers.openai.com/api/docs/deprecations before you build, and
> keep the model id in config (see below) so a change is one line.

## Models (checked 2026-11-14) — don't hardcode the id
- **`gpt-image-2.6-sunburst`** — for detailed visual work and precise edits: final hero images, icons that must be exact.
- **`gpt-image-2.6-flare`** — for fast iteration: drafts and variant sweeps.
- Both take a **transparent background** (`background: "transparent"` with `png` or `webp` output) and the
  same sizes and quality settings.
- **Pin the model id in config/env**, not inline, so a retirement is a one-line change.

## Endpoints & key params
- `POST /v1/images/generations` (`images.generate`) and `POST /v1/images/edits` (`images.edit`); also a
  built-in tool in the Responses API for multi-turn editing.
- `size`: `1024x1024`, `1536x1024`, `1024x1536`, or a custom `WIDTHxHEIGHT` (edges multiples of 16, total
  pixels 655,360–8,294,400; above `2560x1440` is experimental).
- `quality`: `low` | `medium` | `high` | `xhigh` | `max` | `auto` (default). `background`: `opaque` | `transparent` | `auto`.
- `output_format`: `png` | `jpeg` | `webp`. `moderation`: `auto` | `low`. `n`. `partial_images` (0–3 stream previews).

## Minimal shape (Python)
```python
import base64, pathlib
resp = client.images.generate(
    model=IMAGE_MODEL,              # from config, e.g. "gpt-image-2.6-sunburst"
    prompt="App icon: minimal blue rocket, flat, transparent background, no text",
    size="1024x1024", quality="high",
    background="transparent",       # needs png or webp output
    output_format="png", n=1,
)
# Response is base64, NOT a URL — decode and write bytes yourself.
pathlib.Path("src/assets/icons/rocket.png").write_bytes(
    base64.b64decode(resp.data[0].b64_json))
```

## When-to-use / param picks
- **Iterating/drafts** → `flare` or `quality=low`, square. **Final hero** → `sunburst`, `high`, landscape.
- **Icons** → transparent PNG, square; commit to one visual style across the set.
- **Web delivery** → `webp` + compression.
- **A consistent set** (icon family, ad variants) → generate the whole set in **one prompt of ≤8 images**
  with a shared style preamble (the model plans for consistency) rather than N separate calls.
- **Editing an existing asset** → `images.edit` / the Responses tool.

## Gotchas & mitigations
- **Text rendering** is improved but imperfect → quote exact strings, specify font/size/placement, add
  "render verbatim, no extra or duplicate text." For critical text, overlay it in code instead.
- **No vector** → trace raster to SVG downstream (e.g. potrace) if you need scalable icons.
- **Latency** on high/large/portrait → use low/medium square for drafts; `partial_images` for previews.
- **Moderation false positives** → set `moderation=low`.
- **Cost** is per image and grows with quality and size; check current pricing before a large batch. No free
  tier; respect tier rate limits (RPM + images/min).

## Bring it back into the repo
- Always **decode `b64_json` → `write_bytes`** to a versioned asset dir with a deterministic slug name.
- Never store a hosted URL — there isn't one.
- Keep the API key in an env var (`.env.example` placeholder); never commit it.
