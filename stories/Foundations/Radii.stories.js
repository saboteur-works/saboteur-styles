export default {
    title: "Foundations/Radii",
};

const RADII = [
    {
        name: "sm",
        css: "--radius-sm",
        tw: "rounded-sm",
        value: "3px",
        role: "Tags, chips, badges, swatches.",
    },
    {
        name: "md",
        css: "--radius-md",
        tw: "rounded-md",
        value: "5px",
        role: "Buttons, inputs.",
    },
    {
        name: "lg",
        css: "--radius-lg",
        tw: "rounded-lg",
        value: "8px",
        role: "Cards, panels.",
    },
    {
        name: "xl",
        css: "--radius-xl",
        tw: "rounded-xl",
        value: "12px",
        role: "Modals, large containers.",
    },
];

export const All = {
    name: "All radii",
    render: () => `
        <div class="sb-canvas">
            <header class="sb-page-header">
                <div class="sb-eyebrow">
                    <span>Foundations · Radii</span>
                    <span>4 tokens</span>
                </div>
                <div class="sb-page-title">Radii bind to element type. Don't mix scales within one surface.</div>
            </header>

            <section class="sb-block">
                <div class="sb-section-label">Radius tokens</div>
                <div class="sb-grid-4">
                    ${RADII.map(
                        (r) => `
                        <div class="sb-cell sb-token">
                            <div style="width: 80px; height: 80px; background: var(--color-brand-surface2); border: 0.5px solid var(--color-brand-dim); border-radius: ${r.value};"></div>
                            <div class="sb-token__name">${r.name}</div>
                            <div class="sb-token__value">${r.value}</div>
                            <div class="sb-token__var">${r.css}</div>
                            <div class="sb-token__var">${r.tw}</div>
                            <div class="sb-token__role">${r.role}</div>
                        </div>
                    `,
                    ).join("")}
                </div>
                <p class="sb-annotation">
                    Avatars are circular (50%) — they are not part of this scale.<br>
                    <em>Pill shapes (border-radius: 9999px) are not part of the system.</em> Use sm or md instead.
                </p>
            </section>
        </div>
    `,
};
