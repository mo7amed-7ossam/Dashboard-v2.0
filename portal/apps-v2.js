/* Systems page v2: this is where the employee chooses which systems sit in «تطبيقاتي» on the home page
   (Mohamed 2026-11-28: «فين الشاشه اللى هيبقى فيها كل الابلكيشنز اللى هيختار منها يثبت مين فى الرئيسيه»).
   The Live cards are untouched; each gets one button, and a line above the grid says how many are pinned.
   The choice is kept in localStorage under "sb-my-apps" as the rows the home page draws its tiles from, so the two
   mockup pages agree. APEX: one row per employee and system (pinned, position), saved by an Ajax process; the limit
   of five is checked in PL/SQL, not only here. */
(function(){
  var MAX=5,KEY="sb-my-apps",DEF=["Sindflow","Odoo","Project Manager","مركز التدريب","Ayun"]; /* DEF = the five on the Live home today */
  var reg=document.getElementById("R18999516594562954928"),grid=reg&&reg.querySelector(".grid");if(!grid)return;
  /* the company Dashboard is for HR and management only (role-v2.js); no portal role in the mockup is one, so it never shows here.
     APEX: the card's region query filters it by the user's role (hiding is not security) */
  if(!/^(hr|mgmt)$/.test(window.SB_ROLE))[].forEach.call(grid.querySelectorAll(":scope>a"),function(c){if(c.querySelector("h3").textContent.trim()==="Dashboard")c.remove()});
  /* QA2 item 19: the note's sentence about Dashboard goes with the card (shown to HR and management only, role-v2.js css) */
  [].forEach.call(document.querySelectorAll("p>span"),function(s){var t=s.textContent,i=t.indexOf(" Dashboard هو");if(i<0)return;
    s.textContent=t.slice(0,i);var d=document.createElement("span");d.setAttribute("data-sb-dashboard","");d.textContent=t.slice(i);s.appendChild(d)});
  var cards=[].slice.call(grid.querySelectorAll(":scope>a"));
  function name(c){return c.querySelector("h3").textContent.trim()}
  /* what the home tile needs from a card */
  function row(c){var ic=c.querySelector("span"),p=c.querySelector("p");
    return {name:name(c),desc:p?p.textContent.trim():"",href:c.getAttribute("href"),color:ic.style.background||"#0A8BA0",icon:ic.querySelector("svg").outerHTML}}
  var pins;
  try{var saved=JSON.parse(localStorage.getItem(KEY)||"null");pins=saved?saved.map(function(r){return r.name}):null}catch(e){pins=null}
  if(!pins)pins=DEF.slice();
  pins=pins.filter(function(n){return cards.some(function(c){return name(c)===n})}).slice(0,MAX);
  function save(){var rows=pins.map(function(n){return row(cards.filter(function(c){return name(c)===n})[0])});
    try{localStorage.setItem(KEY,JSON.stringify(rows))}catch(e){}}
  console.assert(MAX===5&&DEF.length<=MAX);

  var PIN='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 4h6l-1 6 3 3H7l3-3ZM12 13v7"/></svg>';
  var bar=document.createElement("div");bar.className="v2s-bar flex flex-wrap items-center gap-[6px_16px] mb-[18px] px-[18px] py-3 rounded-[18px] [background:rgb(var(--sb-surface))] border-t border-solid border-[var(--sb-line)] border-r border-b border-l text-[14px] [&_>_div]:flex [&_>_div]:items-baseline [&_>_div]:gap-2.5 [&_[data-n]]:text-[rgb(var(--sb-soft-ink))] [&_[data-n]]:font-semibold [&_a]:ms-auto [&_a]:font-semibold [&_a]:text-[13.5px] [&_a]:text-[rgb(var(--sb-soft-ink))] [&_a]:min-h-[44px] [&&_a]:inline-flex [&&_a]:items-center";
  bar.innerHTML='<div><b>تطبيقاتي في الرئيسية</b><span data-n></span></div><p data-why hidden>وصلت إلى الحد الأقصى: '+MAX+' تطبيقات. أزل تطبيقًا لتثبيت غيره.</p><a href="home.html">عرض الرئيسية</a>';
  grid.parentNode.insertBefore(bar,grid);
  cards.forEach(function(c){c.querySelector("div").insertAdjacentHTML("beforeend",'<button type="button" class="v2s-pin inline-flex items-center gap-1.5 min-h-[40px] mt-3 px-3.5 py-0 rounded-full border-t border-solid border-[var(--sb-line2)] border-r border-b border-l text-[13px] font-semibold text-[rgb(var(--sb-ink2))] [transition:background-color_.15s,border-color_.15s,color_.15s] [&:hover:not(:disabled)]:border-[rgb(var(--sb-muted))] [&[aria-pressed=true]]:[background:var(--sb-soft)] [&[aria-pressed=true]]:border-transparent [&[aria-pressed=true]]:text-[rgb(var(--sb-soft-ink))] disabled:opacity-50 disabled:cursor-default">'+PIN+"<span></span></button>")});
  function draw(){var full=pins.length>=MAX;
    bar.querySelector("[data-n]").textContent=pins.length+" من "+MAX;bar.querySelector("[data-why]").hidden=!full;
    cards.forEach(function(c){var on=pins.indexOf(name(c))>=0,b=c.querySelector(".v2s-pin");
      b.setAttribute("aria-pressed",String(on));b.querySelector("span").textContent=on?"مثبّت في الرئيسية":"تثبيت في الرئيسية";
      b.disabled=!on&&full;b.title=!on&&full?"الرئيسية ممتلئة. أزل تطبيقًا أولًا.":""})}
  grid.addEventListener("click",function(e){var b=e.target.closest(".v2s-pin");if(!b)return;e.preventDefault(); /* the button never opens the system */
    var n=name(b.closest("a")),i=pins.indexOf(n);
    if(i>=0)pins.splice(i,1);else if(pins.length<MAX)pins.push(n);else return;
    save();draw();
    if(window.sbToast)window.sbToast(i>=0?"تمت الإزالة من الرئيسية":"تم التثبيت في الرئيسية")});
  draw();
})();
