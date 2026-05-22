# Saboteur Styles

The authority for styling Saboteur web products — saboteur.works, OffBeat-FM,
GetWrite, SAB/labs, SAB/works. Both humans and AI agents should treat this
repository as the source of truth for brand tokens and visual composition.

## What's in here

```
styles/
  saboteur-base.css     # Tailwind v4 @theme tokens. Every product imports this.
  storybook.css         # Storybook-only entrypoint (imports tailwind + base).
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

When generating or reviewing styles for a Saboteur product:

1. Read `styles/saboteur-base.css` — that file lists every legal token.
2. Confirm intended role in the corresponding Foundations story.
3. Confirm correct composition (marks, sub-brands, product identities) in
   Examples / Brand System — those decisions are locked at v0.6.
4. Reference Examples / UI Primitives for buttons, cards, inputs, badges, and
   navigation patterns built from the brand tokens.
5. Never introduce a color, font, weight, radius, or spacing value that is not
   represented in `saboteur-base.css`. New tokens go in a product theme file.

## Versioning

This Storybook tracks v0.6 of the brand system. See **Examples / Brand System /
Decision Log** for the change history.
