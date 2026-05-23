export default {
    title: "Examples/Brand System/Avatars",
};

const SIZES = [
    { size: 64, fontSize: 36, borderWidth: 2.5 },
    { size: 48, fontSize: 26, borderWidth: 2.5 },
    { size: 32, fontSize: 18, borderWidth: 1.5 },
];

const avatar = (variant, size) => {
    let bg, color, border;
    if (variant === "parent") {
        bg = "var(--color-brand-black)";
        border = `${size.borderWidth}px solid var(--color-brand-white)`;
        color = "var(--color-brand-white)";
    } else if (variant === "labs") {
        bg = "var(--color-brand-black)";
        border = `${size.borderWidth}px solid var(--color-brand-red)`;
        color = "var(--color-brand-white)";
    } else {
        bg = "var(--color-brand-red)";
        border = "none";
        color = "var(--color-brand-white)";
    }
    return `
        <div style="display: flex; flex-direction: column; align-items: center; gap: 6px;">
            <div style="width: ${size.size}px; height: ${size.size}px; border-radius: 50%; background: ${bg}; border: ${border}; display: flex; align-items: center; justify-content: center; overflow: hidden;">
                <span style="font-family: var(--font-sans); font-weight: 700; font-size: ${size.fontSize}px; line-height: 1; color: ${color};">員</span>
            </div>
            <span style="font-family: var(--font-mono); font-size: 9px; letter-spacing: 0.1em; color: var(--color-fg-tertiary);">${size.size}</span>
        </div>
    `;
};

const group = (variant, label) => `
    <div style="display: flex; flex-direction: column; gap: 10px;">
        <div style="font-family: var(--font-mono); font-size: 10px; letter-spacing: var(--tracking-label); color: var(--color-fg-tertiary); text-transform: uppercase;">${label}</div>
        <div style="display: flex; gap: 10px; align-items: flex-end;">
            ${SIZES.map((s) => avatar(variant, s)).join("")}
        </div>
    </div>
`;

export const System = {
    name: "Avatar system",
    render: () => `
        <div class="sb-canvas">
            <header class="sb-page-header">
                <div class="sb-eyebrow">
                    <span>Brand System · Avatars</span>
                    <span>Parent · Labs · Works</span>
                </div>
                <div class="sb-page-title">員 — the worker glyph. Three treatments, one shape.</div>
            </header>

            <section class="sb-block">
                <div class="sb-section-label">04 — Avatar system</div>
                <div style="display: flex; gap: 40px; flex-wrap: wrap; align-items: flex-start;">
                    ${group("parent", "Parent — outlined white")}
                    ${group("labs", "Labs — outlined red")}
                    ${group("works", "Works — red fill")}
                </div>
                <p class="sb-annotation">
                    Parent: neutral root. Labs: active, supporting. Works: the priority — bold, no qualifier.<br>
                    <em>S/filled is the universal fallback below 48px for all three orgs.</em>
                </p>
            </section>
        </div>
    `,
};
