import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
        body: ["system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
      },
      colors: {
        "primary-green": "#008600",
        "alert-red": "#FF818C",
        "text-primary": "#111827",
        "text-secondary": "#6B7280",
        "surface-widget": "#FFFFFF",
      },
    },
  },
  plugins: [],
};

export default config;
