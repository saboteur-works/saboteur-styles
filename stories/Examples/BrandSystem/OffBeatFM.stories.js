export default {
    title: "Examples/Brand System/OffBeat-FM",
};

const obMark = (size) => {
    const wm = size === "hero" ? "clamp(60px, 9vw, 88px)" : "24px";
    return `
        <div class="sb-mark" style="border-left-width: var(--border-width-mark); padding-left: 24px;">
            <span style="font-family: var(--font-display); font-weight: 700; font-size: ${wm}; letter-spacing: var(--tracking-wordmark); line-height: 1; color: var(--color-fg-primary);">
                OffBeat<span style="color: var(--color-brand-red); font-weight: 400; font-family: var(--font-mono); letter-spacing: 0.04em; vertical-align: middle; margin-left: 4px; font-size: 0.52em;">FM</span>
            </span>
            ${size === "hero" ? `<span style="font-family: var(--font-mono); font-size: 10px; letter-spacing: var(--tracking-label-xl); color: var(--color-fg-tertiary); border-top: var(--border-width-hairline) solid var(--color-brand-dim); padding-top: 10px; margin-top: 4px;">INDEPENDENT MUSIC DISCOVERY — offbeat-fm.com</span>` : ""}
        </div>
    `;
};

export const Hero = {
    name: "Mark — Hero",
    render: () => `
        <div class="sb-canvas">
            <header class="sb-page-header">
                <div class="sb-eyebrow">
                    <span>Brand System · OffBeat-FM</span>
                    <span>Product identity</span>
                </div>
                <div class="sb-page-title">FM is a frequency designation. Always red.</div>
            </header>

            <section class="sb-block">
                <div class="sb-section-label">07 — OffBeat-FM mark</div>
                ${obMark("hero")}
                <p class="sb-annotation">
                    FM set in IBM Plex Mono at reduced size in Signal red — a frequency designation, not a decoration.<br>
                    Reads as a stance: independent radio, pre-algorithm, analog warmth against streaming homogeneity.<br>
                    <em>FM never inverts — it stays red on both black and white backgrounds.</em>
                </p>
            </section>

            <section class="sb-block">
                <div class="sb-section-label">Reduced</div>
                ${obMark("sm")}
            </section>
        </div>
    `,
};

export const OnWhite = {
    name: "Mark — On white",
    parameters: { backgrounds: { default: "brand-white" } },
    render: () => `
        <div class="sb-canvas sb-canvas--light">
            <header class="sb-page-header" style="border-color: #d0cec8;">
                <div class="sb-eyebrow" style="color: #999790;">
                    <span>Brand System · OffBeat-FM · Inverted</span>
                    <span>FM stays red</span>
                </div>
                <div class="sb-page-title" style="color: #999790;">Wordmark inverts. FM does not.</div>
            </header>

            <section class="sb-block">
                <div class="sb-section-label" style="color: #999790;">07b — OffBeat-FM on white</div>
                <div style="background: var(--color-brand-white); padding: 48px 40px; display: inline-block;">
                    <div class="sb-mark" style="border-left-width: var(--border-width-mark); padding-left: 24px;">
                        <span style="font-family: var(--font-display); font-weight: 700; font-size: clamp(60px, 9vw, 88px); letter-spacing: var(--tracking-wordmark); line-height: 1; color: var(--color-brand-black);">
                            OffBeat<span style="color: var(--color-brand-red); font-weight: 400; font-family: var(--font-mono); letter-spacing: 0.04em; vertical-align: middle; margin-left: 4px; font-size: 0.52em;">FM</span>
                        </span>
                        <span style="font-family: var(--font-mono); font-size: 10px; letter-spacing: var(--tracking-label-xl); color: #999790; border-top: var(--border-width-hairline) solid #d0cec8; padding-top: 10px; margin-top: 4px;">INDEPENDENT MUSIC DISCOVERY — offbeat-fm.com</span>
                    </div>
                </div>
                <p class="sb-annotation" style="color: #999790; border-color: #d0cec8;">
                    "OffBeat" flips to brand-black; the red bar and the red FM stay constant.<br>
                    <em>FM is a frequency, not an accent — it never changes color.</em>
                </p>
            </section>
        </div>
    `,
};
