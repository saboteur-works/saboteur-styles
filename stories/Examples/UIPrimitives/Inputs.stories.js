export default {
    title: "Examples/UI Primitives/Inputs",
};

const LABEL = `
    display: block;
    font-family: var(--font-mono);
    font-size: 10px;
    letter-spacing: var(--tracking-label);
    text-transform: uppercase;
    color: var(--color-fg-tertiary);
    margin-bottom: 8px;
`;

const INPUT = `
    width: 100%;
    background: transparent;
    border: var(--border-width-hairline) solid var(--color-brand-dim);
    border-radius: var(--radius-md);
    padding: 12px 16px;
    color: var(--color-fg-primary);
    font-family: var(--font-sans);
    font-size: 14px;
    transition: var(--transition-fast);
    outline: none;
`;

const HELP = `
    display: block;
    font-family: var(--font-mono);
    font-size: 10px;
    letter-spacing: 0.06em;
    color: var(--color-fg-tertiary);
    margin-top: 8px;
    line-height: 1.7;
`;

export const Variants = {
    name: "Input variants",
    render: () => `
        <div class="sb-canvas">
            <header class="sb-page-header">
                <div class="sb-eyebrow">
                    <span>UI Primitives · Inputs</span>
                    <span>Sans 14 · hairline borders · radius-md</span>
                </div>
                <div class="sb-page-title">Quiet borders. Red is reserved for focus and error only.</div>
            </header>

            <section class="sb-block" style="max-width: 480px;">
                <div class="sb-section-label">Text input — default</div>
                <label style="${LABEL}">Project name</label>
                <input type="text" placeholder="e.g. quiet-places" style="${INPUT}" />
                <span style="${HELP}">Lowercase, hyphenated. Will be slugified.</span>
            </section>

            <section class="sb-block" style="max-width: 480px;">
                <div class="sb-section-label">Focused</div>
                <label style="${LABEL}">Project name</label>
                <input type="text" value="quiet-places" style="${INPUT} border-color: var(--color-brand-red);" />
            </section>

            <section class="sb-block" style="max-width: 480px;">
                <div class="sb-section-label">Error</div>
                <label style="${LABEL}">Project name</label>
                <input type="text" value="Quiet Places" style="${INPUT} border-color: var(--color-brand-red);" />
                <span style="${HELP} color: var(--color-brand-red);">Use lowercase and hyphens. Spaces are not allowed.</span>
            </section>

            <section class="sb-block" style="max-width: 480px;">
                <div class="sb-section-label">Disabled</div>
                <label style="${LABEL}">Project name</label>
                <input type="text" value="quiet-places" disabled style="${INPUT} color: var(--color-fg-tertiary); background: var(--color-brand-surface); border-color: var(--color-brand-rule);" />
            </section>

            <section class="sb-block" style="max-width: 480px;">
                <div class="sb-section-label">Textarea</div>
                <label style="${LABEL}">Description</label>
                <textarea rows="4" style="${INPUT} font-family: var(--font-sans); resize: vertical;">Pre-algorithm radio. Long-form tracks, late-night frequency, slow build.</textarea>
            </section>

            <section class="sb-block" style="max-width: 480px;">
                <div class="sb-section-label">Search</div>
                <div style="position: relative;">
                    <span style="position: absolute; left: 16px; top: 50%; transform: translateY(-50%); font-family: var(--font-mono); font-size: 12px; color: var(--color-fg-tertiary);">⌕</span>
                    <input type="search" placeholder="Search tracks, artists, mixtapes" style="${INPUT} padding-left: 40px;" />
                </div>
                <p class="sb-annotation">
                    All inputs share the hairline-on-dim treatment.<br>
                    <em>Focus uses the brand red border — never a glow, never a shadow.</em>
                </p>
            </section>
        </div>
    `,
};
