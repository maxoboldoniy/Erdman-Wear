import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: "hsl(var(--card))",
        "card-foreground": "hsl(var(--card-foreground))",
        muted: "hsl(var(--muted))",
        "muted-foreground": "hsl(var(--muted-foreground))",
        border: "hsl(var(--border))",
        primary: "hsl(var(--primary))",
        "primary-foreground": "hsl(var(--primary-foreground))",
        accent: "hsl(var(--accent))",
        "accent-foreground": "hsl(var(--accent-foreground))",
        destructive: "hsl(var(--destructive))",
        ring: "hsl(var(--ring))"
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)"
      },
      boxShadow: {
        "chrome-sm": "0 1px 2px rgba(255, 255, 255, 0.14), 0 8px 24px rgba(0, 0, 0, 0.38)",
        "chrome-md": "0 1px 2px rgba(255, 255, 255, 0.18), 0 18px 48px rgba(0, 0, 0, 0.54)"
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"]
      },
      letterSpacing: {
        tightest: "-0.08em"
      },
      backgroundImage: {
        grain:
          "radial-gradient(circle at 15% 30%, rgba(255,255,255,0.08) 0, transparent 40%), radial-gradient(circle at 85% 70%, rgba(148,163,184,0.08) 0, transparent 48%)"
      }
    }
  },
  plugins: []
};

export default config;
