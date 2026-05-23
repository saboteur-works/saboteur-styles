# Product Guidance

All products import `styles/saboteur-base.css`. Product theme files extend it — they do not redefine what is already there.

```css
/* product entry point */
@import "saboteur-base.css";
@import "[product]-theme.css";
```

---

## Saboteur (parent — saboteur.works)

Uses the base token set directly. No product theme file required unless product-specific tokens are needed.

**Mark:** Full primary mark on hero/landing. Reduced mark in nav/footer.
**Color tempo:** Dark-first. `brand-black` backgrounds. `fg-secondary` for default body.
**Red frequency:** Low. The bar. Active states. No decorative red.
**Serif:** Not used.

---

## SAB/labs (developer tools & knowledge)

Sub-brand. Uses the SAB/labs mark (研究所).

**Mark:** SAB/labs mark with red-outlined avatar.
**Color tempo:** Same as parent — developer-facing, terse, mono-heavy.
**Red frequency:** Low. Same as parent.
**Serif:** Not used.
**Theme file:** `labs-theme.css` — define only what differs from the base.

---

## SAB/works (creator & consumer products)

Sub-brand. Uses the SAB/works mark (製作所).

**Mark:** SAB/works mark with red-fill avatar. Works is the priority sub-brand.
**Color tempo:** Same base palette.
**Red frequency:** Low to medium — the red-fill avatar is the distinguishing treatment.
**Serif:** Not used.
**Theme file:** `works-theme.css` — define only what differs from the base.

---

## OffBeat-FM (offbeat-fm.com — independent music discovery)

Product mark. Sibling to GetWrite.

**Mark:** OffBeat-FM mark. "FM" is always red regardless of background.
**Color tempo:** High — the most red-forward of the Saboteur products.
**Red frequency:** Active and regular. Red appears for active nav state, primary CTAs, and tempo accents throughout the UI.
**Serif:** Not used.
**Theme file:** `offbeat-theme.css`

Product stance: independent radio, pre-algorithm, analog warmth against streaming homogeneity. Do not use stock photography that reads as "music generally." The OffBeat-FM identity is specific.

---

## GetWrite (getwrite.io — local-first writing studio)

Product mark. Sibling to OffBeat-FM.

**Mark:** GetWrite mark. "Get" at weight 400 / `fg-tertiary`. "Write" at weight 700 / `fg-primary`.
**Color tempo:** Low to medium. Red is a marker on a desk — present but not dominant. Do not flood red in GetWrite.
**Red frequency:** Restrained. Cursor, active file indicator, canonical badges only.
**Serif:** IBM Plex Serif (`--font-serif`) for the editor surface only. Never in UI chrome.
**Theme file:** `getwrite-theme.css`

Surface system:
- The editor surface uses warm paper backgrounds, not dark surfaces.
- `getwrite-paper` (#F0EDE6) is the canonical editor background token. Define it in `getwrite-theme.css`.
- Never use pure white (`#FFFFFF`) for the editor surface.
- `getwrite-ink` (dark ink on paper) is the corresponding text token. Define alongside paper.

---

## Adding a new product

1. Create `[product]-theme.css` in the consuming repo.
2. `@import "saboteur-base.css";` first — base tokens must be available.
3. Define only what is different. Do not redefine existing base tokens.
4. Use a product-prefixed namespace for new tokens: `--color-[product]-*`, not `--color-brand-*` or `--color-fg-*`.
5. No new chromatic colors. Warm neutral surface variants (paper model) are permitted. Everything else derives from the base palette.
6. Product marks follow the three-tier mark structure — see `mark-usage.md`.
