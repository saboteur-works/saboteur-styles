export default {
    title: "Foundations/Spacing",
};

const STEPS = [
    { step: 1, px: 4 },
    { step: 2, px: 8 },
    { step: 3, px: 12 },
    { step: 4, px: 16 },
    { step: 5, px: 20 },
    { step: 6, px: 24 },
    { step: 8, px: 32 },
    { step: 10, px: 40 },
    { step: 12, px: 48 },
    { step: 16, px: 64 },
    { step: 20, px: 80 },
];

export const Scale = {
    name: "Spacing scale",
    render: () => `
        <div class="sb-canvas">
            <header class="sb-page-header">
                <div class="sb-eyebrow">
                    <span>Foundations · Spacing</span>
                    <span>4px base · 11 steps</span>
                </div>
                <div class="sb-page-title">All spacing is a multiple of 4px. No exceptions.</div>
            </header>

            <section class="sb-block">
                <div class="sb-section-label">Scale</div>
                <div>
                    ${STEPS.map(
                        (s) => `
                        <div class="sb-spec-row">
                            <div class="sb-spec-meta">
                                <span class="sb-spec-meta__name">Step ${s.step}</span>
                                <span class="sb-spec-meta__detail">--spacing-${s.step}</span>
                                <span class="sb-spec-meta__detail">p-${s.step} · m-${s.step} · gap-${s.step}</span>
                                <span class="sb-spec-meta__detail">${s.px}px</span>
                            </div>
                            <div class="sb-spec-sample" style="display: flex; align-items: center; gap: 12px;">
                                <div style="height: 24px; width: ${s.px}px; background: var(--color-brand-red);"></div>
                                <span style="font-family: var(--font-mono); font-size: 10px; color: var(--color-fg-tertiary); letter-spacing: 0.1em;">${s.px}px</span>
                            </div>
                        </div>
                    `,
                    ).join("")}
                </div>
                <p class="sb-annotation">
                    Step 7, 9, 11, etc. intentionally skip — they would invite arbitrary in-between values.<br>
                    <em>If a layout needs more than 80px, use multiples of step 20 (160, 240) rather than inventing new steps.</em>
                </p>
            </section>
        </div>
    `,
};

export const InContext = {
    name: "Common layout pairings",
    render: () => `
        <div class="sb-canvas">
            <header class="sb-page-header">
                <div class="sb-eyebrow">
                    <span>Foundations · Spacing · In context</span>
                    <span>Canonical groupings</span>
                </div>
                <div class="sb-page-title">How the scale composes in real layouts.</div>
            </header>

            <section class="sb-block">
                <div class="sb-section-label">Cell — padding 6 (24px)</div>
                <div class="sb-cell" style="border-left: 4px solid var(--color-brand-red);">
                    <div style="font-family: var(--font-sans); font-weight: 700; font-size: 18px; color: var(--color-fg-primary); margin-bottom: 8px;">Cell title</div>
                    <div style="font-family: var(--font-sans); font-size: 13px; color: var(--color-fg-tertiary); line-height: 1.6;">Body inside a cell, top margin 2 (8px) below title, container padding 6 (24px).</div>
                </div>
            </section>

            <section class="sb-block">
                <div class="sb-section-label">Card — padding 8 / 10 (32 / 40px)</div>
                <div class="sb-cell sb-cell--lg" style="border-left: 4px solid var(--color-brand-red);">
                    <div style="font-family: var(--font-display); font-weight: 700; font-size: 28px; color: var(--color-fg-primary); letter-spacing: var(--tracking-heading);">Card heading</div>
                    <div style="font-family: var(--font-sans); font-size: 14px; color: var(--color-fg-tertiary); line-height: 1.6; margin-top: 16px;">Larger cells use 40px horizontal padding. Inner items keep 4px-multiple gaps.</div>
                </div>
            </section>

            <section class="sb-block">
                <div class="sb-section-label">Page — section gaps 16 (64px) → 20 (80px)</div>
                <div style="font-family: var(--font-mono); font-size: 11px; color: var(--color-fg-tertiary); letter-spacing: 0.06em; line-height: 1.9;">
                    Between blocks within a section: step 12 (48px).<br>
                    Between sections: step 16 (64px) at small viewports, step 20 (80px) at large.<br>
                    Hero top padding: step 20 (80px).
                </div>
            </section>
        </div>
    `,
};
