import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        blush: "#ff8fbd",
        blushDeep: "#d74486",
        bubble: "#8fcfff",
        bubbleDeep: "#2f82d8",
        cream: "#fff8ee",
        ivory: "#fffdf8",
        linen: "#f7ead9",
        lavender: "#cbb7ff",
        plum: "#563057",
        charcoal: "#2f2634",
        mint: "#9de8d4",
        sunshine: "#f8cf71",
        gold: "#e6b95f"
      },
      boxShadow: {
        glowPink: "0 24px 80px rgba(255, 143, 189, 0.34)",
        glowBlue: "0 24px 80px rgba(143, 207, 255, 0.34)",
        glowGold: "0 20px 70px rgba(248, 207, 113, 0.26)",
        cardSoft: "0 24px 80px rgba(86, 48, 87, 0.12)",
        buttonLift: "0 18px 34px rgba(86, 48, 87, 0.18)"
      },
      fontFamily: {
        display: ["var(--font-display)", "var(--font-body)", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"]
      },
      keyframes: {
        floaty: {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-16px) rotate(6deg)" }
        },
        slowDrift: {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(1)" },
          "50%": { transform: "translate3d(18px, -22px, 0) scale(1.04)" }
        },
        softEnter: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        twinkle: {
          "0%, 100%": { opacity: "0.38", transform: "scale(0.82) rotate(0deg)" },
          "45%": { opacity: "1", transform: "scale(1.18) rotate(10deg)" }
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.78", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.04)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "100% 50%" }
        },
        revealPop: {
          "0%": { opacity: "0", transform: "scale(0.84) translateY(18px)" },
          "70%": { transform: "scale(1.05) translateY(-4px)" },
          "100%": { opacity: "1", transform: "scale(1) translateY(0)" }
        },
        ribbonSweep: {
          "0%": { transform: "translateX(-120%) skewX(-18deg)", opacity: "0" },
          "18%": { opacity: "0.72" },
          "100%": { transform: "translateX(140%) skewX(-18deg)", opacity: "0" }
        },
        progressFill: {
          "0%": { transform: "scaleX(0)" },
          "100%": { transform: "scaleX(1)" }
        },
        confettiFall: {
          "0%": { transform: "translate3d(0, -20vh, 0) rotate(0deg)", opacity: "1" },
          "100%": { transform: "translate3d(var(--drift), 115vh, 0) rotate(720deg)", opacity: "0.9" }
        }
      },
      animation: {
        floaty: "floaty 5s ease-in-out infinite",
        slowDrift: "slowDrift 12s ease-in-out infinite",
        softEnter: "softEnter 650ms ease-out both",
        twinkle: "twinkle 3.8s ease-in-out infinite",
        pulseGlow: "pulseGlow 4s ease-in-out infinite",
        shimmer: "shimmer 8s ease-in-out infinite alternate",
        revealPop: "revealPop 700ms cubic-bezier(0.2, 0.8, 0.2, 1) both",
        ribbonSweep: "ribbonSweep 1.9s ease-out 450ms both",
        progressFill: "progressFill 900ms cubic-bezier(0.2, 0.8, 0.2, 1) both",
        confettiFall: "confettiFall var(--duration) linear var(--delay) forwards"
      }
    }
  },
  plugins: []
};

export default config;
