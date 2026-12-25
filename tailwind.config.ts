import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    // Everything is square. Circles are written explicitly as rounded-[50%].
    borderRadius: { none: "0", sm: "0", DEFAULT: "0", md: "0", lg: "0", xl: "0", "2xl": "0", "3xl": "0", full: "0", xl2: "0" },
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: "hsl(var(--card))",
        "card-foreground": "hsl(var(--card-foreground))",
        muted: "hsl(var(--muted))",
        "muted-foreground": "hsl(var(--muted-foreground))",
        border: "hsl(var(--border))",
        accent: "hsl(var(--accent))",
        "accent-foreground": "hsl(var(--accent-foreground))",
        ink: "hsl(var(--ink))",
        field: "hsl(var(--field))",
        rec: "hsl(var(--rec))",
        amber: "hsl(var(--amber))",
        live: "hsl(var(--live))",
        p1: "#3a8dff",
        p2: "#19c7a0",
        ember: "#ff8a3d",
        gold: "#ffcf3f",
      },
      fontFamily: {
        sans: ['"JetBrains Mono Variable"', "ui-monospace", "SFMono-Regular", "monospace"],
        serif: ['"Pixelify Sans Variable"', '"JetBrains Mono Variable"', "monospace"],
        pixel: ['"Pixelify Sans Variable"', '"JetBrains Mono Variable"', "monospace"],
        label: ['"Silkscreen"', '"Pixelify Sans Variable"', "monospace"],
        mono: ['"JetBrains Mono Variable"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        floaty: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-6px)" } },
      },
      animation: { marquee: "marquee 50s linear infinite", floaty: "floaty 5s steps(6) infinite" },
    },
  },
  plugins: [],
};
export default config;
