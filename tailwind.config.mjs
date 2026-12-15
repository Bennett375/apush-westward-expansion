/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Archival editorial palette: paper ground, charcoal ink, oxide accent.
        ink: "#292923",
        coal: "#34342B",
        umber: "#3C3C31",
        paper: "#F2EBDD",
        cream: "#E9DFC8",
        aged: "#D8CCB6",
        sand: "#C9B995",
        copper: "#A34732",
        copperlight: "#CB7E63",
        rust: "#A34732",
        sage: "#77765F",
        olive: "#66654F",
      },
      fontFamily: {
        display: ['"Playfair Display"', "Georgia", "serif"],
        serif: ['"Source Serif 4"', "Georgia", "serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
        mono: ['"IBM Plex Mono"', "ui-monospace", "monospace"],
      },
      letterSpacing: {
        widest2: "0.32em",
      },
      maxWidth: {
        shell: "80rem",
      },
    },
  },
  plugins: [],
};
