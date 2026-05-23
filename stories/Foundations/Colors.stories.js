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

const INV_TEXT_COLORS = [
    {
        name: "Inv Primary",
        css: "--color-fg-inv-primary",
        tw: "text-fg-inv-primary",
        value: "#0A0A0A",
        contrast: "18:1",
        verdict: "AAA",
        role: "Headings. Primary body. Foreground emphasis.",
    },
    {
        name: "Inv Secondary",
        css: "--color-fg-inv-secondary",
        tw: "text-fg-inv-secondary",
        value: "#4C4A47",
        contrast: "8.0:1",
        verdict: "AA Normal+",
        role: "Default body text. UI labels. Descriptions at 13–16px.",
    },
    {
        name: "Inv Tertiary",
        css: "--color-fg-inv-tertiary",
        tw: "text-fg-inv-tertiary",
        value: "#636160",
        contrast: "5.6:1",
        verdict: "AA Normal",
        role: "Captions. Eyebrows. Small mono metadata at 9–12px.",
    },
    {
        name: "Inv Faint",
        css: "--color-fg-inv-faint",
        tw: "text-fg-inv-faint",
        value: "#83817B",
        contrast: "3.5:1",
        verdict: "AA Large only",
        role: "Recessed emphasis. Only at ≥14pt bold or ≥18pt regular.",
    },
];

const invCell = (c) => `
    <div class="sb-cell sb-token">
        <div class="sb-token__swatch" style="background: ${c.value}; border-color: #d0cec8;"></div>
        <div class="sb-token__name" style="color: var(--color-fg-inv-primary);">${c.name}</div>
        <div class="sb-token__value" style="color: var(--color-fg-inv-tertiary);">${c.value} · ${c.contrast} · ${c.verdict}</div>
        <div class="sb-token__var" style="color: var(--color-fg-inv-tertiary);">${c.css}</div>
        <div class="sb-token__var" style="color: var(--color-fg-inv-tertiary);">${c.tw}</div>
        <div class="sb-token__role" style="color: var(--color-fg-inv-secondary);">${c.role}</div>
    </div>
`;

export const LightSurface = {
    name: "Light surface",
    parameters: { backgrounds: { default: "brand-white" } },
    render: () => `
        <div class="sb-canvas sb-canvas--light">
            <header class="sb-page-header">
                <div class="sb-eyebrow">
                    <span>Foundations · Colors · Light surface</span>
                    <span>Every color valid on brand-white</span>
                </div>
                <div class="sb-page-title">Text scale, accent, and what is not yet defined.</div>
            </header>

            <section class="sb-block">
                <div class="sb-section-label">Text — fg-inv-* scale · contrast on brand-white (#F5F4F0)</div>
                <div class="sb-grid-4">${INV_TEXT_COLORS.map(invCell).join("")}</div>
                <p class="sb-annotation">
                    Parallel to the dark <em>fg-*</em> scale — same roles, same WCAG tiers, calibrated against brand-white instead of brand-black.<br>
                    <em>fg-inv-primary shares its value with brand-black</em>, just as fg-primary shares its value with brand-white on the dark side.
                </p>
            </section>

            <section class="sb-block">
                <div class="sb-section-label">In use</div>
                <div style="display: flex; flex-direction: column; gap: 2px;">
                    ${INV_TEXT_COLORS.map((c) => `
                        <div class="sb-cell" style="display: flex; align-items: baseline; gap: 28px; padding: 16px 28px;">
                            <span style="font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.14em; color: var(--color-fg-inv-tertiary); width: 120px; flex-shrink: 0; text-transform: uppercase;">${c.name}</span>
                            <div style="display: flex; flex-direction: column; gap: 4px; color: ${c.value};">
                                <span style="font-family: var(--font-sans); font-size: 16px; font-weight: 500;">Writing tools for authors who own their process.</span>
                                <span style="font-family: var(--font-mono); font-size: 10px; letter-spacing: var(--tracking-label); text-transform: uppercase;">CREATOR-FIRST SOFTWARE · ${c.contrast} on brand-white</span>
                            </div>
                        </div>
                    `).join("")}
                </div>
            </section>

            <section class="sb-block">
                <div class="sb-section-label">Universal accent — Signal Red on light</div>
                <div class="sb-grid-2">
                    <div class="sb-cell sb-token">
                        <div class="sb-token__swatch" style="background: #D44040; border-color: #d0cec8;"></div>
                        <div class="sb-token__name" style="color: var(--color-fg-inv-primary);">Signal Red</div>
                        <div class="sb-token__value" style="color: var(--color-fg-inv-tertiary);">#D44040 · 4.2:1 on brand-white · AA Large</div>
                        <div class="sb-token__var" style="color: var(--color-fg-inv-tertiary);">--color-brand-red</div>
                        <div class="sb-token__var" style="color: var(--color-fg-inv-tertiary);">bg-brand-red / text-brand-red</div>
                        <div class="sb-token__role" style="color: var(--color-fg-inv-secondary);">Structure and interaction — bars, active states, accents. Same rules as on dark surfaces. AA Large on white (not body text).</div>
                    </div>
                    <div class="sb-cell" style="display: flex; flex-direction: column; gap: 16px; padding: 24px 28px;">
                        <div style="font-family: var(--font-mono); font-size: 10px; letter-spacing: var(--tracking-label-wide); color: var(--color-fg-inv-tertiary); text-transform: uppercase; margin-bottom: 4px;">Red in use on white</div>
                        <div style="border-left: 4px solid var(--color-brand-red); padding-left: 20px;">
                            <div style="font-family: var(--font-display); font-weight: 700; font-size: 32px; letter-spacing: var(--tracking-wordmark); line-height: 1; color: var(--color-fg-inv-primary);">SABOTEUR</div>
                            <div style="font-family: var(--font-sans); font-weight: 700; font-size: 11px; letter-spacing: 0.12em; color: var(--color-fg-inv-primary);">サボタージ員</div>
                        </div>
                        <div style="font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.06em; color: var(--color-fg-inv-tertiary); line-height: 1.7;">The bar stays red. It is the only chromatic constant across surfaces.</div>
                    </div>
                </div>
            </section>

            <section class="sb-block">
                <div class="sb-section-label">Not yet defined</div>
                <div class="sb-grid-2">
                    <div class="sb-cell" style="padding: 24px 28px;">
                        <div style="font-family: var(--font-mono); font-size: 10px; letter-spacing: var(--tracking-label-wide); color: var(--color-fg-inv-tertiary); text-transform: uppercase; margin-bottom: 12px;">Light structural tokens</div>
                        <div style="font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.06em; color: var(--color-fg-inv-tertiary); line-height: 1.9;">
                            Borders, nested surfaces, and dividers on light backgrounds have no system tokens yet.<br>
                            Product theme files define these locally (e.g. GetWrite uses #D0CEC8 for borders, #ECEAE3 for nested surfaces).<br>
                            A system-level light structural token family is pending.
                        </div>
                    </div>
                    <div class="sb-cell" style="padding: 24px 28px;">
                        <div style="font-family: var(--font-mono); font-size: 10px; letter-spacing: var(--tracking-label-wide); color: var(--color-fg-inv-tertiary); text-transform: uppercase; margin-bottom: 12px;">Dark fg-* tokens</div>
                        <div style="font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.06em; color: var(--color-fg-inv-tertiary); line-height: 1.9;">
                            fg-primary, fg-secondary, fg-tertiary, and fg-faint are calibrated against brand-black only.<br>
                            fg-secondary (#AAA8A4) is 2.2:1 on brand-white — invisible as text.<br>
                            Do not use dark fg-* tokens on light surfaces.
                        </div>
                    </div>
                </div>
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
