export default {
    title: "Examples/UI Primitives/Navigation",
};

const NAV_ITEM = `
    font-family: var(--font-mono);
    font-size: 11px;
    letter-spacing: var(--tracking-label);
    text-transform: uppercase;
    color: var(--color-fg-tertiary);
    text-decoration: none;
    padding: 8px 0;
    transition: var(--transition-fast);
    border-bottom: 2px solid transparent;
`;

const ACTIVE = `
    color: var(--color-fg-primary);
    border-bottom-color: var(--color-brand-red);
`;

export const Topbar = {
    name: "Topbar",
    render: () => `
        <div class="sb-canvas">
            <header class="sb-page-header">
                <div class="sb-eyebrow">
                    <span>UI Primitives · Navigation</span>
                    <span>Topbar with mark + nav + actions</span>
                </div>
                <div class="sb-page-title">Mark left. Nav center-left. Actions right. Always.</div>
            </header>

            <section class="sb-block">
                <div class="sb-section-label">OffBeat-FM topbar — active state in red</div>
                <header style="background: var(--color-brand-black); border-bottom: var(--border-width-hairline) solid var(--color-brand-rule); padding: 20px 32px; display: flex; align-items: center; gap: 40px;">
                    <div class="sb-mark" style="border-left-width: var(--border-width-bar); padding-left: 14px;">
                        <span style="font-family: var(--font-display); font-weight: 700; font-size: 20px; letter-spacing: var(--tracking-wordmark); line-height: 1; color: var(--color-fg-primary);">
                            OffBeat<span style="color: var(--color-brand-red); font-weight: 400; font-family: var(--font-mono); letter-spacing: 0.04em; vertical-align: middle; margin-left: 4px; font-size: 0.52em;">FM</span>
                        </span>
                    </div>
                    <nav style="display: flex; gap: 28px; flex: 1;">
                        <a style="${NAV_ITEM} ${ACTIVE}" href="#">Discover</a>
                        <a style="${NAV_ITEM}" href="#">Stations</a>
                        <a style="${NAV_ITEM}" href="#">Mixtapes</a>
                        <a style="${NAV_ITEM}" href="#">Essays</a>
                    </nav>
                    <div style="display: flex; gap: 16px; align-items: center;">
                        <span style="font-family: var(--font-mono); font-size: 10px; letter-spacing: var(--tracking-label); color: var(--color-fg-tertiary); text-transform: uppercase;">⌕ Search</span>
                        <div style="width: 32px; height: 32px; border-radius: 50%; background: var(--color-brand-red); display: flex; align-items: center; justify-content: center;">
                            <span style="font-family: var(--font-sans); font-weight: 700; font-size: 13px; color: var(--color-fg-primary);">員</span>
                        </div>
                    </div>
                </header>
                <p class="sb-annotation">
                    Active route uses a 2px red underline.<br>
                    <em>OffBeat-FM tempo: nav itself is mono, active state is bold-white with red underline.</em>
                </p>
            </section>

            <section class="sb-block">
                <div class="sb-section-label">GetWrite topbar — active state in white</div>
                <header style="background: var(--color-brand-black); border-bottom: var(--border-width-hairline) solid var(--color-brand-rule); padding: 20px 32px; display: flex; align-items: center; gap: 40px;">
                    <div class="sb-mark" style="border-left-width: var(--border-width-bar); padding-left: 14px;">
                        <span style="font-family: var(--font-display); font-weight: 700; font-size: 20px; letter-spacing: var(--tracking-wordmark); line-height: 1; color: var(--color-fg-primary);">
                            <span style="color: var(--color-fg-tertiary); font-weight: 400; letter-spacing: var(--tracking-heading);">Get</span>Write
                        </span>
                    </div>
                    <nav style="display: flex; gap: 28px; flex: 1;">
                        <a style="${NAV_ITEM} color: var(--color-fg-primary); border-bottom-color: var(--color-fg-primary);" href="#">Editor</a>
                        <a style="${NAV_ITEM}" href="#">Library</a>
                        <a style="${NAV_ITEM}" href="#">Revisions</a>
                        <a style="${NAV_ITEM}" href="#">Settings</a>
                    </nav>
                    <div style="display: flex; gap: 16px; align-items: center;">
                        <span style="font-family: var(--font-mono); font-size: 10px; letter-spacing: var(--tracking-label); color: var(--color-brand-red); text-transform: uppercase;">● Canonical</span>
                    </div>
                </header>
                <p class="sb-annotation">
                    GetWrite tempo: active nav uses a WHITE underline.<br>
                    <em>Red is reserved for "canonical revision" status — position, not navigation.</em>
                </p>
            </section>
        </div>
    `,
};

export const Sidebar = {
    name: "Sidebar — resource tree",
    render: () => `
        <div class="sb-canvas">
            <header class="sb-page-header">
                <div class="sb-eyebrow">
                    <span>UI Primitives · Navigation · Sidebar</span>
                    <span>GetWrite resource tree</span>
                </div>
                <div class="sb-page-title">Active file marked with red, not background.</div>
            </header>

            <section class="sb-block">
                <div class="sb-section-label">Resource tree</div>
                <div style="display: grid; grid-template-columns: 280px 1fr; gap: 2px; border: var(--border-width-hairline) solid var(--color-brand-rule); border-radius: var(--radius-lg); overflow: hidden;">
                    <nav style="background: var(--color-brand-surface); padding: 32px 24px;">
                        <div style="font-family: var(--font-mono); font-size: 10px; letter-spacing: var(--tracking-label-wide); color: var(--color-fg-tertiary); text-transform: uppercase; margin-bottom: 20px;">Manuscript</div>
                        <ul style="list-style: none; padding: 0; margin: 0; font-family: var(--font-sans); font-size: 13px; line-height: 2; color: var(--color-fg-tertiary);">
                            <li>chapter-01.md</li>
                            <li>chapter-02.md</li>
                            <li style="color: var(--color-fg-primary); border-left: 2px solid var(--color-brand-red); padding-left: 10px; margin-left: -12px;">chapter-03.md</li>
                            <li>chapter-04.md</li>
                            <li>notes.md</li>
                        </ul>
                        <div style="font-family: var(--font-mono); font-size: 10px; letter-spacing: var(--tracking-label-wide); color: var(--color-fg-tertiary); text-transform: uppercase; margin: 32px 0 16px;">Research</div>
                        <ul style="list-style: none; padding: 0; margin: 0; font-family: var(--font-sans); font-size: 13px; line-height: 2; color: var(--color-fg-tertiary);">
                            <li>interviews/</li>
                            <li>sources.md</li>
                            <li>timeline.md</li>
                        </ul>
                    </nav>
                    <div style="background: #f0ede6; padding: 56px 64px; color: #1a1916; min-height: 320px;">
                        <div style="font-family: var(--font-serif); font-weight: 700; font-size: 22px; margin-bottom: 24px; color: var(--color-brand-red);">Chapter 3</div>
                        <div style="font-family: var(--font-serif); font-size: 16px; line-height: var(--leading-editorial); max-width: 56ch;">The hum returned first — that low, almost-unhearable register that only exists when something electrical is alive nearby. Then the lights, one strip at a time, working their way back along the corridor like they were remembering how to be.</div>
                    </div>
                </div>
                <p class="sb-annotation">
                    The active file gets a red left-bar — same anchor device as every mark in the system.<br>
                    <em>Never highlight the active row with a background fill — that's noise; the bar is the system.</em>
                </p>
            </section>
        </div>
    `,
};

export const Footer = {
    name: "Footer",
    render: () => `
        <div class="sb-canvas">
            <header class="sb-page-header">
                <div class="sb-eyebrow">
                    <span>UI Primitives · Navigation · Footer</span>
                    <span>Parent mark + small links</span>
                </div>
                <div class="sb-page-title">Where the parent mark appears inside a product.</div>
            </header>

            <section class="sb-block">
                <div class="sb-section-label">Footer pattern</div>
                <footer style="border-top: var(--border-width-hairline) solid var(--color-brand-rule); padding-top: 32px; display: grid; grid-template-columns: 1fr 1fr 1fr 1fr; gap: 32px;">
                    <div>
                        <div class="sb-mark" style="border-left-width: var(--border-width-bar); padding-left: 14px;">
                            <span style="font-family: var(--font-display); font-weight: 700; font-size: 18px; letter-spacing: var(--tracking-wordmark); line-height: 1; color: var(--color-fg-primary);">SABOTEUR</span>
                            <span style="font-family: var(--font-sans); font-weight: 700; font-size: 10px; letter-spacing: 0.12em; line-height: 1; color: var(--color-fg-primary);">サボタージ員</span>
                        </div>
                        <div style="font-family: var(--font-mono); font-size: 10px; letter-spacing: var(--tracking-label); color: var(--color-fg-tertiary); text-transform: uppercase; margin-top: 24px;">© 2026 Saboteur LLC</div>
                    </div>
                    ${[
                        { h: "Products", links: ["OffBeat-FM", "GetWrite", "SAB/labs"] },
                        { h: "Company", links: ["About", "Manifesto", "Press"] },
                        { h: "Connect", links: ["Newsletter", "GitHub", "Mastodon"] },
                    ]
                        .map(
                            (col) => `
                        <div>
                            <div style="font-family: var(--font-mono); font-size: 10px; letter-spacing: var(--tracking-label-wide); color: var(--color-fg-tertiary); text-transform: uppercase; margin-bottom: 16px;">${col.h}</div>
                            <ul style="list-style: none; padding: 0; margin: 0; font-family: var(--font-sans); font-size: 13px; line-height: 2.2; color: var(--color-fg-primary);">
                                ${col.links.map((l) => `<li><a href="#" style="color: inherit; text-decoration: none;">${l}</a></li>`).join("")}
                            </ul>
                        </div>
                    `,
                        )
                        .join("")}
                </footer>
                <p class="sb-annotation">
                    The parent mark belongs in product footers and about pages only.<br>
                    <em>Inside a product the topbar shows the product mark — the parent only appears at the edges.</em>
                </p>
            </section>
        </div>
    `,
};
