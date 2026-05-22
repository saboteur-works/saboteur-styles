export default {
    title: "Examples/Brand System/Decision Log",
};

const ENTRIES = [
    {
        v: "v0.1",
        note: "Initial directions. Three type concepts. Sub-brand slash system. IBM Plex family selected.",
    },
    {
        v: "v0.2",
        note: "Direction 02 selected. Mono descriptor added. <em>研究所 (labs) and 製作所 (works) confirmed.</em>",
    },
    {
        v: "v0.3",
        note: "Descriptor Variant C locked (ruled separator). Avatar system defined.",
    },
    {
        v: "v0.4",
        note: "<em>Signal red #D44040 locked brand-wide.</em> Red in bar only. Four color tokens defined.",
    },
    {
        v: "v0.5",
        note: "Sub-brand sizing corrected. <em>SAB/labs and SAB/works equal at 40px / −0.02em.</em>",
    },
    {
        v: "v0.6",
        note: "Avatar system locked: parent outlined white, labs outlined red, works red fill. <em>OffBeat-FM and GetWrite product identities established.</em> IBM Plex Serif added as fifth type token for GetWrite editor surface only.",
    },
];

export const Log = {
    name: "Decision log",
    render: () => `
        <div class="sb-canvas">
            <header class="sb-page-header">
                <div class="sb-eyebrow">
                    <span>Brand System · Decision Log</span>
                    <span>v0.1 → v0.6</span>
                </div>
                <div class="sb-page-title">What changed, and when. Decisions are locked at each version.</div>
            </header>

            <section class="sb-block">
                <div class="sb-section-label">13 — Decision log</div>
                <div style="display: flex; flex-direction: column; gap: 2px;">
                    ${ENTRIES.map(
                        (e) => `
                        <div class="sb-cell" style="padding: 16px 28px; display: flex; gap: 28px; align-items: baseline;">
                            <span style="font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.16em; color: var(--color-brand-red); width: 48px; flex-shrink: 0;">${e.v}</span>
                            <span style="font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.06em; color: var(--color-brand-mid); line-height: 1.7;">${e.note.replace(/<em>/g, '<em style="color: var(--color-brand-white); font-style: normal;">')}</span>
                        </div>
                    `,
                    ).join("")}
                </div>
            </section>

            <footer class="sb-page-footer">
                <span>Saboteur LLC — Pre-production</span>
                <span>Full Brand System v0.6</span>
            </footer>
        </div>
    `,
};
