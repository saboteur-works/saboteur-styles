export default {
    title: "Examples/Brand System/Sub-Brands",
};

const SUBBRANDS = [
    {
        name: "SAB/labs",
        jp: "研究所",
        desc: "saboteur-labs · developer tools & knowledge",
        reading: "kenkyūjo",
        gloss: "研 study · 究 investigate · 所 place",
        meaning: "Research institute, laboratory.",
    },
    {
        name: "SAB/works",
        jp: "製作所",
        desc: "saboteur-works · creator & consumer products",
        reading: "seizakusho",
        gloss: "製 manufacture · 作 create · 所 place",
        meaning: "Production works, creative factory.",
    },
];

const subCard = (sb) => `
    <div class="sb-cell sb-cell--lg" style="display: flex; flex-direction: column;">
        <div class="sb-mark sb-mark--bar3" style="margin-bottom: 28px;">
            <span style="font-family: var(--font-display); font-weight: 700; font-size: 40px; letter-spacing: var(--tracking-heading); line-height: 1; color: var(--color-fg-primary);">${sb.name}</span>
            <span style="font-family: var(--font-sans); font-weight: 700; font-size: 16px; letter-spacing: var(--tracking-label); line-height: 1; color: var(--color-fg-primary);">${sb.jp}</span>
            <span style="font-family: var(--font-mono); font-size: 9px; letter-spacing: var(--tracking-label-wide); color: var(--color-fg-tertiary); border-top: 0.5px solid var(--color-brand-dim); padding-top: 8px; margin-top: 6px;">${sb.desc}</span>
        </div>
        <div style="font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.08em; color: var(--color-fg-tertiary); line-height: 2; margin-top: auto;">
            <span style="color: var(--color-fg-tertiary); display: block; font-size: 11px; margin-bottom: 2px;">${sb.reading}</span>
            ${sb.gloss}<br>
            ${sb.meaning}
        </div>
    </div>
`;

export const System = {
    name: "Sub-brand system",
    render: () => `
        <div class="sb-canvas">
            <header class="sb-page-header">
                <div class="sb-eyebrow">
                    <span>Brand System · Sub-Brands</span>
                    <span>SAB/labs · SAB/works</span>
                </div>
                <div class="sb-page-title">Equal hierarchy. The Japanese carries the differentiation.</div>
            </header>

            <section class="sb-block">
                <div class="sb-section-label">03 — Sub-brand system</div>
                <div class="sb-grid-2">${SUBBRANDS.map(subCard).join("")}</div>
                <p class="sb-annotation">
                    Both at identical size (40px / −0.02em). Neither implies hierarchy.<br>
                    <em>The Japanese characters carry all differentiation.</em><br>
                    Sub-brands replace the parent mark in their own product contexts —
                    they never stack with it.
                </p>
            </section>
        </div>
    `,
};
