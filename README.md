# Saboteur Styles

The authority for styling Saboteur web products — saboteur.works, OffBeat-FM,
GetWrite, SAB/labs, SAB/works. Both humans and AI agents should treat this
repository as the source of truth for brand tokens and visual composition.

## What's in here

```
styles/
  saboteur-base.css     # Tailwind v4 @theme tokens. Every product imports this.
  storybook.css         # Storybook-only entrypoint (imports tailwind + base).
docs/
  tokens.md             # Complete token reference (all values, Tailwind utilities, roles).
  color-rules.md        # Structural vs text token split, WCAG rules, Signal Red constraints.
  typography-rules.md   # Typeface assignments, weights, tracking, forbidden combos.
  mark-usage.md         # Mark specs and usage rules for all marks and avatars.
  products.md           # Per-product guidance and theme file conventions.
references/
  saboteur-brand-system-v06.html   # The locked v0.6 brand system spec.
stories/                # Storybook content (Foundations + Examples).
.storybook/             # Storybook config.
```

## Browsing the system

```bash
npm install
npm run storybook
```

This boots Storybook on http://localhost:6006 with two sections:

- **Foundations** — every token in `saboteur-base.css` displayed for quick reference
  (Colors, Typography, Font Weights, Letter Spacing, Spacing, Radii, Borders,
  Line Height, Transitions).
- **Examples** — tokens applied in real contexts:
  - **Brand System** — Primary mark, Inverted mark, Sub-brands, Avatars, Color
    tempo, OffBeat-FM mark, GetWrite mark, GetWrite surface system, System rules,
    Do / Don't, Decision log.
  - **UI Primitives** — Buttons, Cards, Inputs, Badges, Navigation.

Build a static bundle for review or deploy:

```bash
npm run build-storybook
```

## Using `saboteur-base.css` in a product

```css
@import "saboteur-base.css";
@import "your-product-theme.css";
```

Tokens are available both as Tailwind v4 utilities (`bg-brand-red`, `font-display`,
`tracking-wordmark`, `rounded-lg`, etc.) and as raw CSS custom properties
(`var(--color-brand-red)`).

Product-specific theme files **extend** the base — they never redefine what is
already there. If GetWrite needs `--color-getwrite-paper`, it lives in
`getwrite-theme.css`; it does not belong in `saboteur-base.css`.

## For AI agents

Read the `docs/` folder first — it contains hard guidance written for machine consumption:

- `docs/tokens.md` — every token with value, Tailwind utility, and role.
- `docs/color-rules.md` — structural vs text token split, WCAG requirements, what is forbidden.
- `docs/typography-rules.md` — which typeface for which context, forbidden combos.
- `docs/mark-usage.md` — exact specs for every mark variant and the avatar system.
- `docs/products.md` — per-product constraints and how to write a product theme file.

Then, if you need visual confirmation:
1. `styles/saboteur-base.css` — the canonical token source.
2. Storybook `Foundations/` — every token rendered.
3. Storybook `Examples/Brand System/` — locked composition decisions.
4. Storybook `Examples/UI Primitives/` — buttons, cards, inputs, badges, navigation.

Never introduce a color, font, weight, radius, or spacing value not in `saboteur-base.css`.
New tokens belong in a product theme file, not in the base.

## Versioning

This Storybook tracks v0.6 of the brand system. See **Examples / Brand System /
Decision Log** for the change history.
