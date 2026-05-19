import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"]
      },
      colors: {
        brand: {
          50: "#eefbf1",
          100: "#d7f6de",
          200: "#b1ebbf",
          300: "#7fd999",
          400: "#45c46b",
          500: "#21aa4f",
          600: "#14843a",
          700: "#116730",
          800: "#105227",
          900: "#0c441f"
        },
        earth: {
          50: "#fbf7ef",
          100: "#f2ead7",
          200: "#e8d8af",
          300: "#d8bb7c",
          400: "#c99f56",
          500: "#bb8740",
          600: "#a56e35",
          700: "#86542e",
          800: "#6e452b",
          900: "#5c3a27"
        }
      },
      boxShadow: {
        glow: "0 8px 32px -8px rgba(20,132,58,0.45), 0 2px 8px -2px rgba(20,132,58,0.2)",
        "glow-sm": "0 4px 16px -4px rgba(20,132,58,0.35)",
        "glow-lg": "0 20px 60px -12px rgba(20,132,58,0.55)",
        card: "0 8px 32px -12px rgba(20,132,58,0.18), 0 2px 8px -2px rgba(15,23,42,0.08)",
        "card-hover": "0 20px 60px -12px rgba(20,132,58,0.28), 0 8px 24px -8px rgba(15,23,42,0.12)",
        "inner-glow": "inset 0 1px 0 rgba(255,255,255,0.9), inset 0 -1px 0 rgba(20,132,58,0.05)"
      },
      backgroundImage: {
        "hero-mesh":
          "radial-gradient(circle at top left, rgba(255,255,255,0.9), transparent 40%), radial-gradient(circle at bottom right, rgba(33,170,79,0.18), transparent 35%)",
        "green-gradient": "linear-gradient(135deg, #14843a 0%, #21aa4f 50%, #45c46b 100%)",
        "card-gradient":
          "linear-gradient(145deg, rgba(255,255,255,0.95) 0%, rgba(238,251,241,0.7) 100%)"
      },
      animation: {
        "fade-up": "fadeUp 0.55s cubic-bezier(0.22, 1, 0.36, 1) both",
        "fade-in": "fadeIn 0.4s ease both",
        "scale-in": "scaleIn 0.4s cubic-bezier(0.22, 1, 0.36, 1) both",
        "banner-slide": "bannerSlide 0.5s cubic-bezier(0.22, 1, 0.36, 1) both",
        float: "float 3s ease-in-out infinite",
        shimmer: "shimmer 1.5s infinite"
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" }
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" }
        },
        scaleIn: {
          from: { opacity: "0", transform: "scale(0.94)" },
          to: { opacity: "1", transform: "scale(1)" }
        },
        bannerSlide: {
          "0%": { opacity: "0", transform: "translateX(24px) scale(0.98)" },
          "100%": { opacity: "1", transform: "translateX(0) scale(1)" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" }
        }
      },
      backdropBlur: {
        xs: "2px"
      }
    }
  },
  plugins: []
};

export default config;
