export default {
    title: "Foundations/Font Weights",
};

const WEIGHTS = [
    {
        name: "Regular",
        css: "--font-weight-regular",
        tw: "font-normal",
        value: "400",
        role: "Body. Default reading weight. Mono labels.",
    },
    {
        name: "Medium",
        css: "--font-weight-medium",
        tw: "font-medium",
        value: "500",
        role: "Subtle emphasis. UI headings. Active states.",
    },
    {
        name: "Bold",
        css: "--font-weight-bold",
        tw: "font-bold",
        value: "700",
        role: "Wordmarks. Major headings. Strong emphasis.",
    },
];

export const All = {
    name: "All weights",
    render: () => `
        <div class="sb-canvas">
            <header class="sb-page-header">
                <div class="sb-eyebrow">
                    <span>Foundations · Font Weights</span>
                    <span>3 tokens</span>
                </div>
                <div class="sb-page-title">Three weights. No others — Plex offers more, we do not use them.</div>
            </header>

            <section class="sb-block">
                <div class="sb-section-label">Weight tokens</div>
                <div>
                    ${WEIGHTS.map(
                        (w) => `
                        <div class="sb-spec-row">
                            <div class="sb-spec-meta">
                                <span class="sb-spec-meta__name">${w.name}</span>
                                <span class="sb-spec-meta__detail">${w.css} · ${w.tw}</span>
                                <span class="sb-spec-meta__detail">${w.value}</span>
                                <span class="sb-spec-meta__detail">${w.role}</span>
                            </div>
                            <div class="sb-spec-sample" style="font-family: var(--font-sans); font-weight: ${w.value}; font-size: 28px;">
                                The quick brown fox jumps over the lazy dog.
                            </div>
                        </div>
                    `,
                    ).join("")}
                </div>
                <p class="sb-annotation">
                    Light (300) is intentionally not a token.<br>
                    <em>If you reach for a fourth weight, you are usually reaching for a different family — try Mono or Condensed instead.</em>
                </p>
            </section>
        </div>
    `,
};
