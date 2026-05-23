export default {
    title: "Foundations/Letter Spacing",
};

const TRACKING = [
    {
        name: "Wordmark",
        css: "--tracking-wordmark",
        tw: "tracking-wordmark",
        value: "-0.04em",
        role: "Condensed wordmark at hero size.",
        sample: "SABOTEUR",
        family: "var(--font-display)",
        weight: 700,
        size: "60px",
    },
    {
        name: "Display",
        css: "--tracking-display",
        tw: "tracking-display",
        value: "-0.03em",
        role: "Display headings.",
        sample: "Display heading",
        family: "var(--font-display)",
        weight: 700,
        size: "32px",
    },
    {
        name: "Heading",
        css: "--tracking-heading",
        tw: "tracking-heading",
        value: "-0.02em",
        role: "h1-level sans headings.",
        sample: "Page heading",
        family: "var(--font-sans)",
        weight: 700,
        size: "24px",
    },
    {
        name: "Body",
        css: "--tracking-body",
        tw: "tracking-body",
        value: "0em",
        role: "Default body and UI.",
        sample: "Default body and UI text.",
        family: "var(--font-sans)",
        weight: 400,
        size: "14px",
    },
    {
        name: "Micro",
        css: "--tracking-micro",
        tw: "tracking-micro",
        value: "0.1em",
        role: "Small mono — metadata, versions, tiny technical labels.",
        sample: "v0.6 · pre-production",
        family: "var(--font-mono)",
        weight: 400,
        size: "11px",
    },
    {
        name: "Label",
        css: "--tracking-label",
        tw: "tracking-label",
        value: "0.14em",
        role: "Mono labels — standard.",
        sample: "ACTIVE NOW",
        family: "var(--font-mono)",
        weight: 400,
        size: "11px",
    },
    {
        name: "Label wide",
        css: "--tracking-label-wide",
        tw: "tracking-label-wide",
        value: "0.18em",
        role: "Mono descriptors.",
        sample: "CREATOR-FIRST SOFTWARE",
        family: "var(--font-mono)",
        weight: 400,
        size: "11px",
    },
    {
        name: "Label XL",
        css: "--tracking-label-xl",
        tw: "tracking-label-xl",
        value: "0.22em",
        role: "Mono hero descriptors. Eyebrows on top of brand marks.",
        sample: "INDEPENDENT MUSIC DISCOVERY",
        family: "var(--font-mono)",
        weight: 400,
        size: "10px",
    },
];

export const All = {
    name: "All tracking values",
    render: () => `
        <div class="sb-canvas">
            <header class="sb-page-header">
                <div class="sb-eyebrow">
                    <span>Foundations · Letter Spacing</span>
                    <span>8 tokens</span>
                </div>
                <div class="sb-page-title">Tracking is bound to family — never picked freely.</div>
            </header>

            <section class="sb-block">
                <div class="sb-section-label">Tracking tokens</div>
                <div>
                    ${TRACKING.map(
                        (t) => `
                        <div class="sb-spec-row">
                            <div class="sb-spec-meta">
                                <span class="sb-spec-meta__name">${t.name}</span>
                                <span class="sb-spec-meta__detail">${t.css} · ${t.tw}</span>
                                <span class="sb-spec-meta__detail">${t.value}</span>
                                <span class="sb-spec-meta__detail">${t.role}</span>
                            </div>
                            <div class="sb-spec-sample" style="font-family: ${t.family}; font-weight: ${t.weight}; font-size: ${t.size}; letter-spacing: ${t.value}; ${t.tw.startsWith("tracking-label") || t.tw === "tracking-micro" ? "text-transform: uppercase; color: var(--color-fg-tertiary);" : ""}">${t.sample}</div>
                        </div>
                    `,
                    ).join("")}
                </div>
                <p class="sb-annotation">
                    Negative tracking belongs to Plex Condensed at large sizes.<br>
                    Zero tracking belongs to Plex Sans at all sizes.<br>
                    <em>Positive tracking (0.10em+) belongs to Plex Mono — never to Plex Sans or Condensed.</em>
                </p>
            </section>
        </div>
    `,
};
