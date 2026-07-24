/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand & Accent Colors
        electric: "#00f0ff",
        "purple-accent": "#9d4edf",
        "purple-light": "#e0aaff",
        
        // Background Surfaces
        "dark-bg": "#020208",
        "darker-bg": "#000000",
        "dark-card": "#010105",
        "glass-bg": "rgba(8, 8, 20, 0.65)",
        "glass-hover": "rgba(12, 12, 32, 0.8)",

        // Typography Colors
        primary: "#f8f9fa",
        secondary: "#94a3b8",
        dim: "#64748b",

        // Border Colors
        "border-glass": "rgba(0, 240, 255, 0.15)",
        "border-glass-hover": "rgba(0, 240, 255, 0.4)",
      },
      fontFamily: {
        title: ["var(--font-title)", "sans-serif"],
        body: ["var(--font-body)", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
