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

/* Date and time fields on every page (Mohamed 2026-11-30: «اهتم بالخانات عموما»): the browser's «mm/dd/yyyy» becomes the
   Arabic value («14 ديسمبر 2026», «2:00 م») like the request window; the native picker stays and a press anywhere opens it. */
(function(){
  var MON=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
  var CAL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>';
  var CLK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>';
  function txt(i){
    if(!i.value)return i.type==="time"?"اختر الوقت":"اختر التاريخ";
    if(i.type==="time"){var p=i.value.split(":"),h=+p[0];return '<bdi dir="ltr">'+((h+11)%12+1)+":"+p[1]+"</bdi>"+(h<12?" ص":" م")}
    var d=i.value.split("-");return +d[2]+" "+MON[d[1]-1]+" "+d[0]}
  function show(i){var v=i.parentNode.querySelector(".v2-pv");v.innerHTML=txt(i);v.classList.toggle("ph",!i.value)}
  function wrap(){
    document.querySelectorAll('input[type=date],input[type=time]').forEach(function(i){
      if(i.closest(".v2r-pick,.v2-pk"))return;
      var w=document.createElement("span");w.className=i.className+" v2-pk";i.className="";
      i.parentNode.insertBefore(w,i);w.innerHTML=(i.type==="time"?CLK:CAL)+'<span class="v2-pv" aria-hidden="true"></span>';w.appendChild(i);
      show(i);["input","change"].forEach(function(e){i.addEventListener(e,function(){show(i)})});
      w.addEventListener("click",function(){i.focus();try{i.showPicker()}catch(_){}});
    })}
  /* some fields arrive later (Live region scripts, tabs, dialogs), so new ones are wrapped as they appear */
  function start(){wrap();var t;new MutationObserver(function(){clearTimeout(t);t=setTimeout(wrap,50)}).observe(document.body,{childList:true,subtree:true})}
  document.readyState==="loading"?document.addEventListener("DOMContentLoaded",start):start();
})();
/* The mockup has no APEX server (2026-12-01). Live's markup still makes a few APEX calls (the bell, the «فعّل الإشعارات»
   bar, the nav's current page); they land here. The push subscription lives in this browser («sb-v2-push»). */
window.apex=window.apex||(function(){var K="sb-v2-push";
  function on(){try{return localStorage.getItem(K)==="1"}catch(e){return false}}
  function set(v){try{v?localStorage.setItem(K,"1"):localStorage.removeItem(K)}catch(e){}}
  function toast(m){if(window.sbToast)sbToast(m)}
  return{env:{},item:function(){return{}},
    pwa:{hasPushSubscription:function(){return Promise.resolve(on())},
      subscribePushNotifications:function(){set(1);return Promise.resolve()},
      unsubscribePushNotifications:function(){set(0);return Promise.resolve()},
      openInstallDialog:function(){}},
    server:{process:function(){return{always:function(f){f()}}}},
    message:{showPageSuccess:toast,alert:toast,clearErrors:function(){}},
    navigation:{redirect:function(u){location.href=u}}}})();
