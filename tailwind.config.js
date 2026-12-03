/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#E4572E",
        dark: "#2E294E",
        cream: "#FFF8F0",
      },
      // Las 2 fuentes descargadas (assets/fonts) y cargadas en app/_layout.jsx
      fontFamily: {
        display: ["Poppins-Bold"],
        body: ["Inter-Regular"],
      },
    },
  },
  plugins: [],
};
