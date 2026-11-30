/* Header dropdowns: a short list beside a photo card that describes the item under the pointer.
   Mohamed 2026-11-30 picked «عرض مع بطاقة» from three options, then: «اعمل منها شكل بصوره». Each item has its own photo,
   tinted with the item's hue so the text stays readable; with no photo the card keeps the hue gradient alone.
   The card is decoration (aria-hidden): the links themselves stay the menu for keyboard and screen readers. */
(function(){
  var PH={"حسابي":"assets/images/workspace.webp","طلباتي":"assets/images/onboarding.webp","الشكاوى والمقترحات":"assets/images/team.webp",
    "الأخبار":"assets/images/leadership.webp","لحظات من السندباد":"static/album3_1.jpg","الزملاء":"static/hero_slide_2.jpg","عن الشركة":"assets/images/kitchen.jpg","الهوية البصرية":"assets/images/design.webp",
    "المكتبة":"assets/images/shelves.jpg","التدريب":"assets/images/demo.webp","مركز التدريب":"assets/images/demo.webp","اللوائح":"assets/images/living.jpg","السياسات":"assets/images/living.jpg"};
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
