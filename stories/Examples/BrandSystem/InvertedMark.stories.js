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
            <header class="sb-page-header" style="border-color: #d0cec8;">
                <div class="sb-eyebrow" style="color: #999790;">
                    <span>Brand System · Inverted Mark</span>
                    <span>On brand-white #F5F4F0</span>
                </div>
                <div class="sb-page-title" style="color: #999790;">The primary mark on a light surface.</div>
            </header>

            <section class="sb-block">
                <div class="sb-section-label" style="color: #999790;">02 — Inverted</div>

                <div style="background: var(--color-brand-white); padding: 48px 40px; display: inline-block;">
                    <div class="sb-mark" style="border-left-width: var(--border-width-mark); padding-left: 24px;">
                        <span style="font-family: var(--font-display); font-weight: 700; font-size: clamp(72px, 11vw, 108px); letter-spacing: var(--tracking-wordmark); line-height: var(--leading-tight); color: var(--color-brand-black);">SABOTEUR</span>
                        <span style="font-family: var(--font-sans); font-weight: 700; font-size: clamp(24px, 3.8vw, 36px); letter-spacing: var(--tracking-label-wide); line-height: 1; color: var(--color-brand-black);">サボタージ員</span>
                        <span style="font-family: var(--font-mono); font-size: 10px; letter-spacing: var(--tracking-label-xl); color: #999790; border-top: var(--border-width-hairline) solid #d0cec8; padding-top: 10px; margin-top: 4px;">CREATOR-FIRST SOFTWARE — saboteur.works</span>
                    </div>
                </div>

                <p class="sb-annotation" style="color: #999790; border-color: #d0cec8;">
                    Wordmark and Japanese flip to brand-black on brand-white.<br>
                    Descriptor uses warm-grey #999790 (the inverted equivalent of brand-mid).<br>
                    <em>The red bar never inverts — Signal red is the only chromatic constant.</em>
                </p>
            </section>
        </div>
    `,
};
