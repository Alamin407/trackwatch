/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#111827",
        accentColor: "#EA3C3C",
        lightBlue: "#D0E4FE",
        yellowlight: "#FEEFB3",
        redlight: "#FEE0E0",
        greenlight: "#CCFADC",
        lightgray: "#9ca3af",
        darkgray: '#374151',
        graylight: '#F6F7F8',
        graybdr: '#E5E7EB',
      },
    },
  },
  plugins: [],
}