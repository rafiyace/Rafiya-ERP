/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: "#13294b", foreground: "#ffffff" },
        primary: { DEFAULT: "#8d5535", foreground: "#ffffff" },
      },
    },
  },
  plugins: [],
};
