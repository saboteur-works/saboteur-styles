export default {
    title: "Foundations/Typography",
};

const FAMILIES = [
    {
        name: "Display",
        css: "--font-display",
        tw: "font-display",
        family: "IBM Plex Sans Condensed",
        role: "Wordmarks. Major headings. Never UI labels.",
        sample: "SABOTEUR",
        sampleStyle:
            "font-family: var(--font-display); font-weight: 700; font-size: 44px; letter-spacing: var(--tracking-wordmark);",
    },
    {
        name: "Sans",
        css: "--font-sans",
        tw: "font-sans",
        family: "IBM Plex Sans",
        role: "UI. Body. Navigation. The default voice of every product.",
        sample: "Your workspace, your rules.",
        sampleStyle:
            "font-family: var(--font-sans); font-weight: 700; font-size: 16px;",
    },
    {
        name: "Mono",
        css: "--font-mono",
        tw: "font-mono",
        family: "IBM Plex Mono",
        role: "Technical labels. Descriptors. Metadata. Eyebrows.",
        sample: "CREATOR-FIRST SOFTWARE",
        sampleStyle:
            "font-family: var(--font-mono); font-weight: 400; font-size: 12px; letter-spacing: var(--tracking-label-wide); color: var(--color-fg-tertiary);",
    },
    {
        name: "Serif",
        css: "--font-serif",
        tw: "font-serif",
        family: "IBM Plex Serif",
        role: "GetWrite editor surface ONLY. Never elsewhere — never marks, nav, or chrome.",
        sample: "The rain had been falling for three days straight.",
        sampleStyle:
            "font-family: var(--font-serif); font-style: italic; font-size: 16px; line-height: 1.7; color: var(--color-fg-tertiary);",
    },
];

const row = (f) => `
    <div class="sb-spec-row">
        <div class="sb-spec-meta">
            <span class="sb-spec-meta__name">${f.name}</span>
            <span class="sb-spec-meta__detail">${f.family}</span>
            <span class="sb-spec-meta__detail">${f.css} · ${f.tw}</span>
            <span class="sb-spec-meta__detail">${f.role}</span>
        </div>
        <div class="sb-spec-sample" style="${f.sampleStyle}">${f.sample}</div>
    </div>
`;

export const Families = {
    name: "Type families",
    render: () => `
        <div class="sb-canvas">
            <header class="sb-page-header">
                <div class="sb-eyebrow">
                    <span>Foundations · Typography</span>
                    <span>4 families</span>
                </div>
                <div class="sb-page-title">IBM Plex — Condensed, Sans, Mono, Serif.</div>
            </header>

            <section class="sb-block">
                <div class="sb-section-label">01 — Family tokens</div>
                <div>${FAMILIES.map(row).join("")}</div>
                <p class="sb-annotation">
                    Type roles are non-overlapping.<br>
                    <em>Condensed for wordmarks. Sans for UI. Mono for labels. Serif for the GetWrite editor surface only.</em><br>
                    Never mix two families within a single element.
                </p>
            </section>
        </div>
    `,
};

const HEADINGS = [
    {
        label: "Hero / Display",
        spec: "Plex Sans Condensed · 700 · tracking-wordmark · leading-tight",
        sample: "SABOTEUR",
        style: "font-family: var(--font-display); font-weight: 700; font-size: 88px; letter-spacing: var(--tracking-wordmark); line-height: var(--leading-tight);",
    },
    {
        label: "Display heading",
        spec: "Plex Sans Condensed · 700 · tracking-display · leading-snug",
        sample: "Local-first writing studio.",
        style: "font-family: var(--font-display); font-weight: 700; font-size: 44px; letter-spacing: var(--tracking-display); line-height: var(--leading-snug);",
    },
    {
        label: "h1",
        spec: "Plex Sans · 700 · tracking-heading · leading-snug",
        sample: "Tools for authors who own their process.",
        style: "font-family: var(--font-sans); font-weight: 700; font-size: 28px; letter-spacing: var(--tracking-heading); line-height: var(--leading-snug);",
    },
    {
        label: "h2",
        spec: "Plex Sans · 700 · tracking-body · leading-snug",
        sample: "Your workspace, your rules.",
        style: "font-family: var(--font-sans); font-weight: 700; font-size: 20px; line-height: var(--leading-snug);",
    },
    {
        label: "h3 / UI heading",
        spec: "Plex Sans · 500 · tracking-body · leading-normal",
        sample: "Recently played",
        style: "font-family: var(--font-sans); font-weight: 500; font-size: 16px; line-height: var(--leading-normal);",
    },
    {
        label: "Body",
        spec: "Plex Sans · 400 · tracking-body · leading-normal",
        sample: "Independent music discovery, pre-algorithm, analog warmth against streaming homogeneity.",
        style: "font-family: var(--font-sans); font-weight: 400; font-size: 14px; line-height: var(--leading-normal); color: var(--color-fg-tertiary);",
    },
    {
        label: "Label / eyebrow",
        spec: "Plex Mono · 400 · tracking-label-wide · uppercase",
        sample: "CREATOR-FIRST SOFTWARE",
        style: "font-family: var(--font-mono); font-weight: 400; font-size: 11px; letter-spacing: var(--tracking-label-wide); text-transform: uppercase; color: var(--color-fg-tertiary);",
    },
    {
        label: "Micro / metadata",
        spec: "Plex Mono · 400 · tracking-micro",
        sample: "saboteur-labs · v0.6",
        style: "font-family: var(--font-mono); font-weight: 400; font-size: 10px; letter-spacing: var(--tracking-micro); color: var(--color-fg-tertiary);",
    },
];

export const Scale = {
    name: "Type scale",
    render: () => `
        <div class="sb-canvas">
            <header class="sb-page-header">
                <div class="sb-eyebrow">
                    <span>Foundations · Typography · Scale</span>
                    <span>Reference combinations</span>
                </div>
                <div class="sb-page-title">Canonical pairings of family, weight, tracking, and leading.</div>
            </header>

            <section class="sb-block">
                <div class="sb-section-label">Type scale</div>
                <div>
                    ${HEADINGS.map(
                        (h) => `
                        <div class="sb-spec-row">
                            <div class="sb-spec-meta">
                                <span class="sb-spec-meta__name">${h.label}</span>
                                <span class="sb-spec-meta__detail">${h.spec}</span>
                            </div>
                            <div class="sb-spec-sample" style="${h.style}">${h.sample}</div>
                        </div>
                    `,
                    ).join("")}
                </div>
                <p class="sb-annotation">
                    These pairings are not the only valid ones, but they are the
                    canonical ones.<br>
                    <em>If a product needs a new pairing, derive it from these tokens — never invent a new family or weight.</em>
                </p>
            </section>
        </div>
    `,
};
