// Build from this directory with npx tailwindcss@3.4.17 -c tailwind.config.cjs -o utilities.css --minify
module.exports = {
  content: ["./index.html", "./privacy.html", "./terms.html"],
  theme: {
    extend: {
      colors: {
        primary: "#00695f",
        "primary-dark": "#063334",
        "primary-container": "#d0e4ea",
        "on-primary": "#ffffff",
        "on-background": "#092b2b",
        "surface-bright": "#ffffff",
        "surface-container-high": "#eae8e3",
        "outline-variant": "#c4c8c1",
        "surface-variant": "#e4e2dd",
        "surface-dim": "#dbdad5",
        "surface-container-lowest": "#ffffff",
        "surface-container-low": "#eff8f5",
        "surface-container-highest": "#e4e2dd",
        "surface-container": "#f0eee9",
        surface: "#ffffff",
        "on-surface": "#092b2b",
        "on-surface-variant": "#395557",
        outline: "#747872",
        "inverse-surface": "#1a2a30",
        green: "#22C55E",
      },
      fontFamily: {
        headline: ["DM"],
        body: ["DM"],
        label: ["DM"],
      },
      borderRadius: {
        DEFAULT: "0.125rem",
        lg: "0.25rem",
        xl: "0.5rem",
        full: "0.75rem",
      },
    },
  },
};
