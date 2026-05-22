export default {
    title: "Examples/Brand System/System Rules",
};

const RULES = [
    {
        context: "Full mark",
        body: 'All three tiers. Hero, landing, print, email.<br><em>Minimum width: ~300px.</em>',
    },
    {
        context: "Reduced mark",
        body: 'Wordmark + Japanese only. Small nav, footers.<br><em>Below ~160px wide.</em>',
    },
    {
        context: "Sub-brand context",
        body: 'SAB/labs and SAB/works replace the primary mark in their own product contexts.<br><em>Never stack both sub-brands with the parent.</em>',
    },
    {
        context: "Product marks",
        body: 'OffBeat-FM and GetWrite marks replace the parent mark within their products. Parent appears in footers and about pages only.<br><em>Products are siblings, not children.</em>',
    },
    {
        context: "Red — universal rule",
        body: 'Marks structure, identity, and active state.<br><em>Never body text. Never decorative fill. Never arbitrary accent.</em>',
    },
    {
        context: "Type roles",
        body: 'Condensed: wordmarks only. Sans: UI and body. Mono: technical labels. Serif: GetWrite editor surface only.<br><em>Never mix within the same element.</em>',
    },
    {
        context: "Text colors",
        body: 'Every <em>color:</em> on a dark surface uses one of four fg-* tokens (primary, secondary, tertiary, faint). brand-mid / brand-dim / brand-rule are structural — borders, swatches, dividers.<br><em>fg-faint (3.5:1) is AA Large only — never at body sizes.</em>',
    },
    {
        context: "Inverted surfaces",
        body: 'Saboteur is dark-first. The inverted mark on brand-white uses brand-black for text.<br><em>A full inverted text scale is not yet defined — pending a future iteration.</em>',
    },
];

export const All = {
    name: "System usage rules",
    render: () => `
        <div class="sb-canvas">
            <header class="sb-page-header">
                <div class="sb-eyebrow">
                    <span>Brand System · System Rules</span>
                    <span>Universal — applies to every product</span>
                </div>
                <div class="sb-page-title">When, where, and at what size each mark appears.</div>
            </header>

            <section class="sb-block">
                <div class="sb-section-label">11 — System usage rules</div>
                <div class="sb-grid-2">
                    ${RULES.map(
                        (r) => `
                        <div class="sb-cell">
                            <div style="font-family: var(--font-mono); font-size: 10px; letter-spacing: var(--tracking-label-wide); color: var(--color-fg-tertiary); text-transform: uppercase; margin-bottom: 12px;">${r.context}</div>
                            <div style="font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.06em; color: var(--color-fg-tertiary); line-height: 1.9;">${r.body.replace(/<em>/g, '<em style="color: var(--color-fg-primary); font-style: normal;">')}</div>
                        </div>
                    `,
                    ).join("")}
                </div>
            </section>
        </div>
    `,
};
