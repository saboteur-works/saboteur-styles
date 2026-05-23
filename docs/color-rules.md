# Color Rules

## The structural / text split

There are two separate color families. They must not be swapped.

**Structural tokens** (`brand-*`) — `background-color`, `border-color`, `fill`, swatches. Never `color:` on text.
**Text tokens** (`fg-*`) — `color:` on text only. Never for backgrounds or borders.

This split is intentional: `brand-mid`, `brand-dim`, and `brand-rule` occupy visual grey territory but all fail WCAG AA on `brand-black`. They look like grey text; they are not safe as text.

---

## Dark-surface rule

Every `color:` property on `brand-black`, `brand-surface`, or `brand-surface2` must use one of the four `fg-*` tokens. No exceptions. No bare hex. No `brand-*` structural token as a text color.

---

## Text color usage by size tier

| Context | Token | Contrast | Size constraint |
|---------|-------|----------|----------------|
| Headings, primary body | `fg-primary` | 17:1 — AAA | Any size |
| Default body, UI labels | `fg-secondary` | 8.3:1 — AA Normal+ | Any size |
| Captions, mono metadata | `fg-tertiary` | 5.5:1 — AA Normal | Any size |
| Recessed / wordmark prefix | `fg-faint` | 3.5:1 — AA Large only | ≥14pt bold (≈19px) or ≥18pt regular (24px) |

`fg-faint` is AA Large only. Do not use it at body sizes (13–16px) or mono label sizes (9–12px).

---

## Signal Red rules

Signal Red (`#D44040`, `--color-brand-red`) appears in exactly these contexts:

- The vertical bar in every brand mark (parent, sub-brands, all product marks)
- The "FM" suffix in OffBeat-FM — always red, on dark and on white
- Active nav state and primary CTAs in OffBeat-FM
- Cursor, canonical badges, active file marker in GetWrite
- SAB/works avatar fill
- SAB/labs avatar outline

**Never:**
- Body text
- Decorative fill
- Arbitrary accent
- As a background for text blocks

Red is the only chromatic token. Do not introduce another chromatic color.

---

## Interactive states

Three semantic tokens cover the common interactive state patterns. Use these instead of `brand-*` structural tokens when expressing interaction intent.

| State | Token | Value |
|-------|-------|-------|
| Accent / focus / CTA | `--color-interactive` | `#D44040` |
| Hover background | `--color-surface-hover` | `#111110` |
| Active/pressed background | `--color-surface-active` | `#161614` |

**`--color-interactive`** is a semantic alias for `brand-red`. Using it instead of `brand-red` directly signals intent — a future reader knows this value drives an interactive affordance, not a structural element.

**Focus ring implementation:**
```css
:focus-visible {
    outline: 2px solid var(--color-interactive);
    outline-offset: 2px;
}
```
Use `:focus-visible`, not `:focus` — keyboard users see the ring; mouse users do not.

**Surface hover/active** apply to interactive elements on `brand-black`. For elements already on `brand-surface`, hover lifts to `brand-surface2` — the structural step convention applies without a new token. No base token is defined for hover at `brand-surface2` depth; products define this locally.

**Disabled state** is not a color token. Apply `opacity: 0.4` to the entire element. This works across all surface contexts without additional tokens. Add `pointer-events: none` in implementation.

**Transitions** — always pair interactive state changes with `var(--transition-fast)` (150ms ease) for color, background, border, and opacity. Never transition layout properties on hover.

---

## Light surface (inverted)

Saboteur is dark-first. A full inverted text scale is not yet defined.

For text on `brand-white`:
- Use `brand-black` as the primary text color
- Avoid grey values until the inverted scale is locked
- `fg-*` tokens are contrast-calibrated against `#0A0A0A` — do not assume they are safe on `#F5F4F0` without independent verification

---

## Forbidden

| Forbidden | Reason |
|-----------|--------|
| `brand-mid` as `color:` | 3.7:1 on brand-black — fails AA Normal |
| `brand-dim` as `color:` | 1.45:1 — near invisible |
| `brand-rule` as `color:` | 1.1:1 — invisible |
| Bare hex values not in `saboteur-base.css` or a product theme | Not part of the system |
| Any new chromatic color | Red is the only one; the palette is closed |
| Gradients as decoration | Surfaces are flat |
| `#FFFFFF` | Use `brand-white` (#F5F4F0) — warmth is intentional |
| Browser default blue for interactive elements | Has no place in this system |
