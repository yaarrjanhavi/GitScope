/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0F172A",
        surface: "#0F172A",
        text: "#E2E8F0",
        primary: {
          DEFAULT: "#06B6D4",
          foreground: "#0F172A",
        },
        accent: "#06B6D4",
        border: "#3B3D3E",
        muted: "#64748B",
      },
      fontFamily: {
        sans: ["var(--font-source-sans)", "sans-serif"],
        mono: ["var(--font-source-code)", "monospace"],
      },
      backgroundImage: {
        "grid-pattern": "linear-gradient(to right, rgba(59, 61, 62, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(59, 61, 62, 0.1) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};
