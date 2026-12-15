/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#131110",
        coal: "#1D1A16",
        umber: "#29241E",
        paper: "#EFE7D3",
        cream: "#F6F0E1",
        sand: "#C9B995",
        copper: "#C07F45",
        copperlight: "#DEA964",
        rust: "#A85936",
        sage: "#8A8F7A",
        olive: "#6B705C",
      },
      fontFamily: {
        display: ['"Newsreader"', "Georgia", "serif"],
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
