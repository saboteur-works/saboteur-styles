export default {
    title: "Examples/Brand System/Color Tempo",
};

export const ProductTempos = {
    name: "OffBeat-FM vs GetWrite",
    render: () => `
        <div class="sb-canvas">
            <header class="sb-page-header">
                <div class="sb-eyebrow">
                    <span>Brand System · Color Tempo</span>
                    <span>Same token · Different tempos</span>
                </div>
                <div class="sb-page-title">Red carries different rhythms in OffBeat-FM and GetWrite.</div>
            </header>

            <section class="sb-block">
                <div class="sb-section-label">08 — Color tempo</div>
                <div class="sb-grid-2">
                    <div class="sb-cell">
                        <div style="font-family: var(--font-mono); font-size: 10px; letter-spacing: var(--tracking-label-wide); color: var(--color-brand-red); text-transform: uppercase; margin-bottom: 4px;">OffBeat-FM</div>
                        <div style="font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.1em; color: var(--color-fg-tertiary); margin-bottom: 16px;">Higher frequency · Red is present and active</div>
                        <div style="font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.06em; color: var(--color-fg-tertiary); line-height: 2;">
                            FM suffix (always red)<br>
                            Active nav state<br>
                            Primary CTA fill<br>
                            Track card left-border stripe<br>
                            Artist card left-border accent<br>
                            <em style="color: var(--color-fg-primary); font-style: normal;">Active / selected genre tags</em>
                        </div>
                    </div>
                    <div class="sb-cell">
                        <div style="font-family: var(--font-mono); font-size: 10px; letter-spacing: var(--tracking-label-wide); color: var(--color-fg-tertiary); text-transform: uppercase; margin-bottom: 4px;">GetWrite</div>
                        <div style="font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.1em; color: var(--color-fg-tertiary); margin-bottom: 16px;">Lower frequency · Red marks position, not action</div>
                        <div style="font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.06em; color: var(--color-fg-tertiary); line-height: 2;">
                            Active file in resource tree<br>
                            Active tab underline<br>
                            Canonical revision badge<br>
                            Text cursor in editor<br>
                            Chapter heading in editor<br>
                            <em style="color: var(--color-fg-primary); font-style: normal;">Active metadata tags</em>
                        </div>
                    </div>
                </div>
                <p class="sb-annotation">
                    Same token (#D44040), different tempos.<br>
                    OffBeat-FM: red signals energy and discovery — it moves.<br>
                    <em>GetWrite: red marks where you are — the cursor, the canonical version, the active file. It is precise, not loud.</em>
                </p>
            </section>
        </div>
    `,
};
