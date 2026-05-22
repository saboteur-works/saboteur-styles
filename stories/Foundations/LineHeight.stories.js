export default {
    title: "Foundations/Line Height",
};

const LEADING = [
    {
        name: "Tight",
        css: "--leading-tight",
        tw: "leading-tight",
        value: "1.05",
        role: "Hero / display headings.",
        sample: "Local-first writing studio for authors.",
        size: "32px",
        family: "var(--font-display)",
        weight: 700,
    },
    {
        name: "Snug",
        css: "--leading-snug",
        tw: "leading-snug",
        value: "1.3",
        role: "h1 / h2.",
        sample: "Tools for authors who own their process and publish on their own terms.",
        size: "20px",
        family: "var(--font-sans)",
        weight: 700,
    },
    {
        name: "Normal",
        css: "--leading-normal",
        tw: "leading-normal",
        value: "1.6",
        role: "UI body. h3.",
        sample: "Independent music discovery — pre-algorithm, analog warmth against streaming homogeneity. The kind of radio you used to find by accident.",
        size: "13px",
        family: "var(--font-sans)",
        weight: 400,
    },
    {
        name: "Relaxed",
        css: "--leading-relaxed",
        tw: "leading-relaxed",
        value: "1.8",
        role: "Small body. Descriptions. Annotations.",
        sample: "Annotations and longer-form descriptions get more space between lines. Read this several times — it should feel comfortable on the eye even at small sizes.",
        size: "12px",
        family: "var(--font-mono)",
        weight: 400,
    },
    {
        name: "Editorial",
        css: "--leading-editorial",
        tw: "leading-editorial",
        value: "2",
        role: "Wide reading mode (GetWrite editor surface, longform paragraphs).",
        sample: "The rain had been falling for three days straight by the time the lights came back on in the lower corridor — three days during which nothing else moved. Editorial leading is reserved for sustained reading.",
        size: "14px",
        family: "var(--font-serif)",
        weight: 400,
    },
];

export const All = {
    name: "All leadings",
    render: () => `
        <div class="sb-canvas">
            <header class="sb-page-header">
                <div class="sb-eyebrow">
                    <span>Foundations · Line Height</span>
                    <span>5 tokens</span>
                </div>
                <div class="sb-page-title">Leading shrinks as size grows. Editorial is the writer's surface only.</div>
            </header>

            <section class="sb-block">
                <div class="sb-section-label">Leading tokens</div>
                <div>
                    ${LEADING.map(
                        (l) => `
                        <div class="sb-spec-row">
                            <div class="sb-spec-meta">
                                <span class="sb-spec-meta__name">${l.name}</span>
                                <span class="sb-spec-meta__detail">${l.css} · ${l.tw}</span>
                                <span class="sb-spec-meta__detail">${l.value}</span>
                                <span class="sb-spec-meta__detail">${l.role}</span>
                            </div>
                            <div class="sb-spec-sample" style="font-family: ${l.family}; font-weight: ${l.weight}; font-size: ${l.size}; line-height: ${l.value}; max-width: 480px;">${l.sample}</div>
                        </div>
                    `,
                    ).join("")}
                </div>
            </section>
        </div>
    `,
};
