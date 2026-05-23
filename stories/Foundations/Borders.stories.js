export default {
    title: "Foundations/Borders",
};

const BORDERS = [
    {
        name: "Hairline",
        css: "--border-width-hairline",
        tw: "border-hairline",
        value: "0.5px",
        role: "Default UI borders. Dividers between dark cells.",
        color: "var(--color-brand-rule)",
    },
    {
        name: "Thin",
        css: "--border-width-thin",
        tw: "border-thin",
        value: "1px",
        role: "Emphasized borders. Annotation left-rules.",
        color: "var(--color-brand-dim)",
    },
    {
        name: "Bar",
        css: "--border-width-bar",
        tw: "border-bar",
        value: "3px",
        role: "Sub-brand mark left bars (SAB/labs, SAB/works at 40px).",
        color: "var(--color-brand-red)",
    },
    {
        name: "Mark",
        css: "--border-width-mark",
        tw: "border-mark",
        value: "4px",
        role: "Primary parent mark and product mark left bars (hero sizes).",
        color: "var(--color-brand-red)",
    },
];

export const All = {
    name: "All border widths",
    render: () => `
        <div class="sb-canvas">
            <header class="sb-page-header">
                <div class="sb-eyebrow">
                    <span>Foundations · Borders</span>
                    <span>4 widths</span>
                </div>
                <div class="sb-page-title">Border width carries semantic weight. The bar is identity.</div>
            </header>

            <section class="sb-block">
                <div class="sb-section-label">Border tokens</div>
                <div class="sb-grid-2">
                    ${BORDERS.map(
                        (b) => `
                        <div class="sb-cell sb-token">
                            <div style="height: 80px; display: flex; align-items: center;">
                                <div style="height: 60px; border-left: ${b.value} solid ${b.color}; padding-left: 16px; display: flex; flex-direction: column; justify-content: center; gap: 4px;">
                                    <div style="font-family: var(--font-display); font-weight: 700; font-size: 18px; color: var(--color-fg-primary); letter-spacing: var(--tracking-heading);">Anchor</div>
                                    <div style="font-family: var(--font-mono); font-size: 9px; letter-spacing: 0.18em; color: var(--color-fg-tertiary); text-transform: uppercase;">${b.value} bar</div>
                                </div>
                            </div>
                            <div class="sb-token__name">${b.name}</div>
                            <div class="sb-token__value">${b.value}</div>
                            <div class="sb-token__var">${b.css}</div>
                            <div class="sb-token__var">${b.tw}</div>
                            <div class="sb-token__role">${b.role}</div>
                        </div>
                    `,
                    ).join("")}
                </div>
                <p class="sb-annotation">
                    The 4px red bar is the parent mark anchor.<br>
                    <em>The 3px red bar belongs to sub-brands; the bar gets thinner as the mark gets smaller — never the other way around.</em>
                </p>
            </section>
        </div>
    `,
};
