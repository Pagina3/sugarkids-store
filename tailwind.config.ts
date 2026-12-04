import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sugar: {
          pink: "#F4B6D2",
          "pink-light": "#FCE8F2",
          "pink-soft": "#FDF3F8",
          turquoise: "#59C5C6",
          "turquoise-dark": "#3FA8A9",
          "turquoise-light": "#E3F6F6",
          lilac: "#C5A0D8",
          "lilac-light": "#F2EAF7",
          fuchsia: "#E94B91",
          "fuchsia-dark": "#D4357B",
          cream: "#FFF9F4",
          ink: "#3D2C3E",
          muted: "#7A657B",
        },
      },
      fontFamily: {
        display: ["var(--font-fredoka)", "Nunito", "system-ui", "sans-serif"],
        sans: ["var(--font-nunito)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        sugar: "0 10px 30px -10px rgba(233, 75, 145, 0.16), 0 4px 12px -4px rgba(89, 197, 198, 0.12)",
        "sugar-lg": "0 20px 45px -15px rgba(233, 75, 145, 0.22), 0 8px 20px -6px rgba(197, 160, 216, 0.18)",
        "sugar-card": "0 8px 24px -6px rgba(61, 44, 62, 0.08)",
      },
      borderRadius: {
        "3xl": "1.75rem",
        "4xl": "2.25rem",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
        sparkle: {
          "0%, 100%": { opacity: "0.5", transform: "scale(0.9)" },
          "50%": { opacity: "1", transform: "scale(1.15)" },
        },
      },
      animation: {
        float: "float 4s ease-in-out infinite",
        sparkle: "sparkle 2.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
