/* Header dropdowns: a short list beside a photo card that describes the item under the pointer.
   Mohamed 2026-11-30 picked «عرض مع بطاقة» from three options, then: «اعمل منها شكل بصوره». Each item has its own photo,
   tinted with the item's hue so the text stays readable; with no photo the card keeps the hue gradient alone.
   The card is decoration (aria-hidden): the links themselves stay the menu for keyboard and screen readers. */
(function(){
  /* photos chosen one by one for what each page is about (Mohamed 2026-11-30: «عايزك تركز اوى فى الصور»), no text-bearing
     posters, no selfies; [file, focus]. menu-*.webp / sb-*.webp come from tools/make_menu_art.py (Sindbad's own showroom photos, some with glass interface pieces). The banner-* files fade to teal on their right half, so they are framed from the left. */
  /* sm-*: GPT re-made from real posts on Sindbad's Instagram (sindbad.oppein), same people and places, the post's
     text and badges removed (tasks/sindbad-social-2026-11-30/gen_gpt.sh). sb-*: Sindbad's showroom photos, graded. */
  var PH={
    "حسابي":["assets/images/sm-account.webp","center"],            /* the employee at his desk */
    "طلباتي":["assets/images/sm-requests.webp","center"],          /* the Sindbad app, a month with leave marked */
    "الشكاوى والمقترحات":["assets/images/sm-complaints.webp","center"], /* «آراء عملائنا»: a bubble with five stars */
    "الأخبار":["assets/images/sm-news.webp","center"],             /* the Sindbad project in Al Maabilah at dusk */
    "لحظات من السندباد":["assets/images/sm-moments.webp","center"], /* the first Sindbad showroom, years ago */
    "الزملاء":["assets/images/sm-colleagues.webp","center"],       /* the Sindbad team together */
    "عن الشركة":["assets/images/sb-about.webp","center"],          /* the reception and its sign */
    "الهوية البصرية":["assets/images/sm-brand.webp","center"],     /* the logo tile */
    "المكتبة":["assets/images/sb-library.webp","center"],          /* the wall of sample books */
    "التدريب":["assets/images/sm-training.webp","center"],         /* the trainer in the showroom */
    "مركز التدريب":["assets/images/sm-training.webp","center"],
    "اللوائح":["assets/images/workspace.webp","70% center"],       /* signing a document */
    "مركز المبيعات":["assets/images/sm-sales.webp","center"]};      /* a kitchen Sindbad fitted */
  console.assert(PH["طلباتي"][0].indexOf("sm-requests")>0&&PH["اللوائح"].length===2);
  window.addEventListener("load",function(){setTimeout(function(){Object.keys(PH).forEach(function(k){new Image().src=PH[k][0]})},1200)});
  document.addEventListener("DOMContentLoaded",function(){
    [].forEach.call(document.querySelectorAll(".group\\/ng>div.absolute"),function(p){var items=p.querySelectorAll("a[role=menuitem]");if(!items.length)return;
      var f=document.createElement("div");f.className="v2nav-feat";f.setAttribute("aria-hidden","true");p.appendChild(f);
      function show(a){var ic=a.querySelector("span:first-child"),b=a.querySelector("b"),s=a.querySelector("small"),t=b?b.textContent.trim():"",u=PH[t];
        f.style.backgroundImage=u?'url("'+u[0]+'")':"";f.style.backgroundPosition=u?u[1]:"";f.classList.toggle("v2nav-ph",!!u);f.classList.toggle("v2nav-art",!!u&&/[/](menu|sb|sm)-/.test(u[0]));
        f.innerHTML='<span class="v2nav-fi">'+(ic?ic.innerHTML:"")+"</span><b>"+t+"</b><p>"+(s?s.textContent:"")+"</p><em>افتح الصفحة</em>";
        f.dataset.i=[].indexOf.call(items,a)%5}
      show(p.querySelector("a[aria-current=page]")||items[0]);
      [].forEach.call(items,function(a){a.addEventListener("mouseenter",function(){show(a)});a.addEventListener("focus",function(){show(a)})})})});
})();
