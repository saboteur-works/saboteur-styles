export default {
    title: "Foundations/Colors",
};

const COLORS = [
    {
        name: "Brand Black",
        css: "--color-brand-black",
        tw: "bg-brand-black",
        value: "#0A0A0A",
        role: "Primary background. Dark UI surfaces.",
    },
    {
        name: "Brand White",
        css: "--color-brand-white",
        tw: "bg-brand-white",
        value: "#F5F4F0",
        role: "Light UI background. Warm — not pure white. For text, use fg-primary.",
    },
    {
        name: "Signal Red",
        css: "--color-brand-red",
        tw: "bg-brand-red",
        value: "#D44040",
        role: "Brand accent. Structure and interaction only. Never body, never decorative.",
    },
    {
        name: "Mid",
        css: "--color-brand-mid",
        tw: "bg-brand-mid",
        value: "#6A6864",
        role: "Structural grey. Swatches, decorative. NEVER text — use fg-* (Foundations/Text).",
    },
    {
        name: "Dim",
        css: "--color-brand-dim",
        tw: "bg-brand-dim",
        value: "#2E2E2C",
        role: "Emphasized borders. NEVER text (1.45:1 on brand-black — invisible).",
    },
    {
        name: "Rule",
        css: "--color-brand-rule",
        tw: "bg-brand-rule",
        value: "#1A1A18",
        role: "Hairline dividers between dark surfaces. NEVER text.",
    },
    {
        name: "Surface",
        css: "--color-brand-surface",
        tw: "bg-brand-surface",
        value: "#111110",
        role: "Raised dark surfaces (cards, cells).",
    },
    {
        name: "Surface 2",
        css: "--color-brand-surface2",
        tw: "bg-brand-surface2",
        value: "#161614",
        role: "Deeper raised dark surfaces (nested cards).",
    },
];

const cell = (c) => `
    <div class="sb-cell sb-token">
        <div class="sb-token__swatch" style="background: ${c.value};"></div>
        <div class="sb-token__name">${c.name}</div>
        <div class="sb-token__value">${c.value}</div>
        <div class="sb-token__var">${c.css}</div>
        <div class="sb-token__var">${c.tw}</div>
        <div class="sb-token__role">${c.role}</div>
    </div>
`;

export const All = {
    name: "All color tokens",
    render: () => `
        <div class="sb-canvas">
            <header class="sb-page-header">
                <div class="sb-eyebrow">
                    <span>Foundations · Colors</span>
                    <span>8 tokens</span>
                </div>
                <div class="sb-page-title">Eight surfaces. One accent. No others.</div>
            </header>

            <section class="sb-block">
                <div class="sb-section-label">01 — Core palette</div>
                <div class="sb-grid-4">${COLORS.map(cell).join("")}</div>
                <p class="sb-annotation">
                    Red is the only chromatic token in the system.<br>
                    <em>Never introduce a new color.</em> Product themes may layer
                    paper/ink for editor surfaces (see GetWrite), but the parent
                    palette is closed.<br><br>
                    These tokens are <em>structural</em> — they belong on
                    backgrounds, borders, and swatches. For <em>color: …</em> on text,
                    use the four <em>fg-*</em> tokens in <em>Foundations / Text</em>.
                </p>
            </section>
        </div>
    `,
};

export const AccentOnly = {
    name: "Signal Red — usage rules",
    render: () => `
        <div class="sb-canvas">
            <header class="sb-page-header">
                <div class="sb-eyebrow">
                    <span>Foundations · Colors · Signal Red</span>
                    <span>#D44040</span>
                </div>
                <div class="sb-page-title">Structure and interaction only.</div>
            </header>

            <section class="sb-block">
                <div class="sb-section-label">Where red appears</div>
                <ul style="font-family: var(--font-mono); font-size: 12px; line-height: 2; color: var(--color-fg-tertiary); letter-spacing: 0.06em;">
                    <li>— The vertical bar in every brand mark</li>
                    <li>— The "FM" suffix in OffBeat-FM (always — even when inverted)</li>
                    <li>— Active nav state, primary CTAs (OffBeat-FM tempo)</li>
                    <li>— Cursor, canonical badges, active file marker (GetWrite tempo)</li>
                    <li>— SAB/works avatar fill, SAB/labs avatar outline</li>
                </ul>
                <p class="sb-annotation">
                    <em>Never body text. Never decorative fill. Never an arbitrary accent.</em>
                </p>
            </section>
        </div>
    `,
};
