/* English version of the portal v2 and dashboard v2 mockups (Mohamed 2026-12-05: «اعمل نسخه انجليزى من البوابه و الداشفى»).
   The data and code stay Arabic; in English mode this file flips the page to LTR and translates what is shown, using
   the dictionary in i18n-en.js (built by tasks/english-2026-12-05/build.py). Language: ?lang=en|ar, kept in localStorage sb_lang.
   Arabic mode does nothing beyond defining sbLang(). Same file in both apps: edit the copy in tasks/english-2026-12-05 and run build.py. */
(function () {
  var m = location.search.match(/[?&]lang=(en|ar)\b/);
  try { if (m) localStorage.setItem("sb_lang", m[1]); } catch (e) {}
  var lang = "ar";
  try { lang = localStorage.getItem("sb_lang") === "en" ? "en" : "ar"; } catch (e) {}
  window.SB_LANG = lang;
  window.sbLang = function (l) {
    try { localStorage.setItem("sb_lang", l); } catch (e) {}
    location.href = location.href.replace(/([?&])lang=(en|ar)&?/, "$1").replace(/[?&]$/, "");
  };
  // Live's own «English» links (header menus, mobile sheet) switch the mockup's language
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a");
    if (a && /^(English|Arabic|العربية)$/.test(a.textContent.trim())) { e.preventDefault(); e.stopPropagation(); window.sbLang(lang === "en" ? "ar" : "en"); }
  }, true);
  // the dashboard writes each item in Arabic and English (Mohamed: «الداشبورد بقت بتخاطب نسختين»): the English it saves
  // wins over the dictionary in both apps (same origin, so the portal mockup sees it too). Defined in Arabic mode as well, where HR types.
  var U = {};
  try { U = JSON.parse(localStorage.getItem("sb_en_user") || "{}"); } catch (e) {}
  window.sbLearn = function (ar, en) {
    ar = String(ar || "").trim().replace(/\s+/g, " "); en = String(en || "").trim();
    if (!/[؀-ۿ]/.test(ar) || /[؀-ۿ]/.test(en)) return;
    if (en) U[ar] = en; else delete U[ar];
    try { localStorage.setItem("sb_en_user", JSON.stringify(U)); } catch (e) {}
  };
  if (lang !== "en") return;

  var H = document.documentElement;
  H.lang = "en"; H.dir = "ltr"; H.classList.remove("u-RTL"); H.classList.add("sb-en");
  // Alexandria's Latin is wide and heavy (Mohamed: «نوع الخط الانجلش سيء»): English gets a UI face; icon fonts and code keep theirs
  document.write('<link rel="preload" href="fonts/plus-jakarta-sans-latin.woff2" as="font" type="font/woff2" crossorigin>' +
    '<style>@font-face{font-family:"Plus Jakarta Sans";font-style:normal;font-weight:200 800;font-display:swap;src:url(fonts/plus-jakarta-sans-latin.woff2) format("woff2")}html.sb-en body,html.sb-en body :not(.fa):not([class^="fa-"]):not([class*=" fa-"]):not(.t-Icon):not(.a-Icon):not(code):not(pre):not(kbd):not(samp){font-family:"Plus Jakarta Sans",system-ui,-apple-system,"Segoe UI",sans-serif!important;letter-spacing:0}html.sb-en h1{letter-spacing:-.01em}html.sb-en main h1.font-extralight,html.sb-en h1[class*="font-extralight"]{font-weight:300!important;text-shadow:0 2px 24px rgba(0,0,0,.35)}html.sb-en .v2g-rail,html.sb-en #v2g-railw,html.sb-en .v2g-g>h3{display:none!important}</style>');
  document.write('<script src="' + (document.currentScript ? document.currentScript.src.replace(/i18n\.js(\?.*)?$/, "i18n-en.js$1") : "i18n-en.js") + '"><\/script>');

  var AR = /[؀-ۿ]/, NUM = /[0-9٠-٩]+(?:[.,][0-9]+)?/g;
  var RUN = /[؀-ۿ«](?:[؀-ۿً-ٟـ«»\s\-]*[؀-ۿ»])?/g;
  var PL = /\b(\d+) (employee|day|request|question|training|document|item|hour|minute|month|week|year|attempt|colleague|file|department|branch|complaint|reminder|member|badge|point|course|test|lesson|material|acknowledgement|leader|job|slide|system|time|answer|option|record|person|team)\b/g;
  var miss = window.SB_I18N_MISSING = {};

  function fill(v, nums) { var i = 0; return v.replace(/\{n\}/g, function () { return nums && i < nums.length ? nums[i++] : ""; }); }
  function look(k) { if (U[k] != null) return U[k]; var D = window.SB_EN || {}; var nums = k.match(NUM); var v = D[k.replace(NUM, "{n}")]; return v == null ? null : fill(v, nums); }
  function lookW(s) { // same, ignoring quotes and punctuation around it
    var m = s.match(/^([«»“”"'(\s،؛؟.:!·…\-]*)([\s\S]*?)([«»“”"')\s،؛؟.:!·…\-]*)$/);
    var w = look(s); if (w != null) return w;
    if (!m[2]) return null;
    var v = look(m[2]); return v == null ? null : m[1] + v + m[3];
  }
  var MIX = null; // dictionary keys that mix Arabic with Latin words or numbers, found inside longer text
  function mixed() {
    if (MIX) return MIX;
    var D = window.SB_EN || {}, ks = Object.keys(D).filter(function (k) { return /[A-Za-z]|\{n\}/.test(k) && AR.test(k) && k.length > 3; });
    ks.sort(function (a, b) { return b.length - a.length; });
    MIX = ks.length ? new RegExp(ks.map(function (k) { return k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\\\{n\\\}/g, "[0-9\\u0660-\\u0669]+(?:[.,][0-9]+)?"); }).join("|").replace(/^/, "(?<![\u0600-\u06FF])(?:") + ")(?![\u0600-\u06FF])", "g") : /$^/;
    return MIX;
  }
  var KEYS = null;
  function sentence(s) { // a sentence, or the start of one that the page cut short (excerpts, clamps)
    if (!AR.test(s)) return s;
    var v = lookW(s); if (v != null) return v;
    var short = function () { return s.replace(mixed(), function (r) { var x = look(r); return x == null ? r : x; }).replace(RUN, function (r) { var x = lookW(r); return x != null ? x : words(r); }); };
    if (s.split(" ").length <= 6) return short();
    var head = s.replace(/[\s.…]*$/, "").replace(/\s+\S*$/, "").replace(NUM, "{n}");
    KEYS = KEYS || Object.keys(window.SB_EN || {}).filter(function (k) { return k.length > 30; }).sort(function (a, b) { return a.length - b.length; });
    for (var i = 0; i < KEYS.length; i++) if (KEYS[i].indexOf(head) === 0) return fill(window.SB_EN[KEYS[i]], s.match(NUM)) + "…";
    if (s.split(" ").length <= 12) return short(); // a label built in code
    miss[s.slice(0, 40)] = 1; return s;
  }
  function words(run) { // longest dictionary match, word by word
    var w = run.split(/\s+/), out = [], i = 0, bad = false;
    while (i < w.length) {
      for (var j = w.length; j > i; j--) { var v = lookW(w.slice(i, j).join(" ")); if (v != null) { out.push(v); break; } }
      if (j === i) { miss[w[i]] = 1; bad = true; out.push(w[i]); i++; } else i = j;
    }
    return bad ? run : out.join(" "); // partly known: keep the Arabic whole, never half-translated
  }
  function tr(s) {
    if (!AR.test(s)) return s;
    var lead = s.match(/^\s*/)[0], tail = s.match(/\s*$/)[0], core = s.trim().replace(/\s+/g, " ").replace(/ر\.ع\.?/g, "OMR");
    var v = lookW(core);
    if (v == null && HARV) HARV[core.replace(NUM, "{n}")] = 1;
    if (v == null && /«[^»]+»/.test(core)) { // a sentence around a quoted title: «{q}» in the dictionary, the title on its own
      var qs = [], tq = lookW(core.replace(/«([^»]+)»/g, function (x, t) { qs.push(t); return "«{q}»"; }));
      if (tq != null) { var qi = 0; v = tq.replace(/\{q\}/g, function () { return tr(qs[qi++] || "").trim(); }); }
    }
    if (v == null && (core.split(" ").length > 6 || / · /.test(core))) v = core.split(/(\s·\s|(?<=[.!؟:])\s+|\s(?=[—–]\s))/).map(function (p, k) { return k % 2 ? p : sentence(p); }).join(""); // prose and «a · b» labels: piece by piece, never word by word
    if (v == null) v = core.replace(mixed(), function (r) { var x = look(r); return x == null ? r : x; })
      .replace(RUN, function (r) { var x = lookW(r); return x != null ? x : words(r); });
    v = v.replace(/«/g, "“").replace(/»/g, "”").replace(/،\s*/g, ", ").replace(/؟/g, "?").replace(/؛/g, ";")
         .replace(PL, function (a, n, w) { return n === "1" ? a : n + " " + w + (/(s|ch)$/.test(w) ? "es" : "s"); });
    return lead + v + tail;
  }
  window.sbTr = tr;
  var HARV = null;
  try { if (localStorage.getItem("sb_i18n_harvest") === "1") { HARV = JSON.parse(localStorage.getItem("sb_i18n_found") || "{}"); var save = function () { localStorage.setItem("sb_i18n_found", JSON.stringify(HARV)); }; setInterval(save, 500); addEventListener("pagehide", save); } } catch (e) {}
  // avatar initials: a lone Arabic letter next to a name becomes the first letter of the English name
  var AVQ = [];
  function avatars() {
    var q = AVQ; AVQ = [];
    q.forEach(function (n) {
      if (!n.parentNode || !/^[؀-ۿ]$/.test(n.data.trim())) return;
      for (var c = n.parentNode.parentNode, k = 0; c && k < 3; c = c.parentNode, k++) {
        var m = (c.textContent || "").match(/[A-Z][a-z'’]+(?:[ -][A-Z][a-z'’]+)+/);
        if (m) { n.data = m[0].split(/[ -]/).filter(function (w) { return !/^(Al|El)$/.test(w); }).slice(0, 2).map(function (w) { return w[0]; }).join(""); return; }
      }
      var t = tr(n.data); if (t !== n.data) n.data = t; // not an avatar: a unit letter such as «س»
    });
  }

  var ATTR = ["placeholder", "title", "aria-label", "alt", "data-tip", "data-title"];
  function el(e) {
    if (e.dir === "rtl") e.dir = "ltr";
    if (e.classList && e.classList.contains("u-RTL")) e.classList.remove("u-RTL");
    for (var i = 0; i < ATTR.length; i++) { var a = e.getAttribute(ATTR[i]); if (a && AR.test(a)) { var t = tr(a); if (t !== a) e.setAttribute(ATTR[i], t); } } // same value again would re-fire the observer
    if (e.tagName === "OPTION" && !e.hasAttribute("value")) e.setAttribute("value", e.textContent); // code reads the Arabic value
    if (e.tagName === "INPUT" && /^(button|submit|reset)$/.test(e.type) && AR.test(e.value)) e.value = tr(e.value);
  }
  function walk(root) {
    if (root.nodeType === 3) { text(root); return; }
    if (root.nodeType !== 1) return;
    if (/^(SCRIPT|STYLE|TEXTAREA|NOSCRIPT)$/.test(root.tagName)) return;
    el(root);
    var it = document.createTreeWalker(root, 5, null), n;
    while ((n = it.nextNode())) {
      if (n.nodeType === 1) { if (/^(SCRIPT|STYLE|NOSCRIPT)$/.test(n.tagName)) continue; el(n); }
      else text(n);
    }
  }
  function text(n) {
    var p = n.parentNode; if (!p || /^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName)) return;
    if (p.closest && p.closest('[translate="no"]')) return; // data that must stay Arabic (e.g. «الاسم بالعربي»)
    if (/^\s*[؀-ۿ]\s*$/.test(n.data)) { if (!AVQ.length) setTimeout(avatars, 0); AVQ.push(n); return; }
    if (AR.test(n.data)) { var v = tr(n.data); if (v !== n.data) n.data = v; }
    else if (n.data.trim() === "English" && p.closest && p.closest("a")) n.data = n.data.replace("English", "Arabic");
  }
  function title() { if (AR.test(document.title)) { var t = tr(document.title); if (t !== document.title) document.title = t; } } // a title that keeps some Arabic must not set itself again forever

  function start() {
    walk(document.body); title();
    var burst = 0, t0 = Date.now();
    var mo = new MutationObserver(function (ms) {
      if (Date.now() - t0 > 1000) { t0 = Date.now(); burst = 0; }
      if ((burst += ms.length) > 5000) { // a page script fighting the translation: stop instead of hanging the tab
        mo.disconnect(); window.SB_I18N_LOOP = ms.slice(0, 5).map(function (m) { return m.type + " " + (m.target.nodeName) + " " + (m.attributeName || "") + " " + String(m.target.textContent || "").slice(0, 60); });
        console.warn("i18n: stopped, mutation loop", window.SB_I18N_LOOP); return;
      }
      for (var i = 0; i < ms.length; i++) {
        var m = ms[i];
        if (m.type === "childList") for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]);
        else if (m.type === "characterData") text(m.target);
        else el(m.target);
      }
      title();
    });
    mo.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR.concat(["dir", "class", "value"]) });
    var t = document.querySelector("title"); if (t) new MutationObserver(title).observe(t, { childList: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  var alert0 = window.alert, confirm0 = window.confirm, prompt0 = window.prompt;
  window.alert = function (s) { return alert0.call(window, tr(String(s))); };
  window.confirm = function (s) { return confirm0.call(window, tr(String(s))); };
  window.prompt = function (s, d) { return prompt0.call(window, tr(String(s)), d); };
})();
