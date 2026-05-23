export default {
    title: "Examples/UI Primitives/Badges",
};

const BADGE = `
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-family: var(--font-mono);
    font-size: 10px;
    letter-spacing: var(--tracking-label);
    text-transform: uppercase;
    padding: 4px 10px;
    border-radius: var(--radius-sm);
    line-height: 1;
`;

export const Variants = {
    name: "Badge variants",
    render: () => `
        <div class="sb-canvas">
            <header class="sb-page-header">
                <div class="sb-eyebrow">
                    <span>UI Primitives · Badges</span>
                    <span>Mono 10 · tracking-label · radius-sm</span>
                </div>
                <div class="sb-page-title">Small status markers. Red is for canonical, live, or active.</div>
            </header>

            <section class="sb-block">
                <div class="sb-section-label">Status</div>
                <div style="display: flex; gap: 12px; flex-wrap: wrap; align-items: center;">
                    <span style="${BADGE} background: var(--color-brand-red); color: var(--color-fg-primary);">Live</span>
                    <span style="${BADGE} background: transparent; color: var(--color-brand-red); border: var(--border-width-hairline) solid var(--color-brand-red);">Canonical</span>
                    <span style="${BADGE} background: transparent; color: var(--color-fg-tertiary); border: var(--border-width-hairline) solid var(--color-brand-dim);">Draft</span>
                    <span style="${BADGE} background: var(--color-brand-surface2); color: var(--color-fg-tertiary);">v0.6</span>
                    <span style="${BADGE} background: transparent; color: var(--color-fg-tertiary); border: var(--border-width-hairline) solid var(--color-brand-dim);">Archived</span>
                </div>
                <p class="sb-annotation">
                    "Live" and "Canonical" are the only badges that may use Signal red.<br>
                    <em>Everything else stays in the grey palette — badges should never be visual noise.</em>
                </p>
            </section>

            <section class="sb-block">
                <div class="sb-section-label">Tags</div>
                <div style="display: flex; gap: 8px; flex-wrap: wrap; align-items: center;">
                    <span style="${BADGE} background: var(--color-brand-red); color: var(--color-fg-primary);">krautrock</span>
                    <span style="${BADGE} background: var(--color-brand-surface2); color: var(--color-fg-tertiary);">ambient</span>
                    <span style="${BADGE} background: var(--color-brand-surface2); color: var(--color-fg-tertiary);">post-punk</span>
                    <span style="${BADGE} background: var(--color-brand-surface2); color: var(--color-fg-tertiary);">drone</span>
                    <span style="${BADGE} background: var(--color-brand-surface2); color: var(--color-fg-tertiary);">noise</span>
                </div>
                <p class="sb-annotation">
                    Active tag is red-filled; inactive tags sit on brand-surface2.<br>
                    <em>This is the OffBeat-FM tempo — red is the "selected" state.</em>
                </p>
            </section>

            <section class="sb-block">
                <div class="sb-section-label">With dot indicator</div>
                <div style="display: flex; gap: 12px; flex-wrap: wrap; align-items: center;">
                    <span style="${BADGE} background: transparent; color: var(--color-fg-primary); border: var(--border-width-hairline) solid var(--color-brand-dim);"><span style="width: 6px; height: 6px; border-radius: 50%; background: var(--color-brand-red);"></span>Recording</span>
                    <span style="${BADGE} background: transparent; color: var(--color-fg-tertiary); border: var(--border-width-hairline) solid var(--color-brand-dim);"><span style="width: 6px; height: 6px; border-radius: 50%; background: var(--color-brand-mid);"></span>Paused</span>
                    <span style="${BADGE} background: transparent; color: var(--color-fg-tertiary); border: var(--border-width-hairline) solid var(--color-brand-dim);"><span style="width: 6px; height: 6px; border-radius: 50%; background: var(--color-brand-dim);"></span>Offline</span>
                </div>
            </section>
        </div>
    `,
};
