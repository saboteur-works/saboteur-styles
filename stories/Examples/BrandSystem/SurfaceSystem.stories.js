export default {
    title: "Examples/Brand System/GetWrite Surface System",
};

const RULES = [
    {
        context: "Editor surface",
        body: 'Warm paper #F0EDE6 (light) · Near-black #1C1C1A (dark).<br><em style="color: var(--color-fg-primary); font-style: normal;">Always warmer than the surrounding chrome.</em>',
    },
    {
        context: "UI chrome",
        body: 'System black/white. IBM Plex Sans for all navigation and labels.<br><em style="color: var(--color-fg-primary); font-style: normal;">Never serif outside the editor surface.</em>',
    },
    {
        context: "Editor typography",
        body: 'IBM Plex Serif as default editor font. User may change.<br><em style="color: var(--color-fg-primary); font-style: normal;">Brand chrome stays IBM Plex Sans regardless.</em>',
    },
    {
        context: "Cursor",
        body: 'Signal red (#D44040). The most intimate use of the brand color — marks exactly where the writer is.<br><em style="color: var(--color-fg-primary); font-style: normal;">Appears nowhere else on the editor surface.</em>',
    },
];

export const Rules = {
    name: "Surface rules",
    render: () => `
        <div class="sb-canvas">
            <header class="sb-page-header">
                <div class="sb-eyebrow">
                    <span>Brand System · GetWrite</span>
                    <span>Surface system</span>
                </div>
                <div class="sb-page-title">The writing surface is warmer than the chrome around it.</div>
            </header>

            <section class="sb-block">
                <div class="sb-section-label">10 — GetWrite surface system</div>
                <div class="sb-grid-2">
                    ${RULES.map(
                        (r) => `
                        <div class="sb-cell">
                            <div style="font-family: var(--font-mono); font-size: 10px; letter-spacing: var(--tracking-label-wide); color: var(--color-fg-tertiary); text-transform: uppercase; margin-bottom: 12px;">${r.context}</div>
                            <div style="font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.06em; color: var(--color-fg-tertiary); line-height: 1.9;">${r.body}</div>
                        </div>
                    `,
                    ).join("")}
                </div>
            </section>

            <section class="sb-block">
                <div class="sb-section-label">Live demo — editor surface vs chrome</div>
                <div style="display: grid; grid-template-columns: 200px 1fr; gap: 2px;">
                    <div class="sb-cell" style="padding: 32px 24px;">
                        <div style="font-family: var(--font-mono); font-size: 10px; letter-spacing: var(--tracking-label-wide); color: var(--color-fg-tertiary); text-transform: uppercase; margin-bottom: 16px;">Resource tree</div>
                        <div style="font-family: var(--font-sans); font-size: 13px; line-height: 2; color: var(--color-fg-tertiary);">
                            chapter-01.md<br>
                            chapter-02.md<br>
                            <span style="color: var(--color-fg-primary); border-left: 2px solid var(--color-brand-red); padding-left: 8px; margin-left: -10px;">chapter-03.md</span><br>
                            notes.md
                        </div>
                    </div>
                    <div style="background: #f0ede6; padding: 56px 64px; color: #1a1916;">
                        <div style="font-family: var(--font-serif); font-weight: 700; font-size: 22px; margin-bottom: 24px; color: var(--color-brand-red);">Chapter 3</div>
                        <div style="font-family: var(--font-serif); font-size: 17px; line-height: var(--leading-editorial); max-width: 56ch;">
                            The rain had been falling for three days straight by the time the lights came back on in the lower corridor. The hum returned first — that low, almost-unhearable register that only exists when something electrical is alive nearby<span style="background: var(--color-brand-red); display: inline-block; width: 2px; height: 22px; vertical-align: middle; margin-left: 1px; animation: sb-blink 1s steps(1) infinite;"></span>
                        </div>
                    </div>
                </div>
                <style>@keyframes sb-blink { 50% { opacity: 0; } }</style>
                <p class="sb-annotation">
                    Chrome is brand-black/brand-mid. Editor surface is warm paper #F0EDE6 with IBM Plex Serif.<br>
                    <em>The red cursor is the only place Signal red appears on the writing surface.</em>
                </p>
            </section>
        </div>
    `,
};
