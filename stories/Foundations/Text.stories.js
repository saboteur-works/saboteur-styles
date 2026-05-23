export default {
    title: "Foundations/Text",
};

const TEXT = [
    {
        name: "Primary",
        css: "--color-fg-primary",
        tw: "text-fg-primary",
        value: "#F5F4F0",
        contrast: "17:1",
        verdict: "AAA",
        role: "Headings. Primary body. Foreground emphasis.",
    },
    {
        name: "Secondary",
        css: "--color-fg-secondary",
        tw: "text-fg-secondary",
        value: "#AAA8A4",
        contrast: "8.3:1",
        verdict: "AA Normal+",
        role: "Default body text. UI labels. Descriptions at 13–16px.",
    },
    {
        name: "Tertiary",
        css: "--color-fg-tertiary",
        tw: "text-fg-tertiary",
        value: "#888680",
        contrast: "5.5:1",
        verdict: "AA Normal",
        role: "Captions. Eyebrows. Small mono metadata at 9–12px.",
    },
    {
        name: "Faint",
        css: "--color-fg-faint",
        tw: "text-fg-faint",
        value: "#6A6864",
        contrast: "3.5:1",
        verdict: "AA Large only",
        role: "Recessed emphasis at ≥14pt bold or ≥18pt regular. Never at body sizes.",
    },
];

const SAMPLE = "Writing tools for authors who own their process.";

export const Scale = {
    name: "Text scale",
    render: () => `
        <div class="sb-canvas">
            <header class="sb-page-header">
                <div class="sb-eyebrow">
                    <span>Foundations · Text</span>
                    <span>4 tokens · WCAG AA</span>
                </div>
                <div class="sb-page-title">The only legal text colors on dark surfaces.</div>
            </header>

            <section class="sb-block">
                <div class="sb-section-label">Text tokens — contrast on brand-black (#0A0A0A)</div>
                <div>
                    ${TEXT.map(
                        (t) => `
                        <div class="sb-spec-row">
                            <div class="sb-spec-meta">
                                <span class="sb-spec-meta__name">${t.name}</span>
                                <span class="sb-spec-meta__detail">${t.css}</span>
                                <span class="sb-spec-meta__detail">${t.tw}</span>
                                <span class="sb-spec-meta__detail">${t.value} · ${t.contrast} · ${t.verdict}</span>
                                <span class="sb-spec-meta__detail">${t.role}</span>
                            </div>
                            <div class="sb-spec-sample" style="display: flex; flex-direction: column; gap: 6px; color: ${t.value};">
                                <span style="font-family: var(--font-sans); font-size: 18px; font-weight: 500;">${SAMPLE}</span>
                                <span style="font-family: var(--font-sans); font-size: 13px;">${SAMPLE}</span>
                                <span style="font-family: var(--font-mono); font-size: 10px; letter-spacing: var(--tracking-label); text-transform: uppercase;">CREATOR-FIRST SOFTWARE</span>
                            </div>
                        </div>
                    `,
                    ).join("")}
                </div>
                <p class="sb-annotation">
                    Every <em>color:</em> on a dark surface must use one of these four tokens.<br>
                    <em>brand-mid, brand-dim, and brand-rule are NOT text colors.</em> They share grey values but
                    are reserved for borders, swatches, dividers, and backgrounds.
                </p>
            </section>

            <section class="sb-block">
                <div class="sb-section-label">Rules of thumb</div>
                <div class="sb-grid-2">
                    <div class="sb-cell">
                        <div style="font-family: var(--font-mono); font-size: 10px; letter-spacing: var(--tracking-label-wide); color: var(--color-fg-tertiary); text-transform: uppercase; margin-bottom: 12px;">Body text — 13–16px</div>
                        <div style="font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.06em; color: var(--color-fg-tertiary); line-height: 1.9;">
                            Default: <em style="color: var(--color-fg-secondary); font-style: normal;">fg-secondary</em>.<br>
                            Recessed alternative: <em style="color: var(--color-fg-tertiary); font-style: normal;">fg-tertiary</em>.<br>
                            <em style="color: var(--color-fg-primary); font-style: normal;">Never fg-faint at this size.</em>
                        </div>
                    </div>
                    <div class="sb-cell">
                        <div style="font-family: var(--font-mono); font-size: 10px; letter-spacing: var(--tracking-label-wide); color: var(--color-fg-tertiary); text-transform: uppercase; margin-bottom: 12px;">Mono labels — 9–12px</div>
                        <div style="font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.06em; color: var(--color-fg-tertiary); line-height: 1.9;">
                            Default: <em style="color: var(--color-fg-tertiary); font-style: normal;">fg-tertiary</em>.<br>
                            <em style="color: var(--color-fg-primary); font-style: normal;">Never fg-faint at this size.</em>
                        </div>
                    </div>
                    <div class="sb-cell">
                        <div style="font-family: var(--font-mono); font-size: 10px; letter-spacing: var(--tracking-label-wide); color: var(--color-fg-tertiary); text-transform: uppercase; margin-bottom: 12px;">Headings — 18px+ regular or 14px+ bold</div>
                        <div style="font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.06em; color: var(--color-fg-tertiary); line-height: 1.9;">
                            Default: <em style="color: var(--color-fg-primary); font-style: normal;">fg-primary</em>.<br>
                            Subordinate part of a wordmark: <em style="color: var(--color-fg-faint); font-style: normal;">fg-faint</em>
                            (e.g. the "Get" in GetWrite).
                        </div>
                    </div>
                    <div class="sb-cell">
                        <div style="font-family: var(--font-mono); font-size: 10px; letter-spacing: var(--tracking-label-wide); color: var(--color-fg-tertiary); text-transform: uppercase; margin-bottom: 12px;">Inverted (on brand-white)</div>
                        <div style="font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.06em; color: var(--color-fg-tertiary); line-height: 1.9;">
                            Use <em style="color: var(--color-fg-primary); font-style: normal;">fg-inv-*</em> tokens — same roles, same WCAG tiers, calibrated against brand-white.<br>
                            See <em style="color: var(--color-fg-primary); font-style: normal;">Foundations / Colors / Light surface</em>.
                        </div>
                    </div>
                </div>
            </section>
        </div>
    `,
};
