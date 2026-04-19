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
        ink: {
          50: "#F7F6F3",
          100: "#EDEBE5",
          200: "#D9D5CA",
          300: "#B8B1A1",
          400: "#8A8370",
          500: "#5C5546",
          600: "#423D32",
          700: "#2E2A22",
          800: "#1C1A14",
          900: "#0E0D0A",
        },
        sand: {
          50: "#FBF9F4",
          100: "#F3EFE4",
          200: "#E7DFC9",
          300: "#D6C9A5",
          400: "#BFAD7E",
        },
        accent: {
          DEFAULT: "#A67B5B",
          dark: "#7C5A3F",
          light: "#C79D78",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-fraunces)", "Georgia", "serif"],
      },
      letterSpacing: {
        "tightest": "-0.04em",
        "widest-2": "0.3em",
      },
      boxShadow: {
        soft: "0 10px 40px -20px rgba(28, 26, 20, 0.25)",
        elevated: "0 30px 80px -30px rgba(28, 26, 20, 0.35)",
      },
      animation: {
        shimmer: "shimmer 2.2s linear infinite",
        "fade-up": "fadeUp 0.8s cubic-bezier(0.22, 1, 0.36, 1) both",
        marquee: "marquee 40s linear infinite",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.19, 1, 0.22, 1)",
        "in-out-quint": "cubic-bezier(0.83, 0, 0.17, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
