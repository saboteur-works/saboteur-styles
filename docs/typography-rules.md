# Typography Rules

## Typeface assignments

| Face | Token | When to use | Never |
|------|-------|-------------|-------|
| IBM Plex Sans Condensed | `--font-display` | Wordmarks, major headings | Body text, UI labels, descriptors |
| IBM Plex Sans | `--font-sans` | UI, body, Japanese glyphs in marks | Technical labels, editor surface |
| IBM Plex Mono | `--font-mono` | Technical labels, metadata, descriptors, version strings | Headings, body paragraphs |
| IBM Plex Serif | `--font-serif` | GetWrite editor surface ONLY | Any other product, any other context |

Faces are never mixed within the same text element. One element, one `font-family`.

---

## Weight usage

| Weight | Token | Value | When to use |
|--------|-------|-------|-------------|
| Regular | `--font-weight-regular` | 400 | Body text, subordinate wordmark parts (e.g. "Get" in GetWrite) |
| Medium | `--font-weight-medium` | 500 | Mid-hierarchy UI, active labels |
| Bold | `--font-weight-bold` | 700 | Wordmarks, headings, primary UI elements |

Use only 400, 500, 700. Do not fake bold with text-shadow, stroke, or letter-spacing tricks.

---

## Letter spacing by context

| Token | Value | Use at |
|-------|-------|--------|
| `--tracking-wordmark` | -0.04em | Condensed display wordmarks at hero size |
| `--tracking-display` | -0.03em | Display headings (large non-wordmark text) |
| `--tracking-heading` | -0.02em | h1-level headings and subordinate wordmark parts |
| `--tracking-body` | 0em | All body text — no tracking modification |
| `--tracking-label` | 0.14em | Mono labels, uppercase identifiers |
| `--tracking-label-wide` | 0.18em | Mono descriptor text beneath marks |
| `--tracking-label-xl` | 0.22em | Mono hero descriptors (largest context) |
| `--tracking-micro` | 0.1em | Small mono at 9–10px |

Negative tracking is only correct at display sizes. At body sizes (13–16px), use `tracking-body` (0em). Tight tracking at small sizes reduces legibility.

---

## The three-tier mark structure

Every brand mark follows the same tier pattern:

1. **Condensed** (`font-display`, bold) — the wordmark
2. **Sans or condensed** (`font-sans` or `font-display`) — the Japanese / sub-name
3. **Mono** (`font-mono`) — the descriptor (context, not identity)

The descriptor tier is dropped in the reduced mark (small contexts, below ~160px wide).

---

## Forbidden

- Serif type outside the GetWrite editor surface
- Mixing typefaces within a single element
- Any font outside the IBM Plex family
- Condensed face for body text or UI labels
- Mono face for headings or body paragraphs
- Negative tracking at body or label sizes
- Artificial bold (text-shadow, stroke, etc.)
- Centering marks — left-align is primary in all contexts
