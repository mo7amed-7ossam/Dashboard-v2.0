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
      var f=document.createElement("div");f.className="v2nav-feat [grid-column:2] [grid-row:1/span_6] relative overflow-hidden isolate grid [align-content:end] gap-1.5 p-5 rounded-[20px] text-white bg-[#0A7F92] [background-size:cover] [background-repeat:no-repeat] [transition:background-image_.2s] before:absolute before:top-0 before:right-0 before:bottom-0 before:left-0 before:z-[-1] before:[background:linear-gradient(0deg,rgba(5,64,74,.96)_0%,rgba(8,110,126,.72)_45%,rgba(12,151,173,.25)_100%)] [&:not(.v2nav-ph)]:before:[background:radial-gradient(90%_120%_at_100%_0%,rgba(112,205,221,.55)_0%,rgba(112,205,221,0)_55%),linear-gradient(150deg,#0C97AD_0%,#0A7F92_45%,#075965_100%)] before:[&&[data-i=1]]:[background:linear-gradient(0deg,rgba(78,48,22,.96)_0%,rgba(138,90,48,.72)_45%,rgba(176,122,74,.22)_100%)] before:[&&&[data-i=2]]:[background:linear-gradient(0deg,rgba(52,62,8,.96)_0%,rgba(100,116,12,.72)_45%,rgba(143,160,18,.22)_100%)] before:[&&&&[data-i=3]]:[background:linear-gradient(0deg,rgba(44,34,100,.96)_0%,rgba(90,74,176,.72)_45%,rgba(124,107,214,.22)_100%)] before:[&&&&&[data-i=4]]:[background:linear-gradient(0deg,rgba(100,36,30,.96)_0%,rgba(174,75,64,.72)_45%,rgba(212,103,90,.22)_100%)] after:[&&]:absolute after:[&&]:left-[-60px] after:[&&]:-top-20 after:w-[220px] after:h-[220px] after:rounded-full after:border-t after:border-solid after:border-[rgba(255,255,255,.2)] after:border-r after:border-b after:border-l after:[&&]:z-[-1] max-lg:hidden before:[&&&&&&.v2nav-ph]:[background:linear-gradient(0deg,rgba(3,28,33,.94)_0%,rgba(3,28,33,.7)_26%,rgba(3,28,33,0)_58%),linear-gradient(0deg,rgba(10,139,160,.18),rgba(10,139,160,.18))] before:[&&&&&&.v2nav-ph[data-i=1]]:[background:linear-gradient(0deg,rgba(40,24,10,.94)_0%,rgba(40,24,10,.7)_26%,rgba(40,24,10,0)_58%),linear-gradient(0deg,rgba(176,122,74,.18),rgba(176,122,74,.18))] before:[&&&&&&&.v2nav-ph[data-i=2]]:[background:linear-gradient(0deg,rgba(28,34,4,.94)_0%,rgba(28,34,4,.7)_26%,rgba(28,34,4,0)_58%),linear-gradient(0deg,rgba(143,160,18,.16),rgba(143,160,18,.16))] before:[&&&&&&&&.v2nav-ph[data-i=3]]:[background:linear-gradient(0deg,rgba(24,18,56,.94)_0%,rgba(24,18,56,.7)_26%,rgba(24,18,56,0)_58%),linear-gradient(0deg,rgba(124,107,214,.18),rgba(124,107,214,.18))] before:[&&&&&&&&&.v2nav-ph[data-i=4]]:[background:linear-gradient(0deg,rgba(56,18,14,.94)_0%,rgba(56,18,14,.7)_26%,rgba(56,18,14,0)_58%),linear-gradient(0deg,rgba(212,103,90,.18),rgba(212,103,90,.18))] [&.v2nav-art]:before:![background:linear-gradient(0deg,rgba(3,28,33,.94)_0%,rgba(3,28,33,.72)_24%,rgba(3,28,33,0)_50%)] min-h-[280px]";f.setAttribute("aria-hidden","true");p.appendChild(f);
      function show(a){var ic=a.querySelector("span:first-child"),b=a.querySelector("b"),s=a.querySelector("small"),t=b?b.textContent.trim():"",u=PH[t];
        f.style.backgroundImage=u?'url("'+u[0]+'")':"";f.style.backgroundPosition=u?u[1]:"";f.classList.toggle("v2nav-ph",!!u);f.classList.toggle("v2nav-art",!!u&&/[/](menu|sb|sm)-/.test(u[0]));
        f.innerHTML='<span class="v2nav-fi absolute top-4 start-4 grid place-items-center w-11 h-11 rounded-[14px] bg-[rgba(255,255,255,.2)] [backdrop-filter:blur(6px)] [.v2nav-feat.v2nav-art_&]:hidden">'+(ic?ic.innerHTML:"")+"</span><b>"+t+"</b><p>"+(s?s.textContent:"")+"</p><em>افتح الصفحة</em>";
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
      i.parentNode.insertBefore(w,i);w.innerHTML=(i.type==="time"?CLK:CAL)+'<span class="v2-pv [.v2-pk_&.ph]:opacity-[.55]" aria-hidden="true"></span>';w.appendChild(i);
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

/* «تدريب جديد» in the bell, on every page (Mohamed 2026-12-02: «صلّح تنبيه الموظف بالتدريب الجديد»): each training the dashboard
   published («sb-demo-train», see the dashboard's forms.js) that this employee has not opened yet («sb-demo-train-open», written by
   training-live-v2.js) and not answered («sb-demo-train-res») comes first in the bell, with its tab and deadline, and opens it.
   shortcut: browser storage stands in for the portal's notifications table (APEX: a NOTIFICATIONS row per audience on publish). */
(function(){
  var MON=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
  function get(k,d){try{return JSON.parse(localStorage.getItem(k)||d)}catch(e){return JSON.parse(d)}}
  function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  function add(){var b=document.querySelector('[data-sb="bell"]');if(!b)return;var pop=b.querySelector("[data-pop]"),list=pop&&pop.lastElementChild;if(!list)return;
    [].forEach.call(list.querySelectorAll("[data-trn-note]"),function(x){x.remove()});
    var opened=get("sb-demo-train-open","[]"),res=get("sb-demo-train-res","{}");
    var news=get("sb-demo-train","[]").filter(function(t){return t.st==="منشور"&&(!window.sbForMe||window.sbForMe(t.aud))&&opened.indexOf(t.n)<0&&!res[t.n]});
    news.reverse().forEach(function(t){var p=(t.due||"").split("-"),late=p.length===3&&Date.parse(t.due)<Date.parse("2026-12-02"); /* QA2 EXP-09: a passed deadline is not «new» */
      var a=document.createElement("a");a.dataset.trnNote="";a.className="flex gap-3 items-start p-2.5 rounded-[14px] hover:bg-[color:var(--sb-soft)]";a.href="training.html#trn="+encodeURIComponent(t.n);
      a.innerHTML='<i class="w-2 h-2 rounded-full mt-2 shrink-0" style="background:#CFDD28"></i><span><b class="block font-medium text-[13.5px] leading-normal">'+(late?"تدريب انتهى موعده: ":"تدريب جديد: ")+esc(t.n)+'</b><small class="text-[color:rgb(var(--sb-muted))] text-xs">'+esc(t.tab)+(p.length===3?(late?" · انتهى الموعد في ":" · آخر موعد ")+(+p[2])+" "+MON[p[1]-1]:"")+"</small></span>";
      list.insertBefore(a,list.firstChild)});
    var dot=b.querySelector("[data-dot]");if(dot&&news.length)dot.hidden=false}
  document.readyState==="loading"?document.addEventListener("DOMContentLoaded",add):add();
  window.addEventListener("storage",function(e){if(/^sb-demo-train/.test(e.key||""))add()});
  window.sbTrainNotes=add; /* the training page calls it when one is opened in this tab */
})();

/* account menu v2 (Mohamed 2026-12-05 «مش افضل تصميم اعمل تغذيه بصريه»): profile card with the role, «حسابي» with what it
   holds, «التفضيلات» with two inline segmented controls (language, appearance), then logout. Built from the existing markup:
   the original theme button stays (hidden) and is clicked, so main.min.js keeps owning the theme and its storage. */
(function(){function acct(){ /* the script sits in <head>: wait for the header */
  var m=document.querySelector('[data-sb="user"] [data-menu]');if(!m||m.classList.contains("v2a"))return;
  var head=m.firstElementChild,mine=m.querySelector('a[href="profile.html"]'),grid=m.querySelector(".grid"),
      en=grid&&grid.querySelector("a"),th=grid&&grid.querySelector("[data-sb-theme]"),out=m.querySelector('a[href="login.html"]'),
      dash=m.querySelector("[data-sb-dashboard]");
  if(!head||!mine||!grid||!th||!out)return;
  var R={emp:"موظف",lead:"قائد الفريق",new:"حساب جديد",pending:"قيد المراجعة"}[window.SB_ROLE]||"موظف";
  var svg=function(d){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+"</svg>"};
  var IC={user:svg('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>'),chev:svg('<path d="m15 6-6 6 6 6"/>'),
    sun:svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
    moon:svg('<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z"/>'),globe:svg('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>'),
    out:svg('<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>')};
  head.className="v2a-me flex gap-3 items-center p-3 rounded-[16px] mb-1.5 [background:linear-gradient(135deg,rgba(10,139,160,.16),rgba(112,205,221,.06))] border-t border-solid border-[rgba(112,205,221,.18)] border-r border-b border-l";head.insertAdjacentHTML("beforeend","");var who=head.querySelector(".min-w-0");
  if(who&&!who.querySelector(".v2a-role"))who.insertAdjacentHTML("beforeend",'<span class="v2a-role inline-block mt-[5px] px-[9px] py-0.5 rounded-full text-[11px] font-semibold bg-[rgba(207,221,40,.16)] text-[#8A9410] [html:not([data-theme=light])_&]:text-lime">'+R+"</span>");
  mine.className="v2a-row flex items-center gap-3 px-3 py-2.5 rounded-[12px] text-[rgb(var(--sb-ink))] no-underline min-h-[44px] [a&:hover]:[background:var(--sb-soft)] [a&:focus-visible]:[outline:2px_solid_#0A8BA0] [a&:focus-visible]:[outline-offset:-2px]";mine.innerHTML=IC.user+'<span class="v2a-t [.v2a-row_&]:flex-1 [.v2a-row_&]:min-w-0"><b>حسابي</b><small>الملف الوظيفي والبيانات والشارات</small></span>'+IC.chev.replace("<svg",'<svg class="v2a-chev !w-4 !h-4 opacity-60"');
  var pref=document.createElement("div");
  pref.innerHTML='<div class="v2a-sep h-[1px] [background:var(--sb-line)] mx-1 my-1.5"></div><div class="v2a-lbl text-[11.5px] font-semibold text-[rgb(var(--sb-muted))] pb-0.5 pt-2.5 px-3" id="v2a-pref">التفضيلات</div>'+
    '<div class="v2a-row flex items-center gap-3 px-3 py-2.5 rounded-[12px] text-[rgb(var(--sb-ink))] no-underline min-h-[44px] [a&:hover]:[background:var(--sb-soft)] [a&:focus-visible]:[outline:2px_solid_#0A8BA0] [a&:focus-visible]:[outline-offset:-2px]" role="group" aria-label="اللغة">'+IC.globe+'<span class="v2a-t [.v2a-row_&]:flex-1 [.v2a-row_&]:min-w-0"><b>اللغة</b></span><span class="v2a-seg [&_button:focus-visible]:[outline:2px_solid_#0A8BA0] [&_button:focus-visible]:[outline-offset:-2px] inline-flex p-[3px] rounded-[10px] [background:rgb(var(--sb-surface2))] border-t border-solid border-[var(--sb-line)] border-r border-b border-l gap-0.5 [&_button]:inline-flex [&_button]:items-center [&_button]:gap-[5px] [&_button]:h-7 [&_button]:px-2.5 [&_button]:py-0 [&_button]:rounded-[7px] [&_button]:text-[12.5px] [&_button]:text-[rgb(var(--sb-muted))] [&_button]:[background:transparent] [&_button]:border-0 [&_button]:border-none [&_button]:cursor-pointer [&_button[aria-pressed=true]]:[background:rgb(var(--sb-surface))] [&_button[aria-pressed=true]]:text-[rgb(var(--sb-ink))] [&_button[aria-pressed=true]]:[box-shadow:0_1px_3px_rgba(4,30,35,.18)]"><button type="button" aria-pressed="'+(window.SB_LANG!=="en")+'" data-v2a-lang="ar">العربية</button><button type="button" aria-pressed="'+(window.SB_LANG==="en")+'" data-v2a-lang="en">English</button></span></div>'+
    '<div class="v2a-row flex items-center gap-3 px-3 py-2.5 rounded-[12px] text-[rgb(var(--sb-ink))] no-underline min-h-[44px] [a&:hover]:[background:var(--sb-soft)] [a&:focus-visible]:[outline:2px_solid_#0A8BA0] [a&:focus-visible]:[outline-offset:-2px]" role="group" aria-label="المظهر">'+IC.sun+'<span class="v2a-t [.v2a-row_&]:flex-1 [.v2a-row_&]:min-w-0"><b>المظهر</b></span><span class="v2a-seg [&_button:focus-visible]:[outline:2px_solid_#0A8BA0] [&_button:focus-visible]:[outline-offset:-2px] inline-flex p-[3px] rounded-[10px] [background:rgb(var(--sb-surface2))] border-t border-solid border-[var(--sb-line)] border-r border-b border-l gap-0.5 [&_button]:inline-flex [&_button]:items-center [&_button]:gap-[5px] [&_button]:h-7 [&_button]:px-2.5 [&_button]:py-0 [&_button]:rounded-[7px] [&_button]:text-[12.5px] [&_button]:text-[rgb(var(--sb-muted))] [&_button]:[background:transparent] [&_button]:border-0 [&_button]:border-none [&_button]:cursor-pointer [&_button[aria-pressed=true]]:[background:rgb(var(--sb-surface))] [&_button[aria-pressed=true]]:text-[rgb(var(--sb-ink))] [&_button[aria-pressed=true]]:[box-shadow:0_1px_3px_rgba(4,30,35,.18)]"><button type="button" data-v2a-th="light" aria-label="فاتح">'+IC.sun+'فاتح</button><button type="button" data-v2a-th="dark" aria-label="داكن">'+IC.moon+"داكن</button></span></div>"+
    '<div class="v2a-sep h-[1px] [background:var(--sb-line)] mx-1 my-1.5"></div>';
  grid.hidden=true;grid.after(pref);pref.appendChild(th); /* keep the real theme button inside the menu, hidden */
  var sep=out.previousElementSibling;if(sep&&!sep.textContent.trim()&&!sep.querySelector("a"))sep.remove();
  if(dash&&dash.previousElementSibling===sep)dash.remove(); /* the Dashboard link is not for portal roles */
  out.className="v2a-row v2a-out flex items-center gap-3 px-3 py-2.5 rounded-[12px] text-[rgb(var(--sb-ink))] no-underline min-h-[44px] [a&:focus-visible]:[outline:2px_solid_#0A8BA0] [a&:focus-visible]:[outline-offset:-2px] [a&]:text-[#C2410C] [a&:hover]:bg-[rgba(194,65,12,.08)]";out.innerHTML=IC.out+'<span class="v2a-t [.v2a-row_&]:flex-1 [.v2a-row_&]:min-w-0"><b>تسجيل الخروج</b></span>';
  function cur(){return document.documentElement.dataset.theme==="light"?"light":"dark"}
  function paint(){[].forEach.call(m.querySelectorAll("[data-v2a-th]"),function(b){b.setAttribute("aria-pressed",String(b.dataset.v2aTh===cur()))})}
  m.addEventListener("click",function(e){var b=e.target.closest("[data-v2a-th]");if(b){e.stopPropagation();if(b.dataset.v2aTh!==cur())th.click();paint();return}
    var lg=e.target.closest("[data-v2a-lang]");if(lg){e.stopPropagation();if(window.sbLang&&lg.getAttribute("data-v2a-lang")!==window.SB_LANG)sbLang(lg.getAttribute("data-v2a-lang"))}});
  m.classList.add("v2a");paint();
}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",acct);else acct();
})();
