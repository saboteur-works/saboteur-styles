import "../styles/storybook.css";

/** @type {import('@storybook/html-vite').Preview} */
const preview = {
    parameters: {
        layout: "fullscreen",
        backgrounds: {
            default: "brand-black",
            values: [
                { name: "brand-black", value: "#0a0a0a" },
                { name: "brand-white", value: "#f5f4f0" },
                { name: "brand-surface", value: "#111110" },
                { name: "brand-surface2", value: "#161614" },
                { name: "getwrite-paper", value: "#f0ede6" },
            ],
        },
        options: {
            storySort: {
                order: [
                    "Introduction",
                    "Foundations",
                    [
                        "Overview",
                        "Colors",
                        "Text",
                        "Typography",
                        "Font Weights",
                        "Letter Spacing",
                        "Spacing",
                        "Radii",
                        "Borders",
                        "Line Height",
                        "Transitions",
                    ],
                    "Examples",
                    [
                        "Brand System",
                        [
                            "Primary Mark",
                            "Inverted Mark",
                            "Sub-Brands",
                            "Avatars",
                            "Color Tempo",
                            "OffBeat-FM",
                            "GetWrite",
                            "GetWrite Surface System",
                            "System Rules",
                            "Do / Don't",
                            "Decision Log",
                        ],
                        "UI Primitives",
                        ["Buttons", "Cards", "Inputs", "Badges", "Navigation"],
                    ],
                ],
            },
        },
    },
};

export default preview;
