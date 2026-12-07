import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    container: { center: true, padding: { DEFAULT: "1.25rem", lg: "2rem" }, screens: { "2xl": "1240px" } },
    extend: {
      fontFamily: {
        sans: ["'DM Sans Variable'", "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        display: ["'Manrope Variable'", "'DM Sans Variable'", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        // Matches the Nordcall app (outbound-dialer12): --navy #121d38, --blue #4058dd, brand gradient #596ce7 → #3249ce.
        navy: { 950: "#0B1328", 900: "#121D38", 800: "#1A2747", 700: "#243357", 600: "#2E3F69" },
        electric: { 50: "#F1F3FF", 100: "#E4E8FC", 200: "#C9D0FA", 300: "#8F9CFF", 400: "#596CE7", 500: "#4058DD", 600: "#3249CE", 700: "#2A3DAE", 800: "#24348C" },
        sky: { 400: "#8F9CFF" },
        warm: { 400: "#EDAA67" },
        mint: { 500: "#19A57C" },
        ink: { 900: "#17233E", 700: "#3F4D68", 500: "#5D6A84", 400: "#8792A8", 300: "#A1AABC", 200: "#DDE2EC", 100: "#E9EDF4", 50: "#F7F8FB" },
      },
      boxShadow: {
        card: "0 1px 2px rgba(18,29,56,.04), 0 8px 24px -12px rgba(18,29,56,.12)",
        lift: "0 2px 4px rgba(18,29,56,.04), 0 24px 48px -16px rgba(18,29,56,.22)",
        glow: "0 0 0 1px rgba(64,88,221,.22), 0 14px 36px -12px rgba(50,73,206,.55)",
        frame: "0 0 0 1px rgba(18,29,56,.06), 0 40px 80px -30px rgba(18,29,56,.45), 0 18px 36px -18px rgba(18,29,56,.25)",
      },
      borderRadius: { "4xl": "2rem" },
      keyframes: {
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-8px)" } },
        pulseRing: { "0%": { transform: "scale(.8)", opacity: ".7" }, "100%": { transform: "scale(2.2)", opacity: "0" } },
        wave: { "0%,100%": { transform: "scaleY(.35)" }, "50%": { transform: "scaleY(1)" } },
        marquee: { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } },
        dash: { to: { strokeDashoffset: "0" } },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        pulseRing: "pulseRing 2s cubic-bezier(.2,.6,.4,1) infinite",
        wave: "wave 1.1s ease-in-out infinite",
        marquee: "marquee 40s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
