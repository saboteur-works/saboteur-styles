export default {
    title: "Foundations/Interactive",
};

const TOKENS = [
    {
        name: "Interactive",
        css: "--color-interactive",
        tw: "bg-interactive",
        value: "#D44040",
        role: "Focus rings, active state indicators, primary CTAs. Semantic alias for brand-red in interaction contexts.",
    },
    {
        name: "Surface Hover",
        css: "--color-surface-hover",
        tw: "bg-surface-hover",
        value: "#111110",
        role: "Hover background for interactive elements on brand-black.",
    },
    {
        name: "Surface Active",
        css: "--color-surface-active",
        tw: "bg-surface-active",
        value: "#161614",
        role: "Active/pressed background for interactive elements on brand-black.",
    },
];

const cell = (c) => `
    <div class="sb-cell sb-token">
        <div class="sb-token__swatch" style="background: ${c.value};"></div>
        <div class="sb-token__name">${c.name}</div>
        <div class="sb-token__value">${c.value}</div>
        <div class="sb-token__var">${c.css}</div>
        <div class="sb-token__var">${c.tw}</div>
        <div class="sb-token__role">${c.role}</div>
    </div>
`;

const STATES = [
    {
        label: "Resting",
        bg: "var(--color-brand-black)",
        outline: "",
        opacity: "1",
    },
    {
        label: "Hover",
        bg: "var(--color-surface-hover)",
        outline: "",
        opacity: "1",
    },
    {
        label: "Active",
        bg: "var(--color-surface-active)",
        outline: "",
        opacity: "1",
    },
    {
        label: "Focused",
        bg: "var(--color-brand-black)",
        outline: "outline: 2px solid var(--color-interactive); outline-offset: 2px;",
        opacity: "1",
    },
    {
        label: "Disabled",
        bg: "var(--color-brand-black)",
        outline: "",
        opacity: "0.4",
    },
];

const btnState = (s) => `
    <div class="sb-cell" style="display: flex; flex-direction: column; gap: 20px; align-items: flex-start;">
        <div style="font-family: var(--font-mono); font-size: 10px; letter-spacing: var(--tracking-label-wide); text-transform: uppercase; color: var(--color-fg-tertiary);">${s.label}</div>
        <div style="
            padding: 10px 20px;
            background: ${s.bg};
            border: 0.5px solid var(--color-brand-dim);
            color: var(--color-fg-secondary);
            font-family: var(--font-mono);
            font-size: 11px;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            opacity: ${s.opacity};
            ${s.outline}
        ">Action</div>
    </div>
`;

const rowState = (s) => `
    <div style="
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 16px 28px;
        background: ${s.bg};
        border-bottom: 0.5px solid var(--color-brand-rule);
        opacity: ${s.opacity};
        ${s.outline}
    ">
        <div style="display: flex; align-items: center; gap: 16px;">
            <span style="font-family: var(--font-mono); font-size: 10px; letter-spacing: var(--tracking-label); text-transform: uppercase; color: var(--color-fg-tertiary); width: 72px;">${s.label}</span>
            <span style="font-family: var(--font-sans); font-size: 13px; color: var(--color-fg-secondary);">Track title — Artist name</span>
        </div>
        <span style="font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.06em; color: var(--color-fg-tertiary);">3:42</span>
    </div>
`;

const hint = `
    <div style="
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px 16px;
        border: 0.5px solid var(--color-brand-dim);
        margin-bottom: 48px;
        font-family: var(--font-mono);
        font-size: 10px;
        letter-spacing: 0.1em;
        color: var(--color-fg-tertiary);
        text-transform: uppercase;
    ">
        <span style="color: var(--color-interactive); font-size: 14px;">↹</span>
        Tab to move focus &nbsp;·&nbsp; hover to see surface states &nbsp;·&nbsp; click / space to press
    </div>
`;

export const Tokens = {
    name: "Token reference",
    render: () => `
        <div class="sb-canvas">
            <header class="sb-page-header">
                <div class="sb-eyebrow">
                    <span>Foundations · Interactive</span>
                    <span>3 tokens</span>
                </div>
                <div class="sb-page-title">Hover, focus, and active state tokens.</div>
            </header>

            <section class="sb-block">
                <div class="sb-section-label">01 — State tokens</div>
                <div class="sb-grid-3">${TOKENS.map(cell).join("")}</div>
                <p class="sb-annotation">
                    <em>--color-interactive</em> is a semantic alias for brand-red. Use it for focus rings, active indicators, and primary CTAs — not brand-red directly. This makes intent readable without tracing back to structural tokens.<br><br>
                    <em>--color-surface-hover</em> and <em>--color-surface-active</em> describe what surfaces do on interaction. On brand-black they step through the surface scale. For elements already on <em>brand-surface</em>, hover lifts to <em>brand-surface2</em> — the structural step convention applies without a new token.<br><br>
                    Disabled state is not a color token — it uses <em>opacity: 0.4</em> on the entire element.
                </p>
            </section>
        </div>
    `,
};

export const Buttons = {
    name: "Buttons — live",
    render: () => `
        <div class="sb-canvas">
            <header class="sb-page-header">
                <div class="sb-eyebrow">
                    <span>Foundations · Interactive · Buttons</span>
                    <span>Live — hover, focus, press</span>
                </div>
                <div class="sb-page-title">Three patterns. All use the same state tokens.</div>
            </header>

            ${hint}

            <section class="sb-block">
                <div class="sb-section-label">Ghost — resting on brand-black</div>
                <div class="sb-cell" style="display: flex; gap: 8px; align-items: center; flex-wrap: wrap;">
                    <button class="sb-btn sb-btn--ghost">Default</button>
                    <button class="sb-btn sb-btn--ghost">Cancel</button>
                    <button class="sb-btn sb-btn--ghost" disabled>Disabled</button>
                </div>
                <p class="sb-annotation">
                    Hover → <em>--color-surface-hover</em> bg, brighter border, fg-primary text.<br>
                    Active → <em>--color-surface-active</em> bg.<br>
                    Focus → 2px <em>--color-interactive</em> outline, 2px offset.
                </p>
            </section>

            <section class="sb-block">
                <div class="sb-section-label">Surface — resting inside a card (on brand-surface)</div>
                <div style="background: var(--color-brand-surface); padding: 32px; display: flex; gap: 8px; align-items: center; flex-wrap: wrap;">
                    <button class="sb-btn sb-btn--surface">Confirm</button>
                    <button class="sb-btn sb-btn--surface">Save draft</button>
                    <button class="sb-btn sb-btn--surface" disabled>Disabled</button>
                </div>
                <p class="sb-annotation">
                    When an element already rests on <em>brand-surface</em>, hover steps up to <em>brand-surface2</em> directly — no new token needed. The structural step convention applies.
                </p>
            </section>

            <section class="sb-block">
                <div class="sb-section-label">Primary CTA — interactive red fill</div>
                <div class="sb-cell" style="display: flex; gap: 8px; align-items: center; flex-wrap: wrap;">
                    <button class="sb-btn sb-btn--primary">Subscribe</button>
                    <button class="sb-btn sb-btn--primary">Publish</button>
                    <button class="sb-btn sb-btn--primary" disabled>Disabled</button>
                </div>
                <p class="sb-annotation">
                    Background is <em>--color-interactive</em>. No hover-red token exists — hover and active reduce <em>opacity</em> instead.<br>
                    Focus ring is still 2px <em>--color-interactive</em> offset 2px — the gap (brand-black) makes it visible against the red fill.
                </p>
            </section>
        </div>
    `,
};

export const Rows = {
    name: "Rows — live",
    render: () => `
        <div class="sb-canvas">
            <header class="sb-page-header">
                <div class="sb-eyebrow">
                    <span>Foundations · Interactive · Rows</span>
                    <span>Live — hover, focus, press</span>
                </div>
                <div class="sb-page-title">Clickable list items. Resting on brand-black.</div>
            </header>

            ${hint}

            <section class="sb-block">
                <div class="sb-section-label">Track list — OffBeat-FM pattern</div>
                <div>
                    ${[
                        { index: "01", title: "Blue in Green", artist: "Miles Davis", duration: "5:37" },
                        { index: "02", title: "So What", artist: "Miles Davis", duration: "9:22" },
                        { index: "03", title: "Flamenco Sketches", artist: "Miles Davis", duration: "9:26" },
                        { index: "04", title: "All Blues", artist: "Miles Davis", duration: "11:33", disabled: true },
                        { index: "05", title: "Freddie Freeloader", artist: "Miles Davis", duration: "9:46" },
                    ].map((t) => `
                        <button class="sb-row-btn" ${t.disabled ? "disabled" : ""}>
                            <div style="display: flex; align-items: center; gap: 24px;">
                                <span style="font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.06em; color: var(--color-fg-tertiary); width: 20px; text-align: right; flex-shrink: 0;">${t.index}</span>
                                <div>
                                    <div style="font-family: var(--font-sans); font-size: 13px; color: var(--color-fg-secondary); line-height: 1.4;">${t.title}</div>
                                    <div style="font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.06em; color: var(--color-fg-tertiary); margin-top: 2px;">${t.artist}</div>
                                </div>
                            </div>
                            <span style="font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.06em; color: var(--color-fg-tertiary);">${t.duration}</span>
                        </button>
                    `).join("")}
                </div>
                <p class="sb-annotation">
                    Hover → <em>--color-surface-hover</em>.<br>
                    Active → <em>--color-surface-active</em>.<br>
                    Focus → inset 2px ring (<em>outline-offset: -2px</em>) so the ring stays within the row bounds and doesn't conflict with adjacent rows.
                </p>
            </section>

            <section class="sb-block">
                <div class="sb-section-label">File list — GetWrite pattern</div>
                <div>
                    ${[
                        { name: "Chapter 01 — The Premise", updated: "Today" },
                        { name: "Chapter 02 — Complications", updated: "Yesterday" },
                        { name: "Chapter 03 — First Turn", updated: "3 days ago" },
                        { name: "Chapter 04 — The Midpoint", updated: "Last week", disabled: true },
                    ].map((f) => `
                        <button class="sb-row-btn" ${f.disabled ? "disabled" : ""}>
                            <div style="display: flex; align-items: center; gap: 16px;">
                                <div style="width: 3px; height: 20px; background: var(--color-brand-dim); flex-shrink: 0;"></div>
                                <span style="font-family: var(--font-sans); font-size: 13px; color: var(--color-fg-secondary);">${f.name}</span>
                            </div>
                            <span style="font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.06em; color: var(--color-fg-tertiary);">${f.updated}</span>
                        </button>
                    `).join("")}
                </div>
            </section>
        </div>
    `,
};

export const Inputs = {
    name: "Inputs — live",
    render: () => `
        <div class="sb-canvas">
            <header class="sb-page-header">
                <div class="sb-eyebrow">
                    <span>Foundations · Interactive · Inputs</span>
                    <span>Live — hover, focus</span>
                </div>
                <div class="sb-page-title">Focus rings on form elements. Click to focus.</div>
            </header>

            ${hint}

            <section class="sb-block">
                <div class="sb-section-label">Text inputs</div>
                <div style="display: flex; flex-direction: column; gap: 2px; max-width: 480px;">
                    <div class="sb-cell" style="display: flex; flex-direction: column; gap: 10px;">
                        <label style="font-family: var(--font-mono); font-size: 10px; letter-spacing: var(--tracking-label); text-transform: uppercase; color: var(--color-fg-tertiary);">Title</label>
                        <input class="sb-input" type="text" placeholder="Untitled document" />
                    </div>
                    <div class="sb-cell" style="display: flex; flex-direction: column; gap: 10px;">
                        <label style="font-family: var(--font-mono); font-size: 10px; letter-spacing: var(--tracking-label); text-transform: uppercase; color: var(--color-fg-tertiary);">Subtitle</label>
                        <input class="sb-input" type="text" placeholder="Add a subtitle…" />
                    </div>
                    <div class="sb-cell" style="display: flex; flex-direction: column; gap: 10px;">
                        <label style="font-family: var(--font-mono); font-size: 10px; letter-spacing: var(--tracking-label); text-transform: uppercase; color: var(--color-fg-tertiary);">Disabled</label>
                        <input class="sb-input" type="text" placeholder="Read only" disabled />
                    </div>
                </div>
                <p class="sb-annotation">
                    Inputs use an <em>inset outline</em> for focus (<em>outline-offset: -1px</em>) so the ring aligns with the border.<br>
                    Hover → <em>brand-mid</em> border (slightly brighter than resting <em>brand-dim</em>).<br>
                    Focus → <em>--color-interactive</em> border + inset outline — both border and outline change simultaneously so the treatment reads as one intent.
                </p>
            </section>

            <section class="sb-block">
                <div class="sb-section-label">Search input</div>
                <div style="max-width: 480px;">
                    <div class="sb-cell" style="display: flex; flex-direction: column; gap: 10px;">
                        <label style="font-family: var(--font-mono); font-size: 10px; letter-spacing: var(--tracking-label); text-transform: uppercase; color: var(--color-fg-tertiary);">Search</label>
                        <input class="sb-input" type="search" placeholder="Filter by title, artist, label…" />
                    </div>
                </div>
            </section>

            <section class="sb-block">
                <div class="sb-section-label">Mixed form — buttons + inputs together</div>
                <div class="sb-cell" style="display: flex; flex-direction: column; gap: 16px; max-width: 480px;">
                    <div style="display: flex; flex-direction: column; gap: 10px;">
                        <label style="font-family: var(--font-mono); font-size: 10px; letter-spacing: var(--tracking-label); text-transform: uppercase; color: var(--color-fg-tertiary);">Station name</label>
                        <input class="sb-input" type="text" placeholder="My Radio Station" />
                    </div>
                    <div style="display: flex; gap: 8px; padding-top: 8px;">
                        <button class="sb-btn sb-btn--primary" style="flex: 1;">Create station</button>
                        <button class="sb-btn sb-btn--ghost">Cancel</button>
                    </div>
                </div>
                <p class="sb-annotation">
                    Tab through this form to see the focus ring move between input and buttons. The same <em>--color-interactive</em> ring appears on all focusable elements.
                </p>
            </section>
        </div>
    `,
};

export const StateMatrix = {
    name: "State matrix",
    render: () => `
        <div class="sb-canvas">
            <header class="sb-page-header">
                <div class="sb-eyebrow">
                    <span>Foundations · Interactive · States</span>
                    <span>5 states</span>
                </div>
                <div class="sb-page-title">All states for an element on brand-black.</div>
            </header>

            <section class="sb-block">
                <div class="sb-section-label">02 — Button element · five states</div>
                <div style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 2px;">
                    ${STATES.map(btnState).join("")}
                </div>
                <p class="sb-annotation">
                    Focus rings use <em>outline</em>, not border — this preserves layout and works inside flex/grid containers.<br>
                    All color/background state transitions use <em>var(--transition-fast)</em> (150ms ease).
                </p>
            </section>

            <section class="sb-block">
                <div class="sb-section-label">03 — Row element · five states</div>
                <div>${STATES.map(rowState).join("")}</div>
                <p class="sb-annotation">
                    Resting rows have no background (transparent on brand-black).<br>
                    Disabled rows use <em>opacity: 0.4</em> on the row element — pointer-events: none in implementation.
                </p>
            </section>

            <section class="sb-block">
                <div class="sb-section-label">04 — Focus ring specification</div>
                <div class="sb-grid-2">
                    <div class="sb-cell">
                        <div style="font-family: var(--font-mono); font-size: 10px; letter-spacing: var(--tracking-label-wide); color: var(--color-fg-tertiary); text-transform: uppercase; margin-bottom: 16px;">Implementation</div>
                        <div style="font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.06em; color: var(--color-fg-secondary); line-height: 2.2;">
                            :focus-visible {<br>
                            &nbsp;&nbsp;outline: 2px solid var(--color-interactive);<br>
                            &nbsp;&nbsp;outline-offset: 2px;<br>
                            }
                        </div>
                        <div style="font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.06em; color: var(--color-fg-tertiary); line-height: 1.7; margin-top: 16px;">
                            Use :focus-visible, not :focus. Keyboard users see the ring. Mouse users do not.
                        </div>
                    </div>
                    <div class="sb-cell">
                        <div style="font-family: var(--font-mono); font-size: 10px; letter-spacing: var(--tracking-label-wide); color: var(--color-fg-tertiary); text-transform: uppercase; margin-bottom: 16px;">Contrast</div>
                        <div style="font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.06em; color: var(--color-fg-tertiary); line-height: 1.9;">
                            <em style="color: var(--color-fg-secondary);">#D44040 on #0A0A0A</em> → 3.5:1<br>
                            Passes WCAG 2.1 SC 1.4.11 Non-text Contrast (3:1 minimum).<br><br>
                            <em style="color: var(--color-fg-secondary);">#D44040 on #F5F4F0</em> → 4.2:1<br>
                            Also passes on brand-white for light surface focus rings.
                        </div>
                    </div>
                </div>
            </section>
        </div>
    `,
};
