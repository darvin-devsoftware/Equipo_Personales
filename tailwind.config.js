/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "on-background": "#1b1c1c",
        "outline": "#74796e",
        "inverse-on-surface": "#f3f0ef",
        "on-primary-fixed": "#072101",
        "on-secondary-container": "#785d29",
        "primary": "#19330f",
        "on-tertiary-fixed": "#001f26",
        "tertiary-fixed-dim": "#69d5ed",
        "surface-container": "#f0eded",
        "surface-dim": "#dcd9d9",
        "error": "#ba1a1a",
        "on-primary-fixed-variant": "#324e26",
        "secondary-fixed": "#ffdea7",
        "tertiary-container": "#004a57",
        "surface-container-lowest": "#ffffff",
        "surface": "#fcf9f8",
        "outline-variant": "#c3c8bc",
        "on-tertiary": "#ffffff",
        "on-secondary-fixed-variant": "#5b4311",
        "error-container": "#ffdad6",
        "tertiary-fixed": "#a8edff",
        "on-secondary-fixed": "#271900",
        "inverse-primary": "#afd09d",
        "secondary-fixed-dim": "#e5c184",
        "on-tertiary-container": "#4fbed6",
        "secondary": "#755a27",
        "on-tertiary-fixed-variant": "#004e5b",
        "surface-container-high": "#eae7e7",
        "surface-tint": "#49663c",
        "tertiary": "#00323b",
        "surface-container-low": "#f6f3f2",
        "on-surface": "#1b1c1c",
        "on-secondary": "#ffffff",
        "primary-container": "#2f4a23",
        "on-error-container": "#93000a",
        "primary-fixed-dim": "#afd09d",
        "surface-variant": "#e5e2e1",
        "on-primary-container": "#99b988",
        "on-primary": "#ffffff",
        "inverse-surface": "#303030",
        "surface-bright": "#fcf9f8",
        "primary-fixed": "#cbecb7",
        "surface-container-highest": "#e5e2e1",
        "secondary-container": "#fdd898",
        "on-error": "#ffffff",
        "background": "#fcf9f8",
        "on-surface-variant": "#43483f"
      },
      borderRadius: {
        "DEFAULT": "0.125rem",
        "lg": "0.25rem",
        "xl": "0.5rem",
        "full": "0.75rem"
      },
      fontFamily: {
        "headline": ["Space Grotesk", "sans-serif"],
        "body": ["Inter", "sans-serif"],
        "label": ["Inter", "sans-serif"]
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries')
  ],
}

