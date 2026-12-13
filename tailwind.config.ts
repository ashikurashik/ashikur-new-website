import type { Config } from "tailwindcss";
// v7: colors come from CSS variables set on <body> by app/layout.tsx
// (lib/theme.ts themeStyleVars), so the admin Theme tab recolors the
// whole site without a rebuild. Fallbacks = Midnight Blue defaults.
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: "rgb(var(--primary-rgb, 198 242 30) / <alpha-value>)",
        secondary: "rgb(var(--secondary-rgb, 124 58 237) / <alpha-value>)",
        accent: "rgb(var(--accent-rgb, 198 242 30) / <alpha-value>)",
        darkBg: "var(--bg, #050505)",
      },
      fontFamily: { sans: ["var(--font, Inter)", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};
export default config;
