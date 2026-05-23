# Saboteur Design Tokens

Source: `styles/saboteur-base.css`

All tokens are available as CSS custom properties (`var(--name)`) and as Tailwind v4 utilities.
Do not use values not listed here. New tokens belong in a product theme file, not in the base.

---

## Brand Colors — Structural

Used for `background-color`, `border-color`, and `fill`. **Never** for `color:` on text.

| Token | CSS Variable | Tailwind | Value | Role |
|-------|-------------|----------|-------|------|
| Brand Black | `--color-brand-black` | `bg-brand-black` | `#0A0A0A` | Primary background |
| Brand White | `--color-brand-white` | `bg-brand-white` | `#F5F4F0` | Light background. Warm — not pure white. |
| Signal Red | `--color-brand-red` | `bg-brand-red` | `#D44040` | Brand accent. Structure and interaction only. |
| Mid | `--color-brand-mid` | `bg-brand-mid` | `#6A6864` | Structural grey. Swatches, decorative. NEVER text. |
| Dim | `--color-brand-dim` | `bg-brand-dim` | `#2E2E2C` | Emphasized borders. NEVER text (1.45:1 on brand-black). |
| Rule | `--color-brand-rule` | `bg-brand-rule` | `#1A1A18` | Hairline dividers between dark surfaces. NEVER text. |
| Surface | `--color-brand-surface` | `bg-brand-surface` | `#111110` | Raised dark surfaces (cards, cells). |
| Surface 2 | `--color-brand-surface2` | `bg-brand-surface2` | `#161614` | Deeper raised dark surfaces (nested cards). |

---

## Brand Foreground — Text

The **only** legal values for `color:` on dark surfaces (`brand-black`, `brand-surface`, `brand-surface2`).

| Token | CSS Variable | Tailwind | Value | Contrast vs #0A0A0A | WCAG | Role |
|-------|-------------|----------|-------|---------------------|------|------|
| fg-primary | `--color-fg-primary` | `text-fg-primary` | `#F5F4F0` | 17:1 | AAA | Headings, primary body, foreground emphasis |
| fg-secondary | `--color-fg-secondary` | `text-fg-secondary` | `#AAA8A4` | 8.3:1 | AA Normal+ | Default body, UI labels, descriptions |
| fg-tertiary | `--color-fg-tertiary` | `text-fg-tertiary` | `#888680` | 5.5:1 | AA Normal | Captions, eyebrows, small mono metadata |
| fg-faint | `--color-fg-faint` | `text-fg-faint` | `#6A6864` | 3.5:1 | AA Large only | Recessed emphasis. Only at ≥14pt bold or ≥18pt regular. |

---

## Interactive States

Semantic tokens for hover, focus, and active states. Use these instead of structural `brand-*` tokens when the intent is interactive behavior.

| Token | CSS Variable | Tailwind | Value | Role |
|-------|-------------|----------|-------|------|
| Interactive | `--color-interactive` | `bg-interactive / text-interactive / border-interactive` | `#D44040` | Focus rings, active indicators, primary CTAs. Semantic alias for brand-red. |
| Surface Hover | `--color-surface-hover` | `bg-surface-hover` | `#111110` | Hover background for interactive elements on brand-black. |
| Surface Active | `--color-surface-active` | `bg-surface-active` | `#161614` | Active/pressed background for interactive elements on brand-black. |

Disabled state is not a token — use `opacity: 0.4` on the element. See `docs/color-rules.md` for the full interactive state rules.

---

## Typography — Font Families

| Token | CSS Variable | Tailwind | Font | Role |
|-------|-------------|----------|------|------|
| Display | `--font-display` | `font-display` | IBM Plex Sans Condensed | Wordmarks, major headings |
| Sans | `--font-sans` | `font-sans` | IBM Plex Sans | UI, body |
| Mono | `--font-mono` | `font-mono` | IBM Plex Mono | Labels, metadata, descriptors |
| Serif | `--font-serif` | `font-serif` | IBM Plex Serif | GetWrite editor surface ONLY |

---

## Font Weights

| Token | CSS Variable | Value |
|-------|-------------|-------|
| Regular | `--font-weight-regular` | 400 |
| Medium | `--font-weight-medium` | 500 |
| Bold | `--font-weight-bold` | 700 |

---

## Letter Spacing

| Token | CSS Variable | Tailwind | Value | Role |
|-------|-------------|----------|-------|------|
| Wordmark | `--tracking-wordmark` | `tracking-wordmark` | -0.04em | Condensed wordmark at hero size |
| Display | `--tracking-display` | `tracking-display` | -0.03em | Display headings |
| Heading | `--tracking-heading` | `tracking-heading` | -0.02em | h1-level headings |
| Body | `--tracking-body` | `tracking-body` | 0em | Default body — no modification |
| Label | `--tracking-label` | `tracking-label` | 0.14em | Mono labels, uppercase identifiers |
| Label Wide | `--tracking-label-wide` | `tracking-label-wide` | 0.18em | Mono descriptor text beneath marks |
| Label XL | `--tracking-label-xl` | `tracking-label-xl` | 0.22em | Mono hero descriptors |
| Micro | `--tracking-micro` | `tracking-micro` | 0.1em | Small mono at 9–10px |

---

## Spacing

4px base unit. Eleven steps.

| Token | CSS Variable | Value |
|-------|-------------|-------|
| spacing-1 | `--spacing-1` | 4px |
| spacing-2 | `--spacing-2` | 8px |
| spacing-3 | `--spacing-3` | 12px |
| spacing-4 | `--spacing-4` | 16px |
| spacing-5 | `--spacing-5` | 20px |
| spacing-6 | `--spacing-6` | 24px |
| spacing-8 | `--spacing-8` | 32px |
| spacing-10 | `--spacing-10` | 40px |
| spacing-12 | `--spacing-12` | 48px |
| spacing-16 | `--spacing-16` | 64px |
| spacing-20 | `--spacing-20` | 80px |

---

## Border Radius

| Token | CSS Variable | Tailwind | Value | Role |
|-------|-------------|----------|-------|------|
| sm | `--radius-sm` | `rounded-sm` | 3px | Tags, chips, badges |
| md | `--radius-md` | `rounded-md` | 5px | Buttons, inputs |
| lg | `--radius-lg` | `rounded-lg` | 8px | Cards |
| xl | `--radius-xl` | `rounded-xl` | 12px | Modals, large containers |

---

## Borders

| Token | CSS Variable | Tailwind | Value | Role |
|-------|-------------|----------|-------|------|
| hairline | `--border-width-hairline` | `border-hairline` | 0.5px | Default UI borders |
| thin | `--border-width-thin` | `border-thin` | 1px | Emphasized borders |
| bar | `--border-width-bar` | `border-bar` | 3px | Sub-brand left bars |
| mark | `--border-width-mark` | `border-mark` | 4px | Primary mark left bar |

---

## Line Height

| Token | CSS Variable | Tailwind | Value | Role |
|-------|-------------|----------|-------|------|
| tight | `--leading-tight` | `leading-tight` | 1.05 | Hero/display headings |
| snug | `--leading-snug` | `leading-snug` | 1.3 | h1, h2 |
| normal | `--leading-normal` | `leading-normal` | 1.6 | h3, UI body |
| relaxed | `--leading-relaxed` | `leading-relaxed` | 1.8 | Descriptions, small body |
| editorial | `--leading-editorial` | `leading-editorial` | 2 | Wide reading mode |

---

## Transitions

| Token | CSS Variable | Value | Role |
|-------|-------------|-------|------|
| fast | `--transition-fast` | 150ms ease | Color, border, opacity |
| normal | `--transition-normal` | 200ms ease | Layout, transform |
