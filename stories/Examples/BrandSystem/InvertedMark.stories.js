export default {
    title: "Examples/Brand System/Inverted Mark",
    parameters: {
        backgrounds: { default: "brand-white" },
    },
};

export const OnWhite = {
    name: "On white",
    render: () => `
        <div class="sb-canvas sb-canvas--light">
            <header class="sb-page-header">
                <div class="sb-eyebrow">
                    <span>Brand System · Inverted Mark</span>
                    <span>On brand-white #F5F4F0</span>
                </div>
                <div class="sb-page-title">The primary mark on a light surface.</div>
            </header>

            <section class="sb-block">
                <div class="sb-section-label">02 — Inverted</div>

                <div style="background: var(--color-brand-white); padding: 48px 40px; display: inline-block;">
                    <div class="sb-mark">
                        <span style="font-family: var(--font-display); font-weight: 700; font-size: clamp(72px, 11vw, 108px); letter-spacing: var(--tracking-wordmark); line-height: var(--leading-tight); color: var(--color-fg-inv-primary);">SABOTEUR</span>
                        <span style="font-family: var(--font-sans); font-weight: 700; font-size: clamp(24px, 3.8vw, 36px); letter-spacing: var(--tracking-label-wide); line-height: 1; color: var(--color-fg-inv-primary);">サボタージ員</span>
                        <span style="font-family: var(--font-mono); font-size: 10px; letter-spacing: var(--tracking-label-xl); color: var(--color-fg-inv-tertiary); border-top: var(--border-width-hairline) solid #d0cec8; padding-top: 10px; margin-top: 4px;">CREATOR-FIRST SOFTWARE — saboteur.works</span>
                    </div>
                </div>

                <p class="sb-annotation">
                    Wordmark and Japanese use <em>fg-inv-primary</em> (18:1 — brand-black).<br>
                    Descriptor uses <em>fg-inv-tertiary</em> (5.6:1 — AA Normal).<br>
                    <em>The red bar never inverts — Signal red is the only chromatic constant.</em>
                </p>
            </section>
        </div>
    `,
};
