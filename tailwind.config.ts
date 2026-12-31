// The colors themselves are in renderer/styles/index.css
const shades = (name: string, steps: number[]) =>
  Object.fromEntries(steps.map((step) => [step, `rgb(var(--${name}-${step}) / <alpha-value>)`]));

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./renderer/**/*.{html,js,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        surface: shades("surface", [50, 100, 200, 300, 400, 500, 600, 700, 800, 900]),
        accent: shades("accent", [400, 500, 600]),
      },
    },
  },
  plugins: [],
};
