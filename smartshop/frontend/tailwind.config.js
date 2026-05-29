/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          dark:   "#0f2044",   // dark navy — sidebar, navbar
          mid:    "#1a3a6b",   // medium blue — card headers, table headers
          sky:    "#38bdf8",   // bright sky blue — primary buttons
          skyHov: "#0ea5e9",   // button hover
          light:  "#e0f2fe",   // very light blue — hover rows
        }
      }
    }
  },
  plugins: []
};
