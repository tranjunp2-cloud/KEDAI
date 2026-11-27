/** Kedai Hub DS — Tailwind theme (v3). Mirrors design-system/tokens/*.css (values from DisWeb Prototype, 2026-11-13). */
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx,html}"],
  darkMode: ["selector", '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)", side: "var(--side)", surface: { DEFAULT: "var(--surface)", 2: "var(--surface2)" }, input: "var(--input)",
        line: { DEFAULT: "var(--line)", 2: "var(--line2)" }, track: "var(--track)",
        ink: { DEFAULT: "var(--text)", 2: "var(--text2)", muted: "var(--muted)", faint: "var(--faint)" },
        acc: { DEFAULT: "var(--acc)", text: "var(--acc-text)", tint: "var(--acc-tint)", line: "var(--acc-line)" },
        cta: { DEFAULT: "var(--cta)", hover: "var(--cta-hover)" },
        ok: "var(--ok)", warn: "var(--warn)", bad: "var(--bad)", info: "var(--info)", vip: "var(--vip)",
        ch: { web: "var(--ch-web)", shopee: "var(--ch-shopee)", lazada: "var(--ch-lazada)", tiktok: "var(--ch-tiktok)", wa: "var(--ch-wa)" },
        orange: { 400: "#FF7726", 500: "#FF5F00", 700: "#C2410C" }, navy: { 900: "#002D62" },
      },
      fontFamily: { sans: ['"Be Vietnam Pro"', "Inter", "system-ui", "sans-serif"], mono: ['"JetBrains Mono"', "ui-monospace", "monospace"] },
      fontSize: { "10.5": "10.5px", "11": "11px", "11.5": "11.5px", "12": "12px", "12.5": "12.5px", "13": "13px", "13.5": "13.5px", "14": "14px", "15": "15px", "16": "16px", "18": "18px", "24": "24px", "26": "26px" },
      borderRadius: { xs: "4px", sm: "6px", md: "8px", tile: "10px", lg: "12px", card: "14px", section: "16px", pill: "99px" },
      height: { "ctl-xs": "28px", "ctl-sm": "30px", "ctl-md": "32px", "ctl-lg": "40px", "ctl-xl": "48px" },
      boxShadow: { xs: "0 1px 2px rgba(16,24,40,.06)", popover: "0 24px 48px -12px rgba(16,24,40,.2), 0 8px 16px -8px rgba(16,24,40,.1)", nudge: "0 18px 40px -12px rgba(16,24,40,.28), 0 4px 10px -4px rgba(16,24,40,.12)", drawer: "-24px 0 48px -24px rgba(16,24,40,.25)", cta: "0 12px 28px rgba(255,95,0,.28)", focus: "0 0 0 3px rgba(255,95,0,.25)" },
      transitionTimingFunction: { drawer: "cubic-bezier(.32,.72,0,1)" },
    },
  },
};
