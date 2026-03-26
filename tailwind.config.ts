import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: "var(--bg-primary)",
          elevated: "var(--bg-elevated)",
          surface: "var(--bg-surface)",
          "surface-2": "var(--bg-surface-2)",
          "surface-3": "var(--bg-surface-3)",
        },
        border: {
          subtle: "var(--border-subtle)",
          default: "var(--border-default)",
          hover: "var(--border-hover)",
          active: "var(--border-active)",
        },
        text: {
          primary: "var(--text-primary)",
          secondary: "var(--text-secondary)",
          muted: "var(--text-muted)",
          disabled: "var(--text-disabled)",
        },
        accent: {
          primary: "var(--accent-primary)",
          "primary-hover": "var(--accent-primary-hover)",
          "primary-pressed": "var(--accent-primary-pressed)",
          "subtle-bg": "var(--accent-subtle-bg)",
          "subtle-bg-hover": "var(--accent-subtle-bg-hover)",
          "subtle-border": "var(--accent-subtle-border)",
        },
        status: {
          healthy: "var(--status-healthy)",
          "healthy-bg": "var(--status-healthy-bg)",
          degraded: "var(--status-degraded)",
          "degraded-bg": "var(--status-degraded-bg)",
          offline: "var(--status-offline)",
          "offline-bg": "var(--status-offline-bg)",
        },
      },
      borderRadius: {
        sm: "var(--radius-sm)",
        md: "var(--radius-md)",
        lg: "var(--radius-lg)",
        xl: "var(--radius-xl)",
        "2xl": "var(--radius-2xl)",
        full: "var(--radius-full)",
      },
      boxShadow: {
        none: "var(--shadow-none)",
        sm: "var(--shadow-sm)",
        md: "var(--shadow-md)",
        lg: "var(--shadow-lg)",
        glow: "var(--shadow-glow)",
      },
      zIndex: {
        base: "0",
        card: "10",
        sticky: "100",
        overlay: "200",
        modal: "300",
      },
    },
  },
  plugins: [],
};

export default config;
