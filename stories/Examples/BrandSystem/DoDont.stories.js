export default {
    title: "Examples/Brand System/Do — Don't",
};

const DOS = [
    "Use <em>red in the bar</em> as the structural anchor across all marks",
    "Keep <em>FM red</em> in OffBeat-FM regardless of background",
    "Use <em>warm paper surfaces</em> in GetWrite editor — never pure white",
    "Treat <em>products as siblings</em> — same DNA, distinct personalities",
    "Let <em>red frequency vary</em> by product — same token, different tempos",
    "Use <em>#F5F4F0</em> not #FFFFFF. Warmth is intentional throughout.",
];

const DONTS = [
    "<em>Don't use browser blue</em> for interactive elements — it has no place in this system",
    "<em>Don't use serif type</em> outside the GetWrite editor surface",
    "<em>Don't flood red</em> in GetWrite — it should feel like a marker, not a CTA",
    "<em>Don't use stock photography</em> that reads as 'music generally' for OffBeat-FM",
    "<em>Don't use gradients</em> as decoration — surfaces are flat",
    "<em>Don't center marks by default</em> — left-align is primary in all contexts",
];

const item = (text, emphasizeColor) => `
    <div style="font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.06em; color: var(--color-fg-tertiary); line-height: 1.7; padding-left: 14px; position: relative;">
        <span style="position: absolute; left: 0; color: var(--color-fg-tertiary);">—</span>
        ${text.replace(/<em>/g, `<em style="color: ${emphasizeColor}; font-style: normal;">`)}
    </div>
`;

export const All = {
    name: "Do / Don't",
    render: () => `
        <div class="sb-canvas">
            <header class="sb-page-header">
                <div class="sb-eyebrow">
                    <span>Brand System · Do — Don't</span>
                    <span>Locked decisions</span>
                </div>
                <div class="sb-page-title">Hard rules. Not preferences.</div>
            </header>

            <section class="sb-block">
                <div class="sb-section-label">12 — Do / Don't</div>
                <div class="sb-grid-2">
                    <div class="sb-cell" style="padding: 28px 32px;">
                        <div style="font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.2em; color: var(--color-brand-red); text-transform: uppercase; margin-bottom: 20px;">Do</div>
                        <div style="display: flex; flex-direction: column; gap: 10px;">
                            ${DOS.map((t) => item(t, "var(--color-brand-white)")).join("")}
                        </div>
                    </div>
                    <div class="sb-cell" style="padding: 28px 32px;">
                        <div style="font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.2em; color: var(--color-fg-tertiary); text-transform: uppercase; margin-bottom: 20px;">Don't</div>
                        <div style="display: flex; flex-direction: column; gap: 10px;">
                            ${DONTS.map((t) => item(t, "var(--color-fg-tertiary)")).join("")}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    `,
};
