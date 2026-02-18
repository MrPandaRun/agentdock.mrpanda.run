/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        harbor: {
          night: "#08131d",
          slate: "#112333",
          teal: "#1ec8a5",
          amber: "#f2b35b",
          mist: "#d7e3eb",
          steel: "#6f8698",
        },
      },
      fontFamily: {
        display: ['"Chakra Petch"', "sans-serif"],
        body: ['"IBM Plex Sans"', "sans-serif"],
      },
      boxShadow: {
        card: "0 20px 44px -28px rgba(0, 0, 0, 0.75)",
      },
    },
  },
  plugins: [],
};
