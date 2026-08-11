import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 温暖亲和绿医疗主题
        brand: {
          DEFAULT: "#1f9d7f",
          soft: "#e7f4ef",
          2: "#37b89a",
        },
        accent: { DEFAULT: "#f2a65a", soft: "#fdf0e2" },
        ink: "#2b3a38",
        sub: "#6f7d7b",
        line: "#e8efec",
        surface: "#ffffff",
        canvas: "#f4f7f5",
        // 严重度分档
        sev: { 0: "#4caf8f", 1: "#7bc47f", 2: "#e0b13d", 3: "#e0803d", 4: "#e0533d" },
      },
      fontFamily: {
        sans: ["-apple-system", "BlinkMacSystemFont", "PingFang SC", "Microsoft YaHei", "Segoe UI", "sans-serif"],
      },
      boxShadow: {
        card: "0 6px 20px rgba(31,157,127,0.06)",
      },
    },
  },
  plugins: [],
};

export default config;
