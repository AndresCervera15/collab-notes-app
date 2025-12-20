/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#3B82F6",
          hover: "#2563EB",
          light: "#DBEAFE",
        },
        collaborator: {
          1: "#FF6B6B",
          2: "#4ECDC4",
          3: "#45B7D1",
          4: "#FFA07A",
          5: "#98D8C8",
          6: "#F7DC6F",
          7: "#BB8FCE",
          8: "#85C1E2",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
      },
    },
  },
  plugins: [],
};
