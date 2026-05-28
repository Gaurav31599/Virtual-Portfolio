/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#05070d",
        panel: "#0b111c",
        steel: "#8da2b8",
        signal: "#34d3ee",
        mint: "#6ee7b7",
        amberline: "#f6c177",
        violetline: "#a78bfa",
        navy: "#07142f",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 42px rgba(52, 211, 238, 0.18)",
        soft: "0 18px 55px rgba(15, 65, 140, 0.08)",
        blue: "0 16px 42px rgba(37, 99, 235, 0.22)",
      },
    },
  },
  plugins: [],
};
