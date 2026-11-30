import type { Config } from "tailwindcss";

// Tokens copied 1:1 from the Stitch export (Obsidian Signal design system).
const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}", "./src/content/**/*.html"],
  theme: {
    extend: {
      colors: {
        "on-secondary-container": "#00686f", "surface-container-low": "#1b1b22", error: "#ffb4ab",
        "on-secondary-fixed": "#002022", "on-tertiary-fixed": "#002113", "on-error": "#690005",
        primary: "#dcb8ff", "surface-variant": "#34343c", "on-secondary-fixed-variant": "#004f54",
        "on-surface-variant": "#cfc2d7", "error-container": "#93000a", "primary-container": "#8a2be2",
        "surface-dim": "#13131a", "tertiary-fixed-dim": "#4edea3", "on-primary-fixed": "#2c0051",
        "on-primary-container": "#ffffff", "on-tertiary": "#003824", "on-tertiary-container": "#6dfabc",
        "surface-container-lowest": "#0e0e15", "on-tertiary-fixed-variant": "#005236", "primary-fixed": "#efdbff",
        surface: "#13131a", "primary-fixed-dim": "#dcb8ff", "outline-variant": "#4c4354",
        "secondary-container": "#00eefc", "tertiary-container": "#00724e", "secondary-fixed-dim": "#00dbe9",
        background: "#13131a", "surface-tint": "#dcb8ff", "on-error-container": "#ffdad6",
        "inverse-on-surface": "#303038", "secondary-fixed": "#7df4ff", "on-primary": "#480081",
        "inverse-primary": "#8422dc", "on-surface": "#e4e1ec", tertiary: "#4edea3", "surface-bright": "#393841",
        "inverse-surface": "#e4e1ec", "on-primary-fixed-variant": "#6700b5", "surface-container": "#1f1f26",
        "on-secondary": "#00363a", "surface-container-high": "#2a2931", outline: "#aba1b4", secondary: "#d3fbff",
        "surface-container-highest": "#34343c", "on-background": "#e4e1ec", "tertiary-fixed": "#6ffbbe",
      },
      // `full` was 0.75rem in the Stitch export, but the design doc specifies true pills/circles for badges, scrubbers and play buttons
      borderRadius: { DEFAULT: "0.125rem", lg: "0.25rem", xl: "0.5rem", full: "9999px" },
      spacing: {
        gutter: "1.5rem", "space-xs": "0.25rem", "margin-mobile": "1.25rem", "space-md": "1rem",
        "gutter-mobile": "1rem", "space-sm": "0.5rem", margin: "3rem", "space-xl": "2.5rem", "space-lg": "1.5rem",
      },
      fontFamily: {
        "body-sm": ["Space Grotesk"], "headline-sm": ["Syne"], "body-lg": ["Space Grotesk"], "body-md": ["Space Grotesk"],
        "label-lg": ["Space Mono"], "label-sm": ["Space Mono"], "headline-lg-mobile": ["Syne"], "headline-xl-mobile": ["Syne"],
        "headline-xl": ["Syne"], "headline-md": ["Syne"], "headline-lg": ["Syne"], "label-md": ["Space Mono"],
        // `font-mono` must be the design's mono, not the OS default (ui-monospace)
        mono: ["Space Mono", "ui-monospace", "monospace"],
      },
      // Readability pass: the Stitch sizes (10px labels, 13–15px body) were too small on real screens.
      fontSize: {
        "body-sm": ["14px", { lineHeight: "22px", letterSpacing: "0.005em", fontWeight: "400" }],
        "headline-sm": ["21px", { lineHeight: "28px", letterSpacing: "-0.005em", fontWeight: "700" }],
        "body-lg": ["19px", { lineHeight: "31px", letterSpacing: "-0.005em", fontWeight: "400" }],
        "body-md": ["16px", { lineHeight: "26px", letterSpacing: "0em", fontWeight: "400" }],
        "label-lg": ["15px", { lineHeight: "22px", letterSpacing: "0.05em", fontWeight: "700" }],
        "label-sm": ["12px", { lineHeight: "16px", letterSpacing: "0.06em", fontWeight: "400" }],
        // fluid on phones so long uppercase words ("PRODUCTION") never overflow a 320–440px screen
        "headline-lg-mobile": ["clamp(24px, 7.5vw, 30px)", { lineHeight: "1.2", letterSpacing: "-0.015em", fontWeight: "700" }],
        "headline-xl-mobile": ["clamp(24px, 8vw, 40px)", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "800" }],
        "headline-xl": ["64px", { lineHeight: "68px", letterSpacing: "-0.03em", fontWeight: "800" }],
        "headline-md": ["28px", { lineHeight: "34px", letterSpacing: "-0.01em", fontWeight: "700" }],
        "headline-lg": ["44px", { lineHeight: "50px", letterSpacing: "-0.02em", fontWeight: "700" }],
        "label-md": ["13px", { lineHeight: "18px", letterSpacing: "0.05em", fontWeight: "400" }],
      },
    },
  },
  plugins: [],
};
export default config;
