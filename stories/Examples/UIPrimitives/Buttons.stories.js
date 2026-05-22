export default {
    title: "Examples/UI Primitives/Buttons",
};

const BTN_BASE = `
    font-family: var(--font-mono);
    font-size: 11px;
    letter-spacing: var(--tracking-label);
    text-transform: uppercase;
    padding: 12px 24px;
    border-radius: var(--radius-md);
    cursor: pointer;
    transition: var(--transition-fast);
    border: var(--border-width-hairline) solid transparent;
`;

export const Variants = {
    name: "Variants",
    render: () => `
        <div class="sb-canvas">
            <header class="sb-page-header">
                <div class="sb-eyebrow">
                    <span>UI Primitives · Buttons</span>
                    <span>Mono labels · radius-md</span>
                </div>
                <div class="sb-page-title">Three variants. Red is reserved for primary action.</div>
            </header>

            <section class="sb-block">
                <div class="sb-section-label">Variants</div>
                <div style="display: flex; gap: 16px; flex-wrap: wrap;">
                    <button style="${BTN_BASE} background: var(--color-brand-red); color: var(--color-brand-white);">Primary action</button>
                    <button style="${BTN_BASE} background: transparent; color: var(--color-brand-white); border-color: var(--color-brand-dim);">Secondary action</button>
                    <button style="${BTN_BASE} background: transparent; color: var(--color-brand-mid); border-color: transparent;">Tertiary action</button>
                </div>
                <p class="sb-annotation">
                    Primary is solid red. Secondary is a hairline outline. Tertiary has no chrome — it's just a labelled link.<br>
                    <em>Never two primary buttons on one screen — that defeats the meaning of "primary."</em>
                </p>
            </section>

            <section class="sb-block">
                <div class="sb-section-label">Sizes</div>
                <div style="display: flex; gap: 16px; align-items: center; flex-wrap: wrap;">
                    <button style="${BTN_BASE} background: var(--color-brand-red); color: var(--color-brand-white); padding: 8px 16px; font-size: 10px;">Small</button>
                    <button style="${BTN_BASE} background: var(--color-brand-red); color: var(--color-brand-white);">Default</button>
                    <button style="${BTN_BASE} background: var(--color-brand-red); color: var(--color-brand-white); padding: 16px 32px; font-size: 12px;">Large</button>
                </div>
            </section>

            <section class="sb-block">
                <div class="sb-section-label">States</div>
                <div style="display: flex; gap: 16px; flex-wrap: wrap;">
                    <button style="${BTN_BASE} background: var(--color-brand-red); color: var(--color-brand-white);">Default</button>
                    <button style="${BTN_BASE} background: #c33838; color: var(--color-brand-white);">Hover</button>
                    <button style="${BTN_BASE} background: var(--color-brand-red); color: var(--color-brand-white); outline: 2px solid var(--color-brand-white); outline-offset: 2px;">Focus</button>
                    <button style="${BTN_BASE} background: var(--color-brand-dim); color: var(--color-brand-mid); cursor: not-allowed;" disabled>Disabled</button>
                </div>
                <p class="sb-annotation">
                    Hover darkens the fill ~6%. Focus uses an offset white outline — never a glow.<br>
                    <em>Disabled is dim grey on dim background — no semi-transparent overlays.</em>
                </p>
            </section>
        </div>
    `,
};

export const ProductContext = {
    name: "Product context",
    render: () => `
        <div class="sb-canvas">
            <header class="sb-page-header">
                <div class="sb-eyebrow">
                    <span>UI Primitives · Buttons</span>
                    <span>How OffBeat-FM and GetWrite use the same button differently</span>
                </div>
                <div class="sb-page-title">Same component. Different tempo.</div>
            </header>

            <section class="sb-block">
                <div class="sb-section-label">OffBeat-FM — red is action</div>
                <div class="sb-cell sb-cell--lg">
                    <div style="font-family: var(--font-display); font-weight: 700; font-size: 24px; color: var(--color-brand-white); margin-bottom: 8px; letter-spacing: var(--tracking-heading);">Krautrock in 4/4</div>
                    <div style="font-family: var(--font-sans); font-size: 13px; color: var(--color-brand-mid); margin-bottom: 24px;">14 tracks · curated by Hellmut Hattler</div>
                    <div style="display: flex; gap: 12px;">
                        <button style="${BTN_BASE} background: var(--color-brand-red); color: var(--color-brand-white);">▶ Play</button>
                        <button style="${BTN_BASE} background: transparent; color: var(--color-brand-white); border-color: var(--color-brand-dim);">+ Save</button>
                    </div>
                </div>
            </section>

            <section class="sb-block">
                <div class="sb-section-label">GetWrite — red is position, not action</div>
                <div class="sb-cell sb-cell--lg">
                    <div style="font-family: var(--font-display); font-weight: 700; font-size: 24px; color: var(--color-brand-white); margin-bottom: 8px; letter-spacing: var(--tracking-heading);">Publish chapter 3</div>
                    <div style="font-family: var(--font-sans); font-size: 13px; color: var(--color-brand-mid); margin-bottom: 24px;">Sends to your configured publish target. Cannot be undone.</div>
                    <div style="display: flex; gap: 12px;">
                        <button style="${BTN_BASE} background: transparent; color: var(--color-brand-white); border-color: var(--color-brand-white);">Publish</button>
                        <button style="${BTN_BASE} background: transparent; color: var(--color-brand-mid); border-color: transparent;">Cancel</button>
                    </div>
                </div>
                <p class="sb-annotation">
                    OffBeat-FM uses a red primary CTA freely.<br>
                    <em>GetWrite prefers outlined primaries — red is reserved for cursor, active file, canonical revision. A red "Publish" button would feel out of tempo.</em>
                </p>
            </section>
        </div>
    `,
};
