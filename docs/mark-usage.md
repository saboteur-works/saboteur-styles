# Brand Mark Usage

## Mark hierarchy

```
Saboteur (parent)
├── Primary mark    — full three-tier / reduced two-tier
├── SAB/labs        — sub-brand, replaces parent in its own contexts
├── SAB/works       — sub-brand, replaces parent in its own contexts
├── OffBeat-FM      — product mark, sibling to GetWrite
└── GetWrite        — product mark, sibling to OffBeat-FM
```

Products are siblings, not children. The parent mark appears in product footers and about pages only — it does not appear alongside product marks in primary UI.

---

## Primary mark — Full (three tiers)

Use at: hero, landing, print, email. Minimum width ~300px.

| Element | Font | Weight | Size (hero) | Tracking | Color |
|---------|------|--------|-------------|----------|-------|
| Left bar | — | — | 4px (`--border-width-mark`) | — | `--color-brand-red` |
| Wordmark "SABOTEUR" | `font-display` | 700 | clamp(72px, 11vw, 108px) | `--tracking-wordmark` (-0.04em) | `fg-primary` |
| Japanese "サボタージ員" | `font-sans` | 700 | clamp(24px, 3.8vw, 36px) | `--tracking-label-wide` (0.18em) | `fg-primary` |
| Descriptor | `font-mono` | 400 | 10px | `--tracking-label-xl` (0.22em) | `fg-tertiary` |
| Rule above descriptor | — | — | 0.5px (`--border-width-hairline`) | — | `--color-brand-dim` |

Wordmark and Japanese are matched weight — neither element is subordinate to the other.
The descriptor is context, not identity. It is the third tier.

---

## Primary mark — Reduced (two tiers)

Use at: small nav, footers, favicon contexts. Below ~160px wide.

| Element | Font | Weight | Size | Tracking | Color |
|---------|------|--------|------|----------|-------|
| Left bar | — | — | 4px (`--border-width-mark`) | — | `--color-brand-red` |
| Wordmark "SABOTEUR" | `font-display` | 700 | 32px | `--tracking-wordmark` (-0.04em) | `fg-primary` |
| Japanese "サボタージ員" | `font-sans` | 700 | 11px | 0.12em | `fg-primary` |

The mono descriptor is dropped. Context is no longer needed at this size.

---

## Sub-brand marks — SAB/labs and SAB/works

Both sub-brands are structurally identical. Size is equal — neither implies hierarchy over the other. The Japanese carries all differentiation.

| Element | Font | Weight | Size | Tracking | Color |
|---------|------|--------|------|----------|-------|
| Left bar | — | — | 3px (`--border-width-bar`) | — | `--color-brand-red` |
| Name | `font-display` | 700 | 40px | `--tracking-heading` (-0.02em) | `fg-primary` |
| Japanese | `font-sans` | 700 | 16px | `--tracking-label` (0.14em) | `fg-primary` |
| Descriptor | `font-mono` | 400 | 9px | `--tracking-label-wide` (0.18em) | `fg-tertiary` |
| Rule above descriptor | — | — | 0.5px | — | `--color-brand-dim` |

| Sub-brand | Name | Japanese | Reading | Meaning |
|-----------|------|----------|---------|---------|
| SAB/labs | SAB/labs | 研究所 | kenkyūjo | Research institute, laboratory |
| SAB/works | SAB/works | 製作所 | seizakusho | Production works, creative factory |

Rules:
- Sub-brands replace the parent mark in their own product contexts
- Never stack both sub-brands alongside the parent in the same view
- The slash in "SAB/labs" and "SAB/works" is a structural divider, not a file path

---

## OffBeat-FM mark

| Element | Font | Weight | Size (hero) | Tracking | Color |
|---------|------|--------|-------------|----------|-------|
| Left bar | — | — | 4px (`--border-width-mark`) | — | `--color-brand-red` |
| "OffBeat" | `font-display` | 700 | clamp(60px, 9vw, 88px) | `--tracking-wordmark` (-0.04em) | `fg-primary` (dark) / `brand-black` (light) |
| "FM" | `font-mono` | 400 | 0.52em relative to "OffBeat" | 0.04em | `--color-brand-red` — always |
| Descriptor | `font-mono` | 400 | 10px | `--tracking-label-xl` (0.22em) | `fg-tertiary` |

Rules:
- "FM" is a frequency designation. It is always red — on dark backgrounds and on white.
- On a light background: "OffBeat" flips to `brand-black`. "FM" does not change.
- "FM" is rendered in mono at a smaller size (0.52em). It is not a stylistic match to "OffBeat".
- The "FM" treatment signals: independent radio, pre-algorithm, analog — not a decoration.

---

## GetWrite mark

| Element | Font | Weight | Size (hero) | Tracking | Color |
|---------|------|--------|-------------|----------|-------|
| Left bar | — | — | 4px (`--border-width-mark`) | — | `--color-brand-red` |
| "Get" | `font-display` | **400** | clamp(60px, 9vw, 88px) | `--tracking-heading` (-0.02em) | `fg-tertiary` |
| "Write" | `font-display` | **700** | same (continuous span) | `--tracking-wordmark` (-0.04em) | `fg-primary` |
| Descriptor | `font-mono` | 400 | 10px | `--tracking-label-xl` (0.22em) | `fg-tertiary` |

Rules:
- "Get" and "Write" are one continuous wordmark. Hierarchy is weight, not size — never split them into separate lines or elements.
- "Get" (weight 400, fg-tertiary) is the verb, the prefix, the instruction.
- "Write" (weight 700, fg-primary) is the action, the product, the command.
- Do not equalize the weights. Do not elevate "Get" to `fg-primary`.
- Red does not appear in the GetWrite wordmark. Contrast comes from weight only.

---

## Avatar system

Glyph: 員 (employee/worker) in IBM Plex Sans Bold, rendered in a circular crop.

| Variant | Background | Border | Glyph color | Context |
|---------|-----------|--------|-------------|---------|
| Parent | `brand-black` | `brand-white` solid | `brand-white` | Saboteur parent identity |
| Labs | `brand-black` | `brand-red` solid | `brand-white` | SAB/labs contexts |
| Works | `brand-red` fill | none | `brand-white` | SAB/works contexts |

Standard sizes and proportions:

| Container | Border width | Glyph font-size |
|-----------|-------------|----------------|
| 64px | 2.5px | 36px |
| 48px | 2.5px | 26px |
| 32px | 1.5px | 18px |

Below 48px for any variant, use the universal fallback: red-fill (works treatment), as border detail becomes illegible at small sizes.

---

## General rules

- Left-align all marks by default. Centered is not standard.
- The bar is always structural — it is the red anchor across all marks. Never use it decoratively.
- Do not add a fourth tier or new elements to any mark.
- Do not add decorative color to the descriptor tier.
- Marks are not stacked alongside each other (no SAB/labs + SAB/works + parent together).
