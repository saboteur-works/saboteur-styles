export default {
    title: "Examples/UI Primitives/Cards",
};

export const Variants = {
    name: "Card variants",
    render: () => `
        <div class="sb-canvas">
            <header class="sb-page-header">
                <div class="sb-eyebrow">
                    <span>UI Primitives · Cards</span>
                    <span>Surface tokens · radius-lg</span>
                </div>
                <div class="sb-page-title">Three card types. All on brand-surface with hairline borders.</div>
            </header>

            <section class="sb-block">
                <div class="sb-section-label">Plain card</div>
                <div style="background: var(--color-brand-surface); border: var(--border-width-hairline) solid var(--color-brand-rule); border-radius: var(--radius-lg); padding: 32px; max-width: 480px;">
                    <div style="font-family: var(--font-mono); font-size: 10px; letter-spacing: var(--tracking-label-wide); color: var(--color-fg-tertiary); text-transform: uppercase; margin-bottom: 12px;">RELEASE · 2026</div>
                    <div style="font-family: var(--font-display); font-weight: 700; font-size: 24px; color: var(--color-fg-primary); margin-bottom: 8px; letter-spacing: var(--tracking-heading);">Local-first writing studio</div>
                    <div style="font-family: var(--font-sans); font-size: 14px; color: var(--color-fg-tertiary); line-height: var(--leading-normal);">A writing environment that respects your files, your workflow, and your authorship. No telemetry. No lock-in.</div>
                </div>
            </section>

            <section class="sb-block">
                <div class="sb-section-label">Marked card — left bar</div>
                <div style="background: var(--color-brand-surface); border-radius: var(--radius-lg); border-left: var(--border-width-bar) solid var(--color-brand-red); padding: 32px; max-width: 480px;">
                    <div style="font-family: var(--font-mono); font-size: 10px; letter-spacing: var(--tracking-label-wide); color: var(--color-brand-red); text-transform: uppercase; margin-bottom: 12px;">CANONICAL REVISION</div>
                    <div style="font-family: var(--font-display); font-weight: 700; font-size: 22px; color: var(--color-fg-primary); margin-bottom: 8px; letter-spacing: var(--tracking-heading);">Chapter 03 — v0.14</div>
                    <div style="font-family: var(--font-sans); font-size: 13px; color: var(--color-fg-tertiary); line-height: var(--leading-normal);">Marked as canonical 12 minutes ago. Three earlier revisions exist; this one is the source of truth.</div>
                </div>
                <p class="sb-annotation">
                    The red left-bar repeats the parent-mark anchor at component scale.<br>
                    <em>Use it sparingly — it's the brand structural device.</em>
                </p>
            </section>

            <section class="sb-block">
                <div class="sb-section-label">Track card — OffBeat-FM</div>
                <div style="background: var(--color-brand-surface); border-radius: var(--radius-lg); border-left: var(--border-width-bar) solid var(--color-brand-red); padding: 20px 24px; max-width: 480px; display: flex; align-items: center; gap: 20px;">
                    <div style="width: 56px; height: 56px; border-radius: var(--radius-sm); background: var(--color-brand-surface2); flex-shrink: 0; display: flex; align-items: center; justify-content: center; font-family: var(--font-mono); font-size: 9px; letter-spacing: 0.18em; color: var(--color-fg-tertiary);">COVER</div>
                    <div style="flex: 1; min-width: 0;">
                        <div style="font-family: var(--font-sans); font-weight: 700; font-size: 14px; color: var(--color-fg-primary); margin-bottom: 2px;">Halleluwah</div>
                        <div style="font-family: var(--font-sans); font-size: 13px; color: var(--color-fg-tertiary);">Can — Tago Mago — 1971</div>
                    </div>
                    <div style="font-family: var(--font-mono); font-size: 11px; letter-spacing: var(--tracking-label); color: var(--color-fg-tertiary);">18:32</div>
                </div>
            </section>
        </div>
    `,
};

export const Grid = {
    name: "Card grid",
    render: () => {
        const items = [
            { tag: "INTERVIEW", title: "Aoife O'Donovan on the loneliness of touring solo", meta: "12 min read" },
            { tag: "MIXTAPE", title: "Quiet places — Side B", meta: "47 min" },
            { tag: "REVIEW", title: "Fred again.. — actual life (album review)", meta: "8 min read" },
            { tag: "ESSAY", title: "Against the algorithm: why playlists are killing radio", meta: "22 min read" },
        ];
        return `
            <div class="sb-canvas">
                <header class="sb-page-header">
                    <div class="sb-eyebrow">
                        <span>UI Primitives · Cards · Grid</span>
                        <span>2-up · gap-2 (8px)</span>
                    </div>
                    <div class="sb-page-title">A common 2-column card grid.</div>
                </header>

                <section class="sb-block">
                    <div class="sb-section-label">Editorial grid</div>
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px;">
                        ${items
                            .map(
                                (i) => `
                            <div style="background: var(--color-brand-surface); border-radius: var(--radius-lg); padding: 28px 28px 24px;">
                                <div style="font-family: var(--font-mono); font-size: 10px; letter-spacing: var(--tracking-label-wide); color: var(--color-brand-red); text-transform: uppercase; margin-bottom: 16px;">${i.tag}</div>
                                <div style="font-family: var(--font-display); font-weight: 700; font-size: 20px; color: var(--color-fg-primary); letter-spacing: var(--tracking-heading); line-height: var(--leading-snug); margin-bottom: 16px;">${i.title}</div>
                                <div style="font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.1em; color: var(--color-fg-tertiary); text-transform: uppercase;">${i.meta}</div>
                            </div>
                        `,
                            )
                            .join("")}
                    </div>
                </section>
            </div>
        `;
    },
};
