export default {
    title: "Examples/Brand System/Primary Mark",
};

const heroMark = `
    <div class="sb-mark" style="border-left-width: var(--border-width-mark); padding-left: 24px;">
        <span style="font-family: var(--font-display); font-weight: 700; font-size: clamp(72px, 11vw, 108px); letter-spacing: var(--tracking-wordmark); line-height: var(--leading-tight); color: var(--color-brand-white);">SABOTEUR</span>
        <span style="font-family: var(--font-sans); font-weight: 700; font-size: clamp(24px, 3.8vw, 36px); letter-spacing: var(--tracking-label-wide); line-height: 1; color: var(--color-brand-white);">サボタージ員</span>
        <span style="font-family: var(--font-mono); font-size: 10px; letter-spacing: var(--tracking-label-xl); color: var(--color-brand-mid); border-top: var(--border-width-hairline) solid var(--color-brand-dim); padding-top: 10px; margin-top: 4px;">CREATOR-FIRST SOFTWARE — saboteur.works</span>
    </div>
`;

const smallMark = `
    <div class="sb-mark" style="border-left-width: var(--border-width-mark); padding-left: 24px;">
        <span style="font-family: var(--font-display); font-weight: 700; font-size: 32px; letter-spacing: var(--tracking-wordmark); line-height: 1; color: var(--color-brand-white);">SABOTEUR</span>
        <span style="font-family: var(--font-sans); font-weight: 700; font-size: 11px; letter-spacing: 0.12em; line-height: 1; color: var(--color-brand-white);">サボタージ員</span>
    </div>
`;

export const Hero = {
    name: "Hero",
    render: () => `
        <div class="sb-canvas">
            <header class="sb-page-header">
                <div class="sb-eyebrow">
                    <span>Brand System · Primary Mark</span>
                    <span>Hero size</span>
                </div>
                <div class="sb-page-title">The full three-tier parent mark.</div>
            </header>

            <section class="sb-block">
                <div class="sb-section-label">01 — Primary mark</div>
                ${heroMark}
                <p class="sb-annotation">
                    Vertical bar in Signal red (#D44040) is the structural anchor.<br>
                    Wordmark and Japanese at matched weight — neither element is subordinate.<br>
                    Mono descriptor as third tier: context, not identity.<br>
                    <em>IBM Plex Sans Condensed · IBM Plex Sans · IBM Plex Mono.</em>
                </p>
            </section>
        </div>
    `,
};

export const Reduced = {
    name: "Reduced",
    render: () => `
        <div class="sb-canvas">
            <header class="sb-page-header">
                <div class="sb-eyebrow">
                    <span>Brand System · Primary Mark</span>
                    <span>Reduced — small contexts</span>
                </div>
                <div class="sb-page-title">Wordmark + Japanese only. Below ~160px wide.</div>
            </header>

            <section class="sb-block">
                <div class="sb-section-label">Small mark</div>
                ${smallMark}
                <p class="sb-annotation">
                    Used in small nav, footers, favicons-as-mark contexts.<br>
                    <em>The mono descriptor is dropped — context is no longer needed when the mark is this small.</em>
                </p>
            </section>
        </div>
    `,
};
