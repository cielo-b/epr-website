import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        hill: { DEFAULT: "#1F5B3A", deep: "#143D27", soft: "#E6EFE8" },
        kivu: { DEFAULT: "#1D4E6E", soft: "#E3EDF3" },
        ochre: "#A86A1F",
        // The green of the map in EPR's logo: rules and marks only (too light for text on white).
        leaf: "#24B14B",
        ink: { DEFAULT: "#17201A", 2: "#475449", 3: "#6E7A71" },
        line: "#D9E0D8",
        mist: "#F2F5F1",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      maxWidth: { page: "76rem", prose: "40rem" },
    },
  },
} satisfies Config;
