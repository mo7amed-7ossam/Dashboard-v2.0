/* Header dropdowns: a short list beside a photo card that describes the item under the pointer.
   Mohamed 2026-11-30 picked «عرض مع بطاقة» from three options, then: «اعمل منها شكل بصوره». Each item has its own photo,
   tinted with the item's hue so the text stays readable; with no photo the card keeps the hue gradient alone.
   The card is decoration (aria-hidden): the links themselves stay the menu for keyboard and screen readers. */
(function(){
  var A="assets/images/",S="static/";
  var PH={"حسابي":A+"workspace.webp","طلباتي":A+"onboarding.webp","الشكاوى والمقترحات":A+"team.webp",
    "الأخبار":A+"leadership.webp","لحظات من السندباد":S+"album3_1.jpg","الزملاء":S+"hero_slide_2.jpg","عن الشركة":A+"kitchen.jpg","الهوية البصرية":A+"design.webp",
    "المكتبة":A+"shelves.jpg","التدريب":A+"demo.webp","مركز التدريب":A+"demo.webp","اللوائح":A+"living.jpg","السياسات":A+"living.jpg"};
  console.assert(PH["طلباتي"].indexOf("onboarding")>0);
  document.addEventListener("DOMContentLoaded",function(){
    [].forEach.call(document.querySelectorAll(".group\\/ng>div.absolute"),function(p){var items=p.querySelectorAll("a[role=menuitem]");if(!items.length)return;
      var f=document.createElement("div");f.className="v2nav-feat";f.setAttribute("aria-hidden","true");p.appendChild(f);
      function show(a){var ic=a.querySelector("span:first-child"),b=a.querySelector("b"),s=a.querySelector("small"),t=b?b.textContent.trim():"",u=PH[t];
        f.style.backgroundImage=u?'url("'+u+'")':"";f.classList.toggle("v2nav-ph",!!u);
        f.innerHTML='<span class="v2nav-fi">'+(ic?ic.innerHTML:"")+"</span><b>"+t+"</b><p>"+(s?s.textContent:"")+"</p><em>افتح الصفحة</em>";
        f.dataset.i=[].indexOf.call(items,a)%5}
      show(p.querySelector("a[aria-current=page]")||items[0]);
      [].forEach.call(items,function(a){a.addEventListener("mouseenter",function(){show(a)});a.addEventListener("focus",function(){show(a)})})})});
})();
