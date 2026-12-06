/* Tailwind (Play CDN) config for the dashboard v2 pages, the same way OLIVA loads it: CDN in the page head, this config after it.
   Colours are the dashboard tokens from v2/ui.css, read from CSS variables in base.css, so light/dark follow data-theme. */
tailwind.config = {
  corePlugins: { preflight: false },
  blocklist: ["table"],  /* "table" is a class name in the mockups (card table), not display:table */  /* ui.css has its own resets (in base.css); keep them */
  darkMode: ["variant", '[data-theme="dark"] &'],  /* same specificity as the css it replaces */
  theme: {
    screens: { sm: "761px", md: "1001px", lg: "1101px", xl: "1151px" },
    extend: {
      colors: {
        sea: "#0A8BA0", aqua: "#70CDDD", lime: "#CFDD28", char: "#383837",
        teal: "var(--teal)", bg: "var(--bg)", card: "var(--card)", sub: "var(--sub)",
        ink: "var(--ink)", m: "var(--m)", line: "var(--line)", pri: "var(--pri)", "on-pri": "var(--on-pri)",
        soft: "var(--soft)", "on-soft": "var(--on-soft)", limebg: "var(--limebg)", "on-lime": "var(--on-lime)",
        hover: "var(--hover)", late: "var(--late)", bad: "var(--bad)", ok: "#9AAE00"
      },
      fontFamily: {
        d: ['"Alexandria"', '"IBM Plex Sans Arabic"', "sans-serif"],
        b: ['"IBM Plex Sans Arabic"', "Tahoma", "sans-serif"]
      },
      backgroundImage: {
        grad: "linear-gradient(135deg,#2BB8C9 0%,#0A8BA0 100%)",
        hatch: "repeating-linear-gradient(135deg,#0A8BA0 0 5px,#46AFC0 5px 9px)",
        side: "linear-gradient(170deg,#12A3B8 0%,#0A8BA0 45%,#076C7D 100%)"
      }
    }
  }
};
