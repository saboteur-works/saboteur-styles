export default {
    title: "Examples/Brand System/GetWrite",
};

const gwMark = (size) => {
    const wm = size === "hero" ? "clamp(60px, 9vw, 88px)" : "24px";
    return `
        <div class="sb-mark" style="border-left-width: var(--border-width-mark); padding-left: 24px;">
            <span style="font-family: var(--font-display); font-weight: 700; font-size: ${wm}; letter-spacing: var(--tracking-wordmark); line-height: 1; color: var(--color-fg-primary);">
                <span style="color: var(--color-fg-tertiary); font-weight: 400; letter-spacing: var(--tracking-heading);">Get</span>Write
            </span>
            ${size === "hero" ? `<span style="font-family: var(--font-mono); font-size: 10px; letter-spacing: var(--tracking-label-xl); color: var(--color-fg-tertiary); border-top: var(--border-width-hairline) solid var(--color-brand-dim); padding-top: 10px; margin-top: 4px;">LOCAL-FIRST WRITING STUDIO — getwrite.io</span>` : ""}
        </div>
    `;
};

export const Hero = {
    name: "Mark — Hero",
    render: () => `
        <div class="sb-canvas">
            <header class="sb-page-header">
                <div class="sb-eyebrow">
                    <span>Brand System · GetWrite</span>
                    <span>Product identity</span>
                </div>
                <div class="sb-page-title">"Get" is the verb. "Write" is the product.</div>
            </header>

            <section class="sb-block">
                <div class="sb-section-label">09 — GetWrite mark</div>
                ${gwMark("hero")}
                <p class="sb-annotation">
                    "Get" at regular weight and mid-grey — prefix, verb, instruction.<br>
                    "Write" at full weight and white — the action, the product, the command.<br>
                    Weight split within one word creates internal tension without adding new elements.<br>
                    <em>"LOCAL-FIRST WRITING STUDIO" stays — it is specific, technical, and earns its place.</em>
                </p>
            </section>

            <section class="sb-block">
                <div class="sb-section-label">Reduced</div>
                ${gwMark("sm")}
            </section>
        </div>
    `,
};
