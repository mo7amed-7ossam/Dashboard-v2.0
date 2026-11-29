/* ════ Sindbad · setup.js ════
   Tailwind setup (hybrid, 2026-11-04):
   - "tw-" classes  → compiled file #APP_FILES#sb-tw.min.css (build: tailwind.config.cjs, Tailwind 3.4.17).
     After adding new tw- classes, rebuild that file and re-upload it.
   - unprefixed classes → the Play CDN already loaded by the "Sindbad Blank" page template.
     This file only gives that runtime the Sindbad theme (colours, fonts, animations), plus the same dark-mode selector, so tokens
     like font-display / bg-sb-lime / animate-kb / max-w-wrap resolve.
   The previous version loaded a second Play CDN here; two runtimes shared window.tailwind and raced. */
(function () {
  if (window.sbTailwind) return; window.sbTailwind = true;
  var config = {
  "darkMode": ["selector", "[data-theme=\"dark\"]"],
  "theme": {
    "extend": {
      "colors": {
        "sb": {
          "deep": "#08343B",
          "sea": "#0A8BA0",
          "aqua": "#70CDDD",
          "lime": "#CFDD28",
          "limehi": "#DCE84A",
          "char": "#383837",
          "b300": "#70CDDD",
          "b500": "#0A8BA0",
          "b700": "#077585",
          "b900": "#053C45",
          "night": "#04161A",
          "bronze": "rgb(var(--sb-bronze) / <alpha-value>)",
          "bg": "rgb(var(--sb-bg) / <alpha-value>)",
          "surface": "rgb(var(--sb-surface) / <alpha-value>)",
          "surface2": "rgb(var(--sb-surface2) / <alpha-value>)",
          "ink": "rgb(var(--sb-ink) / <alpha-value>)",
          "ink2": "rgb(var(--sb-ink2) / <alpha-value>)",
          "muted": "rgb(var(--sb-muted) / <alpha-value>)",
          "soft-ink": "rgb(var(--sb-soft-ink) / <alpha-value>)",
          "line": "var(--sb-line)",
          "line2": "var(--sb-line2)",
          "soft": "var(--sb-soft)",
          "ring": "var(--sb-ring)"
        }
      },
      "fontFamily": {
        "display": [
          "Alexandria",
          "\"IBM Plex Sans Arabic\"",
          "system-ui",
          "sans-serif"
        ],
        "body": [
          "\"IBM Plex Sans Arabic\"",
          "Alexandria",
          "system-ui",
          "\"Segoe UI\"",
          "Tahoma",
          "sans-serif"
        ]
      },
      "boxShadow": {
        "sb": "var(--sb-sh)",
        "pop": "0 30px 60px -24px rgba(4,30,35,.5)"
      },
      "maxWidth": {
        "wrap": "1280px"
      },
      "keyframes": {
        "settle": {
          "from": {
            "transform": "scale(1.06)"
          },
          "to": {
            "transform": "none"
          }
        },
        "kb": {
          "from": {
            "transform": "scale(1.1)"
          },
          "to": {
            "transform": "scale(1.005)"
          }
        },
        "barL": {
          "from": {
            "clipPath": "inset(0 100% 0 0)"
          },
          "to": {
            "clipPath": "inset(0 0 0 0)"
          }
        },
        "barR": {
          "from": {
            "clipPath": "inset(0 0 0 100%)"
          },
          "to": {
            "clipPath": "inset(0 0 0 0)"
          }
        },
        "fill": {
          "from": {
            "width": "0"
          },
          "to": {
            "width": "100%"
          }
        },
        "rise": {
          "from": {
            "opacity": ".001",
            "transform": "translateY(14px)"
          },
          "to": {
            "opacity": "1",
            "transform": "none"
          }
        },
        "pop": {
          "from": {
            "opacity": ".001",
            "transform": "translateY(-8px) scale(.98)"
          },
          "to": {
            "opacity": "1",
            "transform": "none"
          }
        },
        "pulselime": {
          "0%": {
            "boxShadow": "0 0 0 0 rgba(207,221,40,.6)"
          },
          "70%,100%": {
            "boxShadow": "0 0 0 9px rgba(207,221,40,0)"
          }
        }
      },
      "animation": {
        "settle": "settle 1.6s cubic-bezier(.2,.7,.2,1) forwards",
        "kb": "kb 14s linear forwards",
        "barL": "barL .9s cubic-bezier(.76,0,.24,1) forwards",
        "barR": "barR .9s cubic-bezier(.76,0,.24,1) forwards",
        "fill": "fill 7s linear forwards",
        "rise": "rise .6s cubic-bezier(.2,.8,.2,1) both",
        "pop": "pop .2s ease-out",
        "pulselime": "pulselime 2.4s infinite"
      }
    }
  }
};
  function apply() { if (window.tailwind) { window.tailwind.config = config; return true; } return false; }
  if (!apply()) { document.addEventListener('DOMContentLoaded', apply); }
})();
