import { mergeConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

/** @type {import('@storybook/html-vite').StorybookConfig} */
const config = {
    framework: "@storybook/html-vite",
    stories: [
        "../stories/**/*.mdx",
        "../stories/**/*.stories.@(js|mjs|ts)",
    ],
    addons: ["@storybook/addon-docs"],
    async viteFinal(viteConfig) {
        return mergeConfig(viteConfig, {
            plugins: [tailwindcss()],
        });
    },
};

export default config;
