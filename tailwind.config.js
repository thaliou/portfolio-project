import daisyui from "daisyui"

/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [daisyui],

  // Seul le thème utilisé est inclus dans le CSS final.
  daisyui: {
    themes: ["dracula"],
    logs: false,
  },
}

export default config
