export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        bg2: "var(--bg2)",
        card: "var(--card)",
        el: "var(--el)",
        ac: "var(--ac)",
        bur: "var(--bur)",
        gold: "var(--gold)",
        tx: "var(--tx)",
        tx2: "var(--tx2)",
        bd: "var(--bd)",
      },
      fontFamily: {
        display: ['"Playfair Display"', "serif"],
        sans: ["Manrope", "sans-serif"],
        mono: ['"DM Mono"', "monospace"],
      },
    },
  },
};
