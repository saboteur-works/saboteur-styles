export default {
    title: "Foundations/Transitions",
};

const TRANSITIONS = [
    {
        name: "Fast",
        css: "--transition-fast",
        value: "150ms ease",
        role: "Color. Border. Opacity. Hover-state feedback.",
        cssTransition: "background 150ms ease, color 150ms ease, border-color 150ms ease",
    },
    {
        name: "Normal",
        css: "--transition-normal",
        value: "200ms ease",
        role: "Layout. Transform. Reveals. Anything that moves.",
        cssTransition: "transform 200ms ease, opacity 200ms ease",
    },
];

export const All = {
    name: "All transitions",
    render: () => `
        <div class="sb-canvas">
            <header class="sb-page-header">
                <div class="sb-eyebrow">
                    <span>Foundations · Transitions</span>
                    <span>2 tokens</span>
                </div>
                <div class="sb-page-title">Two timings. Color/opacity is fast; motion is normal.</div>
            </header>

            <section class="sb-block">
                <div class="sb-section-label">Transition tokens — hover to see</div>
                <div class="sb-grid-2">
                    ${TRANSITIONS.map(
                        (t) => `
                        <div class="sb-cell sb-token">
                            <button class="sb-trans-demo-${t.name.toLowerCase()}" style="
                                font-family: var(--font-mono);
                                font-size: 11px;
                                letter-spacing: var(--tracking-label-wide);
                                text-transform: uppercase;
                                color: var(--color-brand-white);
                                background: transparent;
                                border: 0.5px solid var(--color-brand-dim);
                                padding: 16px 24px;
                                cursor: pointer;
                                transition: ${t.cssTransition};
                                width: 100%;
                            "
                            onmouseenter="this.style.background='${t.name === "Fast" ? "var(--color-brand-red)" : "var(--color-brand-surface2)"}'; this.style.borderColor='var(--color-brand-red)'; ${t.name === "Normal" ? "this.style.transform='translateX(8px)';" : ""}"
                            onmouseleave="this.style.background='transparent'; this.style.borderColor='var(--color-brand-dim)'; ${t.name === "Normal" ? "this.style.transform='translateX(0)';" : ""}"
                            >Hover me — ${t.name}</button>
                            <div class="sb-token__name" style="margin-top: 8px;">${t.name}</div>
                            <div class="sb-token__value">${t.value}</div>
                            <div class="sb-token__var">${t.css}</div>
                            <div class="sb-token__role">${t.role}</div>
                        </div>
                    `,
                    ).join("")}
                </div>
                <p class="sb-annotation">
                    Easing is always plain <em>ease</em> — no custom cubic-beziers.<br>
                    <em>No "spring" or "bounce" — the system favors crisp, deliberate motion.</em>
                </p>
            </section>
        </div>
    `,
};
