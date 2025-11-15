import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        night: "#0b0f14",
        graphite: "#161b22",
        platinum: "#e5e7eb",
        gold: "#d4af37"
      },
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "Inter", "Arial", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(212,175,55,0.35), 0 0 40px rgba(212,175,55,0.08)",
      },
      keyframes: {
        grain: {
          '0%': { transform: 'translate(0,0)' },
          '100%': { transform: 'translate(-100%, -100%)' }
        },
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' }
        }
      },
      animation: {
        grain: 'grain 8s steps(10) infinite',
        shimmer: 'shimmer 4s linear infinite'
      }
    },
  },
  plugins: [],
} satisfies Config;
